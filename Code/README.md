# Code

> Part of the [R-Candy Rocket Project](../README.md) documentation.

This folder contains supporting software for maintaining the documentation. The project website source lives in [website](../website).

> No code in this repository models, sizes or predicts the performance of rocket motors, and such code will not be accepted.

## Contents

| Path | Purpose |
| --- | --- |
| [documentation-tools](documentation-tools/README.md) | Link and image-path checker for all Markdown files |

## Website architecture (summary)

| Item | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router), static export |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Icons | Lucide |
| Markdown rendering | react-markdown, remark-gfm, rehype-slug, rehype-raw |
| Hosting | Vercel (static output in `website/out`) |

Key files:

- `website/src/data/site.ts` — site metadata, navigation, GitHub links
- `website/src/data/team.ts` — editable team details
- `website/src/data/methodology.ts` — stage statuses shown on the website
- `website/src/lib/docs.ts` — registry of Markdown documents rendered under `/documentation/`
- `website/scripts/sync-assets.mjs` — copies `/Images` and documentation assets into `website/public` before each build
