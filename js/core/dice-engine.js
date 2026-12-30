/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 2, ENTREGA 2.2: MOTOR CSPRNG SEM VIÉS (MESTRE)
   & TABELAS INFORMATIVAS DE CRÍTICOS BRUTAIS
   Arquivo: js/core/dice-engine.js
   Exportações Globais:
     - window.LIVRO_ALMA_DICE
     - window.GRIMORIO_RNG (alias para retrocompatibilidade)
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/codex/regras-adicionais.js (LIVRO_ALMA_REGRAS_ADICIONAIS)
   Novidades v7.2:
     - CSPRNG em pool (Uint32Array) com Rejection Sampling (zero viés de módulo)
     - Precisão 53-bit em randomFloat(), Fisher-Yates sem viés (shuffle),
       sorteio ponderado (pickWeighted) e janela anti-repetição (pickNoRepeat)
     - PRNG determinístico (createSeededRng) para masmorras e mapas procedurais
     - Gaveta de Dados e atalho Alt+D restritos exclusivamente ao Modo Mestre
     - Parser avançado: keep/drop (4d6kh3, 2d20kl1), reroll (r1) e explode (!)
     - Rolagem em Lote (múltiplos monstros + conferência automática contra CD)
     - Auditoria Estatística Qui-Quadrado (χ²) de 10.000 d20 em 1 clique
     - Críticos Brutais convertidos em Tabelas Informativas com busca por d100
   ============================================================================ */

