import { ArrowUpRight } from "lucide-react";
import { articles } from "@/content/articles";
import { cn, formatDate, isSupplied } from "@/lib/utils";
import { Em, Section } from "./section";
import { Reveal } from "./reveal";
import { PersonalLink } from "./personal-link";

export function Writing() {
  return (
    <Section
      id="writing"
      index="06"
      label="Writing"
      title={
        <>
          Notes on engineering, automation and <Em>AI.</Em>
        </>
      }
      lede="Long-form notes on the systems behind this site: what broke, what I tried, and what I would do again. Published on LinkedIn."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((a, i) => {
          const live = isSupplied(a.url);
          const Wrapper = live ? "a" : "div";
          return (
            <Reveal key={i} delay={i * 0.08} className="h-full">
              <Wrapper
                {...(live ? { href: a.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cn(
                  "group flex h-full flex-col rounded-2xl p-7",
                  a.placeholder ? "placeholder-mark" : "border border-line bg-elev/40 transition-colors hover:border-line-strong hover:bg-elev",
                )}
              >
                <div className="flex items-center justify-between gap-3 font-mono text-[0.68rem] uppercase tracking-wider text-subtle">
                  <span className="text-accent">{a.category}</span>
                  <time dateTime={a.date || undefined}>{formatDate(a.date)}</time>
                </div>
                <h3 className="mt-8 text-balance text-xl font-medium tracking-tight">{a.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{a.description}</p>
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm">
                  {live ? (
                    <>
                      Read article
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </>
                  ) : (
                    <span className="font-mono text-xs uppercase tracking-wider text-subtle">Placeholder · link to be added</span>
                  )}
                </span>
              </Wrapper>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="mt-10">
        <PersonalLink link="linkedin" label="More writing on LinkedIn" />
      </Reveal>
    </Section>
  );
}
