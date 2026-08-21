const skillGroups = [
  {
    category: "Architecture",
    items: [
      "Multi-tenant data modeling",
      "Permission scopes & row-level security",
      "Audit trails & immutable event logs",
      "Schema design for evolving business rules",
    ],
  },
  {
    category: "Backend",
    items: [
      "PostgreSQL",
      "Prisma",
      "REST & RPC API design",
      "Background jobs & scheduled processing",
    ],
  },
  {
    category: "Frontend",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Delivery",
    items: [
      "AI-accelerated implementation (Claude Code)",
      "Client-facing scoping & requirements",
      "Vercel deployment & environment management",
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-[1200px] px-6 py-16 sm:py-20"
    >
      <span className="text-sm font-medium text-platform">Skills</span>
      <h2 className="mt-2 mb-10 font-display text-3xl font-semibold text-text sm:mb-12 sm:text-4xl">
        What I actually use
      </h2>

      <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <h3 className="border-b border-border pb-3 text-sm font-semibold text-text">
              {group.category}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {group.items.map((item) => (
                <li key={item} className="text-sm text-text/90">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
