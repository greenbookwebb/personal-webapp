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
- White page, single ~640px column, system sans body and Jost headings,
  small grey text for metadata/dates, grey underlined links, hairline row dividers,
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

## Open TODOs

- Add a homepage photo if Lachlan supplies a replacement.
- Projects: only significant work. Lachlan doesn't want small GitHub repos (ringwatch, pay-check, Thrasher, etc.) listed.
- Add AXIS writing and additional reading only after Lachlan confirms the entries.
- Open a PR from `feat/astro-redesign` to `main` once Lachlan approves the preview. Squash-merge it.

## Conventions

- Keep it minimal: new sections should be lists/rows, not cards.
- Content belongs in `src/data/site.ts` or Markdown, not hard-coded in pages.
- Australian English, plain first-person tone.
- Work on a branch; never push straight to `main`.
