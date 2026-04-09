import './commands';

/*before(() => {
  cy.task('clearLogOnce');
});*/

Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes("Cannot read properties of null") || err.name === 'ReferenceError' || err.name === 'SyntaxError') {
    return false;
  }
});