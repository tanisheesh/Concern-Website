import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// /admin is not listed: those pages send noindex, which a crawler has to be able to read.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'],
        allow: '/',
        disallow: '/api/',
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
