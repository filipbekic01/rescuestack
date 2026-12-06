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
- Set `site` in `astro.config.mjs` to the production URL once the domain is live.
