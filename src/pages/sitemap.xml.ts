import type { APIRoute } from 'astro';

/**
 * A one-page sitemap generated from `Astro.site`, so it follows `SITE_URL`.
 * Add more entries here if the site grows beyond the homepage.
 */
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://saadalmahmud.me');
  const loc = new URL('/', origin).href;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${loc}</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
