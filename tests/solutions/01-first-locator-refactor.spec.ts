import { test, expect } from '@playwright/test';

test('adds the Mechanical Keyboard to the cart', async ({ page }) => {
  await page.goto('/shop-jr');

  const productCard = page
    .getByRole('article')
    .filter({ hasText: 'Mechanical Keyboard' });

  await productCard.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.getByTestId('cart-count')).toHaveText('1');
});
