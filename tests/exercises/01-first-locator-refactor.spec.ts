import { test, expect } from '@playwright/test';

// TASK: Fix the brittle CSS selector, remove waitForTimeout and use a web-first assertion
test('adds the Mechanical Keyboard to the cart', async ({ page }) => {
  await page.goto('/shop-jr');
  await page.waitForTimeout(1500);

  await page.locator('article:nth-child(2) button').click();
  await page.waitForTimeout(1500);

  const badge = await page.locator('#cart-count').textContent();
  expect(badge?.trim()).toBe('1');
});
