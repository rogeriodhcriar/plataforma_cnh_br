import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import HomePage from "../../pages/HomePage";

Given("que o usuário acessa a home da plataforma", () => {
  HomePage.visit();
});

When("clica no link {string}", (linkText) => {
  HomePage.clickMenuLink(linkText);
});

Then("deve visualizar a página {string}", (pageName) => {
  HomePage.validatePage(pageName);
});
