const express = require('express');
const { spawn } = require('child_process');
const path = require('path');

const app = express();
const PORT = 3000;

let runningProcess = null;
let isRunning = false;
let runningEnv = null;

app.use(express.static(__dirname));
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.get('/status', (req, res) => {
  res.json({
    running: isRunning,
    env: runningEnv
  });
});

app.post('/run-test', (req, res) => {
  const { env } = req.body;

  if (!['dev', 'prod'].includes(env)) {
    return res.status(400).json({ error: 'Ambiente inválido. Use dev ou prod.' });
  }

  if (isRunning) {
    return res.status(409).json({ error: 'Já existe uma execução em andamento.' });
  }

  const command = env === 'dev' ? 'npm run test:report:dev' : 'npm run test:report:prod';

  isRunning = true;
  runningEnv = env;
  runningProcess = spawn(command, { shell: true });

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  runningProcess.stdout.on('data', (data) => {
    res.write(data.toString());
  });

  runningProcess.stderr.on('data', (data) => {
    res.write(data.toString());
  });

  runningProcess.on('close', (code) => {
    isRunning = false;
    runningEnv = null;
    runningProcess = null;
    res.end(`\nProcesso finalizado com código ${code}`);
  });

  runningProcess.on('error', (error) => {
    isRunning = false;
    runningEnv = null;
    runningProcess = null;
    res.end(`\nErro ao iniciar o processo: ${error.message}`);
  });
});

app.listen(PORT, () => {
  console.log(`Dashboard disponível em http://localhost:${PORT}`);
});