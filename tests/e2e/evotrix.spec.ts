import { test, expect } from '@playwright/test';

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/services',
  '/services/web-development',
  '/services/ecommerce-development',
  '/services/ui-ux-design',
  '/services/branding-and-graphic-design',
  '/services/digital-solutions',
  '/services/automation',
  '/portfolio',
  '/portfolio/vijayarts-digital-showcase',
  '/process',
  '/contact',
  '/get-a-quote',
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

test('all public routes load cleanly with single h1 and no page errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  for (const route of PUBLIC_ROUTES) {
    const res = await page.goto(route);
    expect(res?.status(), `HTTP status for ${route}`).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
  }

  expect(errors).toEqual([]);
});

test('zero horizontal overflow across mobile, tablet, and desktop viewports', async ({ page }) => {
  for (const route of ['/', '/services', '/get-a-quote']) {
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

test('admin route redirects unauthenticated users to login', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin\/login/);
});

test('health endpoint and PWA manifest return valid JSON', async ({ request }) => {
  const health = await request.get('/api/health');
  expect(health.status()).toBe(200);
  expect((await health.json()).ok).toBe(true);

  const manifest = await request.get('/manifest.webmanifest');
  expect(manifest.status()).toBe(200);
  expect((await manifest.json()).short_name).toBe('EVOTRIX');
});

test('enquiry form shows validation errors when submitted empty', async ({ page }) => {
  await page.goto('/get-a-quote');
  await page.getByRole('button', { name: /request quotation/i }).click();
  await expect(page.getByText(/please enter your full name/i)).toBeVisible();
});
