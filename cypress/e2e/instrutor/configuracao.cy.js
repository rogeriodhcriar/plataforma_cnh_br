describe('Configurações - Instrutor', () => {

  beforeEach(() => {

    cy.session(['instrutor', Cypress.env('AMBIENTE')], () => {
      cy.visit('/login');
      cy.wait(2000);
      cy.step('Visitando página de login');
      cy.loginWithFixture('instrutor', Cypress.env('AMBIENTE'));
      cy.url({ timeout: 10000 }).should('not.include', '/login');
      cy.step('Fazendo login como instrutor');
    });

    cy.visit('/configuracoes');
    cy.step('Visitando página de configurações');
  });


  it('Deve acessar a página de configurações', () => {
    cy.url().should('include', '/configuracoes');
    cy.step('Verificando URL da página de configurações');
  });


  it('Deve exibir informações de configurações', () => {
    cy.contains('h1', 'Configurações').should('be.visible');
    cy.step('Verificando exibição do título Configurações');
  });


  it('Deve abrir e fechar modal de Dados do Instrutor', () => {
    cy.contains('h3', 'Dados do Instrutor')
    .parents('.group')
    .within(() => {
      cy.get('button').first().click();
    });

    cy.step('Abrindo modal de Dados do Instrutor');
    cy.wait(2000);
    cy.get('body').click(0, 0);
    cy.step('Fechando modal de Dados do Instrutor');
  });


  it('Deve abrir e fechar o Meus CFCs', () => {
    cy.contains('h3', 'Meus CFCs')
    .parents('.group')
    .within(() => {
      cy.get('button').first().click();
    });
    cy.step('Abrindo modal de Meus CFCs');
    cy.wait(2000);
    cy.get('body').click(0, 0);
    cy.step('Fechando modal de Meus CFCs');
  });


  it('Deve abrir e fechar o modal Local de Atuação', () => {
    cy.contains('h3', 'Local de Atuação')
    .parents('.group')
    .within(() => {
      cy.get('button').first().click();
    });
    cy.step('Abrindo modal de Local de Atuação');
    cy.wait(2000);
    cy.get('body').click(0, 0);
    cy.step('Fechando modal de Local de Atuação');
  });


  it('Deve abrir e fechar o modal de Segurança', () => {
    cy.contains('h3', 'Segurança')
    .parents('.group')
    .within(() => {
      cy.get('button').first().click();
    });
    cy.step('Abrindo modal de Segurança');
    cy.wait(2000);
    cy.get('body').click(0, 0);
    cy.step('Fechando modal de Segurança');
  });


  it('Deve abrir e fechar o modal de Excluir Conta', () => {
    cy.contains('h3', 'Excluir Conta')
      .parents('.group')
      .within(() => {
        cy.get('button').first().click();
      });
    cy.step('Abrindo modal de Excluir Conta');
    cy.wait(2000);
    cy.get('body').click(0, 0);
    cy.step('Fechando modal de Excluir Conta');
  });
});