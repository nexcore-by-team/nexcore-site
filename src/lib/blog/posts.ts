import 'server-only';

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { cache } from 'react';

import {
  blogFrontmatterSchema,
  type BlogFrontmatter,
} from '@/schemas/blog.schema';

export type BlogPost = BlogFrontmatter & {
  slug: string;
  body: string;
  readingMinutes: number;
};

const blogDirectory = path.join(process.cwd(), 'content', 'blog');
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const getBlogPosts = cache((): BlogPost[] => {
  return readdirSync(blogDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.mdx'))
    .map((entry) => {
      const slug = entry.name.slice(0, -4);
      if (!slugPattern.test(slug)) {
        throw new Error(`Invalid blog slug: ${entry.name}`);
      }

      const { data, content } = matter(
        readFileSync(path.join(blogDirectory, entry.name), 'utf8'),
      );
      const frontmatter = blogFrontmatterSchema.parse(data);
      const words = content
        .replace(/<[^>]+>/g, ' ')
        .trim()
        .split(/\s+/u).length;
      return {
        ...frontmatter,
        slug,
        body: content,
        readingMinutes: Math.max(1, Math.ceil(words / 200)),
      };
    })
    .filter((post) => !post.draft)
    .sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt) ||
        a.slug.localeCompare(b.slug),
    );
});

export function getBlogPost(slug: string): BlogPost | undefined {
  if (!slugPattern.test(slug)) return undefined;
  return getBlogPosts().find((post) => post.slug === slug);
}

export function blogPostPath(slug: string): string {
  return `/blog/${slug}`;
}

export function formatBlogDate(date: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}
