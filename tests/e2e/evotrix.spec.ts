import { test, expect } from '@playwright/test';

const STORE_ROUTES = [
  '/',
  '/shop',
  '/products/vijayarts-geometric-crest-logo',
  '/products/grand-opening-flex-banner-pack',
  '/products/isometric-3d-tech-cube-pack',
  '/login',
  '/signup',
  '/privacy-policy',
  '/terms-and-conditions',
];

const VIEWPORTS = [
  { width: 320, height: 568 },
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
];

test('storefront routes load cleanly with single h1 and no page errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  for (const route of STORE_ROUTES) {
    const res = await page.goto(route);
    expect(res?.status(), `HTTP status for ${route}`).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
  }

  expect(errors).toEqual([]);
});

test('zero horizontal overflow across mobile, tablet, and desktop viewports', async ({ page }) => {
  for (const route of ['/', '/shop', '/products/vijayarts-geometric-crest-logo']) {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `Overflow on ${route} at ${vp.width}px`).toBe(false);
    }
  }
});

test('protected routes and download endpoint enforce authentication (no bypass)', async ({
  page,
  request,
}) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin\/login/);

  const downloadRes = await request.get('/api/orders/123e4567-e89b-12d3-a456-426614174000/download');
  expect([401, 503]).toContain(downloadRes.status());
});

test('product detail allows checking multiple formats including ZIP', async ({ page }) => {
  await page.goto('/products/vijayarts-geometric-crest-logo');
  await page.getByLabel(/CDR/i).check();
  await page.getByLabel(/ZIP/i).check();
  await expect(page.getByRole('button', { name: /Buy 3 Files/i })).toBeVisible();
});
