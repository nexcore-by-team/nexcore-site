'use client';

import { useFormContext } from 'react-hook-form';

import { VEHICLE_TYPES, WHEEL_RADII } from '@/config/demos/auto-service';
import type { AutoBookingFormValues } from '@/schemas/demos/auto-booking.schema';

export function AutoVehicleSelector() {
  const { register } = useFormContext<AutoBookingFormValues>();

  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="text-foreground text-sm font-bold tracking-wide uppercase">
          01 / Класс автомобиля
        </legend>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {VEHICLE_TYPES.map((vehicle) => (
            <label key={vehicle.id} className="block h-full cursor-pointer">
              <input
                type="radio"
                value={vehicle.id}
                {...register('vehicleType')}
                className="peer sr-only"
              />
              <span className="border-border bg-card hover:border-primary/60 peer-checked:border-primary peer-checked:bg-primary/10 peer-focus-visible:ring-primary/40 flex h-full flex-col rounded-sm border p-3.5 transition-colors peer-focus-visible:ring-2">
                <span className="flex items-start justify-between gap-2">
                  <span className="text-foreground text-sm leading-snug font-bold">
                    {vehicle.label}
                  </span>
                  <span className="text-primary shrink-0 font-mono text-[11px] font-bold">
                    ×{vehicle.multiplier}
                  </span>
                </span>
                <span className="text-muted-foreground mt-1.5 text-xs leading-snug">
                  {vehicle.description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-foreground text-sm font-bold tracking-wide uppercase">
          02 / Радиус колёс
        </legend>
        <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
          Базовый тариф за комплексный шиномонтаж 4 колёс без учёта класса
          автомобиля.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {WHEEL_RADII.map((radius) => (
            <label key={radius.id} className="block cursor-pointer">
              <input
                type="radio"
                value={radius.id}
                {...register('wheelRadius')}
                className="peer sr-only"
              />
              <span className="border-border bg-card hover:border-primary/60 peer-checked:border-primary peer-checked:bg-primary/10 peer-focus-visible:ring-primary/40 flex h-full flex-col items-center rounded-sm border p-3 text-center transition-colors peer-focus-visible:ring-2">
                <span className="text-foreground font-mono text-sm font-bold">
                  {radius.label}
                </span>
                <span className="text-muted-foreground mt-1 font-mono text-[11px]">
                  {radius.basePriceByn} BYN · {radius.durationMin} мин
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
