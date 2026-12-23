import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly rows: Locator;
  readonly total: Locator;
  readonly placeOrderButton: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.locator('#tbodyid tr');
    this.total = page.locator('#totalp');
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
  }

  async itemCount(): Promise<number> {
    return this.rows.count();
  }

  async totalAmount(): Promise<string> {
    return (await this.total.innerText()).trim();
  }

  async removeItem(index = 0): Promise<void> {
    await this.rows.nth(index).getByRole('link', { name: 'Delete' }).click();
  }

  async startOrder(): Promise<void> {
    await this.placeOrderButton.click();
  }
}