'use client';

import { Clock } from 'lucide-react';
import { useFormContext } from 'react-hook-form';

import {
  AUTO_SITE,
  AUTO_TIME_SLOTS,
} from '@/config/demos/auto-service';
import { getAutoBaysNoun } from '@/lib/demos/auto-pricing';
import type { AutoBookingFormValues } from '@/schemas/demos/auto-booking.schema';
import {
  autoFieldClass,
  autoFieldErrorClass,
  autoFieldLabelClass,
} from './auto-field-styles';

export function AutoScheduleFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<AutoBookingFormValues>();

  return (
    <div>
      <h3 className="text-foreground text-sm font-bold tracking-wide uppercase">
        05 / Филиал, дата и время
      </h3>
      <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
        Выберите комплекс в Минске и удобный слот — мастер-приёмщик подтвердит
        бронь звонком.
      </p>

      <fieldset className="mt-4">
        <legend className="text-muted-foreground text-[11px] font-semibold tracking-wide uppercase">
          Филиал
        </legend>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
          {AUTO_SITE.branches.map((branch) => (
            <label key={branch.id} className="block h-full cursor-pointer">
              <input
                type="radio"
                value={branch.id}
                {...register('branchId')}
                className="peer sr-only"
              />
              <span className="border-border bg-card hover:border-primary/60 peer-checked:border-primary peer-checked:bg-primary/10 peer-focus-visible:ring-primary/40 flex h-full flex-col rounded-sm border p-3.5 transition-colors peer-focus-visible:ring-2">
                <span className="flex items-start justify-between gap-3">
                  <span className="text-foreground text-sm leading-snug font-bold">
                    {branch.name}
                  </span>
                  <span className="bg-secondary text-primary shrink-0 rounded-sm px-2 py-0.5 font-mono text-[10px] font-semibold">
                    {branch.baysCount} {getAutoBaysNoun(branch.baysCount)}
                  </span>
                </span>
                <span className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                  {branch.address}
                </span>
                <span className="text-muted-foreground mt-1.5 flex items-center gap-1.5 text-[11px]">
                  <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                  {branch.hours}
                </span>
              </span>
            </label>
          ))}
        </div>
        {errors.branchId?.message && (
          <p role="alert" className={autoFieldErrorClass}>
            {errors.branchId.message}
          </p>
        )}
      </fieldset>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="auto-date" className={autoFieldLabelClass}>
            Дата визита
          </label>
          <input
            id="auto-date"
            type="date"
            {...register('date')}
            aria-invalid={Boolean(errors.date)}
            className={autoFieldClass}
          />
          {errors.date?.message && (
            <p role="alert" className={autoFieldErrorClass}>
              {errors.date.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="auto-car-model" className={autoFieldLabelClass}>
            Марка и модель авто
          </label>
          <input
            id="auto-car-model"
            type="text"
            autoComplete="off"
            placeholder="Например, VW Tiguan"
            {...register('carModel')}
            aria-invalid={Boolean(errors.carModel)}
            className={autoFieldClass}
          />
          {errors.carModel?.message && (
            <p role="alert" className={autoFieldErrorClass}>
              {errors.carModel.message}
            </p>
          )}
        </div>
      </div>

      <fieldset className="mt-4">
        <legend className={autoFieldLabelClass}>Удобное время</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {AUTO_TIME_SLOTS.map((slot) => (
            <label key={slot} className="cursor-pointer">
              <input
                type="radio"
                value={slot}
                {...register('timeSlot')}
                className="peer sr-only"
              />
              <span className="border-border bg-card text-foreground hover:border-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-primary/40 inline-flex h-11 items-center rounded-sm border px-4 font-mono text-sm font-semibold transition-colors peer-focus-visible:ring-2">
                {slot}
              </span>
            </label>
          ))}
        </div>
        {errors.timeSlot?.message && (
          <p role="alert" className={autoFieldErrorClass}>
            {errors.timeSlot.message}
          </p>
        )}
      </fieldset>
    </div>
  );
}
