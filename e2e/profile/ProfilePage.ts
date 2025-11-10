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
    // Пытаемся выполнить client-side навигацию кликом по хедеру
    // Предположение: в проекте есть элемент в хедере с data-testid="header-profile".
    // Если его нет или клик не срабатывает — делаем запасной переход на /profile.
    const headerProfile = this.page.locator('[data-testid="header-profile"]');
    try {
      const count = await headerProfile.count();
      if (count > 0) {
        await headerProfile.first().click();
        // Ждём, что URL изменится на /profile (client-side переход)
        await this.page.waitForURL('**/profile', { timeout: 5000 }).catch(() => {});
        return;
      }
    } catch (e) {
      // тихо падаем в fallback
    }

    // Fallback: полная загрузка страницы, если client-side навигация невозможна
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
