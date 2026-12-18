import type { Locator, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly productName: Locator;
  readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}
