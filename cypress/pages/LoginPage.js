class LoginPage {
  visit() {
    cy.visit('/login');
  }

  fillEmail(email) {
    cy.get('[name="email"]', { timeout: 10000 })
      .should('be.visible')
      .clear()
      .type(email);
  }

  fillPassword(senha) {
    cy.get('[name="senha"]', { timeout: 10000 })
      .should('be.visible')
      .clear()
      .type(senha);
  }

  submit() {
    cy.get('button[type="submit"]', { timeout: 10000 })
      .should('be.visible')
      .click();
  }

  login(email, senha) {
    this.visit();
    this.fillEmail(email);
    this.fillPassword(senha);
    this.submit();
  }
}

export default new LoginPage();