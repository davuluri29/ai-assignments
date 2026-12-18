import { test, expect } from '@playwright/test';
import { CartPage } from './pages/codegen/CartPage';
import { CheckoutCompletePage } from './pages/codegen/CheckoutCompletePage';
import { CheckoutInformationPage } from './pages/codegen/CheckoutInformationPage';
import { CheckoutOverviewPage } from './pages/codegen/CheckoutOverviewPage';
import { LoginPage } from './pages/codegen/LoginPage';
import { ProductsPage } from './pages/codegen/ProductsPage';

const PRODUCT = 'Sauce Labs Backpack';

test('a customer can buy one product', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutInformationPage = new CheckoutInformationPage(page);
  const checkoutOverviewPage = new CheckoutOverviewPage(page);
  const checkoutCompletePage = new CheckoutCompletePage(page);

  await test.step('1. Open the application', async () => {
    await loginPage.goto();
  });

  await test.step('2. Log in and see the Products page', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(productsPage.title).toHaveText('Products');
  });

  await test.step('3. Add the product to the cart', async () => {
    await productsPage.addToCart(PRODUCT);
    await expect(productsPage.cartBadge).toHaveText('1');
  });

  await test.step('4. Open the cart and see the product', async () => {
    await productsPage.openCart();
    // The product name also appears on the Products page, so confirm the page first.
    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.productName).toHaveText(PRODUCT);
  });

  await test.step('5. Start the checkout', async () => {
    await cartPage.startCheckout();
  });

  await test.step('6. Enter the customer information and continue', async () => {
    await checkoutInformationPage.submitInformation('Test', 'User', '12345');
  });

  await test.step('7. See the product on the overview page and finish the order', async () => {
    await expect(page).toHaveURL('/checkout-step-two.html');
    await expect(checkoutOverviewPage.productName).toHaveText(PRODUCT);
    await checkoutOverviewPage.finishOrder();
  });

  await test.step('8. See the order confirmation message', async () => {
    await expect(checkoutCompletePage.confirmationMessage).toBeVisible();
    await expect(checkoutCompletePage.confirmationMessage).toHaveText('Thank you for your order!');
  });
});
