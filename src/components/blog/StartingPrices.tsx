import { servicesContent } from '@/config/services';

export function StartingPrices() {
  return (
    <dl className="not-prose border-border bg-card my-4 divide-y divide-[var(--border)] rounded-xl border px-5 sm:px-6">
      {servicesContent.tariffs.map((tariff) => (
        <div
          key={tariff.id}
          className="flex flex-wrap items-baseline justify-between gap-2 py-3"
        >
          <dt className="text-foreground font-medium">{tariff.title}</dt>
          <dd className="text-primary text-right text-lg font-semibold tabular-nums">
            от {tariff.priceFrom.toLocaleString('ru-RU')} {tariff.currency}
          </dd>
        </div>
      ))}
    </dl>
  );
}
