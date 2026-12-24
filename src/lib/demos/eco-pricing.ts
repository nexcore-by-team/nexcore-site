import {
  ECO_ADDONS,
  ECO_CABINS,
  type EcoAddon,
  type EcoCabin,
} from '@/config/demos/eco-house';

export interface EcoAddonLine {
  addon: EcoAddon;
  quantity: number;
  total: number;
}

export interface EcoPriceBreakdown {
  lodgingTotal: number;
  addonLines: readonly EcoAddonLine[];
  addonsTotal: number;
  total: number;
}

export function getEcoCabin(cabinId: string): EcoCabin {
  return ECO_CABINS.find((cabin) => cabin.id === cabinId) ?? ECO_CABINS[0];
}

export function getEcoAddonUnitLabel(unit: EcoAddon['unit']): string {
  return unit === 'per_day' ? 'за сутки' : 'за заезд';
}

export function calculateEcoPrice(
  cabin: EcoCabin,
  nights: number,
  addonIds: readonly string[],
): EcoPriceBreakdown {
  const safeNights = Math.min(14, Math.max(1, Math.trunc(nights) || 1));
  const addonLines = ECO_ADDONS.filter((addon) =>
    addonIds.includes(addon.id),
  ).map((addon) => {
    const quantity = addon.unit === 'per_day' ? safeNights : 1;
    return { addon, quantity, total: addon.price * quantity };
  });
  const addonsTotal = addonLines.reduce((sum, line) => sum + line.total, 0);
  const lodgingTotal = cabin.pricePerNight * safeNights;

  return {
    lodgingTotal,
    addonLines,
    addonsTotal,
    total: lodgingTotal + addonsTotal,
  };
}

export function generateEcoBookingCode(): string {
  return `HT-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function formatEcoDate(dateValue: string): string {
  const date = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateValue;

  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
