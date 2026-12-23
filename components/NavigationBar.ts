import type { Locator, Page } from '@playwright/test';

export class NavigationBar {
  readonly home: Locator;
  readonly cart: Locator;
  readonly login: Locator;
  readonly signup: Locator;

  constructor(page: Page) {
    this.home = page.getByRole('link', { name: 'Home' });
    this.cart = page.locator('#cartur');
    this.login = page.locator('#login2');
    this.signup = page.locator('#signin2');
  }
}