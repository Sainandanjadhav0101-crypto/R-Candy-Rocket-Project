# R-Candy Rocket Project — Website

Static research-portfolio website built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS 4** and **Lucide** icons. It is exported as plain HTML (`output: "export"`) and deployed on **Vercel**.

See the root [README](../README.md#27-website) for GitHub and Vercel deployment instructions.

## Commands

```bash
npm install          # install dependencies
npm run dev          # http://localhost:3000 (syncs /Images first)
npm run build        # static export to ./out
npm run typecheck    # TypeScript check
npm run start        # serve ./out locally
```

## Structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Routes: home, research, nozzle-design, calculations, methodology, safety, results, gallery, documentation, sitemap, robots |
| `src/components/` | Header, footer, gallery with lightbox, Markdown renderer, UI primitives |
| `src/data/site.ts` | Site metadata, navigation, GitHub links, disclaimers |
| `src/data/team.ts` | **Edit** to publish team details |
| `src/data/methodology.ts` | **Edit** to update stage statuses (evidence required) |
| `src/data/references.ts` | Reference list |
| `src/lib/docs.ts` | Registry of repository Markdown files rendered under `/documentation/` |
| `src/lib/gallery.ts` | Reads `/Images/gallery/gallery.json` at build time |
| `scripts/sync-assets.mjs` | Copies `/Images` and documentation assets into `public/` |

## Environment

`NEXT_PUBLIC_SITE_URL` — public URL used for canonical links, Open Graph tags and the sitemap (see `.env.example`).
