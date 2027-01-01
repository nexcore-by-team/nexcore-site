'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

import { siteConfig } from '@/config/site';
import { NavLink } from './NavLink';

export function DesktopNav() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== '/' || !('IntersectionObserver' in window)) return;

    const sections = siteConfig.navItems.flatMap(({ href }) => {
      if (!href.startsWith('/#')) return [];
      const section = document
        .getElementById(href.slice(2))
        ?.closest('section');
      return section ? [{ href, section }] : [];
    });
    if (!sections.length) return;

    let observer: IntersectionObserver | undefined;

    const observe = () => {
      observer?.disconnect();
      if (!window.matchMedia('(min-width: 1200px)').matches) return;
      const visible = new Set<Element>();
      // A narrow reading line below the sticky header, independent of width.
      const height = window.innerHeight;
      const readingLine = Math.min(
        height - 2,
        Math.max(80, Math.round(height * 0.25)),
      );

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
          }
          const current = sections.find(({ section }) => visible.has(section));
          setActive(current?.href ?? null);
        },
        {
          rootMargin: `-${readingLine}px 0px -${Math.max(0, height - readingLine - 2)}px 0px`,
          threshold: 0,
        },
      );

      for (const { section } of sections) observer.observe(section);
    };

    observe();
    window.addEventListener('resize', observe);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', observe);
    };
  }, [pathname]);

  return (
    <nav
      aria-label="Основная навигация"
      className="hidden flex-1 items-center justify-center gap-4 min-[1200px]:flex xl:gap-5"
    >
      {siteConfig.navItems.map((item) => (
        <NavLink
          key={item.href}
          href={item.href}
          label={item.label}
          active={item.href.startsWith('/#') ? pathname === '/' && active === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`)}
          className="text-foreground/90 after:bg-primary relative inline-flex min-h-11 items-center text-sm xl:text-[15px] font-medium whitespace-nowrap after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:transition-transform hover:after:scale-x-100 aria-[current=location]:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none"
        />
      ))}
    </nav>
  );
}
