import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly productName: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async startCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
