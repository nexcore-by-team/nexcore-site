'use client';

import type { MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { siteConfig } from '@/config/site';

export function LogoLink() {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (pathname === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/');
    }
  };

  return (
    <Link
      href="/"
      onClick={handleClick}
      aria-label={`${siteConfig.name} — на главную`}
      className="flex shrink-0 items-center gap-2.5"
    >
      <Image
        src="/logo.png"
        alt={siteConfig.name}
        width={36}
        height={36}
        priority
        className="h-9 w-9 rounded-xl object-cover"
      />
      <span className="text-foreground text-lg font-extrabold tracking-tight">
        {siteConfig.name}
      </span>
    </Link>
  );
}
