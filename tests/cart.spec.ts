import { test, expect } from '../fixtures/testFixture';
import { acceptNextDialog } from '../utils/helpers';
import { testData } from '../utils/testData';

test.describe('Shopping cart', () => {
  test('@regression should add a product to the cart', async ({ page, homePage, productPage, cartPage }) => {
  //  await page.goto('/');
      await page.goto('https://www.demoblaze.com/');

    await homePage.openProduct(testData.products.phone);

    const dialogMessage = acceptNextDialog(page);
    await productPage.addToCart();
    await expect(await dialogMessage).toMatch(/Product added/i);

    await homePage.openCart();
    await expect.poll(() => cartPage.itemCount()).toBeGreaterThan(0);
  });
});