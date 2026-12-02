(() => {
  const form = document.querySelector('#briefing');
  const manual = document.querySelector('#orcamento-manual');
  const summary = document.querySelector('#resumo');
  const status = document.querySelector('#orcamento-status');
  const error = document.querySelector('#ambiente-erro');
  const copyButton = document.querySelector('#copiar-resumo');
  const clearButton = document.querySelector('#limpar-resumo');

  if (!form || !summary || !status || !error || !copyButton) return;

  const environments = [...form.querySelectorAll('[name="ambiente"]')];
  const requiredFields = ['cidade', 'estagio', 'projeto', 'prazo'];
  let summaryVersion = 0;

  function renderSummary() {
    summaryVersion += 1;
    const data = new FormData(form);
    const selected = data.getAll('ambiente');
    const ready = selected.length > 0 && requiredFields.every((field) => Boolean(data.get(field)));

    const entries = [
      ['Ambientes', selected.join(', ')],
      ['Cidade ou região', data.get('cidade')],
      ['Fase do imóvel', data.get('estagio')],
      ['Planta ou projeto', data.get('projeto')],
      ['Prazo desejado', data.get('prazo')],
      ['Nome', data.get('nome')],
      ['Bairro ou edifício', data.get('bairro')],
      ['Observações', data.get('observacoes')],
    ];

    const lines = entries
      .filter(([, value]) => typeof value === 'string' && value.trim())
      .map(([label, value]) => label + ': ' + value.trim());

    summary.value = lines.length
      ? 'Pedido de orçamento para Ateliê Carvalho Marcenaria\n' + lines.join('\n')
      : '';
    copyButton.disabled = !ready;
    return { selected, ready };
  }

  function clearEnvironmentError() {
    error.hidden = true;
    environments.forEach((input) => input.removeAttribute('aria-invalid'));
  }

  form.addEventListener('input', () => {
    const { selected } = renderSummary();
    if (selected.length) clearEnvironmentError();
    status.textContent = '';
  });

  form.addEventListener('change', () => {
    const { selected } = renderSummary();
    if (selected.length) clearEnvironmentError();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const { selected, ready } = renderSummary();

    if (!selected.length) {
      error.hidden = false;
      environments[0].setAttribute('aria-invalid', 'true');
      environments[0].focus();
      return;
    }

    if (!form.reportValidity() || !ready) return;

    clearEnvironmentError();
    status.textContent = 'Resumo pronto para copiar e enviar para (00) 00000-0000.';
    summary.focus();
  });

  copyButton.addEventListener('click', async () => {
    const textToCopy = summary.value.trim();
    if (!textToCopy) return;
    const copyVersion = summaryVersion;

    try {
      await navigator.clipboard.writeText(summary.value);
      if (copyVersion === summaryVersion) {
        status.textContent = 'Resumo copiado para a área de transferência.';
      }
    } catch {
      if (copyVersion !== summaryVersion) return;
      summary.focus();
      summary.select();
      const copied = typeof document.execCommand === 'function' && document.execCommand('copy');
      if (copyVersion === summaryVersion) {
        status.textContent = copied
          ? 'Resumo copiado para a área de transferência.'
          : 'Resumo selecionado. Use o comando de copiar do aparelho.';
      }
    }
  });

  if (clearButton) {
    clearButton.addEventListener('click', () => {
      form.reset();
      clearEnvironmentError();
      renderSummary();
      status.textContent = 'Campos limpos.';
    });
  }

  document.querySelectorAll('[data-ambiente]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetName = link.dataset.ambiente;
      const choice = environments.find((input) => input.value === targetName);
      if (!choice) return;
      choice.checked = true;
      clearEnvironmentError();
      renderSummary();
      status.textContent = choice.value + ' selecionado no orçamento.';
    });
  });

  if (manual) manual.hidden = true;
  form.hidden = false;
  renderSummary();
})();
