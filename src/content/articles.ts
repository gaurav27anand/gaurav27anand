/**
 * Writing and technical insights: Gaurav's LinkedIn articles, newest first.
 * Descriptions are short summaries written for this site.
 */
export type Article = {
  key: string;
  title: string;
  description: string;
  date: string; // ISO date "YYYY-MM-DD"
  category: "Platform engineering" | "Release engineering" | "Automation" | "AI" | "Quant research";
  url: string;
  placeholder?: boolean;
};

export const articles: Article[] = [
  {
    key: "ai-teammate",
    title: "What If Your Engineering Channel Had an AI Teammate?",
    description:
      "Bringing a read-only AI assistant into the Teams channel developers already use, grounded in Confluence and Jive, refreshed daily by Jenkins, with a scope check before every answer.",
    date: "2026-11-25",
    category: "AI",
    url: "https://www.linkedin.com/pulse/what-your-engineering-channel-had-ai-teammate-gaurav-anand-ysvjf/",
  },
  {
    key: "check-run-403",
    title: "The GitHub 403 That Retries Couldn't Fix",
    description:
      "A stale failing check, two GitHub Apps and a rate-limit fallback: why retries kept failing, and how respecting check-run ownership fixed it without duplicate checks.",
    date: "2026-10-28",
    category: "Platform engineering",
    url: "https://www.linkedin.com/pulse/github-403-retries-couldnt-fix-gaurav-anand-d1mwc/",
  },
  {
    key: "pr-labels",
    title: "Hundreds of PRs. Dozens of Projects. One Monorepo.",
    description:
      "A dynamic labelling system for monorepo pull requests: project (p:) and team (t:) prefixes, Jenkins build states and visible override merges, all filterable in GitHub's own label selector.",
    date: "2026-10-12",
    category: "Automation",
    url: "https://www.linkedin.com/pulse/hundreds-prs-dozens-projects-one-monorepo-how-i-made-github-anand-sbrsc/",
  },
  {
    key: "codeowners-phase-2",
    title: "CodeOwners, Phase 2: Picking the Right Reviewer Without Burning Them Out",
    description:
      "Why picking the top expert backfired, weighted random selection seeded by the PR number, a floating-point underflow that made \"random\" alphabetical, and API guardrails for large PRs.",
    date: "2026-09-29",
    category: "Platform engineering",
    url: "https://www.linkedin.com/pulse/codeowners-phase-2-picking-right-reviewer-without-burning-anand-ofhkc/",
  },
  {
    key: "guardrail",
    title: "How I Rebuilt a Critical Release Guardrail After a GitHub Migration Broke It",
    description:
      "Squash merges broke a years-old release check. Patch-ID matching, a GitHub PR-association fallback, release-tag scoping and deliberate failure semantics brought it back.",
    date: "2026-06-18",
    category: "Release engineering",
    url: "https://www.linkedin.com/pulse/how-i-rebuilt-critical-release-guardrail-after-github-gaurav-anand-7t2yc/",
  },
  {
    key: "codeowners",
    title: "From Static Rules to Dynamic Ownership: Extending CODEOWNERS",
    description:
      "Treating code ownership as policy-as-code on GitHub Actions: LDAP team ownership, routed reviewer assignment and approvals that only reset for the files a change actually touches.",
    date: "2026-04-30",
    category: "Platform engineering",
    url: "https://www.linkedin.com/pulse/from-static-rules-dynamic-ownership-extending-codeowners-gaurav-anand-kedxf/",
  },
  {
    key: "crypto-swing",
    title: "Built an AI-Powered Crypto Swing Trader for the Indian Market",
    description:
      "Independent research: a fee-aware 3-day swing strategy with a weekly screener, per-coin XGBoost models, walk-forward validation and ATR-based risk levels, evaluated by paper trading and an out-of-sample backtest.",
    date: "2026-04-17",
    category: "Quant research",
    url: "https://www.linkedin.com/pulse/built-ai-powered-crypto-swing-trader-indian-market-heres-gaurav-anand-hb6oc/",
  },
  {
    key: "ci-logs",
    title: "When CI Logs Stop Making Sense: Building an AI-Assisted Log Analysis Platform for Jenkins",
    description:
      "Deterministic filtering first, a baseline from successful runs, ML to isolate what changed, and an LLM that only ever sees clean, structured context.",
    date: "2026-04-17",
    category: "AI",
    url: "https://www.linkedin.com/pulse/when-ci-logs-stop-making-sense-building-aiassisted-log-gaurav-anand-cycnc/",
  },
];

export const getArticle = (key: string) => articles.find((a) => a.key === key);
