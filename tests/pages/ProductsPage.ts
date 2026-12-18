import type { Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly title: Locator;
  readonly productCards: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.productCards = page.locator('[data-test="inventory-item"]');
    // The link's accessible name changes with the cart ("Cart, empty", "Cart, 1 items").
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  addToCartButton(productName: string): Locator {
    return this.productCards
      .filter({ has: this.page.getByText(productName, { exact: true }) })
      .getByRole('button', { name: 'Add to cart' });
  }

  async addToCart(productName: string): Promise<void> {
    await this.addToCartButton(productName).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
