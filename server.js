const express = require('express');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const summaryPath = path.join(__dirname, 'cypress', 'reports', 'summary.json');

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

app.use(express.static(__dirname));
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.get('/status', (req, res) => {
  res.json({
    running: isRunning,
    environment: currentEnvironment
  });
});

app.get('/live-summary', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  res.json({
    running: isRunning,
    environment: currentEnvironment,
    ...liveSummary
  });
});

app.post('/live-summary/update', (req, res) => {
  const { testName, state } = req.body;

  if (!testName || !state) {
    return res.status(400).json({
      error: 'testName e state são obrigatórios.'
    });
  }

  liveSummary.totalTests++;

  if (state === 'passed') {
    liveSummary.approved++;
  }

  if (state === 'failed') {
    liveSummary.reprovados++;
  }

  liveSummary.successRate =
    liveSummary.totalTests > 0
      ? Number(
          ((liveSummary.approved / liveSummary.totalTests) * 100).toFixed(2)
        )
      : 0;

  liveSummary.currentTest = testName;

  res.json({
    success: true,
    liveSummary
  });
});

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

    const summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/run-test', (req, res) => {
  const { env } = req.body;

  if (!['dev', 'prod', 'all'].includes(env)) {
    return res.status(400).json({ error: 'Ambiente inválido. Use dev, prod ou all.' });
  }

  if (isRunning) {
    return res.status(409).json({ error: 'Já existe uma execução em andamento.' });
  }

  let command = 'npm run test:report:dev';
  if (env === 'prod') {
    command = 'npm run test:report:prod';
  } else if (env === 'all') {
    command = 'npm run test:report:all';
  }

  isRunning = true;
  currentEnvironment = env;

  liveSummary = {
    totalTests: 0,
    approved: 0,
    reprovados: 0,
    successRate: 0,
    environment: env,
    currentTest: null
  };

  runningProcess = spawn(command, { shell: true, cwd: __dirname });

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  runningProcess.stdout.on('data', (data) => {
    res.write(data.toString());
  });

  runningProcess.stderr.on('data', (data) => {
    res.write(data.toString());
  });

  runningProcess.on('close', (code) => {
    isRunning = false;
    runningProcess = null;
    currentEnvironment = null;

    const summary = fs.existsSync(summaryPath)
      ? JSON.parse(fs.readFileSync(summaryPath, 'utf8'))
      : { totalTests: 0, approved: 0, reprovados: 0, successRate: 0 };

    res.end(`\nProcesso finalizado com código ${code}\nResumo: ${summary.totalTests} testes | aprovados: ${summary.approved} | reprovados: ${summary.reprovados}`);
  });

  runningProcess.on('error', (error) => {
    isRunning = false;
    runningProcess = null;
    res.end(`\nErro ao iniciar o processo: ${error.message}`);
  });
});

app.listen(PORT, () => {
  console.log(`Dashboard disponível em http://localhost:${PORT}`);
});