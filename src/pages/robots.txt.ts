import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const site = (import.meta.env.SITE || 'https://filipbekic01.github.io').replace(/\/$/, '');
  const sitemap = new URL('sitemap-index.xml', `${site}${import.meta.env.BASE_URL}`).href;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
