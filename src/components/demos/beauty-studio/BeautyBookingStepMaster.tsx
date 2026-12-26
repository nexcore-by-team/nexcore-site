'use client';

import { useFormContext, useWatch } from 'react-hook-form';

import { BEAUTY_TIME_SLOTS } from '@/config/demos/beauty-studio';
import { getBeautyMastersForService } from '@/lib/demos/beauty-pricing';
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
  const masters = getBeautyMastersForService(serviceId ?? '');

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-foreground font-serif text-xl font-medium">
          Мастер, дата и время
        </h3>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Показываем только мастеров, которые работают с выбранной услугой.
        </p>

        <fieldset className="mt-4">
          <legend className="text-foreground text-sm font-medium">Мастер</legend>
          {masters.length > 0 ? (
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
              {masters.map((master) => (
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
                    )}
                  >
                    <span className="text-foreground text-sm font-semibold">
                      {master.name}
                    </span>
                    <span className="text-muted-foreground mt-1 text-xs leading-snug">
                      {master.role}
                    </span>
                    <span className="text-muted-foreground mt-3 text-xs">
                      Опыт: {master.experience}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground mt-2.5 text-sm">
              Для этой услуги пока нет доступных мастеров — выберите другую
              услугу в меню.
            </p>
          )}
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
