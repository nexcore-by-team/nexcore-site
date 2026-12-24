import { CalendarDays, Users } from 'lucide-react';

import type { EcoCabin } from '@/config/demos/eco-house';
import {
  calculateEcoPrice,
  formatEcoDate,
  getEcoAddonUnitLabel,
} from '@/lib/demos/eco-pricing';

interface EcoBookingSummaryProps {
  cabin: EcoCabin;
  checkIn: string;
  nights: number;
  guests: number;
  addonIds: readonly string[];
}

export function EcoBookingSummary({
  cabin,
  checkIn,
  nights,
  guests,
  addonIds,
}: EcoBookingSummaryProps) {
  const breakdown = calculateEcoPrice(cabin, nights, addonIds);

  return (
    <aside className="border-border bg-primary text-primary-foreground sticky top-32 rounded-3xl border p-6 shadow-xl">
      <p className="text-primary-foreground/60 text-xs font-semibold tracking-[0.18em] uppercase">
        Ваша бронь
      </p>
      <h3 className="mt-2 text-2xl font-bold">{cabin.name}</h3>
      <p className="text-primary-foreground/70 mt-1 text-sm">{cabin.tag}</p>

      <dl className="border-primary-foreground/15 mt-5 grid grid-cols-2 gap-3 border-t pt-5 text-sm">
        <div>
          <dt className="text-primary-foreground/60 text-xs">Заезд</dt>
          <dd className="mt-1 flex items-start gap-1.5 font-medium">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {checkIn ? formatEcoDate(checkIn) : '—'}
          </dd>
        </div>
        <div>
          <dt className="text-primary-foreground/60 text-xs">Гости и срок</dt>
          <dd className="mt-1 flex items-start gap-1.5 font-medium">
            <Users className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {guests} гост. · {nights} ноч.
          </dd>
        </div>
      </dl>

      <div className="border-primary-foreground/15 mt-5 space-y-2.5 border-t pt-5 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-primary-foreground/70">
            {cabin.pricePerNight} BYN × {nights} ноч.
          </span>
          <span className="shrink-0 font-semibold">
            {breakdown.lodgingTotal} BYN
          </span>
        </div>
        {breakdown.addonLines.map(({ addon, quantity, total }) => (
          <div key={addon.id} className="flex justify-between gap-3">
            <span className="text-primary-foreground/70">
              {addon.title}{' '}
              <span className="text-primary-foreground/50">
                ({getEcoAddonUnitLabel(addon.unit)}
                {addon.unit === 'per_day' ? ` × ${quantity}` : ''})
              </span>
            </span>
            <span className="shrink-0 font-semibold">{total} BYN</span>
          </div>
        ))}
        {breakdown.addonLines.length === 0 && (
          <p className="text-primary-foreground/50 text-xs">
            Дополнительные услуги не выбраны
          </p>
        )}
      </div>

      <div className="border-primary-foreground/15 mt-5 flex items-end justify-between gap-3 border-t pt-5">
        <span className="text-primary-foreground/70 text-sm">
          Итого за заезд
        </span>
        <span className="text-3xl font-bold tracking-tight">
          {breakdown.total} BYN
        </span>
      </div>
    </aside>
  );
}
