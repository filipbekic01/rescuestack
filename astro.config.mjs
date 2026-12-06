import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// SITE_URL is the origin only (no path). BASE_PATH is the prefix GitHub Pages
// adds for a project site.
//
// Live now:  SITE_URL=https://filipbekic01.github.io  BASE_PATH=/rescuestack
// Later, once rescuestackhq.com is serving the site:
//            SITE_URL=https://rescuestackhq.com       BASE_PATH=/
//            and add public/CNAME containing: rescuestackhq.com
// See the README.
const fileEnv = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');

const site = (process.env.SITE_URL ?? fileEnv.SITE_URL ?? 'https://filipbekic01.github.io').replace(
  /\/$/,
  '',
);

function normalizeBase(value) {
  if (value == null || value === '' || value === '/') return '/';
  const withLead = value.startsWith('/') ? value : `/${value}`;
  return withLead.replace(/\/$/, '');
}

const base = normalizeBase(process.env.BASE_PATH ?? fileEnv.BASE_PATH ?? '/rescuestack');

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: 'sr',
        locales: {
          sr: 'sr-Latn',
          en: 'en',
        },
      },
    }),
  ],
});
