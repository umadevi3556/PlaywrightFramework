import type { Locator, Page } from '@playwright/test';

export class OrderPage {
  readonly name: Locator;
  readonly country: Locator;
  readonly city: Locator;
  readonly card: Locator;
  readonly month: Locator;
  readonly year: Locator;
  readonly purchaseButton: Locator;

  constructor(private readonly page: Page) {
    this.name = page.locator('#name');
    this.country = page.locator('#country');
    this.city = page.locator('#city');
    this.card = page.locator('#card');
    this.month = page.locator('#month');
    this.year = page.locator('#year');
    this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
  }

  async fillOrder(details: {
    name: string; country: string; city: string;
    card: string; month: string; year: string;
  }): Promise<void> {
    await this.name.fill(details.name);
    await this.country.fill(details.country);
    await this.city.fill(details.city);
    await this.card.fill(details.card);
    await this.month.fill(details.month);
    await this.year.fill(details.year);
  }

  async purchase(): Promise<void> {
    await this.purchaseButton.click();
  }
}