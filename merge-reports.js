const mochawesomeMerge = require('mochawesome-merge');
const marge = require('mochawesome-report-generator');

async function generateReport() {
  try {
    const report = await mochawesomeMerge.merge({
      files: ['cypress/reports/*.json'],
    });

    await marge.create(report, {
      reportDir: 'cypress/reports',
      reportFilename: 'report',
      inline: true,
      charts: true,
    });

    console.log('✅ Report gerado com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao gerar report:', error);
  }
}

generateReport();