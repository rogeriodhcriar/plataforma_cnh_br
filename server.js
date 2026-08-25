const express = require('express');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

const summaryPath = path.join(
  __dirname,
  'cypress',
  'reports',
  'summary.json'
);

let runningProcess = null;
let isRunning = false;
let currentEnvironment = null;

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
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// ======================================================
// STATUS DA EXECUÇÃO
// ======================================================

app.get('/status', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  res.json({
    running: isRunning,
    environment: currentEnvironment
  });
});

// ======================================================
// RESUMO EM TEMPO REAL
// ======================================================

app.get('/live-summary', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  res.json({
    running: isRunning,
    environment: currentEnvironment,
    ...liveSummary
  });
});

// ======================================================
// ATUALIZAÇÃO DO RESUMO EM TEMPO REAL
// ======================================================

app.post('/live-summary/update', (req, res) => {
  try {
    console.log(
      '📥 LIVE SUMMARY EVENT:',
      JSON.stringify(req.body, null, 2)
    );

    const {
      type,
      test,
      status,
      environment
    } = req.body;

    // ==================================================
    // VALIDAÇÃO
    // ==================================================

    if (!type) {
      console.log('❌ Evento sem type.');

      return res.status(400).json({
        error: 'Campo "type" é obrigatório.'
      });
    }

    // ==================================================
    // TESTE INICIADO
    // ==================================================

    if (type === 'start') {
      liveSummary.totalTests++;
      liveSummary.environment =
        environment || currentEnvironment;

      liveSummary.currentTest =
        test || null;

      console.log(
        `🟢 TESTE INICIADO: ${liveSummary.currentTest}`
      );

      console.log(
        `🌎 AMBIENTE: ${liveSummary.environment}`
      );

      console.log(
        `📈 Total de testes iniciados: ${liveSummary.totalTests}`
      );

      return res.json({
        success: true,
        message: 'Teste iniciado.',
        liveSummary
      });
    }

    // ==================================================
    // TESTE FINALIZADO
    // ==================================================

    if (type === 'finish') {
      if (status === 'passed') {
        liveSummary.approved++;
      } else {
        liveSummary.reprovados++;
      }

      liveSummary.successRate =
        liveSummary.totalTests > 0
          ? Number(
              (
                (liveSummary.approved /
                  liveSummary.totalTests) *
                100
              ).toFixed(2)
            )
          : 0;

      console.log(
        `🏁 TESTE FINALIZADO: ${test}`
      );

      console.log(
        `📊 Resultado: ${status}`
      );

      console.log(
        `📈 Total: ${liveSummary.totalTests} | ` +
        `Aprovados: ${liveSummary.approved} | ` +
        `Reprovados: ${liveSummary.reprovados} | ` +
        `Taxa: ${liveSummary.successRate}%`
      );

      // O teste terminou.
      liveSummary.currentTest = null;



      return res.json({
        success: true,
        message: 'Teste finalizado.',
        liveSummary
      });
    }

    // ==================================================
    // TIPO DE EVENTO INVÁLIDO
    // ==================================================

    return res.status(400).json({
      error: `Tipo de evento inválido: ${type}`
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
});

// ======================================================
// RESUMO FINAL
// ======================================================

app.get('/summary', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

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
      fs.readFileSync(summaryPath, 'utf8')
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

app.post('/run-test', (req, res) => {
  const { env } = req.body;

  // ==================================================
  // VALIDAÇÃO DO AMBIENTE
  // ==================================================

  if (!['dev', 'prod', 'all'].includes(env)) {
    return res.status(400).json({
      error:
        'Ambiente inválido. Use dev, prod ou all.'
    });
  }

  // ==================================================
  // VERIFICA SE JÁ EXISTE EXECUÇÃO
  // ==================================================

  if (isRunning) {
    return res.status(409).json({
      error:
        'Já existe uma execução em andamento.'
    });
  }

  // ==================================================
  // DEFINE O COMANDO
  // ==================================================

  let command = 'npm run test:report:dev';

  if (env === 'prod') {
    command = 'npm run test:report:prod';
  }

  if (env === 'all') {
    command = 'npm run test:report:all';
  }

  // ==================================================
  // INICIA NOVA EXECUÇÃO
  // ==================================================

  isRunning = true;
  currentEnvironment = env;

  // Zera o resumo da nova execução
  liveSummary = {
    totalTests: 0,
    approved: 0,
    reprovados: 0,
    successRate: 0,
    environment: env,
    currentTest: null
  };

  console.log(
    `🚀 Iniciando execução: ${env}`
  );

  // ==================================================
  // SPAWN
  // ==================================================

  runningProcess = spawn(command, {
    shell: true,
    cwd: __dirname
  });

  // ==================================================
  // RESPOSTA STREAMING
  // ==================================================

  res.setHeader(
    'Content-Type',
    'text/plain; charset=utf-8'
  );

  // ==================================================
  // STDOUT
  // ==================================================

  runningProcess.stdout.on(
    'data',
    (data) => {
      res.write(data.toString());
    }
  );

  // ==================================================
  // STDERR
  // ==================================================

  runningProcess.stderr.on(
    'data',
    (data) => {
      res.write(data.toString());
    }
  );

  // ==================================================
  // PROCESSO FINALIZADO
  // ==================================================

  runningProcess.on(
    'close',
    (code) => {
      console.log(
        `🏁 Processo finalizado. Código: ${code}`
      );

      isRunning = false;
      runningProcess = null;

      // Não apagamos currentEnvironment aqui.
      // O dashboard continuará sabendo qual ambiente
      // foi executado.

      liveSummary.currentTest = null;

      let summary;

      try {
        summary = fs.existsSync(summaryPath)
          ? JSON.parse(
              fs.readFileSync(
                summaryPath,
                'utf8'
              )
            )
          : {
              totalTests: 0,
              approved: 0,
              reprovados: 0,
              successRate: 0
            };

      } catch (error) {
        console.error(
          '❌ Erro ao ler summary:',
          error
        );

        summary = {
          totalTests: 0,
          approved: 0,
          reprovados: 0,
          successRate: 0
        };
      }

      res.end(
        `\nProcesso finalizado com código ${code}\n` +
        `Resumo: ${summary.totalTests} testes | ` +
        `aprovados: ${summary.approved} | ` +
        `reprovados: ${summary.reprovados}`
      );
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

      res.end(
        `\nErro ao iniciar o processo: ${error.message}`
      );
    }
  );
});

// ======================================================
// START SERVER
// ======================================================

app.listen(PORT, () => {
  console.log(
    `Dashboard disponível em http://localhost:${PORT}`
  );
});