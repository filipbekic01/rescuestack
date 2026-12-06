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

- `src/site.ts` holds all copy, links and lists (services, process, work, FAQ). Set `email` there to show an email button in the contact section.
- `src/pages/index.astro` is the page markup.
- `src/styles/global.css` holds the design tokens (colours, fonts) and all styles.
- Set `site` in `astro.config.mjs` to the production URL once the domain is live.
