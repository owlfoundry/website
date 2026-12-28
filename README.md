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

## Brand assets

This repository is the canonical home for unified OwlFoundry brand assets (shared across `owlfoundry.org`, OwlAuth, OwlSpace, GitHub, and OAuth applications). All files under `public/brand/` are also served directly at `https://owlfoundry.org/brand/`:

| File                                     | Public URL                                               | Size / format        | Intended use                                                             |
| ---------------------------------------- | -------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------ |
| `public/brand/owlfoundry-icon.svg`       | `https://owlfoundry.org/brand/owlfoundry-icon.svg`       | `64×64` SVG          | Canonical vector mark (matches `public/favicon.svg`)                     |
| `public/brand/owlfoundry-icon-1024.png`  | `https://owlfoundry.org/brand/owlfoundry-icon-1024.png`  | `1024×1024` RGBA PNG | High-resolution master icon (rounded square, transparent corners)        |
| `public/brand/owlfoundry-icon-512.png`   | `https://owlfoundry.org/brand/owlfoundry-icon-512.png`   | `512×512` RGBA PNG   | App, OAuth, chat, and web icon (rounded square)                          |
| `public/brand/owlfoundry-avatar-512.png` | `https://owlfoundry.org/brand/owlfoundry-avatar-512.png` | `512×512` RGB PNG    | Full-bleed dark square for GitHub Org and circular-cropped avatars       |
| `public/brand/owlfoundry-mark-512.png`   | `https://owlfoundry.org/brand/owlfoundry-mark-512.png`   | `512×512` RGBA PNG   | Standalone dark mark on transparent background for light docs and slides |
| `public/owlfoundry-oauth-logo.png`       | `https://owlfoundry.org/owlfoundry-oauth-logo.png`       | `120×120` RGBA PNG   | OAuth consent screen logo                                                |

Core brand colors: deep ink `#13201c`, paper white `#f7faf9`, primary teal `#0f766e`, and dark-surface teal accent `#2dd4bf`.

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

Set `starterPrompt` to give readers a post-specific task to try with their AI tool. The page automatically adds the canonical post URL. Posts without `starterPrompt` get a general application prompt.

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
