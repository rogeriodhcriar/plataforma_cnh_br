class LoginPage {
  visit() {
    cy.visit('/login');
    cy.step('Visitando página de login');
  }

  fillEmail(email) {
    cy.get('[name="email"]', { timeout: 10000 })
      .should('be.visible')
      .clear()
      .type(email);
    cy.step('Preenchendo campo de email');
  }

  fillPassword(senha) {
    cy.get('[name="senha"]', { timeout: 10000 }).should('be.visible').clear().type(senha + '{enter}');
    cy.step('Preenchendo campo de senha');
  }

  submit() {
    cy.get('button').first().click();
    cy.step('Clicando no botão de submit');
  }

  login(email, senha) {
    this.fillEmail(email);
    this.fillPassword(senha);
  }
}

export default new LoginPage();