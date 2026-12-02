(function () {
  'use strict';

  var THERMAL_STATES = {
    cold: {
      id: 'cold',
      tempC: 42,
      heatMix: 0.0,
      label: 'Partida a frio',
      summary: 'Válvula termostática fechada para acelerar o aquecimento inicial. O óleo ainda está mais espesso e o radiador permanece frio.',
      dash: 'Ponteiro subindo devagar',
      action: 'Dirigir suave nos primeiros 5 min',
      dockNote: 'Aquecimento inicial · válvula fechada e fluxo lento'
    },
    cruise: {
      id: 'cruise',
      tempC: 90,
      heatMix: 0.5,
      label: 'Cruzeiro estável',
      summary: 'Válvula termostática aberta na medida certa. O calor sai do bloco, cruza o radiador e mantém o motor leve, econômico e silencioso.',
      dash: 'Ponteiro cravado no meio',
      action: 'Manter revisão anual do aditivo',
      dockNote: 'Fluxo laminar equilibrado · radiador trocando calor'
    },
    alert: {
      id: 'alert',
      tempC: 112,
      heatMix: 1.0,
      label: 'Alerta de arrefecimento',
      summary: 'Calor concentrado no cabeçote com troca térmica insuficiente. Parar cedo evita empenamento de junta e custos altos de retífica.',
      dash: 'Ponteiro acima de 3/4 ou luz acesa',
      action: 'Encostar em local seguro e revisar',
      dockNote: 'Ponto quente crítico no cabeçote · exige diagnóstico'
    }
  };

  var SYMPTOM_GUIDANCE = {
    rising: {
      state: 'alert',
      level: 'Prioridade alta · atenção imediata',
      advice: 'Evite trânsito parado e ar-condicionado ligado. Se passar de 3/4, encoste em local seguro, desligue o motor e não abra o reservatório quente.'
    },
    level: {
      state: 'alert',
      level: 'Prioridade alta · risco de rodar seco',
      advice: 'Água baixando indica microvazamento ou tampa sem vedação. Agende teste de pressão antes que o nível zere em viagem.'
    },
    fan: {
      state: 'cruise',
      level: 'Prioridade moderada · checagem de circuito',
      advice: 'Ventoinha ligada sem pausa costuma apontar sensor de temperatura, relé ou radiador parcialmente obstruído. Vale medir antes de sobrecarregar.'
    },
    cold: {
      state: 'cold',
      level: 'Prioridade moderada · eficiência e consumo',
      advice: 'Motor trabalhando frio demais aumenta consumo e desgaste interno. Normalmente a válvula termostática travou aberta.'
    },
    preventive: {
      state: 'cruise',
      level: 'Revisão preventiva recomendada',
      advice: 'Checagem completa de aditivo, pressão, mangueiras e ventoinha em cerca de 1h30 no box para viajar tranquilo.'
    }
  };

  var VERTEX_SRC = [
    'attribute vec2 a_pos;',
    'varying vec2 v_uv;',
    'void main() {',
    '  v_uv = a_pos * 0.5 + 0.5;',
    '  gl_Position = vec4(a_pos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FRAGMENT_SRC = [
    'precision highp float;',
    'varying vec2 v_uv;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform float u_heat;',
    'uniform float u_scroll;',
    'uniform vec2 u_pointer;',
    'uniform float u_pointerActive;',
    '',
    'float hash(vec2 p) {',
    '  p = fract(p * vec2(123.34, 456.21));',
    '  p += dot(p, p + 45.32);',
    '  return fract(p.x * p.y);',
    '}',
    '',
    'float noise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  float a = hash(i);',
    '  float b = hash(i + vec2(1.0, 0.0));',
    '  float c = hash(i + vec2(0.0, 1.0));',
    '  float d = hash(i + vec2(1.0, 1.0));',
    '  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);',
    '}',
    '',
    'float fbm(vec2 p) {',
    '  float v = 0.0;',
    '  float amp = 0.5;',
    '  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);',
    '  for (int i = 0; i < 4; i++) {',
    '    v += amp * noise(p);',
    '    p = rot * p * 2.04 + vec2(1.7, 9.2);',
    '    amp *= 0.5;',
    '  }',
    '  return v;',
    '}',
    '',
    '// Paleta termografica Ironbow / FLIR calibrada por regime',
    'vec3 thermalPalette(float t, float heat) {',
    '  t = clamp(t, 0.0, 1.0);',
    '  vec3 cold0 = vec3(0.04, 0.06, 0.11);',
    '  vec3 cold1 = vec3(0.09, 0.21, 0.42);',
    '  vec3 cold2 = vec3(0.18, 0.52, 0.78);',
    '  vec3 cold3 = vec3(0.60, 0.84, 0.96);',
    '',
    '  vec3 mid0 = vec3(0.06, 0.07, 0.12);',
    '  vec3 mid1 = vec3(0.16, 0.24, 0.36);',
    '  vec3 mid2 = vec3(0.76, 0.36, 0.12);',
    '  vec3 mid3 = vec3(0.97, 0.74, 0.26);',
    '',
    '  vec3 hot0 = vec3(0.07, 0.04, 0.08);',
    '  vec3 hot1 = vec3(0.48, 0.08, 0.14);',
    '  vec3 hot2 = vec3(0.95, 0.28, 0.12);',
    '  vec3 hot3 = vec3(1.00, 0.88, 0.58);',
    '',
    '  vec3 cCold = mix(mix(cold0, cold1, smoothstep(0.0, 0.38, t)), mix(cold2, cold3, smoothstep(0.45, 1.0, t)), smoothstep(0.28, 0.78, t));',
    '  vec3 cMid  = mix(mix(mid0,  mid1,  smoothstep(0.0, 0.36, t)), mix(mid2,  mid3,  smoothstep(0.42, 1.0, t)), smoothstep(0.26, 0.76, t));',
    '  vec3 cHot  = mix(mix(hot0,  hot1,  smoothstep(0.0, 0.34, t)), mix(hot2,  hot3,  smoothstep(0.38, 1.0, t)), smoothstep(0.22, 0.74, t));',
    '',
    '  if (heat < 0.5) {',
    '    return mix(cCold, cMid, heat * 2.0);',
    '  }',
    '  return mix(cMid, cHot, (heat - 0.5) * 2.0);',
    '}',
    '',
    'void main() {',
    '  float aspect = u_res.x / max(1.0, u_res.y);',
    '  vec2 p = (v_uv - 0.5) * vec2(aspect, 1.0);',
    '  vec2 ptr = (u_pointer - 0.5) * vec2(aspect, 1.0);',
    '',
    '  // Velocidade e turbulencia proporcionais ao regime termico',
    '  float flowSpeed = mix(0.14, 0.52, u_heat);',
    '  float t = u_time * flowSpeed;',
    '  float scrollShift = (u_scroll - 0.5) * 0.42;',
    '',
    '  // Domain-warped advection simulando circulacao do liquido de arrefecimento',
    '  vec2 q = vec2(',
    '    fbm(p * 1.9 + vec2(t * 0.45, scrollShift)),',
    '    fbm(p * 1.9 + vec2(-t * 0.32, 4.1 - scrollShift))',
    '  );',
    '  vec2 r = vec2(',
    '    fbm(p * 2.6 + 1.55 * q + vec2(t * 0.55, 1.2)),',
    '    fbm(p * 2.6 + 1.55 * q + vec2(-t * 0.40, 6.4))',
    '  );',
    '  float fluid = fbm(p * 2.2 + 1.4 * r);',
    '',
    '  // 4 zonas termicas do motor: bloco, cabecote, valvula e radiador',
    '  vec2 engineCenter = vec2(0.30 * aspect * 0.7, 0.04 - scrollShift * 0.45);',
    '  vec2 headPos      = engineCenter + vec2(-0.10, 0.16);',
    '  vec2 valvePos     = engineCenter + vec2(0.24, 0.08);',
    '  vec2 radiatorPos  = engineCenter + vec2(0.46, -0.14);',
    '',
    '  float dBlock = length((p - engineCenter) * vec2(1.15, 1.35));',
    '  float dHead  = length((p - headPos) * vec2(1.25, 1.45));',
    '  float dValve = length((p - valvePos) * vec2(1.8, 1.8));',
    '  float dRad   = length((p - radiatorPos) * vec2(1.05, 1.55));',
    '',
    '  float blockHeat = exp(-dBlock * dBlock * mix(4.2, 2.2, u_heat));',
    '  float headHeat  = exp(-dHead * dHead * mix(5.2, 2.4, u_heat)) * mix(0.55, 1.25, u_heat);',
    '  float valveHeat = exp(-dValve * dValve * 7.0) * smoothstep(0.25, 0.85, u_heat);',
    '  float radHeat   = exp(-dRad * dRad * 3.8) * (0.45 - abs(u_heat - 0.5) * 0.55);',
    '',
    '  // Sonda termica interativa sob o cursor/toque',
    '  float dPtr = length(p - ptr);',
    '  float ptrGlow = exp(-dPtr * dPtr * 18.0) * 0.24 * u_pointerActive;',
    '',
    '  float field = 0.0;',
    '  field += blockHeat * 0.56;',
    '  field += headHeat * 0.48;',
    '  field += valveHeat * 0.30;',
    '  field += radHeat * 0.32;',
    '  field += (fluid - 0.38) * mix(0.32, 0.56, u_heat);',
    '  field += ptrGlow;',
    '',
    '  // Pulso convectivo suave apenas no estado de alerta',
    '  float alertPulse = smoothstep(0.65, 1.0, u_heat) * (0.045 * sin(u_time * 3.1 - dHead * 6.0));',
    '  field = clamp(field + alertPulse, 0.0, 1.0);',
    '',
    '  vec3 col = thermalPalette(field, u_heat);',
    '',
    '  // Curvas isotermicas finas (leitura de mapa termico tecnico)',
    '  float bands = mix(10.0, 16.0, u_heat);',
    '  float isoPhase = fract(field * bands);',
    '  float isoLine = 1.0 - smoothstep(0.0, 0.045, min(isoPhase, 1.0 - isoPhase));',
    '  col += isoLine * mix(0.055, 0.11, u_heat) * smoothstep(0.14, 0.85, field);',
    '',
    '  // Micro-grao sutil de sensor infravermelho (evita banding)',
    '  float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.018;',
    '  col = clamp(col + grain, 0.0, 1.0);',
    '',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  var canvas = document.getElementById('thermal-canvas');
  var activeStateLabel = document.getElementById('active-state-label');
  var activeTempEl = document.getElementById('active-temp');
  var activeHumanSummary = document.getElementById('active-human-summary');
  var activeDash = document.getElementById('active-dash');
  var activeAction = document.getElementById('active-action');
  var probeReadout = document.getElementById('probe-readout');
  var dockNote = document.getElementById('dock-note');

  var stateButtons = Array.prototype.slice.call(document.querySelectorAll('.state-btn'));
  var inlineStateButtons = Array.prototype.slice.call(document.querySelectorAll('[data-select-state]'));
  var regimeCards = Array.prototype.slice.call(document.querySelectorAll('[data-regime-card]'));

  var symptomSelect = document.getElementById('symptom-select');
  var carModelInput = document.getElementById('car-model');
  var preferredPeriod = document.getElementById('preferred-period');
  var urgencyLevel = document.getElementById('urgency-level');
  var urgencyAdvice = document.getElementById('urgency-advice');
  var triageSummary = document.getElementById('triage-summary');
  var copyTriageBtn = document.getElementById('copy-triage');

  var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  var appState = {
    stateId: 'cruise',
    targetHeat: 0.5,
    currentHeat: 0.5,
    targetTempC: 90,
    currentTempC: 90,
    targetScroll: 0,
    currentScroll: 0,
    pointerX: 0.68,
    pointerY: 0.42,
    targetPointerX: 0.68,
    targetPointerY: 0.42,
    pointerActive: 0,
    targetPointerActive: 0,
    reducedMotion: !!reducedMotionQuery.matches,
    isWebGL: false,
    gpuInfo: { rendererName: 'fallback', unmaskedRenderer: 'none', vendor: '', isSoftware: true },
    renderCount: 0,
    frameTimes: [],
    currentDpr: 1,
    elapsed: 0
  };

  // WebGL initialization (WebGL1 compatible everywhere including file://)
  var gl = null;
  var program = null;
  var uniforms = {};
  var rafId = 0;
  var lastTs = 0;

  function compileShader(context, type, source) {
    var sh = context.createShader(type);
    context.shaderSource(sh, source);
    context.compileShader(sh);
    if (!context.getShaderParameter(sh, context.COMPILE_STATUS)) {
      context.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function detectGpu(context) {
    var rendererName = context.getParameter(context.RENDERER) || 'WebGL';
    var vendor = context.getParameter(context.VENDOR) || '';
    var unmasked = rendererName;
    var ext = context.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      unmasked = context.getParameter(ext.UNMASKED_RENDERER_WEBGL) || rendererName;
      vendor = context.getParameter(ext.UNMASKED_VENDOR_WEBGL) || vendor;
    }
    var isSoftware = /swiftshader|llvmpipe|software|basic render/i.test(unmasked);
    return { rendererName: rendererName, unmaskedRenderer: unmasked, vendor: vendor, isSoftware: isSoftware };
  }

  function initWebGL() {
    try {
      gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' })
        || canvas.getContext('experimental-webgl', { alpha: false, antialias: false, depth: false, stencil: false });
    } catch (err) {
      gl = null;
    }
    if (!gl) {
      document.body.classList.add('no-webgl');
      return false;
    }

    var vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SRC);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SRC);
    if (!vs || !fs) {
      document.body.classList.add('no-webgl');
      return false;
    }

    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      document.body.classList.add('no-webgl');
      return false;
    }

    gl.useProgram(program);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    var aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    uniforms.res = gl.getUniformLocation(program, 'u_res');
    uniforms.time = gl.getUniformLocation(program, 'u_time');
    uniforms.heat = gl.getUniformLocation(program, 'u_heat');
    uniforms.scroll = gl.getUniformLocation(program, 'u_scroll');
    uniforms.pointer = gl.getUniformLocation(program, 'u_pointer');
    uniforms.pointerActive = gl.getUniformLocation(program, 'u_pointerActive');

    appState.gpuInfo = detectGpu(gl);
    appState.isWebGL = true;
    resizeCanvas();
    return true;
  }

  function resizeCanvas() {
    if (!gl) return;
    var maxDpr = appState.gpuInfo.isSoftware ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.5);
    appState.currentDpr = maxDpr;
    var w = Math.max(1, Math.round(window.innerWidth * maxDpr));
    var h = Math.max(1, Math.round(window.innerHeight * maxDpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    drawFrame(0, true);
  }

  function drawFrame(dt, immediate) {
    if (!gl || !program) return;
    var alpha = immediate || appState.reducedMotion ? 1.0 : 1.0 - Math.exp(-7.5 * dt);

    appState.currentHeat += (appState.targetHeat - appState.currentHeat) * alpha;
    appState.currentTempC += (appState.targetTempC - appState.currentTempC) * alpha;
    appState.currentScroll += (appState.targetScroll - appState.currentScroll) * alpha;
    appState.pointerX += (appState.targetPointerX - appState.pointerX) * alpha;
    appState.pointerY += (appState.targetPointerY - appState.pointerY) * alpha;
    appState.pointerActive += (appState.targetPointerActive - appState.pointerActive) * alpha;

    if (!appState.reducedMotion) {
      appState.elapsed += dt;
    }

    var t0 = performance.now();
    gl.uniform2f(uniforms.res, canvas.width, canvas.height);
    gl.uniform1f(uniforms.time, appState.elapsed);
    gl.uniform1f(uniforms.heat, appState.currentHeat);
    gl.uniform1f(uniforms.scroll, appState.currentScroll);
    gl.uniform2f(uniforms.pointer, appState.pointerX, 1.0 - appState.pointerY);
    gl.uniform1f(uniforms.pointerActive, appState.pointerActive);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    var ms = performance.now() - t0;

    appState.renderCount += 1;
    if (!immediate) {
      appState.frameTimes.push(ms);
      if (appState.frameTimes.length > 180) appState.frameTimes.shift();
    }
  }

  function tick(now) {
    rafId = 0;
    if (document.hidden || appState.reducedMotion) {
      lastTs = 0;
      return;
    }
    var rawDt = lastTs ? (now - lastTs) / 1000 : 1 / 60;
    lastTs = now;
    var dt = Math.min(Math.max(rawDt, 0.001), 0.05);
    drawFrame(dt, false);
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (!appState.isWebGL) return;
    if (appState.reducedMotion) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      drawFrame(0, true);
      return;
    }
    if (!rafId && !document.hidden) {
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function getDocScrollProgress() {
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return Math.min(1, Math.max(0, window.scrollY / maxScroll));
  }

  function setThermalState(stateId) {
    var cfg = THERMAL_STATES[stateId];
    if (!cfg) return;
    appState.stateId = cfg.id;
    appState.targetHeat = cfg.heatMix;
    appState.targetTempC = cfg.tempC;

    document.body.setAttribute('data-thermal-state', cfg.id);
    activeStateLabel.textContent = cfg.label;
    activeTempEl.textContent = cfg.tempC + ' °C';
    activeHumanSummary.textContent = cfg.summary;
    activeDash.textContent = cfg.dash;
    activeAction.textContent = cfg.action;
    dockNote.textContent = cfg.dockNote;
    probeReadout.textContent = 'Sonda: ' + cfg.tempC + ' °C';

    for (var i = 0; i < stateButtons.length; i++) {
      var btn = stateButtons[i];
      btn.setAttribute('aria-selected', String(btn.getAttribute('data-state') === cfg.id));
    }
    for (var j = 0; j < regimeCards.length; j++) {
      var card = regimeCards[j];
      card.classList.toggle('is-active', card.getAttribute('data-regime-card') === cfg.id);
    }

    if (appState.reducedMotion) {
      drawFrame(0, true);
    }
  }

  function updateTriage() {
    var key = symptomSelect.value || 'rising';
    var info = SYMPTOM_GUIDANCE[key] || SYMPTOM_GUIDANCE.rising;
    urgencyLevel.textContent = info.level;
    urgencyAdvice.textContent = info.advice;

    var model = (carModelInput.value || '').trim() || 'Veículo não informado';
    var period = preferredPeriod.value || 'Primeiro horário disponível';
    var symptomText = symptomSelect.options[symptomSelect.selectedIndex].text;
    triageSummary.textContent = 'Triagem Térmica 04: ' + model + ' · Sinal: ' + symptomText + ' · Preferência: ' + period + '. ' + info.level + '.';
  }

  // Events
  for (var i = 0; i < stateButtons.length; i++) {
    stateButtons[i].addEventListener('click', function () {
      setThermalState(this.getAttribute('data-state'));
    });
  }

  for (var k = 0; k < inlineStateButtons.length; k++) {
    inlineStateButtons[k].addEventListener('click', function () {
      setThermalState(this.getAttribute('data-select-state'));
    });
  }

  window.addEventListener('scroll', function () {
    appState.targetScroll = getDocScrollProgress();
    if (appState.reducedMotion) {
      drawFrame(0, true);
    }
  }, { passive: true });

  window.addEventListener('pointermove', function (e) {
    var nx = Math.min(1, Math.max(0, e.clientX / Math.max(1, window.innerWidth)));
    var ny = Math.min(1, Math.max(0, e.clientY / Math.max(1, window.innerHeight)));
    appState.targetPointerX = nx;
    appState.targetPointerY = ny;
    appState.targetPointerActive = 1.0;

    var dx = nx - 0.68;
    var dy = ny - 0.45;
    var dist = Math.sqrt(dx * dx + dy * dy);
    var delta = Math.round((0.35 - dist) * 14);
    var probeTemp = Math.max(28, Math.min(124, appState.targetTempC + delta));
    probeReadout.textContent = 'Sonda: ' + probeTemp + ' °C';

    if (appState.reducedMotion) {
      drawFrame(0, true);
    }
  }, { passive: true });

  window.addEventListener('resize', resizeCanvas);

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      startLoop();
    } else if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });

  if (reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener('change', function (e) {
      appState.reducedMotion = !!e.matches;
      startLoop();
    });
  }

  symptomSelect.addEventListener('change', function () {
    var key = symptomSelect.value;
    if (SYMPTOM_GUIDANCE[key]) {
      setThermalState(SYMPTOM_GUIDANCE[key].state);
    }
    updateTriage();
  });

  carModelInput.addEventListener('input', updateTriage);
  preferredPeriod.addEventListener('change', updateTriage);

  copyTriageBtn.addEventListener('click', function () {
    var text = triageSummary.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        copyTriageBtn.textContent = 'Resumo copiado';
      }).catch(function () {
        copyTriageBtn.textContent = 'Resumo pronto acima';
      });
    } else {
      copyTriageBtn.textContent = 'Resumo pronto acima';
    }
    window.setTimeout(function () {
      copyTriageBtn.textContent = 'Copiar resumo da triagem';
    }, 2200);
  });

  // Boot
  appState.targetScroll = getDocScrollProgress();
  appState.currentScroll = appState.targetScroll;
  initWebGL();
  setThermalState('cruise');
  updateTriage();
  startLoop();

  // Read-only telemetry handle
  window.termica04 = {
    getState: function () {
      var times = appState.frameTimes;
      var avgMs = 0;
      var maxMs = 0;
      for (var t = 0; t < times.length; t++) {
        avgMs += times[t];
        if (times[t] > maxMs) maxMs = times[t];
      }
      if (times.length) avgMs = avgMs / times.length;
      return {
        protocol: window.location.protocol,
        isWebGL: appState.isWebGL,
        gpuInfo: appState.gpuInfo,
        stateId: appState.stateId,
        targetTempC: appState.targetTempC,
        currentTempC: Number(appState.currentTempC.toFixed(1)),
        renderCount: appState.renderCount,
        avgRenderMs: Number(avgMs.toFixed(2)),
        maxRenderMs: Number(maxMs.toFixed(2)),
        currentDpr: appState.currentDpr,
        reducedMotion: appState.reducedMotion,
        scrollProgress: Number(getDocScrollProgress().toFixed(3)),
        scrollY: window.scrollY,
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        viewport: [window.innerWidth, window.innerHeight]
      };
    }
  };
})();
