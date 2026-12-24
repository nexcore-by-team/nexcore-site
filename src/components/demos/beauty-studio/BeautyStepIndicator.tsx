import { Check } from 'lucide-react';

import { cn } from '@/lib/utils';

const STEPS = ['Услуга', 'Мастер и время', 'Контакты'];

interface BeautyStepIndicatorProps {
  currentStep: 1 | 2 | 3;
}

export function BeautyStepIndicator({ currentStep }: BeautyStepIndicatorProps) {
  return (
    <ol aria-label="Шаги онлайн-записи" className="flex items-center gap-2 sm:gap-3">
      {STEPS.map((label, index) => {
        const stepNumber = (index + 1) as 1 | 2 | 3;
        const active = stepNumber === currentStep;
        const done = stepNumber < currentStep;

        return (
          <li
            key={label}
            aria-current={active ? 'step' : undefined}
            className="flex min-w-0 flex-1 items-center gap-2"
          >
            <span
              className={cn(
                'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
                active
                  ? 'bg-accent text-accent-foreground'
                  : done
                    ? 'bg-primary text-primary-foreground'
                    : 'border-border text-muted-foreground border',
              )}
            >
              {done ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                stepNumber
              )}
            </span>
            <span
              className={cn(
                'hidden truncate text-xs font-medium sm:block',
                active ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              {label}
            </span>
            {index < STEPS.length - 1 && (
              <span className="bg-border h-px flex-1" aria-hidden="true" />
            )}
          </li>
        );
      })}
    </ol>
  );
}
