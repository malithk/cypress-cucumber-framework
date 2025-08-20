import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps';
import PracticeFormPage from '../../pages/PracticeFormPage';

const practiceFormPage = new PracticeFormPage();
let testData;

Given('I navigate to the practice forms page', () => {
  practiceFormPage.visit();
});

Given('I read test data from CSV file {string}', (filePath) => {
  cy.readCSV(`cypress/fixtures/${filePath}`).then((data) => {
    testData = data;
  });
});

When('I fill the form with data from row {int}', (rowIndex) => {
  const formData = testData[rowIndex];
  practiceFormPage.fillFormWithData(formData);
});

When('I click the submit button', () => {
  practiceFormPage.clickSubmit();
});

When('I click the clear button', () => {
  practiceFormPage.clickClear();
});

Then('the form should be submitted successfully', () => {
  practiceFormPage.elements.successMessage().should('be.visible');
});

Then('the form should be cleared', () => {
  practiceFormPage.verifyFormCleared();
});

Then('all mandatory fields should be filled with valid data', () => {
  const formData = testData[0];
  
  practiceFormPage.elements.countryDropdown().should('have.value', formData.country);
  practiceFormPage.elements.titleDropdown().should('have.value', formData.title);
  practiceFormPage.elements.firstNameInput().should('have.value', formData.firstName);
  practiceFormPage.elements.lastNameInput().should('have.value', formData.lastName);
  practiceFormPage.elements.emailInput().should('have.value', formData.email);
});