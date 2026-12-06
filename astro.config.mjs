import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` is the production URL. It is used for canonical links, social
// preview tags and the sitemap.
export default defineConfig({
  site: 'https://rescuestackhq.com',
  integrations: [sitemap()],
});
