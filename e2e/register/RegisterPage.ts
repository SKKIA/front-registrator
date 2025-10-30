import { Page, Locator } from '@playwright/test';

export default class RegisterPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordRepeatInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;
  readonly toLoginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.passwordRepeatInput = page.locator('[data-testid="password-repeat-input"]');
    this.submitButton = page.locator('[data-testid="submit-button"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
    this.toLoginLink = page.locator('[data-testid="to-login-link"]');
  }

  async goto() {
    await this.page.goto('/register');
  }

  async register(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);

    await this.submitButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  isRegistered() {
    return this.page.url().includes('/login');
  }

}
