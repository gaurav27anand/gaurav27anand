/**
 * Professional journey, told as chapters. Sourced from Gaurav's resumes (2022–2026).
 * Internal Morgan Stanley tool and system names are deliberately left out.
 * Set `placeholder: true` on any entry to render it with the dashed "to be added" treatment.
 */
export type Phase = { title: string; points: string[] };

export type JourneyEntry = {
  chapter: string;
  headline: string;
  period: string;
  duration?: string;
  organisation: string;
  team?: string;
  role: string;
  summary: string;
  phases?: Phase[];
  highlights?: string[];
  recognition?: string[];
  placeholder?: boolean;
  current?: boolean;
};

export const journey: JourneyEntry[] = [
  {
    chapter: "04",
    headline: "From trading risk controls to the platform engineers build on",
    period: "Jun 2022 — Present",
    duration: "4+ years",
    organisation: "Morgan Stanley",
    team: "Electronic Trading Infrastructure · Bengaluru",
    role: "Software Engineer 3 / Senior Engineer",
    summary:
      "I joined close to the trading flow and moved steadily down the stack: from integrating trading systems with risk controls, to the build infrastructure behind them, to owning the developer platform that 250+ engineers use every day, and now to the AI tooling on top of it.",
    phases: [
      {
        title: "Trading risk controls",
        points: [
          "Integrated trading systems with real-time risk and compliance controls for FX and Fixed Income desks.",
          "Turned risk managers' requirements into configurable limits logic, including combined multi-limit rules per region, trader and instrument.",
          "Built new trading environments from scratch, and kept existing ones current with binary upgrades, configuration changes and scheduled jobs.",
          "Tested changes end to end with FIX protocol messages, order managers and trade-monitoring tools, using Python and shell, all under formal change management.",
          "Worked daily with teams in Japan, Hong Kong, London, Italy and North America.",
        ],
      },
      {
        title: "Build infrastructure",
        points: [
          "Ran Bazel-driven CI/CD for a monorepo of around 200 C++ projects.",
          "Cut pipeline run times with parallel build execution, better test distribution and faster container acquisition.",
          "Refactored Groovy-based Jenkins logic into Python and led the move to pipeline-as-code, standardising pipeline configuration.",
          "Ran Flask services on internal containers to support build tooling.",
          "Built Prometheus and Grafana observability for Jenkins, improving incident response by about 20%.",
          "Built a release-artifact lifecycle tool (Python, Flask, PostgreSQL) for a monorepo producing terabytes of artifacts a day: per-project retention rules, cross-region clean-up and an audit trail, now used across teams.",
        ],
      },
      {
        title: "Developer platform",
        points: [
          "Core engineer in the four-person team that moved the monorepo from Bitbucket to GitHub for 250+ developers: repository onboarding, GitHub Actions enablement, CI/CD transition, developer onboarding and post-migration stabilisation.",
          "Designed and own the CodeOwners governance platform: LDAP-backed ownership, CODEOWNERS generation and validation, history-aware reviewer selection and an audited break-glass path.",
          "Built PR labelling that tags every pull request by project, owning team, build status and override use.",
          "Wrote production Python services on the GitHub REST APIs and self-service tools that automate governance and onboarding, reducing dependency on the platform team.",
          "Run GitHub Enterprise, Actions and self-hosted runners at ~99% availability, ~1,500 pipeline runs a week.",
        ],
      },
      {
        title: "Applied AI",
        points: [
          "Jenkins failure analyser: investigation time cut from ~30 minutes to under 2.",
          "AI pull-request reviewer (built before Copilot was available to us): inline comments ranked Must Fix / Needs Fix, and PR descriptions that update with new commits.",
          "An AI engineering knowledge assistant inside Microsoft Teams, grounded in Confluence and Jive and refreshed by Jenkins pipelines.",
        ],
      },
      {
        title: "Beyond the code",
        points: [
          "Interview panel member for engineering hiring.",
          "Mentor developers on Python automation and inner-source contributions.",
          "Champion repository governance, code review, documentation and reusable Python components across the organisation.",
        ],
      },
    ],
    current: true,
  },
  {
    chapter: "03",
    headline: "Leading migrations off legacy platforms",
    period: "Oct 2019 — Jun 2022",
    duration: "2 yrs 8 mos",
    organisation: "Capgemini",
    team: "Client: Stellantis · Bengaluru",
    role: "Senior Consultant (Associate Manager) / Tech Lead",
    summary:
      "My first leadership role, as a lead in the R&D team. For a global automotive client's lending and credit platform, I managed two teams, the Run team (support) and the Build team (integration), ran several projects in parallel, and led the platform migrations and much of the automation.",
    highlights: [
      "Moved six applications, with their pre-production and development environments, from AIX to SUSE Linux.",
      "Migrated Oracle databases from 10g to 19c with all their data, cron jobs to CA Automic, and legacy file transfers to a governed file-transfer platform.",
      "Designed reusable base Linux environments: six isolated application ecosystems on shared hosts, each with its own access controls and SVN repositories.",
      "Built numerous shell and Python automations: about 30% less manual effort and around 50% faster processing.",
      "Subject-matter expert for all Linux-based jobs, and the client's point of contact for new requirements, process changes and escalations.",
      "Managed the teams end to end: building the team, hiring, day-to-day management and performance decisions, plus client billing.",
      "Stabilised the platform: about 17 hours a week saved, night-time callouts cut from at least two a day to at most five a week, and incidents down around 40%.",
      "Sat on the interview panel for technical rounds.",
    ],
    recognition: ["3 × Star Award", "Xtra Mile Award"],
  },
  {
    chapter: "02",
    headline: "Automating data ingestion and reporting",
    period: "Nov 2018 — Oct 2019",
    duration: "1 year",
    organisation: "Impetus Infotech",
    team: "Client: American Express · Bengaluru",
    role: "Senior DevOps Engineer",
    summary:
      "My first step into financial services, on American Express's data lake. I automated the data-ingestion process and its reporting cycle.",
    highlights: [
      "Automated ingestion reporting across thousands of feeds, replacing a manual process that was often inaccurate.",
      "Built failure-point reporting and dashboards that cut debugging turnaround by around 40%.",
      "Optimised Unix scripts and automated failure handling to make ingestion more reliable.",
      "Workflow automation that reduced manual effort by about 20% and processing time by around 40%.",
    ],
    recognition: ["2 × Star of the Month"],
  },
  {
    chapter: "01",
    headline: "Where automation became a habit",
    period: "Aug 2014 — Nov 2018",
    duration: "4 yrs 3 mos",
    organisation: "Accenture",
    team: "Noida · Bengaluru",
    role: "Application Development Analyst",
    summary:
      "My first job after graduating. I worked on enterprise batch schedulers, CA Unicenter and CA Workload Automation, for retail, energy and telecom clients, and learned that if something is done by hand twice, it should be scripted the third time.",
    highlights: [
      "Became the team's go-to engineer for shell scripting and CA Workload Automation.",
      "Played a key part in a major job-scheduler migration and designed batch flows for a UK retail client.",
      "Built multi-server deployment automation that saved 8+ hours a week. A housekeeping automation I wrote was accepted into Accenture's reusable asset library.",
      "Brought Jenkins-based DevOps automation to a telecom project that started from scratch.",
    ],
    recognition: ["Magic Cabinet Award", "Star of the Month"],
  },
  {
    chapter: "00",
    headline: "The foundation",
    period: "2010 — 2014",
    organisation: "G. L. Bajaj Institute of Technology & Management",
    team: "Greater Noida",
    role: "B.Tech, Computer Science",
    summary: "Also certified: Microsoft Azure Fundamentals (AZ-900).",
  },
];
