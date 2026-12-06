# RescueStack

Marketing site for RescueStack: AI-driven software builds, extensions and rescues by Filip Bekić.

Built with [Astro](https://astro.build). One page, static output, no client-side JavaScript.

## Develop

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`.

## Editing

- `src/site.ts` holds all copy, links and lists (services, process, work, FAQ). Set `email` or `booking` there to show an email or "Book a call" button in the contact section.
- `src/assets/filip.jpg` is the portrait used in the hero and About section; replace the file to change it.
- `src/pages/index.astro` is the page markup.
- `src/styles/global.css` holds the design tokens (colors, fonts) and all styles.
- The production URL is set in two places: `site` in `astro.config.mjs` and `url` in `src/site.ts`. `public/robots.txt` also names it.

## Search and crawlers

- `src/layouts/Base.astro` writes the title, description, canonical link and social preview tags.
- `src/pages/index.astro` builds the schema.org structured data (person, business, services, FAQ) from `src/site.ts`.
- `/sitemap-index.xml` is generated at build time; `/robots.txt` allows every crawler.
- `/llms.txt` is a plain-text summary for AI assistants, generated from `src/site.ts`.
- `npm run images` regenerates the social preview image, icons and public portrait in `public/`. Run it after changing the portrait.
