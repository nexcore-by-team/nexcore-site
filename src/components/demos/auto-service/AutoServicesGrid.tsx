import {
  Disc3,
  Droplets,
  ScanLine,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

import {
  AUTO_WORKSHOP_DIRECTIONS,
  type AutoWorkshopIconName,
} from '@/config/demos/auto-service';
import { AutoVisualCallouts } from './AutoVisualCallouts';

const directionIcons: Record<AutoWorkshopIconName, LucideIcon> = {
  Disc3,
  Wrench,
  Droplets,
  ScanLine,
};

export function AutoServicesGrid() {
  return (
    <section
      id="services"
      className="bg-background border-border scroll-mt-28 border-b py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-primary font-mono text-[11px] font-semibold tracking-[0.22em] uppercase">
              Сервисные направления
            </p>
            <h2 className="text-foreground mt-3 text-3xl font-black tracking-tight uppercase sm:text-4xl lg:text-5xl">
              Четыре цеха — один заказ-наряд
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
            Шиномонтаж, слесарный цех, регламентное ТО и 3D-диагностика
            работают в одном комплексе. Машину не перегоняем между
            подрядчиками — все работы закрывает один мастер-приёмщик.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {AUTO_WORKSHOP_DIRECTIONS.map((direction, index) => {
            const Icon = directionIcons[direction.icon];

            return (
              <article
                key={direction.id}
                className="group border-border bg-card hover:border-primary/60 relative flex flex-col overflow-hidden rounded-sm border p-5 transition-colors sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground flex h-11 w-11 items-center justify-center rounded-sm transition-colors">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-muted-foreground font-mono text-[10px] tracking-[0.2em]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-foreground mt-5 text-lg leading-snug font-bold">
                  {direction.title}
                </h3>
                <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">
                  {direction.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {direction.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-muted-foreground flex items-start gap-2 text-xs"
                    >
                      <span
                        className="bg-primary mt-1.5 h-1 w-1 shrink-0"
                        aria-hidden="true"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="border-border mt-auto flex items-end justify-between gap-3 border-t pt-4">
                  <div className="pt-4">
                    <p className="text-muted-foreground font-mono text-[10px] tracking-[0.14em] uppercase">
                      Стартовая цена
                    </p>
                    <p className="text-foreground mt-0.5 font-mono text-xl font-bold">
                      от {direction.startingPriceByn} BYN
                    </p>
                  </div>
                  <span className="text-muted-foreground shrink-0 pt-4 text-right text-[11px]">
                    {direction.durationHint}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <AutoVisualCallouts />
      </div>
    </section>
  );
}
