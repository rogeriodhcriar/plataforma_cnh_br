describe('Painel da Autoescola - CFC', () => {
  beforeEach(() => {
    cy.loginAs('cfc');
    cy.visit('/cfc/dashboard');
    cy.contains('h1', 'Painel da Autoescola', { timeout: 10000 }).should('be.visible');
  });

  it('deve acessar a página do Painel da Autoescola', () => {
    cy.url().should('include', '/cfc/dashboard');
  });

  it('deve exibir informações do Painel da Autoescola', () => {
    cy.contains('h1', 'Painel da Autoescola').should('be.visible');
  });
});