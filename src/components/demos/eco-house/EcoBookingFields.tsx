'use client';

import {
  Controller, type Control, type FieldErrors, type UseFormRegister,
} from 'react-hook-form';

import { ECO_CABINS } from '@/config/demos/eco-house';
import { cn } from '@/lib/utils';
import type { EcoBookingFormValues } from '@/schemas/demos/eco-booking.schema';
import { EcoAddonsPicker } from './EcoAddonsPicker';
import { EcoCounter } from './EcoCounter';

const fieldClass =
  'border-border bg-background text-foreground placeholder:text-muted-foreground/60 focus-visible:border-primary focus-visible:ring-ring/30 aria-invalid:border-destructive mt-2 h-12 w-full rounded-xl border px-3.5 text-sm outline-none transition-colors focus-visible:ring-2';

interface EcoBookingFieldsProps {
  register: UseFormRegister<EcoBookingFormValues>;
  control: Control<EcoBookingFormValues>;
  errors: FieldErrors<EcoBookingFormValues>;
  onCabinChange: (cabinId: string) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p role="alert" className="text-destructive mt-1.5 text-xs">{message}</p>;
}

function fieldLabel(htmlFor: string, text: string, optional?: string) {
  return (
    <label htmlFor={htmlFor} className="text-foreground text-sm font-medium">
      {text}
      {optional && <span className="text-muted-foreground font-normal"> {optional}</span>}
    </label>
  );
}

export function EcoBookingFields({
  register,
  control,
  errors,
  onCabinChange,
}: EcoBookingFieldsProps) {
  const cabinRegistration = register('cabinId');

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          {fieldLabel('booking-cabin', 'Домик')}
          <select
            id="booking-cabin"
            {...cabinRegistration}
            onChange={(event) => {
              cabinRegistration.onChange(event);
              onCabinChange(event.target.value);
            }}
            aria-invalid={Boolean(errors.cabinId)}
            className={fieldClass}
          >
            {ECO_CABINS.map((cabin) => (
              <option key={cabin.id} value={cabin.id}>
                {cabin.name} — {cabin.pricePerNight} BYN/ночь
              </option>
            ))}
          </select>
          <FieldError message={errors.cabinId?.message} />
        </div>
        <div>
          {fieldLabel('booking-checkin', 'Дата заезда')}
          <input
            id="booking-checkin"
            type="date"
            {...register('checkIn')}
            aria-invalid={Boolean(errors.checkIn)}
            className={fieldClass}
          />
          <FieldError message={errors.checkIn?.message} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Controller
          control={control}
          name="nights"
          render={({ field }) => (
            <EcoCounter id="booking-nights" label="Количество ночей" value={field.value} min={1} max={14} onChange={field.onChange} />
          )}
        />
        <Controller
          control={control}
          name="guests"
          render={({ field }) => (
            <EcoCounter id="booking-guests" label="Гостей" value={field.value} min={1} max={6} onChange={field.onChange} />
          )}
        />
      </div>

      <EcoAddonsPicker control={control} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          {fieldLabel('booking-name', 'Ваше имя')}
          <input
            id="booking-name"
            autoComplete="name"
            placeholder="Как к вам обращаться"
            {...register('guestName')}
            aria-invalid={Boolean(errors.guestName)}
            className={fieldClass}
          />
          <FieldError message={errors.guestName?.message} />
        </div>
        <div>
          {fieldLabel('booking-phone', 'Телефон или Telegram')}
          <input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+375 (29) 000-00-00"
            {...register('guestPhone')}
            aria-invalid={Boolean(errors.guestPhone)}
            className={fieldClass}
          />
          <FieldError message={errors.guestPhone?.message} />
        </div>
      </div>

      <div>
        {fieldLabel('booking-comment', 'Комментарий', '— необязательно')}
        <textarea
          id="booking-comment"
          rows={3}
          placeholder="Питомец, ранний заезд, особые пожелания…"
          {...register('comment')}
          aria-invalid={Boolean(errors.comment)}
          className={cn(fieldClass, 'h-auto resize-none py-3')}
        />
        <FieldError message={errors.comment?.message} />
      </div>
    </div>
  );
}
