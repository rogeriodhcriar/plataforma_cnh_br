export function getLoginUser(profile) {
  return cy.fixture(`${Cypress.env('ambiente')}.json`)
    .then(data => data[profile]);
}