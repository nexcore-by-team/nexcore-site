'use client';

import { ArrowLeft, ArrowRight, CalendarCheck, Loader2 } from 'lucide-react';

const secondaryButtonClass =
  'border-border text-foreground hover:border-accent inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors';

const primaryButtonClass =
  'bg-accent text-accent-foreground hover:bg-accent/90 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-70';

interface BeautyBookingNavProps {
  step: 1 | 2 | 3;
  isSubmitting: boolean;
  onBack: () => void;
  onNextFromService: () => void;
  onNextFromSchedule: () => void;
}

export function BeautyBookingNav({
  step,
  isSubmitting,
  onBack,
  onNextFromService,
  onNextFromSchedule,
}: BeautyBookingNavProps) {
  return (
    <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
      {step > 1 ? (
        <button type="button" onClick={onBack} className={secondaryButtonClass}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Назад
        </button>
      ) : (
        <span className="text-muted-foreground hidden text-xs sm:block">
          Шаг {step} из 3
        </span>
      )}

      {step === 1 && (
        <button
          type="button"
          onClick={onNextFromService}
          className={primaryButtonClass}
        >
          Далее
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {step === 2 && (
        <button
          type="button"
          onClick={onNextFromSchedule}
          className={primaryButtonClass}
        >
          Далее
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {step === 3 && (
        <button
          type="submit"
          disabled={isSubmitting}
          className={primaryButtonClass}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Отправляем...
            </>
          ) : (
            <>
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Подтвердить запись
            </>
          )}
        </button>
      )}
    </div>
  );
}
