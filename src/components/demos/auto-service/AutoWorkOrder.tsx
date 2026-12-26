'use client';

import { CheckCircle2, MapPin } from 'lucide-react';

import { AUTO_SITE, type AutoBranch } from '@/config/demos/auto-service';
import {
  formatAutoDate,
  formatAutoDuration,
  type AutoEstimate,
} from '@/lib/demos/auto-pricing';
import type { AutoBookingFormValues } from '@/schemas/demos/auto-booking.schema';
import { AutoWorkOrderBreakdown } from './AutoWorkOrderBreakdown';

export interface AutoWorkOrderData {
  code: string;
  values: AutoBookingFormValues;
  estimate: AutoEstimate;
  branch: AutoBranch;
}

interface AutoWorkOrderProps {
  order: AutoWorkOrderData;
  onReset: () => void;
}

export function AutoWorkOrder({ order, onReset }: AutoWorkOrderProps) {
  const { code, values, estimate, branch } = order;

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-primary/40 bg-background mx-auto max-w-4xl overflow-hidden rounded-sm border shadow-2xl shadow-black/40"
    >
      <div className="bg-primary text-primary-foreground flex flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-8">
        <div>
          <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">
            Заказ-наряд принят
          </p>
          <p className="mt-1 text-2xl font-black tracking-[0.1em] uppercase">
            {AUTO_SITE.brand}
          </p>
        </div>
        <div className="border-primary-foreground/30 bg-primary-foreground/10 shrink-0 rounded-sm border px-4 py-2.5 text-right">
          <p className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase opacity-80">
            Номер наряда
          </p>
          <p className="mt-0.5 font-mono text-xl font-black">{code}</p>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="text-primary mt-0.5 h-6 w-6 shrink-0"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-foreground text-2xl font-black tracking-tight uppercase sm:text-3xl">
              {values.clientName}, заявка принята!
            </h3>
            <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
              Мастер-приёмщик свяжется по номеру {values.clientPhone} в течение
              10 минут в рабочее время, чтобы подтвердить бокс, стоимость и
              время заезда.
            </p>
          </div>
        </div>

        <dl className="border-border mt-6 grid gap-5 border-y py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-muted-foreground font-mono text-[10px] tracking-[0.14em] uppercase">
              Автомобиль
            </dt>
            <dd className="text-foreground mt-1 font-semibold">
              {values.carModel}
            </dd>
            <dd className="text-muted-foreground mt-0.5 text-xs">
              {estimate.vehicleType.label}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground font-mono text-[10px] tracking-[0.14em] uppercase">
              Филиал
            </dt>
            <dd className="text-foreground mt-1 font-semibold">
              {branch.name}
            </dd>
            <dd className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
              {branch.address}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground font-mono text-[10px] tracking-[0.14em] uppercase">
              Дата и время
            </dt>
            <dd className="text-foreground mt-1 font-semibold">
              {formatAutoDate(values.date)}
            </dd>
            <dd className="text-primary mt-0.5 font-mono text-xs font-semibold">
              {values.timeSlot}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground font-mono text-[10px] tracking-[0.14em] uppercase">
              Время в боксе
            </dt>
            <dd className="text-foreground mt-1 font-semibold">
              {estimate.durationMin > 0
                ? formatAutoDuration(estimate.durationMin)
                : 'без бокса'}
            </dd>
            <dd className="text-muted-foreground mt-0.5 text-xs">
              предварительно
            </dd>
          </div>
        </dl>

        <AutoWorkOrderBreakdown estimate={estimate} onReset={onReset} />

        <p className="text-muted-foreground mt-6 flex items-start gap-2 text-xs leading-relaxed">
          <MapPin
            className="text-primary mt-0.5 h-3.5 w-3.5 shrink-0"
            aria-hidden="true"
          />
          {branch.address} · {branch.hours}
        </p>
      </div>
    </div>
  );
}
