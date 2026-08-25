export function getCredentials(profile) {
  return cy.task("getCredentials", {
    profile,
  });
}