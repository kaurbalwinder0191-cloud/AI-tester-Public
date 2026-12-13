const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const ERROR_TEXT = 'Your email, password, IP address or location did not match';

const invalidCredentials = [
  { id: 'TC_INVALID_01', title: 'Unregistered email and wrong password', email: 'invalid.user@example.com', password: 'WrongPass@123' },
  { id: 'TC_INVALID_02', title: 'Empty email and empty password', email: '', password: '' },
  { id: 'TC_INVALID_03', title: 'Valid format email and empty password', email: 'invalid.user@example.com', password: '' },
  { id: 'TC_INVALID_04', title: 'Empty email and non-empty password', email: '', password: 'WrongPass@123' },
  { id: 'TC_INVALID_05', title: 'Email with leading and trailing spaces', email: '  invalid.user@example.com  ', password: 'WrongPass@123' },
  { id: 'TC_INVALID_06', title: 'SQL injection payload in credentials', email: "' OR '1'='1@example.com", password: "' OR '1'='1" },
];

test.describe('Wingify Login - Invalid Scenarios', { tag: ['@login', '@invalid'] }, () => {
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

  for (const data of invalidCredentials) {
    test(`${data.id} - ${data.title}`, {
      tag: '@negative',
      annotation: { type: 'feature', description: 'Invalid login error handling' },
    }, async ({ page }) => {
      try {
        const response = await test.step('Submit invalid credentials', async () => {
          return loginPage.login(data.email, data.password);
        });
        await test.step('Verify authentication rejected', async () => {
          expect(response.status()).toBe(401);
          await expect(page).toHaveURL(/#\/login/);
        });
        await test.step('Verify error message displayed', async () => {
          await expect(loginPage.errorNotification).toBeVisible();
          expect(await loginPage.getErrorMessage()).toBe(ERROR_TEXT);
        });
      } catch (error) {
        throw new Error(`${data.id} failed: ${error.message}`, { cause: error });
      }
    });
  }

  test('TC_INVALID_07 - Password field masks entered characters', {
    annotation: { type: 'feature', description: 'Password masking' },
  }, async () => {
    try {
      await loginPage.enterPassword('WrongPass@123');
      await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    } catch (error) {
      throw new Error(`TC_INVALID_07 failed: ${error.message}`, { cause: error });
    }
  });
});
