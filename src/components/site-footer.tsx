import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import { PersonalLink } from "./personal-link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium tracking-tight">{site.name}</p>
          <p className="mt-1 max-w-sm text-sm text-subtle">
            Platform engineering, automation and applied AI. Views are my own.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <PersonalLink link="linkedin" variant="icon" />
          <PersonalLink link="github" variant="icon" />
          <PersonalLink link="email" variant="icon" />
          <a
            href="#main"
            aria-label="Back to top"
            className="ml-2 inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <ArrowUp className="size-4" aria-hidden />
          </a>
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-line py-6 font-mono text-[0.7rem] text-subtle sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>Diagrams on this site are conceptual. No confidential employer information is shown.</p>
      </div>
    </footer>
  );
}
