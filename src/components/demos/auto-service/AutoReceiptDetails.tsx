import { Wrench } from 'lucide-react';

import {
  formatAutoDuration,
  getAutoExtraServiceCategoryLabel,
  type AutoEstimate,
} from '@/lib/demos/auto-pricing';

interface AutoReceiptDetailsProps {
  estimate: AutoEstimate;
}

export function AutoReceiptDetails({ estimate }: AutoReceiptDetailsProps) {
  const isEmpty =
    !estimate.tireSwapIncluded && estimate.extras.length === 0;

  if (isEmpty) {
    return (
      <div className="border-border bg-card rounded-sm border border-dashed px-4 py-8 text-center">
        <Wrench className="text-primary mx-auto h-6 w-6" aria-hidden="true" />
        <p className="text-foreground mt-3 text-sm font-semibold">
          Смета пока пустая
        </p>
        <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
          Включите комплексный шиномонтаж или отметьте дополнительные работы.
        </p>
      </div>
    );
  }

  return (
    <>
      <ul className="space-y-3.5 text-sm">
        {estimate.tireSwapIncluded && (
          <li className="flex items-start justify-between gap-3">
            <div>
              <p className="text-foreground font-medium">
                Комплексный шиномонтаж 4 колёс
              </p>
              <p className="text-muted-foreground mt-0.5 text-xs">
                {estimate.wheelRadius.label} · {estimate.vehicleType.label}
                {estimate.vehicleType.multiplier !== 1
                  ? ` · коэф. ×${estimate.vehicleType.multiplier}`
                  : ''}
              </p>
            </div>
            <span className="text-foreground shrink-0 font-mono text-sm font-semibold">
              {estimate.tireSwapPrice} BYN
            </span>
          </li>
        )}
        {estimate.extras.map((service) => (
          <li
            key={service.id}
            className="flex items-start justify-between gap-3"
          >
            <div>
              <p className="text-foreground leading-snug font-medium">
                {service.title}
              </p>
              <p className="text-muted-foreground mt-0.5 font-mono text-[10px] tracking-[0.1em] uppercase">
                {getAutoExtraServiceCategoryLabel(service.category)}
                {service.durationMin > 0
                  ? ` · +${service.durationMin} мин`
                  : ''}
              </p>
            </div>
            <span className="text-foreground shrink-0 font-mono text-sm font-semibold">
              {service.priceByn} BYN
            </span>
          </li>
        ))}
      </ul>

      <dl className="border-border mt-5 space-y-2 border-t pt-4 text-xs">
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Расчётное время в боксе</dt>
          <dd className="text-foreground font-mono font-semibold">
            {estimate.durationMin > 0
              ? formatAutoDuration(estimate.durationMin)
              : 'без бокса'}
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Оплата</dt>
          <dd className="text-foreground font-medium">
            после выполнения работ
          </dd>
        </div>
      </dl>

      <div className="border-border mt-4 flex items-end justify-between gap-3 border-t pt-4">
        <div>
          <p className="text-muted-foreground font-mono text-[10px] tracking-[0.16em] uppercase">
            Предварительный итог
          </p>
          <p className="text-muted-foreground mt-1 text-[11px]">
            Фиксируем в заказ-наряде
          </p>
        </div>
        <p className="text-primary font-mono text-3xl leading-none font-black tracking-tight">
          {estimate.totalByn}{' '}
          <span className="text-base font-bold">BYN</span>
        </p>
      </div>
    </>
  );
}
