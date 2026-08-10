const fs = require('fs');
const path = require('path');
const { merge } = require('mochawesome-merge');
const marge = require('mochawesome-report-generator');

function writeSummary(reportDir, report) {
  const stats = report?.stats || {};
  const summary = {
    totalTests: Number(stats.tests || 0),
    approved: Number(stats.passes || 0),
    reprovados: Number(stats.failures || 0),
    pending: Number(stats.pending || 0),
    skipped: Number(stats.skipped || 0),
    successRate: stats.tests ? Math.round((Number(stats.passes || 0) / Number(stats.tests)) * 100) : 0,
    generatedAt: new Date().toISOString()
  };

  fs.writeFileSync(path.join(reportDir, 'summary.json'), JSON.stringify(summary, null, 2));
  console.log(`Resumo salvo em ${path.join(reportDir, 'summary.json')}`);
}

async function generateReport() {
  try {
    const reportDir = path.join(__dirname, 'cypress', 'reports');

    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
      console.log('Pasta de relatórios criada.');
      writeSummary(reportDir, { stats: {} });
      return;
    }

    const jsonFiles = fs
      .readdirSync(reportDir)
      .filter((file) => file.endsWith('.json') && file !== 'summary.json')
      .map((file) => path.join(reportDir, file));

    if (jsonFiles.length === 0) {
      console.log('Nenhum arquivo JSON encontrado para gerar o relatório.');
      writeSummary(reportDir, { stats: {} });
      return;
    }

    const report = await merge({ files: jsonFiles });

    await marge.create(report, {
      reportDir: path.join(reportDir, 'html'),
      reportFilename: 'report',
      inline: true,
      charts: true
    });

    writeSummary(reportDir, report);
    console.log('Relatório HTML gerado com sucesso.');
  } catch (error) {
    console.error('Erro ao gerar relatório:', error);
    process.exitCode = 1;
  }
}

generateReport();