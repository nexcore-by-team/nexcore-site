'use client';

import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import {
  calculateEcoPrice,
  generateEcoBookingCode,
  getEcoCabin,
} from '@/lib/demos/eco-pricing';
import {
  ecoBookingSchema,
  type EcoBookingFormValues,
} from '@/schemas/demos/eco-booking.schema';
import { EcoBookingForm } from './EcoBookingForm';
import { EcoBookingSummary } from './EcoBookingSummary';
import {
  EcoBookingSuccess,
  type EcoBookingConfirmation,
} from './EcoBookingSuccess';

interface EcoBookingCalculatorProps {
  cabinId: string;
  selectionVersion: number;
  onCabinChange: (cabinId: string) => void;
}

type StoredConfirmation = { selectionVersion: number; data: EcoBookingConfirmation };

function createDefaultValues(cabinId: string): EcoBookingFormValues {
  return {
    cabinId,
    checkIn: '',
    nights: 2,
    guests: 2,
    addons: [],
    guestName: '',
    guestPhone: '',
    comment: '',
  };
}

export function EcoBookingCalculator({
  cabinId,
  selectionVersion,
  onCabinChange,
}: EcoBookingCalculatorProps) {
  const [confirmation, setConfirmation] = useState<StoredConfirmation | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EcoBookingFormValues>({
    resolver: zodResolver(ecoBookingSchema),
    defaultValues: createDefaultValues(cabinId),
  });

  useEffect(() => {
    setValue('cabinId', cabinId, {
      shouldValidate: true,
      shouldDirty: true,
    });
  }, [cabinId, setValue]);

  const values = useWatch({ control });
  const activeConfirmation = confirmation?.selectionVersion === selectionVersion ? confirmation.data : null;
  const cabin = getEcoCabin(values.cabinId ?? cabinId);
  const nights = values.nights ?? 2;
  const guests = values.guests ?? 2;
  const addonIds = values.addons ?? [];

  const onSubmit = async (submitted: EcoBookingFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const code = generateEcoBookingCode();
    const submittedCabin = getEcoCabin(submitted.cabinId);

    setConfirmation({
      selectionVersion,
      data: {
        code,
        values: submitted,
        cabin: submittedCabin,
        pricing: calculateEcoPrice(
          submittedCabin,
          submitted.nights,
          submitted.addons,
        ),
      },
    });
    toast.success(`Бронь ${code} принята! Мы свяжемся с вами в течение 15 минут.`);
  };

  const handleReset = () => {
    setConfirmation(null);
    reset(createDefaultValues(cabinId));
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
          {activeConfirmation ? (
            <EcoBookingSuccess
              confirmation={activeConfirmation}
              onReset={handleReset}
            />
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <EcoBookingForm
                register={register}
                control={control}
                errors={errors}
                isSubmitting={isSubmitting}
                onCabinChange={onCabinChange}
                onSubmit={handleSubmit(onSubmit)}
              />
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
