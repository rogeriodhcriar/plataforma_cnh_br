describe('Configurações - Aluno', () => {
  const ambiente = Cypress.env('ambiente') || 'dev';

  function abrirModalPeloTitulo(titulo) {
    cy.contains('h3', titulo, { timeout: 10000 })
      .should('be.visible')
      .click();
  }

  function fecharModal(nomeModal) {
    cy.window().then((win) => {
      win.document.dispatchEvent(
        new CustomEvent('modal-close', {
          detail: { name: nomeModal }
        })
      );
    });
  }

  function validarAbrirEFecharModal(titulo, nomeModal) {
    abrirModalPeloTitulo(titulo);

    const modal = `dialog[data-modal="${nomeModal}"]`;

    cy.get(modal, { timeout: 10000 })
      .should('exist')
      .and('be.visible');

    fecharModal(nomeModal);

    cy.get(modal, { timeout: 10000 })
      .should('exist')
      .and('not.be.visible');
  }

  beforeEach(() => {
    cy.session(['aluno', ambiente], () => {
      cy.loginWithFixture('aluno', ambiente);
    });

    cy.visit('/configuracoes');
    cy.contains('h1', 'Configurações', { timeout: 10000 }).should('be.visible');
  });

  it('Deve acessar a página de configurações', () => {
    cy.url().should('include', '/configuracoes');
  });

  it('Deve exibir informações de configurações', () => {
    cy.contains('h1', 'Configurações').should('be.visible');
  });

  it('Deve abrir e fechar modal de Informações do Perfil', () => {
    validarAbrirEFecharModal('Informações do Perfil', 'modal-profile-update');
  });

  it('Deve abrir e fechar modal de Segurança', () => {
    validarAbrirEFecharModal('Segurança', 'modal-password-update');
  });

  it('Deve abrir e fechar modal de Excluir Conta', () => {
    validarAbrirEFecharModal('Excluir Conta', 'confirm-user-deletion');
  });
});