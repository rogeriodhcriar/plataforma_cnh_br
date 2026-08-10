import { visitWithRetry } from "../../support/helpers/navigationHelper";

export const assertInstrutorPage = (pagina) => {
  const routes = {
    configuracoes: '/configuracoes',
    'meu-calendario-pratico': '/meu-calendario-pratico'
  };

  const targetRoute = routes[pagina];

  if (!targetRoute) {
    throw new Error(`Rota não configurada para o perfil instrutor: ${pagina}`);
  }

  visitWithRetry(targetRoute, { timeout: 180000, interval: 4000 });

  const pageTitleMap = {
    configuracoes: 'Configurações',
    'meu-calendario-pratico': 'Meu Calendário Prático'
  };

  const expectedTitle = pageTitleMap[pagina];

  if (expectedTitle) {
    cy.contains('h1', expectedTitle, { timeout: 10000 }).should('be.visible');
  }
};
