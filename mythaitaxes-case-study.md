# mythaitaxes.com — From Empty Shell to Machine-Readable Site

**Role:** Solo developer/owner
**Stack:** React 18, Vite, TypeScript, Tailwind CSS, Cloudflare Workers
**Live site:** https://www.mythaitaxes.com

## The problem

mythaitaxes.com is a Thai personal income tax calculator built as a client-side
single-page app. It works well for users — but two audiences that never
execute JavaScript were effectively looking at a blank page: **ad reviewers**
and **AI agents**.

Google AdSense rejected the site outright. Its crawler doesn't run the SPA —
it just sees `<div id="root"></div>` with empty ad slots and no content to
justify them. Around the same time, it became clear that a growing share of
"search" traffic wasn't going to be a human clicking a blue link at all — it
was going to be an LLM calling a tool. A pure client-rendered React app is
invisible to both.

This case study covers three connected efforts to fix that, in the order
they happened.

## 1. Server-side pre-rendering (fixing the AdSense rejection)

**Decision:** Add a real SSR build alongside the existing SPA, and pre-render
every route to static HTML at build time — rather than reaching for a
framework migration (e.g. moving to Next.js/Remix).

**Why not migrate frameworks:** The app already worked, had ~30 article
pages and a calculator with non-trivial state, and a framework rewrite would
have meant re-testing all of it for a problem that only needed static markup
at first paint. Pre-rendering on top of Vite kept the existing app,
routing, and component code untouched.

**How it works:**
- A second Vite build target compiles a server entry
  (`src/entry-server.tsx`) that renders the app with `renderToString`,
  wrapped in `HelmetProvider` and React Router's `StaticRouter`.
