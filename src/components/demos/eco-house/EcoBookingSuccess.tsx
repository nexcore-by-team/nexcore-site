'use client';

import { CheckCircle2, Phone, RotateCcw } from 'lucide-react';

import { ECO_SITE, type EcoCabin } from '@/config/demos/eco-house';
import {
  formatEcoDate,
  type EcoPriceBreakdown,
} from '@/lib/demos/eco-pricing';
import type { EcoBookingFormValues } from '@/schemas/demos/eco-booking.schema';

export interface EcoBookingConfirmation {
  code: string;
  values: EcoBookingFormValues;
  cabin: EcoCabin;
  pricing: EcoPriceBreakdown;
}

interface EcoBookingSuccessProps {
  confirmation: EcoBookingConfirmation;
  onReset: () => void;
}

export function EcoBookingSuccess({
  confirmation,
  onReset,
}: EcoBookingSuccessProps) {
  const { code, values, cabin, pricing } = confirmation;

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-border bg-background mx-auto max-w-3xl rounded-3xl border p-6 shadow-lg sm:p-9"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="bg-primary text-primary-foreground flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
              Бронь принята
            </p>
            <h3 className="text-foreground mt-1 text-2xl font-bold">
              До встречи в лесу, {values.guestName}!
            </h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Мы позвоним или напишем в Telegram в течение 15 минут, чтобы
              подтвердить детали заезда.
            </p>
          </div>
        </div>
        <div className="border-border bg-muted shrink-0 rounded-2xl border px-4 py-3 text-center">
          <p className="text-muted-foreground text-[11px] font-medium tracking-wide uppercase">
            Код брони
          </p>
          <p className="text-primary mt-1 font-mono text-xl font-bold">{code}</p>
        </div>
      </div>

      <dl className="border-border mt-7 grid gap-4 border-t pt-6 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-muted-foreground text-xs">Домик</dt>
          <dd className="text-foreground mt-1 font-semibold">{cabin.name}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground text-xs">Заезд</dt>
          <dd className="text-foreground mt-1 font-semibold">
            {formatEcoDate(values.checkIn)}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground text-xs">Гости и срок</dt>
          <dd className="text-foreground mt-1 font-semibold">
            {values.guests} гост. · {values.nights} ноч.
          </dd>
        </div>
      </dl>

      <div className="border-border mt-6 space-y-2.5 border-t pt-6 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-muted-foreground">
            {cabin.pricePerNight} BYN × {values.nights} ноч.
          </span>
          <span className="text-foreground font-semibold">
            {pricing.lodgingTotal} BYN
          </span>
        </div>
        {pricing.addonLines.map(({ addon, quantity, total }) => (
          <div key={addon.id} className="flex justify-between gap-3">
            <span className="text-muted-foreground">
              {addon.title}
              {addon.unit === 'per_day' ? ` × ${quantity}` : ''}
            </span>
            <span className="text-foreground shrink-0 font-semibold">
              {total} BYN
            </span>
          </div>
        ))}
        <div className="border-border flex items-end justify-between gap-3 border-t pt-4">
          <span className="text-foreground font-semibold">
            Итого к оплате при заезде
          </span>
          <span className="text-primary text-2xl font-bold">
            {pricing.total} BYN
          </span>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onReset}
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Создать новую бронь
        </button>
        <p className="text-muted-foreground inline-flex items-center gap-2 text-xs">
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          {ECO_SITE.phone} — если нужно срочно
        </p>
      </div>
    </div>
  );
}
