import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { blogPostPath, formatBlogDate, type BlogPost } from '@/lib/blog/posts';

export function BlogPostCard({
  post,
  priority = false,
}: {
  post: BlogPost;
  priority?: boolean;
}) {
  const titleId = `blog-post-${post.slug}`;

  return (
    <article>
      <Link
        href={blogPostPath(post.slug)}
        aria-labelledby={titleId}
        prefetch={false}
        className="border-border group focus-visible:ring-ring bg-card hover:border-primary/50 grid overflow-hidden rounded-2xl border transition-colors focus-visible:ring-2 focus-visible:outline-none lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
      >
        <div className="relative aspect-[1200/630] overflow-hidden bg-[#0a1011] lg:aspect-auto">
          <Image
            src={post.cover.url}
            alt=""
            width={1200}
            height={630}
            sizes="(min-width: 1024px) 58vw, 100vw"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none"
          />
        </div>
        <div className="flex min-w-0 flex-col justify-center p-6 sm:p-10 lg:p-12">
          <div className="text-muted-foreground mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
            <span className="bg-primary/10 text-primary rounded-full px-3 py-1 font-semibold">
              {post.category}
            </span>
            <time dateTime={post.publishedAt}>
              {formatBlogDate(post.publishedAt)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} мин</span>
          </div>
          <h2
            id={titleId}
            className="text-foreground group-hover:text-primary text-[clamp(1.75rem,3.3vw,2.65rem)] leading-[1.1] font-semibold tracking-[-0.035em] text-balance transition-colors"
          >
            {post.title}
          </h2>
          <p className="text-muted-foreground mt-5 max-w-md leading-relaxed">
            {post.description}
          </p>
          <span className="text-primary mt-8 inline-flex min-h-11 items-center gap-2 self-start font-semibold">
            Читать статью
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
