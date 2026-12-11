"use client";

import { useReducedMotion } from "motion/react";

type Node = { id: string; x: number; y: number; label: string; sub: string; mine?: boolean };

const W = 124;
const H = 50;

const nodes: Node[] = [
  { id: "commit", x: 16, y: 34, label: "commit", sub: "pull request" },
  { id: "owners", x: 178, y: 34, label: "codeowners", sub: "ownership · labels", mine: true },
  { id: "review", x: 340, y: 34, label: "review", sub: "assigned owners" },
  { id: "ai", x: 16, y: 160, label: "ai analysis", sub: "agentic triage", mine: true },
  { id: "ci", x: 178, y: 160, label: "ci pipelines", sub: "on-prem runners", mine: true },
  { id: "merge", x: 340, y: 286, label: "merge", sub: "checks + approvals" },
];

// Connections between nodes (paths drawn in the 480 × 360 viewBox)
const edges = [
  { id: "e1", d: `M${16 + W} 59 H178` },
  { id: "e2", d: `M${178 + W} 59 H340` },
  { id: "e3", d: `M78 84 V122 H240 V160` },
  { id: "e4", d: "M178 185 H140", dashed: true },
  { id: "e5", d: `M${178 + W} 185 H372 V286` },
  { id: "e6", d: "M432 84 V286" },
];

/**
 * fig. 01: a conceptual map of the commit-to-merge path, highlighting where
 * Gaurav's work sits. Intentionally generic: not a production architecture.
 */
export function HeroSchematic() {
  const reduce = useReducedMotion();

  return (
    <figure className="relative rounded-2xl border border-line bg-elev/60 p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="eyebrow">fig. 01 · commit → merge</span>
        <span className="font-mono text-[0.65rem] uppercase tracking-wider text-subtle">conceptual</span>
      </div>

      <svg
        viewBox="0 0 480 360"
        className="h-auto w-full"
        role="img"
        aria-labelledby="schematic-title schematic-desc"
      >
        <title id="schematic-title">Conceptual commit-to-merge workflow</title>
        <desc id="schematic-desc">
          A pull request flows through ownership resolution and review, and through CI pipelines on on-premises
          runners, before merging. Failed builds are routed to AI analysis. Highlighted nodes are systems Gaurav
          built or helped build.
        </desc>

        <defs>
          <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" className="fill-line-strong" />
          </pattern>
        </defs>
        <rect width="480" height="360" fill="url(#dots)" opacity="0.6" />

        {edges.map((e) => (
          <path
            key={e.id}
            id={e.id}
            d={e.d}
            fill="none"
            className={e.dashed ? "stroke-accent" : "stroke-line-strong"}
            strokeWidth={1}
            strokeDasharray={e.dashed ? "3 4" : undefined}
          />
        ))}

        <text x="159" y="205" textAnchor="middle" className="fill-accent font-mono text-[8px] uppercase tracking-wider">
          on fail
        </text>

        {!reduce &&
          edges.map((e, i) => (
            <circle key={`p-${e.id}`} r="2.2" className={e.dashed ? "fill-accent" : "fill-fg"}>
              <animateMotion dur={`${2.6 + (i % 3) * 0.7}s`} begin={`-${i * 0.45}s`} repeatCount="indefinite">
                <mpath href={`#${e.id}`} />
              </animateMotion>
            </circle>
          ))}

        {nodes.map((n, i) => (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
            <rect
              width={W}
              height={H}
              rx="8"
              className={n.mine ? "fill-elev stroke-accent" : "fill-elev stroke-line-strong"}
              strokeWidth={1}
            />
            <text x="12" y="21" className="fill-fg font-mono text-[12px]">
              {n.label}
            </text>
            <text x="12" y="37" className="fill-subtle font-mono text-[9px]">
              {n.sub}
            </text>
            <text x={W - 10} y="21" textAnchor="end" className="fill-subtle font-mono text-[8px]">
              {String(i + 1).padStart(2, "0")}
            </text>
          </g>
        ))}
      </svg>

      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs text-subtle">
        <span className="flex items-center gap-2">
          <span className="inline-block size-2.5 rounded-sm border border-accent" aria-hidden />
          Systems I&apos;ve built or helped build
        </span>
        <span className="font-mono text-[0.65rem]">Illustrative, not a production diagram</span>
      </figcaption>
    </figure>
  );
}
