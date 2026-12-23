import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly loginLink: Locator;
  readonly signupLink: Locator;
  readonly cartLink: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly phonesCategory: Locator;
  readonly laptopsCategory: Locator;
  readonly monitorsCategory: Locator;

  constructor(page: Page) {
    super(page);
    this.loginLink = page.locator('#login2');
    this.signupLink = page.locator('#signin2');
    this.cartLink = page.locator('#cartur');
    this.productCards = page.locator('#tbodyid .card');
    this.productNames = page.locator('#tbodyid .card-title a');
    this.phonesCategory = page.getByRole('link', { name: 'Phones', exact: true });
    this.laptopsCategory = page.getByRole('link', { name: 'Laptops', exact: true });
    this.monitorsCategory = page.getByRole('link', { name: 'Monitors', exact: true });
  }

  async openLogin(): Promise<void> {
    await this.loginLink.click();
  }

  async openSignup(): Promise<void> {
    await this.signupLink.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async productCount(): Promise<number> {
    return this.productCards.count();
  }

  async productNamesList(): Promise<string[]> {
    return this.productNames.allInnerTexts();
  }

  async selectCategory(category: 'Phones' | 'Laptops' | 'Monitors'): Promise<void> {
    const links = {
      Phones: this.phonesCategory,
      Laptops: this.laptopsCategory,
      Monitors: this.monitorsCategory
    };
    await links[category].click();
    await this.page.locator('#tbodyid .card').first().waitFor({ state: 'visible' });
  }

  async openProduct(name: string): Promise<void> {
    await this.page.locator('#tbodyid .card-title a', { hasText: name }).click();
  }
}