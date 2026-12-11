import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { beyond } from "@/content/beyond";
import { isSupplied } from "@/lib/utils";
import { Em, Section } from "./section";
import { Reveal } from "./reveal";

export function Beyond() {
  return (
    <Section
      id="beyond"
      index="07"
      label="Beyond work"
      title={
        <>
          What I build when <Em>nobody asks me to.</Em>
        </>
      }
      lede={beyond.intro}
    >
      <div className="grid gap-5 md:grid-cols-3">
        {beyond.items.map((item, i) => {
          const inner = (
            <>
              <span className="eyebrow">{item.label}</span>
              <h3 className="mt-6 text-xl font-medium tracking-tight">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.body}</p>
              {isSupplied(item.href) && (
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm">
                  Case study <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              )}
            </>
          );
          const cls = "group flex h-full flex-col rounded-2xl border border-line bg-elev/40 p-7 transition-colors hover:border-line-strong";
          return (
            <Reveal key={item.title} delay={i * 0.08} className="h-full">
              {isSupplied(item.href) ? (
                <Link href={item.href} className={cls}>{inner}</Link>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </Reveal>
          );
        })}
      </div>

    </Section>
  );
}
