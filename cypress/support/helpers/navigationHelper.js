export function visitWithRetry(targetUrl, options = {}) {
  const attempts = options.attempts ?? 3;
  const timeout = options.timeout ?? 180000;
  const interval = options.interval ?? 4000;

  const isTransientError = (error) =>
    /timeout|network|econn|socket|timed out|temporarily unavailable/i.test(
      error.message || ""
    );

  const visitAttempt = (remaining) => {
    cy.visit(targetUrl, {
      failOnStatusCode: false,
      timeout,
      ...options,
    }).then(
      () => {
        const expectedPath = targetUrl
          .split("?")[0]
          .replace(/^\/+/, "");

        cy.location("pathname", { timeout: 15000 }).should(
          "include",
          expectedPath
        );
      },
      (error) => {
        if (remaining > 1 && isTransientError(error)) {
          cy.wait(interval);
          visitAttempt(remaining - 1);
        } else {
          throw error;
        }
      }
    );
  };

  visitAttempt(attempts);
}
