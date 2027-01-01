/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 7, ENTREGA 7.7: COMPÊNDIO DE 400+ ARMADILHAS,
   COMBINADOR MODULAR & INTEGRAÇÃO CRUZADA COM LOOT/CAMPANHA
   Arquivo: js/ui/mestre/geradores/gen-armadilhas.js
   Exportação Global: window.LIVRO_ALMA_GEN_ARMADILHAS
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/ui/mestre/mestre-geradores.js (LIVRO_ALMA_MESTRE_GERADORES)
     - js/core/store.js (LIVRO_ALMA_STORE — campaign.savedTraps & regras)
     - js/core/search-engine.js (LIVRO_ALMA_SEARCH — Listas Progressivas)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Exclusivo do Mestre)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - data/mestre/armadilhas/registro-armadilhas.js (LIVRO_ALMA_ARMADILHAS)
   Novidades v7.2 (Lote 7):
     - Ponte pós-desarme: enviar peças/reagentes recuperados direto para o Loot
     - Gerar Tesouro temático no Patamar I–IV da armadilha (via barramento)
     - Sincronização de Patamar com o contexto compartilhado dos 7 Geradores
     - Botão de cópia rápida da ficha escalada da armadilha
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_ID = "armadilhas";
  const PROGRESSIVE_BATCH = 60;

  const COND_LABELS = {
    hemorragia:     "Hemorragia",
    queimando:      "Queimando",
    ensopado:       "Ensopado",
    inflamavel:     "Inflamável",
    membro_inut:    "Membro Inut.",
    ferimento_int:  "Ferim. Interno",
    manco:          "Manco",
    mudo:           "Mudo",
    visao_prej:     "Visão Prej.",
    vulneravel:     "Vulnerável",
    atordoado_leve: "Abalado"
  };

  let activeListRenderer = null;

  const ui = {
    subMode: "compendio", // "compendio" | "combinador"
    query: "",
    severity: "all",
    location: "all",
    type: "all",
    complexity: "all",    // "all" | "simple" | "complex"
    conditionId: "all",
    onlySaved: false,
    tierNum: 1,
    selectedId: "trap_001",
    complexRound: 1,
    rollLog: [],
    seed: "",
    narContext: null,

    // Estado do Combinador Modular
    combTriggerId: "",
    combMechanismId: "",
    combElementId: "",
    combCounterId: "",
    combSeverity: "perigoso",
    combLocation: "sala",
    combIsComplex: false,
    combPreview: null
  };

  function getDb()        { return global.LIVRO_ALMA_ARMADILHAS || global.LIVRO_ALMA_ARMADILHAS_100 || null; }
  function getStore()     { return global.LIVRO_ALMA_STORE || null; }
  function getSearch()    { return global.LIVRO_ALMA_SEARCH || null; }
  function getDice()      { return global.LIVRO_ALMA_DICE || null; }
  function getGlossary()  { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getGeradores() { return global.LIVRO_ALMA_MESTRE_GERADORES || null; }
  function getNar()       { return global.LIVRO_ALMA_NARRATIVE || null; }

  const TRAP_LOC_TAG_MAP = {
    porta: ["urbano", "militar"],
    corredor: ["antigo", "militar"],
    bau: ["submundo", "nobre"],
    sala: ["antigo", "nobre"],
    cripta: ["sombrio", "sagrado"],
    floresta: ["selvagem"],
    esgoto: ["submundo", "urbano"],
    caverna: ["subterraneo", "selvagem"],
    templo: ["sagrado", "antigo"],
    porto: ["maritimo", "urbano"],
    torre: ["arcano", "nobre"],
    gelo: ["selvagem", "sombrio"],
    deserto: ["antigo", "selvagem"]
  };

  const TRAP_WARNING_TEMPLATES = [
    { text: "Pequenas marcas de #indicio# no piso a 1,5 m do ponto de disparo denunciam a zona de risco a olhos atentos.", tags: ["militar", "urbano", "antigo"], weight: 1.2 },
    { text: "Um leve odor de #cheiro# paira rente ao chão, e a poeira está curiosamente ausente sobre #alvo#.", tags: ["arcano", "sombrio", "submundo"], weight: 1.2 },
    { text: "Um ruído metálico quase inaudível — como uma mola sob tensão — vibra quando alguém pisa próximo a #alvo#.", tags: ["nobre", "subterraneo", "sagrado"], weight: 1.1 },
    { text: "Folhas secas ou fragmentos de osso se acumulam em padrão irregular ao redor de #alvo#, evitando o centro exato do gatilho.", tags: ["selvagem", "maritimo", "sombrio"], weight: 1.1 }
  ];

  const TRAP_TACTICAL_TWISTS = [
    { text: "Rearme automático em 1d4 rodadas: quem ficar parado na área após o primeiro disparo corre risco novamente.", tags: ["militar", "arcano"], weight: 1.2 },
    { text: "Barulho de alerta: ao disparar, o mecanismo ecoa por até 18 m, atraindo sentinelas ou criaturas próximas.", tags: ["urbano", "submundo", "nobre"], weight: 1.2 },
    { text: "Atalho de desvio: um símbolo discreto gravado pelos construtores indica exatamente onde pisar para atravessar sem disparar.", tags: ["sagrado", "antigo", "subterraneo"], weight: 1.1 },
    { text: "Desarme arriscado: falhar por 5 ou mais no desarme dispara o mecanismo imediatamente sobre o sabotador com desvantagem no TR.", tags: ["sombrio", "selvagem", "maritimo"], weight: 1.1 }
  ];

  function collectTrapTags(tr) {
    const tags = [];
    if (tr && tr.location && TRAP_LOC_TAG_MAP[tr.location]) {
      TRAP_LOC_TAG_MAP[tr.location].forEach((t) => { if (!tags.includes(t)) tags.push(t); });
    }
    if (tr && norm(tr.type).includes("mag")) tags.push("arcano");
    if (!tags.length) tags.push("antigo", "militar");
    return tags;
  }

  function buildTrapNarrativeContext(tr, seed) {
    const nar = getNar();
    if (!nar || !tr) return null;
    const rng = nar.createRng(seed).fork("warning");
    const tags = collectTrapTags(tr);
    const warnTpl = nar.pickWeighted(TRAP_WARNING_TEMPLATES, rng, tags) || TRAP_WARNING_TEMPLATES[0];
    const twistTpl = nar.pickWeighted(TRAP_TACTICAL_TWISTS, rng, tags) || TRAP_TACTICAL_TWISTS[0];
    const grammar = {
      indicio: ["arranhões paralelos", "fuligem recente", "gotas ressecadas de óleo", "lascas de pedra fresca", "fios quase transparentes"],
      cheiro: ["ozônio e enxofre", "resina cáustica", "óleo de engrenagem", "erva amarga e toxina", "ferrugem úmida"],
      alvo: ["a soleira", "a laje central", "o trinco", "o batente lateral", "a moldura do cofre"]
    };
    return {
      seed,
      trapId: tr.id,
      warningSign: nar.expand(warnTpl.text, grammar, rng, tags),
      tacticalTwist: twistTpl.text
    };
  }

  function rollSeededTrap(pool, opts) {
    const o = opts || {};
    const nar = getNar();
    const list = Array.isArray(pool) ? pool : [];
    if (!list.length) return null;

    if (!nar) {
      const hit = list[Math.floor(Math.random() * list.length)] || list[0];
      ui.selectedId = hit.id;
      ui.complexRound = 1;
      return { trap: hit, seed: "", narContext: null };
    }

    const locker = nar.getLocker(GEN_ID);
    const keepLocked = Boolean(o.keepLocked);
    if (!keepLocked) locker.clear();

    const seed = o.seed ? nar.normalizeSeed(o.seed, "TRAP") : nar.makeSeed("TRAP");
    ui.seed = seed;
    const rng = nar.createRng(seed);

    const prevTrap = list.find((t) => t.id === ui.selectedId) || null;
    const prevState = { trap: prevTrap, warning: ui.narContext };
    const chosen = locker.resolveBlock("trap", prevState, () => {
      const rTr = rng.fork("trap");
      return rTr.pick(list) || list[0];
    });

    if (chosen) {
      ui.selectedId = chosen.id;
      ui.complexRound = 1;
    }

    ui.narContext = locker.resolveBlock("warning", prevState, () => {
      return buildTrapNarrativeContext(chosen, seed);
    });

    return { trap: chosen, seed, narContext: ui.narContext };
  }

  function ensureTrapNarrativeState(tr) {
    const nar = getNar();
    if (!nar || !tr) return null;
    if (!ui.seed) ui.seed = nar.makeSeed("TRAP");
    if (!ui.narContext) {
      ui.narContext = buildTrapNarrativeContext(tr, ui.seed);
    }
    return ui.narContext;
  }

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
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
    if (hub && typeof hub.enhanceScope === "function") {
      hub.enhanceScope(el);
      return;
    }
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function recordInDice(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll(payload);
    }
  }

  function triggerBrutalCrit(dmgType, contextLabel) {
    const st = getStore();
    if (st && typeof st.isRuleEnabled === "function" && !st.isRuleEnabled("optCriticosBrutais")) return;
    const dice = getDice();
    if (dice && typeof dice.openBrutalCritModal === "function") {
      dice.openBrutalCritModal(dmgType || "perfurante", contextLabel);
      return;
    }
    if (global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.openBrutalCritModal === "function") {
      global.LIVRO_ALMA_STATUS.openBrutalCritModal(dmgType || "perfurante", contextLabel);
    }
  }

  function pushLog(html) {
    ui.rollLog.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      html
    });
    if (ui.rollLog.length > 20) ui.rollLog.length = 20;
  }

  function saveCustomTrapToCampaign(trap) {
    const st = getStore();
    if (!st || !trap) return { ok: false, reason: "Armazenamento de campanha indisponível." };
    const camp = typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (!camp) return { ok: false, reason: "Campanha não carregada." };
    if (!Array.isArray(camp.savedTraps)) camp.savedTraps = [];

    const copy = Object.assign({}, trap, { isCustom: true, source: "Campanha (Combinador)" });
    const idx = camp.savedTraps.findIndex((x) => x && x.id === copy.id);
    if (idx >= 0) camp.savedTraps[idx] = copy;
    else camp.savedTraps.unshift(copy);

    st.save("armadilhas:save-custom");
    return { ok: true, trap: copy };
  }

  function deleteCustomTrapFromCampaign(trapId) {
    const st = getStore();
    if (!st || !trapId) return false;
    const camp = typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (!camp || !Array.isArray(camp.savedTraps)) return false;
    const before = camp.savedTraps.length;
    camp.savedTraps = camp.savedTraps.filter((x) => x && x.id !== trapId);
    if (camp.savedTraps.length !== before) {
      st.save("armadilhas:delete-custom");
      return true;
    }
    return false;
  }

  /* --------------------------------------------------------------------------
     1. PONTES CRUZADAS (PEÇAS RECUPERADAS -> LOOT, TESOURO & CÓPIA RÁPIDA)
     -------------------------------------------------------------------------- */
  function buildSalvageEntryForTrap(tr, scaled) {
    const dmgNorm = norm(tr.dmgType || "");
    const typeNorm = norm(tr.type || "");
    const tierMult = Math.max(1, Number(ui.tierNum) || 1);
    const basePo = (tr.isComplex ? 60 : 25) * tierMult;

    let name = `Mecanismo Recuperado (${tr.name})`;
    let subType = "trap_salvage";
    let category = "material";
    let desc = `Molas, engrenagens e lâminas recuperadas ao desarmar "${tr.name}". Pode ser vendido ou reaproveitado em Bancadas.`;

    if (dmgNorm.includes("veneno")) {
      name = `Frasco de Toxina Extraída (${tr.name})`;
      subType = "poison_ingredient";
      desc = `Dose bruta de veneno recolhida do reservatório de "${tr.name}" (${scaled.dmgExpr} ${tr.dmgType}). Útil na Bancada de Venenos.`;
    } else if (dmgNorm.includes("fogo") || dmgNorm.includes("trovej")) {
      name = `Carga Incendiária / Pólvora (${tr.name})`;
      subType = "powder";
      category = "consumable";
      desc = `Carga volátil recuperada intacta ao desarmar "${tr.name}". Útil na Bancada de Bombas & Munição.`;
    } else if (typeNorm.includes("mag") || dmgNorm.includes("energia") || dmgNorm.includes("necrot") || dmgNorm.includes("radiant") || dmgNorm.includes("psiqu")) {
      name = `Núcleo Rúnico Desativado (${tr.name})`;
      subType = "arcane_salvage";
      desc = `Cristal/selo arcano extraído de "${tr.name}" (${tr.dmgType}). Valorizado por Artífices, Alquimistas e Empórios Arcanos.`;
    }

    return {
      uid: `tr_salv_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      included: true,
      kind: "material",
      name,
      subtitle: `Desarme de Armadilha (Patamar ${tierMult}) • ~${basePo} po`,
      desc,
      qty: 1,
      badge: "🔩 Peças",
      badgeCls: "badge-steel",
      payload: {
        name,
        category,
        subType,
        qty: 1,
        weightKg: tr.isComplex ? 1.5 : 0.6,
        valuePo: basePo,
        desc
      }
    };
  }

  function salvageTrapToLoot(tr, scaled, hub) {
    const ger = getGeradores();
    if (!ger || typeof ger.sendToLoot !== "function") {
      if (hub) hub.toast("⚠️ Gerador de Loot indisponível.");
      return;
    }
    const entry = buildSalvageEntryForTrap(tr, scaled);
    ger.sendToLoot({
      entries: [entry],
      tierId: tierNumToLootTierId(ui.tierNum),
      note: `Peças de "${tr.name}" adicionadas ao Loot`,
      openTab: false
    }, hub);
  }

  function openLootForTrapTier(tr, hub) {
    const ger = getGeradores();
    if (!ger || typeof ger.sendToLoot !== "function") {
      if (hub) hub.toast("⚠️ Gerador de Loot indisponível.");
      return;
    }
    ger.sendToLoot({
      scale: tr.isComplex ? "hoard" : "individual",
      tierId: tierNumToLootTierId(ui.tierNum),
      title: `Tesouro Protegido — ${tr.name}`,
      note: `Loot gerado para a armadilha "${tr.name}" (Patamar ${ui.tierNum})`,
      openTab: true
    }, hub);
  }

  function copyTrapSummary(tr, scaled, db, hub) {
    if (!tr || !scaled) return;
    const locM = (db.LOCATIONS && db.LOCATIONS[tr.location]) || { label: tr.location };
    const lines = [
      `🪤 *#${String(tr.num).padStart(3, "0")} ${tr.name}* (${tr.isComplex ? `Complexa • Inic. ${tr.initiative || 20}` : "Simples"} • ${scaled.tierLabel})`,
      `📍 Local: ${locM.label} | 👁️ Detectar: CD ${scaled.detectDC} (${tr.detectSkill}) | 🛠️ Desarmar: CD ${scaled.disarmDC}`,
      `🎯 ${scaled.isAttack ? `Ataque +${scaled.atkBonus}` : `${tr.mode} CD ${scaled.saveDC}`} | 💥 Dano: ${scaled.dmgExpr} (méd. ${scaled.avgDmg}) ${tr.dmgType}`,
      `⚡ Gatilho: ${tr.trigger}`,
      `💥 Efeito: ${tr.effect}`,
      `🛠️ Desarme: ${tr.disarm}`
    ];
    const txt = lines.join("\n");
    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
      global.navigator.clipboard.writeText(txt).then(() => {
        hub.playSfx("page");
        hub.toast("📋 Ficha da armadilha copiada!");
      }).catch(() => hub.toast("⚠️ Não foi possível copiar automaticamente."));
    } else {
      hub.openExpandedModal(`📋 ${tr.name}`, `<textarea rows="9" style="width:100%;">${hub.esc(txt)}</textarea>`);
    }
  }

  /* --------------------------------------------------------------------------
     2. CARTÃO COMPLETO DE ARMADILHA (SIMPLES OU COMPLEXA COM INICIATIVA)
     -------------------------------------------------------------------------- */
  function buildTrapCardHtml(tr, scaled, db, hub, opts) {
    const o = opts || {};
    const hideExpand = Boolean(o.hideExpand);
    const nar = getNar();
    const locker = nar ? nar.getLocker(GEN_ID) : null;
    const nCtx = ensureTrapNarrativeState(tr);
    const trapLocked = locker ? locker.isLocked("trap") : false;
    const warnLocked = locker ? locker.isLocked("warning") : false;
    const sevM = db.SEVERITIES[tr.severity] || { label: tr.severity, icon: "", badge: "badge-gold" };
    const locM = db.LOCATIONS[tr.location] || { label: tr.location, icon: "" };
    const typM = db.TYPES[tr.type] || { label: tr.type, icon: "" };
    const condLbl = tr.conditionId ? (COND_LABELS[tr.conditionId] || tr.conditionId) : "";

    return `
      <div class="gm-stat-panel">
        <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
          <div>
            <h3>#${String(tr.num).padStart(3, "0")} ${hub.esc(tr.name)}</h3>
            <div class="muted-note" style="font-size:0.78rem;">
              ${hub.esc(locM.label)} • ${hub.esc(typM.label)} • ${hub.esc(scaled.tierLabel)}${tr.source ? ` • ${hub.esc(tr.source)}` : ""}${ui.seed ? ` • Semente ${hub.esc(ui.seed)}` : ""}
            </div>
          </div>
          <div class="inline-controls wrap">
            ${tr.isComplex ? `<span class="badge badge-arcane">Complexa (Inic. ${tr.initiative || 20})</span>` : `<span class="badge badge-ink">Simples</span>`}
            <span class="badge ${sevM.badge}">${hub.esc(sevM.label)}</span>
            ${nar ? `<button type="button" class="la-nar-lock-btn ${trapLocked ? "is-locked" : ""}" data-la-lock="trap" title="${trapLocked ? "Armadilha travada ao rerrolar" : "Travar armadilha e rerrolar apenas o sinal/variação"}">${nar.icon(trapLocked ? "lock" : "unlock", 13)} <span>${trapLocked ? "Travada" : "Travar"}</span></button>` : ""}
            <button type="button" class="btn btn-ink btn-sm" data-tr-copy="1" title="Copiar resumo escalado da armadilha">Copiar</button>
            ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-tr-exp="1">Expandir</button>` : ""}
          </div>
        </div>

        <div class="tag-list no-glossary" style="margin-bottom:0.5rem;">
          <span class="badge badge-steel">Detectar: CD ${scaled.detectDC} (${hub.esc(tr.detectSkill)})</span>
          <span class="badge badge-emerald">Desarmar: CD ${scaled.disarmDC}</span>
          ${scaled.isAttack
            ? `<span class="badge badge-wax">Ataque: +${scaled.atkBonus}</span>`
            : `<span class="badge badge-wax">${hub.esc(tr.mode)} CD ${scaled.saveDC}</span>`}
          <span class="badge badge-gold">Dano: ${hub.esc(scaled.dmgExpr)} (méd. ${scaled.avgDmg}) ${hub.esc(tr.dmgType)}</span>
          ${condLbl ? `<span class="badge badge-wax">${hub.esc(condLbl)}</span>` : ""}
          ${tr.isCustom ? `<span class="badge badge-gold">Salva na Campanha</span>` : ""}
        </div>

        ${nar && nCtx ? `
          <div style="margin-bottom:0.45rem;">
            ${nar.renderBlockCard({
              blockKey: "warning",
              locked: warnLocked,
              audience: "player",
              iconName: "alert",
              title: "Sinal de Alerta & Variação Tática",
              bodyHtml: `
                <div style="font-size:0.83rem; line-height:1.45;"><strong>Sinal Visível (Jogadores • ${hub.esc(tr.detectSkill)} CD ${scaled.detectDC}):</strong> ${hub.esc(nCtx.warningSign)}</div>
                <div class="muted-note" style="font-size:0.79rem; margin-top:0.28rem; padding-top:0.25rem; border-top:1px dashed var(--border);">
                  <strong>Variação Tática (Mestre):</strong> ${hub.esc(nCtx.tacticalTwist)}
                </div>`
            })}
          </div>` : ""}

        <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.45rem; font-size:0.83rem;">
          <div><strong>Gatilho:</strong> ${hub.esc(tr.trigger)}</div>
          <div style="margin-top:0.25rem;"><strong>Efeito:</strong> ${hub.esc(tr.effect)}</div>
        </div>

        ${tr.isComplex ? `
          <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.45rem; font-size:0.81rem;">
            <div class="box-header no-glossary" style="margin-bottom:0.25rem;">
              <strong>⏱️ Estrutura de Armadilha Complexa — Iniciativa ${tr.initiative || 20}</strong>
              <div class="inline-controls">
                <span class="badge badge-arcane">Rodada ${ui.complexRound}</span>
                <button type="button" class="btn btn-ink btn-sm" data-tr-round-reset="1" title="Zerar contador de rodadas">↺</button>
              </div>
            </div>
            ${(tr.activeElements && tr.activeElements.length) ? `
              <div style="margin-bottom:0.25rem;">
                <strong>⚡ Elementos Ativos:</strong>
                <ul style="margin:0.15rem 0 0 1.15rem;">${tr.activeElements.map((x) => `<li>${hub.esc(x)}</li>`).join("")}</ul>
              </div>` : ""}
            ${(tr.dynamicElements && tr.dynamicElements.length) ? `
              <div style="margin-bottom:0.25rem;">
                <strong>🔄 Elementos Dinâmicos:</strong>
                <ul style="margin:0.15rem 0 0 1.15rem;">${tr.dynamicElements.map((x) => `<li>${hub.esc(x)}</li>`).join("")}</ul>
              </div>` : ""}
            ${(tr.constantElements && tr.constantElements.length) ? `
              <div style="margin-bottom:0.25rem;">
                <strong>🧱 Elementos Constantes:</strong>
                <ul style="margin:0.15rem 0 0 1.15rem;">${tr.constantElements.map((x) => `<li>${hub.esc(x)}</li>`).join("")}</ul>
              </div>` : ""}
            ${(tr.countermeasures && tr.countermeasures.length) ? `
              <div>
                <strong>🛡️ Contramedidas de Desarme:</strong>
                <ul style="margin:0.15rem 0 0 1.15rem;">${tr.countermeasures.map((x) => `<li>${hub.esc(x)}</li>`).join("")}</ul>
              </div>` : ""}
          </div>` : ""}

        <div class="feature-card" style="border-left-color:var(--emerald); margin-bottom:0.5rem; font-size:0.81rem;">
          <div><strong>🛠️ Como Desarmar:</strong> ${hub.esc(tr.disarm)}</div>
          <div style="margin-top:0.2rem;"><strong>🛡️ Contramedida / Dica:</strong> ${hub.esc(tr.counter)}</div>
        </div>

        <!-- INTEGRAÇÃO CRUZADA PÓS-DESARME -->
        <div class="inline-controls wrap no-glossary" style="margin-bottom:0.45rem; padding-top:0.35rem; border-top:1px dashed var(--border);">
          <span class="mini-label">🔗 Pós-Desarme:</span>
          <button type="button" class="btn btn-steel btn-sm" data-tr-salvage="1" title="Adiciona peças/reagentes recuperados ao espólio no Gerador de Loot">🔩 Peças p/ Loot</button>
          <button type="button" class="btn btn-gold btn-sm" data-tr-loot="1" title="Gera um tesouro protegido por esta armadilha no Gerador de Loot">💰 Gerar Tesouro (Patamar ${ui.tierNum})</button>
        </div>

        <div class="inline-controls wrap no-glossary" style="justify-content:space-between; padding-top:0.4rem; border-top:1px dashed var(--border);">
          <div class="inline-controls wrap">
            ${o.allowSaveButton ? `<button type="button" class="btn btn-emerald btn-sm" data-tr-save-custom="1">💾 Salvar na Campanha</button>` : ""}
            ${(tr.isCustom && !o.allowSaveButton) ? `<button type="button" class="btn btn-wax btn-sm" data-tr-del-custom="${hub.esc(tr.id)}">🗑️ Apagar Salva</button>` : ""}
          </div>
          <div class="inline-controls wrap">
            ${tr.isComplex ? `<button type="button" class="btn btn-arcane btn-sm" data-tr-roll-round="1">⏱️ Disparar Rodada ${ui.complexRound}</button>` : ""}
            ${scaled.isAttack ? `<button type="button" class="btn btn-wax btn-sm" data-tr-roll-atk="1">🎲 Ataque (+${scaled.atkBonus})</button>` : ""}
            <button type="button" class="btn btn-gold btn-sm" data-tr-roll-dmg="1">💥 Dano (${hub.esc(scaled.dmgExpr)})</button>
            <button type="button" class="btn btn-ink btn-sm" data-tr-roll-half="1">½ Metade</button>
          </div>
        </div>
      </div>`;
  }

  function bindTrapCardActions(scope, tr, scaled, db, hub, refreshDetail, rootRender) {
    if (!scope || !tr) return;
    const nar = getNar();
    if (nar) {
      const locker = nar.getLocker(GEN_ID);
      nar.bindLockButtons(scope, locker, () => {
        if (hub) hub.playSfx("click");
        if (typeof rootRender === "function") rootRender();
        else refreshDetail();
      });
    }

    const bCopy = scope.querySelector("[data-tr-copy]");
    if (bCopy) bCopy.onclick = () => copyTrapSummary(tr, scaled, db, hub);

    const bSalv = scope.querySelector("[data-tr-salvage]");
    if (bSalv) bSalv.onclick = () => salvageTrapToLoot(tr, scaled, hub);

    const bLoot = scope.querySelector("[data-tr-loot]");
    if (bLoot) bLoot.onclick = () => openLootForTrapTier(tr, hub);

    const bResetR = scope.querySelector("[data-tr-round-reset]");
    if (bResetR) {
      bResetR.onclick = () => {
        ui.complexRound = 1;
        hub.playSfx("click");
        refreshDetail();
      };
    }

    const bRound = scope.querySelector("[data-tr-roll-round]");
    if (bRound) {
      bRound.onclick = () => {
        const curR = ui.complexRound;
        const dmg = hub.rollFormula(scaled.dmgExpr, false);
        const activeTxt = (tr.activeElements && tr.activeElements[0]) || tr.effect;
        const msg = `⏱️ <strong>${hub.esc(tr.name)}</strong> — Rodada ${curR} (Inic. ${tr.initiative || 20} • ${hub.esc(tr.mode)} CD ${scaled.saveDC}): <strong>${dmg.total} ${hub.esc(tr.dmgType)}</strong> [${dmg.text}]`;
        pushLog(`${msg}<div style="font-size:0.75rem; margin-top:0.12rem;">${hub.esc(activeTxt)}</div>`);
        recordInDice({
          label: `Complexa R${curR}: ${tr.name}`,
          source: "400+ Armadilhas",
          expression: scaled.dmgExpr,
          total: dmg.total,
          breakdown: `Rodada ${curR} (Inic. ${tr.initiative || 20}) • ${dmg.text} ${tr.dmgType}`,
          damageType: tr.dmgType
        });
        ui.complexRound += 1;
        hub.playSfx("bomb");
        hub.toast(msg, 4800);
        refreshDetail();
      };
    }

    const bAtk = scope.querySelector("[data-tr-roll-atk]");
    if (bAtk) {
      bAtk.onclick = () => {
        const d20 = hub.rollDie(20);
        const total = d20 + scaled.atkBonus;
        const isCrit = d20 === 20;
        const isFumble = d20 === 1;
        const dmg = hub.rollFormula(scaled.dmgExpr, isCrit);
        const msg = `🪤 <strong>${hub.esc(tr.name)}</strong> — Ataque: <strong>${total}</strong> (d20=${d20}${isCrit ? " 🌟CRÍTICO!" : ""}) • Dano: <strong>${dmg.total} ${hub.esc(tr.dmgType)}</strong> [${dmg.text}]`;
        pushLog(msg);
        recordInDice({
          label: `Armadilha: ${tr.name} (Ataque)`,
          source: "400+ Armadilhas",
          expression: `1d20+${scaled.atkBonus}`,
          total,
          breakdown: `[${d20}] +${scaled.atkBonus} • Dano ${dmg.total} ${tr.dmgType} [${dmg.text}]`,
          isCrit,
          isFumble,
          damageType: tr.dmgType
        });
        hub.playSfx(isCrit ? "crit" : "dice");
        hub.toast(msg, 4500);
        if (isCrit) triggerBrutalCrit(tr.dmgType, `Armadilha: ${tr.name}`);
        refreshDetail();
      };
    }

    const bDmg = scope.querySelector("[data-tr-roll-dmg]");
    if (bDmg) {
      bDmg.onclick = () => {
        const dmg = hub.rollFormula(scaled.dmgExpr, false);
        const msg = `💥 <strong>${hub.esc(tr.name)}</strong> (${hub.esc(tr.mode)} CD ${scaled.saveDC}) — Dano: <strong>${dmg.total} ${hub.esc(tr.dmgType)}</strong> [${dmg.text}]`;
        pushLog(msg);
        recordInDice({
          label: `Armadilha: ${tr.name} (${tr.mode} CD ${scaled.saveDC})`,
          source: "400+ Armadilhas",
          expression: scaled.dmgExpr,
          total: dmg.total,
          breakdown: `${dmg.text} ${tr.dmgType}`,
          damageType: tr.dmgType
        });
        hub.playSfx("bomb");
        hub.toast(msg, 4500);
        refreshDetail();
      };
    }

    const bHalf = scope.querySelector("[data-tr-roll-half]");
    if (bHalf) {
      bHalf.onclick = () => {
        const dmg = hub.rollFormula(scaled.dmgExpr, false);
        const half = Math.max(1, Math.floor(dmg.total / 2));
        const msg = `🛡️ <strong>${hub.esc(tr.name)}</strong> (Passou no TR) — ½ Dano: <strong>${half} ${hub.esc(tr.dmgType)}</strong> (total ${dmg.total})`;
        pushLog(msg);
        recordInDice({
          label: `Armadilha: ${tr.name} (½ Dano)`,
          source: "400+ Armadilhas",
          expression: `(${scaled.dmgExpr}) / 2`,
          total: half,
          breakdown: `Metade de ${dmg.total} [${dmg.text}] ${tr.dmgType}`,
          damageType: tr.dmgType
        });
        hub.playSfx("dice");
        hub.toast(msg, 4000);
        refreshDetail();
      };
    }

    const bSave = scope.querySelector("[data-tr-save-custom]");
    if (bSave) {
      bSave.onclick = () => {
        const res = saveCustomTrapToCampaign(tr);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        ui.selectedId = res.trap.id;
        hub.playSfx("unlock");
        hub.toast(`💾 Armadilha <strong>${hub.esc(res.trap.name)}</strong> salva na Campanha!`);
        if (typeof rootRender === "function") rootRender();
      };
    }

    const bDel = scope.querySelector("[data-tr-del-custom]");
    if (bDel) {
      bDel.onclick = () => {
        if (!global.confirm(`Remover a armadilha salva "${tr.name}" da campanha?`)) return;
        deleteCustomTrapFromCampaign(bDel.dataset.trDelCustom);
        ui.selectedId = "trap_001";
        hub.playSfx("click");
        hub.toast("🗑️ Armadilha salva removida.");
        if (typeof rootRender === "function") rootRender();
      };
    }

    const bExp = scope.querySelector("[data-tr-exp]");
    if (bExp) {
      bExp.onclick = () => {
        hub.openExpandedModal(`🪤 #${String(tr.num).padStart(3, "0")} ${tr.name}`, buildTrapCardHtml(tr, scaled, db, hub, { hideExpand: true }), (mBody) => {
          bindTrapCardActions(mBody, tr, scaled, db, hub, refreshDetail, rootRender);
          enhanceScope(mBody, hub);
        });
      };
    }
  }

  /* --------------------------------------------------------------------------
     3. SUB-ABA: COMBINADOR MODULAR (1.600+ VARIAÇÕES)
     -------------------------------------------------------------------------- */
  function renderCombinerView(bodyEl, db, hub, rootRender) {
    const parts = db.COMBINER_PARTS || {};
    const triggers = parts.triggers || [];
    const mechanisms = parts.mechanisms || [];
    const elements = parts.elements || [];
    const countermeasures = parts.countermeasures || [];

    if (!ui.combPreview && typeof db.generateCombinedTrap === "function") {
      ui.combPreview = db.generateCombinedTrap({
        triggerId: ui.combTriggerId || undefined,
        mechanismId: ui.combMechanismId || undefined,
        elementId: ui.combElementId || undefined,
        counterId: ui.combCounterId || undefined,
        severity: ui.combSeverity,
        location: ui.combLocation,
        isComplex: ui.combIsComplex,
        tierNum: ui.tierNum
      });
    }

    const prev = ui.combPreview;
    const scaled = prev ? db.scaleTrapForTier(prev.trap, ui.tierNum) : null;

    bodyEl.innerHTML = `
      <div class="gm-split-layout">
        <div class="parchment-box no-glossary">
          <div class="box-header" style="margin-bottom:0.35rem;">
            <div>
              <h3>🧩 Combinador Modular de Armadilhas</h3>
              <div class="muted-note" style="font-size:0.76rem;">Combine Gatilho × Mecanismo × Elemento/Condição × Contramedida × Bioma e salve direto na campanha.</div>
            </div>
            <button type="button" id="btn-comb-rand-all" class="btn btn-wax btn-sm">🎲 Sortear Tudo</button>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.45rem;">
            <div class="field-pair">
              <label for="comb-trig">⚡ Gatilho
                <select id="comb-trig">
                  <option value="">🎲 Aleatório</option>
                  ${triggers.map((t) => `<option value="${hub.esc(t.id)}" ${ui.combTriggerId === t.id ? "selected" : ""}>${hub.esc(t.label)}</option>`).join("")}
                </select>
              </label>
              <label for="comb-mech">⚙️ Mecanismo
                <select id="comb-mech">
                  <option value="">🎲 Aleatório</option>
                  ${mechanisms.map((m) => `<option value="${hub.esc(m.id)}" ${ui.combMechanismId === m.id ? "selected" : ""}>${hub.esc(m.label)} (${m.mode})</option>`).join("")}
                </select>
              </label>
            </div>

            <div class="field-pair">
              <label for="comb-elem">💥 Elemento &amp; Condição
                <select id="comb-elem">
                  <option value="">🎲 Aleatório</option>
                  ${elements.map((e) => `<option value="${hub.esc(e.id)}" ${ui.combElementId === e.id ? "selected" : ""}>${hub.esc(e.dmgType)} (${hub.esc(e.tag)} • ${hub.esc(COND_LABELS[e.conditionId] || e.conditionId)})</option>`).join("")}
                </select>
              </label>
              <label for="comb-cnt">🛡️ Contramedida
                <select id="comb-cnt">
                  <option value="">🎲 Aleatório</option>
                  ${countermeasures.map((c) => `<option value="${hub.esc(c.id)}" ${ui.combCounterId === c.id ? "selected" : ""}>${hub.esc(c.disarm.slice(0, 42))}…</option>`).join("")}
                </select>
              </label>
            </div>

            <div class="field-pair">
              <label for="comb-sev">⚠️ Teor de Dano
                <select id="comb-sev">
                  ${Object.values(db.SEVERITIES).map((s) => `<option value="${s.id}" ${ui.combSeverity === s.id ? "selected" : ""}>${s.icon} ${hub.esc(s.label)}</option>`).join("")}
                </select>
              </label>
              <label for="comb-loc">🗺️ Localização / Bioma
                <select id="comb-loc">
                  ${Object.values(db.LOCATIONS).map((l) => `<option value="${l.id}" ${ui.combLocation === l.id ? "selected" : ""}>${l.icon} ${hub.esc(l.label)}</option>`).join("")}
                </select>
              </label>
            </div>

            <div class="field-pair">
              <label for="comb-tier">📈 Patamar
                <select id="comb-tier">
                  ${db.TIERS.map((ti) => `<option value="${ti.num}" ${Number(ui.tierNum) === ti.num ? "selected" : ""}>${hub.esc(ti.label)}</option>`).join("")}
                </select>
              </label>
              <label class="check-pill" for="comb-complex" style="align-self:end; height:36px;">
                <input type="checkbox" id="comb-complex" ${ui.combIsComplex ? "checked" : ""}>
                <span>⏱️ Gerar como Armadilha Complexa (Iniciativa)</span>
              </label>
            </div>

            <button type="button" id="btn-comb-build" class="btn btn-gold full-width">🔧 Gerar / Atualizar Combinação</button>
          </div>
        </div>

        <div id="comb-preview-col" class="gm-detail-col">
          ${prev && scaled ? buildTrapCardHtml(prev.trap, scaled, db, hub, { allowSaveButton: true }) : `<div class="muted-note">Clique em Gerar Combinação para montar sua armadilha.</div>`}
        </div>
      </div>`;

    const rebuildPreview = (randomizeSelectors, forcedSeed) => {
      const nar = getNar();
      const seed = nar ? (forcedSeed ? nar.normalizeSeed(forcedSeed, "TRAP") : nar.makeSeed("TRAP")) : "";
      if (seed) ui.seed = seed;
      const rng = nar && seed ? nar.createRng(seed).fork("combiner") : null;

      if (randomizeSelectors) {
        ui.combTriggerId = (rng && triggers.length) ? rng.pick(triggers).id : "";
        ui.combMechanismId = (rng && mechanisms.length) ? rng.pick(mechanisms).id : "";
        ui.combElementId = (rng && elements.length) ? rng.pick(elements).id : "";
        ui.combCounterId = (rng && countermeasures.length) ? rng.pick(countermeasures).id : "";
      }
      ui.complexRound = 1;
      ui.combPreview = db.generateCombinedTrap({
        triggerId: ui.combTriggerId || (rng && triggers.length ? rng.pick(triggers).id : undefined),
        mechanismId: ui.combMechanismId || (rng && mechanisms.length ? rng.pick(mechanisms).id : undefined),
        elementId: ui.combElementId || (rng && elements.length ? rng.pick(elements).id : undefined),
        counterId: ui.combCounterId || (rng && countermeasures.length ? rng.pick(countermeasures).id : undefined),
        severity: ui.combSeverity,
        location: ui.combLocation,
        isComplex: ui.combIsComplex,
        tierNum: ui.tierNum
      });
      if (ui.combPreview && ui.combPreview.trap) {
        ui.narContext = buildTrapNarrativeContext(ui.combPreview.trap, ui.seed || "TRAP-COMB");
        recordInDice({
          label: `Combinador: ${ui.combPreview.trap.name}`,
          source: "400+ Armadilhas",
          expression: ui.combPreview.scaled.dmgExpr,
          total: `CD ${ui.combPreview.scaled.saveDC}`,
          breakdown: `${ui.combPreview.trap.dmgType} • ${db.LOCATIONS[ui.combPreview.trap.location].label}${ui.seed ? ` • ${ui.seed}` : ""}`
        });
      }
      hub.playSfx("dice");
      rootRender();
    };

    bodyEl.querySelector("#comb-trig").onchange = (e) => { ui.combTriggerId = e.target.value; };
    bodyEl.querySelector("#comb-mech").onchange = (e) => { ui.combMechanismId = e.target.value; };
    bodyEl.querySelector("#comb-elem").onchange = (e) => { ui.combElementId = e.target.value; };
    bodyEl.querySelector("#comb-cnt").onchange = (e) => { ui.combCounterId = e.target.value; };
    bodyEl.querySelector("#comb-sev").onchange = (e) => { ui.combSeverity = e.target.value; };
    bodyEl.querySelector("#comb-loc").onchange = (e) => { ui.combLocation = e.target.value; };
    bodyEl.querySelector("#comb-tier").onchange = (e) => {
      ui.tierNum = parseInt(e.target.value, 10) || 1;
      syncTierToShared(ui.tierNum);
      rootRender();
    };
    bodyEl.querySelector("#comb-complex").onchange = (e) => { ui.combIsComplex = e.target.checked; };
    bodyEl.querySelector("#btn-comb-build").onclick = () => rebuildPreview(false);
    bodyEl.querySelector("#btn-comb-rand-all").onclick = () => rebuildPreview(true);

    if (prev && scaled) {
      const prevCol = bodyEl.querySelector("#comb-preview-col");
      bindTrapCardActions(prevCol, prev.trap, scaled, db, hub, () => renderCombinerView(bodyEl, db, hub, rootRender), rootRender);
      enhanceScope(prevCol, hub);
    }
  }

  /* --------------------------------------------------------------------------
     4. RENDER PRINCIPAL (COMPÊNDIO 400+ COM LISTA PROGRESSIVA + COMBINADOR)
     -------------------------------------------------------------------------- */
  function renderRowHtml(tr, db, hub) {
    const sevM = db.SEVERITIES[tr.severity] || { icon: "⚠️", label: tr.severity, badge: "badge-gold" };
    const typM = db.TYPES[tr.type] || { icon: "⚙️" };
    const locM = db.LOCATIONS[tr.location] || { label: tr.location };
    return `
      <button type="button" class="gm-list-item ${ui.selectedId === tr.id ? "active" : ""}" data-tr-pick="${hub.esc(tr.id)}">
        <span style="min-width:0;">
          <strong>#${String(tr.num).padStart(3, "0")} ${tr.isCustom ? "⭐ " : ""}${tr.isComplex ? "⏱️ " : ""}${typM.icon} ${hub.esc(tr.name)}</strong><br>
          <small class="muted-note">${hub.esc(locM.label)} • ${hub.esc(tr.dmgType)}${tr.conditionId ? ` • ${hub.esc(COND_LABELS[tr.conditionId] || tr.conditionId)}` : ""}</small>
        </span>
        <span class="badge ${sevM.badge}">${sevM.icon} ${hub.esc(sevM.label)}</span>
      </button>`;
  }

  function render(ctx) {
    const { container, rootRender, hub } = ctx;
    const db = getDb();
    destroyProgressiveList();

    if (!db) {
      container.innerHTML = `<div class="muted-note">Catálogo <code>data/mestre/armadilhas/registro-armadilhas.js</code> não carregado.</div>`;
      return;
    }

    const allTraps = typeof db.getAll === "function" ? db.getAll() : (db.LIST || []);
    const savedTraps = typeof db.getSavedCampaignTraps === "function" ? db.getSavedCampaignTraps() : [];
    const complexTotal = allTraps.filter((t) => t && t.isComplex).length;
    const nar = getNar();
    const locker = nar ? nar.getLocker(GEN_ID) : null;
    const lockCount = locker ? locker.count() : 0;

    container.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--wax); margin-bottom:0.6rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>${nar ? nar.icon("trap", 18, "wax") : ""} Compêndio de Armadilhas (${allTraps.length} cadastradas)</h3>
            <div class="muted-note" style="font-size:0.77rem;">
              ${allTraps.length - complexTotal} Simples + <strong>${complexTotal} Complexas (Iniciativa)</strong> em 13 Biomas • Sementes, sinais de alerta e integração com Loot.
            </div>
          </div>
          <div class="inline-controls wrap">
            <div class="segmented">
              <button type="button" class="seg-btn ${ui.subMode === "compendio" ? "active" : ""}" data-tr-sub="compendio">Compêndio (${allTraps.length})</button>
              <button type="button" class="seg-btn ${ui.subMode === "combinador" ? "active" : ""}" data-tr-sub="combinador">Combinador Modular</button>
            </div>
          </div>
        </div>
      </div>
      <div id="tr-submode-host"></div>`;

    container.querySelectorAll("[data-tr-sub]").forEach((b) => {
      b.onclick = () => { ui.subMode = b.dataset.trSub; hub.playSfx("click"); rootRender(); };
    });

    const hostEl = container.querySelector("#tr-submode-host");
    if (ui.subMode === "combinador") {
      renderCombinerView(hostEl, db, hub, rootRender);
      return;
    }

    let filtered = db.filterTraps({
      query: ui.query,
      severity: ui.severity,
      location: ui.location,
      type: ui.type,
      complexity: ui.complexity,
      conditionId: ui.conditionId
    });
    if (ui.onlySaved) filtered = filtered.filter((t) => t && t.isCustom);

    if (filtered.length && (!ui.selectedId || !filtered.some((x) => x.id === ui.selectedId))) {
      ui.selectedId = filtered[0].id;
      ui.complexRound = 1;
    }

    const byId = new Map(filtered.map((t) => [t.id, t]));
    const sr = getSearch();
    const curSel = byId.get(ui.selectedId) || filtered[0] || null;
    if (curSel) ensureTrapNarrativeState(curSel);

    hostEl.innerHTML = `
      <div class="parchment-box no-glossary" style="margin-bottom:0.6rem;">
        ${nar ? `
          <div class="la-nar-seed-row" style="margin-bottom:0.42rem;">
            <span class="la-nar-seed-label">${nar.icon("key", 13, "gold")} Semente:</span>
            <input type="text" id="tr-seed-input" class="la-nar-seed-input tabular-nums" value="${hub.esc(ui.seed || "")}" placeholder="TRAP-XXXX" maxlength="20">
            <button type="button" id="btn-tr-seed-apply" class="btn btn-ink btn-sm">Aplicar</button>
            <button type="button" id="btn-tr-reroll" class="btn btn-ink btn-sm" title="Rerrolar blocos destravados">${nar.icon("refresh", 14)} Rerrolar${lockCount ? ` (${lockCount} trav.)` : ""}</button>
            ${lockCount ? `<button type="button" id="btn-tr-unlock" class="btn btn-ink btn-sm" title="Destravar todos os blocos">${nar.icon("unlock", 14)} Destravar</button>` : ""}
          </div>` : ""}

        <div class="la-gm-filter-stack">
          <div class="la-gm-filter-search">
            <input type="text" id="tr-search" placeholder="Buscar #número, nome, dano, gatilho ou condição..." value="${hub.esc(ui.query)}">
            <button type="button" id="btn-tr-random" class="btn btn-wax btn-sm">${nar ? nar.icon("dice", 14) : ""} Sortear</button>
            <button type="button" id="btn-tr-reset" class="btn btn-ink btn-sm" title="Limpar filtros">Limpar</button>
          </div>

          <div class="la-gm-filter-selects">
            <select id="tr-tier" title="Patamar">
              ${db.TIERS.map((ti) => `<option value="${ti.num}" ${Number(ui.tierNum) === ti.num ? "selected" : ""}>${hub.esc(ti.label)}</option>`).join("")}
            </select>
            <select id="tr-sev" title="Teor">
              <option value="all">Todos Teores</option>
              ${Object.values(db.SEVERITIES).map((s) => `<option value="${s.id}" ${ui.severity === s.id ? "selected" : ""}>${hub.esc(s.label)}</option>`).join("")}
            </select>
            <select id="tr-loc" title="Localização">
              <option value="all">Localizações</option>
              ${Object.values(db.LOCATIONS).map((l) => `<option value="${l.id}" ${ui.location === l.id ? "selected" : ""}>${hub.esc(l.label)}</option>`).join("")}
            </select>
            <select id="tr-type" title="Tipo">
              <option value="all">Todos Tipos</option>
              ${Object.values(db.TYPES).map((t) => `<option value="${t.id}" ${ui.type === t.id ? "selected" : ""}>${hub.esc(t.label)}</option>`).join("")}
            </select>
            <select id="tr-comp" title="Complexidade">
              <option value="all" ${ui.complexity === "all" ? "selected" : ""}>Todas</option>
              <option value="simple" ${ui.complexity === "simple" ? "selected" : ""}>Simples</option>
              <option value="complex" ${ui.complexity === "complex" ? "selected" : ""}>Complexas</option>
            </select>
            <select id="tr-cond" title="Condição">
              <option value="all">Condições</option>
              ${Object.keys(COND_LABELS).map((cid) => `<option value="${cid}" ${ui.conditionId === cid ? "selected" : ""}>${hub.esc(COND_LABELS[cid])}</option>`).join("")}
            </select>
          </div>

          ${savedTraps.length ? `
            <div class="la-gm-filter-toggles">
              <label class="check-pill" for="tr-only-saved">
                <input type="checkbox" id="tr-only-saved" ${ui.onlySaved ? "checked" : ""}>
                <span>Salvas</span>
              </label>
            </div>` : ""}
        </div>
      </div>

      <div class="gm-split-layout">
        <div class="gm-list-col no-glossary">
          <div id="tr-list-scroll" class="gm-list-scroll"></div>
        </div>

        <div id="tr-detail-col" class="gm-detail-col"></div>
      </div>`;

    const listEl = hostEl.querySelector("#tr-list-scroll");
    const detailEl = hostEl.querySelector("#tr-detail-col");

    const renderDetailCol = () => {
      const sel = byId.get(ui.selectedId) || null;
      const scaled = sel ? db.scaleTrapForTier(sel, ui.tierNum) : null;

      detailEl.innerHTML = `
        ${sel && scaled ? buildTrapCardHtml(sel, scaled, db, hub, {}) : `<div class="muted-note">Selecione ou sorteie uma armadilha.</div>`}

        ${ui.rollLog.length ? `
          <div class="parchment-box no-glossary">
            <div class="box-header" style="margin-bottom:0.25rem;">
              <h4>📋 Registro de Disparos</h4>
              <button type="button" id="btn-tr-clr-log" class="btn btn-ink btn-sm">Limpar</button>
            </div>
            <div class="combat-log">
              ${ui.rollLog.map((e) => `<div class="log-entry log-warn"><small class="muted-note">[${e.time}]</small> ${e.html}</div>`).join("")}
            </div>
          </div>` : ""}`;

      const bClr = detailEl.querySelector("#btn-tr-clr-log");
      if (bClr) bClr.onclick = () => { ui.rollLog = []; renderDetailCol(); };

      if (sel && scaled) {
        bindTrapCardActions(detailEl, sel, scaled, db, hub, renderDetailCol, rootRender);
        enhanceScope(detailEl, hub);
      }
    };

    if (sr && typeof sr.createProgressiveRenderer === "function") {
      activeListRenderer = sr.createProgressiveRenderer({
        items: filtered,
        container: listEl,
        scrollRoot: null,
        batchSize: PROGRESSIVE_BATCH,
        emptyHtml: `<div class="muted-note">Nenhuma armadilha encontrada para este filtro.</div>`,
        renderItemHtml: (tr) => renderRowHtml(tr, db, hub)
      });
    } else {
      listEl.innerHTML = filtered.map((tr) => renderRowHtml(tr, db, hub)).join("") || `<div class="muted-note">Nenhuma armadilha encontrada.</div>`;
    }

    listEl.onclick = (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("[data-tr-pick]") : null;
      if (!btn) return;
      ui.selectedId = btn.dataset.trPick;
      ui.complexRound = 1;
      listEl.querySelectorAll("[data-tr-pick].active").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      hub.playSfx("click");
      renderDetailCol();
    };

    hub.bindSearchKeepFocus("#tr-search", (v) => { ui.query = v; }, rootRender);
    hostEl.querySelector("#tr-sev").onchange = (e) => { ui.severity = e.target.value; rootRender(); };
    hostEl.querySelector("#tr-loc").onchange = (e) => { ui.location = e.target.value; rootRender(); };
    hostEl.querySelector("#tr-type").onchange = (e) => { ui.type = e.target.value; rootRender(); };
    hostEl.querySelector("#tr-comp").onchange = (e) => { ui.complexity = e.target.value; rootRender(); };
    hostEl.querySelector("#tr-cond").onchange = (e) => { ui.conditionId = e.target.value; rootRender(); };
    hostEl.querySelector("#tr-tier").onchange = (e) => {
      ui.tierNum = parseInt(e.target.value, 10) || 1;
      syncTierToShared(ui.tierNum);
      renderDetailCol();
    };

    const chkSaved = hostEl.querySelector("#tr-only-saved");
    if (chkSaved) chkSaved.onchange = (e) => { ui.onlySaved = e.target.checked; rootRender(); };

    hostEl.querySelector("#btn-tr-reset").onclick = () => {
      ui.query = ""; ui.severity = "all"; ui.location = "all"; ui.type = "all";
      ui.complexity = "all"; ui.conditionId = "all"; ui.onlySaved = false;
      hub.playSfx("click");
      rootRender();
    };

    const doTrapRoll = (opts) => {
      const pool = filtered.length ? filtered : allTraps;
      if (!pool.length) return;
      const res = rollSeededTrap(pool, opts || {});
      const hit = res && res.trap ? res.trap : pool[0];
      recordInDice({
        label: "Sorteio de Armadilha",
        source: "400+ Armadilhas",
        expression: `1d${pool.length}${res && res.seed ? ` (${res.seed})` : ""}`,
        total: `#${String(hit.num).padStart(3, "0")}`,
        breakdown: `${hit.name} (${db.SEVERITIES[hit.severity].label} • ${hit.isComplex ? "Complexa" : "Simples"} • ${hit.dmgType})`
      });
      hub.playSfx("dice");
      hub.toast(`Sorteada: <strong>#${String(hit.num).padStart(3, "0")} ${hub.esc(hit.name)}</strong>${res && res.seed ? ` (${hub.esc(res.seed)})` : ""}`);
      rootRender();
    };

    hostEl.querySelector("#btn-tr-random").onclick = () => doTrapRoll({ keepLocked: false });

    const bReroll = hostEl.querySelector("#btn-tr-reroll");
    if (bReroll) bReroll.onclick = () => doTrapRoll({ keepLocked: true });

    const bUnlock = hostEl.querySelector("#btn-tr-unlock");
    if (bUnlock && locker) {
      bUnlock.onclick = () => { locker.clear(); hub.playSfx("click"); rootRender(); };
    }

    const bSeedApply = hostEl.querySelector("#btn-tr-seed-apply");
    const inpSeed = hostEl.querySelector("#tr-seed-input");
    if (bSeedApply && inpSeed) {
      bSeedApply.onclick = () => {
        const raw = inpSeed.value.trim();
        if (!raw) return;
        doTrapRoll({ seed: raw, keepLocked: false });
      };
    }

    renderDetailCol();
  }

  const API = {
    VERSION: "8.3.0",
    rollSeededTrap,
    render
  };

  global.LIVRO_ALMA_GEN_ARMADILHAS = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("armadilhas", API);
  }
})(window);
