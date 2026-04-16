const fs = require('fs');
const path = require('path');
const { merge } = require('mochawesome-merge');
const marge = require('mochawesome-report-generator');

async function generateReport() {
  try {
    const reportDir = path.join(__dirname, 'cypress', 'reports');

    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
      console.log('Pasta de relatórios criada.');
      return;
    }

    const jsonFiles = fs
      .readdirSync(reportDir)
      .filter((file) => file.endsWith('.json'))
      .map((file) => path.join(reportDir, file));

    if (jsonFiles.length === 0) {
      console.log('Nenhum arquivo JSON encontrado para gerar o relatório.');
      return;
    }

    const report = await merge({ files: jsonFiles });

    await marge.create(report, {
      reportDir: path.join(reportDir, 'html'),
      reportFilename: 'report',
      inline: true,
      charts: true
    });

    console.log('Relatório HTML gerado com sucesso.');
  } catch (error) {
    console.error('Erro ao gerar relatório:', error);
    process.exitCode = 1;
  }
}

generateReport();