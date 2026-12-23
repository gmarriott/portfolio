# George Marriott - Portfolio

Personal portfolio for [gmarriott.dev](https://gmarriott.dev), built with [Astro](https://astro.build) and TypeScript.

## Development

Uses Node 26 (run `nvm use` to switch to the version in `.nvmrc`). Astro needs 22.23.4 or later.

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Preview the production build |

## Editing content

- Bio details, skills and links: `src/data/site.ts` (the hero sentence is in `src/components/Hero.astro`)
- Projects: `src/data/projects.ts`, with screenshots in `src/assets/projects/`
- Testimonials: `src/data/testimonials.ts`
- CV: replace `public/George-Marriott-CV.pdf`

## Deployment (Cloudflare Workers)

- Production branch: `master`
- Build command: `npm run build`
- Output directory: `dist`
