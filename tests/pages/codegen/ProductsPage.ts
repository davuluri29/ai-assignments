import type { Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly title: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  // The site builds this attribute from the product name: "Sauce Labs Backpack" -> "sauce-labs-backpack".
  addToCartButton(productName: string): Locator {
    const productId = productName.toLowerCase().replaceAll(' ', '-');
    return this.page.locator(`[data-test="add-to-cart-${productId}"]`);
  }

  async addToCart(productName: string): Promise<void> {
    await this.addToCartButton(productName).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
