const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.path = '/#/login';
    this.emailInput = page.locator('#login-username');
    this.passwordInput = page.locator('#login-password');
    this.rememberMeCheckbox = page.locator('#checkbox-remember');
    this.rememberMeLabel = page.locator('label.checkbox-radio-label[for="checkbox-remember"]');
    this.signInButton = page.locator('#js-login-btn');
    this.forgotPasswordButton = page.getByRole('button', { name: 'Forgot Password?', exact: true });
    this.errorNotification = page.locator('#js-notification-box');
    this.errorMessage = page.locator('#js-notification-box-msg');
  }

  async execute(action, fn) {
    try {
      return await fn();
    } catch (error) {
      throw new Error(`LoginPage.${action} failed: ${error.message}`, { cause: error });
    }
  }

  async open() {
    return this.execute('open', async () => {
      await this.page.goto(this.path, { waitUntil: 'domcontentloaded' });
      await expect(this.page).toHaveTitle('Login - Wingify');
      await expect(this.emailInput).toBeVisible();
    });
  }

  async enterEmail(email) {
    return this.execute('enterEmail', () => this.emailInput.fill(email));
  }

  async enterPassword(password) {
    return this.execute('enterPassword', () => this.passwordInput.fill(password));
  }

  async setRememberMe(checked) {
    return this.execute('setRememberMe', async () => {
      if ((await this.rememberMeCheckbox.isChecked()) !== checked) {
        await this.rememberMeLabel.click();
      }
      await expect(this.rememberMeCheckbox).toBeChecked({ checked });
    });
  }

  async clickSignIn() {
    return this.execute('clickSignIn', () => this.signInButton.click());
  }

  async login(email, password, rememberMe = false) {
    return this.execute('login', async () => {
      await this.enterEmail(email);
      await this.enterPassword(password);
      await this.setRememberMe(rememberMe);
      const response = this.page.waitForResponse(
        (res) => res.url() === 'https://app.wingify.com/login' && res.request().method() === 'POST',
      );
      await this.clickSignIn();
      return response;
    });
  }

  async getErrorMessage() {
    return this.execute('getErrorMessage', async () => {
      await expect(this.errorMessage).toBeVisible();
      return (await this.errorMessage.innerText()).trim();
    });
  }

  async verifyLoginFormUI() {
    return this.execute('verifyLoginFormUI', async () => {
      await expect(this.emailInput).toBeVisible();
      await expect(this.emailInput).toBeEditable();
      await expect(this.emailInput).toHaveAttribute('type', 'email');
      await expect(this.emailInput).toHaveAttribute('placeholder', 'Enter email ID');
      await expect(this.passwordInput).toBeVisible();
      await expect(this.passwordInput).toBeEditable();
      await expect(this.passwordInput).toHaveAttribute('type', 'password');
      await expect(this.passwordInput).toHaveAttribute('placeholder', 'Enter password');
      await expect(this.rememberMeLabel).toHaveText('Remember me');
      await expect(this.rememberMeCheckbox).not.toBeChecked();
      await expect(this.signInButton).toBeVisible();
      await expect(this.signInButton).toBeEnabled();
      await expect(this.signInButton).toHaveText('Sign in');
      await expect(this.forgotPasswordButton).toBeVisible();
      await expect(this.errorNotification).toBeHidden();
    });
  }
}

module.exports = { LoginPage };
