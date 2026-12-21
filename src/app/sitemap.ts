import type { MetadataRoute } from 'next';
import { writing } from '@/lib/lists/writing';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = writing
    .map((post) => post.date)
    .sort()
    .at(-1);

  return [
    { url: site.url, lastModified: latest, changeFrequency: 'monthly', priority: 1 },
    ...writing.map((post) => ({
      url: `${site.url}${post.link}`,
      lastModified: post.date,
      changeFrequency: 'yearly' as const,
      priority: 0.8,
    })),
  ];
}
