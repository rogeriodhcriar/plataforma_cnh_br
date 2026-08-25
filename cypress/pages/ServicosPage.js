class ServicosPage {
  acessarPrimeiraHabilitacao() {
  cy.location("origin").then((origin) => {
    const urlEsperada =
      `${origin}/servicos/primeira-habilitacao/apresentacao`;

    cy.contains("a", "Primeira Habilitação", { timeout: 15000 })
      .should("be.visible")
      .should("have.attr", "href", urlEsperada);

    cy.contains("a", "Primeira Habilitação", { timeout: 15000 })
      .click();
  });
  }

  acessarCursoTeoricoEadComplementar() {
    cy.contains("h3", "Curso Teórico EaD Complementar")
      .should("be.visible")
      .parents("div.bg-zinc-50")
      .first()
      .within(() => {
        cy.get(
          'a[href*="/curso-teorico-ead-complementar?id_servicos_itens=3"]'
        )
          .should("be.visible")
          .click();
      });
  }

  acessarProduto(nomeProduto) {
    cy.contains(nomeProduto, { timeout: 15000 })
      .should("be.visible")
      .click();
  }

  validarPreco() {
  cy.contains("h3", "CNH do Brasil Teórico", { timeout: 15000 })
    .should("be.visible")
    .parents("div.flex.flex-col.flex-1")
    .first()
    .within(() => {
      cy.get("span.text-3xl.font-bold.text-zinc-900")
        .should("be.visible");
    });
  }

capturarPreco() {
  return cy
    .contains("h3", "CNH do Brasil Teórico", { timeout: 15000 })
    .should("be.visible")
    .parents("div.flex.flex-col.flex-1")
    .first()
    .find("span.text-3xl.font-bold.text-zinc-900")
    .should("be.visible")
    .invoke("text")
    .then((texto) => {
      const preco = texto
        .replace(/\s/g, "")
        .replace("R$", "")
        .replace(".", "")
        .replace(",", ".");

      const valor = Number(preco);

      if (Number.isNaN(valor)) {
        throw new Error(
          `Não foi possível converter o preço identificado: "${texto}"`
        );
      }

      return valor;
    });
}

  registrarPreco(estado) {
    this.capturarPreco().then((preco) => {
      cy.task(
        "logMessage",
        `Preço identificado para ${estado}: R$ ${preco
          .toFixed(2)
          .replace(".", ",")}`
      );
    });
  }
}

export default new ServicosPage();