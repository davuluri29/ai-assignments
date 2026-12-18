import type { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly confirmationMessage: Locator;

  constructor(private readonly page: Page) {
    this.confirmationMessage = page.locator('[data-test="complete-header"]');
  }
}
