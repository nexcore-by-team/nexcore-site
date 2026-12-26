'use client';

import { Calculator, Loader2, Wrench } from 'lucide-react';
import { useFormContext } from 'react-hook-form';

import type { AutoEstimate } from '@/lib/demos/auto-pricing';
import type { AutoBookingFormValues } from '@/schemas/demos/auto-booking.schema';
import { AutoReceiptDetails } from './AutoReceiptDetails';

interface AutoReceiptProps {
  estimate: AutoEstimate;
}

export function AutoReceipt({ estimate }: AutoReceiptProps) {
  const {
    formState: { errors, isSubmitting },
  } = useFormContext<AutoBookingFormValues>();

  return (
    <aside
      aria-label="Предварительная смета визита"
      className="border-primary/35 bg-background sticky top-32 overflow-hidden rounded-sm border shadow-2xl shadow-black/40"
    >
      <div className="border-border bg-secondary/60 flex items-center justify-between gap-3 border-b px-5 py-4">
        <div>
          <p className="text-primary font-mono text-[10px] font-semibold tracking-[0.2em] uppercase">
            Предварительный расчёт
          </p>
          <h3 className="text-foreground mt-1 text-lg font-black tracking-tight uppercase">
            Смета визита
          </h3>
        </div>
        <Calculator
          className="text-primary h-5 w-5 shrink-0"
          aria-hidden="true"
        />
      </div>

      <div className="p-5">
        <AutoReceiptDetails estimate={estimate} />

        {errors.extraServiceIds?.message && (
          <p
            role="alert"
            className="border-destructive/50 bg-destructive/10 text-destructive mt-4 rounded-sm border px-3 py-2 text-xs font-medium"
          >
            {errors.extraServiceIds.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-primary-foreground hover:bg-primary/90 mt-5 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm px-5 text-sm font-bold tracking-wide uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2
                className="h-4 w-4 animate-spin"
                aria-hidden="true"
              />
              Отправляем заявку...
            </>
          ) : (
            <>
              <Wrench className="h-4 w-4" aria-hidden="true" />
              Оформить заказ-наряд
            </>
          )}
        </button>
        <p className="text-muted-foreground mt-3 text-[11px] leading-relaxed">
          Расчёт предварительный: мастер подтвердит объём работ после осмотра
          автомобиля в боксе.
        </p>
      </div>
    </aside>
  );
}
