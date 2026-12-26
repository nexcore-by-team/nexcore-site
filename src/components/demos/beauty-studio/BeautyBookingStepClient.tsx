'use client';

import { useFormContext, useWatch } from 'react-hook-form';

import { cn } from '@/lib/utils';
import type { BeautyBookingFormValues } from '@/schemas/demos/beauty-booking.schema';

const fieldClass =
  'border-border bg-background text-foreground placeholder:text-muted-foreground/60 focus-visible:border-accent focus-visible:ring-ring/30 aria-invalid:border-destructive mt-2 h-12 w-full rounded-xl border px-3.5 text-sm outline-none transition-colors focus-visible:ring-2';

export function BeautyBookingStepClient() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<BeautyBookingFormValues>();
  const promo = useWatch({ control, name: 'firstVisitPromo' });

  return (
    <div>
      <h3 className="text-foreground font-serif text-xl font-medium">
        Ваши контакты
      </h3>
      <p className="text-muted-foreground mt-1.5 text-sm">
        Подтвердим запись по телефону или в мессенджере и напомним о визите за
        день.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="beauty-name" className="text-foreground text-sm font-medium">
            Ваше имя
          </label>
          <input
            id="beauty-name"
            autoComplete="name"
            placeholder="Как к вам обращаться"
            {...register('clientName')}
            aria-invalid={Boolean(errors.clientName)}
            className={fieldClass}
          />
          {errors.clientName?.message && (
            <p role="alert" className="text-destructive mt-1.5 text-xs">
              {errors.clientName.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="beauty-phone" className="text-foreground text-sm font-medium">
            Телефон
          </label>
          <input
            id="beauty-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+375 (29) 000-00-00"
            {...register('clientPhone')}
            aria-invalid={Boolean(errors.clientPhone)}
            className={fieldClass}
          />
          {errors.clientPhone?.message && (
            <p role="alert" className="text-destructive mt-1.5 text-xs">
              {errors.clientPhone.message}
            </p>
          )}
        </div>
      </div>

      <label
        htmlFor="beauty-promo"
        className="border-border bg-background mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 transition-colors hover:border-accent/70"
      >
        <span>
          <span className="text-foreground block text-sm font-semibold">
            Первый визит
          </span>
          <span className="text-muted-foreground mt-0.5 block text-xs leading-relaxed">
            −15% приветственный бонус на выбранную услугу
          </span>
        </span>
        <span className="relative inline-flex shrink-0">
          <input
            id="beauty-promo"
            type="checkbox"
            {...register('firstVisitPromo')}
            className="peer sr-only"
          />
          <span
            className={cn(
              'peer-focus-visible:ring-ring/40 block h-6 w-11 rounded-full transition-colors peer-focus-visible:ring-2',
              promo ? 'bg-accent' : 'bg-border',
            )}
          />
          <span
            className={cn(
              'bg-background pointer-events-none absolute top-0.5 left-0.5 h-5 w-5 rounded-full shadow transition-transform',
              promo && 'translate-x-5',
            )}
          />
        </span>
      </label>
    </div>
  );
}
