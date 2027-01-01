import { heroContent } from '@/config/hero';
import { ShakeOnError } from '../ShakeOnError';
import type { LeadFieldProps } from './LeadIdentityFields';

export function LeadServiceChoices({
  register,
  errors,
  submitCount,
}: LeadFieldProps) {
  const { form } = heroContent;
  return (
    <ShakeOnError
      hasError={Boolean(errors.service)}
      trigger={submitCount}
      className="space-y-1.5"
    >
      <fieldset className="min-w-0 space-y-1.5">
        <legend className="text-foreground/90 text-sm font-medium">
          {form.serviceLabel}
        </legend>
        {errors.service?.message && (
          <span className="text-destructive text-xs leading-4" role="alert">
            {errors.service.message}
          </span>
        )}
        <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
          {form.serviceOptions.map((option) => (
            <label key={option.value} className="flex cursor-pointer">
              <input
                type="radio"
                value={option.value}
                {...register('service')}
                className="peer sr-only"
              />
              <span className="border-muted-foreground/80! bg-background text-muted-foreground hover:border-primary/70! hover:text-foreground peer-checked:border-primary! peer-checked:bg-primary/10 peer-checked:text-foreground peer-focus-visible:ring-ring/50 flex h-full min-h-11 w-full items-center rounded-md border px-2.5 py-2 text-left text-sm leading-snug transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </ShakeOnError>
  );
}
