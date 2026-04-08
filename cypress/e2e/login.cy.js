import LoginPage from '../pages/LoginPage';

describe('Login', () => {

  it('Teste simples - apenas visita a página', () => {
    cy.visit('/login');
  });

  it('Deve fazer login como aluno', () => {
    cy.visit('/login');
    cy.loginWithFixture('aluno', Cypress.env('AMBIENTE'));
    cy.verifyLoginSuccess();
  });

  it('Deve fazer login como instrutor', () => {
    cy.visit('/login');
    cy.loginWithFixture('instrutor', Cypress.env('AMBIENTE'));
    cy.verifyLoginSuccess();
  });

  it('Deve fazer login como cfc', () => {
    cy.visit('/login');
    cy.loginWithFixture('cfc', Cypress.env('AMBIENTE'));
    cy.verifyLoginSuccess();
  });

});