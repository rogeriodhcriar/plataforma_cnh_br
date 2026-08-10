import { Then } from "@badeball/cypress-cucumber-preprocessor";

import { assertAlunoPage } from "./aluno.steps";
import { assertCfcPage } from "./cfc.steps";
import { assertInstrutorPage } from "./instrutor.steps";

Then("ao acessar a página de {string} {string} deve visualizar o conteúdo esperado", (perfil, pagina) => {
  const profileHandlers = {
    aluno: assertAlunoPage,
    cfc: assertCfcPage,
    instrutor: assertInstrutorPage
  };

  const handler = profileHandlers[perfil];

  if (!handler) {
    throw new Error(`Perfil não configurado para a validação: ${perfil}`);
  }

  handler(pagina);
});
