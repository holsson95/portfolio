import type { Project } from "@/data/projects";
import { CaseStudyBody } from "@/components/CaseStudyBody";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";

export function CaseStudyCard({ project }: { project: Project }) {
  return (
    <article className="grid grid-cols-1 overflow-hidden rounded-panel border border-border bg-surface sm:grid-cols-[220px_1fr]">
      {project.screenshots && project.screenshots.length > 0 && (
        <ScreenshotGallery
          screenshots={project.screenshots}
          containerClassName="flex gap-3 overflow-x-auto border-b border-border bg-bg p-4 sm:flex-col sm:overflow-x-visible sm:overflow-y-auto sm:border-r sm:border-b-0 sm:p-4"
          thumbClassName="aspect-video w-40 sm:w-full"
          thumbRounded="rounded-control"
          sizes="(min-width: 640px) 220px, 160px"
        />
      )}

      <CaseStudyBody project={project} />
    </article>
  );
}
