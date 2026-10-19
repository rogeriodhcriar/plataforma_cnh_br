const express = require('express');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// ======================================================
// CAMINHOS
// ======================================================

const summaryPath = path.join(
  __dirname,
  'cypress',
  'reports',
  'summary.json'
);

// ======================================================
// CONTROLE DA EXECUÇÃO
// ======================================================

let runningProcess = null;
let isRunning = false;
let currentEnvironment = null;

// ======================================================
// CONTROLE DOS TESTES FINALIZADOS
// Evita contar o mesmo finish duas vezes
// ======================================================

const finishedTests = new Set();

// ======================================================
// RESUMO EM TEMPO REAL
// ======================================================

let liveSummary = {
  totalTests: 0,
  approved: 0,
  reprovados: 0,
  successRate: 0,
  environment: null,
  currentTest: null
};

// ======================================================
// MIDDLEWARE
// ======================================================

app.use(express.static(__dirname));
app.use(express.json());

// ======================================================
// DASHBOARD
// ======================================================

app.get('/', (req, res) => {
  res.sendFile(
    path.join(__dirname, 'dashboard.html')
  );
});

// ======================================================
// STATUS DA EXECUÇÃO
// ======================================================

app.get('/status', (req, res) => {
  res.setHeader(
    'Cache-Control',
    'no-store'
  );

  res.json({
    running: isRunning,
    environment: currentEnvironment
  });
});

// ======================================================
// RESUMO EM TEMPO REAL
// ======================================================

app.get('/live-summary', (req, res) => {
  res.setHeader(
    'Cache-Control',
    'no-store'
  );

  res.json({
    running: isRunning,
    environment: currentEnvironment,
    ...liveSummary
  });
});

// ======================================================
// ATUALIZAÇÃO DO RESUMO EM TEMPO REAL
// ======================================================

app.post(
  '/live-summary/update',
  (req, res) => {
    try {

      console.log('');
      console.log(
        '📥 LIVE SUMMARY EVENT:'
      );

      console.log(
        JSON.stringify(
          req.body,
          null,
          2
        )
      );

      const {
        type,
        test,
        status,
        environment
      } = req.body;

      // ==================================================
      // VALIDAÇÃO DO EVENTO
      // ==================================================

      if (!type) {

        console.log(
          '❌ Evento sem type.'
        );

        return res.status(400).json({
          error:
            'Campo "type" é obrigatório.'
        });
      }

      // ==================================================
      // TESTE INICIADO
      // ==================================================

      if (type === 'start') {

        liveSummary.totalTests++;

        liveSummary.environment =
          environment ||
          currentEnvironment;

        liveSummary.currentTest = {
          name: test || null,
          environment:
            environment ||
            currentEnvironment
        };

        console.log(
          `🟢 TESTE INICIADO: ${test}`
        );

        console.log(
          `🌎 AMBIENTE: ${
            environment ||
            currentEnvironment
          }`
        );

        console.log(
          `📈 Total de testes iniciados: ${
            liveSummary.totalTests
          }`
        );

        return res.json({
          success: true,
          message:
            'Teste iniciado.',
          liveSummary
        });
      }

      // ==================================================
      // TESTE FINALIZADO
      // ==================================================

      if (type === 'finish') {

        // -----------------------------------------------
        // IDENTIFICADOR ÚNICO DO TESTE
        // -----------------------------------------------

        const testKey =
          `${environment || currentEnvironment}:${test}`;

        // -----------------------------------------------
        // EVITA DUPLICIDADE
        // -----------------------------------------------

        if (finishedTests.has(testKey)) {

          console.log(
            `⚠️ Evento duplicado ignorado: ${testKey}`
          );

          return res.json({
            success: true,
            message:
              'Evento duplicado ignorado.',
            liveSummary
          });
        }

        finishedTests.add(testKey);

        // -----------------------------------------------
        // NORMALIZA STATUS
        // -----------------------------------------------

        const normalizedStatus =
          String(status || '')
            .trim()
            .toLowerCase();

        // -----------------------------------------------
        // CONTABILIZA RESULTADO
        // -----------------------------------------------

        if (
          normalizedStatus === 'passed' ||
          normalizedStatus === 'pass'
        ) {

          liveSummary.approved++;

        } else {

          liveSummary.reprovados++;

        }

        // -----------------------------------------------
        // CALCULA TAXA DE SUCESSO
        // -----------------------------------------------

        liveSummary.successRate =
          liveSummary.totalTests > 0
            ? Number(
                (
                  (
                    liveSummary.approved /
                    liveSummary.totalTests
                  ) * 100
                ).toFixed(2)
              )
            : 0;

        // -----------------------------------------------
        // LOG
        // -----------------------------------------------

        console.log(
          `🏁 TESTE FINALIZADO: ${test}`
        );

        console.log(
          `🌎 AMBIENTE: ${
            environment ||
            currentEnvironment
          }`
        );

        console.log(
          `📊 Resultado recebido: ${status}`
        );

        console.log(
          `📊 Resultado normalizado: ${
            normalizedStatus
          }`
        );

        console.log(
          `📈 Total: ${
            liveSummary.totalTests
          } | ` +
          `Aprovados: ${
            liveSummary.approved
          } | ` +
          `Reprovados: ${
            liveSummary.reprovados
          } | ` +
          `Taxa: ${
            liveSummary.successRate
          }%`
        );

        // -----------------------------------------------
        // LIMPA TESTE ATUAL
        // -----------------------------------------------

        liveSummary.currentTest = null;

        return res.json({
          success: true,
          message:
            'Teste finalizado.',
          liveSummary
        });
      }

      // ==================================================
      // TIPO INVÁLIDO
      // ==================================================

      return res.status(400).json({
        error:
          `Tipo de evento inválido: ${type}`
      });

    } catch (error) {

      console.error(
        '❌ ERRO NO LIVE SUMMARY:',
        error
      );

      return res.status(500).json({
        error: error.message
      });
    }
  }
);

