import type { UseFormRegister } from 'react-hook-form';
import type { LeadFormValues } from '@/schemas/lead.schema';

/** No visual layout, keyboard stop, or ordinary autofill purpose. */
export function LeadHoneypot({
  register,
}: {
  register: UseFormRegister<LeadFormValues>;
}) {
  return (
    <div hidden aria-hidden="true">
      <input {...register('website')} tabIndex={-1} autoComplete="off" />
    </div>
  );
}
