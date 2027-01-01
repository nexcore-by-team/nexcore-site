import { expect, test } from '@playwright/test';
import { createLeadRateLimiter } from '../../src/lib/leads/rate-limit';
import { leadSchema } from '../../src/schemas/lead.schema';

const base = { name: 'Тест', service: 'other', consent: true };

test('shared schema accepts a phone or Telegram handle and rejects invalid contact, consent and honeypot', () => {
  for (const contact of ['+375 (29) 123-45-67', '@test_user']) {
    expect(leadSchema.safeParse({ ...base, contact }).success).toBe(true);
  }
  for (const contact of ['не контакт', '@x', '+123']) {
    expect(leadSchema.safeParse({ ...base, contact }).success).toBe(false);
  }
  expect(
    leadSchema.safeParse({ ...base, contact: '@test_user', consent: false })
      .success,
  ).toBe(false);
  expect(
    leadSchema.safeParse({ ...base, contact: '@test_user', website: 'spam' })
      .success,
  ).toBe(false);
});

test('per-contact and global limits are bounded and expire', () => {
  let now = 1_000;
  const limiter = createLeadRateLimiter(() => now);
  expect(limiter.allow('+375 29 123 45 67')).toBe(true);
  expect(limiter.allow('+375291234567')).toBe(true);
  expect(limiter.allow('+375(29)123-45-67')).toBe(true);
  expect(limiter.allow('+375291234567')).toBe(false);
  for (let index = 0; index < 27; index++)
    expect(limiter.allow(`@test_user_${index}`)).toBe(true);
  expect(limiter.allow('@another_user')).toBe(false);
  now += 600_001;
  expect(limiter.allow('+375291234567')).toBe(true);
});
