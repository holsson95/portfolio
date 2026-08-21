import Link from "next/link";
import type { Project } from "@/data/projects";

export function CaseStudyHeader({ project }: { project: Project }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className="font-display text-2xl font-semibold text-text sm:text-[1.75rem]">
          {project.name}
        </h3>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-platform hover:underline"
          >
            Live link ↗
          </a>
        )}
      </div>

      <p className="mt-1 text-sm text-muted">
        {project.role} · {project.stack.join(", ")}
      </p>
    </div>
  );
}

export function CaseStudySummary({ project }: { project: Project }) {
  return (
    <div>
      <p className="leading-relaxed text-text">{project.tagline}</p>

      <ul className="mt-5 flex flex-col gap-3">
        {project.decisions.slice(0, 3).map((decision) => (
          <li key={decision.label} className="leading-relaxed">
            <span className="font-semibold text-text">{decision.label}:</span>{" "}
            <span className="text-text">{decision.detail}</span>
          </li>
        ))}
      </ul>

      <p className="mt-5 leading-relaxed text-text">
        <span className="font-semibold">Outcome: </span>
        {project.outcome}
      </p>

      {project.hasCaseStudy && (
        <Link
          href={`/case-studies/${project.slug}`}
          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-platform hover:underline"
        >
          Read the full case study →
        </Link>
      )}
    </div>
  );
}

export function CaseStudyBody({ project }: { project: Project }) {
  return (
    <div className="px-6 py-7 sm:px-8 sm:py-9">
      <CaseStudyHeader project={project} />
      <div className="mt-5">
        <CaseStudySummary project={project} />
      </div>
    </div>
  );
}
