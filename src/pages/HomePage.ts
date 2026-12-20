import { Locator, Page, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly heroElement: Locator;
  readonly elementsBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heroElement = page.locator('//img[@class="banner-image"]');
    this.elementsBtn = page.locator('//h5[text()="Elements"]/parent::div');
  }

  async navigateToHomePage() {
    await this.page.goto('');
    await expect(this.heroElement).toBeVisible();
  }

  async clickElementsButton() {
    await expect(this.elementsBtn).toBeVisible();
    await this.elementsBtn.click();
  }
}