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

  it('Deve acessar a página de "Conheça a Criar"', () => {
    cy.contains('a', 'Conheça a CRIAR')
      .should('be.visible')
      .click();
    cy.url().should('include', '/conheca-criar');
    cy.contains('h1', 'Conheça o GRUPO CRIAR')

      .should('be.visible');
    cy.step('Verificando navegação e exibição da página "Conheça a CRIAR"');
  });
});