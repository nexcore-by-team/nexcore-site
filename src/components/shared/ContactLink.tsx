'use client';

import type { MouseEvent, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface ContactLinkProps {
  children: ReactNode;
  className?: string;
}

export function ContactLink({ children, className }: ContactLinkProps) {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (pathname !== '/') return;

    const target = document.getElementById('contact');
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.history.replaceState(null, '', '/#contact');
  };

  return (
    <Link href="/#contact" onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
