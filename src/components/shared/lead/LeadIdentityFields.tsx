import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { heroContent } from '@/config/hero';
import type { LeadFormValues } from '@/schemas/lead.schema';
import { ShakeOnError } from '../ShakeOnError';

export interface LeadFieldProps {
  register: UseFormRegister<LeadFormValues>;
  errors: FieldErrors<LeadFormValues>;
  submitCount: number;
}

export function LeadIdentityFields({
  register,
  errors,
  submitCount,
}: LeadFieldProps) {
  const { form } = heroContent;
  return (
    <>
      <ShakeOnError
        hasError={Boolean(errors.name)}
        trigger={submitCount}
        className="space-y-1"
      >
        <div className="flex items-baseline justify-between gap-2">
          <Label htmlFor="lead-name" className="text-foreground/90 text-sm">
            {form.nameLabel}
          </Label>
          {errors.name?.message && (
            <span
              className="text-destructive text-xs leading-4"
              role="alert"
              id="lead-name-error"
            >
              {errors.name.message}
            </span>
          )}
        </div>
        <Input
          id="lead-name"
          placeholder={form.namePlaceholder}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'lead-name-error' : undefined}
          {...register('name')}
          className={cn(
            'bg-background! text-foreground placeholder:text-muted-foreground h-11 text-base',
            errors.name
              ? 'border-destructive! focus-visible:ring-destructive/40'
              : 'border-muted-foreground/80! focus-visible:ring-ring',
          )}
        />
      </ShakeOnError>

      <ShakeOnError
        hasError={Boolean(errors.contact)}
        trigger={submitCount}
        className="space-y-1"
      >
        <div className="flex items-baseline justify-between gap-2">
          <Label htmlFor="lead-contact" className="text-foreground/90 text-sm">
            {form.contactLabel}
          </Label>
          {errors.contact?.message && (
            <span
              className="text-destructive text-xs leading-4"
              role="alert"
              id="lead-contact-error"
            >
              {errors.contact.message}
            </span>
          )}
        </div>
        <Input
          id="lead-contact"
          placeholder={form.contactPlaceholder}
          autoComplete="tel"
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? 'lead-contact-error' : undefined}
          {...register('contact')}
          className={cn(
            'bg-background! text-foreground placeholder:text-muted-foreground h-11 text-base',
            errors.contact
              ? 'border-destructive! focus-visible:ring-destructive/40'
              : 'border-muted-foreground/80! focus-visible:ring-ring',
          )}
        />
      </ShakeOnError>
    </>
  );
}
