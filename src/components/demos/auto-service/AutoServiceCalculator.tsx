'use client';

import { useState } from 'react';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import { AUTO_SITE } from '@/config/demos/auto-service';
import {
  calculateAutoEstimate,
  findAutoBranch,
  generateAutoWorkOrderCode,
} from '@/lib/demos/auto-pricing';
import {
  autoBookingSchema,
  type AutoBookingFormValues,
} from '@/schemas/demos/auto-booking.schema';
import { AutoContactFields } from './AutoContactFields';
import { AutoExtrasSelector } from './AutoExtrasSelector';
import { AutoReceipt } from './AutoReceipt';
import { AutoScheduleFields } from './AutoScheduleFields';
import { AutoTireSwapToggle } from './AutoTireSwapToggle';
import { AutoVehicleSelector } from './AutoVehicleSelector';
import { AutoWorkOrder, type AutoWorkOrderData } from './AutoWorkOrder';

const defaultValues: AutoBookingFormValues = {
  vehicleType: 'sedan',
  wheelRadius: 'r16_17',
  includeFullTireSwap: true,
  extraServiceIds: [],
  branchId: AUTO_SITE.branches[0].id,
  date: '',
  timeSlot: '',
  carModel: '',
  clientName: '',
  clientPhone: '',
};

export function AutoServiceCalculator() {
  const [workOrder, setWorkOrder] = useState<AutoWorkOrderData | null>(null);
  const methods = useForm<AutoBookingFormValues>({
    resolver: zodResolver(autoBookingSchema),
    defaultValues,
  });
  const { control, handleSubmit, reset } = methods;
  const watched = useWatch({ control });
  const extraServiceIds = (watched.extraServiceIds ?? []).filter(
    (id): id is string => typeof id === 'string',
  );
  const estimate = calculateAutoEstimate({
    vehicleType: watched.vehicleType ?? defaultValues.vehicleType,
    wheelRadius: watched.wheelRadius ?? defaultValues.wheelRadius,
    includeFullTireSwap: Boolean(watched.includeFullTireSwap),
    extraServiceIds,
  });

  const onSubmit = async (values: AutoBookingFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const branch = findAutoBranch(values.branchId);
    if (!branch) return;

    const code = generateAutoWorkOrderCode();
    setWorkOrder({
      code,
      values,
      branch,
      estimate: calculateAutoEstimate(values),
    });
    toast.success(
      `Заказ-наряд ${code} принят! Мастер-приёмщик свяжется для подтверждения.`,
    );
  };

  const handleReset = () => {
    setWorkOrder(null);
    reset(defaultValues);
  };

  return (
    <section
      id="calculator"
      className="bg-card border-border scroll-mt-28 border-y py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-primary font-mono text-[11px] font-semibold tracking-[0.22em] uppercase">
            Онлайн-калькулятор
          </p>
          <h2 className="text-foreground mt-3 text-3xl font-black tracking-tight uppercase sm:text-4xl lg:text-5xl">
            Соберите смету до звонка в сервис
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            Выберите класс автомобиля, радиус колёс и нужные работы. Калькулятор
            сразу покажет стоимость в BYN и расчётное время в боксе, а после
            отправки вы получите номер заказ-наряда.
          </p>
        </div>

        <div className="mt-10">
          {workOrder ? (
            <AutoWorkOrder order={workOrder} onReset={handleReset} />
          ) : (
            <FormProvider {...methods}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]"
              >
                <div className="space-y-4">
                  <div className="border-border bg-background rounded-sm border p-5 sm:p-6">
                    <AutoVehicleSelector />
                    <div className="border-border mt-5 border-t pt-5">
                      <AutoTireSwapToggle />
                    </div>
                  </div>
                  <div className="border-border bg-background rounded-sm border p-5 sm:p-6">
                    <AutoExtrasSelector />
                  </div>
                  <div className="border-border bg-background rounded-sm border p-5 sm:p-6">
                    <AutoScheduleFields />
                  </div>
                  <div className="border-border bg-background rounded-sm border p-5 sm:p-6">
                    <AutoContactFields />
                  </div>
                </div>
                <AutoReceipt estimate={estimate} />
              </form>
            </FormProvider>
          )}
        </div>
      </div>
    </section>
  );
}
