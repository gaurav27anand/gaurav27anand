/**
 * Featured projects and their case studies.
 *
 * Content rules followed here:
 * - Only figures Gaurav has verified are used (250+, ~1,500/week, 99%, 250+ projects).
 * - No employer-internal architecture, code, system names or business detail.
 * - Diagrams are conceptual and labelled as such.
 * - Professional and independent work are labelled distinctly.
 */

import { getArticle, type Article } from "./articles";

export type ProjectKind = "Professional" | "Independent research";

export type Stage = { label: string; detail: string };

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  kind: ProjectKind;
  context: string;
  tagline: string;
  summary: string;
  facts?: { value: string; label: string }[];
  problem: string;
  whyItMattered: string;
  contribution: string[];
  approach: { heading: string; body: string }[];
  diagram: { title: string; stages: Stage[] };
  tech: string[];
  outcomes: string[];
  note?: string;
  externalLink?: { label: string; href: string };
  reading?: Article[];
};

const read = (...keys: string[]) => keys.map(getArticle).filter((a): a is Article => Boolean(a));

export const projects: Project[] = [
  {
    slug: "github-platform-migration",
    title: "Re-platforming a monorepo's engineering workflow onto GitHub",
    shortTitle: "Bitbucket → GitHub migration",
    kind: "Professional",
    context: "Morgan Stanley · Build Infrastructure",
    tagline:
      "Moving source control, review and CI/CD for 250+ developers without stopping delivery.",
    summary:
      "One of a four-person core team that moved a large engineering monorepo from Bitbucket to GitHub, including CI/CD, repository governance and on-premises GitHub Actions runners.",
    facts: [
      { value: "250+", label: "developers" },
      { value: "250+", label: "projects" },
      { value: "~1,500", label: "pipeline runs / week" },
      { value: "~99%", label: "infra uptime" },
    ],
    problem:
      "A large monorepo, along with its review process and CI/CD, lived on Bitbucket. Moving it meant re-platforming the daily workflow of every engineer who committed to it, across 250+ projects on several technology stacks, while those teams continued to ship.",
    whyItMattered:
      "Source control and CI are the critical path of an engineering organisation. Every commit, review, build and merge passes through them. A migration at this scale is a platform change, not a file copy: pipelines, permissions, review rules and build capacity all have to work on day one.",
    contribution: [
      "Core member of the four-engineer team that planned and delivered the migration.",
      "Repository onboarding, GitHub Actions enablement and the CI/CD transition across multiple technology stacks.",
      "Post-migration stabilisation of GitHub Enterprise, Actions and self-hosted runners.",
      "Rebuilt the release guardrail that squash merges broke, and surfaced an onboarding gap that led to a wider developer onboarding effort.",
      "Repository governance: branch protection, review requirements and ownership rules.",
      "Infrastructure for custom, on-premises GitHub Actions runners.",
      "Designed and built the CodeOwners platform that replaced Bitbucket's ownership functionality (see the next case study).",
    ],
    approach: [
      {
        heading: "Pipelines as a migration workstream",
        body: "Existing build and release logic was re-expressed as GitHub Actions workflows, project by project, so that 250+ projects with different toolchains kept building and testing as before.",
      },
      {
        heading: "Self-hosted build capacity",
        body: "Workflows run on custom GitHub Actions runners hosted on-premises, which keeps builds inside the organisation's own infrastructure and lets the team control capacity and tooling.",
      },
      {
        heading: "Governance encoded, not documented",
        body: "Review rules, branch protection and ownership were expressed as configuration and automation, so policy is enforced on every pull request rather than relying on convention.",
      },
      {
        heading: "Rebuilding a release guardrail",
        body: "A years-old check that every release commit also exists on main started flagging hundreds of false positives once squash merges arrived. I rebuilt it in layers: SHA reachability, then content matching with git patch-id, then GitHub's pull-request association for squashed changes. Validation is scoped to commits since the last release tag.",
      },
      {
        heading: "Failure semantics by design",
        body: "If the guardrail finds a real problem, the release is blocked. If the guardrail itself fails, maintainers are alerted with the traceback and affected commits, and an explicit acknowledgement is required. Quality controls should not block production because of their own transient errors.",
      },
      {
        heading: "Reliability as a requirement",
        body: "Because the platform sits on every engineer's critical path, availability was treated as a first-class goal. The development infrastructure has run at roughly 99% uptime.",
      },
    ],
    diagram: {
      title: "Developer workflow after migration",
      stages: [
        { label: "Commit", detail: "Engineers push to the monorepo on GitHub" },
        { label: "Govern", detail: "Branch protection and ownership rules apply" },
        { label: "Review", detail: "Owners are assigned automatically" },
        { label: "Build", detail: "GitHub Actions workflows per project" },
        { label: "Run", detail: "Custom on-premises runners execute jobs" },
        { label: "Merge", detail: "Checks and approvals gate the merge" },
      ],
    },
    tech: ["GitHub Enterprise", "GitHub Actions", "Self-hosted runners", "Bitbucket", "Jenkins", "Python", "Linux"],
    outcomes: [
      "250+ developers and 250+ projects working on GitHub.",
      "Roughly 1,500 CI/CD pipeline executions a week on the new platform.",
      "Development infrastructure running at about 99% uptime.",
      "Repository governance enforced through configuration and automation.",
      "A release guardrail that handles squash merges, rebases and cherry-picks without noise.",
    ],
    reading: read("guardrail"),
    note: "Described at a level that respects employer confidentiality. Internal system names, topology and code are deliberately omitted.",
  },
  {
    slug: "codeowners-platform",
    title: "A custom CodeOwners platform for a large monorepo",
    shortTitle: "Custom CodeOwners platform",
    kind: "Professional",
    context: "Morgan Stanley · Build Infrastructure",
    tagline:
      "Ownership, reviewer assignment and governance that a static CODEOWNERS file cannot express.",
    summary:
      "Designed and built a platform that replaced Bitbucket's CodeOwners functionality after the move to GitHub: LDAP-backed ownership, intelligent reviewer assignment, break-glass workflows, auditability and monorepo-aware labelling.",
    problem:
      "The review model teams relied on did not map one-to-one onto a static CODEOWNERS file. In a monorepo with hundreds of projects, ownership has to follow directory structure, resolve to real teams, spread review load, and still allow controlled exceptions.",
    whyItMattered:
      "Code review is both a quality gate and a control. If ownership is wrong, pull requests stall or reach the wrong people. If it is too rigid, urgent changes get blocked. The platform had to be precise, fair to reviewers and auditable.",
    contribution: [
      "Designed the ownership model and the platform end to end, and own it today.",
      "Built the reviewer-assignment engine, LDAP integration and history-aware ranking.",
      "Built the monorepo PR visibility and dynamic labelling automation.",
      "Implemented approval validation, branch-protection checks and the audited break-glass workflow.",
    ],
    approach: [
      {
        heading: "Policy-as-code on top of CODEOWNERS",
        body: "Rather than replacing CODEOWNERS, the platform extends its intent with runtime logic, using GitHub Actions as the execution layer. Logic is centralised and reusable: each repository only declares its own ownership file.",
      },
      {
        heading: "Ownership that resolves to real teams",
        body: "Owners are LDAP groups rather than hand-maintained lists of usernames, so ownership stays correct as people join, move and leave.",
      },
      {
        heading: "Repository-level, path-based configuration",
        body: "Each repository declares its ownership rules. Inside the monorepo, rules are path-aware, so a change to one project routes to that project's owners and not to everyone.",
      },
      {
        heading: "Intelligent reviewer assignment",
        body: "Each rule can specify how many reviewers are required, and reviewers can be selected at random from the eligible owners to spread review load. Selection can also be history-aware: candidates are ranked by their commits to the affected code with exponential decay (a three-month half-life), so recent contributors outrank people who last touched it long ago. Picking the top scorers alone would overload the same experts and lock out newcomers, so the selection is weighted random (weight = 1 + history score): experts are more likely to be chosen, never guaranteed, and someone with no history still gets reviews. The draw is seeded by the PR number, so re-running the workflow on the same PR picks the same people, and keys are computed in log space after a floating-point underflow quietly turned the \"random\" pick into alphabetical order.",
      },
      {
        heading: "Bounded cost, off the critical path",
        body: "Large PRs can touch hundreds of files, so history lookups are capped per team and per run, share a cache, and a failed lookup simply contributes no history. If a team is small enough that everyone would be picked anyway, no history is fetched at all. Reviewer assignment is a convenience layer: if it fails, the PR still gets its real ownership and validation checks.",
      },
      {
        heading: "Context-aware approvals",
        body: "When new commits arrive, only approvals tied to the impacted files are reconsidered; unrelated approvals stay intact. Assignment is idempotent, so later workflow events never reassign reviewers whose approvals are already recorded, and each PR shows a live per-team status: pending or approved.",
      },
      {
        heading: "Ownership files kept honest",
        body: "The platform generates and validates CODEOWNERS files and flags ownership conflicts before they reach a merge.",
      },
      {
        heading: "Controlled exceptions",
        body: "Super-approvers can authorise a merge when an owning group is skipped, through an audited break-glass workflow. Notifications go out whenever required reviews are overridden, and those merges are labelled so they stay discoverable afterwards.",
      },
      {
        heading: "Automated, monorepo-aware labelling",
        body: "Pull requests are labelled automatically: p:<category>/<project> from changed paths, t:<group> from the owning LDAP groups, build-running / build-success / build-fail from Jenkins, and super-approved for overrides. Because the prefixes are consistent, typing p: or t: in GitHub's own label selector becomes a filter, with no extra tool to build or learn.",
      },
      {
        heading: "Resilient GitHub integration",
        body: "Automation runs through a primary GitHub App with a fallback for rate limits. Check-run updates detect which app owns an existing check and write as that app, so failover never leaves a stale failing check behind.",
      },
    ],
    diagram: {
      title: "How a pull request gets its reviewers",
      stages: [
        { label: "PR opened", detail: "Changed paths are collected" },
        { label: "Match rules", detail: "Path-based ownership rules for the repo" },
        { label: "Resolve owners", detail: "Rules map to LDAP groups" },
        { label: "Select", detail: "Weighted random pick, seeded by the PR number" },
        { label: "Label", detail: "Labels applied from touched paths" },
        { label: "Audit", detail: "Assignments and overrides are recorded" },
      ],
    },
    tech: ["Python", "GitHub APIs", "GitHub Actions", "LDAP", "Branch protection", "Jenkins"],
    outcomes: [
      "Replaced Bitbucket's CodeOwners functionality for the migrated monorepo.",
      "Ownership tied to directory groups rather than static username lists.",
      "Review load spread across eligible owners through random selection.",
      "Expertise preferred without overloading experts or locking out new engineers.",
      "Break-glass and override paths that remain fully auditable.",
      "PRs filterable by project, team, build status and override use.",
    ],
    reading: read("codeowners", "codeowners-phase-2", "pr-labels", "check-run-403"),
    note: "The walkthrough on this page is a conceptual illustration of the model, not the platform's actual interface, configuration format or code.",
  },
  {
    slug: "ai-jenkins-failure-analysis",
    title: "AI-powered Jenkins build-failure analysis",
    shortTitle: "AI Jenkins failure analysis",
    kind: "Professional",
    context: "Applied AI · Engineering productivity",
    tagline:
      "From a pasted Jenkins URL to a root-cause summary in under two minutes.",
    summary:
      "A self-service application that applies a multi-phase, agentic pipeline to Jenkins build failures: it filters noise, baselines against recent successful runs, detects anomalies and uses an LLM to explain the likely root cause, with remediation hints.",
    facts: [
      { value: "~30 min", label: "avg. investigation before" },
      { value: "< 2 min", label: "with the analyser" },
    ],
    problem:
      "When a build fails, the useful signal is often a few lines buried in a very long log. Engineers lose time scrolling, guessing and re-running before they understand what actually went wrong.",
    whyItMattered:
      "Build failures interrupt flow for everyone downstream. A tool that turns a raw log into a clear, checked explanation shortens the loop between a red build and a fix, and AI is well suited to this kind of reading and reasoning.",
    contribution: [
      "Designed and built the application, its analysis pipeline and the self-service web UI.",
      "Combined deterministic filtering and ML baselining with LLM reasoning.",
      "Made failure analysis usable by developers without deep Jenkins expertise.",
    ],
    approach: [
      {
        heading: "Filter the noise first",
        body: "Regex-based filtering strips the routine output that makes up most of a build log, so later phases work on signal rather than the full log.",
      },
      {
        heading: "Baseline against green builds",
        body: "The failed run is compared with the last five successful runs of the same job. What is normal for this job is learned, not hard-coded.",
      },
      {
        heading: "Detect anomalies",
        body: "Lines and patterns that deviate from the baseline are surfaced as the evidence worth investigating.",
      },
      {
        heading: "Reason and explain",
        body: "An LLM turns that evidence into a root-cause summary with remediation hints, written for the engineer who has to act on it.",
      },
      {
        heading: "Self-service by design",
        body: "Engineers paste a Jenkins job URL into a web UI and get the analysis back in seconds. No CLI access, no Jenkins expertise and no changes to existing pipelines.",
      },
      {
        heading: "AI as the last step, not the first",
        body: "The model never sees raw logs. It works only on pre-filtered, structured context, so its job is interpretation rather than discovery, and its answers stay grounded.",
      },
    ],
    diagram: {
      title: "Agentic analysis loop",
      stages: [
        { label: "Ingest", detail: "Engineer pastes a Jenkins job URL" },
        { label: "Filter", detail: "Regex noise filtering" },
        { label: "Baseline", detail: "Compare with last 5 green runs" },
        { label: "Detect", detail: "Anomalous lines and patterns" },
        { label: "Reason", detail: "LLM root-cause analysis" },
        { label: "Explain", detail: "Summary and remediation hints" },
      ],
    },
    tech: ["Python", "Jenkins", "LLMs", "Machine learning", "NLP", "Anomaly detection", "Web UI"],
    outcomes: [
      "Average CI failure investigation cut from ~30 minutes to under 2 minutes.",
      "Lower time to recovery, especially for developers without Jenkins expertise.",
      "Failure explanations that come with the evidence behind them.",
    ],
    note: "Details of internal build systems are omitted.",
    reading: read("ci-logs"),
  },
  {
    slug: "ai-engineering-knowledge-assistant",
    title: "An AI engineering knowledge assistant inside Microsoft Teams",
    shortTitle: "AI engineering knowledge assistant",
    kind: "Professional",
    context: "Applied AI · Developer self-service",
    tagline:
      "Engineers ask questions where they already work, and get answers grounded in internal documentation.",
    summary:
      "An AI-powered assistant that lets developers ask technical questions in Microsoft Teams and get contextual answers grounded in enterprise knowledge sources, kept current by automated refresh pipelines.",
    problem:
      "Engineering knowledge is spread across wikis and community spaces. Finding the right answer means knowing where to look, and questions often land on the same few experts.",
    whyItMattered:
      "Every question answered by self-service is an interruption saved for the platform team and a faster unblock for the engineer asking. Grounding answers in real documentation keeps them trustworthy.",
    contribution: [
      "Designed and built the assistant and its Microsoft Teams integration.",
      "Integrated enterprise knowledge sources, including Confluence and Jive.",
      "Automated knowledge-base refresh through Jenkins pipelines.",
    ],
    approach: [
      {
        heading: "Meet engineers where they work",
        body: "The assistant lives in the engineering channel developers already use, with a Teams app for direct chat. Typical questions: why a PR check failed, what a pipeline gate is for, what a GitHub Action does and who owns it.",
      },
      {
        heading: "A scope check before every answer",
        body: "A small, fast model first validates whether a question is about infrastructure, CI/CD or engineering process. Out-of-scope requests, such as writing application code, are declined rather than guessed at.",
      },
      {
        heading: "Read-only by design",
        body: "It explains and guides, but never triggers jobs, re-runs workflows or changes pull requests. Taking actions would bring a different set of permission, approval and audit requirements.",
      },
      {
        heading: "Grounded in internal documentation",
        body: "Answers draw on enterprise knowledge sources such as Confluence and Jive, so responses reflect how things actually work internally.",
      },
      {
        heading: "Knowledge that stays current",
        body: "A Jenkins pipeline pulls the selected Confluence and Jive content every morning, so the assistant does not drift out of date.",
      },
    ],
    diagram: {
      title: "Question to grounded answer",
      stages: [
        { label: "Sources", detail: "Confluence and Jive content" },
        { label: "Refresh", detail: "Scheduled Jenkins sync" },
        { label: "Index", detail: "Knowledge base for grounding" },
        { label: "Ask", detail: "Question in the Teams channel or app" },
        { label: "Scope", detail: "Small model checks it is in scope" },
        { label: "Answer", detail: "Contextual AI-generated response" },
      ],
    },
    tech: ["Python", "LLMs", "Microsoft Teams", "Confluence", "Jive", "Jenkins"],
    outcomes: [
      "A self-service channel for engineering questions inside Teams.",
      "Answers grounded in internal documentation rather than general knowledge.",
      "Automated refresh that keeps the knowledge base current.",
      "Built to take repeat questions off the infrastructure team.",
    ],
    reading: read("ai-teammate"),
    note: "Internal content, data and system details are omitted. The diagram is a simplified, conceptual model.",
  },
  {
    slug: "quant-research-platform",
    title: "An independent quantitative research and algorithmic trading platform",
    shortTitle: "Quant & ML research platform",
    kind: "Independent research",
    context: "Independent project · Research and paper trading",
    tagline:
      "Strategy research, ML-based selection and backtesting, built to evaluate ideas rigorously.",
    summary:
      "A personal research platform and cryptocurrency trading bot: a modular multi-strategy framework with ML-assisted watchlists, regime classification, regime-based capital allocation, walk-forward optimisation, backtesting and risk management.",
    problem:
      "Trading ideas are easy to have and hard to evaluate honestly. Without a disciplined pipeline for data, signals, risk and backtesting, results tend to reflect hindsight more than edge.",
    whyItMattered:
      "This is where software engineering, data and machine learning meet. Building the full pipeline, rather than isolated scripts, is how I practise ML and quantitative methods end to end.",
    contribution: [
      "Designed and built the platform independently, outside my employment.",
      "Implemented strategies, ML models, the backtesting engine and risk controls.",
    ],
    approach: [
      {
        heading: "Modular, multi-strategy framework",
        body: "Trend-following, breakout and mean-reversion strategies built from technical indicators, researched on Indian equities and cryptocurrency, and expressed so they can be evaluated consistently.",
      },
      {
        heading: "ML-based watchlist selection",
        body: "Machine-learning models narrow the universe to a watchlist of candidates worth monitoring, instead of scanning everything with the same rules.",
      },
      {
        heading: "Regime awareness",
        body: "Regime classification gives strategies context, and a regime-based allocation engine shifts capital between strategies as conditions change, since what works in a trending market often fails in a ranging one.",
      },
      {
        heading: "Risk first",
        body: "Positions use multiple targets and stop-loss mechanisms, and risk management is part of the strategy definition rather than an afterthought.",
      },
      {
        heading: "Designed around fees",
        body: "In Indian crypto markets every sell carries 1% TDS on top of exchange fees, so a round trip costs over 1.1%. That rules out scalping and shapes the crypto strategy: a 3-day swing approach where a weekly screener narrows hundreds of USDT pairs to roughly 20 to 25 coins by volatility, trend persistence, liquidity and an ATR cap, per-coin XGBoost models with their own thresholds estimate whether price will be higher in three days, and ATR-based stop-loss and targets adapt to each coin's volatility.",
      },
      {
        heading: "Data engineering and evaluation",
        body: "Automated ETL feeds a PostgreSQL research database. Every idea goes through backtesting and walk-forward optimisation before it runs anywhere, including in paper trading.",
      },
    ],
    diagram: {
      title: "Research pipeline",
      stages: [
        { label: "Data", detail: "Market data and indicators" },
        { label: "Regime", detail: "Classify market conditions" },
        { label: "Select", detail: "ML-ranked watchlist" },
        { label: "Signal", detail: "Intraday entry and exit signals" },
        { label: "Risk", detail: "Multiple targets and stop-losses" },
        { label: "Evaluate", detail: "Backtests and paper trading" },
      ],
    },
    tech: ["Python", "PostgreSQL", "Machine learning", "Data engineering", "Backtesting"],
    outcomes: [
      "An end-to-end research pipeline from data to evaluated strategy.",
      "Hands-on practice with ML for selection and prediction.",
      "A test bed for risk-management techniques.",
    ],
    reading: read("crypto-swing"),
    note: "Independent research only. Results come from backtesting and paper trading. Nothing here represents live investment performance or investment advice, and no profitability is claimed.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
