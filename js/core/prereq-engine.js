/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 1, ENTREGA 04: MOTOR DE PRÉ-REQUISITOS & VITAIS
   Arquivo: js/core/prereq-engine.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/encumbrance-engine.js (LIVRO_ALMA_ENCUMBRANCE)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/armas/titulos-escudos.js (GRIMORIO_DEFESAS)
     - data/oficina/registro-oficina.js / data/materiais.js (GRIMORIO_MATERIAIS)
   Responsabilidades:
     - Cálculo de Atributos Efetivos (Base + Origem + ASI + Talentos + Relíquias
       respeitando High Loot + Itens Mágicos de piso de atributo)
     - Motor de CA Reativa instantânea (B3.1): Armaduras, Peça de Armadura
       (conta Sem Armadura), Defesa sem Armadura, Escudos, Materiais, Relíquias,
       Estilos/Posturas e hooks modulares de cada classe (`cls.computeACBonus`)
     - Motor de Deslocamento Real reativo (B3.2): Espécies modulares, bônus de
       classe (Monge, Bárbaro, Lutador, hooks `cls.computeSpeedBonus`), talentos,
       penalidade de FOR em armadura pesada, Sobrecarga, Exaustão e Condições
     - Validador de Proficiências (Armas, Armaduras, Escudos, Focos, Ferramentas
       e Instrumentos) + Trava Dupla nas 6 Bancadas (proficiência + posse física)
     - Regras de Ramo Marrom (Curandeiro Nv. 10+), Anti-Combo, Graus I–V
       irreversíveis, Multiclasse, Talentos, Zero-Spoiler de Companheiros (B5.4)
       e Exceções da Mesa ("Decisão do Mestre")
   ============================================================================ */

