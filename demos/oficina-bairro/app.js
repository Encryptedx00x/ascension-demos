/* Oficina Bairro Direta · Script classic compativel 100% com file:// (zero ES modules) */
(function () {
  'use strict';

  var SERVICES = {
    revisao: {
      label: 'Revisão preventiva completa',
      time: '2h30 a 4h00 (entrega no mesmo dia)',
      warranty: '90 dias mão de obra',
      price: 'R$ 240 a R$ 380 (peças orçadas à parte após conferência)',
      scope: 'Troca de óleo e filtros, nível de fluidos, correias, velas, freios e leitura de falhas.'
    },
    freio: {
      label: 'Freio (pastilha e disco)',
      time: '1h15 a 2h00 (entrega no mesmo dia)',
      warranty: '90 dias mão de obra',
      price: 'R$ 150 a R$ 260 (peças orçadas à parte após medição)',
      scope: 'Medição de pastilhas e discos, limpeza de pinças e teste de umidade do fluido.'
    },
    bateria: {
      label: 'Bateria e partida',
      time: '30 min a 1h00 (atendimento prioritário)',
      warranty: 'Garantia na nota + teste',
      price: 'R$ 80 a R$ 140 (teste de alternador incluído na instalação)',
      scope: 'Teste de carga da bateria, verificação do alternador e limpeza dos polos.'
    },
    ar: {
      label: 'Ar-condicionado automotivo',
      time: '1h30 a 3h00 (entrega no mesmo dia)',
      warranty: '90 dias vedação e carga',
      price: 'R$ 190 a R$ 340 (filtro de cabine e peças à parte se necessário)',
      scope: 'Teste de pressão e vazamento, conferência do compressor, filtro de cabine e recarga.'
    },
    suspensao: {
      label: 'Barulho na suspensão',
      time: '2h00 a 4h30 (conforme peças necessárias)',
      warranty: '90 dias mão de obra',
      price: 'R$ 180 a R$ 350 (alinhamento e peças orçados após inspeção)',
      scope: 'Inspeção no elevador de buchas, pivôs, bieletas, coifas e vazamento de amortecedores.'
    }
  };

  var currentService = 'revisao';
  var copyVersion = 0;

  var srvButtons = document.querySelectorAll('.srv-btn');
  var tableButtons = document.querySelectorAll('.table-sim-btn');
  var modelInput = document.getElementById('car-model');
  var yearSelect = document.getElementById('car-year');
  var noteInput = document.getElementById('car-note');

  var resTime = document.getElementById('res-time');
  var resWarranty = document.getElementById('res-warranty');
  var resPrice = document.getElementById('res-price');
  var resScope = document.getElementById('res-scope');
  var resSummary = document.getElementById('res-summary');

  var btnCopySummary = document.getElementById('btn-copy-summary');
  var btnResetSim = document.getElementById('btn-reset-sim');
  var copyFeedback = document.getElementById('copy-feedback');

  var btnCopyAddress = document.getElementById('btn-copy-address');
  var addressFeedback = document.getElementById('address-feedback');

  function buildSummaryText() {
    var srv = SERVICES[currentService] || SERVICES.revisao;
    var model = modelInput && modelInput.value.trim() ? modelInput.value.trim() : 'Não informado';
    var year = yearSelect ? yearSelect.value : '2016 a 2020';
    var note = noteInput && noteInput.value.trim() ? noteInput.value.trim() : 'Sem observação adicional.';

    return [
      'Pedido de atendimento · Oficina Bairro Direta',
      'Serviço: ' + srv.label,
      'Veículo: ' + model + ' (' + year + ')',
      'Prazo estimado no box: ' + srv.time,
      'Observação: ' + note
    ].join('\n');
  }

  function updateSimulator() {
    var srv = SERVICES[currentService] || SERVICES.revisao;
    for (var i = 0; i < srvButtons.length; i++) {
      var btn = srvButtons[i];
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-service') === currentService));
    }
    if (resTime) resTime.textContent = srv.time;
    if (resWarranty) resWarranty.textContent = srv.warranty;
    if (resPrice) resPrice.textContent = srv.price;
    if (resScope) resScope.textContent = srv.scope;
    if (resSummary) resSummary.value = buildSummaryText();
  }

  function fallbackCopyText(text) {
    var tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.setAttribute('readonly', '');
    tmp.style.position = 'fixed';
    tmp.style.left = '-9999px';
    document.body.appendChild(tmp);
    tmp.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(tmp);
    return ok;
  }

  function copyWithFeedback(text, targetEl, successMsg, failMsg) {
    copyVersion += 1;
    var thisVersion = copyVersion;

    function show(msg) {
      if (thisVersion === copyVersion && targetEl) {
        targetEl.textContent = msg;
      }
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(
        function () {
          show(successMsg);
        },
        function () {
          show(fallbackCopyText(text) ? successMsg : failMsg);
        }
      );
    } else {
      show(fallbackCopyText(text) ? successMsg : failMsg);
    }
  }

  for (var i = 0; i < srvButtons.length; i++) {
    srvButtons[i].addEventListener('click', function () {
      currentService = this.getAttribute('data-service') || 'revisao';
      if (copyFeedback) copyFeedback.textContent = '';
      updateSimulator();
    });
  }

  for (var j = 0; j < tableButtons.length; j++) {
    tableButtons[j].addEventListener('click', function () {
      currentService = this.getAttribute('data-pick') || 'revisao';
      if (copyFeedback) copyFeedback.textContent = '';
      updateSimulator();
      var simEl = document.getElementById('simulador');
      if (simEl && typeof simEl.scrollIntoView === 'function') {
        simEl.scrollIntoView();
      }
      if (modelInput) modelInput.focus();
    });
  }

  if (modelInput) modelInput.addEventListener('input', updateSimulator);
  if (yearSelect) yearSelect.addEventListener('change', updateSimulator);
  if (noteInput) noteInput.addEventListener('input', updateSimulator);

  if (btnCopySummary) {
    btnCopySummary.addEventListener('click', function () {
      var text = buildSummaryText();
      copyWithFeedback(
        text,
        copyFeedback,
        'Resumo copiado. Agora é só colar no WhatsApp ou mostrar no balcão.',
        'Não foi possível copiar automaticamente. Selecione o texto acima e copie.'
      );
    });
  }

  if (btnResetSim) {
    btnResetSim.addEventListener('click', function () {
      copyVersion += 1;
      currentService = 'revisao';
      if (modelInput) modelInput.value = '';
      if (yearSelect) yearSelect.value = '2016 a 2020';
      if (noteInput) noteInput.value = '';
      updateSimulator();
      if (copyFeedback) copyFeedback.textContent = 'Simulador limpo.';
    });
  }

  if (btnCopyAddress) {
    btnCopyAddress.addEventListener('click', function () {
      var addrText = 'Oficina Bairro Direta · Rua das Palmeiras, 412, Bairro Vila Nova (em frente ao Posto Central) · Tel: (00) 00000-0000';
      copyWithFeedback(
        addrText,
        addressFeedback,
        'Endereço e telefone copiados.',
        'Copie manualmente: Rua das Palmeiras, 412 · (00) 00000-0000.'
      );
    });
  }

  updateSimulator();
})();
