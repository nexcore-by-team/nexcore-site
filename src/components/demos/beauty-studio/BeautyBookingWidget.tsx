'use client';

import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import {
  calculateBeautyPrice,
  findBeautyMaster,
  findBeautyService,
  generateBeautyBookingCode,
  getBeautyMastersForService,
} from '@/lib/demos/beauty-pricing';
import {
  beautyBookingSchema,
  type BeautyBookingFormValues,
} from '@/schemas/demos/beauty-booking.schema';
import {
  BeautyAppointmentPass,
  type BeautyAppointmentData,
} from './BeautyAppointmentPass';
import { BeautyBookingNav } from './BeautyBookingNav';
import { BeautyBookingStepClient } from './BeautyBookingStepClient';
import { BeautyBookingStepMaster } from './BeautyBookingStepMaster';
import { BeautyBookingSummary } from './BeautyBookingSummary';
import { BeautySelectedService } from './BeautySelectedService';
import { BeautyStepIndicator } from './BeautyStepIndicator';

interface BeautyBookingWidgetProps {
  selectedServiceId: string;
}

function getDefaultMasterId(serviceId: string): string {
  return getBeautyMastersForService(serviceId)[0]?.id ?? '';
}

function createDefaultValues(
  serviceId: string,
): BeautyBookingFormValues {
  return {
    serviceId,
    masterId: getDefaultMasterId(serviceId),
    date: '',
    timeSlot: '',
    clientName: '',
    clientPhone: '',
    firstVisitPromo: false,
  };
}

export function BeautyBookingWidget({
  selectedServiceId,
}: BeautyBookingWidgetProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [appointment, setAppointment] =
    useState<BeautyAppointmentData | null>(null);

  const methods = useForm<BeautyBookingFormValues>({
    resolver: zodResolver(beautyBookingSchema),
    defaultValues: createDefaultValues(selectedServiceId),
  });
  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  const goNextFromSchedule = async () => {
    if (await methods.trigger(['masterId', 'date', 'timeSlot'])) setStep(2);
  };

  const onSubmit = async (values: BeautyBookingFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const service = findBeautyService(values.serviceId);
    const master = findBeautyMaster(values.masterId);
    if (!service || !master) return;

    const code = generateBeautyBookingCode();
    setAppointment({
      code,
      values,
      service,
      master,
      pricing: calculateBeautyPrice(service, values.firstVisitPromo),
    });
    toast.success(
      `Запись ${code} оформлена! Скоро свяжемся с вами для подтверждения.`,
    );
  };

  const handleReset = () => {
    setAppointment(null);
    setStep(1);
    reset(createDefaultValues(selectedServiceId));
  };

  if (appointment) {
    return (
      <BeautyAppointmentPass appointment={appointment} onReset={handleReset} />
    );
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="border-border bg-card rounded-3xl border p-5 shadow-xl shadow-black/[0.04] sm:p-6"
      >
        <BeautySelectedService />
        <div className="border-border mt-5 border-t pt-5">
          <BeautyStepIndicator currentStep={step} />
        </div>
        <div className="mt-5">
          {step === 1 ? <BeautyBookingStepMaster /> : <BeautyBookingStepClient />}
        </div>
        <div className="mt-5">
          <BeautyBookingSummary />
        </div>
        <BeautyBookingNav
          step={step}
          isSubmitting={isSubmitting}
          onBack={() => setStep(1)}
          onNextFromSchedule={goNextFromSchedule}
        />
      </form>
    </FormProvider>
  );
}
