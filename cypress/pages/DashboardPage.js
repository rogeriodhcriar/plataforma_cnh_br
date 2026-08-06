import { getDashboard } from "../support/helpers/dashboardHelper";

class DashboardPage {

  validate(profile) {

    getDashboard(profile).then((page) => {

      cy.url().should("include", page.url);

      cy.contains("h1", page.title)
        .should("be.visible");

      cy.contains("p", page.subtitle)
        .should("be.visible");

    });

  }

}

export default new DashboardPage();