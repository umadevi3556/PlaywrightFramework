import type { Locator, Page } from '@playwright/test';

export class SignupPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.username = page.locator('#sign-username');
    this.password = page.locator('#sign-password');
    this.submitButton = page.locator('#signInModal button[onclick="register()"]');
  }

  async signup(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submitButton.click();
  }
}