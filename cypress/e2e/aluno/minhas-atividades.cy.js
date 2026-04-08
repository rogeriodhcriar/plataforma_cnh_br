describe('Minhas Atividades - Aluno', () => {

  beforeEach(() => {

    cy.session(['aluno', Cypress.env('AMBIENTE')], () => {
      cy.visit('/login');
      cy.loginWithFixture('aluno', Cypress.env('AMBIENTE'));
    });

    cy.visit('/minhas-atividades');
  });

  it('Deve acessar a página de atividades', () => {
    cy.url().should('include', '/minhas-atividades');
  });

  it('Deve exibir informações de atividades', () => {
    cy.contains('h1', 'Minhas Atividades').should('be.visible');
  });

  it('Deve selecionar o card Aulas Práticas', () => {
    cy.contains('h3', 'Aulas Práticas').parents('.group').within(() => {

      cy.get('a').then(($btn) => {
        const texto = $btn.text().trim();

        if (texto.includes('Pagamento Pendente')) {
          // 👉 NÃO deve navegar
          cy.wrap($btn).click({ force: true });
          cy.url().should('include', '/minhas-atividades');

        } else {
        // 👉 DEVE navegar
          cy.wrap($btn).click();
          cy.url().should('not.include', '/minhas-atividades');
        }
      });
    });  
  });
});