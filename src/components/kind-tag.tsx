import type { ProjectKind } from "@/content/projects";
import { cn } from "@/lib/utils";

const styles: Record<ProjectKind, string> = {
  Professional: "border-line-strong text-fg",
  "Independent research": "border-line-strong text-muted border-dashed",
};

/** Distinguishes professional and independent work everywhere it appears. */
export function KindTag({ kind, className }: { kind: ProjectKind; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider",
        styles[kind],
        className,
      )}
    >
      {kind}
    </span>
  );
}
