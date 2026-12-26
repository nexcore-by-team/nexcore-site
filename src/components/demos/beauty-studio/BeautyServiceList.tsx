'use client';

import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

import {
  BEAUTY_CATEGORIES,
  BEAUTY_SERVICES,
  type BeautyCategoryId,
} from '@/config/demos/beauty-studio';
import { formatBeautyDuration } from '@/lib/demos/beauty-pricing';
import { cn } from '@/lib/utils';

interface BeautyServiceListProps {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
}

export function BeautyServiceList({
  selectedServiceId,
  onSelectService,
}: BeautyServiceListProps) {
  const [category, setCategory] = useState<BeautyCategoryId>('all');
  const services =
    category === 'all'
      ? BEAUTY_SERVICES
      : BEAUTY_SERVICES.filter((service) => service.category === category);

  return (
    <div>
      <div
        role="group"
        aria-label="Фильтр услуг по категориям"
        className="flex flex-wrap gap-2"
      >
        {BEAUTY_CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCategory(item.id)}
            aria-pressed={category === item.id}
            className={cn(
              'h-10 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors',
              category === item.id
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-muted-foreground hover:border-accent hover:text-foreground',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid gap-3">
        {services.map((service) => {
          const selected = service.id === selectedServiceId;

          return (
            <li
              key={service.id}
              className={cn(
                'group border-border bg-background hover:border-accent/60 relative rounded-2xl border p-4 transition-all sm:p-5',
                selected &&
                  'border-accent bg-card ring-accent/25 shadow-md ring-1',
              )}
            >
              <button
                type="button"
                onClick={() => onSelectService(service.id)}
                aria-pressed={selected}
                aria-label={`Выбрать услугу «${service.title}»`}
                className="cursor-pointer after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:ring-ring/50 focus-visible:outline-none focus-visible:after:ring-2"
              />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-foreground font-serif text-lg leading-snug font-medium">
                      {service.title}
                    </h3>
                    {service.popular && (
                      <span className="bg-accent/10 text-accent rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide">
                        Хит
                      </span>
                    )}
                    {selected && (
                      <span className="text-accent inline-flex items-center gap-1 text-[11px] font-semibold tracking-wide uppercase">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Выбрано
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <p className="text-muted-foreground mt-2 text-xs">
                    Длительность: {formatBeautyDuration(service.durationMin)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  <p className="text-foreground font-serif text-2xl font-medium">
                    {service.priceByn}{' '}
                    <span className="text-muted-foreground font-sans text-xs font-medium">
                      BYN
                    </span>
                  </p>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors',
                      selected
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background text-foreground group-hover:border-accent group-hover:text-accent',
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
