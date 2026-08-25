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
    // =====================================================
    // CUCUMBER
    // =====================================================

    specPattern: ["cypress/features/**/*.feature"],

    stepDefinitions: "cypress/step_definitions/**/*.steps.js",

    allowCypressEnv: true,

    // =====================================================
    // SETUP NODE EVENTS
    // =====================================================

    async setupNodeEvents(on, config) {
      // ===================================================
      // CUCUMBER
      // ===================================================

      await addCucumberPreprocessorPlugin(on, config);

      // ===================================================
      // ESBUILD
      // ===================================================

      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      // ===================================================
      // AMBIENTE
      // ===================================================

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

      console.log("🌎 AMBIENTE:", ambiente);
      console.log("🌐 BASE URL:", config.baseUrl);

      // ===================================================
      // FUNÇÃO CENTRAL DO DASHBOARD
      // ===================================================

      async function sendDashboardEvent(event) {
        console.log("📊 DASHBOARD EVENT:", event);

        const response = await fetch(
          "http://localhost:3000/live-summary/update",
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify(event),
          }
        );

        if (!response.ok) {
          const body = await response.text();

          throw new Error(
            `Falha ao atualizar live-summary: HTTP ${response.status} - ${body}`
          );
        }

        const data = await response.json();

        console.log("✅ DASHBOARD RESPONSE:", data);

        return data;
      }

      // ===================================================
      // TASKS
      // ===================================================

      on("task", {
        // -------------------------------------------------
        // AUTENTICAÇÃO
        // -------------------------------------------------

        getCredentials({ profile }) {
          return authTasks.getCredentials({
            ambiente,
            profile,
          });
        },

        // -------------------------------------------------
        // LOG
        // -------------------------------------------------

        logMessage(message) {
          console.log(message);

          return null;
        },

        // -------------------------------------------------
        // DASHBOARD
        // -------------------------------------------------

        async dashboardEvent(event) {
          return sendDashboardEvent(event);
        },

        // -------------------------------------------------
        // OUTRAS TASKS
        // -------------------------------------------------

        ...mailTasks,
        ...userTasks,
      });

      // ===================================================
      // RESULTADO FINAL DA SPEC
      // ===================================================

      on("after:spec", async (spec, results) => {
        console.log("");
        console.log("========================================");
        console.log("🏁 SPEC FINALIZADA");
        console.log("========================================");

        console.log("📄 SPEC:", spec.name);

        console.log(
          "🧪 TOTAL DE TESTES:",
          results.tests?.length || 0
        );

        console.log("🧪 RESULTADOS:", results.tests);

        console.log("========================================");

        // -------------------------------------------------
        // GARANTE QUE EXISTEM TESTES
        // -------------------------------------------------

        if (!results.tests || results.tests.length === 0) {
          console.log("⚠️ Nenhum teste encontrado na spec.");

          return;
        }

        // -------------------------------------------------
        // PROCESSA CADA TESTE
        // -------------------------------------------------

        for (const test of results.tests) {
          const testName =
            test.title[test.title.length - 1];

          const status =
            test.state === "passed"
              ? "passed"
              : "failed";

          console.log("");
          console.log("🧪 TESTE:", testName);
          console.log("🧪 ESTADO REAL:", test.state);
          console.log("🧪 STATUS FINAL:", status);

          // ------------------------------------------------
          // ENVIA FINISH
          // ------------------------------------------------

          await sendDashboardEvent({
            type: "finish",
            test: testName,
            status,
            environment: ambiente,
          });

          console.log("✅ FINISH ENVIADO:", testName);
        }

        console.log("");
        console.log("========================================");
        console.log("🏁 DASHBOARD ATUALIZADO");
        console.log("========================================");
      });

      // ===================================================
      // RETORNA CONFIG
      // ===================================================

      return config;
    },

    // =====================================================
    // CYPRESS
    // =====================================================

    chromeWebSecurity: false,

    pageLoadTimeout: 180000,

    // =====================================================
    // REPORTER
    // =====================================================

    reporter: "mochawesome",

    reporterOptions: {
      reportDir: "cypress/reports",
      overwrite: false,
      html: false,
      json: true,
    },
  },
});