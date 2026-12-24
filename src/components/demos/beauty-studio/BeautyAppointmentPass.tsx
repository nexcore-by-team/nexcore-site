'use client';

import { CheckCircle2, Clock, MapPin, RotateCcw } from 'lucide-react';

import {
  BEAUTY_SITE,
  type BeautyMaster,
  type BeautyService,
} from '@/config/demos/beauty-studio';
import {
  formatBeautyDate,
  formatBeautyDuration,
  type BeautyPriceBreakdown,
} from '@/lib/demos/beauty-pricing';
import type { BeautyBookingFormValues } from '@/schemas/demos/beauty-booking.schema';

export interface BeautyAppointmentData {
  code: string;
  values: BeautyBookingFormValues;
  service: BeautyService;
  master: BeautyMaster;
  pricing: BeautyPriceBreakdown;
}

interface BeautyAppointmentPassProps {
  appointment: BeautyAppointmentData;
  onReset: () => void;
}

export function BeautyAppointmentPass({
  appointment,
  onReset,
}: BeautyAppointmentPassProps) {
  const { code, values, service, master, pricing } = appointment;

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-border bg-background mx-auto max-w-2xl overflow-hidden rounded-3xl border shadow-xl"
    >
      <div className="bg-primary text-primary-foreground flex items-center justify-between gap-4 p-6 sm:p-7">
        <div>
          <p className="font-serif text-2xl font-semibold tracking-[0.18em]">
            {BEAUTY_SITE.brand}
          </p>
          <p className="text-primary-foreground/65 mt-1 text-xs">
            Ваш визит в студию красоты
          </p>
        </div>
        <div className="border-primary-foreground/20 shrink-0 rounded-2xl border px-4 py-2.5 text-right">
          <p className="text-primary-foreground/60 text-[10px] font-medium tracking-wide uppercase">
            Код записи
          </p>
          <p className="mt-0.5 font-mono text-lg font-semibold">{code}</p>
        </div>
      </div>

      <div className="p-6 sm:p-7">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="text-accent mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
          <div>
            <h3 className="text-foreground font-serif text-2xl font-medium">
              {values.clientName}, ждём вас!
            </h3>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              Мы свяжемся по номеру {values.clientPhone} в течение 15 минут,
              чтобы подтвердить бронь.
            </p>
          </div>
        </div>

        <dl className="border-border mt-6 grid gap-4 border-y py-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground text-xs">Услуга</dt>
            <dd className="text-foreground mt-1 font-semibold">{service.title}</dd>
            <dd className="text-muted-foreground mt-0.5 flex items-center gap-1.5 text-xs">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatBeautyDuration(service.durationMin)}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs">Мастер</dt>
            <dd className="text-foreground mt-1 font-semibold">{master.name}</dd>
            <dd className="text-muted-foreground mt-0.5 text-xs">{master.role}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs">Дата и время</dt>
            <dd className="text-foreground mt-1 font-semibold">
              {formatBeautyDate(values.date)} · {values.timeSlot}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs">Стоимость</dt>
            <dd className="text-foreground mt-1 font-semibold">
              {pricing.base} BYN
              {pricing.discount > 0 && (
                <span className="text-accent ml-2 text-xs font-medium">
                  −{pricing.discount} BYN бонус
                </span>
              )}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-muted-foreground text-xs">Итого к оплате в студии</p>
            <p className="text-primary font-serif text-3xl font-medium">
              {pricing.final} BYN
            </p>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="bg-accent text-accent-foreground hover:bg-accent/90 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Записаться ещё
          </button>
        </div>

        <p className="text-muted-foreground mt-5 flex items-start gap-2 text-xs leading-relaxed">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {BEAUTY_SITE.address} · {BEAUTY_SITE.hours}
        </p>
      </div>
    </div>
  );
}
