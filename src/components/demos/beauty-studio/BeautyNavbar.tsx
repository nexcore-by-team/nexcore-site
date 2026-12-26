import { Sparkles } from 'lucide-react';

import { BEAUTY_SITE } from '@/config/demos/beauty-studio';

export function BeautyNavbar() {
  return (
    <header className="border-border bg-background/90 sticky top-11 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2">
          <Sparkles className="text-accent h-4 w-4" aria-hidden="true" />
          <span className="text-foreground font-serif text-xl font-semibold tracking-[0.18em]">
            {BEAUTY_SITE.brand}
          </span>
        </a>

        <nav
          aria-label="Навигация по лендингу"
          className="hidden items-center gap-7 md:flex"
        >
          {BEAUTY_SITE.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#booking"
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 shrink-0 items-center rounded-full px-5 text-sm font-medium transition-colors"
        >
          {BEAUTY_SITE.bookingCta}
        </a>
      </div>
    </header>
  );
}
