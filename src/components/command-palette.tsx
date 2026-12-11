"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CornerDownLeft, Hash, Layers, Link2, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { nav } from "@/content/site";
import { projects } from "@/content/projects";
import { hrefFor, linkMeta } from "./personal-link";
import { cn } from "@/lib/utils";

type Item = { id: string; label: string; hint: string; group: string; href: string; external?: boolean };

const groupIcon: Record<string, typeof Hash> = { Sections: Hash, "Case studies": Layers, Links: Link2 };

function buildItems(): Item[] {
  const sections = nav.map((n) => ({ id: `s-${n.id}`, label: n.label, hint: "Section", group: "Sections", href: `/#${n.id}` }));
  const work = projects.map((p) => ({ id: `p-${p.slug}`, label: p.shortTitle, hint: p.kind, group: "Case studies", href: `/work/${p.slug}/` }));
  const links = (Object.keys(linkMeta) as (keyof typeof linkMeta)[])
    .map((k) => ({ k, href: hrefFor(k) }))
    .filter((x): x is { k: keyof typeof linkMeta; href: string } => x.href !== null)
    .map(({ k, href }) => ({ id: `l-${k}`, label: linkMeta[k].label, hint: "Link", group: "Links", href, external: !href.startsWith("/") }));
  return [...sections, ...work, ...links];
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const all = useMemo(buildItems, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? all.filter((i) => `${i.label} ${i.hint} ${i.group}`.toLowerCase().includes(q)) : all;
  }, [all, query]);

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement;
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      returnFocus.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const go = (item: Item) => {
    onClose();
    if (item.external) window.open(item.href, item.href.startsWith("mailto:") ? "_self" : "_blank", "noopener");
    else if (item.href.startsWith("/#") && window.location.pathname === "/") {
      document.getElementById(item.href.slice(2))?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", item.href);
    } else router.push(item.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[index]) {
      e.preventDefault();
      go(results[index]);
    } else if (e.key === "Tab") e.preventDefault(); // keep focus in the dialog
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-bg/70 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-elev shadow-2xl shadow-black/40"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="size-4 text-subtle" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, case study or link…"
                className="h-14 w-full bg-transparent text-sm text-fg outline-none placeholder:text-subtle"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-results"
                aria-activedescendant={results[index] ? `opt-${results[index].id}` : undefined}
                aria-label="Search"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.65rem] text-subtle">ESC</kbd>
            </div>
            <ul id="palette-results" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-subtle">No matches.</li>}
              {results.map((item, i) => {
                const header = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                const Icon = groupIcon[item.group] ?? Hash;
                return (
                  <li key={item.id} role="presentation">
                    {header && <p className="eyebrow px-3 pb-1 pt-3">{header}</p>}
                    <div
                      id={`opt-${item.id}`}
                      role="option"
                      aria-selected={i === index}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => go(item)}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm",
                        i === index ? "bg-accent-soft text-fg" : "text-muted",
                      )}
                    >
                      <Icon className="size-4 shrink-0 text-subtle" aria-hidden />
                      <span className="flex-1 truncate">{item.label}</span>
                      <span className="font-mono text-[0.65rem] uppercase tracking-wider text-subtle">{item.hint}</span>
                      {i === index ? <CornerDownLeft className="size-3.5 text-accent" aria-hidden /> : <ArrowRight className="size-3.5 opacity-0" aria-hidden />}
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
