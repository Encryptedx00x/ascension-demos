(function () {
  'use strict';

  var docEl = document.documentElement;
  var header = document.getElementById('site-header');
  var heroStage = document.querySelector('.hero-stage');
  var parallaxNodes = Array.prototype.slice.call(document.querySelectorAll('.k-parallax'));
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var practiceTabs = Array.prototype.slice.call(document.querySelectorAll('.practice-tab'));
  var choiceButtons = Array.prototype.slice.call(document.querySelectorAll('.choice-btn'));

  var areaNum = document.getElementById('area-num');
  var areaTitle = document.getElementById('area-title');
  var areaDesc = document.getElementById('area-desc');
  var areaConduct = document.getElementById('area-conduct');
  var areaBring = document.getElementById('area-bring');
  var areaSelectBtn = document.getElementById('area-select-btn');

  var waPreview = document.getElementById('whatsapp-preview');
  var waLink = document.getElementById('whatsapp-link');
  var copyBtn = document.getElementById('copy-msg');

  var areas = [
    {
      num: '01',
      title: 'Check-up urológico e prevenção',
      motif: 'Check-up urológico e prevenção',
      desc: 'Avaliação preventiva anual a partir dos 45 anos (ou 40 anos quando há histórico familiar), integrando conversa clínica detalhada, avaliação prostática, exames laboratoriais como PSA e rastreamento de fatores metabólicos.',
      conduct: 'Revisamos histórico pessoal, medicações em uso e exames anteriores antes de solicitar apenas o que realmente ajuda na decisão médica.',
      bring: 'Exames de sangue recentes (PSA, creatinina, glicemia) e ultrassonografias feitas nos últimos 12 meses. Não é obrigatório ter exames para a primeira consulta.'
    },
    {
      num: '02',
      title: 'Cálculos renais (pedra nos rins)',
      motif: 'Cálculos renais (pedra nos rins)',
      desc: 'Investigação de crises renais, avaliação de tamanho e localização do cálculo em exames de imagem, definição segura entre manejo clínico ou procedimento e estudo metabólico para evitar novas formações.',
      conduct: 'Avaliamos dor, função renal e imagens recentes para explicar com clareza se há chance de eliminação espontânea ou necessidade de intervenção.',
      bring: 'Tomografia ou ultrassom de rins e vias urinárias (laudo e imagens) e lista de analgésicos utilizados recentemente.'
    },
    {
      num: '03',
      title: 'Sintomas urinários e próstata',
      motif: 'Sintomas urinários e próstata',
      desc: 'Acompanhamento de hiperplasia prostática benigna (HPB), jato urinário enfraquecido, urgência ou necessidade frequente de levantar à noite, com plano proporcional para recuperar conforto e qualidade do sono.',
      conduct: 'Mapeamos a intensidade dos sintomas e o impacto na rotina diária antes de definir ajuste de hábitos, medicação ou acompanhamento periódico.',
      bring: 'Relação de medicamentos de uso contínuo e, se tiver, exames anteriores de PSA ou ultrassonografia da próstata e bexiga.'
    },
    {
      num: '04',
      title: 'Saúde sexual e andrologia',
      motif: 'Saúde sexual e andrologia',
      desc: 'Atendimento sigiloso para disfunção erétil, alterações de libido, avaliação hormonal masculina e orientação sobre vasectomia, integrando saúde vascular, metabólica e bem-estar.',
      conduct: 'Conversa direta em ambiente reservado, investigando causas clínicas reais antes de qualquer prescrição ou procedimento.',
      bring: 'Exames hormonais ou cardiológicos recentes, se já realizados, e lista de medicações contínuas.'
    },
    {
      num: '05',
      title: 'Infecções urinárias e urologia geral',
      motif: 'Consulta urológica geral',
      desc: 'Investigação de infecções urinárias de repetição em homens e mulheres, ardência miccional, presença de sangue na urina e alterações em exames de rotina.',
      conduct: 'Identificamos fatores predisponentes e resultados de urocultura para interromper ciclos repetidos de antibióticos sem diagnóstico preciso.',
      bring: 'Exames de urina (EAS e urocultura) recentes e nomes de antibióticos usados nos últimos meses.'
    }
  ];

  var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var state = {
    reducedMotion: !!reducedMotionQuery.matches,
    scrollY: window.scrollY || 0,
    smoothScrollY: window.scrollY || 0,
    activeArea: 0,
    motif: 'Check-up urológico e prevenção',
    visit: 'Primeira consulta',
    period: 'Manhã',
    heroEntered: false,
    renderCount: 0,
    isIdle: true
  };

  var rafId = 0;
  var lastTs = 0;

  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', (window.scrollY || 0) > 24);
  }

  function applyParallax() {
    var vh = window.innerHeight || 900;
    for (var i = 0; i < parallaxNodes.length; i++) {
      var img = parallaxNodes[i];
      var parent = img.parentElement;
      if (!parent) continue;
      var rect = parent.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) continue;
      var speed = Number(img.getAttribute('data-speed') || '0.12');
      var delta = (rect.top + rect.height * 0.5) - vh * 0.5;
      var offset = Math.max(-36, Math.min(36, delta * speed));
      img.style.transform = 'translate3d(0, ' + offset.toFixed(1) + 'px, 0) scale(1.04)';
    }
  }

  function resetParallax() {
    for (var i = 0; i < parallaxNodes.length; i++) {
      parallaxNodes[i].style.transform = 'none';
    }
  }

  function tick(now) {
    rafId = 0;
    if (document.hidden || state.reducedMotion) {
      state.isIdle = true;
      lastTs = 0;
      return;
    }
    var rawDt = lastTs ? (now - lastTs) / 1000 : 1 / 60;
    lastTs = now;
    var dt = Math.min(Math.max(rawDt, 0.001), 0.05);
    var alpha = 1 - Math.exp(-10 * dt);
    state.smoothScrollY += (state.scrollY - state.smoothScrollY) * alpha;
    applyParallax();
    state.renderCount += 1;

    if (Math.abs(state.scrollY - state.smoothScrollY) < 0.35) {
      state.smoothScrollY = state.scrollY;
      applyParallax();
      state.isIdle = true;
      lastTs = 0;
      return;
    }
    state.isIdle = false;
    rafId = window.requestAnimationFrame(tick);
  }

  function wake() {
    updateHeader();
    if (state.reducedMotion) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      state.isIdle = true;
      resetParallax();
      return;
    }
    state.isIdle = false;
    if (!rafId && !document.hidden) {
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function selectArea(idx) {
    var item = areas[idx];
    if (!item) return;
    state.activeArea = idx;
    for (var i = 0; i < practiceTabs.length; i++) {
      var active = i === idx;
      practiceTabs[i].classList.toggle('is-active', active);
      practiceTabs[i].setAttribute('aria-selected', active ? 'true' : 'false');
    }
    if (areaNum) areaNum.textContent = item.num;
    if (areaTitle) areaTitle.textContent = item.title;
    if (areaDesc) areaDesc.textContent = item.desc;
    if (areaConduct) areaConduct.textContent = item.conduct;
    if (areaBring) areaBring.textContent = item.bring;
    if (areaSelectBtn) areaSelectBtn.setAttribute('data-motif', item.motif);
  }

  function syncChoiceButtons(group, value) {
    for (var i = 0; i < choiceButtons.length; i++) {
      var btn = choiceButtons[i];
      if (btn.getAttribute('data-group') === group) {
        btn.classList.toggle('is-selected', btn.getAttribute('data-value') === value);
      }
    }
  }

  function updateWhatsAppPreview() {
    var text = 'Olá, recepção do Dr. Marcelo Vidal. Gostaria de verificar disponibilidade para ' +
      state.visit.toLowerCase() + ' em urologia (' + state.motif + '), preferencialmente no período: ' +
      state.period + '.';
    if (waPreview) waPreview.textContent = text;
    if (waLink) {
      waLink.href = 'https://wa.me/5500000000000?text=' + encodeURIComponent(text);
    }
  }

  function showAllReveals() {
    for (var i = 0; i < revealNodes.length; i++) {
      revealNodes[i].classList.add('is-visible');
    }
    if (heroStage) {
      heroStage.classList.add('is-entered');
      state.heroEntered = true;
    }
  }

  function initReveals() {
    if (state.reducedMotion || !('IntersectionObserver' in window)) {
      showAllReveals();
      return;
    }
    docEl.classList.add('js-motion');
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (heroStage) {
          heroStage.classList.add('is-entered');
          state.heroEntered = true;
        }
      });
    });
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-visible');
          io.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

    for (var j = 0; j < revealNodes.length; j++) {
      io.observe(revealNodes[j]);
    }
  }

  // Events
  window.addEventListener('scroll', function () {
    state.scrollY = window.scrollY || 0;
    wake();
  }, { passive: true });

  window.addEventListener('resize', function () {
    state.scrollY = window.scrollY || 0;
    wake();
  });

  for (var t = 0; t < practiceTabs.length; t++) {
    (function (idx) {
      practiceTabs[idx].addEventListener('click', function () {
        selectArea(idx);
      });
    })(t);
  }

  if (areaSelectBtn) {
    areaSelectBtn.addEventListener('click', function () {
      var motif = this.getAttribute('data-motif');
      if (motif) {
        state.motif = motif;
        syncChoiceButtons('motif', motif);
        updateWhatsAppPreview();
      }
      var target = document.getElementById('triagem');
      if (target) target.scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth' });
    });
  }

  for (var c = 0; c < choiceButtons.length; c++) {
    choiceButtons[c].addEventListener('click', function () {
      var group = this.getAttribute('data-group');
      var value = this.getAttribute('data-value');
      if (!group || !value) return;
      state[group] = value;
      syncChoiceButtons(group, value);
      updateWhatsAppPreview();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = waPreview ? waPreview.textContent : '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = 'Mensagem copiada';
        }).catch(function () {
          copyBtn.textContent = 'Mensagem pronta acima';
        });
      } else {
        copyBtn.textContent = 'Mensagem pronta acima';
      }
      window.setTimeout(function () {
        copyBtn.textContent = 'Copiar mensagem';
      }, 2200);
    });
  }

  if (reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener('change', function (e) {
      state.reducedMotion = !!e.matches;
      if (state.reducedMotion) {
        docEl.classList.remove('js-motion');
        showAllReveals();
      }
      wake();
    });
  }

  updateHeader();
  initReveals();
  updateWhatsAppPreview();
  if (!state.reducedMotion) {
    applyParallax();
  } else {
    resetParallax();
  }

  window.vidalFlagship = {
    getState: function () {
      var imgs = Array.prototype.slice.call(document.querySelectorAll('img'));
      var loaded = imgs.filter(function (im) { return im.complete && im.naturalWidth > 0; }).length;
      return {
        heroEntered: state.heroEntered,
        reducedMotion: state.reducedMotion,
        isIdle: state.isIdle,
        renderCount: state.renderCount,
        activeArea: state.activeArea,
        motif: state.motif,
        visit: state.visit,
        period: state.period,
        imagesTotal: imgs.length,
        imagesLoaded: loaded,
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        viewport: [window.innerWidth, window.innerHeight]
      };
    }
  };
})();
