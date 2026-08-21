# Hannah Olsson — Portfolio Site

## Project Brief

A single-page portfolio for a developer who builds internal tools and niche multi-tenant CRMs for businesses that off-the-shelf SaaS doesn't fit well (vertical CRMs, school/EdTech operations systems). The site's job is to convince two audiences at once: a non-technical SMB owner evaluating whether to hire her, and anyone technical enough to recognize real architecture decisions when they see them.

Design direction: warm, human, and direct — a real photo of the developer, plain-language positioning ("I build your in-house tools"), and one clear visual metaphor (five common business tools converging into a single custom platform). This replaces an earlier "precision instrument" / mono-label design system entirely — do not carry over schema-style field labels, monospace data labels, or a dark ink-navy palette from any prior direction. The goal is to read as approachable and trustworthy to a non-technical SMB buyer first, with technical credibility carried by the case studies further down the page, not by the hero's visual language.

**Portfolio project content (case studies, project names, links) will be provided in a follow-up prompt — build the structure, components, and design system now using realistic placeholder content so the layout can be evaluated, then swap in real content afterward.**

---

## Design Tokens

### Color — "Bright convergence" (locked)
```css
--color-bg: #FBF8F1;          /* warm off-white, primary background — stays calm and neutral */
--color-text: #1F2924;        /* deep charcoal-green, primary text */
--color-text-secondary: #5E655F; /* muted body/subhead text */
--color-highlight: #FF7A29;   /* tangerine — used sparingly for a single emphasized word/moment (e.g. "your" in the headline) */
--color-platform: #00B39A;    /* bright jade — the "your platform" node, its badge, links, CTA text */
--color-surface: #FFFFFF;     /* card backgrounds */
--color-border: #E4DDC8;      /* hairline borders/dividers */

/* Tool node colors — each genuinely distinct, no shared-family restraint here.
   The contrast between a calm neutral page and a vividly colored mesh is the point. */
--node-crm: #2F6FED;          /* blue */
--node-hr: #8B3FF0;           /* violet */
--node-projects: #00B39A;     /* jade — same as platform accent, ties project mgmt visually to the center */
--node-accounting: #FFA726;   /* gold/orange */
--node-inventory: #FF5A5F;    /* coral/red */
```

Deliberate contrast strategy: the page background, body text, and case studies below the hero stay calm, neutral, and readable (`--color-bg`, `--color-text`, `--color-text-secondary`) — all the visual energy is spent in the hero's tools mesh. Don't let the bright node colors bleed into the rest of the page (buttons, links, section backgrounds elsewhere should use `--color-platform` jade as the single functional accent, not the node colors).

### Typography
- **Display** (headline): a clean geometric sans, semibold weight — **Inter**, **General Sans**, or **Instrument Sans**. No monospace anywhere in this design.
- **Body**: **Inter** or system sans, regular weight, generous line-height (1.6–1.7) for readability.
- Type scale: hero ~32–44px (kept deliberately smaller than a typical hero so the tools-mesh graphic below it can run larger), section headers 28–32px, body 16–17px, captions 13px. Sentence case throughout, no all-caps labels.
- In the headline "I build your in-house tools in ONE platform.", render "your" in `--color-highlight` (tangerine) and "ONE" capitalized and in `--color-platform` (jade) — two deliberate color breaks in an otherwise neutral-text headline, with "ONE" tying directly to the "Your platform" node below.

### Layout
- Single page, generous vertical rhythm, max content width ~1100–1200px, centered.
- Warm, soft rounded corners (10–14px) — approachable, not a precision-instrument aesthetic. Rounded pill shapes for badges and CTAs.
- Case studies are plain, readable prose blocks: project name, a short problem statement, 2–3 key technical decisions, an outcome line. No mono field labels, no schema/spec-sheet visual treatment.
- Hairline dividers (`--color-border`) between sections instead of heavy shadows or gradients.

---

## Signature Element — the converging tools mesh

The hero's centerpiece: an animated diagram showing five common business tools connecting into one central "your platform" node. This is the one thing the page should be remembered by.

**Layout:** Hero is two-column on desktop (stacks vertically on mobile/tablet). Left column: a real photo of the developer, waist-up, in a natural pointing or palm-out gesture directed toward the right column — not a stock-photo dead-center pose. Right column, top: the headline "I build your in-house tools in ONE platform." and a one-line subhead. Right column, below: the animated tools mesh, positioned so its center node sits near the edge closest to the photo, roughly where the pointing hand lands.

**The five tool nodes** (solid-filled circles, ~73–83px — scaled up from an earlier 56–64px so the labels curving inside them stay legible — white icon, positioned around the center in a loose pentagon, each with its own distinct color per the token list above):
- CRM — `--node-crm` (blue), icon: people/contacts
- HR — `--node-hr` (violet), icon: briefcase
- Project management — `--node-projects` (jade), icon: clipboard/list
- Accounting — `--node-accounting` (gold), icon: calculator
- Inventory — `--node-inventory` (coral), icon: package/box

**The center node** ("your platform") is visually distinct from the five tool nodes: outlined/dashed circle (2px, `--color-platform` stroke) rather than solid fill, sparkle icon in `--color-platform`, scaled up (~92–108px) to read as the largest element in the mesh — the payoff the five smaller tools converge into. Directly below it, a solid pill badge — `--color-platform` background, white bold text, "Your platform" (sentence case) — not a plain caption. The badge should pop in with the same bouncy easing as the hub pulse (see Animation below), landing right after the pulse completes, so it reads as the payoff line of the sequence rather than a footnote.

