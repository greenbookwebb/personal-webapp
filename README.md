# lachlanwebb.xyz

Personal site and blog for Lachlan Webb. Built with [Astro](https://astro.build), deployed on Vercel.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static build → dist/
npm run preview
```

## Editing

- **Homepage copy, experience, projects, reading, links:** `src/data/site.ts`
- **Blog posts:** add a Markdown file to `src/content/writing/`. Frontmatter:
  - `title`, `description`, `date` (required)
  - `note` — optional hand-drawn label shown next to the title, e.g. `start here`
  - `draft: true` — shown in dev only
- **Styles:** `src/styles/global.css` (colours, fonts, dark mode)
- **CV:** replace `public/Lachlan-Webb-CV.pdf`

RSS is at `/rss.xml`; a sitemap is generated at build time.
