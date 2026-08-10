import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import CadastroPage from "../../pages/CadastroPage";
import { gerarUsuario } from "../../support/factories/userFactory";
import { gerarCFC } from "../../support/factories/cfcFactory";

let usuario;
let cfc;
let perfilAtual = null;

Given("que o usuário acessa a página de cadastro do tipo {string}", (tipo) => {
  CadastroPage.visit(tipo);
});

When("escolhe o tipo de cadastro {string}", (tipo) => {
  CadastroPage.selecionarTipoCadastro(tipo);
});

When("preenche os dados do {string}", (perfil) => {
  perfilAtual = perfil;

  if (perfil === "cfc") {
    cfc = gerarCFC();
    CadastroPage.preencherCFC(cfc);
    return;
  }

  usuario = gerarUsuario(perfil);

  if (perfil === "aluno") {
    CadastroPage.preencherAluno(usuario);
    return;
  }

  if (perfil === "instrutor") {
    CadastroPage.preencherInstrutor(usuario);
  }
});

When("envia o formulário de cadastro", () => {
  const tipo = perfilAtual === "cfc"
    ? "CFC"
    : perfilAtual === "instrutor"
      ? "Instrutor"
      : "Aluno";

  CadastroPage.submit(tipo);
});

Then("deve concluir o cadastro com sucesso", () => {
  CadastroPage.validarCadastroSucesso();
});
