/* 03-caderno-exemplar-v2.js - Coreografia intencional via requestAnimationFrame + Scroll/Pointer + Mesa de Projeto */
(function () {
  const root = document.documentElement;
  const body = document.body;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let staticMode = prefersReduced;

  // Estado interpolado via requestAnimationFrame
  const state = {
    targetCut: 0.35,
    currentCut: 0.35,
    targetLightX: 50,
    targetLightY: 35,
    currentLightX: 50,
    currentLightY: 35,
    targetScroll: 0,
    currentScroll: 0,
    rafId: null
  };

  const slider = document.getElementById('cut-slider');
  const cutValLabel = document.getElementById('cut-val-label');
  const cutReadout = document.getElementById('cut-readout');
  const stageBtns = document.querySelectorAll('[data-cut-stage]');
  const motionToggle = document.getElementById('motion-toggle');
  const plate = document.getElementById('editorial-plate');

  // Camadas SVG para coreografia de vista explodida
  const layerMiterTop = document.getElementById('svg-miter-top');
  const layerMiterLeft = document.getElementById('svg-miter-left');
  const layerCore = document.getElementById('svg-core-substrate');
  const layerLed = document.getElementById('svg-led-channel');
  const chipMiter = document.getElementById('chip-miter');
  const chipCore = document.getElementById('chip-core');
  const chipLed = document.getElementById('chip-led');

  const stageDescriptions = [
    {
      max: 0.2,
      text: 'Estágio 01 (Volume Fechado): Continuidade do veio de nogueira dobrando a aresta a 45°, sem topo aparente e com junta seca constante de 2,0 mm.'
    },
    {
      max: 0.68,
      text: 'Estágio 02 (Meia-Esquadria 45°): Abertura axial demonstrando o chanfro usinado e a selagem nas 6 faces para estabilidade contra umidade salina.'
    },
    {
      max: 1.01,
      text: 'Estágio 03 (Alma Estrutural e Cava LED): Exposição do substrato MDF hidrófugo (18 a 36 mm), alma de travamento oculto e perfil recuado 2700K.'
    }
  ];

  function updateReadoutText(val) {
    const pct = Math.round(val * 100);
    if (cutValLabel) cutValLabel.textContent = pct + '%';
    const found = stageDescriptions.find(s => val <= s.max) || stageDescriptions[2];
    if (cutReadout) cutReadout.textContent = found.text;

    stageBtns.forEach(btn => {
      const btnVal = parseFloat(btn.getAttribute('data-cut-stage'));
      const active = Math.abs(btnVal - val) < 0.18;
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function applyTransforms(cut, lx, ly, scrollProg) {
    root.style.setProperty('--scroll-progress', scrollProg.toFixed(4));
    root.style.setProperty('--cut-Amount', cut.toFixed(3));
    root.style.setProperty('--light-x', lx.toFixed(1) + '%');
    root.style.setProperty('--light-y', ly.toFixed(1) + '%');

    // Deslocamento axonométrico coordenado das camadas do encaixe 45°
    const dxTop = (cut * 28).toFixed(2);
    const dyTop = (-cut * 34).toFixed(2);
    const dxLeft = (-cut * 30).toFixed(2);
    const dyLeft = (cut * 18).toFixed(2);
    const dyCore = (cut * 10).toFixed(2);

    if (layerMiterTop) {
      layerMiterTop.setAttribute('transform', 'translate(' + dxTop + ' ' + dyTop + ')');
    }
    if (layerMiterLeft) {
      layerMiterLeft.setAttribute('transform', 'translate(' + dxLeft + ' ' + dyLeft + ')');
    }
    if (layerCore) {
      layerCore.setAttribute('transform', 'translate(0 ' + dyCore + ')');
    }
    if (layerLed) {
      const ledOpacity = Math.min(1, 0.35 + cut * 0.85).toFixed(2);
      layerLed.setAttribute('opacity', ledOpacity);
    }

    if (chipMiter) {
      chipMiter.style.opacity = cut >= 0.05 ? '1' : '0.78';
    }
    if (chipCore) {
      chipCore.style.opacity = cut >= 0.25 ? '1' : '0.55';
    }
    if (chipLed) {
      chipLed.style.opacity = cut >= 0.55 ? '1' : '0.35';
    }
  }

  function tick() {
    if (staticMode) {
      state.currentCut = state.targetCut;
      state.currentLightX = state.targetLightX;
      state.currentLightY = state.targetLightY;
      state.currentScroll = state.targetScroll;
      applyTransforms(state.currentCut, state.currentLightX, state.currentLightY, state.currentScroll);
      state.rafId = null;
      return;
    }

    const factor = 0.14;
    state.currentCut += (state.targetCut - state.currentCut) * factor;
    state.currentLightX += (state.targetLightX - state.currentLightX) * factor;
    state.currentLightY += (state.targetLightY - state.currentLightY) * factor;
    state.currentScroll += (state.targetScroll - state.currentScroll) * 0.22;

    applyTransforms(state.currentCut, state.currentLightX, state.currentLightY, state.currentScroll);

    const delta =
      Math.abs(state.targetCut - state.currentCut) +
      Math.abs(state.targetLightX - state.currentLightX) * 0.01 +
      Math.abs(state.targetLightY - state.currentLightY) * 0.01 +
      Math.abs(state.targetScroll - state.currentScroll);

    if (delta > 0.001) {
      state.rafId = window.requestAnimationFrame(tick);
    } else {
      state.rafId = null;
    }
  }

  function scheduleTick() {
    if (state.rafId === null) {
      state.rafId = window.requestAnimationFrame(tick);
    }
  }

  // Controle por slider e botões de estágio
  if (slider) {
    slider.addEventListener('input', function () {
      state.targetCut = parseFloat(slider.value) / 100;
      updateReadoutText(state.targetCut);
      scheduleTick();
    });
  }

  stageBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const v = parseFloat(btn.getAttribute('data-cut-stage'));
      state.targetCut = v;
      if (slider) slider.value = String(Math.round(v * 100));
      updateReadoutText(v);
      scheduleTick();
    });
  });

  // Resposta tátil de luz tangencial ao ponteiro / toque sobre a prancha
  if (plate) {
    plate.addEventListener('pointermove', function (e) {
      const rect = plate.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      state.targetLightX = Math.max(8, Math.min(92, x));
      state.targetLightY = Math.max(8, Math.min(92, y));
      scheduleTick();
    });
  }

  // Escuta de scroll acoplada ao progresso de leitura e abertura suave quando na 1ª dobra
  function onScroll() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    state.targetScroll = docH > 0 ? Math.max(0, Math.min(1, window.scrollY / docH)) : 0;
    scheduleTick();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Botão de alternância explícita de movimento reduzido
  if (motionToggle) {
    if (staticMode) {
      body.classList.add('static-motion');
      motionToggle.setAttribute('aria-pressed', 'true');
      motionToggle.textContent = 'Motion: Estático (Ativo)';
    }
    motionToggle.addEventListener('click', function () {
      staticMode = !staticMode;
      body.classList.toggle('static-motion', staticMode);
      motionToggle.setAttribute('aria-pressed', String(staticMode));
      motionToggle.textContent = staticMode ? 'Motion: Estático (Ativo)' : 'Motion: Coreografia rAF';
      scheduleTick();
    });
  }

  // Seleção de ambientes de exemplo da Veio Marcenaria integrada à Mesa de Projeto
  const selectedAmbients = new Set(['Cozinhas sob medida', 'Living e home theater']);
  const ambientBtns = document.querySelectorAll('[data-ambient-item]');
  const selectedListEl = document.getElementById('selected-ambients-text');

  function syncAmbientsUI() {
    ambientBtns.forEach(btn => {
      const name = btn.getAttribute('data-ambient-item');
      const isSel = selectedAmbients.has(name);
      btn.setAttribute('aria-pressed', String(isSel));
      const span = btn.querySelector('.btn-state');
      if (span) span.textContent = isSel ? 'Incluído ✓' : 'Incluir no orçamento →';
    });
    if (selectedListEl) {
      selectedListEl.textContent = selectedAmbients.size > 0
        ? Array.from(selectedAmbients).join(' · ')
        : 'Nenhum ambiente selecionado (clique nos ambientes acima ou escolha abaixo)';
    }
  }

  ambientBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const name = btn.getAttribute('data-ambient-item');
      if (selectedAmbients.has(name)) {
        selectedAmbients.delete(name);
      } else {
        selectedAmbients.add(name);
      }
      syncAmbientsUI();
      buildSummary();
    });
  });

  // Gerador local da Mesa de Projeto
  const form = document.getElementById('editorial-form');
  const output = document.getElementById('ed-output');
  const copyBtn = document.getElementById('ed-copy');

  function buildSummary() {
    if (!output) return;
    const perfil = (document.getElementById('ed-perfil') || {}).value || 'Proprietário Residencial';
    const cidade = (document.getElementById('ed-cidade') || {}).value || 'Vila Serena';
    const estagio = (document.getElementById('ed-estagio') || {}).value || 'Em obra / reforma';
    const projeto = (document.getElementById('ed-projeto') || {}).value || 'Preciso de medição em obra e projeto 3D';
    const prazo = (document.getElementById('ed-prazo') || {}).value || 'De 1 a 3 meses';
    const amb = selectedAmbients.size > 0 ? Array.from(selectedAmbients).join(', ') : 'A definir em reunião';

    output.textContent =
      'CADERNO DE ORÇAMENTO · VEIO MARCENARIA (GERAÇÃO LOCAL)\n' +
      'Solicitante: ' + perfil + ' | Cidade da obra: ' + cidade + '\n' +
      'Ambientes selecionados: ' + amb + '\n' +
      'Fase do imóvel: ' + estagio + ' | Projeto/Planta: ' + projeto + '\n' +
      'Prazo estimado: ' + prazo + '\n' +
      'Contato fictício: (00) 00000-0000 · Rua das Acácias, 120, Bairro Jardim, Vila Serena, SC.';
  }

  if (form) {
    form.addEventListener('change', buildSummary);
    const genBtn = document.getElementById('ed-generate');
    if (genBtn) {
      genBtn.addEventListener('click', buildSummary);
    }
  }

  if (copyBtn && output) {
    copyBtn.addEventListener('click', function () {
      buildSummary();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.textContent).then(function () {
          copyBtn.textContent = 'Resumo copiado ✓';
          setTimeout(function () {
            copyBtn.textContent = 'Copiar resumo para WhatsApp';
          }, 2000);
        });
      }
    });
  }

  updateReadoutText(state.targetCut);
  syncAmbientsUI();
  buildSummary();
  applyTransforms(state.currentCut, state.currentLightX, state.currentLightY, 0);
})();
