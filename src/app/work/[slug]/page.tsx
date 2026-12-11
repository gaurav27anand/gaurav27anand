import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { KindTag } from "@/components/kind-tag";
import { FlowDiagram } from "@/components/flow-diagram";
import { AssignmentWalkthrough } from "@/components/assignment-walkthrough";
import { Reveal } from "@/components/reveal";
import { formatDate } from "@/lib/utils";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.shortTitle,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}/` },
    openGraph: { title: project.title, description: project.summary, url: `/work/${project.slug}/`, type: "article", images: ["/og.png"] },
  };
}

const toc = [
  { id: "problem", label: "Problem" },
  { id: "why", label: "Why it mattered" },
  { id: "contribution", label: "My contribution" },
  { id: "approach", label: "Approach" },
  { id: "architecture", label: "Architecture" },
  { id: "outcomes", label: "Outcomes" },
];

function Block({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line pt-10">
        <h2 id={`${id}-h`} className="eyebrow mb-6">
          {label}
        </h2>
        {children}
      </section>
    </Reveal>
  );
}

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === slug);
  const next = projects[(i + 1) % projects.length];
  const isCodeOwners = project.slug === "codeowners-platform";

  return (
    <article className="pb-24 pt-28 sm:pt-32">
      <div className="container-page">
        <Link href="/#work" className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
          All work
        </Link>

        {/* Header */}
        <header className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-subtle">
                <span className="text-accent">Case study {String(i + 1).padStart(2, "0")}</span> · {project.context}
              </span>
              <KindTag kind={project.kind} />
            </div>
            <h1 className="mt-6 text-balance text-[clamp(2.2rem,5.5vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.045em]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-xl leading-relaxed text-muted">{project.summary}</p>
            {project.externalLink && (
              <a
                href={project.externalLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
              >
                {project.externalLink.label}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            )}
          </div>
        </header>

        {project.facts && (
          <dl className={`mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line ${project.facts.length >= 4 ? "lg:grid-cols-4" : "max-w-xl"}`}>
            {project.facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse bg-bg p-6">
                <dt className="mt-2 font-mono text-xs uppercase tracking-wider text-subtle">{f.label}</dt>
                <dd className="text-4xl font-medium tracking-[-0.04em]">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {project.note && (
          <aside className="mt-8 flex gap-3 rounded-xl border border-line bg-elev/40 p-4 text-sm leading-relaxed text-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
            <p>{project.note}</p>
          </aside>
        )}

        {/* Body */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <p className="eyebrow mb-4">On this page</p>
              <ul className="space-y-2 border-l border-line">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-fg">
                      {t.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="eyebrow mb-3 mt-10">Technologies</p>
              <ul className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-md border border-line px-2 py-1 font-mono text-[0.68rem] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="space-y-16 lg:col-span-9">
            <div className="grid gap-16 md:grid-cols-2 md:gap-10">
              <Block id="problem" label="Problem">
                <p className="text-pretty text-lg leading-relaxed">{project.problem}</p>
              </Block>
              <Block id="why" label="Why it mattered">
                <p className="text-pretty text-lg leading-relaxed text-muted">{project.whyItMattered}</p>
              </Block>
            </div>

            <Block id="contribution" label="My contribution">
              <ul className="grid gap-4 sm:grid-cols-2">
                {project.contribution.map((c) => (
                  <li key={c} className="flex gap-3 rounded-xl border border-line p-5 text-[0.95rem] leading-relaxed text-muted">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="approach" label="Architecture & technical approach">
              <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {project.approach.map((a, idx) => (
                  <li key={a.heading} className="bg-bg p-6 sm:p-7 sm:[&:last-child:nth-child(odd)]:col-span-2">
                    <span className="font-mono text-xs text-accent">{String(idx + 1).padStart(2, "0")}</span>
                    <h3 className="mt-4 text-lg font-medium tracking-tight">{a.heading}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{a.body}</p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="architecture" label="Conceptual flow">
              <div className="space-y-6">
                <FlowDiagram title={project.diagram.title} stages={project.diagram.stages} />
                {isCodeOwners && <AssignmentWalkthrough />}
              </div>
            </Block>

            <Block id="outcomes" label="Outcomes">
              <ul className="divide-y divide-line border-y border-line">
                {project.outcomes.map((o) => (
                  <li key={o} className="flex gap-4 py-4 text-lg leading-relaxed">
                    <ArrowRight className="mt-1.5 size-4 shrink-0 text-accent" aria-hidden />
                    {o}
                  </li>
                ))}
              </ul>
              <ul className="mt-8 flex flex-wrap gap-1.5 lg:hidden" aria-label="Technologies">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-md border border-line px-2 py-1 font-mono text-[0.68rem] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </Block>
          </div>
        </div>

        {project.reading && project.reading.length > 0 && (
          <div className="mt-24 grid gap-12 lg:grid-cols-12"><section aria-labelledby="reading-h" className="lg:col-span-9 lg:col-start-4">
            <h2 id="reading-h" className="eyebrow mb-6">
              Further reading · written by me
            </h2>
            <ul className="divide-y divide-line border-y border-line">
              {project.reading.map((a) => (
                <li key={a.url}>
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-6 py-5"
                  >
                    <span>
                      <span className="block text-lg font-medium tracking-tight transition-colors group-hover:text-accent">
                        {a.title}
                      </span>
                      <span className="mt-1 block font-mono text-xs text-subtle">
                        LinkedIn · {formatDate(a.date)}
                      </span>
                    </span>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </section></div>
        )}

        {/* Next */}
        <Link
          href={`/work/${next.slug}/`}
          className="group mt-24 flex flex-col gap-4 rounded-2xl border border-line p-8 transition-colors hover:border-line-strong hover:bg-elev/50 sm:flex-row sm:items-end sm:justify-between sm:p-10"
        >
          <div>
            <p className="eyebrow">Next case study</p>
            <p className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{next.shortTitle}</p>
          </div>
          <ArrowRight className="size-6 text-subtle transition-all group-hover:translate-x-1 group-hover:text-accent" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
