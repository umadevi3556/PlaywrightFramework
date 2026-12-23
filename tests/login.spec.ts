import { test, expect } from '../fixtures/testFixture';
import { acceptNextDialog } from '../utils/helpers';
import { testData } from '../utils/testData';

test.describe('Login', () => {
  test('@regression should show an alert for invalid credentials', async ({ page, homePage, loginPage }) => {
   // await page.goto('/');
       await page.goto('https://www.demoblaze.com/');

    await homePage.openLogin();

    const dialogMessage = acceptNextDialog(page);
    await loginPage.login(testData.invalidUser.username, testData.invalidUser.password);

    await expect(await dialogMessage).toMatch(/wrong password|user does not exist/i);
  });
});