'use client';

import { Minus, Plus } from 'lucide-react';

interface EcoCounterProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export function EcoCounter({
  id,
  label,
  value,
  min,
  max,
  onChange,
}: EcoCounterProps) {
  return (
    <div>
      <span
        id={`${id}-label`}
        className="text-foreground text-sm font-medium"
      >
        {label}
      </span>
      <div
        role="group"
        aria-labelledby={`${id}-label`}
        className="border-border bg-background mt-2 flex h-12 items-center justify-between rounded-xl border px-2"
      >
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Уменьшить: ${label}`}
          className="text-foreground hover:bg-muted inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-35"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <span id={id} className="text-foreground min-w-8 text-center text-sm font-semibold">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Увеличить: ${label}`}
          className="text-foreground hover:bg-muted inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-35"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
