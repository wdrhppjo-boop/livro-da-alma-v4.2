/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 2, ENTREGA 2.4a: ESCUDO DO MESTRE MODULAR
   Arquivo: js/ui/mestre-hub.js
   Exportação Global: window.LIVRO_ALMA_MESTRE_HUB
   Arquitetura Modular (8 Sub-abas • Exclusivo PIN do Mestre):
     1. Bestiário      -> delega p/ LIVRO_ALMA_MESTRE_BESTIARIO
     2. Itens          -> delega p/ LIVRO_ALMA_MESTRE_ITENS
     3. Oficina        -> delega p/ LIVRO_ALMA_MESTRE_OFICINA (novo v7.2)
     4. Regras         -> delega p/ LIVRO_ALMA_MESTRE_REGRAS
     5. Geradores      -> delega p/ LIVRO_ALMA_MESTRE_GERADORES
     6. 150 Títulos    -> nativo (Lista Progressiva & Glossário Vivo)
     7. Emissor QR     -> nativo + integrado em 1 clique a todas as abas
     8. Mesa & Regras  -> nativo (regras, PIN, descansos, dia e acervos)
   Mudanças v7.2:
     - Nova aba Oficina integrada (Calculadora de Encomendas do Mestre)
     - Botão rápido Críticos Brutais (tabelas informativas d100 + 5 Neutros)
     - Removidos vínculos com Arena 2D, Oficina do jogador e Relógio complexo
     - Helpers CSPRNG sem viés (LIVRO_ALMA_DICE) expostos para todos os módulos
   ============================================================================ */

