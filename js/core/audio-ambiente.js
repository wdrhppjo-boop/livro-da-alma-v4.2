/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 1, ENTREGA 07: ÁUDIO OFFLINE, PIXEL ART & ÍCONES
   Arquivo: js/core/audio-ambiente.js
   Dependências (lidas dinamicamente):
     - js/ui/shell.js (LIVRO_ALMA_SHELL — modal da Mesa de Som)
     - data/oficina/registro-oficina.js / data/materiais.js (GRIMORIO_MATERIAIS)
   Responsabilidades:
     - Sintetizador 100% offline via Web Audio API (20+ efeitos SFX sem MP3)
     - 6 Paisagens Sonoras procedurais contínuas (Taverna, Chuva, Fogueira,
       Floresta, Masmorra, Meditação) + Silêncio e persistência de volume
     - Renderizadores Pixel Art 64×64 (grade lógica 16×16 escalada 4×):
       * drawWeapon64 (Armas, Escudos, Armaduras, Focos, Ferramentas & Inst.)
       * drawArtisan64 (5 Artesãos NPC canônicos da Oficina v3.0)
       * drawMonster64 (Criaturas da Arena 2D e Bestiário)
     - Registro central `SAFE_ICONS` (100% Unicode <= 10.0, zero quadrados □
       no Windows 10 — corrige definitivamente B0.2)
     - Exportação dupla (`LIVRO_ALMA_AUDIO` e `GRIMORIO_VISUAL_AUDIO`) para
       compatibilidade total entre módulos v4.2 e Oficina NPC v3.0
   ============================================================================ */

