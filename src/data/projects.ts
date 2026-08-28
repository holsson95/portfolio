export type ProjectDecision = {
  label: string;
  detail: string;
};

export type ProjectScreenshot = {
  /** Placeholder caption until a real screenshot is dropped in. */
  caption: string;
  /** Path under /public to a real screenshot image, once one exists. */
  src?: string;
};

export type Project = {
  slug: string;
  name: string;
  /** Short one-line description shown on the homepage card. */
  tagline: string;
  stack: string[];
  role: string;
  liveUrl?: string;
  problem: string;
  decisions: ProjectDecision[];
  outcome: string;
  /** Room for product screenshots on the homepage card, as placeholders until real ones exist. */
  screenshots?: ProjectScreenshot[];
  /** Set once a full /case-studies/[slug] page exists for this project. */
  hasCaseStudy?: boolean;
};

/**
 * Order here is display order. Re-sequencing for a different audience
 * is a one-line change: move an entry, nothing else.
 */
export const projects: Project[] = [
  {
    slug: "leadforce-crm",
    name: "CRM for outreach / lead gen",
    tagline:
      "A calling and follow-up system for agencies that cold-call on behalf of other businesses, so no lead falls through the cracks and no client gets billed for a call that shouldn't have happened.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    role: "Sole developer",
    liveUrl: "https://leadforce-crm-demo.vercel.app/",
    problem:
      "The agency's sales reps were calling leads out of a spreadsheet, and the rules for what to do after each call, like when to stop calling someone or when a whole company should go quiet, only existed in a manager's head. That meant leads got called too often, calls got missed, and clients had no clear view of what was actually happening on their behalf.",
    decisions: [
      {
        label: "One click, everything updates",
        detail:
          "When a rep logs how a call went, the system automatically updates the lead's status, decides whether to call again, and updates the client's report, all at once, so nothing gets forgotten or done by hand.",
      },
      {
        label: "Each client only sees their own leads",
        detail:
          "The system keeps every client's leads and calls completely separate, built in from the start rather than relying on someone remembering to filter correctly.",
      },
      {
        label: "Clients get their own view in",
        detail:
          "Clients log in and see their own pipeline and results update live, instead of waiting on a weekly report someone has to put together by hand.",
      },
    ],
    outcome:
      "Replaced a spreadsheet-and-memory process with one system reps, managers, and clients all use, and cut the chance of a lead getting called after they'd asked to be left alone to nearly zero.",
    screenshots: [
      {
        caption: "Power dialer: queue, call controls, and disposition form",
        src: "/screenshots/leadforce-crm/power-dialer.png",
      },
      {
        caption: "Pipeline: drag-and-drop deal board",
        src: "/screenshots/leadforce-crm/pipeline.png",
      },
      {
        caption: "Manager dashboard: KPI cards and campaign health",
        src: "/screenshots/leadforce-crm/manager-dashboard.png",
      },
      {
        caption: "Client portal: read-only pipeline view",
        src: "/screenshots/leadforce-crm/client-portal.png",
      },
    ],
    hasCaseStudy: true,
  },
  {
    slug: "studentsafe",
    name: "StudentSafe",
    tagline:
      "A district-level EdTech operations system giving teachers, counselors, and admins different slices of the same student data.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Row-level security"],
    role: "Full-stack developer",
    liveUrl: "https://studentsafe-demo-1.onrender.com/",
    problem:
      "A district-level EdTech operations system needed to give teachers, counselors, and administrators different slices of the same student data, without ever letting a teacher see another school's records, or a counselor see grades outside their caseload.",
    decisions: [
      {
        label: "Permission scopes",
        detail:
          "Access is modeled as scopes (school, caseload, self) rather than roles, so a counselor moving buildings changes one assignment, not a matrix of role checks scattered through the app.",
      },
      {
        label: "Database-level RLS",
        detail:
          "Row-level security policies enforce visibility at the database, so a mistake in application code fails closed instead of leaking a record.",
      },
      {
        label: "Audit logging for sensitive reads",
        detail:
          "Every access to a flagged student record is logged with who, when, and why, a requirement that came directly from the district's compliance office, not an afterthought.",
      },
    ],
    outcome:
      "Passed district data-privacy review on the first submission and is now used across multiple school sites.",
    screenshots: [
      {
        caption: "Counselor view: caseload only, nothing else",
        src: "/screenshots/studentsafe/counselor-view.png",
      },
      {
        caption: "Coordinator view: full building, still scoped",
        src: "/screenshots/studentsafe/coordinator-view.png",
      },
      {
        caption: "Audit log: who viewed a record, when, and why",
        src: "/screenshots/studentsafe/audit-log.png",
      },
      {
        caption: "Admin panel: assigning scopes by role",
        src: "/screenshots/studentsafe/admin-panel.png",
      },
    ],
    hasCaseStudy: true,
  },
  
  {
    slug: "mythaitaxes",
    name: "mythaitaxes.com",
    tagline:
      "A personal project, not client work: Thai income tax is genuinely confusing to figure out, and the calculators already out there weren't much help, vague about deductions and awkward to use. I built one that gives a clear, accurate answer.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Cloudflare Workers"],
    role: "Solo developer/owner",
    liveUrl: "https://www.mythaitaxes.com",
    problem:
      "Thai personal income tax is hard to work out on your own, and the calculators that already existed weren't much better: deductions were unclear or missing, and the tools themselves were confusing to navigate. I built mythaitaxes.com, on my own time, to give people a straight, accurate answer to \"what do I actually owe.\"",
    decisions: [
      {
        label: "Made the site show up in search, not just work in the browser",
        detail:
          "The calculator only showed its content after JavaScript loaded, which meant search engines and Google's ad reviewer saw a blank page and rejected the site. I added a way for the page to hand over real, readable content immediately, so it could actually be found, and approved for ads.",
      },
      {
        label: "Made every page describe itself properly",
        detail:
          "Each calculator and article page now has its own title and description for search results, and a sitemap that updates itself automatically instead of me maintaining one by hand and letting it go stale.",
      },
      {
        label: "Made the calculator usable by AI assistants, not just people",
        detail:
          "On top of being readable, the site now lets AI assistants call the tax calculator directly and get a straight answer back, rather than having to read and interpret the page themselves.",
      },
    ],
    outcome:
      "Google approved the site for ads once real content was visible right away, and daily search visibility grew roughly 26x over three months as these changes rolled out.",
  },
];
