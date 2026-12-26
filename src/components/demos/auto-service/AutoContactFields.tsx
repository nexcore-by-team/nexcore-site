'use client';

import { useFormContext } from 'react-hook-form';

import type { AutoBookingFormValues } from '@/schemas/demos/auto-booking.schema';
import {
  autoFieldClass,
  autoFieldErrorClass,
  autoFieldLabelClass,
} from './auto-field-styles';

export function AutoContactFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<AutoBookingFormValues>();

  return (
    <div>
      <h3 className="text-foreground text-sm font-bold tracking-wide uppercase">
        06 / Контакты для подтверждения
      </h3>
      <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
        Мастер-приёмщик позвонит или напишет в мессенджер, чтобы согласовать
        смету и подтвердить номер заказ-наряда.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="auto-client-name" className={autoFieldLabelClass}>
            Ваше имя
          </label>
          <input
            id="auto-client-name"
            type="text"
            autoComplete="name"
            placeholder="Как к вам обращаться"
            {...register('clientName')}
            aria-invalid={Boolean(errors.clientName)}
            className={autoFieldClass}
          />
          {errors.clientName?.message && (
            <p role="alert" className={autoFieldErrorClass}>
              {errors.clientName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="auto-client-phone" className={autoFieldLabelClass}>
            Телефон
          </label>
          <input
            id="auto-client-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+375 (29) 000-00-00"
            {...register('clientPhone')}
            aria-invalid={Boolean(errors.clientPhone)}
            className={autoFieldClass}
          />
          {errors.clientPhone?.message && (
            <p role="alert" className={autoFieldErrorClass}>
              {errors.clientPhone.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
