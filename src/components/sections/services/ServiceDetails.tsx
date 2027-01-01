import { Check, Clock } from 'lucide-react';
import { servicesContent, type ServiceTariff } from '@/config/services';

export function Price({ tariff }: { tariff: ServiceTariff }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <p className="text-foreground flex items-baseline gap-1.5 leading-none">
        <span className="text-muted-foreground text-sm">
          {servicesContent.pricePrefix}
        </span>
        <span className="text-[clamp(2rem,4vw,2.75rem)] font-semibold tracking-[-0.055em] tabular-nums">
          {tariff.priceFrom.toLocaleString('ru-RU')}
        </span>
        <span className="text-muted-foreground text-sm font-semibold">
          {tariff.currency}
        </span>
      </p>
      <span className="text-muted-foreground inline-flex items-center gap-1.5 text-sm">
        <Clock aria-hidden="true" className="text-primary size-4" />
        {tariff.duration}
      </span>
    </div>
  );
}

export function Includes({ tariff }: { tariff: ServiceTariff }) {
  return (
    <ul className="grid gap-1.5 text-[15px] leading-relaxed">
      {tariff.includes.map((item) => (
        <li key={item} className="text-foreground flex items-start gap-2.5">
          <Check
            aria-hidden="true"
            className="text-primary mt-1 size-4 shrink-0"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
