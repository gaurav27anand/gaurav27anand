import { stack } from "@/content/stack";
import { cn } from "@/lib/utils";
import { Em, Section } from "./section";
import { Reveal } from "./reveal";

// Stretch a lone last card so the grid never shows empty cells.
const sm = stack.length % 2 === 1 ? "sm:col-span-2" : "";
const lg = ["lg:col-span-1", "lg:col-span-3", "lg:col-span-2"][stack.length % 3];
const lastSpan = `${sm} ${lg}`;

export function Stack() {
  return (
    <Section
      id="stack"
      index="05"
      label="Technology"
      title={
        <>
          Tools, organised by the <Em>problems</Em> they solve.
        </>
      }
      lede="No skill bars or percentages. These are the technologies I have worked with or am actively exploring, grouped by engineering discipline."
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((group, i) => (
          <Reveal
            key={group.title}
            delay={(i % 3) * 0.06}
            className={cn(
              "group bg-bg p-7 transition-colors duration-500 hover:bg-elev sm:p-8",
              i === stack.length - 1 && lastSpan,
            )}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-medium tracking-tight">{group.title}</h3>
              <span className="font-mono text-xs text-subtle">{String(group.items.length).padStart(2, "0")}</span>
            </div>
            <p className="mt-2 text-sm text-subtle">{group.context}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-line px-2.5 py-1.5 font-mono text-xs text-muted transition-colors group-hover:border-line-strong group-hover:text-fg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
