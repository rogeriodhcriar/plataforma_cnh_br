import "./commands";
import { registerExceptionHandler } from "./exceptions";

registerExceptionHandler();

Cypress.on("uncaught:exception", (err) => {
  const ignoredPatterns = [
    /Cannot read properties of null/i,
    /Invalid left-hand side in assignment/i,
    /Livewire/i,
    /alpinejs/i,
    /ResizeObserver/i,
    /getLayoutMap/i,
    /showModal is not defined/i,
    /categories is not defined/i,
    /selectedCategory is not defined/i,
    /isLoading is not defined/i,
    /showMatriculaModal is not defined/i,
    /tituloItem is not defined/i
  ];

  const shouldIgnore = ignoredPatterns.some((pattern) =>
    pattern.test(err.message)
  );

  if (shouldIgnore) {
    Cypress.log({
      name: "IGNORED ERROR",
      message: err.message
    });

    return false;
  }

  // Muito importante:
  // não retornar false para erros desconhecidos.
});