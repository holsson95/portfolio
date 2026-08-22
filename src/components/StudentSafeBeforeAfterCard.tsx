"use client";

import { useEffect, useRef, useState } from "react";
import type { SVGProps } from "react";
import type { Project } from "@/data/projects";
import { CaseStudyHeader, CaseStudySummary } from "@/components/CaseStudyBody";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";

const AUTO_SCROLL_PX_PER_SEC = 16;
const RESUME_DELAY_MS = 2200;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function FolderIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 6.5a1.5 1.5 0 0 1 1.5-1.5H10l2 2h6.5A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5Z" />
    </svg>
  );
}

function UnlockedIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M7 11V8a5 5 0 0 1 9.5-2.2" />
    </svg>
  );
}

function ShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3.5 5 6v5.5c0 4.2 3 7.4 7 9 4-1.6 7-4.8 7-9V6Z" />
    </svg>
  );
}

function DownArrowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 4v14M6 13l6 6 6-6" />
    </svg>
  );
}

function RightArrowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 12h34M28 5l8 7-8 7" />
    </svg>
  );
}

function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

const beforeItems = [
  { id: "paper", name: "Paper files", Icon: FolderIcon },
  { id: "portal", name: "Shared portal", Icon: UnlockedIcon },
];

const accessTiers = ["Counselor", "Coordinator", "District", "App admin"];

/** Placeholder pricing for a comparable licensed case-management platform, swappable like the rest of the case study content. */
const comparablePlatformCostPerYear = 4800;

/** Placeholder hosting + cloud storage cost for the custom platform, swappable like the rest of the case study content. */
const hostingCostPerYear = 420;

function formatCost(amount: number) {
  return `$${amount.toLocaleString("en-US")}/yr`;
}

export function StudentSafeBeforeAfterCard({ project }: { project: Project }) {
  const reducedMotion = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (reducedMotion) return;
    const el = scrollerRef.current;
    if (!el) return;

    let raf: number;
    let last = performance.now();
    const step = (now: number) => {
      const dt = now - last;
      last = now;
      if (!pausedRef.current && el.scrollWidth > el.clientWidth) {
        el.scrollLeft += (AUTO_SCROLL_PX_PER_SEC * dt) / 1000;
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 1) {
          el.scrollLeft = 0;
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  const pauseAutoScroll = () => {
    pausedRef.current = true;
    window.clearTimeout(resumeTimerRef.current);
  };
  const scheduleResume = () => {
    window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, RESUME_DELAY_MS);
  };

  return (
    <article className="overflow-hidden rounded-panel border border-border bg-surface">
      <div className="px-6 pt-7 sm:px-8 sm:pt-9">
        <CaseStudyHeader project={project} />
      </div>

      <div className="px-6 py-8 sm:px-8 sm:py-9">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-stretch sm:gap-8">
          <div className="flex w-full flex-col items-center gap-5 rounded-panel border border-red-100 bg-red-50/60 p-5 sm:w-auto">
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-red-600">
              Before
            </span>
            <div className="flex gap-6">
              {beforeItems.map((item) => (
                <div key={item.id} className="flex flex-col items-center gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-400 shadow-sm">
                    <item.Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-text">{item.name}</span>
                </div>
              ))}
            </div>
            <div className="rounded-full border border-border bg-bg px-4 py-1.5 text-sm text-red-600">
              No access control
            </div>
            <div className="rounded-full border border-border bg-bg px-4 py-1.5 text-sm text-text">
              <span className="font-semibold text-red-600">
                {formatCost(comparablePlatformCostPerYear)}
              </span>{" "}
              for a comparable licensed platform
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col items-center justify-center gap-2 sm:w-auto">
            <RightArrowIcon className="hidden h-6 w-10 text-platform sm:block" />
            <DownArrowIcon className="h-6 w-6 text-platform sm:hidden" />
            <span className="whitespace-nowrap rounded-full bg-platform px-3 py-1 text-xs font-bold text-white">
              Role-based access
            </span>
          </div>

          <div className="flex w-full min-w-0 flex-1 flex-col items-center gap-4 rounded-panel border border-emerald-100 bg-emerald-50/60 p-5 sm:w-auto sm:items-start">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-platform">
              After
            </span>
            <h4 className="flex items-center gap-2 text-center font-display text-lg font-semibold text-text sm:text-left">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-platform">
                <ShieldIcon className="h-4 w-4" />
              </span>
              One system, access scoped by role
            </h4>
            <div className="rounded-full border border-border bg-bg px-4 py-1.5 text-sm text-text">
              Just{" "}
              <span className="font-semibold text-platform">
                {formatCost(hostingCostPerYear)}
              </span>{" "}
              for hosting &amp; cloud storage
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {accessTiers.map((tier) => (
                <span
                  key={tier}
                  className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-text"
                >
                  {tier}
                </span>
              ))}
            </div>
            {project.screenshots && project.screenshots.length > 0 && (
              <ScreenshotGallery
                screenshots={project.screenshots}
                containerRef={scrollerRef}
                containerProps={{
                  onPointerDown: pauseAutoScroll,
                  onPointerUp: scheduleResume,
                  onPointerLeave: scheduleResume,
                  onTouchStart: pauseAutoScroll,
                  onTouchEnd: scheduleResume,
                  onWheel: () => {
                    pauseAutoScroll();
                    scheduleResume();
                  },
                }}
                containerClassName="flex w-full gap-3 overflow-x-auto pb-1"
                thumbClassName="aspect-video w-48"
                thumbRounded="rounded-control"
                sizes="192px"
              />
            )}
          </div>
        </div>

        <p className="mt-7 text-center text-sm font-medium text-text sm:text-base">
          Built for this district&apos;s exact rules, not generic software that only covers part of the job.
        </p>
      </div>

      <details className="group border-t border-border">
        <summary className="flex cursor-pointer list-none items-center gap-1.5 px-6 py-4 text-sm font-semibold text-platform [&::-webkit-details-marker]:hidden sm:px-8">
          <span className="group-open:hidden">See project summary</span>
          <span className="hidden group-open:inline">Hide project summary</span>
          <ChevronDownIcon className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <div className="px-6 pb-7 sm:px-8 sm:pb-9">
          <CaseStudySummary project={project} />
        </div>
      </details>
    </article>
  );
}
