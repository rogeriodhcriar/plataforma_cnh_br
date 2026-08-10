import { visitWithRetry } from "../../support/helpers/navigationHelper";

export const assertAlunoPage = (pagina) => {
  const routes = {
    configuracoes: '/configuracoes',
    'meus-creditos': '/meus-creditos',
    'minhas-atividades': '/minhas-atividades'
  };

  const targetRoute = routes[pagina];

  if (!targetRoute) {
    throw new Error(`Rota não configurada para o perfil aluno: ${pagina}`);
  }

  visitWithRetry(targetRoute, { timeout: 180000, interval: 4000 });

  const pageTitleMap = {
    configuracoes: 'Configurações',
    'meus-creditos': 'Meus Créditos',
    'minhas-atividades': 'Minhas Atividades'
  };

  const expectedTitle = pageTitleMap[pagina];

  if (expectedTitle) {
    cy.contains('h1', expectedTitle, { timeout: 10000 }).should('be.visible');
  }
};
