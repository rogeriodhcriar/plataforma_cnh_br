function getCredentials({ ambiente, profile }) {
  const prefix = ambiente.toUpperCase();

  const credentials = {
    aluno: {
      email: process.env[`${prefix}_ALUNO_EMAIL`],
      password: process.env[`${prefix}_ALUNO_PASSWORD`],
    },

    instrutor: {
      email: process.env[`${prefix}_INSTRUTOR_EMAIL`],
      password: process.env[`${prefix}_INSTRUTOR_PASSWORD`],
    },

    cfc: {
      email: process.env[`${prefix}_CFC_EMAIL`],
      password: process.env[`${prefix}_CFC_PASSWORD`],
    },
  };

  const user = credentials[profile];

  if (!user) {
    throw new Error(
      `Perfil "${profile}" não encontrado para o ambiente "${ambiente}".`
    );
  }

  if (!user.email || !user.password) {
    throw new Error(
      `Credenciais incompletas para o perfil "${profile}" no ambiente "${ambiente}".`
    );
  }

  return user;
}

module.exports = {
  getCredentials,
};