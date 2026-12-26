'use client';

import { useFormContext, useWatch } from 'react-hook-form';
import { Clock, Pencil } from 'lucide-react';

import {
  findBeautyService,
  formatBeautyDuration,
  getBeautyCategoryLabel,
} from '@/lib/demos/beauty-pricing';
import type { BeautyBookingFormValues } from '@/schemas/demos/beauty-booking.schema';

export function BeautySelectedService() {
  const { control } = useFormContext<BeautyBookingFormValues>();
  const serviceId = useWatch({ control, name: 'serviceId' });
  const service = findBeautyService(serviceId ?? '');

  if (!service) return null;

  return (
    <div className="border-accent/25 bg-background/70 flex items-start justify-between gap-3 rounded-2xl border p-4">
      <div className="min-w-0">
        <p className="text-accent text-[10px] font-semibold tracking-[0.18em] uppercase">
          Выбранная услуга
        </p>
        <h3 className="text-foreground mt-1 font-serif text-lg leading-snug font-medium">
          {service.title}
        </h3>
        <p className="text-muted-foreground mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span>{getBeautyCategoryLabel(service.category)}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {formatBeautyDuration(service.durationMin)}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-foreground font-semibold">
            {service.priceByn} BYN
          </span>
        </p>
      </div>
      <a
        href="#service-menu"
        className="text-accent hover:text-foreground focus-visible:ring-ring/40 inline-flex shrink-0 items-center gap-1 rounded-full border border-transparent px-2 py-1 text-xs font-semibold transition-colors hover:border-current focus-visible:ring-2 focus-visible:outline-none"
      >
        <Pencil className="h-3 w-3" aria-hidden="true" />
        Изменить
      </a>
    </div>
  );
}
