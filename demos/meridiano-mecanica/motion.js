/* Tailored motion engine: meridiano-mecanica (industrial-workshop) */
(function () {
  'use strict';

  var CONFIG = {
    slug: 'meridiano-mecanica',
    stagger: 65,
    spotlight: false,
    magnetic: false,
    parallax: true
  };

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function isStickyOrFixed(el) {
    if (!el || el.nodeType !== 1) return false;
    var pos = window.getComputedStyle(el).position;
    return pos === 'sticky' || pos === 'fixed';
  }

  function hasStickyDescendant(el) {
    if (!el || !el.querySelectorAll) return false;
    var nodes = el.querySelectorAll('*');
    for (var i = 0; i < nodes.length; i++) {
      if (isStickyOrFixed(nodes[i])) return true;
    }
    return false;
  }

  function initImages() {
    var imgs = document.querySelectorAll('img');
    imgs.forEach(function (img) {
      var isMarked = img.hasAttribute('data-as-reveal');
      if (!isMarked && (img.closest('nav') || (img.complete && img.naturalWidth > 0 && img.naturalWidth <= 48))) return;
      img.decoding = 'async';
      img.classList.add('as-smart-img');
      var host = img.closest('.as-img-host') || img.parentElement;
      if (host && window.getComputedStyle(host).display !== 'inline') {
        host.classList.add('as-img-host');
      }

      if (reduceMotion) {
        img.classList.remove('as-img-pending');
        img.classList.add('as-img-ready');
        if (host) host.classList.add('as-img-host-ready');
        return;
      }

      var revealed = false;
      var safetyTimer = null;

      function clearSafety() {
        if (safetyTimer) {
          clearTimeout(safetyTimer);
          safetyTimer = null;
        }
      }

      function markReady() {
        if (revealed) return;
        revealed = true;
        clearSafety();
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            img.classList.remove('as-img-pending');
            img.classList.add('as-img-ready');
            if (host) host.classList.add('as-img-host-ready');
          });
        });
      }

      function armSafetyTimeout() {
        if (revealed || safetyTimer) return;
        safetyTimer = setTimeout(markReady, 3000);
      }

      function decodeAndReveal() {
        if (revealed) return;
        if (typeof img.decode === 'function') {
          img.decode().then(markReady, markReady);
        } else {
          markReady();
        }
      }

      img.classList.add('as-img-pending');

      if (img.complete && img.naturalWidth > 0) {
        armSafetyTimeout();
        decodeAndReveal();
      } else {
        img.addEventListener('load', decodeAndReveal, { once: true });
        img.addEventListener('error', markReady, { once: true });

        if (img.loading === 'lazy' && 'IntersectionObserver' in window) {
          var imgIo = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                armSafetyTimeout();
                if (img.complete && img.naturalWidth > 0) {
                  decodeAndReveal();
                }
                imgIo.unobserve(img);
              }
            });
          }, { rootMargin: '260px 0px', threshold: 0.01 });
          imgIo.observe(img);
        } else {
          armSafetyTimeout();
        }
      }
    });
  }

  function initScrollProgress() {
    if (reduceMotion) return;
    var bar = document.createElement('div');
    bar.className = 'as-scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    var ticking = false;
    function updateBar() {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateBar);
      }
    }, { passive: true });
    updateBar();
  }

  function initHeroChoreography() {
    if (reduceMotion) return;
    var h1 = document.querySelector('h1');
    if (!h1) return;
    var heroRoot = h1.closest('section') || h1.parentElement;
    if (!heroRoot) return;

    var candidates = [];
    var selectors = ['[class*="eyebrow"]', '[class*="kicker"]', '[class*="tag"]', 'h1', 'p', '[class*="action"]', '[class*="cta"]', 'figure'];
    selectors.forEach(function (sel) {
      heroRoot.querySelectorAll(sel).forEach(function (el) {
        if (candidates.length >= 6) return;
        if (el.closest('header') || el.closest('nav') || el.tagName === 'CANVAS') return;
        if (isStickyOrFixed(el) || hasStickyDescendant(el)) return;
        var rect = el.getBoundingClientRect();
        if (rect.height === 0 || rect.top > window.innerHeight) return;
        if (candidates.indexOf(el) === -1) candidates.push(el);
      });
    });

    candidates.forEach(function (el, idx) {
      el.classList.add('as-hero-item');
      el.style.setProperty('--as-delay', (idx * 70) + 'ms');
      el.addEventListener('animationend', function () {
        el.classList.remove('as-hero-item');
        el.style.removeProperty('--as-delay');
      }, { once: true });
    });
  }

  function initScrollReveal() {
    if (reduceMotion) return;
    var raw = document.querySelectorAll('section, article, footer, [class*="card"], [class*="panel"], [class*="step"], figure');
    var targets = [];
    var vh = window.innerHeight || 900;

    raw.forEach(function (el) {
      if (el.closest('header') || el.closest('nav') || el.tagName === 'CANVAS') return;
      if (el.querySelector('canvas')) return;
      if (isStickyOrFixed(el) || hasStickyDescendant(el)) return;
      if (el.classList.contains('as-hero-item')) return;
      if (el.parentElement && el.parentElement.classList.contains('as-reveal')) return;
      var rect = el.getBoundingClientRect();
      if (rect.height < 24 || rect.top < vh * 0.92) return;
      targets.push(el);
    });

    if (!targets.length) return;

    targets.forEach(function (el, idx) {
      el.classList.add('as-reveal');
      el.style.setProperty('--as-delay', ((idx % 4) * CONFIG.stagger) + 'ms');
    });

    function revealEl(el) {
      if (!el.classList.contains('as-in')) {
        el.classList.add('as-in');
      }
    }

    function sweepVisible() {
      var viewH = window.innerHeight || 900;
      targets.forEach(function (el) {
        if (el.classList.contains('as-in')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top <= viewH * 1.04) {
          revealEl(el);
        }
      });
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            revealEl(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -4% 0px', threshold: 0.02 });

      targets.forEach(function (el) { io.observe(el); });
    } else {
      targets.forEach(revealEl);
    }

    window.addEventListener('scroll', sweepVisible, { passive: true });
    window.addEventListener('resize', sweepVisible, { passive: true });
    setTimeout(sweepVisible, 350);
  }

  function initMicroInteractions() {
    var cards = document.querySelectorAll('article, [class*="card"]');
    cards.forEach(function (card) {
      if (card.closest('header') || isStickyOrFixed(card)) return;
      card.classList.add('as-card-interactive');

      if (CONFIG.spotlight && finePointer && !reduceMotion) {
        card.addEventListener('pointermove', function (e) {
          var rect = card.getBoundingClientRect();
          card.style.setProperty('--as-mx', (e.clientX - rect.left) + 'px');
          card.style.setProperty('--as-my', (e.clientY - rect.top) + 'px');
        }, { passive: true });
      }
    });

    var buttons = document.querySelectorAll('button, a[class*="btn"], a[class*="cta"], a[class*="button"]');
    buttons.forEach(function (btn) {
      if (btn.closest('nav') && btn.textContent.trim().length < 2) return;
      btn.classList.add('as-btn-sheen');

      if (CONFIG.magnetic && finePointer && !reduceMotion) {
        btn.addEventListener('pointermove', function (e) {
          var r = btn.getBoundingClientRect();
          var dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 3.5;
          var dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 2.5;
          btn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 0)';
        }, { passive: true });
        btn.addEventListener('pointerleave', function () {
          btn.style.transform = '';
        }, { passive: true });
      }
    });

    if (CONFIG.parallax && finePointer && !reduceMotion) {
      var heroImg = document.querySelector('main section:first-of-type img, section:first-of-type img');
      if (heroImg && !heroImg.closest('header')) {
        var ticking = false;
        window.addEventListener('scroll', function () {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(function () {
            ticking = false;
            var offset = Math.min(14, Math.max(0, window.scrollY * 0.04));
            if (heroImg.classList.contains('as-img-ready')) {
              heroImg.style.transform = 'translate3d(0, ' + offset.toFixed(1) + 'px, 0) scale(1.015)';
            }
          });
        }, { passive: true });
      }
    }
  }

  function boot() {
    if (!reduceMotion) {
      document.documentElement.classList.add('as-motion-ready');
    }
    initImages();
    initScrollProgress();
    initHeroChoreography();
    initScrollReveal();
    initMicroInteractions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();