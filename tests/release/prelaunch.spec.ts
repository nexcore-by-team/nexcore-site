import { expect, test } from '@playwright/test';

test('default production has no lead inputs and provides direct contact options', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('#contact form')).toHaveCount(0);
  await expect(
    page
      .locator('#contact')
      .getByRole('heading', { name: 'Свяжитесь напрямую' }),
  ).toBeVisible();
  await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
  await page.locator('#services article').first().getByRole('button').click();
  await expect(page).toHaveURL(/#contact$/);
});

test('release headers and metadata are safe by default', async ({
  request,
}) => {
  const response = await request.get('/');
  const headers = response.headers();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-frame-options']).toBe('DENY');
  expect(headers['content-security-policy']).toContain(
    "frame-ancestors 'none'",
  );
  expect(headers['x-powered-by']).toBeUndefined();
  expect(await response.text()).toContain('noindex');
  expect((await request.get('/privacy')).status()).toBe(200);
  expect((await request.get('/blog')).status()).toBe(200);
  expect((await request.get('/not-a-page')).status()).toBe(404);
});
