/* Fase mecanica · Exemplar v2 · Coreografia intencional via requestAnimationFrame + Modo Estatico */
(() => {
  const svg = document.getElementById('fase-svg');
  const progressFill = document.getElementById('reading-progress-fill');
  const motionToggle = document.getElementById('toggle-static-motion');
  const inspectRange = document.getElementById('inspect-range');
  const reticle = document.getElementById('focus-reticle');
  const zoomReadout = document.getElementById('zoom-readout');
  const resultEl = document.getElementById('result');
  const partEl = document.getElementById('part');
  const sheetCodeEl = document.getElementById('sheet-code');
  const tagEl = document.getElementById('callout-tag');
  const card01 = document.getElementById('card-01');
  const card02 = document.getElementById('card-02');
  const desc01 = document.getElementById('desc-01');
  const desc02 = document.getElementById('desc-02');

  const systems = {
    freio: {
      title: 'Freio',
      sheet: 'Prancha conceitual 001 / Freio',
      svgId: 'svg-freio',
      summary: 'A frenagem começa no pedal e depende da folga entre pinça (01) e disco ventilado (02). Medimos espessura em milímetros antes de sugerir troca.',
      c01Title: 'Ponto 01 · Pinça e pastilhas',
      c01Desc: 'Verifica-se o desgaste par a par e o recuo livre do êmbolo hidráulico.',
      c02Title: 'Ponto 02 · Pista do disco',
      c02Desc: 'Leitura de empenamento lateral e espessura mínima gravada na borda.',
      cameras: {
        todos: { x: 0, y: 0, w: 700, h: 400, rx: 350, ry: 195, ro: 0.18 },
        '01': { x: 255, y: 12, w: 435, h: 248, rx: 445, ry: 135, ro: 0.92 },
        '02': { x: 175, y: 145, w: 510, h: 255, rx: 348, ry: 306, ro: 0.92 }
      }
    },
    suspensao: {
      title: 'Suspensão',
      sheet: 'Prancha conceitual 002 / Suspensão',
      svgId: 'svg-suspensao',
      summary: 'Estabilidade e silêncio dependem da ação conjunta entre torre/mola (01) e bandeja com buchas (02). Inspecionamos folgas com alavanca na bancada.',
      c01Title: 'Ponto 01 · Mola, coxim e amortecedor',
      c01Desc: 'Avaliamos estanqueidade hidráulica na haste e apoio de borracha no coxim superior.',
      c02Title: 'Ponto 02 · Bandeja, bucha e pivô',
      c02Desc: 'Checagem de rasgo estrutural nas buchas e folga axial no pivô de sustentação.',
      cameras: {
        todos: { x: 0, y: 0, w: 700, h: 400, rx: 350, ry: 195, ro: 0.18 },
        '01': { x: 195, y: 12, w: 495, h: 270, rx: 368, ry: 114, ro: 0.92 },
        '02': { x: 115, y: 165, w: 575, h: 235, rx: 358, ry: 302, ro: 0.92 }
      }
    },
    eletrica: {
      title: 'Elétrica',
      sheet: 'Prancha conceitual 003 / Elétrica',
      svgId: 'svg-eletrica',
      summary: 'Antes de condenar bateria ou sensor, medimos a linha de carga 14V (01) e a integridade de aterramento e sinais da malha (02).',
      c01Title: 'Ponto 01 · Bateria e linha de carga',
      c01Desc: 'Teste de queda de tensão no arranque e regulação do alternador sob carga.',
      c02Title: 'Ponto 02 · Sensores e aterramento',
      c02Desc: 'Leitura comparativa de parâmetros ativos e resistência dos pontos de massa.',
      cameras: {
        todos: { x: 0, y: 0, w: 700, h: 400, rx: 350, ry: 195, ro: 0.18 },
        '01': { x: 75, y: 16, w: 610, h: 260, rx: 377, ry: 135, ro: 0.92 },
        '02': { x: 145, y: 145, w: 545, h: 250, rx: 425, ry: 272, ro: 0.92 }
      }
    }
  };

  let currentSystem = 'freio';
  let currentPoint = 'todos';
  const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
  let manualStatic = false;

  const isStaticMode = () => manualStatic || reducedMedia.matches;

  // Estado animado conduzido por um unico loop requestAnimationFrame
  const anim = {
    x: 0, y: 0, w: 700, h: 400,
    rx: 350, ry: 195, ro: 0.18,
    o1: 1, o2: 1,
    scroll: 0
  };
  const target = {
    x: 0, y: 0, w: 700, h: 400,
    rx: 350, ry: 195, ro: 0.18,
    o1: 1, o2: 1,
    scroll: 0
  };
  let rafId = 0;

  const getScrollRatio = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return Math.min(1, Math.max(0, window.scrollY / max));
  };

  const applyFrameToDOM = () => {
    if (progressFill) {
      progressFill.style.transform = 'scaleX(' + anim.scroll.toFixed(4) + ')';
    }
    if (svg) {
      svg.setAttribute(
        'viewBox',
        anim.x.toFixed(2) + ' ' + anim.y.toFixed(2) + ' ' + anim.w.toFixed(2) + ' ' + anim.h.toFixed(2)
      );
    }
    if (reticle) {
      reticle.setAttribute('transform', 'translate(' + anim.rx.toFixed(1) + ', ' + anim.ry.toFixed(1) + ')');
      reticle.setAttribute('opacity', anim.ro.toFixed(2));
    }
    document.querySelectorAll('[data-callout="01"]').forEach(el => {
      el.setAttribute('opacity', anim.o1.toFixed(2));
    });
    document.querySelectorAll('[data-callout="02"]').forEach(el => {
      el.setAttribute('opacity', anim.o2.toFixed(2));
    });
  };

  const stepAnimation = () => {
    rafId = 0;
    const ease = isStaticMode() ? 1 : 0.18;
    let remaining = 0;

    for (const k of Object.keys(anim)) {
      const diff = target[k] - anim[k];
      if (Math.abs(diff) < 0.002) {
        anim[k] = target[k];
      } else {
        anim[k] += diff * ease;
        remaining += Math.abs(target[k] - anim[k]);
      }
    }

    applyFrameToDOM();

    if (remaining > 0.002 && !isStaticMode()) {
      rafId = window.requestAnimationFrame(stepAnimation);
    }
  };

  const scheduleFrame = () => {
    if (isStaticMode()) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      Object.assign(anim, target);
      applyFrameToDOM();
      return;
    }
    if (!rafId) {
      rafId = window.requestAnimationFrame(stepAnimation);
    }
  };

  const syncMotionUI = () => {
    const stat = isStaticMode();
    document.body.setAttribute('data-motion', stat ? 'static' : 'dynamic');
    if (motionToggle) {
      motionToggle.setAttribute('aria-pressed', String(stat));
      motionToggle.textContent = stat ? 'Modo estático: ativo' : 'Modo estático: desligado';
    }
    scheduleFrame();
  };

  const lerpVal = (a, b, t) => a + (b - a) * t;

  const setContinuousInspection = (val) => {
    const info = systems[currentSystem];
    const cAll = info.cameras.todos;
    const c01 = info.cameras['01'];
    const c02 = info.cameras['02'];
    let from = cAll;
    let to = c01;
    let localT = 0;

    if (val <= 50) {
      localT = val / 50;
      from = cAll;
      to = c01;
      target.o1 = 1;
      target.o2 = lerpVal(1, 0.28, localT);
    } else {
      localT = (val - 50) / 50;
      from = c01;
      to = c02;
      target.o1 = lerpVal(1, 0.28, localT);
      target.o2 = lerpVal(0.28, 1, localT);
    }

    target.x = lerpVal(from.x, to.x, localT);
    target.y = lerpVal(from.y, to.y, localT);
    target.w = lerpVal(from.w, to.w, localT);
    target.h = lerpVal(from.h, to.h, localT);
    target.rx = lerpVal(from.rx, to.rx, localT);
    target.ry = lerpVal(from.ry, to.ry, localT);
    target.ro = lerpVal(from.ro, to.ro, localT);

    const zoomPct = Math.round((700 / target.w) * 100);
    if (val < 18) {
      currentPoint = 'todos';
    } else if (val < 72) {
      currentPoint = '01';
    } else {
      currentPoint = '02';
    }
    updateReadoutOnly(zoomPct);
    scheduleFrame();
  };

  const updateReadoutOnly = (zoomPct) => {
    const info = systems[currentSystem];
    document.querySelectorAll('[data-ponto]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.ponto === currentPoint));
    });
    if (card01) {
      card01.setAttribute('aria-pressed', String(currentPoint === '01'));
      card01.classList.toggle('is-dimmed', currentPoint === '02');
    }
    if (card02) {
      card02.setAttribute('aria-pressed', String(currentPoint === '02'));
      card02.classList.toggle('is-dimmed', currentPoint === '01');
    }
    const labelPoint = currentPoint === 'todos' ? 'Conjunto' : 'Ponto ' + currentPoint;
    if (zoomReadout) {
      zoomReadout.textContent = 'Vista ' + zoomPct + '% · ' + labelPoint;
    }
    if (currentPoint === '01') {
      if (tagEl) tagEl.textContent = 'Foco ativo · Ponto 01';
      if (resultEl) resultEl.textContent = info.c01Title + ': ' + info.c01Desc;
    } else if (currentPoint === '02') {
      if (tagEl) tagEl.textContent = 'Foco ativo · Ponto 02';
      if (resultEl) resultEl.textContent = info.c02Title + ': ' + info.c02Desc;
    } else {
      if (tagEl) tagEl.textContent = 'Leitura do conjunto · 01 e 02';
      if (resultEl) resultEl.textContent = info.summary;
    }
  };

  const applySystemAndPoint = () => {
    const info = systems[currentSystem];
    ['svg-freio', 'svg-suspensao', 'svg-eletrica'].forEach(id => {
      const g = document.getElementById(id);
      if (!g) return;
      if (id === info.svgId) {
        g.removeAttribute('hidden');
      } else {
        g.setAttribute('hidden', '');
      }
    });

    if (partEl) partEl.textContent = info.title;
    if (sheetCodeEl) sheetCodeEl.textContent = info.sheet;
    if (card01) card01.querySelector('strong').textContent = info.c01Title;
    if (desc01) desc01.textContent = info.c01Desc;
    if (card02) card02.querySelector('strong').textContent = info.c02Title;
    if (desc02) desc02.textContent = info.c02Desc;

    const cam = info.cameras[currentPoint];
    target.x = cam.x;
    target.y = cam.y;
    target.w = cam.w;
    target.h = cam.h;
    target.rx = cam.rx;
    target.ry = cam.ry;
    target.ro = cam.ro;
    target.o1 = currentPoint === '02' ? 0.28 : 1;
    target.o2 = currentPoint === '01' ? 0.28 : 1;

    if (inspectRange) {
      const sliderPos = currentPoint === 'todos' ? 0 : currentPoint === '01' ? 50 : 100;
      inspectRange.value = String(sliderPos);
      inspectRange.setAttribute('aria-valuetext', currentPoint === 'todos' ? 'Conjunto completo' : 'Foco no Ponto ' + currentPoint);
    }

    const zoomPct = Math.round((700 / cam.w) * 100);
    updateReadoutOnly(zoomPct);
    scheduleFrame();
  };

  // Listeners de sistema e foco
  document.querySelectorAll('[data-fase]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentSystem = btn.dataset.fase;
      document.querySelectorAll('[data-fase]').forEach(x => x.setAttribute('aria-pressed', String(x === btn)));
      applySystemAndPoint();
    });
  });

  document.querySelectorAll('[data-ponto]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentPoint = btn.dataset.ponto;
      applySystemAndPoint();
    });
  });

  if (card01) {
    card01.addEventListener('click', () => {
      currentPoint = currentPoint === '01' ? 'todos' : '01';
      applySystemAndPoint();
    });
  }
  if (card02) {
    card02.addEventListener('click', () => {
      currentPoint = currentPoint === '02' ? 'todos' : '02';
      applySystemAndPoint();
    });
  }

  if (inspectRange) {
    inspectRange.addEventListener('input', e => {
      setContinuousInspection(Number(e.target.value));
    });
  }

  if (motionToggle) {
    motionToggle.addEventListener('click', () => {
      manualStatic = !manualStatic;
      syncMotionUI();
    });
  }

  if (reducedMedia.addEventListener) {
    reducedMedia.addEventListener('change', syncMotionUI);
  }

  // Barra de progresso no scroll via rAF
  const onScroll = () => {
    target.scroll = getScrollRatio();
    scheduleFrame();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Formulario local de pre-diagnostico (sem envio externo)
  const faseForm = document.getElementById('fase-form');
  const faseOutput = document.getElementById('fase-output');
  const faseCopy = document.getElementById('fase-copy');
  const buildFaseSummary = () => {
    const sis = document.getElementById('fase-sistema').value;
    const vei = document.getElementById('fase-veiculo').value.trim() || 'Não informado (preencher na chegada)';
    const cond = document.getElementById('fase-condicao').value;
    const rel = document.getElementById('fase-relato').value.trim() || 'Sem observação adicional.';
    return [
      'PAUTA TÉCNICA #001 · FASE MECÂNICA (SIMULAÇÃO LOCAL)',
      'Sistema: ' + sis,
      'Veículo: ' + vei,
      'Condição relatada: ' + cond,
      'Relato: ' + rel,
      'Protocolo: Medir Ponto 01 e Ponto 02 antes de orçar componentes.'
    ].join('\n');
  };

  if (faseForm && faseOutput) {
    faseForm.addEventListener('submit', e => {
      e.preventDefault();
      faseOutput.textContent = buildFaseSummary();
    });
    faseForm.addEventListener('change', () => {
      faseOutput.textContent = buildFaseSummary();
    });
  }

  if (faseCopy && faseOutput) {
    faseCopy.addEventListener('click', () => {
      const txt = buildFaseSummary();
      faseOutput.textContent = txt + '\n[Ficha copiada localmente para área de transferência]';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(() => {});
      }
    });
  }

  // Inicializacao limpa
  target.scroll = getScrollRatio();
  anim.scroll = target.scroll;
  syncMotionUI();
  applySystemAndPoint();
})();
