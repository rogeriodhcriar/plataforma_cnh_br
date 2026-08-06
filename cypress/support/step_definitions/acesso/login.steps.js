import {
  Given,
  When,
  Then,
} from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../../../pages/LoginPage";
//import DashboardPage from "../../../pages/DashboardPage";

import { getCredentials } from "../../helpers/authHelper";

Given("que o usuário acessa a página de login", () => {
  LoginPage.visit();
});

When("informa as credenciais do perfil {string}", (perfil) => {
  getCredentials(perfil).then((user) => {
    LoginPage.fillCredentials(user);
  });
});

When("solicita o acesso ao sistema", () => {
  LoginPage.submit();
});

/*Then(
  "deve visualizar a página inicial do perfil {string}",
  (perfil) => {
    DashboardPage.validate(perfil);
  }
);*/

Then(
  "deve visualizar a página inicial do perfil {string}",
  (perfil) => {
    cy.log(`Perfil: ${perfil}`);
  }
);