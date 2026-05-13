describe('Meus Créditos - Aluno', () => {
  beforeEach(() => {
    cy.loginAs('aluno');
    cy.visit('/meus-creditos');
    cy.contains('h1', 'Meus Créditos', { timeout: 10000 }).should('be.visible');
  });

  it('deve acessar a página de créditos', () => {
    cy.url().should('include', '/meus-creditos');
  });

  it('deve exibir informações de créditos', () => {
    cy.contains('h1', 'Meus Créditos').should('be.visible');
  });
});