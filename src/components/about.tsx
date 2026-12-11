import { profile } from "@/content/profile";
import { Em, Section } from "./section";
import { Reveal } from "./reveal";

export function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About"
      title={
        <>
          I build the systems that help engineers <Em>ship.</Em>
        </>
      }
    >
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-5 md:col-start-4 lg:col-span-5">
          <div className="space-y-5 text-pretty text-[1.05rem] leading-relaxed text-muted">
            {profile.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
          <blockquote className="relative border-l border-accent pl-6">
            <p className="font-serif text-2xl leading-snug text-fg sm:text-[1.7rem]">
              &ldquo;{profile.philosophy}&rdquo;
            </p>
            <footer className="eyebrow mt-5">Engineering philosophy</footer>
          </blockquote>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        {profile.principles.map((pr, i) => (
          <Reveal key={pr.title} delay={i * 0.08} className="bg-bg p-7 sm:p-8">
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-6 text-lg font-medium tracking-tight">{pr.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{pr.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
