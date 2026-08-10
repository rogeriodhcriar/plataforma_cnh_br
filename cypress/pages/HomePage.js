class HomePage {
  visit() {
    cy.visit('/');
    cy.contains('h1', 'Jornada', { timeout: 10000 }).should('be.visible');
  }

  clickMenuLink(linkText) {
    cy.contains('a', linkText, { timeout: 10000 })
      .should('be.visible')
      .click();
  }

  validatePage(pageName) {
    const pages = {
      'Como funciona': {
        url: '/como-funciona',
        title: 'Como funciona a Plataforma CNH do Brasil'
      },
      'Conheça a Criar': {
        url: '/conheca-criar',
        title: 'Conheça o GRUPO CRIAR'
      }
    };

    const page = pages[pageName];

    if (!page) {
      throw new Error(`Página "${pageName}" não configurada no HomePage.`);
    }

    cy.url().should('include', page.url);
    cy.contains('h1', page.title, { timeout: 10000 }).should('be.visible');
  }
}

export default new HomePage();
