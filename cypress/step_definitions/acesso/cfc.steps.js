import { visitWithRetry } from "../../support/helpers/navigationHelper";

export const assertCfcPage = (pagina) => {
  const routes = {
    configuracoes: '/configuracoes',
    'painel-da-autoescola': '/cfc/dashboard'
  };

  const targetRoute = routes[pagina];

  if (!targetRoute) {
    throw new Error(`Rota não configurada para o perfil cfc: ${pagina}`);
  }

  visitWithRetry(targetRoute, { timeout: 180000, interval: 4000 });

  const pageTitleMap = {
    configuracoes: 'Configurações',
    'painel-da-autoescola': 'Painel da Autoescola'
  };

  const expectedTitle = pageTitleMap[pagina];

  if (expectedTitle) {
    cy.contains('h1', expectedTitle, { timeout: 10000 }).should('be.visible');
  }
};
