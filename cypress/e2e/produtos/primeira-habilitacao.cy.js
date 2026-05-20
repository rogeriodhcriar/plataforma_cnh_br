describe('Navegação', () => {
  const ambiente = Cypress.env('ambiente') || 'dev';

  beforeEach(() => {
    cy.visit('/');
    cy.step(`Acessando a home da Plataforma CNH do Brasil - ${ambiente}`);
  });

  it('Deve acessar Serviços, informar região e validar página', () => {
    cy.contains('a', 'Serviços')
      .should('be.visible')
      .click();

    cy.url().should('include', '/servicos');

    cy.get('select[wire\\:model\\.live="uf"]')
      .should('be.visible')
      .select('SP');

    cy.get('select[wire\\:model="city"] option', { timeout: 10000 })
      .should('have.length.greaterThan', 1);

    cy.get('select[wire\\:model="city"] option', { timeout: 10000 })
      .then(($options) => {
        const option = [...$options].find((opt) => {
          const textoNormalizado = opt.innerText
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();

          return textoNormalizado.includes('ribeirao preto');
        });

        expect(option, 'Cidade Ribeirão Preto encontrada').to.exist;

        cy.get('select[wire\\:model="city"]')
          .select(option.value);
      });

    cy.contains('button', 'Confirmar Região')
      .should('be.visible')
      .and('not.be.disabled')
      .click();

    cy.contains('h1', 'Qual seu objetivo?', { timeout: 10000 })
      .should('be.visible');

    cy.step('Verificando navegação e exibição da página Serviços');

    cy.contains('Primeira Habilitação')
      .click();

    cy.contains('h3', 'Curso Teórico EaD Complementar')
      .parents('div.bg-zinc-50')
      .find('a')
      .contains('Continuar')
      .click();

    cy.contains('CNH do Brasil Teórico')
      .parents()
      .contains(/^R\$/)
      .invoke('text')
      .then((valor) => {
        const preco = valor.trim();

        cy.task('logMessage', `
========================
AMBIENTE: ${ambiente}
UF: SP
PRODUTO: Curso Teórico EaD Complementar
PREÇO: ${preco}
========================
    `);

    cy.salvarPrecoProduto(
      ambiente,
      'SP',
      'primeiraHabilitacao',
      'cursoTeoricoEadComplementar',
      preco
        );
      });
  });
});