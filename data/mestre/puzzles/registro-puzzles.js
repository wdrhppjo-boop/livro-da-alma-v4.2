/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 7, ENTREGA 7.1: REGISTRO DE PUZZLES & ENIGMAS +
   MOTOR DE 4 MINI-TABULEIROS INTERATIVOS EM SVG
   Arquivo: data/mestre/puzzles/registro-puzzles.js
   Exportação Global: window.LIVRO_ALMA_PUZZLES
   Dependências opcionais (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE — campaign.savedPuzzles)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE)
   Funcionalidades:
     - Registro modular dos lotes de Puzzles (lote-01 + lote-02 = 90 únicos)
     - Persistência de Puzzles Homebrew em `campaign.savedPuzzles`
     - Escalonamento automático de CDs e dano de consequência por Patamar I–IV
     - Motor reutilizável de 4 Mini-Tabuleiros SVG clicáveis para projeção aos
       jogadores sem spoiler:
         1. aneis_runicos       (3 Anéis Rúnicos Giratórios)
         2. alavancas_estatuas  (4 Alavancas / Estátuas em Sequência ou Estados)
         3. lajes_3x3           (Grade de 9 Lajes de Pressão)
         4. balanca_elemental   (Balança Física de Pesos Elementais)
   ============================================================================ */

