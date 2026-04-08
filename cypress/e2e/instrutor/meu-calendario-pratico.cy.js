describe('Meu Calendário Prático - Instrutor', () => {

  beforeEach(() => {

    cy.session(['instrutor', Cypress.env('AMBIENTE')], () => {
      cy.visit('/login');
      cy.loginWithFixture('instrutor', Cypress.env('AMBIENTE'));
    });

    cy.visit('/meu-calendario-pratico');
  });

  it('Deve acessar a página de configurações', () => {
    cy.url().should('include', '/meu-calendario-pratico');
  });

  it('Deve exibir informações de configurações', () => {
    cy.contains('h1', 'Meu Calendário Prático')
  .should('be.visible');
  });

});