import { test, expect } from '@playwright/test';

const PRODUCT = 'Sauce Labs Backpack';

test('a customer can buy one product', async ({ page }) => {
  await test.step('1. Open the application', async () => {
    await page.goto('/');
  });

  await test.step('2. Log in and see the Products page', async () => {
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  await test.step('3. Add the product to the cart', async () => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });

  await test.step('4. Open the cart and see the product', async () => {
    await page.locator('[data-test="shopping-cart-link"]').click();
    // The product name also appears on the Products page, so confirm the page first.
    await expect(page).toHaveURL('/cart.html');
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(PRODUCT);
  });

  await test.step('5. Start the checkout', async () => {
    await page.locator('[data-test="checkout"]').click();
  });

  await test.step('6. Enter the customer information and continue', async () => {
    await page.locator('[data-test="firstName"]').fill('Test');
    await page.locator('[data-test="lastName"]').fill('User');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
  });

  await test.step('7. See the product on the overview page and finish the order', async () => {
    await expect(page).toHaveURL('/checkout-step-two.html');
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(PRODUCT);
    await page.locator('[data-test="finish"]').click();
  });

  await test.step('8. See the order confirmation message', async () => {
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });
});
