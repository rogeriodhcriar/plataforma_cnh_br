import LoginPage from '../pages/LoginPage';

Cypress.Commands.add('loginWithFixture', (userType, ambiente = 'dev') => {
  const file = ambiente === 'dev' ? 'dev.json' : 'prod.json';

  cy.fixture(file).then((data) => {
    const { email, senha } = data.usuarios[userType];
    LoginPage.login(email, senha);
  });
});

Cypress.Commands.add('visitLogin', () => {
  cy.visit('/login', {
    timeout: 120000,
    failOnStatusCode: false
  });
});

Cypress.Commands.add('verifyLoginSuccess', () => {
  cy.url().should('not.include', 'login');
});

beforeEach(() => {
  cy.task('logMessage', 'Iniciando teste');
});

afterEach(function () {
  if (this.currentTest.state === 'failed') {
    cy.screenshot(`erro-${this.currentTest.title}`);
    cy.task('logMessage', `❌ Falhou: ${this.currentTest.title}`);
  } else {
    cy.task('logMessage', `✅ Passou: ${this.currentTest.title}`);
  }
});