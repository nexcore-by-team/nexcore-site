import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';

import { getAutoBaysNoun } from '@/lib/demos/auto-pricing';
import { AUTO_SITE } from '@/config/demos/auto-service';

export function AutoBranchesSection() {
  return (
    <section
      id="branches"
      className="bg-background scroll-mt-28 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-primary font-mono text-[11px] font-semibold tracking-[0.22em] uppercase">
            Сеть в Минске
          </p>
          <h2 className="text-foreground mt-3 text-3xl font-black tracking-tight uppercase sm:text-4xl lg:text-5xl">
            Два комплекса — выбирайте ближайший бокс
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            В каждом филиале работает собственный склад расходников и
            шиномонтажный участок. Запись разгружена по постам, поэтому
            автомобиль заезжает в бокс к назначенному времени.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {AUTO_SITE.branches.map((branch, index) => (
            <article
              key={branch.id}
              className="border-border bg-card hover:border-primary/50 overflow-hidden rounded-sm border transition-colors"
            >
              <div className="bg-primary h-1 w-full" aria-hidden="true" />
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="text-primary font-mono text-[11px] font-semibold tracking-[0.2em] uppercase">
                      Филиал 0{index + 1}
                    </p>
                    <h3 className="text-foreground mt-2 text-2xl font-black tracking-tight uppercase">
                      {branch.name}
                    </h3>
                  </div>
                  <div className="border-border bg-background shrink-0 rounded-sm border px-4 py-3 text-center">
                    <p className="text-primary font-mono text-3xl leading-none font-black">
                      {branch.baysCount}
                    </p>
                    <p className="text-muted-foreground mt-1 font-mono text-[9px] tracking-[0.14em] uppercase">
                      {getAutoBaysNoun(branch.baysCount)}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <dt className="sr-only">Адрес</dt>
                    <MapPin
                      className="text-primary mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <dd className="text-foreground leading-relaxed">
                      {branch.address}
                    </dd>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <dt className="sr-only">Часы работы</dt>
                    <Clock
                      className="text-primary mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <dd className="text-muted-foreground leading-relaxed">
                      {branch.hours}
                    </dd>
                  </div>
                </dl>

                <div className="border-border mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                  <span className="text-foreground inline-flex flex-wrap items-center gap-2 text-sm font-semibold">
                    <Phone className="text-primary h-4 w-4 shrink-0" aria-hidden="true" />
                    {AUTO_SITE.emergencyPhone}
                    <span className="text-muted-foreground font-mono text-[10px] font-normal">
                      (демо-контакт)
                    </span>
                  </span>
                  <a
                    href="#calculator"
                    className="text-primary hover:text-foreground inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors"
                  >
                    Рассчитать визит
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
