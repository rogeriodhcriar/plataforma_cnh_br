const { defineConfig } = require('cypress');
const fs = require('fs');
const path = require('path');

module.exports = defineConfig({
  e2e: {
    chromeWebSecurity: false,

    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports',
      overwrite: false,
      html: false,
      json: true,
    },

    setupNodeEvents(on, config) {
      const ambiente = config.env.AMBIENTE || 'dev';

      config.baseUrl = ambiente === 'prod'
        ? 'https://plataformacnhdobrasil.com.br'
        : 'https://devds.plataformacnhdobrasil.com.br';

      const logFile = path.join(__dirname, 'cypress', 'logs', 'test-log.txt');

      // Garante que a pasta existe
      const ensureDir = () => {
        const dir = path.dirname(logFile);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
      };

      ensureDir();

      // ✅ LIMPA O LOG UMA ÚNICA VEZ POR EXECUÇÃO
      on('before:run', () => {
        if (fs.existsSync(logFile)) {
          fs.writeFileSync(logFile, '');
        }
      });

      // 🧾 TASK DE LOG
      on('task', {
        logMessage(message) {
          fs.appendFileSync(
            logFile,
            `${new Date().toISOString()} - ${ambiente} - ${message}\n`
          );
          return null;
        }
      });

      return config;
    },
  },
});