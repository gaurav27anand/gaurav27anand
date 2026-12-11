import { CountUp } from "./count-up";
import { Em, Section } from "./section";
import { Reveal } from "./reveal";

// Verified figures only. Do not add metrics here without confirming them.
const metrics = [
  { to: 12, prefix: "", suffix: "+", unit: "years", label: "Engineering experience", note: "Platform, automation, software and financial systems" },
  { to: 250, prefix: "", suffix: "+", unit: "developers", label: "Supported by the platform", note: "Across 250+ projects on multiple stacks" },
  { to: 1500, prefix: "~", suffix: "", unit: "/ week", label: "CI/CD pipeline executions", note: "On custom on-premises GitHub Actions runners" },
  { to: 99, prefix: "", suffix: "%", unit: "uptime", label: "Development infrastructure", note: "Approximate, across the development platform" },
];

export function Impact() {
  return (
    <Section
      id="impact"
      index="02"
      label="Engineering impact"
      title={
        <>
          Platforms measured by the people who <Em>depend</Em> on them.
        </>
      }
      lede="The development platform I help build and run sits on the critical path of every engineer who commits to it."
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.08} className="group relative flex flex-col bg-bg p-7 sm:p-8">
            <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" aria-hidden />
            <p className="flex items-baseline gap-1.5">
              <span className="whitespace-nowrap text-[clamp(2.75rem,5vw,4.25rem)] font-medium leading-none tracking-[-0.05em]">
                {m.prefix}
                <CountUp to={m.to} />
                <span className="text-accent">{m.suffix}</span>
              </span>
              <span className="whitespace-nowrap font-mono text-xs text-subtle">{m.unit}</span>
            </p>
            <p className="mt-8 text-sm font-medium">{m.label}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-subtle">{m.note}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
