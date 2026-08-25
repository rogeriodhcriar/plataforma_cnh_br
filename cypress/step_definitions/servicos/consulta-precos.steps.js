import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import RegiaoPage from "../../pages/RegiaoPage";
import ServicosPage from "../../pages/ServicosPage";

Given("que o usuário acessa a plataforma sem autenticação", () => {
  cy.visit("/");
});

let estadoSelecionado;

When('acessa o menu {string}', (menu) => {
  if (menu.toLowerCase() !== "serviços") {
    throw new Error(`Menu não configurado: ${menu}`);
  }

  RegiaoPage.visitarServicos();
});

When("seleciona o estado {string}", (estado) => {
  estadoSelecionado = estado;
  RegiaoPage.selecionarEstado(estado);
});

When("seleciona a primeira cidade disponível", () => {
  RegiaoPage.selecionarPrimeiraCidade(estadoSelecionado);
});

When("confirma a seleção da região", () => {
  RegiaoPage.confirmarRegiao();
});

When('acessa "Primeira Habilitação"', () => {
  ServicosPage.acessarPrimeiraHabilitacao();
});

When('acessa "Curso Teórico EAD Complementar"', () => {
  ServicosPage.acessarCursoTeoricoEadComplementar();
});

When('acessa o produto {string}', (nomeProduto) => {
  ServicosPage.acessarProduto(nomeProduto);
});

Then("a região {string} deve estar selecionada", (estado) => {
  RegiaoPage.validarRegiao(estado);
});

Then("deve visualizar o preço do produto", () => {
  ServicosPage.validarPreco();
});

Then("deve registrar os preços do estado {string}", (estado) => {
  ServicosPage.registrarPreco(estado);
});