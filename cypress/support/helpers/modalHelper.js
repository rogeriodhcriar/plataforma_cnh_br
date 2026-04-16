export function fecharModal(nomeModal) {
  cy.window().then((win) => {
    win.document.dispatchEvent(
      new CustomEvent('modal-close', {
        detail: { name: nomeModal }
      })
    );
  });
}

export function abrirModalPorTitulo(titulo) {
  cy.contains('h3', titulo, { timeout: 10000 })
    .should('be.visible')
    .click();
}

export function validarAbrirEFecharModal(titulo, nomeModal) {
  abrirModalPorTitulo(titulo);

  const modal = `dialog[data-modal="${nomeModal}"]`;

  // valida que abriu
  cy.get(modal, { timeout: 10000 })
    .should('exist')
    .and('be.visible');

  fecharModal(nomeModal);

  // valida que fechou (mais robusto)
  cy.get(modal, { timeout: 10000 })
    .should('exist')
    .and('not.be.visible');
}