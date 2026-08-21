import { projects } from "@/data/projects";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CrmBeforeAfterCard } from "@/components/CrmBeforeAfterCard";
import { StudentSafeBeforeAfterCard } from "@/components/StudentSafeBeforeAfterCard";
import { MyThaiTaxesStatsCard } from "@/components/MyThaiTaxesStatsCard";

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="mx-auto w-full max-w-[1200px] px-6 py-16 sm:py-20"
    >
      <div className="mb-10 sm:mb-12">
        <span className="text-sm font-medium text-platform">Case studies</span>
        <h2 className="mt-2 font-display text-3xl font-semibold text-text sm:text-4xl">
          Systems built for a specific business
        </h2>
      </div>

      <div className="flex flex-col gap-6 sm:gap-8">
        {projects.map((project) => {
          if (project.slug === "leadforce-crm") {
            return <CrmBeforeAfterCard key={project.slug} project={project} />;
          }
          if (project.slug === "studentsafe") {
            return <StudentSafeBeforeAfterCard key={project.slug} project={project} />;
          }
          if (project.slug === "mythaitaxes") {
            return (
              <div key={project.slug} className="flex flex-col gap-6 sm:gap-8">
                <div className="border-t border-border pt-10 sm:pt-12">
                  <span className="text-sm font-medium text-platform">Other projects</span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-text sm:text-3xl">
                    Built on my own, outside client work
                  </h3>
                </div>
                <MyThaiTaxesStatsCard project={project} />
              </div>
            );
          }
          return <CaseStudyCard key={project.slug} project={project} />;
        })}
      </div>
    </section>
  );
}
