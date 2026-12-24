'use client';

import { Disc3 } from 'lucide-react';
import { useFormContext, useWatch } from 'react-hook-form';

import {
  findAutoVehicleType,
  findAutoWheelRadius,
} from '@/lib/demos/auto-pricing';
import { cn } from '@/lib/utils';
import type { AutoBookingFormValues } from '@/schemas/demos/auto-booking.schema';

export function AutoTireSwapToggle() {
  const { register, control } = useFormContext<AutoBookingFormValues>();
  const vehicleId = useWatch({ control, name: 'vehicleType' });
  const radiusId = useWatch({ control, name: 'wheelRadius' });
  const enabled = useWatch({ control, name: 'includeFullTireSwap' });
  const vehicle = findAutoVehicleType(vehicleId ?? '');
  const radius = findAutoWheelRadius(radiusId ?? '');
  const livePrice =
    vehicle && radius
      ? Math.round(radius.basePriceByn * vehicle.multiplier)
      : null;

  return (
    <div>
      <p className="text-foreground text-sm font-bold tracking-wide uppercase">
        03 / Комплексный шиномонтаж
      </p>
      <label
        htmlFor="auto-tire-swap"
        className={cn(
          'mt-3 flex cursor-pointer items-start justify-between gap-4 rounded-sm border p-4 transition-colors',
          enabled
            ? 'border-primary bg-primary/10'
            : 'border-border bg-card hover:border-primary/60',
        )}
      >
        <span className="flex min-w-0 items-start gap-3">
          <span
            className={cn(
              'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm transition-colors',
              enabled
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-primary',
            )}
          >
            <Disc3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="text-foreground block text-sm font-bold">
              Комплексный шиномонтаж 4 колёс
            </span>
            <span className="text-muted-foreground mt-1 block text-xs leading-relaxed">
              Снятие, демонтаж, монтаж и балансировка всех колёс. Итог зависит
              от радиуса и класса автомобиля.
            </span>
            {livePrice !== null && radius && (
              <span className="text-primary mt-2 block font-mono text-sm font-bold">
                {livePrice} BYN{' '}
                <span className="text-muted-foreground text-[11px] font-normal">
                  · {radius.label} · ~{radius.durationMin} мин
                </span>
              </span>
            )}
          </span>
        </span>

        <span className="relative mt-1 inline-flex shrink-0">
          <input
            id="auto-tire-swap"
            type="checkbox"
            {...register('includeFullTireSwap')}
            className="peer sr-only"
          />
          <span
            className={cn(
              'peer-focus-visible:ring-primary/40 block h-6 w-11 rounded-full border transition-colors peer-focus-visible:ring-2',
              enabled
                ? 'bg-primary border-primary'
                : 'bg-secondary border-border',
            )}
          />
          <span
            className={cn(
              'pointer-events-none absolute top-0.5 left-0.5 h-5 w-5 rounded-full shadow transition-transform',
              enabled
                ? 'bg-primary-foreground translate-x-5'
                : 'bg-foreground',
            )}
          />
        </span>
      </label>
    </div>
  );
}
