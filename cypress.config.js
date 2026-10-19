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

const {
  saveExecution,
} = require("./cypress/support/history/historyManager");

dotenv.config();

module.exports = defineConfig({
  e2e: {
    // =====================================================
    // CUCUMBER
    // =====================================================

    specPattern: [
      "cypress/features/**/*.feature",
    ],

    stepDefinitions:
      "cypress/step_definitions/**/*.steps.js",

    allowCypressEnv: true,

    // =====================================================
    // SETUP NODE EVENTS
    // =====================================================

    async setupNodeEvents(on, config) {

      // ===================================================
      // CUCUMBER
      // ===================================================

      await addCucumberPreprocessorPlugin(
        on,
        config
      );

      // ===================================================
      // ESBUILD
      // ===================================================

      on(
        "file:preprocessor",
        createBundler({
          plugins: [
            createEsbuildPlugin(config),
          ],
        })
      );

      // ===================================================
      // AMBIENTE
      // ===================================================

      const ambiente =
        config.env.ambiente || "dev";

      if (
        ![
          "dev",
          "prod",
        ].includes(ambiente)
      ) {
        throw new Error(
          `Ambiente inválido: ${ambiente}. Use "dev" ou "prod".`
        );
      }

      // ===================================================
      // BASE URL
      // ===================================================

      config.baseUrl =
        ambiente === "dev"
          ? "https://devds.plataformacnhdobrasil.com.br"
          : "https://plataformacnhdobrasil.com.br";

      config.env.ambiente =
        ambiente;

      // ===================================================
      // LOG DO AMBIENTE
      // ===================================================

      console.log("");

      console.log(
        "========================================"
      );

      console.log(
        "🌎 AMBIENTE:",
        ambiente
      );

      console.log(
        "🌐 BASE URL:",
        config.baseUrl
      );

      console.log(
        "========================================"
      );

      console.log("");

      // ===================================================
      // FUNÇÃO CENTRAL DO DASHBOARD
      // ===================================================

      async function sendDashboardEvent(
        event
      ) {

        console.log(
          "📊 DASHBOARD EVENT:",
          event
        );

        try {

          const response =
            await fetch(
              "http://localhost:3000/live-summary/update",
              {
                method: "POST",

                headers: {
                  "Content-Type":
                    "application/json",
                },

                body:
                  JSON.stringify(event),
              }
            );

          if (!response.ok) {

            const body =
              await response.text();

            throw new Error(
              `Falha ao atualizar live-summary: HTTP ${response.status} - ${body}`
            );
          }

          const data =
            await response.json();

          console.log(
            "✅ DASHBOARD RESPONSE:",
            data
          );

          return data;

        } catch (error) {

          console.error(
            "❌ ERRO AO ENVIAR EVENTO PARA O DASHBOARD:"
          );

          console.error(
            error.message
          );

          throw error;
        }
      }

      // ===================================================
      // TASKS
      // ===================================================

      on("task", {

        // -------------------------------------------------
        // AUTENTICAÇÃO
        // -------------------------------------------------

        getCredentials({
          profile,
        }) {

          return authTasks.getCredentials({
            ambiente,
            profile,
          });
        },

        // -------------------------------------------------
        // LOG
        // -------------------------------------------------

        logMessage(message) {

          console.log(
            message
          );

          return null;
        },

        // -------------------------------------------------
        // DASHBOARD
        // -------------------------------------------------

        async dashboardEvent(
          event
        ) {

          return sendDashboardEvent(
            event
          );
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

      on(
        "after:spec",
        async (
          spec,
          results
        ) => {

          console.log("");

          console.log(
            "========================================"
          );

          console.log(
            "🏁 SPEC FINALIZADA"
          );

          console.log(
            "📄 SPEC:",
            spec.name
          );

          console.log(
            "🌎 AMBIENTE:",
            ambiente
          );

          console.log(
            "🧪 TOTAL DE TESTES:",
            results.tests?.length || 0
          );

          console.log(
            "========================================"
          );

          console.log(
            "🧪 RESULTADOS:",
            results.tests
          );

          // =============================================
          // GARANTE QUE EXISTEM TESTES
          // =============================================

          if (
            !results.tests ||
            results.tests.length === 0
          ) {

            console.log(
              "⚠️ Nenhum teste encontrado na spec."
            );

            return;
          }

          // =============================================
          // PROCESSA CADA TESTE
          // =============================================

          for (
            const test
            of results.tests
          ) {

            // -------------------------------------------
            // NOME DO TESTE
            // -------------------------------------------

            const testName =
              test.title[
                test.title.length - 1
              ];

            // -------------------------------------------
            // ESTADO REAL DO CYPRESS
            // -------------------------------------------

            const status =
              test.state === "passed"
                ? "passed"
                : "failed";

            console.log("");

            console.log(
              "🧪 TESTE:",
              testName
            );

            console.log(
              "🧪 ESTADO REAL DO CYPRESS:",
              test.state
            );

            console.log(
              "🧪 STATUS FINAL:",
              status
            );

            // =========================================
            // ENVIA FINISH PARA O DASHBOARD
            // =========================================

            try {

              await sendDashboardEvent({
                type: "finish",

                test:
                  testName,

                spec:
                  spec.name,

                status,

                environment:
                  ambiente,
              });

              console.log(
                "✅ FINISH ENVIADO:",
                testName
              );

            } catch (error) {

              console.error(
                "❌ ERRO AO ENVIAR FINISH:",
                testName
              );

              console.error(
                error.message
              );
            }
          }

          // =================================================
          // CALCULA RESULTADOS DA EXECUÇÃO
          // =================================================

          const total =
            results.tests.length;

          const approved =
            results.tests.filter(
              (test) =>
                test.state === "passed"
            ).length;

          const failed =
            results.tests.filter(
              (test) =>
                test.state === "failed"
            ).length;

          const successRate =
            total > 0
              ? Number(
                  (
                    (approved / total) *
                    100
                  ).toFixed(2)
                )
              : 0;

          // =================================================
          // MONTA OBJETO DO HISTÓRICO
          // =================================================

          const execution = {

            date:
              new Date().toISOString(),

            environment:
              ambiente,

            spec:
              spec.name,

            total,

            approved,

            failed,

            successRate,

            tests:
              results.tests.map(
                (test) => ({

                  name:
                    test.title[
                      test.title.length - 1
                    ],

                  status:
                    test.state === "passed"
                      ? "passed"
                      : "failed",
                })
              ),
          };

          // =================================================
          // SALVA NO HISTÓRICO
          // =================================================

          console.log("");

          console.log(
            "========================================"
          );

          console.log(
            "📚 SALVANDO EXECUÇÃO NO HISTÓRICO"
          );

          console.log(
            "========================================"
          );

          try {

            saveExecution(
              execution
            );

            console.log(
              "✅ EXECUÇÃO SALVA NO HISTÓRICO"
            );

          } catch (error) {

            console.error(
              "❌ ERRO AO SALVAR HISTÓRICO:"
            );

            console.error(
              error.message
            );
          }

          // =================================================
          // RESUMO
          // =================================================

          console.log("");

          console.log(
            "========================================"
          );

          console.log(
            "📊 RESUMO DA EXECUÇÃO"
          );

          console.log(
            "========================================"
          );

          console.log(
            "📄 Spec:",
            spec.name
          );

          console.log(
            "🌎 Ambiente:",
            ambiente
          );

          console.log(
            "🧪 Total:",
            total
          );

          console.log(
            "✅ Aprovados:",
            approved
          );

          console.log(
            "❌ Reprovados:",
            failed
          );

          console.log(
            "📈 Taxa de sucesso:",
            `${successRate}%`
          );

          console.log(
            "========================================"
          );

          console.log("");

          console.log(
            "========================================"
          );

          console.log(
            "🏁 DASHBOARD ATUALIZADO"
          );

          console.log(
            "📚 HISTÓRICO ATUALIZADO"
          );

          console.log(
            "========================================"
          );

          console.log("");
        }
      );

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

    reporter:
      "mochawesome",

    reporterOptions: {

      reportDir:
        "cypress/reports",

      overwrite:
        false,

      html:
        false,

      json:
        true,
    },
  },
});