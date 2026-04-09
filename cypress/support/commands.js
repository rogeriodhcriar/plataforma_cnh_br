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
  cy.step('Iniciando teste'); // Temporariamente desabilitado devido a erro na aplicação
});

afterEach(function () {
  const testName = this.currentTest.title;
  const status = this.currentTest.state;

  if (status === 'failed') {
    const screenshotName = `erro-${testName}`;

    cy.screenshot(screenshotName);

    const screenshotPath = `cypress/screenshots/${Cypress.spec.name}/${screenshotName}.png`;

    cy.task('logMessage', `❌ Falhou: ${testName}`);
    cy.task('logMessage', `📸 Screenshot: ${screenshotPath}`);

    // 👇 ISSO AQUI É O SEGREDO
    cy.log(`![Screenshot](${screenshotPath})`);

  } else {
    cy.task('logMessage', `✅ Passou: ${testName}`);
  }
});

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