- A Node script (`scripts/prerender.mjs`) drives that server bundle for every
  known route — the static pages, plus one per article, auto-discovered from
  the article data file — and writes the resulting HTML into `docs/`
  (the site's GitHub Pages output).
- On the client, `main.tsx` calls `hydrateRoot` when it detects pre-rendered
  markup already in the DOM, and falls back to `createRoot` otherwise — so
  the same bundle serves both the static shell and the interactive app.

**Two build-time landmines, both worth naming because they're easy to lose
hours to:**
- `@react-pdf/renderer`, used for generating downloadable tax PDFs, crashes
  when it's imported in a Node.js SSR context. Fixed by lazy-loading the
  component that uses it (`React.lazy()`), so the SSR pass never touches it
  and the calculator itself is intentionally excluded from pre-rendering —
  it doesn't need to be static, it needs to be interactive.
- `react-helmet-async` ships in a way that breaks when executed via `tsx` in
  Node — a CJS/ESM mismatch. Fixed by telling Vite to bundle it for the SSR
  build (`ssr.noExternal: ['react-helmet-async']`) instead of leaving it as
  an external dependency.

**Result:** Every route — home, articles, FAQ, about, the calculator
pages — now serves real HTML with real content and meta tags on first
response, no JavaScript required to see it. That's what unblocked AdSense.

## 2. SEO infrastructure, built on top of the SSR work

Once the site was rendering real markup server-side, it was worth making
that markup actually good for search, not just present. This iterated over
several commits rather than landing as one feature:

- Per-page `<title>`, `<meta description>`, canonical URLs, and Open Graph
  tags via `react-helmet-async`, so each article and calculator page
  describes itself distinctly instead of sharing one generic tag set.
- Structured data: `Article` JSON-LD on article pages, `FAQPage` JSON-LD on
  the FAQ page, `WebApplication` JSON-LD on the home page.
- A generated `sitemap.xml` and `robots.txt`, produced at build time from
  the same article-slug list the pre-renderer uses — one source of truth
  instead of a hand-maintained sitemap that drifts from the actual content.
- Cleanup passes for the unglamorous but high-impact stuff: fixing 301
  redirect chains, missing trailing slashes, and URLs that 404'd because
  they weren't covered by the pre-render list.

**Why it mattered beyond AdSense:** static HTML is necessary but not
sufficient — a static page with no canonical tag, no sitemap entry, and a
redirect chain in front of it still ranks poorly. This phase treated SEO as
a checklist to work through methodically rather than a one-time add-on.

## 3. Making the site legible to AI agents, not just search crawlers

By mid-2026 it was clear a meaningful slice of "search" traffic was shifting
to LLM tool calls rather than page visits. A static HTML page is readable by
an AI browsing agent, but it's a poor interface for one that wants to *call*
the tax calculator programmatically. That led to a separate, deliberately
small Cloudflare Worker rather than bolting an API onto the main Vite app:

**Decision: a standalone worker, not routes in the existing app.** The
calculator logic already existed in the frontend; this worker re-exposes it
as a stateless service with no sessions, no Durable Objects, and no
auth — intentionally, since it's a pure calculation with no side effects
and is meant to be called from other sites and by agents. Keeping it
separate from the Vite/Pages app meant it could be deployed and iterated on
independently, on Cloudflare's free Workers tier.

**What it exposes**, from `cloudflare-worker/mcp-server/src/index.ts`:
- `POST /mcp` — a stateless MCP (Model Context Protocol) endpoint over
  Streamable HTTP, JSON-only (no SSE/GET stream support — deliberately
  scoped down, since nothing here needs a persistent connection).
- `POST /api/calculate-annual-tax` — a plain JSON REST endpoint with the
  same request/response shape as the MCP tool, for callers that don't speak
  MCP.
- `GET /openapi.json` — an OpenAPI schema describing the REST endpoint,
  added specifically so it could be registered as a ChatGPT/GPT Action.
- `GET /` — a self-describing info endpoint listing the other endpoints and
  tool definitions, so an agent (or a curious human) hitting the root learns
  what's available without external documentation.
- The server was also published to the official MCP registry via a
  `server.json` metadata file, and the site's `llms.txt` was cleaned up to
  drop stale `www` references and point at the live endpoints.

**Why both MCP and a plain REST endpoint:** MCP is the emerging standard for
agent tool use, but plenty of integrations (GPT Actions, simple scripts)
just want to POST JSON. Building the REST handler as a thin wrapper around
the same `runAnnualTaxCalculation` function the MCP tool calls avoided
duplicating the calculation logic or letting the two surfaces drift apart.

## Outcome

- AdSense approval, unblocked by having real content in the initial HTML
  response.
- A generated, always-current sitemap and structured data instead of
  hand-maintained SEO metadata.
- A tax calculator that's callable by AI agents and GPT Actions as a tool,
  not just readable as a web page — positioning the site for a future where
  "search" increasingly means an LLM making a request on a user's behalf.

## Results — Google Search Console, last 3 months

Search Console's own timeline lines up with the work above closely enough
to be worth showing directly. (Small-sample caveat: this is a young site
with double-digit daily clicks, so read these as directional trends, not
statistically clean A/B results — but the shape is consistent and it
tracks the ship dates.)

| Window | What shipped just before it | Avg. impressions/day | Avg. clicks/day |
|---|---|---|---|
| May 19 – Jun 27 | SSR pre-rendering (Feb 26) had landed; baseline period | 11.4 | 0.43 |
| Jun 28 – Jul 28 | Calculator-page SEO + Helmet meta tags (Jun 28) | 40.5 | 1.42 |
| Jul 29 – Aug 18 | MCP/REST API, OpenAPI schema, AI discoverability (Jul 29 – Aug 10) | 192.9 | 2.86 |

Impressions per day went from **9 in the first week of the window to 242 in
the last week** — a ~26x increase over three months, with each SEO/discoverability
push visibly accelerating the curve rather than just adding a one-time bump.

**What's working:**
- The homepage carries almost all of it — 115 of 121 total clicks and 4,347
  of 5,761 impressions — ranking around position 12.8 for calculator-intent
  queries like *"thai tax calculator"* (pos. 9.6) and *"tax calculator
  thailand for foreigners"* (pos. 3.1, 13% CTR).
- Mobile outperforms desktop on both CTR (3.07% vs 1.6%) and position (6.8
  vs 21.0) — worth keeping in mind when prioritizing UI polish.
- Thailand is the top country by clicks; the US, UK, India, and Singapore
  make up most of the rest — a distribution consistent with the DTV
  visa/expat-tax article ranking well (position 8.5).

**Issues the data surfaced, since fixed:**
- Several article pages were carrying real impressions but **zero
  clicks** — *maximizing-tax-deductions-thailand* (295 impressions,
  position 34.3), *understanding-thai-tax-residency* (164 impressions,
  position 39.4), *thailand-tax-for-us-expats* (120 impressions, position
  44.2). Titles and meta descriptions were rewritten to match actual query
  intent on all three.
- The calculator page itself (`/annual-tax/`) sat at position 59.9 despite
  75 impressions — the tool people actually want was the worst-ranked page
  on the site. Root cause: the page is lazy-loaded to keep a PDF-rendering
  dependency out of the SSR build, so crawlers were only ever seeing a
  "Loading calculator…" placeholder. Fixed by adding real content
  (how the calculator works, the tax bracket table, an FAQ) plus
  `SoftwareApplication` schema, and by fixing the "Start Calculator" link
  on every article page, which had been pointing at the homepage instead
  of the calculator.
- MCP/agent traffic didn't show up in Search Console at all — a blind spot
  by design, since Search Console only sees search engine crawlers and
  click-throughs. The MCP/REST worker now logs per-endpoint request data
  to Cloudflare Analytics Engine, so that traffic is measurable going
  forward even though Search Console still can't see it.

## What's next

- **Watch the position trend, not just impressions**, for another
  reporting cycle — rising impressions with rising (worse) position is
  normal right after a wave of new indexing, but if it doesn't correct
  itself once Google finishes re-crawling, that's a signal the new content
  needs stronger targeting rather than just more volume.
- **Double down on what's already converting**: the DTV visa article and
  the "for foreigners" calculator queries are the two strongest signals in
  the data — more content and internal links built around that exact
  intent (foreigner-specific tax questions) is a safer bet than broadening
  into generic tax-calculator terms where the site has no ranking history.

## Lessons that generalize beyond this project

- **Pre-rendering can solve the "invisible SPA" problem without a framework
  migration.** If the app already works, adding a build-time render pass is
  a much smaller bet than rewriting in a meta-framework.
- **SSR exposes assumptions client-only code never had to confront** — a PDF
  library and a helmet library both broke in ways that only appear in a
  Node.js render context, not in the browser. Isolate anything
  environment-sensitive (lazy-load it, or explicitly exclude it from the
  server bundle) rather than trying to make it universally safe.
- **Treat "AI agent" as a third audience alongside users and search
  crawlers**, with its own interface (a callable API/tool) rather than
  assuming a well-optimized HTML page is enough.