(function (global) {
  "use strict";

  const TITLES_BATCH_SIZE = 36;
  const DEFAULT_ACTIVE_RULES = ["optCriticosBrutais", "optCondicoesHumanoides"];

  let shellRef = null;
  let initialized = false;
  let activeTitlesRenderer = null;
  const externalModules = {};

  const CAMPAIGN_OPTIONAL_RULES = [
    {
      key: "optCriticosBrutais",
      defaultVal: true,
      invertToggle: true,
      label: "Desativar Críticos Brutais (5 Neutros + 13 Tabelas d100)",
      desc: "Vem ATIVO por padrão como tabelas informativas de consulta rápida na mesa. Marque apenas se quiser desativar."
    },
    {
      key: "optCondicoesHumanoides",
      defaultVal: true,
      invertToggle: true,
      label: "Desativar Condições Avançadas de Combate",
      desc: "Vem ATIVO por padrão na Ficha (Hemorragia, Queimando, Ensopado, Inflamável, Membros Inutilizados, Ferimento Interno, Manco, Mudo, Visão Prejudicada e Vulnerável). Marque apenas para ocultar."
    },
    {
      key: "allowMulticlass",
      defaultVal: true,
      label: "Permitir Multiclasse",
      desc: "Habilita a abertura de novas classes durante o Ritual de Ascensão respeitando pré-requisitos de atributo."
    },
    {
      key: "highLoot",
      defaultVal: true,
      label: "Modo High Loot (Relíquias)",
      desc: "Desativa o +1 de Atributo nos Graus II e IV das Relíquias para equilibrar mesas ricas em itens mágicos."
    },
    {
      key: "optRegra50",
      defaultVal: false,
      label: "Regra dos 50% (Ensanguentado → Vulnerável)",
      desc: "Criaturas com 50% ou menos dos PV Máximos ficam Vulneráveis (dano dobrado) a partir da rodada seguinte."
    },
    {
      key: "optAtaqueRaspao",
      defaultVal: true,
      label: "Ataque de Raspão (Igualar CA = ½ Dano)",
      desc: "Quando a jogada de ataque iguala exatamente a CA do alvo, o golpe acerta de raspão causando metade do dano."
    },
    {
      key: "optPesoMoedas",
      defaultVal: true,
      label: "Peso Físico das Moedas (100 moedas = 1 kg)",
      desc: "Soma o peso das peças carregadas na bolsa ao cálculo de sobrecarga do Inventário."
    }
  ];

  const RARITY_PRICE_RANGES = {
    "comum":      { label: "50 – 100 po",          consumable: "25 – 50 po",          badge: "badge-ink" },
    "incomum":    { label: "101 – 500 po",         consumable: "50 – 250 po",         badge: "badge-emerald" },
    "raro":       { label: "501 – 5.000 po",       consumable: "250 – 2.500 po",      badge: "badge-steel" },
    "muito raro": { label: "5.001 – 50.000 po",    consumable: "2.500 – 25.000 po",   badge: "badge-arcane" },
    "lendario":   { label: "50.001 – 250.000+ po", consumable: "25.000 – 125.000 po", badge: "badge-gold" },
    "artefato":   { label: "Inestimável",          consumable: "Inestimável",         badge: "badge-wax" }
  };

  const ui = {
    activeTab: "bestiario", // bestiario | itens | oficina | regras | geradores | titulos | emissor_qr | campanha
    titleQuery: "",
    titleTier: "all",
    titleNature: "all",
    titleStyle: "all",
    titleEffect: "all",
    monQuery: "",
    monCrFilter: "all",
    selectedMonId: null,
    dmgQuery: "",
    dmgRarity: "all",
    selectedDmgId: null,
    qrSubMode: "xpml",
    selectedPoisonQrId: "veneno_basico"
  };

  /* --------------------------------------------------------------------------
     1. ESTILOS COMPARTILHADOS DO ESCUDO DO MESTRE
     -------------------------------------------------------------------------- */
  function injectMasterStyles() {
    if (!global.document || global.document.getElementById("la-mestre-v50-style")) return;
    const style = global.document.createElement("style");
    style.id = "la-mestre-v50-style";
    style.textContent = `
      .gm-split-layout {
        display: grid;
        grid-template-columns: minmax(280px, 370px) minmax(0, 1fr);
        gap: 0.75rem;
        align-items: start;
      }
      .gm-list-col {
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        min-width: 0;
      }
      .gm-list-scroll {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
      }
      .gm-list-scroll > * {
        flex-shrink: 0;
      }
      .gm-list-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.45rem;
        width: 100%;
        text-align: left;
        padding: 0.48rem 0.6rem;
        border-radius: 7px;
        border: 1px solid var(--border);
        background: var(--parchment-card, rgba(255,255,255,0.42));
        color: inherit;
        cursor: pointer;
        transition: border-color 0.14s ease, background 0.14s ease;
      }
      .gm-list-item:hover {
        border-color: var(--gold);
        background: rgba(184, 138, 53, 0.12);
      }
      .gm-list-item.active {
        border-color: var(--wax);
        border-left-width: 4px;
        background: rgba(143, 29, 36, 0.08);
      }
      .gm-detail-col {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
      }
      .gm-stat-panel {
        padding: 0.85rem 0.95rem;
        border-radius: 10px;
        border: 1.5px solid var(--border-strong);
        border-top: 4px solid var(--wax);
        background: var(--parchment-card-strong, rgba(255,250,238,0.88));
        box-shadow: var(--shadow-sm);
      }
      .gm-rule-priority {
        border-left: 4px solid var(--wax) !important;
        background: rgba(143, 29, 36, 0.06);
      }
      .gm-roll-chip {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.15rem 0.45rem;
        border-radius: 5px;
        border: 1px solid var(--gold);
        background: rgba(184, 138, 53, 0.15);
        color: inherit;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
      }
      .gm-roll-chip:hover {
        background: var(--gold);
        color: #1c1005;
      }
      .modal-dialog.modal-xl {
        width: min(1160px, 95vw) !important;
        max-width: 95vw !important;
      }
      @media (max-width: 860px) {
        .gm-split-layout {
          grid-template-columns: 1fr;
        }
      }
    `;
    global.document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
     2. ACESSORES, CSPRNG SEM VIÉS, GARANTIA DE REGRAS PADRÃO & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getShell()    { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getSearch()   { return global.LIVRO_ALMA_SEARCH || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getTime()     { return global.LIVRO_ALMA_TIME || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getInvApi()   { return global.LIVRO_ALMA_INVENTARIO || null; }
  function getEconomy()  { return global.LIVRO_ALMA_ECONOMY || null; }
  function getTitles()   { return global.LIVRO_ALMA_TITULOS || null; }
  function getMonsters() { return global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO || null; }
  function getMats()     { return global.GRIMORIO_MATERIAIS || null; }
  function getVenenos()  { return global.LIVRO_ALMA_VENENOS || null; }
  function getQrApi()    { return global.LIVRO_ALMA_QR || null; }
  function getDmgItems() { return global.LIVRO_ALMA_ITENS_MAGICOS || global.GRIMORIO_DMG_ITENS || global.LIVRO_ALMA_DMG_ITENS || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function ico(name, size) {
    if (global.LIVRO_ALMA_ICONS && typeof global.LIVRO_ALMA_ICONS.get === "function") {
      return global.LIVRO_ALMA_ICONS.get(name, { size: size || 14 });
    }
    return "";
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function fmtPo(val) {
    const econ = getEconomy();
    if (econ && typeof econ.formatPo === "function") return econ.formatPo(val);
    const totalPc = Math.max(0, Math.round((Number(val) || 0) * 100));
    if (totalPc === 0) return "0 pc";
    const po = Math.floor(totalPc / 100);
    const pp = Math.floor((totalPc % 100) / 10);
    const pc = totalPc % 10;
    const parts = [];
    if (po > 0) parts.push(`${po.toLocaleString("pt-BR")} po`);
    if (pp > 0) parts.push(`${pp} pp`);
    if (pc > 0) parts.push(`${pc} pc`);
    return parts.length <= 1 ? (parts[0] || "0 pc") : `${parts.slice(0, -1).join(", ")} e ${parts[parts.length - 1]}`;
  }

  function getRarityPriceRange(rarity, isConsumable) {
    const entry = RARITY_PRICE_RANGES[norm(rarity)] || RARITY_PRICE_RANGES["incomum"];
    return isConsumable ? entry.consumable : entry.label;
  }

  function getRarityBadgeClass(rarity) {
    const entry = RARITY_PRICE_RANGES[norm(rarity)];
    return entry ? entry.badge : "badge-arcane";
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function enhanceScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  // Ponte CSPRNG sem viés (Rejection Sampling + Fisher-Yates + Anti-Repetição)
  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const dice = getDice();
    if (dice && typeof dice.rollDie === "function") return dice.rollDie(s);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function randomInt(min, max) {
    const dice = getDice();
    if (dice && typeof dice.randomInt === "function") return dice.randomInt(min, max);
    const lo = Math.trunc(Number(min) || 0);
    const hi = Math.trunc(Number(max) || lo);
    return lo + Math.floor(Math.random() * (Math.max(1, hi - lo + 1)));
  }

  function shuffle(list) {
    const dice = getDice();
    if (dice && typeof dice.shuffle === "function") return dice.shuffle(list);
    return Array.isArray(list) ? list.slice() : [];
  }

  function pick(list) {
    const dice = getDice();
    if (dice && typeof dice.pick === "function") return dice.pick(list);
    if (!Array.isArray(list) || !list.length) return undefined;
    return list[randomInt(0, list.length - 1)];
  }

  function pickWeighted(list, weightFn) {
    const dice = getDice();
    if (dice && typeof dice.pickWeighted === "function") return dice.pickWeighted(list, weightFn);
    return pick(list);
  }

  function pickNoRepeat(bucketKey, list, memorySize) {
    const dice = getDice();
    if (dice && typeof dice.pickNoRepeat === "function") return dice.pickNoRepeat(bucketKey, list, memorySize);
    return pick(list);
  }

  function rollFormula(expr, doubleDice) {
    const dice = getDice();
    if (dice && typeof dice.rollFormula === "function") {
      const res = dice.rollFormula(String(expr || "1d6"), {
        doubleDice: Boolean(doubleDice),
        silent: true,
        silentToast: true,
        source: "Hub do Mestre"
      });
      if (res) {
        return { total: Math.max(0, Number(res.total) || 0), text: res.breakdown || String(expr || "") };
      }
    }
    const raw = String(expr || "1d6").trim().replace(/\s+/g, "");
    const tokens = raw.match(/[+-]?[^+-]+/g) || [];
    let total = 0;
    const parts = [];
    tokens.forEach((tok) => {
      const sign = tok.startsWith("-") ? -1 : 1;
      const body = tok.replace(/^[+-]/, "");
      const m = body.match(/^(\d+)d(\d+)$/i);
      if (m) {
        const cnt = parseInt(m[1], 10) * (doubleDice ? 2 : 1);
        const sides = parseInt(m[2], 10);
        let sub = 0;
        for (let i = 0; i < cnt; i++) sub += rollDie(sides);
        total += sign * sub;
        parts.push(`${sign < 0 ? "−" : ""}${cnt}d${sides}=${sub}`);
      } else {
        const n = parseInt(body, 10);
        if (Number.isFinite(n)) {
          total += sign * n;
          parts.push(`${sign < 0 ? "−" : "+"}${n}`);
        }
      }
    });
    return { total: Math.max(0, total), text: parts.join(" ") };
  }

  function openBrutalCritTables(initialType, contextLabel) {
    const dice = getDice();
    if (dice && typeof dice.openBrutalCritModal === "function") {
      playSfx("page");
      dice.openBrutalCritModal(initialType || "cortante", contextLabel || "Escudo do Mestre");
      return true;
    }
    toast("Tabelas de Críticos Brutais indisponíveis.");
    return false;
  }

  /**
   * Garante que Críticos Brutais e as 11 Condições Humanoides venham ATIVOS
   * por padrão sempre que não tiverem sido explicitamente desativados (`false`).
   */
  function ensureDefaultActiveRules() {
    const st = getStore();
    if (!st) return;
    const camp = typeof st.getCampaign === "function" ? st.getCampaign() : (st.state && st.state.campaign);
    if (!camp) return;
    if (!camp.rules || typeof camp.rules !== "object") camp.rules = {};
    let changed = false;
    DEFAULT_ACTIVE_RULES.forEach((ruleKey) => {
      if (camp.rules[ruleKey] === undefined) {
        camp.rules[ruleKey] = true;
        changed = true;
      }
    });
    if (changed && typeof st.save === "function") {
      st.save("mestre:default-active-rules");
    }
  }

  function getRuleVal(ruleKey, fallback) {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (camp && camp.rules && camp.rules[ruleKey] !== undefined) {
      return Boolean(camp.rules[ruleKey]);
    }
    if (fallback !== undefined) return Boolean(fallback);
    if (st && typeof st.isRuleEnabled === "function") return Boolean(st.isRuleEnabled(ruleKey));
    return false;
  }

  function setRuleVal(ruleKey, enabled) {
    const st = getStore();
    if (!st) return;
    if (typeof st.setCampaignRule === "function") st.setCampaignRule(ruleKey, Boolean(enabled));
    else if (typeof st.setRuleEnabled === "function") st.setRuleEnabled(ruleKey, Boolean(enabled));
    else if (typeof st.getCampaign === "function" && st.getCampaign()) {
      const camp = st.getCampaign();
      if (!camp.rules) camp.rules = {};
      camp.rules[ruleKey] = Boolean(enabled);
      st.save(`mestre:rule:${ruleKey}`);
    }
  }

  function bindSearchKeepFocus(selector, setterOrKey, redrawFn) {
    const el = global.document.querySelector(selector);
    if (!el) return;
    el.oninput = (e) => {
      const pos = e.target.selectionStart;
      if (typeof setterOrKey === "function") setterOrKey(e.target.value);
      else ui[setterOrKey] = e.target.value;
      redrawFn();
      const re = global.document.querySelector(selector);
      if (re) {
        re.focus();
        try { re.setSelectionRange(pos, pos); } catch (_) {}
      }
    };
  }

  /* --------------------------------------------------------------------------
     3. MODAL EXPANDIDO, PERSISTÊNCIA DE CAMPANHA & ENTREGA/QR
     -------------------------------------------------------------------------- */
  function openExpandedModal(titleText, bodyHtml, onBindFn) {
    const sh = getShell();
    if (!sh || typeof sh.openDialog !== "function") return null;
    playSfx("page");
    const body = sh.openDialog(titleText || "Visão Expandida do Mestre", bodyHtml || "", "modal-xl");
    if (body) {
      if (typeof onBindFn === "function") onBindFn(body);
      enhanceScope(body);
    }
    return body;
  }

  // Stub de compatibilidade caso algum módulo secundário ainda chame antes do Lote 8
  function sendMonsterToArena() {
    toast("Use o Rastreador de Combate em Geradores → Encontros.");
    return false;
  }

  function ensureCampaignVaultArrays() {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (!camp) return null;
    if (!Array.isArray(camp.customCreatures)) camp.customCreatures = [];
    if (!Array.isArray(camp.savedStores)) camp.savedStores = [];
    if (!Array.isArray(camp.savedDungeons)) camp.savedDungeons = [];
    return camp;
  }

  function getSavedStores() {
    const camp = ensureCampaignVaultArrays();
    return camp ? camp.savedStores : [];
  }
  function saveStore(storeObj) {
    const st = getStore();
    const camp = ensureCampaignVaultArrays();
    if (!camp || !storeObj) return null;
    const copy = Object.assign({ id: st ? st.genId("shop") : `shop_${Date.now()}`, savedAt: st ? st.nowShortBr() : "" }, storeObj);
    const idx = camp.savedStores.findIndex((s) => s && s.id === copy.id);
    if (idx >= 0) camp.savedStores[idx] = copy;
    else camp.savedStores.unshift(copy);
    if (st) st.save("mestre:store-saved");
    return copy;
  }
  function deleteStore(storeId) {
    const st = getStore();
    const camp = ensureCampaignVaultArrays();
    if (!camp) return false;
    camp.savedStores = camp.savedStores.filter((s) => s && s.id !== storeId);
    if (st) st.save("mestre:store-deleted");
    return true;
  }

  function getSavedDungeons() {
    const camp = ensureCampaignVaultArrays();
    return camp ? camp.savedDungeons : [];
  }
  function saveDungeon(dungeonObj) {
    const st = getStore();
    const camp = ensureCampaignVaultArrays();
    if (!camp || !dungeonObj) return null;
    const copy = Object.assign({ id: st ? st.genId("dng") : `dng_${Date.now()}`, savedAt: st ? st.nowShortBr() : "" }, dungeonObj);
    const idx = camp.savedDungeons.findIndex((d) => d && d.id === copy.id);
    if (idx >= 0) camp.savedDungeons[idx] = copy;
    else camp.savedDungeons.unshift(copy);
    if (st) st.save("mestre:dungeon-saved");
    return copy;
  }
  function deleteDungeon(dungeonId) {
    const st = getStore();
    const camp = ensureCampaignVaultArrays();
    if (!camp) return false;
    camp.savedDungeons = camp.savedDungeons.filter((d) => d && d.id !== dungeonId);
    if (st) st.save("mestre:dungeon-deleted");
    return true;
  }

  function getCustomCreatures() {
    const camp = ensureCampaignVaultArrays();
    return camp ? camp.customCreatures : [];
  }
  function saveCustomCreature(monObj) {
    const st = getStore();
    const camp = ensureCampaignVaultArrays();
    if (!camp || !monObj) return null;
    const copy = Object.assign({ id: st ? st.genId("cmon") : `cmon_${Date.now()}`, isCustom: true }, monObj);
    const idx = camp.customCreatures.findIndex((m) => m && m.id === copy.id);
    if (idx >= 0) camp.customCreatures[idx] = copy;
    else camp.customCreatures.unshift(copy);
    if (st) st.save("mestre:custom-creature-saved");
    return copy;
  }
  function deleteCustomCreature(monId) {
    const st = getStore();
    const camp = ensureCampaignVaultArrays();
    if (!camp) return false;
    camp.customCreatures = camp.customCreatures.filter((m) => m && m.id !== monId);
    if (st) st.save("mestre:custom-creature-deleted");
    return true;
  }

  function deliverItemToActiveHero(itemObj, profOverride) {
    const st = getStore();
    const inv = getInvApi();
    const sh = getShell();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!prof || !itemObj) {
      toast("Selecione um personagem ativo no Capítulo 0 para entregar itens.");
      return { ok: false };
    }
    const payload = Object.assign({
      name: itemObj.name || "Item",
      category: itemObj.category || "quest",
      qty: Math.max(1, Number(itemObj.qty) || 1),
      weightKg: Math.max(0, Number(itemObj.weightKg) || 0.25),
      valuePo: Math.max(0, Number(itemObj.valuePo) || 0),
      desc: itemObj.desc || ""
    }, itemObj);

    let res = { ok: false };
    if (inv && typeof inv.addItem === "function") {
      inv.addItem(payload, prof);
      res = { ok: true };
    } else if (st && typeof st.addItemToInventory === "function") {
      res = st.addItemToInventory(payload, prof);
    }

    if (res && res.ok !== false) {
      playSfx("unlock");
      if (sh) sh.renderHeaderAndChrome();
      toast(`<strong>${esc(payload.name)}</strong> (×${payload.qty}) entregue a <strong>${esc(prof.character.name)}</strong>!`);
      return { ok: true };
    }
    playSfx("jam");
    toast(`${esc((res && res.reason) || "Não foi possível entregar o item.")}`);
    return res;
  }

  function deliverLootBundleToActiveHero(bundle, profOverride) {
    const st = getStore();
    const inv = getInvApi();
    const econ = getEconomy();
    const sh = getShell();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!prof || !bundle) {
      toast("Nenhum personagem ativo selecionado.");
      return { ok: false };
    }
    if (bundle.coins && inv && typeof inv.addCurrency === "function") {
      inv.addCurrency(bundle.coins, prof);
    } else if (bundle.coins && st && typeof st.addMoney === "function") {
      ["pl", "po", "pe", "pp", "pc"].forEach((u) => {
        const amt = Number(bundle.coins[u]) || 0;
        if (amt > 0) st.addMoney(amt, u, { profile: prof, reason: "mestre:loot" });
      });
    }
    const items = Array.isArray(bundle.items) ? bundle.items : [];
    items.forEach((it) => {
      if (inv && typeof inv.addItem === "function") inv.addItem(it, prof);
      else if (st && typeof st.addItemToInventory === "function") st.addItemToInventory(it, prof);
    });

    if (bundle.orbs) {
      if (Array.isArray(bundle.orbs)) {
        bundle.orbs.forEach((entry) => {
          if (!entry) return;
          const n = Number(entry.qty) || 1;
          if (econ && typeof econ.adjustOrbs === "function") {
            econ.adjustOrbs(entry.tier, n, prof, "mestre:loot-orb", entry.category || "universal");
          } else if (st && typeof st.adjustOrbs === "function") {
            st.adjustOrbs(entry.tier, n, prof, entry.category || "universal");
          }
        });
      } else if (typeof bundle.orbs === "object") {
        Object.keys(bundle.orbs).forEach((key) => {
          const n = Number(bundle.orbs[key]) || 0;
          if (n <= 0) return;
          const parts = key.split(":");
          const tier = parts[0];
          const cat = parts[1] || "universal";
          if (econ && typeof econ.adjustOrbs === "function") {
            econ.adjustOrbs(tier, n, prof, "mestre:loot-orb", cat);
          } else if (st && typeof st.adjustOrbs === "function") {
            st.adjustOrbs(tier, n, prof, cat);
          }
        });
      }
    }

    if (bundle.herbs && prof.inventory && prof.inventory.herbs) {
      Object.keys(bundle.herbs).forEach((hk) => {
        const n = Number(bundle.herbs[hk]) || 0;
        if (n > 0) prof.inventory.herbs[hk] = (Number(prof.inventory.herbs[hk]) || 0) + n;
      });
      if (st) st.save("mestre:loot-herbs");
    }
    playSfx("coin");
    if (sh) sh.renderHeaderAndChrome();
    toast(`Pacote de Loot entregue a <strong>${esc(prof.character.name)}</strong>!`);
    return { ok: true };
  }

  /* --------------------------------------------------------------------------
     4. EXIBIDOR & EMISSORES QR UNIFICADOS
     -------------------------------------------------------------------------- */
  function encodeGenericLa4(typeCode, dataObj) {
    const qr = getQrApi();
    if (qr && typeof qr.encodePacket === "function") return qr.encodePacket(typeCode, dataObj);
    if (qr && typeof qr.encodePayload === "function") return qr.encodePayload(Object.assign({ proto: `LA4:${typeCode}` }, dataObj));
    return `LA4:${typeCode}:${JSON.stringify(dataObj)}`;
  }

  function showEncodedQr(typeCode, rawCode, titleText, subtitleText) {
    const qr = getQrApi();
    const sh = getShell();
    if (!rawCode) { toast("Não foi possível gerar o código QR."); return; }

    if (qr && typeof qr.showQrModal === "function") {
      playSfx("page");
      qr.showQrModal({
        type: typeCode || "INFO",
        rawCode,
        title: titleText || "Pacote QR do Mestre",
        subtitle: subtitleText || "Peça ao jogador para escanear pelo botão QR no topo da tela ou colar na aba Crônica."
      });
      return;
    }

    if (!sh) return;
    const body = sh.openDialog(`${titleText || "Código QR"}`, `
      <div class="no-glossary">
        <p class="muted-note">${esc(subtitleText || "Mostre este QR ou copie o código para o jogador ler na Central QR.")}</p>
        <div id="gm-qr-canvas-wrap" style="text-align:center; margin:0.55rem 0;"></div>
        <label for="gm-qr-text" class="mini-label" style="display:block;">Código Transferível:
          <textarea id="gm-qr-text" name="gmQrEncodedPayload" rows="3" readonly style="width:100%; margin-top:0.2rem; font-family:monospace; font-size:0.78rem;">${esc(rawCode)}</textarea>
        </label>
        <div style="text-align:right; margin-top:0.55rem;">
          <button type="button" id="btn-gm-qr-copy" class="btn btn-gold btn-sm">Copiar Código</button>
        </div>
      </div>
    `, "modal-sm");
    if (!body) return;

    const wrap = body.querySelector("#gm-qr-canvas-wrap");
    if (qr && typeof qr.renderQrToElement === "function") qr.renderQrToElement(wrap, rawCode);
    else if (qr && typeof qr.drawQrCanvas === "function") {
      const cv = global.document.createElement("canvas");
      cv.width = 210; cv.height = 210;
      wrap.appendChild(cv);
      qr.drawQrCanvas(cv, rawCode);
    }

    body.querySelector("#btn-gm-qr-copy").onclick = () => {
      const ta = body.querySelector("#gm-qr-text");
      ta.select();
      if (global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
        global.navigator.clipboard.writeText(rawCode).catch(() => {});
      } else {
        try { global.document.execCommand("copy"); } catch (_) {}
      }
      playSfx("coin");
      toast("Código copiado para a área de transferência!");
    };
  }

  function openQrPayloadModal(titleText, payloadObj) {
    if (global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.openGmQuickSendModal === "function") {
      global.LIVRO_ALMA_CLOUD.openGmQuickSendModal({
        lockedPayload: true,
        payloadType: "letter",
        title: titleText || "Envio do Mestre",
        payload: { title: titleText || "Envio do Mestre", body: JSON.stringify(payloadObj || {}) }
      });
      return;
    }
    toast("Serviço de entrega online indisponível.");
  }

  function emitItemQr(itemObj, noteText) {
    const clean = {
      name: itemObj.name || "Item",
      category: itemObj.category || "quest",
      qty: Math.max(1, Number(itemObj.qty) || 1),
      weightKg: Math.max(0, Number(itemObj.weightKg) || 0.25),
      valuePo: Math.max(0, Number(itemObj.valuePo) || 0),
      desc: itemObj.desc || ""
    };
    if (itemObj.unidentified) clean.unidentified = true;
    if (itemObj.unidentifiedName) clean.unidentifiedName = itemObj.unidentifiedName;
    if (itemObj.surfaceDesc) clean.surfaceDesc = itemObj.surfaceDesc;
    if (itemObj.rarity) clean.rarity = itemObj.rarity;
    if (itemObj.materialId) clean.materialId = itemObj.materialId;
    if (itemObj.ingredientId) clean.ingredientId = itemObj.ingredientId;
    if (global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.openGmQuickSendModal === "function") {
      global.LIVRO_ALMA_CLOUD.openGmQuickSendModal({
        lockedPayload: true,
        payloadType: "item",
        title: clean.name,
        message: noteText || itemObj.sourceLabel || "",
        payload: { item: clean }
      });
      return;
    }
    toast("Serviço de entrega online indisponível.");
  }

  function emitLootQr(bundle) {
    const payload = {
      coins: bundle.coins || null,
      items: Array.isArray(bundle.items) ? bundle.items : [],
      orbs: bundle.orbs || null,
      herbs: bundle.herbs || null,
      note: bundle.note || "Tesouro da Aventura"
    };
    if (global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.openGmQuickSendModal === "function") {
      global.LIVRO_ALMA_CLOUD.openGmQuickSendModal({
        lockedPayload: true,
        payloadType: "loot",
        title: payload.note,
        message: payload.note,
        payload
      });
      return;
    }
    toast("Serviço de entrega online indisponível.");
  }

  function emitUnlockQr(kind, targetId, label, extra) {
    const payload = Object.assign({ kind, targetId, label: label || targetId }, extra || {});
    if (global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.openGmQuickSendModal === "function") {
      global.LIVRO_ALMA_CLOUD.openGmQuickSendModal({
        lockedPayload: true,
        payloadType: "unlock",
        title: label || targetId,
        payload
      });
      return;
    }
    toast("Serviço de entrega online indisponível.");
  }

  function emitTitleQr(titleId) {
    const titApi = getTitles();
    const def = titApi && titApi.getById ? titApi.getById(titleId) : null;
    if (global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.openGmQuickSendModal === "function") {
      global.LIVRO_ALMA_CLOUD.openGmQuickSendModal({
        lockedPayload: true,
        payloadType: "title",
        title: (def && def.name) || titleId,
        message: "Concedido pelo Mestre",
        payload: {
          titleId,
          name: (def && def.name) || titleId,
          tier: (def && def.tier) || "harpia",
          nature: (def && def.nature) || "recompensa"
        }
      });
      return;
    }
    toast("Serviço de entrega online indisponível.");
  }

  /* --------------------------------------------------------------------------
     5. ABAS NATIVAS (150 TÍTULOS PROGRESSIVO, EMISSOR QR & MESA/REGRAS)
     -------------------------------------------------------------------------- */
  function destroyTitlesProgressive() {
    if (activeTitlesRenderer && typeof activeTitlesRenderer.destroy === "function") {
      try { activeTitlesRenderer.destroy(); } catch (_) {}
    }
    activeTitlesRenderer = null;
  }

  function renderTitulosTab(prof, bodyEl, rootRender) {
    const titApi = getTitles();
    const sh = getShell();
    const st = getStore();
    const sr = getSearch();
    if (!titApi) { bodyEl.innerHTML = `<div class="muted-note">Sistema dos 150 Títulos não carregado.</div>`; return; }

    destroyTitlesProgressive();

    const filtered = titApi.filterTitles({
      query: ui.titleQuery,
      tier: ui.titleTier,
      nature: ui.titleNature,
      style: ui.titleStyle,
      effectType: ui.titleEffect,
      ignoreZeroSpoiler: true
    }, prof);

    const renderTitleCardHtml = (tObj) => {
      const tierM = titApi.TIERS[tObj.tier] || { name: tObj.tier, icon: "", badgeClass: "badge-gold", color: "#b58328" };
      const natM = titApi.NATURES[tObj.nature] || { label: tObj.nature, icon: "", badgeClass: "badge-emerald" };
      const styM = titApi.STYLES[tObj.style] || { label: tObj.style, icon: "" };
      const owned = prof && titApi.hasActiveTitle(prof, tObj.id);
      return `
        <article class="feature-card" style="border-left-color:${tierM.color};">
          <div class="spell-card-head">
            <strong>#${tObj.num} ${esc(tObj.name)}</strong>
            <div class="inline-controls">
              <span class="badge ${tierM.badgeClass}">${esc(tierM.name)}</span>
              <span class="badge ${natM.badgeClass}">${esc(natM.label)}</span>
            </div>
          </div>
          <div class="muted-note" style="font-size:0.74rem;">${esc(styM.label)} • ${esc(tObj.summary)}</div>
          <p style="font-size:0.78rem;">${esc(tObj.effect)}</p>
          <div class="la-card-footer-split no-glossary">
            <div class="la-bar-left">
              ${prof
                ? (owned
                  ? `<button type="button" class="btn btn-wax btn-sm" data-gm-rev-tit="${esc(tObj.id)}">✕ Revogar</button>`
                  : `<button type="button" class="btn btn-emerald btn-sm" data-gm-grant-tit="${esc(tObj.id)}">Conceder a ${esc(prof.character.name)}</button>`)
                : `<span class="muted-note">Sem herói ativo</span>`}
            </div>
            <div class="la-bar-right">
              <button type="button" class="btn btn-gold btn-sm" data-gm-qr-tit="${esc(tObj.id)}">Enviar</button>
            </div>
          </div>
        </article>`;
    };

    bodyEl.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <strong>Biblioteca de Títulos</strong>
            <div class="muted-note" style="font-size:0.76rem;">${filtered.length} de ${titApi.COUNTS.total} títulos exibidos • Concessão direta ou envio online.</div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-gm-tit-reset" class="btn btn-ink btn-sm" title="Limpar filtros">↺ Filtros</button>
          </div>
        </div>

        <div class="la-gm-filter-stack">
          <div class="la-gm-tier-strip">
            ${titApi.TIER_ORDER.map((tk) => `<span class="badge ${titApi.TIERS[tk].badgeClass}">${titApi.TIERS[tk].name}: ${titApi.COUNTS.byTier[tk] || 0}</span>`).join("")}
          </div>

          <div class="la-gm-filter-search">
            <input type="text" id="gm-tit-q" name="gmTitleSearch" placeholder="Buscar por #número, nome ou efeito..." value="${esc(ui.titleQuery)}">
          </div>

          <div class="la-gm-filter-selects">
            <select id="gm-tit-tier" name="gmTitleTier" title="Patamar"><option value="all">Todos Patamares</option>${titApi.TIER_ORDER.map((k) => `<option value="${k}" ${ui.titleTier === k ? "selected" : ""}>${titApi.TIERS[k].name}</option>`).join("")}</select>
            <select id="gm-tit-nat" name="gmTitleNature" title="Natureza"><option value="all">Todas Naturezas</option>${Object.keys(titApi.NATURES).map((k) => `<option value="${k}" ${ui.titleNature === k ? "selected" : ""}>${titApi.NATURES[k].label}</option>`).join("")}</select>
            <select id="gm-tit-sty" name="gmTitleStyle" title="Estilo"><option value="all">Todos Estilos</option>${Object.keys(titApi.STYLES).map((k) => `<option value="${k}" ${ui.titleStyle === k ? "selected" : ""}>${titApi.STYLES[k].label}</option>`).join("")}</select>
            <select id="gm-tit-eff" name="gmTitleEffect" title="Efeito"><option value="all">Todos Efeitos</option>${Object.keys(titApi.EFFECT_TYPES).map((k) => `<option value="${k}" ${ui.titleEffect === k ? "selected" : ""}>${titApi.EFFECT_TYPES[k].label}</option>`).join("")}</select>
          </div>
        </div>
      </div>

      <div id="gm-titulos-grid" class="card-grid"></div>
    `;

    const gridEl = bodyEl.querySelector("#gm-titulos-grid");
    if (gridEl) {
      if (sr && typeof sr.createProgressiveRenderer === "function") {
        activeTitlesRenderer = sr.createProgressiveRenderer({
          items: filtered,
          container: gridEl,
          scrollRoot: null,
          batchSize: TITLES_BATCH_SIZE,
          emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhum Título corresponde aos filtros.</div>`,
          renderItemHtml: renderTitleCardHtml,
          onAfterChunk: (el) => {
            const sent = el.querySelector(":scope > button.full-width");
            if (sent) sent.style.gridColumn = "1 / -1";
            enhanceScope(el);
          }
        });
      } else {
        gridEl.innerHTML = filtered.length
          ? filtered.map(renderTitleCardHtml).join("")
          : `<div class="muted-note">Nenhum Título corresponde aos filtros.</div>`;
        enhanceScope(gridEl);
      }

      gridEl.onclick = (ev) => {
        const target = ev.target && ev.target.closest
          ? ev.target.closest("[data-gm-grant-tit], [data-gm-rev-tit], [data-gm-qr-tit]")
          : null;
        if (!target) return;

        if (target.hasAttribute("data-gm-grant-tit")) {
          const def = titApi.getById(target.dataset.gmGrantTit);
          if (!def || !prof) return;
          const res = titApi.grantTitle(def.id, { note: "Concedido no Hub do Mestre" }, prof);
          if (res.ok) {
            if (st && typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
            playSfx("unlock");
            if (sh) sh.renderHeaderAndChrome();
            toast(`Título <strong>${esc(def.name)}</strong> concedido a ${esc(prof.character.name)}!`);
            rootRender();
          }
          return;
        }

        if (target.hasAttribute("data-gm-rev-tit")) {
          const res = titApi.revokeTitle(target.dataset.gmRevTit, "Revogado no Hub do Mestre", prof);
          if (res.ok) {
            playSfx("click");
            if (sh) sh.renderHeaderAndChrome();
            toast(`Título <strong>${esc(res.title.name)}</strong> revogado.`);
            rootRender();
          }
          return;
        }

        if (target.hasAttribute("data-gm-qr-tit")) {
          emitTitleQr(target.dataset.gmQrTit);
        }
      };
    }

    bindSearchKeepFocus("#gm-tit-q", "titleQuery", rootRender);
    const bindSel = (id, key) => { const el = bodyEl.querySelector(id); if (el) el.onchange = (e) => { ui[key] = e.target.value; rootRender(); }; };
    bindSel("#gm-tit-tier", "titleTier");
    bindSel("#gm-tit-nat", "titleNature");
    bindSel("#gm-tit-sty", "titleStyle");
    bindSel("#gm-tit-eff", "titleEffect");

    const bTitReset = bodyEl.querySelector("#btn-gm-tit-reset");
    if (bTitReset) {
      bTitReset.onclick = () => {
        ui.titleQuery = "";
        ui.titleTier = "all";
        ui.titleNature = "all";
        ui.titleStyle = "all";
        ui.titleEffect = "all";
        playSfx("click");
        rootRender();
      };
    }
  }

  function renderCampanhaTab(prof, bodyEl, rootRender) {
    const st = getStore();
    const sh = getShell();
    const inv = getInvApi();
    const timeApi = getTime();
    const verShort = sh && typeof sh.getVersionShort === "function" ? sh.getVersionShort() : "v7.2";
    const xpProg = (prof && typeof st.getXpProgress === "function") ? (st.getXpProgress(prof) || null) : null;
    const curDay = timeApi && typeof timeApi.getCurrentDay === "function"
      ? timeApi.getCurrentDay()
      : Math.max(1, parseInt((st && st.getCampaign && st.getCampaign().time && st.getCampaign().time.day) || 1, 10));

    const heroLvl = prof
      ? (Number(xpProg && (xpProg.level != null ? xpProg.level : xpProg.currentLevel)) ||
        (typeof st.getProfileTotalLevel === "function" ? st.getProfileTotalLevel(prof) : 1))
      : 1;
    const heroXp = prof
      ? (Math.max(0, Number(
          (xpProg && (xpProg.xp != null ? xpProg.xp : (xpProg.currentXp != null ? xpProg.currentXp : xpProg.totalXp))) ??
          (prof.character && prof.character.xp) ?? 0
        ) || 0))
      : 0;
    const heroCanAsc = Boolean(xpProg && (xpProg.canLevelUp || xpProg.readyToLevelUp || Number(xpProg.pendingLevels) > 0));
    const hbItemsCount = st && typeof st.getHomebrewItems === "function" ? st.getHomebrewItems().length : 0;
    const encCount = st && typeof st.getSavedEncounters === "function" ? st.getSavedEncounters().length : 0;

    bodyEl.innerHTML = `
      <div class="two-col-layout no-glossary">
        <div class="feature-card" style="border-left-color:var(--gold);">
          <h3 style="margin-bottom:0.45rem;">Regras da Campanha</h3>
          <div style="display:flex; flex-direction:column; gap:0.35rem; margin-bottom:0.6rem;">
            ${CAMPAIGN_OPTIONAL_RULES.map((r) => {
              const isEnabled = getRuleVal(r.key, r.defaultVal);
              const isChecked = r.invertToggle ? !isEnabled : isEnabled;
              return `
                <label class="check-pill" for="gm-rule-${esc(r.key)}" style="align-items:flex-start; justify-content:flex-start; padding:0.4rem 0.55rem; ${r.invertToggle && !isEnabled ? "border-color:var(--wax); background:rgba(143,29,36,0.08);" : ""}" title="${esc(r.desc)}">
                  <input type="checkbox" id="gm-rule-${esc(r.key)}" name="gmRule_${esc(r.key)}" data-gm-rule-key="${esc(r.key)}" data-gm-rule-inv="${r.invertToggle ? "1" : "0"}" ${isChecked ? "checked" : ""}>
                  <div style="flex:1;">
                    <div class="inline-controls wrap" style="justify-content:space-between; gap:0.35rem;">
                      <strong>${esc(r.label)}</strong>
                      <span class="badge ${isEnabled ? "badge-emerald" : "badge-ink"}">${isEnabled ? (r.invertToggle ? "ATIVO (Padrão)" : "Ativa") : "Desativada"}</span>
                    </div>
                    <div class="muted-note" style="font-size:0.74rem; font-weight:400;">${esc(r.desc)}</div>
                  </div>
                </label>`;
            }).join("")}
          </div>

          <div class="la-card-footer-split">
            <div class="la-bar-left">
              <label for="gm-new-pin" class="inline-field">Novo PIN do Mestre:
                <input type="password" id="gm-new-pin" name="gmNewPinCode" placeholder="Ex.: 4321" style="width:110px;">
              </label>
            </div>
            <div class="la-bar-right">
              <button type="button" id="btn-gm-save-pin" class="btn btn-gold btn-sm">Atualizar PIN</button>
            </div>
          </div>

          <div class="la-card-footer-split">
            <div class="la-bar-left"><span class="muted-note" style="font-size:0.75rem;">Atalhos do Mestre</span></div>
            <div class="la-bar-right">
              <button type="button" id="btn-gm-goto-oficina" class="btn btn-gold btn-sm">Oficina</button>
              <button type="button" id="btn-gm-open-crits" class="btn btn-wax btn-sm">Críticos Brutais</button>
              <button type="button" id="btn-gm-goto-qr" class="btn btn-arcane btn-sm">Mesa ao Vivo</button>
            </div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.65rem;">
          <div class="feature-card" style="border-left-color:var(--emerald);">
            <h3 style="margin-bottom:0.4rem;">Ações Rápidas no Herói Ativo</h3>
            ${prof ? `
              <div class="tag-list" style="margin-bottom:0.5rem;">
                <span class="badge badge-gold">${esc(prof.character.name)}</span>
                <span class="badge badge-steel">Nv. ${heroLvl} • ${heroXp.toLocaleString("pt-BR")} XP</span>
                ${heroCanAsc ? `<span class="badge badge-emerald">Ascensão Pendente!</span>` : ""}
              </div>

              <div class="la-split-bar" style="margin-bottom:0.45rem;">
                <div class="la-bar-left">
                  <label for="gm-xp-amt" class="inline-field">XP:<input type="number" id="gm-xp-amt" name="gmGrantXp" value="300" min="1" style="width:86px;"></label>
                </div>
                <div class="la-bar-right">
                  <button type="button" id="btn-gm-give-xp" class="btn btn-emerald btn-sm">+ Somar XP</button>
                  <button type="button" id="btn-gm-give-milestone" class="btn btn-arcane btn-sm">+1 Marco</button>
                </div>
              </div>

              <div class="la-split-bar" style="margin-bottom:0.55rem;">
                <div class="la-bar-left">
                  <label for="gm-po-amt" class="inline-field">PO:<input type="number" id="gm-po-amt" name="gmGrantPo" value="100" min="1" style="width:86px;"></label>
                </div>
                <div class="la-bar-right">
                  <button type="button" id="btn-gm-give-po" class="btn btn-gold btn-sm">+ Conceder PO</button>
                  <button type="button" id="btn-gm-insp-give" class="btn btn-gold btn-sm">Dar Inspiração</button>
                </div>
              </div>

              <div class="la-card-footer-split">
                <div class="la-bar-left">
                  <button type="button" id="btn-gm-short-rest" class="btn btn-emerald btn-sm">Descanso Curto</button>
                  <button type="button" id="btn-gm-long-rest" class="btn btn-gold btn-sm">Descanso Longo</button>
                </div>
                <div class="la-bar-right">
                  <button type="button" id="btn-gm-heal-full" class="btn btn-emerald btn-sm">Curar 100% PV</button>
                  <button type="button" id="btn-gm-recalc-bloom" class="btn btn-ink btn-sm">Reavaliar Desabrochar</button>
                </div>
              </div>` : `<p class="muted-note">Nenhum personagem selecionado no Capítulo 0.</p>`}
          </div>

          <div class="feature-card" style="border-left-color:var(--steel);">
            <div class="la-split-bar" style="margin-bottom:0.35rem;">
              <div class="la-bar-left">
                <strong>Contador da Crônica: Dia ${curDay}</strong>
              </div>
              <div class="la-bar-right">
                <button type="button" id="btn-gm-day-sub" class="btn btn-ink btn-sm" ${curDay <= 1 ? "disabled" : ""}>−1 Dia</button>
                <button type="button" id="btn-gm-day-add" class="btn btn-gold btn-sm">+1 Dia</button>
              </div>
            </div>
            <p class="muted-note" style="font-size:0.75rem; margin:0;">Usado para datar marcos na linha do tempo da Crônica e registros de descanso.</p>
          </div>

          <div class="feature-card" style="border-left-color:var(--arcane);">
            <h4 style="margin-bottom:0.35rem;">Acervo Salvo da Campanha (${esc(verShort)} • Incluído no Backup .json)</h4>
            <div class="tag-list">
              <span class="badge badge-wax">Criaturas Homebrew: ${getCustomCreatures().length}</span>
              <span class="badge badge-emerald">Itens Homebrew: ${hbItemsCount}</span>
              <span class="badge badge-steel">Encontros Salvos: ${encCount}</span>
              <span class="badge badge-gold">Lojas Salvas: ${getSavedStores().length}</span>
              <span class="badge badge-arcane">Dungeons Salvas: ${getSavedDungeons().length}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    bodyEl.querySelectorAll("[data-gm-rule-key]").forEach((chk) => {
      chk.onchange = () => {
        const isInv = chk.dataset.gmRuleInv === "1";
        const nextEnabled = isInv ? !chk.checked : chk.checked;
        setRuleVal(chk.dataset.gmRuleKey, nextEnabled);
        playSfx("click");
        if (sh) sh.renderHeaderAndChrome();
        toast(`Regra <strong>${esc(chk.dataset.gmRuleKey)}</strong> ${nextEnabled ? (isInv ? "ATIVA (padrão)" : "ATIVADA") : "DESATIVADA na mesa"}.`);
        rootRender();
      };
    });

    bodyEl.querySelector("#btn-gm-save-pin").onclick = () => {
      const val = bodyEl.querySelector("#gm-new-pin").value.trim();
      if (val.length < 3) { toast("Use um PIN com pelo menos 3 caracteres."); return; }
      if (typeof st.setGmPin === "function") st.setGmPin(val);
      bodyEl.querySelector("#gm-new-pin").value = "";
      playSfx("unlock");
      toast("PIN do Mestre atualizado com sucesso!");
    };

    bodyEl.querySelector("#btn-gm-goto-oficina").onclick = () => { ui.activeTab = "oficina"; playSfx("click"); rootRender(); };
    bodyEl.querySelector("#btn-gm-open-crits").onclick = () => openBrutalCritTables("cortante", "Escudo do Mestre");
    bodyEl.querySelector("#btn-gm-goto-qr").onclick = () => { ui.activeTab = "mesa_vivo"; playSfx("click"); rootRender(); };

    const adjustDay = (delta) => {
      const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
      if (!camp) return;
      if (!camp.time) camp.time = { day: 1 };
      camp.time.day = Math.max(1, (parseInt(camp.time.day, 10) || 1) + delta);
      st.save("mestre:day-adjusted");
      playSfx("click");
      rootRender();
    };
    bodyEl.querySelector("#btn-gm-day-sub").onclick = () => adjustDay(-1);
    bodyEl.querySelector("#btn-gm-day-add").onclick = () => adjustDay(1);

    if (prof) {
      bodyEl.querySelector("#btn-gm-give-xp").onclick = () => {
        const amt = Math.max(1, parseInt(bodyEl.querySelector("#gm-xp-amt").value, 10) || 100);
        if (typeof st.addXp === "function") {
          const r = st.addXp(amt, "Concedido no Hub do Mestre", prof);
          playSfx(r && r.progress && (r.progress.canLevelUp || r.progress.readyToLevelUp) ? "ascension" : "xp_gain");
        }
        if (sh) sh.renderHeaderAndChrome();
        toast(`<strong>+${amt} XP</strong> concedidos a ${esc(prof.character.name)}!`);
        rootRender();
      };
      bodyEl.querySelector("#btn-gm-give-milestone").onclick = () => {
        if (typeof st.grantMilestoneLevel === "function") st.grantMilestoneLevel(1, "Marco de Nível (Hub do Mestre)", prof);
        playSfx("ascension");
        if (sh) sh.renderHeaderAndChrome();
        toast(`<strong>+1 Marco de Nível</strong> concedido a ${esc(prof.character.name)}!`);
        rootRender();
      };
      bodyEl.querySelector("#btn-gm-give-po").onclick = () => {
        const amt = Math.max(1, parseInt(bodyEl.querySelector("#gm-po-amt").value, 10) || 50);
        if (inv && typeof inv.addCurrency === "function") inv.addCurrency({ po: amt }, prof);
        else if (st && typeof st.addMoney === "function") st.addMoney(amt, "po", { profile: prof, reason: "mestre:grant-po" });
        playSfx("coin");
        if (sh) sh.renderHeaderAndChrome();
        toast(`<strong>+${amt} PO</strong> entregues a ${esc(prof.character.name)}!`);
      };
      bodyEl.querySelector("#btn-gm-short-rest").onclick = () => {
        if (sh && typeof sh.openShortRestModal === "function") sh.openShortRestModal(prof);
      };
      bodyEl.querySelector("#btn-gm-long-rest").onclick = () => {
        if (sh && typeof sh.openLongRestModal === "function") sh.openLongRestModal(prof);
      };
      bodyEl.querySelector("#btn-gm-heal-full").onclick = () => {
        const ch = prof.character;
        const maxHp = Math.max(1, Number(ch.hpMax != null ? ch.hpMax : (ch.vitals && ch.vitals.hpMax)) || 10);
        ch.hpMax = maxHp; ch.hpCurrent = maxHp; ch.exhaustion = 0; ch.conditions = []; ch.humanoidConditions = [];
        if (!ch.vitals) ch.vitals = {};
        ch.vitals.hpMax = maxHp; ch.vitals.hpCurrent = maxHp; ch.vitals.exhaustion = 0; ch.vitals.conditions = [];
        if (typeof st.syncCharacterCompatibility === "function") st.syncCharacterCompatibility(prof);
        st.save("mestre:heal-full");
        if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "mestre:heal-full");
        playSfx("heal");
        if (sh) sh.renderHeaderAndChrome();
        toast(`<strong>${esc(ch.name)}</strong> restaurado (100% PV e condições limpas)!`);
      };
      bodyEl.querySelector("#btn-gm-insp-give").onclick = () => {
        prof.character.inspiration = true;
        if (!prof.character.vitals) prof.character.vitals = {};
        prof.character.vitals.heroicInspiration = true;
        st.save("mestre:give-insp");
        playSfx("unlock");
        if (sh) sh.renderHeaderAndChrome();
        toast(`Inspiração Heroica concedida a ${esc(prof.character.name)}!`);
      };
      bodyEl.querySelector("#btn-gm-recalc-bloom").onclick = () => {
        if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
        playSfx("unlock");
        if (sh) sh.renderHeaderAndChrome();
        toast("Desabrochar Progressivo reavaliado.");
      };
    }
  }

  function renderEmissorQrTab(prof, bodyEl, rootRender) {
    const qr = getQrApi();
    const matApi = getMats();
    const venApi = getVenenos();
    const poisonsList = (venApi && Array.isArray(venApi.LIST)) ? venApi.LIST : [];
    const exoticMats = (matApi && Array.isArray(matApi.LIST))
      ? matApi.LIST.filter((m) => !["D", "C"].includes(m.tier))
      : [];

    const qrModes = [
      { id: "xpml",   label: "XP / Marco" },
      { id: "loot",   label: "Tesouro" },
      { id: "note",   label: "Carta / Pista" },
      { id: "cont",   label: "Contrato" },
      { id: "unlk",   label: "Desbloqueio" },
      { id: "poison", label: "Fórmula de Veneno" }
    ];

    let formHtml = "";
    if (ui.qrSubMode === "xpml") {
      formHtml = `
        <div class="feature-card" style="border-left-color:var(--gold);">
          <h4>Emitir XP e/ou Marco de Nível</h4>
          <div class="field-pair" style="margin-top:0.35rem;">
            <label for="qr-xp-val">Experiência (+XP)<input type="number" id="qr-xp-val" min="0" value="450"></label>
            <label for="qr-ml-val">Marcos de Nível (+Marco)<input type="number" id="qr-ml-val" min="0" max="5" value="0"></label>
          </div>
          <label for="qr-xp-reason" class="mini-label" style="display:block; margin-top:0.45rem;">Motivo / Feito da Sessão
            <input type="text" id="qr-xp-reason" placeholder="Ex.: Vitória na Cripta do Alvorecer" style="width:100%; margin-top:0.2rem;">
          </label>
          <div style="text-align:right; margin-top:0.65rem;">
            <button type="button" id="btn-qr-emit-xpml" class="btn btn-gold">Gerar QR de XP / Marco</button>
          </div>
        </div>`;
    } else if (ui.qrSubMode === "loot") {
      formHtml = `
        <div class="feature-card" style="border-left-color:var(--emerald);">
          <h4>Emitir Tesouro, Moedas ou Item</h4>
          <div class="field-pair" style="grid-template-columns: repeat(auto-fit, minmax(82px, 1fr)); margin-top:0.4rem;">
            <label for="qr-lt-pl">PL<input type="number" id="qr-lt-pl" min="0" value="0"></label>
            <label for="qr-lt-po">PO<input type="number" id="qr-lt-po" min="0" value="50"></label>
            <label for="qr-lt-pe">PE<input type="number" id="qr-lt-pe" min="0" value="0"></label>
            <label for="qr-lt-pp">PP<input type="number" id="qr-lt-pp" min="0" value="0"></label>
            <label for="qr-lt-pc">PC<input type="number" id="qr-lt-pc" min="0" value="0"></label>
          </div>
          <div class="field-pair" style="margin-top:0.5rem;">
            <label for="qr-lt-item">Item Opcional (Nome)<input type="text" id="qr-lt-item" placeholder="Ex.: Poção de Cura Maior"></label>
            <div class="inline-controls">
              <label for="qr-lt-qty" class="mini-label">Qtd.<input type="number" id="qr-lt-qty" min="1" value="1" style="width:64px;"></label>
              <label for="qr-lt-val" class="mini-label">Valor (po)<input type="number" id="qr-lt-val" min="0" value="50" style="width:82px;"></label>
            </div>
          </div>
          <label for="qr-lt-desc" class="mini-label" style="display:block; margin-top:0.45rem;">Descrição / Origem
            <input type="text" id="qr-lt-desc" placeholder="Efeito, notas ou local do achado..." style="width:100%; margin-top:0.2rem;">
          </label>
          <div style="text-align:right; margin-top:0.65rem;">
            <button type="button" id="btn-qr-emit-loot" class="btn btn-emerald">Gerar QR de Tesouro</button>
          </div>
        </div>`;
    } else if (ui.qrSubMode === "note") {
      formHtml = `
        <div class="feature-card" style="border-left-color:var(--steel);">
          <h4>Emitir Carta, Pergaminho ou Pista</h4>
          <div class="field-pair" style="margin-top:0.35rem;">
            <label for="qr-nt-title">Título *<input type="text" id="qr-nt-title" placeholder="Ex.: Carta Selada da Guilda"></label>
            <label for="qr-nt-author">Remetente<input type="text" id="qr-nt-author" placeholder="Ex.: Informante Desconhecido"></label>
          </div>
          <label for="qr-nt-body" class="mini-label" style="display:block; margin-top:0.45rem;">Texto da Carta *
            <textarea id="qr-nt-body" rows="4" style="width:100%; margin-top:0.2rem;"></textarea>
          </label>
          <div style="text-align:right; margin-top:0.65rem;">
            <button type="button" id="btn-qr-emit-note" class="btn btn-gold">Gerar QR de Carta</button>
          </div>
        </div>`;
    } else if (ui.qrSubMode === "cont") {
      formHtml = `
        <div class="feature-card" style="border-left-color:var(--wax);">
          <h4>Emitir Contrato / Missão</h4>
          <div class="field-pair" style="margin-top:0.35rem;">
            <label for="qr-ct-title">Título do Contrato *<input type="text" id="qr-ct-title" placeholder="Ex.: Caça ao Grifo da Serra"></label>
            <label for="qr-ct-reward">Recompensa<input type="text" id="qr-ct-reward" placeholder="Ex.: 250 PO + 1 Orbe Incomum"></label>
          </div>
          <label for="qr-ct-body" class="mini-label" style="display:block; margin-top:0.45rem;">Detalhes &amp; Condições
            <textarea id="qr-ct-body" rows="3" style="width:100%; margin-top:0.2rem;"></textarea>
          </label>
          <div style="text-align:right; margin-top:0.65rem;">
            <button type="button" id="btn-qr-emit-cont" class="btn btn-wax">Gerar QR de Contrato</button>
          </div>
        </div>`;
    } else if (ui.qrSubMode === "unlk") {
      formHtml = `
        <div class="feature-card" style="border-left-color:var(--arcane);">
          <h4>Emitir Desbloqueio Narrativo</h4>
          <div class="field-pair">
            <label for="qr-ul-mat">Material Exótico (${exoticMats.length})
              <select id="qr-ul-mat">${exoticMats.map((m) => `<option value="${esc(m.id)}">[T${esc(m.tier)}] ${esc(m.name)} (${esc(m.family)})</option>`).join("")}</select>
            </label>
            <div style="display:flex; align-items:flex-end;">
              <button type="button" id="btn-qr-emit-unlk-mat" class="btn btn-arcane full-width">QR Desbloquear Material</button>
            </div>
          </div>
          <div class="field-pair" style="margin-top:0.65rem; padding-top:0.5rem; border-top:1px dashed var(--border);">
            <label for="qr-ul-codex">Capítulo do Códex
              <select id="qr-ul-codex">
                <option value="reliquias">Capítulo: Relíquias Evoluíveis</option>
                <option value="bancadas">Capítulo: As 9 Bancadas &amp; Venenos</option>
                <option value="titulos">Capítulo: Sistema de Títulos</option>
                <option value="combate">Capítulo: Combate Tático &amp; Críticos</option>
              </select>
            </label>
            <div style="display:flex; align-items:flex-end;">
              <button type="button" id="btn-qr-emit-unlk-cdx" class="btn btn-gold full-width">QR Desbloquear Capítulo</button>
            </div>
          </div>
        </div>`;
    } else {
      formHtml = `
        <div class="feature-card" style="border-left-color:var(--arcane);">
          <h4>Gerar Pergaminho QR de Fórmula de Veneno (${poisonsList.length})</h4>
          <div class="la-split-bar" style="margin-top:0.45rem;">
            <div class="la-bar-left" style="flex:1 1 240px;">
              <select id="gm-ven-qr-sel" style="width:100%;">
                ${poisonsList.map((v) => `<option value="${esc(v.id)}" ${ui.selectedPoisonQrId === v.id ? "selected" : ""}>${v.isIllegal ? "[ILEGAL] " : ""}${esc(v.name)} (CD ${v.craftDC})</option>`).join("")}
              </select>
            </div>
            <div class="la-bar-right">
              <button type="button" id="btn-gm-ven-qr" class="btn btn-arcane btn-sm">Gerar Pergaminho QR</button>
            </div>
          </div>
        </div>`;
    }

    bodyEl.innerHTML = `
      <div class="no-glossary">
        <div class="segmented wrap" style="margin-bottom:0.65rem;">
          ${qrModes.map((m) => `<button type="button" class="seg-btn ${ui.qrSubMode === m.id ? "active" : ""}" data-gm-qrm="${m.id}">${m.label}</button>`).join("")}
        </div>
        ${formHtml}
      </div>
    `;

    bodyEl.querySelectorAll("[data-gm-qrm]").forEach((b) => {
      b.onclick = () => { ui.qrSubMode = b.dataset.gmQrm; playSfx("click"); rootRender(); };
    });

    const btnXp = bodyEl.querySelector("#btn-qr-emit-xpml");
    if (btnXp) btnXp.onclick = () => {
      const xp = Math.max(0, parseInt(bodyEl.querySelector("#qr-xp-val").value, 10) || 0);
      const ml = Math.max(0, parseInt(bodyEl.querySelector("#qr-ml-val").value, 10) || 0);
      const reason = bodyEl.querySelector("#qr-xp-reason").value.trim() || "Recompensa da Sessão";
      if (xp <= 0 && ml <= 0) { toast("Informe XP ou Marco."); return; }
      const raw = (qr && typeof qr.buildXpMilestonePacket === "function")
        ? qr.buildXpMilestonePacket({ xp, milestones: ml, reason })
        : encodeGenericLa4("XPML", { xp, milestones: ml, reason });
      showEncodedQr("XPML", raw, `${xp ? `+${xp} XP` : ""}${xp && ml ? " & " : ""}${ml ? `+${ml} Marco(s)` : ""}`, reason);
    };

    const btnLoot = bodyEl.querySelector("#btn-qr-emit-loot");
    if (btnLoot) btnLoot.onclick = () => {
      const coins = {
        pl: Math.max(0, parseInt(bodyEl.querySelector("#qr-lt-pl").value, 10) || 0),
        po: Math.max(0, parseInt(bodyEl.querySelector("#qr-lt-po").value, 10) || 0),
        pe: Math.max(0, parseInt(bodyEl.querySelector("#qr-lt-pe").value, 10) || 0),
        pp: Math.max(0, parseInt(bodyEl.querySelector("#qr-lt-pp").value, 10) || 0),
        pc: Math.max(0, parseInt(bodyEl.querySelector("#qr-lt-pc").value, 10) || 0)
      };
      const hasCoins = Object.values(coins).some((v) => v > 0);
      const itemName = bodyEl.querySelector("#qr-lt-item").value.trim();
      const items = itemName ? [{
        name: itemName, category: "quest",
        qty: Math.max(1, parseInt(bodyEl.querySelector("#qr-lt-qty").value, 10) || 1),
        valuePo: Math.max(0, Number(bodyEl.querySelector("#qr-lt-val").value) || 0),
        weightKg: 0.5, desc: bodyEl.querySelector("#qr-lt-desc").value.trim()
      }] : [];
      if (!hasCoins && !items.length) { toast("Informe moedas e/ou um item."); return; }
      emitLootQr({ coins: hasCoins ? coins : null, items, note: bodyEl.querySelector("#qr-lt-desc").value.trim() || "Tesouro da Aventura" });
    };

    const btnNote = bodyEl.querySelector("#btn-qr-emit-note");
    if (btnNote) btnNote.onclick = () => {
      const title = bodyEl.querySelector("#qr-nt-title").value.trim();
      const author = bodyEl.querySelector("#qr-nt-author").value.trim() || "Mestre";
      const text = bodyEl.querySelector("#qr-nt-body").value.trim();
      if (!title && !text) { toast("Escreva um título ou texto."); return; }
      const raw = (qr && typeof qr.buildNotePacket === "function")
        ? qr.buildNotePacket({ title: title || "Pergaminho", author, body: text })
        : encodeGenericLa4("NOTE", { title: title || "Pergaminho", author, body: text });
      showEncodedQr("NOTE", raw, `${title || "Carta"}`, `Remetente: ${author}`);
    };

    const btnCont = bodyEl.querySelector("#btn-qr-emit-cont");
    if (btnCont) btnCont.onclick = () => {
      const title = bodyEl.querySelector("#qr-ct-title").value.trim();
      const reward = bodyEl.querySelector("#qr-ct-reward").value.trim();
      const text = bodyEl.querySelector("#qr-ct-body").value.trim();
      if (!title) { toast("Informe o título do contrato."); return; }
      const raw = (qr && typeof qr.buildContractPacket === "function")
        ? qr.buildContractPacket({ title, reward, body: text })
        : encodeGenericLa4("CONT", { title, reward, body: text });
      showEncodedQr("CONT", raw, `Contrato: ${title}`, reward ? `Recompensa: ${reward}` : "Contrato oficial");
    };

    const btnUnlkMat = bodyEl.querySelector("#btn-qr-emit-unlk-mat");
    if (btnUnlkMat) btnUnlkMat.onclick = () => {
      const mid = bodyEl.querySelector("#qr-ul-mat").value;
      const mObj = exoticMats.find((x) => x.id === mid);
      if (mid) emitUnlockQr("material", mid, mObj ? `${mObj.name} (Tier ${mObj.tier})` : mid);
    };

    const btnUnlkCdx = bodyEl.querySelector("#btn-qr-emit-unlk-cdx");
    if (btnUnlkCdx) btnUnlkCdx.onclick = () => {
      const sel = bodyEl.querySelector("#qr-ul-codex");
      emitUnlockQr("codex", sel.value, sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : sel.value);
    };

    const vSel = bodyEl.querySelector("#gm-ven-qr-sel");
    if (vSel) vSel.onchange = (e) => { ui.selectedPoisonQrId = e.target.value; };
    const vBtn = bodyEl.querySelector("#btn-gm-ven-qr");
    if (vBtn && venApi) vBtn.onclick = () => {
      const payload = typeof venApi.buildFormulaQrPayload === "function"
        ? venApi.buildFormulaQrPayload(ui.selectedPoisonQrId)
        : { kind: "receita_veneno", poisonId: ui.selectedPoisonQrId, title: `Fórmula: ${ui.selectedPoisonQrId}` };
      if (payload) openQrPayloadModal(payload.title || "Pergaminho de Fórmula", payload, "UNLK");
    };
  }

  /* --------------------------------------------------------------------------
     6. FALLBACKS SEGUROS PARA AS ABAS MODULARES
     -------------------------------------------------------------------------- */
  function renderFallbackItensDmgTab(prof, bodyEl, rootRender) {
    const dmgApi = getDmgItems();
    const list = (dmgApi && (Array.isArray(dmgApi.LIST) ? dmgApi.LIST : (Array.isArray(dmgApi.ITEMS) ? dmgApi.ITEMS : []))) || [];
    const q = norm(ui.dmgQuery);

    const filtered = list.filter((it) => {
      if (ui.dmgRarity !== "all" && norm(it.rarity || it.raridade) !== norm(ui.dmgRarity)) return false;
      if (q && !norm(`${it.name || it.nome} ${it.enName || ""} ${it.effect || it.desc || ""} ${it.itemType || ""}`).includes(q)) return false;
      return true;
    });

    if (filtered.length && (!ui.selectedDmgId || !filtered.some((x) => x.id === ui.selectedDmgId))) {
      ui.selectedDmgId = filtered[0].id;
    }
    const sel = filtered.find((x) => x.id === ui.selectedDmgId) || null;

    const buildDetailHtml = (it) => {
      const name = it.name || it.nome || "Item Mágico";
      const rar = it.rarity || it.raridade || "Incomum";
      const rangeLbl = getRarityPriceRange(rar, Boolean(it.isConsumable));
      return `
        <div class="gm-stat-panel">
          <div class="box-header" style="margin-bottom:0.35rem;">
            <div>
              <h3>${esc(name)}</h3>
              ${it.enName ? `<div class="muted-note" style="font-size:0.77rem;"><em>${esc(it.enName)}</em></div>` : ""}
            </div>
            <div class="inline-controls">
              <span class="badge ${getRarityBadgeClass(rar)}">${esc(rar)}</span>
              <button type="button" class="btn btn-ink btn-sm" data-gm-exp-dmg="1" title="Expandir em janela ampla">⛶ Expandir</button>
            </div>
          </div>
          <div class="tag-list" style="margin-bottom:0.5rem;">
            <span class="tag-chip">${esc(it.itemType || "Item Mágico")}</span>
            <span class="badge badge-gold">Faixa: ${esc(rangeLbl)}</span>
            <span class="tag-chip">${Number(it.weightKg) || 0.5} kg</span>
            ${it.attunement ? `<span class="badge badge-arcane">${esc(it.attunementNote || "Requer Sintonização")}</span>` : ""}
            ${it.cursed ? `<span class="badge badge-wax">Amaldiçoado</span>` : ""}
          </div>
          <p style="font-size:0.86rem; line-height:1.5; margin:0 0 0.5rem;">${esc(it.effect || it.desc || "")}</p>
          ${it.surfaceDesc ? `
            <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.5rem;">
              <strong>Descrição Zero-Spoiler (antes de Identificar):</strong>
              <div style="font-size:0.8rem; margin-top:0.15rem;"><em>${esc(it.unidentifiedName || "")}</em> — ${esc(it.surfaceDesc)}</div>
            </div>` : ""}
          <div class="inline-controls wrap" style="justify-content:flex-end;">
            <button type="button" class="btn btn-ink btn-sm" data-gm-qr-dmg-sel="1">Enviar Online</button>
            ${prof ? `<button type="button" class="btn btn-gold btn-sm" data-gm-give-dmg-sel="1">Entregar a ${esc(prof.character.name)}</button>` : ""}
          </div>
        </div>`;
    };

    bodyEl.innerHTML = `
      <div class="gm-split-layout">
        <div class="gm-list-col">
          <div class="shelf-controls-row">
            <input type="text" id="gm-dmg-q" placeholder="Filtrar itens (${list.length})..." value="${esc(ui.dmgQuery)}">
            <select id="gm-dmg-rar">
              <option value="all">Raridades</option>
              ${["Comum", "Incomum", "Raro", "Muito Raro", "Lendário", "Artefato"].map((r) => `<option value="${r}" ${ui.dmgRarity === r ? "selected" : ""}>${r}</option>`).join("")}
            </select>
          </div>
          <div class="gm-list-scroll">
            ${filtered.map((it) => `
              <button type="button" class="gm-list-item ${sel && sel.id === it.id ? "active" : ""}" data-gm-dmg-pick="${esc(it.id)}">
                <span><strong>${esc(it.name || it.nome)}</strong><br><small class="muted-note">${esc(it.itemType || "")}</small></span>
                <span class="badge ${getRarityBadgeClass(it.rarity)}">${esc(it.rarity)}</span>
              </button>`).join("") || `<div class="muted-note">Nenhum item encontrado.</div>`}
          </div>
        </div>
        <div class="gm-detail-col">
          ${sel ? buildDetailHtml(sel) : `<div class="muted-note">Selecione um item à esquerda.</div>`}
        </div>
      </div>`;

    bindSearchKeepFocus("#gm-dmg-q", "dmgQuery", rootRender);
    const dr = bodyEl.querySelector("#gm-dmg-rar");
    if (dr) dr.onchange = (e) => { ui.dmgRarity = e.target.value; rootRender(); };
    bodyEl.querySelectorAll("[data-gm-dmg-pick]").forEach((b) => {
      b.onclick = () => { ui.selectedDmgId = b.dataset.gmDmgPick; playSfx("click"); rootRender(); };
    });

    if (sel) {
      const bindDetailActions = (scope) => {
        const bGive = scope.querySelector("[data-gm-give-dmg-sel]");
        if (bGive) bGive.onclick = () => deliverItemToActiveHero({
          name: sel.name, category: "quest", qty: 1, weightKg: sel.weightKg, valuePo: 0,
          desc: `[${sel.rarity}] ${sel.effect || sel.desc || ""}`
        }, prof);
        const bQr = scope.querySelector("[data-gm-qr-dmg-sel]");
        if (bQr) bQr.onclick = () => emitItemQr({
          name: sel.name, category: "quest", qty: 1, weightKg: sel.weightKg, valuePo: 0,
          desc: `[${sel.rarity}] ${sel.effect || sel.desc || ""}`, sourceLabel: `Item Mágico (${sel.rarity})`
        });
        const bExp = scope.querySelector("[data-gm-exp-dmg]");
        if (bExp) bExp.onclick = () => openExpandedModal(`${sel.name}`, buildDetailHtml(sel), (mBody) => {
          const innerExp = mBody.querySelector("[data-gm-exp-dmg]");
          if (innerExp) innerExp.remove();
          bindDetailActions(mBody);
        });
      };
      bindDetailActions(bodyEl);
    }
  }

  function renderFallbackBestiarioTab(prof, bodyEl, rootRender) {
    const monApi = getMonsters();
    if (!monApi) { bodyEl.innerHTML = `<div class="muted-note">Bestiário não carregado.</div>`; return; }

    const allMons = typeof monApi.getAll === "function" ? monApi.getAll(getCustomCreatures()) : [];
    const q = norm(ui.monQuery);
    const filtered = allMons.filter((m) => {
      if (ui.monCrFilter !== "all") {
        const crN = parseFloat(String(m.cr || "0").replace("1/8", "0.125").replace("1/4", "0.25").replace("1/2", "0.5")) || 0;
        if (ui.monCrFilter === "0_4" && crN > 4) return false;
        if (ui.monCrFilter === "5_10" && (crN < 5 || crN > 10)) return false;
        if (ui.monCrFilter === "11_16" && (crN < 11 || crN > 16)) return false;
        if (ui.monCrFilter === "17_30" && crN < 17) return false;
      }
      if (q && !norm(`${m.name} ${m.en || ""} ${m.type} ${m.cr} ${m.size}`).includes(q)) return false;
      return true;
    });

    if (filtered.length && (!ui.selectedMonId || !filtered.some((m) => m.id === ui.selectedMonId))) {
      ui.selectedMonId = filtered[0].id;
    }
    const sel = filtered.find((m) => m.id === ui.selectedMonId) || null;

    bodyEl.innerHTML = `
      <div class="gm-split-layout">
        <div class="gm-list-col">
          <div class="shelf-controls-row">
            <input type="text" id="gm-mon-q" placeholder="Filtrar Bestiário (${allMons.length})..." value="${esc(ui.monQuery)}">
            <select id="gm-mon-cr">
              <option value="all">NDs</option>
              <option value="0_4" ${ui.monCrFilter === "0_4" ? "selected" : ""}>ND 0–4</option>
              <option value="5_10" ${ui.monCrFilter === "5_10" ? "selected" : ""}>ND 5–10</option>
              <option value="11_16" ${ui.monCrFilter === "11_16" ? "selected" : ""}>ND 11–16</option>
              <option value="17_30" ${ui.monCrFilter === "17_30" ? "selected" : ""}>ND 17–30</option>
            </select>
          </div>
          <div class="gm-list-scroll">
            ${filtered.slice(0, 150).map((m) => `
              <button type="button" class="gm-list-item ${sel && sel.id === m.id ? "active" : ""}" data-gm-mon="${esc(m.id)}">
                <span><strong>${esc(m.name)}</strong><br><small class="muted-note">${esc(m.type)}</small></span>
                <span class="badge badge-wax">ND ${esc(m.cr)}</span>
              </button>`).join("")}
          </div>
        </div>
        <div class="gm-detail-col">
          ${sel ? `
            <div class="gm-stat-panel">
              <div class="box-header" style="margin-bottom:0.25rem;">
                <h3>${esc(sel.name)}</h3>
                <span class="badge badge-wax">ND ${esc(sel.cr)}</span>
              </div>
              <div class="tag-list" style="margin-bottom:0.4rem;">
                <span class="badge badge-steel">CA ${sel.ac}</span>
                <span class="badge badge-emerald">PV ${sel.hp}</span>
                <span class="badge badge-ink">${esc(sel.speed)}</span>
                <span class="tag-chip">${esc(sel.size)} • ${esc(sel.type)}</span>
              </div>
              ${(sel.traits || []).map((tr) => `<div style="font-size:0.8rem; margin-top:0.15rem;"><strong>${esc(tr.name)}:</strong> ${esc(tr.desc)}</div>`).join("")}
              ${(sel.actions || []).map((a) => `<div style="font-size:0.8rem; margin-top:0.2rem;"><strong>${esc(a.name)}:</strong> ${esc(a.desc)}</div>`).join("")}
              <div class="inline-controls wrap" style="margin-top:0.5rem; justify-content:flex-end;">
                <button type="button" id="btn-gm-mon-qr-comp" class="btn btn-gold btn-sm">Conceder Companheiro (QR)</button>
              </div>
            </div>` : ""}
        </div>
      </div>`;

    bindSearchKeepFocus("#gm-mon-q", "monQuery", rootRender);
    const mc = bodyEl.querySelector("#gm-mon-cr");
    if (mc) mc.onchange = (e) => { ui.monCrFilter = e.target.value; rootRender(); };
    bodyEl.querySelectorAll("[data-gm-mon]").forEach((b) => {
      b.onclick = () => { ui.selectedMonId = b.dataset.gmMon; playSfx("click"); rootRender(); };
    });
    const btnQrComp = bodyEl.querySelector("#btn-gm-mon-qr-comp");
    if (btnQrComp && sel) btnQrComp.onclick = () => emitUnlockQr("companion", sel.id, sel.name);
  }

  function renderPendingLoteBox(title, info, bodyEl) {
    bodyEl.innerHTML = `
      <div class="feature-card" style="border-left-color:var(--gold); text-align:center; padding:1.2rem;">
        <h3>${esc(title)}</h3>
        <p class="muted-note" style="margin-top:0.35rem;">${esc(info)}</p>
      </div>`;
  }

  /* --------------------------------------------------------------------------
     7. REGISTRO DE MÓDULOS EXTERNOS & RENDER PRINCIPAL DO HUB v7.2
     -------------------------------------------------------------------------- */
  function registerTabModule(tabId, modObj) {
    if (!tabId || !modObj) return;
    externalModules[String(tabId).trim().toLowerCase()] = modObj;
  }

  function resolveTabModule(tabId) {
    if (externalModules[tabId]) return externalModules[tabId];
    if (tabId === "bestiario" && global.LIVRO_ALMA_MESTRE_BESTIARIO) return global.LIVRO_ALMA_MESTRE_BESTIARIO;
    if (tabId === "itens"     && global.LIVRO_ALMA_MESTRE_ITENS)     return global.LIVRO_ALMA_MESTRE_ITENS;
    if (tabId === "oficina"   && global.LIVRO_ALMA_MESTRE_OFICINA)   return global.LIVRO_ALMA_MESTRE_OFICINA;
    if (tabId === "regras"    && global.LIVRO_ALMA_MESTRE_REGRAS)    return global.LIVRO_ALMA_MESTRE_REGRAS;
    if (tabId === "geradores" && global.LIVRO_ALMA_MESTRE_GERADORES) return global.LIVRO_ALMA_MESTRE_GERADORES;
    return null;
  }

  function switchTab(tabId, opts) {
    ui.activeTab = tabId || "bestiario";
    const mod = resolveTabModule(ui.activeTab);
    if (mod && opts && typeof mod.applyFocus === "function") {
      mod.applyFocus(opts);
    }
    render();
  }

  function render(profOverride) {
    injectMasterStyles();
    ensureDefaultActiveRules();
    destroyTitlesProgressive();

    const root = global.document.getElementById("mestre-root");
    const st = getStore();
    const sh = getShell();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!root) return;

    if (!isGm()) {
      root.innerHTML = `
        <div class="no-glossary" style="text-align:center; padding:1.5rem;">
          <h2 style="display:inline-flex; align-items:center; gap:0.4rem;">${ico("lock", 20)} Escudo do Mestre</h2>
          <p class="muted-note">Protege o Bestiário, Compêndio de Itens, Oficina, Enciclopédia de Regras, Geradores, Títulos e Mesa ao Vivo contra spoilers.</p>
          <button type="button" id="btn-gm-hub-unlock" class="btn btn-gold" style="margin-top:0.6rem;">${ico("crown", 15)} Desbloquear com PIN do Mestre</button>
        </div>`;
      root.querySelector("#btn-gm-hub-unlock").onclick = () => { if (sh) sh.openGmPinModal(); };
      return;
    }

    if (ui.activeTab === "emissor_qr") ui.activeTab = "mesa_vivo";
    if (ui.activeTab !== "mesa_vivo" && global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.stopLiveTableListener === "function") {
      global.LIVRO_ALMA_CLOUD.stopLiveTableListener();
    }

    const tabs = [
      { id: "mesa_vivo",  icon: "send",     label: "Mesa ao Vivo" },
      { id: "bestiario",  icon: "paw",      label: "Bestiário" },
      { id: "itens",      icon: "bag",      label: "Itens" },
      { id: "oficina",    icon: "anvil",    label: "Oficina" },
      { id: "homebrew",   icon: "quill",    label: "Homebrew" },
      { id: "regras",     icon: "codex",    label: "Regras" },
      { id: "geradores",  icon: "dice",     label: "Geradores" },
      { id: "titulos",    icon: "crown",    label: "Títulos" },
      { id: "campanha",   icon: "settings", label: "Mesa" }
    ];

    root.innerHTML = `
      <div class="la-split-bar no-glossary" style="margin-bottom:0.55rem;">
        <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.15rem;">
          <h2 style="display:inline-flex; align-items:center; gap:0.4rem; margin:0;">${ico("crown", 20)} Escudo do Mestre</h2>
          <p class="muted-note" style="margin:0;">Personagem Ativo: <strong>${prof ? esc(prof.character.name) : "Nenhum selecionado"}</strong></p>
        </div>
        <div class="la-bar-right">
          <button type="button" id="btn-gm-hub-sealed" class="btn btn-ink btn-sm" title="Redigir Carta Selada com Lacre de Cera e Tesouro">${ico("scroll", 13)} Carta Selada</button>
          <button type="button" id="btn-gm-hub-homebrew" class="btn btn-ink btn-sm" title="Abrir Oficina de Homebrew (Magias, Talentos, Itens, Subclasses)">${ico("quill", 13)} Homebrew</button>
          <button type="button" id="btn-gm-hub-omni" class="btn btn-gold btn-sm" title="Busca Global (Ctrl+K)">${ico("search", 13)} Busca Global</button>
          <button type="button" id="btn-gm-hub-dice" class="btn btn-emerald btn-sm" title="Central de Dados do Mestre (Alt+D)">${ico("dice", 13)} Dados</button>
          <button type="button" id="btn-gm-hub-crits" class="btn btn-ink btn-sm" title="Consultar Tabelas de Críticos Brutais">${ico("swords", 13)} Críticos</button>
          <button type="button" id="btn-gm-hub-lock" class="btn btn-wax btn-sm" title="Travar Hub do Mestre">${ico("lock", 13)} Travar</button>
        </div>
      </div>

      <div class="segmented wrap no-glossary" style="margin-bottom:0.65rem;">
        ${tabs.map((tb) => `<button type="button" class="seg-btn ${ui.activeTab === tb.id ? "active" : ""}" data-gm-tab="${tb.id}" style="display:inline-flex; align-items:center; gap:0.32rem;">${ico(tb.icon, 14)} <span>${tb.label}</span></button>`).join("")}
      </div>

      <div id="mestre-tab-body"></div>
    `;

    root.querySelectorAll("[data-gm-tab]").forEach((b) => {
      b.onclick = () => { ui.activeTab = b.dataset.gmTab; playSfx("click"); render(prof); };
    });

    const bSealed = root.querySelector("#btn-gm-hub-sealed");
    if (bSealed) {
      bSealed.onclick = () => {
        if (global.LIVRO_ALMA_SEALED && typeof global.LIVRO_ALMA_SEALED.openComposerModal === "function") {
          global.LIVRO_ALMA_SEALED.openComposerModal();
        }
      };
    }
    const bHb = root.querySelector("#btn-gm-hub-homebrew");
    if (bHb) {
      bHb.onclick = () => {
        ui.activeTab = "homebrew";
        playSfx("click");
        render(prof);
      };
    }
    root.querySelector("#btn-gm-hub-omni").onclick = () => {
      if (sh && typeof sh.openOmnibox === "function") sh.openOmnibox();
      else if (getSearch() && typeof getSearch().openOmnibox === "function") getSearch().openOmnibox();
    };
    root.querySelector("#btn-gm-hub-dice").onclick = () => {
      if (sh && typeof sh.openDiceDrawer === "function") sh.openDiceDrawer();
      else if (getDice() && typeof getDice().toggleDrawer === "function") getDice().toggleDrawer();
    };
    root.querySelector("#btn-gm-hub-crits").onclick = () => openBrutalCritTables("cortante", "Escudo do Mestre");
    root.querySelector("#btn-gm-hub-lock").onclick = () => {
      if (sh && typeof sh.quickLockGm === "function") sh.quickLockGm();
      else if (sh && typeof sh.openGmPinModal === "function") sh.openGmPinModal();
    };

    const bodyEl = root.querySelector("#mestre-tab-body");
    const redraw = () => render(prof);
    const mod = resolveTabModule(ui.activeTab);

    if (mod && typeof mod.render === "function") {
      mod.render({ prof, bodyEl, rootRender: redraw, hub: API });
      return;
    }

    if (ui.activeTab === "titulos")         renderTitulosTab(prof, bodyEl, redraw);
    else if (ui.activeTab === "homebrew") {
      if (global.LIVRO_ALMA_HOMEBREW && typeof global.LIVRO_ALMA_HOMEBREW.renderWorkshop === "function") {
        global.LIVRO_ALMA_HOMEBREW.renderWorkshop(bodyEl, { inModal: false });
      } else {
        renderPendingLoteBox("Oficina de Homebrew", "Módulo de Homebrew não carregado.", bodyEl);
      }
    }
    else if (ui.activeTab === "mesa_vivo" || ui.activeTab === "emissor_qr") {
      if (global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.renderGmLiveTableTab === "function") {
        global.LIVRO_ALMA_CLOUD.renderGmLiveTableTab(bodyEl);
      } else {
        renderPendingLoteBox("Mesa ao Vivo", "Motor online da Mesa não carregado.", bodyEl);
      }
    }
    else if (ui.activeTab === "campanha")   renderCampanhaTab(prof, bodyEl, redraw);
    else if (ui.activeTab === "itens")      renderFallbackItensDmgTab(prof, bodyEl, redraw);
    else if (ui.activeTab === "bestiario")  renderFallbackBestiarioTab(prof, bodyEl, redraw);
    else if (ui.activeTab === "oficina")    renderPendingLoteBox("Calculadora de Encomendas da Oficina", "Módulo da Oficina não carregado.", bodyEl);
    else if (ui.activeTab === "regras")     renderPendingLoteBox("Enciclopédia de Regras", "Módulo de Regras não carregado.", bodyEl);
    else if (ui.activeTab === "geradores")  renderPendingLoteBox("Geradores do Mestre", "Módulo de Geradores não carregado.", bodyEl);
  }

  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;
    ensureDefaultActiveRules();
    const st = getStore();
    if (st && typeof st.on === "function") {
      st.on("store:ready", ensureDefaultActiveRules);
      st.on("profile:switched", ensureDefaultActiveRules);
    }
  }

  const API = {
    init,
    render,
    switchTab,
    registerTabModule,
    openExpandedModal,
    openBrutalCritTables,
    sendMonsterToArena,
    ensureDefaultActiveRules,

    // Entrega & QR
    deliverItemToActiveHero,
    deliverLootBundleToActiveHero,
    emitItemQr,
    emitLootQr,
    emitUnlockQr,
    emitTitleQr,
    showEncodedQr,
    openQrPayloadModal,

    // Persistência (salva junto no Backup .json)
    getSavedStores,
    saveStore,
    deleteStore,
    getSavedDungeons,
    saveDungeon,
    deleteDungeon,
    getCustomCreatures,
    saveCustomCreature,
    deleteCustomCreature,

    // Helpers & CSPRNG sem viés
    getRarityPriceRange,
    getRarityBadgeClass,
    rollDie,
    randomInt,
    shuffle,
    pick,
    pickWeighted,
    pickNoRepeat,
    rollFormula,
    bindSearchKeepFocus,
    enhanceScope,
    ico,
    esc,
    norm,
    fmtPo,
    playSfx,
    toast,
    isGm
  };

  global.LIVRO_ALMA_MESTRE_HUB = API;
})(window);
