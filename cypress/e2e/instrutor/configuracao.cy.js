describe('Configurações - Instrutor', () => {

  beforeEach(() => {

    cy.session(['instrutor', Cypress.env('AMBIENTE')], () => {
      cy.visit('/login');
      cy.loginWithFixture('instrutor', Cypress.env('AMBIENTE'));
    });

    cy.visit('/configuracoes');
  });

  it('Deve acessar a página de configurações', () => {
    cy.url().should('include', '/configuracoes');
  });

  it('Deve exibir informações de configurações', () => {
    cy.contains('h1', 'Configurações')
  .should('be.visible');
  });

});