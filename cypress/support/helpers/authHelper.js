export function getCredentials(profile) {
  const ambiente = Cypress.config("env").ambiente || "dev";

  return cy.task("getCredentials", {
    ambiente,
    profile,
  });
}