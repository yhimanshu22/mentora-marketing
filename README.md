# Mentora Marketing Site

Marketing site for **Mentora** — a real-time AI copilot for live calls and interviews with sub-second audio transcription, resume-grounded answers, and a screen-share-invisible desktop overlay.

[![Mentora AI - Real-time AI copilot for live calls and interviews | Product Hunt](https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1175821&theme=light&t=1782303221233)](https://www.producthunt.com/products/mentora-ai?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-mentora-ai)

Live: [https://mentora.cv](https://mentora.cv)

Separate from the desktop app repo — deploy this as a static site (Vercel, etc.).

## Stack

- React 19 + Vite 6 + TypeScript
- Prerendered HTML for SEO (`scripts/prerender.ts`)
- `llms.txt` + markdown mirrors (`scripts/generate-seo-files.ts`)

## Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

Output: `dist/` (includes `robots.txt`, `sitemap.xml`, `llms.txt`, markdown mirrors)

## SEO ops

See [`seo/PLAYBOOK.md`](seo/PLAYBOOK.md) for the weekly loop (GSC regexes, buyer questions, AI citation scorecard).

## Customize

Edit copy and links in `src/content.ts` — keep `PRODUCT_ONE_LINER` identical on external profiles (GitHub, G2, Crunchbase, LinkedIn, Product Hunt).
