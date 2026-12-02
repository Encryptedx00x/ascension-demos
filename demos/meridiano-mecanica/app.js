/* Meridiano Mecanica · Script classic 100% compativel com file:// (zero ES modules, zero fetch) */
(function () {
  'use strict';

  var SERVICES = {
    revisao: {
      code: 'Serviço 01 de 08',
      title: 'Revisão preventiva programada',
      summary: 'Manutenção completa por tempo ou quilometragem para evitar quebras na estrada e preservar o valor do veículo.',
      when: 'A cada 10.000 km, 12 meses ou antes de viagens longas.',
      scope: 'Troca de óleo e filtros, velas, correias auxiliares, nível e validade de fluidos, folgas básicas de suspensão e leitura eletrônica.',
      time: '2h30 a 4h00 (entrega no mesmo dia) · Garantia de 90 dias de mão de obra por escrito.'
    },
    freios: {
      code: 'Serviço 02 de 08',
      title: 'Freios, discos e fluido',
      summary: 'Inspeção dimensional com paquímetro e relógio comparador para frenagem silenciosa, firme e segura.',
      when: 'Assobio ao frear, pedal esponjoso, vibração no volante ou revisão periódica.',
      scope: 'Medição de pastilhas e discos ventilados, limpeza e lubrificação de pinças, teste de umidade e troca de fluido DOT.',
      time: '1h30 a 2h30 (entrega no mesmo dia) · Garantia de 90 dias de mão de obra por escrito.'
    },
    suspensao: {
      code: 'Serviço 03 de 08',
      title: 'Suspensão, direção e alinhamento',
      summary: 'Diagnóstico preciso de folgas e ruídos no elevador para devolver estabilidade e silêncio em piso irregular.',
      when: 'Batidas secas em buracos, estalos ao esterçar, desgaste irregular de pneus ou carro puxando.',
      scope: 'Inspeção de amortecedores, coxins, buchas de bandeja, pivôs, terminais de direção, bieletas e geometria.',
      time: '2h00 a 4h30 conforme componentes · Garantia de 90 dias de mão de obra por escrito.'
    },
    injecao: {
      code: 'Serviço 04 de 08',
      title: 'Injeção eletrônica e diagnóstico',
      summary: 'Leitura de parâmetros em tempo real com scanner multimarca e testes físicos para resolver falhas sem troca por tentativa.',
      when: 'Luz de injeção acesa, aumento de consumo, marcha lenta irregular ou perda de potência.',
      scope: 'Análise de sensores, sonda lambda, pressão de linha de combustível, corpo de borboleta, bobinas e bicos injetores.',
      time: '1h00 a 3h00 · Garantia de 90 dias sobre os reparos executados.'
    },
    motor: {
      code: 'Serviço 05 de 08',
      title: 'Motor e sistema de arrefecimento',
      summary: 'Cuidado completo com temperatura de trabalho, vedação, sincronismo de correias e longevidade do conjunto motriz.',
      when: 'Temperatura oscilando, baixa de líquido no reservatório, vazamentos de óleo ou troca de correia dentada.',
      scope: 'Teste de estanqueidade do circuito, bomba d\'água, válvula termostática, aditivo na proporção correta, correia dentada e juntas.',
      time: 'Sob diagnóstico (orçamento fechado antes da execução) · Garantia de 90 dias de mão de obra.'
    },
    cambio: {
      code: 'Serviço 06 de 08',
      title: 'Câmbio e embreagem',
      summary: 'Manutenção preventiva de fluido de transmissão e substituição criteriosa de conjunto de embreagem.',
      when: 'Pedal duro ou alto, patina em subidas, trancos na troca de marchas ou intervalo preventivo de fluido.',
      scope: 'Troca de kit de embreagem (platô, disco e atuador), conferência de volante do motor e troca de fluido de câmbio manual/automático.',
      time: '4h00 a 1 dia útil · Garantia de 90 dias de mão de obra por escrito.'
    },
    eletrica: {
      code: 'Serviço 07 de 08',
      title: 'Elétrica automotiva e bateria',
      summary: 'Avaliação completa da linha de carga, arranque e chicotes antes de condenar bateria ou alternador.',
      when: 'Partida lenta pela manhã, luz de bateria acesa, falhas de iluminação ou descarga em repouso.',
      scope: 'Teste de CCA da bateria, regulação de tensão do alternador, motor de partida, aterramentos e consumo parasitário.',
      time: '40 min a 2h00 · Garantia de 90 dias de mão de obra + garantia do fabricante.'
    },
    ar: {
      code: 'Serviço 08 de 08',
      title: 'Ar-condicionado automotivo',
      summary: 'Conforto térmico e ar limpo na cabine com teste real de vedação antes de qualquer recarga.',
      when: 'Ar demorando a gelar, fluxo fraco nas saídas, odor desagradável ou ruído ao acionar o compressor.',
      scope: 'Teste de pressão e microvazamentos, substituição do filtro de cabine, recarga calibrada de gás e higienização.',
      time: '1h30 a 3h00 · Garantia de 90 dias sobre vedação, carga e mão de obra.'
    }
  };

  var reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  /* -----------------------------------------------------------------------
     MOTION SUAVE VIA requestAnimationFrame (Hero progressivo + Scroll reveal)
     ----------------------------------------------------------------------- */
  var coverEl = document.querySelector('.cover');
  var heroNodes = Array.prototype.slice.call(document.querySelectorAll('[data-hero-reveal]'));
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var rafScheduled = false;

  function revealImmediatelyAll() {
    document.documentElement.classList.remove('has-motion');
    if (coverEl) coverEl.classList.add('hero-ready');
    for (var i = 0; i < heroNodes.length; i++) {
      heroNodes[i].style.transitionDelay = '0ms';
      heroNodes[i].classList.add('is-visible');
    }
    for (var j = 0; j < revealNodes.length; j++) {
      revealNodes[j].style.transitionDelay = '0ms';
      revealNodes[j].classList.add('is-visible');
    }
  }

  function runScrollRevealFrame() {
    rafScheduled = false;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var threshold = vh * 0.92;
    var remaining = 0;

    for (var i = 0; i < revealNodes.length; i++) {
      var el = revealNodes[i];
      if (el.classList.contains('is-visible')) continue;
      var rect = el.getBoundingClientRect();
      if (rect.top <= threshold && rect.bottom >= -40) {
        var delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
        if (delay > 0) {
          el.style.transitionDelay = delay + 'ms';
        }
        el.classList.add('is-visible');
      } else {
        remaining += 1;
      }
    }

    if (remaining === 0) {
      window.removeEventListener('scroll', scheduleScrollCheck);
      window.removeEventListener('resize', scheduleScrollCheck);
    }
  }

  function scheduleScrollCheck() {
    if (rafScheduled || prefersReducedMotion()) return;
    rafScheduled = true;
    window.requestAnimationFrame(runScrollRevealFrame);
  }

  function initMotion() {
    if (prefersReducedMotion() || typeof window.requestAnimationFrame !== 'function') {
      revealImmediatelyAll();
      return;
    }

    document.documentElement.classList.add('has-motion');

    /* Hero reveal progressivo no primeiro frame util */
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (coverEl) coverEl.classList.add('hero-ready');
        for (var i = 0; i < heroNodes.length; i++) {
          var step = parseInt(heroNodes[i].getAttribute('data-hero-reveal') || String(i), 10);
          heroNodes[i].style.transitionDelay = (step * 65) + 'ms';
          heroNodes[i].classList.add('is-visible');
        }
        scheduleScrollCheck();
      });
    });

    window.addEventListener('scroll', scheduleScrollCheck, { passive: true });
    window.addEventListener('resize', scheduleScrollCheck, { passive: true });
  }

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', function (ev) {
      if (ev.matches) revealImmediatelyAll();
    });
  }

  /* -----------------------------------------------------------------------
     CATALOGO INTERATIVO DOS 8 SERVICOS + AGENDAMENTO NATURAL
     ----------------------------------------------------------------------- */
  var currentKey = 'revisao';
  var copyVersion = 0;
  var sheetTimer = null;

  var rows = document.querySelectorAll('.srv-row');
  var serviceSheet = document.getElementById('service-detail');
  var detCode = document.getElementById('det-code');
  var detTitle = document.getElementById('det-title');
  var detSummary = document.getElementById('det-summary');
  var detWhen = document.getElementById('det-when');
  var detScope = document.getElementById('det-scope');
  var detTime = document.getElementById('det-time');
  var btnPick = document.getElementById('btn-pick-service');

  var fService = document.getElementById('f-service');
  var fVehicle = document.getElementById('f-vehicle');
  var fPeriod = document.getElementById('f-period');
  var fNotes = document.getElementById('f-notes');
  var bookingSummary = document.getElementById('booking-summary');
  var btnCopy = document.getElementById('btn-copy-booking');
  var btnClear = document.getElementById('btn-clear-booking');
  var bookingFeedback = document.getElementById('booking-feedback');

  function applyServiceData(srv) {
    if (detCode) detCode.textContent = srv.code;
    if (detTitle) detTitle.textContent = srv.title;
    if (detSummary) detSummary.textContent = srv.summary;
    if (detWhen) detWhen.textContent = srv.when;
    if (detScope) detScope.textContent = srv.scope;
    if (detTime) detTime.textContent = srv.time;
  }

  function selectService(key, animate) {
    var srv = SERVICES[key] || SERVICES.revisao;
    currentKey = key;
    for (var i = 0; i < rows.length; i++) {
      var isMatch = rows[i].getAttribute('data-srv') === key;
      rows[i].setAttribute('aria-selected', String(isMatch));
    }

    if (animate && serviceSheet && !prefersReducedMotion()) {
      if (sheetTimer) window.clearTimeout(sheetTimer);
      serviceSheet.classList.add('is-updating');
      sheetTimer = window.setTimeout(function () {
        applyServiceData(srv);
        window.requestAnimationFrame(function () {
          serviceSheet.classList.remove('is-updating');
        });
      }, 95);
    } else {
      applyServiceData(srv);
    }
  }

  function buildBookingText() {
    var srv = fService ? fService.value : 'Revisão preventiva programada';
    var veh = fVehicle && fVehicle.value.trim() ? fVehicle.value.trim() : 'Não informado';
    var per = fPeriod ? fPeriod.value : 'Manhã (a partir das 07h30)';
    var notes = fNotes && fNotes.value.trim() ? fNotes.value.trim() : 'Sem observação adicional.';
    return [
      'Solicitação de avaliação · Meridiano Mecânica',
      'Serviço: ' + srv,
      'Veículo: ' + veh,
      'Período preferido: ' + per,
      'Relato: ' + notes
    ].join('\n');
  }

  function updateSummary() {
    if (bookingSummary) {
      bookingSummary.textContent = buildBookingText();
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  for (var i = 0; i < rows.length; i++) {
    rows[i].addEventListener('click', function () {
      selectService(this.getAttribute('data-srv') || 'revisao', true);
    });
  }

  if (btnPick) {
    btnPick.addEventListener('click', function () {
      var srv = SERVICES[currentKey] || SERVICES.revisao;
      if (fService) {
        fService.value = srv.title;
      }
      updateSummary();
      var sec = document.getElementById('agendar');
      if (sec && typeof sec.scrollIntoView === 'function') {
        sec.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
      if (fVehicle) fVehicle.focus();
    });
  }

  if (fService) fService.addEventListener('change', updateSummary);
  if (fVehicle) fVehicle.addEventListener('input', updateSummary);
  if (fPeriod) fPeriod.addEventListener('change', updateSummary);
  if (fNotes) fNotes.addEventListener('input', updateSummary);

  if (btnCopy) {
    btnCopy.addEventListener('click', function () {
      copyVersion += 1;
      var ver = copyVersion;
      var text = buildBookingText();
      function report(msg) {
        if (ver === copyVersion && bookingFeedback) {
          bookingFeedback.textContent = msg;
        }
      }
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(
          function () { report('Solicitação copiada. Cole no WhatsApp ou apresente no balcão.'); },
          function () { report(fallbackCopy(text) ? 'Solicitação copiada. Cole no WhatsApp ou apresente no balcão.' : 'Selecione o resumo acima para copiar manualmente.'); }
        );
      } else {
        report(fallbackCopy(text) ? 'Solicitação copiada. Cole no WhatsApp ou apresente no balcão.' : 'Selecione o resumo acima para copiar manualmente.');
      }
    });
  }

  if (btnClear) {
    btnClear.addEventListener('click', function () {
      copyVersion += 1;
      if (fService) fService.selectedIndex = 0;
      if (fVehicle) fVehicle.value = '';
      if (fPeriod) fPeriod.selectedIndex = 0;
      if (fNotes) fNotes.value = '';
      updateSummary();
      if (bookingFeedback) bookingFeedback.textContent = 'Campos limpos.';
    });
  }

  selectService('revisao', false);
  updateSummary();
  initMotion();
})();
