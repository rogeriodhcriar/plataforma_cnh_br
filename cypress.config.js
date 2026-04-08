const { defineConfig } = require('cypress');
const fs = require('fs');
const path = require('path');

let logCleared = false; // 👈 controle global

module.exports = defineConfig({
  e2e: {
    chromeWebSecurity: false,

    setupNodeEvents(on, config) {
      const ambiente = config.env.AMBIENTE || 'dev';

      config.baseUrl = ambiente === 'prod'
        ? 'https://plataformacnhdobrasil.com.br'
        : 'https://devds.plataformacnhdobrasil.com.br';

      const logFile = path.join(__dirname, 'cypress', 'logs', 'test-log.txt');

      const ensureDir = () => {
        const dir = path.dirname(logFile);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
      };

      ensureDir();

      on('task', {
        logMessage(message) {
          fs.appendFileSync(
            logFile,
            `${new Date().toISOString()} - ${ambiente} - ${message}\n`
          );
          return null;
        },

        clearLogOnce() {
          if (!logCleared && fs.existsSync(logFile)) {
            fs.writeFileSync(logFile, '');
            logCleared = true;
          }
          return null;
        }
      });

      return config;
    },
  },
});