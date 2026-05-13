describe('Meu Calendário Prático - Instrutor', () => {
  beforeEach(() => {
    cy.loginAs('instrutor');
    cy.visit('/meu-calendario-pratico');
    cy.contains('h1', 'Meu Calendário Prático', { timeout: 10000 }).should('be.visible');
  });

  it('deve acessar a página de Meu Calendário Prático', () => {
    cy.url().should('include', '/meu-calendario-pratico');
  });

  it('deve exibir informações do Meu Calendário Prático', () => {
    cy.contains('h1', 'Meu Calendário Prático').should('be.visible');
  });
});