describe('Meus Créditos - Aluno', () => {

  beforeEach(() => {

    cy.session(['aluno', Cypress.env('ambiente')], () => {
      cy.visit('/login');
      cy.wait(2000);
      cy.step('Visitando página de login');
      cy.loginWithFixture('aluno', Cypress.env('ambiente'));
      cy.url({ timeout: 10000 }).should('not.include', '/login');
      cy.step('Fazendo login como aluno');
    });

    cy.visit('/meus-creditos');
    cy.step('Visitando página de meus créditos');
  });


  it('Deve acessar a página de créditos', () => {
    cy.url().should('include', '/meus-creditos');
    cy.step('Verificando URL da página de meus créditos');
  });


  it('Deve exibir informações de créditos', () => {
    cy.contains('h1', 'Meus Créditos').should('be.visible');
    cy.step('Verificando exibição das informações de créditos');
  });
});