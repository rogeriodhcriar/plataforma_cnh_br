const fs = require("fs");
const path = require("path");

const historyDir = path.join(
  __dirname,
  "../../../reports/history"
);

const historyFile = path.join(
  historyDir,
  "history.json"
);

function saveExecution(execution) {
  fs.mkdirSync(historyDir, { recursive: true });

  let history = [];

  if (fs.existsSync(historyFile)) {
    try {
      const content = fs.readFileSync(historyFile, "utf8");

      if (content.trim()) {
        history = JSON.parse(content);
      }
    } catch (error) {
      console.error(
        "⚠️ Erro ao ler histórico:",
        error.message
      );

      history = [];
    }
  }

  history.push(execution);

  fs.writeFileSync(
    historyFile,
    JSON.stringify(history, null, 2),
    "utf8"
  );

  console.log(
    `📚 Histórico salvo: ${historyFile}`
  );

  return execution;
}

module.exports.saveExecution = saveExecution;