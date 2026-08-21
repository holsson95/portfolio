import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { projects } from "@/data/projects";
import { caseStudyDetails } from "@/data/caseStudyDetail";

export function generateStaticParams() {
  return projects.filter((p) => p.hasCaseStudy).map((p) => ({ slug: p.slug }));
}

function getData(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  const detail = caseStudyDetails[slug];
  if (!project || !detail || !project.hasCaseStudy) return null;
  return { project, detail };
}

export async function generateMetadata(
  props: PageProps<"/case-studies/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const data = getData(slug);
  if (!data) return {};
  return {
    title: `${data.project.name} | Hannah Olsson`,
    description: data.project.tagline,
  };
}

export default async function CaseStudyPage(props: PageProps<"/case-studies/[slug]">) {
  const { slug } = await props.params;
  const data = getData(slug);
  if (!data) notFound();

  const { project, detail } = data;

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-[900px] px-6 py-14 sm:py-20">
          <Link
            href="/#case-studies"
            className="text-sm font-medium text-platform hover:underline"
          >
            ← Back to case studies
          </Link>

          <p className="mt-8 text-sm font-medium text-platform">Case study</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-text sm:text-4xl">
            {project.name}
          </h1>
          <p className="mt-4 max-w-[65ch] leading-relaxed text-text">{detail.intro}</p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 rounded-panel border border-border bg-surface p-6 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-muted">Role</dt>
              <dd className="mt-1 text-sm font-medium text-text">{detail.role}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Stack</dt>
              <dd className="mt-1 text-sm font-medium text-text">{detail.stack}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Status</dt>
              <dd className="mt-1 text-sm font-medium text-text">{detail.status}</dd>
            </div>
          </dl>

          {project.screenshots && project.screenshots.length > 0 && (
            <ScreenshotGallery
              screenshots={project.screenshots}
              containerClassName="mt-10 flex gap-4 overflow-x-auto pb-2"
              thumbClassName="aspect-video w-64"
              thumbRounded="rounded-panel"
              sizes="256px"
            />
          )}

          <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {detail.stats.map((stat) => (
              <div key={stat.label} className="rounded-panel border border-border bg-surface p-5">
                <div className="font-display text-2xl font-semibold text-text">{stat.value}</div>
                <div className="mt-1 text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-text">
              The core problem
            </h2>
            <p className="mt-4 leading-relaxed text-text">{detail.coreProblemIntro}</p>

            <div className="mt-6 flex flex-col gap-4">
              {detail.outcomeTable.map((row) => (
                <div
                  key={row.outcome}
                  className="rounded-panel border border-border bg-surface p-5"
                >
                  <div className="font-semibold text-text">{row.outcome}</div>
                  <div className="mt-1 leading-relaxed text-muted">{row.result}</div>
                </div>
              ))}
            </div>

            <p className="mt-6 leading-relaxed text-text">{detail.coreProblemFollowup}</p>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-text">Architecture</h2>
            <p className="mt-4 leading-relaxed text-text">{detail.architectureIntro}</p>

            <div className="mt-6 flex flex-col gap-6">
              {detail.decisions.map((decision) => (
                <div key={decision.heading}>
                  <h3 className="font-semibold text-text">{decision.heading}</h3>
                  <p className="mt-2 leading-relaxed text-text">{decision.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-text">What&apos;s built</h2>
            <p className="mt-4 leading-relaxed text-text">{detail.phasesIntro}</p>

            <ol className="mt-6 flex flex-col gap-4">
              {detail.phases.map((phase, i) => (
                <li key={phase.name} className="rounded-panel border border-border bg-surface p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="font-semibold text-text">
                      {i + 1}. {phase.name}
                    </span>
                    <span
                      className={
                        phase.status === "Complete"
                          ? "text-xs font-semibold text-platform"
                          : "text-xs font-semibold text-highlight"
                      }
                    >
                      {phase.status}
                    </span>
                  </div>
                  <p className="mt-2 leading-relaxed text-muted">{phase.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-text">Scope discipline</h2>
            <p className="mt-4 leading-relaxed text-text">{detail.scopeIntro}</p>

            <div className="mt-6 flex flex-col gap-4">
              {detail.scopeItems.map((scope) => (
                <div key={scope.item} className="rounded-panel border border-border bg-surface p-5">
                  <div className="font-semibold text-text">{scope.item}</div>
                  <div className="mt-1 leading-relaxed text-muted">{scope.note}</div>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-16 border-t border-border pt-8">
            <Link href="/#case-studies" className="text-sm font-medium text-platform hover:underline">
              ← Back to case studies
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
