class RegiaoPage {
  visitarServicos() {
    cy.contains("a", "Serviços").click();
  }

  selecionarEstado(estado) {
    cy.get('select[wire\\:model\\.live="uf"]')
      .should("be.visible")
      .select(estado);
  }

  selecionarPrimeiraCidade(estado) {
    let ind = 2;
    
    if (estado === "DF") {
       ind = 0;
    }
       
    cy.get('select[wire\\:model="city"]', { timeout: 30000 }) 
      .should("be.visible") 
      .find("option") 
      .should(($options) => { 
        expect($options.length).to.be.greaterThan(1);
      })
       .then(($options) => {
         const $option = $options
          .filter((_, option) => option.value)
          .eq(ind);
          const value = $option.val();
          cy.log(`Selecionando cidade: ${$option.text().trim()}`);
          cy.log(`Value da cidade: ${value}`);
          cy.get('select[wire\\:model="city"]') .select(value);
        });
  }

  confirmarRegiao() {
    cy.contains("button", "Confirmar Região")
      .should("be.visible")
      .click();
  }

  validarRegiao(estado) {
    cy.get('select[wire\\:model\\.live="uf"]')
      .should("have.value", estado);

    cy.get('select[wire\\:model="city"]')
      .should("not.have.value", "");
  }
}

export default new RegiaoPage();