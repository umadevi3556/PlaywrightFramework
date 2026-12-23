import { test, expect } from '../fixtures/testFixture';
import { acceptNextDialog } from '../utils/helpers';
import { testData } from '../utils/testData';

test.describe('Order placement', () => {
  test('@regression should complete a demo purchase', async ({ page, homePage, productPage, cartPage, orderPage }) => {
   // await page.goto('/');
       await page.goto('https://www.demoblaze.com/');

    await homePage.openProduct(testData.products.phone);

    const addDialog = acceptNextDialog(page);
    await productPage.addToCart();
    await expect(await addDialog).toMatch(/Product added/i);

    await homePage.openCart();
    await expect.poll(() => cartPage.itemCount()).toBeGreaterThan(0);
    await cartPage.startOrder();

    await orderPage.fillOrder(testData.order);

    const confirmationDialog = acceptNextDialog(page);
    await orderPage.purchase();
    await expect(await confirmationDialog).toMatch(/Id:|Amount:/i);
  });
});