/**
 * Site-wide settings and personal links.
 *
 * Anything set to "" is treated as NOT YET SUPPLIED. The UI renders it as a
 * clearly marked placeholder instead of a broken link. Fill these in and the
 * site updates everywhere automatically.
 */
export const site = {
  name: "Gaurav Anand",
  role: "Platform, Automation & AI Engineering",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://gaurav-anand.me",
  description:
    "Gaurav Anand: 12+ years building engineering platforms, CI/CD and automation across financial systems, now applying AI and agentic workflows to engineering.",
  location: "Bengaluru, India",

  links: {
    linkedin: "https://www.linkedin.com/in/gaurav27a",
    github: "https://github.com/gaurav27anand",
    email: "gaurav27a@gmail.com", // no "mailto:"
    resume: "/Gaurav_Anand_Resume.pdf",
  },
} as const;

export type LinkKey = keyof typeof site.links;

export const nav = [
  { id: "about", label: "About" },
  { id: "impact", label: "Impact" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "stack", label: "Stack" },
  { id: "writing", label: "Writing" },
  { id: "beyond", label: "Beyond" },
  { id: "contact", label: "Contact" },
] as const;
