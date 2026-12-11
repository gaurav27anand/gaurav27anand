import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Em } from "./section";
import { Reveal } from "./reveal";
import { hrefFor, linkMeta } from "./personal-link";
import { isSupplied } from "@/lib/utils";

const rows = [
  { key: "linkedin", detail: "Professional profile and articles" },
  { key: "github", detail: "Code and experiments" },
  { key: "email", detail: site.links.email },
  { key: "resume", detail: "PDF" },
] as const;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-line py-24 sm:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow">
            <span className="text-accent">08</span>
            <span className="mx-2 text-line-strong">/</span>Contact
          </p>
          <h2 id="contact-title" className="mt-6 text-balance text-4xl font-medium tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Let&apos;s talk platforms, automation or <Em>AI.</Em>
          </h2>
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted">
            I&apos;m happy to hear from engineering leaders, fellow engineers and founders working on interesting problems.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6 lg:pt-14">
          <ul className="border-t border-line">
            {rows.map(({ key, detail }) => {
              const href = hrefFor(key);
              const { label, icon: Icon } = linkMeta[key];
              const content = (
                <>
                  <Icon className="size-5 text-subtle transition-colors group-hover:text-accent" aria-hidden />
                  <span className="flex-1">
                    <span className="block text-xl tracking-tight">{label}</span>
                    <span className="mt-0.5 block font-mono text-xs text-subtle">
                      {href ? (isSupplied(detail) ? detail : "") : "Link to be added"}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-5 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                    aria-hidden
                  />
                </>
              );
              return (
                <li key={key} className="border-b border-line">
                  {href ? (
                    <a
                      href={href}
                      className="group flex items-center gap-5 py-6"
                      {...(key === "linkedin" || key === "github" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      {...(key === "resume" ? { download: true } : {})}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-5 py-6 opacity-50" title={`${label}: not yet supplied`}>
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
