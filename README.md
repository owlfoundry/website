# OwlFoundry Website

The public website for [OwlFoundry](https://github.com/owlfoundry), built with Astro and deployed on Cloudflare Workers.

## Development

Requirements:

- Node.js 24.16+ (24.x recommended); Node.js 22.23.4+ on 22.x or 26.3+ is also supported.
- pnpm 11.17.0

```bash
pnpm install
pnpm dev
```

## Quality checks

```bash
pnpm run audit
pnpm check
pnpm build
pnpm check:worker
```

[Lefthook](https://github.com/evilmartians/lefthook) installs Git hooks during dependency installation. Commits run the quality suite, and pushes run a production build.

## Blog

Create `src/content/blog/<slug>.md` using a lowercase, hyphen-separated filename. Start with this frontmatter, then write the article below it in Markdown:

```yaml
---
title: "A note from the foundry"
description: "A one-sentence summary for the archive and RSS feed."
pubDate: 2026-08-06
updatedDate: 2026-08-07 # Optional
tags: [engineering] # Defaults to []
author: OwlFoundry # Defaults to OwlFoundry
draft: true # Defaults to false
---
```

Remove `draft: true` when the post is ready. Published posts appear at `/blog/<slug>/`, in the archive and RSS feed, and among the three latest posts on the homepage. Dates are displayed in UTC.

## Deployment

Pushes to `main` are checked, built, and deployed by GitHub Actions. The repository must provide these Actions secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

The workflow intentionally uses repository-level secrets and does not select a GitHub Environment. The `owlfoundry.org` custom domain is managed separately in the Cloudflare dashboard, so Wrangler does not declare a route.

The production sitemap is available at <https://owlfoundry.org/sitemap-index.xml>.

To deploy manually:

```bash
pnpm build
pnpm deploy
```
