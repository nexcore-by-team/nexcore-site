'use client';

import { useFormContext, useWatch } from 'react-hook-form';
import { Star } from 'lucide-react';

import { BEAUTY_MASTERS, BEAUTY_TIME_SLOTS } from '@/config/demos/beauty-studio';
import { findBeautyService } from '@/lib/demos/beauty-pricing';
import { cn } from '@/lib/utils';
import type { BeautyBookingFormValues } from '@/schemas/demos/beauty-booking.schema';

const fieldClass =
  'border-border bg-background text-foreground focus-visible:border-accent focus-visible:ring-ring/30 aria-invalid:border-destructive mt-2 h-12 w-full rounded-xl border px-3.5 text-sm outline-none transition-colors focus-visible:ring-2';

export function BeautyBookingStepMaster() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<BeautyBookingFormValues>();
  const serviceId = useWatch({ control, name: 'serviceId' });
  const service = findBeautyService(serviceId ?? '');

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-foreground font-serif text-xl font-medium">
          Мастер и время
        </h3>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Показываем всех мастеров студии, а специалистов по выбранной услуге
          отмечаем отдельно.
        </p>

        <fieldset className="mt-4">
          <legend className="text-foreground text-sm font-medium">Мастер</legend>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
            {BEAUTY_MASTERS.map((master) => {
              const matches = service
                ? master.specialtyCategories.includes(service.category)
                : false;

              return (
                <label key={master.id} className="block h-full cursor-pointer">
                  <input
                    type="radio"
                    value={master.id}
                    {...register('masterId')}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      'border-border bg-background hover:border-accent/70 peer-checked:border-accent peer-checked:bg-muted peer-focus-visible:ring-ring/40 flex h-full flex-col rounded-2xl border p-4 transition-colors peer-focus-visible:ring-2',
                      matches && 'border-accent/50 bg-muted/50',
                    )}
                  >
                    {matches && (
                      <span className="text-accent mb-2 text-[10px] font-semibold tracking-wide uppercase">
                        Для этой услуги
                      </span>
                    )}
                    <span className="text-foreground text-sm font-semibold">
                      {master.name}
                    </span>
                    <span className="text-muted-foreground mt-1 text-xs leading-snug">
                      {master.role}
                    </span>
                    <span className="text-muted-foreground mt-2 flex items-center gap-1 text-xs">
                      <Star className="fill-accent text-accent h-3 w-3" aria-hidden="true" />
                      {master.rating.toFixed(1)} · {master.experience}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
          {errors.masterId?.message && (
            <p role="alert" className="text-destructive mt-2 text-xs">
              {errors.masterId.message}
            </p>
          )}
        </fieldset>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="beauty-date" className="text-foreground text-sm font-medium">
            Дата визита
          </label>
          <input
            id="beauty-date"
            type="date"
            {...register('date')}
            aria-invalid={Boolean(errors.date)}
            className={fieldClass}
          />
          {errors.date?.message && (
            <p role="alert" className="text-destructive mt-1.5 text-xs">
              {errors.date.message}
            </p>
          )}
        </div>

        <fieldset>
          <legend className="text-foreground text-sm font-medium">
            Удобное время
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {BEAUTY_TIME_SLOTS.map((slot) => (
              <label key={slot} className="cursor-pointer">
                <input
                  type="radio"
                  value={slot}
                  {...register('timeSlot')}
                  className="peer sr-only"
                />
                <span className="border-border bg-background text-foreground hover:border-accent peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-foreground peer-focus-visible:ring-ring/40 inline-flex h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors peer-focus-visible:ring-2">
                  {slot}
                </span>
              </label>
            ))}
          </div>
          {errors.timeSlot?.message && (
            <p role="alert" className="text-destructive mt-1.5 text-xs">
              {errors.timeSlot.message}
            </p>
          )}
        </fieldset>
      </div>
    </div>
  );
}
