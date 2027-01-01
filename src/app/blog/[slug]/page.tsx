import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';

import { BlogBreadcrumbs } from '@/components/blog/BlogBreadcrumbs';
import { BlogCta } from '@/components/blog/BlogCta';
import { StartingPrices } from '@/components/blog/StartingPrices';
import { aboutContent } from '@/config/about';
import { absoluteUrl, createPageMetadata } from '@/config/seo';
import {
  blogPostPath,
  formatBlogDate,
  getBlogPost,
  getBlogPosts,
} from '@/lib/blog/posts';
import { articleStructuredData } from '@/lib/seo/blog-structured-data';
import { serializeJsonLd } from '@/lib/seo/structured-data';

type ArticlePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return createPageMetadata({
    title: `${post.title} | NEXCORE`,
    description: post.description,
    path: blogPostPath(post.slug),
    image: { ...post.cover, width: 1200, height: 630 },
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      author: { name: aboutContent.name, url: absoluteUrl('/#about') },
    },
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  // Only repository-controlled MDX is compiled, never input from users or APIs.
  const { content } = await compileMDX({
    source: post.body,
    components: { StartingPrices },
  });

  return (
    <main className="section-light bg-background text-foreground min-h-screen py-5 sm:py-8 lg:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(articleStructuredData(post)),
        }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <BlogBreadcrumbs articleTitle={post.title} />
        <article>
          <header className="border-border mt-5 grid items-center gap-5 border-b pb-6 lg:mt-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-8 lg:pb-8">
            <div>
              <div className="text-muted-foreground mb-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                <span className="text-primary font-semibold">
                  {post.category}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.publishedAt}>
                  {formatBlogDate(post.publishedAt)}
                </time>
                <span aria-hidden="true">·</span>
                <span>{post.readingMinutes} мин</span>
              </div>
              <h1 className="text-foreground text-[clamp(2.15rem,4.2vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-balance">
                {post.title}
              </h1>
              <p className="text-muted-foreground mt-3 text-base leading-relaxed sm:text-lg">
                {post.description}
              </p>
              <Link
                href="/#about"
                prefetch={false}
                className="text-foreground focus-visible:ring-ring mt-3 inline-flex min-h-12 items-center gap-3 rounded-lg font-medium focus-visible:ring-2 focus-visible:outline-none"
              >
                <Image
                  src="/alexey-shakhov.webp"
                  alt=""
                  width={48}
                  height={48}
                  loading="eager"
                  className="size-12 rounded-full object-cover"
                />
                <span>
                  {aboutContent.name}
                  <span className="text-muted-foreground block text-sm">
                    Веб-разработчик NEXCORE
                  </span>
                </span>
              </Link>
              {post.updatedAt && (
                <p className="text-muted-foreground mt-3 text-xs">
                  Обновлено:{' '}
                  <time dateTime={post.updatedAt}>
                    {formatBlogDate(post.updatedAt)}
                  </time>
                </p>
              )}
            </div>
            <Image
              src={post.cover.url}
              alt={post.cover.alt}
              width={1200}
              height={630}
              sizes="(min-width: 1024px) 44vw, 100vw"
              loading="eager"
              fetchPriority="high"
              className="border-border hidden w-full rounded-xl border object-cover lg:block"
            />
          </header>
          <div className="mx-auto max-w-3xl pt-5 sm:pt-8">
            <div className="prose prose-lg prose-headings:text-foreground prose-headings:tracking-tight prose-p:text-foreground/85 prose-li:text-foreground/85 prose-strong:text-foreground prose-a:text-primary prose-a:underline-offset-4 prose-hr:border-border max-w-none">
              {content}
            </div>
            <div className="mt-12 sm:mt-16">
              <BlogCta />
            </div>
            <Link
              href="/blog"
              className="text-primary mt-8 inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
            >
              ← Все статьи
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
