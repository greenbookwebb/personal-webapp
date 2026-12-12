# AGENTS.md — lachlanwebb.xyz

Knowledge base and working notes for coding agents (Codex, Claude Code) on this repo.

## What this is

Lachlan Webb's personal site and blog, live at https://lachlanwebb.xyz.
Astro 7 static site, deployed on Vercel via GitHub integration
(push to `main` = production; any other branch = preview deploy).

## Status (as of 2026-12-12)

- `main` still has the **old** React/Vite portfolio (coloured tags, cards, CV sections).
- Branch `feat/astro-redesign` has the **new** Astro rebuild. Preview deploy succeeds.
  No PR opened yet. Merge with **squash** (the first commit on the branch
  accidentally included `personal.pen`; a later commit removed it).

## Design direction (decided with Lachlan)

- Modelled on **leerob.com**, with "a bit more stuff" on the homepage.
  Secondary reference: julia-chen.earth (year-grouped writing list, hand-drawn
  labels like "start here", personal photo/books, reading list).
- White page, single ~640px column, serif body (Iowan Old Style → Palatino → Georgia),
  small grey sans for metadata/dates, grey underlined links, hairline row dividers,
  one accent colour (orange) used only for post labels. Auto dark mode.
- No cards, no coloured tags, no scroll animations.
- CV content stays short (one line per role); the full CV is the PDF.
- Do **not** edit `personal.pen` (local design file, gitignored).

## Where things live

| What | File |
|---|---|
| All homepage copy: bio (short/long), now, experience, projects, reading, links, email | `src/data/site.ts` |
| Blog posts (Markdown) | `src/content/writing/*.md` |
| Post schema (`title`, `description`, `date`, optional `note`, `draft`) | `src/content.config.ts` |
| Post helpers (sorting, dates, reading time) | `src/lib/posts.ts` |
| Global styles, colours, dark mode, `.rows`, `.prose`, `.note` | `src/styles/global.css` |
| Layout + SEO/OG tags + Vercel Analytics | `src/layouts/Base.astro` |
| Header / footer | `src/components/` |
| Pages: `/`, `/writing`, `/writing/[slug]`, `/projects`, `/reading`, `/rss.xml`, 404 | `src/pages/` |
| CV PDF, OG image, favicon | `public/` |

Email is assembled client-side in `Footer.astro` so it isn't in the HTML.

## Commands

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # must pass before pushing
```

## Open TODOs (placeholders still in the site)

1. Reading list in `site.ts` is **placeholder** (made-up picks) — replace with Lachlan's real reading.
2. Starter post `src/content/writing/rebuilding-this-site.md` is placeholder copy — rewrite or delete.
3. Long bio has `[add a personal line here]`.
4. LinkedIn link in `ELSEWHERE` has no handle.
5. Side projects: only Thrasher and the old terminal site are listed. Ask which others to add
   (candidates in ~/code/personal: axis, ringwatch, pay-check, fitness-tracker-app, hermes).
6. Not built yet: personal section (photo and/or favourite books/running, julia-chen style),
   "cited in" links from reading items back to posts, a new OG image matching the new design.
7. Open a PR from `feat/astro-redesign` → `main` once Lachlan approves the preview.

## Conventions

- Keep it minimal: new sections should be lists/rows, not cards.
- Content belongs in `src/data/site.ts` or Markdown, not hard-coded in pages.
- Australian English, plain first-person tone.
- Work on a branch; never push straight to `main`.
