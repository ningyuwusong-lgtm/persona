/* =========================================================================
   app.js — 影时间档案 主逻辑
   -------------------------------------------------------------------------
   纯原生 JS：路由 / 时钟 / 画布粒子 / 年表 / 档案 / 角色 / 塔罗 / 测验 / 播放器
   ========================================================================= */
(function () {
  'use strict';

  const D = window.PDATA;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || document).querySelectorAll(s));

  const catOf = (id) => D.CATS[id] || { label: id, short: id, desc: '' };
  const gameById = {};
  D.games.forEach((g) => { gameById[g.id] = g; });
  const arcById = {};
  D.arcana.forEach((a) => { arcById[a.id] = a; });

  const EXTRA_ARCANA = {
    faith: { cn: '信念', en: 'FAITH', roman: '★', keyword: '信念 · 约定' },
    consultant: { cn: '顾问', en: 'CONSULTANT', roman: '⊙', keyword: '引导 · 答案' }
  };
  const arcInfo = (id) => arcById[id] || EXTRA_ARCANA[id] || { cn: id, en: id.toUpperCase(), roman: '—' };

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const pad = (n) => (n < 10 ? '0' : '') + n;

  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem('psa:' + k);
        return v == null ? d : JSON.parse(v);
      } catch (e) { return d; }
    },
    set(k, v) {
      try { localStorage.setItem('psa:' + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  const state = {
    route: 'home',
    tlMode: 'release',
    tlCat: 'all',
    arcCat: 'all',
    arcSort: 'date-desc',
    arcQuery: '',
    favOnly: false,
    charGame: 'all',
    favorites: store.get('favorites', []),
    work: 'p3',
    spaceOn: false,
    darkHour: false,
    quizSaved: store.get('quizResult', null)
  };

  /* ===================================================================== */
  /*  开场                                                                  */
  /* ===================================================================== */
  const boot = $('#boot');
  let bootDone = false;

  function finishBoot() {
    if (bootDone) return;
    bootDone = true;
    document.body.classList.add('is-ready');
    setTimeout(revealScan, 120);
  }

  function runBoot() {
    // 首屏内容优先：动画更短；偏好减少动效 / 或极短屏时直接跳过
    let reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (reduce) { finishBoot(); return; }
    const phases = ['LOADING', 'READING PERSONA DATA', 'READY'];
    let i = 0;
    const el = $('#bootStatus');
    const tick = setInterval(() => {
      i++;
      if (el && phases[i]) el.textContent = phases[i];
      if (i >= phases.length) clearInterval(tick);
    }, 220);
    setTimeout(finishBoot, 720);
    boot.addEventListener('click', finishBoot);
  }

  /* ===================================================================== */
  /*  影时间主题                                                             */
  /* ===================================================================== */
  const dhToggle = $('#dhToggle');
  const dhLabel = $('#dhLabel');

  function applyDarkHour(on, silent) {
    state.darkHour = !!on;
    document.body.classList.toggle('dark-hour', state.darkHour);
    store.set('darkhour', state.darkHour);
    // 让画布粒子跟着换色
    try { fx.tint = state.darkHour ? 1 : 0; } catch (e) {}
  }

  function toggleDarkHour() { toggleSpace(); }

  /* ===================================================================== */
  /*  时钟                                                                  */
  /* ===================================================================== */
  const C = 2 * Math.PI * 176;

  function buildClockTicks() {
    const g = $('#clockTicks');
    if (!g) return;
    const NS = 'http://www.w3.org/2000/svg';
    let html = '';
    for (let i = 0; i < 60; i++) {
      const rad = (i * 6) * Math.PI / 180;
      const major = i % 5 === 0;
      const r1 = major ? 156 : 165;
      const r2 = 175;
      const x1 = 200 + Math.sin(rad) * r1;
      const y1 = 200 - Math.cos(rad) * r1;
      const x2 = 200 + Math.sin(rad) * r2;
      const y2 = 200 - Math.cos(rad) * r2;
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('x1', x1.toFixed(2));
      line.setAttribute('y1', y1.toFixed(2));
      line.setAttribute('x2', x2.toFixed(2));
      line.setAttribute('y2', y2.toFixed(2));
      line.setAttribute('class', 'clock-tick' + (major ? ' major' : ''));
      line.setAttribute('stroke-width', major ? '2' : '1');
      html += line.outerHTML;
    }
    g.innerHTML = html;
  }

  function updateClock() {
    const now = new Date();
    const h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
    const timeStr = pad(h) + ':' + pad(m) + ':' + pad(s);

    const setRot = (id, deg) => {
      const node = $('#' + id);
      if (node) node.setAttribute('transform', 'rotate(' + deg.toFixed(2) + ' 200 200)');
    };
    setRot('handS', s * 6);
    setRot('handM', m * 6 + s * 0.1);
    setRot('handH', (h % 12) * 30 + m * 0.5);

    const elapsed = (h * 3600 + m * 60 + s) / 86400;
    const prog = $('#clockProgress');
    if (prog) prog.setAttribute('stroke-dashoffset', String(C * (1 - elapsed)));

    const left = 86400 - (h * 3600 + m * 60 + s);
    const lh = Math.floor(left / 3600), lm = Math.floor((left % 3600) / 60), ls = left % 60;
    const countdown = pad(lh) + ':' + pad(lm) + ':' + pad(ls);

    if ($('#clockTime')) $('#clockTime').textContent = timeStr;
    if ($('#clockSub')) {
      $('#clockSub').textContent = state.darkHour
        ? 'DARK HOUR · 第 25 小时'
        : (h === 0 ? 'DARK HOUR ACTIVE' : 'UNTIL 00:00 · ' + countdown);
    }
    if ($('#hudTime')) $('#hudTime').textContent = timeStr;
    if ($('#hudCountdown')) $('#hudCountdown').textContent = h === 0 ? 'DARK HOUR' : 'T-' + countdown;
  }

  /* ===================================================================== */
  /*  背景画布：星尘 / 月亮                                                  */
  /* ===================================================================== */
  const fx = {
    canvas: $('#fx'),
    ctx: null,
    stars: [],
    dust: [],
    w: 0, h: 0, dpr: 1,
    tint: 0,
    raf: 0,
    reduce: false
  };

  function fxResize() {
    const c = fx.canvas;
    if (!c) return;
    fx.dpr = Math.min(window.devicePixelRatio || 1, 2);
    fx.w = window.innerWidth;
    fx.h = window.innerHeight;
    c.width = Math.floor(fx.w * fx.dpr);
    c.height = Math.floor(fx.h * fx.dpr);
    c.style.width = fx.w + 'px';
    c.style.height = fx.h + 'px';
    fx.ctx = c.getContext('2d');
    fx.ctx.setTransform(fx.dpr, 0, 0, fx.dpr, 0, 0);

    const count = Math.min(150, Math.round(fx.w * fx.h / 12000));
    fx.stars = [];
    for (let i = 0; i < count; i++) {
      fx.stars.push({
        x: Math.random() * fx.w,
        y: Math.random() * fx.h,
        r: Math.random() * 1.5 + 0.3,
        a: Math.random() * 0.6 + 0.15,
        sp: Math.random() * 0.6 + 0.2,
        ph: Math.random() * Math.PI * 2
      });
    }
    fx.dust = [];
    for (let i = 0; i < 26; i++) {
      fx.dust.push({
        x: Math.random() * fx.w,
        y: Math.random() * fx.h,
        r: Math.random() * 1.8 + 0.6,
        v: Math.random() * 0.22 + 0.05,
        a: Math.random() * 0.35 + 0.08
      });
    }
  }

  function fxDraw(t) {
    if (!fx.ctx) return;
    const c = fx.ctx;
    c.clearRect(0, 0, fx.w, fx.h);

    const cyan = fx.tint ? [182, 243, 79] : [53, 214, 255];

    // 月亮
    const mx = fx.w * 0.83, my = fx.h * 0.17, mr = Math.min(fx.w, fx.h) * 0.075;
    const glow = c.createRadialGradient(mx, my, mr * 0.2, mx, my, mr * 3.4);
    glow.addColorStop(0, 'rgba(' + cyan.join(',') + ',0.20)');
    glow.addColorStop(0.35, 'rgba(' + cyan.join(',') + ',0.07)');
    glow.addColorStop(1, 'rgba(' + cyan.join(',') + ',0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(mx, my, mr * 3.4, 0, Math.PI * 2);
    c.fill();

    c.beginPath();
    c.arc(mx, my, mr, 0, Math.PI * 2);
    c.fillStyle = 'rgba(' + cyan.join(',') + ',0.10)';
    c.fill();
    c.strokeStyle = 'rgba(' + cyan.join(',') + ',0.30)';
    c.lineWidth = 1;
    c.stroke();
    c.beginPath();
    c.arc(mx - mr * 0.3, my - mr * 0.2, mr * 0.16, 0, Math.PI * 2);
    c.fillStyle = 'rgba(' + cyan.join(',') + ',0.10)';
    c.fill();

    // 星
    for (let i = 0; i < fx.stars.length; i++) {
      const st = fx.stars[i];
      const tw = 0.55 + 0.45 * Math.sin(t * 0.0012 * st.sp + st.ph);
      c.beginPath();
      c.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      c.fillStyle = 'rgba(' + cyan.join(',') + ',' + (st.a * tw).toFixed(3) + ')';
      c.fill();
    }

    // 尘埃
    for (let i = 0; i < fx.dust.length; i++) {
      const d = fx.dust[i];
      d.y -= d.v;
      if (d.y < -10) { d.y = fx.h + 10; d.x = Math.random() * fx.w; }
      c.beginPath();
      c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      c.fillStyle = 'rgba(' + cyan.join(',') + ',' + d.a.toFixed(3) + ')';
      c.fill();
    }

    if (!fx.reduce) fx.raf = requestAnimationFrame(fxDraw);
  }

  function fxStart() {
    fx.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    fxResize();
    cancelAnimationFrame(fx.raf);
    fxDraw(performance.now());
    window.addEventListener('resize', fxResize);
  }

  /* ===================================================================== */
  /*  蝴蝶跟随                                                              */
  /* ===================================================================== */
  function initButterflies() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'butterfly-layer';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    const c = canvas.getContext('2d');

    let w = 0, h = 0, dpr = 1;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    window.addEventListener('resize', size);

    const target = { x: w / 2, y: h / 3 };
    const birds = [
      { x: target.x, y: target.y, k: 0.055, s: 0.9, ph: 0 },
      { x: target.x, y: target.y, k: 0.035, s: 0.65, ph: 1.7 },
      { x: target.x, y: target.y, k: 0.085, s: 0.5, ph: 3.1 }
    ];
    let mx = target.x, my = target.y, seen = false;
    window.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; seen = true; });

    let t0 = performance.now();
    function frame(t) {
      const dt = Math.min(32, t - t0); t0 = t;
      if (!seen) { requestAnimationFrame(frame); return; }
      c.clearRect(0, 0, w, h);
      const dark = document.body.classList.contains('dark-hour');
      const rgb = dark ? '182,243,79' : '120,210,255';

      birds.forEach((b, i) => {
        b.x += (mx + Math.sin(t * 0.001 + b.ph) * 26 - b.x) * b.k;
        b.y += (my + Math.cos(t * 0.0013 + b.ph) * 22 - b.y) * b.k;
        const flap = Math.sin(t * 0.018 + b.ph);
        const sizeB = 7 * b.s;
        c.save();
        c.translate(b.x, b.y);
        c.rotate(Math.sin(t * 0.002 + b.ph) * 0.4);
        c.fillStyle = 'rgba(' + rgb + ',' + (0.5 - i * 0.1) + ')';
        // 双翼
        for (const side of [-1, 1]) {
          c.beginPath();
          c.ellipse(side * sizeB * 0.55, -Math.abs(flap) * sizeB * 0.25,
            sizeB * 0.52, sizeB * 0.9 * (0.35 + Math.abs(flap) * 0.75),
            side * 0.5, 0, Math.PI * 2);
          c.fill();
        }
        c.fillStyle = 'rgba(' + rgb + ',' + (0.85 - i * 0.15) + ')';
        c.beginPath();
        c.ellipse(0, 0, sizeB * 0.11, sizeB * 0.42, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ===================================================================== */
  /*  滚动出现                                                              */
  /* ===================================================================== */
  let io = null;
  function initReveal() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach((el) => el.classList.add('is-in'));
      return;
    }
    io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealScan();
  }
  function revealScan() {
    if (!io) { $$('.reveal').forEach((el) => el.classList.add('is-in')); return; }
    $$('.reveal:not(.is-in)').forEach((el) => io.observe(el));
  }

  /* ===================================================================== */
  /*  小工具：toast                                                         */
  /* ===================================================================== */
  const toastEl = $('#toast');
  let toastTimer = 0;
  function toast(msg, ms) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), ms || 2600);
  }

  /* ===================================================================== */
  /*  作品档案 · P3R 风格过场                                               */
  /* ===================================================================== */
  const cutin = { el: null, playing: false, timer: 0, endTimer: 0 };

  // 每个页面对应的一组过场文案；动画按作品换肤（见 themes-p4p5.css 的 .cutin.work-* ）
  const CUTIN_META = {
    home: {
      title: 'PERSONA', kicker: 'P3 / P4 / P5 — INTRODUCTION',
      sub: 'THREE WORKS / THREE COLORS', num: 'P',
      hud: 'INITIALIZING SYSTEM…', hud2: 'SELECT YOUR ENTRY / READY'
    },
    p3: {
      title: '影时间', kicker: 'PERSONA 3 / DARK HOUR',
      sub: 'DARK HOUR SYSTEM / 24:00', num: '03',
      hud: 'SYNCING DARK HOUR…', hud2: 'SEES / TARTARUS / MOON'
    },
    p4: {
      title: '电视世界', kicker: 'PERSONA 4 / TV WORLD',
      sub: 'MIDNIGHT CHANNEL / INABA', num: '04',
      hud: 'TUNING SIGNAL…', hud2: 'MIDNIGHT TV / SEARCH TEAM'
    },
    p5: {
      title: '印象空间', kicker: 'PERSONA 5 / MEMENTOS',
      sub: 'TAKE YOUR HEART / TOKYO', num: '05',
      hud: 'DIVING INTO MEMENTOS…', hud2: 'PHANTOM THIEVES / READY'
    },
    timeline: {
      title: '年代史', kicker: 'HISTORY / 1996 — 2027',
      sub: '28 ENTRIES / TWO TIMELINES', num: '28',
      hud: 'SYNCING HISTORY…', hud2: 'REAL WORLD / IN-UNIVERSE'
    },
    archive: {
      title: '作品', kicker: 'PERSONA SERIES / GAME DATABASE',
      sub: 'ARCHIVE 26 TITLES / 1996 — 2027', num: '26',
      hud: 'LOADING ARCHIVE…', hud2: 'PERSONA ARCHIVE SYSTEM / READY'
    },
    arcana: {
      title: '阿尔卡那', kicker: 'TAROT / 0 — XXI',
      sub: '22 ARCANA / FOOL TO WORLD', num: '22',
      hud: 'DRAWING TAROT…', hud2: 'ARCANA 0 — XXI'
    },
    quiz: {
      title: '测验', kicker: 'ARCANA COMPATIBILITY TEST',
      sub: '7 QUESTIONS / FIND YOUR ARCANA', num: '07',
      hud: 'CALIBRATING RESPONSE…', hud2: '7 QUESTIONS / 2 MIN'
    },
    music: {
      title: '声音', kicker: 'SOUND SYSTEM / WEB AUDIO',
      sub: '4 TRACKS / PROCEDURAL SYNTH', num: '04',
      hud: 'STARTING SYNTH ENGINE…', hud2: 'WEB AUDIO / 44.1kHz'
    },
    about: {
      title: '关于', kicker: 'ABOUT THIS PROJECT',
      sub: 'FAN PROJECT / COURSEWORK', num: '03',
      hud: 'READING PROJECT DATA…', hud2: 'COURSEWORK / FAN PROJECT'
    }
  };
  // 页面 → 转场皮肤所属作品
  const CUTIN_WORK = { home: 'p3', p3: 'p3', p4: 'p4', p5: 'p5' };

  function buildCutinShell() {
    if (cutin.el) return cutin.el;
    const el = document.createElement('div');
    el.className = 'cutin';
    el.id = 'pageCutin';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    el.addEventListener('click', endCutin);
    cutin.el = el;
    return el;
  }

  function cutinTemplate(m) {
    return [
      '<div class="cutin-base"></div>',
      '<div class="cutin-halftone"></div>',
      '<div class="cutin-band cutin-band--1"></div>',
      '<div class="cutin-band cutin-band--2"></div>',
      '<div class="cutin-band cutin-band--3"></div>',
      '<div class="cutin-ring"></div>',
      '<div class="cutin-num">' + m.num + '</div>',
      '<div class="cutin-core">',
      '<span class="cutin-kicker">' + m.kicker + '</span>',
      '<span class="cutin-title">' + m.title + '</span>',
      '<span class="cutin-sub">' + m.sub + '</span>',
      '</div>',
      '<span class="cutin-hud cutin-hud--tl">' + m.hud + '</span>',
      '<span class="cutin-hud cutin-hud--br">' + m.hud2 + '</span>',
      '<span class="cutin-skip">CLICK OR PRESS ANY KEY TO SKIP</span>',
      '<div class="cutin-scan"></div>',
      '<div class="cutin-flash"></div>'
    ].join('');
  }

  function playPageCutin(route) {
    const meta = CUTIN_META[route];
    if (!meta) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = buildCutinShell();
    el.classList.remove('work-p3', 'work-p4', 'work-p5');
    el.classList.add('work-' + (CUTIN_WORK[route] || state.work || 'p3'));
    el.innerHTML = cutinTemplate(meta);
    clearTimeout(cutin.timer);
    clearTimeout(cutin.endTimer);
    el.classList.remove('is-playing', 'is-ending');
    void el.offsetWidth;
    el.classList.add('is-playing');
    cutin.playing = true;
    cutin.timer = setTimeout(endCutin, 1520);
    if (window.PAudio && window.PAudio.ctx) {
      try { window.PAudio.sfx('archive'); } catch (e) {}
    }
  }

  function endCutin() {
    if (!cutin.el || !cutin.playing) return;
    cutin.playing = false;
    clearTimeout(cutin.timer);
    cutin.el.classList.add('is-ending');
    clearTimeout(cutin.endTimer);
    cutin.endTimer = setTimeout(() => {
      if (cutin.el) cutin.el.classList.remove('is-playing', 'is-ending');
    }, 210);
  }

  /* ===================================================================== */
  /*  生成图案：星座 / 角色牌面                                              */
  /* ===================================================================== */
  function seeded(seed) {
    let s = (seed + 1) * 9301 + 49297;
    return function () {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  }

  function constellation(seed, color) {
    const rnd = seeded(seed);
    const n = 6 + Math.floor(rnd() * 4);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rnd() * 0.7;
      const rad = 16 + rnd() * 32;
      pts.push([50 + Math.cos(a) * rad, 60 + Math.sin(a) * rad * 1.12]);
    }
    let lines = '';
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n];
      lines += '<line x1="' + p[0].toFixed(1) + '" y1="' + p[1].toFixed(1) +
        '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '"/>';
    }
    for (let k = 0; k < 2; k++) {
      const a = pts[Math.floor(rnd() * n)], b = pts[Math.floor(rnd() * n)];
      if (a && b && a !== b) {
        lines += '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) +
          '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" opacity="0.45"/>';
      }
    }
    let dots = '';
    pts.forEach((p, i) => {
      const r = 1.5 + rnd() * 1.7;
      dots += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) +
        '" r="' + r.toFixed(1) + '" fill="' + color + '" opacity="' + (0.55 + rnd() * 0.4).toFixed(2) + '"/>';
    });
    for (let k = 0; k < 8; k++) {
      dots += '<circle cx="' + (rnd() * 100).toFixed(1) + '" cy="' + (rnd() * 120).toFixed(1) +
        '" r="' + (0.4 + rnd() * 0.7).toFixed(2) + '" fill="' + color + '" opacity="0.28"/>';
    }
    return '<svg viewBox="0 0 100 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<circle cx="50" cy="60" r="38" fill="none" stroke="' + color + '" stroke-opacity="0.16" stroke-dasharray="2 5"/>' +
      '<circle cx="50" cy="60" r="27" fill="none" stroke="' + color + '" stroke-opacity="0.10"/>' +
      '<g stroke="' + color + '" stroke-width="0.55" stroke-opacity="0.55">' + lines + '</g>' +
      dots + '</svg>';
  }

  function charSeed(name) {
    let s = 0;
    for (let i = 0; i < name.length; i++) s += name.charCodeAt(i) * (i + 3);
    return s % 97;
  }

  /* ===================================================================== */
  /*  首页                                                                  */
  /* ===================================================================== */
  function countUp(node, to) {
    const dur = 900;
    const start = performance.now();
    function frame(t) {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      node.textContent = String(Math.round(to * eased));
      if (p < 1) requestAnimationFrame(frame);
      else node.textContent = String(to);
    }
    requestAnimationFrame(frame);
  }

  /* ---- 新手引导渲染（首页引导区 / 决策卡 / 口碑避坑 / FAQ / 作品徽章 / 词典） ---- */
  function stars(n) { return '★'.repeat(n) + '☆'.repeat(Math.max(0, 5 - n)); }

  function renderGuide() {
    const G = D.GUIDE;
    if (!G) return;
    // 一句话
    const one = $('#giOneLiner');
    if (one) one.textContent = G.whatIs.oneLiner;
    const nf = $('#heroNotFor');
    if (nf && G.whatIs.notFor) nf.innerHTML = '<b>不适合谁？</b> ' + esc(G.whatIs.notFor);
    // 三点
    const pts = $('#giPoints');
    if (pts) pts.innerHTML = G.whatIs.points.map((p, i) =>
      '<article class="gi-point"><span class="gi-num">0' + (i + 1) + '</span><h4>' + esc(p.k) + '</h4><p>' + esc(p.v) + '</p></article>'
    ).join('');
    // 决策卡
    const pick = $('#pickGrid');
    if (pick) pick.innerHTML = G.paths.map((p) =>
      '<a class="pick-card" href="#/' + p.to + '">' +
      '<span class="pick-tag">' + esc(p.tag) + '</span>' +
      '<h4>' + esc(p.title) + '</h4>' +
      '<p>' + esc(p.desc) + '</p>' +
      '<span class="pick-go">' + esc(p.pick) + ' <i>→</i></span>' +
      '</a>'
    ).join('');
    // 口碑
    const social = $('#socialList');
    if (social) social.innerHTML = G.social.map((s) =>
      '<li><b>' + esc(s.v) + '</b><span>' + esc(s.k) + '</span></li>'
    ).join('');
    // 避坑
    const avoid = $('#avoidList');
    if (avoid) avoid.innerHTML = G.avoid.map((a) =>
      '<li><b>' + esc(a.k) + '</b><span>' + esc(a.v) + '</span></li>'
    ).join('');
    // FAQ
    const faq = $('#faqList');
    if (faq) faq.innerHTML = G.faq.map((f, i) =>
      '<details class="faq-item"' + (i === 0 ? ' open' : '') + '>' +
      '<summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'
    ).join('');
    renderStarter();
  }

  // 作品页徽章条
  function renderBadges(work) {
    const box = $('[data-badges="' + work + '"]');
    const w = D.GUIDE && D.GUIDE.works && D.GUIDE.works[work];
    if (!box || !w) return;
    box.innerHTML =
      '<div class="wb-item"><span class="wb-k">适合谁</span><b>' + esc(w.suitableFor) + '</b></div>' +
      '<div class="wb-item"><span class="wb-k">上手难度</span><b>' + stars(6 - w.difficulty) + '</b></div>' +
      '<div class="wb-item"><span class="wb-k">通关时长</span><b>' + esc(w.hours) + '</b></div>' +
      '<div class="wb-item"><span class="wb-k">入坑推荐</span><b class="wb-rec">' + stars(w.score) + '</b></div>' +
      '<div class="wb-item wb-item--wide"><span class="wb-k">一句话</span><b>' + esc(w.tagline) + '</b></div>' +
      '<div class="wb-item wb-item--wide wb-avoid"><span class="wb-k">注意</span><b>' + esc(w.avoid) + '</b></div>';
  }

  // 作品页"感官锚点 + 购买指引"
  function renderWorkExtra(work) {
    const w = D.GUIDE && D.GUIDE.works && D.GUIDE.works[work];
    const box = $('[data-wextra="' + work + '"]');
    if (!box || !w) return;
    const kws = (w.keywords || []).map((k) => '<span class="wk-tag">' + esc(k) + '</span>').join('');
    const buy = w.buy
      ? '<div class="we-buy">' +
          '<div class="we-buy-head"><span class="mono">BUY / 版本指引</span></div>' +
          '<div class="we-buy-row"><span>平台</span><b>' + esc(w.buy.platform) + '</b></div>' +
          '<div class="we-buy-row"><span>该买哪个</span><b>' + esc(w.buy.version) + '</b></div>' +
        '</div>'
      : '';
    box.innerHTML =
      '<div class="we-anchor">' +
        '<div class="we-cmp"><span class="mono">LIKE / 如果你喜欢</span><p>' + esc(w.compare || '') + '</p></div>' +
        '<div class="we-kws">' + kws + '</div>' +
      '</div>' +
      buy;
  }

  // 入坑分流测验
  const starterState = { step: 0, scores: { p3: 0, p4: 0, p5: 0 }, done: false };

  function renderStarter() {
    const box = $('#starterWrap');
    if (!box || !D.STARTER_QUIZ) return;
    if (starterState.done) return renderStarterResult(box);
    const Q = D.STARTER_QUIZ;
    const q = Q[starterState.step];
    const total = Q.length;
    const pct = Math.round(starterState.step / total * 100);
    box.innerHTML =
      '<div class="starter-card">' +
      '<div class="starter-top"><span class="mono">QUESTION ' + (starterState.step + 1) + ' / ' + total + '</span>' +
      '<div class="starter-bar"><i style="width:' + pct + '%"></i></div></div>' +
      '<h4 class="starter-q">' + esc(q.q) + '</h4>' +
      '<div class="starter-opts">' + q.options.map((o, i) =>
        '<button class="starter-opt" data-sopt="' + i + '"><span>' + 'ABC'[i] + '</span>' + esc(o.t) + '</button>'
      ).join('') + '</div>' +
      (starterState.step > 0 ? '<button class="starter-restart" id="starterRestart">重新开始</button>' : '') +
      '</div>';
  }

  function renderStarterResult(box) {
    const sc = starterState.scores;
    let best = 'p5';
    ['p3', 'p4', 'p5'].forEach((k) => { if (sc[k] > sc[best]) best = k; });
    const r = D.STARTER_RESULT[best];
    const w = D.GUIDE.works[best];
    box.innerHTML =
      '<div class="starter-result" style="--c:' + (best === 'p3' ? '#35d6ff' : best === 'p4' ? '#ffd21a' : '#ff2e40') + '">' +
      '<p class="mono">YOUR START / 你的入坑作</p>' +
      '<h4>' + esc(r.title) + '</h4>' +
      '<p class="starter-tag">' + esc(r.tag) + '</p>' +
      '<p class="starter-why">' + esc(r.why) + '</p>' +
      '<div class="starter-actions">' +
      '<a class="btn btn--primary btn--sm" href="#/' + best + '"><span>进入 ' + esc(w.short) + '</span><i>→</i></a>' +
      '<button class="btn btn--ghost btn--sm" id="starterAgain"><span>再测一次</span><i>↺</i></button>' +
      '</div></div>';
  }

  // 名词小词典
  function openGlossary() {
    const G = D.GUIDE && D.GUIDE.glossary;
    if (!G) return;
    const rows = Object.keys(G).map((k) =>
      '<div class="gl-row"><dt>' + esc(k) + '</dt><dd>' + esc(G[k]) + '</dd></div>'
    ).join('');
    $('#modalBox').innerHTML =
      '<button class="drawer-close" data-modal-close aria-label="关闭" style="position:absolute">' +
      '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 2l12 12M14 2L2 14"/></svg></button>' +
      '<p class="mono" style="color:var(--cyan)">GLOSSARY / 名词小词典</p>' +
      '<h3 style="font-size:clamp(1.6rem,3.4vw,2.4rem);font-weight:900;margin-top:8px">看不懂的词，都在这里</h3>' +
      '<dl class="glossary-list">' + rows + '</dl>';
    openModal();
  }

  // 全站术语首次出现加悬浮解释（轻量：只处理指定容器内的文本节点）
  function annotateTerms(root) {
    try {
    const G = D.GUIDE && D.GUIDE.glossary;
    if (!root || !G) return;
    if (typeof document.createTreeWalker !== 'function' || typeof NodeFilter === 'undefined') return;
    const terms = Object.keys(G).filter((t) => t.length >= 2);
    if (!terms.length) return;
    const seen = {};
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = n.parentNode;
        if (!p || /^(ABBR|A|BUTTON|SCRIPT|STYLE|SUMMARY)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest('.term')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const targets = [];
    let node;
    while ((node = walker.nextNode())) targets.push(node);
    targets.forEach((tn) => {
      const text = tn.nodeValue;
      for (let i = 0; i < terms.length; i++) {
        const term = terms[i];
        if (seen[term]) continue;
        const idx = text.indexOf(term);
        if (idx === -1) continue;
        // 只在本文本节点插入第一个命中的术语，避免替换后节点失效
        const frag = document.createDocumentFragment();
        if (idx > 0) frag.appendChild(document.createTextNode(text.slice(0, idx)));
        const ab = document.createElement('abbr');
        ab.className = 'term';
        ab.title = G[term];
        ab.textContent = term;
        frag.appendChild(ab);
        const rest = text.slice(idx + term.length);
        if (rest) frag.appendChild(document.createTextNode(rest));
        tn.parentNode.replaceChild(frag, tn);
        seen[term] = true;
        break;
      }
    });
    } catch (e) { /* 术语标注失败不影响页面渲染 */ }
  }

  function renderHome() {
    renderGuide();
    // 数据条
    const statsEl = $('#homeStats');
    if (statsEl) {
      const items = [
        { n: D.games.length, unit: '部', label: 'ARCHIVED WORKS' },
        { n: D.arcana.length, unit: '张', label: 'TAROT ARCANA' },
        { n: D.characters.length, unit: '位', label: 'PERSONA USERS' },
        { n: 31, unit: '年', label: '1996 — 2027' }
      ];
      statsEl.innerHTML = items.map((it) => (
        '<div class="stat"><b><span data-count="' + it.n + '">0</span><i>' + it.unit + '</i></b>' +
        '<span>' + it.label + '</span></div>'
      )).join('');
      const observer = new IntersectionObserver((es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const num = e.target.querySelector('[data-count]');
          if (num && !num.dataset.done) {
            num.dataset.done = '1';
            countUp(num, parseInt(num.dataset.count, 10));
          }
          observer.unobserve(e.target);
        });
      }, { threshold: 0.4 });
      $$('.stat', statsEl).forEach((s) => observer.observe(s));
    }

    // 跑马灯（落地页 + P3 页各一条）
    const words = ['DARK HOUR', '影時間', 'PERSONA', '塔耳塔洛斯', '阿尔卡那', 'SEES', 'TV WORLD', '电视世界', '印象空间', 'PHANTOM', '1996 → 2027', '女神异闻录'];
    const seq = words.concat(words);
    $$('#tickerTrack, #tickerTrackP3').forEach((ticker) => {
      ticker.innerHTML = seq.map((w) => '<span>' + w + '</span>').join('');
    });

    // 正传轨道
    const rail = $('#mainlineRail');
    if (rail) {
      const main = D.games.filter((g) => g.cat === 'main') || [];
      rail.innerHTML = main.map((g) => (
        '<article class="mini-card" tabindex="0" role="button" data-game="' + g.id + '"' +
        ' style="--g1:' + g.colors[0] + ';--g2:' + g.colors[1] + ';--acc:' + g.accent + '"' +
        ' aria-label="' + esc(g.title) + '，' + g.year + '">' +
        '<div class="mc-cover">' +
        '<span class="mc-num">' + g.num + '</span>' +
        '<span class="mc-en">' + esc(g.en) + '</span>' +
        '<span class="mc-year">' + g.year + '</span>' +
        '</div>' +
        '<div class="mc-info"><h4>' + esc(g.title) + '</h4><p>' + esc(g.keyword) + '</p></div>' +
        '</article>'
      )).join('');
    }

    // 每日一牌
    const d = new Date();
    const idx = (d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate()) % D.arcana.length;
    const arc = D.arcana[idx];
    if ($('#dailyArcana')) $('#dailyArcana').textContent = arc.en;
    if ($('#dailyArcanaCN')) $('#dailyArcanaCN').textContent = arc.cn + ' · ' + arc.roman + ' / ' + arc.keyword;
  }

  /* ===================================================================== */
  /*  年表                                                                  */
  /* ===================================================================== */
  const ERA_OF = (year) => {
    if (year <= 2000) return 'origin';
    if (year <= 2005) return 'gap';
    if (year <= 2012) return 'gold';
    if (year <= 2019) return 'expand';
    return 'remake';
  };

  const TL_CATS = [
    { id: 'all', label: '全部' },
    { id: 'game', label: '正传' },
    { id: 'version', label: '强化 / 重制' },
    { id: 'spinoff', label: '外传' },
    { id: 'media', label: '影像' },
    { id: 'event', label: '事件' },
    { id: 'future', label: '未发售' }
  ];

  function renderTlChips() {
    const box = $('#tlChips');
    if (!box) return;
    box.innerHTML = TL_CATS.map((c) => {
      const n = c.id === 'all' ? D.timeline.length : D.timeline.filter((e) => e.cat === c.id).length;
      return '<button class="chip' + (state.tlCat === c.id ? ' is-active' : '') + '" data-cat="' + c.id + '">' +
        c.label + ' <em>' + n + '</em></button>';
    }).join('');
    box.style.display = state.tlMode === 'world' ? 'none' : '';
  }

  function renderTimeline() {
    const box = $('#tlList');
    if (!box) return;
    box.className = 'tl-list' + (state.tlMode === 'world' ? ' tl-list--world' : '');
    renderTlChips();

    if (state.tlMode === 'world') {
      box.innerHTML = '<section class="tl-era" style="padding-block:clamp(16px,2.4vw,28px);border-bottom:0">' +
        '<div class="tl-items">' +
        D.worldTimeline.map((item) => (
          '<article class="tl-item">' +
          '<div class="tl-date"><b>' + esc(item.year) + '</b><span>' + esc(item.arcana) + '</span></div>' +
          '<div class="tl-node"><i></i></div>' +
          '<div class="tl-body" data-game-title="' + esc(item.game) + '" tabindex="0" role="button">' +
          '<div class="tl-meta"><span class="tag">' + esc(item.era) + '</span><span class="mono">' + esc(item.game) + '</span></div>' +
          '<h4>' + esc(item.title) + '</h4>' +
          '<p>' + esc(item.text) + '</p>' +
          '<span class="tl-link">查看作品 →</span>' +
          '</div></article>'
        )).join('') +
        '</div></section>' +
        '<p class="tl-world-note"><b>关于世界观：</b>系列各作共享"集体无意识之海""天鹅绒房间""蝴蝶"等设定，但并非严格的连续编年体系。这里的年份对应各作故事发生的时点。</p>';
      return;
    }

    const eraIds = ['origin', 'gap', 'gold', 'expand', 'remake'];
    let html = '';
    eraIds.forEach((eraId) => {
      const era = D.ERAS.find((e) => e.id === eraId);
      const items = D.timeline.filter((e) => ERA_OF(e.year) === eraId && (state.tlCat === 'all' || e.cat === state.tlCat));
      if (!items.length) return;
      html += '<section class="tl-era">' +
        '<header class="tl-era-head">' +
        '<span class="e-idx">' + era.sub + '</span>' +
        '<h3>' + era.title + '<em>' + era.span + '</em></h3>' +
        '<span class="e-span">' + items.length + ' ENTRIES</span>' +
        '<p class="e-text">' + era.text + '</p>' +
        '</header><div class="tl-items">' +
        items.map((item) => (
          '<article class="tl-item" data-cat="' + item.cat + '">' +
          '<div class="tl-date"><b>' + item.date + '</b><span>' + catOf(item.cat === 'version' ? 'enhanced' : item.cat === 'game' ? 'main' : item.cat).short + '</span></div>' +
          '<div class="tl-node"><i></i></div>' +
          '<div class="tl-body"' + (item.gameId ? ' data-game="' + item.gameId + '" tabindex="0" role="button"' : '') + '>' +
          '<div class="tl-meta"><span class="tag">' + catOf(item.cat === 'version' ? 'enhanced' : item.cat === 'game' ? 'main' : item.cat).label + '</span>' +
          (item.gameId ? '<span class="mono">' + gameById[item.gameId].num + ' / ' + gameById[item.gameId].en + '</span>' : '') +
          '</div>' +
          '<h4>' + esc(item.title) + '</h4>' +
          '<p>' + esc(item.text) + '</p>' +
          (item.gameId ? '<span class="tl-link">查看作品 →</span>' : '') +
          '</div></article>'
        )).join('') +
        '</div></section>';
    });
    box.innerHTML = html;
  }

  /* ===================================================================== */
  /*  作品档案                                                              */
  /* ===================================================================== */
  const ARC_CATS = [
    { id: 'all', label: '全部' },
    { id: 'main', label: '本篇' },
    { id: 'enhanced', label: '强化版' },
    { id: 'remake', label: '重制' },
    { id: 'spinoff', label: '外传' },
    { id: 'media', label: '影像' },
    { id: 'future', label: '新作' }
  ];

  function renderArchiveChips() {
    const box = $('#arcChips');
    if (!box) return;
    box.innerHTML = ARC_CATS.map((c) => {
      const n = c.id === 'all' ? D.games.length : D.games.filter((g) => g.cat === c.id).length;
      return '<button class="chip' + (state.arcCat === c.id ? ' is-active' : '') + '" data-cat="' + c.id + '">' +
        c.label + ' <em>' + n + '</em></button>';
    }).join('');
  }

  function filteredGames() {
    const q = state.arcQuery.trim().toLowerCase();
    let list = D.games.filter((g) => {
      if (state.arcCat !== 'all' && g.cat !== state.arcCat) return false;
      if (state.favOnly && state.favorites.indexOf(g.id) === -1) return false;
      if (!q) return true;
      const hay = [g.title, g.jp, g.en, g.keyword, g.setting, g.year, catOf(g.cat).label, g.platforms.join(' ')].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    const sort = state.arcSort;
    if (sort === 'date-desc') list.sort((a, b) => (a.date < b.date ? 1 : -1));
    else if (sort === 'date-asc') list.sort((a, b) => (a.date > b.date ? 1 : -1));
    else if (sort === 'title') list.sort((a, b) => a.title.localeCompare(b.title, 'zh-Hans-CN'));
    else if (sort === 'cat') list.sort((a, b) => a.cat.localeCompare(b.cat) || (a.date < b.date ? 1 : -1));
    return list;
  }

  function renderArchive() {
    renderArchiveChips();
    const grid = $('#gameGrid');
    if (!grid) return;
    const list = filteredGames();
    if ($('#arcCount')) {
      $('#arcCount').innerHTML = 'SHOWING <b>' + list.length + '</b> / ' + D.games.length;
    }
    if (!list.length) {
      grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><b>没有找到符合条件的作品</b>换个关键词，或者把筛选改回「全部」。</div>';
      return;
    }
    grid.innerHTML = list.map((g, i) => {
      const fav = state.favorites.indexOf(g.id) !== -1;
      const cover = (D.GAME_COVER || {})[g.id];
      return '<article class="game-card" tabindex="0" role="button" data-game="' + g.id + '"' +
        ' style="--g1:' + g.colors[0] + ';--g2:' + g.colors[1] + ';--acc:' + g.accent + ';--i:' + (i % 12) + '"' +
        ' aria-label="' + esc(g.title) + '，' + g.year + '，' + catOf(g.cat).label + '">' +
        '<button class="fav' + (fav ? ' is-on' : '') + '" data-fav="' + g.id + '" aria-pressed="' + fav + '" aria-label="收藏 ' + esc(g.title) + '">★</button>' +
        '<div class="cover' + (cover ? ' has-img' : '') + '">' +
        (cover ? '<img class="cover-img" src="' + cover + '" alt="" loading="lazy" decoding="async">' +
          '<span class="cover-tint" aria-hidden="true"></span><span class="cover-shade" aria-hidden="true"></span>' : '') +
        '<span class="cover-cat">' + catOf(g.cat).short + '</span>' +
        '<span class="cover-plat">' + esc(g.platforms[0]) + '</span>' +
        '<span class="cover-ghost">' + g.num + '</span>' +
        '<span class="cover-en">' + esc(g.en) + '</span>' +
        '</div>' +
        '<div class="g-info">' +
        '<div class="g-top"><span class="g-year">' + g.date.slice(0, 4) + '</span><span class="g-plat">' + esc(g.platforms.join(' / ')) + '</span></div>' +
        '<h4>' + esc(g.title) + '</h4>' +
        '<p class="g-key">' + esc(g.keyword) + '</p>' +
        '<span class="g-jp">' + esc(g.jp) + '</span>' +
        '</div></article>';
    }).join('');
  }

  function toggleFav(id) {
    const i = state.favorites.indexOf(id);
    if (i === -1) state.favorites.push(id);
    else state.favorites.splice(i, 1);
    store.set('favorites', state.favorites);
    renderArchive();
    toast(i === -1 ? '已加入收藏' : '已取消收藏', 1600);
  }

  /* ===================================================================== */
  /*  角色（按作品分页渲染）                                                */
  /* ===================================================================== */
  function charCardHTML(c, i) {
    const a = arcInfo(c.arcana);
    const img = (D.CHAR_IMG || {})[c.id];
    const gameLabel = c.game === 'p1' || c.game === 'p2' ? 'P1/P2' : c.game.toUpperCase();
    return '<article class="char-card" tabindex="0" role="button" data-char="' + c.id + '"' +
      ' style="--c:' + c.color + ';--i:' + (i % 10) + '" aria-label="' + esc(c.name) + '，' + esc(a.cn) + '，点击翻面">' +
      '<div class="char-inner">' +
      '<div class="char-face char-front">' +
      '<span class="char-arc">' + a.roman + '</span>' +
      '<span class="char-game">' + gameLabel + '</span>' +
      '<div class="char-art' + (img ? ' is-photo' : '') + '">' +
      (img
        ? '<img class="char-photo" src="' + img + '" alt="' + esc(c.name) + ' 官方立绘" loading="lazy" decoding="async">'
        : '<span class="char-sig">' + constellation(charSeed(c.name), c.color) + '</span>' +
          '<span class="char-glyph">' + esc(c.name.charAt(0)) + '</span>') +
      '<span class="char-vert">' + esc(c.jp) + '</span>' +
      '</div>' +
      '<div class="char-name"><b>' + esc(c.name) + '</b><span>' + esc(c.en) + '</span></div>' +
      '</div>' +
      '<div class="char-face char-back">' +
      '<div class="cb-top"><span class="cb-arc">' + esc(a.cn) + ' / ' + esc(a.en) + '</span><span class="mono">' + gameLabel + '</span></div>' +
      '<div><h5>' + esc(c.name) + '<span>' + esc(c.jp) + '</span></h5>' +
      '<blockquote>' + esc(c.quote) + '</blockquote>' +
      '<div class="cb-rows">' +
      '<div class="cb-row"><span>PERSONA</span><b>' + esc(c.persona) + '</b></div>' +
      '<div class="cb-row"><span>ROLE</span><b>' + esc(c.role) + '</b></div>' +
      '</div></div>' +
      '<div><div class="cb-tags">' + c.tags.map((t) => '<i>' + esc(t) + '</i>').join('') + '</div>' +
      '<p class="cb-bio">' + esc(c.bio) + '</p></div>' +
      '</div></div></article>';
  }

  // 把某作的角色渲染进页面里所有 [data-cast="work"] 网格
  function renderCast(work) {
    const list = D.characters.filter((c) => c.game === work);
    $$('[data-cast="' + work + '"]').forEach((grid) => {
      grid.innerHTML = list.map((c, i) => charCardHTML(c, i)).join('');
    });
  }

  // 兼容旧接口（独立角色视图已移除）
  function renderCharacters() {
    renderCast(state.work || 'p3');
  }

  /* ------------------------------------------------------------------ 面具 */
  // 获取方式分类：由 how / note 推导
  const PERSONA_KINDS = [
    { id: 'all', label: '全部' },
    { id: 'initial', label: '初始' },
    { id: 'story', label: '剧情 / 觉醒' },
    { id: 'fusion', label: '合体' },
    { id: 'support', label: '支援' }
  ];
  const personaState = { p3: 'all', p4: 'all', p5: 'all' };

  function personaKind(p) {
    if (p.note === '初始') return 'initial';
    if (p.note === '合体') return 'fusion';
    if (p.note === '支援') return 'support';
    return 'story'; // 社群 / 剧情 / 觉醒 统一归入 story
  }
  const personaKindLabel = { initial: '初始', story: '剧情/觉醒', fusion: '合体', support: '支援' };

  // 面具用 8 位散列取色，避免与角色冲突
  const PERSONA_TINTS = ['#8fb8ff', '#7cc6ff', '#c0a8ff', '#7fffcf', '#ffb84d', '#ff7ab8', '#9db4ff', '#ffa94d', '#ff8a5c', '#8fe3c0'];
  function personaTint(name) { let s = 0; for (let i = 0; i < name.length; i++) s += name.charCodeAt(i) * (i + 5); return PERSONA_TINTS[s % PERSONA_TINTS.length]; }

  function personaCardHTML(p, i) {
    const a = arcById[p.arcana] || EXTRA_ARCANA[p.arcana] || { cn: p.arcana, en: p.arcana.toUpperCase(), roman: '—' };
    const tint = personaTint(p.name);
    const kind = personaKind(p);
    return '<article class="persona-card" tabindex="0" role="button"' +
      ' style="--c:' + tint + ';--i:' + (i % 12) + '"' +
      ' data-persona="' + esc(p.game) + '|' + esc(p.name) + '" data-pkind="' + kind + '"' +
      ' aria-label="' + esc(p.name) + '，' + esc(a.cn) + '，Lv ' + p.lv + '，点击查看详情">' +
      '<div class="pc-top">' +
      '<span class="pc-arc">' + a.roman + ' ' + esc(a.cn) + '</span>' +
      '<span class="pc-lv">Lv ' + p.lv + '</span>' +
      '</div>' +
      '<h4 class="pc-name">' + esc(p.name) + '<span>' + esc(p.jp) + '</span></h4>' +
      '<div class="pc-el">' + esc(p.element) + '</div>' +
      '<div class="pc-row"><span class="pc-k">获取路径</span><b class="pc-v">' + esc(p.how) + '</b></div>' +
      '<div class="pc-row"><span class="pc-k">获取方式</span><b class="pc-tag">' + (personaKindLabel[kind] || '—') + '</b></div>' +
      '<div class="pc-skills"><span class="pc-k">技能</span><ul>' +
      p.skills.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul></div>' +
      '<span class="pc-more">查看详情 →</span>' +
      '</article>';
  }

  // 依 game|name 找面具对象
  function findPersona(key) {
    const idx = key.indexOf('|');
    const game = key.slice(0, idx), name = key.slice(idx + 1);
    return D.personas.find((p) => p.game === game && p.name === name);
  }

  function openPersonaModal(key) {
    const p = findPersona(key);
    if (!p) return;
    const a = arcById[p.arcana] || EXTRA_ARCANA[p.arcana] || { cn: p.arcana, en: p.arcana.toUpperCase(), roman: '—' };
    const tint = personaTint(p.name);
    const kind = personaKind(p);
    const fus = (D.PERSONA_FUSION || {})[p.game + '|' + p.name];
    const workLabel = p.game.toUpperCase();

    const fusionBlock = fus
      ? '<div class="d-h" style="margin-top:22px">合成路径 / FUSION</div>' +
        '<ol class="pm-fusion">' +
        fus.recipe.map((r) => '<li>' + esc(r) + '</li>').join('') +
        '</ol>' +
        (fus.extra && fus.extra !== '—' ? '<p class="pm-note">附加条件：' + esc(fus.extra) + '</p>' : '')
      : (p.note === '初始' || p.note === '支援' || p.note === '剧情'
          ? '<div class="d-h" style="margin-top:22px">合成路径 / FUSION</div>' +
            '<p class="pm-note">该面具主要经由剧情 / 觉醒 / 初始获得，无需合成；<br>亦可能在后期的天鹅绒房间作为合体素材被继承，具体以游戏内为准。</p>'
          : '');

    $('#modalBox').innerHTML =
      '<button class="drawer-close" data-modal-close aria-label="关闭" style="position:absolute">' +
      '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 2l12 12M14 2L2 14"/></svg></button>' +
      '<div class="pm-grid" style="--c:' + tint + '">' +
      '<div class="pm-head">' +
      '<p class="mono" style="color:' + tint + '">' + esc(workLabel) + ' / ARCANA ' + a.roman + ' · ' + esc(a.en) + '</p>' +
      '<h3 class="pm-title">' + esc(p.name) + '<span>' + esc(p.jp) + '</span></h3>' +
      '<div class="pm-badges">' +
      '<span class="pc-tag" style="background:' + tint + '">' + (personaKindLabel[kind] || '—') + '</span>' +
      '<span class="pm-badge">Lv ' + p.lv + '</span>' +
      '<span class="pm-badge">' + esc(p.element) + '</span>' +
      '</div>' +
      '</div>' +
      '<div class="d-rows" style="margin-top:4px">' +
      '<div><span>阿尔卡那 / ARCANA</span><b>' + esc(a.cn) + ' · ' + a.roman + '</b></div>' +
      '<div><span>等级 / LEVEL</span><b>Lv ' + p.lv + '</b></div>' +
      '<div><span>属性 / ELEMENT</span><b>' + esc(p.element) + '</b></div>' +
      '<div><span>获取方式 / HOW</span><b>' + (personaKindLabel[kind] || '—') + '</b></div>' +
      '</div>' +
      '<div class="d-h" style="margin-top:22px">获取路径 / ACQUISITION</div>' +
      '<p class="d-p" style="margin-top:10px">' + esc(p.how) + '</p>' +
      '<div class="d-h" style="margin-top:22px">技能 / SKILLS</div>' +
      '<ul class="pm-skills">' + p.skills.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>' +
      fusionBlock +
      '<p class="pm-src">信息来源参考：<a href="https://wiki.biligame.com/persona/%E9%A6%96%E9%A1%B5" target="_blank" rel="noopener">女神转生 WIKI · 哔哩哔哩</a>（本站为课程作业整理，具体数值以游戏内为准）</p>' +
      '</div>';
    openModal();
  }

  function personaFilterChips(work) {
    const box = $('[data-pfilter="' + work + '"]');
    if (!box) return;
    box.innerHTML = PERSONA_KINDS.map((k) => {
      const n = k.id === 'all' ? D.personas.filter((p) => p.game === work).length
        : D.personas.filter((p) => p.game === work && personaKind(p) === k.id).length;
      return '<button class="chip' + (personaState[work] === k.id ? ' is-active' : '') + '" data-pk="' + k.id + '">' +
        k.label + ' <em>' + n + '</em></button>';
    }).join('');
  }

  function renderPersonas(work) {
    personaFilterChips(work);
    const grid = $('[data-personas="' + work + '"]');
    if (!grid) return;
    const all = D.personas.filter((p) => p.game === work);
    const list = all.filter((p) => personaState[work] === 'all' || personaKind(p) === personaState[work]);
    const cnt = $('[data-pcount="' + work + '"]');
    if (cnt) cnt.innerHTML = 'SHOWING <b>' + list.length + '</b> / ' + all.length;
    grid.innerHTML = list.length
      ? list.map((p, i) => personaCardHTML(p, i)).join('')
      : '<div class="empty" style="grid-column:1/-1"><b>这一类暂无面具</b>换个筛选试试。</div>';
  }

  /* ===================================================================== */
  /*  塔罗                                                                  */
  /* ===================================================================== */
  function arcCardHTML(a, extraClass) {
    return '<article class="arc-card' + (extraClass ? ' ' + extraClass : '') + '" tabindex="0" role="button"' +
      ' data-arc="' + a.id + '" style="--c:' + arcColor(a) + '" aria-label="' + esc(a.cn) + '，' + esc(a.en) + '，点击翻牌">' +
      '<span class="arc-inner">' +
      '<span class="arc-face arc-front">' +
      '<span class="arc-num">' + a.roman + '</span>' +
      '<span class="arc-sig">' + constellation(a.num + 3, arcColor(a)) + '</span>' +
      '<span class="arc-cn">' + esc(a.cn) + '</span>' +
      '<span class="arc-en">' + esc(a.en) + '</span>' +
      '<span class="arc-key">' + esc(a.keyword) + '</span>' +
      '</span>' +
      '<span class="arc-face arc-back">' +
      '<span class="ab-num">ARCANA ' + a.roman + ' / ' + esc(a.en) + '</span>' +
      '<b>' + esc(a.cn) + '</b>' +
      '<p>' + esc(a.desc) + '</p>' +
      '<span class="ab-members"><i>MEMBERS</i>' +
      (a.members && a.members.length ? esc(a.members.join(' · ')) : '暂无收录') + '</span>' +
      '</span></span></article>';
  }

  const ARC_COLORS = ['#8fb8ff', '#ff8a5c', '#7cc6ff', '#ff7ab8', '#ffb84d', '#c0a8ff', '#ff6f9d', '#7fffcf',
    '#ffe066', '#9db4ff', '#ffd166', '#ff9a3c', '#c8b8ff', '#b0c4de', '#8fe3c0', '#ff5f7a', '#ff9f43',
    '#67c8ff', '#a8b8ff', '#ffb3c1', '#ffd94a', '#d0b0ff'];
  function arcColor(a) { return ARC_COLORS[a.num % ARC_COLORS.length]; }

  function renderArcana() {
    const grid = $('#arcanaGrid');
    if (!grid) return;
    grid.innerHTML = D.arcana.map((a, i) => arcCardHTML(a)).join('');
  }

  function openArcModal(a) {
    const color = arcColor(a);
    const members = a.members && a.members.length
      ? '<div class="d-related">' + a.members.map((m) => {
        const ch = D.characters.find((c) => c.name === m);
        return ch
          ? '<button data-jump-char="' + ch.id + '">' + esc(m) + '</button>'
          : '<span class="tag">' + esc(m) + '</span>';
      }).join('') + '</div>'
      : '<p class="d-p">这张牌暂时没有收录代表角色。</p>';
    $('#modalBox').innerHTML =
      '<button class="drawer-close" data-modal-close aria-label="关闭" style="position:absolute">' +
      '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 2l12 12M14 2L2 14"/></svg></button>' +
      '<div style="display:grid;grid-template-columns:180px 1fr;gap:28px;align-items:start" class="arc-modal-grid">' +
      '<div style="--c:' + color + '">' + arcCardHTML(a, 'arc-card--static') + '</div>' +
      '<div>' +
      '<p class="mono" style="color:' + color + '">ARCANA ' + a.roman + ' / ' + esc(a.en) + '</p>' +
      '<h3 style="font-size:clamp(1.8rem,4vw,2.6rem);font-weight:900;letter-spacing:.12em;margin-top:6px">' + esc(a.cn) + '</h3>' +
      '<p class="d-p" style="margin-top:14px">' + esc(a.desc) + '</p>' +
      '<div class="d-rows" style="margin-top:18px">' +
      '<div><span>正位置 / LIGHT</span><b>' + esc(a.light) + '</b></div>' +
      '<div><span>逆位置 / SHADOW</span><b>' + esc(a.shadow) + '</b></div>' +
      '</div>' +
      '<div class="d-h" style="margin-top:22px">代表角色 / MEMBERS</div>' +
      '<div style="margin-top:10px">' + members + '</div>' +
      '</div></div>';
    openModal();
  }

  function drawArcana() {
    const a = D.arcana[Math.floor(Math.random() * D.arcana.length)];
    const box = $('#arcDrawResult');
    if (!box) return;
    box.innerHTML = '<div class="arc-draw" style="--c:' + arcColor(a) + '">' +
      '<div class="d-card">' + arcCardHTML(a, 'arc-card--static') + '</div>' +
      '<div class="d-txt">' +
      '<span class="mono">TODAY\'S DRAW / ' + new Date().toLocaleDateString('zh-CN') + '</span>' +
      '<h4>' + esc(a.cn) + ' · ' + esc(a.en) + '</h4>' +
      '<p>' + esc(a.desc) + '</p>' +
      '<div class="d-related" style="margin-top:6px">' +
      '<span class="tag">' + esc(a.keyword) + '</span>' +
      (a.members && a.members.length ? '<span class="tag">' + esc(a.members.slice(0, 2).join(' / ')) + '</span>' : '') +
      '</div></div></div>';
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    toast('抽到了 ' + a.cn + '（' + a.roman + '）');
    try { window.PAudio.sfx('flip'); } catch (e) {}
  }

  /* ===================================================================== */
  /*  测验                                                                  */
  /* ===================================================================== */
  const quizState = { step: 0, picks: [], scores: {}, primaries: {}, done: false };

  function renderQuizIntro() {
    const box = $('#quizStage');
    if (!box) return;
    box.innerHTML = '<div class="quiz quiz--intro">' +
      '<div class="quiz-top"><span class="mono">PERSONA COMPATIBILITY / 7 QUESTIONS</span><span class="mono">≈ 2 MIN</span></div>' +
      '<h3 class="q-text">七道题，换一张属于你的塔罗牌。</h3>' +
      '<p>没有正确答案，也没有坏结果。它会问你在放学后去哪里、在影时间入口会怎么做、以及你的"影子"最可能是哪一种。</p>' +
      (state.quizSaved ? '<p style="margin-top:12px" class="mono">上次结果：' + esc(arcInfo(state.quizSaved).cn) + '</p>' : '') +
      '<div class="qr-actions" style="justify-content:flex-start;margin-top:24px">' +
      '<button class="btn btn--primary" id="quizStart"><span>开始测验</span><i>→</i></button>' +
      (state.quizSaved ? '<button class="btn btn--ghost" id="quizSeeSaved"><span>查看上次结果</span><i>↺</i></button>' : '') +
      '</div></div>';
    const start = $('#quizStart');
    if (start) start.addEventListener('click', startQuiz);
    const see = $('#quizSeeSaved');
    if (see) see.addEventListener('click', () => showQuizResult(state.quizSaved, true));
  }

  function startQuiz() {
    quizState.step = 0;
    quizState.picks = [];
    quizState.scores = {};
    quizState.primaries = {};
    quizState.done = false;
    renderQuiz();
  }

  function renderQuiz() {
    const box = $('#quizStage');
    if (!box) return;
    if (quizState.done) return;

    const q = D.quiz[quizState.step];
    const total = D.quiz.length;
    const pct = Math.round((quizState.step / total) * 100);
    box.innerHTML = '<div class="quiz">' +
      '<div class="quiz-top"><span class="mono">QUESTION ' + pad(quizState.step + 1) + ' / ' + pad(total) + '</span>' +
      '<div class="q-bar"><i style="width:' + pct + '%"></i></div>' +
      '<span class="mono">' + pct + '%</span></div>' +
      '<h3 class="q-text">' + esc(q.q) + '</h3>' +
      '<p class="q-en">' + esc(q.en) + '</p>' +
      '<div class="q-opts">' + q.options.map((o, i) => (
        '<button class="q-opt" data-opt="' + i + '"><span class="q-idx">' + 'ABCD'[i] + '</span><span>' + esc(o.t) + '</span></button>'
      )).join('') + '</div>' +
      '<div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center">' +
      '<span class="mono">' + (quizState.step > 0 ? '已作答 ' + quizState.step + ' 题' : '选择一个更接近你的答案') + '</span>' +
      '<button class="mono" id="quizRestart" style="border-bottom:1px solid currentColor;color:var(--muted)">重新开始</button>' +
      '</div></div>';

    $$('.q-opt', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.opt, 10);
        pickAnswer(i, btn);
      });
    });
    const restart = $('#quizRestart');
    if (restart) restart.addEventListener('click', startQuiz);
  }

  function pickAnswer(i, btn) {
    const q = D.quiz[quizState.step];
    const opt = q.options[i];
    opt.a.forEach((id, k) => {
      quizState.scores[id] = (quizState.scores[id] || 0) + (k === 0 ? 2 : 1);
      if (k === 0) quizState.primaries[id] = (quizState.primaries[id] || 0) + 1;
    });
    quizState.picks.push(i);
    btn.classList.add('is-picked');
    btn.disabled = true;
    try { window.PAudio.sfx('select'); } catch (e) {}

    setTimeout(() => {
      quizState.step++;
      if (quizState.step >= D.quiz.length) {
        quizState.done = true;
        const result = computeResult();
        showQuizResult(result);
      } else {
        renderQuiz();
      }
    }, 260);
  }

  function computeResult() {
    const ids = Object.keys(quizState.scores);
    ids.sort((a, b) => {
      const d = quizState.scores[b] - quizState.scores[a];
      if (d) return d;
      const p = (quizState.primaries[b] || 0) - (quizState.primaries[a] || 0);
      if (p) return p;
      return D.quizResults.indexOf(a) - D.quizResults.indexOf(b);
    });
    return ids[0];
  }

  function showQuizResult(id, fromSaved) {
    const box = $('#quizStage');
    if (!box) return;
    const a = arcInfo(id);
    const color = arcColor(a);
    const quote = state.quizSaved === id ? '这份结果已保存在本地。' : '你的答案指向这张牌。';
    box.innerHTML = '<div class="quiz quiz--result" style="--c:' + color + '">' +
      '<div class="quiz-result">' +
      '<p class="qr-eyebrow">' + (fromSaved ? 'SAVED RESULT' : 'YOUR ARCANA') + '</p>' +
      '<div style="display:grid;grid-template-columns:170px 1fr;gap:26px;align-items:center;text-align:left" class="qr-layout">' +
      '<div class="qr-arc">' + arcCardHTML(a, 'arc-card--static') + '</div>' +
      '<div>' +
      '<p class="mono" style="color:' + color + '">ARCANA ' + a.roman + ' / ' + esc(a.en) + '</p>' +
      '<h3 class="qr-title" style="font-size:clamp(38px,6vw,64px);margin-top:6px">' + esc(a.cn) + '<em>' + esc(a.keyword) + '</em></h3>' +
      '<p class="qr-desc" style="margin-left:0">' + esc(a.desc) + '</p>' +
      '</div></div>' +
      '<div class="qr-rows">' +
      '<div><span>LIGHT / 正位置</span><b>' + esc(a.light) + '</b></div>' +
      '<div><span>SHADOW / 逆位置</span><b>' + esc(a.shadow) + '</b></div>' +
      '<div><span>REPRESENTATIVE</span><b>' + (a.members && a.members.length ? esc(a.members.slice(0, 3).join(' · ')) : '—') + '</b></div>' +
      '<div><span>NEXT</span><b>' + (fromSaved ? quote : '可以保存，或重新再测一次') + '</b></div>' +
      '</div>' +
      '<div class="qr-actions">' +
      '<button class="btn btn--primary" id="quizAgain"><span>再测一次</span><i>↺</i></button>' +
      '<button class="btn" id="quizSave"><span>保存结果</span><i>✦</i></button>' +
      '<a class="btn btn--ghost" href="#/arcana"><span>查看全部塔罗</span><i>→</i></a>' +
      '</div></div></div>';

    const again = $('#quizAgain');
    if (again) again.addEventListener('click', startQuiz);
    const save = $('#quizSave');
    if (save) save.addEventListener('click', () => {
      state.quizSaved = id;
      store.set('quizResult', id);
      toast('已保存：「' + a.cn + '」', 2200);
    });
    try { window.PAudio.sfx('flip'); } catch (e) {}
  }

  /* ===================================================================== */
  /*  音乐                                                                  */
  /* ===================================================================== */
  let vizRaf = 0;
  let vizActive = false;
  let audioBound = false;

  function fmtTrack() {
    const t = D.tracks[window.PAudio.index] || D.tracks[0];
    if ($('#npTitle')) $('#npTitle').textContent = t.title;
    if ($('#npSub')) $('#npSub').textContent = t.sub + ' / ' + t.mood;
    if ($('#metaBpm')) $('#metaBpm').textContent = t.bpm;
    if ($('#metaKey')) $('#metaKey').textContent = t.key;
    if ($('#metaMood')) $('#metaMood').textContent = t.mood.split('/')[0].trim();
    $$('.track').forEach((row) => row.classList.toggle('is-active', row.dataset.track === t.id));
    syncPlayBtn();
  }

  function syncPlayBtn() {
    const p = window.PAudio.playing;
    const btn = $('#playBtn');
    if (btn) {
      btn.textContent = p ? '❚❚' : '▶';
      btn.classList.toggle('is-playing', p);
      btn.setAttribute('aria-label', p ? '暂停' : '播放');
    }
    const lbl = $('#vizLabel');
    if (lbl) lbl.classList.toggle('is-stopped', !p);
    if ($('#vizState')) $('#vizState').textContent = p ? 'LIVE / ' + (D.tracks[window.PAudio.index] || D.tracks[0]).title.toUpperCase() : 'STANDBY';
    const sound = $('#soundToggle');
    if (sound) {
      sound.classList.toggle('is-on', p);
      sound.setAttribute('aria-pressed', String(p));
    }
  }

  function renderTracks() {
    const list = $('#trackList');
    if (!list) return;
    list.innerHTML = D.tracks.map((t, i) => (
      '<li><button class="track" data-track="' + t.id + '" data-index="' + i + '">' +
      '<span class="t-num">' + pad(i + 1) + '</span>' +
      '<span class="t-name"><b>' + esc(t.title) + '</b><span>' + esc(t.sub) + ' · ' + esc(t.desc) + '</span></span>' +
      '<span class="t-bpm">' + t.bpm + ' BPM</span>' +
      '</button></li>'
    )).join('');

    $$('.track', list).forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.index, 10);
        window.PAudio.play(i);
        fmtTrack();
      });
    });
  }

  function bindAudio() {
    if (audioBound) return;
    audioBound = true;
    window.PAudio.subscribe(() => { syncPlayBtn(); fmtTrack(); });

    const play = $('#playBtn');
    if (play) play.addEventListener('click', () => { window.PAudio.toggle(); fmtTrack(); });

    const prev = $('#prevBtn');
    if (prev) prev.addEventListener('click', () => { window.PAudio.prev(); fmtTrack(); });

    const next = $('#nextBtn');
    if (next) next.addEventListener('click', () => { window.PAudio.next(); fmtTrack(); });

    const vol = $('#volRange');
    if (vol) {
      window.PAudio.setVolume(parseInt(vol.value, 10) / 100);
      vol.addEventListener('input', () => window.PAudio.setVolume(parseInt(vol.value, 10) / 100));
    }

    const sound = $('#soundToggle');
    if (sound) {
      sound.addEventListener('click', () => {
        window.PAudio.toggle();
        fmtTrack();
        toast(window.PAudio.playing ? '配乐已开启 · 程序化合成' : '配乐已暂停', 1800);
      });
    }
  }

  const viz = { canvas: null, ctx: null, w: 0, h: 0, dpr: 1, analyser: null, freq: null };

  function vizSetup() {
    if (!viz.canvas) viz.canvas = $('#viz');
    if (!viz.canvas) return false;
    viz.ctx = viz.canvas.getContext('2d');
    const r = viz.canvas.parentElement.getBoundingClientRect();
    viz.dpr = Math.min(window.devicePixelRatio || 1, 2);
    viz.w = Math.max(1, r.width);
    viz.h = Math.max(1, r.height);
    viz.canvas.width = Math.floor(viz.w * viz.dpr);
    viz.canvas.height = Math.floor(viz.h * viz.dpr);
    viz.canvas.style.width = viz.w + 'px';
    viz.canvas.style.height = viz.h + 'px';
    viz.ctx.setTransform(viz.dpr, 0, 0, viz.dpr, 0, 0);
    return true;
  }

  window.addEventListener('resize', () => {
    if (state.route === 'music') vizSetup();
  });

  function vizFrame(t) {
      if (!vizActive) { vizRaf = 0; return; }
      if (!viz.ctx || !viz.w) { if (!vizSetup()) { vizRaf = 0; return; } }
      const c = viz.ctx, w = viz.w, h = viz.h;
      const dark = () => document.body.classList.contains('dark-hour');
      const rgb = () => (dark() ? [182, 243, 79] : [53, 214, 255]);
      if (!viz.analyser) {
        viz.analyser = window.PAudio.analyser;
        if (viz.analyser) viz.freq = new Uint8Array(viz.analyser.frequencyBinCount);
      }
      const analyser = viz.analyser;
      const freq = viz.freq;
      c.clearRect(0, 0, w, h);

      // 背景网格
      c.strokeStyle = 'rgba(' + rgb().join(',') + ',0.07)';
      c.lineWidth = 1;
      for (let x = 0; x < w; x += 44) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      for (let y = 0; y < h; y += 44) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }

      const cx = w / 2, cy = h / 2;
      const R = Math.min(w, h) * 0.34;

      // 外圈刻度环
      c.save();
      c.translate(cx, cy);
      c.rotate(t * 0.00018);
      c.strokeStyle = 'rgba(' + rgb().join(',') + ',0.35)';
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const len = i % 4 === 0 ? 10 : 5;
        c.beginPath();
        c.moveTo(Math.cos(a) * (R + 8), Math.sin(a) * (R + 8));
        c.lineTo(Math.cos(a) * (R + 8 + len), Math.sin(a) * (R + 8 + len));
        c.stroke();
      }
      c.restore();

      // 频谱条（圆形）
      const bars = 64;
      if (freq && analyser) analyser.getByteFrequencyData(freq);
      for (let i = 0; i < bars; i++) {
        let v = 0;
        if (freq) {
          const idx = Math.floor(Math.pow(i / bars, 1.3) * (freq.length * 0.7));
          v = freq[idx] / 255;
        } else {
          v = 0.08 + Math.abs(Math.sin(t * 0.001 + i * 0.3)) * 0.06;
        }
        const a = (i / bars) * Math.PI * 2 - Math.PI / 2;
        const r0 = R;
        const r1 = R + 6 + v * R * 0.9;
        c.beginPath();
        c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        c.strokeStyle = 'rgba(' + rgb().join(',') + ',' + (0.18 + v * 0.82).toFixed(3) + ')';
        c.lineWidth = 2;
        c.stroke();
      }

      // 中央波形
      c.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const prog = x / w;
        const wave = Math.sin(prog * 14 + t * 0.004) * (h * 0.055) + Math.sin(prog * 31 - t * 0.002) * (h * 0.02);
        if (x === 0) c.moveTo(x, cy + wave); else c.lineTo(x, cy + wave);
      }
      c.strokeStyle = 'rgba(' + rgb().join(',') + ',0.55)';
      c.lineWidth = 1.4;
      c.stroke();

      // 中心圆
      c.beginPath();
      c.arc(cx, cy, R * 0.46, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(' + rgb().join(',') + ',0.16)';
      c.stroke();

      c.fillStyle = 'rgba(' + rgb().join(',') + ',0.5)';
      c.font = '9px "Cascadia Mono", monospace';
      c.textAlign = 'center';
      c.fillText(window.PAudio.playing ? 'REALTIME SYNTHESIS' : 'PRESS PLAY', cx, cy + 3);

      if (window.PAudio.playing) {
        c.beginPath();
        c.arc(cx, cy, 2.2, 0, Math.PI * 2);
        c.fillStyle = 'rgba(' + rgb().join(',') + ',0.9)';
        c.fill();
      }

      vizRaf = requestAnimationFrame(vizFrame);
  }

  function startViz() {
    vizActive = true;
    if (!viz.canvas || !viz.w) vizSetup();
    if (!vizRaf) vizRaf = requestAnimationFrame(vizFrame);
  }
  function stopViz() {
    vizActive = false;
    cancelAnimationFrame(vizRaf);
    vizRaf = 0;
  }

  /* ===================================================================== */
  /*  侧栏与弹层                                                            */
  /* ===================================================================== */
  const drawer = $('#drawer');
  const scrim = $('#scrim');
  const modal = $('#modal');

  function openModal() {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!drawer.classList.contains('is-open')) document.body.style.overflow = '';
  }

  function openDrawer(id) {
    const g = gameById[id];
    if (!g) return;
    const fav = state.favorites.indexOf(id) !== -1;
    const cover = (D.GAME_COVER || {})[id];
    const relatedCat = D.games.filter((x) => x.cat === g.cat && x.id !== id).slice(0, 3);
    const chars = D.characters.filter((c) => (g.id === 'p3' && c.game === 'p3') || (g.id === 'p4' && c.game === 'p4') || (g.id === 'p5' && c.game === 'p5'));

    $('#drawerBody').innerHTML =
      '<div class="drawer-hero' + (cover ? ' has-cover' : '') + '" style="--g1:' + g.colors[0] + ';--g2:' + g.colors[1] + ';--acc:' + g.accent + '">' +
      (cover ? '<img class="d-cover" src="' + cover + '" alt="" aria-hidden="true">' : '') +
      '<span class="d-num">' + g.num + '</span>' +
      '<span class="tag">' + catOf(g.cat).label + ' / ' + g.date + '</span>' +
      '<h3>' + esc(g.title) + '</h3>' +
      '<p class="d-en">' + esc(g.jp) + ' — ' + esc(g.en) + '</p>' +
      '</div>' +
      '<div class="drawer-body" style="--acc:' + g.accent + '">' +
      '<div class="d-rows">' +
      '<div><span>发售日 / RELEASE</span><b>' + g.date + '</b></div>' +
      '<div><span>平台 / PLATFORM</span><b>' + esc(g.platforms.join(' / ')) + '</b></div>' +
      '<div><span>舞台 / SETTING</span><b>' + esc(g.setting) + '</b></div>' +
      '<div><span>关键词 / KEYWORD</span><b>' + esc(g.keyword) + '</b></div>' +
      '</div>' +
      '<p class="d-quote">' + esc(g.hook) + '</p>' +
      '<div><div class="d-h">简介 / SYNOPSIS</div><p class="d-p" style="margin-top:10px">' + esc(g.desc) + '</p></div>' +
      '<div><div class="d-h">关键点 / NOTES</div><ul class="d-facts" style="margin-top:10px">' +
      g.facts.map((f) => '<li>' + esc(f) + '</li>').join('') + '</ul></div>' +
      '<div class="d-actions">' +
      '<button class="btn btn--sm" data-fav-drawer="' + g.id + '"><span>' + (fav ? '★ 已收藏' : '☆ 收藏') + '</span></button>' +
      '<a class="btn btn--sm btn--ghost" href="#/timeline" data-drawer-close><span>在年表中查看</span><i>→</i></a>' +
      '</div>' +
      (relatedCat.length ? '<div><div class="d-h">同类型 / MORE</div><div class="d-related" style="margin-top:10px">' +
        relatedCat.map((r) => '<button data-open-game="' + r.id + '">' + esc(r.title) + '</button>').join('') + '</div></div>' : '') +
      (chars.length ? '<div><div class="d-h">相关角色 / CAST</div><div class="d-related" style="margin-top:10px">' +
        chars.slice(0, 8).map((c) => '<button data-jump-char="' + c.id + '">' + esc(c.name) + '</button>').join('') + '</div></div>' : '') +
      '</div>';

    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    scrim.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    $('.drawer-scroll').scrollTop = 0;
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (!modal.classList.contains('is-open')) {
      scrim.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  /* ===================================================================== */
  /*  路由                                                                  */
  /* ===================================================================== */
  const ROUTES = ['home', 'p3', 'p4', 'p5', 'timeline', 'archive', 'arcana', 'quiz', 'music', 'about'];
  const TITLES = {
    home: '女神异闻录 · 介绍网站', p3: 'P3 · 影时间', p4: 'P4 · 电视世界', p5: 'P5 · 印象空间',
    timeline: '年代史', archive: '作品', arcana: '阿尔卡那', quiz: '阿尔卡那测验',
    music: '声音', about: '关于'
  };
  const WORK_ROUTES = { p3: 'p3', p4: 'p4', p5: 'p5' };
  const rendered = {};

  function currentRoute() {
    const h = (location.hash || '').replace(/^#\/?/, '').trim();
    return ROUTES.indexOf(h) !== -1 ? h : 'home';
  }

  function showRoute(route) {
    const prevRoute = state.route;
    if (state.route === 'music' && route !== 'music') stopViz();
    if (drawer.classList.contains('is-open')) closeDrawer();
    if (modal.classList.contains('is-open')) closeModal();

    state.route = route;
    $$('.view').forEach((v) => v.classList.toggle('is-active', v.dataset.view === route));
    $$('#nav a').forEach((a) => a.classList.toggle('is-active', a.dataset.route === route));
    document.title = route === 'home'
      ? '女神异闻录 · PERSONA 介绍网站'
      : TITLES[route] + ' · 女神异闻录';

    // 每个作品页套用对应主题；共享页（年表/作品/塔罗/测验/声音/关于）沿用当前作品主题
    if (WORK_ROUTES[route]) {
      setWork(route);
    } else if (route === 'home') {
      setWork('p3', true); // 落地页回到默认 P3 蓝调，且不保留异世界态
    }

    if (route === 'p3' || route === 'p4' || route === 'p5') { renderCast(route); renderPersonas(route); renderBadges(route); renderWorkExtra(route); }
    if (route === 'timeline' && !rendered.timeline) { renderTimeline(); rendered.timeline = true; }
    if (route === 'archive') renderArchive();
    if (route === 'arcana' && !rendered.arcana) { renderArcana(); rendered.arcana = true; }
    if (route === 'quiz' && !rendered.quiz) { renderQuizIntro(); rendered.quiz = true; }
    if (route === 'music') { renderTracks(); bindAudio(); fmtTrack(); startViz(); }

    window.scrollTo(0, 0);
    requestAnimationFrame(() => { revealScan(); if (route === 'music') startViz(); });
    // 术语悬浮解释：对当前激活视图的文本做一次首次出现标注
    const activeView = $('.view.is-active');
    if (activeView) annotateTerms(activeView);

    // 每次切换页面播放按作品风格重制的转场
    if (prevRoute && prevRoute !== route) playPageCutin(route);
  }

  /* ---- 作品主题 + 双空间 ---- */
  const SPACE_CLASS = { p3: 'dark-hour', p4: 'tv-space', p5: 'meta-space' };
  const SPACE_LABEL = {
    p3: { on: '影时间中', off: '影时间' },
    p4: { on: '电视空间', off: '电视空间' },
    p5: { on: '印象空间', off: '印象空间' }
  };

  function setWork(work, resetSpace) {
    state.work = work;
    document.body.setAttribute('data-work', work);
    // 清掉其它作品的异世界类
    Object.keys(SPACE_CLASS).forEach((w) => {
      if (w !== work) document.body.classList.remove(SPACE_CLASS[w]);
    });
    if (resetSpace) {
      Object.keys(SPACE_CLASS).forEach((w) => document.body.classList.remove(SPACE_CLASS[w]));
      state.spaceOn = false;
    }
    syncSpaceUI();
  }

  function isSpaceOn() {
    const cls = SPACE_CLASS[state.work] || 'dark-hour';
    return document.body.classList.contains(cls);
  }

  function applySpace(on, silent) {
    const work = state.work || 'p3';
    const cls = SPACE_CLASS[work] || 'dark-hour';
    document.body.classList.toggle(cls, !!on);
    state.spaceOn = !!on;
    if (work === 'p3') state.darkHour = !!on;
    syncSpaceUI();
    if (!silent) {
      try { window.PAudio.sfx('darkhour'); } catch (e) {}
      const msg = {
        p3: on ? '影时间 · 世界换了一套颜色' : '已回到日常 · 蓝色',
        p4: on ? '电视空间 · 走进那台雨夜的电视' : '已回到稻羽市的日常',
        p5: on ? '印象空间 · 猩红吞没了街道' : '已回到东京的日常'
      }[work];
      toast(msg);
    }
    if (work === 'p3' && fx) fx.tint = on ? 1 : 0;
  }

  function toggleSpace() { applySpace(!isSpaceOn()); }

  function syncSpaceUI() {
    const on = isSpaceOn();
    const work = state.work || 'p3';
    const dh = $('#dhToggle');
    if (dh) dh.setAttribute('aria-pressed', String(on));
    const lbl = $('#dhLabel');
    if (lbl) lbl.textContent = on ? SPACE_LABEL[work].on : SPACE_LABEL[work].off;
    const badge = $('#clockBadge');
    if (badge) badge.textContent = (work === 'p3' && on) ? 'DARK HOUR / 24:00' : 'DARK HOUR / 影時間';
    // 作品页内的空间切换按钮高亮
    $$('[data-space-switch] button').forEach((b) => {
      const spaceOn = b.dataset.space !== 'normal';
      b.classList.toggle('is-active', spaceOn === on);
    });
  }

  function onHashChange() {
    showRoute(currentRoute());
  }

  /* ===================================================================== */
  /*  事件绑定                                                              */
  /* ===================================================================== */
  function bindEvents() {
    $('#dhToggle').addEventListener('click', toggleDarkHour);
    if ($('#heroDh')) $('#heroDh').addEventListener('click', toggleDarkHour);

    // 年表筛选
    $('#tlChips').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cat]');
      if (!b) return;
      state.tlCat = b.dataset.cat;
      renderTimeline();
    });

    // 年表模式
    $$('.tl-toggle button').forEach((b) => {
      b.addEventListener('click', () => {
        $$('.tl-toggle button').forEach((x) => x.classList.toggle('is-active', x === b));
        state.tlMode = b.dataset.mode;
        renderTimeline();
      });
    });

    // 年表点击
    $('#tlList').addEventListener('click', (e) => {
      const body = e.target.closest('.tl-body');
      if (!body) return;
      if (body.dataset.game) openDrawer(body.dataset.game);
      else if (body.dataset.gameTitle) {
        const g = D.games.find((x) => x.title === body.dataset.gameTitle);
        if (g) openDrawer(g.id);
      }
    });
    $('#tlList').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const body = e.target.closest('.tl-body');
      if (!body) return;
      e.preventDefault();
      body.click();
    });

    // 档案筛选
    $('#arcChips').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cat]');
      if (!b) return;
      state.arcCat = b.dataset.cat;
      renderArchive();
    });
    $('#archiveSearch').addEventListener('input', (e) => {
      state.arcQuery = e.target.value;
      renderArchive();
    });
    $('#arcSort').addEventListener('change', (e) => {
      state.arcSort = e.target.value;
      renderArchive();
    });
    $('#favFilter').addEventListener('click', () => {
      state.favOnly = !state.favOnly;
      $('#favFilter').setAttribute('aria-pressed', String(state.favOnly));
      renderArchive();
    });

    // 档案卡片交互
    $('#gameGrid').addEventListener('click', (e) => {
      const fav = e.target.closest('[data-fav]');
      if (fav) { e.stopPropagation(); toggleFav(fav.dataset.fav); return; }
      const card = e.target.closest('[data-game]');
      if (card) openDrawer(card.dataset.game);
    });
    $('#gameGrid').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-game]');
      if (!card || e.target.closest('[data-fav]')) return;
      e.preventDefault();
      openDrawer(card.dataset.game);
    });

    // 角色（事件委托，覆盖三作各自页面的角色网格）
    document.addEventListener('click', (e) => {
      const card = e.target.closest('[data-char]');
      if (!card) return;
      // 仅在作品页内的角色网格里响应
      if (!card.closest('[data-cast]')) return;
      card.classList.toggle('is-flipped');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-char]');
      if (!card || !card.closest('[data-cast]')) return;
      e.preventDefault();
      card.classList.toggle('is-flipped');
    });

    // 双空间切换：作品页内按钮 + 顶部按钮
    document.addEventListener('click', (e) => {
      const sw = e.target.closest('[data-space-switch] button');
      if (sw) { applySpace(sw.dataset.space !== 'normal'); return; }
      if (e.target.closest('[data-toggle-space]')) { toggleSpace(); return; }
      const scroll = e.target.closest('[data-scrollto]');
      if (scroll) {
        e.preventDefault();
        const t = document.getElementById(scroll.dataset.scrollto);
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // 面具筛选：按获取方式
    document.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-pfilter] [data-pk]');
      if (!chip) return;
      const box = chip.closest('[data-pfilter]');
      const work = box.dataset.pfilter;
      personaState[work] = chip.dataset.pk;
      renderPersonas(work);
    });

    // 面具详情：点击卡片打开弹层
    document.addEventListener('click', (e) => {
      if (e.target.closest('#openGlossary')) { openGlossary(); return; }
      // 术语点击（触屏无悬停）：打开词典锚
      if (e.target.closest('.term')) { openGlossary(); return; }
      // 入坑测验
      const opt = e.target.closest('[data-sopt]');
      if (opt) {
        const i = parseInt(opt.dataset.sopt, 10);
        const q = D.STARTER_QUIZ[starterState.step];
        const a = q.options[i].a;
        Object.keys(a).forEach((k) => { starterState.scores[k] += a[k]; });
        starterState.step++;
        if (starterState.step >= D.STARTER_QUIZ.length) starterState.done = true;
        renderStarter();
        return;
      }
      if (e.target.closest('#starterRestart')) {
        starterState.step = 0; starterState.done = false;
        starterState.scores = { p3: 0, p4: 0, p5: 0 };
        renderStarter(); return;
      }
      if (e.target.closest('#starterAgain')) {
        starterState.step = 0; starterState.done = false;
        starterState.scores = { p3: 0, p4: 0, p5: 0 };
        renderStarter(); return;
      }
      const card = e.target.closest('[data-personas] [data-persona]');
      if (!card) return;
      openPersonaModal(card.dataset.persona);
      try { window.PAudio.sfx('flip'); } catch (err) {}
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-personas] [data-persona]');
      if (!card) return;
      e.preventDefault();
      openPersonaModal(card.dataset.persona);
    });

    // 塔罗
    $('#arcanaGrid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-arc]');
      if (!card) return;
      const a = arcById[card.dataset.arc];
      if (!a) return;
      if (card.classList.contains('is-flipped')) { openArcModal(a); return; }
      card.classList.add('is-flipped');
      try { window.PAudio.sfx('flip'); } catch (err) {}
    });
    $('#arcanaGrid').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-arc]');
      if (!card) return;
      e.preventDefault();
      card.click();
    });
    $('#arcDrawBtn').addEventListener('click', drawArcana);

    // 侧栏 / 弹层
    $('#drawerClose').addEventListener('click', closeDrawer);
    scrim.addEventListener('click', closeDrawer);
    $('#drawerBody').addEventListener('click', (e) => {
      if (e.target.closest('[data-drawer-close]')) closeDrawer();
      const fav = e.target.closest('[data-fav-drawer]');
      if (fav) { toggleFav(fav.dataset.favDrawer); openDrawer(fav.dataset.favDrawer); return; }
      const open = e.target.closest('[data-open-game]');
      if (open) { openDrawer(open.dataset.openGame); return; }
      const jump = e.target.closest('[data-jump-char]');
      if (jump && jump.dataset.jumpChar) {
        closeDrawer();
        location.hash = '#/characters';
        state.charGame = 'all';
        setTimeout(() => {
          renderCharacters();
          const card = $('[data-char="' + jump.dataset.jumpChar + '"]');
          if (card) {
            card.classList.add('is-flipped');
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 260);
      }
    });
    $('#modal').addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-modal-close]')) closeModal();
    });
    $('#modalBox').addEventListener('click', (e) => {
      const jump = e.target.closest('[data-jump-char]');
      if (jump && jump.dataset.jumpChar) {
        closeModal();
        location.hash = '#/characters';
        state.charGame = 'all';
        setTimeout(() => {
          renderCharacters();
          const card = $('[data-char="' + jump.dataset.jumpChar + '"]');
          if (card) {
            card.classList.add('is-flipped');
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 260);
      }
    });

    // 首页轨道
    const rail = $('#mainlineRail');
    if (rail) {
      rail.addEventListener('click', (e) => {
        const card = e.target.closest('[data-game]');
        if (card) openDrawer(card.dataset.game);
      });
      rail.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const card = e.target.closest('[data-game]');
        if (!card) return;
        e.preventDefault();
        openDrawer(card.dataset.game);
      });
    }
    const scrollRail = (dir) => {
      if (rail) rail.scrollBy({ left: dir * 320, behavior: 'smooth' });
    };
    if ($('#railPrev')) $('#railPrev').addEventListener('click', () => scrollRail(-1));
    if ($('#railNext')) $('#railNext').addEventListener('click', () => scrollRail(1));

    // 键盘
    document.addEventListener('keydown', (e) => {
      if (cutin.playing) { e.preventDefault(); endCutin(); return; }
      const tag = (e.target.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select';
      if (e.key === 'Escape') {
        if (modal.classList.contains('is-open')) closeModal();
        else if (drawer.classList.contains('is-open')) closeDrawer();
        return;
      }
      if (typing) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const k = e.key.toLowerCase();
      if (k === 'd') { toggleDarkHour(); }
      else if (k === 'm') { window.PAudio.toggle(); fmtTrack(); }
      else if (k === '/') {
        e.preventDefault();
        if (state.route !== 'archive') location.hash = '#/archive';
        setTimeout(() => { const s = $('#archiveSearch'); if (s) s.focus(); }, 120);
      } else if (/^[1-7]$/.test(k)) {
        const map = ['home', 'p3', 'p4', 'p5', 'archive', 'arcana', 'quiz'];
        location.hash = '#/' + map[parseInt(k, 10) - 1];
      }
    });

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('resize', () => { if (state.route === 'music') startViz(); });
  }

  /* ===================================================================== */
  /*  启动                                                                  */
  /* ===================================================================== */
  function init() {
    runBoot();
    buildClockTicks();
    updateClock();
    setInterval(updateClock, 1000);

    // 初始作品主题 = P3；恢复影时间（P3 的异世界态）记忆
    setWork('p3');
    const wantDH = store.get('darkhour', false);
    applyDarkHour(wantDH, true);
    if (wantDH) document.body.classList.add('dark-hour');

    // 支持 ?dh=1 / ?dh=0 直接分享影时间主题
    try {
      const p = new URLSearchParams(location.search).get('dh');
      if (p === '1') { document.body.classList.add('dark-hour'); state.spaceOn = true; }
      else if (p === '0') { document.body.classList.remove('dark-hour'); state.spaceOn = false; }
    } catch (e) {}

    renderHome();
    initReveal();
    fxStart();
    initButterflies();
    bindEvents();

    state.route = '';
    showRoute(currentRoute());

    // 预热：给首屏 hero 的时钟一点呼吸
    setTimeout(() => {
      const badge = $('#clockBadge');
      if (badge) badge.style.transition = 'opacity .6s';
    }, 1000);

    console.log('%c女神异闻录 · PERSONA P3/P4/P5', 'color:#35d6ff;font-weight:bold');
    console.log('快捷键：D 切换空间 · M 音乐 · / 搜索 · 1-7 切页');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
