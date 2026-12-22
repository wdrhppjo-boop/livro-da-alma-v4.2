/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 73: BANCADA 5 — COZINHA MONSTRUOSA
   Arquivo: data/bancadas/cozinha.js
   Dependência: data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
   Conteúdo (100% fiel ao PDF Cozinheiro Págs. 29–42):
     - 6 Portes de Criaturas → Porções de Refeições
     - 11 Temperos Metamágicos (d12 Menu do Caos + ingredientes de Ramos)
     - 21 Mutações Culinárias (14 Benéficas + 7 Maléficas, de Fraca a Nv.20)
     - Tabela de Condensado Arcano (Mixologista: 3/7/14/21/30 dias)
     - Motor de Preparo com validade automática de 24h ligada ao ⏳ Relógio
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_BANCADAS;
  if (!hub || typeof hub.registerBench !== "function") {
    console.error("LIVRO_ALMA_BANCADAS não encontrado. Carregue registro-bancadas.js antes de cozinha.js.");
    return;
  }

  const CREATURE_SIZE_MEALS = [
    { size: "Miúdo",   meals: 1,    examples: "Rato, Pseudodragão" },
    { size: "Pequeno", meals: 3,    examples: "Polvo, Cocatriz" },
    { size: "Médio",   meals: 8,    examples: "Caranguejo Gigante, Cabra" },
    { size: "Grande",  meals: 20,   examples: "Hipogrifo, Alce" },
    { size: "Enorme",  meals: 100,  examples: "Dragão Adulto, Elefante" },
    { size: "Imenso",  meals: 9999, examples: "Kraken, Tarrasque (Incontável)" }
  ];

  const METAMAGIC_SPICES = [
    { id: "essencia_mutagenica",     d12: 1,  craftDC: 14, name: "Essência Mutagênica",     ingredients: { amarelo: 1, verde: 1, roxo: 1, laranja: 1 }, effect: "+1 mutação extra Fraca ou Média na refeição/petiscos." },
    { id: "fermento_arcanogastrico", d12: 2,  craftDC: 16, name: "Fermento Arcanogástrico", ingredients: { vermelho: 1, azul: 1, branco: 1, preto: 1 }, effect: "Nv.1–4 libera 1 Média; Nv.5–12 libera 1 Forte; Nv.13+ permite até 2 Fortes!" },
    { id: "nectar_desejo",           d12: 3,  craftDC: 12, name: "Néctar do Desejo",        ingredients: { diff3: 1 }, effect: "+1 na CD de Degustação da refeição/petisco." },
    { id: "condimento_persistente",  d12: 4,  craftDC: 13, name: "Condimento Persistente",  ingredients: { roxo: 1, laranja: 1, verde: 1 }, effect: "Refeição: dobra duração (+1 uso se limitado). Petiscos: dura 3 rodadas (em vez de 2)." },
    { id: "tempero_fartura",         d12: 5,  craftDC: 13, name: "Tempero da Fartura",      ingredients: { vermelho: 1, amarelo: 1, verde: 1 }, effect: "Ao fracionar em Petiscos, soma +1 dado de petiscos extra." },
    { id: "condimento_aerodinamico", d12: 6,  craftDC: 13, name: "Condimento Aerodinâmico", ingredients: { azul: 1, roxo: 1, verde: 1 }, effect: "Petiscos: Vantagem no ataque à distância para arremessar e alcance +9 m." },
    { id: "essencia_curativa",       d12: 7,  craftDC: 11, isStarterDefault: true, name: "Essência Curativa",  ingredients: { vermelho: 1, azul: 1 }, effect: "Qualquer alimento/bebida/poção: recupera PV iguais ao BP." },
    { id: "essencia_protetora",      d12: 8,  craftDC: 11, isStarterDefault: true, name: "Essência Protetora", ingredients: { amarelo: 1, laranja: 1 }, effect: "Qualquer alimento/bebida/poção: concede PV Temporários iguais ao BP." },
    { id: "pimenta_ardida",          d12: 9,  craftDC: 12, name: "Pimenta Ardida",          ingredients: { vermelho: 1, laranja: 1 }, effect: "Refeição: 1d12 Fogo/turno por BP rodadas. Petisco: 1d8 + BP Fogo imediato." },
    { id: "menta_fria",              d12: 10, craftDC: 12, name: "Menta Fria",              ingredients: { azul: 1, roxo: 1 }, effect: "Refeição: 1d12 Frio/turno por BP rodadas. Petisco: 1d8 + BP Frio imediato." },
    { id: "aroma_toxico",            d12: 11, craftDC: 12, name: "Aroma Tóxico",            ingredients: { amarelo: 1, verde: 1 }, effect: "Refeição: 1d12 Veneno/turno por BP rodadas. Petisco: 1d8 + BP Veneno imediato." }
  ];

  const SPICES_BY_ID = {};
  METAMAGIC_SPICES.forEach((s) => { SPICES_BY_ID[s.id] = s; });

  const CULINARY_MUTATIONS = [
    // 14 Benéficas
    { id: "pericia_selvagem",     kind: "Benéfica", tier: "Fraco",               minCookLevel: 1,  duration: "1 hora",    name: "Perícia Selvagem",           effect: "Proficiência em 1 perícia da criatura (ou Especialização se já tiver; ou Vantagem se já tiver Especialização)." },
    { id: "sentidos_selvagens",   kind: "Benéfica", tier: "Fraco/Médio",         minCookLevel: 1,  duration: "1 hora",    name: "Sentidos Selvagens",         effect: "Fraco: Visão Escuro 18 m, Percepção às Cegas 3 m ou Sismoconsciência 3 m. Médio: alcance total da criatura." },
    { id: "respiracao_adapt",     kind: "Benéfica", tier: "Fraco",               minCookLevel: 1,  duration: "1 hora",    name: "Respiração Adaptativa",      effect: "Aquática, Anfíbia, Meios não usuais (fumaça/cinzas) ou Sem respiração." },
    { id: "forca_superior",       kind: "Benéfica", tier: "Fraco",               minCookLevel: 1,  duration: "1 hora",    name: "Força Superior",             effect: "Dobra capacidade de carga e limites de empurrar/arrastar/levantar." },
    { id: "desloc_selvagens",     kind: "Benéfica", tier: "Médio",               minCookLevel: 5,  duration: "1 hora",    name: "Deslocamentos Selvagens",    effect: "Ganha 1 deslocamento da criatura (Natação, Escalada, Escavação ou Voo)." },
    { id: "resistencia_selvagem", kind: "Benéfica", tier: "Médio",               minCookLevel: 5,  duration: "1 hora",    name: "Resistência Selvagem",       effect: "Proficiência em 1 TR da criatura (dobra BP se já tiver; Vantagem se já dobrava)." },
    { id: "resistencia_dano",     kind: "Benéfica", tier: "Médio",               minCookLevel: 5,  duration: "1 hora",    name: "Resistência a Dano",         effect: "Adquire Resistência a 1 tipo de dano que a criatura resistia." },
    { id: "armas_naturais",       kind: "Benéfica", tier: "Médio",               minCookLevel: 5,  duration: "1 hora",    name: "Armas Naturais",             effect: "Manifesta garras/presas/tentáculos (FOR ou DES, proficiente): 1d8 (1–4), 1d10 (5–10), 2d6 (11–16), 2d8 (17–20)." },
    { id: "resiliencia_cond",     kind: "Benéfica", tier: "Médio",               minCookLevel: 5,  duration: "1 hora",    name: "Resiliência a Condição",     effect: "Vantagem em TR contra 1 condição à qual a criatura era imune." },
    { id: "area_ofensivo",        kind: "Benéfica", tier: "Médio",               minCookLevel: 5,  duration: "1 uso/1h",  name: "Efeito em Área Ofensivo",    effect: "Ação (1 uso): versão contida do sopro/área da criatura (CD Degustação; 2d6→3d6 Nv.5→4d6 Nv.11→5d6 Nv.17)." },
    { id: "homeostase_adapt",     kind: "Benéfica", tier: "Médio",               minCookLevel: 5,  duration: "1 hora",    name: "Homeostase Adaptativa",      effect: "Imune a TR/Exaustão por clima severo/marcha/fome/sede e cura 1 Exaustão climática." },
    { id: "pele_escamosa",        kind: "Benéfica", tier: "Médio",               minCookLevel: 5,  duration: "1 hora",    name: "Pele Escamosa",              effect: "Armadura Natural sem armadura: CA = 12 + DES (aceita escudo)." },
    { id: "imunidade_elemental",  kind: "Benéfica", tier: "Forte",               minCookLevel: 13, duration: "2 rodadas", name: "Imunidade Elemental",        effect: "Imunidade a 1 tipo de dano ao qual a criatura era imune até o fim da próxima rodada." },
    { id: "creme_de_la_creme",    kind: "Benéfica", tier: "Incalculável (Nv.20)",minCookLevel: 20, duration: "1 hora",    name: "Crème de la Crème",          effect: "Concede 1 uso de uma Ação Lendária ou Resistência Lendária da criatura!" },
    // 7 Maléficas
    { id: "empecilho",            kind: "Maléfica", tier: "Fraco",               minCookLevel: 1,  duration: "10 min",    name: "Empecilho",                  effect: "Desvantagem em 1 perícia escolhida." },
    { id: "impedimento",          kind: "Maléfica", tier: "Fraco",               minCookLevel: 1,  duration: "10 min",    name: "Impedimento",                effect: "Manco (−3 m e Desv. Acrobacia), Ofuscado (Cego), Voz Falha (sem Verbal) ou Surdez Parcial (Surdo)." },
    { id: "marcado_cheiro",       kind: "Maléfica", tier: "Fraco",               minCookLevel: 1,  duration: "10 min",    name: "Marcado pelo Cheiro",        effect: "Odor forte: Vantagem para rastreá-lo; Desvantagem em Furtividade contra olfato." },
    { id: "bioluminescencia",     kind: "Maléfica", tier: "Fraco",               minCookLevel: 1,  duration: "10 min",    name: "Bioluminescência Indiscreta",effect: "Brilha 3 m (+3 m penumbra); não pode se esconder em escuridão." },
    { id: "vulnerab_induzida",    kind: "Maléfica", tier: "Médio",               minCookLevel: 5,  duration: "10 min",    name: "Vulnerabilidade Induzida",   effect: "Alvo sofre Vulnerabilidade a 1 dano (ou perde Resistência / Imunidade vira Resistência)." },
    { id: "reflexos_lentos",      kind: "Maléfica", tier: "Médio",               minCookLevel: 5,  duration: "10 min",    name: "Reflexos Lentos",            effect: "Desvantagem em 1 tipo de Teste de Resistência escolhido." },
    { id: "sem_polegares",        kind: "Maléfica", tier: "Forte",               minCookLevel: 13, duration: "2 rodadas", name: "Sem Polegares",              effect: "1 membro superior vira asa/nadadeira/tentáculo: sem armas 2 mãos, ½ empurrar/puxar e sem Somático." }
  ];

  const CONDENSADO_ARCANO_DAYS = { comum: 3, incomum: 7, raro: 14, muito_raro: 21, lendario: 30 };

  function checkKitchenAccess(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const reasons = [];
    if (!p || !p.character) return { ok: false, hasProf: false, hasPhys: false, reasons: ["Selecione um personagem."] };
    const hasProf = hub.hasToolProficiency(p, "utensilios_cozinheiro");
    const hasPhys = hub.hasPhysicalToolInInventory(p, "utensilios_cozinheiro");
    if (!hasProf) reasons.push("Exige classe Cozinheiro, Talento Iniciado em Cozinha Mágica/Chef ou proficiência em Utensílios de Cozinheiro.");
    if (opts.checkInventory !== false && !hasPhys) reasons.push("Você precisa portar Utensílios de Cozinheiro no Inventário.");
    return { ok: reasons.length === 0, hasProf, hasPhys, requiredToolId: "utensilios_cozinheiro", reasons };
  }

  function getEligibleCulinaryMutations(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const cookLvl = hub.getClassLevel(p, "cozinheiro");
    const hasInit = hub.hasFeatId(p, "iniciado_cozinha_magica") || hub.hasFeatId(p, "iniciado_em_cozinha_magica");
    const effLvl = cookLvl > 0 ? cookLvl : (hasInit ? 1 : 0);
    if (opts.includeLocked || hub.isGmUnlocked()) return CULINARY_MUTATIONS.slice();
    if (effLvl <= 0) return [];
    return CULINARY_MUTATIONS.filter((m) => effLvl >= (Number(m.minCookLevel) || 1));
  }

  function getCookSnackDice(cookLevel) {
    const lvl = Number(cookLevel) || 1;
    if (lvl >= 16) return "5d4";
    if (lvl >= 12) return "4d4";
    if (lvl >= 8)  return "3d4";
    if (lvl >= 4)  return "2d4";
    return "1d4";
  }

  function getTastingDC(profile) {
    const p = hub.getProfile(profile);
    const attrs = hub.getEffectiveAttrs(p);
    return 8 + hub.getBP(p) + hub.getMod(attrs.CON);
  }

  function rollChaosMenu() {
    const d12 = hub.rollDie(12);
    if (d12 === 12) return { d12, spice: null, chooseAny: true, label: "12 — Escolha qualquer Tempero Metamágico!" };
    const spice = METAMAGIC_SPICES.find((s) => s.d12 === d12) || METAMAGIC_SPICES[0];
    return { d12, spice, chooseAny: false, label: `${d12} — ${spice.name}` };
  }

  function cookMonsterMeal(cfg, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    if (!p || !st) return { ok: false, reason: "Nenhum perfil ativo." };

    const access = checkKitchenAccess(p, opts);
    if (!access.ok && !hub.isGmUnlocked()) return { ok: false, reason: access.reasons.join(" • ") };

    const creatureName = String((cfg && cfg.creatureName) || "Criatura").trim();
    const isSnack = Boolean(cfg && cfg.asSnacks);
    const mutationIds = Array.isArray(cfg && cfg.mutationIds) ? cfg.mutationIds : [];
    const spiceIds = Array.isArray(cfg && cfg.spiceIds) ? cfg.spiceIds : [];

    // Consome ramos dos Temperos Metamágicos aplicados
    for (let i = 0; i < spiceIds.length; i++) {
      const sp = SPICES_BY_ID[spiceIds[i]];
      if (!sp) continue;
      if (!hub.isGmUnlocked() && !hub.knowsRecipe("cozinha", sp.id, p)) {
        return { ok: false, reason: `Tempero desconhecido: aprenda "${sp.name}" antes de usar.` };
      }
      if (opts.consumeStock !== false) {
        const spent = hub.consumeHerbStock(p, sp.ingredients, opts);
        if (!spent.ok) return { ok: false, reason: `${sp.name}: ${spent.reason}` };
      }
    }

    const cookLvl = Math.max(1, hub.getClassLevel(p, "cozinheiro"));
    let qty = 1;
    if (isSnack) {
      const diceCount = Math.min(5, Math.floor(cookLvl / 4) + 1) + (spiceIds.includes("tempero_fartura") ? 1 : 0);
      qty = 0;
      for (let i = 0; i < diceCount; i++) qty += hub.rollDie(4);
    }

    const mutNames = mutationIds.map((id) => (CULINARY_MUTATIONS.find((m) => m.id === id) || {}).name).filter(Boolean);
    const spNames = spiceIds.map((id) => (SPICES_BY_ID[id] || {}).name).filter(Boolean);
    const dc = getTastingDC(p) + (spiceIds.includes("nectar_desejo") ? 1 : 0);
    const nowHrs = (global.LIVRO_ALMA_TIME && typeof global.LIVRO_ALMA_TIME.getTotalHours === "function")
      ? global.LIVRO_ALMA_TIME.getTotalHours()
      : 0;

    const dishName = `${isSnack ? "Petiscos" : "Refeição Mágica"} de ${creatureName}`;
    const item = st.addItemToInventory({
      name: dishName,
      category: "consumable",
      subType: isSnack ? "cook_snack" : "cook_meal",
      qty,
      weightKg: isSnack ? 0.1 : 0.5,
      valuePo: 5,
      expiresAtTotalHours: nowHrs + 24,
      containerId: "cont_mochila",
      desc: `[Validade 24h • CD Degustação ${dc}]${mutNames.length ? ` Mutações: ${mutNames.join(", ")}.` : ""}${spNames.length ? ` Temperos: ${spNames.join(", ")}.` : ""}`
    }, p);

    st.save("bancada:cozinha-prato");
    return {
      ok: true,
      qty,
      dc,
      item,
      summary: `🍲 Preparou ${qty}× ${dishName} (CD ${dc} • validade 24h)!`
    };
  }

  hub.registerRecipeDomain("cozinha", {
    label: "Cozinha Monstruosa (Temperos)",
    catalog: METAMAGIC_SPICES,
    byId: SPICES_BY_ID,
    starterDefaults: ["essencia_curativa", "essencia_protetora"],
    benchKey: "cozinha",
    computeAllowance(prof) {
      const access = checkKitchenAccess(prof, { checkInventory: false });
      if (!access.ok) return { eligible: false, totalFreePicks: 0, nonDefaultKnown: 0, remainingFreePicks: 0, allKnownByClass: false };
      const attrs = hub.getEffectiveAttrs(prof);
      const milestones = [5, 9, 13, 17].filter((m) => hub.getTotalLevel(prof) >= m).length;
      const base = Math.max(1, 1 + Math.max(hub.getMod(attrs.CON), hub.getMod(attrs.SAB))) + (hub.getClassLevel(prof, "cozinheiro") >= 1 ? 2 : 0);
      const known = hub.getKnownRecipes("cozinha", prof);
      const nonDef = known.filter((id) => !["essencia_curativa", "essencia_protetora"].includes(id)).length;
      return { eligible: true, totalFreePicks: base + milestones, nonDefaultKnown: nonDef, remainingFreePicks: Math.max(0, (base + milestones) - nonDef), allKnownByClass: false };
    }
  });

  const COZINHA_API = {
    name: "Bancada de Cozinha Monstruosa",
    icon: "🍲",
    order: 5,
    requiredToolIds: ["utensilios_cozinheiro"],
    CREATURE_SIZE_MEALS,
    METAMAGIC_SPICES,
    SPICES_BY_ID,
    COOKING_RECIPES: METAMAGIC_SPICES,
    CULINARY_MUTATIONS,
    CONDENSADO_ARCANO_DAYS,
    checkAccess: checkKitchenAccess,
    getEligibleCulinaryMutations,
    getCookSnackDice,
    getTastingDC,
    rollChaosMenu,
    cookMonsterMeal
  };

  hub.registerBench("cozinha", COZINHA_API);

  Object.assign(hub, {
    CREATURE_SIZE_MEALS,
    METAMAGIC_SPICES,
    SPICES_BY_ID,
    COOKING_RECIPES: METAMAGIC_SPICES,
    CULINARY_MUTATIONS,
    CONDENSADO_ARCANO_DAYS,
    canAccessKitchenBench: checkKitchenAccess,
    getEligibleCulinaryMutations,
    getCookSnackDice,
    getTastingDC,
    rollChaosMenu
  });

  global.LIVRO_ALMA_COZINHA = COZINHA_API;
})(window);
