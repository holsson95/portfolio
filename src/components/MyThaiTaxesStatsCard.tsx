import type { Project } from "@/data/projects";
import { CaseStudyHeader, CaseStudySummary } from "@/components/CaseStudyBody";

type StatsWindow = {
  shipped: string;
  impressionsPerDay: number;
  clicksPerDay: number;
};

/**
 * Google Search Console, last 3 months. Each window is labeled by what
 * shipped just before it, matching the case study write-up.
 */
const windows: StatsWindow[] = [
  { shipped: "SSR pre-render", impressionsPerDay: 11.4, clicksPerDay: 0.43 },
  { shipped: "SEO + meta tags", impressionsPerDay: 40.5, clicksPerDay: 1.42 },
  { shipped: "MCP / AI discoverability", impressionsPerDay: 192.9, clicksPerDay: 2.86 },
];

const CHART_HEIGHT = 92;
const BAR_WIDTH = 34;
const BAR_GAP = 20;

function MiniBarChart({
  title,
  values,
  formatValue,
}: {
  title: string;
  values: number[];
  formatValue: (value: number) => string;
}) {
  const max = Math.max(...values);
  const width = values.length * BAR_WIDTH + (values.length - 1) * BAR_GAP;

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center">
      <span className="text-xs font-semibold text-muted">{title}</span>
      <svg
        role="img"
        aria-label={`${title}: ${values.map((v) => formatValue(v)).join(", ")}, one bar per period, left to right`}
        viewBox={`0 0 ${width} ${CHART_HEIGHT}`}
        className="mt-2 w-full max-w-[220px]"
      >
        {values.map((value, i) => {
          const x = i * (BAR_WIDTH + BAR_GAP);
          const barHeight = Math.max((value / max) * (CHART_HEIGHT - 24), 4);
          const y = CHART_HEIGHT - barHeight;
          return (
            <g key={i}>
              <text
                x={x + BAR_WIDTH / 2}
                y={y - 6}
                textAnchor="middle"
                className="fill-text text-[10px] font-semibold"
              >
                {formatValue(value)}
              </text>
              <rect
                x={x}
                y={y}
                width={BAR_WIDTH}
                height={barHeight}
                rx={4}
                className="fill-platform"
              />
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex w-full max-w-[220px] justify-between gap-1">
        {windows.map((w) => (
          <span
            key={w.shipped}
            className="max-w-[70px] text-center text-[10px] leading-tight text-muted"
          >
            {w.shipped}
          </span>
        ))}
      </div>
    </div>
  );
}

export function MyThaiTaxesStatsCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-panel border border-border bg-surface">
      <div className="px-6 pt-7 sm:px-8 sm:pt-9">
        <CaseStudyHeader project={project} />
      </div>

      <div className="px-6 py-8 sm:px-8 sm:py-9">
        <div className="flex flex-col items-center gap-8 rounded-panel border border-border bg-bg p-6 sm:flex-row sm:items-stretch">
          <div className="flex w-full shrink-0 flex-col items-center justify-center gap-1 sm:w-auto sm:border-r sm:border-border sm:pr-8">
            <span className="font-display text-5xl font-semibold text-platform">26x</span>
            <span className="max-w-[160px] text-center text-xs text-muted">
              growth in daily search impressions over 3 months
            </span>
          </div>

          <div className="flex w-full flex-col gap-6 sm:flex-row sm:gap-8">
            <MiniBarChart
              title="Impressions / day"
              values={windows.map((w) => w.impressionsPerDay)}
              formatValue={(v) => v.toFixed(1)}
            />
            <MiniBarChart
              title="Clicks / day"
              values={windows.map((w) => w.clicksPerDay)}
              formatValue={(v) => v.toFixed(2)}
            />
          </div>
        </div>

        <table className="sr-only table-fixed">
          <caption className="whitespace-normal">
            Google Search Console daily averages by reporting window, and what shipped just before each one
          </caption>
          <thead>
            <tr>
              <th scope="col">Shipped just before</th>
              <th scope="col">Impressions / day</th>
              <th scope="col">Clicks / day</th>
            </tr>
          </thead>
          <tbody>
            {windows.map((w) => (
              <tr key={w.shipped}>
                <th scope="row">{w.shipped}</th>
                <td>{w.impressionsPerDay.toFixed(1)}</td>
                <td>{w.clicksPerDay.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-6 text-center text-sm font-medium text-text sm:text-base">
          Each SEO and AI-discoverability push visibly accelerated the curve, not just added a one-time bump.
        </p>
      </div>

      <details className="group border-t border-border">
        <summary className="flex cursor-pointer list-none items-center gap-1.5 px-6 py-4 text-sm font-semibold text-platform [&::-webkit-details-marker]:hidden sm:px-8">
          <span className="group-open:hidden">See project summary</span>
          <span className="hidden group-open:inline">Hide project summary</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <div className="px-6 pb-7 sm:px-8 sm:pb-9">
          <CaseStudySummary project={project} />
        </div>
      </details>
    </article>
  );
}
