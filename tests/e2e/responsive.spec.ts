import { expect, test } from '@playwright/test';

test('tablet menu stays usable and releases scroll on desktop resize', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1190, height: 826 });
  await page.goto('/');
  const mobile = page.getByRole('button', { name: 'Открыть меню' });
  const desktop = page.getByRole('navigation', { name: 'Основная навигация' });
  await expect(mobile).toBeVisible();
  await expect(desktop).toBeHidden();
  await mobile.click();
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await expect.poll(() => page.locator('body').evaluate((body) => body.style.overflow)).toBe('hidden');
  await page.setViewportSize({ width: 1200, height: 826 });
  await expect(desktop).toBeVisible();
  await expect(page.locator('#mobile-menu')).toHaveCount(0);
  await expect.poll(() => page.locator('body').evaluate((body) => body.style.overflow)).not.toBe('hidden');
  await expect(desktop.getByRole('link', { name: 'Блог' })).toBeVisible();
});

test('tablet intro and narrow contact layout keep content accessible', async ({
  page,
}) => {
  await page.setViewportSize({ width: 816, height: 826 });
  await page.goto('/');
  const portrait = await page.locator('#about figure').boundingBox();
  const title = await page.locator('#about-title').boundingBox();
  const benefits = await page.locator('#about ul').boundingBox();
  expect(portrait).not.toBeNull();
  expect(title).not.toBeNull();
  expect(benefits).not.toBeNull();
  expect(title!.x).toBeGreaterThan(portrait!.x + portrait!.width);
  expect(benefits!.y).toBeGreaterThan(portrait!.y + portrait!.height);

  for (const width of [780, 432, 320]) {
    await page.setViewportSize({ width, height: 826 });
    await page.locator('header').getByRole('button', { name: 'Связаться' }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator('#lead-name')).toBeInViewport();
    await expect.poll(() => page.locator('#contact').evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(65);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});
