export function getCredentials(profile) {
  const ambiente = Cypress.env("ambiente") || "dev";

  return cy.fixture(`environments/${ambiente}.json`).then((data) => {
    const user = data.usuarios?.[profile];

    if (!user) {
      throw new Error(
        `Perfil "${profile}" não encontrado em environments/${ambiente}.json`
      );
    }

    return {
      email: user.email,
      password: user.senha,
    };
  });
}