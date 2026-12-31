'use client';

import type { MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { siteConfig } from '@/config/site';

export function LogoLink({ priority = false }: { priority?: boolean }) {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (pathname === '/') {
      event.preventDefault();
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', '/');
    }
  };

  return (
    <Link
      href="/"
      prefetch={pathname === '/' ? false : undefined}
      onClick={handleClick}
      aria-label={`${siteConfig.name} — на главную`}
      className="focus-visible:ring-ring inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-sm focus-visible:ring-2 focus-visible:outline-none"
    >
      <Image
        src="/logo.png"
        alt=""
        width={36}
        height={36}
        priority={priority}
        className="h-9 w-9 rounded-xl object-cover"
      />
      <span className="text-foreground text-lg font-extrabold tracking-tight">
        {siteConfig.name}
      </span>
    </Link>
  );
}