(function (global) {
  "use strict";

  const ATTRS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];

  // Marcos de nível mínimo para despertar cada Grau de Relíquia (I–V)
  const RELIC_LEVEL_GATES = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 19 };

  // Condições que zeram completamente o deslocamento na 5.5e
  const ZERO_SPEED_CONDITIONS = [
    "agarrado", "impedido", "paralisado", "atordoado", "petrificado", "inconsciente"
  ];

  // Regras de acesso às 6 Bancadas do Jogador (trava dupla: proficiência + kit físico)
  const WORKBENCH_REQUIREMENTS = {
    forja: {
      id: "forja",
      name: "Forja do Jogador (Tiers D e C)",
      toolIds: ["ferramentas_ferreiro", "ferramentas_carpinteiro", "ferramentas_coureiro", "ferramentas_funileiro", "ferramentas_pedreiro"],
      toolKeywords: ["ferreiro", "carpinteiro", "coureiro", "funileiro", "pedreiro"],
      allowArtificerBypassProf: true
    },
    herbalismo: {
      id: "herbalismo",
      name: "Bancada de Herbalismo",
      toolIds: ["kit_herbalismo"],
      toolKeywords: ["herbalismo", "ervas"],
      allowClassesProf: ["druida", "curandeiro", "xama"]
    },
    venenos: {
      id: "venenos",
      name: "Bancada de Venenos",
      toolIds: ["kit_venenos", "kit_envenenamento"],
      toolKeywords: ["veneno", "envenenamento"],
      allowClassesProf: []
    },
    bombas: {
      id: "bombas",
      name: "Bancada de Bombas & Alquimia",
      toolIds: ["suprimentos_alquimista", "ferramentas_funileiro"],
      toolKeywords: ["alquimista", "funileiro"],
      allowArtificerBypassProf: true
    },
    cozinha: {
      id: "cozinha",
      name: "Bancada de Cozinha",
      toolIds: ["utensilios_cozinheiro"],
      toolKeywords: ["cozinheiro", "cozinha"],
      allowClassesProf: ["cozinheiro"]
    },
    artifice: {
      id: "artifice",
      name: "Bancada de Artífice / Xamã",
      toolIds: ["ferramentas_funileiro", "ferramentas_ladrao", "kit_herbalismo"],
      toolKeywords: ["funileiro", "ladrao", "herbalismo", "artifice"],
      allowClassesOnly: ["artifice", "xama"]
    }
  };

  let boundReactive = false;

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS DE LEITURA MODULAR
     -------------------------------------------------------------------------- */
  function getStore()       { return global.LIVRO_ALMA_STORE || null; }
  function getEncumbrance() { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getClassesApi()  { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpeciesApi()  { return global.LIVRO_ALMA_ESPECIES || null; }
  function getArmasApi()    { return global.GRIMORIO_ARMAS || null; }
  function getDefesasApi()  { return global.GRIMORIO_DEFESAS || null; }
  function getMatApi()      { return global.GRIMORIO_MATERIAIS || null; }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function resolveProfile(profile) {
    if (profile && profile.character) return profile;
    const store = getStore();
    return store && typeof store.getActiveProfile === "function" ? store.getActiveProfile() : null;
  }

  function isGm() {
    const store = getStore();
    return Boolean(store && typeof store.isGmUnlocked === "function" && store.isGmUnlocked());
  }

  function getClassLevel(profile, classId) {
    const p = resolveProfile(profile);
    if (!p || !p.character || !Array.isArray(p.character.classes)) return 0;
    const target = norm(classId);
    const entry = p.character.classes.find((c) => c && norm(c.classId) === target);
    return entry ? Math.max(0, parseInt(entry.level, 10) || 0) : 0;
  }

  function getSubclass(profile, classId) {
    const p = resolveProfile(profile);
    if (!p || !p.character || !Array.isArray(p.character.classes)) return "";
    const target = norm(classId);
    const entry = p.character.classes.find((c) => c && norm(c.classId) === target);
    return entry ? String(entry.subclass || "") : "";
  }

  function hasClass(profile, classId, minLevel) {
    return getClassLevel(profile, classId) >= (minLevel || 1);
  }

  function hasFeat(profile, featIdOrName) {
    const p = resolveProfile(profile);
    if (!p || !p.character || !Array.isArray(p.character.feats)) return false;
    const q = norm(featIdOrName);
    return p.character.feats.some((f) => {
      if (!f) return false;
      if (typeof f === "string") return norm(f) === q;
      return norm(f.id) === q || norm(f.name) === q;
    });
  }

  function hasTitle(profile, titleIdOrName) {
    const p = resolveProfile(profile);
    if (!p || !Array.isArray(p.titles)) return false;
    const q = norm(titleIdOrName);
    return p.titles.some((t) => t && !t.revoked && (norm(t.id) === q || norm(t.name) === q));
  }

  function getSpeciesObj(speciesId) {
    if (!speciesId) return null;
    const spApi = getSpeciesApi();
    if (spApi && typeof spApi.getById === "function") {
      const found = spApi.getById(speciesId);
      if (found) return found;
    }
    const clsApi = getClassesApi();
    if (clsApi && typeof clsApi.getSpeciesById === "function") {
      return clsApi.getSpeciesById(speciesId);
    }
    return null;
  }

  function getClassObj(classId) {
    if (!classId) return null;
    const clsApi = getClassesApi();
    if (clsApi && typeof clsApi.getClassById === "function") {
      return clsApi.getClassById(classId);
    }
    return null;
  }

  function resolveCatalogEquipment(invItem) {
    if (!invItem) return null;
    const armApi = getArmasApi();
    const defApi = getDefesasApi();
    const idCandidates = [invItem.armorId, invItem.shieldId, invItem.focusId, invItem.weaponId, invItem.catalogId].filter(Boolean);

    for (let i = 0; i < idCandidates.length; i++) {
      const id = idCandidates[i];
      if (defApi && typeof defApi.getById === "function") {
        const d = defApi.getById(id);
        if (d) return d;
      }
      if (armApi && armApi.BY_ID && armApi.BY_ID[id]) {
        return armApi.BY_ID[id];
      }
    }

    // Fallback seguro por nome normalizado (caso item tenha sido criado manualmente)
    const nm = norm(invItem.name);
    if (defApi && Array.isArray(defApi.LIST)) {
      const byName = defApi.LIST.find((d) => d && norm(d.name) === nm);
      if (byName) return byName;
    }
    if (armApi && Array.isArray(armApi.LIST)) {
      const byName = armApi.LIST.find((w) => w && norm(w.name) === nm);
      if (byName) return byName;
    }
    return null;
  }

  function getMaterialBonusForItem(invItem, relicRec) {
    const matApi = getMatApi();
    const matIds = (relicRec && Array.isArray(relicRec.materials) && relicRec.materials.length)
      ? relicRec.materials
      : (invItem && invItem.materialId ? [invItem.materialId] : []);

    let bonus = 0;
    if (matApi && matIds.length) {
      if (typeof matApi.resolveJoinedMaterials === "function") {
        const j = matApi.resolveJoinedMaterials(matIds, {
          isMasterwork: Boolean(relicRec && relicRec.isMasterwork),
          isHaste: Boolean(relicRec && relicRec.isHaste)
        });
        bonus = Number(j && j.effectiveBonus != null ? j.effectiveBonus : (j && j.bonus)) || 0;
      } else if (typeof matApi.getById === "function") {
        const m = matApi.getById(matIds[0]);
        bonus = m ? (Number(m.bonus) || 0) : 0;
        if (relicRec && relicRec.isMasterwork) bonus = Math.min(3, bonus + 1);
        if (relicRec && relicRec.isHaste) bonus -= 1;
      }
    } else if (invItem && invItem.materialBonus != null) {
      bonus = Number(invItem.materialBonus) || 0;
    }

    const penalty = relicRec ? (Number(relicRec.durabilityPenalty) || 0) : 0;
    return bonus + penalty;
  }

  /* --------------------------------------------------------------------------
     2. ATRIBUTOS EFETIVOS (BASE + ORIGEM + ASI + TALENTOS + RELÍQUIAS + MÁGICOS)
     -------------------------------------------------------------------------- */
  function getEffectiveAttributes(profile) {
    const p = resolveProfile(profile);
    const store = getStore();
    const empty = { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    if (!p || !p.character) {
      return {
        base: Object.assign({}, empty),
        origin: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
        asi: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
        feat: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
        relic: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
        finals: Object.assign({}, empty),
        mods: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
        totalLevel: 1,
        bp: 2
      };
    }

    const ch = p.character;
    const base = Object.assign({}, empty, ch.baseAttrs || {});
    const origin = Object.assign({ FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 }, ch.originBonuses || {});
    const asi = Object.assign({ FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 }, ch.asiBonuses || {});
    const feat = { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
    const relic = { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
    const epicCaps = { FOR: 20, DES: 20, CON: 20, INT: 20, SAB: 20, CAR: 20 };

    // Talentos com +1 Atributo selecionado
    (ch.feats || []).forEach((f) => {
      if (!f || typeof f !== "object") return;
      if (f.attrChoice && ATTRS.includes(f.attrChoice)) {
        feat[f.attrChoice] += Number(f.attrBonus) || 1;
        if (f.isEpic || norm(f.category) === "epico" || norm(f.category) === "dadiva epica") {
          epicCaps[f.attrChoice] = Math.max(epicCaps[f.attrChoice], 30);
        }
      }
    });

    // Relíquias despertadas presentes no inventário (respeitando High Loot)
    const highLoot = store ? store.isRuleEnabled("highLoot") : true;
    const invItems = (p.inventory && Array.isArray(p.inventory.items)) ? p.inventory.items : [];
    const validIds = new Set(invItems.map((i) => i && i.id));
    const relicsMap = (p.relics && p.relics.byItemId) || {};

    Object.keys(relicsMap).forEach((itemId) => {
      if (!validIds.has(itemId)) return;
      const rec = relicsMap[itemId];
      const gMax = Number(rec && rec.grau) || 0;
      if (gMax <= 0 || !rec.evoAttrChoices) return;
      for (let g = 1; g <= gMax; g++) {
        if (highLoot && (g === 2 || g === 4)) continue;
        const attr = rec.evoAttrChoices[g];
        if (attr && ATTRS.includes(attr)) {
          relic[attr] += 1;
          if (g === 5) epicCaps[attr] = Math.max(epicCaps[attr], 30);
        }
      }
    });

    const finals = {};
    const mods = {};
    ATTRS.forEach((a) => {
      const raw = (Number(base[a]) || 10) + (Number(origin[a]) || 0) + (Number(asi[a]) || 0) + feat[a] + relic[a];
      finals[a] = Math.max(1, Math.min(epicCaps[a], raw));
    });

    // Itens mágicos de piso fixo de atributo (se equipados/sintonizados)
    const attunedSet = new Set((p.inventory && p.inventory.attunedIds) || []);
    invItems.forEach((it) => {
      if (!it || !it.attrFloor || typeof it.attrFloor !== "object") return;
      if (it.requiresAttunement && !attunedSet.has(it.id)) return;
      ATTRS.forEach((a) => {
        const floorVal = Number(it.attrFloor[a]) || 0;
        if (floorVal > finals[a]) finals[a] = floorVal;
      });
    });

    ATTRS.forEach((a) => {
      mods[a] = getMod(finals[a]);
    });

    const totalLevel = store ? store.getProfileTotalLevel(p) : 1;
    const bp = store ? store.getBP(totalLevel) : 2;

    return { base, origin, asi, feat, relic, finals, mods, totalLevel, bp };
  }

  /* --------------------------------------------------------------------------
     3. MOTOR DE CA REATIVA INSTANTÂNEA (FIX B3.1)
        Suporta: Armaduras Leves/Médias/Pesadas, Peça de Armadura (conta Sem
        Armadura!), Defesa sem Armadura (Bárbaro, Monge, Shinobi, Feiticeiro),
        Escudos, Materiais, Relíquias, Estilo Defesa, Posturas e hooks de classe.
     -------------------------------------------------------------------------- */
  function computeAC(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.character) {
      return { ac: 10, breakdown: "Base 10", wearingArmor: false, armorCategory: null, hasShield: false, strPenalty: false };
    }

    const ch = p.character;
    const { finals, mods } = getEffectiveAttributes(p);
    const items = (p.inventory && Array.isArray(p.inventory.items)) ? p.inventory.items : [];
    const lo = (p.inventory && p.inventory.loadout) || {};
    const relicsMap = (p.relics && p.relics.byItemId) || {};

    const armorInv = lo.armorId ? items.find((i) => i && i.id === lo.armorId) : null;
    const armorDef = armorInv ? resolveCatalogEquipment(armorInv) : null;
    const armorRelic = armorInv ? relicsMap[armorInv.id] : null;

    const shieldInv = lo.shieldId ? items.find((i) => i && i.id === lo.shieldId) : null;
    const shieldDef = shieldInv ? resolveCatalogEquipment(shieldInv) : null;
    const shieldRelic = shieldInv ? relicsMap[shieldInv.id] : null;

    const isArmorPiece = Boolean(
      (armorDef && armorDef.isArmorPiece) ||
      (armorInv && (armorInv.isArmorPiece || norm(armorInv.armorId) === "peca_armadura" || norm(armorInv.name).includes("peca de armadura")))
    );
    const wearingRealArmor = Boolean(armorInv && !isArmorPiece);
    const hasShield = Boolean(shieldInv);

    const parts = [];
    let baseAc = 10 + mods.DES;
    let baseLabel = `Sem Armadura (10 + DES ${mods.DES >= 0 ? "+" : ""}${mods.DES})`;
    let armorCategory = null;
    let strPenalty = false;

    if (wearingRealArmor) {
      const cat = (armorDef && armorDef.armorCategory) || armorInv.armorCategory || "Leve";
      armorCategory = cat;
      const acBase = Number((armorDef && armorDef.acBase != null) ? armorDef.acBase : (armorInv.acBase != null ? armorInv.acBase : 11));
      const strReq = Number((armorDef && armorDef.strReq) || armorInv.strReq || 0);
      if (strReq > 0 && finals.FOR < strReq) strPenalty = true;

      let dexCap = armorDef && armorDef.dexCap !== undefined
        ? armorDef.dexCap
        : (cat === "Pesada" ? 0 : cat === "Média" ? 2 : null);

      // Mestre em Armaduras Médias ou Relíquias de DES +3 elevam teto da Média para +3
      if (cat === "Média" && dexCap === 2) {
        const hasMedMaster = hasFeat(p, "mestre_armaduras_medias") || hasFeat(p, "Mestre em Armaduras Médias");
        const hasRelicDex3 = armorRelic && Number(armorRelic.grau) >= 2 &&
          ["camisao_elfico", "peitoral_duelista", "meia_fantasma"].includes(armorRelic.trilhaId);
        const hasGibaoG4 = armorRelic && Number(armorRelic.grau) >= 4 && armorDef && armorDef.id === "gibao_peles";
        if (hasMedMaster || hasRelicDex3 || hasGibaoG4) dexCap = 3;
      }

      const appliedDex = dexCap === 0 ? 0 : (dexCap == null ? mods.DES : Math.min(mods.DES, dexCap));
      const matBonus = getMaterialBonusForItem(armorInv, armorRelic);
      const magicBonus = Number(armorInv.magicAcBonus) || 0;

      baseAc = acBase + appliedDex + matBonus + magicBonus;
      const pieces = [`${armorInv.name} (${acBase})`];
      if (dexCap !== 0 && appliedDex !== 0) pieces.push(`DES ${appliedDex >= 0 ? "+" : ""}${appliedDex}`);
      if (matBonus !== 0) pieces.push(`Mat ${matBonus >= 0 ? "+" : ""}${matBonus}`);
      if (magicBonus !== 0) pieces.push(`Mág +${magicBonus}`);
      baseLabel = pieces.join(" ");
    } else {
      // Sem armadura (ou usando Peça de Armadura, que conta como Sem Armadura!)
      const candidates = [{ val: 10 + mods.DES, label: `Base (10 + DES ${mods.DES >= 0 ? "+" : ""}${mods.DES})` }];

      const pieceBase = isArmorPiece
        ? ((armorRelic && Number(armorRelic.grau) >= 4) ? 3 : Number((armorDef && armorDef.acBonus) || 2))
        : 0;
      const pieceMat = isArmorPiece ? getMaterialBonusForItem(armorInv, armorRelic) : 0;
      const pieceTotal = isArmorPiece ? (pieceBase + pieceMat) : 0;

      if (isArmorPiece) {
        candidates.push({
          val: 10 + mods.DES + pieceTotal,
          label: `Peça de Armadura (10 + DES ${mods.DES >= 0 ? "+" : ""}${mods.DES} + ${pieceTotal})`
        });
      }

      // Defesa sem Armadura do Bárbaro (10 + DES + CON; aceita escudo)
      if (hasClass(p, "barbaro")) {
        const modA = mods.DES;
        const modB = mods.CON;
        if (isArmorPiece) {
          const best = Math.max(modA, modB) + Math.max(Math.min(modA, modB), pieceTotal);
          candidates.push({ val: 10 + best, label: `Defesa Bárbaro + Peça (10 + ${best})` });
        } else {
          candidates.push({ val: 10 + modA + modB, label: `Defesa Bárbaro (10 + DES + CON)` });
        }
      }

      // Defesa sem Armadura do Monge / Shinobi (10 + DES + SAB; sem escudo)
      if (!hasShield && (hasClass(p, "monge") || hasClass(p, "shinobi"))) {
        const modA = mods.DES;
        const modB = mods.SAB;
        const clsLbl = hasClass(p, "monge") ? "Monge" : "Shinobi";
        if (isArmorPiece) {
          const best = Math.max(modA, modB) + Math.max(Math.min(modA, modB), pieceTotal);
          candidates.push({ val: 10 + best, label: `Defesa ${clsLbl} + Peça (10 + ${best})` });
        } else {
          candidates.push({ val: 10 + modA + modB, label: `Defesa ${clsLbl} (10 + DES + SAB)` });
        }
      }

      // Resiliência Dracônica (Feiticeiro Dracônico Nv. 3+: 10 + DES + CAR na 5.5e)
      if (hasClass(p, "feiticeiro", 3) && norm(getSubclass(p, "feiticeiro")).includes("drac")) {
        candidates.push({ val: 10 + mods.DES + mods.CAR, label: "Resiliência Dracônica (10 + DES + CAR)" });
      }

      // Armadura Arcana ativa via estado manual
      if (ch.classState && ch.classState.mageArmorActive) {
        candidates.push({ val: 13 + mods.DES, label: "Armadura Arcana (13 + DES)" });
      }

      // Escolhe a maior fórmula de CA base aplicável
      candidates.sort((a, b) => b.val - a.val);
      baseAc = candidates[0].val;
      baseLabel = candidates[0].label;
    }

    parts.push(baseLabel);
    let totalAc = baseAc;

    // Escudo equipado (+1 Broquel/Rodela, +2 Padrão/Grande/Aero, +3 Duas Mãos + Material)
    if (hasShield) {
      const shBase = Number((shieldDef && shieldDef.acBonus) || shieldInv.acBonus || 2);
      const shMat = getMaterialBonusForItem(shieldInv, shieldRelic);
      const shMag = Number(shieldInv.magicAcBonus) || 0;
      const shTotal = shBase + shMat + shMag;
      totalAc += shTotal;
      parts.push(`${shieldInv.name} (+${shTotal})`);
      const shStrReq = Number((shieldDef && shieldDef.strReq) || shieldInv.strReq || 0);
      if (shStrReq > 0 && finals.FOR < shStrReq) strPenalty = true;
    }

    // Estilo de Luta: Defesa (+1 CA vestindo armadura real)
    if (wearingRealArmor && (hasFeat(p, "estilo_defesa") || hasFeat(p, "Defesa"))) {
      totalAc += 1;
      parts.push("Estilo Defesa (+1)");
    }

    // Bônus de itens sintonizados (ex.: Manto/Anel de Proteção +1 CA)
    const attunedSet = new Set((p.inventory && p.inventory.attunedIds) || []);
    items.forEach((it) => {
      if (!it || it.id === lo.armorId || it.id === lo.shieldId) return;
      const extra = Number(it.acBonusMisc) || 0;
      if (extra === 0) return;
      if (it.requiresAttunement && !attunedSet.has(it.id)) return;
      totalAc += extra;
      parts.push(`${it.name} (${extra >= 0 ? "+" : ""}${extra})`);
    });

    // Hooks modulares por classe (data/classes/*.js — Onda 3 e 4)
    (ch.classes || []).forEach((cEntry) => {
      const clsObj = getClassObj(cEntry && cEntry.classId);
      if (clsObj && typeof clsObj.computeACBonus === "function") {
        const res = clsObj.computeACBonus(p, {
          wearingRealArmor,
          armorCategory,
          hasShield,
          mods,
          finals,
          classLevel: parseInt(cEntry.level, 10) || 1,
          subclass: cEntry.subclass || ""
        });
        if (res && Number(res.bonus)) {
          totalAc += Number(res.bonus);
          parts.push(`${res.label || clsObj.name} (${res.bonus >= 0 ? "+" : ""}${res.bonus})`);
        }
      }
    });

    // Postura Defensiva do Lutador (se ativa em classState e sem hook duplicado)
    if (ch.classState && ch.classState.lutadorStance === "defensiva" && !parts.some((x) => norm(x).includes("defensiva"))) {
      totalAc += 2;
      parts.push("Postura Defensiva (+2)");
    }

    // Ajuste manual temporário (ex.: Escudo da Fé +2, Cobertura +2/+5)
    const tempAcBonus = Number(ch.classState && ch.classState.tempAcBonus) || 0;
    if (tempAcBonus !== 0) {
      totalAc += tempAcBonus;
      parts.push(`Temp. (${tempAcBonus >= 0 ? "+" : ""}${tempAcBonus})`);
    }

    const breakdown = parts.join(" • ");
    const store = getStore();
    if (store && typeof store.updateCachedVitals === "function") {
      store.updateCachedVitals(p, { ac: totalAc, acBreakdown: breakdown });
    }

    return {
      ac: totalAc,
      breakdown,
      wearingArmor: wearingRealArmor,
      isArmorPiece,
      armorCategory,
      hasShield,
      strPenalty
    };
  }

  /* --------------------------------------------------------------------------
     4. MOTOR DE DESLOCAMENTO REAL REATIVO (FIX B3.2)
        Lê espécie modular + bônus de classe + talentos + armadura pesada +
        Sobrecarga + Exaustão 5.5e + Condições.
     -------------------------------------------------------------------------- */
  function computeSpeed(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return { speed: 9, breakdown: "Base 9 m", blocked: false };

    const ch = p.character;
    const spObj = getSpeciesObj(ch.speciesId);

    // 1. Base real da Espécie (inclui subespécie, ex.: Elfo da Floresta 10,5 m, Golias 10,5 m)
    let baseMeters = 9;
    let spLabel = "Base";
    if (spObj) {
      baseMeters = Number(spObj.speed || spObj.speedMeters) || 9;
      spLabel = spObj.name || "Espécie";
      if (ch.subraceId && Array.isArray(spObj.subraces)) {
        const sub = spObj.subraces.find((s) => s && (s.id === ch.subraceId || norm(s.name) === norm(ch.subraceId)));
        if (sub && Number(sub.speed || sub.speedMeters) > 0) {
          baseMeters = Number(sub.speed || sub.speedMeters);
          spLabel = `${spObj.name} (${sub.name})`;
        }
      }
    }

    const parts = [`${spLabel} (${baseMeters} m)`];
    let speed = baseMeters;

    const acInfo = computeAC(p);

    // 2. Bônus de Classe (lê hook modular `cls.computeSpeedBonus` + regras 5.5e)
    (ch.classes || []).forEach((cEntry) => {
      if (!cEntry) return;
      const cid = norm(cEntry.classId);
      const lvl = parseInt(cEntry.level, 10) || 0;
      const clsObj = getClassObj(cid);

      if (clsObj && typeof clsObj.computeSpeedBonus === "function") {
        const res = clsObj.computeSpeedBonus(p, {
          classLevel: lvl,
          subclass: cEntry.subclass || "",
          wearingArmor: acInfo.wearingArmor,
          armorCategory: acInfo.armorCategory,
          hasShield: acInfo.hasShield
        });
        if (res && Number(res.bonus)) {
          speed += Number(res.bonus);
          parts.push(`${res.label || clsObj.name} (${res.bonus >= 0 ? "+" : ""}${res.bonus} m)`);
        }
        return;
      }

      // Fallback nativo 5.5e caso os módulos individuais da Onda 3/4 ainda não estejam carregados
      if (cid === "barbaro" && lvl >= 5 && acInfo.armorCategory !== "Pesada") {
        speed += 3;
        parts.push("Movimento Rápido Bárbaro (+3 m)");
      } else if (cid === "monge" && lvl >= 2 && !acInfo.wearingArmor && !acInfo.hasShield) {
        const monkBonus = lvl >= 18 ? 9 : lvl >= 14 ? 7.5 : lvl >= 10 ? 6 : lvl >= 6 ? 4.5 : 3;
        speed += monkBonus;
        parts.push(`Movimento Sem Armadura (+${monkBonus} m)`);
      } else if (cid === "shinobi" && lvl >= 2 && acInfo.armorCategory !== "Pesada" && acInfo.armorCategory !== "Média") {
        const shBonus = lvl >= 14 ? 6 : lvl >= 6 ? 4.5 : 3;
        speed += shBonus;
        parts.push(`Passo Shinobi (+${shBonus} m)`);
      } else if (cid === "patrulheiro" && lvl >= 6 && acInfo.armorCategory !== "Pesada") {
        speed += 3;
        parts.push("Errante Patrulheiro (+3 m)");
      }
    });

    // Postura Ágil do Lutador
    if (ch.classState && ch.classState.lutadorStance === "agil" && !parts.some((x) => norm(x).includes("agil"))) {
      speed += 3;
      parts.push("Postura Ágil (+3 m)");
    }

    // Talento Veloz / Móvel (+3 m)
    if (hasFeat(p, "veloz") || hasFeat(p, "Veloz") || hasFeat(p, "movel") || hasFeat(p, "Móvel")) {
      speed += 3;
      parts.push("Talento Veloz (+3 m)");
    }

    // Penalidade por FOR insuficiente em Armadura Pesada ou Escudo Pesado
    if (acInfo.strPenalty) {
      speed -= 3;
      parts.push("FOR insuficiente na Armadura (−3 m)");
    }

    // Penalidade de Sobrecarga (via encumbrance-engine)
    const enc = getEncumbrance();
    const encState = enc && typeof enc.getEncumbranceState === "function" ? enc.getEncumbranceState(p) : null;
    if (encState && encState.isOverloaded) {
      if (encState.isImmobilized) {
        speed = Math.min(speed, 1.5);
        parts.push("Peso Excessivo (teto 1,5 m)");
      } else if (encState.speedPenaltyMeters > 0) {
        speed -= encState.speedPenaltyMeters;
        parts.push(`${encState.label} (−${encState.speedPenaltyMeters} m)`);
      }
    }

    // Penalidade de Exaustão 5.5e (−1,5 m por nível)
    const exh = Math.max(0, Math.min(6, parseInt(ch.exhaustion, 10) || 0));
    if (exh > 0) {
      const exhPen = exh * 1.5;
      speed -= exhPen;
      parts.push(`Exaustão Nv.${exh} (−${exhPen} m)`);
    }

    // Condições que zeram o deslocamento
    const activeConds = (ch.conditions || []).map(norm);
    const zeroCond = activeConds.find((c) => ZERO_SPEED_CONDITIONS.includes(c));
    let blocked = false;
    if (zeroCond) {
      speed = 0;
      blocked = true;
      parts.push(`Condição ${zeroCond} (0 m)`);
    } else if (activeConds.includes("lento") || activeConds.includes("lentidao")) {
      speed = Math.max(0, speed - 3);
      parts.push("Lentidão (−3 m)");
    }

    const finalSpeed = Math.max(0, Math.round(speed * 10) / 10);
    const breakdown = parts.join(" • ");

    const store = getStore();
    if (store && typeof store.updateCachedVitals === "function") {
      store.updateCachedVitals(p, { speed: finalSpeed, speedBreakdown: breakdown });
    }

    return {
      speed: finalSpeed,
      baseMeters,
      breakdown,
      blocked
    };
  }

  /* --------------------------------------------------------------------------
     5. PROFICIÊNCIAS, POSSE FÍSICA DE FERRAMENTAS/INSTRUMENTOS & 6 BANCADAS
     -------------------------------------------------------------------------- */
  function isProficientWithItem(profile, item) {
    const p = resolveProfile(profile);
    if (!p || !p.character || !item) return false;
    if (isGm()) return true;

    const ch = p.character;
    const profText = norm(ch.armorWeaponProfs || "");
    const classesList = Array.isArray(ch.classes) ? ch.classes : [];
    const def = resolveCatalogEquipment(item) || item;

    const kind = def.itemKind || item.category || "weapon";
    const itemName = norm(def.name || item.name);

    // Checagem nominal direta no texto de proficiências da ficha
    if (itemName && profText.includes(itemName)) return true;

    // Coleta todas as proficiências declaradas nos módulos das classes do personagem
    const clsProfStr = classesList.map((ce) => {
      const co = getClassObj(ce && ce.classId);
      if (!co) return "";
      return norm(`${co.armorProf || ""} ${co.weaponProf || ""} ${(co.extraWeaponProfs || []).join(" ")}`);
    }).join(" ") + " " + profText;

    if (kind === "shield" || def.group === "Escudos") {
      return clsProfStr.includes("escudo");
    }

    if (kind === "armor" || def.group === "Armaduras") {
      if (def.isArmorPiece) return true; // Peça de Armadura conta como leve/livre
      const cat = norm(def.armorCategory || item.armorCategory || "leve");
      if (clsProfStr.includes("todas")) return true;
      if (cat.includes("pesad")) return clsProfStr.includes("pesad");
      if (cat.includes("medi")) return clsProfStr.includes("medi") || clsProfStr.includes("pesad");
      return clsProfStr.includes("leve") || clsProfStr.includes("medi") || clsProfStr.includes("pesad");
    }

    if (kind === "focus" || def.group === "Focos") {
      return classesList.some((ce) => {
        const co = getClassObj(ce && ce.classId);
        return co && co.casterType && co.casterType !== "none";
      }) || Boolean(p.spells && p.spells.manualCaster);
    }

    // Armas (Simples, Marciais, Arma de Fogo)
    const wpProf = norm(def.proficiency || "");
    if (wpProf.includes("fogo") || def.group === "Fogo") {
      return clsProfStr.includes("fogo") || hasClass(p, "artifice") || hasFeat(p, "atirador");
    }
    if (wpProf.includes("marcial")) {
      if (clsProfStr.includes("marcia")) return true;
      // Ladino/Bardo/Monge: armas leves/acuidade específicas
      if (def.hasAcuidade && clsProfStr.includes("acuidade")) return true;
      if (def.isLight && clsProfStr.includes("leve")) return true;
      return false;
    }
    return clsProfStr.includes("simple") || clsProfStr.includes("todas") || classesList.length > 0;
  }

  function hasToolProficiency(profile, toolIdOrKeyword) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return false;
    const q = norm(toolIdOrKeyword);
    const list = (p.character.toolProfs || []).map(norm);
    return list.some((t) => t === q || t.includes(q) || q.includes(t));
  }

  function hasInstrumentProficiency(profile, instIdOrKeyword) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return false;
    const q = norm(instIdOrKeyword);
    const list = (p.character.instrumentProfs || []).map(norm);
    const tools = (p.character.toolProfs || []).map(norm);
    return list.concat(tools).some((t) => t === q || t.includes(q) || q.includes(t));
  }

  function hasPhysicalTool(profile, toolIds, keywords) {
    const p = resolveProfile(profile);
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) return false;
    const ids = (Array.isArray(toolIds) ? toolIds : [toolIds]).filter(Boolean).map(norm);
    const kws = (Array.isArray(keywords) ? keywords : [keywords]).filter(Boolean).map(norm);

    return p.inventory.items.some((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      const tid = norm(it.toolId || it.instrumentId || "");
      const nm = norm(it.name || "");
      if (tid && ids.includes(tid)) return true;
      return kws.some((kw) => kw && nm.includes(kw));
    });
  }

  /**
   * Trava Dupla das 6 Bancadas (B7.3 / B7.4):
   * Exige proficiência na ferramenta/ofício + posse física do kit no Inventário.
   */
  function checkWorkbenchAccess(workbenchKey, profile) {
    const p = resolveProfile(profile);
    const req = WORKBENCH_REQUIREMENTS[workbenchKey];
    if (!req) return { ok: false, hasProf: false, hasPhysical: false, reason: "Bancada desconhecida." };

    if (isGm() || hasGmOverride(p, `bancada:${workbenchKey}`)) {
      return { ok: true, hasProf: true, hasPhysical: true, bypassedByGm: true, reason: "" };
    }
    if (!p) return { ok: false, hasProf: false, hasPhysical: false, reason: "Nenhum perfil ativo." };

    // Restrição exclusiva de classe (Bancada de Artífice / Xamã)
    if (Array.isArray(req.allowClassesOnly) && req.allowClassesOnly.length) {
      const okClass = req.allowClassesOnly.some((cid) => hasClass(p, cid));
      if (!okClass) {
        return {
          ok: false,
          hasProf: false,
          hasPhysical: false,
          reason: "Esta bancada é exclusiva para Artífices ou Xamãs."
        };
      }
    }

    const hasClassProf = Array.isArray(req.allowClassesProf) && req.allowClassesProf.some((cid) => hasClass(p, cid));
    const artBypass = Boolean(req.allowArtificerBypassProf && hasClass(p, "artifice"));
    const hasProf = hasClassProf || artBypass ||
      req.toolIds.some((tid) => hasToolProficiency(p, tid)) ||
      req.toolKeywords.some((kw) => hasToolProficiency(p, kw));

    const hasPhysical = hasPhysicalTool(p, req.toolIds, req.toolKeywords);

    if (!hasProf && !hasPhysical) {
      return {
        ok: false,
        hasProf: false,
        hasPhysical: false,
        reason: `Exige proficiência e posse física da ferramenta no Inventário para usar ${req.name}.`
      };
    }
    if (!hasProf) {
      return {
        ok: false,
        hasProf: false,
        hasPhysical: true,
        reason: `Você possui a ferramenta na mochila, mas falta proficiência para operar ${req.name}.`
      };
    }
    if (!hasPhysical) {
      return {
        ok: false,
        hasProf: true,
        hasPhysical: false,
        reason: `Você tem proficiência, mas precisa portar o kit físico no Inventário para operar ${req.name}.`
      };
    }

    return { ok: true, hasProf: true, hasPhysical: true, reason: "" };
  }

  /**
   * Regra da Campanha: Ramo Marrom (Coringa) é visível e utilizável APENAS
   * por Curandeiro Nv. 10+ (ou no Modo Mestre).
   */
  function canUseBrownBranch(profile) {
    if (isGm()) return true;
    return hasClass(profile, "curandeiro", 10);
  }

  /* --------------------------------------------------------------------------
     6. PRÉ-REQUISITOS DE MULTICLASSE, TALENTOS & DESPERTAR DE RELÍQUIAS
     -------------------------------------------------------------------------- */
  function checkMulticlassPrereq(profile, targetClassId) {
    const p = resolveProfile(profile);
    if (!p || !targetClassId) return { ok: false, reason: "Classe inválida." };
    if (isGm() || hasGmOverride(p, `multiclass:${targetClassId}`)) {
      return { ok: true, bypassedByGm: true, reason: "" };
    }

    const { finals } = getEffectiveAttributes(p);
    const checkOne = (cid) => {
      const cls = getClassObj(cid);
      if (!cls || !cls.multiclassPrereq) return { ok: true };
      const pr = cls.multiclassPrereq;
      if (pr.anyOf && Array.isArray(pr.anyOf)) {
        const pass = pr.anyOf.some((a) => (finals[a] || 10) >= (pr.min || 13));
        return pass
          ? { ok: true }
          : { ok: false, reason: `${cls.name} exige ${pr.anyOf.join(" ou ")} ${pr.min || 13}+.` };
      }
      if (pr.allOf && Array.isArray(pr.allOf)) {
        const missing = pr.allOf.filter((a) => (finals[a] || 10) < (pr.min || 13));
        return !missing.length
          ? { ok: true }
          : { ok: false, reason: `${cls.name} exige ${pr.allOf.join(" e ")} ${pr.min || 13}+ (falta ${missing.join(", ")}).` };
      }
      return { ok: true };
    };

    // Verifica classe de entrada
    const enterCheck = checkOne(targetClassId);
    if (!enterCheck.ok) return enterCheck;

    // Verifica saída da classe atual primária (regra 5.5e)
    const primary = p.character.classes && p.character.classes[0];
    if (primary && norm(primary.classId) !== norm(targetClassId)) {
      const exitCheck = checkOne(primary.classId);
      if (!exitCheck.ok) return exitCheck;
    }

    return { ok: true, reason: "" };
  }

  function checkFeatPrereq(profile, feat) {
    const p = resolveProfile(profile);
    if (!p || !feat) return { ok: false, reason: "Talento inválido." };
    if (isGm() || hasGmOverride(p, `feat:${feat.id}`)) return { ok: true, bypassedByGm: true, reason: "" };

    // Não repetível já adquirido
    if (!feat.repeatable && hasFeat(p, feat.id)) {
      return { ok: false, reason: "Este talento já foi adquirido e não pode ser repetido." };
    }

    const { finals, totalLevel } = getEffectiveAttributes(p);
    const minLvl = Number(feat.minLevel) || (norm(feat.category).includes("epico") ? 19 : norm(feat.category).includes("geral") ? 4 : 1);
    if (totalLevel < minLvl) {
      return { ok: false, reason: `Exige Nível ${minLvl}+ (você está no Nível ${totalLevel}).` };
    }

    if (feat.reqAttr && typeof feat.reqAttr === "object") {
      if (Array.isArray(feat.reqAttr.anyOf)) {
        const minVal = Number(feat.reqAttr.min) || 13;
        if (!feat.reqAttr.anyOf.some((a) => (finals[a] || 10) >= minVal)) {
          return { ok: false, reason: `Exige ${feat.reqAttr.anyOf.join(" ou ")} ${minVal}+.` };
        }
      }
    }

    if (feat.reqSpellcasting) {
      const isCaster = (p.character.classes || []).some((ce) => {
        const co = getClassObj(ce && ce.classId);
        return co && co.casterType && co.casterType !== "none";
      }) || Boolean(p.spells && p.spells.manualCaster);
      if (!isCaster) return { ok: false, reason: "Exige característica Conjuração ou Magia de Pacto." };
    }

    if (feat.reqFightingStyle) {
      const hasFS = hasClass(p, "guerreiro", 1) || hasClass(p, "paladino", 2) || hasClass(p, "patrulheiro", 2) || hasClass(p, "lutador", 1);
      if (!hasFS) return { ok: false, reason: "Exige característica Estilo de Luta." };
    }

    return { ok: true, reason: "" };
  }

  function checkRelicAwakening(profile, itemId, targetGrau) {
    const p = resolveProfile(profile);
    const store = getStore();
    if (!p || !store || !itemId) return { ok: false, reason: "Item inválido." };

    const g = Math.max(1, Math.min(5, parseInt(targetGrau, 10) || 1));
    const totalLvl = store.getProfileTotalLevel(p);
    const reqLvl = RELIC_LEVEL_GATES[g] || 4;
    const rec = store.getRelicRecord(itemId, p);
    const curGrau = Number(rec && rec.grau) || 0;

    if (g < curGrau && !isGm()) {
      return { ok: false, reason: "O Despertar de Relíquia é irreversível. Apenas o Mestre pode reverter." };
    }
    if (g > curGrau + 1 && !isGm()) {
      return { ok: false, reason: `Desperte primeiro o Grau ${curGrau + 1} antes de avançar para o Grau ${g}.` };
    }
    if (totalLvl < reqLvl && !isGm() && !hasGmOverride(p, `relic:${itemId}:g${g}`)) {
      return { ok: false, reason: `Grau ${g} exige Nível ${reqLvl}+ (atual: Nível ${totalLvl}).` };
    }

    // Regra Anti-Combo: no máximo 1 Relíquia em Grau II+ simultaneamente
    if (g >= 2) {
      const sum = store.getAwakenedItemsSummary(p);
      const otherG2 = sum.grau2PlusIds.find((id) => id !== itemId);
      if (otherG2 && !isGm() && !hasGmOverride(p, "anticombo")) {
        return { ok: false, reason: "Regra Anti-Combo: apenas 1 Relíquia pode estar desperta em Grau II+ simultaneamente." };
      }
    }

    return { ok: true, reason: "" };
  }

  /* --------------------------------------------------------------------------
     7. ZERO-SPOILER DE COMPANHEIROS & FORMA SELVAGEM (FIX B5.4)
     -------------------------------------------------------------------------- */
  function getCompanionEligibility(profile) {
    const p = resolveProfile(profile);
    if (!p) {
      return {
        hasTab: false,
        canFamiliar: false,
        canPactChain: false,
        canWildShape: false,
        wildShapeMaxCr: 0,
        wildShapeAllowSwim: false,
        wildShapeAllowFly: false,
        canRangerBeast: false,
        canSteed: false,
        canArtificerConstruct: false,
        canSummonSpell: false,
        allowedTitleTags: []
      };
    }

    const druLvl = getClassLevel(p, "druida");
    const druSub = norm(getSubclass(p, "druida"));
    const xamLvl = getClassLevel(p, "xama");
    const xamSub = norm(getSubclass(p, "xama"));
    const brxLvl = getClassLevel(p, "bruxo");
    const palLvl = getClassLevel(p, "paladino");
    const patLvl = getClassLevel(p, "patrulheiro");
    const patSub = norm(getSubclass(p, "patrulheiro"));
    const artLvl = getClassLevel(p, "artifice");
    const magLvl = getClassLevel(p, "mago");

    const canWildShape = druLvl >= 2 || (xamLvl >= 3 && xamSub.includes("best"));
    let wildShapeMaxCr = 0;
    if (druLvl >= 2) {
      const isMoon = druSub.includes("lua");
      if (isMoon) wildShapeMaxCr = Math.max(1, Math.floor(druLvl / 3));
      else wildShapeMaxCr = druLvl >= 8 ? 1 : druLvl >= 4 ? 0.5 : 0.25;
    } else if (xamLvl >= 3 && xamSub.includes("best")) {
      wildShapeMaxCr = xamLvl >= 12 ? 2 : xamLvl >= 6 ? 1 : 0.5;
    }
    const wildShapeAllowSwim = druLvl >= 4 || xamLvl >= 6;
    const wildShapeAllowFly = druLvl >= 8 || xamLvl >= 10;

    const allKnownSpells = [
      ...((p.spells && p.spells.preparedIds) || []),
      ...((p.spells && p.spells.spellbookIds) || []),
      ...((p.spells && p.spells.extraAlwaysPrepared) || [])
    ].map(norm);

    const hasFamiliarSpell = magLvl >= 1 || allKnownSpells.some((s) => s.includes("familiar"));
    const invocs = ((p.spells && p.spells.invocationIds) || []).map(norm);
    const canPactChain = brxLvl >= 1 && invocs.some((i) => i.includes("corrente"));
    const canSteed = palLvl >= 5 || allKnownSpells.some((s) => s.includes("montaria"));
    const canRangerBeast = patLvl >= 3 && (patSub.includes("fera") || patSub.includes("besta"));
    const canArtificerConstruct = artLvl >= 3;
    const canSummonSpell = allKnownSpells.some((s) => s.includes("invocar") || s.includes("conjurar") || s.includes("animar"));

    const allowedTitleTags = [];
    if (hasTitle(p, "Fidalgo Eterno")) allowedTitleTags.push("title_gold_dragon");
    if (hasTitle(p, "Exército de Um Só")) allowedTitleTags.push("title_warrior");
    if (hasTitle(p, "Matador de Dragões")) allowedTitleTags.push("title_giant");

    const hasOwned = Array.isArray(p.companions) && p.companions.length > 0;
    const hasTab = isGm() || hasOwned || hasFamiliarSpell || canPactChain || canWildShape ||
      canRangerBeast || canSteed || canArtificerConstruct || canSummonSpell || allowedTitleTags.length > 0;

    return {
      hasTab,
      canFamiliar: hasFamiliarSpell || canPactChain,
      canPactChain,
      canWildShape,
      wildShapeMaxCr,
      wildShapeAllowSwim,
      wildShapeAllowFly,
      canRangerBeast,
      canSteed,
      canArtificerConstruct,
      canSummonSpell,
      allowedTitleTags
    };
  }

  /**
   * B5.4: O jogador SEMPRE pode visualizar as estatísticas completas de seus
   * próprios companheiros ativos, além das criaturas elegíveis no catálogo Zero-Spoiler.
   */
  function canViewFullCompanionStats(creatureId, profile) {
    if (isGm()) return true;
    const p = resolveProfile(profile);
    if (!p || !creatureId) return false;
    const owned = Array.isArray(p.companions) && p.companions.some((c) => c && (c.creatureId === creatureId || c.id === creatureId));
    return owned;
  }

  function isCreatureVisibleToPlayer(creature, profile) {
    if (!creature) return false;
    if (isGm()) return true;
    const p = resolveProfile(profile);
    if (!p) return false;

    // B5.4: Criatura já pertencente ao jogador é sempre visível por completo
    if (canViewFullCompanionStats(creature.id, p)) return true;

    const el = getCompanionEligibility(p);
    const tags = Array.isArray(creature.playerTags) ? creature.playerTags : [];

    if (tags.includes("mount_common")) return true;
    if (tags.includes("familiar") && el.canFamiliar) return true;
    if (tags.includes("pact_chain_familiar") && el.canPactChain) return true;
    if (tags.includes("ranger_companion") && el.canRangerBeast) return true;
    if (tags.includes("steed_spell") && el.canSteed) return true;
    if (tags.includes("artificer_construct") && el.canArtificerConstruct) return true;
    if (tags.includes("summon_spell") && el.canSummonSpell) return true;
    if (el.allowedTitleTags.some((t) => tags.includes(t))) return true;

    if (tags.includes("wild_shape") && el.canWildShape) {
      const cr = Number(creature.crNum != null ? creature.crNum : creature.cr) || 0;
      if (cr > el.wildShapeMaxCr) return false;
      if (creature.hasFly && !el.wildShapeAllowFly) return false;
      if (creature.hasSwim && !el.wildShapeAllowSwim) return false;
      return true;
    }

    return false;
  }

  /* --------------------------------------------------------------------------
     8. EXCEÇÕES DA MESA ("DECISÃO DO MESTRE") & CERIMÔNIA DE DESBLOQUEIO
     -------------------------------------------------------------------------- */
  function hasGmOverride(profile, ruleId) {
    const p = resolveProfile(profile);
    if (!p || !p.character || !p.character.gmOverrides || !ruleId) return false;
    return Boolean(p.character.gmOverrides[ruleId]);
  }

  function grantGmOverride(ruleId, title, reason, profile) {
    if (!isGm()) return { ok: false, reason: "Exclusivo do Modo Mestre." };
    const p = resolveProfile(profile);
    const store = getStore();
    if (!p || !store || !ruleId) return { ok: false, reason: "Dados inválidos." };

    if (!p.character.gmOverrides) p.character.gmOverrides = {};
    p.character.gmOverrides[ruleId] = {
      ruleId,
      title: String(title || ruleId),
      reason: String(reason || "Autorizado pelo Mestre."),
      grantedAt: store.nowShortBr()
    };
    store.save(`gm:override:${ruleId}`);
    store.emit("gm:override-changed", { profileId: p.id, ruleId, active: true });
    return { ok: true };
  }

  function revokeGmOverride(ruleId, profile) {
    if (!isGm()) return { ok: false, reason: "Exclusivo do Modo Mestre." };
    const p = resolveProfile(profile);
    const store = getStore();
    if (!p || !store || !ruleId) return { ok: false, reason: "Dados inválidos." };

    if (p.character.gmOverrides && ruleId in p.character.gmOverrides) {
      delete p.character.gmOverrides[ruleId];
      store.save(`gm:revoke-override:${ruleId}`);
      store.emit("gm:override-changed", { profileId: p.id, ruleId, active: false });
    }
    return { ok: true };
  }

  function showUnlockMoment(cfg) {
    const sh = global.LIVRO_ALMA_SHELL;
    const o = cfg || {};
    if (sh && typeof sh.openDialog === "function") {
      sh.openDialog(`${o.icon || "✨"} ${o.title || "Marco Desbloqueado"}`, `
        <div class="parchment-box" style="text-align:center; padding:1rem;">
          <div style="font-size:2.4rem; margin-bottom:0.35rem;">${esc(o.icon || "✨")}</div>
          ${o.kicker ? `<div class="mini-label" style="margin-bottom:0.25rem;">${esc(o.kicker)}</div>` : ""}
          <h3 style="margin:0.2rem 0 0.5rem;">${esc(o.title || "")}</h3>
          ${o.desc ? `<p style="font-size:0.92rem;">${esc(o.desc)}</p>` : ""}
          ${o.reason ? `<blockquote style="margin:0.6rem auto 0; font-style:italic;">"${esc(o.reason)}"</blockquote>` : ""}
        </div>
      `, "modal-sm");
    } else if (sh && typeof sh.toast === "function") {
      sh.toast(`${o.icon || "✨"} <strong>${esc(o.title || "")}</strong>`);
    }
  }

  /* --------------------------------------------------------------------------
     9. ASSINATURA REATIVA AUTOMÁTICA (B3.1 & B3.2) & EXPORTAÇÃO GLOBAL
     -------------------------------------------------------------------------- */
  function recalcAllVitals(profile) {
    const p = resolveProfile(profile);
    if (!p) return null;
    const ac = computeAC(p);
    const spd = computeSpeed(p);
    return { ac, speed: spd };
  }

  function bindReactiveVitals() {
    if (boundReactive) return;
    const store = getStore();
    if (!store || typeof store.on !== "function") return;
    boundReactive = true;

    store.on("ac:recalc", (ev) => {
      computeAC(ev && ev.profile ? ev.profile : store.getActiveProfile());
    });
    store.on("speed:recalc", (ev) => {
      computeSpeed(ev && ev.profile ? ev.profile : store.getActiveProfile());
    });
    store.on("store:ready", () => {
      const active = store.getActiveProfile();
      if (active) recalcAllVitals(active);
    });
  }

  bindReactiveVitals();

  global.LIVRO_ALMA_PREREQ = {
    ATTRS,
    RELIC_LEVEL_GATES,
    WORKBENCH_REQUIREMENTS,

    // Inicialização & recálculo reativo
    init: bindReactiveVitals,
    recalcAllVitals,
    computeAC,
    computeSpeed,
    getEffectiveAttributes,

    // Consultas de personagem
    getMod,
    getClassLevel,
    getSubclass,
    hasClass,
    hasFeat,
    hasTitle,
    resolveCatalogEquipment,
    getMaterialBonusForItem,

    // Proficiências & Bancadas
    isProficientWithItem,
    hasToolProficiency,
    hasInstrumentProficiency,
    hasPhysicalTool,
    checkWorkbenchAccess,
    canUseBrownBranch,

    // Pré-requisitos & Relíquias
    checkMulticlassPrereq,
    checkFeatPrereq,
    checkRelicAwakening,

    // Companheiros Zero-Spoiler (B5.4)
    getCompanionEligibility,
    canViewFullCompanionStats,
    isCreatureVisibleToPlayer,

    // Decisão do Mestre & Cerimônia
    hasGmOverride,
    grantGmOverride,
    revokeGmOverride,
    showUnlockMoment
  };
})(window);
