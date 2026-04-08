import LoginPage from '../pages/LoginPage';

Cypress.Commands.add('loginWithFixture', (userType, ambiente = 'dev') => {
  const file = ambiente === 'dev' ? 'dev.json' : 'prod.json';

  cy.fixture(file).then((data) => {
    const usuario = data.usuarios[userType];

    LoginPage.fillEmail(usuario.email);
    LoginPage.fillPassword(usuario.senha);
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
  // cy.step('Iniciando teste'); // Temporariamente desabilitado devido a erro na aplicação
});

// afterEach(function () {
//   if (this.currentTest.state === 'failed') {
//     cy.screenshot(`erro-${this.currentTest.title}`);
//     cy.step(`❌ Falhou: ${this.currentTest.title}`);
//   } else {
//     cy.step(`✅ Passou: ${this.currentTest.title}`);
//   }
// });

Cypress.Commands.add('step', (description) => {
  const specPath = Cypress.spec.relative;

  let usuario = 'desconhecido';

  if (specPath.includes('aluno')) usuario = 'aluno';
  if (specPath.includes('instrutor')) usuario = 'instrutor';
  if (specPath.includes('cfc')) usuario = 'cfc';

  const stepName = `[${usuario}] ${description}`;

  cy.task('logMessage', stepName);
  const safeName = stepName
    .replace(/[^\w\s-]/g, '') // remove caracteres especiais
    .replace(/\s+/g, '_')
    .toLowerCase();

  cy.screenshot(safeName);
});