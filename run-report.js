const { spawnSync } = require("child_process");

console.log("🚀 Executando testes...");

const result = spawnSync(
  process.platform === "win32" ? "npm.cmd" : "npm",
  ["run", "test:dev"],
  {
    stdio: "inherit",
    shell: false,
  }
);

console.log(`\nCypress finalizado com código: ${result.status}`);

console.log("\n📊 Gerando relatório consolidado...");

const report = spawnSync(
  "node",
  ["merge-reports.js"],
  {
    stdio: "inherit",
    shell: false,
  }
);

process.exit(report.status ?? result.status ?? 1);