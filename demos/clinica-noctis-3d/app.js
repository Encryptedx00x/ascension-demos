(function () {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;

  document.documentElement.classList.add('js-motion');

  const CHAPTERS = [
    {
      num: '01',
      tag: 'Investigação clínica',
      title: 'Diagnóstico urológico de precisão',
      desc: 'Avaliação criteriosa de sintomas urinários, alterações em exames de imagem ou laboratoriais e segundas opiniões urológicas, com correlação direta entre clínica e imagem antes de qualquer conduta.',
      focus: 'Revisão detalhada do histórico clínico, sintomas atuais e medicações em uso, buscando clareza diagnóstica sem exames redundantes.',
      prep: 'Laudos e imagens recentes (ultrassom, tomografia ou ressonância) e exames de sangue anteriores, caso já possua.',
      motif: 'Diagnóstico urológico de precisão',
      colorHex: 0x4a7c8c,
      rotOffset: 0.0
    },
    {
      num: '02',
      tag: 'Litíase e procedimentos',
      title: 'Cálculos renais e endourologia',
      desc: 'Estudo de tamanho, densidade e localização de cálculos renais ou ureterais para definir com segurança entre tratamento clínico conservador, procedimento minimamente invasivo e prevenção metabólica.',
      focus: 'Avaliação de dor, função renal e exames de imagem para orientar a conduta menos invasiva e mais previsível.',
      prep: 'Tomografia de abdome ou ultrassonografia de vias urinárias (laudo e imagens) e relação de medicações usadas em crises.',
      motif: 'Cálculos renais e endourologia',
      colorHex: 0x5c8f99,
      rotOffset: 1.15
    },
    {
      num: '03',
      tag: 'Acompanhamento masculino',
      title: 'Saúde prostática e fluxo urinário',
      desc: 'Investigação de jato urinário fraco, aumento da frequência noturna e alterações prostáticas benignas ou suspeitas, conduzida com objetividade e total respeito à privacidade do paciente.',
      focus: 'Diferenciação clara entre alterações benignas e quadros que exigem investigação complementar, explicando cada resultado em linguagem direta.',
      prep: 'Exames de PSA anteriores (se houver), ultrassonografia prostática e lista de medicamentos de uso contínuo.',
      motif: 'Saúde prostática e fluxo urinário',
      colorHex: 0x6f98a6,
      rotOffset: 2.3
    },
    {
      num: '04',
      tag: 'Prevenção contínua',
      title: 'Check-up urológico preventivo',
      desc: 'Acompanhamento anual voltado à prevenção de doenças renais, vesicais e prostáticas, ajustado à idade, histórico familiar e rotina de cada paciente.',
      focus: 'Organização de exames periódicos proporcionais ao perfil de risco, criando uma linha de base segura ao longo dos anos.',
      prep: 'Exames laboratoriais dos últimos 12 meses, caso possua. Não é obrigatório levar exames para a primeira consulta.',
      motif: 'Check-up urológico preventivo',
      colorHex: 0x416e7d,
      rotOffset: 3.45
    }
  ];

  const state = {
    activeChapter: 0,
    motif: CHAPTERS[0].motif,
    visit: 'Primeira consulta',
    shift: 'Manhã',
    webglActive: false,
    renderCount: 0,
    isIdle: true
  };

  /* Header compacto no scroll */
  const header = document.getElementById('site-header');
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* Reveals de entrada */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* Seletor de capitulos clinicos */
  const tabBtns = Array.from(document.querySelectorAll('.chapter-btn'));
  const stageNum = document.getElementById('stage-num');
  const stageTag = document.getElementById('stage-tag');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');
  const stageFocus = document.getElementById('stage-focus');
  const stagePrep = document.getElementById('stage-prep');
  const chapterToContact = document.getElementById('chapter-to-contact');

  let targetChapterRot = 0;
  let targetAccentColor = CHAPTERS[0].colorHex;

  function setChapter(idx) {
    const ch = CHAPTERS[idx] || CHAPTERS[0];
    state.activeChapter = idx;
    targetChapterRot = ch.rotOffset;
    targetAccentColor = ch.colorHex;

    tabBtns.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (stageNum) stageNum.textContent = ch.num;
    if (stageTag) stageTag.textContent = ch.tag;
    if (stageTitle) stageTitle.textContent = ch.title;
    if (stageDesc) stageDesc.textContent = ch.desc;
    if (stageFocus) stageFocus.textContent = ch.focus;
    if (stagePrep) stagePrep.textContent = ch.prep;

    if (reducedMotion && renderStaticFrame) {
      renderStaticFrame();
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-chapter') || '0');
      setChapter(idx);
    });
  });

  /* Montador de resumo para ligacao */
  const briefOutput = document.getElementById('brief-output');
  const copyBtn = document.getElementById('copy-brief-btn');
  const choiceRows = Array.from(document.querySelectorAll('.choice-row'));

  function updateBrief() {
    const msg =
      'Olá, recepção do Dr. Rafael Monteiro · Clínica Noctis. Gostaria de consultar disponibilidade para ' +
      state.visit.toLowerCase() +
      ' em urologia (' +
      state.motif +
      '), preferencialmente no turno: ' +
      state.shift +
      '.';
    if (briefOutput) briefOutput.textContent = msg;
  }

  function syncChoiceGroup(groupName, value) {
    const row = document.querySelector('.choice-row[data-group="' + groupName + '"]');
    if (!row) return;
    Array.from(row.querySelectorAll('.choice-btn')).forEach((btn) => {
      btn.classList.toggle('is-selected', btn.getAttribute('data-value') === value);
    });
  }

  choiceRows.forEach((row) => {
    const groupName = row.getAttribute('data-group');
    row.addEventListener('click', (e) => {
      const btn = e.target.closest('.choice-btn');
      if (!btn || !groupName) return;
      const val = btn.getAttribute('data-value');
      if (!val) return;
      state[groupName] = val;
      syncChoiceGroup(groupName, val);
      updateBrief();
    });
  });

  if (chapterToContact) {
    chapterToContact.addEventListener('click', () => {
      const ch = CHAPTERS[state.activeChapter] || CHAPTERS[0];
      state.motif = ch.motif;
      syncChoiceGroup('motif', ch.motif);
      updateBrief();
      const target = document.getElementById('contato');
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = briefOutput ? briefOutput.textContent.trim() : '';
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = 'Resumo copiado';
        setTimeout(() => {
          copyBtn.textContent = 'Copiar resumo';
        }, 2000);
      } catch (_) {
        copyBtn.textContent = 'Selecione e copie acima';
      }
    });
  }

  updateBrief();

  /* Escultura 3D WebGL (Three.js local) acoplada ao scroll e ponteiro sem travar rolagem */
  const canvas = document.getElementById('sculpture-canvas');
  let renderStaticFrame = null;
  let rafId = null;

  function initWebGLSculpture() {
    if (!canvas || typeof window.THREE === 'undefined') return;

    let renderer;
    try {
      renderer = new window.THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (_) {
      return;
    }

    state.webglActive = true;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new window.THREE.Scene();
    const camera = new window.THREE.PerspectiveCamera(
      38,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 9.2);

    const sculptureGroup = new window.THREE.Group();
    scene.add(sculptureGroup);

    /* Nucleo escultorico organico-optico (torus knot lapidado) */
    const coreGeo = new window.THREE.TorusKnotGeometry(1.38, 0.34, 180, 32, 2, 3);
    const coreMat = new window.THREE.MeshStandardMaterial({
      color: 0x162028,
      metalness: 0.72,
      roughness: 0.24,
      emissive: 0x0c1b22,
      emissiveIntensity: 0.55
    });
    const coreMesh = new window.THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    /* Aneis de calibracao optica em titanio escovado */
    const ringGeo1 = new window.THREE.TorusGeometry(2.35, 0.016, 16, 128);
    const ringMat = new window.THREE.MeshStandardMaterial({
      color: 0x83b4c4,
      metalness: 0.85,
      roughness: 0.22
    });
    const ring1 = new window.THREE.Mesh(ringGeo1, ringMat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    sculptureGroup.add(ring1);

    const ringGeo2 = new window.THREE.TorusGeometry(2.75, 0.011, 16, 128);
    const ringMat2 = new window.THREE.MeshStandardMaterial({
      color: 0xedeae3,
      metalness: 0.6,
      roughness: 0.35,
      transparent: true,
      opacity: 0.45
    });
    const ring2 = new window.THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    sculptureGroup.add(ring2);

    /* Iluminacao de estudio (key light quente + rim cobalt cirurgico + fill suave) */
    const ambient = new window.THREE.AmbientLight(0xd9e4ec, 0.55);
    scene.add(ambient);

    const keyLight = new window.THREE.DirectionalLight(0xf6ead7, 1.55);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    const rimLight = new window.THREE.PointLight(0x4a7c8c, 3.2, 18);
    rimLight.position.set(-4.5, 2.2, 3.5);
    scene.add(rimLight);

    const underLight = new window.THREE.PointLight(0x83b4c4, 1.6, 15);
    underLight.position.set(3.2, -3.6, 2.4);
    scene.add(underLight);

    let pointerX = 0;
    let pointerY = 0;
    let currentRotX = 0.2;
    let currentRotY = 0.4;
    let currentPosX = 2.05;
    let currentPosY = 0.06;
    let currentScroll = 0;
    const accentColor = new window.THREE.Color(targetAccentColor);

    function updateLayoutPosition() {
      const w = window.innerWidth;
      if (w < 680) {
        currentPosX = 0.0;
        currentPosY = 0.42;
        sculptureGroup.scale.setScalar(0.62);
      } else if (w < 1024) {
        currentPosX = w < 900 ? 0.0 : 1.55;
        currentPosY = 0.14;
        sculptureGroup.scale.setScalar(0.76);
      } else {
        currentPosX = 2.05;
        currentPosY = 0.06;
        sculptureGroup.scale.setScalar(0.86);
      }
    }

    updateLayoutPosition();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      updateLayoutPosition();
      if (reducedMotion && renderStaticFrame) {
        renderStaticFrame();
      }
    });

    window.addEventListener(
      'pointermove',
      (e) => {
        if (reducedMotion) return;
        pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      },
      { passive: true }
    );

    const studioImg = document.querySelector('.studio-frame img');

    function updateParallaxImage() {
      if (!studioImg || reducedMotion) return;
      const rect = studioImg.parentElement.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - vh / 2) / vh));
      studioImg.style.transform = 'translate3d(0,' + (progress * 18).toFixed(1) + 'px,0) scale(1.04)';
    }

    renderStaticFrame = function () {
      sculptureGroup.position.set(currentPosX, currentPosY, 0);
      sculptureGroup.rotation.set(0.28, 0.55 + targetChapterRot * 0.4, 0);
      rimLight.color.setHex(targetAccentColor);
      renderer.render(scene, camera);
      state.renderCount += 1;
      state.isIdle = true;
    };

    function animate(now) {
      if (reducedMotion) {
        state.isIdle = true;
        rafId = null;
        return;
      }

      state.isIdle = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollNorm = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      currentScroll += (scrollNorm - currentScroll) * 0.08;

      const t = now * 0.00028;
      const desiredRotY = t + currentScroll * Math.PI * 1.45 + targetChapterRot + pointerX * 0.28;
      const desiredRotX = 0.22 + currentScroll * 0.55 + pointerY * 0.18;

      currentRotY += (desiredRotY - currentRotY) * 0.06;
      currentRotX += (desiredRotX - currentRotX) * 0.06;

      sculptureGroup.rotation.y = currentRotY;
      sculptureGroup.rotation.x = currentRotX;
      sculptureGroup.position.x = currentPosX * (1 - currentScroll * 0.55);
      sculptureGroup.position.y = currentPosY + Math.sin(t * 2.2) * 0.10 - currentScroll * 0.22;

      ring1.rotation.z = t * 0.9;
      ring2.rotation.y = -t * 0.7;

      accentColor.setHex(targetAccentColor);
      rimLight.color.lerp(accentColor, 0.05);

      updateParallaxImage();
      renderer.render(scene, camera);
      state.renderCount += 1;

      rafId = window.requestAnimationFrame(animate);
    }

    if (reducedMotion) {
      renderStaticFrame();
    } else {
      rafId = window.requestAnimationFrame(animate);
    }

    reducedMotionQuery.addEventListener('change', (ev) => {
      reducedMotion = ev.matches;
      if (reducedMotion) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        reveals.forEach((el) => el.classList.add('is-visible'));
        renderStaticFrame();
      } else if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    });
  }

  initWebGLSculpture();

  window.monteiroFlagship = {
    getState: function () {
      const imgs = Array.from(document.querySelectorAll('img'));
      const loaded = imgs.filter((i) => i.complete && i.naturalWidth > 0).length;
      return {
        activeChapter: state.activeChapter,
        motif: state.motif,
        visit: state.visit,
        shift: state.shift,
        webglActive: state.webglActive,
        reducedMotion: reducedMotion,
        isIdle: state.isIdle,
        renderCount: state.renderCount,
        imagesLoaded: loaded,
        imagesTotal: imgs.length,
        overflowX: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
        viewport: [window.innerWidth, window.innerHeight]
      };
    }
  };
})();
