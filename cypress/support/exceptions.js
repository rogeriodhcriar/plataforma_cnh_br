const KNOWN_APPLICATION_ERRORS = [
  "Cannot read properties of null (reading 'value')",
  "Invalid left-hand side in assignment",
  "Alpine Expression Error",
];

export function registerExceptionHandler() {
  Cypress.on("uncaught:exception", (err) => {
    if (
      KNOWN_APPLICATION_ERRORS.some((error) =>
        err.message.includes(error)
      )
    ) {
      Cypress.log({
        name: "Known App Error",
        message: err.message,
      });

      return false;
    }
  });
}