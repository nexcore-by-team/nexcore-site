'use client';

import type { FormEventHandler } from 'react';
import type { Control, FieldErrors, UseFormRegister } from 'react-hook-form';
import { CalendarCheck, Loader2 } from 'lucide-react';

import type { EcoBookingFormValues } from '@/schemas/demos/eco-booking.schema';
import { EcoBookingFields } from './EcoBookingFields';

interface EcoBookingFormProps {
  register: UseFormRegister<EcoBookingFormValues>;
  control: Control<EcoBookingFormValues>;
  errors: FieldErrors<EcoBookingFormValues>;
  isSubmitting: boolean;
  onCabinChange: (cabinId: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export function EcoBookingForm({
  register,
  control,
  errors,
  isSubmitting,
  onCabinChange,
  onSubmit,
}: EcoBookingFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border-border bg-background rounded-3xl border p-5 shadow-sm sm:p-7"
    >
      <EcoBookingFields
        register={register}
        control={control}
        errors={errors}
        onCabinChange={onCabinChange}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-accent text-accent-foreground hover:bg-accent/90 mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Отправляем заявку...
          </>
        ) : (
          <>
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Забронировать домик
          </>
        )}
      </button>
      <p className="text-muted-foreground mt-3 text-center text-xs">
        Оплата не списывается — это демо-бронирование.
      </p>
    </form>
  );
}
