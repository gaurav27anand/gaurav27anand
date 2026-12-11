import { Award } from "lucide-react";
import { journey } from "@/content/experience";
import { cn } from "@/lib/utils";
import { Em, Section } from "./section";
import { Reveal } from "./reveal";

export function Journey() {
  return (
    <Section
      id="journey"
      index="04"
      label="Professional journey"
      title={
        <>
          Twelve years, one consistent thread: <Em>engineering leverage.</Em>
        </>
      }
      lede="From shell scripts and job schedulers to developer platforms and applied AI. Four companies, one habit: automate whatever slows engineers down."
    >
      <ol className="relative">
        {journey.map((entry) => (
          <li key={entry.organisation} className="relative grid md:grid-cols-12 md:gap-8">
            <Reveal className="hidden md:col-span-3 md:block md:pt-1">
              <p className="font-mono text-xs text-accent">Chapter {entry.chapter}</p>
              <p className="mt-3 font-mono text-xs text-muted">{entry.period}</p>
              {entry.duration && <p className="mt-1 font-mono text-xs text-subtle">{entry.duration}</p>}
            </Reveal>

            <div className="relative pb-14 pl-9 md:col-span-9 md:pl-12 [li:last-child_&]:pb-0">
              <span className="absolute bottom-0 left-[5px] top-2 w-px bg-line [li:last-child_&]:hidden" aria-hidden />
              <span
                className={cn(
                  "absolute left-0 top-2 size-[11px] rounded-full border",
                  entry.current
                    ? "animate-[soft-pulse_2.8s_ease-in-out_infinite] border-accent bg-accent"
                    : entry.placeholder
                      ? "border-dashed border-line-strong bg-bg"
                      : "border-line-strong bg-bg",
                )}
                aria-hidden
              />
              <p className="mb-3 font-mono text-xs text-subtle md:hidden">
                <span className="text-accent">Chapter {entry.chapter}</span> · {entry.period}
                {entry.duration ? ` · ${entry.duration}` : ""}
              </p>

              <Reveal delay={0.05}>
                <article
                  className={cn(
                    "rounded-2xl p-6 sm:p-8",
                    entry.placeholder ? "placeholder-mark" : "border border-line bg-elev/40",
                  )}
                >
                  <p className="font-serif text-2xl italic leading-snug text-fg sm:text-[1.75rem]">{entry.headline}</p>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                    <h3 className="text-xl font-medium tracking-tight">{entry.organisation}</h3>
                    {entry.current && (
                      <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-accent">
                        Current
                      </span>
                    )}
                  </div>
                  {entry.team && <p className="mt-1 text-sm text-muted">{entry.team}</p>}
                  <p className="mt-1 font-mono text-xs text-subtle">{entry.role}</p>

                  <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted">{entry.summary}</p>

                  {entry.phases && (
                    <ol className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                      {entry.phases.map((phase, i) => (
                        <li key={phase.title} className="bg-bg p-5 sm:p-6 sm:[&:last-child:nth-child(odd)]:col-span-2">
                          <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-wider text-subtle">
                            <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                            {phase.title}
                          </p>
                          <ul className="mt-4 space-y-2.5">
                            {phase.points.map((pt) => (
                              <li key={pt} className="flex gap-3 text-sm leading-relaxed text-muted">
                                <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ol>
                  )}

                  {entry.highlights && (
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {entry.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  {entry.recognition && (
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Recognition">
                      {entry.recognition.map((r) => (
                        <li
                          key={r}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] text-muted"
                        >
                          <Award className="size-3 text-accent" aria-hidden />
                          {r}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
