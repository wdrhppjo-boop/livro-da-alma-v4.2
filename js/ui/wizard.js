/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 4, ENTREGA 4.4: FORJA DE PERSONAGEM (7 PASSOS)
   Arquivo: js/ui/wizard.js
   Exportação Global: window.LIVRO_ALMA_WIZARD
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/art-engine.js (LIVRO_ALMA_ART — Miniaturas HiDPI em Cache)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/armas/titulos-escudos.js (GRIMORIO_DEFESAS)
     - data/oficina/registro-oficina.js (LIVRO_ALMA_OFICINA_DATA)
   Novidades v7.2:
     - Miniaturas procedurais estáticas do LIVRO_ALMA_ART no Passo 7 (Mochila
       Inicial & Loja Mundana 100%)
     - Remoção do rolador digital 4d6 no Passo 4 (substituído por entrada
       manual dos dados rolados fisicamente na mesa)
     - Buscas rápidas com preservação de foco para 40 Espécies e 50 Origens
     - Alinhamento total às 50 Origens, 50 Talentos de Origem, Suplementos de
       Detonação, munições de pólvora e Proficiência em Armas de Fogo
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;

  const STEPS = [
    { id: 1, title: "1. Identidade & Espécie" },
    { id: 2, title: "2. Classe" },
    { id: 3, title: "3. Origem & Bônus" },
    { id: 4, title: "4. Atributos" },
    { id: 5, title: "5. Perícias & Kits" },
    { id: 6, title: "6. Kit Inicial" },
    { id: 7, title: "7. Loja Inicial" }
  ];

  const ATTR_KEYS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
  const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];
  const POINT_BUY_COST = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };

  /* Ordem de prioridade recomendada de atributos para cada uma das 19 classes */
  const CLASS_ATTR_PRIORITY = {
    barbaro:     ["FOR", "CON", "DES", "SAB", "CAR", "INT"],
    bardo:       ["CAR", "DES", "CON", "SAB", "INT", "FOR"],
    bruxo:       ["CAR", "CON", "DES", "SAB", "INT", "FOR"],
    clerigo:     ["SAB", "CON", "FOR", "DES", "CAR", "INT"],
    druida:      ["SAB", "CON", "DES", "INT", "CAR", "FOR"],
    feiticeiro:  ["CAR", "CON", "DES", "SAB", "INT", "FOR"],
    guerreiro:   ["FOR", "CON", "DES", "SAB", "CAR", "INT"],
    ladino:      ["DES", "CON", "INT", "SAB", "CAR", "FOR"],
    mago:        ["INT", "CON", "DES", "SAB", "CAR", "FOR"],
    monge:       ["DES", "SAB", "CON", "FOR", "INT", "CAR"],
    paladino:    ["FOR", "CAR", "CON", "SAB", "DES", "INT"],
    patrulheiro: ["DES", "SAB", "CON", "FOR", "INT", "CAR"],
    artifice:    ["INT", "CON", "DES", "SAB", "CAR", "FOR"],
    martir:      ["CON", "CAR", "FOR", "SAB", "DES", "INT"],
    xama:        ["SAB", "CON", "DES", "CAR", "INT", "FOR"],
    shinobi:     ["DES", "SAB", "CON", "INT", "CAR", "FOR"],
    curandeiro:  ["SAB", "CON", "DES", "INT", "CAR", "FOR"],
    cozinheiro:  ["CON", "FOR", "DES", "SAB", "CAR", "INT"],
    lutador:     ["FOR", "CON", "DES", "SAB", "CAR", "INT"]
  };

  function getPriorityForClass(classId) {
    if (classId && CLASS_ATTR_PRIORITY[classId]) return CLASS_ATTR_PRIORITY[classId];
    const clsApi = global.LIVRO_ALMA_CLASSES || null;
    const cls = clsApi && typeof clsApi.getClassById === "function" ? clsApi.getClassById(classId) : null;
    const order = [];
    if (cls && Array.isArray(cls.primaryAttrs)) {
      cls.primaryAttrs.forEach((a) => { if (ATTR_KEYS.includes(a) && !order.includes(a)) order.push(a); });
    }
    if (cls && cls.spellAttr && ATTR_KEYS.includes(cls.spellAttr) && !order.includes(cls.spellAttr)) order.push(cls.spellAttr);
    ["CON", "DES", "SAB", "FOR", "CAR", "INT"].forEach((a) => { if (!order.includes(a)) order.push(a); });
    return order;
  }

  function buildSuggestedBaseAttrs(classId) {
    const order = getPriorityForClass(classId);
    const out = {};
    order.forEach((k, idx) => {
      out[k] = STANDARD_ARRAY[idx] != null ? STANDARD_ARRAY[idx] : 10;
    });
    return out;
  }

  function renderIcon(nameOrEmoji, size) {
    const ic = global.LIVRO_ALMA_ICONS;
    if (ic && typeof ic.fromEmoji === "function") return ic.fromEmoji(nameOrEmoji, { size: size || 15 });
    return "";
  }

  const ALIGNMENTS = [
    "Leal e Bom", "Neutro e Bom", "Caótico e Bom",
    "Leal e Neutro", "Neutro", "Caótico e Neutro",
    "Leal e Mau", "Neutro e Mau", "Caótico e Mau"
  ];

  const SPECIES_CAST_ATTR_IDS = new Set([
    "elfo", "gnomo", "tiefling", "aarakocra", "duergar", "eladrin", "fada",
    "firbolg", "genasi_agua", "genasi_ar", "genasi_fogo", "genasi_terra",
    "githyanki", "githzerai", "gnomo_das_profundezas", "kobold", "tritao", "yuan_ti"
  ]);

  let draft = null;

  function createFreshDraft() {
    const initialClassId = "guerreiro";
    return {
      step: 1,
      name: "",
      playerName: "",
      alignment: "Neutro e Bom",
      speciesId: "humano",
      speciesSearch: "",
      subraceId: "",
      speciesSize: "Médio",
      speciesCastAttr: "CAR",
      humanBonusFeatId: "alerta",
      classId: initialClassId,
      classLevel1Choices: {},
      backgroundId: "soldado",
      bgSearch: "",
      customOriginFeatId: "alerta",
      asiMode: "2_1",         // "2_1" | "1_1_1"
      asiPlus2: "FOR",
      asiPlus1: "CON",
      asiTriple: ["FOR", "DES", "CON"],
      asiManuallyEdited: false,
      attrMethod: "standard", // "standard" | "pointbuy" | "manual"
      baseAttrs: buildSuggestedBaseAttrs(initialClassId),
      attrsManuallyEdited: false,
      skillPicksByPool: {},
      toolPicksByPool: {},
      classEquipMode: "kit",  // "kit" | "wealth"
      classEquipChoices: {},
      bgEquipMode: "kit",     // "kit" | "wealth"

      // Passo 7: Loja Inicial
      shopSeedSignature: "",
      shopCopper: 0,
      shopBag: [],            // [{ uid, name, qty, unitCopper, weightKg, source, itemData }]
      shopGroupFilter: "ALL",
      shopSearch: ""
    };
  }

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy() { return global.LIVRO_ALMA_ECONOMY || null; }
  function getArt()     { return global.LIVRO_ALMA_ART || null; }
  function getShell()   { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getSpecies() { return global.LIVRO_ALMA_ESPECIES || null; }
  function getClasses() { return global.LIVRO_ALMA_CLASSES || null; }
  function getOrigins() { return global.LIVRO_ALMA_ORIGENS || null; }
  function getFeats()   { return global.LIVRO_ALMA_TALENTOS || null; }
  function getArmas()   { return global.GRIMORIO_ARMAS || null; }
  function getDefesas() { return global.GRIMORIO_DEFESAS || null; }
  function getOfic()    { return global.LIVRO_ALMA_OFICINA_DATA || global.GRIMORIO_REGRAS || null; }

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

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function fmtCopper(cp) {
    const econ = getEconomy();
    if (econ && typeof econ.formatCopperSmart === "function") return econ.formatCopperSmart(cp);
    const val = Math.max(0, Math.round(Number(cp) || 0));
    if (val === 0) return "0 pc";
    const po = Math.floor(val / 100);
    const rem1 = val % 100;
    const pp = Math.floor(rem1 / 10);
    const pc = rem1 % 10;
    const parts = [];
    if (po > 0) parts.push(`${po.toLocaleString("pt-BR")} po`);
    if (pp > 0) parts.push(`${pp} pp`);
    if (pc > 0) parts.push(`${pc} pc`);
    return parts.join(" e ");
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function renderItemThumb(itemObj, size) {
    const art = getArt();
    if (art && typeof art.renderThumbHtml === "function") {
      return art.renderThumbHtml(itemObj, { size: size || 38 });
    }
    return "";
  }

  function getOriginFeatsList() {
    const fApi = getFeats();
    if (!fApi) return [];
    if (typeof fApi.getByCategory === "function") return fApi.getByCategory("origem");
    if (Array.isArray(fApi.LIST)) return fApi.LIST.filter((f) => f && norm(f.category) === "origem");
    return [];
  }

  function getSpeciesSuboptions(sp) {
    if (!sp) return [];
    if (Array.isArray(sp.subraces) && sp.subraces.length) return sp.subraces;
    if (Array.isArray(sp.lineages) && sp.lineages.length) return sp.lineages;
    if (Array.isArray(sp.ancestries) && sp.ancestries.length) return sp.ancestries;
    return [];
  }

  function speciesUsesCastAttrChoice(sp) {
    if (!sp) return false;
    if (sp.castingAttrChoice || (sp.mechanics && sp.mechanics.castingAttrChoice)) return true;
    return SPECIES_CAST_ATTR_IDS.has(norm(sp.id));
  }

  /* --------------------------------------------------------------------------
     2. RESOLUÇÃO REAL DE ASI DA ORIGEM & ATRIBUTOS FINAIS
     -------------------------------------------------------------------------- */
  function getBgAllowedAttrs(bg) {
    if (!bg) return ["FOR", "DES", "CON"];
    if (Array.isArray(bg.attrs) && bg.attrs.length >= 3) return bg.attrs.slice();
    if (Array.isArray(bg.abilityOptions) && bg.abilityOptions.length >= 3) return bg.abilityOptions.slice();
    return ["FOR", "DES", "CON"];
  }

  function syncBackgroundAsiDefaults(bg) {
    if (!bg) return;
    const allowed = getBgAllowedAttrs(bg);
    const prio = getPriorityForClass(draft.classId);
    const sortedAllowed = allowed.slice().sort((a, b) => prio.indexOf(a) - prio.indexOf(b));

    if (!draft.asiManuallyEdited) {
      draft.asiPlus2 = sortedAllowed[0];
      draft.asiPlus1 = sortedAllowed[1] || sortedAllowed[0];
    } else {
      if (!allowed.includes(draft.asiPlus2)) draft.asiPlus2 = sortedAllowed[0];
      if (!allowed.includes(draft.asiPlus1) || draft.asiPlus1 === draft.asiPlus2) {
        draft.asiPlus1 = sortedAllowed.find((a) => a !== draft.asiPlus2) || sortedAllowed[1] || sortedAllowed[0];
      }
    }

    if (allowed.length === 3) {
      draft.asiTriple = allowed.slice();
    } else {
      const validTriple = (draft.asiTriple || []).filter((a, idx, arr) => allowed.includes(a) && arr.indexOf(a) === idx);
      while (validTriple.length < 3) {
        const next = sortedAllowed.find((a) => !validTriple.includes(a));
        if (!next) break;
        validTriple.push(next);
      }
      draft.asiTriple = validTriple.slice(0, 3);
    }
  }

  function computeOriginAsiMap() {
    const map = { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
    if (draft.asiMode === "1_1_1") {
      (draft.asiTriple || []).slice(0, 3).forEach((k) => {
        if (map[k] !== undefined) map[k] += 1;
      });
    } else {
      if (map[draft.asiPlus2] !== undefined) map[draft.asiPlus2] += 2;
      if (map[draft.asiPlus1] !== undefined && draft.asiPlus1 !== draft.asiPlus2) map[draft.asiPlus1] += 1;
    }
    return map;
  }

  function computeFinalAttrs() {
    const asi = computeOriginAsiMap();
    const out = {};
    ATTR_KEYS.forEach((k) => {
      out[k] = Math.min(20, (Number(draft.baseAttrs[k]) || 10) + (asi[k] || 0));
    });
    return out;
  }

  function computePointBuySpent() {
    return ATTR_KEYS.reduce((sum, k) => {
      const val = Math.max(8, Math.min(15, Number(draft.baseAttrs[k]) || 8));
      return sum + (POINT_BUY_COST[val] != null ? POINT_BUY_COST[val] : 0);
    }, 0);
  }

  function getClassLevel1ChoiceSteps(cls) {
    if (!cls || !Array.isArray(cls.progression)) return [];
    return cls.progression.filter((p) => p && Number(p.lvl) === 1 && p.choiceKey && Array.isArray(p.choices) && p.choices.length);
  }

  /* --------------------------------------------------------------------------
     3. CONSTRUÇÃO DO KIT INICIAL & PASSO 7: LOJA MUNDANA INICIAL (100% TABELA)
     -------------------------------------------------------------------------- */
  function resolveItemUnitCopper(rawIt) {
    if (!rawIt) return 0;
    if (Number(rawIt.valuePo) > 0) return Math.round(Number(rawIt.valuePo) * 100);
    if (Number(rawIt.costPo) > 0) return Math.round(Number(rawIt.costPo) * 100);

    const armApi = getArmas();
    const defApi = getDefesas();
    const origApi = getOrigins();
    const oficApi = getOfic();
    const econ = getEconomy();

    const refId = rawIt.weaponId || rawIt.armorId || rawIt.shieldId || rawIt.focusId;
    if (refId) {
      let def = null;
      if (defApi && typeof defApi.getById === "function") def = defApi.getById(refId);
      if (!def && armApi) {
        if (typeof armApi.resolveItem === "function") def = armApi.resolveItem(refId);
        else if (armApi.BY_ID && armApi.BY_ID[refId]) def = armApi.BY_ID[refId];
      }
      if (def && Number(def.costPo || def.pricePo) > 0) return Math.round(Number(def.costPo || def.pricePo) * 100);
    }

    if (rawIt.toolId || rawIt.instrumentId) {
      const tid = rawIt.toolId || rawIt.instrumentId;
      const tDef = origApi && origApi.getToolById ? origApi.getToolById(tid) : null;
      if (tDef && Number(tDef.costPo) > 0) return Math.round(Number(tDef.costPo) * 100);
      if (norm(tid) === "suplementos_detonacao") return 5000;
    }

    if (rawIt.subType === "ammo_firearm") return 30;
    if (rawIt.subType === "powder" || rawIt.powderId) return 100;

    if (rawIt.ammoTypeId && oficApi && Array.isArray(oficApi.AMMO_BASE_DB)) {
      const am = oficApi.AMMO_BASE_DB.find((a) => a.id === rawIt.ammoTypeId);
      if (am) return Math.max(1, Math.round((Number(am.costPo) * 100) / Math.max(1, Number(am.qty) || 20)));
    }

    const nm = norm(rawIt.name);
    if (nm.includes("detonac")) return 5000;

    if (econ && typeof econ.getMundaneShopCatalog === "function") {
      const cat = econ.getMundaneShopCatalog();
      const found = cat.find((c) => c && (norm(c.name) === nm || norm(c.name).startsWith(nm) || nm.includes(norm(c.name))));
      if (found) {
        const packQ = Math.max(1, Number(found.packQty) || 1);
        return Math.max(1, Math.round((Number(found.costPo) * 100) / packQ));
      }
    }

    if (nm.includes("traje fino")) return 1500;
    if (nm.includes("traje") || nm.includes("capa")) return 200;
    if (nm.includes("manto")) return 100;
    if (nm.includes("livro")) return 2500;
    if (nm.includes("barraca")) return 200;
    if (nm.includes("saco de dormir")) return 100;
    if (nm.includes("bolsa")) return 50;
    if (nm.includes("pa")) return 200;
    if (nm.includes("perfume")) return 500;
    return 100;
  }

  function findPickedOriginToolId(pack) {
    const bg = pack && pack.background;
    if (!bg) return null;
    if (pack && Array.isArray(pack.toolChoicePools)) {
      const bgPool = pack.toolChoicePools.find((p) => p && (norm(p.id).includes("bg") || norm(p.id).includes("orig") || norm(p.label).includes("origem")));
      if (bgPool && Array.isArray(draft.toolPicksByPool[bgPool.id]) && draft.toolPicksByPool[bgPool.id][0]) {
        return draft.toolPicksByPool[bgPool.id][0];
      }
    }
    return bg.tool || (Array.isArray(bg.toolProfsFixed) && bg.toolProfsFixed[0]) || null;
  }

  function buildRawStartingPackage() {
    const clsApi = getClasses();
    const origApi = getOrigins();
    const pack = clsApi && typeof clsApi.getStartingChoicesForCharacter === "function"
      ? clsApi.getStartingChoicesForCharacter(draft.speciesId, draft.classId, draft.backgroundId)
      : { classEquipment: { wealthOptionPo: 75, goldWithEquip: 10, fixedItems: [], choices: [] }, backgroundEquipment: { goldPo: 50, items: [] }, backgroundWealthPo: 50 };

    let goldPo = 0;
    const bag = [];
    let uidCounter = 1;

    const pushRawItem = (rawIt, sourceTag) => {
      if (!rawIt) return;
      let resolved = Object.assign({}, rawIt);

      if (resolved.fromChoice === "bg_tool") {
        const pickedId = findPickedOriginToolId(pack);
        const built = origApi && typeof origApi.createPhysicalToolItem === "function"
          ? origApi.createPhysicalToolItem(pickedId)
          : null;
        if (built) resolved = built;
        else return;
      } else if ((resolved.toolId || resolved.instrumentId) && origApi && typeof origApi.createPhysicalToolItem === "function") {
        const built = origApi.createPhysicalToolItem(resolved.toolId || resolved.instrumentId, {
          customName: resolved.name,
          qty: resolved.qty,
          weightKg: resolved.weightKg
        });
        if (built) resolved = built;
      }

      const qty = Math.max(1, parseInt(resolved.qty, 10) || 1);
      const unitCopper = resolveItemUnitCopper(resolved);
      resolved.valuePo = Math.round(unitCopper) / 100;

      bag.push({
        uid: `seed_${uidCounter++}`,
        name: resolved.name || "Item",
        qty,
        unitCopper,
        weightKg: Number(resolved.weightKg) || 0,
        source: sourceTag,
        itemData: resolved
      });
    };

    const eq = pack.classEquipment || {};
    if (draft.classEquipMode === "wealth") {
      goldPo += Number(eq.wealthOptionPo) || 75;
    } else {
      goldPo += Number(eq.goldWithEquip) || 0;
      (eq.fixedItems || []).forEach((it) => pushRawItem(it, "Classe"));
      (eq.choices || []).forEach((ch) => {
        const pickedId = draft.classEquipChoices[ch.id] || (ch.options && ch.options[0] && ch.options[0].id);
        const opt = (ch.options || []).find((o) => o.id === pickedId);
        if (opt) {
          if (opt.bonusGoldPo) goldPo += Number(opt.bonusGoldPo) || 0;
          (opt.items || []).forEach((it) => pushRawItem(it, "Classe"));
        }
      });
    }

    const bgEq = pack.backgroundEquipment || { goldPo: 50, items: [] };
    if (draft.bgEquipMode === "wealth") {
      goldPo += Number(pack.backgroundWealthPo) || 50;
    } else {
      goldPo += Number(bgEq.goldPo) || 0;
      (bgEq.items || []).forEach((it) => pushRawItem(it, "Origem"));
    }

    const signature = JSON.stringify({
      c: draft.classId,
      cm: draft.classEquipMode,
      cc: draft.classEquipChoices,
      b: draft.backgroundId,
      bm: draft.bgEquipMode,
      bt: findPickedOriginToolId(pack)
    });

    return { startCopper: Math.round(goldPo * 100), bag, signature, pack };
  }

  function ensureStep7ShopInitialized(forceReset) {
    const built = buildRawStartingPackage();
    if (forceReset || draft.shopSeedSignature !== built.signature) {
      draft.shopSeedSignature = built.signature;
      draft.shopCopper = built.startCopper;
      draft.shopBag = built.bag;
    }
    return built.pack;
  }

  /* --------------------------------------------------------------------------
     4. VALIDAÇÃO POR PASSO
     -------------------------------------------------------------------------- */
  function validateCurrentStep() {
    const clsApi = getClasses();
    const spApi = getSpecies();
    const origApi = getOrigins();

    if (draft.step === 1) {
      if (!draft.name.trim()) return { ok: false, reason: "Informe o nome do personagem para continuar." };
      const sp = spApi && spApi.getById ? spApi.getById(draft.speciesId) : null;
      if (!sp) return { ok: false, reason: "Selecione uma Espécie válida." };
      const subs = getSpeciesSuboptions(sp);
      if (subs.length && !draft.subraceId) return { ok: false, reason: `Escolha uma linhagem/variante de ${sp.name}.` };
      return { ok: true };
    }

    if (draft.step === 2) {
      const cls = clsApi && clsApi.getClassById ? clsApi.getClassById(draft.classId) : null;
      if (!cls) return { ok: false, reason: "Selecione uma Classe." };
      const lv1Steps = getClassLevel1ChoiceSteps(cls);
      for (let i = 0; i < lv1Steps.length; i++) {
        if (!draft.classLevel1Choices[lv1Steps[i].choiceKey]) {
          return { ok: false, reason: `Conclua a escolha de Nível 1: ${lv1Steps[i].name}.` };
        }
      }
      return { ok: true };
    }

    if (draft.step === 3) {
      const bg = origApi && origApi.getBackgroundById ? origApi.getBackgroundById(draft.backgroundId) : null;
      if (!bg) return { ok: false, reason: "Selecione uma Origem / Antecedente." };
      if (draft.asiMode === "2_1" && draft.asiPlus2 === draft.asiPlus1) {
        return { ok: false, reason: "Os bônus +2 e +1 da Origem devem ir em atributos diferentes." };
      }
      if (draft.asiMode === "1_1_1" && (!Array.isArray(draft.asiTriple) || draft.asiTriple.length !== 3)) {
        return { ok: false, reason: "Selecione exatamente 3 atributos distintos para receber +1 cada." };
      }
      return { ok: true };
    }

    if (draft.step === 4) {
      if (draft.attrMethod === "pointbuy") {
        const spent = computePointBuySpent();
        if (spent > 27) return { ok: false, reason: `Você gastou ${spent}/27 pontos na Compra de Pontos.` };
      }
      return { ok: true };
    }

    if (draft.step === 5 && clsApi && typeof clsApi.getStartingChoicesForCharacter === "function") {
      const pack = clsApi.getStartingChoicesForCharacter(draft.speciesId, draft.classId, draft.backgroundId);
      for (let i = 0; i < pack.skillPools.length; i++) {
        const pool = pack.skillPools[i];
        const picked = draft.skillPicksByPool[pool.id] || [];
        if (picked.length < pool.count) {
          return { ok: false, reason: `Selecione ${pool.count} perícia(s) em "${pool.label}" (${picked.length}/${pool.count}).` };
        }
      }
      for (let i = 0; i < pack.toolChoicePools.length; i++) {
        const pool = pack.toolChoicePools[i];
        const picked = draft.toolPicksByPool[pool.id] || [];
        if (picked.length < pool.count) {
          return { ok: false, reason: `Selecione ${pool.count} opção(ões) em "${pool.label}" (${picked.length}/${pool.count}).` };
        }
      }
      return { ok: true };
    }

    return { ok: true };
  }

  /* --------------------------------------------------------------------------
     5. RENDERIZAÇÃO DOS 7 PASSOS
     -------------------------------------------------------------------------- */
  function renderStep1(bodyEl) {
    const prevGrid = bodyEl.querySelector("#wiz-species-grid");
    const savedScrollTop = prevGrid ? prevGrid.scrollTop : 0;

    const spApi = getSpecies();
    const list = (spApi && Array.isArray(spApi.LIST)) ? spApi.LIST : [];
    const sp = (spApi && spApi.getById ? spApi.getById(draft.speciesId) : null) || list[0];
    if (sp) draft.speciesId = sp.id;
    const subs = getSpeciesSuboptions(sp);
    if (subs.length && !subs.some((s) => s.id === draft.subraceId)) draft.subraceId = subs[0].id;
    if (!subs.length) draft.subraceId = "";

    const originFeats = getOriginFeatsList();
    const isHuman = draft.speciesId === "humano";
    const sizeOpts = (sp && Array.isArray(sp.sizeOptions) && sp.sizeOptions.length)
      ? sp.sizeOptions
      : [sp ? (sp.size || "Médio") : "Médio"];
    if (!sizeOpts.includes(draft.speciesSize)) draft.speciesSize = sizeOpts[0];
    const showCastChoice = speciesUsesCastAttrChoice(sp);

    const qSp = norm(draft.speciesSearch);
    const filteredSp = list.filter((s) => !qSp || norm(`${s.name} ${s.summary || ""} ${(s.traits || []).map((t) => t.name).join(" ")}`).includes(qSp));

    bodyEl.innerHTML = `
      <div class="field-pair">
        <label for="wiz-char-name">Nome do Personagem *
          <input type="text" id="wiz-char-name" name="wizardCharName" value="${esc(draft.name)}" placeholder="Ex.: Samael Luciferius">
        </label>
        <label for="wiz-player-name">Nome do Jogador(a)
          <input type="text" id="wiz-player-name" name="wizardPlayerName" value="${esc(draft.playerName)}" placeholder="Opcional">
        </label>
      </div>
      <div class="field-pair" style="margin-top:0.5rem;">
        <label for="wiz-alignment">Tendência (Alinhamento)
          <select id="wiz-alignment" name="wizardAlignment">
            ${ALIGNMENTS.map((al) => `<option value="${al}" ${draft.alignment === al ? "selected" : ""}>${al}</option>`).join("")}
          </select>
        </label>
        <label for="wiz-size">Tamanho da Espécie
          <select id="wiz-size" name="wizardSize">
            ${sizeOpts.map((sz) => `<option value="${sz}" ${draft.speciesSize === sz ? "selected" : ""}>${sz}</option>`).join("")}
          </select>
        </label>
      </div>

      <div class="box-header" style="margin:0.8rem 0 0.4rem;">
        <h3>Escolha sua Espécie (${filteredSp.length}/${list.length})</h3>
        <div class="inline-controls wrap">
          ${sp ? `<span class="badge badge-wax">Selecionada: ${esc(sp.name)}</span>` : ""}
          <span class="badge badge-ink">Atributos vêm da Origem</span>
        </div>
      </div>
      <div class="field-pair" style="margin-bottom:0.45rem;">
        <label for="wiz-species-select">Seleção rápida de Espécie
          <select id="wiz-species-select" name="wizardSpeciesSelect">
            ${list.map((s) => `<option value="${esc(s.id)}" ${s.id === draft.speciesId ? "selected" : ""}>${esc(s.name)} (${s.speedMeters || s.speed || 9} m)</option>`).join("")}
          </select>
        </label>
        <label for="wiz-species-search">Filtrar cartões abaixo
          <input type="text" id="wiz-species-search" name="wizardSpeciesSearch" placeholder="Filtrar espécies por nome ou traço..." value="${esc(draft.speciesSearch)}">
        </label>
      </div>
      <div id="wiz-species-grid" class="card-grid no-glossary">
        ${filteredSp.map((s) => {
          const isSel = s.id === draft.speciesId;
          return `
          <button type="button" class="service-card ${isSel ? "selected" : ""}" data-wiz-species="${esc(s.id)}" aria-pressed="${isSel ? "true" : "false"}">
            <div class="service-card-head">
              <strong>${esc(s.name)}</strong>
              <div class="inline-controls" style="gap:0.22rem;">
                ${isSel ? `<span class="badge badge-wax">${renderIcon("check", 12)} Selecionada</span>` : ""}
                <span class="badge badge-ink">${s.speedMeters || s.speed || 9} m</span>
              </div>
            </div>
            <p style="font-size:0.78rem;">${esc(s.summary || (s.traits && s.traits[0] ? s.traits[0].name : ""))}</p>
          </button>`;
        }).join("") || `<div class="muted-note">Nenhuma espécie encontrada para esta busca.</div>`}
      </div>

      ${sp ? `
        <div class="parchment-box" style="margin-top:0.7rem;">
          <div class="box-header">
            <h4>Traços de ${esc(sp.name)}</h4>
            <div class="inline-controls wrap">
              <span class="badge badge-emerald">${sp.speedMeters || sp.speed || 9} m</span>
              ${sp.creatureType && sp.creatureType !== "Humanoide" ? `<span class="badge badge-arcane">${esc(sp.creatureType)}</span>` : ""}
            </div>
          </div>
          <div class="tag-list" style="margin-bottom:0.45rem;">
            ${(sp.traits || []).map((tr) => `<span class="tag-chip" title="${esc(tr.desc || "")}"><strong>${esc(tr.name)}</strong></span>`).join("")}
          </div>
          ${subs.length ? `
            <label for="wiz-subrace" class="mini-label">Linhagem / Variante / Opção de ${esc(sp.name)}:
              <select id="wiz-subrace" name="wizardSubrace" style="width:100%; margin-top:0.2rem;">
                ${subs.map((sb) => `<option value="${esc(sb.id)}" ${draft.subraceId === sb.id ? "selected" : ""}>${esc(sb.name)} — ${esc(sb.summary || sb.desc || "")}</option>`).join("")}
              </select>
            </label>` : ""}
          ${showCastChoice ? `
            <label for="wiz-sp-cast" class="mini-label" style="display:block; margin-top:0.45rem;">Atributo de Conjuração Racial (INT / SAB / CAR):
              <select id="wiz-sp-cast" name="wizardSpeciesCastAttr" style="width:100%; margin-top:0.2rem;">
                ${["INT", "SAB", "CAR"].map((a) => `<option value="${a}" ${draft.speciesCastAttr === a ? "selected" : ""}>${a}</option>`).join("")}
              </select>
            </label>` : ""}
          ${isHuman && originFeats.length ? `
            <label for="wiz-human-feat" class="mini-label" style="display:block; margin-top:0.5rem;">Versátil (Humano) — Talento de Origem Extra (${originFeats.length} opções):
              <select id="wiz-human-feat" name="wizardHumanBonusFeat" style="width:100%; margin-top:0.2rem;">
                ${originFeats.map((ft) => `<option value="${esc(ft.id)}" ${draft.humanBonusFeatId === ft.id ? "selected" : ""}>${esc(ft.name)} — ${esc(ft.summary || "")}</option>`).join("")}
              </select>
            </label>` : ""}
        </div>` : ""}
    `;

    const gridEl = bodyEl.querySelector("#wiz-species-grid");
    if (gridEl && savedScrollTop > 0) {
      gridEl.scrollTop = savedScrollTop;
    }

    const selectSpeciesById = (nextSpeciesId) => {
      if (!nextSpeciesId) return;
      draft.speciesId = nextSpeciesId;
      draft.subraceId = "";
      draft.skillPicksByPool = {};
      playSfx("click");
      renderStep1(bodyEl);
    };

    const nameInp = bodyEl.querySelector("#wiz-char-name");
    if (nameInp) nameInp.oninput = (e) => { draft.name = e.target.value; };
    const playerInp = bodyEl.querySelector("#wiz-player-name");
    if (playerInp) playerInp.oninput = (e) => { draft.playerName = e.target.value; };
    const alignSel = bodyEl.querySelector("#wiz-alignment");
    if (alignSel) alignSel.onchange = (e) => { draft.alignment = e.target.value; };
    const sizeSel = bodyEl.querySelector("#wiz-size");
    if (sizeSel) sizeSel.onchange = (e) => { draft.speciesSize = e.target.value; };

    const spSelectEl = bodyEl.querySelector("#wiz-species-select");
    if (spSelectEl) {
      spSelectEl.onchange = (e) => {
        selectSpeciesById(e.target.value);
      };
    }

    const spSearchEl = bodyEl.querySelector("#wiz-species-search");
    if (spSearchEl) {
      spSearchEl.oninput = (e) => {
        const pos = e.target.selectionStart;
        draft.speciesSearch = e.target.value;
        renderStep1(bodyEl);
        const re = bodyEl.querySelector("#wiz-species-search");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }
    const subSel = bodyEl.querySelector("#wiz-subrace");
    if (subSel) subSel.onchange = (e) => { draft.subraceId = e.target.value; };
    const castSel = bodyEl.querySelector("#wiz-sp-cast");
    if (castSel) castSel.onchange = (e) => { draft.speciesCastAttr = e.target.value; };
    const hfSel = bodyEl.querySelector("#wiz-human-feat");
    if (hfSel) hfSel.onchange = (e) => { draft.humanBonusFeatId = e.target.value; };

    if (gridEl) {
      gridEl.onclick = (ev) => {
        const btn = ev.target && ev.target.closest ? ev.target.closest("[data-wiz-species]") : null;
        if (!btn) return;
        selectSpeciesById(btn.dataset.wizSpecies);
      };
    }
  }

  function renderStep2(bodyEl) {
    const clsApi = getClasses();
    const allClasses = (clsApi && typeof clsApi.getAllClasses === "function" ? clsApi.getAllClasses() : [])
      .slice()
      .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"));
    const cur = (clsApi && clsApi.getClassById ? clsApi.getClassById(draft.classId) : null) || allClasses[0];
    if (cur) draft.classId = cur.id;

    const lv1Choices = getClassLevel1ChoiceSteps(cur);
    const renderClassTile = (c) => {
      const theme = clsApi && clsApi.CLASS_THEMES && clsApi.CLASS_THEMES[c.id];
      const rawEmblem = (theme && theme.emblem) || (c.panelConfig && c.panelConfig.icon) || "shield";
      const iconHtml = renderIcon(rawEmblem, 15);
      const isSel = c.id === draft.classId;
      return `
        <button type="button" class="service-card ${isSel ? "selected" : ""}" data-wiz-class="${esc(c.id)}" aria-pressed="${isSel ? "true" : "false"}">
          <div class="service-card-head">
            <strong style="display:inline-flex; align-items:center; gap:0.3rem;">${iconHtml} ${esc(c.name)}</strong>
            <div class="inline-controls" style="gap:0.22rem;">
              ${isSel ? `<span class="badge badge-wax">${renderIcon("check", 12)}</span>` : ""}
              <span class="badge badge-steel">d${c.hitDie}</span>
            </div>
          </div>
          <p style="font-size:0.76rem;">Atrib.: ${(c.primaryAttrs || []).join("/")} • TR: ${(c.saves || []).join("/")}</p>
        </button>`;
    };

    bodyEl.innerHTML = `
      <div class="box-header">
        <h3>Escolha sua Classe</h3>
        <div class="inline-controls wrap">
          ${cur ? `<span class="badge badge-wax">Selecionada: ${esc(cur.name)}</span>` : ""}
          <span class="badge badge-ink">${allClasses.length} classes</span>
        </div>
      </div>
      <div class="card-grid no-glossary" style="grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));">
        ${allClasses.map(renderClassTile).join("")}
      </div>

      ${cur ? `
        <div class="parchment-box" style="margin-top:0.8rem;">
          <div class="box-header">
            <h4>Detalhes — ${esc(cur.name)}</h4>
            <span class="badge badge-gold">Dado de Vida: d${cur.hitDie}</span>
          </div>
          <div class="tag-list" style="margin-bottom:0.45rem;">
            <span class="tag-chip">Armaduras: ${esc(cur.armorProf)}</span>
            <span class="tag-chip">Armas: ${esc(cur.weaponProf)}</span>
            <span class="tag-chip">Salvaguardas: ${(cur.saves || []).join(", ")}</span>
            ${cur.casterType && cur.casterType !== "none" ? `<span class="tag-chip">Conjuração (${esc(cur.spellAttr || "INT")})</span>` : ""}
          </div>
          ${lv1Choices.map((st) => `
            <div style="margin-top:0.45rem;">
              <label for="wiz-lv1-${esc(st.choiceKey)}" class="mini-label">${esc(st.name)} (Obrigatória — Nível 1):
                <select id="wiz-lv1-${esc(st.choiceKey)}" name="wizLv1_${esc(st.choiceKey)}" data-lv1-key="${esc(st.choiceKey)}" style="width:100%; margin-top:0.2rem;">
                  <option value="">— Selecione uma opção —</option>
                  ${st.choices.map((ch) => `<option value="${esc(ch.id)}" ${draft.classLevel1Choices[st.choiceKey] === ch.id ? "selected" : ""}>${esc(ch.name)} — ${esc(ch.summary)}</option>`).join("")}
                </select>
              </label>
            </div>`).join("")}
        </div>` : ""}
    `;

    bodyEl.querySelectorAll("[data-wiz-class]").forEach((btn) => {
      btn.onclick = () => {
        const nextId = btn.dataset.wizClass;
        if (nextId !== draft.classId) {
          draft.classId = nextId;
          draft.classLevel1Choices = {};
          draft.skillPicksByPool = {};
          draft.toolPicksByPool = {};
          draft.classEquipChoices = {};
          draft.asiManuallyEdited = false;
          if (!draft.attrsManuallyEdited) {
            draft.baseAttrs = buildSuggestedBaseAttrs(nextId);
          }
        }
        playSfx("click");
        render();
      };
    });

    bodyEl.querySelectorAll("[data-lv1-key]").forEach((sel) => {
      sel.onchange = (e) => { draft.classLevel1Choices[sel.dataset.lv1Key] = e.target.value; };
    });
  }

  function renderStep3(bodyEl) {
    const prevBgGrid = bodyEl.querySelector("#wiz-bg-grid");
    const savedBgScroll = prevBgGrid ? prevBgGrid.scrollTop : 0;

    const origApi = getOrigins();
    const list = (origApi && Array.isArray(origApi.BACKGROUNDS_55E)) ? origApi.BACKGROUNDS_55E : [];
    const bg = (origApi && origApi.getBackgroundById ? origApi.getBackgroundById(draft.backgroundId) : null) || list[0];
    if (bg) {
      draft.backgroundId = bg.id;
      syncBackgroundAsiDefaults(bg);
    }

    const allowed = getBgAllowedAttrs(bg);
    const isFlexibleTriple = allowed.length > 3;
    const originFeats = getOriginFeatsList();
    const needsCustomFeat = Boolean(bg && !bg.originFeatId);

    const qBg = norm(draft.bgSearch);
    const filteredBgs = list.filter((b) =>
      !qBg || norm(`${b.name} ${b.originFeatName || b.originFeat || ""} ${(b.skills || []).join(" ")} ${b.flavor || ""} ${b.tool || ""}`).includes(qBg)
    );

    bodyEl.innerHTML = `
      <div class="box-header">
        <h3>Escolha sua Origem / Antecedente (${filteredBgs.length}/${list.length} opções)</h3>
        <div class="inline-controls wrap">
          ${bg ? `<span class="badge badge-wax">Selecionada: ${esc(bg.name)}</span>` : ""}
          <span class="badge badge-gold">Talento de Origem + Bônus (+2/+1 ou +1/+1/+1)</span>
        </div>
      </div>
      <div class="shelf-controls-row" style="margin-bottom:0.45rem;">
        <input type="text" id="wiz-bg-search" name="wizardBgSearch" placeholder="Filtrar origens por nome, talento, perícia ou ferramenta (ex.: detonacao, fogo)..." value="${esc(draft.bgSearch)}">
      </div>
      <div id="wiz-bg-grid" class="card-grid no-glossary" style="grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));">
        ${filteredBgs.map((b) => {
          const bAttrs = getBgAllowedAttrs(b);
          const attrTxt = bAttrs.length >= 6 ? "Livre (6)" : bAttrs.join("/");
          const isSel = b.id === draft.backgroundId;
          return `
            <button type="button" class="service-card ${isSel ? "selected" : ""}" data-wiz-bg="${esc(b.id)}" aria-pressed="${isSel ? "true" : "false"}">
              <div class="service-card-head">
                <strong>${esc(b.name)}</strong>
                <div class="inline-controls" style="gap:0.22rem;">
                  ${isSel ? `<span class="badge badge-wax">${renderIcon("check", 12)}</span>` : ""}
                  <span class="badge badge-ink">${esc(attrTxt)}</span>
                </div>
              </div>
              <p style="font-size:0.76rem;">Talento: <strong>${esc(b.originFeatName || b.originFeat || "À escolha")}</strong>${(b.skills && b.skills.length) ? ` • ${b.skills.join(", ")}` : ""}</p>
            </button>`;
        }).join("") || `<div class="muted-note">Nenhuma origem encontrada para esta busca.</div>`}
      </div>

      ${bg ? `
        <div class="parchment-box" style="margin-top:0.75rem;">
          <div class="box-header">
            <h4>Atributos da Origem: ${esc(bg.name)} (${allowed.length >= 6 ? "Qualquer Atributo" : allowed.join(" / ")})</h4>
            <div class="segmented">
              <button type="button" class="seg-btn ${draft.asiMode === "2_1" ? "active" : ""}" id="btn-asi-21">+2 / +1</button>
              <button type="button" class="seg-btn ${draft.asiMode === "1_1_1" ? "active" : ""}" id="btn-asi-111">+1 / +1 / +1</button>
            </div>
          </div>
          ${bg.flavor ? `<p class="muted-note" style="margin-bottom:0.45rem;">${esc(bg.flavor)}</p>` : ""}

          ${draft.asiMode === "2_1" ? `
            <div class="field-pair">
              <label for="wiz-asi-p2">Atributo que recebe +2
                <select id="wiz-asi-p2" name="wizardAsiPlus2">
                  ${allowed.map((k) => `<option value="${k}" ${draft.asiPlus2 === k ? "selected" : ""}>+2 em ${k}</option>`).join("")}
                </select>
              </label>
              <label for="wiz-asi-p1">Atributo que recebe +1
                <select id="wiz-asi-p1" name="wizardAsiPlus1">
                  ${allowed.map((k) => `<option value="${k}" ${draft.asiPlus1 === k ? "selected" : ""} ${k === draft.asiPlus2 ? "disabled" : ""}>+1 em ${k}</option>`).join("")}
                </select>
              </label>
            </div>` : (isFlexibleTriple ? `
            <div>
              <div class="mini-label" style="margin-bottom:0.3rem;">Selecione 3 atributos distintos para receber +1 cada (${(draft.asiTriple || []).length}/3):</div>
              <div class="tactical-checks">
                ${allowed.map((k) => {
                  const checked = (draft.asiTriple || []).includes(k);
                  const disabled = !checked && (draft.asiTriple || []).length >= 3;
                  return `
                    <label class="check-pill" for="wiz-asi-t-${k}">
                      <input type="checkbox" id="wiz-asi-t-${k}" name="wizardAsiTriple_${k}" data-asi-triple="${k}" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""}>
                      <span>+1 ${k}</span>
                    </label>`;
                }).join("")}
              </div>
            </div>` : `
            <p class="muted-note">Todos os 3 atributos da Origem recebem +1: <strong>+1 ${allowed.join(", +1 ")}</strong>.</p>`)}

          ${needsCustomFeat && originFeats.length ? `
            <label for="wiz-custom-orig-feat" class="mini-label" style="display:block; margin-top:0.55rem;">Escolha 1 Talento de Origem (${originFeats.length} disponíveis):
              <select id="wiz-custom-orig-feat" name="wizardCustomOriginFeat" style="width:100%; margin-top:0.2rem;">
                ${originFeats.map((ft) => `<option value="${esc(ft.id)}" ${draft.customOriginFeatId === ft.id ? "selected" : ""}>${esc(ft.name)} — ${esc(ft.summary || "")}</option>`).join("")}
              </select>
            </label>` : `
            <p class="muted-note" style="margin-top:0.45rem;"><strong>Talento de Origem incluído:</strong> ${esc(bg.originFeatName || bg.originFeat || "")}</p>`}
        </div>` : ""}
    `;

    const bgSearchEl = bodyEl.querySelector("#wiz-bg-search");
    if (bgSearchEl) {
      bgSearchEl.oninput = (e) => {
        const pos = e.target.selectionStart;
        draft.bgSearch = e.target.value;
        renderStep3(bodyEl);
        const re = bodyEl.querySelector("#wiz-bg-search");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    const bgGridEl = bodyEl.querySelector("#wiz-bg-grid");
    if (bgGridEl && savedBgScroll > 0) {
      bgGridEl.scrollTop = savedBgScroll;
    }

    if (bgGridEl) {
      bgGridEl.onclick = (ev) => {
        const btn = ev.target && ev.target.closest ? ev.target.closest("[data-wiz-bg]") : null;
        if (!btn) return;
        draft.backgroundId = btn.dataset.wizBg;
        draft.asiManuallyEdited = false;
        draft.skillPicksByPool = {};
        draft.toolPicksByPool = {};
        playSfx("click");
        renderStep3(bodyEl);
      };
    }

    const b21 = bodyEl.querySelector("#btn-asi-21");
    const b111 = bodyEl.querySelector("#btn-asi-111");
    if (b21) b21.onclick = () => { draft.asiMode = "2_1"; playSfx("click"); render(); };
    if (b111) b111.onclick = () => { draft.asiMode = "1_1_1"; playSfx("click"); render(); };

    const s2 = bodyEl.querySelector("#wiz-asi-p2");
    const s1 = bodyEl.querySelector("#wiz-asi-p1");
    if (s2) {
      s2.onchange = (e) => {
        draft.asiManuallyEdited = true;
        draft.asiPlus2 = e.target.value;
        if (draft.asiPlus1 === draft.asiPlus2) {
          draft.asiPlus1 = allowed.find((k) => k !== draft.asiPlus2) || allowed[0];
        }
        render();
      };
    }
    if (s1) s1.onchange = (e) => { draft.asiManuallyEdited = true; draft.asiPlus1 = e.target.value; render(); };

    bodyEl.querySelectorAll("[data-asi-triple]").forEach((chk) => {
      chk.onchange = () => {
        draft.asiManuallyEdited = true;
        const set = new Set(draft.asiTriple || []);
        if (chk.checked) set.add(chk.dataset.asiTriple);
        else set.delete(chk.dataset.asiTriple);
        draft.asiTriple = Array.from(set).slice(0, 3);
        render();
      };
    });

    const cfSel = bodyEl.querySelector("#wiz-custom-orig-feat");
    if (cfSel) cfSel.onchange = (e) => { draft.customOriginFeatId = e.target.value; };
  }

  function renderStep4(bodyEl) {
    const asi = computeOriginAsiMap();
    const finals = computeFinalAttrs();
    const cls = getClasses() && getClasses().getClassById ? getClasses().getClassById(draft.classId) : null;
    const hitDie = cls ? cls.hitDie : 8;
    const hpPreview = Math.max(1, hitDie + getMod(finals.CON) + (draft.speciesId === "anao" ? 1 : 0));
    const spent = computePointBuySpent();
    const prio = getPriorityForClass(draft.classId);
    const topAttrs = prio.slice(0, 3);

    bodyEl.innerHTML = `
      <div class="box-header">
        <div class="segmented wrap">
          <button type="button" class="seg-btn ${draft.attrMethod === "standard" ? "active" : ""}" data-attr-m="standard">Matriz Padrão (15..8)</button>
          <button type="button" class="seg-btn ${draft.attrMethod === "pointbuy" ? "active" : ""}" data-attr-m="pointbuy">Compra de Pontos (27)</button>
          <button type="button" class="seg-btn ${draft.attrMethod === "manual" ? "active" : ""}" data-attr-m="manual">Rolados na Mesa (Manual)</button>
        </div>
        <div class="inline-controls wrap">
          ${draft.attrMethod !== "manual" ? `<button type="button" id="btn-wiz-attr-suggest" class="btn btn-gold btn-sm">${renderIcon("sparkle", 13)} Sugerir para ${esc(cls ? cls.name : "Classe")}</button>` : ""}
          <span class="badge ${draft.attrMethod === "pointbuy" && spent > 27 ? "badge-wax" : "badge-emerald"}">
            ${draft.attrMethod === "pointbuy" ? `Pontos: ${spent}/27` : `PV Inicial Estimado: ${hpPreview}`}
          </span>
        </div>
      </div>

      ${cls ? `
        <div class="muted-note" style="margin-bottom:0.55rem; font-size:0.8rem;">
          Prioridade sugerida para <strong>${esc(cls.name)}</strong>: <strong>${topAttrs.join(" > ")}</strong>. Você pode ajustar qualquer valor livremente abaixo.
        </div>` : ""}

      ${draft.attrMethod === "manual" ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem; font-size:0.8rem;">
          <strong>Mesa Presencial:</strong> role 4d6 (descartando o menor) 6 vezes e informe os valores base abaixo (3 a 18). Os bônus da Origem são somados automaticamente.
        </div>` : ""}

      <div class="three-col-layout">
        ${ATTR_KEYS.map((k) => {
          const base = Number(draft.baseAttrs[k]) || 10;
          const add = asi[k] || 0;
          const fin = finals[k];
          const isKeyAttr = topAttrs.includes(k);
          const rankIdx = prio.indexOf(k);
          return `
            <div class="feature-card" style="border-left-color:${isKeyAttr ? "var(--wax)" : "var(--gold)"};">
              <div class="box-header" style="margin-bottom:0.2rem;">
                <strong>${k}${rankIdx === 0 ? ` <span class="badge badge-wax" style="font-size:0.65rem;">Principal</span>` : (rankIdx === 1 ? ` <span class="badge badge-gold" style="font-size:0.65rem;">Chave</span>` : "")}</strong>
                <span class="badge badge-gold">Final: ${fin} (${fmtMod(getMod(fin))})</span>
              </div>
              <label for="wiz-attr-${k}" class="inline-field">
                Base:
                ${draft.attrMethod === "pointbuy"
                  ? `<select id="wiz-attr-${k}" name="wizardAttr_${k}" data-attr-inp="${k}">
                       ${[8, 9, 10, 11, 12, 13, 14, 15].map((v) => `<option value="${v}" ${base === v ? "selected" : ""}>${v} (${POINT_BUY_COST[v]} pts)</option>`).join("")}
                     </select>`
                  : `<input type="number" id="wiz-attr-${k}" name="wizardAttr_${k}" data-attr-inp="${k}" min="3" max="18" value="${base}" style="width:76px;">`}
              </label>
              <div class="muted-note">Origem: ${add > 0 ? `<strong>+${add}</strong>` : "+0"}</div>
            </div>`;
        }).join("")}
      </div>
    `;

    const suggestBtn = bodyEl.querySelector("#btn-wiz-attr-suggest");
    if (suggestBtn) {
      suggestBtn.onclick = () => {
        draft.baseAttrs = buildSuggestedBaseAttrs(draft.classId);
        draft.attrsManuallyEdited = false;
        playSfx("click");
        render();
      };
    }

    bodyEl.querySelectorAll("[data-attr-m]").forEach((btn) => {
      btn.onclick = () => {
        draft.attrMethod = btn.dataset.attrM;
        if (draft.attrMethod === "standard") {
          draft.baseAttrs = buildSuggestedBaseAttrs(draft.classId);
          draft.attrsManuallyEdited = false;
        } else if (draft.attrMethod === "pointbuy") {
          if (!draft.attrsManuallyEdited) {
            draft.baseAttrs = buildSuggestedBaseAttrs(draft.classId);
          } else {
            ATTR_KEYS.forEach((k) => { draft.baseAttrs[k] = Math.max(8, Math.min(15, Number(draft.baseAttrs[k]) || 10)); });
          }
        }
        playSfx("click");
        render();
      };
    });

    bodyEl.querySelectorAll("[data-attr-inp]").forEach((el) => {
      el.onchange = () => {
        const k = el.dataset.attrInp;
        const limMin = draft.attrMethod === "pointbuy" ? 8 : 3;
        const limMax = draft.attrMethod === "pointbuy" ? 15 : 18;
        draft.baseAttrs[k] = Math.max(limMin, Math.min(limMax, parseInt(el.value, 10) || 10));
        draft.attrsManuallyEdited = true;
        render();
      };
    });
  }

  function renderStep5(bodyEl) {
    const clsApi = getClasses();
    const pack = clsApi && typeof clsApi.getStartingChoicesForCharacter === "function"
      ? clsApi.getStartingChoicesForCharacter(draft.speciesId, draft.classId, draft.backgroundId)
      : { fixedSkills: [], skillPools: [], fixedTools: [], toolChoicePools: [] };

    const skillsDb = (clsApi && clsApi.SKILLS_55E) || [];
    const skillName = (sid) => {
      const f = skillsDb.find((s) => s.id === sid);
      return f ? `${f.name} (${f.attr})` : sid;
    };
    const toolName = (tid) => {
      const origApi = getOrigins();
      const def = (origApi && origApi.getToolById && origApi.getToolById(tid)) ||
        (clsApi && clsApi.getToolById && clsApi.getToolById(tid)) || null;
      return def ? def.name : tid;
    };

    bodyEl.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.65rem;">
        <h4>Proficiências Fixas (Origem, Classe &amp; Espécie)</h4>
        <div class="tag-list" style="margin-top:0.35rem;">
          ${pack.fixedSkills.map((s) => `<span class="badge badge-emerald">${esc(skillName(s))}</span>`).join("")}
          ${pack.fixedTools.map((t) => `<span class="badge badge-steel">${esc(toolName(t))}</span>`).join("")}
        </div>
        <p class="muted-note" style="margin-top:0.4rem; font-size:0.78rem;">Ter proficiência em uma ferramenta/instrumento não entrega o kit físico automaticamente — ele só entra na mochila se vier do Equipamento Inicial (Passo 6) ou se for comprado na Loja Inicial (Passo 7).</p>
      </div>

      ${pack.skillPools.map((pool) => {
        const picked = draft.skillPicksByPool[pool.id] || [];
        return `
          <div class="parchment-box" style="margin-bottom:0.65rem;">
            <div class="box-header">
              <h4>${esc(pool.label)}</h4>
              <span class="badge ${picked.length >= pool.count ? "badge-emerald" : "badge-wax"}">${picked.length} / ${pool.count}</span>
            </div>
            <div class="tactical-checks">
              ${pool.options.map((sid) => {
                const isFixed = pack.fixedSkills.includes(sid);
                const isChecked = picked.includes(sid);
                const disabled = isFixed || (!isChecked && picked.length >= pool.count);
                return `
                  <label class="check-pill" for="wiz-sk-${esc(pool.id)}-${esc(sid)}">
                    <input type="checkbox" id="wiz-sk-${esc(pool.id)}-${esc(sid)}" name="wizSkill_${esc(pool.id)}" data-sk-pool="${esc(pool.id)}" value="${esc(sid)}" ${isChecked || isFixed ? "checked" : ""} ${disabled ? "disabled" : ""}>
                    <span>${esc(skillName(sid))}${isFixed ? " (Fixa)" : ""}</span>
                  </label>`;
              }).join("")}
            </div>
          </div>`;
      }).join("")}

      ${pack.toolChoicePools.map((pool) => {
        const picked = draft.toolPicksByPool[pool.id] || [];
        return `
          <div class="parchment-box" style="margin-bottom:0.65rem;">
            <div class="box-header">
              <h4>${esc(pool.label)}</h4>
              <span class="badge ${picked.length >= pool.count ? "badge-emerald" : "badge-wax"}">${picked.length} / ${pool.count}</span>
            </div>
            <div class="tactical-checks">
              ${(pool.options || []).map((opt) => {
                const tid = opt.id;
                const isFixed = pack.fixedTools.includes(tid);
                const isChecked = picked.includes(tid);
                const disabled = isFixed || (!isChecked && picked.length >= pool.count);
                return `
                  <label class="check-pill" for="wiz-tl-${esc(pool.id)}-${esc(tid)}">
                    <input type="checkbox" id="wiz-tl-${esc(pool.id)}-${esc(tid)}" name="wizTool_${esc(pool.id)}" data-tl-pool="${esc(pool.id)}" value="${esc(tid)}" ${isChecked || isFixed ? "checked" : ""} ${disabled ? "disabled" : ""}>
                    <span>${esc(opt.name)}${isFixed ? " (Fixa)" : ""}</span>
                  </label>`;
              }).join("")}
            </div>
          </div>`;
      }).join("")}
    `;

    bodyEl.querySelectorAll("[data-sk-pool]").forEach((chk) => {
      chk.onchange = () => {
        const pid = chk.dataset.skPool;
        const arr = new Set(draft.skillPicksByPool[pid] || []);
        if (chk.checked) arr.add(chk.value);
        else arr.delete(chk.value);
        draft.skillPicksByPool[pid] = Array.from(arr);
        render();
      };
    });

    bodyEl.querySelectorAll("[data-tl-pool]").forEach((chk) => {
      chk.onchange = () => {
        const pid = chk.dataset.tlPool;
        const arr = new Set(draft.toolPicksByPool[pid] || []);
        if (chk.checked) arr.add(chk.value);
        else arr.delete(chk.value);
        draft.toolPicksByPool[pid] = Array.from(arr);
        render();
      };
    });
  }

  function renderStep6(bodyEl) {
    const clsApi = getClasses();
    const pack = clsApi && typeof clsApi.getStartingChoicesForCharacter === "function"
      ? clsApi.getStartingChoicesForCharacter(draft.speciesId, draft.classId, draft.backgroundId)
      : { classEquipment: { wealthOptionPo: 75, goldWithEquip: 10, fixedItems: [], choices: [] }, backgroundEquipment: { goldPo: 50, items: [] }, backgroundWealthPo: 50 };

    const eq = pack.classEquipment || {};
    (eq.choices || []).forEach((ch) => {
      if (!draft.classEquipChoices[ch.id] && ch.options && ch.options[0]) {
        draft.classEquipChoices[ch.id] = ch.options[0].id;
      }
    });

    const bgEq = pack.backgroundEquipment || { goldPo: 50, items: [] };

    bodyEl.innerHTML = `
      <div class="two-col-layout">
        <div class="parchment-box">
          <div class="box-header">
            <h4>Equipamento da Classe (${esc((pack.cls && pack.cls.name) || draft.classId)})</h4>
            <div class="segmented">
              <button type="button" class="seg-btn ${draft.classEquipMode === "kit" ? "active" : ""}" id="btn-eq-kit">Kit + ${eq.goldWithEquip || 0} po</button>
              <button type="button" class="seg-btn ${draft.classEquipMode === "wealth" ? "active" : ""}" id="btn-eq-gold">${eq.wealthOptionPo || 75} po</button>
            </div>
          </div>

          ${draft.classEquipMode === "kit" ? `
            ${(eq.fixedItems || []).length ? `
              <div class="mini-label" style="margin-bottom:0.25rem;">Itens Fixos do Kit:</div>
              <div class="tag-list" style="margin-bottom:0.5rem;">
                ${eq.fixedItems.map((it) => `<span class="tag-chip">${it.qty || 1}× ${esc(it.name)}</span>`).join("")}
              </div>` : ""}
            ${(eq.choices || []).map((ch) => `
              <label for="wiz-eq-${esc(ch.id)}" class="mini-label" style="display:block; margin-top:0.4rem;">${esc(ch.label)}:
                <select id="wiz-eq-${esc(ch.id)}" name="wizEquip_${esc(ch.id)}" data-eq-choice="${esc(ch.id)}" style="width:100%; margin-top:0.2rem;">
                  ${(ch.options || []).map((opt) => `<option value="${esc(opt.id)}" ${draft.classEquipChoices[ch.id] === opt.id ? "selected" : ""}>${esc(opt.label)}</option>`).join("")}
                </select>
              </label>`).join("")}
          ` : `<p class="muted-note">Você iniciará com <strong>${eq.wealthOptionPo || 75} po</strong> adicionais para montar livremente seu equipamento na <strong>Loja Inicial (Passo 7)</strong>.</p>`}
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h4>Equipamento da Origem (${esc((pack.background && pack.background.name) || draft.backgroundId)})</h4>
            <div class="segmented">
              <button type="button" class="seg-btn ${draft.bgEquipMode === "kit" ? "active" : ""}" id="btn-bgeq-kit">Pacote</button>
              <button type="button" class="seg-btn ${draft.bgEquipMode === "wealth" ? "active" : ""}" id="btn-bgeq-gold">${pack.backgroundWealthPo || 50} po</button>
            </div>
          </div>
          ${draft.bgEquipMode === "kit" ? `
            <div class="tag-list">
              ${(bgEq.items || []).map((it) => `<span class="tag-chip">${it.qty || 1}× ${esc(it.name)}</span>`).join("")}
              <span class="badge badge-gold">+${bgEq.goldPo || 0} po</span>
            </div>` : `<p class="muted-note">Você recebe <strong>${pack.backgroundWealthPo || 50} po</strong> em moedas no lugar do pacote da origem.</p>`}

          <div class="feature-card" style="margin-top:0.7rem; border-left-color:var(--gold);">
            <strong>Próximo Passo — Loja Inicial:</strong>
            <p class="muted-note" style="margin:0.2rem 0 0;">No Passo 7 você poderá vender itens do kit inicial pelo valor integral de tabela e comprar armas, armaduras, escudos, instrumentos e ferramentas.</p>
          </div>
        </div>
      </div>
    `;

    bodyEl.querySelector("#btn-eq-kit").onclick = () => { draft.classEquipMode = "kit"; playSfx("click"); render(); };
    bodyEl.querySelector("#btn-eq-gold").onclick = () => { draft.classEquipMode = "wealth"; playSfx("click"); render(); };
    bodyEl.querySelector("#btn-bgeq-kit").onclick = () => { draft.bgEquipMode = "kit"; playSfx("click"); render(); };
    bodyEl.querySelector("#btn-bgeq-gold").onclick = () => { draft.bgEquipMode = "wealth"; playSfx("click"); render(); };
    bodyEl.querySelectorAll("[data-eq-choice]").forEach((sel) => {
      sel.onchange = (e) => { draft.classEquipChoices[sel.dataset.eqChoice] = e.target.value; };
    });
  }

  /* --------------------------------------------------------------------------
     PASSO 7: LOJA INICIAL
     -------------------------------------------------------------------------- */
  function renderStep7(bodyEl) {
    const pack = ensureStep7ShopInitialized(false);
    const econ = getEconomy();
    const catalog = econ && typeof econ.getMundaneShopCatalog === "function" ? econ.getMundaneShopCatalog() : [];
    const groups = ["ALL"].concat(Array.from(new Set(catalog.map((c) => c.shopGroup))));
    const q = norm(draft.shopSearch);

    const filtered = catalog.filter((c) => {
      if (draft.shopGroupFilter !== "ALL" && c.shopGroup !== draft.shopGroupFilter) return false;
      if (q && !norm(`${c.name} ${c.shopGroup} ${c.subGroup} ${c.desc}`).includes(q)) return false;
      return true;
    });

    const finals = computeFinalAttrs();
    const totalWeight = Math.round(draft.shopBag.reduce((s, b) => s + ((Number(b.weightKg) || 0) * b.qty), 0) * 100) / 100;

    bodyEl.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.65rem;">
        <div class="box-header">
          <div>
            <h4>Resumo da Criação — ${esc(draft.name || "Sem Nome")}</h4>
            <div class="muted-note">${esc((pack.species && pack.species.name) || draft.speciesId)} (${esc(draft.speciesSize)}) • ${esc((pack.cls && pack.cls.name) || draft.classId)} Nv. 1 • ${esc((pack.background && pack.background.name) || draft.backgroundId)}</div>
          </div>
          <div class="inline-controls wrap">
            <span class="badge badge-gold" style="font-size:0.95rem;">Saldo: ${fmtCopper(draft.shopCopper)}</span>
            <button type="button" id="btn-wiz-shop-reset" class="btn btn-ink btn-sm" title="Restaurar moedas e itens originais do Passo 6">${renderIcon("refresh", 13)} Restaurar Kit</button>
          </div>
        </div>
        <div class="tag-list" style="margin-top:0.35rem;">
          ${ATTR_KEYS.map((k) => `<span class="tag-chip"><strong>${k}</strong> ${finals[k]} (${fmtMod(getMod(finals[k]))})</span>`).join("")}
        </div>
      </div>

      <div class="two-col-layout">
        <!-- Coluna Esquerda: Mochila Inicial -->
        <div class="parchment-box">
          <div class="box-header">
            <h4>Sua Mochila Inicial (${draft.shopBag.length} itens • ${totalWeight} kg)</h4>
            <span class="badge badge-emerald">Valor Integral</span>
          </div>
          <div class="features-stack">
            ${!draft.shopBag.length
              ? `<div class="muted-note" style="padding:0.75rem; text-align:center;">Sua mochila está vazia. Compre itens na Loja Inicial ao lado!</div>`
              : draft.shopBag.map((entry) => {
                  const totalCp = entry.unitCopper * entry.qty;
                  const thumb = renderItemThumb(entry.itemData || entry, 38);
                  return `
                    <div class="vault-item" style="gap:0.5rem; align-items:center;">
                      ${thumb}
                      <div style="min-width:0; flex:1;">
                        <strong>${entry.qty}× ${esc(entry.name)}</strong>
                        <div class="muted-note" style="font-size:0.75rem;">${esc(entry.source)} • Unit.: ${fmtCopper(entry.unitCopper)}${entry.qty > 1 ? ` (Total: ${fmtCopper(totalCp)})` : ""}</div>
                      </div>
                      <div class="inline-controls">
                        ${entry.qty > 1 ? `<button type="button" class="btn btn-ink btn-sm" data-sell-one="${esc(entry.uid)}" title="Vender 1 unidade">−1</button>` : ""}
                        <button type="button" class="btn btn-gold btn-sm" data-sell-all="${esc(entry.uid)}" title="Vender pelo valor integral">+${fmtCopper(totalCp)}</button>
                      </div>
                    </div>`;
                }).join("")}
          </div>
        </div>

        <!-- Coluna Direita: Loja Inicial -->
        <div class="parchment-box">
          <div class="box-header">
            <h4>Loja Inicial</h4>
            <span class="badge badge-ink">${filtered.length} itens</span>
          </div>
          <div class="shelf-controls-row" style="margin-bottom:0.45rem;">
            <input type="text" id="wiz-shop-search" name="wizardShopSearch" placeholder="Buscar arma, armadura, escudo, kit de bancada..." value="${esc(draft.shopSearch)}">
            <select id="wiz-shop-group" name="wizardShopGroup" aria-label="Categoria da loja">
              ${groups.map((g) => `<option value="${esc(g)}" ${draft.shopGroupFilter === g ? "selected" : ""}>${g === "ALL" ? "Todas Categorias" : esc(g)}</option>`).join("")}
            </select>
          </div>
          <div class="features-stack">
            ${filtered.slice(0, 90).map((cat) => {
              const costCp = Math.round((Number(cat.costPo) || 0) * 100);
              const canBuy = draft.shopCopper >= costCp;
              const thumb = renderItemThumb(cat, 38);
              return `
                <div class="vault-item" style="gap:0.5rem; align-items:center;">
                  ${thumb}
                  <div style="min-width:0; flex:1;">
                    <strong>${esc(cat.name)}</strong> <span class="badge badge-ink" style="font-size:0.68rem;">${esc(cat.shopGroup)}</span>
                    <div class="muted-note" style="font-size:0.75rem;">${esc(cat.desc || "")} • ${cat.weightKg || 0} kg</div>
                  </div>
                  <button type="button" class="btn btn-sm ${canBuy ? "btn-emerald" : "btn-ink"}" data-buy-cat="${esc(cat.id)}" ${!canBuy ? "disabled" : ""}>
                    ${fmtCopper(costCp)}
                  </button>
                </div>`;
            }).join("")}
            ${filtered.length > 90 ? `<div class="muted-note" style="text-align:center;">Mostrando 90 de ${filtered.length} itens. Use a busca ou o filtro de categoria.</div>` : ""}
          </div>
        </div>
      </div>
    `;

    const resetBtn = bodyEl.querySelector("#btn-wiz-shop-reset");
    if (resetBtn) {
      resetBtn.onclick = () => {
        ensureStep7ShopInitialized(true);
        playSfx("click");
        render();
        toast("↺ Mochila e saldo inicial restaurados ao Passo 6.");
      };
    }

    const searchInp = bodyEl.querySelector("#wiz-shop-search");
    if (searchInp) {
      searchInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        draft.shopSearch = e.target.value;
        renderStep7(bodyEl);
        const again = bodyEl.querySelector("#wiz-shop-search");
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    const grpSel = bodyEl.querySelector("#wiz-shop-group");
    if (grpSel) grpSel.onchange = (e) => { draft.shopGroupFilter = e.target.value; renderStep7(bodyEl); };

    bodyEl.querySelectorAll("[data-sell-one]").forEach((btn) => {
      btn.onclick = () => {
        const entry = draft.shopBag.find((x) => x.uid === btn.dataset.sellOne);
        if (!entry) return;
        draft.shopCopper += entry.unitCopper;
        entry.qty -= 1;
        if (entry.qty <= 0) draft.shopBag = draft.shopBag.filter((x) => x.uid !== entry.uid);
        playSfx("coin");
        renderStep7(bodyEl);
      };
    });

    bodyEl.querySelectorAll("[data-sell-all]").forEach((btn) => {
      btn.onclick = () => {
        const entry = draft.shopBag.find((x) => x.uid === btn.dataset.sellAll);
        if (!entry) return;
        draft.shopCopper += entry.unitCopper * entry.qty;
        draft.shopBag = draft.shopBag.filter((x) => x.uid !== entry.uid);
        playSfx("coin");
        renderStep7(bodyEl);
      };
    });

    bodyEl.querySelectorAll("[data-buy-cat]").forEach((btn) => {
      btn.onclick = () => {
        const cat = catalog.find((c) => c.id === btn.dataset.buyCat);
        if (!cat) return;
        const costCp = Math.round((Number(cat.costPo) || 0) * 100);
        if (draft.shopCopper < costCp) { playSfx("jam"); return; }

        draft.shopCopper -= costCp;
        const built = econ && typeof econ.buildInventoryItemFromCatalog === "function"
          ? econ.buildInventoryItemFromCatalog(cat, 1)
          : { name: cat.name, category: cat.invCategory || "gear", qty: Number(cat.packQty) || 1, weightKg: Number(cat.weightKg) || 0, valuePo: Number(cat.costPo) || 0, desc: cat.desc || "" };

        const packQty = Math.max(1, Number(built.qty) || 1);
        const unitCopper = Math.max(1, Math.round(costCp / packQty));
        built.valuePo = unitCopper / 100;

        draft.shopBag.unshift({
          uid: `buy_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
          name: built.name,
          qty: packQty,
          unitCopper,
          weightKg: Number(built.weightKg) || 0,
          source: "Loja Inicial",
          itemData: built
        });
        playSfx("coin");
        renderStep7(bodyEl);
      };
    });
  }

  /* --------------------------------------------------------------------------
     6. FINALIZAÇÃO: CONSTRÓI E PERSISTE O PERFIL REAL NO STORE v7.2
     -------------------------------------------------------------------------- */
  function finalizeCharacter() {
    const st = getStore();
    const clsApi = getClasses();
    const spApi = getSpecies();
    const origApi = getOrigins();
    const featApi = getFeats();
    if (!st || !clsApi) { toast("Motor de armazenamento indisponível."); return; }

    const pack = ensureStep7ShopInitialized(false);
    const cls = pack.cls || clsApi.getClassById(draft.classId);
    const sp = pack.species || (spApi && spApi.getById ? spApi.getById(draft.speciesId) : null);
    const bg = pack.background || (origApi && origApi.getBackgroundById ? origApi.getBackgroundById(draft.backgroundId) : null);

    const finals = computeFinalAttrs();
    const asi = computeOriginAsiMap();

    const skillSet = new Set(pack.fixedSkills || []);
    Object.keys(draft.skillPicksByPool).forEach((pid) => {
      (draft.skillPicksByPool[pid] || []).forEach((sid) => skillSet.add(sid));
    });
    const skillsMap = {};
    skillSet.forEach((sid) => { skillsMap[sid] = 1; });

    const toolSet = new Set(pack.fixedTools || []);
    Object.keys(draft.toolPicksByPool).forEach((pid) => {
      (draft.toolPicksByPool[pid] || []).forEach((tid) => toolSet.add(tid));
    });

    const feats = [];
    let hasFirearmFromFeat = false;
    const pushFeatByIdOrName = (ref, sourceLabel) => {
      if (!ref) return;
      const def = featApi && typeof featApi.getById === "function" ? featApi.getById(ref) : null;
      const fid = def ? def.id : String(ref);
      if (feats.some((f) => f.id === fid)) return;
      feats.push({ id: fid, name: def ? def.name : String(ref), category: "origem", source: sourceLabel, level: 1 });
      if (def && def.mechanical) {
        if (def.mechanical.grantsFirearmProf) hasFirearmFromFeat = true;
        if (Array.isArray(def.mechanical.grantTools)) {
          def.mechanical.grantTools.forEach((t) => toolSet.add(t));
        }
      }
      if (["atirador_de_polvora", "pistoleiro_de_fronteira"].includes(norm(fid))) {
        hasFirearmFromFeat = true;
      }
    };
    if (bg) {
      const origFeatRef = bg.originFeatId || draft.customOriginFeatId || bg.originFeat;
      pushFeatByIdOrName(origFeatRef, `Origem (${bg.name})`);
    }
    if (draft.speciesId === "humano" && draft.humanBonusFeatId) {
      pushFeatByIdOrName(draft.humanBonusFeatId, "Espécie (Humano — Versátil)");
    }

    const allTools = Array.from(toolSet);
    const instIds = allTools.filter((id) => String(id).startsWith("inst_") || (origApi && origApi.isInstrumentId && origApi.isInstrumentId(id)));

    const hasTough = feats.some((f) => norm(f.id) === "vigoroso" || norm(f.id) === "tough");
    const hpMax = Math.max(
      1,
      (Number(cls && cls.hitDie) || 8) +
      getMod(finals.CON) +
      (draft.speciesId === "anao" ? 1 : 0) +
      (hasTough ? 2 : 0)
    );

    let remCp = Math.max(0, Math.round(draft.shopCopper || 0));
    const finalCurrencies = {
      pl: 0,
      po: Math.floor(remCp / 100),
      pe: 0,
      pp: Math.floor((remCp % 100) / 10),
      pc: remCp % 10
    };

    const prof = st.createProfile({
      name: draft.name.trim(),
      playerName: draft.playerName.trim(),
      speciesId: draft.speciesId,
      subraceId: draft.subraceId || "",
      speciesCastAttr: draft.speciesCastAttr || "CAR",
      size: draft.speciesSize || (sp && sp.size) || "Médio",
      backgroundId: draft.backgroundId,
      alignment: draft.alignment,
      classes: [{ classId: draft.classId, level: 1, subclass: "" }],
      baseAttrs: Object.assign({}, draft.baseAttrs),
      originBonuses: Object.assign({}, asi),
      hpMax,
      hpCurrent: hpMax,
      wizardCompleted: true
    });
    if (!prof) {
      if (global.LIVRO_ALMA_SHELL && typeof global.LIVRO_ALMA_SHELL.toast === "function") {
        global.LIVRO_ALMA_SHELL.toast("Limite de 5 personagens por conta atingido. Exclua um perfil para criar outro.");
      }
      return;
    }

    const baseWeaponProf = cls ? `${cls.armorProf || ""}; ${cls.weaponProf || ""}` : "";
    prof.character.saveProfs = Array.isArray(cls && cls.saves) ? cls.saves.slice() : [];
    prof.character.armorWeaponProfs = hasFirearmFromFeat && !norm(baseWeaponProf).includes("fogo")
      ? `${baseWeaponProf}; Armas de Fogo`
      : baseWeaponProf;
    prof.character.skills = skillsMap;
    prof.character.skillProfs = Array.from(skillSet);
    prof.character.expertiseSkills = [];
    prof.character.toolProfs = allTools.slice();
    prof.character.proficientTools = allTools.slice();
    prof.character.instrumentProfs = instIds.slice();
    prof.character.feats = feats;
    prof.character.inspiration = draft.speciesId === "humano";
    prof.character.preferredThemeClass = draft.classId;
    prof.character.xp = 0;

    Object.keys(draft.classLevel1Choices || {}).forEach((ck) => {
      const val = draft.classLevel1Choices[ck];
      if (val) {
        st.sealDecision(`cls_lv1:${draft.classId}:${ck}`, {
          kind: "mandatory_irreversible",
          category: 1,
          classId: draft.classId,
          classLevel: 1,
          title: `Escolha de Nível 1 (${cls ? cls.name : draft.classId})`,
          value: val
        }, prof);
      }
    });

    prof.inventory.currencies = finalCurrencies;
    prof.inventory.items = [];

    draft.shopBag.forEach((entry) => {
      const rawIt = Object.assign({}, entry.itemData, {
        name: entry.name,
        qty: entry.qty,
        weightKg: entry.weightKg,
        valuePo: entry.unitCopper / 100,
        containerId: "cont_mochila"
      });
      st.addItemToInventory(rawIt, prof);
    });

    st.syncCharacterCompatibility(prof);
    st.evaluateBloomUnlocks(prof, { silent: true });
    st.setActiveProfile(prof.id);
    st.save("wizard:created");
    st.notifyVitalsRecalc(prof, "wizard:created");

    playSfx("seal");
    toast(`Personagem <strong>${esc(prof.character.name)}</strong> forjado com sucesso!`);

    const sh = getShell();
    if (sh) {
      sh.switchView("view-ficha");
      sh.switchFichaSub("sub-ficha-status");
    }
  }

  /* --------------------------------------------------------------------------
     7. RENDER PRINCIPAL DO WIZARD & EXPORTAÇÃO
     -------------------------------------------------------------------------- */
  function render() {
    if (!draft) draft = createFreshDraft();

    const stepEl = global.document.getElementById("wizard-stepper");
    const bodyEl = global.document.getElementById("wizard-body");
    const footEl = global.document.getElementById("wizard-footer");
    if (!stepEl || !bodyEl || !footEl) return;

    stepEl.innerHTML = STEPS.map((s) => `
      <button type="button" class="wizard-step-pill ${s.id === draft.step ? "active" : (s.id < draft.step ? "done" : "")}" data-jump-step="${s.id}">
        ${esc(s.title)}
      </button>`).join("");

    stepEl.querySelectorAll("[data-jump-step]").forEach((b) => {
      b.onclick = () => {
        const target = parseInt(b.dataset.jumpStep, 10);
        if (target < draft.step) {
          draft.step = target;
          playSfx("click");
          render();
        }
      };
    });

    if (draft.step === 1) renderStep1(bodyEl);
    else if (draft.step === 2) renderStep2(bodyEl);
    else if (draft.step === 3) renderStep3(bodyEl);
    else if (draft.step === 4) renderStep4(bodyEl);
    else if (draft.step === 5) renderStep5(bodyEl);
    else if (draft.step === 6) renderStep6(bodyEl);
    else renderStep7(bodyEl);

    footEl.innerHTML = `
      <button type="button" id="btn-wiz-prev" class="btn btn-ink" ${draft.step <= 1 ? "disabled" : ""}>← Passo Anterior</button>
      <span class="muted-note">Passo ${draft.step} de ${STEPS.length}</span>
      ${draft.step < STEPS.length
        ? `<button type="button" id="btn-wiz-next" class="btn btn-wax">Próximo Passo →</button>`
        : `<button type="button" id="btn-wiz-finish" class="btn btn-gold">Selar &amp; Criar Personagem</button>`}
    `;

    footEl.querySelector("#btn-wiz-prev").onclick = () => {
      if (draft.step > 1) { draft.step -= 1; playSfx("click"); render(); }
    };

    const btnNext = footEl.querySelector("#btn-wiz-next");
    if (btnNext) {
      btnNext.onclick = () => {
        const v = validateCurrentStep();
        if (!v.ok) { playSfx("jam"); toast(`${esc(v.reason)}`); return; }
        draft.step += 1;
        playSfx("page");
        render();
      };
    }

    const btnFin = footEl.querySelector("#btn-wiz-finish");
    if (btnFin) {
      btnFin.onclick = () => {
        const v = validateCurrentStep();
        if (!v.ok) { playSfx("jam"); toast(`${esc(v.reason)}`); return; }
        finalizeCharacter();
      };
    }
  }

  function startNew() {
    draft = createFreshDraft();
    render();
  }

  function init(shell) {
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
  }

  global.LIVRO_ALMA_WIZARD = {
    init,
    startNew,
    render
  };
})(window);
