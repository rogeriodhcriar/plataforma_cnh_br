Cypress.Commands.add("login", (email, senha) => {
  const origem = Cypress.config("baseUrl");

  const loginUrl = `/login?redirect_to=${encodeURIComponent(origem)}`;

  cy.visit(loginUrl);

  cy.location("pathname", { timeout: 15000 })
    .should("eq", "/login");

  cy.get("body", { timeout: 10000 })
    .should("be.visible");

  cy.get("#email", { timeout: 10000 })
    .should("be.visible")
    .clear()
    .type(email);

  cy.get("#senha", { timeout: 10000 })
    .should("be.visible")
    .clear()
    .type(senha);

  cy.get('button[type="submit"]', { timeout: 10000 })
    .should("be.visible")
    .click();

  cy.url({ timeout: 15000 })
    .should("not.include", "/login");
});

Cypress.Commands.add(
  "step",
  (message, options = { screenshot: false }) => {
    cy.log(message);

    if (options.screenshot) {
      const fileName = message
        .toLowerCase()
        .replace(/[^a-z0-9]/gi, "_")
        .substring(0, 80);

      cy.screenshot(fileName);
    }
  }
);