**Labels on tool nodes:** each tool's name ("CRM", "HR / ops", "Project mgmt", "Accounting", "Inventory") is set as bold white text curved along the inner-top rim of its bubble (SVG `text` on a `textPath`), always visible rather than hover-only. This is functionally necessary, not decorative — it's how a visitor confirms what each node represents. The icon sits slightly below center to leave room for the curved label above it. Every node still needs `tabindex="0"` and a matching `aria-label` (with the curved SVG text marked `aria-hidden`) so keyboard and screen-reader users get the same name without a duplicate announcement.

**Animation sequence** (respect `prefers-reduced-motion`: no-preference; show the fully-connected end state immediately otherwise):
1. The center "Your platform" node pops in first with one bouncy overshoot (overshoot past ~120% scale, settle back with a slight wobble) using an overshoot easing (e.g. `cubic-bezier(.34,1.56,.64,1)`) — it's the origin the tools spring from, not a destination they converge on.
2. The five tool nodes then expand outward from the hub's position to their resting spots in the mesh, staggered ~120ms apart, scaling and fading in as they travel with the same bouncy overshoot easing — representing the scattered tools a business already juggles springing out of the one platform.
3. As each tool node finishes landing, its connecting line draws from the node back in toward the center, with a small arrowhead pointing into the center — timed to land together with the node's arrival rather than trailing in afterward.
4. Once the intro sequence finishes (~2.5s in), each of the five tool nodes settles into its own slow, independent vertical float loop (a few px up and down, 2.5–3.5s per cycle, staggered so they don't move in sync) — this keeps the hero feeling alive at rest rather than freezing once the intro completes. The center node stays still; only the five tool nodes float.
5. Runs once on initial hero load; optionally re-trigger the intro sequence (steps 1–3) once if the hero scrolls back into view after being scrolled past, but the float loop (step 4) can continue indefinitely since it's subtle.

**Below the hero:** a centered "See my work" label with a downward arrow icon, in `--color-platform`, understated (text + icon, not a boxed button), scrolling to the case studies section.

Accessible: the whole animated graphic needs a visually-hidden text alternative for screen readers (e.g. "Diagram: CRM, HR, project management, accounting, and inventory tools connecting into one custom platform"), since the animation itself is decorative/illustrative. Each node's `aria-label` is the one genuinely important a11y detail on the interactive layer and needs real keyboard/screen-reader support as described above, not just visual styling.

---

## Page Structure

1. **Hero**
   - Photo (left) + headline "I build your in-house tools in ONE platform." + subhead (right), with the converging tools-mesh animation below the headline — see Signature Element above for full spec.
   - One-line subhead: honest about process — AI-accelerated implementation, human-owned architecture.
   - "See my work ↓" scroll cue beneath, leading into case studies.

2. **Case studies** (3–4, placeholder content for now)
   - Each case study: project name, a short problem statement, 2–3 key technical decisions written as "what I chose and why," and an outcome line. Plain prose blocks — no mono field labels or schema-style formatting.
   - Order should be easy to re-sequence later (data-driven from an array/config, not hardcoded per-section, so reordering for different audiences is a one-line change).

3. **Skills** — short, scannable, grouped (not a repeat of the resume). Plain section headers, sentence case.

4. **Contact / links** — Upwork profile link, email, GitHub. Minimal, no form needed unless requested later.

---

## Technical Requirements

- Framework: Next.js (App Router) + TypeScript + Tailwind CSS — matches her existing stack (LeadForce, StudentSafe) for consistency and so she can maintain it herself.
- Fully responsive down to mobile (this is a portfolio — it will be viewed on phones by clients).
- Visible keyboard focus states throughout, not just on the signature toggle.
- Respect `prefers-reduced-motion`.
- Case study content should live in a typed config/data file (e.g. `data/projects.ts`) so real content can be dropped in later without touching layout components.
- Deploy target: Vercel.

---

## Copy Guidelines

- Write from the visitor's side: what they get, not how the system is built internally.
- Plain, direct, active voice. No filler, no "leveraging synergies" language.
- It's fine — good, even — to state plainly that AI-assisted development (Claude Code) is part of the workflow, framed as: implementation moves fast, architecture and data modeling decisions are hers. State it once, confidently, don't hide it and don't over-explain it.
- Avoid generic portfolio phrases ("passionate about," "results-driven"). Be specific instead of impressive-sounding.

---

## What NOT to do

- No monospace/mono-label field treatment anywhere — that design system is fully retired.
- No dark ink-navy/near-black backgrounds — this direction is light, warm, and neutral outside the hero mesh.
- No stock-photo-style dead-center hero pose — the photo should feel candid and specifically composed around the pointing/palm-out gesture and the mesh's center point.
- Don't let the five bright node colors leak into the rest of the page — buttons, links, and section accents elsewhere use `--color-platform` (jade) only. The contrast between a calm page and a vivid mesh is the effect; a page that's colorful everywhere loses it.
- No continuously looping intro animation — the draw-in/pulse/badge sequence plays once (or once per scroll-into-view); only the gentle node float loop continues at rest.
- No numbered-step markers (01/02/03) unless content is genuinely sequential.
- Tool node labels must remain reachable via keyboard focus, not just visually — don't drop `tabindex`/`aria-label` from a node just because its name is now always visible as curved text.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
