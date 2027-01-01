import { expect, test } from '@playwright/test';
import { submitLeadAction } from '../../src/actions/submit-lead';
import type { LeadFormValues } from '../../src/schemas/lead.schema';

const values: LeadFormValues = {
  name: 'Тест NEXCORE',
  contact: '@test_nexcore_local',
  service: 'other',
  consent: true,
};

test('server gate cannot be bypassed and only confirmed delivery succeeds', async () => {
  const envKeys = [
    'NODE_ENV',
    'VERCEL_ENV',
    'LEAD_INTAKE_ENABLED',
    'TELEGRAM_BOT_TOKEN',
    'TELEGRAM_CHAT_ID',
  ] as const;
  const previous = Object.fromEntries(
    envKeys.map((key) => [key, process.env[key]]),
  );
  const originalFetch = globalThis.fetch;
  let attempts = 0;
  let providerOk = false;

  try {
    Object.assign(process.env, {
      NODE_ENV: 'production',
      LEAD_INTAKE_ENABLED: 'false',
      TELEGRAM_BOT_TOKEN: 'synthetic-no-network',
      TELEGRAM_CHAT_ID: 'synthetic',
    });
    delete process.env.VERCEL_ENV;
    globalThis.fetch = async (_input, init) => {
      attempts++;
      expect(init?.signal).toBeInstanceOf(AbortSignal);
      expect(init?.redirect).toBe('error');
      return Response.json({ ok: providerOk });
    };

    expect((await submitLeadAction(values)).success).toBe(false);
    expect(attempts).toBe(0);

    process.env.LEAD_INTAKE_ENABLED = 'true';
    process.env.VERCEL_ENV = 'preview';
    expect((await submitLeadAction(values)).success).toBe(false);
    expect(attempts).toBe(0);
    delete process.env.VERCEL_ENV;

    expect(
      (await submitLeadAction({ ...values, website: 'spam' })).success,
    ).toBe(false);
    expect(attempts).toBe(0);
    expect((await submitLeadAction(values)).success).toBe(false);
    expect(attempts).toBe(1);
    providerOk = true;
    const result = await submitLeadAction(values);
    expect(result.success).toBe(true);
    expect(result.leadId).toMatch(/^NX-[A-F0-9]{10}$/);
    expect(attempts).toBe(2);
  } finally {
    globalThis.fetch = originalFetch;
    for (const key of envKeys) {
      const value = previous[key];
      if (value === undefined) delete process.env[key];
      else Object.assign(process.env, { [key]: value });
    }
  }
});
