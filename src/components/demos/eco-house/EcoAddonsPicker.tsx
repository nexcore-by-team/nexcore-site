'use client';

import { Controller, type Control } from 'react-hook-form';
import { Check } from 'lucide-react';

import { ECO_ADDONS } from '@/config/demos/eco-house';
import { getEcoAddonUnitLabel } from '@/lib/demos/eco-pricing';
import { cn } from '@/lib/utils';
import type { EcoBookingFormValues } from '@/schemas/demos/eco-booking.schema';

interface EcoAddonsPickerProps {
  control: Control<EcoBookingFormValues>;
}

export function EcoAddonsPicker({ control }: EcoAddonsPickerProps) {
  return (
    <Controller
      control={control}
      name="addons"
      render={({ field }) => (
        <fieldset>
          <legend className="text-foreground text-sm font-medium">
            Дополнительно
          </legend>
          <div className="mt-2 grid gap-2.5">
            {ECO_ADDONS.map((addon) => {
              const checked = field.value.includes(addon.id);
              return (
                <label
                  key={addon.id}
                  className={cn(
                    'border-border bg-background focus-within:ring-ring/40 flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors focus-within:ring-2',
                    checked && 'border-primary bg-muted',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(event) => {
                      const next = event.target.checked
                        ? [...field.value, addon.id]
                        : field.value.filter((id) => id !== addon.id);
                      field.onChange(next);
                    }}
                    className="sr-only"
                  />
                  <span
                    className={cn(
                      'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors',
                      checked
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border',
                    )}
                  >
                    {checked && (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="text-foreground flex flex-wrap items-baseline justify-between gap-x-3 text-sm font-semibold">
                      {addon.title}
                      <span className="text-accent whitespace-nowrap text-sm">
                        +{addon.price} BYN{' '}
                        <span className="text-muted-foreground text-xs font-normal">
                          {getEcoAddonUnitLabel(addon.unit)}
                        </span>
                      </span>
                    </span>
                    <span className="text-muted-foreground mt-1 block text-xs leading-relaxed">
                      {addon.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}
    />
  );
}
