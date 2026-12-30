/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 1, ENTREGA 1.2: ÁUDIO DO LIVRO VIVO (WEB AUDIO)
   Arquivo: js/core/audio-ambiente.js
   Dependências (lidas dinamicamente):
     - js/ui/shell.js (LIVRO_ALMA_SHELL — modal da Mesa de Som)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS — paletas de material)
   Mudanças v7.2:
     - Removidos retratos pixel art dos 5 Artesãos NPC (`drawArtisan64`)
     - Adicionado soft-limiter (`DynamicsCompressorNode`) na saída para evitar
       distorção em dispositivos móveis
     - Novos efeitos sonoros: `rest_short`, `rest_long`, `craft_success`, `craft_fail`
     - Sliders da Mesa de Som atualizam o rótulo percentual em tempo real
     - Mantida exportação dupla (`LIVRO_ALMA_AUDIO` e `GRIMORIO_VISUAL_AUDIO`)
   ============================================================================ */

(function (global) {
  "use strict";

  const AUDIO_LS_KEY = "livro_da_alma_v43_audio";
  const LEGACY_AUDIO_LS_KEY = "livro_da_alma_v42_audio";

  /* --------------------------------------------------------------------------
     1. REGISTRO GLOBAL DE ÍCONES COMPATÍVEIS (WINDOWS & ANDROID)
     -------------------------------------------------------------------------- */
  const SAFE_ICONS = {
    gold:        "💰",
    money:       "💰",
    armor:       "🛡️",
    shield:      "🛡️",
    weapon:      "⚔️",
    focus:       "🔮",
    xama:        "🍃",
    druida:      "🌿",
    bardo:       "🎵",
    book:        "📖",
    codex:       "📜",
    pocket:      "📋",
    qr:          "📷",
    pdf:         "🖨️",
    poster:      "🖼️",
    tool:        "🔧",
    forge:       "⚒️",
    workshop:    "🔨",
    shortRest:   "⛺",
    longRest:    "🌙",
    audioOn:     "🔊",
    audioOff:    "🔇",
    ambientOn:   "🎵",
    master:      "👑",
    lock:        "🔒",
    unlock:      "🔓",
    gem:         "💎",
    potion:      "🧪",
    bomb:        "💣",
    food:        "🍲",
    poison:      "☠️",
    companion:   "🐾",
    ascension:   "✨",
    milestone:   "🌟",
    bloom:       "🌸",
    seal:        "🔏",
    tree:        "🌳",
    backup:      "💾"
  };

  function getIcon(key, fallback) {
    return SAFE_ICONS[key] || fallback || "•";
  }

  /* --------------------------------------------------------------------------
     2. CONFIGURAÇÃO PERSISTIDA & 6 PAISAGENS SONORAS OFFLINE
     -------------------------------------------------------------------------- */
  const AMBIENT_SCENES = [
    { id: "silencio",  iconName: "audioOff", name: "Silêncio",   desc: "Desliga a trilha ambiente mantendo apenas efeitos táteis." },
    { id: "taverna",   iconName: "mug",      name: "Taverna",    desc: "Calor acolhedor de salão com dedilhado folk suave." },
    { id: "chuva",     iconName: "water",    name: "Chuva",      desc: "Chuva constante com gotas leves em telhado." },
    { id: "fogueira",  iconName: "flame",    name: "Fogueira",   desc: "Brasas graves e crepitação suave de acampamento." },
    { id: "floresta",  iconName: "forest",   name: "Floresta",   desc: "Brisa entre copas e trinados esparsos da mata." },
    { id: "masmorra",  iconName: "castle",   name: "Masmorra",   desc: "Eco subterrâneo grave e gotejamento distante." },
    { id: "meditacao", iconName: "candle",   name: "Santuário",  desc: "Taças harmônicas lentas para foco, descanso e momentos solenes." }
  ];

  function ico(name, size) {
    if (global.LIVRO_ALMA_ICONS && typeof global.LIVRO_ALMA_ICONS.get === "function") {
      return global.LIVRO_ALMA_ICONS.get(name, { size: size || 15 });
    }
    return "";
  }

  const audioPrefs = loadAudioPrefs();
  let ctx = null;
  let masterOutput = null;
  let activeAmbientId = "silencio";
  let ambientMasterGain = null;
  let ambientNodes = [];
  let ambientTimers = [];
  let cachedNoiseBuffer = null;

  function clamp(n, min, max) {
    const v = Number(n);
    return Number.isNaN(v) ? min : Math.max(min, Math.min(max, v));
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadAudioPrefs() {
    const def = {
      muted: false,
      sfxEnabled: true,
      sfxVolume: 0.42,
      ambientVolume: 0.28,
      lastAmbient: "silencio"
    };
    try {
      const raw = global.localStorage.getItem(AUDIO_LS_KEY) || global.localStorage.getItem(LEGACY_AUDIO_LS_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      return {
        muted: Boolean(p.muted),
        sfxEnabled: p.sfxEnabled !== false,
        sfxVolume: clamp(p.sfxVolume != null ? p.sfxVolume : 0.42, 0, 1),
        ambientVolume: clamp(p.ambientVolume != null ? p.ambientVolume : 0.28, 0, 1),
        lastAmbient: AMBIENT_SCENES.some((s) => s.id === p.lastAmbient) ? p.lastAmbient : "silencio"
      };
    } catch (_) {
      return def;
    }
  }

  function saveAudioPrefs() {
    try {
      global.localStorage.setItem(AUDIO_LS_KEY, JSON.stringify(audioPrefs));
    } catch (_) {}
  }

  function ensureAudioContext() {
    if (!ctx) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      try {
        ctx = new Ctx();
        if (typeof ctx.createDynamicsCompressor === "function") {
          const comp = ctx.createDynamicsCompressor();
          comp.threshold.value = -10;
          comp.knee.value = 12;
          comp.ratio.value = 4;
          comp.attack.value = 0.004;
          comp.release.value = 0.12;
          comp.connect(ctx.destination);
          masterOutput = comp;
        } else {
          masterOutput = ctx.destination;
        }
      } catch (_) {
        ctx = null;
        masterOutput = null;
        return null;
      }
    }
    if (ctx && ctx.state === "suspended" && typeof ctx.resume === "function") {
      try {
        const p = ctx.resume();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (_) {}
    }
    return ctx;
  }

  function getOutputNode(ac) {
    return masterOutput || ac.destination;
  }

  function getNoiseBuffer(ac) {
    if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ac.sampleRate) {
      return cachedNoiseBuffer;
    }
    const len = ac.sampleRate * 2;
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = clamp(last * 3.2, -1, 1);
    }
    cachedNoiseBuffer = buf;
    return buf;
  }

  /* --------------------------------------------------------------------------
     3. SINTETIZADOR DE EFEITOS SONOROS DO LIVRO VIVO (SFX PROCEDURAIS)
     -------------------------------------------------------------------------- */
  function playTone(ac, opts) {
    const now = ac.currentTime + (opts.delay || 0);
    const dur = Math.max(0.03, opts.dur || 0.12);
    const vol = clamp((opts.gain != null ? opts.gain : 0.2) * audioPrefs.sfxVolume, 0.0008, 0.85);

    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = opts.type || "triangle";
    osc.frequency.setValueAtTime(opts.freq || 440, now);
    if (opts.freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqEnd), now + dur);
    }

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + Math.min(0.025, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(g);
    g.connect(getOutputNode(ac));
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  function playNoiseBurst(ac, opts) {
    const now = ac.currentTime + (opts.delay || 0);
    const dur = Math.max(0.03, opts.dur || 0.14);
    const vol = clamp((opts.gain != null ? opts.gain : 0.18) * audioPrefs.sfxVolume, 0.0008, 0.85);

    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);
    const flt = ac.createBiquadFilter();
    flt.type = opts.filterType || "bandpass";
    flt.frequency.setValueAtTime(opts.freq || 900, now);
    flt.Q.setValueAtTime(opts.q || 1.2, now);

    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(flt);
    flt.connect(g);
    g.connect(getOutputNode(ac));
    src.start(now);
    src.stop(now + dur + 0.03);
  }

  function playSfx(name) {
    if (audioPrefs.muted || !audioPrefs.sfxEnabled || audioPrefs.sfxVolume <= 0) return;
    const ac = ensureAudioContext();
    if (!ac) return;

    switch (String(name || "click")) {
      case "click":
        playTone(ac, { type: "triangle", freq: 520, freqEnd: 380, dur: 0.055, gain: 0.13 });
        break;
      case "page":
        playNoiseBurst(ac, { filterType: "highpass", freq: 1550, q: 0.9, dur: 0.085, gain: 0.11 });
        playNoiseBurst(ac, { filterType: "bandpass", freq: 920, q: 1.4, dur: 0.06, delay: 0.03, gain: 0.07 });
        playTone(ac, { type: "sine", freq: 290, freqEnd: 230, dur: 0.055, delay: 0.02, gain: 0.045 });
        break;
      case "quill":
        playNoiseBurst(ac, { filterType: "bandpass", freq: 2450, q: 3.1, dur: 0.048, gain: 0.095 });
        playNoiseBurst(ac, { filterType: "bandpass", freq: 2100, q: 2.8, dur: 0.042, delay: 0.055, gain: 0.075 });
        break;
      case "draft":
        playNoiseBurst(ac, { filterType: "bandpass", freq: 1900, q: 2.2, dur: 0.07, gain: 0.11 });
        break;
      case "seal":
        playTone(ac, { type: "sine", freq: 138, freqEnd: 62, dur: 0.14, gain: 0.23 });
        playNoiseBurst(ac, { filterType: "lowpass", freq: 520, dur: 0.07, delay: 0.02, gain: 0.1 });
        playTone(ac, { type: "triangle", freq: 587.33, dur: 0.19, delay: 0.065, gain: 0.15 });
        playTone(ac, { type: "sine", freq: 880, dur: 0.34, delay: 0.12, gain: 0.16 });
        break;
      case "coin":
        playTone(ac, { type: "sine", freq: 1320, freqEnd: 1760, dur: 0.09, gain: 0.15 });
        playTone(ac, { type: "sine", freq: 1980, dur: 0.14, delay: 0.05, gain: 0.14 });
        break;
      case "dice":
        playNoiseBurst(ac, { filterType: "bandpass", freq: 1100, dur: 0.06, gain: 0.16 });
        playNoiseBurst(ac, { filterType: "bandpass", freq: 1500, dur: 0.07, delay: 0.07, gain: 0.15 });
        playTone(ac, { type: "triangle", freq: 620, freqEnd: 420, dur: 0.06, delay: 0.13, gain: 0.12 });
        break;
      case "hit":
      case "damage":
        playNoiseBurst(ac, { filterType: "lowpass", freq: 620, dur: 0.14, gain: 0.26 });
        playTone(ac, { type: "sawtooth", freq: 170, freqEnd: 65, dur: 0.15, gain: 0.2 });
        break;
      case "miss":
        playNoiseBurst(ac, { filterType: "bandpass", freq: 720, dur: 0.11, gain: 0.13 });
        break;
      case "crit":
      case "supreme":
      case "title_reward":
      case "craft_success":
        playTone(ac, { type: "triangle", freq: 523.25, dur: 0.16, gain: 0.19 });
        playTone(ac, { type: "triangle", freq: 659.25, dur: 0.18, delay: 0.08, gain: 0.2 });
        playTone(ac, { type: "triangle", freq: 783.99, dur: 0.22, delay: 0.16, gain: 0.21 });
        playTone(ac, { type: "sine",     freq: 1046.5, dur: 0.38, delay: 0.24, gain: 0.22 });
        break;
      case "ascension":
      case "levelup":
        playTone(ac, { type: "triangle", freq: 440,    dur: 0.18, gain: 0.18 });
        playTone(ac, { type: "triangle", freq: 554.37, dur: 0.18, delay: 0.09, gain: 0.19 });
        playTone(ac, { type: "triangle", freq: 659.25, dur: 0.22, delay: 0.18, gain: 0.2 });
        playTone(ac, { type: "sine",     freq: 880,    dur: 0.44, delay: 0.27, gain: 0.23 });
        playTone(ac, { type: "sine",     freq: 1108.7, dur: 0.48, delay: 0.32, gain: 0.16 });
        break;
      case "milestone":
        playTone(ac, { type: "triangle", freq: 392.0,   dur: 0.2,  gain: 0.18 });
        playTone(ac, { type: "triangle", freq: 493.88,  dur: 0.2,  delay: 0.1,  gain: 0.19 });
        playTone(ac, { type: "triangle", freq: 587.33,  dur: 0.22, delay: 0.2,  gain: 0.21 });
        playTone(ac, { type: "triangle", freq: 783.99,  dur: 0.36, delay: 0.31, gain: 0.22 });
        playTone(ac, { type: "sine",     freq: 1174.66, dur: 0.56, delay: 0.4,  gain: 0.22 });
        playTone(ac, { type: "sine",     freq: 1567.98, dur: 0.62, delay: 0.46, gain: 0.14 });
        break;
      case "book_tier":
        playNoiseBurst(ac, { filterType: "highpass", freq: 1300, dur: 0.14, gain: 0.13 });
        playTone(ac, { type: "sine",     freq: 293.66, dur: 0.5,  delay: 0.05, gain: 0.18 });
        playTone(ac, { type: "triangle", freq: 440,    dur: 0.45, delay: 0.14, gain: 0.18 });
        playTone(ac, { type: "sine",     freq: 587.33, dur: 0.55, delay: 0.24, gain: 0.2 });
        playTone(ac, { type: "sine",     freq: 880,    dur: 0.65, delay: 0.35, gain: 0.22 });
        break;
      case "bloom":
      case "unlock":
      case "xp_ready":
        playTone(ac, { type: "sine",     freq: 587.33,  dur: 0.15, gain: 0.16 });
        playTone(ac, { type: "triangle", freq: 880,     dur: 0.2,  delay: 0.08, gain: 0.18 });
        playTone(ac, { type: "sine",     freq: 1174.66, dur: 0.32, delay: 0.16, gain: 0.18 });
        break;
      case "fumble":
      case "jam":
      case "title_punish":
      case "craft_fail":
        playTone(ac, { type: "sawtooth", freq: 220, freqEnd: 155, dur: 0.2, gain: 0.18 });
        playTone(ac, { type: "sawtooth", freq: 146, freqEnd: 92,  dur: 0.3, delay: 0.14, gain: 0.2 });
        break;
      case "rest_short":
        playTone(ac, { type: "sine", freq: 392.0,  dur: 0.2, gain: 0.15 });
        playTone(ac, { type: "sine", freq: 493.88, dur: 0.26, delay: 0.1, gain: 0.16 });
        break;
      case "rest_long":
        playTone(ac, { type: "sine",     freq: 329.63, dur: 0.24, gain: 0.15 });
        playTone(ac, { type: "sine",     freq: 440.0,  dur: 0.26, delay: 0.11, gain: 0.16 });
        playTone(ac, { type: "triangle", freq: 523.25, dur: 0.34, delay: 0.22, gain: 0.17 });
        playTone(ac, { type: "sine",     freq: 659.25, dur: 0.48, delay: 0.34, gain: 0.18 });
        break;
      case "heal":
      case "rest":
        playTone(ac, { type: "sine", freq: 440,    dur: 0.18, gain: 0.15 });
        playTone(ac, { type: "sine", freq: 554.37, dur: 0.2,  delay: 0.1, gain: 0.16 });
        playTone(ac, { type: "sine", freq: 659.25, dur: 0.32, delay: 0.2, gain: 0.17 });
        break;
      case "forge":
      case "anvil":
        playTone(ac, { type: "square", freq: 980,  freqEnd: 620,  dur: 0.16, gain: 0.14 });
        playTone(ac, { type: "sine",   freq: 1480, freqEnd: 1120, dur: 0.24, delay: 0.03, gain: 0.14 });
        playNoiseBurst(ac, { filterType: "highpass", freq: 1800, dur: 0.08, gain: 0.16 });
        break;
      case "potion":
        playTone(ac, { type: "sine", freq: 420, freqEnd: 740, dur: 0.12, gain: 0.15 });
        playTone(ac, { type: "sine", freq: 560, freqEnd: 920, dur: 0.14, delay: 0.1, gain: 0.15 });
        break;
      case "bomb":
        playNoiseBurst(ac, { filterType: "lowpass", freq: 380, dur: 0.28, gain: 0.3 });
        playTone(ac, { type: "sawtooth", freq: 120, freqEnd: 42, dur: 0.26, gain: 0.22 });
        break;
      case "cook":
        playNoiseBurst(ac, { filterType: "highpass", freq: 2200, dur: 0.2, gain: 0.14 });
        playTone(ac, { type: "triangle", freq: 660, dur: 0.14, delay: 0.15, gain: 0.14 });
        break;
      case "spell":
      case "focus":
        playTone(ac, { type: "sine",     freq: 380, freqEnd: 880,  dur: 0.24, gain: 0.17 });
        playTone(ac, { type: "triangle", freq: 760, freqEnd: 1240, dur: 0.26, delay: 0.08, gain: 0.13 });
        break;
      case "xp_gain":
        playTone(ac, { type: "sine", freq: 660, freqEnd: 880, dur: 0.14, gain: 0.15 });
        break;
      case "combat_turn":
        playTone(ac, { type: "triangle", freq: 493.88, dur: 0.1, gain: 0.15 });
        playTone(ac, { type: "triangle", freq: 659.25, dur: 0.14, delay: 0.07, gain: 0.16 });
        break;
      case "lock":
        playTone(ac, { type: "triangle", freq: 340, freqEnd: 210, dur: 0.12, gain: 0.17 });
        break;
      case "qr_scan":
        playTone(ac, { type: "sine", freq: 880,  dur: 0.08, gain: 0.15 });
        playTone(ac, { type: "sine", freq: 1320, dur: 0.12, delay: 0.07, gain: 0.16 });
        break;
      default:
        playTone(ac, { type: "triangle", freq: 480, freqEnd: 400, dur: 0.07, gain: 0.12 });
        break;
    }
  }

  function playAscensionFanfare(isMilestone, tierChanged) {
    if (tierChanged) playSfx("book_tier");
    else if (isMilestone) playSfx("milestone");
    else playSfx("ascension");
  }

  /* --------------------------------------------------------------------------
     4. 6 PAISAGENS SONORAS OFFLINE & CONTROLE DE MUDO EM 1 TOQUE
     -------------------------------------------------------------------------- */
  function applyAmbientGainSmooth() {
    if (!ambientMasterGain || !ctx) return;
    const target = audioPrefs.muted ? 0.0001 : clamp(audioPrefs.ambientVolume, 0.0001, 1);
    try {
      ambientMasterGain.gain.cancelScheduledValues(ctx.currentTime);
      ambientMasterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.08);
    } catch (_) {
      ambientMasterGain.gain.value = audioPrefs.muted ? 0 : audioPrefs.ambientVolume;
    }
  }

  function stopAmbient() {
    ambientTimers.forEach((id) => {
      try { global.clearInterval(id); global.clearTimeout(id); } catch (_) {}
    });
    ambientTimers = [];

    ambientNodes.forEach((n) => {
      try { if (typeof n.stop === "function") n.stop(); } catch (_) {}
      try { if (typeof n.disconnect === "function") n.disconnect(); } catch (_) {}
    });
    ambientNodes = [];

    if (ambientMasterGain) {
      try { ambientMasterGain.disconnect(); } catch (_) {}
      ambientMasterGain = null;
    }
    activeAmbientId = "silencio";
    syncHeaderAudioBtn();
  }

  function addLoopNoise(ac, dest, filterType, freq, q, gainVal) {
    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);
    src.loop = true;
    const flt = ac.createBiquadFilter();
    flt.type = filterType || "lowpass";
    flt.frequency.value = freq || 500;
    if (q) flt.Q.value = q;
    const g = ac.createGain();
    g.gain.value = gainVal || 0.25;

    src.connect(flt);
    flt.connect(g);
    g.connect(dest);
    src.start();
    ambientNodes.push(src, flt, g);
  }

  function addDrone(ac, dest, type, freq, gainVal) {
    const osc = ac.createOscillator();
    osc.type = type || "sine";
    osc.frequency.value = freq || 110;
    const g = ac.createGain();
    g.gain.value = gainVal || 0.08;
    osc.connect(g);
    g.connect(dest);
    osc.start();
    ambientNodes.push(osc, g);
  }

  function playAmbientNote(ac, dest, freq, dur, gainVal, type) {
    if (!dest || audioPrefs.muted) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.08, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  function setAmbient(sceneId) {
    const target = AMBIENT_SCENES.some((s) => s.id === sceneId) ? sceneId : "silencio";
    stopAmbient();
    audioPrefs.lastAmbient = target;
    saveAudioPrefs();

    if (target === "silencio") return { ok: true, ambientId: "silencio" };

    const ac = ensureAudioContext();
    if (!ac) return { ok: false, ambientId: "silencio" };

    ambientMasterGain = ac.createGain();
    ambientMasterGain.gain.setValueAtTime(0.0001, ac.currentTime);
    ambientMasterGain.connect(getOutputNode(ac));
    activeAmbientId = target;
    applyAmbientGainSmooth();

    if (target === "chuva") {
      addLoopNoise(ac, ambientMasterGain, "lowpass", 1250, 0.7, 0.36);
      addLoopNoise(ac, ambientMasterGain, "highpass", 2400, 0.6, 0.09);
      const t = global.setInterval(() => {
        if (ambientMasterGain && Math.random() < 0.6) playAmbientNote(ac, ambientMasterGain, 900 + Math.random() * 900, 0.08, 0.04, "sine");
      }, 450);
      ambientTimers.push(t);
    } else if (target === "fogueira") {
      addLoopNoise(ac, ambientMasterGain, "lowpass", 240, 0.9, 0.42);
      const t = global.setInterval(() => {
        if (ambientMasterGain && Math.random() < 0.75) playAmbientNote(ac, ambientMasterGain, 1100 + Math.random() * 1400, 0.04, 0.09, "square");
      }, 280);
      ambientTimers.push(t);
    } else if (target === "taverna") {
      addLoopNoise(ac, ambientMasterGain, "bandpass", 360, 1.2, 0.18);
      const scale = [220, 261.63, 293.66, 329.63, 392, 440, 523.25];
      let step = 0;
      const t = global.setInterval(() => {
        if (!ambientMasterGain) return;
        const note = scale[(step + Math.floor(Math.random() * 2)) % scale.length];
        playAmbientNote(ac, ambientMasterGain, note, 0.85, 0.11, "triangle");
        if (step % 4 === 0) playAmbientNote(ac, ambientMasterGain, 110, 1.2, 0.08, "sine");
        step++;
      }, 680);
      ambientTimers.push(t);
    } else if (target === "floresta") {
      addLoopNoise(ac, ambientMasterGain, "bandpass", 520, 1.5, 0.2);
      const t = global.setInterval(() => {
        if (ambientMasterGain && Math.random() < 0.45) {
          const base = 1500 + Math.random() * 900;
          playAmbientNote(ac, ambientMasterGain, base, 0.14, 0.05, "sine");
          const sub = global.setTimeout(() => {
            if (ambientMasterGain) playAmbientNote(ac, ambientMasterGain, base * 1.18, 0.12, 0.045, "sine");
          }, 150);
          ambientTimers.push(sub);
        }
      }, 1600);
      ambientTimers.push(t);
    } else if (target === "masmorra") {
      addDrone(ac, ambientMasterGain, "sine", 55, 0.14);
      addDrone(ac, ambientMasterGain, "triangle", 82.4, 0.06);
      addLoopNoise(ac, ambientMasterGain, "lowpass", 180, 1.2, 0.18);
      const t = global.setInterval(() => {
        if (ambientMasterGain && Math.random() < 0.5) playAmbientNote(ac, ambientMasterGain, 1150 + Math.random() * 280, 0.18, 0.06, "sine");
      }, 2200);
      ambientTimers.push(t);
    } else if (target === "meditacao") {
      addDrone(ac, ambientMasterGain, "sine", 136.1, 0.1);
      addDrone(ac, ambientMasterGain, "sine", 204.15, 0.06);
      const bowls = [272.2, 340.25, 408.3, 544.4];
      const t = global.setInterval(() => {
        if (ambientMasterGain) {
          const f = bowls[Math.floor(Math.random() * bowls.length)];
          playAmbientNote(ac, ambientMasterGain, f, 3.2, 0.09, "sine");
        }
      }, 3400);
      ambientTimers.push(t);
    }

    syncHeaderAudioBtn();
    return { ok: true, ambientId: target };
  }

  function setAmbientVolume(v) {
    audioPrefs.ambientVolume = clamp(v, 0, 1);
    applyAmbientGainSmooth();
    saveAudioPrefs();
  }

  function setSfxVolume(v) {
    audioPrefs.sfxVolume = clamp(v, 0, 1);
    saveAudioPrefs();
  }

  function setSfxEnabled(on) {
    audioPrefs.sfxEnabled = Boolean(on);
    saveAudioPrefs();
    syncHeaderAudioBtn();
  }

  function setMuted(muted) {
    audioPrefs.muted = Boolean(muted);
    applyAmbientGainSmooth();
    saveAudioPrefs();
    syncHeaderAudioBtn();
    return audioPrefs.muted;
  }

  function toggleMute() {
    return setMuted(!audioPrefs.muted);
  }

  function isMuted() {
    return Boolean(audioPrefs.muted);
  }

  function syncHeaderAudioBtn() {
    if (!global.document) return;
    const ambientOn = activeAmbientId !== "silencio";
    const mutedState = audioPrefs.muted || (!audioPrefs.sfxEnabled && !ambientOn);
    const iconName = mutedState ? "audioOff" : (ambientOn ? "music" : "audioOn");
    const sceneObj = AMBIENT_SCENES.find((s) => s.id === activeAmbientId);
    const tip = mutedState
      ? "Som silenciado — clique para abrir a Mesa de Som"
      : (ambientOn
        ? `Som Ambiente: ${sceneObj ? sceneObj.name : activeAmbientId} — clique para ajustar`
        : "Efeitos táteis ativos — clique para abrir a Mesa de Som");

    const sbBtn = global.document.getElementById("btn-sb-audio");
    if (sbBtn) {
      sbBtn.innerHTML = ico(iconName, 15);
      sbBtn.title = tip;
      sbBtn.classList.toggle("active", ambientOn && !mutedState);
      sbBtn.classList.toggle("is-muted", mutedState);
    }

    const btn = global.document.getElementById("btn-hdr-audio") || global.document.getElementById("btn-header-audio");
    if (btn) {
      btn.innerHTML = ico(iconName, 15);
      btn.title = tip;
    }
  }

  /* --------------------------------------------------------------------------
     5. MESA DE SOM & CLIMA AMBIENTE (MODAL COMPLETO)
     -------------------------------------------------------------------------- */
  function openModal() {
    const sh = global.LIVRO_ALMA_SHELL;
    if (!sh || typeof sh.openDialog !== "function") return;

    const renderBody = () => {
      const html = `
        <div class="parchment-box no-glossary" style="margin-bottom:0.55rem;">
          <div class="box-header">
            <h3>${ico("audioOn", 16)} Efeitos Táteis do Grimório</h3>
            <div class="inline-controls">
              <label class="check-pill" for="chk-audio-mute">
                <input type="checkbox" id="chk-audio-mute" name="audioMasterMute" ${audioPrefs.muted ? "checked" : ""}>
                <span>${ico(audioPrefs.muted ? "audioOff" : "audioOn", 14)} ${audioPrefs.muted ? "Mudo" : "Ativo"}</span>
              </label>
              <label class="check-pill" for="chk-audio-sfx">
                <input type="checkbox" id="chk-audio-sfx" name="audioSfxEnabled" ${audioPrefs.sfxEnabled ? "checked" : ""}>
                <span>Efeitos</span>
              </label>
            </div>
          </div>
          <label for="rng-audio-sfx-vol" style="display:flex; flex-direction:column; gap:0.25rem; margin-top:0.35rem; font-size:0.84rem; font-weight:700;">
            <span>Volume dos Efeitos (<span id="lbl-audio-sfx-pct">${Math.round(audioPrefs.sfxVolume * 100)}</span>%)</span>
            <input type="range" id="rng-audio-sfx-vol" name="audioSfxVolume" min="0" max="100" value="${Math.round(audioPrefs.sfxVolume * 100)}">
          </label>
          <div class="inline-controls wrap" style="margin-top:0.45rem;">
            <button type="button" class="btn btn-ink btn-sm" data-test-sfx="page">${ico("book", 13)} Página</button>
            <button type="button" class="btn btn-ink btn-sm" data-test-sfx="quill">${ico("quill", 13)} Pena</button>
            <button type="button" class="btn btn-ink btn-sm" data-test-sfx="seal">${ico("bookmark", 13)} Lacre</button>
            <button type="button" class="btn btn-ink btn-sm" data-test-sfx="coin">${ico("coins", 13)} Moeda</button>
            <button type="button" class="btn btn-ink btn-sm" data-test-sfx="forge">${ico("anvil", 13)} Bigorna</button>
            <button type="button" class="btn btn-ink btn-sm" data-test-sfx="rest_long">${ico("moon", 13)} Descanso</button>
            <button type="button" class="btn btn-gold btn-sm" data-test-sfx="ascension">${ico("sparkle", 13)} Ascensão</button>
          </div>
        </div>

        <div class="parchment-box no-glossary">
          <div class="box-header">
            <h3>${ico("music", 16)} Paisagem Sonora Ambiente</h3>
            <span class="badge badge-gold">${esc((AMBIENT_SCENES.find((s) => s.id === activeAmbientId) || AMBIENT_SCENES[0]).name)}</span>
          </div>
          <label for="rng-audio-amb-vol" style="display:flex; flex-direction:column; gap:0.25rem; margin:0.35rem 0 0.5rem; font-size:0.84rem; font-weight:700;">
            <span>Volume Ambiente (<span id="lbl-audio-amb-pct">${Math.round(audioPrefs.ambientVolume * 100)}</span>%)</span>
            <input type="range" id="rng-audio-amb-vol" name="audioAmbientVolume" min="0" max="100" value="${Math.round(audioPrefs.ambientVolume * 100)}">
          </label>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:0.4rem;">
            ${AMBIENT_SCENES.map((s) => `
              <button type="button" class="service-card ${activeAmbientId === s.id ? "selected" : ""}" data-amb-id="${s.id}" style="text-align:left;">
                <div class="service-card-head"><strong>${ico(s.iconName, 14)} ${esc(s.name)}</strong></div>
                <p style="font-size:0.76rem; margin:0.15rem 0 0;">${esc(s.desc)}</p>
              </button>`).join("")}
          </div>
        </div>
      `;

      const body = sh.openDialog("Mesa de Som & Clima Ambiente", html, "modal-md");
      if (!body) return;

      const chkMute = body.querySelector("#chk-audio-mute");
      if (chkMute) chkMute.onchange = (e) => { setMuted(e.target.checked); renderBody(); };

      const chkSfx = body.querySelector("#chk-audio-sfx");
      if (chkSfx) chkSfx.onchange = (e) => { setSfxEnabled(e.target.checked); renderBody(); };

      const sfxVol = body.querySelector("#rng-audio-sfx-vol");
      const sfxLbl = body.querySelector("#lbl-audio-sfx-pct");
      if (sfxVol) {
        sfxVol.oninput = (e) => {
          const pct = Number(e.target.value) || 0;
          setSfxVolume(pct / 100);
          if (sfxLbl) sfxLbl.textContent = String(pct);
        };
      }

      const ambVol = body.querySelector("#rng-audio-amb-vol");
      const ambLbl = body.querySelector("#lbl-audio-amb-pct");
      if (ambVol) {
        ambVol.oninput = (e) => {
          const pct = Number(e.target.value) || 0;
          setAmbientVolume(pct / 100);
          if (ambLbl) ambLbl.textContent = String(pct);
        };
      }

      body.querySelectorAll("[data-test-sfx]").forEach((btn) => {
        btn.onclick = () => {
          if (audioPrefs.muted) setMuted(false);
          playSfx(btn.dataset.testSfx);
        };
      });

      body.querySelectorAll("[data-amb-id]").forEach((btn) => {
        btn.onclick = () => {
          if (audioPrefs.muted && btn.dataset.ambId !== "silencio") setMuted(false);
          setAmbient(btn.dataset.ambId);
          playSfx("click");
          renderBody();
        };
      });
    };

    renderBody();
  }

  /* --------------------------------------------------------------------------
     6. FALLBACKS VISUAIS LEGADOS (ARMAS/MONSTROS ATÉ LOTE 4 DE RELÍQUIAS 128×128)
     -------------------------------------------------------------------------- */
  function resolveMaterialPalette(materialIds) {
    const def = { base: "#a8b2bd", light: "#dde5ed", dark: "#4b5563", accent: "#c99a3a" };
    const matApi = global.GRIMORIO_MATERIAIS;
    const id = Array.isArray(materialIds) ? materialIds[0] : materialIds;
    if (matApi && id && typeof matApi.getById === "function") {
      const m = matApi.getById(id);
      if (m && m.palette) {
        return {
          base: m.palette.base || def.base,
          light: m.palette.light || m.palette.highlight || def.light,
          dark: m.palette.dark || m.palette.shadow || def.dark,
          accent: m.palette.accent || def.accent
        };
      }
    }
    return def;
  }

  function px(c, x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x * 4, y * 4, (w || 1) * 4, (h || 1) * 4);
  }

  function drawAura(c, grau) {
    const g = Number(grau) || 0;
    if (g <= 0) return;
    const colors = { 1: "#4ade80", 2: "#60a5fa", 3: "#c084fc", 4: "#fbbf24", 5: "#f43f5e" };
    const col = colors[Math.min(5, g)] || "#fbbf24";
    c.save();
    c.globalAlpha = 0.24;
    c.fillStyle = col;
    c.beginPath();
    c.arc(32, 32, 22 + g * 1.4, 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 0.78;
    px(c, 2, 2, 1, 1, col);
    px(c, 13, 2, 1, 1, col);
    px(c, 2, 13, 1, 1, col);
    px(c, 13, 13, 1, 1, col);
    c.restore();
  }

  function drawWeapon64(canvas, opts) {
    if (!canvas || !canvas.getContext) return;
    // Se o novo motor de Arte Evolutiva 128x128 (Lote 4) estiver carregado, delega automaticamente
    if (global.LIVRO_ALMA_RELIC_ART && typeof global.LIVRO_ALMA_RELIC_ART.renderToCanvas === "function") {
      global.LIVRO_ALMA_RELIC_ART.renderToCanvas(canvas, opts);
      return;
    }

    const c = canvas.getContext("2d");
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, canvas.width, canvas.height);

    const o = opts || {};
    const weapon = o.weapon || {};
    const st = String(o.spriteType || weapon.spriteType || "sword").toLowerCase();
    const isInstrument = weapon.kind === "instrument" || String(weapon.id || "").startsWith("inst_");
    const pal = o.palette || resolveMaterialPalette(o.materialIds || weapon.defaultMaterial);
    const grau = Number(o.grau) || 0;
    const wood = "#7c4a21";
    const woodDk = "#4a2c12";

    c.fillStyle = "#1c140e";
    c.fillRect(0, 0, 64, 64);
    drawAura(c, grau);

    if (isInstrument || st.includes("lute") || st.includes("violin") || st.includes("harp")) {
      px(c, 4, 8, 6, 5, pal.dark);
      px(c, 5, 9, 4, 3, pal.base);
      px(c, 6, 10, 2, 1, pal.accent);
      for (let i = 0; i < 6; i++) px(c, 8 + i, 8 - i, 1, 1, pal.light);
      px(c, 13, 2, 2, 2, pal.accent);
      return;
    }

    if (st.startsWith("armor_")) {
      px(c, 5, 3, 6, 2, pal.dark);
      px(c, 4, 5, 8, 6, pal.base);
      px(c, 3, 5, 2, 4, pal.light);
      px(c, 11, 5, 2, 4, pal.dark);
      px(c, 5, 11, 6, 3, pal.dark);
      px(c, 7, 6, 2, 4, pal.accent);
      if (st.includes("plate") || st.includes("juggernaut")) {
        px(c, 2, 4, 2, 3, pal.light);
        px(c, 12, 4, 2, 3, pal.light);
      }
      return;
    }

    if (st.startsWith("shield_")) {
      px(c, 4, 3, 8, 9, pal.dark);
      px(c, 5, 4, 6, 7, pal.base);
      px(c, 6, 12, 4, 2, pal.dark);
      px(c, 7, 6, 2, 3, pal.accent);
      px(c, 5, 4, 2, 5, pal.light);
      return;
    }

    if (st.startsWith("focus_")) {
      if (st.includes("orb") || st.includes("crystal")) {
        px(c, 5, 4, 6, 6, pal.base);
        px(c, 6, 3, 4, 8, pal.base);
        px(c, 6, 5, 2, 2, pal.light);
        px(c, 5, 11, 6, 2, pal.accent);
      } else {
        for (let i = 0; i < 10; i++) px(c, 3 + i, 12 - i, 1, 1, wood);
        px(c, 11, 2, 3, 3, pal.light);
        px(c, 12, 3, 1, 1, pal.accent);
      }
      return;
    }

    if (st.includes("bow") || st.includes("crossbow")) {
      px(c, 5, 2, 2, 2, wood);
      px(c, 4, 4, 1, 8, wood);
      px(c, 5, 12, 2, 2, wood);
      px(c, 6, 3, 1, 10, "#e5e7eb");
      px(c, 6, 7, 7, 1, pal.base);
      px(c, 12, 6, 2, 3, pal.light);
      return;
    }

    if (st.includes("axe") || st.includes("halberd") || st.includes("scythe")) {
      for (let i = 0; i < 11; i++) px(c, 3 + i, 13 - i, 1, 1, wood);
      px(c, 9, 2, 4, 4, pal.base);
      px(c, 12, 2, 2, 4, pal.light);
      px(c, 8, 4, 2, 2, pal.dark);
      return;
    }

    if (st.includes("hammer") || st.includes("maul") || st.includes("mace") || st.includes("club")) {
      for (let i = 0; i < 10; i++) px(c, 3 + i, 13 - i, 1, 1, wood);
      px(c, 8, 2, 5, 4, pal.base);
      px(c, 9, 2, 3, 1, pal.light);
      px(c, 8, 5, 5, 1, pal.dark);
      return;
    }

    if (st.includes("pistol") || st.includes("musket") || st.includes("cannon") || st.includes("blunderbuss") || st.includes("arquebus")) {
      px(c, 3, 9, 4, 3, wood);
      px(c, 6, 7, 8, 2, pal.base);
      px(c, 6, 7, 8, 1, pal.light);
      px(c, 5, 8, 2, 2, pal.accent);
      return;
    }

    if (st.includes("staff") || st.includes("spear") || st.includes("pike") || st.includes("lance") || st.includes("trident")) {
      for (let i = 0; i < 11; i++) px(c, 2 + i, 13 - i, 1, 1, wood);
      px(c, 11, 2, 3, 3, pal.light);
      px(c, 12, 2, 2, 2, pal.base);
      return;
    }

    for (let i = 0; i < 8; i++) {
      px(c, 6 + i, 9 - i, 1, 1, pal.base);
      px(c, 6 + i, 8 - i, 1, 1, pal.light);
    }
    px(c, 4, 8, 4, 1, pal.accent);
    px(c, 6, 10, 1, 3, pal.accent);
    px(c, 3, 11, 2, 2, woodDk);
    px(c, 2, 12, 2, 2, pal.accent);
  }

  function drawMonster64(canvas, spriteKey) {
    if (!canvas || !canvas.getContext) return;
    const c = canvas.getContext("2d");
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, canvas.width, canvas.height);

    const k = String(spriteKey || "owlbear").toLowerCase();
    const map = {
      goblin:      { bg: "#172318", body: "#4d7c0f", eye: "#facc15", acc: "#78350f" },
      owlbear:     { bg: "#211912", body: "#78350f", eye: "#fbbf24", acc: "#e7e5e4" },
      mindflayer:  { bg: "#1f1229", body: "#6b21a8", eye: "#f472b6", acc: "#c084fc" },
      devil:       { bg: "#2b1010", body: "#b91c1c", eye: "#fde047", acc: "#1f2937" },
      beholder:    { bg: "#1c1326", body: "#7e22ce", eye: "#fef08a", acc: "#ef4444" },
      vampire:     { bg: "#18141c", body: "#e2e8f0", eye: "#ef4444", acc: "#7f1d1d" },
      golem:       { bg: "#1c1f24", body: "#64748b", eye: "#38bdf8", acc: "#cbd5e1" },
      deathknight: { bg: "#111318", body: "#334155", eye: "#22d3ee", acc: "#991b1b" },
      dragon:      { bg: "#2a1210", body: "#991b1b", eye: "#facc15", acc: "#f97316" },
      construct:   { bg: "#1b2024", body: "#94a3b8", eye: "#fbbf24", acc: "#d97706" },
      boss_custom: { bg: "#22101d", body: "#581c87", eye: "#f43f5e", acc: "#fbbf24" }
    };
    const p = map[k] || map.owlbear;

    c.fillStyle = p.bg;
    c.fillRect(0, 0, 64, 64);
    px(c, 4, 3, 8, 7, p.body);
    px(c, 3, 9, 10, 5, p.acc);
    px(c, 5, 5, 2, 2, p.eye);
    px(c, 9, 5, 2, 2, p.eye);
    px(c, 6, 8, 4, 1, "#111827");
  }

  /* --------------------------------------------------------------------------
     7. EXPORTAÇÃO DUPLA (LIVRO_ALMA_AUDIO & GRIMORIO_VISUAL_AUDIO)
     -------------------------------------------------------------------------- */
  const API = {
    SAFE_ICONS,
    AMBIENT_SCENES,
    getIcon,
    playSfx,
    playAscensionFanfare,
    setAmbient,
    stopAmbient,
    setAmbientVolume,
    setSfxVolume,
    setSfxEnabled,
    setMuted,
    toggleMute,
    isMuted,
    getPrefs: () => Object.assign({}, audioPrefs),
    getActiveAmbient: () => activeAmbientId,
    syncHeaderAudioBtn,
    openModal,
    drawWeapon64,
    drawMonster64
  };

  global.LIVRO_ALMA_AUDIO = API;
  global.GRIMORIO_VISUAL_AUDIO = API;
})(window);
