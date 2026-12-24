'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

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

      <ul className="border-border mt-8 border-t">
        {services.map((service) => {
          const selected = service.id === selectedServiceId;
          return (
            <li
              key={service.id}
              className={cn(
                'border-border flex flex-col gap-4 border-b py-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-8',
                selected && 'bg-muted/70 sm:-mx-4 sm:rounded-xl sm:border-b-transparent sm:px-4',
              )}
            >
              <div className="sm:flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-foreground font-serif text-lg font-medium">
                    {service.title}
                  </h3>
                  {service.popular && (
                    <span className="bg-accent/10 text-accent rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide">
                      Хит
                    </span>
                  )}
                  {selected && (
                    <span className="text-accent text-[11px] font-semibold tracking-wide uppercase">
                      Выбрано
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground mt-1.5 max-w-2xl text-sm leading-relaxed">
                  {service.description}
                </p>
                <p className="text-muted-foreground mt-2 text-xs">
                  Длительность: {formatBeautyDuration(service.durationMin)}
                </p>
              </div>

              <div className="flex items-center justify-between gap-5 sm:justify-end">
                <p className="text-foreground font-serif text-2xl font-medium">
                  {service.priceByn}{' '}
                  <span className="text-muted-foreground font-sans text-xs font-medium">
                    BYN
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  aria-label={`Выбрать услугу «${service.title}»`}
                  className={cn(
                    'inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-foreground hover:border-accent hover:text-accent',
                  )}
                >
                  Выбрать
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
