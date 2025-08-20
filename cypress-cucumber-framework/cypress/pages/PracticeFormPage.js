class PracticeFormPage {
  elements = {
    countryDropdown: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[1]/select'),
    titleDropdown: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[2]/select'),
    firstNameInput: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[3]/div[1]/input'),
    lastNameInput: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[3]/div[2]/input'),
    dobInput: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[4]/div[1]/div/input'),
    dojInput: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[5]/input'),
    emailInput: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[6]/input'),
    phoneCodeDropdown: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[7]/div/div[1]/select'),
    phoneNumberInput: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[7]/div/div[2]/input'),
    emailRadio: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[8]/div/div[1]/input'),
    phoneRadio: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[8]/div/div[2]/input'),
    clearButton: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[9]/button[1]'),
    submitButton: () => cy.xpath('//*[@id="root"]/div[2]/div/div/form/div[9]/button[2]'),
    successMessage: () => cy.contains('Form submitted successfully')
  };

  visit() {
    cy.visit('/practice-forms');
  }

  selectCountry(country) {
    this.elements.countryDropdown().select(country);
  }

  selectTitle(title) {
    this.elements.titleDropdown().select(title);
  }

  enterFirstName(firstName) {
    this.elements.firstNameInput().type(firstName);
  }

  enterLastName(lastName) {
    this.elements.lastNameInput().type(lastName);
  }

  enterDateOfBirth(dob) {
    this.elements.dobInput().type(dob);
  }

  enterDateOfJoining(doj) {
    this.elements.dojInput().type(doj);
  }

  enterEmail(email) {
    this.elements.emailInput().type(email);
  }

  selectPhoneCode(code) {
    this.elements.phoneCodeDropdown().select(code);
  }

  enterPhoneNumber(phone) {
    this.elements.phoneNumberInput().type(phone);
  }

  selectPreferredContact(method) {
    if (method.toLowerCase() === 'email') {
      this.elements.emailRadio().check();
    } else {
      this.elements.phoneRadio().check();
    }
  }

  clickClear() {
    this.elements.clearButton().click();
  }

  clickSubmit() {
    this.elements.submitButton().click();
  }

  fillFormWithData(formData) {
    this.selectCountry(formData.country);
    this.selectTitle(formData.title);
    this.enterFirstName(formData.firstName);
    this.enterLastName(formData.lastName);
    this.enterDateOfBirth(formData.dob);
    this.enterDateOfJoining(formData.doj);
    this.enterEmail(formData.email);
    this.selectPhoneCode(formData.phoneCode);
    this.enterPhoneNumber(formData.phoneNumber);
    this.selectPreferredContact(formData.preferredContact);
  }

  verifyFormCleared() {
    this.elements.firstNameInput().should('be.empty');
    this.elements.lastNameInput().should('be.empty');
    this.elements.emailInput().should('be.empty');
  }
}

export default PracticeFormPage;