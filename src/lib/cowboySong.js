/*
  Canción vaquera original generada con Web Audio (no usa archivos de audio).
  Banjo, violín, bajo "bum-chick", trote de caballito, chasquido de lazo y campanitas.

  Uso:
    const song = createCowboySong();
    song.play();   // llamar siempre desde un toque/clic del usuario
    song.pause();
*/
export function createCowboySong() {
  let ac = null, master = null, bus = null, sil = null;
  let started = false, nextT = 0, barIdx = 0, timer = 0;
  const ks = new Map();

  function initAudio() {
    if (ac) return;
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain();
      master.gain.value = 1;
      const comp = ac.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      master.connect(comp).connect(ac.destination);
    } catch (e) {
      ac = null;
    }
  }

  function noise(dur) {
    const b = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource();
    s.buffer = b;
    return s;
  }

  /* En iPhone, un audio silencioso hace que la música suene aunque el teléfono esté en modo silencio */
  function silentWav() {
    const n = 4000, b = new ArrayBuffer(44 + n), v = new DataView(b);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
    w(36, 'data'); v.setUint32(40, n, true);
    for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
    return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
  }

  function unlock() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    initAudio();
    if (!ac) return;
    try {
      if (!sil) { sil = new Audio(silentWav()); sil.loop = true; }
      const pr = sil.play();
      if (pr) pr.catch(() => {});
    } catch (e) {}
    try {
      const b = ac.createBuffer(1, 1, 22050), s = ac.createBufferSource();
      s.buffer = b; s.connect(ac.destination); s.start(0);
    } catch (e) {}
    if (ac.state !== 'running') ac.resume().catch(() => {});
  }

  /* ---- Partitura ---- */
  const hz = (s) => {
    const m = s.match(/^([A-G])(#?)(\d)$/);
    const k = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 }[m[1]] + (m[2] ? 1 : 0) + (m[3] - 4) * 12;
    return 440 * 2 ** (k / 12);
  };
  const E8 = 60 / 132 / 2;

  /* Parte A: el violín canta la melodía (nota:duración en octavos) y el banjo hace arpegios */
  const partA = [
    ['D', 'A4:1 D5:1 F#5:2 E5:1 D5:1 F#5:2'], ['D', 'A5:3 F#5:1 D5:2 A4:2'],
    ['G', 'B4:1 D5:1 G5:2 F#5:1 E5:1 D5:2'], ['D', 'F#5:2 A5:2 F#5:4'],
    ['D', 'A4:1 D5:1 F#5:2 E5:1 D5:1 F#5:2'], ['G', 'G5:2 B5:2 A5:1 G5:1 F#5:2'],
    ['A', 'E5:2 A5:2 G5:1 F#5:1 E5:2'], ['D', 'D5:6 .:2'],
  ];
  /* Parte B: el banjo lleva la melodía y el violín sostiene notas largas */
  const partB = [
    ['G', 'G5 F#5 G5 B5 D6 B5 G5 B5', 'B4'], ['G', 'A5 G5 F#5 G5 B5 . G5 .', 'D5'],
    ['D', 'F#5 E5 D5 F#5 A5 F#5 D5 F#5', 'A4'], ['D', 'E5 D5 C#5 D5 F#5 . D5 .', 'F#4'],
    ['A', 'C#5 E5 A5 E5 C#5 E5 A5 C#6', 'C#5'], ['A', 'B5 A5 G5 F#5 E5 . A4 .', 'E5'],
    ['D', 'D5 F#5 A5 D6 A5 F#5 E5 C#5', 'F#5'], ['D', 'D5 . A4 . D5 . . .', 'D5'],
  ];
  const chord = { D: ['D4', 'F#4', 'A4', 'D5'], G: ['G3', 'B3', 'D4', 'G4'], A: ['A3', 'C#4', 'E4', 'A4'] };
  const bassN = { D: ['D2', 'A2'], G: ['G2', 'D2'], A: ['A2', 'E2'] };
  const roll = [0, 1, 2, 3, 1, 2, 3, 2];

  /* ---- Instrumentos ---- */
  function banjoBuf(f) {
    const key = Math.round(f);
    if (ks.has(key)) return ks.get(key);
    const sr = ac.sampleRate, N = Math.max(2, Math.round(sr / f)), len = Math.floor(sr * 0.9);
    const b = ac.createBuffer(1, len, sr), y = b.getChannelData(0);
    for (let i = 0; i < N; i++) y[i] = Math.random() * 2 - 1;
    y[N] = 0.993 * y[0];
    for (let i = N + 1; i < len; i++) y[i] = 0.993 * 0.5 * (y[i - N] + y[i - N - 1]);
    ks.set(key, b);
    return b;
  }
  function banjo(f, t, vol) {
    const s = ac.createBufferSource(), g = ac.createGain(), hp = ac.createBiquadFilter();
    s.buffer = banjoBuf(f); hp.type = 'highpass'; hp.frequency.value = 180;
    g.gain.setValueAtTime(vol, t); g.gain.setTargetAtTime(0, t + 0.35, 0.12);
    s.connect(hp).connect(g).connect(bus); s.start(t); s.stop(t + 0.9);
  }
  function fiddle(f, t, dur, vol) {
    const g = ac.createGain(), lp = ac.createBiquadFilter(), pk = ac.createBiquadFilter();
    const lfo = ac.createOscillator(), lg = ac.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 3200;
    pk.type = 'peaking'; pk.frequency.value = 1400; pk.gain.value = 6;
    lfo.frequency.value = 5.6;
    lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.007, t + 0.18); lfo.connect(lg);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.05);
    g.gain.setValueAtTime(vol * 0.85, t + Math.max(0.06, dur - 0.07)); g.gain.linearRampToValueAtTime(0, t + dur);
    for (const d of [-4, 4]) {
      const o = ac.createOscillator();
      o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = d;
      lg.connect(o.frequency); o.connect(lp); o.start(t); o.stop(t + dur + 0.02);
    }
    lp.connect(pk).connect(g).connect(bus); lfo.start(t); lfo.stop(t + dur + 0.02);
  }
  function tone(f, t, len, vol, type, cut) {
    const o = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain();
    o.type = type; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = cut;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(lp).connect(g).connect(bus); o.start(t); o.stop(t + len + 0.02);
  }
  function clop(t, f, vol) {
    const o = ac.createOscillator(), g = ac.createGain(), n = noise(0.04), bp = ac.createBiquadFilter(), ng = ac.createGain();
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.05);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    o.connect(g).connect(bus); o.start(t); o.stop(t + 0.07);
    bp.type = 'bandpass'; bp.frequency.value = f * 2;
    ng.gain.setValueAtTime(vol * 0.6, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    n.connect(bp).connect(ng).connect(bus); n.start(t);
  }
  function whip(t) {
    const n = noise(0.5), bp = ac.createBiquadFilter(), g = ac.createGain();
    bp.type = 'bandpass'; bp.Q.value = 2;
    bp.frequency.setValueAtTime(300, t); bp.frequency.exponentialRampToValueAtTime(3000, t + 0.3);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.28); g.gain.linearRampToValueAtTime(0, t + 0.32);
    n.connect(bp).connect(g).connect(bus); n.start(t);
    const c = noise(0.06), hp = ac.createBiquadFilter(), cg = ac.createGain();
    hp.type = 'highpass'; hp.frequency.value = 1800;
    cg.gain.setValueAtTime(0.35, t + 0.32); cg.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    c.connect(hp).connect(cg).connect(bus); c.start(t + 0.32);
  }
  function bell(f, t, vol) {
    for (const [r, v] of [[1, 1], [2.76, 0.45], [5.4, 0.2]]) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = f * r;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.001, t + 1.4 / r);
      o.connect(g).connect(bus); o.start(t); o.stop(t + 1.5);
    }
  }

  function playBar(bi, t) {
    const inB = bi >= 8, bar = inB ? partB[bi - 8] : partA[bi], c = bar[0], ch = chord[c], bs = bassN[c];
    if (bi === 0 || bi === 8) whip(Math.max(ac.currentTime + 0.01, t - 0.36));
    for (let i = 0; i < 8; i++) {
      const tt = t + i * E8, sw = i % 2 ? E8 * 0.08 : 0;
      if (i % 2 === 0) tone(hz(bs[(i / 2) % 2 ? 1 : 0]), tt, 0.32, 0.2, 'triangle', 700);
      else for (const nn of ch.slice(1)) tone(hz(nn), tt + sw, 0.07, 0.018, 'square', 1800);
      if (i % 2 === 0) { clop(tt, 900, 0.05); clop(tt + E8 * 0.55, 620, 0.04); }
    }
    if (!inB) {
      let p = 0;
      for (const tok of bar[1].split(' ')) {
        const [nn, d] = tok.split(':');
        const dur = +d * E8;
        if (nn !== '.') fiddle(hz(nn), t + p * E8, dur * 0.97, 0.05);
        p += +d;
      }
      for (let i = 0; i < 8; i++) banjo(hz(ch[roll[i]]) * 2, t + i * E8 + (i % 2 ? E8 * 0.08 : 0), 0.13);
    } else {
      bar[1].split(' ').forEach((nn, i) => { if (nn !== '.') banjo(hz(nn), t + i * E8 + (i % 2 ? E8 * 0.08 : 0), 0.3); });
      fiddle(hz(bar[2]), t, 8 * E8 * 0.98, 0.03);
    }
    if (bi === 7 || bi === 15) ['D6', 'F#6', 'A6', 'D7'].forEach((nn, k) => bell(hz(nn), t + 4 * E8 + k * E8 * 0.5, 0.06));
  }

  function schedule() {
    while (nextT < ac.currentTime + 0.6) {
      playBar(barIdx, nextT);
      nextT += 8 * E8;
      barIdx = (barIdx + 1) % 16;
    }
  }

  return {
    /** Empieza o reanuda la canción. Llamar desde un toque/clic. */
    play() {
      unlock();
      if (!ac) return false;
      if (!started) {
        started = true;
        bus = ac.createGain(); bus.gain.value = 1; bus.connect(master);
        nextT = ac.currentTime + 0.5; barIdx = 0;
        timer = setInterval(schedule, 100);
        schedule();
      }
      return true;
    },
    pause() {
      if (ac) ac.suspend();
      if (sil) sil.pause();
    },
    get started() { return started; },
    /** Libera todo al salir de la página */
    destroy() {
      clearInterval(timer);
      if (sil) sil.pause();
      if (ac) ac.close().catch(() => {});
      ac = null; started = false;
    },
  };
}
