describe('Configurações - Aluno', () => {

  beforeEach(() => {

    cy.session(['aluno', Cypress.env('AMBIENTE')], () => {
      cy.visit('/login');
      cy.loginWithFixture('aluno', Cypress.env('AMBIENTE'));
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

  it('Deve abrir e fechar modal de Informações do Perfil', () => {

    cy.contains('h3', 'Informações do Perfil')
    .parents('.group')
    .within(() => {
      cy.get('button').first().click();
    });
    cy.wait(5000);
    cy.get('body').click(0, 0);
  
  });

  it('Deve abrir e fechar o modal de Segurança', () => {

    cy.contains('h3', 'Segurança')
    .parents('.group')
    .within(() => {
      cy.get('button').first().click();
    });
    cy.wait(5000);
    cy.get('body').click(0, 0);
  });

  it('Deve abrir e fechar o modal de Excluir Conta', () => {
    cy.contains('h3', 'Excluir Conta')
      .parents('.group')
      .within(() => {
        cy.get('button').first().click();
      });
    cy.wait(5000);
    cy.get('body').click(0, 0);
  });
});