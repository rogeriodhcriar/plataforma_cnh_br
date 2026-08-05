describe('Painel da Autoescola - CFC', () => {

  beforeEach(() => {

    cy.session(['cfc', Cypress.env('ambiente')], () => {
      cy.visit('/login');
      cy.wait(2000);
      cy.step('Visitando página de login');
      cy.loginWithFixture('cfc', Cypress.env('ambiente'));
      cy.url({ timeout: 10000 }).should('not.include', '/login');
      cy.step('Fazendo login como cfc');
    });
    cy.visit('/cfc/dashboard');
    cy.step('Visitando página do painel da autoescola');
  });


  it('Deve acessar a página do Painel da Autoescola', () => {
    cy.url().should('include', '/cfc/dashboard');
    cy.step('Verificando URL da página do painel da autoescola');
  });


  it('Deve exibir informações do Painel da Autoescola', () => {
    cy.contains('h1', 'Painel da Autoescola').should('be.visible');
    cy.step('Verificando exibição do título Painel da Autoescola');
  });
});