'use client';

import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarCheck, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import { ECO_CABINS } from '@/config/demos/eco-house';
import {
  calculateEcoPrice,
  generateEcoBookingCode,
  getEcoCabin,
} from '@/lib/demos/eco-pricing';
import {
  ecoBookingSchema,
  type EcoBookingFormValues,
} from '@/schemas/demos/eco-booking.schema';
import { EcoBookingFields } from './EcoBookingFields';
import { EcoBookingSummary } from './EcoBookingSummary';
import { EcoBookingSuccess, type EcoBookingConfirmation } from './EcoBookingSuccess';

export function EcoBookingCalculator() {
  const [confirmation, setConfirmation] = useState<EcoBookingConfirmation | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EcoBookingFormValues>({
    resolver: zodResolver(ecoBookingSchema),
    defaultValues: {
      cabinId: ECO_CABINS[0].id,
      checkIn: '',
      nights: 2,
      guests: 2,
      addons: [],
      guestName: '',
      guestPhone: '',
      comment: '',
    },
  });

  const values = useWatch({ control });
  const cabin = getEcoCabin(values.cabinId ?? ECO_CABINS[0].id);
  const nights = values.nights ?? 2;
  const guests = values.guests ?? 2;
  const addonIds = values.addons ?? [];

  const onSubmit = async (submitted: EcoBookingFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const code = generateEcoBookingCode();
    const submittedCabin = getEcoCabin(submitted.cabinId);

    setConfirmation({
      code,
      values: submitted,
      cabin: submittedCabin,
      pricing: calculateEcoPrice(
        submittedCabin,
        submitted.nights,
        submitted.addons,
      ),
    });
    toast.success(
      `Бронь ${code} принята! Мы свяжемся с вами в течение 15 минут.`,
    );
  };

  const handleReset = () => {
    setConfirmation(null);
    reset();
  };

  return (
    <section id="booking" className="bg-muted scroll-mt-28 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
            Бронирование
          </p>
          <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Рассчитайте стоимость за минуту
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            Выберите домик, даты и дополнения — итоговая сумма пересчитается
            сразу. Бронь подтвердим звонком или в Telegram.
          </p>
        </div>

        <div className="mt-10">
          {confirmation ? (
            <EcoBookingSuccess
              confirmation={confirmation}
              onReset={handleReset}
            />
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="border-border bg-background rounded-3xl border p-5 shadow-sm sm:p-7"
              >
                <EcoBookingFields
                  register={register}
                  control={control}
                  errors={errors}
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

              <EcoBookingSummary
                cabin={cabin}
                checkIn={values.checkIn ?? ''}
                nights={nights}
                guests={guests}
                addonIds={addonIds}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
