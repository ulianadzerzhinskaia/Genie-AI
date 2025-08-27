class LoginPage {
  elements = {
    usernameInput: () => cy.get('[data-test="username"]'),
    passwordInput: () => cy.get('[data-test="password"]'),
    loginButton: () => cy.get('[data-test="login-button"]'),
    errorMessage: () => cy.get(".error-message-container"),
  };

  enterUsername(username) {
    this.elements
      .usernameInput()
      .should("be.visible")
      .clear()
      .type(username)
      .should("have.value", username);
    return this;
  }

  enterPassword(password) {
    this.elements
      .passwordInput()
      .should("be.visible")
      .clear()
      .type(password)
      .should("have.value", password);
    return this;
  }

  clickLoginButton() {
    this.elements.loginButton().should("be.visible").click();
    return this;
  }

  verifyErrorMessage(expectedMessage) {
    this.elements
      .errorMessage()
      .should("be.visible")
      .and("contain.text", expectedMessage);
    return this;
  }
}
const loginPage = new LoginPage();
export default loginPage;
