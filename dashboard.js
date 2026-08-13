const btnDev = document.getElementById('btnDev');
const btnProd = document.getElementById('btnProd');
const btnAll = document.getElementById('btnAll');
const output = document.getElementById('output');
const statusEl = document.getElementById('status');
const totalTestsEl = document.getElementById('totalTests');
const approvedTestsEl = document.getElementById('approvedTests');
const failedTestsEl = document.getElementById('failedTests');
const successRateEl = document.getElementById('successRate');
const summaryTimestampEl = document.getElementById('summaryTimestamp');

function appendLog(text) {
    const line = document.createElement('div');
    line.className = 'line';
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
}

function setRunningState(running, env = null) {
  [btnDev, btnProd, btnAll].forEach((btn) => {
    btn.disabled = running;
  });

  if (running) {
    const ambiente = env
      ? (env === 'all' ? 'todos os ambientes' : env.toUpperCase())
      : 'execução em andamento';

    statusEl.textContent = `Status: rodando - ${ambiente}`;
    statusEl.classList.add('running');

  } else {
    statusEl.textContent = 'Status: pronto';
    statusEl.classList.remove('running');
  }
}

function renderSummary(summary) {
    const data = summary || {
    totalTests: 0,
    approved: 0,
    reprovados: 0,
    successRate: 0,
    generatedAt: null
    };

    totalTestsEl.textContent = data.totalTests ?? 0;
    approvedTestsEl.textContent = data.approved ?? 0;
    failedTestsEl.textContent = data.reprovados ?? 0;
    successRateEl.textContent = `${data.successRate ?? 0}%`;
    summaryTimestampEl.textContent = data.generatedAt
    ? `Resumo atualizado em ${new Date(data.generatedAt).toLocaleString('pt-BR')}`
    : 'Resumo ainda não disponível';
}

async function checkStatus() {
  try {
    const response = await fetch(`/status?t=${Date.now()}`, {
      cache: 'no-store'
    });


    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();



    setRunningState(data.running, data.environment);
  } catch (error) {
    console.error('❌ ERRO NO /status:', error);

    statusEl.textContent = 'Status: erro ao consultar';
    statusEl.classList.remove('running');
  }
}

async function loadSummary() {
  try {
    const response = await fetch(`/summary?t=${Date.now()}`, {
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    console.log('📋 SUMMARY FINAL:', data);

    renderSummary(data);

  } catch (error) {
    console.error('❌ Erro ao carregar /summary:', error);
  }
}


async function loadLiveSummary() {
  try {
    const response = await fetch(`/live-summary?t=${Date.now()}`, {
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    
    const data = await response.json();

    console.log('📊 LIVE SUMMARY:', data);
    totalTestsEl.textContent = data.totalTests ?? 0;
    approvedTestsEl.textContent = data.approved ?? 0;
    failedTestsEl.textContent = data.reprovados ?? 0;
    successRateEl.textContent = `${data.successRate ?? 0}%`;

    if (data.currentTest) {
      console.log('🧪 Teste atual:', data.currentTest);
    }

  } catch (error) {
    console.error('❌ Erro ao carregar live-summary:', error);
  }
}

async function runTest(env) {
    output.textContent = '';
    setRunningState(true, env);
    appendLog(`[${new Date().toLocaleTimeString('pt-BR')}] Iniciando execução em ${env === 'all' ? 'todos os ambientes' : env.toUpperCase()}...`);

    try {
        const response = await fetch('/run-test', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ env })
        });

        if (!response.ok) {
            const data = await response.json();
            appendLog(data.error || 'Erro ao iniciar execução.');
            return;
        }

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();

        if (!reader) {
            appendLog('Nenhum fluxo de saída disponível.');
            return;
        }

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
                const chunk = decoder.decode(value, { stream: true });
                appendLog(chunk);
        }
    } catch (error) {
        appendLog(`Erro: ${error.message}`);
    } finally {
        await loadSummary();
        setRunningState(false);
    }
}

    checkStatus();
    loadLiveSummary();
    setInterval(checkStatus, 4000);
    setInterval(loadLiveSummary, 5000);


btnDev.addEventListener('click', () => {
  runTest('dev');
});

btnProd.addEventListener('click', () => {
  runTest('prod');
});

btnAll.addEventListener('click', () => {
  runTest('all');
}); 