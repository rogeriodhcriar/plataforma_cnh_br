describe('Meu Calendário Prático - Instrutor', () => {

  beforeEach(() => {

    cy.session(['instrutor', Cypress.env('ambiente')], () => {
      cy.visit('/login');
      cy.wait(2000);
      cy.step('Visitando página de login');
      cy.loginWithFixture('instrutor', Cypress.env('ambiente'));
      cy.url({ timeout: 10000 }).should('not.include', '/login');
      cy.step('Fazendo login como instrutor');
    });

    cy.visit('/meu-calendario-pratico');
    cy.step('Visitando página de meu calendário prático');
  });


  it('Deve acessar a página de Meu Calendário Prático', () => {
    cy.url().should('include', '/meu-calendario-pratico');
    cy.step('Verificando URL da página de meu calendário prático');
  });


  it('Deve exibir informações do Meu Calendário Prático', () => {
    cy.contains('h1', 'Meu Calendário Prático')
      .should('be.visible');
    cy.step('Verificando exibição do título Meu Calendário Prático');
  });
});