import type { MetadataRoute } from 'next';
import { ALL_ALBUM_SLUGS, SUB_ALBUMS } from '@/lib/albums';
import { SITE } from '@/lib/site';

const STATIC_ROUTES = [
  '',
  '/our-team',
  '/gallery',
  '/annual-reports-and-itr',
  '/assessments',
  '/therapy',
  '/training',
  '/mosje',
  '/sanctuary',
  '/contact-us',
];

// No lastModified: the real dates are not known, and a build date would be false.
export default function sitemap(): MetadataRoute.Sitemap {
  const albumRoutes = [
    ...ALL_ALBUM_SLUGS,
    ...Object.entries(SUB_ALBUMS).flatMap(([album, subs]) => subs.map((s) => `${album}/${s.slug}`)),
  ].map((path) => `/gallery/${path}`);

  return [...STATIC_ROUTES, ...albumRoutes].map((route) => ({
    url: `${SITE.url}${route}`,
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : route.startsWith('/gallery/') ? 0.7 : 0.8,
  }));
}
