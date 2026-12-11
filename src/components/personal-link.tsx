import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { Github, Linkedin } from "./brand-icons";
import { site, type LinkKey } from "@/content/site";
import { cn, isSupplied } from "@/lib/utils";

const meta: Record<LinkKey, { label: string; icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }> }> = {
  linkedin: { label: "LinkedIn", icon: Linkedin },
  github: { label: "GitHub", icon: Github },
  email: { label: "Email", icon: Mail },
  resume: { label: "Resume", icon: FileText },
};

export function hrefFor(key: LinkKey): string | null {
  const value = site.links[key];
  if (!isSupplied(value)) return null;
  return key === "email" ? `mailto:${value}` : value;
}

export const linkMeta = meta;

type Props = {
  link: LinkKey;
  variant?: "icon" | "button" | "ghost";
  label?: string;
  className?: string;
};

/**
 * Renders a personal link. When the URL has not been supplied in content/site.ts
 * it renders a non-interactive, clearly marked placeholder instead of a dead link.
 */
export function PersonalLink({ link, variant = "ghost", label, className }: Props) {
  const { label: defaultLabel, icon: Icon } = meta[link];
  const text = label ?? defaultLabel;
  const href = hrefFor(link);
  const external = href && !href.startsWith("mailto:") && !href.startsWith("/");

  const base =
    variant === "icon"
      ? "inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
      : variant === "button"
        ? "group inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-fg transition-colors hover:border-fg"
        : "group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg";

  if (!href) {
    return (
      <span
        className={cn(base, "cursor-not-allowed opacity-60 placeholder-mark hover:border-line hover:text-muted", className)}
        title={`${defaultLabel}: link not yet supplied`}
        {...(variant === "icon" ? { role: "img", "aria-label": `${text} (link to be added)` } : {})}
      >
        <Icon className="size-4" aria-hidden />
        {variant !== "icon" && (
          <>
            {text}
            <span className="font-mono text-[0.65rem] uppercase tracking-wider text-subtle">soon</span>
          </>
        )}
      </span>
    );
  }

  return (
    <a
      href={href}
      className={cn(base, className)}
      aria-label={variant === "icon" ? text : undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(link === "resume" ? { download: true } : {})}
    >
      <Icon className="size-4" aria-hidden />
      {variant !== "icon" && (
        <>
          {text}
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </>
      )}
    </a>
  );
}
