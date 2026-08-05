describe('Navegação', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.step('Acessando a home da Plataforma CNH do Brasil');
  });

  it('Deve exibir home da Plataforma CNH do Brasil', () => {
    cy.contains('h1', 'Jornada')
      .should('be.visible');
    cy.step('Verificando exibição do título Jornada na home da Plataforma CNH do Brasil');
  });

  it('Deve acessar a página de "Como Funciona"', () => {
    cy.contains('a', 'Como funciona')
      .should('be.visible')
      .click();
    cy.url().should('include', '/como-funciona');
    cy.contains('h1', 'Como funciona a Plataforma CNH do Brasil')
      .should('be.visible');
    cy.step('Verificando navegação e exibição da página "Como Funciona"');
  });
});