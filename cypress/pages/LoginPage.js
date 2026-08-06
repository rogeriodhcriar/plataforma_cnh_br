class LoginPage {
  elements = {
    email: () => cy.get('[name="email"]'),
    password: () => cy.get('[name="senha"]'),
    submitButton: () => cy.get('button[type="submit"]'),
    errorMessage: () => cy.get('.alert-danger'), // ajustar conforme a aplicação
    dashboard: () => cy.url().should('include', '/dashboard')
  };

  /**
   * Navega para a página de login
   */
  visit() {
    cy.visit('/login');
  }

  /**
   * Preenche o e-mail
   * @param {string} email
   */
  fillEmail(email) {
    this.elements.email()
      .should('be.visible')
      .clear()
      .type(email);
  }

  /**
   * Preenche a senha
   * @param {string} password
   */
  fillPassword(password) {
    this.elements.password()
      .should('be.visible')
      .clear()
      .type(password, { log: false });
  }

  /**
   * Clica no botão Entrar
   */
  submit() {
    this.elements.submitButton()
      .should('be.enabled')
      .click();
  }

  /**
   * Realiza o login
   * @param {{email: string, password: string}} user
   */
  login(user) {
    this.visit();
    this.fillEmail(user.email);
    this.fillPassword(user.password);
    this.submit();
  }

  fillCredentials(emailOrUser, password) {
  if (typeof emailOrUser === "object") {
    this.fillEmail(emailOrUser.email);
    this.fillPassword(emailOrUser.password);
    return;
  }

  this.fillEmail(emailOrUser);
  this.fillPassword(password);
}

  /**
   * Valida login realizado com sucesso
   */
  validateLoginSuccess() {
    this.elements.dashboard();
  }

  /**
   * Valida mensagem de erro
   * @param {string} message
   */
  validateLoginError(message) {
    this.elements.errorMessage()
      .should('be.visible')
      .and('contain', message);
  }
}

export default new LoginPage();