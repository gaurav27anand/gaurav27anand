/**
 * Technology stack, grouped by engineering discipline. No proficiency
 * percentages by design. `context` explains how the group is used.
 * Only technologies Gaurav has worked with or explored are listed.
 */
export type StackGroup = {
  title: string;
  context: string;
  items: string[];
};

export const stack: StackGroup[] = [
  {
    title: "Platform engineering",
    context: "Source control, CI/CD and the systems that build and ship code.",
    items: ["Git", "GitHub Enterprise", "GitHub Actions", "Self-hosted runners", "Jenkins", "Bazel", "Bitbucket", "SonarQube", "Terraform", "Ansible"],
  },
  {
    title: "Programming",
    context: "Automation, tooling and services.",
    items: ["Python", "Flask", "FastAPI", "Shell scripting", "Groovy", "SQL", "REST APIs"],
  },
  {
    title: "Infrastructure",
    context: "Where the platforms run, and the schedulers that drive them.",
    items: ["Linux (SUSE, Unix)", "Docker", "AWS", "Azure", "GCP", "CA Workload Automation", "CA Unicenter", "Autosys", "CA Automic"],
  },
  {
    title: "Observability",
    context: "Knowing what systems are doing, and why.",
    items: ["Prometheus", "Grafana", "Alertmanager", "Loki", "Splunk"],
  },
  {
    title: "Data",
    context: "Storage, pipelines and analytics.",
    items: ["PostgreSQL", "Oracle", "Snowflake", "Airflow"],
  },
  {
    title: "Financial systems",
    context: "Trading-side engineering.",
    items: ["FIX protocol", "Trade risk controls", "Order flow testing"],
  },
  {
    title: "AI & machine learning",
    context: "Applied AI and ongoing learning.",
    items: ["OpenAI APIs", "LLM integration", "AI agents", "RAG", "NLP", "Anomaly detection", "Machine learning"],
  },
];
