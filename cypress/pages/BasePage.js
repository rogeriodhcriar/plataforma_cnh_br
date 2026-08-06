class BasePage {

    visit(url){
        cy.visit(url);
    }

    get(selector){
        return cy.get(selector);
    }

}