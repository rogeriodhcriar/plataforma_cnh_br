import LoginPage from '../pages/LoginPage';

describe('Login', () => {

  beforeEach(() => {
    cy.visitLogin();
    
  });

  it('Deve fazer login como aluno', () => {
    cy.loginWithFixture('aluno', Cypress.env('AMBIENTE'));
    cy.verifyLoginSuccess();
  });

  it('Deve fazer login como instrutor', () => {
    cy.loginWithFixture('instrutor', Cypress.env('AMBIENTE'));
    cy.verifyLoginSuccess();
  });

  it('Deve fazer login como cfc', () => {
    cy.loginWithFixture('cfc', Cypress.env('AMBIENTE'));
    cy.verifyLoginSuccess();
  });

});