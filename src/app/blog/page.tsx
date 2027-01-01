import type { Metadata } from 'next';

import { BlogBreadcrumbs } from '@/components/blog/BlogBreadcrumbs';
import { BlogPostCard } from '@/components/blog/BlogPostCard';
import { BlogCta } from '@/components/blog/BlogCta';
import { blogConfig } from '@/config/blog';
import { createPageMetadata } from '@/config/seo';
import { getBlogPosts } from '@/lib/blog/posts';
import { blogStructuredData } from '@/lib/seo/blog-structured-data';
import { serializeJsonLd } from '@/lib/seo/structured-data';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: blogConfig.metadataTitle,
    description: blogConfig.description,
    path: '/blog',
    index: getBlogPosts().length > 0,
  });
}

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <main className="section-light bg-background text-foreground min-h-screen py-5 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(blogStructuredData(posts)),
        }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <BlogBreadcrumbs />
        <div className="border-border mt-5 mb-5 grid items-end gap-3 border-b pb-5 lg:mt-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-primary mb-3 font-mono text-xs tracking-[0.15em]">
              {blogConfig.badge}
            </p>
            <h1 className="text-foreground text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.05em] text-balance">
              {blogConfig.heading}
            </h1>
          </div>
          <p className="text-muted-foreground max-w-lg text-lg leading-relaxed">
            {blogConfig.intro}
          </p>
        </div>
        <div className="grid gap-8">
          {posts.map((post, index) => (
            <BlogPostCard key={post.slug} post={post} priority={index === 0} />
          ))}
          {!posts.length && (
            <p className="text-muted-foreground">
              Материалы появятся здесь после публикации.
            </p>
          )}
        </div>
        <div className="mt-8 sm:mt-12">
          <BlogCta />
        </div>
      </div>
    </main>
  );
}
