Cypress.Commands.add('login', (email, senha) => {
  const ambiente = Cypress.env('ambiente') || 'dev';

  const origem =
    ambiente === 'dev'
      ? 'https://devds.plataformacnhdobrasil.com.br'
      : 'https://plataformacnhdobrasil.com.br';

  const loginUrl = `/login?redirect_to=${encodeURIComponent(origem)}`;

  cy.visit(loginUrl);

  cy.location('pathname', { timeout: 15000 }).should('eq', '/login');

  cy.get('#email', { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(email);

  cy.get('#senha', { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(senha, { log: false });

  cy.get('button[type="submit"]', { timeout: 10000 })
    .should('be.visible')
    .and('not.be.disabled')
    .click();

  cy.url({ timeout: 15000 }).should('not.include', '/login');
});

Cypress.Commands.add('step', (message, options = { screenshot: false }) => {
  cy.log(message);

  if (options.screenshot) {
    const fileName = message
      .toLowerCase()
      .replace(/[^a-z0-9]/gi, '_')
      .substring(0, 80);

    cy.screenshot(fileName);
  }
});

Cypress.Commands.add('loginWithFixture', (tipo, ambiente = 'dev') => {
  cy.fixture(`${ambiente}.json`).then((data) => {
    const user = data?.usuarios?.[tipo];

    if (!user) {
      throw new Error(`Usuário "${tipo}" não encontrado no fixture ${ambiente}.json`);
    }

    cy.login(user.email, user.senha);
  });
});

Cypress.Commands.add('loginAs', (tipo) => {
  const ambiente = Cypress.env('ambiente') || 'dev';

  cy.session([tipo, ambiente], () => {
    cy.loginWithFixture(tipo, ambiente);
  }, {
    validate() {
      cy.visit('/');
      cy.url({ timeout: 15000 }).should('not.include', '/login');
    }
  });
});


Cypress.Commands.add('salvarPrecoProduto', (ambiente, uf, categoria, produto, preco) => {
  const filePath = 'cypress/fixtures/precos-servicos.json';

  cy.readFile(filePath, { timeout: 1000, log: false })
    .then((dados) => dados)
    .then(null, () => ({}))
    .then((dados) => {
      const novoDados = {
        ...dados,
        [ambiente]: {
          ...(dados[ambiente] || {}),
          [uf]: {
            ...((dados[ambiente] || {})[uf] || {}),
            [categoria]: {
              ...(((dados[ambiente] || {})[uf] || {})[categoria] || {}),
              [produto]: preco
            }
          }
        }
      };

      cy.writeFile(filePath, novoDados);
    });
});