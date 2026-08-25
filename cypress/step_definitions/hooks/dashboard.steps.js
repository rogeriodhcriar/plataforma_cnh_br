import { Before } from "@badeball/cypress-cucumber-preprocessor";

Before(function ({ pickle }) {
  cy.task("dashboardEvent", {
    type: "start",
    test: pickle.name,
    environment: Cypress.env("ambiente"),
  });
});