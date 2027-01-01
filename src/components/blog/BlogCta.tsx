import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { blogConfig } from '@/config/blog';

export function BlogCta() {
  return (
    <aside className="border-border bg-card text-foreground rounded-2xl border p-6 sm:p-9">
      <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
        {blogConfig.ctaTitle}
      </h2>
      <p className="text-muted-foreground mt-3 max-w-xl leading-relaxed">
        {blogConfig.ctaDescription}
      </p>
      <Link
        href="/#contact"
        prefetch={false}
        className="bg-primary text-primary-foreground focus-visible:ring-ring hover:bg-accent mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg px-5 font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none sm:w-auto"
      >
        Обсудить проект
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </aside>
  );
}