(function (global) {
  "use strict";

  const MAX_HISTORY = 80;
  const QUICK_DICE = [4, 6, 8, 10, 12, 20, 100];
  const CSPRNG_POOL_SIZE = 256;

  const DEFAULT_DAMAGE_TYPES = [
    { id: "cortante",   name: "Cortante",        icon: "🗡️" },
    { id: "perfurante", name: "Perfurante",      icon: "🏹" },
    { id: "concussao",  name: "Concussão",       icon: "🔨" },
    { id: "fogo",       name: "Fogo",            icon: "🔥" },
    { id: "frio",       name: "Frio",            icon: "❄️" },
    { id: "eletrico",   name: "Elétrico",        icon: "⚡" },
    { id: "acido",      name: "Ácido",           icon: "🧪" },
    { id: "trovejante", name: "Trovejante",      icon: "💥" },
    { id: "veneno",     name: "Veneno",          icon: "☠️" },
    { id: "necrotico",  name: "Necrótico",       icon: "💀" },
    { id: "radiante",   name: "Radiante",        icon: "☀️" },
    { id: "psiquico",   name: "Psíquico",        icon: "🧠" },
    { id: "energia",    name: "Energia (Força)", icon: "🔮" }
  ];

  /* --------------------------------------------------------------------------
     1. NÚCLEO CSPRNG DE ALTA QUALIDADE (POOL + REJECTION SAMPLING ZERO VIÉS)
     -------------------------------------------------------------------------- */
  const csprngPool = new Uint32Array(CSPRNG_POOL_SIZE);
  let poolIndex = CSPRNG_POOL_SIZE;
  let entropySource = "fallback";

  // Estado fallback Xoshiro128** (usado apenas se Web Crypto API não existir)
  const fallbackState = new Uint32Array(4);
  let fallbackSeeded = false;

  function seedFallbackPrng() {
    if (fallbackSeeded) return;
    fallbackSeeded = true;
    const now = Date.now() >>> 0;
    const perf = (global.performance && typeof global.performance.now === "function")
      ? Math.floor(global.performance.now() * 1000) >>> 0
      : 0x9e3779b9;
    let x = (now ^ perf ^ ((Math.random() * 0x100000000) >>> 0)) >>> 0;
    for (let i = 0; i < 4; i++) {
      x = (x + 0x9e3779b9) >>> 0;
      let z = x;
      z = Math.imul(z ^ (z >>> 16), 0x85ebca6b) >>> 0;
      z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35) >>> 0;
      fallbackState[i] = (z ^ (z >>> 16)) >>> 0;
    }
    if ((fallbackState[0] | fallbackState[1] | fallbackState[2] | fallbackState[3]) === 0) {
      fallbackState[0] = 0x12345678;
    }
  }

  function rotl32(x, k) {
    return ((x << k) | (x >>> (32 - k))) >>> 0;
  }

  function nextFallbackUint32() {
    seedFallbackPrng();
    const s = fallbackState;
    const result = Math.imul(rotl32(Math.imul(s[1], 5) >>> 0, 7), 9) >>> 0;
    const t = (s[1] << 9) >>> 0;
    s[2] = (s[2] ^ s[0]) >>> 0;
    s[3] = (s[3] ^ s[1]) >>> 0;
    s[1] = (s[1] ^ s[2]) >>> 0;
    s[0] = (s[0] ^ s[3]) >>> 0;
    s[2] = (s[2] ^ t) >>> 0;
    s[3] = rotl32(s[3], 11);
    return result;
  }

  function refillCsprngPool() {
    const cryptoObj = global.crypto || global.msCrypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
      cryptoObj.getRandomValues(csprngPool);
      entropySource = "WebCrypto CSPRNG (Zero Viés)";
    } else {
      for (let i = 0; i < CSPRNG_POOL_SIZE; i++) csprngPool[i] = nextFallbackUint32();
      entropySource = "Xoshiro128** (Fallback)";
    }
    poolIndex = 0;
  }

  function randomUint32() {
    if (poolIndex >= CSPRNG_POOL_SIZE) refillCsprngPool();
    return csprngPool[poolIndex++];
  }

  // Float uniforme de precisão total de 53 bits em [0, 1)
  function randomFloat() {
    const hi = randomUint32() >>> 5;  // 27 bits
    const lo = randomUint32() >>> 6;  // 26 bits
    return (hi * 67108864 + lo) / 9007199254740992;
  }

  // Inteiro uniforme em [min, max] com Rejection Sampling (elimina modulo bias)
  function randomInt(min, max) {
    let lo = Math.trunc(Number(min));
    let hi = Math.trunc(Number(max));
    if (!Number.isFinite(lo)) lo = 1;
    if (!Number.isFinite(hi)) hi = lo;
    if (lo > hi) { const tmp = lo; lo = hi; hi = tmp; }
    if (lo === hi) return lo;

    const range = hi - lo + 1;
    if (range > 0x100000000) {
      return lo + Math.floor(randomFloat() * range);
    }
    const limit = Math.floor(0x100000000 / range) * range;
    let val = 0;
    do {
      val = randomUint32();
    } while (val >= limit);
    return lo + (val % range);
  }

  function rollDie(sides) {
    const s = Math.max(2, Math.min(1000000, parseInt(sides, 10) || 20));
    return randomInt(1, s);
  }

  // Fisher-Yates (Durstenfeld) alimentado pelo CSPRNG sem viés (retorna nova cópia)
  function shuffle(list) {
    const arr = Array.isArray(list) ? list.slice() : [];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = randomInt(0, i);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function pick(list) {
    if (!Array.isArray(list) || !list.length) return undefined;
    return list[randomInt(0, list.length - 1)];
  }

  // Sorteio ponderado exato (weightFn opcional; padrão lê item.weight || 1)
  function pickWeighted(list, weightFn) {
    if (!Array.isArray(list) || !list.length) return undefined;
    const weights = list.map((item, idx) => {
      const w = typeof weightFn === "function" ? Number(weightFn(item, idx)) : Number(item && item.weight != null ? item.weight : 1);
      return Number.isFinite(w) && w > 0 ? w : 0;
    });
    const total = weights.reduce((a, b) => a + b, 0);
    if (total <= 0) return pick(list);
    let r = randomFloat() * total;
    for (let i = 0; i < list.length; i++) {
      r -= weights[i];
      if (r < 0) return list[i];
    }
    return list[list.length - 1];
  }

  // Memória anti-repetição para geradores de conteúdo (evita resultados repetidos em cliques seguidos)
  const antiRepeatMemory = new Map();

  function pickNoRepeat(bucketKey, list, memorySize) {
    if (!Array.isArray(list) || !list.length) return undefined;
    if (list.length === 1) return list[0];

    const key = String(bucketKey || "default");
    const cap = Math.max(1, Math.min(list.length - 1, parseInt(memorySize, 10) || Math.min(6, Math.floor(list.length / 2))));
    const recent = antiRepeatMemory.get(key) || [];

    const candidates = [];
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const sig = (item && typeof item === "object" && (item.id || item.name)) ? String(item.id || item.name) : String(i);
      if (!recent.includes(sig)) candidates.push({ item, sig });
    }

    const pool = candidates.length ? candidates : list.map((item, i) => ({
      item,
      sig: (item && typeof item === "object" && (item.id || item.name)) ? String(item.id || item.name) : String(i)
    }));

    const chosen = pool[randomInt(0, pool.length - 1)];
    recent.unshift(chosen.sig);
    if (recent.length > cap) recent.length = cap;
    antiRepeatMemory.set(key, recent);
    return chosen.item;
  }

  function clearNoRepeatMemory(bucketKey) {
    if (bucketKey) antiRepeatMemory.delete(String(bucketKey));
    else antiRepeatMemory.clear();
  }

  // PRNG determinístico (Mulberry32) para seeds de dungeons e árvores procedurais
  function hashSeedString(seed) {
    if (typeof seed === "number" && Number.isFinite(seed)) return (seed >>> 0) || 0x9e3779b9;
    const str = String(seed || "livro_da_alma");
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 0x9e3779b9;
  }

  function createSeededRng(seed) {
    let state = hashSeedString(seed);
    const nextFloat = () => {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const nextInt = (min, max) => {
      let lo = Math.trunc(Number(min));
      let hi = Math.trunc(Number(max));
      if (lo > hi) { const tmp = lo; lo = hi; hi = tmp; }
      return lo + Math.floor(nextFloat() * (hi - lo + 1));
    };
    const nextPick = (arr) => (Array.isArray(arr) && arr.length ? arr[nextInt(0, arr.length - 1)] : undefined);
    const nextShuffle = (arr) => {
      const out = Array.isArray(arr) ? arr.slice() : [];
      for (let i = out.length - 1; i > 0; i--) {
        const j = nextInt(0, i);
        const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
      }
      return out;
    };
    return { nextFloat, nextInt, pick: nextPick, shuffle: nextShuffle };
  }

  // Teste estatístico Qui-Quadrado (χ²) de uniformidade em N lançamentos de d20
  function runUniformityAudit(sampleSize) {
    const n = Math.max(200, Math.min(100000, parseInt(sampleSize, 10) || 10000));
    const counts = new Array(20).fill(0);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const v = rollDie(20);
      counts[v - 1]++;
      sum += v;
    }
    const expected = n / 20;
    let chiSquare = 0;
    let minCount = Infinity;
    let maxCount = 0;
    for (let i = 0; i < 20; i++) {
      const diff = counts[i] - expected;
      chiSquare += (diff * diff) / expected;
      if (counts[i] < minCount) minCount = counts[i];
      if (counts[i] > maxCount) maxCount = counts[i];
    }
    const mean = sum / n;
    // Para 19 graus de liberdade, χ² < 30.14 equivale a p > 0.05 (uniforme)
    const isUniform = chiSquare < 30.14;
    return {
      sampleSize: n,
      entropySource,
      counts,
      expected,
      minCount,
      maxCount,
      mean: Number(mean.toFixed(3)),
      chiSquare: Number(chiSquare.toFixed(2)),
      isUniform
    };
  }

  /* --------------------------------------------------------------------------
     2. ESTADO DA GAVETA DO MESTRE & ACESSORES
     -------------------------------------------------------------------------- */
  const ui = {
    isOpen: false,
    activePanel: "quick", // quick | batch | audit
    mode: "normal",       // normal | adv | dis
    rerollOnes: false,
    bonus: 0,
    qty: 1,
    damageType: "cortante",
    formulaText: "1d20 + 5",
    batchCount: 4,
    batchBonus: 2,
    batchDc: 13,
    batchMode: "normal",
    batchLabel: "Salvaguarda do Grupo",
    lastResult: null,
    lastBatch: null,
    lastAudit: null
  };

  let gmSessionHistory = [];
  let drawerBackdropEl = null;
  let initialized = false;

  function getStore() { return global.LIVRO_ALMA_STORE || null; }
  function getShell() { return global.LIVRO_ALMA_SHELL || null; }
  function getExtraRules() {
    return global.LIVRO_ALMA_REGRAS_ADICIONAIS || global.LIVRO_ALMA_REGRAS_CAMPANHA || null;
  }

  function isGmUnlocked() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtMod(n) {
    const v = Math.trunc(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function nowTimeBr() {
    try {
      return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    } catch (_) {
      return "agora";
    }
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function getDamageTypesList() {
    const rules = getExtraRules();
    if (rules && Array.isArray(rules.BRUTAL_CRIT_DAMAGE_TYPES) && rules.BRUTAL_CRIT_DAMAGE_TYPES.length) {
      return rules.BRUTAL_CRIT_DAMAGE_TYPES;
    }
    return DEFAULT_DAMAGE_TYPES;
  }

  function rollOneAudited(sides, rerollOnes) {
    const first = rollDie(sides);
    if (rerollOnes && first === 1) {
      const second = rollDie(sides);
      return { value: second, rawFirst: first, rerolled: true };
    }
    return { value: first, rawFirst: first, rerolled: false };
  }

  function formatSingleAudit(d) {
    let txt = d.rerolled ? `1→${d.value}` : `${d.value}`;
    if (d.exploded) txt += "!";
    return txt;
  }

  /* --------------------------------------------------------------------------
     3. HISTÓRICO AUDITÁVEL DA SESSÃO DO MESTRE
     -------------------------------------------------------------------------- */
  function pushHistory(entry) {
    const st = getStore();
    const item = Object.assign({
      id: (st && typeof st.genId === "function") ? st.genId("gmroll") : `gmroll_${Date.now().toString(36)}`,
      time: nowTimeBr(),
      label: "Rolagem do Mestre",
      source: "Central do Mestre",
      expression: "",
      total: 0,
      breakdown: "",
      mode: "normal",
      isCrit: false,
      isFumble: false,
      damageType: null
    }, entry || {});

    gmSessionHistory.unshift(item);
    if (gmSessionHistory.length > MAX_HISTORY) gmSessionHistory.length = MAX_HISTORY;
    ui.lastResult = item;

    if (st && typeof st.emit === "function") {
      st.emit("dice:rolled", item);
    }

    if (ui.isOpen && drawerBackdropEl) renderDrawerBody();
    return item;
  }

  function clearHistory() {
    gmSessionHistory = [];
    ui.lastResult = null;
    ui.lastBatch = null;
    if (ui.isOpen && drawerBackdropEl) renderDrawerBody();
  }

  function recordExternalRoll(raw) {
    if (!raw) return null;
    return pushHistory({
      label: raw.label || "Rolagem do Mestre",
      source: raw.source || "Hub do Mestre",
      expression: raw.expression || "",
      total: raw.total != null ? raw.total : "",
      breakdown: raw.breakdown || "",
      mode: raw.mode || "normal",
      isCrit: Boolean(raw.isCrit),
      isFumble: Boolean(raw.isFumble),
      damageType: raw.damageType || null
    });
  }

  /* --------------------------------------------------------------------------
     4. MOTORES DE ROLAGEM (d20, FÓRMULAS AVANÇADAS & LOTES DO MESTRE)
     -------------------------------------------------------------------------- */
  function rollD20(opts) {
    const o = opts || {};
    const mode = ["adv", "dis"].includes(o.mode) ? o.mode : "normal";
    const bonus = Math.trunc(Number(o.bonus) || 0);
    const rerollOnes = Boolean(o.rerollOnes);
    const critMin = Math.max(2, Math.min(20, parseInt(o.critMin, 10) || 20));
    const dmgType = o.damageType || ui.damageType || "cortante";

    const r1 = rollOneAudited(20, rerollOnes);
    const rolls = [r1];
    let kept = r1;
    let dropped = null;

    if (mode === "adv" || mode === "dis") {
      const r2 = rollOneAudited(20, rerollOnes);
      rolls.push(r2);
      const pickFirst = mode === "adv" ? (r1.value >= r2.value) : (r1.value <= r2.value);
      kept = pickFirst ? r1 : r2;
      dropped = pickFirst ? r2 : r1;
    }

    const total = kept.value + bonus;
    const isCrit = kept.value >= critMin;
    const isFumble = kept.value === 1;

    const modeTag = mode === "adv" ? "Vantagem" : (mode === "dis" ? "Desvantagem" : "Normal");
    const expr = `${mode === "normal" ? "1d20" : `2d20(${mode === "adv" ? "↑" : "↓"})`}${bonus !== 0 ? ` ${fmtMod(bonus)}` : ""}`;
    const diceDesc = dropped
      ? `[${formatSingleAudit(kept)} ✔, ${formatSingleAudit(dropped)} ✕]`
      : `[${formatSingleAudit(kept)}]`;
    const breakdown = `${modeTag} ${diceDesc}${bonus !== 0 ? ` ${fmtMod(bonus)}` : ""}${rerollOnes ? " • Rerrolar 1s" : ""}`;

    const entry = pushHistory({
      label: o.label || "Teste d20 (Mestre)",
      source: o.source || "Central do Mestre",
      expression: expr,
      total,
      breakdown,
      mode,
      keptNatural: kept.value,
      rolls,
      isCrit,
      isFumble,
      damageType: dmgType
    });

    if (!o.silent) playSfx(isCrit ? "crit" : (isFumble ? "jam" : "dice"));
    if (!o.silentToast) {
      const badge = isCrit ? " 🌟 CRÍTICO!" : (isFumble ? " 💀 1 NATURAL!" : "");
      toast(`🎲 <strong>${esc(entry.label)}</strong>: <strong>${total}</strong> <small>(${esc(breakdown)}${badge})</small>`, 3800);
    }
    return entry;
  }

  // Parser avançado: 2d6+1d4+5, 4d6kh3, 2d20kl1, 4d6dl1, 2d6r1, 1d8!
  function rollFormula(expr, opts) {
    const o = opts || {};
    const raw = String(expr || "").trim();
    if (!raw) return null;

    const globalRerollOnes = Boolean(o.rerollOnes);
    const doubleDice = Boolean(o.doubleDice);
    const clean = raw.replace(/\s+/g, "").replace(/,/g, ".");
    const tokenRe = /([+-]?)(?:(\d*)d(\d+)((?:kh\d+|kl\d+|dh\d+|dl\d+|r\d+|!)*)|(\d+))/gi;

    let total = 0;
    const parts = [];
    let matchedAny = false;
    let firstD20Nat = null;
    let d20Count = 0;

    let m;
    while ((m = tokenRe.exec(clean)) !== null) {
      matchedAny = true;
      const sign = m[1] === "-" ? -1 : 1;
      const signStr = sign < 0 ? "−" : (parts.length ? "+" : "");

      if (m[3]) {
        const baseQty = Math.max(1, Math.min(100, parseInt(m[2] || "1", 10)));
        const qty = doubleDice ? Math.min(200, baseQty * 2) : baseQty;
        const sides = Math.max(2, Math.min(1000, parseInt(m[3], 10)));
        const modsRaw = String(m[4] || "").toLowerCase();

        const explode = modsRaw.includes("!");
        const rMatch = modsRaw.match(/r(\d+)/);
        const rerollMax = rMatch ? Math.min(sides - 1, parseInt(rMatch[1], 10)) : (globalRerollOnes ? 1 : 0);

        const rolled = [];
        for (let i = 0; i < qty; i++) {
          let val = rollDie(sides);
          let rerolled = false;
          if (rerollMax > 0 && val <= rerollMax) {
            val = rollDie(sides);
            rerolled = true;
          }
          rolled.push({ value: val, rerolled, exploded: false, kept: true });

          if (explode && val === sides) {
            let guard = 0;
            let extra = val;
            while (extra === sides && guard < 10) {
              guard++;
              extra = rollDie(sides);
              rolled.push({ value: extra, rerolled: false, exploded: true, kept: true });
            }
          }
        }

        // Keep / Drop modifiers (khN, klN, dhN, dlN)
        const kdMatch = modsRaw.match(/(kh|kl|dh|dl)(\d+)/);
        if (kdMatch && rolled.length > 1) {
          const op = kdMatch[1];
          const count = Math.max(1, Math.min(rolled.length, parseInt(kdMatch[2], 10)));
          const indexed = rolled.map((r, idx) => ({ idx, val: r.value }));
          indexed.sort((a, b) => a.val - b.val); // crescente

          let keepIndices = new Set();
          if (op === "kh") indexed.slice(-count).forEach((x) => keepIndices.add(x.idx));
          else if (op === "kl") indexed.slice(0, count).forEach((x) => keepIndices.add(x.idx));
          else if (op === "dh") indexed.slice(0, Math.max(0, rolled.length - count)).forEach((x) => keepIndices.add(x.idx));
          else if (op === "dl") indexed.slice(count).forEach((x) => keepIndices.add(x.idx));

          rolled.forEach((r, idx) => { r.kept = keepIndices.has(idx); });
        }

        let sub = 0;
        rolled.forEach((r) => {
          if (r.kept) {
            sub += r.value;
            if (sides === 20) {
              d20Count++;
              if (firstD20Nat === null) firstD20Nat = r.value;
            }
          }
        });

        total += sign * sub;
        const fmtDie = (r) => r.kept ? formatSingleAudit(r) : `${formatSingleAudit(r)}✕`;
        const listTxt = rolled.length <= 14
          ? `[${rolled.map(fmtDie).join(", ")}]`
          : `[${rolled.slice(0, 10).map(fmtDie).join(", ")}… (${rolled.length} dados)]`;
        parts.push(`${signStr}${qty}d${sides}${modsRaw} ${listTxt}=${sub}`);
      } else if (m[5]) {
        const val = parseInt(m[5], 10) || 0;
        total += sign * val;
        parts.push(`${signStr}${val}`);
      }
    }

    if (!matchedAny) return null;

    const isSingleD20 = d20Count === 1 && firstD20Nat !== null;
    const isCrit = isSingleD20 && firstD20Nat === 20;
    const isFumble = isSingleD20 && firstD20Nat === 1;
    const breakdown = `${parts.join(" ")}${globalRerollOnes ? " • Rerrolar 1s" : ""}${doubleDice ? " • Dados Dobrados" : ""}`;

    const entry = pushHistory({
      label: o.label || `Fórmula ${raw}`,
      source: o.source || "Central do Mestre",
      expression: raw,
      total,
      breakdown,
      mode: "normal",
      isCrit,
      isFumble,
      damageType: o.damageType || ui.damageType || "cortante"
    });

    if (!o.silent) playSfx(isCrit ? "crit" : (isFumble ? "jam" : "dice"));
    if (!o.silentToast) {
      const badge = isCrit ? " 🌟 20 NAT!" : (isFumble ? " 💀 1 NAT!" : "");
      toast(`🎲 <strong>${esc(entry.label)}</strong>: <strong>${total}</strong> <small>(${esc(breakdown)}${badge})</small>`, 3800);
    }
    return entry;
  }

  function rollSingleDie(sides, opts) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const o = opts || {};
    const qty = Math.max(1, Math.min(50, parseInt(o.qty != null ? o.qty : ui.qty, 10) || 1));
    const bonus = Math.trunc(Number(o.bonus != null ? o.bonus : ui.bonus) || 0);
    const rerollOnes = o.rerollOnes != null ? Boolean(o.rerollOnes) : ui.rerollOnes;

    if (s === 20 && qty === 1) {
      return rollD20({
        mode: o.mode || ui.mode,
        bonus,
        rerollOnes,
        label: o.label || "Rolagem 1d20 (Mestre)",
        source: o.source || "Central do Mestre",
        damageType: o.damageType || ui.damageType,
        silent: o.silent,
        silentToast: o.silentToast
      });
    }

    const expr = `${qty}d${s}${bonus !== 0 ? fmtMod(bonus) : ""}`;
    return rollFormula(expr, {
      rerollOnes,
      label: o.label || `Rolagem ${expr}`,
      source: o.source || "Central do Mestre",
      damageType: o.damageType || ui.damageType,
      silent: o.silent,
      silentToast: o.silentToast
    });
  }

  function rollBatchD20(opts) {
    const o = opts || {};
    const count = Math.max(1, Math.min(30, parseInt(o.count, 10) || 4));
    const bonus = Math.trunc(Number(o.bonus) || 0);
    const mode = ["adv", "dis"].includes(o.mode) ? o.mode : "normal";
    const dc = Number.isFinite(Number(o.dc)) && Number(o.dc) > 0 ? Math.trunc(Number(o.dc)) : null;
    const label = String(o.label || "Lote d20").trim() || "Lote d20";

    const results = [];
    let passed = 0;
    let crits = 0;
    let fumbles = 0;

    for (let i = 1; i <= count; i++) {
      const r1 = rollDie(20);
      let kept = r1;
      let dropped = null;
      if (mode === "adv" || mode === "dis") {
        const r2 = rollDie(20);
        kept = mode === "adv" ? Math.max(r1, r2) : Math.min(r1, r2);
        dropped = kept === r1 ? r2 : r1;
      }
      const total = kept + bonus;
      const isCrit = kept === 20;
      const isFumble = kept === 1;
      const ok = dc !== null ? total >= dc : null;
      if (ok) passed++;
      if (isCrit) crits++;
      if (isFumble) fumbles++;
      results.push({ idx: i, kept, dropped, total, isCrit, isFumble, ok });
    }

    const summary = {
      label,
      count,
      bonus,
      mode,
      dc,
      passed,
      failed: dc !== null ? count - passed : 0,
      crits,
      fumbles,
      results
    };
    ui.lastBatch = summary;

    pushHistory({
      label: `${label} (${count}× d20${fmtMod(bonus)})`,
      source: "Lote do Mestre",
      expression: `${count}× 1d20${bonus !== 0 ? fmtMod(bonus) : ""}${dc ? ` vs CD ${dc}` : ""}`,
      total: dc !== null ? `${passed}/${count} ✔` : results.map((r) => r.total).join(", "),
      breakdown: results.map((r) => `#${r.idx}:${r.total}${r.isCrit ? "★" : (r.isFumble ? "💀" : "")}`).join(" • "),
      mode,
      isCrit: crits > 0,
      isFumble: fumbles > 0
    });

    playSfx(crits > 0 ? "crit" : "dice");
    if (ui.isOpen && drawerBackdropEl) renderDrawerBody();
    return summary;
  }

  /* --------------------------------------------------------------------------
     5. TABELAS INFORMATIVAS DE CRÍTICOS BRUTAIS (5 NEUTROS + 13 TABELAS d100)
     (Acessível a Jogadores e Mestre — Consulta Limpa p/ Dado Físico na Mesa)
     -------------------------------------------------------------------------- */
  function openBrutalCritModal(initialDamageType, contextLabel) {
    const sh = getShell();
    const rules = getExtraRules();
    if (!sh || typeof sh.openDialog !== "function") return;

    if (!rules || typeof rules.getBrutalCritTable !== "function") {
      toast("⚠️ Tabelas de Críticos Brutais (`regras-adicionais.js`) não carregadas.");
      return;
    }

    let currentType = rules.resolveDamageTypeKey
      ? rules.resolveDamageTypeKey(initialDamageType || ui.damageType || "cortante")
      : (initialDamageType || "cortante");
    let lookupRoll = "";
    const gmMode = isGmUnlocked();

    const renderBody = (body) => {
      if (!body) return;
      const types = getDamageTypesList();
      const neutrals = Array.isArray(rules.NEUTRAL_CRIT_EFFECTS) ? rules.NEUTRAL_CRIT_EFFECTS : [];
      const table = rules.getBrutalCritTable(currentType) || { rows: [], meta: { icon: "💥", name: currentType } };

      const rollNum = lookupRoll !== "" ? Math.max(1, Math.min(100, parseInt(lookupRoll, 10) || 0)) : 0;
      const matchedRow = rollNum > 0
        ? (table.rows || []).find((row) => rollNum >= row.min && rollNum <= row.max) || null
        : null;

      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.65rem;">
          <div class="parchment-box" style="border-color:var(--wax);">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Críticos Brutais — Consulta Rápida${contextLabel ? ` (${esc(contextLabel)})` : ""}</strong>
              <span class="badge badge-wax">20 Natural • Tabelas Informativas</span>
            </div>
            <p class="muted-note" style="font-size:0.78rem; margin:0 0 0.5rem;">
              Ao acertar um <strong>Crítico</strong>, dobre os dados de dano e escolha <strong>1 Efeito Neutro</strong> garantido OU role <strong>1d100 físico</strong> na mesa e consulte o resultado na tabela do tipo de dano.
            </p>
            <div class="field-pair" style="align-items:end;">
              <label for="bc-dmg-type">Tipo de Dano (13 Tabelas)
                <select id="bc-dmg-type">
                  ${types.map((t) => `<option value="${esc(t.id)}" ${t.id === currentType ? "selected" : ""}>${esc(t.name)}</option>`).join("")}
                </select>
              </label>
              <label for="bc-d100-lookup">Localizar resultado do d100 (1–100)
                <div class="inline-controls">
                  <input type="number" id="bc-d100-lookup" min="1" max="100" value="${esc(lookupRoll)}" placeholder="Ex.: 67" style="flex:1;">
                  ${gmMode ? `<button type="button" id="btn-bc-gm-roll" class="btn btn-wax btn-sm" title="Sortear d100 pelo Mestre">d100</button>` : ""}
                </div>
              </label>
            </div>
          </div>

          ${matchedRow ? `
            <div class="parchment-box" style="border:2px solid var(--gold); background:rgba(181, 131, 40, 0.16);">
              <div class="box-header" style="margin-bottom:0.25rem;">
                <strong>${esc(table.meta.icon)} ${esc(matchedRow.title)}</strong>
                <span class="badge badge-wax">d100 = ${rollNum} (Faixa ${String(matchedRow.min).padStart(2, "0")}–${String(matchedRow.max).padStart(2, "0")})</span>
              </div>
              <p style="font-size:0.86rem; margin:0.2rem 0;">${esc(matchedRow.effect)}</p>
            </div>` : ""}

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>⚖️ 5 Efeitos Críticos Neutros (Escolha Garantida)</strong>
              <span class="badge badge-emerald">Sem d100</span>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.28rem;">
              ${neutrals.map((n) => `
                <div style="padding:0.35rem 0.48rem; border-radius:6px; border:1px solid var(--border); background:var(--parchment-card-strong);">
                  <strong style="font-size:0.82rem;">• ${esc(n.name)}:</strong>
                  <span style="font-size:0.78rem;">${esc(n.summary)}</span>
                </div>`).join("")}
            </div>
          </div>

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>📜 Tabela Completa: ${esc(table.meta.icon)} ${esc(table.meta.name)} (01–100)</strong>
              <span class="badge badge-ink">${(table.rows || []).length} faixas</span>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.25rem; font-size:0.79rem;">
              ${(table.rows || []).map((row) => {
                const isHit = matchedRow && matchedRow.min === row.min && matchedRow.max === row.max;
                return `
                  <div style="padding:0.32rem 0.45rem; border-radius:6px; border:1px solid ${isHit ? "var(--gold)" : "var(--border)"}; ${isHit ? "background:rgba(181,131,40,0.22); font-weight:600;" : ""}">
                    <strong>[${String(row.min).padStart(2, "0")}–${String(row.max).padStart(2, "0")}] ${esc(row.title)}:</strong> ${esc(row.effect)}
                  </div>`;
              }).join("")}
            </div>
          </div>
        </div>
      `;

      body.querySelector("#bc-dmg-type").onchange = (e) => {
        currentType = e.target.value;
        ui.damageType = currentType;
        playSfx("click");
        renderBody(body);
      };

      const inpLookup = body.querySelector("#bc-d100-lookup");
      if (inpLookup) {
        inpLookup.oninput = (e) => {
          lookupRoll = e.target.value;
          const pos = e.target.selectionStart;
          renderBody(body);
          const re = body.querySelector("#bc-d100-lookup");
          if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
        };
      }

      const gmRollBtn = body.querySelector("#btn-bc-gm-roll");
      if (gmRollBtn && gmMode) {
        gmRollBtn.onclick = () => {
          const rolled = rollDie(100);
          lookupRoll = String(rolled);
          playSfx("crit");
          const hit = (table.rows || []).find((row) => rolled >= row.min && rolled <= row.max);
          if (hit) {
            recordExternalRoll({
              label: `Crítico Brutal (${table.meta.name}): ${hit.title}`,
              source: contextLabel || "Tabela d100 (Mestre)",
              expression: "1d100",
              total: rolled,
              breakdown: `[${String(hit.min).padStart(2, "0")}–${String(hit.max).padStart(2, "0")}] ${hit.effect}`,
              isCrit: true,
              damageType: currentType
            });
          }
          renderBody(body);
        };
      }
    };

    const body = sh.openDialog("Tabelas de Críticos Brutais", "", "modal-md");
    renderBody(body);
  }

  /* --------------------------------------------------------------------------
     6. GAVETA FLUTUANTE EXCLUSIVA DO MESTRE (DADOS, LOTE & AUDITORIA χ²)
     -------------------------------------------------------------------------- */
  function injectDrawerStyles() {
    if (!global.document || global.document.getElementById("la-dice-drawer-v72-style")) return;
    const style = global.document.createElement("style");
    style.id = "la-dice-drawer-v72-style";
    style.textContent = `
      .dice-drawer-backdrop {
        position: fixed;
        inset: 0;
        z-index: 250;
        background: rgba(12, 8, 6, 0.56);
        display: flex;
        justify-content: flex-end;
      }
      .dice-drawer-panel {
        width: min(430px, 100vw);
        height: 100%;
        display: flex;
        flex-direction: column;
        background: linear-gradient(180deg, var(--parchment-light), var(--parchment-base));
        border-left: 2px solid var(--gold);
        box-shadow: -10px 0 32px rgba(0, 0, 0, 0.5);
        animation: laDiceSlideIn 0.16s ease-out;
      }
      @keyframes laDiceSlideIn {
        from { transform: translateX(28px); opacity: 0.7; }
        to   { transform: translateX(0); opacity: 1; }
      }
      .dice-drawer-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: calc(0.68rem + env(safe-area-inset-top, 0px)) 0.85rem 0.65rem;
        background: var(--leather-dark);
        color: var(--gold-bright);
        border-bottom: 2px solid var(--gold);
      }
      .dice-drawer-head h3 { color: var(--gold-bright); font-size: 0.98rem; margin: 0; }
      .dice-drawer-body {
        flex: 1;
        overflow-y: auto;
        padding: 0.75rem 0.85rem calc(1rem + env(safe-area-inset-bottom, 0px));
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
      }
      .dice-pad-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 0.38rem;
      }
      .dice-pad-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 46px;
        padding: 0.35rem 0.25rem;
        border-radius: var(--radius-sm);
        border: 1.5px solid var(--border-strong);
        background: var(--parchment-card-strong);
        color: var(--ink);
        font-weight: 800;
        font-size: 0.88rem;
        cursor: pointer;
      }
      .dice-pad-btn:hover { border-color: var(--wax); background: var(--parchment-warm); }
      .dice-pad-btn.d20-accent {
        background: var(--wax);
        color: #ffffff;
        border-color: var(--gold-bright);
      }
      .dice-result-hero {
        text-align: center;
        padding: 0.65rem 0.75rem;
        border-radius: var(--radius-md);
        border: 2px solid var(--gold);
        background: var(--parchment-card-strong);
      }
      .dice-result-hero.crit {
        border-color: var(--gold-bright);
        box-shadow: 0 0 0 2px rgba(223, 177, 79, 0.35);
      }
      .dice-result-hero.fumble {
        border-color: var(--wax);
        background: rgba(143, 29, 36, 0.08);
      }
      .dice-result-number {
        font-family: var(--font-serif);
        font-size: 2.1rem;
        font-weight: 900;
        line-height: 1.05;
        color: var(--ink);
      }
      .dice-hist-item {
        padding: 0.42rem 0.52rem;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border);
        border-left: 3px solid var(--gold);
        background: var(--parchment-card-strong);
        font-size: 0.78rem;
      }
      .dice-hist-item.crit { border-left-color: var(--emerald); }
      .dice-hist-item.fumble { border-left-color: var(--wax); }
      .dice-audit-bars {
        display: grid;
        grid-template-columns: repeat(10, minmax(0, 1fr));
        gap: 0.2rem;
        align-items: end;
        margin-top: 0.45rem;
      }
      .dice-audit-cell {
        text-align: center;
        font-size: 0.65rem;
      }
      .dice-audit-bar {
        width: 100%;
        border-radius: 3px 3px 0 0;
        background: var(--emerald);
        min-height: 6px;
      }
      html[data-theme-tone="dark"] .dice-drawer-panel {
        background: linear-gradient(180deg, var(--la-parch-base, #1d1814), var(--la-parch-warm, #16120f));
        color: var(--la-ink, #efe4d1);
      }
      html[data-theme-tone="dark"] .dice-pad-btn,
      html[data-theme-tone="dark"] .dice-result-hero,
      html[data-theme-tone="dark"] .dice-hist-item {
        background: var(--la-card-surface, #231d18);
        color: var(--la-ink, #efe4d1);
        border-color: var(--la-gold-hairline, #8c6f3b);
      }
      html[data-theme-tone="dark"] .dice-pad-btn:hover {
        background: var(--la-card-sub-surface, #2c241d);
        border-color: var(--la-gold-bright, #e0bd6d);
      }
      html[data-theme-tone="dark"] .dice-result-number {
        color: var(--la-gold-bright, #f0d28b);
      }
    `;
    global.document.head.appendChild(style);
  }

  function renderDrawerBody() {
    if (!drawerBackdropEl) return;
    const body = drawerBackdropEl.querySelector("#la-dice-drawer-body");
    if (!body) return;

    const last = ui.lastResult || gmSessionHistory[0] || null;
    const dmgTypes = getDamageTypesList();

    let panelHtml = "";

    if (ui.activePanel === "quick") {
      panelHtml = `
        <div class="parchment-box" style="padding:0.6rem 0.7rem;">
          <div class="mini-label" style="margin-bottom:0.3rem;">Modo do d20</div>
          <div class="segmented wrap full-width" style="justify-content:space-between; margin-bottom:0.45rem;">
            <button type="button" class="seg-btn ${ui.mode === "dis" ? "active" : ""}" data-dice-mode="dis" style="flex:1;">▼ Desvant.</button>
            <button type="button" class="seg-btn ${ui.mode === "normal" ? "active" : ""}" data-dice-mode="normal" style="flex:1;">Normal</button>
            <button type="button" class="seg-btn ${ui.mode === "adv" ? "active" : ""}" data-dice-mode="adv" style="flex:1;">▲ Vantagem</button>
          </div>

          <div class="tactical-checks" style="margin-bottom:0.5rem;">
            <label class="check-pill" for="dice-chk-reroll1">
              <input type="checkbox" id="dice-chk-reroll1" ${ui.rerollOnes ? "checked" : ""}>
              <span>🍀 Rerrolar 1s</span>
            </label>
          </div>

          <div class="inline-controls wrap" style="justify-content:space-between; margin-bottom:0.45rem;">
            <span class="mini-label">Qtd:</span>
            <div class="inline-controls">
              <button type="button" class="btn btn-ink btn-sm" id="btn-dice-qty-sub">−</button>
              <input type="number" id="inp-dice-qty" min="1" max="50" value="${ui.qty}" style="width:52px; text-align:center;">
              <button type="button" class="btn btn-ink btn-sm" id="btn-dice-qty-add">+</button>
            </div>
            <span class="mini-label">Bônus:</span>
            <div class="inline-controls">
              <button type="button" class="btn btn-ink btn-sm" data-dice-bmod="-5">−5</button>
              <button type="button" class="btn btn-ink btn-sm" data-dice-bmod="-1">−1</button>
              <input type="number" id="inp-dice-bonus" value="${ui.bonus}" style="width:56px; text-align:center;">
              <button type="button" class="btn btn-ink btn-sm" data-dice-bmod="1">+1</button>
              <button type="button" class="btn btn-ink btn-sm" data-dice-bmod="5">+5</button>
            </div>
          </div>

          <div class="dice-pad-grid">
            ${QUICK_DICE.map((s) => `
              <button type="button" class="dice-pad-btn ${s === 20 ? "d20-accent" : ""}" data-dice-roll-sides="${s}">
                <span>${ui.qty > 1 && s !== 20 ? `${ui.qty}d${s}` : `d${s}`}</span>
                ${ui.bonus !== 0 ? `<small style="font-size:0.68rem; opacity:0.85;">${fmtMod(ui.bonus)}</small>` : ""}
              </button>`).join("")}
            <button type="button" class="dice-pad-btn" id="btn-dice-open-brutal" style="border-color:var(--wax); color:var(--wax-dark);" title="Consultar Tabelas de Críticos Brutais">
              <span>💥</span>
              <small style="font-size:0.65rem;">Críticos</small>
            </button>
          </div>
        </div>

        <div class="parchment-box" style="padding:0.6rem 0.7rem;">
          <div class="mini-label" style="margin-bottom:0.25rem;">Fórmula Avançada (<code>4d6kh3</code>, <code>2d20kl1</code>, <code>2d6r1</code>, <code>1d8!</code>)</div>
          <div class="inline-controls" style="margin-bottom:0.4rem;">
            <input type="text" id="inp-dice-formula" value="${esc(ui.formulaText)}" placeholder="Ex.: 4d6kh3 ou 2d6+1d4+5" style="flex:1;">
            <button type="button" id="btn-dice-run-formula" class="btn btn-gold btn-sm">🎲 Rolar</button>
          </div>
          <label for="sel-dice-dmgtype" class="inline-field" style="width:100%; font-size:0.76rem;">
            Tabela de Crítico:
            <select id="sel-dice-dmgtype" style="flex:1;">
              ${dmgTypes.map((t) => `<option value="${esc(t.id)}" ${t.id === ui.damageType ? "selected" : ""}>${esc(t.icon)} ${esc(t.name)}</option>`).join("")}
            </select>
          </label>
        </div>`;
    } else if (ui.activePanel === "batch") {
      const b = ui.lastBatch;
      panelHtml = `
        <div class="parchment-box" style="padding:0.6rem 0.7rem;">
          <div class="mini-label" style="margin-bottom:0.35rem;">⚔️ Rolagem em Lote (Iniciativa / Salvaguardas de Grupo)</div>
          <label for="inp-batch-label" class="mini-label" style="display:block; margin-bottom:0.35rem;">Rótulo
            <input type="text" id="inp-batch-label" value="${esc(ui.batchLabel)}" style="width:100%; margin-top:0.15rem;">
          </label>
          <div class="field-pair" style="grid-template-columns:repeat(3, minmax(0,1fr)); margin-bottom:0.45rem;">
            <label for="inp-batch-count">Criaturas
              <input type="number" id="inp-batch-count" min="1" max="30" value="${ui.batchCount}">
            </label>
            <label for="inp-batch-bonus">Bônus
              <input type="number" id="inp-batch-bonus" value="${ui.batchBonus}">
            </label>
            <label for="inp-batch-dc">CD (opcional)
              <input type="number" id="inp-batch-dc" min="0" max="40" value="${ui.batchDc}">
            </label>
          </div>
          <div class="segmented wrap full-width" style="margin-bottom:0.5rem;">
            <button type="button" class="seg-btn ${ui.batchMode === "dis" ? "active" : ""}" data-batch-mode="dis" style="flex:1;">▼ Desvant.</button>
            <button type="button" class="seg-btn ${ui.batchMode === "normal" ? "active" : ""}" data-batch-mode="normal" style="flex:1;">Normal</button>
            <button type="button" class="seg-btn ${ui.batchMode === "adv" ? "active" : ""}" data-batch-mode="adv" style="flex:1;">▲ Vantagem</button>
          </div>
          <button type="button" id="btn-batch-run" class="btn btn-wax full-width">🎲 Rolar ${ui.batchCount}× d20${fmtMod(ui.batchBonus)}</button>

          ${b ? `
            <div style="margin-top:0.55rem; padding-top:0.45rem; border-top:1px dashed var(--border);">
              <div class="box-header" style="margin-bottom:0.35rem;">
                <strong>${esc(b.label)}</strong>
                ${b.dc ? `<span class="badge badge-emerald">✔ ${b.passed} passou • ✕ ${b.failed} falhou (CD ${b.dc})</span>` : `<span class="badge badge-gold">${b.count} rolagens</span>`}
              </div>
              <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(74px, 1fr)); gap:0.28rem;">
                ${b.results.map((r) => `
                  <div style="padding:0.28rem 0.35rem; border-radius:5px; text-align:center; border:1px solid ${r.ok === true ? "var(--emerald)" : (r.ok === false ? "var(--wax)" : "var(--border)")}; background:var(--parchment-card-strong); font-size:0.78rem;">
                    <div class="muted-note" style="font-size:0.66rem;">#${r.idx} (${r.kept}${r.dropped != null ? `/${r.dropped}` : ""})</div>
                    <strong>${r.total}${r.isCrit ? "★" : (r.isFumble ? "💀" : "")}</strong>
                  </div>`).join("")}
              </div>
            </div>` : ""}
        </div>`;
    } else {
      const a = ui.lastAudit;
      panelHtml = `
        <div class="parchment-box" style="padding:0.6rem 0.7rem;">
          <div class="box-header" style="margin-bottom:0.3rem;">
            <strong>📊 Auditoria Estatística do Motor</strong>
            <span class="badge badge-emerald">Zero Viés</span>
          </div>
          <p class="muted-note" style="font-size:0.76rem; margin:0 0 0.5rem;">
            Fonte de entropia: <strong>${esc(entropySource)}</strong> com <em>Rejection Sampling</em> (32-bit pool) e <em>Fisher-Yates</em> para listas.
          </p>
          <button type="button" id="btn-dice-run-audit" class="btn btn-gold full-width">🧪 Rodar 10.000 d20 (Teste χ²)</button>

          ${a ? `
            <div style="margin-top:0.55rem; font-size:0.78rem;">
              <div class="tag-list" style="margin-bottom:0.35rem;">
                <span class="badge ${a.isUniform ? "badge-emerald" : "badge-wax"}">${a.isUniform ? "✅ Uniforme (p > 0.05)" : "⚠️ Desvio"}</span>
                <span class="badge badge-ink">Média: ${a.mean} (esp. 10.50)</span>
                <span class="badge badge-steel">χ² = ${a.chiSquare}</span>
              </div>
              <div class="muted-note" style="font-size:0.73rem;">Faixa por face: ${a.minCount}–${a.maxCount} (esperado: ${a.expected})</div>
              <div class="dice-audit-bars">
                ${a.counts.map((cnt, idx) => {
                  const h = Math.max(8, Math.round((cnt / Math.max(1, a.maxCount)) * 46));
                  return `<div class="dice-audit-cell" title="Face ${idx + 1}: ${cnt} vezes"><div class="dice-audit-bar" style="height:${h}px;"></div><span>${idx + 1}</span></div>`;
                }).join("")}
              </div>
            </div>` : ""}
        </div>`;
    }

    body.innerHTML = `
      ${last ? `
        <div class="dice-result-hero ${last.isCrit ? "crit" : (last.isFumble ? "fumble" : "")}">
          <div class="mini-label">${esc(last.label)} • ${esc(last.source)}</div>
          <div class="dice-result-number">${esc(last.total)}</div>
          <div class="muted-note" style="font-size:0.77rem; margin-top:0.15rem;">
            ${esc(last.breakdown || last.expression)}
            ${last.isCrit ? ` <span class="badge badge-gold">🌟 CRÍTICO!</span>` : ""}
            ${last.isFumble ? ` <span class="badge badge-wax">💀 1 NATURAL</span>` : ""}
          </div>
          ${last.isCrit ? `
            <div style="margin-top:0.45rem;">
              <button type="button" id="btn-dice-open-crit-last" class="btn btn-wax btn-sm">💥 Consultar Tabela Crítico Brutal</button>
            </div>` : ""}
        </div>` : `
        <div class="parchment-box" style="text-align:center; padding:0.55rem;">
          <span class="muted-note">Central de rolagens exclusiva do Mestre.</span>
        </div>`}

      <div class="segmented wrap full-width">
        <button type="button" class="seg-btn ${ui.activePanel === "quick" ? "active" : ""}" data-dice-panel="quick" style="flex:1;">Dados</button>
        <button type="button" class="seg-btn ${ui.activePanel === "batch" ? "active" : ""}" data-dice-panel="batch" style="flex:1;">Lote</button>
        <button type="button" class="seg-btn ${ui.activePanel === "audit" ? "active" : ""}" data-dice-panel="audit" style="flex:1;">Estatística</button>
      </div>

      ${panelHtml}

      <div class="parchment-box" style="padding:0.6rem 0.7rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <strong>Histórico do Mestre (${gmSessionHistory.length})</strong>
          <button type="button" id="btn-dice-clear-hist" class="btn btn-ink btn-sm" ${!gmSessionHistory.length ? "disabled" : ""}>Limpar</button>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.32rem;">
          ${gmSessionHistory.length ? gmSessionHistory.map((h) => `
            <div class="dice-hist-item ${h.isCrit ? "crit" : (h.isFumble ? "fumble" : "")}">
              <div style="display:flex; justify-content:space-between; gap:0.4rem; align-items:center;">
                <strong>${esc(h.label)}</strong>
                <span class="badge ${h.isCrit ? "badge-gold" : (h.isFumble ? "badge-wax" : "badge-ink")}">${esc(h.total)}</span>
              </div>
              <div class="muted-note" style="font-size:0.72rem; margin-top:0.1rem;">
                [${esc(h.time)}] ${esc(h.source)} • ${esc(h.breakdown || h.expression)}
              </div>
            </div>`).join("") : `<div class="muted-note" style="text-align:center; padding:0.4rem;">Nenhuma rolagem registrada na sessão.</div>`}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-dice-panel]").forEach((b) => {
      b.onclick = () => { ui.activePanel = b.dataset.dicePanel; playSfx("click"); renderDrawerBody(); };
    });

    if (ui.activePanel === "quick") {
      body.querySelectorAll("[data-dice-mode]").forEach((b) => {
        b.onclick = () => { ui.mode = b.dataset.diceMode; playSfx("click"); renderDrawerBody(); };
      });
      body.querySelector("#dice-chk-reroll1").onchange = (e) => { ui.rerollOnes = e.target.checked; playSfx("click"); };

      const qtyInp = body.querySelector("#inp-dice-qty");
      body.querySelector("#btn-dice-qty-sub").onclick = () => { ui.qty = Math.max(1, ui.qty - 1); renderDrawerBody(); };
      body.querySelector("#btn-dice-qty-add").onclick = () => { ui.qty = Math.min(50, ui.qty + 1); renderDrawerBody(); };
      qtyInp.onchange = () => { ui.qty = Math.max(1, Math.min(50, parseInt(qtyInp.value, 10) || 1)); renderDrawerBody(); };

      const bonInp = body.querySelector("#inp-dice-bonus");
      body.querySelectorAll("[data-dice-bmod]").forEach((b) => {
        b.onclick = () => { ui.bonus = Math.trunc(ui.bonus + (parseInt(b.dataset.diceBmod, 10) || 0)); renderDrawerBody(); };
      });
      bonInp.onchange = () => { ui.bonus = Math.trunc(parseInt(bonInp.value, 10) || 0); renderDrawerBody(); };

      body.querySelectorAll("[data-dice-roll-sides]").forEach((b) => {
        b.onclick = () => rollSingleDie(parseInt(b.dataset.diceRollSides, 10) || 20);
      });

      const fInp = body.querySelector("#inp-dice-formula");
      const runF = () => {
        ui.formulaText = fInp.value.trim();
        if (!ui.formulaText) return;
        const res = rollFormula(ui.formulaText, { rerollOnes: ui.rerollOnes, damageType: ui.damageType });
        if (!res) toast("⚠️ Fórmula inválida. Ex.: <code>4d6kh3</code>, <code>2d6+4</code> ou <code>1d20+1d4+5</code>.");
      };
      body.querySelector("#btn-dice-run-formula").onclick = runF;
      fInp.onkeydown = (e) => { if (e.key === "Enter") runF(); };
      fInp.oninput = (e) => { ui.formulaText = e.target.value; };

      body.querySelector("#sel-dice-dmgtype").onchange = (e) => { ui.damageType = e.target.value; };
      body.querySelector("#btn-dice-open-brutal").onclick = () => {
        closeDrawer();
        openBrutalCritModal(ui.damageType, "Consulta do Mestre");
      };
    } else if (ui.activePanel === "batch") {
      body.querySelector("#inp-batch-label").oninput = (e) => { ui.batchLabel = e.target.value; };
      body.querySelector("#inp-batch-count").onchange = (e) => { ui.batchCount = Math.max(1, Math.min(30, parseInt(e.target.value, 10) || 1)); renderDrawerBody(); };
      body.querySelector("#inp-batch-bonus").onchange = (e) => { ui.batchBonus = Math.trunc(parseInt(e.target.value, 10) || 0); renderDrawerBody(); };
      body.querySelector("#inp-batch-dc").onchange = (e) => { ui.batchDc = Math.max(0, Math.min(40, parseInt(e.target.value, 10) || 0)); };
      body.querySelectorAll("[data-batch-mode]").forEach((b) => {
        b.onclick = () => { ui.batchMode = b.dataset.batchMode; playSfx("click"); renderDrawerBody(); };
      });
      body.querySelector("#btn-batch-run").onclick = () => {
        rollBatchD20({
          count: ui.batchCount,
          bonus: ui.batchBonus,
          dc: ui.batchDc > 0 ? ui.batchDc : null,
          mode: ui.batchMode,
          label: ui.batchLabel
        });
      };
    } else {
      body.querySelector("#btn-dice-run-audit").onclick = () => {
        ui.lastAudit = runUniformityAudit(10000);
        playSfx("unlock");
        renderDrawerBody();
      };
    }

    const btnCritLast = body.querySelector("#btn-dice-open-crit-last");
    if (btnCritLast && last) {
      btnCritLast.onclick = () => {
        closeDrawer();
        openBrutalCritModal(last.damageType || ui.damageType, last.label);
      };
    }

    const clrBtn = body.querySelector("#btn-dice-clear-hist");
    if (clrBtn) clrBtn.onclick = () => { clearHistory(); playSfx("click"); };
  }

  function openDrawer() {
    if (!isGmUnlocked()) {
      toast("🔒 A Central de Dados digital é exclusiva do <strong>Modo Mestre</strong>. Jogadores usam dados físicos na mesa.");
      return false;
    }
    injectDrawerStyles();
    if (drawerBackdropEl) drawerBackdropEl.remove();

    ui.isOpen = true;
    drawerBackdropEl = global.document.createElement("div");
    drawerBackdropEl.id = "la-dice-drawer-backdrop";
    drawerBackdropEl.className = "dice-drawer-backdrop no-glossary";
    drawerBackdropEl.setAttribute("role", "dialog");
    drawerBackdropEl.setAttribute("aria-modal", "true");
    drawerBackdropEl.setAttribute("aria-label", "Central de Dados do Mestre");

    drawerBackdropEl.innerHTML = `
      <aside class="dice-drawer-panel">
        <div class="dice-drawer-head">
          <h3>Dados do Mestre</h3>
          <button type="button" id="btn-dice-drawer-close" class="btn btn-ink btn-sm" aria-label="Fechar">✕</button>
        </div>
        <div id="la-dice-drawer-body" class="dice-drawer-body"></div>
      </aside>
    `;

    global.document.body.appendChild(drawerBackdropEl);
    playSfx("click");

    drawerBackdropEl.onclick = (e) => { if (e.target === drawerBackdropEl) closeDrawer(); };
    drawerBackdropEl.querySelector("#btn-dice-drawer-close").onclick = closeDrawer;
    renderDrawerBody();
    return true;
  }

  function closeDrawer() {
    ui.isOpen = false;
    if (drawerBackdropEl) {
      drawerBackdropEl.remove();
      drawerBackdropEl = null;
    }
  }

  function toggleDrawer() {
    if (ui.isOpen) { closeDrawer(); return false; }
    return openDrawer();
  }

  function init() {
    if (initialized) return;
    initialized = true;
    injectDrawerStyles();
    refillCsprngPool();

    const st = getStore();
    if (st && typeof st.on === "function") {
      st.on("gm:changed", (ev) => {
        if (ev && !ev.unlocked && ui.isOpen) closeDrawer();
      });
    }

    global.document.addEventListener("keydown", (e) => {
      if (e.altKey && String(e.key || "").toLowerCase() === "d") {
        e.preventDefault();
        toggleDrawer();
      } else if (e.key === "Escape" && ui.isOpen) {
        e.preventDefault();
        closeDrawer();
      }
    });
  }

  const API = {
    init,
    // Núcleo CSPRNG sem viés para todos os geradores do Mestre
    randomUint32,
    randomFloat,
    randomInt,
    rollDie,
    shuffle,
    pick,
    pickWeighted,
    pickNoRepeat,
    clearNoRepeatMemory,
    createSeededRng,
    runUniformityAudit,
    getEntropySource: () => entropySource,

    // Rolagens & Lotes do Mestre
    rollD20,
    rollFormula,
    rollSingleDie,
    rollBatchD20,
    recordExternalRoll,
    getHistory: () => gmSessionHistory.slice(),
    clearHistory,

    // Tabelas Informativas de Críticos Brutais & Gaveta do Mestre
    openBrutalCritModal,
    openBrutalCritReferenceModal: openBrutalCritModal,
    openDrawer,
    closeDrawer,
    toggleDrawer,
    isOpen: () => ui.isOpen
  };

  global.LIVRO_ALMA_DICE = API;
  global.GRIMORIO_RNG = API;
})(window);
