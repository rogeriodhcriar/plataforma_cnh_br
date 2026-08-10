class CadastroPage {
  visit(tipo = 'aluno') {
    const rotas = {
      aluno: '/register',
      instrutor: '/register?tipo=instrutor',
      cfc: '/register?tipo=cfc'
    };

    cy.visit(rotas[tipo] || '/register');
    cy.get('body', { timeout: 10000 }).should('be.visible');
    cy.contains('h1', 'Crie sua conta', { timeout: 10000 }).should('be.visible');
  }

  selecionarTipoCadastro(tipo) {
    const tipoNormalizado = tipo.toLowerCase();

    if (tipoNormalizado === 'aluno') {
      cy.url().should('include', '/register');
      cy.contains('button', 'Criar conta como')
        .should('contain.text', 'Aluno');
      return;
    }

    if (tipoNormalizado === 'instrutor') {
      cy.get('body', { timeout: 10000 }).then(($body) => {
        const instrutorLink = $body.find('a').filter((_, el) => /instrutor/i.test(el.textContent || ''));

        if (instrutorLink.length) {
          cy.wrap(instrutorLink.first()).should('be.visible').click();
        } else {
          cy.visit('/register?tipo=instrutor');
        }
      });

      cy.url({ timeout: 10000 }).should('include', 'tipo=instrutor');
      return;
    }

    if (tipoNormalizado === 'cfc') {
      cy.visit('/register?tipo=cfc');
      cy.url({ timeout: 10000 }).should('include', 'tipo=cfc');
      return;
    }

    throw new Error(`Tipo de cadastro inválido: ${tipo}`);
  }

  preencherAluno(usuario) {
    cy.get('#nome', { timeout: 10000 }).should('be.visible').clear().type(usuario.nome);
    cy.get('#email', { timeout: 10000 }).should('be.visible').clear().type(usuario.email);
    cy.get('#data_nascimento', { timeout: 10000 }).should('be.visible').clear().type(usuario.dataNascimento);
    cy.get('#senha', { timeout: 10000 }).should('be.visible').clear().type(usuario.senha);
    cy.get('#senha_confirmation', { timeout: 10000 }).should('be.visible').clear().type(usuario.senha);
    cy.get('#termos_principal', { timeout: 10000 }).check({ force: true });
  }

  preencherInstrutor(usuario) {
    cy.get('#nome', { timeout: 10000 }).should('be.visible').clear().type(usuario.nome);
    cy.get('#email', { timeout: 10000 }).should('be.visible').clear().type(usuario.email);
    cy.get('#data_nascimento', { timeout: 10000 }).should('be.visible').clear().type(usuario.dataNascimento);
    cy.get('#senha', { timeout: 10000 }).should('be.visible').clear().type(usuario.senha);
    cy.get('#senha_confirmation', { timeout: 10000 }).should('be.visible').clear().type(usuario.senha);
    cy.get('#termos_principal', { timeout: 10000 }).check({ force: true });
  }

  preencherCFC(cfc) {
  cy.get('#cnpj', { timeout: 10000 }).should('be.visible').clear().type(cfc.cnpj);
  cy.get('#razao_social', { timeout: 10000 }).should('be.visible').clear().type(cfc.razaoSocial);
  cy.get('#nome_fantasia', { timeout: 10000 }).should('be.visible').clear().type(cfc.nomeFantasia);
  cy.get('#nome_responsavel', { timeout: 10000 }).should('be.visible').clear().type(cfc.nomeResponsavel);

  cy.get('#cep', { timeout: 10000 }).should('be.visible').clear().type(cfc.cep).blur();
  cy.get('#endereco', { timeout: 10000 }).should('be.visible').clear().type(cfc.endereco);
  cy.get('#bairro', { timeout: 10000 }).should('be.visible').clear().type(cfc.bairro);
  cy.get('#endereco_numero', { timeout: 10000 }).should('be.visible').clear().type(cfc.numero);
  cy.get('#municipio', { timeout: 10000 }).should('be.visible').clear().type(cfc.municipio);
  cy.get('#uf', { timeout: 10000 }).should('be.visible').clear().type(cfc.uf);

  cy.get('#email', { timeout: 10000 }).should('be.visible').clear().type(cfc.email);
  cy.get('#senha', { timeout: 10000 }).should('be.visible').clear().type(cfc.senha);
  cy.get('#senha_confirmation', { timeout: 10000 }).should('be.visible').clear().type(cfc.senha);

  cy.get('#termos_principal', { timeout: 10000 }).check({ force: true });
}

  submit(tipo = 'Aluno') {
  const labels = {
    Aluno: 'Aluno',
    Instrutor: 'Instrutor',
    CFC: 'Autoescola'
  };

  const label = labels[tipo] || tipo;

  cy.contains('button[type="submit"]', `Criar conta`, { timeout: 10000 })
    .should('be.visible')
    .and('contain.text', label)
    .and('not.be.disabled')
    .click();
  }

  validarCadastroSucesso() {
    cy.location('pathname', { timeout: 15000 }).then((pathname) => {
      const isRegistrationPage = pathname.includes('/register');
      expect(isRegistrationPage, 'A URL não mudou para fora da rota de cadastro').to.be.false;
    });
  }
}

export default new CadastroPage();