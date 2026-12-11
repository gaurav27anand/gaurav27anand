import type { Stage } from "@/content/projects";

/**
 * Conceptual flow diagram generated from content. Horizontal on desktop,
 * vertical on mobile. Explicitly labelled as conceptual.
 */
export function FlowDiagram({ title, stages }: { title: string; stages: Stage[] }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-sunken">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="eyebrow">{title}</span>
        <span className="font-mono text-[0.65rem] uppercase tracking-wider text-subtle">Conceptual diagram</span>
      </div>

      <div className="bg-grid relative px-5 py-10 sm:px-8 [mask-image:none]">
        {/* connector + travelling pulse: vertical on mobile, horizontal on md+ */}
        <div className="absolute bottom-10 left-[calc(1.25rem+11px)] top-10 w-px overflow-hidden bg-line-strong md:hidden" aria-hidden>
          <div className="h-12 w-px bg-gradient-to-b from-transparent via-accent to-transparent animate-[travel-y_3.2s_ease-in-out_infinite]" />
        </div>
        <div className="absolute left-[8%] right-[8%] top-[calc(2.5rem+11px)] hidden h-px overflow-hidden bg-line-strong md:block" aria-hidden>
          <div className="h-px w-[10%] bg-gradient-to-r from-transparent via-accent to-transparent animate-[travel-x_3.6s_ease-in-out_infinite]" />
        </div>

        <ol className="relative grid gap-6 md:grid-cols-6 md:gap-3">
          {stages.map((s, i) => (
            <li
              key={s.label}
              className="relative flex gap-4 md:flex-col md:items-center md:text-center"
            >
              <span className="relative z-10 grid size-[23px] shrink-0 place-items-center rounded-full border border-accent/60 bg-sunken font-mono text-[0.6rem] text-accent">
                {i + 1}
              </span>
              <div className="md:mt-3">
                <p className="text-sm font-medium tracking-tight">{s.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-subtle md:px-1">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="border-t border-line px-5 py-3 text-xs text-subtle">
        A simplified model of the flow for explanation only. It does not depict production systems or internal architecture.
      </figcaption>
    </figure>
  );
}
