describe('Configurações - Aluno', () => {
  it('Deve acessar o link de login', () => {
    cy.visit('https://devds.plataformacnhdobrasil.com.br/login');
    cy.get('[name="email"]').should('be.visible').type('aluno_0604@mailna.co');
    cy.get('[name="senha"]').should('be.visible').type('1q2w3e$R');
  });
});