(function (global) {
  "use strict";

  const AUDIO_LS_KEY = "livro_da_alma_v42_audio";

  /* --------------------------------------------------------------------------
     1. REGISTRO GLOBAL DE ÍCONES COMPATÍVEIS (WINDOWS 10 & ANDROID — FIX B0.2)
        Substitui qualquer Unicode 13.0+ problemático (moeda, pena, capacete)
        por glifos universalmente suportados.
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
    time:        "⏳",
    audioOn:     "🔊",
    audioOff:    "🔇",
    master:      "👑",
    lock:        "🔒",
    unlock:      "🔓",
    gem:         "💎",
    potion:      "🧪",
    bomb:        "💣",
    food:        "🍲",
    poison:      "☠️",
    companion:   "🐾",
    meditate:    "🧘"
  };

  function getIcon(key, fallback) {
    return SAFE_ICONS[key] || fallback || "•";
  }

  /* --------------------------------------------------------------------------
     2. CONFIGURAÇÃO PERSISTIDA & ENGINE WEB AUDIO API (100% OFFLINE)
     -------------------------------------------------------------------------- */
  const AMBIENT_SCENES = [
    { id: "silencio",  icon: "🔇", name: "Silêncio",   desc: "Desliga a trilha ambiente mantendo apenas SFX." },
    { id: "taverna",   icon: "🍺", name: "Taverna",    desc: "Calor acolhedor de salão com dedilhado folk suave." },
    { id: "chuva",     icon: "🌧️", name: "Chuva",      desc: "Chuva constante com gotas leves em telhado." },
    { id: "fogueira",  icon: "🔥", name: "Fogueira",   desc: "Brasas graves e crepitação suave de acampamento." },
    { id: "floresta",  icon: "🌲", name: "Floresta",   desc: "Brisa entre copas e trinados esparsos da mata." },
    { id: "masmorra",  icon: "🏰", name: "Masmorra",   desc: "Eco subterrâneo grave e gotejamento distante." },
    { id: "meditacao", icon: "🧘", name: "Meditação",  desc: "Taças harmônicas lentas para foco e estratégia." }
  ];

  const audioPrefs = loadAudioPrefs();
  let ctx = null;
  let activeAmbientId = "silencio";
  let ambientMasterGain = null;
  let ambientNodes = [];
  let ambientTimers = [];
  let cachedNoiseBuffer = null;

  function loadAudioPrefs() {
    const def = { sfxEnabled: true, sfxVolume: 0.55, ambientVolume: 0.35, lastAmbient: "silencio" };
    try {
      const raw = global.localStorage.getItem(AUDIO_LS_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      return {
        sfxEnabled: p.sfxEnabled !== false,
        sfxVolume: clamp(p.sfxVolume != null ? p.sfxVolume : 0.55, 0, 1),
        ambientVolume: clamp(p.ambientVolume != null ? p.ambientVolume : 0.35, 0, 1),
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

  function ensureAudioContext() {
    if (!ctx) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      try {
        ctx = new Ctx();
      } catch (_) {
        return null;
      }
    }
    if (ctx && ctx.state === "suspended") {
      try { ctx.resume(); } catch (_) {}
    }
    return ctx;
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
     3. SINTETIZADOR DE EFEITOS SONOROS (SFX PROCEDURAIS)
     -------------------------------------------------------------------------- */
  function playTone(ac, opts) {
    const now = ac.currentTime + (opts.delay || 0);
    const dur = Math.max(0.03, opts.dur || 0.12);
    const vol = clamp((opts.gain != null ? opts.gain : 0.22) * audioPrefs.sfxVolume, 0.001, 0.9);

    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = opts.type || "triangle";
    osc.frequency.setValueAtTime(opts.freq || 440, now);
    if (opts.freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqEnd), now + dur);
    }

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + Math.min(0.02, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playNoiseBurst(ac, opts) {
    const now = ac.currentTime + (opts.delay || 0);
    const dur = Math.max(0.03, opts.dur || 0.14);
    const vol = clamp((opts.gain != null ? opts.gain : 0.2) * audioPrefs.sfxVolume, 0.001, 0.9);

    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);
    const flt = ac.createBiquadFilter();
    flt.type = opts.filterType || "bandpass";
    flt.frequency.setValueAtTime(opts.freq || 900, now);
    flt.Q.setValueAtTime(opts.q || 1.2, now);

    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(flt);
    flt.connect(g);
    g.connect(ac.destination);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  function playSfx(name) {
    if (!audioPrefs.sfxEnabled || audioPrefs.sfxVolume <= 0) return;
    const ac = ensureAudioContext();
    if (!ac) return;

    switch (String(name || "click")) {
      case "click":
        playTone(ac, { type: "triangle", freq: 520, freqEnd: 380, dur: 0.06, gain: 0.14 });
        break;
      case "page":
        playNoiseBurst(ac, { filterType: "highpass", freq: 1400, dur: 0.09, gain: 0.12 });
        break;
      case "coin":
        playTone(ac, { type: "sine", freq: 1320, freqEnd: 1760, dur: 0.09, gain: 0.16 });
        playTone(ac, { type: "sine", freq: 1980, dur: 0.14, delay: 0.05, gain: 0.14 });
        break;
      case "dice":
        playNoiseBurst(ac, { filterType: "bandpass", freq: 1100, dur: 0.06, gain: 0.16 });
        playNoiseBurst(ac, { filterType: "bandpass", freq: 1500, dur: 0.07, delay: 0.07, gain: 0.15 });
        playTone(ac, { type: "triangle", freq: 620, freqEnd: 420, dur: 0.06, delay: 0.13, gain: 0.12 });
        break;
      case "hit":
      case "damage":
        playNoiseBurst(ac, { filterType: "lowpass", freq: 620, dur: 0.14, gain: 0.28 });
        playTone(ac, { type: "sawtooth", freq: 170, freqEnd: 65, dur: 0.15, gain: 0.22 });
        break;
      case "miss":
        playNoiseBurst(ac, { filterType: "bandpass", freq: 720, dur: 0.11, gain: 0.14 });
        break;
      case "crit":
      case "supreme":
      case "levelup":
      case "title_reward":
        playTone(ac, { type: "triangle", freq: 523.25, dur: 0.16, gain: 0.2 });
        playTone(ac, { type: "triangle", freq: 659.25, dur: 0.18, delay: 0.09, gain: 0.22 });
        playTone(ac, { type: "triangle", freq: 783.99, dur: 0.22, delay: 0.18, gain: 0.22 });
        playTone(ac, { type: "sine",     freq: 1046.5, dur: 0.38, delay: 0.27, gain: 0.24 });
        break;
      case "fumble":
      case "jam":
      case "title_punish":
        playTone(ac, { type: "sawtooth", freq: 220, freqEnd: 155, dur: 0.2, gain: 0.2 });
        playTone(ac, { type: "sawtooth", freq: 146, freqEnd: 92,  dur: 0.3, delay: 0.14, gain: 0.22 });
        break;
      case "heal":
      case "rest":
        playTone(ac, { type: "sine", freq: 440, dur: 0.18, gain: 0.16 });
        playTone(ac, { type: "sine", freq: 554.37, dur: 0.2, delay: 0.1, gain: 0.17 });
        playTone(ac, { type: "sine", freq: 659.25, dur: 0.32, delay: 0.2, gain: 0.18 });
        break;
      case "forge":
      case "anvil":
        playTone(ac, { type: "square", freq: 980, freqEnd: 620, dur: 0.16, gain: 0.16 });
        playTone(ac, { type: "sine",   freq: 1480, freqEnd: 1120, dur: 0.24, delay: 0.03, gain: 0.14 });
        playNoiseBurst(ac, { filterType: "highpass", freq: 1800, dur: 0.08, gain: 0.18 });
        break;
      case "spell":
      case "focus":
        playTone(ac, { type: "sine", freq: 380, freqEnd: 880, dur: 0.24, gain: 0.18 });
        playTone(ac, { type: "triangle", freq: 760, freqEnd: 1240, dur: 0.26, delay: 0.08, gain: 0.14 });
        break;
      case "unlock":
      case "xp_ready":
        playTone(ac, { type: "triangle", freq: 587.33, dur: 0.14, gain: 0.18 });
        playTone(ac, { type: "triangle", freq: 880, dur: 0.24, delay: 0.1, gain: 0.2 });
        break;
      case "xp_gain":
        playTone(ac, { type: "sine", freq: 660, freqEnd: 880, dur: 0.14, gain: 0.16 });
        break;
      case "lock":
        playTone(ac, { type: "triangle", freq: 340, freqEnd: 210, dur: 0.12, gain: 0.18 });
        break;
      case "qr_scan":
        playTone(ac, { type: "sine", freq: 880, dur: 0.08, gain: 0.15 });
        playTone(ac, { type: "sine", freq: 1320, dur: 0.12, delay: 0.07, gain: 0.16 });
        break;
      default:
        playTone(ac, { type: "triangle", freq: 480, freqEnd: 400, dur: 0.07, gain: 0.13 });
        break;
    }
  }

  /* --------------------------------------------------------------------------
     4. 6 PAISAGENS SONORAS OFFLINE (PROCEDURAIS & LIMPEZA SEGURA)
     -------------------------------------------------------------------------- */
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
    if (!dest) return;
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

    if (target === "silencio") {
      return { ok: true, ambientId: "silencio" };
    }

    const ac = ensureAudioContext();
    if (!ac) return { ok: false, ambientId: "silencio" };

    ambientMasterGain = ac.createGain();
    ambientMasterGain.gain.value = clamp(audioPrefs.ambientVolume, 0, 1);
    ambientMasterGain.connect(ac.destination);
    activeAmbientId = target;

    if (target === "chuva") {
      addLoopNoise(ac, ambientMasterGain, "lowpass", 1250, 0.7, 0.36);
      addLoopNoise(ac, ambientMasterGain, "highpass", 2400, 0.6, 0.09);
      const t = global.setInterval(() => {
        if (!ambientMasterGain) return;
        if (Math.random() < 0.6) playAmbientNote(ac, ambientMasterGain, 900 + Math.random() * 900, 0.08, 0.04, "sine");
      }, 450);
      ambientTimers.push(t);
    } else if (target === "fogueira") {
      addLoopNoise(ac, ambientMasterGain, "lowpass", 240, 0.9, 0.42);
      const t = global.setInterval(() => {
        if (!ambientMasterGain) return;
        if (Math.random() < 0.75) {
          playAmbientNote(ac, ambientMasterGain, 1100 + Math.random() * 1400, 0.04, 0.09, "square");
        }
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
        if (!ambientMasterGain) return;
        if (Math.random() < 0.45) {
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
        if (!ambientMasterGain) return;
        if (Math.random() < 0.5) playAmbientNote(ac, ambientMasterGain, 1150 + Math.random() * 280, 0.18, 0.06, "sine");
      }, 2200);
      ambientTimers.push(t);
    } else if (target === "meditacao") {
      addDrone(ac, ambientMasterGain, "sine", 136.1, 0.1);
      addDrone(ac, ambientMasterGain, "sine", 204.15, 0.06);
      const bowls = [272.2, 340.25, 408.3, 544.4];
      const t = global.setInterval(() => {
        if (!ambientMasterGain) return;
        const f = bowls[Math.floor(Math.random() * bowls.length)];
        playAmbientNote(ac, ambientMasterGain, f, 3.2, 0.09, "sine");
      }, 3400);
      ambientTimers.push(t);
    }

    syncHeaderAudioBtn();
    return { ok: true, ambientId: target };
  }

  function setAmbientVolume(v) {
    audioPrefs.ambientVolume = clamp(v, 0, 1);
    if (ambientMasterGain) ambientMasterGain.gain.value = audioPrefs.ambientVolume;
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

  function syncHeaderAudioBtn() {
    const btn = global.document && global.document.getElementById("btn-header-audio");
    if (!btn) return;
    const active = activeAmbientId !== "silencio";
    btn.textContent = audioPrefs.sfxEnabled || active ? (active ? "🎵" : "🔊") : "🔇";
  }

  /* --------------------------------------------------------------------------
     5. MESA DE SOM & CLIMA AMBIENTE (MODAL COM ID/NAME EM TODOS CAMPOS — B0.1)
     -------------------------------------------------------------------------- */
  function openModal() {
    const sh = global.LIVRO_ALMA_SHELL;
    if (!sh || typeof sh.openDialog !== "function") return;

    const renderBody = () => {
      const html = `
        <div class="parchment-box no-glossary" style="margin-bottom:0.55rem;">
          <div class="box-header">
            <h3>🔊 Efeitos Sonoros (SFX Offline)</h3>
            <label class="check-pill" for="chk-audio-sfx">
              <input type="checkbox" id="chk-audio-sfx" name="audioSfxEnabled" ${audioPrefs.sfxEnabled ? "checked" : ""}>
              <span>${audioPrefs.sfxEnabled ? "Ativos" : "Mudo"}</span>
            </label>
          </div>
          <label for="rng-audio-sfx-vol" style="display:flex; flex-direction:column; gap:0.25rem; margin-top:0.35rem; font-size:0.84rem; font-weight:700;">
            Volume dos SFX (${Math.round(audioPrefs.sfxVolume * 100)}%)
            <input type="range" id="rng-audio-sfx-vol" name="audioSfxVolume" min="0" max="100" value="${Math.round(audioPrefs.sfxVolume * 100)}">
          </label>
          <div class="inline-controls wrap" style="margin-top:0.4rem;">
            <button type="button" class="btn btn-ink btn-sm" data-test-sfx="dice">🎲 Dados</button>
            <button type="button" class="btn btn-ink btn-sm" data-test-sfx="coin">💰 Moeda</button>
            <button type="button" class="btn btn-ink btn-sm" data-test-sfx="forge">⚒️ Forja</button>
            <button type="button" class="btn btn-ink btn-sm" data-test-sfx="spell">🔮 Magia</button>
            <button type="button" class="btn btn-gold btn-sm" data-test-sfx="crit">✨ Crítico</button>
          </div>
        </div>

        <div class="parchment-box no-glossary">
          <div class="box-header">
            <h3>🎵 Clima & Paisagem Sonora (6 Cenários)</h3>
            <span class="badge badge-arcane">${esc((AMBIENT_SCENES.find((s) => s.id === activeAmbientId) || AMBIENT_SCENES[0]).name)}</span>
          </div>
          <label for="rng-audio-amb-vol" style="display:flex; flex-direction:column; gap:0.25rem; margin:0.35rem 0 0.5rem; font-size:0.84rem; font-weight:700;">
            Volume Ambiente (${Math.round(audioPrefs.ambientVolume * 100)}%)
            <input type="range" id="rng-audio-amb-vol" name="audioAmbientVolume" min="0" max="100" value="${Math.round(audioPrefs.ambientVolume * 100)}">
          </label>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:0.4rem;">
            ${AMBIENT_SCENES.map((s) => `
              <button type="button" class="service-card ${activeAmbientId === s.id ? "selected" : ""}" data-amb-id="${s.id}" style="text-align:left;">
                <div class="service-card-head"><strong>${s.icon} ${esc(s.name)}</strong></div>
                <p style="font-size:0.76rem; margin:0.15rem 0 0;">${esc(s.desc)}</p>
              </button>`).join("")}
          </div>
        </div>
      `;

      const body = sh.openDialog("🔊 Mesa de Som & Clima Ambiente (Offline)", html, "modal-md");
      if (!body) return;

      const chk = body.querySelector("#chk-audio-sfx");
      if (chk) chk.onchange = (e) => { setSfxEnabled(e.target.checked); renderBody(); };

      const sfxVol = body.querySelector("#rng-audio-sfx-vol");
      if (sfxVol) sfxVol.oninput = (e) => { setSfxVolume(Number(e.target.value) / 100); };

      const ambVol = body.querySelector("#rng-audio-amb-vol");
      if (ambVol) ambVol.oninput = (e) => { setAmbientVolume(Number(e.target.value) / 100); };

      body.querySelectorAll("[data-test-sfx]").forEach((btn) => {
        btn.onclick = () => playSfx(btn.dataset.testSfx);
      });

      body.querySelectorAll("[data-amb-id]").forEach((btn) => {
        btn.onclick = () => {
          setAmbient(btn.dataset.ambId);
          playSfx("click");
          renderBody();
        };
      });
    };

    renderBody();
  }

  /* --------------------------------------------------------------------------
     6. RENDERIZADORES PIXEL ART 64×64 (ARMAS, DEFESAS, FOCOS, NPCS & MONSTROS)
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
    c.globalAlpha = 0.22;
    c.fillStyle = col;
    c.beginPath();
    c.arc(32, 32, 22 + g * 1.4, 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 0.7;
    px(c, 2, 2, 1, 1, col);
    px(c, 13, 2, 1, 1, col);
    px(c, 2, 13, 1, 1, col);
    px(c, 13, 13, 1, 1, col);
    c.restore();
  }

  function drawWeapon64(canvas, opts) {
    if (!canvas || !canvas.getContext) return;
    const c = canvas.getContext("2d");
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, canvas.width, canvas.height);

    const o = opts || {};
    const weapon = o.weapon || {};
    const st = String(o.spriteType || weapon.spriteType || "sword").toLowerCase();
    const pal = o.palette || resolveMaterialPalette(o.materialIds || weapon.defaultMaterial);
    const grau = Number(o.grau) || 0;
    const wood = "#7c4a21";
    const woodDk = "#4a2c12";

    // Fundo escuro de moldura suave
    c.fillStyle = "#1c140e";
    c.fillRect(0, 0, 64, 64);
    drawAura(c, grau);

    if (st.startsWith("armor_")) {
      // Silhueta de armadura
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
      // Escudo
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

    // Padrão: Espada / Adaga / Lâmina diagonal
    for (let i = 0; i < 8; i++) {
      px(c, 6 + i, 9 - i, 1, 1, pal.base);
      px(c, 6 + i, 8 - i, 1, 1, pal.light);
    }
    px(c, 4, 8, 4, 1, pal.accent);
    px(c, 6, 10, 1, 3, pal.accent);
    px(c, 3, 11, 2, 2, woodDk);
    px(c, 2, 12, 2, 2, pal.accent);
  }

  function drawArtisan64(canvas, spriteKey) {
    if (!canvas || !canvas.getContext) return;
    const c = canvas.getContext("2d");
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, canvas.width, canvas.height);

    const k = String(spriteKey || "adrik").toLowerCase();
    const palettes = {
      adrik:  { bg: "#2b1b12", skin: "#e0ac84", hair: "#9a3412", outfit: "#57534e", accent: "#f59e0b" },
      brenna: { bg: "#14261c", skin: "#f1c7a4", hair: "#eab308", outfit: "#166534", accent: "#a3e635" },
      alton:  { bg: "#1b1f2e", skin: "#e8b691", hair: "#78350f", outfit: "#1e40af", accent: "#38bdf8" },
      aella:  { bg: "#261a18", skin: "#d99b72", hair: "#3f2214", outfit: "#7c2d12", accent: "#fbbf24" },
      taurog: { bg: "#2b1212", skin: "#6b3e26", hair: "#1f140e", outfit: "#7f1d1d", accent: "#fde047" }
    };
    const p = palettes[k] || palettes.adrik;

    c.fillStyle = p.bg;
    c.fillRect(0, 0, 64, 64);

    // Chifres (Taurog) ou orelhas élficas (Brenna)
    if (k === "taurog") {
      px(c, 3, 2, 2, 2, "#e7e5e4");
      px(c, 11, 2, 2, 2, "#e7e5e4");
    } else if (k === "brenna") {
      px(c, 4, 5, 1, 2, p.skin);
      px(c, 11, 5, 1, 2, p.skin);
    }

    // Cabeça e cabelo
    px(c, 5, 3, 6, 5, p.skin);
    px(c, 5, 2, 6, 2, p.hair);
    // Olhos
    px(c, 6, 5, 1, 1, "#111827");
    px(c, 9, 5, 1, 1, "#111827");
    // Barba (Adrik)
    if (k === "adrik") px(c, 5, 7, 6, 3, p.hair);
    // Tronco / avental de artesão
    px(c, 3, 9, 10, 6, p.outfit);
    px(c, 6, 10, 4, 5, p.accent);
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
    setAmbient,
    stopAmbient,
    setAmbientVolume,
    setSfxVolume,
    setSfxEnabled,
    getPrefs: () => Object.assign({}, audioPrefs),
    getActiveAmbient: () => activeAmbientId,
    syncHeaderAudioBtn,
    openModal,
    drawWeapon64,
    drawArtisan64,
    drawMonster64
  };

  global.LIVRO_ALMA_AUDIO = API;
  global.GRIMORIO_VISUAL_AUDIO = API;
})(window);
