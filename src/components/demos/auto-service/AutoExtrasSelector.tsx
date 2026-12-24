'use client';

import { useFormContext } from 'react-hook-form';

import { AUTO_EXTRA_SERVICES } from '@/config/demos/auto-service';
import { getAutoExtraServiceCategoryLabel } from '@/lib/demos/auto-pricing';
import type { AutoBookingFormValues } from '@/schemas/demos/auto-booking.schema';

export function AutoExtrasSelector() {
  const {
    register,
    formState: { errors },
  } = useFormContext<AutoBookingFormValues>();

  return (
    <fieldset>
      <legend className="text-foreground text-sm font-bold tracking-wide uppercase">
        04 / Дополнительные работы
      </legend>
      <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
        Отметьте нужные пункты — стоимость и время в боксе сразу пересчитаются
        в смете. Шиномонтаж и допуслуги можно комбинировать.
      </p>

      <div className="mt-4 grid gap-2.5">
        {AUTO_EXTRA_SERVICES.map((service) => (
          <label
            key={service.id}
            className="border-border bg-card hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/10 flex cursor-pointer items-start gap-3 rounded-sm border p-3.5 transition-colors"
          >
            <input
              type="checkbox"
              value={service.id}
              {...register('extraServiceIds')}
              className="accent-primary mt-0.5 h-4 w-4 shrink-0 cursor-pointer"
            />
            <span className="min-w-0 flex-1">
              <span className="flex items-start justify-between gap-3">
                <span className="text-foreground text-sm leading-snug font-semibold">
                  {service.title}
                </span>
                <span className="text-primary shrink-0 font-mono text-sm font-bold">
                  +{service.priceByn} BYN
                </span>
              </span>
              <span className="text-muted-foreground mt-1 block text-xs leading-relaxed">
                {service.description}
              </span>
              <span className="text-muted-foreground mt-1.5 flex flex-wrap gap-x-3 font-mono text-[10px] tracking-[0.1em] uppercase">
                <span>
                  {getAutoExtraServiceCategoryLabel(service.category)}
                </span>
                {service.durationMin > 0 && (
                  <span>+{service.durationMin} мин</span>
                )}
              </span>
            </span>
          </label>
        ))}
      </div>

      {errors.extraServiceIds?.message && (
        <p
          role="alert"
          className="border-destructive/50 bg-destructive/10 text-destructive mt-3 rounded-sm border px-3 py-2 text-xs font-medium"
        >
          {errors.extraServiceIds.message}
        </p>
      )}
    </fieldset>
  );
}
