describe('Minhas Atividades - Aluno', () => {

  beforeEach(() => {

    cy.session(['aluno', Cypress.env('AMBIENTE')], () => {
      cy.visit('/login');
      cy.wait(2000);
      cy.step('Visitando página de login');
      cy.loginWithFixture('aluno', Cypress.env('AMBIENTE'));
      cy.url({ timeout: 10000 }).should('not.include', '/login');
      cy.step('Fazendo login como aluno');
    });

    cy.visit('/minhas-atividades');
    cy.step('Visitando página de minhas atividades');
  });


  it('Deve acessar a página de atividades', () => {
    cy.url().should('include', '/minhas-atividades');
    cy.step('Verificando URL da página de minhas atividades');
  });


  it('Deve exibir informações de atividades', () => {
    cy.contains('h1', 'Minhas Atividades').should('be.visible');
    cy.step('Verificando exibição do título Minhas Atividades');
  });


  /*it('Deve selecionar o card Aulas Práticas', () => {
    cy.contains('h3', 'Aulas Práticas').parents('.group').within(() => {
      cy.get('a').then(($btn) => {
        const texto = $btn.text().trim();
        if (texto.includes('Pagamento Pendente')) {
          // 👉 NÃO deve navegar
          cy.step('Clicando no botão com status Pagamento Pendente');
          cy.wrap($btn).click({ force: true });
          cy.url().should('include', '/minhas-atividades');
          cy.step('Verificado que não navegou - status Pagamento Pendente');

        } else {
        // 👉 DEVE navegar
          cy.step('Clicando no botão para navegar');
          cy.wrap($btn).click();
          cy.url().should('not.include', '/minhas-atividades');
          cy.step('Verificado que navegou com sucesso');
        }
      });
    });
  });*/
});