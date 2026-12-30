/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 7, ENTREGA 7.8: GERADOR DE PUZZLES & ENIGMAS
   COM INTEGRAÇÃO CRUZADA (RECOMPENSA P/ LOOT, 400+ ARMADILHAS & MASMORRAS)
   Arquivo: js/ui/mestre/geradores/gen-puzzles.js
   Exportação Global: window.LIVRO_ALMA_GEN_PUZZLES
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/ui/mestre/mestre-geradores.js (LIVRO_ALMA_MESTRE_GERADORES)
     - data/mestre/puzzles/registro-puzzles.js (LIVRO_ALMA_PUZZLES)
     - data/mestre/armadilhas/registro-armadilhas.js (LIVRO_ALMA_ARMADILHAS)
     - js/core/search-engine.js (LIVRO_ALMA_SEARCH — Listas Progressivas)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Exclusivo do Mestre)
     - js/core/qr-engine.js (LIVRO_ALMA_QR — LA4:NOTE sem spoiler)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
   Novidades v7.2 (Lote 7):
     - Botão "💰 Gerar Recompensa (Loot)" ao destravar o enigma (Patamar I–IV)
     - Sincronização de Patamar com o contexto compartilhado dos 7 Geradores
     - Referências atualizadas para Masmorras HiDPI
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_ID = "puzzles";
  const PROGRESSIVE_BATCH = 50;

  let activeListRenderer = null;

  const ui = {
    query: "",
    type: "all",
    difficulty: "all",
    theme: "all",
    onlyInteractive: false,
    onlySaved: false,
    tierNum: 1,
    selectedId: "puz_001",
    showGmSolution: false,
    liveStateById: {},
    log: [],
    seed: "",
    narContext: null
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS, SINCRONIZAÇÃO, MOTOR NARRATIVO v8.3 & ESTADO AO VIVO
     -------------------------------------------------------------------------- */
  function getDb()        { return global.LIVRO_ALMA_PUZZLES || null; }
  function getSearch()    { return global.LIVRO_ALMA_SEARCH || null; }
  function getDice()      { return global.LIVRO_ALMA_DICE || null; }
  function getQr()        { return global.LIVRO_ALMA_QR || null; }
  function getGlossary()  { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getTraps()     { return global.LIVRO_ALMA_ARMADILHAS || global.LIVRO_ALMA_ARMADILHAS_100 || null; }
  function getGeradores() { return global.LIVRO_ALMA_MESTRE_GERADORES || null; }
  function getNar()       { return global.LIVRO_ALMA_NARRATIVE || null; }

  const PUZ_THEME_TAG_MAP = {
    cripta: ["sombrio", "sagrado"],
    ruina_arcana: ["arcano", "antigo"],
    templo: ["sagrado", "nobre"],
    caverna: ["selvagem", "subterraneo"],
    fortaleza: ["militar", "urbano"],
    torre: ["arcano", "nobre"],
    esgoto: ["submundo", "urbano"],
    navio: ["maritimo"],
    floresta: ["selvagem"],
    palacio: ["nobre", "urbano"],
    mina: ["subterraneo", "militar"],
    planar: ["arcano", "sombrio"]
  };

  const PUZ_SETTING_TEMPLATES = [
    { text: "A luz #luz# destaca riscos antigos no chão de pedra ao redor do mecanismo, junto a um leve cheiro de #cheiro#.", tags: ["antigo", "sombrio", "subterraneo"], weight: 1.2 },
    { text: "Poeira fina suspensa no ar dança sob o brilho #luz#; ao tocar a superfície, sente-se uma textura #textura# e um zumbido quase inaudível.", tags: ["arcano", "nobre"], weight: 1.2 },
    { text: "Marcas de tentativas anteriores permanecem gravadas na parede próxima — giz gasto, fuligem e um odor de #cheiro# denunciam quem passou aqui.", tags: ["urbano", "submundo", "militar"], weight: 1.1 },
    { text: "Um eco abafado acompanha cada movimento próximo ao enigma; o ar traz aroma de #cheiro# e a superfície está fria e #textura#.", tags: ["sagrado", "maritimo", "selvagem"], weight: 1.1 }
  ];

  const PUZ_EXTRA_CLUES = [
    { text: "Se um personagem examinar o mecanismo de perto sem tocá-lo, percebe desgaste acentuado justamente na peça correta da sequência.", tags: ["antigo", "militar", "urbano"], weight: 1.2 },
    { text: "Magia de detecção revela pulsos rúnicos que aceleram levemente quando o grupo se aproxima da resposta correta.", tags: ["arcano", "sagrado"], weight: 1.2 },
    { text: "Um diário rasgado a 3 m de distância contém um rabisco incompleto feito por um explorador anterior que errou apenas o último passo.", tags: ["sombrio", "submundo", "subterraneo"], weight: 1.1 },
    { text: "O som das engrenagens internas muda de tom agudo para grave quando uma escolha parcial está alinhada corretamente.", tags: ["nobre", "maritimo", "selvagem"], weight: 1.1 }
  ];

  function collectPuzzleTags(puzzle) {
    const tags = [];
    if (puzzle && Array.isArray(puzzle.themes)) {
      puzzle.themes.forEach((tid) => {
        const mapped = PUZ_THEME_TAG_MAP[tid];
        if (mapped) mapped.forEach((t) => { if (!tags.includes(t)) tags.push(t); });
      });
    }
    if (!tags.length) tags.push("arcano", "antigo");
    return tags;
  }

  function buildPuzzleNarrativeContext(puzzle, seed, tierNum) {
    const nar = getNar();
    if (!nar || !puzzle) return null;
    const rng = nar.createRng(seed).fork("context");
    const tags = collectPuzzleTags(puzzle);
    const scale = nar.LEXICON && typeof nar.LEXICON.getTierScale === "function"
      ? nar.LEXICON.getTierScale(tierNum || ui.tierNum || 1)
      : { dcMed: 13 };
    const settingTpl = nar.pickWeighted(PUZ_SETTING_TEMPLATES, rng, tags) || PUZ_SETTING_TEMPLATES[0];
    const extraTpl = nar.pickWeighted(PUZ_EXTRA_CLUES, rng, tags) || PUZ_EXTRA_CLUES[0];
    const grammar = {
      luz: ["trêmula de tochas", "fria de cristais velados", "dourada que entra por frestas", "esverdeada de musgo luminescente", "pálida refletida em metal"],
      cheiro: ["ozônio seco", "cera antiga e incenso", "ferrugem e óleo de engrenagem", "pedra úmida e mofo", "salitre e resina"],
      textura: ["polida pelo toque de décadas", "áspera com runas gastas", "coberta de pó mineral", "levemente vibrante ao tato"]
    };
    return {
      seed,
      puzzleId: puzzle.id,
      setting: nar.expand(settingTpl.text, grammar, rng, tags),
      extraClue: extraTpl.text,
      extraDc: scale.dcMed || 13
    };
  }

  function rollSeededPuzzle(pool, opts) {
    const o = opts || {};
    const nar = getNar();
    const list = Array.isArray(pool) ? pool : [];
    if (!list.length) return null;

    if (!nar) {
      const hit = list[Math.floor(Math.random() * list.length)] || list[0];
      ui.selectedId = hit.id;
      return { puzzle: hit, seed: "", narContext: null };
    }

    const locker = nar.getLocker(GEN_ID);
    const keepLocked = Boolean(o.keepLocked);
    if (!keepLocked) locker.clear();

    const seed = o.seed ? nar.normalizeSeed(o.seed, "PUZZ") : nar.makeSeed("PUZZ");
    ui.seed = seed;
    const rng = nar.createRng(seed);

    const prevPuzzle = list.find((p) => p.id === ui.selectedId) || null;
    const prevState = { puzzle: prevPuzzle, context: ui.narContext };
    const chosen = locker.resolveBlock("puzzle", prevState, () => {
      const rPuz = rng.fork("puzzle");
      return rPuz.pick(list) || list[0];
    });

    if (chosen) ui.selectedId = chosen.id;

    ui.narContext = locker.resolveBlock("context", prevState, () => {
      return buildPuzzleNarrativeContext(chosen, seed, o.tierNum || ui.tierNum);
    });

    return { puzzle: chosen, seed, narContext: ui.narContext };
  }

  function ensurePuzzleNarrativeState(puzzle) {
    const nar = getNar();
    if (!nar || !puzzle) return null;
    if (!ui.seed) ui.seed = nar.makeSeed("PUZZ");
    if (!ui.narContext) {
      ui.narContext = buildPuzzleNarrativeContext(puzzle, ui.seed, ui.tierNum);
    }
    return ui.narContext;
  }

  function tierNumToLootTierId(tierNum) {
    const n = Math.max(1, Math.min(4, parseInt(tierNum, 10) || 1));
    if (n === 1) return "0_4";
    if (n === 2) return "5_10";
    if (n === 3) return "11_16";
    return "17_30";
  }

  function syncTierToShared(tierNum) {
    const ger = getGeradores();
    if (ger && typeof ger.setSharedContext === "function") {
      ger.setSharedContext({ tierNum: Math.max(1, Math.min(4, parseInt(tierNum, 10) || 1)) });
    }
  }

  function destroyProgressiveList() {
    if (activeListRenderer && typeof activeListRenderer.destroy === "function") {
      try { activeListRenderer.destroy(); } catch (_) {}
    }
    activeListRenderer = null;
  }

  function enhanceScope(el, hub) {
    if (hub && typeof hub.enhanceScope === "function") { hub.enhanceScope(el); return; }
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") gl.enhanceContainer(el);
  }

  function recordInDice(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") dice.recordExternalRoll(payload);
  }

  function pushLog(html, cls) {
    ui.log.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      html,
      cls: cls || "log-hit"
    });
    if (ui.log.length > 20) ui.log.length = 20;
  }

  function getLiveState(puzzle) {
    if (!puzzle) return { errors: 0, revealedHints: 0, solved: false, boardState: null };
    if (!ui.liveStateById[puzzle.id]) {
      ui.liveStateById[puzzle.id] = { errors: 0, revealedHints: 0, solved: false, boardState: null };
    }
    return ui.liveStateById[puzzle.id];
  }

  function resetLiveState(puzzle) {
    if (!puzzle) return;
    ui.liveStateById[puzzle.id] = { errors: 0, revealedHints: 0, solved: false, boardState: null };
  }

  function applyFocus(opts) {
    if (!opts || !opts.puzzleId) return;
    ui.selectedId = opts.puzzleId;
    ui.query = "";
    ui.type = "all";
    ui.difficulty = "all";
    ui.theme = "all";
    ui.onlyInteractive = false;
    ui.onlySaved = false;
  }

  /* --------------------------------------------------------------------------
     2. QR SEM SPOILER, CÓPIA DO ENUNCIADO, PROJEÇÃO LIMPA & RECOMPENSA (LOOT)
     -------------------------------------------------------------------------- */
  function emitPuzzleRiddleQr(puzzle, hub, hintTextOverride) {
    if (!puzzle) return;
    const qr = getQr();
    if (!qr || typeof qr.showQrModal !== "function") {
      if (hub) hub.toast("⚠️ Motor QR indisponível.");
      return;
    }
    const isHint = Boolean(hintTextOverride);
    qr.showQrModal({
      type: "NOTE",
      payload: {
        kind: isHint ? "pista" : "enigma",
        title: isHint ? `Pista — ${puzzle.name}` : `Enigma: ${puzzle.name}`,
        author: "Masmorra / Enigma",
        body: isHint ? hintTextOverride : puzzle.readAloud
      },
      title: isHint ? `💡 QR Pista — ${puzzle.name}` : `🧩 QR Enigma (Sem Spoiler) — ${puzzle.name}`,
      subtitle: "Contém apenas o texto visível aos jogadores — a solução e as notas do Mestre nunca são enviadas."
    });
  }

  function copyReadAloud(puzzle, hub) {
    if (!puzzle) return;
    const txt = `🧩 *${puzzle.name}*\n“${puzzle.readAloud}”`;
    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
      global.navigator.clipboard.writeText(txt).then(() => {
        if (hub) { hub.playSfx("page"); hub.toast("📋 Enunciado copiado (sem spoilers)!"); }
      }).catch(() => { if (hub) hub.toast("⚠️ Não foi possível copiar automaticamente."); });
    } else if (hub) {
      hub.openExpandedModal(`📋 Enunciado — ${puzzle.name}`, `<textarea rows="6" style="width:100%;">${hub.esc(txt)}</textarea>`);
    }
  }

  function openLootForPuzzleReward(puzzle, hub) {
    const ger = getGeradores();
    if (!puzzle || !ger || typeof ger.sendToLoot !== "function") {
      if (hub) hub.toast("⚠️ Gerador de Loot indisponível.");
      return;
    }
    const isHard = puzzle.difficulty === "dificil" || puzzle.difficulty === "mortal";
    ger.sendToLoot({
      scale: isHard ? "hoard" : "individual",
      tierId: tierNumToLootTierId(ui.tierNum),
      title: `Recompensa do Puzzle — ${puzzle.name}`,
      note: `Tesouro destravado por "${puzzle.name}" (Patamar ${ui.tierNum})`,
      openTab: true
    }, hub);
  }

  /**
   * Abre janela de projeção limpa para os jogadores (reutilizada também pelo
   * Gerador de Masmorras HiDPI ao clicar em "Projetar" na sala).
   */
  function openPlayerProjectionModal(puzzle, opts) {
    const db = getDb();
    const hub = (opts && opts.hub) || global.LIVRO_ALMA_MESTRE_HUB || null;
    if (!db || !hub || !puzzle) return;

    const live = getLiveState(puzzle);
    const tierNum = (opts && opts.tierNum) || ui.tierNum || 1;
    const scaled = db.scalePuzzleForTier(puzzle, tierNum);
    const onStateChange = opts && typeof opts.onStateChange === "function" ? opts.onStateChange : null;

    const renderModalBody = (mBody) => {
      if (!mBody) return;
      const revealedList = (scaled.hintDCs || []).slice(0, live.revealedHints);

      mBody.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.65rem; max-width:660px; margin:0 auto;">
          <div class="box-header" style="margin-bottom:0;">
            <span class="badge ${live.solved ? "badge-emerald" : (live.errors >= puzzle.maxAttempts ? "badge-wax" : "badge-gold")}">
              ${live.solved ? "✅ MECANISMO DESTRAVADO!" : `Tentativas falhas: ${live.errors}/${puzzle.maxAttempts}`}
            </span>
            <span class="badge badge-arcane">👁️ Modo Jogadores (Zero-Spoiler)</span>
          </div>

          <div class="feature-card" style="border-left-color:var(--gold); font-size:0.95rem; line-height:1.55; font-style:italic; margin:0;">
            “${hub.esc(puzzle.readAloud)}”
          </div>

          ${revealedList.length ? `
            <div class="feature-card" style="border-left-color:var(--emerald); margin:0; font-size:0.84rem;">
              <strong>💡 Pistas Descobertas pelo Grupo:</strong>
              ${revealedList.map((h, i) => `<div style="margin-top:0.2rem;"><strong>Pista ${i + 1}:</strong> ${hub.esc(h.text)}</div>`).join("")}
            </div>` : ""}

          ${puzzle.interactiveBoard
            ? `<div id="puz-proj-board-host"></div>`
            : `<div class="muted-note" style="text-align:center; padding:0.75rem; border:1px dashed var(--border); border-radius:8px;">
                 Este enigma é resolvido verbalmente ou por interpretação na mesa.
               </div>`}
        </div>`;

      if (puzzle.interactiveBoard) {
        db.mountInteractiveBoard(mBody.querySelector("#puz-proj-board-host"), puzzle, {
          initialState: live.boardState,
          onChange: (st) => {
            live.boardState = JSON.parse(JSON.stringify(st));
            hub.playSfx("click");
          },
          onReset: (st) => {
            live.boardState = JSON.parse(JSON.stringify(st));
            hub.playSfx("click");
          },
          onAttempt: (res) => {
            live.boardState = JSON.parse(JSON.stringify(res.state));
            if (res.solved) {
              live.solved = true;
              hub.playSfx("unlock");
              pushLog(`✅ <strong>${hub.esc(puzzle.name)}</strong> resolvido pelos jogadores na Projeção!`, "log-hit");
              hub.toast(`✅ <strong>${hub.esc(puzzle.name)}</strong> foi resolvido!`);
            } else {
              live.errors += 1;
              hub.playSfx("jam");
              pushLog(`❌ Tentativa incorreta (${live.errors}/${puzzle.maxAttempts}) em <strong>${hub.esc(puzzle.name)}</strong> — ${hub.esc(res.detail)}`, "log-warn");
            }
            if (onStateChange) onStateChange(live);
            renderModalBody(mBody);
          }
        });
      }
    };

    hub.openExpandedModal(`🧩 ${puzzle.name}`, "", renderModalBody);
  }

  /* --------------------------------------------------------------------------
     3. CONSEQUÊNCIAS DE ERRO (DANO NA CENTRAL 5.5e OU ARMADILHA ALEATÓRIA)
     -------------------------------------------------------------------------- */
  function rollFailureConsequence(puzzle, scaled, hub, refreshDetail) {
    const live = getLiveState(puzzle);
    const dmg = hub.rollFormula(scaled.dmgExpr, false);
    const msg = `💥 <strong>${hub.esc(puzzle.name)}</strong> (${hub.esc(puzzle.failSave)} CD ${scaled.saveDC}) — Consequência de Erro: <strong>${dmg.total} ${hub.esc(puzzle.failDmgType)}</strong> [${dmg.text}]`;
    pushLog(`${msg}<div style="font-size:0.75rem; margin-top:0.1rem;">${hub.esc(puzzle.failConsequence)}</div>`, "log-warn");
    recordInDice({
      label: `Erro de Puzzle: ${puzzle.name}`,
      source: "Puzzles & Enigmas",
      expression: scaled.dmgExpr,
      total: dmg.total,
      breakdown: `${dmg.text} ${puzzle.failDmgType} (${puzzle.failSave} CD ${scaled.saveDC} • Erro #${live.errors})`,
      damageType: puzzle.failDmgType
    });
    hub.playSfx("bomb");
    hub.toast(msg, 4800);
    if (typeof refreshDetail === "function") refreshDetail();
  }

  function triggerRandomTrapOnFail(puzzle, tierNum, hub, refreshDetail) {
    const trapApi = getTraps();
    if (!trapApi || typeof trapApi.getAll !== "function") {
      hub.toast("⚠️ Catálogo de 400+ Armadilhas não carregado.");
      return;
    }
    const pool = trapApi.getAll().filter((t) => t && !t.isComplex);
    if (!pool.length) return;
    const hit = pool[hub.rollDie(pool.length) - 1] || pool[0];
    const scaled = typeof trapApi.scaleTrapForTier === "function" ? trapApi.scaleTrapForTier(hit, tierNum) : { saveDC: 13, dmgExpr: "2d8" };
    const dr = hub.rollFormula(scaled.dmgExpr || "2d8", false);
    const msg = `🪤 <strong>Armadilha Disparada pelo Erro (${hub.esc(puzzle.name)}):</strong> #${String(hit.num).padStart(3, "0")} <strong>${hub.esc(hit.name)}</strong> (${hub.esc(hit.mode)} CD ${scaled.saveDC}) → <strong>${dr.total} ${hub.esc(hit.dmgType)}</strong> [${dr.text}]`;
    pushLog(msg, "log-warn");
    recordInDice({
      label: `Erro de Puzzle → ${hit.name}`,
      source: "Puzzles & Armadilhas",
      expression: scaled.dmgExpr || "2d8",
      total: dr.total,
      breakdown: `${dr.text} ${hit.dmgType} (${hit.mode} CD ${scaled.saveDC})`,
      damageType: hit.dmgType
    });
    hub.playSfx("bomb");
    hub.toast(msg, 5200);
    if (typeof refreshDetail === "function") refreshDetail();
  }

  /* --------------------------------------------------------------------------
     4. CARTÃO COMPLETO DO PUZZLE (PAINEL DO MESTRE + TENTATIVAS + DICAS + SVG)
     -------------------------------------------------------------------------- */
  function buildPuzzleDetailHtml(p, scaled, db, hub, opts) {
    const o = opts || {};
    const live = getLiveState(p);
    const nar = getNar();
    const locker = nar ? nar.getLocker(GEN_ID) : null;
    const nCtx = ensurePuzzleNarrativeState(p);
    const tMeta = db.TYPES[p.type] || { icon: "🧩", label: p.type, badge: "badge-gold" };
    const dMeta = db.DIFFICULTIES[p.difficulty] || { icon: "🟡", label: p.difficulty, badge: "badge-gold" };
    const boardMeta = p.interactiveBoard && db.BOARD_TYPES[p.interactiveBoard.kind];
    const limitReached = live.errors >= p.maxAttempts;
    const puzLocked = locker ? locker.isLocked("puzzle") : false;
    const ctxLocked = locker ? locker.isLocked("context") : false;

    return `
      <div class="gm-stat-panel">
        <!-- CABEÇALHO -->
        <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
          <div>
            <h3>#${String(p.num).padStart(3, "0")} ${hub.esc(p.name)}</h3>
            <div class="muted-note" style="font-size:0.77rem;">
              ${hub.esc(tMeta.label)} • ${hub.esc(scaled.tierLabel)} • ${hub.esc(p.source)}${ui.seed ? ` • Semente ${hub.esc(ui.seed)}` : ""}
            </div>
          </div>
          <div class="inline-controls wrap">
            <span class="badge ${dMeta.badge}">${hub.esc(dMeta.label)}</span>
            ${boardMeta ? `<span class="badge badge-arcane">Interativo SVG</span>` : ""}
            ${p.isCustom ? `<span class="badge badge-gold">Homebrew</span>` : ""}
            ${nar ? `<button type="button" class="la-nar-lock-btn ${puzLocked ? "is-locked" : ""}" data-la-lock="puzzle" title="${puzLocked ? "Enigma travado ao rerrolar" : "Travar este enigma e rerrolar apenas a ambientação"}">${nar.icon(puzLocked ? "lock" : "unlock", 13)} <span>${puzLocked ? "Enigma Travado" : "Travar Enigma"}</span></button>` : ""}
            ${!o.hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-puz-exp="1">Expandir</button>` : ""}
          </div>
        </div>

        <!-- TEMAS COMPATÍVEIS & PARÂMETROS ESCALADOS -->
        <div class="tag-list no-glossary" style="margin-bottom:0.5rem;">
          <span class="badge badge-steel">CD Base: ${scaled.baseDC}</span>
          <span class="badge badge-wax">Erro: ${hub.esc(p.failSave)} CD ${scaled.saveDC} • ${hub.esc(scaled.dmgExpr)} (méd. ${scaled.avgDmg}) ${hub.esc(p.failDmgType)}</span>
          ${(p.themes || []).map((tid) => {
            const tm = db.THEMES[tid];
            return tm ? `<span class="tag-chip">${hub.esc(tm.label)}</span>` : "";
          }).join("")}
        </div>

        ${nar && nCtx ? `
          <div style="margin-bottom:0.5rem;">
            ${nar.renderBlockCard({
              blockKey: "context",
              locked: ctxLocked,
              audience: "player",
              iconName: "sparkle",
              title: "Ambientação Sensorial & Pista Adicional",
              bodyHtml: `
                <div style="font-size:0.84rem; line-height:1.45;"><strong>Para Jogadores:</strong> ${hub.esc(nCtx.setting)}</div>
                <div class="muted-note" style="font-size:0.8rem; margin-top:0.3rem; padding-top:0.28rem; border-top:1px dashed var(--border);">
                  <strong>Pista Ambiental Extra (Mestre • Investigação/Percepção CD ${nCtx.extraDc}):</strong> ${hub.esc(nCtx.extraClue)}
                </div>`
            })}
          </div>` : ""}

        <!-- ENUNCIADO PARA LER EM VOZ ALTA (SEM SPOILER) -->
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.5rem;">
          <div class="box-header no-glossary" style="margin-bottom:0.2rem;">
            <strong>Texto para Ler em Voz Alta (Jogadores)</strong>
            <div class="inline-controls wrap">
              <button type="button" class="btn btn-arcane btn-sm" data-puz-project="1" title="Abre tela limpa sem spoiler para os jogadores verem e testarem">Projetar Puzzle</button>
              <button type="button" class="btn btn-ink btn-sm" data-puz-copy="1">Copiar</button>
              <button type="button" class="btn btn-ink btn-sm" data-puz-qr="1" title="Envia apenas o enunciado (sem solução) para o Diário dos jogadores">QR Pista</button>
            </div>
          </div>
          <div style="font-size:0.86rem; line-height:1.5; font-style:italic;">“${hub.esc(p.readAloud)}”</div>
        </div>

        <!-- PAINEL DE TENTATIVAS AO VIVO -->
        <div class="parchment-box no-glossary" style="margin-bottom:0.5rem; border-color:${live.solved ? "var(--emerald)" : (limitReached ? "var(--wax)" : "var(--border-strong)")};">
          <div class="box-header" style="margin-bottom:0.35rem;">
            <div>
              <strong>⏱️ Painel de Tentativas ao Vivo</strong>
              <span class="badge ${live.solved ? "badge-emerald" : (limitReached ? "badge-wax" : "badge-ink")}" style="margin-left:0.3rem;">
                ${live.solved ? "✅ Resolvido" : `Erros: ${live.errors}/${p.maxAttempts}${limitReached ? " ⚠️ LIMITE!" : ""}`}
              </span>
            </div>
            <button type="button" class="btn btn-ink btn-sm" data-puz-reset-live="1" title="Zerar erros, dicas reveladas e tabuleiro">↺ Zerar</button>
          </div>

          <div class="inline-controls wrap" style="gap:0.35rem;">
            <button type="button" class="btn btn-wax btn-sm" data-puz-add-err="1">❌ Erro (${live.errors}/${p.maxAttempts})</button>
            <button type="button" class="btn btn-gold btn-sm" data-puz-roll-fail="1">💥 Consequência (${hub.esc(scaled.dmgExpr)})</button>
            <button type="button" class="btn btn-ink btn-sm" data-puz-roll-trap="1" title="Dispara uma armadilha aleatória do catálogo de 400+ pelo erro">🪤 Armadilha</button>
            <button type="button" class="btn ${live.solved ? "btn-emerald" : "btn-ink"} btn-sm" data-puz-solve="1">${live.solved ? "✅ Resolvido!" : "✓ Marcar Resolvido"}</button>
            <button type="button" class="btn ${live.solved ? "btn-gold" : "btn-steel"} btn-sm" data-puz-reward-loot="1" title="Gera recompensa deste enigma direto no Gerador de Loot">💰 Gerar Recompensa (Patamar ${ui.tierNum})</button>
          </div>
        </div>

        <!-- MINI-TABULEIRO INTERATIVO SVG (QUANDO DISPONÍVEL) -->
        ${p.interactiveBoard ? `
          <div class="parchment-box no-glossary" style="margin-bottom:0.5rem; border-color:var(--arcane);">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>${boardMeta ? `${boardMeta.icon} ${hub.esc(boardMeta.label)}` : "🎮 Tabuleiro Interativo"}</strong>
              <button type="button" class="btn btn-arcane btn-sm" data-puz-project="1">👁️ Abrir Tela Limpa p/ Jogadores</button>
            </div>
            <div data-puz-inline-board="1"></div>
          </div>` : ""}

        <!-- DICAS PROGRESSIVAS (3 NÍVEIS COM CDs ESCALADOS) -->
        <div class="parchment-box" style="margin-bottom:0.5rem;">
          <div class="box-header no-glossary" style="margin-bottom:0.3rem;">
            <strong>💡 Dicas Progressivas (${live.revealedHints}/${scaled.hintDCs.length} reveladas aos jogadores)</strong>
            <div class="inline-controls">
              ${live.revealedHints < scaled.hintDCs.length
                ? `<button type="button" class="btn btn-emerald btn-sm" data-puz-next-hint="1">💡 Revelar Dica ${live.revealedHints + 1}</button>`
                : `<span class="badge badge-emerald">Todas reveladas</span>`}
            </div>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.32rem;">
            ${scaled.hintDCs.map((h, idx) => {
              const rev = idx < live.revealedHints;
              return `
                <div class="feature-card" style="border-left-color:${rev ? "var(--emerald)" : "var(--border)"}; margin:0; font-size:0.8rem; opacity:${rev ? "1" : "0.75"};">
                  <div class="box-header no-glossary" style="margin-bottom:0.12rem;">
                    <span><strong>Dica ${idx + 1}</strong> <span class="badge badge-steel">${hub.esc(h.skill)} CD ${h.dc}</span> ${rev ? `<span class="badge badge-emerald">Revelada</span>` : `<span class="badge badge-ink">Oculta</span>`}</span>
                    ${rev ? `<button type="button" class="btn btn-ink btn-sm" data-puz-hint-qr="${idx}" title="Enviar esta dica via QR">📷</button>` : ""}
                  </div>
                  <div>${hub.esc(h.text)}</div>
                </div>`;
            }).join("")}
          </div>
        </div>

        <!-- ÁREA DO MESTRE: SOLUÇÃO EXATA, ALTERNATIVA, CONSEQUÊNCIA & RECOMPENSA -->
        <details class="parchment-box" data-puz-sol-box="1" style="border-color:var(--wax); margin-bottom:0.5rem;" ${ui.showGmSolution ? "open" : ""}>
          <summary class="no-glossary" style="cursor:pointer; font-weight:800; font-size:0.84rem; color:var(--wax-dark);">
            🔑 Solução do Mestre, Alternativas &amp; Recompensa (clique para mostrar/ocultar)
          </summary>
          <div style="margin-top:0.45rem; display:flex; flex-direction:column; gap:0.35rem; font-size:0.82rem;">
            <div class="feature-card" style="border-left-color:var(--emerald); margin:0;">
              <strong>✅ Solução Exata:</strong> ${hub.esc(p.solution)}
            </div>
            <div class="feature-card" style="border-left-color:var(--steel); margin:0;">
              <strong>🛠️ Solução Alternativa (CD ${scaled.altDC}):</strong> ${hub.esc(p.altSolution)}
            </div>
            <div class="feature-card" style="border-left-color:var(--wax); margin:0;">
              <strong>💥 Consequência de Erro:</strong> ${hub.esc(p.failConsequence)} (${hub.esc(p.failSave)} CD ${scaled.saveDC} • ${hub.esc(scaled.dmgExpr)} ${hub.esc(p.failDmgType)})
            </div>
            <div class="feature-card" style="border-left-color:var(--gold); margin:0;">
              <div class="box-header no-glossary" style="margin-bottom:0.15rem;">
                <strong>🎁 Recompensa / Destrave:</strong>
                <button type="button" class="btn btn-gold btn-sm" data-puz-reward-loot="1">💰 Sortear Loot</button>
              </div>
              <div>${hub.esc(p.rewardHook)}</div>
            </div>
          </div>
        </details>

        <!-- BARRA DE AÇÕES HOMEBREW -->
        <div class="inline-controls wrap no-glossary" style="justify-content:space-between; padding-top:0.4rem; border-top:1px dashed var(--border);">
          <div class="inline-controls wrap">
            <button type="button" class="btn btn-ink btn-sm" data-puz-clone="1">Clonar Enigma</button>
            ${p.isCustom ? `
              <button type="button" class="btn btn-gold btn-sm" data-puz-edit="1">Editar</button>
              <button type="button" class="btn btn-wax btn-sm" data-puz-del="1">Apagar</button>` : ""}
          </div>
          <span class="muted-note" style="font-size:0.74rem;">Integrado às Masmorras &amp; Gerador de Loot</span>
        </div>
      </div>`;
  }

  function bindPuzzleDetailEvents(scope, p, scaled, db, hub, refreshDetail, rootRender) {
    if (!scope || !p) return;
    const live = getLiveState(p);
    const nar = getNar();
    if (nar) {
      const locker = nar.getLocker(GEN_ID);
      nar.bindLockButtons(scope, locker, () => {
        if (hub) hub.playSfx("click");
        if (typeof rootRender === "function") rootRender();
        else refreshDetail();
      });
    }

    const solBox = scope.querySelector("[data-puz-sol-box]");
    if (solBox) solBox.ontoggle = () => { ui.showGmSolution = Boolean(solBox.open); };

    scope.querySelectorAll("[data-puz-project]").forEach((b) => {
      b.onclick = () => openPlayerProjectionModal(p, { hub, tierNum: ui.tierNum, onStateChange: () => refreshDetail() });
    });

    scope.querySelectorAll("[data-puz-reward-loot]").forEach((b) => {
      b.onclick = () => openLootForPuzzleReward(p, hub);
    });

    const bCopy = scope.querySelector("[data-puz-copy]");
    if (bCopy) bCopy.onclick = () => copyReadAloud(p, hub);

    const bQr = scope.querySelector("[data-puz-qr]");
    if (bQr) bQr.onclick = () => emitPuzzleRiddleQr(p, hub);

    scope.querySelectorAll("[data-puz-hint-qr]").forEach((b) => {
      b.onclick = () => {
        const idx = parseInt(b.dataset.puzHintQr, 10);
        const h = scaled.hintDCs[idx];
        if (h) emitPuzzleRiddleQr(p, hub, h.text);
      };
    });

    const bReset = scope.querySelector("[data-puz-reset-live]");
    if (bReset) {
      bReset.onclick = () => {
        resetLiveState(p);
        hub.playSfx("click");
        refreshDetail();
      };
    }

    const bErr = scope.querySelector("[data-puz-add-err]");
    if (bErr) {
      bErr.onclick = () => {
        live.errors += 1;
        const hitLimit = live.errors >= p.maxAttempts;
        hub.playSfx(hitLimit ? "bomb" : "jam");
        pushLog(`❌ Erro #${live.errors}/${p.maxAttempts} em <strong>${hub.esc(p.name)}</strong>${hitLimit ? " — ⚠️ LIMITE ATINGIDO! Dispare a consequência." : ""}`, "log-warn");
        if (hitLimit) hub.toast(`⚠️ Limite de erros (${p.maxAttempts}) atingido em <strong>${hub.esc(p.name)}</strong>!`);
        refreshDetail();
      };
    }

    const bFail = scope.querySelector("[data-puz-roll-fail]");
    if (bFail) bFail.onclick = () => rollFailureConsequence(p, scaled, hub, refreshDetail);

    const bTrap = scope.querySelector("[data-puz-roll-trap]");
    if (bTrap) bTrap.onclick = () => triggerRandomTrapOnFail(p, ui.tierNum, hub, refreshDetail);

    const bSolve = scope.querySelector("[data-puz-solve]");
    if (bSolve) {
      bSolve.onclick = () => {
        live.solved = !live.solved;
        hub.playSfx(live.solved ? "unlock" : "click");
        if (live.solved) {
          pushLog(`✅ <strong>${hub.esc(p.name)}</strong> marcado como RESOLVIDO (${live.errors} erro(s)).`, "log-hit");
          hub.toast(`✅ <strong>${hub.esc(p.name)}</strong> resolvido!`);
        }
        refreshDetail();
      };
    }

    const bNextHint = scope.querySelector("[data-puz-next-hint]");
    if (bNextHint) {
      bNextHint.onclick = () => {
        live.revealedHints = Math.min(scaled.hintDCs.length, live.revealedHints + 1);
        hub.playSfx("page");
        refreshDetail();
      };
    }

    const boardHost = scope.querySelector("[data-puz-inline-board]");
    if (boardHost && p.interactiveBoard) {
      db.mountInteractiveBoard(boardHost, p, {
        initialState: live.boardState,
        onChange: (st) => { live.boardState = JSON.parse(JSON.stringify(st)); hub.playSfx("click"); },
        onReset: (st) => { live.boardState = JSON.parse(JSON.stringify(st)); hub.playSfx("click"); },
        onAttempt: (res) => {
          live.boardState = JSON.parse(JSON.stringify(res.state));
          if (res.solved) {
            live.solved = true;
            hub.playSfx("unlock");
            pushLog(`✅ <strong>${hub.esc(p.name)}</strong> destravado no tabuleiro!`, "log-hit");
            hub.toast(`✅ <strong>${hub.esc(p.name)}</strong> destravado!`);
          } else {
            live.errors += 1;
            hub.playSfx("jam");
            pushLog(`❌ Tentativa incorreta (${live.errors}/${p.maxAttempts}) em <strong>${hub.esc(p.name)}</strong>: ${hub.esc(res.detail)}`, "log-warn");
          }
          refreshDetail();
        }
      });
    }

    const bExp = scope.querySelector("[data-puz-exp]");
    if (bExp) {
      bExp.onclick = () => hub.openExpandedModal(`🧩 #${String(p.num).padStart(3, "0")} ${p.name}`, buildPuzzleDetailHtml(p, scaled, db, hub, { hideExpand: true }), (mBody) => {
        bindPuzzleDetailEvents(mBody, p, scaled, db, hub, refreshDetail, rootRender);
        enhanceScope(mBody, hub);
      });
    }

    const bClone = scope.querySelector("[data-puz-clone]");
    if (bClone) bClone.onclick = () => openHomebrewPuzzleModal(p, true, db, hub, rootRender);

    const bEdit = scope.querySelector("[data-puz-edit]");
    if (bEdit) bEdit.onclick = () => openHomebrewPuzzleModal(p, false, db, hub, rootRender);

    const bDel = scope.querySelector("[data-puz-del]");
    if (bDel) {
      bDel.onclick = () => {
        if (!global.confirm(`Remover o puzzle Homebrew "${p.name}" da campanha?`)) return;
        db.deleteHomebrewPuzzle(p.id);
        ui.selectedId = "puz_001";
        hub.playSfx("click");
        hub.toast("🗑️ Puzzle Homebrew removido.");
        if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.closeDialog();
        rootRender();
      };
    }
  }

  /* --------------------------------------------------------------------------
     5. EDITOR / CLONADOR DE PUZZLES HOMEBREW (`campaign.savedPuzzles`)
     -------------------------------------------------------------------------- */
  function openHomebrewPuzzleModal(basePuz, isClone, db, hub, rootRender) {
    const isEdit = Boolean(basePuz && !isClone && basePuz.isCustom);
    const src = basePuz || {
      name: "", type: "charada", difficulty: "medio", themes: ["cripta", "ruina_arcana"],
      readAloud: "",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "" },
        { skill: "Arcanismo", dcOffset: 0, text: "" },
        { skill: "História", dcOffset: 1, text: "" }
      ],
      solution: "", altSolution: "", failConsequence: "",
      failDmgType: "Energia", failSave: "TR DES", maxAttempts: 3, rewardHook: "",
      interactiveBoard: null
    };

    const h0 = (src.hints && src.hints[0]) || { skill: "Investigação", text: "" };
    const h1 = (src.hints && src.hints[1]) || { skill: "Arcanismo", text: "" };
    const h2 = (src.hints && src.hints[2]) || { skill: "História", text: "" };

    const formHtml = `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.5rem;">
        <div class="field-pair">
          <label for="pz-ed-name">Nome do Puzzle *<input type="text" id="pz-ed-name" value="${hub.esc(isClone ? `${src.name} (Variante)` : src.name)}" placeholder="Ex.: A Porta dos Três Juramentos"></label>
          <label for="pz-ed-type">Tipo
            <select id="pz-ed-type">
              ${Object.values(db.TYPES).map((t) => `<option value="${t.id}" ${src.type === t.id ? "selected" : ""}>${t.icon} ${hub.esc(t.label)}</option>`).join("")}
            </select>
          </label>
        </div>

        <div class="three-col-layout">
          <label for="pz-ed-diff">Dificuldade
            <select id="pz-ed-diff">
              ${Object.values(db.DIFFICULTIES).map((d) => `<option value="${d.id}" ${src.difficulty === d.id ? "selected" : ""}>${d.icon} ${hub.esc(d.label)}</option>`).join("")}
            </select>
          </label>
          <label for="pz-ed-save">TR de Erro<input type="text" id="pz-ed-save" value="${hub.esc(src.failSave || "TR DES")}" placeholder="TR DES"></label>
          <label for="pz-ed-dmg">Tipo de Dano<input type="text" id="pz-ed-dmg" value="${hub.esc(src.failDmgType || "Energia")}" placeholder="Fogo / Psíquico..."></label>
        </div>

        <div>
          <span class="mini-label">Temas de Masmorra Compatíveis:</span>
          <div class="tactical-checks" style="margin-top:0.2rem;">
            ${Object.values(db.THEMES).map((tm) => `
              <label class="check-pill" for="pz-ed-th-${tm.id}">
                <input type="checkbox" id="pz-ed-th-${tm.id}" data-pz-ed-th="${tm.id}" ${(src.themes || []).includes(tm.id) ? "checked" : ""}>
                <span>${tm.icon} ${hub.esc(tm.label)}</span>
              </label>`).join("")}
          </div>
        </div>

        <label for="pz-ed-read">📖 Texto para Ler em Voz Alta (enviado no QR sem spoiler) *
          <textarea id="pz-ed-read" rows="3" style="width:100%;" placeholder="Descreva o enigma como os jogadores o veem/ouvem...">${hub.esc(src.readAloud || "")}</textarea>
        </label>

        <div class="field-pair">
          <label for="pz-ed-h0s">Dica 1 — Perícia<input type="text" id="pz-ed-h0s" value="${hub.esc(h0.skill || "Investigação")}"></label>
          <label for="pz-ed-h0t">Dica 1 — Texto<input type="text" id="pz-ed-h0t" value="${hub.esc(h0.text || "")}"></label>
        </div>
        <div class="field-pair">
          <label for="pz-ed-h1s">Dica 2 — Perícia<input type="text" id="pz-ed-h1s" value="${hub.esc(h1.skill || "Arcanismo")}"></label>
          <label for="pz-ed-h1t">Dica 2 — Texto<input type="text" id="pz-ed-h1t" value="${hub.esc(h1.text || "")}"></label>
        </div>
        <div class="field-pair">
          <label for="pz-ed-h2s">Dica 3 — Perícia<input type="text" id="pz-ed-h2s" value="${hub.esc(h2.skill || "História")}"></label>
          <label for="pz-ed-h2t">Dica 3 — Texto<input type="text" id="pz-ed-h2t" value="${hub.esc(h2.text || "")}"></label>
        </div>

        <label for="pz-ed-sol">✅ Solução Exata do Mestre *
          <textarea id="pz-ed-sol" rows="2" style="width:100%;">${hub.esc(src.solution || "")}</textarea>
        </label>

        <div class="field-pair">
          <label for="pz-ed-alt">🛠️ Solução Alternativa<input type="text" id="pz-ed-alt" value="${hub.esc(src.altSolution || "")}"></label>
          <label for="pz-ed-att">Máx. Tentativas<input type="number" id="pz-ed-att" min="1" max="10" value="${src.maxAttempts || 3}"></label>
        </div>

        <div class="field-pair">
          <label for="pz-ed-fail">💥 Consequência de Erro<input type="text" id="pz-ed-fail" value="${hub.esc(src.failConsequence || "")}"></label>
          <label for="pz-ed-rew">🎁 Recompensa / Destrave<input type="text" id="pz-ed-rew" value="${hub.esc(src.rewardHook || "")}"></label>
        </div>

        ${src.interactiveBoard ? `<div class="muted-note" style="font-size:0.75rem;">🎮 O Mini-Tabuleiro Interativo SVG clonado será preservado neste puzzle Homebrew.</div>` : ""}

        <div style="text-align:right; margin-top:0.35rem;">
          <button type="button" id="btn-pz-ed-save" class="btn btn-gold">💾 Salvar Puzzle Homebrew</button>
        </div>
      </div>`;

    hub.openExpandedModal(isEdit ? `✏️ Editar Puzzle: ${src.name}` : (isClone ? `📄 Clonar: ${src.name}` : "✨ Novo Puzzle Homebrew"), formHtml, (mBody) => {
      mBody.querySelector("#btn-pz-ed-save").onclick = () => {
        const name = mBody.querySelector("#pz-ed-name").value.trim();
        const readAloud = mBody.querySelector("#pz-ed-read").value.trim();
        const solution = mBody.querySelector("#pz-ed-sol").value.trim();
        if (!name || !readAloud || !solution) {
          hub.toast("⚠️ Preencha Nome, Texto para Ler em Voz Alta e Solução Exata.");
          return;
        }
        const chosenThemes = Array.from(mBody.querySelectorAll("[data-pz-ed-th]:checked")).map((c) => c.dataset.pzEdTh);
        const hints = [
          { skill: mBody.querySelector("#pz-ed-h0s").value.trim() || "Investigação", dcOffset: -1, text: mBody.querySelector("#pz-ed-h0t").value.trim() },
          { skill: mBody.querySelector("#pz-ed-h1s").value.trim() || "Arcanismo",    dcOffset: 0,  text: mBody.querySelector("#pz-ed-h1t").value.trim() },
          { skill: mBody.querySelector("#pz-ed-h2s").value.trim() || "História",     dcOffset: 1,  text: mBody.querySelector("#pz-ed-h2t").value.trim() }
        ].filter((h) => h.text);

        const res = db.saveHomebrewPuzzle({
          id: isEdit ? src.id : undefined,
          name,
          type: mBody.querySelector("#pz-ed-type").value,
          difficulty: mBody.querySelector("#pz-ed-diff").value,
          themes: chosenThemes.length ? chosenThemes : ["cripta"],
          readAloud,
          hints,
          solution,
          altSolution: mBody.querySelector("#pz-ed-alt").value.trim(),
          failConsequence: mBody.querySelector("#pz-ed-fail").value.trim(),
          failDmgType: mBody.querySelector("#pz-ed-dmg").value.trim() || "Energia",
          failSave: mBody.querySelector("#pz-ed-save").value.trim() || "TR DES",
          maxAttempts: Math.max(1, parseInt(mBody.querySelector("#pz-ed-att").value, 10) || 3),
          rewardHook: mBody.querySelector("#pz-ed-rew").value.trim(),
          interactiveBoard: src.interactiveBoard || null
        });

        if (!res.ok) { hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        ui.selectedId = res.puzzle.id;
        hub.playSfx("unlock");
        if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.closeDialog();
        hub.toast(`🧩 Puzzle <strong>${hub.esc(name)}</strong> salvo na Campanha (incluído no Backup .json)!`);
        rootRender();
      };
    });
  }

  /* --------------------------------------------------------------------------
     6. RENDER PRINCIPAL DA 7ª ABA (`🧩 Puzzles & Enigmas`)
     -------------------------------------------------------------------------- */
  function renderRowHtml(p, db, hub) {
    const tMeta = db.TYPES[p.type] || { icon: "🧩", label: p.type };
    const dMeta = db.DIFFICULTIES[p.difficulty] || { icon: "🟡", label: p.difficulty, badge: "badge-gold" };
    const live = ui.liveStateById[p.id];
    return `
      <button type="button" class="gm-list-item ${ui.selectedId === p.id ? "active" : ""}" data-puz-pick="${hub.esc(p.id)}">
        <span style="min-width:0;">
          <strong>#${String(p.num).padStart(3, "0")} ${p.isCustom ? "⭐ " : ""}${p.interactiveBoard ? "🎮 " : ""}${tMeta.icon} ${hub.esc(p.name)}</strong><br>
          <small class="muted-note">${hub.esc(tMeta.label)}${live && live.solved ? " • ✅ Resolvido" : ""}</small>
        </span>
        <span class="badge ${dMeta.badge}">${dMeta.icon} ${hub.esc(dMeta.label)}</span>
      </button>`;
  }

  function render(ctx) {
    const { container, rootRender, hub } = ctx;
    const db = getDb();
    destroyProgressiveList();

    if (!db) {
      container.innerHTML = `<div class="muted-note">Catálogo <code>data/mestre/puzzles/registro-puzzles.js</code> não carregado.</div>`;
      return;
    }

    const allPuzzles = db.getAll();
    const savedCount = db.getSavedPuzzles().length;
    const interCount = allPuzzles.filter((p) => Boolean(p.interactiveBoard)).length;

    const filtered = db.filterPuzzles({
      query: ui.query,
      type: ui.type,
      difficulty: ui.difficulty,
      theme: ui.theme,
      onlyInteractive: ui.onlyInteractive,
      onlySaved: ui.onlySaved
    });

    if (filtered.length && (!ui.selectedId || !filtered.some((x) => x.id === ui.selectedId))) {
      ui.selectedId = filtered[0].id;
    }

    const byId = new Map(filtered.map((p) => [p.id, p]));
    const sr = getSearch();
    const nar = getNar();
    const locker = nar ? nar.getLocker(GEN_ID) : null;
    const lockCount = locker ? locker.count() : 0;
    const curSel = byId.get(ui.selectedId) || filtered[0] || null;
    if (curSel) ensurePuzzleNarrativeState(curSel);

    container.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--arcane); margin-bottom:0.6rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>${nar ? nar.icon("puzzle", 18, "gold") : ""} Gerador de Puzzles &amp; Enigmas (${allPuzzles.length} enigmas • ${interCount} Interativos)</h3>
            <div class="muted-note" style="font-size:0.77rem;">
              Enunciados prontos, ambientação sensorial por semente, 3 dicas escaláveis, projeção limpa sem spoiler e integração com Masmorras, Armadilhas e Loot.
            </div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-puz-random" class="btn btn-arcane btn-sm">${nar ? nar.icon("dice", 14) : ""} Sortear (${filtered.length})</button>
            ${nar ? `<button type="button" id="btn-puz-reroll" class="btn btn-ink btn-sm" title="Rerrolar blocos destravados mantendo os travados">${nar.icon("refresh", 14)} Rerrolar${lockCount ? ` (${lockCount} trav.)` : ""}</button>` : ""}
            ${lockCount ? `<button type="button" id="btn-puz-unlock" class="btn btn-ink btn-sm" title="Destravar todos os blocos">${nar.icon("unlock", 14)} Destravar</button>` : ""}
            <button type="button" id="btn-puz-new" class="btn btn-gold btn-sm">+ Novo Homebrew</button>
            <button type="button" id="btn-puz-reset" class="btn btn-ink btn-sm" title="Limpar filtros">Limpar</button>
          </div>
        </div>

        ${nar ? `
          <div class="la-nar-seed-row" style="margin-bottom:0.42rem;">
            <span class="la-nar-seed-label">${nar.icon("key", 13, "gold")} Semente:</span>
            <input type="text" id="puz-seed-input" class="la-nar-seed-input tabular-nums" value="${hub.esc(ui.seed || "")}" placeholder="PUZZ-XXXX" maxlength="20">
            <button type="button" id="btn-puz-seed-apply" class="btn btn-ink btn-sm">Aplicar</button>
          </div>` : ""}

        <div class="shelf-controls-row" style="margin-bottom:0.38rem;">
          <input type="text" id="puz-search" placeholder="Buscar #número, nome, enunciado, solução ou dano..." value="${hub.esc(ui.query)}">
          <select id="puz-tier">
            ${db.TIERS.map((ti) => `<option value="${ti.num}" ${Number(ui.tierNum) === ti.num ? "selected" : ""}>${hub.esc(ti.label)}</option>`).join("")}
          </select>
          <select id="puz-type">
            <option value="all">Todos Tipos (5)</option>
            ${Object.values(db.TYPES).map((t) => `<option value="${t.id}" ${ui.type === t.id ? "selected" : ""}>${t.icon} ${hub.esc(t.label)}</option>`).join("")}
          </select>
          <select id="puz-diff">
            <option value="all">Dificuldades</option>
            ${Object.values(db.DIFFICULTIES).map((d) => `<option value="${d.id}" ${ui.difficulty === d.id ? "selected" : ""}>${d.icon} ${hub.esc(d.label)}</option>`).join("")}
          </select>
          <select id="puz-theme">
            <option value="all">Todos Temas (12)</option>
            ${Object.values(db.THEMES).map((tm) => `<option value="${tm.id}" ${ui.theme === tm.id ? "selected" : ""}>${tm.icon} ${hub.esc(tm.label)}</option>`).join("")}
          </select>
        </div>

        <div class="tactical-checks">
          <label class="check-pill" for="puz-f-inter">
            <input type="checkbox" id="puz-f-inter" ${ui.onlyInteractive ? "checked" : ""}>
            <span>🎮 Só Tabuleiros Interativos SVG (${interCount})</span>
          </label>
          ${savedCount ? `
            <label class="check-pill" for="puz-f-saved">
              <input type="checkbox" id="puz-f-saved" ${ui.onlySaved ? "checked" : ""}>
              <span>⭐ Homebrew Salvos (${savedCount})</span>
            </label>` : ""}
          <span class="badge badge-ink">${filtered.length} no filtro</span>
        </div>
      </div>

      <div class="gm-split-layout">
        <div class="gm-list-col no-glossary">
          <div id="puz-list-scroll" class="gm-list-scroll"></div>
        </div>
        <div id="puz-detail-col" class="gm-detail-col"></div>
      </div>`;

    const listEl = container.querySelector("#puz-list-scroll");
    const detailEl = container.querySelector("#puz-detail-col");

    const renderDetailCol = () => {
      const sel = byId.get(ui.selectedId) || null;
      const scaled = sel ? db.scalePuzzleForTier(sel, ui.tierNum) : null;

      detailEl.innerHTML = `
        ${sel && scaled ? buildPuzzleDetailHtml(sel, scaled, db, hub, {}) : `<div class="muted-note">Selecione ou sorteie um puzzle na lista à esquerda.</div>`}

        ${ui.log.length ? `
          <div class="parchment-box no-glossary">
            <div class="box-header" style="margin-bottom:0.25rem;">
              <h4>📋 Registro de Tentativas &amp; Consequências</h4>
              <button type="button" id="btn-puz-clr-log" class="btn btn-ink btn-sm">Limpar</button>
            </div>
            <div class="combat-log">
              ${ui.log.map((e) => `<div class="log-entry ${e.cls}"><small class="muted-note">[${e.time}]</small> ${e.html}</div>`).join("")}
            </div>
          </div>` : ""}`;

      const bClr = detailEl.querySelector("#btn-puz-clr-log");
      if (bClr) bClr.onclick = () => { ui.log = []; renderDetailCol(); };

      if (sel && scaled) {
        bindPuzzleDetailEvents(detailEl, sel, scaled, db, hub, renderDetailCol, rootRender);
        enhanceScope(detailEl, hub);
      }
    };

    if (sr && typeof sr.createProgressiveRenderer === "function") {
      activeListRenderer = sr.createProgressiveRenderer({
        items: filtered,
        container: listEl,
        scrollRoot: listEl,
        batchSize: PROGRESSIVE_BATCH,
        emptyHtml: `<div class="muted-note">Nenhum puzzle encontrado para este filtro.</div>`,
        renderItemHtml: (p) => renderRowHtml(p, db, hub)
      });
    } else {
      listEl.innerHTML = filtered.map((p) => renderRowHtml(p, db, hub)).join("") || `<div class="muted-note">Nenhum puzzle encontrado.</div>`;
    }

    listEl.onclick = (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("[data-puz-pick]") : null;
      if (!btn) return;
      ui.selectedId = btn.dataset.puzPick;
      listEl.querySelectorAll("[data-puz-pick].active").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      hub.playSfx("click");
      renderDetailCol();
    };

    hub.bindSearchKeepFocus("#puz-search", (v) => { ui.query = v; }, rootRender);
    container.querySelector("#puz-tier").onchange = (e) => {
      ui.tierNum = parseInt(e.target.value, 10) || 1;
      syncTierToShared(ui.tierNum);
      renderDetailCol();
    };
    container.querySelector("#puz-type").onchange = (e) => { ui.type = e.target.value; rootRender(); };
    container.querySelector("#puz-diff").onchange = (e) => { ui.difficulty = e.target.value; rootRender(); };
    container.querySelector("#puz-theme").onchange = (e) => { ui.theme = e.target.value; rootRender(); };
    container.querySelector("#puz-f-inter").onchange = (e) => { ui.onlyInteractive = e.target.checked; rootRender(); };
    const chkSaved = container.querySelector("#puz-f-saved");
    if (chkSaved) chkSaved.onchange = (e) => { ui.onlySaved = e.target.checked; rootRender(); };

    container.querySelector("#btn-puz-new").onclick = () => openHomebrewPuzzleModal(null, false, db, hub, rootRender);
    container.querySelector("#btn-puz-reset").onclick = () => {
      ui.query = ""; ui.type = "all"; ui.difficulty = "all"; ui.theme = "all";
      ui.onlyInteractive = false; ui.onlySaved = false;
      hub.playSfx("click");
      rootRender();
    };

    const doPuzzleRoll = (opts) => {
      const pool = filtered.length ? filtered : allPuzzles;
      if (!pool.length) return;
      const res = rollSeededPuzzle(pool, Object.assign({ tierNum: ui.tierNum }, opts || {}));
      const hit = res && res.puzzle ? res.puzzle : pool[0];
      recordInDice({
        label: "Sorteio de Puzzle",
        source: "Puzzles & Enigmas",
        expression: `1d${pool.length}${res && res.seed ? ` (${res.seed})` : ""}`,
        total: `#${String(hit.num).padStart(3, "0")}`,
        breakdown: `${hit.name} (${db.TYPES[hit.type].label} • ${db.DIFFICULTIES[hit.difficulty].label})`
      });
      hub.playSfx("dice");
      hub.toast(`Sorteado: <strong>#${String(hit.num).padStart(3, "0")} ${hub.esc(hit.name)}</strong>${res && res.seed ? ` (${hub.esc(res.seed)})` : ""}`);
      rootRender();
    };

    container.querySelector("#btn-puz-random").onclick = () => doPuzzleRoll({ keepLocked: false });

    const bReroll = container.querySelector("#btn-puz-reroll");
    if (bReroll) bReroll.onclick = () => doPuzzleRoll({ keepLocked: true });

    const bUnlock = container.querySelector("#btn-puz-unlock");
    if (bUnlock && locker) {
      bUnlock.onclick = () => { locker.clear(); hub.playSfx("click"); rootRender(); };
    }

    const bSeedApply = container.querySelector("#btn-puz-seed-apply");
    const inpSeed = container.querySelector("#puz-seed-input");
    if (bSeedApply && inpSeed) {
      bSeedApply.onclick = () => {
        const raw = inpSeed.value.trim();
        if (!raw) return;
        doPuzzleRoll({ seed: raw, keepLocked: false });
      };
    }

    renderDetailCol();
  }

  const API = {
    VERSION: "8.3.0",
    applyFocus,
    emitPuzzleRiddleQr,
    openPlayerProjectionModal,
    rollSeededPuzzle,
    render
  };

  global.LIVRO_ALMA_GEN_PUZZLES = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("puzzles", API);
  }
})(window);
