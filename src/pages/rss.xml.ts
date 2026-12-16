import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../config/site';

export async function GET() {
  const articles = await getCollection('articles');
  return rss({
    title: `${SITE_CONFIG.siteName} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    site: SITE_CONFIG.siteDomain,
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.pubDate),
      description: post.data.description,
      link: `/articles/${post.id}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
