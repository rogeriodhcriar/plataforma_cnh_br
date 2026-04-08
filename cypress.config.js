const { defineConfig } = require('cypress');
const fs = require('fs');
const path = require('path');

module.exports = defineConfig({
  e2e: {
    chromeWebSecurity: false,

    setupNodeEvents(on, config) {
      const ambiente = config.env.AMBIENTE;

      config.baseUrl = ambiente === 'prod'
        ? 'https://plataformacnhdobrasil.com.br'
        : 'https://devds.plataformacnhdobrasil.com.br';

      // 📁 Pasta de logs
      const logFile = path.join(__dirname, 'cypress', 'logs', 'test-log.txt');

      // Garante que a pasta existe
      const ensureDir = () => {
        const dir = path.dirname(logFile);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
      };

      ensureDir();

      // 🧾 Task para escrever log
      on('task', {
        logMessage(message) {
          fs.appendFileSync(logFile, `${new Date().toISOString()} - ${message}\n`);
          return null;
        }
      });

      return config;
    },
  },
});