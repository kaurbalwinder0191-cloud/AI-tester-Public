const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const VALID_EMAIL = process.env.WINGIFY_EMAIL;
const VALID_PASSWORD = process.env.WINGIFY_PASSWORD;

test.describe('Wingify Login - Valid Scenarios', { tag: ['@login', '@valid'] }, () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      await testInfo.attach('failure-screenshot', {
        body: await page.screenshot({ fullPage: true }),
        contentType: 'image/png',
      });
    }
  });

  test('TC_VALID_01 - Login page UI renders all required elements', {
    tag: '@smoke',
    annotation: { type: 'feature', description: 'Login page UI' },
  }, async ({ page }) => {
    try {
      await test.step('Verify page URL and title', async () => {
        await expect(page).toHaveURL(/#\/login/);
        await expect(page).toHaveTitle('Login - Wingify');
      });
      await test.step('Verify login form elements', async () => {
        await loginPage.verifyLoginFormUI();
      });
    } catch (error) {
      throw new Error(`TC_VALID_01 failed: ${error.message}`, { cause: error });
    }
  });

  test('TC_VALID_02 - Input fields accept and retain entered values', {
    annotation: { type: 'feature', description: 'Login form input' },
  }, async () => {
    try {
      await test.step('Enter email and password', async () => {
        await loginPage.enterEmail('qa.automation@example.com');
        await loginPage.enterPassword('Secret@123');
      });
      await test.step('Verify values retained and password masked', async () => {
        await expect(loginPage.emailInput).toHaveValue('qa.automation@example.com');
        await expect(loginPage.passwordInput).toHaveValue('Secret@123');
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
      });
    } catch (error) {
      throw new Error(`TC_VALID_02 failed: ${error.message}`, { cause: error });
    }
  });

  test('TC_VALID_03 - Remember me checkbox toggles on and off', {
    annotation: { type: 'feature', description: 'Remember me' },
  }, async () => {
    try {
      await test.step('Check Remember me', async () => {
        await loginPage.setRememberMe(true);
      });
      await test.step('Uncheck Remember me', async () => {
        await loginPage.setRememberMe(false);
      });
    } catch (error) {
      throw new Error(`TC_VALID_03 failed: ${error.message}`, { cause: error });
    }
  });

  test('TC_VALID_04 - Successful login with valid credentials and Remember me', {
    tag: '@smoke',
    annotation: { type: 'requirement', description: 'Requires WINGIFY_EMAIL and WINGIFY_PASSWORD environment variables' },
  }, async ({ page }) => {
    test.skip(!VALID_EMAIL || !VALID_PASSWORD, 'Insufficient information to determine: WINGIFY_EMAIL / WINGIFY_PASSWORD not provided');
    try {
      const response = await test.step('Submit valid credentials', async () => {
        return loginPage.login(VALID_EMAIL, VALID_PASSWORD, true);
      });
      await test.step('Verify authentication succeeded', async () => {
        expect(response.status()).toBe(200);
        await expect(page).not.toHaveURL(/#\/login/);
        await expect(loginPage.errorNotification).toBeHidden();
      });
    } catch (error) {
      throw new Error(`TC_VALID_04 failed: ${error.message}`, { cause: error });
    }
  });
});
