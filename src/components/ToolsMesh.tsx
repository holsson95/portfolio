"use client";

import { useEffect, useRef, useState } from "react";
import type { SVGProps } from "react";

type ToolNode = {
  id: string;
  label: string;
  color: string;
  angleDeg: number;
  // Multiplies the base radius for this node only, so individual nodes can
  // be pushed further out from the hub without changing the others.
  radiusScale?: number;
  Icon: (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
};

function PeopleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M15.5 14.2c2.4.4 4.5 2.4 4.5 5.3" />
    </svg>
  );
}

function BriefcaseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="8" width="18" height="11" rx="2" />
      <path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
    </svg>
  );
}

function ClipboardIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 3.5h6a1 1 0 0 1 1 1V6H8V4.5a1 1 0 0 1 1-1Z" />
      <path d="M8.5 11h7M8.5 14.5h7M8.5 18h4.5" />
    </svg>
  );
}

function CalculatorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8" />
      <circle cx="8.3" cy="12" r="0.9" fill="white" stroke="none" />
      <circle cx="12" cy="12" r="0.9" fill="white" stroke="none" />
      <circle cx="15.7" cy="12" r="0.9" fill="white" stroke="none" />
      <circle cx="8.3" cy="15.5" r="0.9" fill="white" stroke="none" />
      <circle cx="12" cy="15.5" r="0.9" fill="white" stroke="none" />
      <circle cx="15.7" cy="15.5" r="0.9" fill="white" stroke="none" />
    </svg>
  );
}

function PackageIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3 4 7v10l8 4 8-4V7z" />
      <path d="M4 7l8 4 8-4M12 11v10" />
    </svg>
  );
}

const tools: ToolNode[] = [
  { id: "crm", label: "CRM", color: "var(--node-crm)", angleDeg: -55, radiusScale: 1.15, Icon: PeopleIcon },
  { id: "hr", label: "HR / ops", color: "var(--node-hr)", angleDeg: -35, Icon: BriefcaseIcon },
  { id: "projects", label: "Project mgmt", color: "var(--node-projects)", angleDeg: 0, Icon: ClipboardIcon },
  { id: "accounting", label: "Accounting", color: "var(--node-accounting)", angleDeg: 35, Icon: CalculatorIcon },
  { id: "inventory", label: "Inventory", color: "var(--node-inventory)", angleDeg: 55, radiusScale: 1.15, Icon: PackageIcon },
];

// The hub ("Your platform") sits near the left edge of the mesh so the tool
// nodes fan out to the right, and a photo can overlap the mesh's left side.
// The container is wider than it is tall, so the fan uses separate x/y
// radii (an ellipse) to reach further right without pushing nodes outside
// the shorter vertical space.
const HUB_LEFT_PCT = 5;
// Below `sm`, the hub box is a fixed 108px wide — at HUB_LEFT_PCT's desktop
// value that box runs off the left edge of a narrow phone. Use a larger
// left offset on small screens instead of one value that compromises both.
const HUB_LEFT_PCT_MOBILE = 18;
const HUB_TOP_PCT = 43;
const RADIUS_X_PCT = 78;
const RADIUS_Y_PCT = 40;
// Arc across the top-inside of a tool bubble (100x100 viewBox), used to curve
// each tool's label along the inner rim rather than showing it in a tooltip.
const LABEL_ARC_PATH = "M18.05,38.37 A34,34 0 0,1 81.95,38.37";
const HUB_START_MS = 50;
const HUB_ANIM_MS = 550;
// Tool nodes start expanding outward from the hub only once the hub has
// finished popping in, so "Your platform" reads as the origin the tools
// spring from rather than a destination the tools converge on.
const NODES_START_MS = HUB_START_MS + HUB_ANIM_MS + 150;
const NODE_STAGGER_MS = 120;
const NODE_ANIM_MS = 550;
const LINE_DRAW_MS = 450;
// Each node's connecting line begins drawing just before that node finishes
// landing, so the line and the node arrive together instead of the line
// trailing in afterward.
const LINE_LEAD_MS = 150;
const nodeDelay = (i: number) => NODES_START_MS + i * NODE_STAGGER_MS;
const nodeLandTime = (i: number) => nodeDelay(i) + NODE_ANIM_MS;
const lineDelay = (i: number) => nodeLandTime(i) - LINE_LEAD_MS;
const SETTLE_MS = lineDelay(tools.length - 1) + LINE_DRAW_MS + 300;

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

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    setIsMobile(mq.matches);
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isMobile;
}

