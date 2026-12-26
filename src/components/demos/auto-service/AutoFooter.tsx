import { ArrowUpRight, Clock, Gauge, MapPin, Phone } from 'lucide-react';

import { AUTO_SITE } from '@/config/demos/auto-service';

export function AutoFooter() {
  return (
    <footer className="bg-background border-border relative overflow-hidden border-t">
      <div className="bg-primary h-1 w-full" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <a href="#top" className="inline-flex items-center gap-2.5">
            <span className="bg-primary text-primary-foreground flex h-9 w-9 items-center justify-center rounded-sm">
              <Gauge className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-foreground text-lg font-black tracking-[0.12em] uppercase">
              {AUTO_SITE.brand}
            </span>
          </a>
          <p className="text-foreground mt-4 max-w-md text-sm font-semibold">
            {AUTO_SITE.tagline}
          </p>
          <p className="text-muted-foreground mt-3 max-w-md text-sm leading-relaxed">
            {AUTO_SITE.description}
          </p>
          <p className="text-muted-foreground mt-4 max-w-md text-xs leading-relaxed">
            {AUTO_SITE.demoNotice}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-muted-foreground font-mono text-[10px] tracking-[0.2em] uppercase">
              Диспетчерская 24/7
            </p>
            <span className="text-foreground mt-2 inline-flex flex-wrap items-center gap-2 font-mono text-base font-bold">
              <Phone className="text-primary h-4 w-4 shrink-0" aria-hidden="true" />
              {AUTO_SITE.emergencyPhone}
              <span className="text-muted-foreground font-sans text-[11px] font-normal">
                (демо-контакт)
              </span>
            </span>
            <p className="text-muted-foreground mt-1 text-xs">
              {AUTO_SITE.emergencyLabel}
            </p>
            <a
              href="#calculator"
              className="bg-primary text-primary-foreground hover:bg-primary/90 mt-4 inline-flex h-10 items-center gap-2 rounded-sm px-4 text-xs font-bold tracking-wide uppercase transition-colors"
            >
              Рассчитать визит
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div>
            <p className="text-muted-foreground font-mono text-[10px] tracking-[0.2em] uppercase">
              Филиалы
            </p>
            <ul className="mt-3 space-y-3 text-xs">
              {AUTO_SITE.branches.map((branch) => (
                <li key={branch.id}>
                  <p className="text-foreground font-semibold">{branch.name}</p>
                  <p className="text-muted-foreground mt-0.5 flex items-start gap-1.5">
                    <MapPin
                      className="text-primary mt-0.5 h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    {branch.address}
                  </p>
                  <p className="text-muted-foreground mt-0.5 flex items-start gap-1.5">
                    <Clock
                      className="text-primary mt-0.5 h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    {branch.hours}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-border text-muted-foreground mx-auto flex max-w-7xl flex-col gap-2 border-t px-4 py-5 font-mono text-[10px] tracking-[0.12em] uppercase sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {AUTO_SITE.brand} · Минск
        </p>
        <p>Демо-проект NEXCORE</p>
      </div>
    </footer>
  );
}
