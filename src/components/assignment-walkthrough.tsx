"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Shuffle } from "lucide-react";
import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Interactive, ILLUSTRATIVE walkthrough of the CodeOwners model.
 * All paths, groups and people are fictional. This is not the platform's
 * real interface, configuration format or code.
 */

const changed = ["projects/alpha/src/engine.py", "projects/alpha/tests/test_engine.py", "shared/utils/config.py"];

const rules = [
  { pattern: "projects/alpha/**", group: "team-alpha-owners", reviewers: 2, label: "p:projects/alpha", team: "t:team-alpha-owners", members: ["eng-a1", "eng-a2", "eng-a3", "eng-a4", "eng-a5"] },
  { pattern: "shared/utils/**", group: "platform-owners", reviewers: 1, label: "p:shared/utils", team: "t:platform-owners", members: ["eng-p1", "eng-p2", "eng-p3"] },
];

const pick = (pool: string[], n: number) => [...pool].sort(() => Math.random() - 0.5).slice(0, n);
const initial = () => rules.map((r) => r.members.slice(0, r.reviewers));

const steps = ["PR opened", "Match rules", "Resolve owners", "Select reviewers", "Apply labels", "Audit"];

export function AssignmentWalkthrough() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string[][]>(initial);
  const reroll = useCallback(() => setSelected(rules.map((r) => pick(r.members, r.reviewers))), []);

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-sunken">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="eyebrow">Interactive walkthrough</span>
        <span className="font-mono text-[0.65rem] uppercase tracking-wider text-subtle">Illustrative · fictional data</span>
      </div>

      <div className="grid md:grid-cols-12">
        <ol className="flex gap-1 overflow-x-auto border-b border-line p-3 md:col-span-4 md:flex-col md:border-b-0 md:border-r md:p-4" aria-label="Walkthrough steps">
          {steps.map((s, i) => (
            <li key={s} className="shrink-0">
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-current={step === i ? "step" : undefined}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                  step === i ? "bg-accent-soft text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span className={cn("font-mono text-[0.65rem]", step >= i ? "text-accent" : "text-subtle")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s}
              </button>
            </li>
          ))}
        </ol>

        <div className="relative min-h-[20rem] p-5 sm:p-7 md:col-span-8" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-[0.78rem] leading-relaxed"
            >
              {step === 0 && (
                <Panel caption="A pull request changes three files in two areas of the monorepo.">
                  {changed.map((f) => (
                    <Row key={f}>
                      <span className="text-accent">M</span> {f}
                    </Row>
                  ))}
                </Panel>
              )}
              {step === 1 && (
                <Panel caption="Path-based rules for this repository match each changed file to an owning group, with a required reviewer count.">
                  {rules.map((r) => (
                    <Row key={r.pattern}>
                      <span className="text-fg">{r.pattern}</span>
                      <span className="text-subtle"> → </span>
                      <span className="text-accent">@{r.group}</span>
                      <span className="text-subtle"> · {r.reviewers} reviewer{r.reviewers > 1 ? "s" : ""}</span>
                    </Row>
                  ))}
                </Panel>
              )}
              {step === 2 && (
                <Panel caption="Groups resolve to their current members via LDAP, so ownership follows the organisation without hand-edited lists.">
                  {rules.map((r) => (
                    <Row key={r.group}>
                      <span className="text-accent">@{r.group}</span>
                      <span className="text-subtle"> = </span>
                      {r.members.join(", ")}
                    </Row>
                  ))}
                </Panel>
              )}
              {step === 3 && (
                <Panel caption="The required number of reviewers is picked at random from eligible owners, spreading review load. Try it.">
                  {rules.map((r, i) => (
                    <Row key={r.group}>
                      <span className="text-subtle">@{r.group}: </span>
                      {r.members.map((m) => (
                        <span
                          key={m}
                          className={cn(
                            "mr-1.5 inline-block rounded px-1.5 py-0.5 transition-colors",
                            selected[i].includes(m) ? "bg-accent text-bg" : "text-subtle",
                          )}
                        >
                          {m}
                        </span>
                      ))}
                    </Row>
                  ))}
                  <button
                    type="button"
                    onClick={reroll}
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1.5 font-sans text-xs text-fg transition-colors hover:border-accent"
                  >
                    <Shuffle className="size-3.5" aria-hidden /> Re-roll selection
                  </button>
                </Panel>
              )}
              {step === 4 && (
                <Panel caption="Project (p:) labels come from the touched paths, team (t:) labels from the owning groups, and build labels from Jenkins. Typing p: or t: in GitHub's label selector turns them into filters.">
                  <div className="flex flex-wrap gap-2">
                    {rules.flatMap((r) => [r.label, r.team]).map((l) => (
                      <span key={l} className="rounded-full border border-accent/50 px-2.5 py-1 text-accent">
                        {l}
                      </span>
                    ))}
                    <span className="rounded-full border border-line-strong px-2.5 py-1 text-muted">build-running</span>
                  </div>
                </Panel>
              )}
              {step === 5 && (
                <Panel caption="Every assignment, and any administrative override or break-glass action, is recorded for audit.">
                  <Row>
                    <span className="text-subtle">event</span> reviewers_assigned
                  </Row>
                  <Row>
                    <span className="text-subtle">reviewers</span> {selected.flat().join(", ")}
                  </Row>
                  <Row>
                    <span className="text-subtle">labels</span> {rules.map((r) => r.label).join(", ")}
                  </Row>
                  <Row>
                    <span className="text-subtle">override</span> none
                  </Row>
                </Panel>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg disabled:opacity-30"
            >
              <ChevronLeft className="size-4" aria-hidden /> Back
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              disabled={step === steps.length - 1}
              className="inline-flex items-center gap-1 text-sm text-fg transition-colors hover:text-accent disabled:opacity-30"
            >
              Next <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </figure>
  );
}

function Panel({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-5 font-sans text-sm leading-relaxed text-muted">{caption}</p>
      <div className="rounded-xl border border-line bg-bg/60 p-4">{children}</div>
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <p className="break-words py-1 text-muted">{children}</p>;
}
