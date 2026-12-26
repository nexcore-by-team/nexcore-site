import { Gauge, Phone } from 'lucide-react';

import { AUTO_SITE } from '@/config/demos/auto-service';

export function AutoNavbar() {
  return (
    <header className="border-border bg-background/90 sticky top-11 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <span className="bg-primary text-primary-foreground flex h-9 w-9 items-center justify-center rounded-sm">
            <Gauge className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-foreground text-sm font-black tracking-[0.12em] uppercase sm:text-base lg:text-lg">
            {AUTO_SITE.brand}
          </span>
        </a>

        <nav
          aria-label="Навигация по лендингу"
          className="hidden items-center gap-7 lg:flex"
        >
          {AUTO_SITE.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-primary font-mono text-[11px] font-medium tracking-[0.16em] uppercase transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <span className="text-foreground hidden items-center gap-1.5 text-sm font-semibold whitespace-nowrap md:inline-flex lg:hidden xl:inline-flex">
            <Phone className="text-primary h-4 w-4 shrink-0" aria-hidden="true" />
            {AUTO_SITE.emergencyPhone}
            <span className="text-muted-foreground text-[10px] font-normal">
              (демо-контакт)
            </span>
          </span>
          <a
            href="#calculator"
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center rounded-sm px-3 text-[11px] font-bold tracking-wide uppercase transition-colors sm:px-5 sm:text-sm"
          >
            {AUTO_SITE.bookingCta}
          </a>
        </div>
      </div>
    </header>
  );
}
