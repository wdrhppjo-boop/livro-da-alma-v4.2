/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 4: BESTIÁRIO COMPLETO + 180 ARQUÉTIPOS
   SEMÂNTICOS HiDPI (256×256) + ZOOM DE RETRATO + EXTRAÇÃO & COLHEITA
   Arquivo: js/ui/mestre/mestre-bestiario.js
   Exportação Global: window.LIVRO_ALMA_MESTRE_BESTIARIO
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/ui/mestre/mestre-geradores.js (LIVRO_ALMA_MESTRE_GERADORES)
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/creature-art-engine.js (LIVRO_ALMA_CREATURE_ART v7.4.0 + 8 Packs)
     - js/core/art-engine.js (LIVRO_ALMA_ART — ponte opcional)
     - js/core/search-engine.js (LIVRO_ALMA_SEARCH — Listas Progressivas)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Histórico & Críticos Brutais)
     - js/core/damage-engine.js (LIVRO_ALMA_DAMAGE — Resist./Imun./Vuln.)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - js/core/qr-engine.js (LIVRO_ALMA_QR — Pacote LA4:LOOT)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - js/ui/personagem-status.js (LIVRO_ALMA_STATUS — Fallback Críticos)
     - data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
     - data/mestre/extracao-criaturas.js (LIVRO_ALMA_EXTRACAO)
   Novidades v7.4.0:
     - Suporte completo aos 180 arquétipos anatômicos (20 base + 8 Packs)
     - Retrato clicável no Statblock para exibição ampliada (256×256) na mesa
     - Rótulo em português do arquétipo detectado no Zoom e no Editor Homebrew
     - Preview HiDPI 256×256 ao vivo no Editor de Criaturas Homebrew
   ============================================================================ */

