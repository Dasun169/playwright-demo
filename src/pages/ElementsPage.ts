import { Locator, Page, expect } from '@playwright/test';

export class ElementsPage {
  readonly page: Page;
  readonly elementPageHeading: Locator;
  readonly textBoxBtn: Locator;
  readonly textBoxContainerHeading: Locator;

  // Form elements
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly currentAddressInput: Locator;
  readonly permanentAddressInput: Locator;
  readonly submitBtn: Locator;

  // Output elements
  readonly outputName: Locator;
  readonly outputEmail: Locator;
  readonly outputCurrentAddress: Locator;
  readonly outputPermanentAddress: Locator;

  constructor(page: Page) {
    this.page = page;
    this.elementPageHeading = page.locator('//div[contains(text(), "Please select an item from left to start practice")]');
    this.textBoxBtn = page.locator('//span[@class="text" and contains(text(), "Text Box")]');
    this.textBoxContainerHeading = page.locator('//h1[@class="text-center" and contains(text(), "Text Box")]');
    
    // Form elements
    this.fullNameInput = page.locator('//input[@id="userName"]');
    this.emailInput = page.locator('//input[@id="userEmail"]');
    this.currentAddressInput = page.locator('//textarea[@id="currentAddress"]');
    this.permanentAddressInput = page.locator('//textarea[@id="permanentAddress"]');
    this.submitBtn = page.locator('//button[@id="submit"]');

    // Output elements
    this.outputName = page.locator('//p[@id="name"]');
    this.outputEmail = page.locator('//p[@id="email"]');
    this.outputCurrentAddress = page.locator('//p[@id="currentAddress"]');
    this.outputPermanentAddress = page.locator('//p[@id="permanentAddress"]');
  }

  /**
   * Validates that the element page heading is visible
   */
  async validateElementPageHeading() {
    await expect(this.elementPageHeading).toBeVisible();
  }

  /**
   * Click the TextBox and verify the heading
   */
  async clickTextBoxButton() {
    await expect(this.textBoxBtn).toBeVisible();
    await this.textBoxBtn.click();
    await expect(this.textBoxContainerHeading).toBeVisible();
  }

  /**
   * Fills the form with the provided values
   * @param fullName User's full name
   * @param email User's email address
   * @param currentAddress User's current address
   * @param permanentAddress User's permanent address
   */
  async fillForm(fullName: string, email: string, currentAddress: string, permanentAddress: string) {
    await expect(this.fullNameInput).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.currentAddressInput).toBeVisible();
    await expect(this.permanentAddressInput).toBeVisible();
    await expect(this.submitBtn).toBeVisible();

    await this.fullNameInput.fill(fullName);
    await this.emailInput.fill(email);
    await this.currentAddressInput.fill(currentAddress);
    await this.permanentAddressInput.fill(permanentAddress);
    await this.submitBtn.click();
  }

  /**
   * Verifies the output values in the form
   * @param fullName User's expected full name
   * @param email User's expected email address
   * @param currentAddress User's expected current address
   * @param permanentAddress User's expected permanent address
   */
  async verifyFormOutput(fullName: string, email: string, currentAddress: string, permanentAddress: string) {
    await expect(this.outputName).toContainText(fullName);
    await expect(this.outputEmail).toContainText(email);
    await expect(this.outputCurrentAddress).toContainText(currentAddress);
    await expect(this.outputPermanentAddress).toContainText(permanentAddress);
  }
}