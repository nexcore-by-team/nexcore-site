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

    if (window.matchMedia('(min-width: 1024px)').matches) return;

    requestAnimationFrame(() => {
      const booking = document.getElementById('booking');
      if (!booking) return;

      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      booking.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <section
      id="services"
      className="bg-background scroll-mt-28 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
              Услуги и прайс
            </p>
            <h2 className="text-foreground mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Выберите услугу — запись соберётся сама
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
            Честные цены и длительность визита. Нажмите на услугу — она сразу
            появится в карточке записи, а мастера отфильтруются по категории.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div id="service-menu" className="scroll-mt-28 lg:col-span-7">
            <BeautyServiceList
              selectedServiceId={selectedServiceId}
              onSelectService={handleSelectService}
            />
          </div>

          <div id="booking" className="scroll-mt-28 lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <BeautyBookingWidget
                key={selectedServiceId}
                selectedServiceId={selectedServiceId}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
