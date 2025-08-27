import loginPage from "../../support/page-objects/LoginPage";
import dashboardPage from "../../support/page-objects/DashboardPage";

describe("User Login and Dashboard Access", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com");
  });

  it("should login with valid credentials", () => {
    loginPage
      .enterUsername("standard_user")
      .enterPassword("secret_sauce")
      .clickLoginButton();

    dashboardPage.verifyProductsVisible();
  });

  it("should show error message for invalid credentials", () => {
    loginPage
      .enterUsername("invalid_user")
      .enterPassword("wrong_password")
      .clickLoginButton()
      .verifyErrorMessage(
        "Username and password do not match any user in this service",
      );
  });

  it("should logout successfully", () => {
    loginPage
      .enterUsername("standard_user")
      .enterPassword("secret_sauce")
      .clickLoginButton();

    dashboardPage.logout();

    loginPage.verifyErrorMessage(
      "Username and password do not match any user in this service",
    );
  });
});
