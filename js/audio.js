/* =========================================================================
   audio.js — Web Audio 实时合成引擎
   -------------------------------------------------------------------------
   站内四首曲子不是音频文件，而是用振荡器 + 噪声实时"演奏"出来的原创片段。
   风格参考：酸性爵士 / 都市流行 / 环境音，全部为本站原创，不含官方旋律。
   ========================================================================= */
window.PAudio = (function () {
  'use strict';

  let ctx = null;
  let master, comp, analyser, revSend, delaySend, dist;
  let playing = false;
  let timer = null;
  let step = 0;
  let nextTime = 0;
  let trackIndex = 0;
  let volume = 0.72;
  let changeCb = null;
  let noiseBuf = null;

  const N = (window.PDATA && window.PDATA.tracks) || [];
  const state = { ready: false, playing: false, index: 0 };

  /* --------------------------------------------------------------- 工具 */
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function now() { return ctx ? ctx.currentTime : 0; }

  function makeNoise() {
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    noiseBuf = buf;
    return buf;
  }

  function makeIR(seconds, decay) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buf;
  }

  function makeDistCurve(amount) {
    const n = 1024, curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = Math.tanh(x * amount);
    }
    return curve;
  }

  /* ------------------------------------------------------------- 初始化 */
  function init() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();

    master = ctx.createGain();
    master.gain.value = 0.0001;

    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 22;
    comp.ratio.value = 5;
    comp.attack.value = 0.004;
    comp.release.value = 0.24;

    analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.78;

    master.connect(comp);
    comp.connect(ctx.destination);
    comp.connect(analyser);

    // 混响
    revSend = ctx.createGain();
    revSend.gain.value = 0.9;
    const conv = ctx.createConvolver();
    conv.buffer = makeIR(2.4, 2.8);
    const revOut = ctx.createGain();
    revOut.gain.value = 0.5;
    revSend.connect(conv);
    conv.connect(revOut);
    revOut.connect(master);

    // 延迟
    delaySend = ctx.createGain();
    delaySend.gain.value = 0.35;
    const dl = ctx.createDelay(1.5);
    dl.delayTime.value = 0.34;
    const fb = ctx.createGain();
    fb.gain.value = 0.3;
    const dlf = ctx.createBiquadFilter();
    dlf.type = 'lowpass';
    dlf.frequency.value = 2600;
    const dlOut = ctx.createGain();
    dlOut.gain.value = 0.5;
    delaySend.connect(dl);
    dl.connect(dlf);
    dlf.connect(fb);
    fb.connect(dl);
    dlf.connect(dlOut);
    dlOut.connect(master);

    // 失真（只给最后一首的 lead 用）
    dist = ctx.createWaveShaper();
    dist.curve = makeDistCurve(4);
    dist.oversample = '2x';
    dist.connect(master);

    makeNoise();
    state.ready = true;
    return ctx;
  }

  /* --------------------------------------------------------------- 发声 */
  function send(node, revAmt, dlyAmt) {
    if (revAmt > 0) {
      const g = ctx.createGain();
      g.gain.value = revAmt;
      node.connect(g); g.connect(revSend);
    }
    if (dlyAmt > 0) {
      const g = ctx.createGain();
      g.gain.value = dlyAmt;
      node.connect(g); g.connect(delaySend);
    }
  }

  function tone(o) {
    const t = o.t, dur = Math.max(0.03, o.dur || 0.2);
    const osc = ctx.createOscillator();
    osc.type = o.type || 'sawtooth';
    osc.frequency.setValueAtTime(o.freq, t);
    if (o.slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.slideTo), t + dur);
    if (o.detune) osc.detune.value = o.detune;

    const filt = ctx.createBiquadFilter();
    filt.type = o.filterType || 'lowpass';
    filt.frequency.setValueAtTime(o.cutoff || 1800, t);
    filt.frequency.exponentialRampToValueAtTime(Math.max(90, o.cutoffEnd || (o.cutoff || 1800) * 0.4), t + dur);
    filt.Q.value = o.q == null ? 1 : o.q;

    const g = ctx.createGain();
    const peak = o.gain == null ? 0.1 : o.gain;
    const atk = o.attack == null ? 0.006 : o.attack;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + (o.release || 0.14));

    osc.connect(filt);
    filt.connect(g);
    if (o.dest) g.connect(o.dest); else g.connect(master);
    send(g, o.rev || 0, o.dly || 0);

    osc.start(t);
    osc.stop(t + dur + (o.release || 0.14) + 0.06);
  }

  function noiseHit(o) {
    const t = o.t, dur = o.dur || 0.12;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = o.filterType || 'highpass';
    filt.frequency.setValueAtTime(o.cutoff || 6000, t);
    if (o.cutoffEnd) filt.frequency.exponentialRampToValueAtTime(o.cutoffEnd, t + dur);
    filt.Q.value = o.q == null ? 0.9 : o.q;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.gain == null ? 0.18 : o.gain, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    src.connect(filt); filt.connect(g); g.connect(master);
    send(g, o.rev || 0, 0);
    src.start(t, Math.random() * 1.2);
    src.stop(t + dur + 0.05);
  }

  const inst = {
    kick(t, gain) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(155, t);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.16);
      const g = ctx.createGain();
      g.gain.setValueAtTime(gain == null ? 0.55 : gain, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + 0.4);
      noiseHit({ t, dur: 0.02, cutoff: 2400, filterType: 'bandpass', gain: 0.06 });
    },
    snare(t) {
      noiseHit({ t, dur: 0.16, cutoff: 1900, filterType: 'bandpass', q: 0.8, gain: 0.2, rev: 0.16 });
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(190, t);
      o.frequency.exponentialRampToValueAtTime(140, t + 0.1);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + 0.16);
    },
    hat(t, open) {
      noiseHit({ t, dur: open ? 0.3 : 0.045, cutoff: 8200, filterType: 'highpass', gain: open ? 0.1 : 0.055, rev: 0.05 });
    },
    shaker(t) {
      noiseHit({ t, dur: 0.055, cutoff: 5200, filterType: 'bandpass', q: 1.6, gain: 0.035 });
    },
    bass(t, midi, dur, gain) {
      const f = mtof(midi);
      tone({ t, freq: f, type: 'sawtooth', dur, gain: gain == null ? 0.2 : gain, cutoff: 620, cutoffEnd: 180, q: 3, attack: 0.008, release: 0.1 });
      tone({ t, freq: f / 2, type: 'sine', dur, gain: 0.14, cutoff: 300, cutoffEnd: 120, attack: 0.01, release: 0.1 });
    },
    pad(t, midis, dur, gain, cutoff) {
      midis.forEach((m, i) => {
        [-7, 0, 7].forEach((d) => {
          const o = ctx.createOscillator();
          o.type = 'sawtooth';
          o.frequency.value = mtof(m);
          o.detune.value = d + (i % 2 ? 2 : -2);
          const filt = ctx.createBiquadFilter();
          filt.type = 'lowpass';
          filt.frequency.setValueAtTime(cutoff || 900, t);
          filt.frequency.linearRampToValueAtTime((cutoff || 900) * 1.25, t + dur * 0.6);
          filt.frequency.linearRampToValueAtTime((cutoff || 900) * 0.7, t + dur);
          filt.Q.value = 0.6;
          const g = ctx.createGain();
          const peak = (gain || 0.028) / 3;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(peak, t + dur * 0.28);
          g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.2);
          o.connect(filt); filt.connect(g); g.connect(master);
          send(g, 0.45, 0);
          o.start(t); o.stop(t + dur + 0.3);
        });
      });
    },
    stab(t, midis, dur, gain) {
      midis.forEach((m) => {
        tone({ t, freq: mtof(m), type: 'triangle', dur, gain: gain || 0.05, cutoff: 3200, cutoffEnd: 900, attack: 0.004, release: 0.2, rev: 0.25, dly: 0.06 });
        tone({ t, freq: mtof(m + 12), type: 'sine', dur: dur * 0.6, gain: 0.02, cutoff: 5000, cutoffEnd: 2000, attack: 0.003, release: 0.15 });
      });
    },
    bell(t, midi, dur, gain) {
      tone({ t, freq: mtof(midi), type: 'sine', dur, gain: gain || 0.075, cutoff: 6000, cutoffEnd: 2600, attack: 0.003, release: 0.5, rev: 0.6 });
      tone({ t, freq: mtof(midi + 12), type: 'sine', dur: dur * 0.8, gain: 0.025, cutoff: 7000, cutoffEnd: 3000, attack: 0.002, release: 0.4, rev: 0.5 });
    },
    lead(t, midi, dur, gain, useDist) {
      const src = ctx.createOscillator();
      src.type = 'sawtooth';
      src.frequency.setValueAtTime(mtof(midi), t);
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(2600, t);
      filt.frequency.exponentialRampToValueAtTime(1100, t + dur);
      filt.Q.value = 2;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain || 0.05, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.1);
      src.connect(filt); filt.connect(g);
      g.connect(useDist ? dist : master);
      send(g, 0.22, 0.2);
      src.start(t); src.stop(t + dur + 0.16);
    }
  };

  /* --------------------------------------------------------- 编曲定义 */
  const PROG = {
    /* 影时间：小调、走路贝斯、16 分琶音 */
    darkhour: {
      bpm: 128, swing: 0.0, bars: 4,
      chords: [[57, 60, 64, 67], [53, 57, 60, 64], [50, 53, 57, 60], [52, 56, 59, 62]],
      roots: [33, 29, 26, 28],
      step(i, t, bar, pos) {
        const ch = this.chords[bar];
        const root = this.roots[bar];
        if (pos === 0) inst.pad(t, ch, (60 / this.bpm) * 4, 0.026, 820);
        // bass：八分音符 + 偶尔高八度
        if (pos % 2 === 0) {
          const oct = (pos === 6 || pos === 14) ? 12 : 0;
          inst.bass(t, root + oct, 0.16, 0.19);
        }
        // drums
        if (pos === 0 || pos === 8 || pos === 11) inst.kick(t);
        if (pos === 4 || pos === 12) inst.snare(t);
        if (pos % 2 === 1) inst.hat(t, pos === 7 || pos === 15);
        // 琶音
        if (i % 2 === 0) {
          const idx = (Math.floor(i / 2) % 4);
          const up = (Math.floor(i / 8) % 2) ? 3 - idx : idx;
          inst.bell(t, ch[up] + 24, 0.22, 0.028);
        }
        // 稀疏 lead
        if (bar === 3 && (pos === 0 || pos === 6)) inst.lead(t, ch[pos === 0 ? 2 : 3] + 12, 0.4, 0.045);
      }
    },

    /* 放学后：大调、swing、城市流行 */
    afterschool: {
      bpm: 116, swing: 0.16, bars: 4,
      chords: [[60, 64, 67, 71], [57, 60, 64, 67], [50, 53, 57, 60], [55, 59, 62, 65]],
      roots: [36, 33, 38, 31],
      step(i, t, bar, pos) {
        const ch = this.chords[bar];
        const root = this.roots[bar];
        if (pos === 0) inst.pad(t, ch, (60 / this.bpm) * 4, 0.018, 1100);
        // walking bass
        if (pos % 2 === 0) {
          const walk = [0, 7, 0, 5][(pos / 2) % 4];
          inst.bass(t, root + walk, 0.24, 0.16);
        }
        if (pos === 0 || pos === 10) inst.kick(t);
        if (pos === 4 || pos === 12) inst.snare(t);
        if (pos % 2 === 0) inst.hat(t, pos === 6 || pos === 14);
        else if (pos % 4 === 1) inst.shaker(t);
        // 反拍和弦
        if (pos === 2 || pos === 6 || pos === 10 || pos === 14) inst.stab(t, ch, 0.1, 0.042);
        // 轻旋律
        if ((bar === 0 && pos === 12) || (bar === 1 && pos === 8) || (bar === 2 && pos === 14) || (bar === 3 && pos === 6)) {
          inst.lead(t, ch[1] + 12, 0.3, 0.032);
        }
      }
    },

    /* 天鹅绒房间：慢、钟琴、无鼓 */
    velvet: {
      bpm: 82, swing: 0.0, bars: 4,
      chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]],
      roots: [29, 28, 26, 24],
      step(i, t, bar, pos) {
        const ch = this.chords[bar];
        if (pos === 0) {
          inst.pad(t, ch, (60 / this.bpm) * 4, 0.02, 700);
          inst.bass(t, this.roots[bar], 1.2, 0.11);
        }
        // 8 分音符钟琴
        if (pos % 2 === 0) {
          const n = ch[(Math.floor(pos / 2) % 4)] + 24;
          inst.bell(t, n, 0.5, 0.045);
        }
        // 每两小节加一个高音
        if (bar % 2 === 1 && pos === 12) inst.bell(t, ch[3] + 36, 0.7, 0.02);
      }
    },

    /* 最终战：快、失真 */
    lastshadow: {
      bpm: 168, swing: 0.0, bars: 4,
      chords: [[50, 53, 57, 62], [46, 50, 53, 58], [43, 46, 50, 55], [45, 49, 52, 57]],
      roots: [38, 34, 31, 33],
      step(i, t, bar, pos) {
        const ch = this.chords[bar];
        const root = this.roots[bar];
        if (pos === 0) inst.pad(t, ch, (60 / this.bpm) * 4, 0.024, 1200);
        // 16 分驱动贝斯
        if (pos % 2 === 0 || pos === 7) inst.bass(t, root, 0.1, 0.15);
        if (pos === 3 || pos === 11) inst.bass(t, root + 12, 0.08, 0.1);
        if (pos === 0 || pos === 6 || pos === 10) inst.kick(t, 0.5);
        if (pos === 4 || pos === 12) inst.snare(t);
        if (pos % 2 === 1) inst.hat(t, pos === 15);
        if (pos % 2 === 0) {
          const up = [0, 1, 2, 3][(pos / 2) % 4];
          inst.lead(t, ch[up] + 12, 0.1, 0.03, true);
        }
        if (bar === 3 && pos === 14) inst.lead(t, ch[0] + 24, 0.3, 0.05, true);
      }
    }
  };

  /* ------------------------------------------------------------- 调度器 */
  function stepDur() {
    const p = PROG[N[trackIndex] && N[trackIndex].program] || PROG.darkhour;
    return 60 / p.bpm / 4;
  }

  function schedule() {
    const p = PROG[N[trackIndex] && N[trackIndex].program] || PROG.darkhour;
    const sd = 60 / p.bpm / 4;
    const horizon = now() + 0.14;

    // 长时间未调度（切到后台）时，避免一次性补齐
    if (nextTime < now() - 0.25) nextTime = now() + 0.05;

    while (nextTime < horizon) {
      const bar = Math.floor(step / 16) % p.bars;
      const pos = step % 16;
      const swing = p.swing && pos % 4 === 2 ? sd * p.swing : 0;
      try {
        p.step(step, nextTime + swing, bar, pos);
      } catch (e) {
        /* 单步失败不影响整体 */
      }
      nextTime += sd;
      step = (step + 1) % (p.bars * 16);
    }
  }

  function startClock() {
    if (timer) clearInterval(timer);
    timer = setInterval(schedule, 26);
    schedule();
  }

  /* ----------------------------------------------------------- 公共 API */
  function emit() {
    state.playing = playing;
    state.index = trackIndex;
    if (changeCb) changeCb({ playing, index: trackIndex });
  }

  function fade(to, t) {
    if (!master) return;
    const g = master.gain;
    const time = t || 0.25;
    g.cancelScheduledValues(now());
    g.setValueAtTime(Math.max(g.value, 0.0001), now());
    g.exponentialRampToValueAtTime(Math.max(to, 0.0001), now() + time);
  }

  function play(index) {
    if (!init()) return;
    if (ctx.state === 'suspended') ctx.resume();
    if (typeof index === 'number' && index !== trackIndex) {
      trackIndex = (index + N.length) % N.length;
      step = 0;
    }
    const p = PROG[N[trackIndex] && N[trackIndex].program] || PROG.darkhour;
    playing = true;
    step = 0;
    nextTime = now() + 0.06;
    fade(Math.pow(volume, 1.6) * 0.95, 0.35);
    startClock();
    emit();
  }

  function pause() {
    if (!ctx) return;
    playing = false;
    if (timer) { clearInterval(timer); timer = null; }
    fade(0.0001, 0.12);
    emit();
    setTimeout(() => {
      if (!playing && ctx && ctx.state === 'running') ctx.suspend();
    }, 180);
  }

  function toggle(index) {
    if (playing) pause();
    else play(typeof index === 'number' ? index : trackIndex);
  }

  function next() {
    const i = (trackIndex + 1) % N.length;
    const wasPlaying = playing;
    trackIndex = i;
    step = 0;
    if (wasPlaying) play(i);
    else emit();
  }

  function prev() {
    const i = (trackIndex - 1 + N.length) % N.length;
    const wasPlaying = playing;
    trackIndex = i;
    step = 0;
    if (wasPlaying) play(i);
    else emit();
  }

  function setVolume(v) {
    volume = Math.max(0, Math.min(1, v));
    if (master && playing) fade(Math.pow(volume, 1.6) * 0.95, 0.08);
  }

  function sfx(kind) {
    if (!init()) return;
    if (ctx.state === 'suspended') ctx.resume();
    const t = now() + 0.01;
    if (kind === 'darkhour') {
      noiseHit({ t, dur: 0.7, cutoff: 300, cutoffEnd: 5200, filterType: 'bandpass', q: 1.2, gain: 0.16, rev: 0.5 });
      tone({ t, freq: 320, slideTo: 48, type: 'sawtooth', dur: 0.8, gain: 0.12, cutoff: 2400, cutoffEnd: 200, rev: 0.4 });
      tone({ t: t + 0.1, freq: 1200, slideTo: 300, type: 'sine', dur: 0.6, gain: 0.05, rev: 0.6 });
    } else if (kind === 'archive') {
      // 作品档案过场：扫气 + 低频冲击 + 高频金属点
      noiseHit({ t, dur: 0.55, cutoff: 350, cutoffEnd: 6200, filterType: 'bandpass', q: 0.9, gain: 0.16, rev: 0.55 });
      tone({ t, freq: 130, slideTo: 42, type: 'sawtooth', dur: 0.6, gain: 0.13, cutoff: 1800, cutoffEnd: 120, rev: 0.35 });
      tone({ t: t + 0.04, freq: 1800, slideTo: 1100, type: 'sine', dur: 0.28, gain: 0.05, rev: 0.6 });
      inst.bell(t + 0.18, 88, 0.25, 0.03);
    } else if (kind === 'select') {
      inst.bell(t, 84, 0.12, 0.03);
    } else if (kind === 'flip') {
      noiseHit({ t, dur: 0.06, cutoff: 3000, filterType: 'bandpass', gain: 0.05 });
      inst.bell(t, 76, 0.1, 0.025);
    }
  }

  function subscribe(cb) { changeCb = cb; }

  return {
    init, play, pause, toggle, next, prev, setVolume, sfx, subscribe,
    get playing() { return playing; },
    get index() { return trackIndex; },
    get analyser() { return analyser; },
    get ctx() { return ctx; },
    get tracks() { return N; }
  };
})();
