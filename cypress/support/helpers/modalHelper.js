export function abrirModalPorTitulo(titulo) {
  cy.contains('h3', titulo, { timeout: 10000 })
    .should('be.visible')
    .click();
}

export function fecharModal(nomeModal) {
  cy.window().then((win) => {
    win.document.dispatchEvent(
      new win.CustomEvent('modal-close', {
        detail: nomeModal ? { name: nomeModal } : {}
      })
    );
  });
}

export function validarAbrirEFecharModal(titulo, nomeModal) {
  abrirModalPorTitulo(titulo);

  const seletor = nomeModal ? `dialog[data-modal="${nomeModal}"]` : 'dialog:visible';

  cy.get(seletor, { timeout: 10000 })
    .should('exist')
    .and('be.visible');

  fecharModal(nomeModal);

  if (nomeModal) {
    cy.get(seletor, { timeout: 10000 })
      .should('exist')
      .and('not.be.visible');
  } else {
    cy.get('dialog:visible', { timeout: 10000 }).should('have.length', 0);
  }
}