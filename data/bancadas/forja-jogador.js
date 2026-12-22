/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 69: BANCADA 1 — FORJA DO JOGADOR
   Arquivo: data/bancadas/forja-jogador.js
   Dependências:
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS — lido dinamicamente)
     - data/armas/registro.js (GRIMORIO_ARMAS — lido dinamicamente)
   Regras da Campanha (Fix B7.4):
     - Jogadores podem forjar APENAS materiais Tier D e C (Tiers B, A, S, SS e
       SA são exclusivos dos Artesãos NPC na Oficina).
     - PROIBIÇÃO ABSOLUTA de Modificações Estruturais por jogadores (100%
       exclusivas da Oficina NPC).
     - Exige proficiência + posse física da ferramenta compatível com a família
       do material (Metal→Ferreiro, Vegetal→Carpinteiro/Entalhador,
       Geológico→Joalheiro, Orgânico→Coureiro).
     - Teste de Êxito obrigatório (0 níveis de Forjador); Artífice reduz a CD
       pelo próprio Bônus de Proficiência (−BP).
     - Reparo de Campanha: recupera +1 de durabilidade (até 0) por 2 PO / 2h.
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_BANCADAS;
  if (!hub || typeof hub.registerBench !== "function") {
    console.error("LIVRO_ALMA_BANCADAS não encontrado. Carregue registro-bancadas.js antes de forja-jogador.js.");
    return;
  }

  const PLAYER_FORGE_TIERS = ["D", "C"];
  const FORGE_BASE_DC = { D: 12, C: 15, B: 18, A: 22, S: 26 };

  const FAMILY_TOOLS = {
    "Metal":     { toolIds: ["ferramentas_ferreiro"], label: "Ferramentas de Ferreiro", attr: "FOR" },
    "Vegetal":   { toolIds: ["ferramentas_carpinteiro", "ferramentas_entalhador"], label: "Ferramentas de Carpinteiro ou Entalhador", attr: "DES" },
    "Geológico": { toolIds: ["ferramentas_joalheiro"], label: "Ferramentas de Joalheiro", attr: "INT" },
    "Orgânico":  { toolIds: ["ferramentas_coureiro"], label: "Ferramentas de Coureiro", attr: "DES" }
  };

  const ALL_FORGE_TOOL_IDS = [
    "ferramentas_ferreiro",
    "ferramentas_carpinteiro",
    "ferramentas_entalhador",
    "ferramentas_joalheiro",
    "ferramentas_coureiro",
    "ferramentas_funileiro"
  ];

  function getMatApi() { return global.GRIMORIO_MATERIAIS || null; }
  function getArmApi() { return global.GRIMORIO_ARMAS || null; }
  function getStore()  { return global.LIVRO_ALMA_STORE || null; }

  function checkForgeBenchAccess(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    if (!p || !p.character) return { ok: false, hasProf: false, hasPhys: false, reasons: ["Selecione um personagem."] };

    let hasProf = false;
    let hasPhys = false;
    let matchedTool = null;

    for (let i = 0; i < ALL_FORGE_TOOL_IDS.length; i++) {
      const tid = ALL_FORGE_TOOL_IDS[i];
      const pOk = hub.hasToolProficiency(p, tid);
      const fOk = hub.hasPhysicalToolInInventory(p, tid);
      if (pOk) hasProf = true;
      if (fOk) hasPhys = true;
      if (pOk && (opts.checkInventory === false || fOk)) {
        matchedTool = tid;
        break;
      }
    }

    const reasons = [];
    if (!hasProf) reasons.push("Exige proficiência em Ferramentas de Ferreiro, Carpinteiro, Entalhador, Joalheiro ou Coureiro.");
    if (opts.checkInventory !== false && !hasPhys) reasons.push("Você precisa portar a ferramenta artesanal fisicamente no Inventário.");
    if (hasProf && hasPhys && !matchedTool) {
      reasons.push("A ferramenta no Inventário precisa corresponder a uma ferramenta em que você possua proficiência.");
    }

    return { ok: Boolean(matchedTool), hasProf, hasPhys, matchedTool, reasons };
  }

  function getForgeDC(matOrId, profile) {
    const matApi = getMatApi();
    const mat = typeof matOrId === "string"
      ? (matApi && typeof matApi.getById === "function" ? matApi.getById(matOrId) : { id: matOrId, tier: "C", family: "Metal" })
      : matOrId;
    const tier = (mat && mat.tier) || "C";
    const baseDC = FORGE_BASE_DC[tier] || 15;
    const isArtifice = hub.getClassLevel(profile, "artifice") >= 1;
    const bp = hub.getBP(profile);
    const reduction = isArtifice ? bp : 0;
    const finalDC = Math.max(5, baseDC - reduction);

    return {
      baseDC,
      bp,
      isArtifice,
      artificeReduction: reduction,
      finalDC,
      summary: isArtifice
        ? `CD ${finalDC} (base ${baseDC} − BP ${bp} de Artífice)`
        : `CD ${finalDC} (teste obrigatório de êxito)`
    };
  }

  function getAvailableMaterialsForPlayer(profile) {
    const matApi = getMatApi();
    const list = (matApi && Array.isArray(matApi.LIST)) ? matApi.LIST : [];
    const p = hub.getProfile(profile);
    const gm = hub.isGmUnlocked();

    return list.filter((m) => {
      if (!m || !PLAYER_FORGE_TIERS.includes(m.tier)) return false;
      if (gm) return true;
      const req = FAMILY_TOOLS[m.family];
      if (!req) return false;
      return req.toolIds.some((tid) => hub.hasToolProficiency(p, tid));
    });
  }

  function canPlayerForgeItem(weaponOrId, matOrId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const matApi = getMatApi();
    const armApi = getArmApi();

    const mat = typeof matOrId === "string"
      ? (matApi && typeof matApi.getById === "function" ? matApi.getById(matOrId) : null)
      : matOrId;
    const weapon = typeof weaponOrId === "string"
      ? (armApi && typeof armApi.resolveItem === "function" ? armApi.resolveItem(weaponOrId) : null)
      : weaponOrId;

    if (!p) return { ok: false, reasons: ["Nenhum perfil ativo."] };
    if (!weapon) return { ok: false, reasons: ["Equipamento base inválido."] };
    if (!mat) return { ok: false, reasons: ["Material inválido."] };

    const reasons = [];
    if (!PLAYER_FORGE_TIERS.includes(mat.tier)) {
      reasons.push(`Materiais Tier ${mat.tier} são exclusivos dos Artesãos NPC na Oficina.`);
    }

    const req = FAMILY_TOOLS[mat.family] || FAMILY_TOOLS["Metal"];
    const hasProf = hub.isGmUnlocked() || req.toolIds.some((tid) => hub.hasToolProficiency(p, tid));
    const hasPhys = hub.isGmUnlocked() || opts.checkInventory === false || req.toolIds.some((tid) => hub.hasPhysicalToolInInventory(p, tid));

    if (!hasProf) reasons.push(`Exige proficiência em ${req.label} para trabalhar ${mat.family}.`);
    if (!hasPhys) reasons.push(`Você precisa portar ${req.label} no Inventário.`);

    const basePo = Math.max(1, Number(weapon.costPo || weapon.pricePo) || 5);
    const mult = Math.max(1, Number(mat.costMult) || 1);
    const rawMaterialCostPo = Math.max(0.5, Math.round((basePo * mult * 0.5) * 100) / 100);
    const craftHours = Math.max(8, Math.ceil((basePo * mult) / 5) * 4);
    const dcInfo = getForgeDC(mat, p);

    return {
      ok: reasons.length === 0,
      reasons,
      weapon,
      material: mat,
      requiredTool: req,
      rawMaterialCostPo,
      marketValuePo: Math.round(basePo * mult),
      craftHours,
      dcInfo
    };
  }

  function executePlayerForge(weaponId, matId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const st = getStore();
    const chk = canPlayerForgeItem(weaponId, matId, p, opts);
    if (!chk.ok || !st) {
      return { ok: false, success: false, reason: (chk.reasons || ["Forja indisponível."]).join(" • ") };
    }

    // Cobra 50% em matéria-prima (exceto se GM isentar)
    if (!opts.freeCost) {
      const pay = st.spendMoney(chk.rawMaterialCostPo, "po", { profile: p, reason: "bancada:forja" });
      if (!pay.ok) return { ok: false, success: false, reason: pay.reason };
    }

    const attrs = hub.getEffectiveAttrs(p);
    const attrKey = chk.requiredTool.attr || "FOR";
    const attrMod = hub.getMod(attrs[attrKey]);
    const bp = chk.dcInfo.bp;
    const bonus = attrMod + bp;

    const d20 = hub.rollDie(20);
    const total = d20 + bonus;
    const isCrit = d20 === 20;
    const isFumble = d20 === 1;
    const success = isCrit || (!isFumble && total >= chk.dcInfo.finalDC);

    let createdItem = null;
    if (success) {
      const w = chk.weapon;
      const m = chk.material;
      const itemPayload = {
        name: `${w.name} (${m.name})`,
        category: "equip",
        weaponId: w.itemKind === "weapon" ? w.id : null,
        armorId: w.itemKind === "armor" ? w.id : null,
        shieldId: w.itemKind === "shield" ? w.id : null,
        focusId: w.itemKind === "focus" ? w.id : null,
        materialId: m.id,
        qty: 1,
        weightKg: Number(w.weightKg) || 1,
        valuePo: chk.marketValuePo,
        nonStackable: true,
        containerId: "cont_mochila",
        desc: `Forjado pelo personagem em ${m.name} (Tier ${m.tier})${isCrit ? " • Acabamento Impecável (20 Natural)" : ""}.`
      };
      createdItem = st.addItemToInventory(itemPayload, p);
      if (isCrit && createdItem && st.ensureRelicRecord) {
        const rec = st.ensureRelicRecord(createdItem.id, p);
        if (rec) {
          rec.materials = [m.id];
          rec.isMasterwork = true;
        }
      }
      st.save("bancada:forja-sucesso");
    } else {
      st.save("bancada:forja-falha");
    }

    if (opts.advanceTime && global.LIVRO_ALMA_TIME && typeof global.LIVRO_ALMA_TIME.advanceHours === "function") {
      global.LIVRO_ALMA_TIME.advanceHours(chk.craftHours, { reason: "bancada:forja" });
    }

    return {
      ok: true,
      success,
      isCrit,
      isFumble,
      d20,
      attrKey,
      bonus,
      total,
      dc: chk.dcInfo.finalDC,
      costPo: chk.rawMaterialCostPo,
      craftHours: chk.craftHours,
      item: createdItem,
      summary: isCrit
        ? `🌟 20 NATURAL na Forja (${total} vs CD ${chk.dcInfo.finalDC})! ${chk.weapon.name} (${chk.material.name}) forjado com acabamento Obra-Prima!`
        : (success
          ? `⚒️ Sucesso na Forja (${d20}+${bonus}=${total} vs CD ${chk.dcInfo.finalDC})! ${chk.weapon.name} (${chk.material.name}) adicionado à mochila.`
          : (isFumble
            ? `💥 1 NATURAL na Forja! A peça rachou e os ${chk.rawMaterialCostPo} po em matéria-prima foram perdidos.`
            : `⚠️ Falha na Forja (${d20}+${bonus}=${total} vs CD ${chk.dcInfo.finalDC}). Matéria-prima perdida.`))
    };
  }

  function executeFieldRepair(itemId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const st = getStore();
    if (!p || !st || !itemId) return { ok: false, reason: "Equipamento inválido." };

    const access = checkForgeBenchAccess(p, opts);
    if (!access.ok && !hub.isGmUnlocked()) {
      return { ok: false, reason: access.reasons.join(" • ") };
    }

    const invItem = (p.inventory && p.inventory.items || []).find((x) => x && x.id === itemId);
    const rec = st.getRelicRecord(itemId, p);
    const curPen = Number((rec && rec.durabilityPenalty) || (invItem && invItem.durabilityPenalty) || 0);
    if (!invItem) return { ok: false, reason: "Item não encontrado no Inventário." };
    if (curPen >= 0) return { ok: false, reason: "Este equipamento já está com durabilidade intacta (0)." };

    const repairCost = Number(opts.costPo != null ? opts.costPo : 2);
    if (!opts.freeCost && repairCost > 0) {
      const pay = st.spendMoney(repairCost, "po", { profile: p, reason: "bancada:reparo" });
      if (!pay.ok) return { ok: false, reason: pay.reason };
    }

    const nextPen = Math.min(0, curPen + 1);
    invItem.durabilityPenalty = nextPen;
    if (rec) rec.durabilityPenalty = nextPen;

    st.save("bancada:reparo");
    st.notifyVitalsRecalc(p, "bancada:reparo");
    return {
      ok: true,
      newPenalty: nextPen,
      costPo: repairCost,
      summary: `🔧 Reparo concluído em ${invItem.name} (desgaste ${curPen} → ${nextPen}) por ${repairCost} po.`
    };
  }

  const FORJA_API = {
    name: "Forja do Jogador (Tiers D e C)",
    icon: "⚒️",
    order: 1,
    requiredToolIds: ALL_FORGE_TOOL_IDS,
    PLAYER_FORGE_TIERS,
    FORGE_BASE_DC,
    FAMILY_TOOLS,
    allowPlayerModifications: false, // Proibição absoluta #012
    checkAccess: checkForgeBenchAccess,
    getForgeDC,
    getAvailableMaterialsForPlayer,
    canPlayerForgeItem,
    executePlayerForge,
    executeFieldRepair
  };

  hub.registerBench("forja", FORJA_API);
  global.LIVRO_ALMA_FORJA_JOGADOR = FORJA_API;
})(window);
