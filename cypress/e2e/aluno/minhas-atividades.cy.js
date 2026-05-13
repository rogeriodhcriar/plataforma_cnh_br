describe('Minhas Atividades - Aluno', () => {
  beforeEach(() => {
    cy.loginAs('aluno');
    cy.visit('/minhas-atividades');
    cy.contains('h1', 'Minhas Atividades', { timeout: 10000 }).should('be.visible');
  });

  it('deve acessar a página de atividades', () => {
    cy.url().should('include', '/minhas-atividades');
  });

  it('deve exibir informações de atividades', () => {
    cy.contains('h1', 'Minhas Atividades').should('be.visible');
  });
});