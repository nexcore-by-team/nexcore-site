'use client';

import { useFormContext, useWatch } from 'react-hook-form';
import { CalendarDays, Clock, User } from 'lucide-react';

import {
  calculateBeautyPrice,
  findBeautyMaster,
  findBeautyService,
  formatBeautyDate,
  formatBeautyDuration,
} from '@/lib/demos/beauty-pricing';
import type { BeautyBookingFormValues } from '@/schemas/demos/beauty-booking.schema';

export function BeautyBookingSummary() {
  const { control } = useFormContext<BeautyBookingFormValues>();
  const values = useWatch({ control });
  const service = findBeautyService(values.serviceId ?? '');
  const master = findBeautyMaster(values.masterId ?? '');
  const pricing = service
    ? calculateBeautyPrice(service, Boolean(values.firstVisitPromo))
    : null;

  return (
    <aside className="bg-primary text-primary-foreground sticky top-32 rounded-3xl p-6 shadow-xl">
      <p className="text-primary-foreground/60 text-xs font-semibold tracking-[0.18em] uppercase">
        Ваша запись
      </p>
      <h3 className="mt-2 font-serif text-2xl font-medium">Детали визита</h3>

      <dl className="mt-5 space-y-4 text-sm">
        <div>
          <dt className="text-primary-foreground/60 text-xs">Услуга</dt>
          <dd className="mt-1 font-medium">
            {service ? service.title : 'Выберите услугу'}
          </dd>
          {service && (
            <dd className="text-primary-foreground/60 mt-0.5 flex items-center gap-1.5 text-xs">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatBeautyDuration(service.durationMin)}
            </dd>
          )}
        </div>
        <div>
          <dt className="text-primary-foreground/60 text-xs">Мастер</dt>
          <dd className="mt-1 flex items-start gap-1.5 font-medium">
            <User className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {master ? master.name : 'Выберите мастера'}
          </dd>
          {master && (
            <dd className="text-primary-foreground/60 mt-0.5 text-xs">
              {master.role}
            </dd>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <dt className="text-primary-foreground/60 text-xs">Дата</dt>
            <dd className="mt-1 flex items-start gap-1.5 font-medium">
              <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {values.date ? formatBeautyDate(values.date) : '—'}
            </dd>
          </div>
          <div>
            <dt className="text-primary-foreground/60 text-xs">Время</dt>
            <dd className="mt-1 font-medium">{values.timeSlot || '—'}</dd>
          </div>
        </div>
      </dl>

      <div className="border-primary-foreground/15 mt-5 space-y-2.5 border-t pt-5 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-primary-foreground/70">Стоимость услуги</span>
          <span className="shrink-0 font-medium">
            {pricing ? `${pricing.base} BYN` : '—'}
          </span>
        </div>
        {pricing && pricing.discount > 0 && (
          <div className="flex justify-between gap-3">
            <span className="text-primary-foreground/70">
              Первый визит (−15%)
            </span>
            <span className="text-accent shrink-0 font-medium">
              −{pricing.discount} BYN
            </span>
          </div>
        )}
      </div>

      <div className="border-primary-foreground/15 mt-5 flex items-end justify-between gap-3 border-t pt-5">
        <span className="text-primary-foreground/70 text-sm">Итого</span>
        <span className="font-serif text-3xl font-medium tracking-tight">
          {pricing ? `${pricing.final} BYN` : '—'}
        </span>
      </div>
      <p className="text-primary-foreground/50 mt-3 text-xs leading-relaxed">
        Оплата в студии после процедуры. Бронь подтвердим звонком или в
        мессенджере.
      </p>
    </aside>
  );
}
