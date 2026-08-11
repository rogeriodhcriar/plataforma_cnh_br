const { defineConfig } = require("cypress");
const dotenv = require("dotenv");

const mailTasks = require("./cypress/support/tasks/mailTasks");
const userTasks = require("./cypress/support/tasks/userTasks");
const authTasks = require("./cypress/support/tasks/authTasks");

const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");

const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");

const {
  createEsbuildPlugin,
} = require("@badeball/cypress-cucumber-preprocessor/esbuild");

dotenv.config();

module.exports = defineConfig({
  e2e: {
    specPattern: ["cypress/features/**/*.feature"],

    // Necessário atualmente porque o Cucumber preprocessor
    // utiliza Cypress.env() internamente.
    allowCypressEnv: true,

    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);

      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      const ambiente = config.env.ambiente || "dev";

      if (!["dev", "prod"].includes(ambiente)) {
        throw new Error(
          `Ambiente inválido: ${ambiente}. Use "dev" ou "prod".`
        );
      }

      config.baseUrl =
        ambiente === "dev"
          ? "https://devds.plataformacnhdobrasil.com.br"
          : "https://plataformacnhdobrasil.com.br";

      config.env.ambiente = ambiente;

      on("task", {
        logMessage(message) {
          console.log(message);
          return null;
        },

        ...mailTasks,
        ...userTasks,
        ...authTasks,
      });

      return config;
    },

    chromeWebSecurity: false,

    pageLoadTimeout: 180000,

    reporter: "mochawesome",

    reporterOptions: {
      reportDir: "cypress/reports",
      overwrite: false,
      html: false,
      json: true,
    },
  },
});