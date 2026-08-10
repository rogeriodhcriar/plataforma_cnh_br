import LoginPage from "../../pages/LoginPage";
import { getCredentials } from "../helpers/authHelper";

Cypress.Commands.add("login", (perfil) => {
  cy.session(["login", perfil], () => {
    getCredentials(perfil).then((user) => {
      LoginPage.visit();
      LoginPage.fillCredentials(user);
      LoginPage.submit();

      // Garante que o login terminou antes de salvar a sessão
      cy.url().should("not.include", "/login");
    });
  });
});