import type { UseFormSetError } from 'react-hook-form';
import type { LeadFormValues } from '@/schemas/lead.schema';

export function applyLeadErrors(
  errors: Record<string, string[]> | undefined,
  setError: UseFormSetError<LeadFormValues>,
): void {
  const fields = ['name', 'contact', 'service', 'comment', 'consent'] as const;
  let first = true;
  for (const field of fields) {
    const message = errors?.[field]?.[0];
    if (!message) continue;
    setError(field, { type: 'server', message }, { shouldFocus: first });
    first = false;
  }
}
