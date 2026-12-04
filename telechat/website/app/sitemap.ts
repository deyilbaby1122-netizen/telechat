import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://telechat.app';
  const routes = [
    '',
    '/features',
    '/pricing',
    '/about',
    '/blog',
    '/blog/how-telechat-builds-websites-in-seconds',
    '/blog/seo-architecture-for-ai-saas-platforms',
    '/contact',
    '/login',
    '/signup',
  ];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
