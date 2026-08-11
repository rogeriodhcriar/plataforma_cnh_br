describe("Validação MailSlurp", () => {
  it("deve conseguir criar uma inbox", () => {
    cy.task("createInbox").then((inbox) => {
      expect(inbox).to.have.property("id");
      expect(inbox.id).to.be.a("string").and.not.be.empty;

      cy.log(`MailSlurp OK - inbox criada: ${inbox.id}`);
    });
  });
});