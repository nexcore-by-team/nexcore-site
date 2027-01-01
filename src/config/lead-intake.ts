/** This module is used only by Server Components and Server Actions. */
export function isLeadIntakeEnabled(): boolean {
  if (process.env.NODE_ENV !== 'production') return true;
  return (
    process.env.LEAD_INTAKE_ENABLED === 'true' &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production')
  );
}
