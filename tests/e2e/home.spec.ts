import { expect, test } from '@playwright/test';

test('desktop: service selection, errors, successful local submission and stable footer', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto('/');
  await page.locator('#services article').nth(1).getByRole('button').click();
  await expect(page.locator('#contact input[value="multipage"]')).toBeChecked();
  await page.locator('#contact button[type="submit"]').click();
  await expect(page.locator('#lead-name-error')).toBeVisible();
  await expect(page.locator('#lead-contact-error')).toBeVisible();
  await expect(page.locator('#lead-consent-error')).toBeVisible();

  await page.locator('#lead-name').fill('Тест NEXCORE');
  await page.locator('#lead-contact').fill('не контакт');
  await page.locator('#lead-consent').check();
  await page.locator('#contact button[type="submit"]').click();
  await expect(page.locator('#lead-contact-error')).toBeVisible();
  await page.locator('#lead-contact').fill('@test_nexcore_local');

  await page
    .getByRole('button', { name: 'Добавить комментарий или ссылку' })
    .click();
  await page
    .locator('#lead-comment')
    .fill('Только синтетическая тестовая заявка');
  await expect(page.locator('input[name="website"]')).toBeHidden();

  const footerPosition = () =>
    page
      .locator('footer')
      .evaluate(
        (element) => element.getBoundingClientRect().top + window.scrollY,
      );
  const before = await footerPosition();
  await page.locator('#contact button[type="submit"]').click();
  await expect(
    page.getByRole('heading', { name: 'Заявка отправлена' }),
  ).toBeFocused();
  expect(Math.abs((await footerPosition()) - before)).toBeLessThanOrEqual(2);
  await page.getByRole('button', { name: 'Отправить ещё одну' }).click();
  await expect(page.locator('#lead-name')).toHaveValue('');
  await expect(page.locator('#contact input[value="other"]')).toBeChecked();
});

test('FAQ, blog and privacy routes', async ({ page }) => {
  await page.goto('/');
  const questions = page.locator('#faq button');
  await expect(questions).toHaveCount(7);
  await expect(questions.first()).toHaveAttribute('aria-expanded', 'false');
  await questions.first().click();
  await expect(questions.first()).toHaveAttribute('aria-expanded', 'true');
  await questions.nth(1).click();
  await expect(questions.first()).toHaveAttribute('aria-expanded', 'false');
  await page.goto('/blog');
  await page
    .getByRole('link', { name: 'Сколько стоит разработка сайта в Минске?' })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Сколько стоит',
    { timeout: 20_000 },
  );
  await page.goto('/privacy');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'персональных данных',
  );
});

test.describe('mobile', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'no-preference',
  });

  test('touch-first hero starts static, navigation and CTA remain available', async ({
    page,
  }) => {
    await page.goto('/');
    await page.waitForTimeout(1200);
    await expect(page.locator('[data-hero-core]')).toHaveAttribute(
      'data-hero-core',
      'static',
    );
    await page.locator('[data-hero-core]').tap();
    // GPU availability varies in headless CI. Either the interactive visual or
    // a static fallback is valid; the content and contact route must still work.
    await page.getByRole('button', { name: 'Открыть меню' }).click();
    await page
      .locator('#mobile-menu')
      .getByText('Этапы', { exact: true })
      .click();
    await expect(page.locator('#mobile-menu')).toHaveCount(0);
    await page
      .locator('header')
      .getByRole('button', { name: 'Связаться' })
      .click();
    await expect(page.locator('#lead-name')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(390);
  });
});
