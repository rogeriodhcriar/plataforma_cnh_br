export function getEnvironmentFixture() {
    return cy.fixture(`${Cypress.env("ambiente")}.json`);
}