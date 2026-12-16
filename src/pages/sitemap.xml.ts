import { getCollection } from 'astro:content';
import { BRANDS } from '../data/brands';
import { CLIENTS } from '../data/clients';
import { SITE_CONFIG } from '../config/site';

export async function GET() {
  const articles = await getCollection('articles');

  const staticPaths = [
    '/',
    '/recommend/',
    '/ranking/',
    '/2026/',
    '/2027/',
    '/brands/',
    '/compare/',
    '/pricing/',
    '/guide/',
    '/clients/',
    '/tutorials/',
    '/knowledge/',
    '/troubleshooting/',
    '/faq/',
    '/articles/',
    '/about/',
    '/privacy/',
    '/terms/',
    '/disclaimer/',
    '/corrections/',
    '/updates/',
    '/sitemap/',
    '/contact/',
  ];

  const allPaths = [
    ...staticPaths,
    ...BRANDS.map((b) => b.reviewUrl),
    ...CLIENTS.map((c) => `/clients/${c.slug}/`),
    ...articles.map((a) => `/articles/${a.id}/`),
  ];

  const uniquePaths = [...new Set(allPaths)];
  const lastmod = SITE_CONFIG.updatedAt;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniquePaths
  .map(
    (p) => `  <url>
    <loc>${new URL(p, SITE_CONFIG.siteDomain).toString()}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
