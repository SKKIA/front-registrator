import { Page, Locator } from '@playwright/test';

export default class ProfilePage {
  readonly page: Page;
  readonly loginText: Locator;
  readonly changePasswordButton: Locator;
  readonly logoutButton: Locator;
  readonly payLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginText = page.locator('[data-testid="profile-login"]');
    this.changePasswordButton = page.locator('[data-testid="profile-change-password"]');
    this.logoutButton = page.locator('[data-testid="profile-logout"]');
    this.payLink = page.locator('[data-testid="profile-pay"]');
  }

  async goto() {
    await this.page.goto('/profile');
  }

  async getLoginText() {
    await this.loginText.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    return await this.loginText.textContent();
  }

  async clickChangePassword() {
    await this.changePasswordButton.click();
  }

  async clickLogout() {
    await this.logoutButton.click();
  }

}
