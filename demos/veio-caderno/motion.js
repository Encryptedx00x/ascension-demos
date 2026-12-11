/* Carregamento mascarado, revelação ao rolar e montagem de mensagem. Sem envio externo. */
(function () {
  'use strict';
  window.__asReady = true;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (sel, fn, ctx) { Array.prototype.forEach.call((ctx || document).querySelectorAll(sel), fn); };

  /* Imagens: decode antes de revelar, com limite de 3 s */
  each('img[data-as-reveal]', function (img) {
    var host = img.closest('.as-img-host');
    var done = false, timer = null;
    function ready() {
      if (done) return;
      done = true;
      clearTimeout(timer);
      img.classList.add('as-img-ready');
      if (host) host.classList.add('as-img-host-ready');
    }
    function arm() { if (!timer && !done) timer = setTimeout(ready, 3000); }
    function decode() { if (img.decode) img.decode().then(ready, ready); else ready(); }
    if (img.complete) { arm(); decode(); return; }
    img.addEventListener('load', decode, { once: true });
    img.addEventListener('error', ready, { once: true });
    if (img.loading === 'lazy' && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { arm(); io.disconnect(); }
      });
      io.observe(host || img);
    } else {
      arm();
    }
  });

  /* Revelação ao rolar */
  var blocks = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  function show(el) { el.classList.add('as-in'); }
  function sweep() {
    var limit = window.innerHeight * 0.96;
    blocks = blocks.filter(function (el) {
      if (el.getBoundingClientRect().top < limit) { show(el); return false; }
      return true;
    });
  }
  if (reduce || !('IntersectionObserver' in window)) {
    blocks.forEach(show);
  } else {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { show(e.target); seen.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -5% 0px' });
    blocks.forEach(function (el) { seen.observe(el); });
    window.addEventListener('scroll', sweep, { passive: true });
    window.addEventListener('resize', sweep, { passive: true });
    sweep();
  }

  /* Escolha vinda de um cartão: marca a opção no formulário curto */
  var form = document.querySelector('[data-composer]');
  each('[data-pick]', function (link) {
    link.addEventListener('click', function () {
      if (!form) return;
      each('input[type="radio"], input[type="checkbox"]', function (input) {
        if (input.value === link.getAttribute('data-pick')) { input.checked = true; }
      }, form);
      compose();
    });
  });

  /* Mensagem pronta para copiar */
  var preview = form && form.querySelector('[data-preview]');
  var status = form && form.querySelector('[data-status]');
  function compose() {
    if (!form) return '';
    var groups = {}, order = [];
    each('input, select', function (field) {
      var label = field.getAttribute('data-label');
      if (!label) return;
      if ((field.type === 'radio' || field.type === 'checkbox') && !field.checked) return;
      var value = field.value.trim();
      if (!value) return;
      if (!groups[label]) { groups[label] = []; order.push(label); }
      groups[label].push(value);
    }, form);
    var text = [form.getAttribute('data-intro')].concat(order.map(function (label) {
      return label + ': ' + groups[label].join(', ');
    })).join('\n');
    if (preview) preview.textContent = text;
    return text;
  }
  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    area.remove();
    return ok;
  }
  if (form) {
    form.addEventListener('input', function () { if (status) status.textContent = ''; compose(); });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var text = compose();
      var done = function (ok) {
        if (status) status.textContent = ok ? 'Mensagem copiada. É só colar no WhatsApp.' : 'Não deu para copiar. Selecione o texto acima e copie.';
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      } else {
        done(fallbackCopy(text));
      }
    });
    compose();
  }

  /* Abas simples; sem JavaScript todos os painéis ficam visíveis */
  each('[data-tabs]', function (box) {
    var buttons = box.querySelectorAll('[data-tab]');
    function select(id) {
      Array.prototype.forEach.call(buttons, function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-tab') === id));
      });
      each('[data-panel]', function (p) { p.hidden = p.getAttribute('data-panel') !== id; }, box);
    }
    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener('click', function () { select(b.getAttribute('data-tab')); });
    });
    var current = box.querySelector('[data-tab][aria-pressed="true"]') || buttons[0];
    if (current) select(current.getAttribute('data-tab'));
  });
})();
