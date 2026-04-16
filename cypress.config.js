const { defineConfig } = require('cypress');
const dotenv = require('dotenv');
const mailTasks = require('./cypress/support/tasks/mailTasks');
const userTasks = require('./cypress/support/tasks/userTasks');

dotenv.config();

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      const ambiente = config.env.ambiente || 'dev';

      if (!['dev', 'prod'].includes(ambiente)) {
        throw new Error(`Ambiente inválido: ${ambiente}. Use "dev" ou "prod".`);
      }

      config.baseUrl =
        ambiente === 'dev'
          ? 'https://devds.plataformacnhdobrasil.com.br'
          : 'https://plataformacnhdobrasil.com.br';

      on('task', {
        logMessage(message) {
          console.log(message);
          return null;
        },
        ...mailTasks,
        ...userTasks
      });

      config.env.ambiente = ambiente;

      return config;
    },

    chromeWebSecurity: false,

    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports',
      overwrite: false,
      html: false,
      json: true
    }
  }
});