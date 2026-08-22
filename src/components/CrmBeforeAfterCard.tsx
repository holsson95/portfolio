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

function HubspotIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="2.4" />
      <circle cx="12" cy="5" r="1.6" />
      <circle cx="18" cy="15.5" r="1.6" />
      <circle cx="6" cy="15.5" r="1.6" />
      <path d="M12 7.4v2.2M15.9 14.3l-2.1-1.2M8.1 14.3l2.1-1.2" />
    </svg>
  );
}

function QuickbooksIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 9v6M12 9v6M16 9v6" />
      <circle cx="8" cy="9" r="0.9" fill="white" stroke="none" />
      <circle cx="16" cy="15" r="0.9" fill="white" stroke="none" />
    </svg>
  );
}

function ClickUpIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 15.5 12 10l6 5.5" />
      <path d="M6 19.5 12 14l6 5.5" />
    </svg>
  );
}

function LookerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4.5 16a7.5 7.5 0 0 1 15 0" />
      <path d="M12 16V9.5M12 16l3.2-3.6" />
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

type LegacyTool = {
  id: string;
  name: string;
  color: string;
  costPerYear: number;
  Icon: (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
};

/** Placeholder costs for a small agency's stack, swappable like the rest of the case study content. */
const legacyTools: LegacyTool[] = [
  { id: "hubspot", name: "Hubspot", color: "#FF7A59", costPerYear: 3600, Icon: HubspotIcon },
  { id: "quickbooks", name: "QuickBooks", color: "#2CA01C", costPerYear: 900, Icon: QuickbooksIcon },
  { id: "clickup", name: "ClickUp", color: "#7B68EE", costPerYear: 1200, Icon: ClickUpIcon },
  { id: "looker", name: "Looker Studio", color: "#4285F4", costPerYear: 900, Icon: LookerIcon },
];

const totalCostPerYear = legacyTools.reduce((sum, tool) => sum + tool.costPerYear, 0);

/** Placeholder hosting + cloud storage cost for the custom platform, swappable like the rest of the case study content. */
const hostingCostPerYear = 480;

function formatCost(amount: number) {
  return `$${amount.toLocaleString("en-US")}/yr`;
}

export function CrmBeforeAfterCard({ project }: { project: Project }) {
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
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {legacyTools.map((tool) => (
                <div key={tool.id} className="flex flex-col items-center gap-2">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full shadow-sm"
                    style={{ background: tool.color }}
                  >
                    <tool.Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-text">{tool.name}</span>
                  <DownArrowIcon className="h-3.5 w-3.5 text-muted" />
                  <span className="text-sm font-semibold text-text">
                    {formatCost(tool.costPerYear)}
                  </span>
                </div>
              ))}
            </div>
            <div className="rounded-full border border-border bg-bg px-4 py-1.5 text-sm text-text">
              <span className="font-semibold text-red-600">
                {formatCost(totalCostPerYear)}
              </span>{" "}
              across 4 tools
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col items-center justify-center gap-2 sm:w-auto">
            <RightArrowIcon className="hidden h-6 w-10 text-platform sm:block" />
            <DownArrowIcon className="h-6 w-6 text-platform sm:hidden" />
            <span className="whitespace-nowrap rounded-full bg-platform px-3 py-1 text-xs font-bold text-white">
              One platform
            </span>
          </div>

          <div className="flex w-full min-w-0 flex-1 flex-col gap-3 rounded-panel border border-emerald-100 bg-emerald-50/60 p-5 sm:w-auto">
            <div className="flex flex-col items-center gap-2 sm:items-start">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-platform">
                After
              </span>
              <h4 className="text-center font-display text-lg font-semibold text-text sm:text-left">
                All in one platform - with every tool tailored to their business
              </h4>
              <div className="rounded-full border border-border bg-bg px-4 py-1.5 text-sm text-text">
                Just{" "}
                <span className="font-semibold text-platform">
                  {formatCost(hostingCostPerYear)}
                </span>{" "}
                for hosting &amp; cloud storage
              </div>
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
                containerClassName="flex gap-3 overflow-x-auto pb-1"
                thumbClassName="aspect-video w-48"
                thumbRounded="rounded-control"
                sizes="192px"
              />
            )}
          </div>
        </div>

        <p className="mt-7 text-center text-sm font-medium text-text sm:text-base">
          No more paying for a whole plan just to get the one feature you actually need.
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