(function (global) {
  "use strict";

  const PROGRESSIVE_BATCH = 60;
  const FAVORITES_STORAGE_KEY = "livro_alma_v6_bestiary_favs";

  const FALLBACK_DAMAGE_TYPES = [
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

  const ui = {
    query: "",
    minCr: "all",
    maxCr: "all",
    type: "all",
    size: "all",
    habitat: "all",
    source: "all",
    favoritesOnly: false,
    legendaryOnly: false,
    spellcasterOnly: false,
    companionOnly: false,
    campaignOrCustomOnly: false,
    selectedId: null,
    limit: 120,
    simDmgAmount: 15,
    simDmgType: "cortante",
    simOpen: false,
    extOpen: false,
    extBonus: 4,
    extAdvantage: "normal",
    extAdvanceTime: true,
    extLastRollById: {},
    sessionHpById: {},
    rollLog: []
  };

  let activeListRenderer = null;
  let favoritesCache = null;

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS, SUÍTE DE CRIATURAS v7.4, FAVORITOS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getMonApi()      { return global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO || null; }
  function getExtractApi()  { return global.LIVRO_ALMA_EXTRACAO || null; }
  function getCreatureArt() { return global.LIVRO_ALMA_CREATURE_ART || null; }
  function getGeradores()   { return global.LIVRO_ALMA_MESTRE_GERADORES || null; }
  function getSearch()      { return global.LIVRO_ALMA_SEARCH || null; }
  function getDice()        { return global.LIVRO_ALMA_DICE || null; }
  function getDamage()      { return global.LIVRO_ALMA_DAMAGE || null; }
  function getGlossary()    { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getQr()          { return global.LIVRO_ALMA_QR || null; }

  function getArchetypeMeta(mon) {
    const cApi = getCreatureArt();
    if (!cApi || !mon || typeof cApi.extractCreatureTraits !== "function") return null;
    const tr = cApi.extractCreatureTraits(mon);
    if (!tr) return null;
    const labelMap = cApi.ARCHETYPE_LABELS || {};
    const label = (typeof cApi.getArchetypeLabel === "function" ? cApi.getArchetypeLabel(tr.archetype) : labelMap[tr.archetype])
      || String(tr.archetype || "").replace(/_/g, " ");
    return { traits: tr, key: tr.archetype, label };
  }

  function getLoadedArchetypeCount() {
    const cApi = getCreatureArt();
    if (!cApi) return 0;
    if (typeof cApi.getStats === "function") {
      const st = cApi.getStats();
      if (st && Number.isFinite(st.archetypeCount)) return st.archetypeCount;
    }
    return 0;
  }

  function renderCreatureThumb(mon, sizePx) {
    if (!mon) return "";
    const cApi = getCreatureArt();
    if (cApi && typeof cApi.renderThumbHtml === "function") {
      return cApi.renderThumbHtml(mon, { size: sizePx || 40 });
    }
    const art = global.LIVRO_ALMA_ART || null;
    if (art && typeof art.renderCreatureThumbHtml === "function") {
      return art.renderCreatureThumbHtml(mon, { size: sizePx || 40 });
    }
    return "";
  }

  function openPortraitLightbox(mon, hub) {
    const cApi = getCreatureArt();
    if (!mon || !hub || !cApi || typeof cApi.renderToCanvas !== "function") return;
    const meta = getArchetypeMeta(mon);
    const tr = meta ? meta.traits : null;
    const tags = [];
    if (meta && meta.label) tags.push(`🎨 ${meta.label}`);
    if (tr && tr.element) tags.push(`✨ Aura: ${tr.element}`);
    if (tr && tr.isWinged) tags.push("🪽 Alado");
    if (tr && tr.isLegendary) tags.push("👑 Lendário");
    if (tr && tr.isMultiHead) tags.push("🐍 Multi-Cabeças");

    const html = `
      <div class="no-glossary" style="display:flex; flex-direction:column; align-items:center; gap:0.65rem; text-align:center; padding:0.35rem 0;">
        <canvas id="mb-lightbox-cv" width="256" height="256" style="width:240px; height:240px; border-radius:14px; box-shadow:0 8px 24px rgba(0,0,0,0.45); background:#18100c;"></canvas>
        <div>
          <h3 style="margin:0; font-size:1.2rem;">${hub.esc(mon.name)}</h3>
          <div class="muted-note" style="font-size:0.82rem; margin-top:0.15rem;">
            ${mon.en ? `<em>${hub.esc(mon.en)}</em> • ` : ""}${hub.esc(mon.size || "Médio")} ${hub.esc(mon.type || "Criatura")}
          </div>
        </div>
        ${tags.length ? `
          <div class="tag-list" style="justify-content:center;">
            ${tags.map((t) => `<span class="badge badge-ink">${hub.esc(t)}</span>`).join("")}
          </div>` : ""}
        <div class="muted-note" style="font-size:0.75rem;">Modo Visualização de Mesa (sem exibir PV, CA ou atributos secretos aos jogadores).</div>
      </div>`;

    hub.openExpandedModal(`🖼️ Retrato — ${mon.name}`, html, (mBody) => {
      const cv = mBody.querySelector("#mb-lightbox-cv");
      if (cv) cApi.renderToCanvas(cv, mon);
    });
  }

  function parseCrNum(cr) {
    const s = String(cr == null ? "0" : cr).trim();
    if (s === "1/8") return 0.125;
    if (s === "1/4") return 0.25;
    if (s === "1/2") return 0.5;
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : 0;
  }

  function loadFavoritesSet() {
    if (favoritesCache instanceof Set) return favoritesCache;
    try {
      const raw = global.localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          favoritesCache = new Set(arr.filter((x) => typeof x === "string" && x));
          return favoritesCache;
        }
      }
    } catch (_) {}
    favoritesCache = new Set();
    return favoritesCache;
  }

  function saveFavoritesSet() {
    try {
      global.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(Array.from(loadFavoritesSet())));
    } catch (_) {}
  }

  function isFavoriteMonster(monId) {
    return Boolean(monId && loadFavoritesSet().has(monId));
  }

  function toggleFavoriteMonster(monId) {
    if (!monId) return false;
    const set = loadFavoritesSet();
    let added = false;
    if (set.has(monId)) {
      set.delete(monId);
    } else {
      set.add(monId);
      added = true;
    }
    saveFavoritesSet();
    return added;
  }

  function enhanceStatblock(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function recordInDiceHistory(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll(payload);
    }
  }

  function triggerBrutalCrit(dmgType, contextLabel) {
    const dice = getDice();
    if (dice && typeof dice.openBrutalCritModal === "function") {
      dice.openBrutalCritModal(dmgType || "cortante", contextLabel);
      return;
    }
    if (global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.openBrutalCritModal === "function") {
      global.LIVRO_ALMA_STATUS.openBrutalCritModal(dmgType || "cortante", contextLabel);
    }
  }

  function invalidateGlobalSearch() {
    const sr = getSearch();
    if (sr && typeof sr.invalidateIndex === "function") sr.invalidateIndex();
  }

  function pushRollLog(html, cls) {
    ui.rollLog.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      html,
      cls: cls || "log-hit"
    });
    if (ui.rollLog.length > 20) ui.rollLog.length = 20;
  }

  function applyFocus(opts) {
    if (!opts || !opts.monsterId) return;
    ui.selectedId = opts.monsterId;
    ui.query = "";
    ui.minCr = "all";
    ui.maxCr = "all";
    ui.type = "all";
    ui.size = "all";
    ui.habitat = "all";
    ui.favoritesOnly = false;
    ui.legendaryOnly = false;
    ui.spellcasterOnly = false;
    ui.companionOnly = false;
    ui.campaignOrCustomOnly = false;
  }

  function getSessionHp(mon) {
    if (!mon) return { cur: 10, max: 10 };
    const baseMax = Math.max(1, Number(mon.hp) || 10);
    if (!ui.sessionHpById[mon.id]) {
      ui.sessionHpById[mon.id] = { cur: baseMax, max: baseMax };
    }
    return ui.sessionHpById[mon.id];
  }

  function computeDamagePreviewForMonster(mon, rawAmount, dmgType) {
    const dmgApi = getDamage();
    const hpObj = getSessionHp(mon);
    if (dmgApi && typeof dmgApi.getMonsterDefenseSummary === "function" && typeof dmgApi.calculateDamage === "function") {
      const def = dmgApi.getMonsterDefenseSummary(mon);
      return dmgApi.calculateDamage(rawAmount, dmgType, def, {
        hpCurrent: hpObj.cur,
        hpMax: hpObj.max,
        hpTemp: 0
      });
    }
    const raw = Math.max(0, Math.floor(Number(rawAmount) || 0));
    const nextHp = Math.max(0, hpObj.cur - raw);
    return {
      rawAmount: raw,
      damageTypeId: dmgType,
      damageTypeName: dmgType,
      relation: "normal",
      finalDamage: raw,
      prevHp: hpObj.cur,
      nextHp,
      hpMax: hpObj.max,
      steps: [`Dano bruto: ${raw} → PV: ${hpObj.cur} → ${nextHp}/${hpObj.max}`]
    };
  }

  /* --------------------------------------------------------------------------
     2. CONCESSÃO DIRETA DE COMPANHEIRO & EMISSÃO DE QR DE COLHEITA (LA4:LOOT)
     -------------------------------------------------------------------------- */
  function grantCompanionDirectly(mon, prof, hub) {
    const st = global.LIVRO_ALMA_STORE || null;
    const sh = global.LIVRO_ALMA_SHELL || null;
    if (!prof || !st || !mon) {
      hub.toast("⚠️ Selecione um personagem ativo no Capítulo 0.");
      return;
    }
    if (!Array.isArray(prof.companions)) prof.companions = [];
    const compEntry = {
      id: st.genId("comp"),
      monsterId: mon.id,
      name: mon.name,
      customName: mon.name,
      role: "companheiro",
      size: mon.size,
      type: mon.type,
      cr: mon.cr,
      ac: mon.ac,
      hpMax: mon.hp,
      hpCurrent: mon.hp,
      hpTemp: 0,
      conditions: [],
      speed: mon.speed,
      attrs: Object.assign({}, mon.attrs),
      traits: (mon.traits || []).slice(),
      actions: (mon.actions || []).slice(),
      notes: `Concedido pelo Mestre (${mon.source || "Bestiário"})`
    };
    prof.companions.unshift(compEntry);
    st.save("mestre:grant-companion");
    if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
    hub.playSfx("unlock");
    if (sh) sh.renderHeaderAndChrome();
    hub.toast(`🐾 <strong>${hub.esc(mon.name)}</strong> vinculado aos Companheiros de <strong>${hub.esc(prof.character.name)}</strong>!`);
  }

  function emitHarvestQr(mon, yieldMult, hub) {
    const extApi = getExtractApi();
    if (!extApi) return;
    const ext = extApi.getExtractionProfile(mon);
    if (!ext) return;

    const bundle = extApi.buildHarvestBundle(mon, {
      includeMaterials: true,
      includePoisons: true,
      includeMeat: ext.culinary.edible,
      includeEssence: Boolean(ext.essence),
      includeHerbs: Boolean(ext.herbs),
      yieldMult: Math.max(1, yieldMult || 1)
    });
    if (!bundle) return;

    const compactItems = (bundle.items || []).map((it) => {
      const copy = {
        name: it.name,
        category: it.category,
        subType: it.subType,
        qty: it.qty,
        weightKg: it.weightKg,
        valuePo: it.valuePo,
        desc: it.desc
      };
      if (it.materialId) copy.materialId = it.materialId;
      if (it.ingredientId) copy.ingredientId = it.ingredientId;
      if (it.creatureName) copy.creatureName = it.creatureName;
      if (it.expiresAtTotalHours) copy.expiresAtTotalHours = it.expiresAtTotalHours;
      return copy;
    });

    const orbsObj = {};
    (bundle.orbs || []).forEach((o) => {
      if (o && o.tier && o.qty > 0) orbsObj[o.tier] = (orbsObj[o.tier] || 0) + o.qty;
    });

    const qr = getQr();
    if (qr && typeof qr.showQrModal === "function") {
      qr.showQrModal({
        type: "LOOT",
        payload: {
          title: bundle.title,
          orbs: Object.keys(orbsObj).length ? orbsObj : null,
          herbs: bundle.herbs || null,
          items: compactItems,
          note: `Colheita de ${mon.name} (ND ${ext.cr})`
        },
        title: `🔪 QR de Colheita — ${mon.name}`,
        subtitle: "Escaneie no celular do jogador para transferir os materiais, ingredientes, cortes e essências extraídos."
      });
      return;
    }

    if (typeof hub.emitLootQr === "function") {
      hub.emitLootQr({ items: compactItems, note: bundle.title });
    }
  }

  function generateLootForMonster(mon, hub) {
    const ger = getGeradores();
    if (!mon || !ger || typeof ger.sendEncounterToLoot !== "function") {
      if (hub) hub.toast("⚠️ Gerador de Loot indisponível.");
      return;
    }
    const cr = parseCrNum(mon.cr);
    const estLevel = Math.max(1, Math.min(20, Math.round(cr || 1)));
    if (global.LIVRO_ALMA_SHELL && typeof global.LIVRO_ALMA_SHELL.closeDialog === "function") {
      global.LIVRO_ALMA_SHELL.closeDialog();
    }
    ger.sendEncounterToLoot({
      title: `${mon.name} (ND ${mon.cr})`,
      totalXp: Number(mon.xp) || 200,
      partyLevel: estLevel,
      scale: mon.isLegendary || cr >= 8 ? "hoard" : "individual"
    }, hub);
  }

  /* --------------------------------------------------------------------------
     3. STATBLOCK COMPLETO & VIVO + RETRATO HiDPI CLICÁVEL + SIMULADOR + EXTRAÇÃO
     -------------------------------------------------------------------------- */
  function renderActionRowHtml(a, sectionKey, idx, hub) {
    const hasAtk = a.atkBonus != null && Number.isFinite(Number(a.atkBonus));
    const hasDmg = Boolean(a.dmg);
    const hasRec = Boolean(a.recharge);

    return `
      <div style="margin-bottom:0.42rem; font-size:0.83rem; line-height:1.45;">
        <div class="inline-controls wrap" style="gap:0.35rem; margin-bottom:0.12rem;">
          <strong>${hub.esc(a.name)}${a.cost && Number(a.cost) > 1 ? ` (Custa ${a.cost} Ações)` : ""}.</strong>
          ${hasAtk ? `<button type="button" class="gm-roll-chip" data-mb-roll-atk="${sectionKey}:${idx}" title="Rolar Ataque d20 ${a.atkBonus >= 0 ? "+" : ""}${a.atkBonus}">🎯 ${a.atkBonus >= 0 ? "+" : ""}${a.atkBonus}</button>` : ""}
          ${hasDmg ? `<button type="button" class="gm-roll-chip" data-mb-roll-dmg="${sectionKey}:${idx}" title="Rolar Dano ${hub.esc(a.dmg)}">💥 ${hub.esc(a.dmg)}${a.dmgType ? ` ${hub.esc(a.dmgType)}` : ""}</button>` : ""}
          ${a.extraDmg ? `<span class="badge badge-gold">+${hub.esc(a.extraDmg)}</span>` : ""}
          ${a.save ? `<span class="badge badge-wax">${hub.esc(a.save)}</span>` : ""}
          ${hasRec ? `<button type="button" class="gm-roll-chip" data-mb-roll-rec="${hub.esc(a.recharge)}:${hub.esc(a.name)}" title="Rolar 1d6 de Recarga">🎲 Recarga ${hub.esc(a.recharge)}</button>` : ""}
        </div>
        <div>${hub.esc(a.desc || "")}</div>
      </div>`;
  }

  function buildDamageSimulatorHtml(mon, hub) {
    const dmgApi = getDamage();
    const types = (dmgApi && Array.isArray(dmgApi.DAMAGE_TYPES)) ? dmgApi.DAMAGE_TYPES : FALLBACK_DAMAGE_TYPES;
    const hpObj = getSessionHp(mon);
    const prev = computeDamagePreviewForMonster(mon, ui.simDmgAmount, ui.simDmgType);
    const relMeta = {
      immune:     { cls: "badge-steel",   label: "⛔ IMUNE (0)" },
      resistant:  { cls: "badge-emerald", label: "🛡️ RESISTENTE (½)" },
      vulnerable: { cls: "badge-wax",     label: "⚠️ VULNERÁVEL (×2)" },
      canceled:   { cls: "badge-gold",    label: "⚖️ Anulado (Normal)" },
      normal:     { cls: "badge-ink",     label: "Normal (1×)" }
    }[prev.relation] || { cls: "badge-ink", label: "Normal" };

    const isBloodied = hpObj.cur > 0 && hpObj.cur <= Math.floor(hpObj.max / 2);

    return `
      <details class="parchment-box no-glossary" data-mb-sim-box="1" style="margin-top:0.55rem; border-color:var(--wax);" ${ui.simOpen ? "open" : ""}>
        <summary style="cursor:pointer; font-weight:800; font-size:0.82rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.35rem;">
          <span>🩸 Simulador Rápido de Dano &amp; PV de Mesa</span>
          <span class="badge ${hpObj.cur === 0 ? "badge-wax" : (isBloodied ? "badge-gold" : "badge-emerald")}">❤️ PV Mesa: ${hpObj.cur}/${hpObj.max}</span>
        </summary>
        <div style="margin-top:0.45rem; display:flex; flex-direction:column; gap:0.4rem;">
          <div class="inline-controls wrap" style="gap:0.35rem;">
            <label class="inline-field" style="font-size:0.78rem;">Dano Bruto:
              <input type="number" data-mb-sim-amt="1" min="0" value="${ui.simDmgAmount}" style="width:70px;">
            </label>
            <select data-mb-sim-type="1" style="flex:1; min-width:130px;">
              ${types.map((t) => `<option value="${hub.esc(t.id)}" ${ui.simDmgType === t.id ? "selected" : ""}>${t.icon} ${hub.esc(t.name)}</option>`).join("")}
            </select>
            <span class="badge ${relMeta.cls}">${relMeta.label}</span>
          </div>

          <div class="inline-controls wrap" style="justify-content:space-between; font-size:0.79rem;">
            <span>Resultado: <strong>−${prev.finalDamage} PV</strong> (${prev.prevHp} → <strong>${prev.nextHp}/${prev.hpMax}</strong>)</span>
            <div class="inline-controls">
              <button type="button" class="btn btn-wax btn-sm" data-mb-sim-apply="1">🩸 Aplicar −${prev.finalDamage}</button>
              <button type="button" class="btn btn-emerald btn-sm" data-mb-sim-heal="1">+10 PV</button>
              <button type="button" class="btn btn-ink btn-sm" data-mb-sim-reset="1" title="Restaurar PV de mesa">↺</button>
            </div>
          </div>
        </div>
      </details>`;
  }

  function buildExtractionPanelHtml(mon, prof, hub) {
    const extApi = getExtractApi();
    if (!extApi || typeof extApi.getExtractionProfile !== "function") return "";
    const ext = extApi.getExtractionProfile(mon);
    if (!ext) return "";

    const lastRoll = ui.extLastRollById[mon.id] || null;
    const yieldMult = lastRoll && lastRoll.isCrit ? 2 : 1;

    return `
      <details class="parchment-box no-glossary" data-mb-ext-box="1" style="margin-top:0.5rem; border-color:var(--emerald);" ${ui.extOpen ? "open" : ""}>
        <summary style="cursor:pointer; font-weight:800; font-size:0.82rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.35rem;">
          <span>🔪 Extração &amp; Colheita da Criatura</span>
          <div class="inline-controls wrap" style="gap:0.25rem;">
            <span class="badge badge-steel">CD ${ext.baseDC} (${hub.esc(ext.skill)})</span>
            <span class="badge badge-ink">⏱️ ${ext.harvestMinutes} min</span>
            ${ext.campaignDrops && ext.campaignDrops.length ? `<span class="badge badge-emerald">✦ ${ext.campaignDrops.length}</span>` : ""}
            ${ext.campaignLoot && ext.campaignLoot.length ? `<span class="badge badge-gold">🏆 ${ext.campaignLoot.length}</span>` : ""}
            ${ext.materials.length ? `<span class="badge badge-gold">💎 ${ext.materials.length}</span>` : ""}
            ${ext.poisonIngredients.length ? `<span class="badge badge-wax">☠️ ${ext.poisonIngredients.length}</span>` : ""}
            ${ext.culinary.edible ? `<span class="badge badge-emerald">🍲 ${hub.esc(ext.culinary.meals >= 9999 ? "∞" : `${ext.culinary.meals} ref.`)}</span>` : ""}
          </div>
        </summary>

        <div style="margin-top:0.45rem; display:flex; flex-direction:column; gap:0.45rem;">
          <div class="muted-note" style="font-size:0.75rem;">
            <strong>Perícia:</strong> ${hub.esc(ext.skill)} ou ${hub.esc(ext.altSkill)} • <strong>Kit:</strong> ${hub.esc(ext.kitLabel)} • <strong>Tempo:</strong> ${ext.harvestMinutes} min (Porte ${hub.esc(ext.culinary.sizeLabel)}).
          </div>

          <div class="inline-controls wrap" style="gap:0.35rem; padding:0.38rem 0.45rem; border-radius:6px; border:1px solid var(--border); background:rgba(16,185,129,0.06);">
            <label class="inline-field" style="font-size:0.76rem;">Bônus:
              <input type="number" data-mb-ext-bonus="1" min="-5" max="25" value="${ui.extBonus}" style="width:58px;">
            </label>
            <select data-mb-ext-adv="1" style="font-size:0.76rem;">
              <option value="normal" ${ui.extAdvantage === "normal" ? "selected" : ""}>Normal</option>
              <option value="adv" ${ui.extAdvantage === "adv" ? "selected" : ""}>Vantagem</option>
              <option value="dis" ${ui.extAdvantage === "dis" ? "selected" : ""}>Desvantagem</option>
            </select>
            <label class="check-pill" style="font-size:0.74rem;">
              <input type="checkbox" data-mb-ext-time="1" ${ui.extAdvanceTime ? "checked" : ""}>
              <span>⏳ +${ext.harvestMinutes}m</span>
            </label>
            <button type="button" class="btn btn-emerald btn-sm" data-mb-ext-roll="1">🎲 Testar (CD ${ext.baseDC})</button>
          </div>

          ${lastRoll ? `
            <div class="feature-card" style="border-left-color:${lastRoll.success ? "var(--emerald)" : "var(--wax)"}; font-size:0.78rem; margin:0;">
              <div>${hub.esc(lastRoll.summary)}</div>
              ${lastRoll.isCrit ? `<div style="color:var(--emerald); font-weight:700; margin-top:0.12rem;">🌟 Rendimento 2× ativo nos botões de entrega abaixo!</div>` : ""}
            </div>` : ""}

          ${(ext.campaignDrops && ext.campaignDrops.length) || (ext.campaignLoot && ext.campaignLoot.length) ? `
            <div class="feature-card" style="border-left-color:var(--emerald); margin:0; font-size:0.78rem;">
              <div class="mini-label" style="margin-bottom:0.2rem;">✦ Extração &amp; Espólio Oficial (${hub.esc(mon.source || "Campanha")})</div>
              ${(ext.campaignDrops || []).map((d) => `
                <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.2rem; gap:0.25rem;">
                  <span>
                    <strong>${d.qty * yieldMult}× ${hub.esc(d.name)}</strong>
                    <span class="muted-note">(CD ${d.dc || ext.baseDC}${d.weightKg ? ` • ${d.weightKg} kg` : ""}${d.valuePo ? ` • ~${hub.fmtPo(d.valuePo)}` : ""})</span>
                    ${d.desc ? `<div class="muted-note" style="font-size:0.73rem;">${hub.esc(d.desc)}</div>` : ""}
                  </span>
                  ${prof ? `<button type="button" class="btn btn-emerald btn-sm" data-mb-ext-give-cdrop="${hub.esc(d.id)}" title="Entregar ${hub.esc(d.name)}">🎁</button>` : ""}
                </div>`).join("")}
              ${(ext.campaignLoot || []).map((l) => `
                <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.2rem; gap:0.25rem; border-top:1px dashed var(--border); padding-top:0.2rem;">
                  <span>
                    <strong>🏆 ${l.qty}× ${hub.esc(l.name)}</strong>
                    <span class="badge badge-gold">Espólio</span>
                    ${l.desc ? `<div class="muted-note" style="font-size:0.73rem;">${hub.esc(l.desc)}</div>` : ""}
                  </span>
                  ${prof ? `<button type="button" class="btn btn-gold btn-sm" data-mb-ext-give-cloot="${hub.esc(l.id)}" title="Entregar espólio ${hub.esc(l.name)}">🎁</button>` : ""}
                </div>`).join("")}
            </div>` : ""}

          ${ext.materials.length ? `
            <div class="feature-card" style="border-left-color:var(--gold); margin:0; font-size:0.78rem;">
              <div class="mini-label" style="margin-bottom:0.2rem;">💎 Materiais de Forja (Oficina −50% &amp; Desbloqueio Zero-Spoiler)</div>
              ${ext.materials.map((m) => `
                <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.2rem; gap:0.25rem;">
                  <span>
                    <strong>${m.qty * yieldMult}× ${hub.esc(m.mat.name)}</strong>
                    <span class="badge badge-gold">T${hub.esc(m.mat.tier)}</span>
                    <span class="muted-note">(CD ${m.dc} • ${hub.esc(m.mat.family)} • ~${hub.fmtPo(m.unitValuePo)})</span>
                    <div class="muted-note" style="font-size:0.73rem;">${hub.esc(m.note)}</div>
                  </span>
                  ${prof ? `<button type="button" class="btn btn-gold btn-sm" data-mb-ext-give-mat="${hub.esc(m.mat.id)}" title="Entregar e desbloquear ${hub.esc(m.mat.name)} para ${hub.esc(prof.character.name)}">🎁</button>` : ""}
                </div>`).join("")}
            </div>` : ""}

          ${ext.poisonIngredients.length ? `
            <div class="feature-card" style="border-left-color:var(--wax); margin:0; font-size:0.78rem;">
              <div class="mini-label" style="margin-bottom:0.2rem;">☠️ Ingredientes de Venenos (Bancada de Venenos)</div>
              ${ext.poisonIngredients.map((p) => `
                <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.2rem; gap:0.25rem;">
                  <span>
                    <strong>${p.qty * yieldMult}× ${hub.esc(p.ingredient.name)}</strong>
                    <span class="muted-note">(CD ${p.dc} • ${hub.fmtPo(p.ingredient.costPo)})</span>
                    <div class="muted-note" style="font-size:0.73rem;">${hub.esc(p.ingredient.desc || "")}</div>
                  </span>
                  ${prof ? `<button type="button" class="btn btn-wax btn-sm" data-mb-ext-give-pois="${hub.esc(p.ingredient.id)}" title="Entregar ingrediente de veneno">🎁</button>` : ""}
                </div>`).join("")}
            </div>` : ""}

          <div class="feature-card" style="border-left-color:${ext.culinary.edible ? "var(--emerald)" : "var(--border-strong)"}; margin:0; font-size:0.78rem;">
            <div class="inline-controls wrap" style="justify-content:space-between; margin-bottom:0.15rem;">
              <strong>🍲 Cozinha Monstruosa — ${hub.esc(ext.culinary.mealsLabel)} (${ext.culinary.meatKg} kg)</strong>
              ${ext.culinary.edible && prof ? `<button type="button" class="btn btn-emerald btn-sm" data-mb-ext-give-meat="1">🎁 Corte (24h)</button>` : ""}
            </div>
            <div class="muted-note" style="font-size:0.73rem;">${hub.esc(ext.culinary.note)}</div>
            ${ext.culinary.edible && ext.culinary.suggestedMutations.length ? `
              <div class="tag-list" style="margin-top:0.22rem;">
                <span class="muted-note" style="font-size:0.72rem;">Mutações sugeridas:</span>
                ${ext.culinary.suggestedMutations.map((mt) => `<span class="tag-chip">${hub.esc(mt.name)} (${hub.esc(mt.tier)})</span>`).join("")}
              </div>` : ""}
          </div>

          ${(ext.essence || ext.herbs) ? `
            <div class="feature-card" style="border-left-color:var(--arcane); margin:0; font-size:0.78rem;">
              <div class="mini-label" style="margin-bottom:0.2rem;">🔮 Essência &amp; 🌿 Ramos Extraíveis</div>
              ${ext.essence ? `
                <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.15rem;">
                  <span><strong>${ext.essence.qty * yieldMult}× ${hub.esc(ext.essence.label)}</strong> <span class="muted-note">(CD ${ext.essence.dc})</span></span>
                  ${prof ? `<button type="button" class="btn btn-arcane btn-sm" data-mb-ext-give-orb="1">🎁 Orbe</button>` : ""}
                </div>` : ""}
              ${ext.herbs ? `
                <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.18rem;">
                  <span><strong>🌿 Ramos:</strong> ${ext.herbs.colors.map((c) => `${ext.herbs.qty * yieldMult}× ${c}`).join(" + ")} <span class="muted-note">(CD ${ext.herbs.dc})</span></span>
                  ${prof ? `<button type="button" class="btn btn-emerald btn-sm" data-mb-ext-give-herbs="1">🎁 Ramos</button>` : ""}
                </div>` : ""}
            </div>` : ""}

          <div class="inline-controls wrap" style="justify-content:flex-end; padding-top:0.25rem; border-top:1px dashed var(--border);">
            <button type="button" class="btn btn-ink btn-sm" data-mb-ext-qr="1">QR Colheita</button>
            ${prof ? `<button type="button" class="btn btn-gold btn-sm" data-mb-ext-give-all="1">Entregar Tudo${yieldMult > 1 ? " (2×)" : ""} a ${hub.esc(prof.character.name)}</button>` : ""}
          </div>
        </div>
      </details>`;
  }

  function buildStatblockHtml(mon, prof, hub, monApi, hideExpand) {
    const attrs = mon.attrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    const saves = mon.saves || {};
    const skills = mon.skills || {};
    const skillKeys = Object.keys(skills);
    const isFav = isFavoriteMonster(mon.id);
    const portraitHtml = renderCreatureThumb(mon, 72);
    const archMeta = getArchetypeMeta(mon);

    const divider = `<hr style="border:none; border-top:2px solid var(--wax); margin:0.55rem 0; opacity:0.65;">`;

    const spellBlockHtml = mon.spellcasting ? (() => {
      const sc = mon.spellcasting;
      const lines = [];
      if (Array.isArray(sc.atWill) && sc.atWill.length) {
        lines.push(`<div><strong>À vontade:</strong> ${hub.esc(sc.atWill.join(", "))}</div>`);
      }
      if (sc.perDay && typeof sc.perDay === "object") {
        Object.keys(sc.perDay).sort((a, b) => Number(b) - Number(a)).forEach((k) => {
          const arr = sc.perDay[k];
          if (Array.isArray(arr) && arr.length) {
            lines.push(`<div><strong>${hub.esc(k)}/dia cada:</strong> ${hub.esc(arr.join(", "))}</div>`);
          }
        });
      }
      if (sc.slots && typeof sc.slots === "object") {
        Object.keys(sc.slots).forEach((k) => {
          lines.push(`<div><strong>${hub.esc(k)}:</strong> ${hub.esc(Array.isArray(sc.slots[k]) ? sc.slots[k].join(", ") : sc.slots[k])}</div>`);
        });
      }
      return `
        <div class="feature-card" style="border-left-color:var(--arcane); margin:0.45rem 0; font-size:0.81rem;">
          <strong>🔮 Conjuração</strong>
          ${sc.attr ? ` (${hub.esc(sc.attr)} • CD ${sc.dc || 12}${sc.atk != null ? ` • Ataque ${monApi.fmtMod(sc.atk)}` : ""})` : ""}
          ${sc.note ? `<div class="muted-note" style="margin-top:0.12rem;">${hub.esc(sc.note)}</div>` : ""}
          <div style="margin-top:0.25rem;">${lines.join("")}</div>
        </div>`;
    })() : "";

    return `
      <div class="gm-stat-panel">
        <!-- CABEÇALHO DO STATBLOCK COM RETRATO SEMÂNTICO HiDPI (CLICÁVEL P/ ZOOM) -->
        <div class="box-header" style="margin-bottom:0.25rem;">
          <div class="inline-controls" style="gap:0.55rem; align-items:flex-start;">
            ${portraitHtml ? `
              <button type="button" class="no-glossary" data-mb-zoom-art="1" title="Ampliar retrato para mostrar aos jogadores${archMeta ? ` • ${hub.esc(archMeta.label)}` : ""}" style="padding:0; border:none; background:transparent; cursor:zoom-in; border-radius:8px; flex-shrink:0;">
                ${portraitHtml}
              </button>` : ""}
            <button type="button" class="btn btn-ink btn-sm no-glossary" style="padding:0.12rem 0.38rem; min-height:30px;" data-mb-fav="${hub.esc(mon.id)}" title="${isFav ? "Remover dos Favoritos do Bestiário" : "Favoritar criatura"}">${isFav ? "★" : "☆"}</button>
            <div>
              <h3 style="font-size:1.15rem; margin:0;">${hub.esc(mon.name)}</h3>
              <div class="muted-note" style="font-size:0.79rem;">
                ${mon.en ? `<em>${hub.esc(mon.en)}</em> • ` : ""}
                ${hub.esc(mon.size)} ${hub.esc(mon.type)}${mon.tag ? ` (${hub.esc(mon.tag)})` : ""}, ${hub.esc(mon.alignment)}
              </div>
              ${archMeta && archMeta.label ? `<div class="muted-note no-glossary" style="font-size:0.71rem; opacity:0.82; margin-top:0.1rem;">🎨 ${hub.esc(archMeta.label)}</div>` : ""}
            </div>
          </div>
          <div class="inline-controls wrap no-glossary">
            <span class="badge badge-wax">ND ${hub.esc(mon.cr)} (${mon.xp.toLocaleString("pt-BR")} XP • BP +${mon.bp})</span>
            ${mon.isLegendary ? `<span class="badge badge-gold">👑 Lendário</span>` : ""}
            ${mon.isSpellcaster ? `<span class="badge badge-arcane">🔮 Conjurador</span>` : ""}
            ${mon.isCampaign ? `<span class="badge badge-emerald">⭐ ${hub.esc(mon.source || "Campanha")}</span>` : ""}
            ${mon.chapter ? `<span class="badge badge-ink">${hub.esc(mon.chapter)}</span>` : ""}
            ${mon.isCustom ? `<span class="badge badge-gold">✏️ Homebrew</span>` : ""}
            ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-mb-expand="1" title="Expandir em janela ampla">⛶ Expandir</button>` : ""}
          </div>
        </div>

        ${divider}

        <!-- BLOCO DE VITAIS (CA, PV, INICIATIVA, DESLOCAMENTO) -->
        <div class="tag-list no-glossary" style="gap:0.45rem; margin-bottom:0.45rem;">
          <span class="badge badge-steel">🛡️ CA ${mon.ac}${mon.acNote ? ` (${hub.esc(mon.acNote)})` : ""}</span>
          <span class="badge badge-emerald">
            ❤️ PV ${mon.hp}${mon.hpFormula ? ` (${hub.esc(mon.hpFormula)})` : ""}
          </span>
          ${mon.hpFormula ? `<button type="button" class="gm-roll-chip" data-mb-roll-hp="1" title="Rolar PV aleatório pela fórmula">🎲 PV</button>` : ""}
          <button type="button" class="gm-roll-chip" data-mb-roll-init="1" title="Rolar Iniciativa 1d20 ${monApi.fmtMod(mon.initBonus)}">
            ⚡ Iniciativa ${monApi.fmtMod(mon.initBonus)} (${10 + mon.initBonus})
          </button>
          <span class="badge badge-ink">🧭 ${hub.esc(mon.speed)}</span>
        </div>

        <!-- GRADE DOS 6 ATRIBUTOS (MODIFICADOR & TR CLICÁVEIS) -->
        <div class="no-glossary" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(92px, 1fr)); gap:0.35rem; margin:0.5rem 0;">
          ${monApi.ATTRS.map((k) => {
            const score = Number(attrs[k]) || 10;
            const mod = monApi.getMod(score);
            const saveVal = saves[k] != null ? Number(saves[k]) : mod;
            const hasProfSave = saves[k] != null;
            return `
              <div style="text-align:center; padding:0.35rem 0.25rem; border-radius:7px; border:1px solid var(--border-strong); background:rgba(184,138,53,0.08);">
                <div style="font-size:0.7rem; font-weight:800; letter-spacing:0.04em; color:var(--wax-dark);">${k}</div>
                <div style="font-size:0.95rem; font-weight:800;">${score}</div>
                <div class="inline-controls" style="justify-content:center; gap:0.2rem; margin-top:0.2rem;">
                  <button type="button" class="gm-roll-chip" style="padding:0.08rem 0.3rem; font-size:0.71rem;" data-mb-roll-attr="${k}:${mod}" title="Teste de ${k}">Mod ${monApi.fmtMod(mod)}</button>
                  <button type="button" class="gm-roll-chip" style="padding:0.08rem 0.3rem; font-size:0.71rem; ${hasProfSave ? "border-color:var(--wax); color:var(--wax-dark);" : ""}" data-mb-roll-save="${k}:${saveVal}" title="Teste de Resistência de ${k}">TR ${monApi.fmtMod(saveVal)}</button>
                </div>
              </div>`;
          }).join("")}
        </div>

        ${divider}

        <!-- PERÍCIAS, DEFESAS, SENTIDOS, IDIOMAS, HABITATS & TESOURO -->
        <div style="display:flex; flex-direction:column; gap:0.24rem; font-size:0.81rem;">
          ${skillKeys.length ? `
            <div class="inline-controls wrap no-glossary" style="gap:0.28rem;">
              <strong>Perícias:</strong>
              ${skillKeys.map((sk) => `<button type="button" class="gm-roll-chip" data-mb-roll-skill="${hub.esc(sk)}:${Number(skills[sk]) || 0}">${hub.esc(sk)} ${monApi.fmtMod(skills[sk])}</button>`).join("")}
            </div>` : ""}
          ${mon.vulnerabilities.length ? `<div><strong>Vulnerabilidades a Dano:</strong> ${hub.esc(mon.vulnerabilities.join(", "))}</div>` : ""}
          ${mon.resistances.length ? `<div><strong>Resistências a Dano:</strong> ${hub.esc(mon.resistances.join(", "))}</div>` : ""}
          ${mon.immunities.length ? `<div><strong>Imunidades a Dano:</strong> ${hub.esc(mon.immunities.join(", "))}</div>` : ""}
          ${mon.conditionImmunities.length ? `<div><strong>Imunidades a Condições:</strong> ${hub.esc(mon.conditionImmunities.join(", "))}</div>` : ""}
          ${mon.gear.length ? `<div><strong>Equipamento:</strong> ${hub.esc(mon.gear.join(", "))}</div>` : ""}
          <div><strong>Sentidos:</strong> ${hub.esc(mon.senses)}${!/passiva/i.test(mon.senses) ? `, Percepção Passiva ${mon.passivePerception}` : ""}</div>
          <div><strong>Idiomas:</strong> ${hub.esc(mon.languages)}</div>
          <div class="inline-controls wrap" style="gap:0.5rem;">
            ${mon.habitats.length ? `<span><strong>Habitats:</strong> ${hub.esc(mon.habitats.join(", "))}</span>` : ""}
            ${mon.treasure && mon.treasure !== "—" ? `<span><strong>Tesouro:</strong> ${hub.esc(mon.treasure)}</span>` : ""}
            <span class="muted-note"><strong>Fonte:</strong> ${hub.esc(mon.source)}</span>
          </div>
        </div>

        <!-- SIMULADOR RÁPIDO DE DANO & PV DE MESA -->
        ${buildDamageSimulatorHtml(mon, hub)}

        <!-- EXTRAÇÃO & COLHEITA DA CRIATURA -->
        ${buildExtractionPanelHtml(mon, prof, hub)}

        <!-- TRAÇOS & CONJURAÇÃO -->
        ${(mon.traits.length || mon.spellcasting) ? `
          ${divider}
          <div class="mini-label" style="color:var(--wax-dark); margin-bottom:0.3rem;">✨ Traços</div>
          ${mon.traits.map((tr) => `<div style="font-size:0.83rem; line-height:1.45; margin-bottom:0.35rem;"><strong>${hub.esc(tr.name)}.</strong> ${hub.esc(tr.desc)}</div>`).join("")}
          ${spellBlockHtml}
        ` : ""}

        <!-- AÇÕES -->
        ${mon.actions.length ? `
          ${divider}
          <div class="mini-label" style="color:var(--wax-dark); margin-bottom:0.32rem;">⚔️ Ações</div>
          ${mon.actions.map((a, idx) => renderActionRowHtml(a, "actions", idx, hub)).join("")}
        ` : ""}

        <!-- AÇÕES BÔNUS -->
        ${mon.bonusActions.length ? `
          ${divider}
          <div class="mini-label" style="color:var(--wax-dark); margin-bottom:0.32rem;">⚡ Ações Bônus</div>
          ${mon.bonusActions.map((a, idx) => renderActionRowHtml(a, "bonusActions", idx, hub)).join("")}
        ` : ""}

        <!-- REAÇÕES -->
        ${mon.reactions.length ? `
          ${divider}
          <div class="mini-label" style="color:var(--wax-dark); margin-bottom:0.32rem;">🛡️ Reações</div>
          ${mon.reactions.map((a, idx) => renderActionRowHtml(a, "reactions", idx, hub)).join("")}
        ` : ""}

        <!-- AÇÕES LENDÁRIAS -->
        ${mon.legendary && ((mon.legendary.actions && mon.legendary.actions.length) || mon.legendary.desc) ? `
          ${divider}
          <div class="mini-label" style="color:var(--gold-dark, #926211); margin-bottom:0.25rem;">👑 Ações Lendárias (${mon.legendary.uses}/rodada)</div>
          ${mon.legendary.desc ? `<p class="muted-note" style="font-size:0.79rem; margin:0 0 0.35rem;">${hub.esc(mon.legendary.desc)}</p>` : ""}
          ${(mon.legendary.actions || []).map((a, idx) => renderActionRowHtml(a, "legendary", idx, hub)).join("")}
        ` : ""}

        <!-- AÇÕES DE COVIL & EFEITOS REGIONAIS -->
        ${mon.lair && ((mon.lair.actions && mon.lair.actions.length) || (mon.lair.regionEffects && mon.lair.regionEffects.length)) ? `
          ${divider}
          <div class="mini-label" style="color:var(--arcane); margin-bottom:0.25rem;">🌋 Covil &amp; Efeitos Regionais</div>
          ${mon.lair.desc ? `<p class="muted-note" style="font-size:0.79rem; margin:0 0 0.3rem;">${hub.esc(mon.lair.desc)}</p>` : ""}
          ${(mon.lair.actions || []).map((la) => `<div style="font-size:0.81rem; margin-bottom:0.25rem;"><strong>• Ação de Covil:</strong> ${hub.esc(typeof la === "string" ? la : `${la.name}: ${la.desc}`)}</div>`).join("")}
          ${(mon.lair.regionEffects || []).map((re) => `<div style="font-size:0.8rem; margin-bottom:0.2rem;"><em>• Efeito Regional:</em> ${hub.esc(typeof re === "string" ? re : `${re.name}: ${re.desc}`)}</div>`).join("")}
        ` : ""}

        <!-- LORE / DESCRIÇÃO -->
        ${mon.lore ? `
          ${divider}
          <div style="font-size:0.8rem; font-style:italic; opacity:0.9;">📖 ${hub.esc(mon.lore)}</div>` : ""}

        <!-- BARRA DE AÇÕES DO MESTRE (LOOT, COMPANHEIRO, QR & HOMEBREW) -->
        <div class="inline-controls wrap no-glossary" style="justify-content:space-between; margin-top:0.65rem; padding-top:0.5rem; border-top:1px dashed var(--border);">
          <div class="inline-controls wrap">
            <button type="button" class="btn btn-gold btn-sm" data-mb-gen-loot="1" title="Gerar espólio compatível com o ND desta criatura no Gerador de Loot">💰 Gerar Loot</button>
            <button type="button" class="btn btn-ink btn-sm" data-mb-clone="1">📄 Clonar p/ Editar</button>
            ${mon.isCustom ? `
              <button type="button" class="btn btn-gold btn-sm" data-mb-edit="1">✏️ Editar Homebrew</button>
              <button type="button" class="btn btn-wax btn-sm" data-mb-del="1">🗑️ Excluir</button>` : ""}
          </div>
          <div class="inline-controls wrap">
            <button type="button" class="btn btn-ink btn-sm" data-mb-qr-comp="1">📲 Companheiro (QR)</button>
            ${prof ? `<button type="button" class="btn btn-emerald btn-sm" data-mb-give-comp="1">🐾 Vincular a ${hub.esc(prof.character.name)}</button>` : ""}
          </div>
        </div>
      </div>`;
  }

  function bindStatblockEvents(scope, mon, prof, hub, monApi, rootRender, detailRefresh) {
    if (!scope || !mon) return;
    const st = global.LIVRO_ALMA_STORE || null;
    const extApi = getExtractApi();
    const refreshAfterRoll = typeof detailRefresh === "function" ? detailRefresh : rootRender;

    const getActionByRef = (ref) => {
      const [sec, idxStr] = String(ref || "").split(":");
      const idx = parseInt(idxStr, 10);
      if (sec === "legendary") return mon.legendary && mon.legendary.actions && mon.legendary.actions[idx];
      return Array.isArray(mon[sec]) ? mon[sec][idx] : null;
    };

    const bZoomArt = scope.querySelector("[data-mb-zoom-art]");
    if (bZoomArt) {
      bZoomArt.onclick = () => {
        hub.playSfx("page");
        openPortraitLightbox(mon, hub);
      };
    }

    const bFav = scope.querySelector("[data-mb-fav]");
    if (bFav) {
      bFav.onclick = () => {
        const added = toggleFavoriteMonster(mon.id);
        hub.playSfx("click");
        hub.toast(added ? `⭐ <strong>${hub.esc(mon.name)}</strong> adicionado aos Favoritos do Bestiário!` : `Removido dos Favoritos.`);
        rootRender();
      };
    }

    const bGenLoot = scope.querySelector("[data-mb-gen-loot]");
    if (bGenLoot) {
      bGenLoot.onclick = () => generateLootForMonster(mon, hub);
    }

    // Simulador rápido de Dano & PV de Mesa
    const simBox = scope.querySelector("[data-mb-sim-box]");
    if (simBox) simBox.ontoggle = () => { ui.simOpen = Boolean(simBox.open); };
    const simAmt = scope.querySelector("[data-mb-sim-amt]");
    if (simAmt) {
      simAmt.onchange = (e) => {
        ui.simDmgAmount = Math.max(0, parseInt(e.target.value, 10) || 0);
        ui.simOpen = true;
        refreshAfterRoll();
      };
    }
    const simType = scope.querySelector("[data-mb-sim-type]");
    if (simType) {
      simType.onchange = (e) => {
        ui.simDmgType = e.target.value;
        ui.simOpen = true;
        refreshAfterRoll();
      };
    }
    const bSimApply = scope.querySelector("[data-mb-sim-apply]");
    if (bSimApply) {
      bSimApply.onclick = () => {
        const hpObj = getSessionHp(mon);
        const calc = computeDamagePreviewForMonster(mon, ui.simDmgAmount, ui.simDmgType);
        hpObj.cur = calc.nextHp;
        ui.simOpen = true;
        hub.playSfx(calc.finalDamage === 0 ? "click" : "hit");
        const msg = `🩸 <strong>${hub.esc(mon.name)}</strong> recebeu <strong>−${calc.finalDamage} PV</strong> (${hub.esc(calc.damageTypeName)}${calc.relation !== "normal" ? ` • ${calc.relation}` : ""}) → PV Mesa: <strong>${hpObj.cur}/${hpObj.max}</strong>`;
        pushRollLog(msg, calc.nextHp === 0 ? "log-warn" : "log-hit");
        hub.toast(msg);
        refreshAfterRoll();
      };
    }
    const bSimHeal = scope.querySelector("[data-mb-sim-heal]");
    if (bSimHeal) {
      bSimHeal.onclick = () => {
        const hpObj = getSessionHp(mon);
        hpObj.cur = Math.min(hpObj.max, hpObj.cur + 10);
        ui.simOpen = true;
        hub.playSfx("heal");
        refreshAfterRoll();
      };
    }
    const bSimReset = scope.querySelector("[data-mb-sim-reset]");
    if (bSimReset) {
      bSimReset.onclick = () => {
        const hpObj = getSessionHp(mon);
        hpObj.cur = hpObj.max;
        ui.simOpen = true;
        hub.playSfx("click");
        refreshAfterRoll();
      };
    }

    // Painel de Extração & Colheita da Criatura
    const extBox = scope.querySelector("[data-mb-ext-box]");
    if (extBox) extBox.ontoggle = () => { ui.extOpen = Boolean(extBox.open); };

    if (extApi) {
      const lastRoll = ui.extLastRollById[mon.id] || null;
      const yieldMult = lastRoll && lastRoll.isCrit ? 2 : 1;

      const extBonusInp = scope.querySelector("[data-mb-ext-bonus]");
      if (extBonusInp) extBonusInp.onchange = (e) => { ui.extBonus = parseInt(e.target.value, 10) || 0; };
      const extAdvSel = scope.querySelector("[data-mb-ext-adv]");
      if (extAdvSel) extAdvSel.onchange = (e) => { ui.extAdvantage = e.target.value; };
      const extTimeChk = scope.querySelector("[data-mb-ext-time]");
      if (extTimeChk) extTimeChk.onchange = (e) => { ui.extAdvanceTime = e.target.checked; };

      const doDeliverPart = (opts) => {
        const res = extApi.deliverHarvestToHero(mon, prof, Object.assign({ yieldMult }, opts || {}));
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx("unlock");
        pushRollLog(hub.esc(res.summary), "log-hit");
        hub.toast(hub.esc(res.summary), 4500);
        if (global.LIVRO_ALMA_SHELL && typeof global.LIVRO_ALMA_SHELL.renderHeaderAndChrome === "function") {
          global.LIVRO_ALMA_SHELL.renderHeaderAndChrome();
        }
        ui.extOpen = true;
        refreshAfterRoll();
      };

      const bExtRoll = scope.querySelector("[data-mb-ext-roll]");
      if (bExtRoll) {
        bExtRoll.onclick = () => {
          const res = extApi.rollHarvestAttempt(mon, {
            bonus: ui.extBonus,
            advantage: ui.extAdvantage
          });
          if (!res.ok) { hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
          ui.extLastRollById[mon.id] = res;
          ui.extOpen = true;
          hub.playSfx(res.isCrit ? "crit" : (res.success ? "herb" : "jam"));
          pushRollLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
          hub.toast(hub.esc(res.summary), 4800);
          refreshAfterRoll();
        };
      }

      scope.querySelectorAll("[data-mb-ext-give-cdrop]").forEach((b) => {
        b.onclick = () => doDeliverPart({
          includeCampaignDrops: true, onlyCampaignDropId: b.dataset.mbExtGiveCdrop,
          includeMaterials: false, includePoisons: false, includeMeat: false,
          includeEssence: false, includeHerbs: false, advanceTime: false
        });
      });
      scope.querySelectorAll("[data-mb-ext-give-cloot]").forEach((b) => {
        b.onclick = () => doDeliverPart({
          includeCampaignDrops: false, includeCampaignLoot: true, onlyCampaignLootId: b.dataset.mbExtGiveCloot,
          includeMaterials: false, includePoisons: false, includeMeat: false,
          includeEssence: false, includeHerbs: false, advanceTime: false
        });
      });
      scope.querySelectorAll("[data-mb-ext-give-mat]").forEach((b) => {
        b.onclick = () => doDeliverPart({
          includeCampaignDrops: false, includeMaterials: true, includePoisons: false, includeMeat: false,
          includeEssence: false, includeHerbs: false, onlyMaterialId: b.dataset.mbExtGiveMat,
          advanceTime: false
        });
      });
      scope.querySelectorAll("[data-mb-ext-give-pois]").forEach((b) => {
        b.onclick = () => doDeliverPart({
          includeCampaignDrops: false, includeMaterials: false, includePoisons: true, includeMeat: false,
          includeEssence: false, includeHerbs: false, onlyPoisonIngId: b.dataset.mbExtGivePois,
          advanceTime: false
        });
      });
      const bMeat = scope.querySelector("[data-mb-ext-give-meat]");
      if (bMeat) bMeat.onclick = () => doDeliverPart({ includeCampaignDrops: false, includeMaterials: false, includePoisons: false, includeMeat: true, includeEssence: false, includeHerbs: false, advanceTime: false });
      const bOrb = scope.querySelector("[data-mb-ext-give-orb]");
      if (bOrb) bOrb.onclick = () => doDeliverPart({ includeCampaignDrops: false, includeMaterials: false, includePoisons: false, includeMeat: false, includeEssence: true, includeHerbs: false, advanceTime: false });
      const bHerbs = scope.querySelector("[data-mb-ext-give-herbs]");
      if (bHerbs) bHerbs.onclick = () => doDeliverPart({ includeCampaignDrops: false, includeMaterials: false, includePoisons: false, includeMeat: false, includeEssence: false, includeHerbs: true, advanceTime: false });

      const bAll = scope.querySelector("[data-mb-ext-give-all]");
      if (bAll) {
        bAll.onclick = () => {
          const ext = extApi.getExtractionProfile(mon);
          doDeliverPart({
            includeCampaignDrops: Boolean(ext && ext.campaignDrops && ext.campaignDrops.length),
            includeCampaignLoot: Boolean(ext && ext.campaignLoot && ext.campaignLoot.length),
            includeMaterials: true,
            includePoisons: true,
            includeMeat: Boolean(ext && ext.culinary.edible),
            includeEssence: Boolean(ext && ext.essence),
            includeHerbs: Boolean(ext && ext.herbs),
            advanceTime: ui.extAdvanceTime
          });
        };
      }

      const bExtQr = scope.querySelector("[data-mb-ext-qr]");
      if (bExtQr) bExtQr.onclick = () => emitHarvestQr(mon, yieldMult, hub);
    }

    const doRollD20 = (label, bonus, onCrit) => {
      const d20 = hub.rollDie(20);
      const total = d20 + (Number(bonus) || 0);
      const isCrit = d20 === 20;
      const isFumble = d20 === 1;
      const tag = isCrit ? " 🌟20 NAT!" : (isFumble ? " 💀1 NAT!" : "");
      const msg = `🎲 <strong>${hub.esc(mon.name)}</strong> — ${hub.esc(label)}: <strong>${total}</strong> (d20=${d20}${monApi.fmtMod(bonus)}${tag})`;
      pushRollLog(msg, isCrit ? "log-hit" : (isFumble ? "log-warn" : ""));
      recordInDiceHistory({
        label: `${mon.name} — ${label}`,
        source: "Bestiário",
        expression: `1d20${monApi.fmtMod(bonus)}`,
        total,
        breakdown: `[${d20}] ${monApi.fmtMod(bonus)}`,
        isCrit,
        isFumble
      });
      hub.playSfx(isCrit ? "crit" : "dice");
      hub.toast(msg, 4200);
      if (isCrit && typeof onCrit === "function") onCrit();
      refreshAfterRoll();
    };

    const bInit = scope.querySelector("[data-mb-roll-init]");
    if (bInit) bInit.onclick = () => doRollD20("Iniciativa", mon.initBonus);

    const bHp = scope.querySelector("[data-mb-roll-hp]");
    if (bHp && mon.hpFormula) {
      bHp.onclick = () => {
        const res = hub.rollFormula(mon.hpFormula, false);
        const totalHp = Math.max(1, res.total);
        ui.sessionHpById[mon.id] = { cur: totalHp, max: totalHp };
        const msg = `❤️ <strong>${hub.esc(mon.name)}</strong> — PV Rolado (${hub.esc(mon.hpFormula)}): <strong>${totalHp} PV</strong> [${res.text}]`;
        pushRollLog(msg, "log-hit");
        recordInDiceHistory({
          label: `${mon.name} — PV Aleatório`,
          source: "Bestiário",
          expression: mon.hpFormula,
          total: totalHp,
          breakdown: res.text
        });
        hub.playSfx("dice");
        hub.toast(msg, 4000);
        refreshAfterRoll();
      };
    }

    scope.querySelectorAll("[data-mb-roll-attr]").forEach((b) => {
      b.onclick = () => { const [k, m] = b.dataset.mbRollAttr.split(":"); doRollD20(`Teste de ${k}`, parseInt(m, 10) || 0); };
    });
    scope.querySelectorAll("[data-mb-roll-save]").forEach((b) => {
      b.onclick = () => { const [k, m] = b.dataset.mbRollSave.split(":"); doRollD20(`TR de ${k}`, parseInt(m, 10) || 0); };
    });
    scope.querySelectorAll("[data-mb-roll-skill]").forEach((b) => {
      b.onclick = () => { const [sk, m] = b.dataset.mbRollSkill.split(":"); doRollD20(sk, parseInt(m, 10) || 0); };
    });

    scope.querySelectorAll("[data-mb-roll-atk]").forEach((b) => {
      b.onclick = () => {
        const a = getActionByRef(b.dataset.mbRollAtk);
        if (!a) return;
        const d20 = hub.rollDie(20);
        const total = d20 + (Number(a.atkBonus) || 0);
        const isCrit = d20 === 20;
        const isFumble = d20 === 1;
        let dmgPart = "";
        let dmgPlain = "";
        if (a.dmg) {
          const dr = hub.rollFormula(a.dmg, isCrit);
          dmgPart = ` • Dano: <strong>${dr.total} ${hub.esc(a.dmgType || "")}</strong> [${dr.text}]`;
          dmgPlain = ` • Dano ${dr.total} ${a.dmgType || ""} [${dr.text}]`;
        }
        const msg = `⚔️ <strong>${hub.esc(mon.name)}</strong> (${hub.esc(a.name)}) — Acerto: <strong>${total}</strong> (d20=${d20}${monApi.fmtMod(a.atkBonus)}${isCrit ? " 🌟CRÍTICO!" : ""})${dmgPart}`;
        pushRollLog(msg, isCrit ? "log-warn" : "log-hit");
        recordInDiceHistory({
          label: `${mon.name}: ${a.name}`,
          source: "Bestiário",
          expression: `1d20${monApi.fmtMod(a.atkBonus)}`,
          total,
          breakdown: `[${d20}] ${monApi.fmtMod(a.atkBonus)}${dmgPlain}`,
          isCrit,
          isFumble,
          damageType: a.dmgType || "cortante"
        });
        hub.playSfx(isCrit ? "crit" : "dice");
        hub.toast(msg, 4800);
        if (isCrit && st && typeof st.isRuleEnabled === "function" && st.isRuleEnabled("optCriticosBrutais")) {
          triggerBrutalCrit(a.dmgType || "cortante", `${mon.name}: ${a.name}`);
        }
        refreshAfterRoll();
      };
    });

    scope.querySelectorAll("[data-mb-roll-dmg]").forEach((b) => {
      b.onclick = () => {
        const a = getActionByRef(b.dataset.mbRollDmg);
        if (!a || !a.dmg) return;
        const dr = hub.rollFormula(a.dmg, false);
        const msg = `💥 <strong>${hub.esc(mon.name)}</strong> (${hub.esc(a.name)}) — Dano: <strong>${dr.total} ${hub.esc(a.dmgType || "")}</strong> [${dr.text}]`;
        pushRollLog(msg, "log-hit");
        recordInDiceHistory({
          label: `${mon.name}: Dano (${a.name})`,
          source: "Bestiário",
          expression: a.dmg,
          total: dr.total,
          breakdown: `${dr.text} ${a.dmgType || ""}`.trim(),
          damageType: a.dmgType || "cortante"
        });
        hub.playSfx("dice");
        hub.toast(msg, 4200);
        refreshAfterRoll();
      };
    });

    scope.querySelectorAll("[data-mb-roll-rec]").forEach((b) => {
      b.onclick = () => {
        const parts = b.dataset.mbRollRec.split(":");
        const range = parts[0] || "5-6";
        const actName = parts.slice(1).join(":") || "Habilidade";
        const minNeed = parseInt(range.split("-")[0], 10) || 5;
        const r = hub.rollDie(6);
        const ok = r >= minNeed;
        const msg = `🎲 <strong>${hub.esc(mon.name)}</strong> — Recarga (${range}) de ${hub.esc(actName)}: d6 = <strong>${r}</strong> → ${ok ? "✅ RECARREGOU!" : "⏳ Ainda indisponível"}`;
        pushRollLog(msg, ok ? "log-hit" : "");
        recordInDiceHistory({
          label: `${mon.name} — Recarga (${actName})`,
          source: "Bestiário",
          expression: `1d6 (${range})`,
          total: r,
          breakdown: ok ? "Recarregou!" : "Ainda indisponível"
        });
        hub.playSfx(ok ? "unlock" : "click");
        hub.toast(msg, 4200);
        refreshAfterRoll();
      };
    });

    const bExp = scope.querySelector("[data-mb-expand]");
    if (bExp) {
      bExp.onclick = () => hub.openExpandedModal(`🐉 ${mon.name} (ND ${mon.cr})`, buildStatblockHtml(mon, prof, hub, monApi, true), (mBody) => {
        bindStatblockEvents(mBody, mon, prof, hub, monApi, rootRender, () => {
          mBody.innerHTML = buildStatblockHtml(mon, prof, hub, monApi, true);
          bindStatblockEvents(mBody, mon, prof, hub, monApi, rootRender, refreshAfterRoll);
          enhanceStatblock(mBody);
          refreshAfterRoll();
        });
        enhanceStatblock(mBody);
      });
    }

    const bQr = scope.querySelector("[data-mb-qr-comp]");
    if (bQr) bQr.onclick = () => hub.emitUnlockQr("companion", mon.id, mon.name);

    const bGive = scope.querySelector("[data-mb-give-comp]");
    if (bGive) bGive.onclick = () => grantCompanionDirectly(mon, prof, hub);

    const bClone = scope.querySelector("[data-mb-clone]");
    if (bClone) bClone.onclick = () => openCreatureEditorModal(mon, true, hub, monApi, rootRender);

    const bEdit = scope.querySelector("[data-mb-edit]");
    if (bEdit) bEdit.onclick = () => openCreatureEditorModal(mon, false, hub, monApi, rootRender);

    const bDel = scope.querySelector("[data-mb-del]");
    if (bDel) {
      bDel.onclick = () => {
        hub.deleteCustomCreature(mon.id);
        invalidateGlobalSearch();
        ui.selectedId = null;
        hub.playSfx("click");
        hub.toast(`🗑️ Criatura Homebrew <strong>${hub.esc(mon.name)}</strong> removida.`);
        if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.closeDialog();
        rootRender();
      };
    }
  }

  /* --------------------------------------------------------------------------
     4. EDITOR / CLONADOR DE CRIATURAS HOMEBREW (PREVIEW HiDPI 256×256 AO VIVO)
     -------------------------------------------------------------------------- */
  function parseLinesToEntries(txt) {
    return String(txt || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((line) => {
      const idx = line.indexOf(":");
      if (idx > 0) return { name: line.slice(0, idx).trim(), desc: line.slice(idx + 1).trim() };
      return { name: "Habilidade", desc: line };
    });
  }

  function parseKeyValNumbers(txt) {
    const out = {};
    String(txt || "").split(/[,;]+/).map((s) => s.trim()).filter(Boolean).forEach((pair) => {
      const m = pair.match(/^(.+?)\s+([+-]?\d+)$/);
      if (m) out[m[1].trim()] = parseInt(m[2], 10);
    });
    return out;
  }

  function entriesToLines(arr) {
    return (arr || []).map((e) => `${e.name}: ${e.desc}`).join("\n");
  }

  function objToKeyVal(obj) {
    return Object.keys(obj || {}).map((k) => `${k} ${obj[k] >= 0 ? "+" : ""}${obj[k]}`).join(", ");
  }

  function openCreatureEditorModal(baseMon, isClone, hub, monApi, rootRender) {
    const isEdit = Boolean(baseMon && !isClone && baseMon.isCustom);
    const src = baseMon || {
      name: "", en: "", size: "Médio", type: "Monstruosidade", tag: "", alignment: "Neutro",
      cr: "3", ac: 15, acNote: "Armadura Natural", hp: 58, hpFormula: "9d8 + 18", speed: "9 m",
      attrs: { FOR: 16, DES: 12, CON: 14, INT: 10, SAB: 12, CAR: 10 },
      saves: {}, skills: { Percepção: 3 }, resistances: [], immunities: [], conditionImmunities: [],
      senses: "Visão no Escuro 18 m", languages: "Comum", habitats: ["Subterrâneo"], treasure: "—",
      traits: [], actions: [{ name: "Golpe", desc: "+5 para acertar, alcance 1,5 m. Acerto: 10 (2d6+3) Cortante." }],
      bonusActions: [], reactions: [], lore: ""
    };

    const formHtml = `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.55rem;">
        <!-- PREVIEW DE RETRATO SEMÂNTICO HiDPI 256×256 AO VIVO (v7.4.0) -->
        <div class="feature-card" style="border-left-color:var(--wax); display:flex; gap:0.75rem; align-items:center; flex-wrap:wrap;">
          <canvas id="mb-ed-art-preview" width="256" height="256" style="width:92px; height:92px; border-radius:8px; box-shadow:0 2px 6px rgba(0,0,0,0.34); background:#18100c;"></canvas>
          <div style="flex:1; min-width:190px;">
            <div class="mini-label">Retrato Ilustrado (Prévia)</div>
            <div id="mb-ed-art-info" class="muted-note" style="font-size:0.76rem; margin-top:0.15rem;">Adapta automaticamente traços, pelagem, escamas, asas e aura elemental conforme nome, tipo, ND, CA e habilidades.</div>
          </div>
        </div>

        <div class="field-pair">
          <label for="mb-ed-name">Nome (PT) *<input type="text" id="mb-ed-name" value="${hub.esc(isClone ? `${src.name} (Variante)` : src.name)}" placeholder="Ex.: Guardião da Cripta"></label>
          <label for="mb-ed-en">Nome Original (EN)<input type="text" id="mb-ed-en" value="${hub.esc(src.en || "")}" placeholder="Opcional"></label>
        </div>

        <div class="three-col-layout">
          <label for="mb-ed-size">Tamanho
            <select id="mb-ed-size">${monApi.CREATURE_SIZES.map((s) => `<option value="${s}" ${src.size === s ? "selected" : ""}>${s}</option>`).join("")}</select>
          </label>
          <label for="mb-ed-type">Tipo
            <select id="mb-ed-type">${monApi.CREATURE_TYPES.map((t) => `<option value="${t}" ${src.type === t ? "selected" : ""}>${t}</option>`).join("")}</select>
          </label>
          <label for="mb-ed-cr">ND
            <select id="mb-ed-cr">${monApi.CR_ORDER.map((c) => `<option value="${c}" ${String(src.cr) === c ? "selected" : ""}>ND ${c} (${monApi.getXpForCr(c).toLocaleString("pt-BR")} XP)</option>`).join("")}</select>
          </label>
        </div>

        <div class="three-col-layout">
          <label for="mb-ed-ac">CA<input type="number" id="mb-ed-ac" min="1" value="${src.ac || 12}"></label>
          <label for="mb-ed-acnote">Nota CA<input type="text" id="mb-ed-acnote" value="${hub.esc(src.acNote || "")}" placeholder="Armadura Natural"></label>
          <label for="mb-ed-spd">Deslocamento<input type="text" id="mb-ed-spd" value="${hub.esc(typeof src.speed === "string" ? src.speed : monApi.formatSpeedObject(src.speed))}"></label>
        </div>

        <div class="three-col-layout">
          <label for="mb-ed-hp">PV Médios<input type="number" id="mb-ed-hp" min="1" value="${src.hp || 30}"></label>
          <label for="mb-ed-hpform">Fórmula PV<input type="text" id="mb-ed-hpform" value="${hub.esc(src.hpFormula || "")}" placeholder="8d8 + 16"></label>
          <label for="mb-ed-align">Alinhamento<input type="text" id="mb-ed-align" value="${hub.esc(src.alignment || "Neutro")}"></label>
        </div>

        <div class="field-pair" style="grid-template-columns: repeat(6, 1fr);">
          ${monApi.ATTRS.map((k) => `<label for="mb-ed-${k}">${k}<input type="number" id="mb-ed-${k}" min="1" max="30" value="${(src.attrs && src.attrs[k]) || 10}"></label>`).join("")}
        </div>

        <div class="field-pair">
          <label for="mb-ed-saves">TRs (ex.: DES +5, CON +7)<input type="text" id="mb-ed-saves" value="${hub.esc(objToKeyVal(src.saves))}"></label>
          <label for="mb-ed-skills">Perícias (ex.: Percepção +5, Furtividade +4)<input type="text" id="mb-ed-skills" value="${hub.esc(objToKeyVal(src.skills))}"></label>
        </div>

        <div class="field-pair">
          <label for="mb-ed-res">Resistências (vírgula)<input type="text" id="mb-ed-res" value="${hub.esc((src.resistances || []).join(", "))}"></label>
          <label for="mb-ed-imm">Imunidades a Dano<input type="text" id="mb-ed-imm" value="${hub.esc((src.immunities || []).join(", "))}"></label>
        </div>

        <div class="field-pair">
          <label for="mb-ed-senses">Sentidos<input type="text" id="mb-ed-senses" value="${hub.esc(src.senses || "")}"></label>
          <label for="mb-ed-langs">Idiomas<input type="text" id="mb-ed-langs" value="${hub.esc(src.languages || "—")}"></label>
        </div>

        <div class="field-pair">
          <label for="mb-ed-habs">Habitats (vírgula)<input type="text" id="mb-ed-habs" value="${hub.esc((src.habitats || []).join(", "))}"></label>
          <label for="mb-ed-treas">Tesouro<input type="text" id="mb-ed-treas" value="${hub.esc(src.treasure || "—")}"></label>
        </div>

        <label for="mb-ed-traits">Traços (1 por linha no formato <code>Nome: Descrição</code>)
          <textarea id="mb-ed-traits" rows="3" style="width:100%;">${hub.esc(entriesToLines(src.traits))}</textarea>
        </label>

        <label for="mb-ed-actions">Ações (1 por linha — <code>+X para acertar</code>, <code>(2d6+4)</code> e <code>Recarga 5-6</code> viram botões clicáveis!)
          <textarea id="mb-ed-actions" rows="4" style="width:100%;">${hub.esc(entriesToLines(src.actions))}</textarea>
        </label>

        <div class="field-pair">
          <label for="mb-ed-bonus">Ações Bônus (<code>Nome: Descrição</code>)
            <textarea id="mb-ed-bonus" rows="2" style="width:100%;">${hub.esc(entriesToLines(src.bonusActions))}</textarea>
          </label>
          <label for="mb-ed-react">Reações (<code>Nome: Descrição</code>)
            <textarea id="mb-ed-react" rows="2" style="width:100%;">${hub.esc(entriesToLines(src.reactions))}</textarea>
          </label>
        </div>

        <label for="mb-ed-lore">Lore / Notas do Mestre
          <textarea id="mb-ed-lore" rows="2" style="width:100%;">${hub.esc(src.lore || "")}</textarea>
        </label>

        <div style="text-align:right; margin-top:0.35rem;">
          <button type="button" id="btn-mb-ed-save" class="btn btn-gold">💾 Salvar Criatura no Bestiário</button>
        </div>
      </div>`;

    hub.openExpandedModal(isEdit ? `✏️ Editar Criatura: ${src.name}` : (isClone ? `📄 Clonar: ${src.name}` : "✨ Nova Criatura Homebrew"), formHtml, (mBody) => {
      const cApi = getCreatureArt();
      const previewCv = mBody.querySelector("#mb-ed-art-preview");
      const infoEl = mBody.querySelector("#mb-ed-art-info");

      const refreshPreview = () => {
        if (!cApi || !previewCv || typeof cApi.renderToCanvas !== "function") return;
        const draft = {
          id: isEdit ? src.id : "cmon_preview",
          name: mBody.querySelector("#mb-ed-name").value.trim() || "Criatura",
          en: mBody.querySelector("#mb-ed-en").value.trim(),
          size: mBody.querySelector("#mb-ed-size").value,
          type: mBody.querySelector("#mb-ed-type").value,
          cr: mBody.querySelector("#mb-ed-cr").value,
          ac: parseInt(mBody.querySelector("#mb-ed-ac").value, 10) || 12,
          speed: mBody.querySelector("#mb-ed-spd").value.trim(),
          traits: parseLinesToEntries(mBody.querySelector("#mb-ed-traits").value),
          actions: parseLinesToEntries(mBody.querySelector("#mb-ed-actions").value)
        };
        cApi.renderToCanvas(previewCv, draft);
        if (infoEl) {
          const meta = getArchetypeMeta(draft);
          if (meta && meta.traits) {
            const tr = meta.traits;
            const tags = [meta.label || tr.archetype.replace(/_/g, " "), tr.typeKey];
            if (tr.element) tags.push(`aura ${tr.element}`);
            if (tr.isWinged) tags.push("alado");
            if (tr.isMultiHead) tags.push("multi-cabeças");
            if (tr.isLegendary) tags.push("👑 chefe");
            infoEl.textContent = `Arquétipo detectado: ${tags.join(" • ")}`;
          }
        }
      };

      ["#mb-ed-name", "#mb-ed-en", "#mb-ed-spd", "#mb-ed-traits", "#mb-ed-actions"].forEach((s) => {
        const el = mBody.querySelector(s);
        if (el) el.addEventListener("input", refreshPreview);
      });
      ["#mb-ed-size", "#mb-ed-type", "#mb-ed-cr", "#mb-ed-ac"].forEach((s) => {
        const el = mBody.querySelector(s);
        if (el) el.addEventListener("change", refreshPreview);
      });
      refreshPreview();

      mBody.querySelector("#btn-mb-ed-save").onclick = () => {
        const name = mBody.querySelector("#mb-ed-name").value.trim();
        if (!name) { hub.toast("⚠️ Informe o nome da criatura."); return; }
        const attrs = {};
        monApi.ATTRS.forEach((k) => { attrs[k] = Math.max(1, Math.min(30, parseInt(mBody.querySelector(`#mb-ed-${k}`).value, 10) || 10)); });

        const payload = {
          id: isEdit ? src.id : `cmon_${Date.now().toString(36)}`,
          name,
          en: mBody.querySelector("#mb-ed-en").value.trim(),
          size: mBody.querySelector("#mb-ed-size").value,
          type: mBody.querySelector("#mb-ed-type").value,
          alignment: mBody.querySelector("#mb-ed-align").value.trim() || "Neutro",
          cr: mBody.querySelector("#mb-ed-cr").value,
          ac: Math.max(1, parseInt(mBody.querySelector("#mb-ed-ac").value, 10) || 12),
          acNote: mBody.querySelector("#mb-ed-acnote").value.trim(),
          hp: Math.max(1, parseInt(mBody.querySelector("#mb-ed-hp").value, 10) || 30),
          hpFormula: mBody.querySelector("#mb-ed-hpform").value.trim(),
          speed: mBody.querySelector("#mb-ed-spd").value.trim() || "9 m",
          attrs,
          saves: parseKeyValNumbers(mBody.querySelector("#mb-ed-saves").value),
          skills: parseKeyValNumbers(mBody.querySelector("#mb-ed-skills").value),
          resistances: mBody.querySelector("#mb-ed-res").value.split(/[,;]+/).map((s) => s.trim()).filter(Boolean),
          immunities: mBody.querySelector("#mb-ed-imm").value.split(/[,;]+/).map((s) => s.trim()).filter(Boolean),
          senses: mBody.querySelector("#mb-ed-senses").value.trim(),
          languages: mBody.querySelector("#mb-ed-langs").value.trim() || "—",
          habitats: mBody.querySelector("#mb-ed-habs").value.split(/[,;]+/).map((s) => s.trim()).filter(Boolean),
          treasure: mBody.querySelector("#mb-ed-treas").value.trim() || "—",
          traits: parseLinesToEntries(mBody.querySelector("#mb-ed-traits").value),
          actions: parseLinesToEntries(mBody.querySelector("#mb-ed-actions").value),
          bonusActions: parseLinesToEntries(mBody.querySelector("#mb-ed-bonus").value),
          reactions: parseLinesToEntries(mBody.querySelector("#mb-ed-react").value),
          lore: mBody.querySelector("#mb-ed-lore").value.trim(),
          source: "Campanha (Homebrew)",
          isCustom: true
        };

        const saved = hub.saveCustomCreature(payload);
        if (saved) {
          if (cApi && typeof cApi.clearCache === "function") cApi.clearCache();
          invalidateGlobalSearch();
          ui.selectedId = saved.id;
          hub.playSfx("unlock");
          if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.closeDialog();
          hub.toast(`🐉 Criatura <strong>${hub.esc(name)}</strong> salva no Bestiário (incluída no Backup .json)!`);
          rootRender();
        }
      };
    });
  }

  /* --------------------------------------------------------------------------
     5. RENDER PRINCIPAL DA ABA BESTIÁRIO v7.4 (LISTA PROGRESSIVA + 180 ARQ.)
     -------------------------------------------------------------------------- */
  function renderMonsterRowHtml(m, hub) {
    const isAct = ui.selectedId === m.id;
    const fav = isFavoriteMonster(m.id);
    const thumb = renderCreatureThumb(m, 40);
    return `
      <button type="button" class="gm-list-item ${isAct ? "active" : ""}" data-mb-pick="${hub.esc(m.id)}">
        <span style="display:flex; align-items:center; gap:0.45rem; min-width:0; flex:1;">
          ${thumb}
          <span style="min-width:0;">
            <strong>${fav ? "⭐ " : ""}${m.isLegendary ? "👑 " : ""}${m.isCampaign || m.isCustom ? "✦ " : ""}${hub.esc(m.name)}</strong><br>
            <small class="muted-note">${m.en ? `${hub.esc(m.en)} • ` : ""}${hub.esc(m.type)} (${hub.esc(m.size)})${m.source && m.isCampaign ? ` • ${hub.esc(m.source)}` : ""}</small>
          </span>
        </span>
        <span class="badge badge-wax">ND ${hub.esc(m.cr)}</span>
      </button>`;
  }

  function render(ctx) {
    const { prof, bodyEl, rootRender, hub } = ctx;
    const monApi = getMonApi();
    if (!monApi) { bodyEl.innerHTML = `<div class="muted-note">Motor do Bestiário não carregado.</div>`; return; }

    if (activeListRenderer && typeof activeListRenderer.destroy === "function") {
      activeListRenderer.destroy();
      activeListRenderer = null;
    }

    const allMons = monApi.getAll();
    const totalAll = allMons.length;
    const allSources = Array.from(new Set(allMons.map((m) => m && m.source).filter(Boolean))).sort((a, b) => {
      if (a.indexOf("Campanha:") === 0 && b.indexOf("Campanha:") !== 0) return -1;
      if (b.indexOf("Campanha:") === 0 && a.indexOf("Campanha:") !== 0) return 1;
      return a.localeCompare(b, "pt-BR");
    });
    const archCount = getLoadedArchetypeCount();
    const favSet = loadFavoritesSet();
    let filtered = monApi.filter({
      query: ui.query,
      minCr: ui.minCr,
      maxCr: ui.maxCr,
      type: ui.type,
      size: ui.size,
      habitat: ui.habitat,
      source: ui.source,
      legendaryOnly: ui.legendaryOnly,
      spellcasterOnly: ui.spellcasterOnly,
      companionOnly: ui.companionOnly,
      campaignOrCustomOnly: ui.campaignOrCustomOnly
    });

    if (ui.favoritesOnly) {
      filtered = filtered.filter((m) => favSet.has(m.id));
    } else if (favSet.size > 0) {
      const favs = [];
      const rest = [];
      filtered.forEach((m) => (favSet.has(m.id) ? favs : rest).push(m));
      filtered = favs.concat(rest);
    }

    if (filtered.length && (!ui.selectedId || !filtered.some((m) => m.id === ui.selectedId))) {
      ui.selectedId = filtered[0].id;
    }

    const byIdMap = new Map(filtered.map((m) => [m.id, m]));
    const sr = getSearch();
    const hasProgressive = Boolean(sr && typeof sr.createProgressiveRenderer === "function");

    bodyEl.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--wax); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.4rem;">
          <div>
            <strong>Bestiário do Mestre</strong>
            <div class="muted-note" style="font-size:0.76rem;">${filtered.length.toLocaleString("pt-BR")} de ${totalAll.toLocaleString("pt-BR")} criaturas exibidas • Extração, Colheita e Loot integrados.</div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-mb-dice" class="btn btn-emerald btn-sm" title="Abrir Central de Rolagens & Histórico">Dados</button>
            <button type="button" id="btn-mb-new" class="btn btn-gold btn-sm">+ Nova Criatura</button>
            <button type="button" id="btn-mb-reset" class="btn btn-ink btn-sm" title="Limpar filtros">↺ Filtros</button>
          </div>
        </div>

        <div class="la-gm-filter-stack">
          <div class="la-gm-filter-search">
            <input type="text" id="mb-q" placeholder="Buscar por nome, traço ou ação..." value="${hub.esc(ui.query)}">
          </div>

          <div class="la-gm-filter-selects">
            <select id="mb-mincr" title="ND Mínimo">
              <option value="all">ND Mín.</option>
              ${monApi.CR_ORDER.map((c) => `<option value="${c}" ${ui.minCr === c ? "selected" : ""}>ND ${c}+</option>`).join("")}
            </select>
            <select id="mb-maxcr" title="ND Máximo">
              <option value="all">ND Máx.</option>
              ${monApi.CR_ORDER.map((c) => `<option value="${c}" ${ui.maxCr === c ? "selected" : ""}>até ND ${c}</option>`).join("")}
            </select>
            <select id="mb-type" title="Tipo de criatura">
              <option value="all">Todos Tipos</option>
              ${monApi.CREATURE_TYPES.map((t) => `<option value="${t}" ${ui.type === t ? "selected" : ""}>${t}</option>`).join("")}
            </select>
            <select id="mb-size" title="Tamanho">
              <option value="all">Tamanhos</option>
              ${monApi.CREATURE_SIZES.map((s) => `<option value="${s}" ${ui.size === s ? "selected" : ""}>${s}</option>`).join("")}
            </select>
            <select id="mb-hab" title="Habitat">
              <option value="all">Habitats</option>
              ${monApi.HABITATS.map((h) => `<option value="${h}" ${ui.habitat === h ? "selected" : ""}>${h}</option>`).join("")}
            </select>
            <select id="mb-src" title="Filtrar por Fonte / Campanha">
              <option value="all">Todas Fontes</option>
              ${allSources.map((s) => `<option value="${hub.esc(s)}" ${ui.source === s ? "selected" : ""}>${hub.esc(s)}</option>`).join("")}
            </select>
          </div>

          <div class="la-gm-filter-toggles">
            <label class="check-pill" for="mb-f-fav"><input type="checkbox" id="mb-f-fav" ${ui.favoritesOnly ? "checked" : ""}><span>Favoritos</span></label>
            <label class="check-pill" for="mb-f-leg"><input type="checkbox" id="mb-f-leg" ${ui.legendaryOnly ? "checked" : ""}><span>Lendário</span></label>
            <label class="check-pill" for="mb-f-spl"><input type="checkbox" id="mb-f-spl" ${ui.spellcasterOnly ? "checked" : ""}><span>Conjurador</span></label>
            <label class="check-pill" for="mb-f-cmp"><input type="checkbox" id="mb-f-cmp" ${ui.companionOnly ? "checked" : ""}><span>Companheiro</span></label>
            <label class="check-pill" for="mb-f-cam"><input type="checkbox" id="mb-f-cam" ${ui.campaignOrCustomOnly ? "checked" : ""}><span>Campanha / HB</span></label>
          </div>
        </div>
      </div>

      <div class="gm-split-layout">
        <div class="gm-list-col">
          <div id="mb-list-scroll" class="gm-list-scroll"></div>
        </div>

        <div id="mb-detail-col" class="gm-detail-col"></div>
      </div>`;

    const listEl = bodyEl.querySelector("#mb-list-scroll");
    const detailEl = bodyEl.querySelector("#mb-detail-col");

    const renderDetailCol = () => {
      const sel = byIdMap.get(ui.selectedId) || null;
      detailEl.innerHTML = `
        ${sel ? buildStatblockHtml(sel, prof, hub, monApi, false) : `<div class="muted-note">Selecione uma criatura à esquerda para ver o Statblock completo.</div>`}

        ${ui.rollLog.length ? `
          <div class="parchment-box no-glossary">
            <div class="box-header" style="margin-bottom:0.25rem;">
              <h4>🎲 Mini-Log de Rolagens do Bestiário</h4>
              <button type="button" id="btn-mb-clr-log" class="btn btn-ink btn-sm">Limpar</button>
            </div>
            <div class="combat-log">
              ${ui.rollLog.map((e) => `<div class="log-entry ${e.cls}"><small class="muted-note">[${e.time}]</small> ${e.html}</div>`).join("")}
            </div>
          </div>` : ""}`;

      const bClr = detailEl.querySelector("#btn-mb-clr-log");
      if (bClr) bClr.onclick = () => { ui.rollLog = []; renderDetailCol(); };

      if (sel) {
        bindStatblockEvents(detailEl, sel, prof, hub, monApi, rootRender, renderDetailCol);
        enhanceStatblock(detailEl);
      }
    };

    if (hasProgressive) {
      activeListRenderer = sr.createProgressiveRenderer({
        items: filtered,
        container: listEl,
        scrollRoot: null,
        batchSize: PROGRESSIVE_BATCH,
        emptyHtml: `<div class="muted-note">${ui.favoritesOnly ? "Nenhuma criatura favoritada corresponde aos filtros. Toque em ☆ no topo de um statblock para favoritar!" : "Nenhuma criatura corresponde aos filtros."}</div>`,
        renderItemHtml: (m) => renderMonsterRowHtml(m, hub)
      });
    } else {
      const shown = filtered.slice(0, ui.limit);
      listEl.innerHTML = (shown.map((m) => renderMonsterRowHtml(m, hub)).join("") || `<div class="muted-note">Nenhuma criatura corresponde aos filtros.</div>`) +
        (filtered.length > shown.length ? `<button type="button" id="btn-mb-more" class="btn btn-ink btn-sm full-width">Carregar mais (+120 • restam ${filtered.length - shown.length})</button>` : "");
      const bMore = listEl.querySelector("#btn-mb-more");
      if (bMore) bMore.onclick = () => { ui.limit += 120; rootRender(); };
    }

    listEl.onclick = (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("[data-mb-pick]") : null;
      if (!btn) return;
      ui.selectedId = btn.dataset.mbPick;
      listEl.querySelectorAll("[data-mb-pick].active").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      hub.playSfx("click");
      renderDetailCol();
    };

    hub.bindSearchKeepFocus("#mb-q", (v) => { ui.query = v; ui.limit = 120; }, rootRender);
    bodyEl.querySelector("#mb-mincr").onchange = (e) => { ui.minCr = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#mb-maxcr").onchange = (e) => { ui.maxCr = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#mb-type").onchange  = (e) => { ui.type = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#mb-size").onchange  = (e) => { ui.size = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#mb-hab").onchange   = (e) => { ui.habitat = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#mb-src").onchange   = (e) => { ui.source = e.target.value; ui.limit = 120; rootRender(); };

    bodyEl.querySelector("#mb-f-fav").onchange = (e) => { ui.favoritesOnly = e.target.checked; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#mb-f-leg").onchange = (e) => { ui.legendaryOnly = e.target.checked; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#mb-f-spl").onchange = (e) => { ui.spellcasterOnly = e.target.checked; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#mb-f-cmp").onchange = (e) => { ui.companionOnly = e.target.checked; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#mb-f-cam").onchange = (e) => { ui.campaignOrCustomOnly = e.target.checked; ui.limit = 120; rootRender(); };

    const bDice = bodyEl.querySelector("#btn-mb-dice");
    if (bDice) {
      bDice.onclick = () => {
        const dice = getDice();
        if (dice && typeof dice.openDrawer === "function") dice.openDrawer();
      };
    }

    bodyEl.querySelector("#btn-mb-new").onclick = () => openCreatureEditorModal(null, false, hub, monApi, rootRender);
    bodyEl.querySelector("#btn-mb-reset").onclick = () => {
      ui.query = ""; ui.minCr = "all"; ui.maxCr = "all"; ui.type = "all"; ui.size = "all"; ui.habitat = "all"; ui.source = "all";
      ui.favoritesOnly = false; ui.legendaryOnly = false; ui.spellcasterOnly = false; ui.companionOnly = false; ui.campaignOrCustomOnly = false;
      ui.limit = 120; hub.playSfx("click"); rootRender();
    };

    renderDetailCol();
  }

  const API = {
    VERSION: "7.4.0",
    applyFocus,
    toggleFavoriteMonster,
    isFavoriteMonster,
    openPortraitLightbox,
    render
  };

  global.LIVRO_ALMA_MESTRE_BESTIARIO = API;
  if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.registerTabModule === "function") {
    global.LIVRO_ALMA_MESTRE_HUB.registerTabModule("bestiario", API);
  }
})(window);
