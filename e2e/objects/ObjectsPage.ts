import { Page, Locator } from '@playwright/test';

export default class ObjectsPage {
  readonly page: Page;
  readonly root: Locator;
  readonly title: Locator;
  readonly select: Locator;
  readonly deviceParameters: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.locator('[data-testid="objects-page"]');
    this.title = page.locator('[data-testid="objects-title"]');
    this.select = page.locator('[data-testid="object-select"]');
    this.deviceParameters = page.locator('[data-testid="device-parameters"]');
  }

  async goto() {
    await this.page.goto('/objects');
  }

  async waitForLoaded() {
    await this.root.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  }

  async getTitleText() {
    return await this.title.textContent();
  }

  async isDeviceParametersVisible() {
    return await this.deviceParameters.isVisible().catch(() => false);
  }

  async selectObjectByIndex(index: number) {
    const options = this.select.locator('option');
    const option = options.nth(index);
    await option.click();
  }
}
