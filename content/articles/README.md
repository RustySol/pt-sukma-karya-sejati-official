# How to add an article

Articles are static Markdown files rendered to HTML at build time. No database or CMS is required.

## 1. Create the Markdown file

Place articles inside the language directory matching the article language:

- English: `content/articles/en/<slug>.md`
- Indonesian: `content/articles/id/<slug>.md`

Use lowercase letters, numbers, and hyphens for `<slug>` (for example, `how-to-verify-a-p3mi-licence.md`).

If an article is published in both languages using the same `slug`, the language switcher and `hreflang` tags automatically link the two versions together. If an article exists in only one language, it is shown only in that language and `hreflang` lists only the existing language.

## 2. Add front matter

Start the file with YAML front matter between `---` lines:

```markdown
---
title: "How to verify a licensed Indonesian placement company"
description: "A short summary shown on the articles index, meta description, and search results."
date: "2026-12-23"
updated: "2026-12-28"
slug: "how-to-verify-a-p3mi-licence"
cover: "/images/articles/verify-licence-cover.webp"
coverAlt: "Descriptive text for the cover image"
draft: false
---

Write your article body in standard Markdown.

## Subheading

Standard **bold**, *italic*, [links](https://siskop2mi.bp2mi.go.id/), lists, and images are supported.

- First point
- Second point
```

### Front matter fields

| Field | Required | Notes |
| --- | --- | --- |
| `title` | Yes | Article headline (`<h1>`) and page `<title>` |
| `description` | Yes | Summary shown on the article card and meta description |
| `date` | Yes | Publication date in `YYYY-MM-DD` format (used for newest-first sorting) |
| `updated` | No | Last updated date in `YYYY-MM-DD` format (also used in `sitemap.xml` and Article JSON-LD) |
| `slug` | No | URL slug; defaults to the file name without `.md` |
| `cover` | No | Path under `public/`, e.g. `/images/articles/my-cover.webp` |
| `coverAlt` | No | Accessible alt text for the cover image |
| `draft` | No | Set `draft: true` to keep the article out of the built site |

## 3. Add article images (optional)

Put article images in:

```text
public/images/articles/
```

Reference them in front matter (`cover: "/images/articles/your-image.webp"`) or in Markdown (`![Alt text](/images/articles/your-image.webp)`). Strip EXIF/GPS metadata from photos before committing them.

## 4. Mark a work-in-progress article as a draft

Set `draft: true` in the front matter. Draft articles are skipped by the index page, static page generation, home teaser, and `sitemap.xml`. Change it to `draft: false` (or remove the line) when ready to publish.

## 5. Build and verify

Run:

```bash
pnpm typecheck
pnpm lint
pnpm build
```

Published articles appear on `/en/articles/` and `/id/articles/` (newest first), in the Home page articles teaser, and in `out/sitemap.xml`.
