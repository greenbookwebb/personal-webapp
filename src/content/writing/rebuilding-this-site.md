---
title: Rebuilding this site
description: Why I swapped a portfolio landing page for something simpler, with room to write.
date: 2026-12-12
note: start here
---

The old version of this site was a portfolio: coloured tags, cards, a big headline, and my CV laid out section by section. It looked fine, but it said the same things my LinkedIn does, and there was nowhere to put anything I was thinking about.

So I rebuilt it to be smaller and more personal. It's now a short bio, what I'm working on, and a place to write.

## How it's built

- **Astro**, with each post as a Markdown file in the repo.
- Every page is built ahead of time, so it's fast and link previews work.
- Hosted on **Vercel**, deployed on every push to `main`.

Writing a post is just adding a file:

```md
---
title: My next post
description: One line on what it's about.
date: 2027-01-10
---

Start writing here.
```

## What I'll write about

Product management for technical products, DeFi mechanics, credentials and identity, and what it's like building things with coding agents. Mostly short.

> _Placeholder — rewrite this post in your own words before publishing._
