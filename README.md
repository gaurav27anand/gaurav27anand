# Gaurav Anand

Platform engineer with 12+ years building developer platforms, CI/CD and automation, currently in Electronic Trading Infrastructure at Morgan Stanley, and applying AI to engineering workflows.

**Website:** [gaurav-anand.me](https://gaurav-anand.me) · **LinkedIn:** [in/gaurav27a](https://www.linkedin.com/in/gaurav27a)

---

## About this repository

Source for [gaurav-anand.me](https://gaurav-anand.me). Next.js 16 (App Router, static export) · TypeScript · Tailwind CSS v4 · Motion · Lucide.

## Quick start

```bash
npm install          # Node 20+ (tested on Node 22)
npm run dev          # http://localhost:3000
npm run build        # static site written to ./out
npm start            # serve ./out locally to check the production build
npm run lint         # TypeScript type-check
```

## Project structure

```
src/
  content/            ← EDIT THESE to update the site. No component changes needed.
    site.ts           name, domain, LinkedIn / GitHub / email / resume links
    profile.ts        hero headline, intro, about copy, principles
    projects.ts       the five case studies (cards + /work/<slug> pages)
    experience.ts     professional journey timeline
    stack.ts          technology groups
    articles.ts       writing cards (currently placeholders)
    beyond.ts         independent work outside the day job
  app/
    layout.tsx        fonts, metadata, Open Graph, JSON-LD, theme bootstrap
    page.tsx          home page (section order)
    work/[slug]/      case-study pages, statically generated per project
    sitemap.ts        /sitemap.xml
    robots.ts         /robots.txt
    icon.svg          favicon
    template.tsx      page transition
  components/         presentational components (one per section + primitives)
public/
  og.png              social sharing image (1200×630)
```

### How placeholders work

Any link left as `""` in `src/content/site.ts` renders as a dashed, non-clickable
"soon" placeholder rather than a broken link. As soon as you fill it in, every
button, icon and contact row that uses it becomes live. Journey entries and
articles with `placeholder: true` get the same dashed treatment.

### Adding your resume

Drop `resume.pdf` into `public/` and set `links.resume: "/resume.pdf"` in `site.ts`.

### Adding an article

Replace an entry in `src/content/articles.ts` with a real title, description,
ISO date (`"2026-11-02"`), category and LinkedIn URL, and set `placeholder: false`.

## Deployment

The build is a fully static site in `out/`. The production domain
(`https://gaurav-anand.me`) is set in `src/content/site.ts` and can be
overridden with `NEXT_PUBLIC_SITE_URL`.

- **Cloudflare Pages** (current): build command `npm run build`, output directory `out`,
  environment variable `NODE_VERSION=22`. Every push to `main` redeploys.

- **Vercel** (recommended): import the repo, framework "Next.js", add the
  `NEXT_PUBLIC_SITE_URL` environment variable. No other settings needed.
- **Netlify / Cloudflare Pages**: build command `npm run build`, output directory `out`.
- **GitHub Pages / S3 / any static host**: upload the contents of `out/`.
  (For a GitHub Pages project URL like `user.github.io/repo`, add `basePath: "/repo"` in `next.config.ts`.)

## Design notes

- Dark-first, with a light theme toggle (saved in localStorage, no flash on load).
- One accent colour (amber). Typography: Geist (UI), Geist Mono (labels), Instrument Serif italic (emphasis).
- Motion is subtle and switched off automatically for users who prefer reduced motion.
- `⌘K` / `Ctrl+K` opens a quick-jump palette for sections, case studies and links.
- All diagrams are conceptual and labelled so. The CodeOwners walkthrough uses fictional data.
