export function getDashboard(profile) {
  return cy.fixture("dashboards.json").then((data) => {
    const dashboard = data[profile];

    if (!dashboard) {
      throw new Error(
        `Dashboard do perfil "${profile}" não encontrado.`
      );
    }

    return dashboard;
  });
}