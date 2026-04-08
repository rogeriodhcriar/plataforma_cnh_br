describe('Meus Créditos - Aluno', () => {

  beforeEach(() => {

    cy.session(['aluno', Cypress.env('AMBIENTE')], () => {
      cy.visit('/login');
      cy.loginWithFixture('aluno', Cypress.env('AMBIENTE'));
    });

    cy.visit('/meus-creditos');
  });

  it('Deve acessar a página de créditos', () => {
    cy.url().should('include', '/meus-creditos');
  });

  it('Deve exibir informações de créditos', () => {
    cy.contains('h1', 'Meus Créditos')
  .should('be.visible');
  });

});