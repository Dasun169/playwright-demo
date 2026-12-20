import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ElementsPage } from '../pages/ElementsPage';
import { formData } from '../test-data/data';

test('Submit the form and verify the output', {tag: '@smoke'}, async ({ page }) => {
    // Navigate to the demoqa website and click the Elements button
    const homePage = new HomePage(page);
    await homePage.navigateToHomePage();
    await homePage.clickElementsButton();

    // Validate the element page heading and click the Text Box button
    const elementsPage = new ElementsPage(page);
    await elementsPage.validateElementPageHeading();
    await elementsPage.clickTextBoxButton();

    // Fill the form with the provided values
    await elementsPage.fillForm(
        formData.fullName, 
        formData.email, 
        formData.currentAddress, 
        formData.permanentAddress
    );

    // Verify the output values
    await elementsPage.verifyFormOutput(
        formData.fullName, 
        formData.email, 
        formData.currentAddress, 
        formData.permanentAddress
    );
});

// test('Submit the form and verify the output', async ({ page }) => {
//   // Navigate to the demoqa website
//   await page.goto('');

//   // Verify the hero element visibility
//   const heroElement = page.locator('//img[@class="banner-image"]');
//   await expect(heroElement).toBeVisible();

//   // Click the element button
//   const elementsBtn =  page.locator('//h5[text()="Elements"]/parent::div');
//   await expect(elementsBtn).toBeVisible();
//   await elementsBtn.click();

//   // Validate element page heading
//   const elementPageHeading = page.locator('//div[contains(text(), "Please select an item from left to start practice")]');
//   await expect(elementPageHeading).toBeVisible();

//   // Validate form area
//   const textBoxBtn = page.locator('//span[@class="text" and contains(text(), "Text Box")]');
//   await expect(textBoxBtn).toBeVisible();
//   await textBoxBtn.click();

//   const textBoxContainerHeading = page.locator('//h1[@class="text-center" and contains(text(), "Text Box")]');
//   await expect(textBoxContainerHeading).toBeVisible();

//   const fullNameInput = page.locator('//input[@id="userName"]');
//   const emailInput = page.locator('//input[@id="userEmail"]');
//   const currentAddressInput = page.locator('//textarea[@id="currentAddress"]');
//   const permanentAddressInput = page.locator('//textarea[@id="permanentAddress"]');
//   const submitBtn = page.locator('//button[@id="submit"]');

//   await expect(fullNameInput).toBeVisible();
//   await expect(emailInput).toBeVisible();
//   await expect(currentAddressInput).toBeVisible();
//   await expect(permanentAddressInput).toBeVisible();
//   await expect(submitBtn).toBeVisible();
  
//   await fullNameInput.fill('John Doe');
//   await emailInput.fill('john.doe@example.com');
//   await currentAddressInput.fill('123 Main St');
//   await permanentAddressInput.fill('456 Oak Ave');
//   await submitBtn.click();

//   // Verify the given inputs after submission
//   const outputName = page.locator('//p[@id="name"]');
//   const outputEmail = page.locator('//p[@id="email"]');
//   const outputCurrentAddress = page.locator('//p[@id="currentAddress"]');
//   const outputPermanentAddress = page.locator('//p[@id="permanentAddress"]');

//   await expect(outputName).toContainText('John Doe');
//   await expect(outputEmail).toContainText('john.doe@example.com');
//   await expect(outputCurrentAddress).toContainText('123 Main St');
//   await expect(outputPermanentAddress).toContainText('456 Oak Ave');
// });

test('Add a record and verify it in the table', async ({ page }) => {
  // Navigate to the demoqa website
  await page.goto('');

  // Verify the hero element visibility
  const heroElement = page.locator('//img[@class="banner-image"]');
  await expect(heroElement).toBeVisible();

  // Click the element button
  const elementsBtn =  page.locator('//h5[text()="Elements"]/parent::div');
  await expect(elementsBtn).toBeVisible();
  await elementsBtn.click();

  // Validate element page heading
  const elementPageHeading = page.locator('//div[contains(text(), "Please select an item from left to start practice")]');
  await expect(elementPageHeading).toBeVisible();

  // Validate table area
  const webTablesBtn = page.locator('//span[@class="text" and contains(text(), "Web Tables")]');
  await expect(webTablesBtn).toBeVisible();
  await webTablesBtn.click();

  const webTablesContainerHeading = page.locator('//h1[@class="text-center" and contains(text(), "Web Tables")]');
  await expect(webTablesContainerHeading).toBeVisible();

  const addButton = page.locator('//button[@id="addNewRecordButton"]');
  await expect(addButton).toBeVisible();
  await addButton.click();

  // Input fields locators
  const firstNameInput = page.locator('//input[@id="firstName"]');
  const lastNameInput = page.locator('//input[@id="lastName"]');
  const emailInput = page.locator('//input[@id="userEmail"]');
  const ageInput = page.locator('//input[@id="age"]');
  const salaryInput = page.locator('//input[@id="salary"]');
  const departmentInput = page.locator('//input[@id="department"]');

  // Values to fill in the input fields
  const firstNameValue = 'John';
  const lastNameValue = 'Doe';
  const emailValue = 'john.doe@example.com';
  const ageValue = '30';
  const salaryValue = '50000';
  const departmentValue = 'Engineering';

  // Fill the input fields
  await expect(firstNameInput).toBeVisible();
  await firstNameInput.fill(firstNameValue);
  await expect(lastNameInput).toBeVisible();
  await lastNameInput.fill(lastNameValue);
  await expect(emailInput).toBeVisible();
  await emailInput.fill(emailValue);
  await expect(ageInput).toBeVisible();
  await ageInput.fill(ageValue);
  await expect(salaryInput).toBeVisible();
  await salaryInput.fill(salaryValue);
  await expect(departmentInput).toBeVisible();
  await departmentInput.fill(departmentValue);

  const submitBtn = page.locator('//button[@id="submit"]');
  await expect(submitBtn).toBeVisible();
  await submitBtn.click();

  const recordCount = await page.locator(`//table//tbody//tr`).count();
  const addedTableRowRecord = page.locator(`(//table//tbody//tr)[${recordCount}]`);
  await expect(addedTableRowRecord).toBeVisible();

  // Verify the added record values in the table
  const addedFirstName = addedTableRowRecord.locator(`//td[1]`);
  const addedLastName = addedTableRowRecord.locator(`//td[2]`);
  const addedAge = addedTableRowRecord.locator(`//td[3]`);
  const addedEmail = addedTableRowRecord.locator(`//td[4]`);
  const addedSalary = addedTableRowRecord.locator(`//td[5]`);
  const addedDepartment = addedTableRowRecord.locator(`//td[6]`);

  await expect(addedFirstName).toContainText(firstNameValue);
  await expect(addedLastName).toContainText(lastNameValue);
  await expect(addedEmail).toContainText(emailValue);
  await expect(addedAge).toContainText(ageValue);
  await expect(addedSalary).toContainText(salaryValue);
  await expect(addedDepartment).toContainText(departmentValue);
});