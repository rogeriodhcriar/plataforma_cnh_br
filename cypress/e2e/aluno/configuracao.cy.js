describe('Configurações - Aluno', () => {

  beforeEach(() => {

    cy.session(['aluno', Cypress.env('AMBIENTE')], () => {
      cy.visit('/login');
      cy.wait(2000); // Aguardar página carregar
      cy.step('Visitando página de login');
      
      cy.loginWithFixture('aluno', Cypress.env('AMBIENTE'));
      
      cy.url({ timeout: 10000 }).should('not.include', '/login');
      
      cy.step('Fazendo login como aluno');
    });

    cy.visit('/configuracoes');
    cy.step('Visitando página de configurações');
  });

  it('Deve acessar a página de configurações', () => {
    cy.url().should('include', '/configuracoes');
    cy.step('Verificando URL da página de configurações');
  });


  it('Deve exibir informações de configurações', () => {
    cy.contains('h1', 'Configurações')
      .should('be.visible');
    cy.step('Verificando exibição do título Configurações');
  });


  it('Deve abrir e fechar modal de Informações do Perfil', () => {
    cy.contains('h3', 'Informações do Perfil')
    .parents('.group')
    .within(() => {
      cy.get('button').first().click();
    });

    cy.step('Abrindo modal de Informações do Perfil');
    cy.wait(2000);
    cy.get('body').click(0, 0);
    cy.step('Fechando modal de Informações do Perfil');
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