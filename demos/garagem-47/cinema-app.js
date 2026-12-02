(function () {
  'use strict';

  var docEl = document.documentElement;
  var header = document.getElementById('site-header');
  var heroSection = document.querySelector('.cinema-hero');
  var heroImg = document.getElementById('hero-img');
  var heroText = document.querySelector('.hero-text');
  var interludeCaption = document.querySelector('.interlude-caption');
  var parallaxNodes = Array.prototype.slice.call(document.querySelectorAll('.k-parallax'));
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var serviceEntries = Array.prototype.slice.call(document.querySelectorAll('.service-entry'));
  var pickButtons = Array.prototype.slice.call(document.querySelectorAll('.pick-service'));

  var screenFrame = document.querySelector('.screen-frame');
  var stageImg = document.getElementById('stage-img');
  var stageNum = document.getElementById('stage-num');
  var stageTitle = document.getElementById('stage-title');
  var stageDesc = document.getElementById('stage-desc');
  var stageCaption = document.getElementById('stage-caption');
  var stageCta = document.getElementById('stage-cta');

  var serviceSelect = document.getElementById('service-select');
  var carModelInput = document.getElementById('car-model');
  var carKmInput = document.getElementById('car-km');
  var carNotesInput = document.getElementById('car-notes');
  var periodSelect = document.getElementById('period-select');
  var bookingSummary = document.getElementById('booking-summary');
  var copyBtn = document.getElementById('copy-booking');

  var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var state = {
    reducedMotion: !!reducedMotionQuery.matches,
    scrollY: window.scrollY || 0,
    smoothScrollY: window.scrollY || 0,
    heroProgress: 0,
    heroEntered: false,
    activeChapter: 0,
    renderCount: 0,
    isIdle: true
  };

  var rafId = 0;
  var lastTs = 0;
  var switchTimer = 0;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', (window.scrollY || 0) > 48);
  }

  function applySceneChoreography(currentY) {
    var vh = window.innerHeight || 900;

    // 1. Coreografia do Hero: parallax + dolly-zoom sutil + fade suave da camada de texto
    if (heroSection) {
      var heroH = heroSection.offsetHeight || vh;
      var p = clamp(currentY / Math.max(heroH, 1), 0, 1);
      state.heroProgress = Number(p.toFixed(3));
      if (heroImg) {
        var heroY = p * 54;
        var heroScale = 1.03 + p * 0.05;
        heroImg.style.transform = 'translate3d(0, ' + heroY.toFixed(1) + 'px, 0) scale(' + heroScale.toFixed(4) + ')';
      }
      if (heroText) {
        var textY = -p * 26;
        var textOp = 1 - p * 0.52;
        heroText.style.transform = 'translate3d(0, ' + textY.toFixed(1) + 'px, 0)';
        heroText.style.opacity = textOp.toFixed(3);
      }
    }

    // 2. Parallax + descompressao de escala nas cenas full-bleed (Cena 03 e Cena 04)
    for (var i = 0; i < parallaxNodes.length; i++) {
      var img = parallaxNodes[i];
      if (img === heroImg) continue;
      var speed = Number(img.getAttribute('data-speed') || '0.14');
      var parent = img.parentElement;
      if (!parent) continue;
      var rect = parent.getBoundingClientRect();
      if (rect.bottom < -140 || rect.top > vh + 140) continue;
      var progress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
      var centerDelta = (rect.top + rect.height * 0.5) - vh * 0.5;
      var offset = clamp(centerDelta * speed, -44, 44);
      var scale = 1.07 - progress * 0.04;
      img.style.transform = 'translate3d(0, ' + offset.toFixed(1) + 'px, 0) scale(' + scale.toFixed(4) + ')';
    }

    // 3. Flutuacao discreta da legenda panoramica
    if (interludeCaption && interludeCaption.parentElement) {
      var iRect = interludeCaption.parentElement.getBoundingClientRect();
      if (iRect.bottom > -80 && iRect.top < vh + 80) {
        var iProg = clamp((vh - iRect.top) / (vh + iRect.height), 0, 1);
        var capY = (0.5 - iProg) * 20;
        interludeCaption.style.transform = 'translate3d(0, ' + capY.toFixed(1) + 'px, 0)';
      }
    }
  }

  function resetChoreography() {
    state.heroProgress = 0;
    for (var i = 0; i < parallaxNodes.length; i++) {
      parallaxNodes[i].style.transform = 'none';
    }
    if (heroText) {
      heroText.style.transform = 'none';
      heroText.style.opacity = '1';
    }
    if (interludeCaption) {
      interludeCaption.style.transform = 'none';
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
    var alpha = 1 - Math.exp(-9.5 * dt);

    state.smoothScrollY += (state.scrollY - state.smoothScrollY) * alpha;
    applySceneChoreography(state.smoothScrollY);
    state.renderCount += 1;

    if (Math.abs(state.scrollY - state.smoothScrollY) < 0.35) {
      state.smoothScrollY = state.scrollY;
      applySceneChoreography(state.smoothScrollY);
      state.isIdle = true;
      lastTs = 0;
      return;
    }

    state.isIdle = false;
    rafId = window.requestAnimationFrame(tick);
  }

  function wake() {
    updateHeaderState();
    if (state.reducedMotion) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      state.isIdle = true;
      resetChoreography();
      return;
    }
    state.isIdle = false;
    if (!rafId && !document.hidden) {
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function selectChapter(index) {
    if (index < 0 || index >= serviceEntries.length) return;
    state.activeChapter = index;

    for (var i = 0; i < serviceEntries.length; i++) {
      var active = i === index;
      serviceEntries[i].classList.toggle('is-active', active);
      var trig = serviceEntries[i].querySelector('.chapter-trigger');
      if (trig) trig.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    var entry = serviceEntries[index];
    var numEl = entry.querySelector('.chapter-num');
    var titleEl = entry.querySelector('.chapter-title');
    var descEl = entry.querySelector('.chapter-detail p');
    var sceneSrc = entry.getAttribute('data-scene') || 'assets/hero-garage.jpg';
    var scenePos = entry.getAttribute('data-pos') || '50% 50%';
    var caption = entry.getAttribute('data-caption') || '';
    var titleText = titleEl ? titleEl.textContent : '';

    if (stageNum && numEl) stageNum.textContent = numEl.textContent;
    if (stageTitle) stageTitle.textContent = titleText;
    if (stageDesc && descEl) stageDesc.textContent = descEl.textContent;
    if (stageCaption) stageCaption.textContent = caption;
    if (stageCta) stageCta.setAttribute('data-service-name', titleText);

    if (stageImg) {
      if (state.reducedMotion) {
        stageImg.src = sceneSrc;
        stageImg.style.objectPosition = scenePos;
      } else {
        if (switchTimer) window.clearTimeout(switchTimer);
        if (screenFrame) screenFrame.classList.add('is-switching');
        switchTimer = window.setTimeout(function () {
          stageImg.src = sceneSrc;
          stageImg.style.objectPosition = scenePos;
          if (screenFrame) screenFrame.classList.remove('is-switching');
        }, 120);
      }
    }
  }

  function routeToBooking(serviceName) {
    if (serviceSelect && serviceName) {
      serviceSelect.value = serviceName;
      updateBookingSummary();
    }
    var target = document.getElementById('agendamento');
    if (target) {
      target.scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth' });
    }
  }

  function showAllReveals() {
    for (var i = 0; i < revealNodes.length; i++) {
      revealNodes[i].classList.add('is-visible');
    }
    if (heroSection) {
      heroSection.classList.add('is-entered');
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
        if (heroSection) {
          heroSection.classList.add('is-entered');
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

  function updateBookingSummary() {
    var svc = serviceSelect ? serviceSelect.value : 'Revisão preventiva por quilometragem';
    var model = (carModelInput && carModelInput.value ? carModelInput.value.trim() : '') || 'Veículo não informado';
    var km = (carKmInput && carKmInput.value ? carKmInput.value.trim() : '') || '60.000 km';
    var notes = carNotesInput && carNotesInput.value ? carNotesInput.value.trim() : '';
    var period = periodSelect ? periodSelect.value : 'Manhã (08h às 12h)';
    var text = 'Agendamento Garagem 47: ' + model + ' (' + km + ') · Serviço: ' + svc + ' · Período: ' + period;
    if (notes) text += ' · Obs.: ' + notes;
    text += '. Orçamento aprovado antes de qualquer troca.';
    if (bookingSummary) bookingSummary.textContent = text;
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

  for (var c = 0; c < serviceEntries.length; c++) {
    (function (idx) {
      var trig = serviceEntries[idx].querySelector('.chapter-trigger');
      if (trig) {
        trig.addEventListener('click', function () {
          selectChapter(idx);
        });
      }
    })(c);
  }

  for (var p = 0; p < pickButtons.length; p++) {
    pickButtons[p].addEventListener('click', function () {
      routeToBooking(this.getAttribute('data-service-name'));
    });
  }

  if (stageCta) {
    stageCta.addEventListener('click', function () {
      routeToBooking(this.getAttribute('data-service-name'));
    });
  }

  if (serviceSelect) serviceSelect.addEventListener('change', updateBookingSummary);
  if (carModelInput) carModelInput.addEventListener('input', updateBookingSummary);
  if (carKmInput) carKmInput.addEventListener('input', updateBookingSummary);
  if (carNotesInput) carNotesInput.addEventListener('input', updateBookingSummary);
  if (periodSelect) periodSelect.addEventListener('change', updateBookingSummary);

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = bookingSummary ? bookingSummary.textContent : '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = 'Resumo copiado';
        }).catch(function () {
          copyBtn.textContent = 'Resumo pronto acima';
        });
      } else {
        copyBtn.textContent = 'Resumo pronto acima';
      }
      window.setTimeout(function () {
        copyBtn.textContent = 'Copiar resumo para agendamento';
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

  // Boot
  updateHeaderState();
  initReveals();
  updateBookingSummary();
  if (!state.reducedMotion) {
    applySceneChoreography(state.scrollY);
  } else {
    resetChoreography();
  }

  // Read-only telemetry handle
  window.garagem47 = {
    getState: function () {
      var imgs = Array.prototype.slice.call(document.querySelectorAll('img'));
      var loadedImgs = imgs.filter(function (im) { return im.complete && im.naturalWidth > 0; }).length;
      return {
        protocol: window.location.protocol,
        reducedMotion: state.reducedMotion,
        heroEntered: state.heroEntered,
        heroProgress: state.heroProgress,
        activeChapter: state.activeChapter,
        isIdle: state.isIdle,
        renderCount: state.renderCount,
        imagesTotal: imgs.length,
        imagesLoaded: loadedImgs,
        serviceCount: document.querySelectorAll('.service-entry').length,
        scrollY: window.scrollY || 0,
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        viewport: [window.innerWidth, window.innerHeight]
      };
    }
  };
})();
