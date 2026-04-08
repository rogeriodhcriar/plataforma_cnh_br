class LoginPage {
  visit(baseUrl) {
    cy.visit(`${baseUrl}/login`);
    cy.task('logMessage', 'Visitando página de login');
  }

  fillEmail(email) {
    cy.get('#email').clear().type(email);
    cy.task('logMessage', 'Preenchendo campo de email');
  }

  fillPassword(senha) {
    cy.get('#senha').clear().type(senha);
    cy.task('logMessage', 'Preenchendo campo de senha');

  }

  submit() {
    cy.get('button[type="submit"]').click();
    cy.task('logMessage', 'Clicando no botão de submit');
  }

  login(email, senha) {
    this.fillEmail(email);
    this.fillPassword(senha);
    this.submit();
  }
}

export default new LoginPage();