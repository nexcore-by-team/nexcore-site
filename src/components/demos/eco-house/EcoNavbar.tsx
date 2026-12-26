import { Phone, TreePine } from 'lucide-react';

import { ECO_SITE } from '@/config/demos/eco-house';

export function EcoNavbar() {
  return (
    <header className="border-border bg-background/90 sticky top-11 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <span className="bg-primary text-primary-foreground flex h-9 w-9 items-center justify-center rounded-full">
            <TreePine className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-foreground text-lg font-bold tracking-tight">
            {ECO_SITE.brand}
          </span>
        </a>

        <nav
          aria-label="Навигация по лендингу"
          className="hidden items-center gap-6 md:flex"
        >
          {ECO_SITE.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-primary text-sm font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="text-muted-foreground hidden items-center gap-2 text-sm font-medium lg:inline-flex">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {ECO_SITE.phone}
            <span className="text-muted-foreground/60 text-[11px]">
              (демо-контакт)
            </span>
          </span>
          <a
            href="#booking"
            className="bg-accent text-accent-foreground hover:bg-accent/90 inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors"
          >
            {ECO_SITE.bookingCta}
          </a>
        </div>
      </div>
    </header>
  );
}
