import { test, expect } from '../fixtures/testFixture';

test.describe('DemoBlaze home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.demoblaze.com/');
  });

  test('@smoke @regression should load the home page', async ({ page }) => {
    await expect(page).toHaveTitle(/STORE/i);
    await expect(page.locator('#navbarExample')).toBeVisible();
    await expect(page.locator('#tbodyid')).toBeVisible();
  });

  test('@smoke should display product cards', async ({ homePage }) => {
    await expect.poll(() => homePage.productCount()).toBeGreaterThan(0);
  });

  test('@regression should filter products by Phones category', async ({ homePage }) => {
    await homePage.selectCategory('Phones');
    await expect(homePage.productCards.first()).toBeVisible();
  });
});