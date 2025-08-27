class DashboardPage {
  elements = {
    productsContainer: () => cy.get(".inventory_list"),
    productItems: () => cy.get(".inventory_item"),
    logoutButton: () => cy.get("#logout_sidebar_link"),
  };

  verifyProductsVisible() {
    this.elements.productsContainer().should("be.visible").and("not.be.empty");
    return this;
  }

  logout() {
    this.elements.logoutButton().should("be.visible").click();
    return this;
  }
}
const dashboardPage = new DashboardPage();
export default dashboardPage;
