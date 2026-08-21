export type CaseStudyStat = {
  value: string;
  label: string;
};

export type OutcomeRow = {
  outcome: string;
  result: string;
};

export type ArchitectureDecision = {
  heading: string;
  detail: string;
};

export type BuildPhase = {
  name: string;
  status: "Complete" | "In progress";
  detail: string;
};

export type ScopeItem = {
  item: string;
  note: string;
};

export type CaseStudyDetail = {
  slug: string;
  role: string;
  stack: string;
  status: string;
  intro: string;
  stats: CaseStudyStat[];
  coreProblemIntro: string;
  outcomeTable: OutcomeRow[];
  coreProblemFollowup: string;
  architectureIntro: string;
  decisions: ArchitectureDecision[];
  phasesIntro: string;
  phases: BuildPhase[];
  scopeIntro: string;
  scopeItems: ScopeItem[];
};

export const caseStudyDetails: Record<string, CaseStudyDetail> = {
  "leadforce-crm": {
    slug: "leadforce-crm",
    role: "Full-stack build, solo",
    stack: "Next.js · TypeScript · Prisma / PostgreSQL",
    status: "Phase 6 of 6, in progress",
    intro:
      "This system was built for an agency whose whole business is calling leads on behalf of other companies. It gives their reps one screen to make calls from, gives managers a live view of the pipeline, and gives each client their own dashboard to check on results, all in one place instead of spread across a spreadsheet and a few disconnected tools. The hard part wasn't the phone calls themselves. It was that a manager used to keep a lot of rules in their head, like how many times to try a lead before giving up, or what to do with the rest of a company's contacts once one person there books a meeting. Getting those rules right, and making sure they happen the same way every single time, is what this build is really about.",
    stats: [
      { value: "20", label: "call outcomes handled automatically" },
      { value: "4", label: "separate views: admin, manager, rep, client" },
      { value: "55", label: "automated checks keeping the rules correct" },
      { value: "6", label: "build phases, 5 shipped" },
    ],
    coreProblemIntro:
      "After every call, a rep picks what happened from a short list, like \"meeting booked\" or \"not interested.\" That one choice needs to update several things at the same time: whether the system tries that lead again, whether the rest of their company should be left alone, and what shows up in the report the client sees. If any of that updates incorrectly, it's not a small glitch. It can mean a client gets billed for a call that should never have happened, or a lead who asked not to be called gets dialed anyway.",
    outcomeTable: [
      {
        outcome: "Disqualified",
        result:
          "That lead, and everyone else at their company, is marked do-not-call, so no one on the team accidentally calls that company again.",
      },
      {
        outcome: "Meeting booked",
        result: "The rest of that company also goes on the do-not-call list, since a meeting is already booked there.",
      },
      {
        outcome: "Not interested",
        result:
          "The lead comes back into the calling list a week later, since a \"no\" today doesn't always mean \"no\" for good.",
      },
      {
        outcome: "No answer or voicemail",
        result:
          "The system keeps count, and after 8 tries with no answer, that lead moves to a later list instead of being called forever.",
      },
      {
        outcome: "Hung up",
        result: "One hang-up is fine, but a second one from the same person puts them on the do-not-call list.",
      },
      {
        outcome: "Call back later",
        result: "That lead is flagged to call back, so it skips the regular calling queue next time.",
      },
    ],
    coreProblemFollowup:
      "Booked meetings also get sorted into a first conversation, a follow-up, or a lead that had been sitting for a while, because a client paying for new leads cares whether a meeting came from a fresh call or one that took months. And every booked meeting turns into a pipeline entry on its own, without creating a duplicate if the same call gets logged twice. This one piece of the system has more automated checks than anything else in it, because it's the one place where a mistake doesn't just look wrong on screen. It means a client gets billed incorrectly, or someone who asked to be left alone gets called again.",
    architectureIntro: "A few choices made specifically because this system serves many different clients at once.",
    decisions: [
      {
        heading: "Each client's data stays completely separate",
        detail:
          "Rather than hoping every part of the system remembers to only show a client their own leads, that separation is built into the foundation itself. It isn't something that can be accidentally left out when adding a new feature later.",
      },
      {
        heading: "The phone system can be swapped without touching anything else",
        detail:
          "All the calling features talk to a stand-in piece built for this purpose, rather than being wired directly to one phone provider. That means switching providers, or adding a second one, is a small, contained change instead of a rewrite of the calling screen or the outcome rules.",
      },
    ],
    phasesIntro: "The build is broken into six stages, and five are done.",
    phases: [
      {
        name: "Foundation",
        status: "Complete",
        detail: "The base of the system: separate logins for admins, managers, reps, and clients, and the overall layout.",
      },
      {
        name: "Contacts",
        status: "Complete",
        detail:
          "Importing a spreadsheet of leads, catching duplicates and do-not-call matches automatically, and a searchable, editable contact list.",
      },
      {
        name: "Calling screen",
        status: "Complete",
        detail:
          "The screen reps actually work from: who to call next, call controls, a script, and the outcome form, plus the rules above wired in and time tracking for billing. A later addition let a rep choose between their mobile or work number for a call.",
      },
      {
        name: "Pipeline",
        status: "Complete",
        detail: "A drag-and-drop board for tracking deals, which fills in automatically once a meeting is booked, plus task tracking.",
      },
      {
        name: "Reports",
        status: "Complete",
        detail:
          "Dashboards for managers and reps, and a separate page clients can check to see how their leads are performing, without needing to ask.",
      },
      {
        name: "Client portal",
        status: "In progress",
        detail:
          "A dedicated login for clients to see their own dashboard and pipeline. Clients can look but not touch by default, and only get edit access if it's specifically turned on for them.",
      },
    ],
    scopeIntro:
      "A system like this could grow in a hundred directions. Rather than half-build several extras at once, anything not needed for the current stage was written down as a deliberate \"next\" item and left alone.",
    scopeItems: [
      {
        item: "Connecting a live phone provider",
        note: "Everything is ready for it; only the final connection to a real phone service is left.",
      },
      {
        item: "AI-written company summaries on import",
        note: "Planned, not started yet.",
      },
      { item: "Calendar sync", note: "The page exists but doesn't do anything yet." },
      {
        item: "Exporting reports as PDF",
        note: "The report itself is done; only the export button is missing.",
      },
      {
        item: "Client portal email notifications",
        note: "Deliberately left out of this round, not an oversight.",
      },
    ],
  },
};
