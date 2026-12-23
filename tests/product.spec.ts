import { test, expect } from '../fixtures/testFixture';
import { testData } from '../utils/testData';

test.describe('Product details', () => {
  test.beforeEach(async ({ page }) => page.goto('https://www.demoblaze.com/'));

  test('@smoke @regression should open a product details page', async ({ homePage, productPage }) => {
    await homePage.openProduct(testData.products.phone);
    await expect(productPage.title).toHaveText(testData.products.phone);
    await expect(productPage.addToCartButton).toBeVisible();
  });
});