(function (global) {
  "use strict";

  const TYPES = {
    charada:   { id: "charada",   icon: "📜", label: "Charada Verbal",        badge: "badge-gold" },
    mecanismo: { id: "mecanismo", icon: "⚙️", label: "Mecanismo & Alavancas", badge: "badge-steel" },
    logica:    { id: "logica",    icon: "🔣", label: "Lógica & Runas",        badge: "badge-arcane" },
    elemental: { id: "elemental", icon: "🧪", label: "Elemental & Alquímico", badge: "badge-emerald" },
    ilusao:    { id: "ilusao",    icon: "🪞", label: "Ilusão & Espelhos",     badge: "badge-wax" }
  };

  const DIFFICULTIES = {
    facil:   { id: "facil",   icon: "🟢", label: "Fácil",   dcDelta: -2, dmgDiceCount: [1, 2, 3, 4], dieSides: 8,  badge: "badge-emerald" },
    medio:   { id: "medio",   icon: "🟡", label: "Médio",   dcDelta: 0,  dmgDiceCount: [2, 3, 5, 7], dieSides: 8,  badge: "badge-gold" },
    dificil: { id: "dificil", icon: "🔴", label: "Difícil", dcDelta: 3,  dmgDiceCount: [2, 4, 7, 10],dieSides: 10, badge: "badge-wax" }
  };

  const THEMES = {
    cripta:          { id: "cripta",          icon: "⚰️", label: "Cripta / Catacumba" },
    caverna:         { id: "caverna",         icon: "🕳️", label: "Caverna Natural" },
    fortaleza:       { id: "fortaleza",       icon: "🏰", label: "Fortaleza / Calabouço" },
    ruina_arcana:    { id: "ruina_arcana",    icon: "🔮", label: "Ruína Arcana / Torre" },
    esgoto:          { id: "esgoto",          icon: "🐀", label: "Esgotos & Submundo" },
    mina:            { id: "mina",            icon: "⛏️", label: "Mina Abandonada" },
    templo_submerso: { id: "templo_submerso", icon: "🏛️", label: "Templo Submerso" },
    vulcao:          { id: "vulcao",          icon: "🌋", label: "Cidadela Vulcânica" },
    piramide:        { id: "piramide",        icon: "🏜️", label: "Pirâmide / Tumba Deserto" },
    mansao:          { id: "mansao",          icon: "🏚️", label: "Mansão Assombrada" },
    selva:           { id: "selva",           icon: "🌿", label: "Ruína na Selva" },
    colmeia:         { id: "colmeia",         icon: "🧠", label: "Colmeia Aberrante" }
  };

  const TIERS = [
    { num: 1, label: "Patamar I (Nv. 1–4)",    baseDC: 12 },
    { num: 2, label: "Patamar II (Nv. 5–10)",  baseDC: 14 },
    { num: 3, label: "Patamar III (Nv. 11–16)",baseDC: 16 },
    { num: 4, label: "Patamar IV (Nv. 17–20)", baseDC: 18 }
  ];

  const BOARD_TYPES = {
    aneis_runicos:      { id: "aneis_runicos",      icon: "🌀", label: "Anéis Rúnicos Giratórios" },
    alavancas_estatuas: { id: "alavancas_estatuas", icon: "🕹️", label: "Alavancas / Estátuas" },
    lajes_3x3:          { id: "lajes_3x3",          icon: "♟️", label: "Grade de Lajes 3×3" },
    balanca_elemental:  { id: "balanca_elemental",  icon: "⚖️", label: "Balança de Pesos" }
  };

  const CATALOG = [];
  const BY_ID = {};
  const PACKS = [];

  /* --------------------------------------------------------------------------
     1. UTILITÁRIOS INTERNOS
     -------------------------------------------------------------------------- */
  function getStore() { return global.LIVRO_ALMA_STORE || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.rollDie === "function") return global.LIVRO_ALMA_DICE.rollDie(s);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function normalizePuzzle(raw, sourceLabel) {
    if (!raw || !raw.name) return null;
    const num = Number(raw.num) || (CATALOG.length + 1);
    const id = String(raw.id || `puz_${String(num).padStart(3, "0")}`).trim();
    const type = TYPES[raw.type] ? raw.type : "charada";
    const difficulty = DIFFICULTIES[raw.difficulty] ? raw.difficulty : "medio";
    const themes = Array.isArray(raw.themes) && raw.themes.length
      ? raw.themes.filter((t) => Boolean(THEMES[t]))
      : ["cripta", "ruina_arcana"];

    const hints = Array.isArray(raw.hints) ? raw.hints.slice(0, 3).map((h, idx) => {
      if (typeof h === "string") {
        return { skill: idx === 0 ? "Investigação" : (idx === 1 ? "Arcanismo" : "História"), dcOffset: idx * 2, text: h };
      }
      return {
        skill: h.skill || "Investigação",
        dcOffset: Number(h.dcOffset != null ? h.dcOffset : idx * 2) || 0,
        text: h.text || ""
      };
    }) : [];

    return {
      num,
      id,
      name: String(raw.name).trim(),
      type,
      difficulty,
      themes: themes.length ? themes : ["cripta"],
      readAloud: String(raw.readAloud || "").trim(),
      hints,
      solution: String(raw.solution || "").trim(),
      altSolution: String(raw.altSolution || "Força bruta (Atletismo CD +4) ou magia Dissipar Magia / Arrombar, sofrendo 1 disparo da consequência.").trim(),
      failConsequence: String(raw.failConsequence || "Pulso arcano de rejeição atinge quem manipulou o mecanismo.").trim(),
      failDmgType: String(raw.failDmgType || "Energia").trim(),
      failSave: String(raw.failSave || "TR DES").trim(),
      maxAttempts: Math.max(1, parseInt(raw.maxAttempts, 10) || 3),
      rewardHook: String(raw.rewardHook || "Destranca a passagem selada ou abre o compartimento oculto.").trim(),
      interactiveBoard: raw.interactiveBoard ? JSON.parse(JSON.stringify(raw.interactiveBoard)) : null,
      source: raw.source || sourceLabel || "Livro da Alma v7.0",
      isCustom: Boolean(raw.isCustom)
    };
  }

  function registerPuzzles(list, meta) {
    if (!Array.isArray(list) || !list.length) return 0;
    const m = meta || {};
    let added = 0;
    list.forEach((item) => {
      const p = normalizePuzzle(item, m.source || m.label);
      if (!p || BY_ID[p.id]) return;
      BY_ID[p.id] = p;
      CATALOG.push(p);
      added++;
    });
    CATALOG.sort((a, b) => a.num - b.num);
    PACKS.push({
      packId: m.packId || `puz_pack_${PACKS.length + 1}`,
      label: m.label || "Lote de Puzzles",
      source: m.source || "Livro da Alma v7.0",
      added
    });
    updateCounts();
    return added;
  }

  /* --------------------------------------------------------------------------
     2. PERSISTÊNCIA HOMEBREW EM `campaign.savedPuzzles`
     -------------------------------------------------------------------------- */
  function getSavedPuzzles() {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (!camp || !Array.isArray(camp.savedPuzzles)) return [];
    return camp.savedPuzzles
      .map((raw, idx) => normalizePuzzle(Object.assign({ num: 901 + idx, isCustom: true, source: "Campanha (Homebrew)" }, raw), "Campanha (Homebrew)"))
      .filter(Boolean);
  }

  function saveHomebrewPuzzle(raw) {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (!camp || !raw || !String(raw.name || "").trim()) return { ok: false, reason: "Informe o nome do puzzle." };
    if (!Array.isArray(camp.savedPuzzles)) camp.savedPuzzles = [];

    const existingIdx = raw.id ? camp.savedPuzzles.findIndex((x) => x && x.id === raw.id) : -1;
    const nextNum = existingIdx >= 0
      ? (camp.savedPuzzles[existingIdx].num || (901 + existingIdx))
      : (901 + camp.savedPuzzles.length);

    const normalized = normalizePuzzle(Object.assign({}, raw, {
      id: existingIdx >= 0 ? raw.id : `cpuz_${Date.now().toString(36)}`,
      num: nextNum,
      isCustom: true,
      source: "Campanha (Homebrew)"
    }), "Campanha (Homebrew)");

    if (existingIdx >= 0) camp.savedPuzzles[existingIdx] = normalized;
    else camp.savedPuzzles.unshift(normalized);

    st.save("puzzles:save-homebrew");
    if (global.LIVRO_ALMA_SEARCH && typeof global.LIVRO_ALMA_SEARCH.invalidateIndex === "function") {
      global.LIVRO_ALMA_SEARCH.invalidateIndex();
    }
    return { ok: true, puzzle: normalized };
  }

  function deleteHomebrewPuzzle(id) {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (!camp || !Array.isArray(camp.savedPuzzles)) return false;
    const before = camp.savedPuzzles.length;
    camp.savedPuzzles = camp.savedPuzzles.filter((x) => x && x.id !== id);
    if (camp.savedPuzzles.length !== before) {
      st.save("puzzles:delete-homebrew");
      if (global.LIVRO_ALMA_SEARCH && typeof global.LIVRO_ALMA_SEARCH.invalidateIndex === "function") {
        global.LIVRO_ALMA_SEARCH.invalidateIndex();
      }
      return true;
    }
    return false;
  }

  /* --------------------------------------------------------------------------
     3. CONSULTA, FILTROS, SORTEIO & ESCALONAMENTO POR PATAMAR I–IV
     -------------------------------------------------------------------------- */
  function getAll() {
    const saved = getSavedPuzzles();
    return saved.length ? CATALOG.concat(saved) : CATALOG.slice();
  }

  function getById(id) {
    if (!id) return null;
    if (BY_ID[id]) return BY_ID[id];
    return getSavedPuzzles().find((p) => p.id === id) || null;
  }

  function filterPuzzles(opts) {
    const o = opts || {};
    const q = norm(o.query || "");
    const type = o.type && o.type !== "all" ? o.type : null;
    const difficulty = o.difficulty && o.difficulty !== "all" ? o.difficulty : null;
    const theme = o.theme && o.theme !== "all" ? o.theme : null;
    const onlyInteractive = Boolean(o.onlyInteractive);
    const onlySaved = Boolean(o.onlySaved);

    return getAll().filter((p) => {
      if (onlySaved && !p.isCustom) return false;
      if (onlyInteractive && !p.interactiveBoard) return false;
      if (type && p.type !== type) return false;
      if (difficulty && p.difficulty !== difficulty) return false;
      if (theme && !p.themes.includes(theme)) return false;
      if (q) {
        const hay = norm(`#${p.num} ${p.name} ${p.type} ${p.difficulty} ${p.readAloud} ${p.solution} ${p.themes.join(" ")} ${p.failDmgType}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function rollRandomPuzzle(opts) {
    const pool = filterPuzzles(opts);
    const list = pool.length ? pool : getAll();
    if (!list.length) return null;
    return list[rollDie(list.length) - 1] || list[0];
  }

  function scalePuzzleForTier(puzzle, tierNum) {
    const tNum = Math.max(1, Math.min(4, parseInt(tierNum, 10) || 1));
    const tierObj = TIERS[tNum - 1] || TIERS[0];
    const diffObj = DIFFICULTIES[(puzzle && puzzle.difficulty) || "medio"] || DIFFICULTIES.medio;

    const baseDC = Math.max(9, Math.min(24, tierObj.baseDC + diffObj.dcDelta));
    const diceCount = diffObj.dmgDiceCount[tNum - 1] || 2;
    const dieSides = diffObj.dieSides || 8;
    const dmgExpr = `${diceCount}d${dieSides}`;
    const avgDmg = Math.round(diceCount * ((dieSides + 1) / 2));

    const hintDCs = (puzzle && puzzle.hints ? puzzle.hints : []).map((h, idx) => ({
      skill: h.skill || "Investigação",
      dc: Math.max(8, baseDC - 2 + (h.dcOffset != null ? Number(h.dcOffset) : idx * 2)),
      text: h.text
    }));

    return {
      tierNum: tNum,
      tierLabel: tierObj.label,
      baseDC,
      saveDC: baseDC,
      altDC: Math.min(26, baseDC + 3),
      dmgExpr,
      avgDmg,
      hintDCs
    };
  }

  /* --------------------------------------------------------------------------
     4. MOTOR DOS 4 MINI-TABULEIROS INTERATIVOS EM SVG (ZERO-SPOILER P/ JOGADORES)
     -------------------------------------------------------------------------- */
  function createBoardInitialState(board) {
    if (!board || !board.kind) return {};
    if (board.kind === "aneis_runicos") {
      const rings = board.rings || [];
      return {
        rotations: rings.map((r, i) => (r.startRot != null ? Number(r.startRot) % 4 : (i + 1) % 4)),
        solved: false
      };
    }
    if (board.kind === "alavancas_estatuas") {
      const mode = board.mode || "sequence";
      const items = board.items || [];
      if (mode === "states") {
        return {
          states: items.map((it) => Number(it.startState) || 0),
          solved: false
        };
      }
      return { sequence: [], solved: false };
    }
    if (board.kind === "lajes_3x3") {
      return { selected: [], solved: false };
    }
    if (board.kind === "balanca_elemental") {
      const weights = board.weights || [];
      const sides = {};
      weights.forEach((w, i) => { sides[i] = w.startSide || "tray"; }); // "tray" | "left" | "right"
      return { sides, solved: false };
    }
    return { solved: false };
  }

  function evaluateBoardState(board, state) {
    if (!board || !state) return { solved: false, detail: "Tabuleiro inválido." };

    if (board.kind === "aneis_runicos") {
      const rings = board.rings || [];
      const ok = rings.every((r, idx) => {
        const rot = ((Number(state.rotations[idx]) || 0) % 4 + 4) % 4;
        const target = ((Number(r.targetRot) || 0) % 4 + 4) % 4;
        return rot === target;
      });
      const currentTops = rings.map((r, idx) => {
        const syms = r.symbols || ["☀", "☽", "★", "❖"];
        const rot = ((Number(state.rotations[idx]) || 0) % 4 + 4) % 4;
        const topIdx = (4 - rot) % 4;
        return syms[topIdx] || "?";
      }).join(" • ");
      return { solved: ok, detail: `Alinhamento atual no ponteiro: ${currentTops}` };
    }

    if (board.kind === "alavancas_estatuas") {
      const mode = board.mode || "sequence";
      const items = board.items || [];
      if (mode === "states") {
        const ok = items.every((it, idx) => Number(state.states[idx]) === Number(it.targetState));
        const desc = items.map((it, idx) => {
          const stLabels = it.stateLabels || ["Baixo", "Cima"];
          return `${it.label}: ${stLabels[state.states[idx]] || state.states[idx]}`;
        }).join(" | ");
        return { solved: ok, detail: desc };
      }
      const targetSeq = Array.isArray(board.targetSequence) ? board.targetSequence : [0, 1, 2, 3];
      const cur = Array.isArray(state.sequence) ? state.sequence : [];
      const ok = cur.length === targetSeq.length && cur.every((v, i) => Number(v) === Number(targetSeq[i]));
      const desc = cur.map((idx) => (items[idx] && items[idx].label) || `#${idx + 1}`).join(" → ") || "nenhuma ativada";
      return { solved: ok, detail: `Ordem acionada: ${desc}` };
    }

    if (board.kind === "lajes_3x3") {
      const target = Array.isArray(board.targetCells) ? board.targetCells.map(Number).sort((a, b) => a - b) : [0, 4, 8];
      const cur = Array.isArray(state.selected) ? state.selected.map(Number).sort((a, b) => a - b) : [];
      const ok = cur.length === target.length && cur.every((v, i) => v === target[i]);
      const labels = board.cells || [];
      const desc = cur.map((i) => labels[i] || `#${i + 1}`).join(", ") || "nenhuma laje pisada";
      return { solved: ok, detail: `Lajes pressionadas: ${desc}` };
    }

    if (board.kind === "balanca_elemental") {
      const weights = board.weights || [];
      let leftW = Number(board.fixedLeftWeight) || 0;
      let rightW = Number(board.fixedRightWeight) || 0;
      let placedCount = 0;
      weights.forEach((w, idx) => {
        const side = state.sides[idx] || "tray";
        if (side === "left") { leftW += Number(w.mass) || 1; placedCount++; }
        else if (side === "right") { rightW += Number(w.mass) || 1; placedCount++; }
      });
      const minPlaced = Number(board.minPlaced) || 2;
      const requireAll = Boolean(board.requireAll);
      const enough = requireAll ? (placedCount === weights.length) : (placedCount >= minPlaced);
      const balanced = leftW === rightW && leftW > 0;
      const ok = enough && balanced;
      return {
        solved: ok,
        detail: `Prato Esq. ${leftW} vs Prato Dir. ${rightW} (${placedCount}/${weights.length} peças na balança)`
      };
    }

    return { solved: false, detail: "" };
  }

  function renderRingsSvg(board, state) {
    const rings = board.rings || [];
    const radii = [122, 86, 52];
    const fills = ["#1e1b2e", "#282340", "#332c52"];
    const strokeCol = state.solved ? "#22c55e" : "#eab308";

    const ringsHtml = rings.map((r, rIdx) => {
      const rad = radii[rIdx] || (120 - rIdx * 34);
      const rotDeg = ((Number(state.rotations[rIdx]) || 0) % 4) * 90;
      const syms = r.symbols || ["☀", "☽", "★", "❖"];
      const positions = [
        { x: 0, y: -(rad - 15) },
        { x: rad - 15, y: 0 },
        { x: 0, y: rad - 15 },
        { x: -(rad - 15), y: 0 }
      ];
      return `
        <g data-puz-ring="${rIdx}" style="cursor:pointer;">
          <circle cx="0" cy="0" r="${rad}" fill="${fills[rIdx] || "#242038"}" stroke="${strokeCol}" stroke-width="${state.solved ? 2.6 : 1.6}"/>
          <g transform="rotate(${rotDeg})">
            ${positions.map((pos, sIdx) => `
              <g transform="translate(${pos.x}, ${pos.y}) rotate(${-rotDeg})">
                <circle cx="0" cy="0" r="13" fill="rgba(15,12,24,0.82)" stroke="rgba(250,204,21,0.55)" stroke-width="1"/>
                <text x="0" y="5" text-anchor="middle" fill="#fef08a" font-size="14" font-weight="700" font-family="sans-serif">${esc(syms[sIdx] || "•")}</text>
              </g>`).join("")}
          </g>
        </g>`;
    }).join("");

    return `
      <svg viewBox="0 0 320 290" width="100%" style="max-width:340px; display:block; margin:0 auto; background:#0d0b14; border-radius:10px; border:1.5px solid ${strokeCol};">
        <g transform="translate(160, 152)">
          ${ringsHtml}
          <circle cx="0" cy="0" r="20" fill="${state.solved ? "#15803d" : "#4c1d95"}" stroke="#fde047" stroke-width="1.5"/>
          <text x="0" y="5" text-anchor="middle" fill="#fff" font-size="13">${state.solved ? "✓" : "✦"}</text>
        </g>
        <!-- Seta dourada no topo indicando a linha de alinhamento -->
        <polygon points="160,26 151,10 169,10" fill="${state.solved ? "#22c55e" : "#facc15"}"/>
        <text x="160" y="282" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">Clique em cada anel para girar 90° e alinhar sob a seta dourada</text>
      </svg>`;
  }

  function renderLeversSvg(board, state) {
    const items = board.items || [];
    const mode = board.mode || "sequence";
    const strokeCol = state.solved ? "#22c55e" : "#d97706";
    const count = Math.max(1, items.length);
    const spacing = 360 / count;

    const colsHtml = items.map((it, idx) => {
      const cx = Math.round(spacing * idx + spacing / 2);
      let activeLabel = "";
      let isUp = false;
      let orderBadge = "";

      if (mode === "states") {
        const stIdx = Number(state.states[idx]) || 0;
        const labels = it.stateLabels || ["Baixo", "Cima"];
        activeLabel = labels[stIdx] || String(stIdx);
        isUp = stIdx > 0;
      } else {
        const pos = (state.sequence || []).indexOf(idx);
        isUp = pos >= 0;
        activeLabel = isUp ? `Ativado #${pos + 1}` : "Em repouso";
        if (isUp) orderBadge = `<circle cx="${cx + 22}" cy="58" r="11" fill="#7c3aed" stroke="#fde047" stroke-width="1.2"/><text x="${cx + 22}" y="62" text-anchor="middle" fill="#fff" font-size="11" font-weight="800" font-family="sans-serif">${pos + 1}</text>`;
      }

      const rodAngle = isUp ? -28 : 28;
      return `
        <g data-puz-lever="${idx}" style="cursor:pointer;">
          <rect x="${cx - 34}" y="42" width="68" height="122" rx="8" fill="${isUp ? "rgba(217,119,6,0.22)" : "rgba(30,27,46,0.9)"}" stroke="${isUp ? "#facc15" : "#64748b"}" stroke-width="1.6"/>
          <text x="${cx}" y="66" text-anchor="middle" font-size="22">${esc(it.icon || "🕹️")}</text>
          <g transform="translate(${cx}, 118) rotate(${rodAngle})">
            <rect x="-3" y="-32" width="6" height="34" rx="2" fill="#cbd5e1"/>
            <circle cx="0" cy="-34" r="7" fill="${isUp ? "#22c55e" : "#dc2626"}" stroke="#fff" stroke-width="1"/>
          </g>
          <rect x="${cx - 18}" y="116" width="36" height="12" rx="3" fill="#475569"/>
          <text x="${cx}" y="143" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="700" font-family="sans-serif">${esc(it.label || `#${idx + 1}`)}</text>
          <text x="${cx}" y="157" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="sans-serif">${esc(activeLabel)}</text>
          ${orderBadge}
        </g>`;
    }).join("");

    return `
      <svg viewBox="0 0 360 190" width="100%" style="max-width:420px; display:block; margin:0 auto; background:#12101a; border-radius:10px; border:1.5px solid ${strokeCol};">
        <text x="180" y="24" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="700" font-family="sans-serif">${esc(board.caption || (mode === "states" ? "Clique para alternar a posição de cada peça" : "Clique na ordem correta para acionar o mecanismo"))}</text>
        ${colsHtml}
        <text x="180" y="180" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="sans-serif">${mode === "states" ? "Ajuste todas as peças e clique em Testar Solução" : "A sequência fica numerada conforme os cliques"}</text>
      </svg>`;
  }

  function renderGrid3x3Svg(board, state) {
    const cells = board.cells || ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
    const strokeCol = state.solved ? "#22c55e" : "#8b5cf6";
    const selSet = new Set(state.selected || []);

    const tilesHtml = cells.slice(0, 9).map((label, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = 34 + col * 84;
      const y = 34 + row * 72;
      const active = selSet.has(idx);
      return `
        <g data-puz-tile="${idx}" style="cursor:pointer;">
          <rect x="${x}" y="${y}" width="74" height="62" rx="7" fill="${active ? (state.solved ? "#166534" : "#4c1d95") : "#231f33"}" stroke="${active ? "#fde047" : "#64748b"}" stroke-width="${active ? 2.4 : 1.4}"/>
          <text x="${x + 37}" y="${y + 36}" text-anchor="middle" fill="${active ? "#fef08a" : "#e2e8f0"}" font-size="${String(label).length > 4 ? "11" : "15"}" font-weight="700" font-family="sans-serif">${esc(label)}</text>
        </g>`;
    }).join("");

    return `
      <svg viewBox="0 0 310 272" width="100%" style="max-width:340px; display:block; margin:0 auto; background:#0f0d17; border-radius:10px; border:1.5px solid ${strokeCol};">
        <text x="155" y="21" text-anchor="middle" fill="#fde047" font-size="11" font-weight="700" font-family="sans-serif">${esc(board.caption || "Clique nas lajes corretas para pressioná-las")}</text>
        ${tilesHtml}
        <text x="155" y="262" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="sans-serif">Lajes pressionadas: ${(state.selected || []).length}</text>
      </svg>`;
  }

  function renderScaleSvg(board, state) {
    const weights = board.weights || [];
    let leftW = Number(board.fixedLeftWeight) || 0;
    let rightW = Number(board.fixedRightWeight) || 0;
    const leftItems = [];
    const rightItems = [];
    const trayItems = [];

    weights.forEach((w, idx) => {
      const side = state.sides[idx] || "tray";
      const obj = Object.assign({ idx }, w);
      if (side === "left") { leftW += Number(w.mass) || 1; leftItems.push(obj); }
      else if (side === "right") { rightW += Number(w.mass) || 1; rightItems.push(obj); }
      else trayItems.push(obj);
    });

    const diff = rightW - leftW;
    const tiltDeg = Math.max(-18, Math.min(18, diff * 4));
    const isBalanced = leftW === rightW && leftW > 0;
    const strokeCol = state.solved ? "#22c55e" : (isBalanced ? "#38bdf8" : "#eab308");

    const drawChip = (obj, cx, cy) => `
      <g data-puz-weight="${obj.idx}" style="cursor:pointer;">
        <rect x="${cx - 28}" y="${cy - 13}" width="56" height="26" rx="6" fill="#2e2644" stroke="#facc15" stroke-width="1.3"/>
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="700" font-family="sans-serif">${esc(obj.icon || "")} ${esc(obj.label)}</text>
      </g>`;

    const leftPanY = 128 - Math.round(tiltDeg * 1.4);
    const rightPanY = 128 + Math.round(tiltDeg * 1.4);

    return `
      <svg viewBox="0 0 380 230" width="100%" style="max-width:440px; display:block; margin:0 auto; background:#12101a; border-radius:10px; border:1.5px solid ${strokeCol};">
        <text x="190" y="20" text-anchor="middle" fill="#fde047" font-size="11" font-weight="700" font-family="sans-serif">${esc(board.caption || "Clique em um objeto para mover: Mesa → Prato Esq. → Prato Dir.")}</text>

        <!-- Base & Haste Central -->
        <rect x="184" y="56" width="12" height="104" rx="3" fill="#64748b"/>
        <rect x="148" y="156" width="84" height="12" rx="4" fill="#475569"/>

        <!-- Travessão Inclinável -->
        <g transform="translate(190, 62) rotate(${tiltDeg})">
          <rect x="-112" y="-4" width="224" height="8" rx="4" fill="${strokeCol}"/>
          <circle cx="0" cy="0" r="8" fill="#fef08a" stroke="#1e1b2e" stroke-width="2"/>
        </g>

        <!-- Prato Esquerdo -->
        <line x1="90" y1="${62 - Math.round(tiltDeg * 1.4)}" x2="90" y2="${leftPanY}" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M 42 ${leftPanY} Q 90 ${leftPanY + 18} 138 ${leftPanY} Z" fill="#334155" stroke="${strokeCol}" stroke-width="1.4"/>
        ${board.fixedLeftLabel ? `<text x="90" y="${leftPanY + 13}" text-anchor="middle" fill="#cbd5e1" font-size="9" font-family="sans-serif">${esc(board.fixedLeftLabel)}</text>` : ""}
        ${leftItems.map((it, i) => drawChip(it, 90, leftPanY - 16 - i * 28)).join("")}

        <!-- Prato Direito -->
        <line x1="290" y1="${62 + Math.round(tiltDeg * 1.4)}" x2="290" y2="${rightPanY}" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M 242 ${rightPanY} Q 290 ${rightPanY + 18} 338 ${rightPanY} Z" fill="#334155" stroke="${strokeCol}" stroke-width="1.4"/>
        ${board.fixedRightLabel ? `<text x="290" y="${rightPanY + 13}" text-anchor="middle" fill="#cbd5e1" font-size="9" font-family="sans-serif">${esc(board.fixedRightLabel)}</text>` : ""}
        ${rightItems.map((it, i) => drawChip(it, 290, rightPanY - 16 - i * 28)).join("")}

        <!-- Bandeja / Mesa Inferior -->
        <rect x="16" y="178" width="348" height="42" rx="7" fill="rgba(30,27,46,0.85)" stroke="rgba(148,163,184,0.35)"/>
        ${trayItems.length
          ? trayItems.map((it, i) => {
              const span = 330 / Math.max(1, trayItems.length);
              return drawChip(it, Math.round(25 + span * i + span / 2), 199);
            }).join("")
          : `<text x="190" y="203" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="sans-serif">Todas as peças posicionadas na balança</text>`}
      </svg>`;
  }

  function mountInteractiveBoard(hostEl, puzzle, opts) {
    if (!hostEl || !puzzle || !puzzle.interactiveBoard) return null;
    const o = opts || {};
    const board = puzzle.interactiveBoard;
    let state = o.initialState ? JSON.parse(JSON.stringify(o.initialState)) : createBoardInitialState(board);
    let lastFeedback = "";

    const renderBoard = () => {
      let svgHtml = "";
      if (board.kind === "aneis_runicos") svgHtml = renderRingsSvg(board, state);
      else if (board.kind === "alavancas_estatuas") svgHtml = renderLeversSvg(board, state);
      else if (board.kind === "lajes_3x3") svgHtml = renderGrid3x3Svg(board, state);
      else if (board.kind === "balanca_elemental") svgHtml = renderScaleSvg(board, state);

      hostEl.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.45rem;">
          ${svgHtml}
          ${lastFeedback ? `<div class="feature-card" style="border-left-color:${state.solved ? "var(--emerald)" : "var(--wax)"}; margin:0; font-size:0.8rem; text-align:center;">${lastFeedback}</div>` : ""}
          <div class="inline-controls wrap" style="justify-content:center; gap:0.45rem;">
            <button type="button" class="btn btn-gold btn-sm" data-puz-board-test="1">🔓 Testar Combinação</button>
            <button type="button" class="btn btn-ink btn-sm" data-puz-board-reset="1">↺ Reiniciar Tabuleiro</button>
          </div>
        </div>`;

      // Bind interações específicas de cada tabuleiro
      hostEl.querySelectorAll("[data-puz-ring]").forEach((g) => {
        g.onclick = () => {
          const idx = parseInt(g.dataset.puzRing, 10);
          state.rotations[idx] = ((Number(state.rotations[idx]) || 0) + 1) % 4;
          state.solved = false;
          lastFeedback = "";
          if (typeof o.onChange === "function") o.onChange(state);
          renderBoard();
        };
      });

      hostEl.querySelectorAll("[data-puz-lever]").forEach((g) => {
        g.onclick = () => {
          const idx = parseInt(g.dataset.puzLever, 10);
          if ((board.mode || "sequence") === "states") {
            const maxSt = ((board.items[idx] && board.items[idx].stateLabels) || ["Baixo", "Cima"]).length;
            state.states[idx] = ((Number(state.states[idx]) || 0) + 1) % Math.max(2, maxSt);
          } else {
            const pos = state.sequence.indexOf(idx);
            if (pos >= 0) state.sequence.splice(pos, 1);
            else state.sequence.push(idx);
          }
          state.solved = false;
          lastFeedback = "";
          if (typeof o.onChange === "function") o.onChange(state);
          renderBoard();
        };
      });

      hostEl.querySelectorAll("[data-puz-tile]").forEach((g) => {
        g.onclick = () => {
          const idx = parseInt(g.dataset.puzTile, 10);
          const pos = state.selected.indexOf(idx);
          if (pos >= 0) state.selected.splice(pos, 1);
          else state.selected.push(idx);
          state.solved = false;
          lastFeedback = "";
          if (typeof o.onChange === "function") o.onChange(state);
          renderBoard();
        };
      });

      hostEl.querySelectorAll("[data-puz-weight]").forEach((g) => {
        g.onclick = () => {
          const idx = parseInt(g.dataset.puzWeight, 10);
          const cur = state.sides[idx] || "tray";
          state.sides[idx] = cur === "tray" ? "left" : (cur === "left" ? "right" : "tray");
          state.solved = false;
          lastFeedback = "";
          if (typeof o.onChange === "function") o.onChange(state);
          renderBoard();
        };
      });

      const bReset = hostEl.querySelector("[data-puz-board-reset]");
      if (bReset) {
        bReset.onclick = () => {
          state = createBoardInitialState(board);
          lastFeedback = "";
          if (typeof o.onReset === "function") o.onReset(state);
          renderBoard();
        };
      }

      const bTest = hostEl.querySelector("[data-puz-board-test]");
      if (bTest) {
        bTest.onclick = () => {
          const ev = evaluateBoardState(board, state);
          state.solved = ev.solved;
          lastFeedback = ev.solved
            ? `✅ <strong>Mecanismo destravado!</strong> Um clique profundo ecoa pela câmara.`
            : `❌ <strong>Nada acontece... ou um estalo de alerta ecoa!</strong> (${esc(ev.detail)})`;
          if (typeof o.onAttempt === "function") o.onAttempt({ solved: ev.solved, detail: ev.detail, state });
          renderBoard();
        };
      }
    };

    renderBoard();
    return {
      getState: () => state,
      reset: () => { state = createBoardInitialState(board); lastFeedback = ""; renderBoard(); }
    };
  }

  /* --------------------------------------------------------------------------
     5. CONTADORES & EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_PUZZLES`)
     -------------------------------------------------------------------------- */
  const COUNTS = { total: 0, interactive: 0, byType: {}, byDifficulty: {} };

  function updateCounts() {
    COUNTS.total = CATALOG.length;
    COUNTS.interactive = CATALOG.filter((p) => Boolean(p.interactiveBoard)).length;
    COUNTS.byType = {};
    COUNTS.byDifficulty = {};
    CATALOG.forEach((p) => {
      COUNTS.byType[p.type] = (COUNTS.byType[p.type] || 0) + 1;
      COUNTS.byDifficulty[p.difficulty] = (COUNTS.byDifficulty[p.difficulty] || 0) + 1;
    });
  }

  global.LIVRO_ALMA_PUZZLES = {
    VERSION: "7.0.0",
    TYPES,
    DIFFICULTIES,
    THEMES,
    TIERS,
    BOARD_TYPES,
    LIST: CATALOG,
    BY_ID,
    COUNTS,
    getPacks: () => PACKS.slice(),
    registerPuzzles,
    getAll,
    getById,
    getSavedPuzzles,
    saveHomebrewPuzzle,
    deleteHomebrewPuzzle,
    filterPuzzles,
    rollRandomPuzzle,
    scalePuzzleForTier,
    createBoardInitialState,
    evaluateBoardState,
    mountInteractiveBoard
  };
})(window);
