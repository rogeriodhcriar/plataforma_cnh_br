describe('Login', () => {
  it('deve realizar login com sucesso', () => {
    const ambiente = Cypress.env('ambiente') || 'dev';

    cy.fixture(`${ambiente}.json`).then((data) => {
      const usuario = data.usuarios.aluno;

      cy.login(usuario.email, usuario.senha);

      cy.location('pathname', { timeout: 15000 }).should('not.eq', '/login');
    });
  });
});