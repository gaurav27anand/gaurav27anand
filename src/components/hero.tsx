"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import { PersonalLink } from "./personal-link";
import { HeroSchematic } from "./hero-schematic";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const words = site.name.split(" ");

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--accent-soft), transparent)" }}
        aria-hidden
      />

      <div className="container-page">
        {/* Masthead row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="eyebrow">Platform · Automation · Applied AI</p>
          <p className="eyebrow flex items-center gap-2">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
            Currently · {profile.current.organisation} · {profile.current.focus}
          </p>
        </motion.div>

        {/* Name */}
        <h1
          id="hero-title"
          className="mt-8 flex flex-wrap gap-x-[0.22em] text-[clamp(3.25rem,16vw,10.5rem)] font-medium leading-[0.88] tracking-[-0.055em]"
        >
          {words.map((w, i) => (
            <span key={w} className="inline-block overflow-hidden pb-[0.08em]">
              <motion.span
                className="inline-block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-12 grid gap-14 pb-20 lg:mt-16 lg:grid-cols-12 lg:gap-10 lg:pb-28">
          <div className="lg:col-span-6 xl:col-span-6">
            <p className="text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.035em]">
              {profile.headline.map((line, i) => (
                <motion.span
                  key={line}
                  className="block"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 + i * 0.12, ease }}
                >
                  {i === profile.headline.length - 1 ? (
                    <em className="font-serif font-normal italic tracking-[-0.01em] text-accent">{line}</em>
                  ) : (
                    line
                  )}
                </motion.span>
              ))}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease }}
            >
              <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted">{profile.intro}</p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg transition-transform hover:-translate-y-px"
                >
                  View my work
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </a>
                <a
                  href="#journey"
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-fg transition-colors hover:border-fg"
                >
                  Explore my journey
                  <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <PersonalLink link="resume" label="Download resume" />
                <PersonalLink link="linkedin" />
                <PersonalLink link="github" />
                <PersonalLink link="email" />
              </div>
            </motion.div>
          </div>

          <motion.div
            className="hidden md:block lg:col-span-6 xl:col-span-5 xl:col-start-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease }}
          >
            <HeroSchematic />
          </motion.div>
        </div>
      </div>

      {/* Domain strip */}
      <div className="border-t border-line">
        <div className="container-page">
          <ul className="flex flex-wrap gap-x-3 gap-y-2 py-5 font-mono text-[0.72rem] text-subtle">
            {profile.domains.map((d, i) => (
              <li key={d} className="flex items-center gap-3">
                {i > 0 && <span className="text-line-strong" aria-hidden>/</span>}
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
