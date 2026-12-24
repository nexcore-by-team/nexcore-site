'use client';

import { useState } from 'react';

import { BEAUTY_SERVICES } from '@/config/demos/beauty-studio';
import { BeautyBookingWidget } from './BeautyBookingWidget';
import { BeautyServiceList } from './BeautyServiceList';

export function BeautyServicesAndBooking() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    BEAUTY_SERVICES[0].id,
  );

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);

    const booking = document.getElementById('booking');
    if (!booking) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    booking.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      <section id="services" className="bg-background scroll-mt-28 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
              Услуги и прайс
            </p>
            <h2 className="text-foreground mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Продуманный уход без лишних процедур
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed">
              Прозрачные цены и честная длительность визита. Выберите услугу —
              она сразу подставится в форму онлайн-записи ниже.
            </p>
          </div>
          <div className="mt-10">
            <BeautyServiceList
              selectedServiceId={selectedServiceId}
              onSelectService={handleSelectService}
            />
          </div>
        </div>
      </section>

      <section id="booking" className="bg-muted scroll-mt-28 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
              Онлайн-запись
            </p>
            <h2 className="text-foreground mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Забронируйте время в пару кликов
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed">
              Выберите услугу, мастера и удобный слот — мы свяжемся с вами в
              течение 15 минут, чтобы подтвердить визит.
            </p>
          </div>
          <div className="mt-10">
            <BeautyBookingWidget selectedServiceId={selectedServiceId} />
          </div>
        </div>
      </section>
    </>
  );
}
