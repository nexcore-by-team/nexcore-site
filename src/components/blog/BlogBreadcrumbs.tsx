import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function BlogBreadcrumbs({ articleTitle }: { articleTitle?: string }) {
  return (
    <nav aria-label="Хлебные крошки" className="text-muted-foreground text-sm">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            href="/"
            prefetch={false}
            className="hover:text-primary underline-offset-4 hover:underline"
          >
            Главная
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="size-3.5" />
        </li>
        <li>
          {articleTitle ? (
            <Link
              href="/blog"
              prefetch={false}
              className="hover:text-primary underline-offset-4 hover:underline"
            >
              Блог
            </Link>
          ) : (
            <span aria-current="page" className="text-foreground">
              Блог
            </span>
          )}
        </li>
        {articleTitle && (
          <>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li className="text-foreground min-w-0" aria-current="page">
              {articleTitle}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}
