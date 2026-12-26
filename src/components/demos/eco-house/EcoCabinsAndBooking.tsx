'use client';

import { useCallback, useState } from 'react';

import { ECO_CABINS } from '@/config/demos/eco-house';
import { EcoBookingCalculator } from './EcoBookingCalculator';
import { EcoCabinsSection } from './EcoCabinsSection';

export function EcoCabinsAndBooking() {
  const [selectedCabinId, setSelectedCabinId] = useState<string>(
    ECO_CABINS[0].id,
  );
  const [selectionVersion, setSelectionVersion] = useState(0);

  const handleSelectCabin = useCallback((cabinId: string) => {
    setSelectedCabinId(cabinId);
    setSelectionVersion((version) => version + 1);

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
  }, []);

  return (
    <>
      <EcoCabinsSection
        selectedCabinId={selectedCabinId}
        onSelectCabin={handleSelectCabin}
      />
      <EcoBookingCalculator
        cabinId={selectedCabinId}
        selectionVersion={selectionVersion}
        onCabinChange={setSelectedCabinId}
      />
    </>
  );
}
