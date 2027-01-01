import Link from 'next/link';
import { heroContent } from '@/config/hero';
import { cn } from '@/lib/utils';
import { ShakeOnError } from '../ShakeOnError';
import type { LeadFieldProps } from './LeadIdentityFields';

export function LeadConsent({ register, errors, submitCount }: LeadFieldProps) {
  const { form } = heroContent;
  return (
    <ShakeOnError
      hasError={Boolean(errors.consent)}
      trigger={submitCount}
      className="space-y-1"
    >
      <div className="flex items-start gap-2">
        <span className="relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center">
          <input
            id="lead-consent"
            type="checkbox"
            {...register('consent')}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'lead-consent-error' : undefined}
            className={cn(
              'peer bg-background checked:border-primary! checked:bg-primary focus-visible:ring-ring/50 h-6 w-6 cursor-pointer appearance-none rounded border transition-colors focus-visible:ring-2 focus-visible:outline-none',
              errors.consent
                ? 'border-destructive!'
                : 'border-muted-foreground/80!',
            )}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="text-primary-foreground pointer-events-none absolute h-3 w-3 opacity-0 transition-opacity peer-checked:opacity-100"
          >
            <path
              fill="currentColor"
              d="M6.2 11.4 3.3 8.5l-.9.9 3.8 3.8 7.4-7.4-.9-.9z"
            />
          </svg>
        </span>
        <div className="text-muted-foreground text-[13px] leading-relaxed">
          <label htmlFor="lead-consent" className="cursor-pointer select-none">
            {form.consent.label}
          </label>
          <Link
            href={form.consent.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground underline underline-offset-2 transition-colors"
          >
            {form.consent.linkLabel}
          </Link>
        </div>
      </div>
      {errors.consent && (
        <p
          id="lead-consent-error"
          role="alert"
          className="text-destructive text-xs leading-4"
        >
          {errors.consent.message}
        </p>
      )}
    </ShakeOnError>
  );
}
