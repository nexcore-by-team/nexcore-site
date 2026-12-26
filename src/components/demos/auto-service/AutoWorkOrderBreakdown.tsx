import { RotateCcw } from 'lucide-react';

import type { AutoEstimate } from '@/lib/demos/auto-pricing';

interface AutoWorkOrderBreakdownProps {
  estimate: AutoEstimate;
  onReset: () => void;
}

export function AutoWorkOrderBreakdown({
  estimate,
  onReset,
}: AutoWorkOrderBreakdownProps) {
  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="text-muted-foreground font-mono text-[10px] tracking-[0.18em] uppercase">
          Состав работ
        </p>
        <ul className="mt-3 space-y-2.5 text-sm">
          {estimate.tireSwapIncluded && (
            <li className="flex justify-between gap-3">
              <span className="text-foreground">
                Комплексный шиномонтаж 4 колёс · {estimate.wheelRadius.label}
              </span>
              <span className="text-foreground shrink-0 font-mono font-semibold">
                {estimate.tireSwapPrice} BYN
              </span>
            </li>
          )}
          {estimate.extras.map((service) => (
            <li key={service.id} className="flex justify-between gap-3">
              <span className="text-foreground">{service.title}</span>
              <span className="text-foreground shrink-0 font-mono font-semibold">
                {service.priceByn} BYN
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-border bg-card flex flex-col justify-between gap-5 rounded-sm border p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-muted-foreground font-mono text-[10px] tracking-[0.16em] uppercase">
              Предварительный итог
            </p>
            <p className="text-muted-foreground mt-1 text-xs">
              Оплата в филиале после работ
            </p>
          </div>
          <p className="text-primary font-mono text-3xl leading-none font-black">
            {estimate.totalByn}{' '}
            <span className="text-base font-bold">BYN</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm px-5 text-sm font-bold tracking-wide uppercase transition-colors"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Оформить ещё один визит
        </button>
      </div>
    </div>
  );
}
