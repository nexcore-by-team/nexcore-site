'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Send, X } from 'lucide-react';

import { siteConfig } from '@/config/site';
import { NavLink } from './NavLink';
import { ScrollToSectionButton } from './ScrollToSectionButton';
import { InstagramIcon } from '@/components/shared/icons/InstagramIcon';

export function MobileNav() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const close = (): void => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent): void => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  return (
    <div ref={containerRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="border-border bg-card/60 text-foreground hover:border-primary/60 hover:bg-primary/10 focus-visible:ring-ring hover:text-primary inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="border-border bg-background absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-var(--site-header-height))] overflow-y-auto border-b shadow-2xl"
        >
          <nav
            aria-label="Мобильная навигация"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {siteConfig.navItems.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                onClick={close}
                active={!item.href.startsWith('/#') && (pathname === item.href || pathname.startsWith(`${item.href}/`))}
                className="text-foreground hover:bg-card flex min-h-11 items-center rounded-lg px-3 py-2.5 text-sm font-medium"
              />
            ))}

            <div className="border-border/60 mt-3 flex flex-col gap-2 border-t pt-3">
              <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
                <Link
                  href={siteConfig.links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="border-border bg-card/60 text-foreground hover:border-primary/60 hover:bg-primary/10 inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors"
                >
                  <Send className="text-primary h-4 w-4" />
                  {siteConfig.links.telegramShort}
                </Link>

                <Link
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="border-border bg-card/60 text-foreground hover:border-primary/60 hover:bg-primary/10 inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors"
                >
                  <InstagramIcon className="text-primary h-4 w-4" />
                  {siteConfig.links.instagramShort}
                </Link>
              </div>

              <div className="sm:hidden">
                <ScrollToSectionButton
                  label={siteConfig.cta.label}
                  targetId={siteConfig.cta.targetId}
                  variant="default"
                  size="lg"
                  className="w-full"
                  onClick={close}
                />
              </div>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
