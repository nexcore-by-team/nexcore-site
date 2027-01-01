import type { MetadataRoute } from 'next';

import { absoluteUrl, isSiteIndexable } from '@/config/seo';
import { blogPostPath, getBlogPosts } from '@/lib/blog/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isSiteIndexable) return [];

  const posts = getBlogPosts();
  return [
    { url: absoluteUrl('/') },
    ...(posts.length ? [{ url: absoluteUrl('/blog') }] : []),
    ...posts.map((post) => ({
      url: absoluteUrl(blogPostPath(post.slug)),
      lastModified: post.updatedAt ?? post.publishedAt,
    })),
  ];
}
