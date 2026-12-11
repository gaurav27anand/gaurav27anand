import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/** Consistent section frame: numbered mono label, display title, optional lede. */
export function Section({ id, index, label, title, lede, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative border-t border-line py-24 sm:py-32", className)}>
      <div className="container-page">
        <Reveal className="mb-14 grid gap-6 md:grid-cols-12 md:gap-8">
          <p className="eyebrow md:col-span-3 md:pt-3">
            <span className="text-accent">{index}</span>
            <span className="mx-2 text-line-strong">/</span>
            {label}
          </p>
          <div className="md:col-span-9">
            <h2 id={`${id}-title`} className="text-balance text-3xl font-medium tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            {lede ? <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{lede}</p> : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/** Serif italic emphasis used inside display headings. */
export function Em({ children }: { children: React.ReactNode }) {
  return <em className="font-serif font-normal italic tracking-normal text-fg">{children}</em>;
}
