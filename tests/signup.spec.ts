import { test, expect } from '../fixtures/testFixture';
import { acceptNextDialog, uniqueUsername } from '../utils/helpers';

test.describe('Signup', () => {
  test('@regression should attempt signup with a unique username', async ({ page, homePage, signupPage }) => {
  //  await page.goto('/');
      await page.goto('https://www.demoblaze.com/');

    await homePage.openSignup();

    const dialogMessage = acceptNextDialog(page);
    await signupPage.signup(uniqueUsername(), `Pw_${Date.now()}!`);

    await expect(await dialogMessage).toMatch(/sign up successful/i);
  });
});