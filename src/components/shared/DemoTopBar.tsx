import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import { ContactLink } from '@/components/shared/ContactLink';

interface DemoTopBarProps {
  projectTitle: string;
  nicheLabel: string;
  sourceCaseSlug?: string;
}

export function DemoTopBar({
  projectTitle,
  nicheLabel,
  sourceCaseSlug,
}: DemoTopBarProps) {
  const badgeContent = (
    <>
      <span className="text-zinc-400">Демо-кейс:</span>
      <span className="font-medium text-zinc-100">{projectTitle}</span>
      <span className="text-zinc-400">({nicheLabel})</span>
    </>
  );

  return (
    <div
      role="region"
      aria-label="Панель демо-кейса NEXCORE"
      className="sticky top-0 z-50 h-11 border-b border-zinc-800 bg-zinc-950/95 text-xs text-zinc-100 backdrop-blur sm:text-sm"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-1.5 font-medium whitespace-nowrap text-zinc-300 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>На сайт NEXCORE</span>
        </Link>

        <div className="hidden min-w-0 items-center gap-1.5 md:flex">
          {sourceCaseSlug ? (
            <Link
              href={`/cases/${sourceCaseSlug}`}
              className="inline-flex min-w-0 items-center gap-1.5 truncate rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 transition-colors hover:border-zinc-600"
            >
              {badgeContent}
            </Link>
          ) : (
            <span className="inline-flex min-w-0 items-center gap-1.5 truncate rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1">
              {badgeContent}
            </span>
          )}
        </div>

        <ContactLink className="inline-flex shrink-0 items-center gap-1 rounded-full bg-cyan-400 px-2.5 py-1 font-semibold whitespace-nowrap text-zinc-950 transition-colors hover:bg-cyan-300 sm:px-3">
          <span>Заказать такой сайт</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </ContactLink>
      </div>
    </div>
  );
}
