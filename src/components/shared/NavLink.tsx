'use client';

import type { MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

interface NavLinkProps {
  href: string;
  label: string;
  className?: string;
  onClick?: () => void;
  active?: boolean;
}

export function NavLink({
  href,
  label,
  className,
  onClick,
  active = false,
}: NavLinkProps) {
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
    if (!href.startsWith('/#') || pathname !== '/') {
      onClick?.();
      return;
    }

    event.preventDefault();
    const id = href.slice(2);
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    document.getElementById(id)?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', `#${id}`);
    onClick?.();
  };

  return (
    <Link
      href={href}
      prefetch={href.startsWith('/#') ? false : undefined}
      onClick={handleClick}
      aria-current={active ? 'location' : undefined}
      className={cn(
        'text-muted-foreground hover:text-primary focus-visible:ring-ring rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none',
        className,
        active && 'text-primary!',
      )}
    >
      {label}
    </Link>
  );
}
