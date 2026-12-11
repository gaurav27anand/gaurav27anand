import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import { Em, Section } from "./section";
import { Reveal } from "./reveal";
import { KindTag } from "./kind-tag";
import { StageStrip } from "./stage-strip";

function ProjectCard({ project, index, featured }: { project: Project; index: number; featured?: boolean }) {
  return (
    <Link
      href={`/work/${project.slug}/`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-elev/40 p-7 transition-[border-color,background-color,transform] duration-500 hover:-translate-y-0.5 hover:border-line-strong hover:bg-elev sm:p-8",
        featured && "lg:grid lg:grid-cols-12 lg:gap-10 lg:p-10",
      )}
    >
      <div className={cn("flex flex-col", featured && "lg:col-span-7")}>
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-subtle">
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span> · {project.context}
          </span>
          <ArrowUpRight
            className="size-5 shrink-0 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            aria-hidden
          />
        </div>
        <h3
          className={cn(
            "mt-8 text-balance font-medium tracking-[-0.03em]",
            featured ? "text-3xl sm:text-4xl" : "text-2xl",
          )}
        >
          {project.shortTitle}
        </h3>
        <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted">{project.tagline}</p>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <KindTag kind={project.kind} />
          {project.tech.slice(0, featured ? 5 : 3).map((t) => (
            <span key={t} className="rounded-full bg-accent-soft/0 px-2 py-1 font-mono text-[0.65rem] text-subtle">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className={cn("mt-10 flex flex-col justify-end", featured ? "lg:col-span-5 lg:mt-0" : "mt-auto pt-10")}>
        {featured && project.facts && (
          <dl className="mb-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {project.facts.map((f) => (
              <div key={f.label} className="bg-elev p-4">
                <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-subtle">{f.label}</dt>
                <dd className="mt-1 text-2xl font-medium tracking-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <StageStrip stages={project.diagram.stages} />
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-fg">
          Read case study
          <span className="sr-only">: {project.title}</span>
        </span>
      </div>
    </Link>
  );
}

export function Work() {
  const [first, ...rest] = projects;
  return (
    <Section
      id="work"
      index="03"
      label="Featured work"
      title={
        <>
          Engineering platforms, automation and <Em>applied AI.</Em>
        </>
      }
      lede="Selected case studies. Professional work is described at a level that respects employer confidentiality; independent research is labelled as such."
    >
      <div className="grid gap-5">
        <Reveal>
          <ProjectCard project={first} index={0} featured />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08} className="h-full">
              <ProjectCard project={p} index={i + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
