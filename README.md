# RescueStack

Marketing site for [RescueStack](https://filipbekic01.github.io/rescuestack/), Filip Bekić’s solo practice in Novi Sad. Two kinds of work: helping a team adopt AI in day-to-day work and software development, and using AI to get a stalled or late project back to a working version.

The site is static HTML built with [Astro](https://astro.build). Serbian in Latin script is the default (`/`). English is at `/en/`.

## Develop

Node.js 22 or newer.

```bash
npm install
npm run dev
```

Defaults match the GitHub Pages project URL, so the dev server is mounted at the base path:

- Serbian: http://localhost:4321/rescuestack/
- English: http://localhost:4321/rescuestack/en/

To preview at the domain root (as on a custom domain):

```bash
BASE_PATH=/ npm run dev
```

Then open http://localhost:4321/ and http://localhost:4321/en/.

## Build

```bash
npm run check
npm run build
npm run preview
```

`npm run check` is the Astro type check. `npm run build` writes the site to `dist/`. `npm run preview` serves that folder.

`npm run brand` regenerates the Open Graph images, the PNG favicon, and the Apple touch icon. It needs Chrome. The committed images in `public/` are what the site ships, so you only rerun this after a visual change to the mark.

## Contact address

The public email is a single constant, `contactEmail`, in [`src/site.ts`](src/site.ts). Change it there and every mailto link and visible address updates.

Copy for the two languages lives in [`src/i18n/sr.ts`](src/i18n/sr.ts) and [`src/i18n/en.ts`](src/i18n/en.ts).

## Site URL and base path

`astro.config.mjs` reads two variables. A shell variable wins over a `.env` file. Copy [`.env.example`](.env.example) to `.env` for a local override.

The planned domain is `rescuestackhq.com`. It is not registered yet, so production stays on the project URL below. The switch is the two variables plus a `CNAME` file — nothing else in the templates is hardcoded to the host.

| Variable | Now (GitHub Pages) | When `rescuestackhq.com` is live |
| --- | --- | --- |
| `SITE_URL` | `https://filipbekic01.github.io` | `https://rescuestackhq.com` |
| `BASE_PATH` | `/rescuestack` | `/` |

`SITE_URL` is the origin only: no path, no trailing slash. `BASE_PATH` is the path prefix. `/` means the site is served from the root of that origin.

The production values are set in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) on the build step. Change them there when the site moves off the project URL.

## GitHub Pages

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) typechecks, builds, and, on a push to `main`, deploys `dist/` to GitHub Pages. Pull requests build and check the HTML, and do not deploy.

Before the first successful deploy, set the repository source:

**Settings → Pages → Build and deployment → Source: GitHub Actions**

The site is then published at https://filipbekic01.github.io/rescuestack/

## Custom domain

1. In `.github/workflows/pages.yml`, set `SITE_URL` to `https://rescuestackhq.com` and `BASE_PATH` to `/`.
2. Add `public/CNAME` with the domain alone, one line, no `https://` and no path:

   ```
   rescuestackhq.com
   ```

   Astro copies `public/` into the deployed site. GitHub Pages reads that `CNAME` file as the custom domain. Do not commit a `CNAME` until the domain is real — a placeholder sends Pages to the wrong host.

3. At the DNS host, point the name at GitHub Pages. Confirm the current addresses in [GitHub’s custom-domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) before changing records. Those docs currently list, for an apex domain (`your-domain.com`), these A records:

   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```

   and these AAAA records:

   ```
   2606:50c0:8000::153
   2606:50c0:8001::153
   2606:50c0:8002::153
   2606:50c0:8003::153
   ```

   For `www.rescuestackhq.com`, use a CNAME record aimed at `filipbekic01.github.io` instead of the A/AAAA records. The planned host is the apex, `rescuestackhq.com`.

4. In the repository: **Settings → Pages → Custom domain**. Enter `rescuestackhq.com`, save, and turn on **Enforce HTTPS** after the certificate is issued.
5. Push to `main`. The workflow publishes the new base path together with the `CNAME` file.

Canonical URLs, the sitemap, `robots.txt`, and Open Graph image URLs all follow `SITE_URL` and `BASE_PATH`, so they do not need a separate edit.
