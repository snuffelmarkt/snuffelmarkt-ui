describe("listings page", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/listings", { fixture: "listings.json" });
    cy.visit("/");
  });

  it("shows the page title", () => {
    cy.contains("h1", "Snuffelmarkt");
  });

  it("shows the listings from the API", () => {
    cy.get(".listing").should("have.length", 2);
    cy.contains(".listing", "Gazelle stadsfiets").should("contain", "€185.00");
    cy.contains(".listing", "IKEA Billy boekenkast").should("contain", "€25.00");
  });
});