// Rounded to a fixed precision so server and client renders produce
// identical strings — Math.cos/Math.sin can differ in their last digit
// between Node's and the browser's libm, which otherwise trips React's
// hydration mismatch check.
function round(n: number) {
  return Math.round(n * 1e6) / 1e6;
}

function position(angleDeg: number, hubLeftPct: number, radiusScale = 1) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: round(hubLeftPct + RADIUS_X_PCT * radiusScale * Math.cos(rad)),
    top: round(HUB_TOP_PCT + RADIUS_Y_PCT * radiusScale * Math.sin(rad)),
  };
}

export function ToolsMesh() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const hubLeftPct = isMobile ? HUB_LEFT_PCT_MOBILE : HUB_LEFT_PCT;
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"pre" | "intro" | "settled">("pre");
  // Whether the hub / each tool node has finished its own pop/expand-in.
  // Tracked with real timers rather than leaning on CSS
  // animation-fill-mode: forwards to hold opacity across the whole
  // sequence — the hub now finishes its pop long before the sequence
  // settles, and over that longer idle gap the held animation state isn't
  // reliable, so opacity needs an explicit source of truth.
  const [hubRevealed, setHubRevealed] = useState(false);
  const [nodesRevealed, setNodesRevealed] = useState<boolean[]>(() => tools.map(() => false));
  const hasPlayedRef = useRef(false);
  const canReplayRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setPhase("settled");
      setHubRevealed(true);
      setNodesRevealed(tools.map(() => true));
      hasPlayedRef.current = true;
      return;
    }

    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    schedule(() => setPhase("intro"), 50);
    schedule(() => setHubRevealed(true), HUB_START_MS + HUB_ANIM_MS);
    tools.forEach((_, i) => {
      schedule(() => {
        setNodesRevealed((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, nodeLandTime(i));
    });
    schedule(() => {
      setPhase("settled");
      hasPlayedRef.current = true;
    }, SETTLE_MS);

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    let wasVisible = true;
    let timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && wasVisible && hasPlayedRef.current) {
          canReplayRef.current = true;
        }
        if (entry.isIntersecting && canReplayRef.current) {
          canReplayRef.current = false;
          timers.forEach((t) => window.clearTimeout(t));
          timers = [];
          // Reset nodes to the hub (no transition) first, then flip to
          // "intro" on the next paint so the left/top change from hub to
          // final position actually triggers the expand-out transition
          // instead of a no-op (values would otherwise already be final).
          setPhase("pre");
          setHubRevealed(false);
          setNodesRevealed(tools.map(() => false));
          requestAnimationFrame(() => {
            requestAnimationFrame(() => setPhase("intro"));
          });
          timers.push(window.setTimeout(() => setHubRevealed(true), HUB_START_MS + HUB_ANIM_MS));
          tools.forEach((_, i) => {
            timers.push(
              window.setTimeout(() => {
                setNodesRevealed((prev) => {
                  const next = [...prev];
                  next[i] = true;
                  return next;
                });
              }, nodeLandTime(i)),
            );
          });
          timers.push(window.setTimeout(() => setPhase("settled"), SETTLE_MS + 100));
        }
        wasVisible = entry.isIntersecting;
      },
      { threshold: 0.4 },
    );
    observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reducedMotion]);

  const showEndState = phase === "settled" || reducedMotion;
  const introRunning = phase === "intro";

  return (
    <div className="relative z-0 h-full w-full max-w-[760px]">
      <span className="sr-only">
        Diagram: CRM, HR, project management, accounting, and inventory tools
        connecting into one custom platform.
      </span>

      <div
        ref={containerRef}
        aria-hidden="true"
        className="relative aspect-[3/2] w-full"
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            {tools.map((tool) => (
              <marker
                key={tool.id}
                id={`arrow-${tool.id}`}
                markerWidth="6"
                markerHeight="6"
                refX="4.5"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L6,3 L0,6 Z" fill={tool.color} opacity={0.7} />
              </marker>
            ))}
          </defs>
          {tools.map((tool, i) => {
            const { left, top } = position(tool.angleDeg, hubLeftPct, tool.radiusScale);
            const dx = hubLeftPct - left;
            const dy = HUB_TOP_PCT - top;
            const len = Math.hypot(dx, dy);
            const ux = dx / len;
            const uy = dy / len;
            const startX = round(left + ux * 7);
            const startY = round(top + uy * 7);
            const endX = round(hubLeftPct - ux * 14);
            const endY = round(HUB_TOP_PCT - uy * 14);
            const lineLen = round(Math.hypot(endX - startX, endY - startY));
            const delay = showEndState ? 0 : lineDelay(i);
            return (
              <line
                key={tool.id}
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke={tool.color}
                strokeOpacity={0.55}
                strokeWidth={0.6}
                strokeLinecap="round"
                markerEnd={`url(#arrow-${tool.id})`}
                vectorEffect="non-scaling-stroke"
                style={
                  showEndState
                    ? undefined
                    : {
                        strokeDasharray: lineLen,
                        strokeDashoffset: introRunning ? 0 : lineLen,
                        transition: introRunning
                          ? `stroke-dashoffset ${LINE_DRAW_MS}ms ease-out ${delay}ms`
                          : "none",
                      }
                }
              />
            );
          })}
        </svg>

        {tools.map((tool, i) => {
          const { left, top } = position(tool.angleDeg, hubLeftPct);
          const delay = nodeDelay(i);
          const floatDuration = 2500 + i * 220;
          const floatDelay = i * 300;
          // While at rest before the intro plays, each node sits directly on
          // the hub so the expand-out motion reads as springing from "Your
          // platform" rather than fading in already in place.
          const atHub = phase === "pre";
          return (
            <div
              key={tool.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${atHub ? hubLeftPct : left}%`,
                top: `${atHub ? HUB_TOP_PCT : top}%`,
                transition:
                  !atHub && !showEndState
                    ? `left ${NODE_ANIM_MS}ms cubic-bezier(.34,1.56,.64,1) ${delay}ms, top ${NODE_ANIM_MS}ms cubic-bezier(.34,1.56,.64,1) ${delay}ms`
                    : "none",
              }}
            >
              <div
                tabIndex={0}
                aria-label={tool.label}
                className="tool-node group flex h-[73px] w-[73px] items-center justify-center rounded-full shadow-md outline-none sm:h-[83px] sm:w-[83px]"
                style={{
                  background: tool.color,
                  opacity: showEndState || nodesRevealed[i] ? 1 : 0,
                  animation:
                    !showEndState && introRunning
                      ? `node-in ${NODE_ANIM_MS}ms cubic-bezier(.34,1.56,.64,1) ${delay}ms forwards`
                      : phase === "settled" && !reducedMotion
                        ? `node-float ${floatDuration}ms ease-in-out ${floatDelay}ms infinite`
                        : undefined,
                }}
              >
                <svg
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                >
                  <path id={`label-arc-${tool.id}`} d={LABEL_ARC_PATH} fill="none" />
                  <text
                    fill="white"
                    fontSize="10"
                    fontWeight={700}
                    letterSpacing="0.2"
                  >
                    <textPath
                      href={`#label-arc-${tool.id}`}
                      startOffset="50%"
                      textAnchor="middle"
                    >
                      {tool.label}
                    </textPath>
                  </text>
                </svg>
                <tool.Icon className="relative h-6 w-6 translate-y-2 sm:h-7 sm:w-7" />
              </div>
            </div>
          );
        })}

        <div
          className="absolute flex h-[68px] w-[108px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border-2 border-dashed bg-bg px-2 text-center text-sm font-bold leading-tight text-platform shadow-sm sm:h-[84px] sm:w-[132px] sm:px-3 sm:text-base lg:h-[96px] lg:w-[150px] lg:text-lg"
          style={{
            left: `${hubLeftPct}%`,
            top: `${HUB_TOP_PCT}%`,
            borderColor: "var(--color-platform)",
            opacity: showEndState || hubRevealed ? 1 : 0,
            animation:
              !showEndState && phase === "intro"
                ? `hub-pulse ${HUB_ANIM_MS}ms cubic-bezier(.34,1.56,.64,1) ${HUB_START_MS}ms forwards`
                : undefined,
          }}
        >
          YOUR PLATFORM
        </div>
      </div>
    </div>
  );
}
