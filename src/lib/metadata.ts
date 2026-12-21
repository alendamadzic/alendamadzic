import type { Metadata } from 'next';
import { getPost } from '@/lib/lists/writing';
import { site } from '@/lib/site';

export function postMetadata(slug: string): Metadata {
  const post = getPost(slug);
  const image = { url: `/og/${post.slug}`, width: 1200, height: 630, alt: post.title };

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: post.link,
      types: { 'application/rss+xml': [{ url: '/feed.xml', title: `${site.author} · Writing` }] },
    },
    authors: [{ name: site.author, url: site.url }],
    openGraph: {
      type: 'article',
      url: post.link,
      siteName: site.name,
      locale: site.locale,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [site.author],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}
