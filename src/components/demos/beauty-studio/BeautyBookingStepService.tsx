'use client';

import { useFormContext } from 'react-hook-form';

import { BEAUTY_SERVICES } from '@/config/demos/beauty-studio';
import {
  formatBeautyDuration,
  getBeautyCategoryLabel,
} from '@/lib/demos/beauty-pricing';
import type { BeautyBookingFormValues } from '@/schemas/demos/beauty-booking.schema';

export function BeautyBookingStepService() {
  const {
    register,
    formState: { errors },
  } = useFormContext<BeautyBookingFormValues>();

  return (
    <fieldset>
      <legend className="sr-only">Выбор услуги</legend>
      <h3 className="text-foreground font-serif text-xl font-medium">
        Выберите услугу
      </h3>
      <p className="text-muted-foreground mt-1.5 text-sm">
        Цена и длительность указаны сразу — итог пересчитается с учётом бонуса
        первого визита.
      </p>

      <div className="mt-5 grid gap-2.5">
        {BEAUTY_SERVICES.map((service) => (
          <label key={service.id} className="block cursor-pointer">
            <input
              type="radio"
              value={service.id}
              {...register('serviceId')}
              className="peer sr-only"
            />
            <span className="border-border bg-background hover:border-accent/70 peer-checked:border-accent peer-checked:bg-muted peer-focus-visible:ring-ring/40 flex items-center justify-between gap-4 rounded-2xl border p-4 transition-colors peer-focus-visible:ring-2">
              <span className="min-w-0">
                <span className="text-muted-foreground block text-[11px] font-medium tracking-wide uppercase">
                  {getBeautyCategoryLabel(service.category)}
                </span>
                <span className="text-foreground mt-0.5 block text-sm font-semibold">
                  {service.title}
                </span>
                <span className="text-muted-foreground mt-1 block text-xs">
                  {formatBeautyDuration(service.durationMin)}
                </span>
              </span>
              <span className="text-foreground shrink-0 font-serif text-xl font-medium">
                {service.priceByn}{' '}
                <span className="text-muted-foreground font-sans text-xs font-medium">
                  BYN
                </span>
              </span>
            </span>
          </label>
        ))}
      </div>

      {errors.serviceId?.message && (
        <p role="alert" className="text-destructive mt-3 text-xs">
          {errors.serviceId.message}
        </p>
      )}
    </fieldset>
  );
}