// ======================================================
// RESUMO FINAL
// ======================================================

app.get('/summary', (req, res) => {

  res.setHeader(
    'Cache-Control',
    'no-store'
  );

  try {

    if (!fs.existsSync(summaryPath)) {

      return res.json({
        totalTests: 0,
        approved: 0,
        reprovados: 0,
        successRate: 0,
        generatedAt: null
      });
    }

    const summary = JSON.parse(
      fs.readFileSync(
        summaryPath,
        'utf8'
      )
    );

    res.json(summary);

  } catch (error) {

    console.error(
      '❌ Erro ao carregar summary:',
      error
    );

    res.status(500).json({
      error: error.message
    });
  }
});

// ======================================================
// EXECUTAR TESTES
// ======================================================

app.post(
  '/run-test',
  (req, res) => {

    const { env } = req.body;

    // ==================================================
    // VALIDAÇÃO DO AMBIENTE
    // ==================================================

    if (
      ![
        'dev',
        'prod',
        'all'
      ].includes(env)
    ) {

      return res.status(400).json({
        error:
          'Ambiente inválido. Use dev, prod ou all.'
      });
    }

    // ==================================================
    // VERIFICA EXECUÇÃO EXISTENTE
    // ==================================================

    if (isRunning) {

      return res.status(409).json({
        error:
          'Já existe uma execução em andamento.'
      });
    }

    // ==================================================
    // DEFINE COMANDO
    // ==================================================

    let command;

    switch (env) {

      case 'dev':
        command =
          'npm run test:report:dev';
        break;

      case 'prod':
        command =
          'npm run test:report:prod';
        break;

      case 'all':
        command =
          'npm run test:report:all';
        break;

      default:

        return res.status(400).json({
          error:
            'Ambiente inválido.'
        });
    }

    // ==================================================
    // INICIA EXECUÇÃO
    // ==================================================

    isRunning = true;

    currentEnvironment = env;

    // ==================================================
    // ZERA RESUMO
    // ==================================================

    liveSummary = {
      totalTests: 0,
      approved: 0,
      reprovados: 0,
      successRate: 0,
      environment: env,
      currentTest: null
    };

    // ==================================================
    // LIMPA TESTES FINALIZADOS
    // ==================================================

    finishedTests.clear();

    // ==================================================
    // LOG
    // ==================================================

    console.log('');

    console.log(
      '========================================'
    );

    console.log(
      `🚀 Iniciando execução em ${
        env.toUpperCase()
      }...`
    );

    console.log(
      `📦 Comando: ${command}`
    );

    console.log(
      '========================================'
    );

    console.log('');

    // ==================================================
    // SPAWN
    // ==================================================

    runningProcess = spawn(
      command,
      {
        shell: true,
        cwd: __dirname,
        env: {
          ...process.env
        }
      }
    );

    // ==================================================
    // RESPOSTA STREAMING
    // ==================================================

    res.setHeader(
      'Content-Type',
      'text/plain; charset=utf-8'
    );

    res.setHeader(
      'Cache-Control',
      'no-cache'
    );

    // ==================================================
    // STDOUT
    // ==================================================

    runningProcess.stdout.on(
      'data',
      (data) => {

        const output =
          data.toString();

        console.log(
          output
        );

        if (!res.writableEnded) {

          res.write(
            output
          );

        }
      }
    );

    // ==================================================
    // STDERR
    // ==================================================

    runningProcess.stderr.on(
      'data',
      (data) => {

        const output =
          data.toString();

        console.error(
          output
        );

        if (!res.writableEnded) {

          res.write(
            output
          );

        }
      }
    );

    // ==================================================
    // PROCESSO FINALIZADO
    // ==================================================

    runningProcess.on(
      'close',
      (code) => {

        console.log('');

        console.log(
          '========================================'
        );

        console.log(
          `🏁 Processo finalizado. Código: ${code}`
        );

        console.log(
          '========================================'
        );

        // -----------------------------------------------
        // ATUALIZA CONTROLE
        // -----------------------------------------------

        isRunning = false;

        runningProcess = null;

        // -----------------------------------------------
        // LIMPA TESTE ATUAL
        // -----------------------------------------------

        liveSummary.currentTest = null;

        // -----------------------------------------------
        // LOG DO RESUMO
        // -----------------------------------------------

        console.log('');

        console.log(
          '📊 RESUMO FINAL DA EXECUÇÃO'
        );

        console.log(
          `🌎 Ambiente: ${
            liveSummary.environment
          }`
        );

        console.log(
          `🧪 Total: ${
            liveSummary.totalTests
          }`
        );

        console.log(
          `✅ Aprovados: ${
            liveSummary.approved
          }`
        );

        console.log(
          `❌ Reprovados: ${
            liveSummary.reprovados
          }`
        );

        console.log(
          `📈 Taxa de sucesso: ${
            liveSummary.successRate
          }%`
        );

        console.log('');

        // -----------------------------------------------
        // RETORNO PARA O DASHBOARD
        // -----------------------------------------------

        if (!res.writableEnded) {

          res.end(
            `\nProcesso finalizado com código ${code}\n` +
            `Resumo: ${
              liveSummary.totalTests
            } testes | ` +
            `aprovados: ${
              liveSummary.approved
            } | ` +
            `reprovados: ${
              liveSummary.reprovados
            } | ` +
            `taxa: ${
              liveSummary.successRate
            }%`
          );

        }
      }
    );

    // ==================================================
    // ERRO AO INICIAR PROCESSO
    // ==================================================

    runningProcess.on(
      'error',
      (error) => {

        console.error(
          '❌ Erro ao iniciar processo:',
          error
        );

        isRunning = false;

        runningProcess = null;

        liveSummary.currentTest = null;

        if (!res.writableEnded) {

          res.end(
            `\nErro ao iniciar o processo: ${
              error.message
            }`
          );

        }
      }
    );
  }
);

// ======================================================
// START SERVER
// ======================================================

app.listen(
  PORT,
  () => {

    console.log('');

    console.log(
      '========================================'
    );

    console.log(
      `🚀 Dashboard disponível em http://localhost:${PORT}`
    );

    console.log(
      '========================================'
    );

    console.log('');
  }
);