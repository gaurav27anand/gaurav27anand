import type { Stage } from "@/content/projects";

/** Compact, decorative version of a project's conceptual flow, used on cards. */
export function StageStrip({ stages }: { stages: Stage[] }) {
  return (
    <div className="relative" aria-hidden>
      <div className="absolute left-[6px] right-[6px] top-[5px] h-px bg-line-strong" />
      <div className="absolute left-0 top-[3px] h-[5px] w-10 rounded-full bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:animate-[travel-x_2.4s_ease-in-out_infinite] group-hover:opacity-100" />
      <ol className="relative flex justify-between">
        {stages.map((s, i) => (
          <li key={s.label} className="flex flex-col items-center gap-2">
            <span className="size-[11px] rounded-full border border-line-strong bg-bg transition-colors duration-300 group-hover:border-accent" style={{ transitionDelay: `${i * 60}ms` }} />
            <span className="hidden font-mono text-[0.6rem] uppercase tracking-wider text-subtle sm:block">{s.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
