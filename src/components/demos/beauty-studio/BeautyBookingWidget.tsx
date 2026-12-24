'use client';

import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import {
  calculateBeautyPrice,
  findBeautyMaster,
  findBeautyService,
  generateBeautyBookingCode,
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
import { BeautyBookingStepService } from './BeautyBookingStepService';
import { BeautyBookingSummary } from './BeautyBookingSummary';
import { BeautyStepIndicator } from './BeautyStepIndicator';

interface BeautyBookingWidgetProps {
  selectedServiceId: string;
}

export function BeautyBookingWidget({
  selectedServiceId,
}: BeautyBookingWidgetProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [appointment, setAppointment] =
    useState<BeautyAppointmentData | null>(null);

  const methods = useForm<BeautyBookingFormValues>({
    resolver: zodResolver(beautyBookingSchema),
    defaultValues: {
      serviceId: selectedServiceId,
      masterId: '',
      date: '',
      timeSlot: '',
      clientName: '',
      clientPhone: '',
      firstVisitPromo: false,
    },
  });
  const {
    trigger,
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    setValue('serviceId', selectedServiceId, { shouldValidate: true });
  }, [selectedServiceId, setValue]);

  const goNextFromService = async () => {
    if (await trigger('serviceId')) setStep(2);
  };

  const goNextFromSchedule = async () => {
    if (await trigger(['masterId', 'date', 'timeSlot'])) setStep(3);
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
    reset({
      serviceId: selectedServiceId,
      masterId: '',
      date: '',
      timeSlot: '',
      clientName: '',
      clientPhone: '',
      firstVisitPromo: false,
    });
  };

  if (appointment) {
    return (
      <BeautyAppointmentPass appointment={appointment} onReset={handleReset} />
    );
  }

  return (
    <FormProvider {...methods}>
      <div className="grid items-start gap-8 lg:grid-cols-[1.12fr_0.88fr]">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="border-border bg-background rounded-3xl border p-5 shadow-sm sm:p-7"
        >
          <BeautyStepIndicator currentStep={step} />
          <div className="mt-6">
            {step === 1 && <BeautyBookingStepService />}
            {step === 2 && <BeautyBookingStepMaster />}
            {step === 3 && <BeautyBookingStepClient />}
          </div>
          <BeautyBookingNav
            step={step}
            isSubmitting={isSubmitting}
            onBack={() => setStep(step === 3 ? 2 : 1)}
            onNextFromService={goNextFromService}
            onNextFromSchedule={goNextFromSchedule}
          />
        </form>
        <BeautyBookingSummary />
      </div>
    </FormProvider>
  );
}
