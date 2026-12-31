/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 4, ENTREGA 4.1: MOTOR DE EXTRAÇÃO DE CRIATURAS
   Arquivo: data/mestre/extracao-criaturas.js
   Exportação Global: window.LIVRO_ALMA_EXTRACAO
   Dependências (lidas dinamicamente):
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS — 68 Materiais)
     - data/bancadas/cozinha.js (LIVRO_ALMA_COZINHA — Porções & Mutações)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS — 60 Ingredientes)
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE)
   Funcionalidades v7.0:
     - Perfil de colheita dinâmico para qualquer uma das 2.373 criaturas
     - 4 camadas integradas: Materiais de Forja (68), Ingredientes de Venenos
       (60), Cortes Culinários (Porções por Porte + Mutações sugeridas) e
       Ramos / Orbes de Essência compatíveis com o ND
     - Teste de Extração CSPRNG com perícia recomendada, tempo por porte,
       bónus de 20 Natural e entrega direta ao Inventário (desbloqueando
       materiais Zero-Spoiler automaticamente) ou pacote QR (LA4:LOOT)
   ============================================================================ */

(function (global) {
  "use strict";

  const TYPE_PROFILES = {
    aberracao: {
      skill: "Arcanismo", altSkill: "Medicina",
      kitLabel: "Kit de Alquimista ou Ferramentas de Joalheiro",
      edible: false, edibleNote: "Carne aberrante instável — exige Cozinheiro Nv. 5+ ou Purificar Alimentos.",
      orbCategory: "arcano", herbColors: ["roxo", "preto"]
    },
    besta: {
      skill: "Sobrevivência", altSkill: "Natureza",
      kitLabel: "Ferramentas de Coureiro ou Utensílios de Cozinheiro",
      edible: true, edibleNote: "Carne natural própria para Refeições Mágicas e Petiscos.",
      orbCategory: "marcial", herbColors: []
    },
    celestial: {
      skill: "Religião", altSkill: "Arcanismo",
      kitLabel: "Ferramentas de Joalheiro ou Suprimentos de Calígrafo",
      edible: false, edibleNote: "Essência celestial dissipa-se em luz; extrai-se penas, icor ou fragmentos cristalinos.",
      orbCategory: "divino", herbColors: ["branco", "amarelo"]
    },
    constructo: {
      skill: "Investigação", altSkill: "Arcanismo",
      kitLabel: "Ferramentas de Ferreiro ou Funileiro",
      edible: false, edibleNote: "Estrutura inorgânica — excelente fonte de ligas metálicas, núcleos e gemas.",
      orbCategory: "defesa", herbColors: []
    },
    corruptor: {
      skill: "Arcanismo", altSkill: "Religião",
      kitLabel: "Ferramentas de Ferreiro ou Kit de Venenos",
      edible: false, edibleNote: "Icor infernal/abissal tóxico — aproveitável em forja profana e venenos raros.",
      orbCategory: "arcano", herbColors: ["vermelho", "preto"]
    },
    dragao: {
      skill: "Natureza", altSkill: "Sobrevivência",
      kitLabel: "Ferramentas de Coureiro ou Ferreiro",
      edible: true, edibleNote: "Iguaria lendária — carne dracónica rica em mutações elementais!",
      orbCategory: "universal", herbColors: ["vermelho", "branco"]
    },
    elemental: {
      skill: "Arcanismo", altSkill: "Natureza",
      kitLabel: "Kit de Alquimista ou Ferramentas de Joalheiro",
      edible: false, edibleNote: "Matéria elemental pura — estabiliza-se em cristais, gelo/brasa eterna ou Elementium.",
      orbCategory: "arcano", herbColors: ["azul", "vermelho"]
    },
    feerico: {
      skill: "Natureza", altSkill: "Arcanismo",
      kitLabel: "Kit de Herbalismo ou Ferramentas de Entalhador",
      edible: true, edibleNote: "Tecidos feéricos aromáticos — ótimo rendimento para mutações sensoriais e ramos.",
      orbCategory: "arcano", herbColors: ["verde", "azul", "branco"]
    },
    gigante: {
      skill: "Sobrevivência", altSkill: "Medicina",
      kitLabel: "Ferramentas de Coureiro ou Carpinteiro",
      edible: true, edibleNote: "Ossos densos e cortes fartos de alto vigor físico.",
      orbCategory: "marcial", herbColors: []
    },
    humanoide: {
      skill: "Medicina", altSkill: "Investigação",
      kitLabel: "Kit de Medicina ou Ferramentas de Ladrão",
      edible: false, edibleNote: "Extração anatómica não recomendada — foco em saque de equipamento, sangue (Hematologia) ou toxinas portadas.",
      orbCategory: "marcial", herbColors: []
    },
    limo: {
      skill: "Natureza", altSkill: "Arcanismo",
      kitLabel: "Kit de Alquimista (frascos de vidro reforçado)",
      edible: false, edibleNote: "Gelatina cáustica — coletada em frascos para ácidos, óleos e venenos.",
      orbCategory: "arcano", herbColors: ["verde", "laranja"]
    },
    monstruosidade: {
      skill: "Sobrevivência", altSkill: "Natureza",
      kitLabel: "Ferramentas de Coureiro ou Kit de Venenos",
      edible: true, edibleNote: "Fonte clássica da Cozinha Monstruosa — grande variedade de mutações!",
      orbCategory: "marcial", herbColors: []
    },
    morto_vivo: {
      skill: "Religião", altSkill: "Medicina",
      kitLabel: "Kit de Venenos ou Ferramentas de Joalheiro",
      edible: false, edibleNote: "Tecidos necrosados impróprios para consumo — foco em ossos tratados, sais e toxinas.",
      orbCategory: "arcano", herbColors: ["preto", "roxo"]
    },
    planta: {
      skill: "Natureza", altSkill: "Sobrevivência",
      kitLabel: "Kit de Herbalismo ou Ferramentas de Carpinteiro",
      edible: true, edibleNote: "Rica em ramos herbais, seivas alquímicas e madeiras vivas.",
      orbCategory: "universal", herbColors: ["verde", "amarelo", "laranja"]
    }
  };

  const SIZE_HARVEST_META = {
    miudo:   { label: "Miúdo",   minutes: 10, qtyMult: 1, meatKg: 0.5, meals: 1 },
    pequeno: { label: "Pequeno", minutes: 15, qtyMult: 1, meatKg: 1.5, meals: 3 },
    medio:   { label: "Médio",   minutes: 20, qtyMult: 1, meatKg: 3.0, meals: 8 },
    grande:  { label: "Grande",  minutes: 30, qtyMult: 2, meatKg: 6.0, meals: 20 },
    enorme:  { label: "Enorme",  minutes: 45, qtyMult: 3, meatKg: 12.0, meals: 100 },
    imenso:  { label: "Imenso",  minutes: 60, qtyMult: 4, meatKg: 20.0, meals: 9999 }
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES & UTILITÁRIOS SEGUROS
     -------------------------------------------------------------------------- */
  function getMatApi()  { return global.GRIMORIO_MATERIAIS || null; }
  function getCookApi() { return global.LIVRO_ALMA_COZINHA || null; }
  function getVenApi()  { return global.LIVRO_ALMA_VENENOS || null; }
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getEcon()    { return global.LIVRO_ALMA_ECONOMY || null; }
  function getTime()    { return global.LIVRO_ALMA_TIME || null; }
  function getDice()    { return global.LIVRO_ALMA_DICE || null; }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const dice = getDice();
    if (dice && typeof dice.rollDie === "function") return dice.rollDie(s);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function parseCrNum(crVal) {
    if (typeof crVal === "number" && Number.isFinite(crVal)) return crVal;
    const s = String(crVal == null ? "0" : crVal).trim();
    if (s === "1/8") return 0.125;
    if (s === "1/4") return 0.25;
    if (s === "1/2") return 0.5;
    const n = parseFloat(s.replace(",", "."));
    return Number.isFinite(n) ? n : 0;
  }

  function resolveTypeKey(rawType) {
    const t = norm(rawType);
    if (t.includes("aberr")) return "aberracao";
    if (t.includes("besta") || t.includes("beast")) return "besta";
    if (t.includes("celest")) return "celestial";
    if (t.includes("construct")) return "constructo";
    if (t.includes("corrupt") || t.includes("fiend") || t.includes("demon") || t.includes("diab")) return "corruptor";
    if (t.includes("drag")) return "dragao";
    if (t.includes("element")) return "elemental";
    if (t.includes("feer") || t.includes("fey") || t.includes("fada")) return "feerico";
    if (t.includes("gigant") || t.includes("giant")) return "gigante";
    if (t.includes("human")) return "humanoide";
    if (t.includes("limo") || t.includes("ooze")) return "limo";
    if (t.includes("monstr")) return "monstruosidade";
    if (t.includes("morto") || t.includes("undead")) return "morto_vivo";
    if (t.includes("plant") || t.includes("fung")) return "planta";
    return "monstruosidade";
  }

  function resolveSizeKey(rawSize) {
    const s = norm(rawSize);
    if (s.includes("miud") || s.includes("tiny")) return "miudo";
    if (s.includes("pequen") || s.includes("small")) return "pequeno";
    if (s.includes("grand") || s.includes("large")) return "grande";
    if (s.includes("enorm") || s.includes("huge")) return "enorme";
    if (s.includes("imens") || s.includes("coloss") || s.includes("gargant")) return "imenso";
    return "medio";
  }

  function getCrTierBand(crNum) {
    if (crNum >= 18) return { tier: "S", orgSuffix: "s", orbTier: "muito_raro", baseDC: 20 };
    if (crNum >= 12) return { tier: "A", orgSuffix: "a", orbTier: "raro",       baseDC: 17 };
    if (crNum >= 6)  return { tier: "B", orgSuffix: "b", orbTier: "incomum",    baseDC: 14 };
    if (crNum >= 1)  return { tier: "C", orgSuffix: "c", orbTier: "comum",      baseDC: 12 };
    return                  { tier: "C", orgSuffix: "c", orbTier: null,         baseDC: 10 };
  }

  /* --------------------------------------------------------------------------
     2. MOTOR DE DETEÇÃO DE MATERIAIS DE FORJA (68 MATERIAIS)
     -------------------------------------------------------------------------- */
  function buildMonsterHaystack(mon) {
    const parts = [
      mon.name, mon.en, mon.type, mon.tag, mon.senses, mon.speed, mon.lore,
      (mon.habitats || []).join(" "),
      (mon.resistances || []).join(" "),
      (mon.immunities || []).join(" "),
      (mon.conditionImmunities || []).join(" "),
      (mon.traits || []).map((t) => `${t.name} ${t.desc}`).join(" "),
      (mon.actions || []).map((a) => `${a.name} ${a.dmgType || ""} ${a.desc}`).join(" ")
    ];
    return norm(parts.join(" "));
  }

  function resolveForgeMaterialsForMonster(mon, typeKey, crNum, band, sizeMeta) {
    const matApi = getMatApi();
    if (!matApi || !matApi.BY_ID) return [];

    const hay = buildMonsterHaystack(mon);
    const nameN = norm(`${mon.name || ""} ${mon.en || ""}`);
    const ids = [];
    const pushMat = (matId, note, dcBonus) => {
      const m = matApi.BY_ID[matId];
      if (!m || ids.some((x) => x.mat.id === m.id)) return;
      const unitValuePo = Math.max(5, Math.round((Number(m.costMult) || 1) * 18));
      ids.push({
        mat: m,
        qty: m.tier === "S" ? 1 : Math.min(3, Math.max(1, Math.ceil(sizeMeta.qtyMult / 2))),
        dc: Math.min(26, band.baseDC + (dcBonus || 0)),
        unitValuePo,
        note: note || `Matéria-prima extraída de ${mon.name}`
      });
    };

    // Caso lendário especial: Tarrasque
    if (nameN.includes("tarrasque")) {
      pushMat("ossos_tarrasque", "Carapaça e ossos titânicos indestrutíveis (Tier S).", 4);
      pushMat("couro_escamas_s", "Placas dérmicas reflexivas de Tarrasque.", 2);
      return ids;
    }

    const isArthropod = /aranh|escorp|inset|besour|ankheg|remorhaz|umber|formig|vesp|abelh|caranguej|lagost|centopei|drider|thri-kreen|quitin|spider|scorpion|beetle|crab|wasp|mantis|chitin/i.test(hay);
    const isAquatic = /aquat|marinh|ocean|costa|abolete|sahuagin|kraken|tritao|sereia|tubarao|polvo|lula|coral|natacao|natação|swim|water|sea/i.test(hay);
    const isFire = /fogo|chama|lava|magma|vulc|igneo|salamandr|efreeti|balor|phoenix|fenix|fire|flame/i.test(hay);
    const isCold = /frio|gelo|glacial|neve|artico|yeti|remorhaz|frost|ice|cold|white dragon|dragao branco/i.test(hay);
    const isPsychic = /psiquic|mental|mente|devorador|ilithid|abolete|beholder|observador|gith|psychic|mind/i.test(hay);
    const isFungus = /fungo|cogumelo|esporo|myconid|miconide|shrieker|violet fungus|mofo/i.test(hay);

    // 1. Materiais primários por tipo de criatura
    if (typeKey === "dragao") {
      pushMat(`couro_escamas_${band.orgSuffix}`, `Escamas dracónicas puras (Tier ${band.tier}).`, 0);
      pushMat(`ossos_${band.orgSuffix}`, `Ossos e presas de dragão (Tier ${band.tier}).`, 1);
      if (isFire && crNum >= 10) pushMat(crNum >= 17 ? "piroclasto_vorthal" : "fragmento_igneo_vorthal", "Glândula ígnea cristalizada do sopro.", 2);
      if (isCold && crNum >= 6) pushMat("gelo_eterno", "Cristais de gelo perpétuo da garganta dracónica.", 2);
    } else if (typeKey === "besta" || typeKey === "monstruosidade" || typeKey === "gigante") {
      if (isArthropod && crNum >= 2) {
        pushMat("quitina", "Placas leves de exoesqueleto quitinoso (dobra duração de venenos).", 0);
      } else {
        pushMat(`couro_escamas_${band.orgSuffix}`, `Couro, peles ou escamas tratáveis (Tier ${band.tier}).`, 0);
      }
      pushMat(`ossos_${band.orgSuffix}`, `Ossos, presas ou chifres aproveitáveis (Tier ${band.tier}).`, 0);
      if (isAquatic && crNum >= 3) pushMat(crNum >= 6 ? "coral" : "coral_morto", "Calcificação marinha incrustada.", 1);
    } else if (typeKey === "planta") {
      if (isFungus) {
        pushMat("fungo_viventis", "Micélio vivo regenerável (gera munições e repara-se à luz).", 1);
      } else if (crNum >= 14) {
        pushMat("hera_lunar", "Ramos vivos de flora ancestral (Tier S).", 3);
      } else if (crNum >= 9) {
        pushMat("samambaia_metamorfica", "Fibras vegetais metamórficas vivas (Tier A).", 2);
      } else if (crNum >= 5) {
        pushMat("freixo", "Madeira densa de criatura vegetal (Tier B).", 0);
      } else {
        pushMat("bronzewood", "Casca vegetal endurecida resistente à umidade.", 0);
      }
      if (crNum >= 6) pushMat("madeira_da_alma", "Cerne espiritual coletado do núcleo vegetal.", 1);
    } else if (typeKey === "feerico") {
      pushMat(crNum >= 14 ? "hera_lunar" : (crNum >= 8 ? "samambaia_metamorfica" : "madeira_da_alma"), "Essência silvestre condensada.", 1);
      if (crNum >= 10) pushMat("pedra_lunar", "Fragmento lunar feérico anti-metamorfos.", 2);
    } else if (typeKey === "constructo") {
      if (crNum >= 15) pushMat("adamante", "Placas indestrutíveis recuperadas do chassi (Tier S).", 3);
      else if (crNum >= 10) pushMat("mithral", "Ligas leves de precisão arcana (Tier A).", 2);
      else if (crNum >= 5) pushMat("aco", "Chaparia temperada de constructo (Tier B).", 0);
      else pushMat("ferro", "Peças metálicas e engrenagens reaproveitáveis.", 0);
      if (/pedra|argila|golem de pedra|estatu|gargul|stone|clay/i.test(hay)) {
        pushMat(crNum >= 10 ? "pedra_ana_refinada" : "pedra_ana", "Blocos líticos de núcleo animado.", 1);
      }
      if (/cristal|vidro|crystal|glass/i.test(hay)) pushMat("glass_steel", "Lascas translúcidas de vidro-aço.", 2);
    } else if (typeKey === "elemental") {
      if (crNum >= 14) pushMat("elementium", "Núcleo metálico vivo imbuído de espírito elemental (Tier S).", 3);
      if (isFire) pushMat(crNum >= 12 ? "piroclasto_vorthal" : "brasa_eterna", "Núcleo ígneo perpétuo.", 1);
      else if (isCold) pushMat("gelo_eterno", "Cristal de gelo perpétuo.", 1);
      else if (isAquatic) pushMat("argila_elukiana", "Sedimento elemental de água moldável.", 1);
      else pushMat(crNum >= 12 ? "quartzo_inercia" : "silex_cinetico_adormecido", "Núcleo mineral cinético.", 1);
    } else if (typeKey === "corruptor") {
      pushMat("aco_verde_baatoriano", "Liga infernal leve colhida de armaduras ou chifres corrompidos.", 1);
      if (crNum >= 14) pushMat("aco_negro", "Metal sombrio absorvedor de elementos (Tier S).", 3);
      else if (crNum >= 6) pushMat(`ossos_${band.orgSuffix}`, "Ossos e chifres profanos.", 1);
    } else if (typeKey === "morto_vivo") {
      pushMat(`ossos_${band.orgSuffix}`, `Ossos imbuídos de energia necrótica (Tier ${band.tier}).`, 0);
      if (crNum >= 5) pushMat("sal_cristalizado", "Cristais funerários preservados (anti-mortos-vivos).", 1);
      if (crNum >= 14) pushMat("ebano", "Estilhaços de ébano fúnebre (Tier S).", 3);
    } else if (typeKey === "aberracao") {
      pushMat(crNum >= 14 ? "deep_crystal_alpha" : (crNum >= 7 ? "deep_crystal" : "cristal_estigio"), "Cristal psiónico formado no sistema nervoso aberrante.", 2);
      if (crNum >= 12) pushMat("starmetal", "Fragmento meteórico do Reino Distante.", 3);
    } else if (typeKey === "celestial") {
      pushMat(crNum >= 14 ? "starmetal" : (crNum >= 8 ? "starstone" : "prata_alquimica"), "Resíduo astral ou prata purificada.", 2);
    } else if (typeKey === "limo") {
      pushMat("obsidiana", "Fragmentos vitrificados não digeridos no interior do limo.", 0);
      if (crNum >= 8) pushMat("virestal", "Nódulo metálico poroso resistente a ácidos.", 2);
    } else if (typeKey === "humanoide") {
      if (crNum >= 6) pushMat("aco", "Sucata de aço temperado das armas/armaduras quebradas.", 0);
      else pushMat("ferro", "Peças metálicas reaproveitáveis do equipamento.", 0);
    }

    // Bónus secundário por afinidade especial (caso não tenha entrado ainda)
    if (isPsychic && !ids.some((x) => x.mat.id.includes("deep_crystal")) && crNum >= 6) {
      pushMat(crNum >= 15 ? "deep_crystal_alpha" : "deep_crystal", "Ressonância psiónica cristalizada.", 2);
    }

    return ids.slice(0, 3);
  }

  /* --------------------------------------------------------------------------
     3. CRUZAMENTO COM OS 60 INGREDIENTES TOXICOLÓGICOS (`venenos.js`)
     -------------------------------------------------------------------------- */
  function resolvePoisonIngredientsForMonster(mon, typeKey, crNum, band) {
    const venApi = getVenApi();
    if (!venApi || !Array.isArray(venApi.SPECIAL_INGREDIENTS)) return [];

    const hay = buildMonsterHaystack(mon);
    const nameTokens = norm(`${mon.name || ""} ${mon.en || ""}`)
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4 && !["adulto", "jovem", "anciao", "gigante", "maior", "menor", "guarda", "guerreiro", "mestre"].includes(w));

    const scored = [];
    venApi.SPECIAL_INGREDIENTS.forEach((ing) => {
      if (!ing) return;
      let score = 0;
      const crHint = Number(ing.crHint) || 0;
      const creaturesTxt = norm((ing.creatures || []).join(" "));
      const descTxt = norm(`${ing.name} ${ing.desc || ""}`);

      // Match direto por nome da criatura na lista `creatures` do ingrediente
      nameTokens.forEach((tk) => {
        if (creaturesTxt.includes(tk)) score += 10;
        else if (descTxt.includes(tk)) score += 3;
      });

      // Match por tipo/afinidade de veneno, ácido ou biologia
      if (score === 0) {
        const isVenomous = /venen|peconh|peçonh|poison|toxi|acid|ácid|esporo|paralis|petrific/i.test(hay);
        if (isVenomous && Math.abs(crNum - crHint) <= 4) {
          if (typeKey === "planta" && /planta|fungo|flor|esporo|seiva|raiz|cogumelo/i.test(`${creaturesTxt} ${descTxt}`)) score += 5;
          else if (typeKey === "morto_vivo" && /morto|espectr|lich|vampir|mumi|zumbi|ghoul/i.test(`${creaturesTxt} ${descTxt}`)) score += 5;
          else if (typeKey === "corruptor" && /demon|diab|corrupt|infernal|abiss/i.test(`${creaturesTxt} ${descTxt}`)) score += 5;
          else if (typeKey === "dragao" && /drag|wyvern|serpe/i.test(`${creaturesTxt} ${descTxt}`)) score += 5;
          else if (typeKey === "limo" && /limo|gelatin|acid|gosma/i.test(`${creaturesTxt} ${descTxt}`)) score += 5;
          else if ((typeKey === "besta" || typeKey === "monstruosidade") && /aranh|serpent|cobra|escorp|sapo|vesp|basilisc|mantic|hidra|verme/i.test(`${creaturesTxt} ${descTxt}`)) score += 4;
        }
      }

      if (score > 0) {
        scored.push({
          ingredient: ing,
          score,
          dc: Math.min(24, Math.max(11, band.baseDC + (crHint >= 10 ? 2 : 0))),
          qty: crNum >= 10 ? 2 : 1
        });
      }
    });

    scored.sort((a, b) => (b.score - a.score) || Math.abs(crNum - (a.ingredient.crHint || 0)) - Math.abs(crNum - (b.ingredient.crHint || 0)));
    return scored.slice(0, 2);
  }

  /* --------------------------------------------------------------------------
     4. CORTES CULINÁRIOS & MUTAÇÕES SUGERIDAS (`cozinha.js`)
     -------------------------------------------------------------------------- */
  function resolveCulinaryHarvest(mon, typeProfile, sizeKey, sizeMeta, crNum) {
    const cookApi = getCookApi();
    const mealsEntry = cookApi && Array.isArray(cookApi.CREATURE_SIZE_MEALS)
      ? cookApi.CREATURE_SIZE_MEALS.find((e) => norm(e.size) === norm(sizeMeta.label))
      : null;
    const meals = mealsEntry ? mealsEntry.meals : sizeMeta.meals;
    const hay = buildMonsterHaystack(mon);

    const suggestedMutations = [];
    const addMut = (id) => {
      if (suggestedMutations.includes(id)) return;
      suggestedMutations.push(id);
    };

    if (/visao no escuro|visão no escuro|cegas|sismoconsc|blindsight|tremorsense/i.test(hay)) addMut("sentidos_selvagens");
    if (/anfib|aquatic|respirar na agua|respirar na água/i.test(hay)) addMut("respiracao_adapt");
    if (/voo|natacao|natação|escalada|escavacao|escavação|fly|swim|climb|burrow/i.test(norm(mon.speed || ""))) addMut("desloc_selvagens");
    if (Array.isArray(mon.resistances) && mon.resistances.length) addMut("resistencia_dano");
    if (Array.isArray(mon.immunities) && mon.immunities.length && crNum >= 10) addMut("imunidade_elemental");
    if (Array.isArray(mon.conditionImmunities) && mon.conditionImmunities.length) addMut("resiliencia_cond");
    if (/sopro|cone|linha|explos|breath/i.test(hay)) addMut("area_ofensivo");
    if (/garra|mordida|presa|tentacul|chifre|cauda/i.test(hay)) addMut("armas_naturais");
    if (/escama|carapaca|carapaça|armadura natural/i.test(hay)) addMut("pele_escamosa");
    if (mon.isLegendary && crNum >= 15) addMut("creme_de_la_creme");
    if (!suggestedMutations.length) addMut("pericia_selvagem");

    const mutObjects = suggestedMutations.slice(0, 4).map((mid) => {
      const found = cookApi && Array.isArray(cookApi.CULINARY_MUTATIONS)
        ? cookApi.CULINARY_MUTATIONS.find((m) => m.id === mid)
        : null;
      return found ? { id: found.id, name: found.name, tier: found.tier } : { id: mid, name: mid, tier: "Fraco" };
    });

    return {
      edible: Boolean(typeProfile.edible),
      note: typeProfile.edibleNote,
      sizeLabel: sizeMeta.label,
      meals,
      mealsLabel: meals >= 9999 ? "Incontáveis (Imenso)" : `${meals} refeição(ões)`,
      meatKg: sizeMeta.meatKg,
      valuePo: Math.max(1, Math.round(meals >= 9999 ? 50 : meals * Math.max(0.5, crNum * 0.4))),
      suggestedMutations: mutObjects
    };
  }

  /* --------------------------------------------------------------------------
     5. PERFIL COMPLETO DE EXTRAÇÃO DE UMA CRIATURA
     -------------------------------------------------------------------------- */
  function getExtractionProfile(mon) {
    if (!mon) return null;
    const typeKey = resolveTypeKey(mon.type);
    const sizeKey = resolveSizeKey(mon.size);
    const typeProfile = TYPE_PROFILES[typeKey] || TYPE_PROFILES.monstruosidade;
    const sizeMeta = SIZE_HARVEST_META[sizeKey] || SIZE_HARVEST_META.medio;
    const crNum = parseCrNum(mon.crNum != null ? mon.crNum : mon.cr);
    const band = getCrTierBand(crNum);

    const materials = resolveForgeMaterialsForMonster(mon, typeKey, crNum, band, sizeMeta);
    const poisonIngredients = resolvePoisonIngredientsForMonster(mon, typeKey, crNum, band);
    const culinary = resolveCulinaryHarvest(mon, typeProfile, sizeKey, sizeMeta, crNum);

    const isEssenceSource = Boolean(
      mon.isLegendary || mon.isSpellcaster ||
      ["dragao", "aberracao", "celestial", "corruptor", "elemental", "feerico", "constructo"].includes(typeKey) ||
      crNum >= 5
    );

    const essence = (isEssenceSource && band.orbTier) ? {
      orbTier: band.orbTier,
      orbCategory: typeProfile.orbCategory || "universal",
      qty: mon.isLegendary ? 2 : 1,
      dc: Math.min(25, band.baseDC + 2),
      label: `Orbe de Essência (${band.orbTier.replace("_", " ")} • ${typeProfile.orbCategory || "universal"})`
    } : null;

    const herbs = Array.isArray(typeProfile.herbColors) && typeProfile.herbColors.length ? {
      colors: typeProfile.herbColors.slice(),
      qty: crNum >= 8 ? 2 : 1,
      dc: Math.max(10, band.baseDC - 1)
    } : null;

    const campExt = (mon.extraction && typeof mon.extraction === "object") ? mon.extraction : null;
    const campaignDrops = (campExt && Array.isArray(campExt.drops)) ? campExt.drops.map((d, idx) => Object.assign({
      id: d.id || `cdrop_${mon.id}_${idx}`,
      name: d.name || "Reagente de Campanha",
      qty: Math.max(1, Number(d.qty) || 1),
      weightKg: d.weightKg != null ? Number(d.weightKg) : 0.25,
      valuePo: Number(d.valuePo) || 50,
      desc: d.desc || "",
      source: d.source || mon.source || "Campanha: Onde dorme o Criador",
      dc: Number(d.dc || (campExt && campExt.dc) || band.baseDC)
    }, d)) : [];
    const campaignLoot = (campExt && Array.isArray(campExt.loot)) ? campExt.loot.map((l, idx) => Object.assign({
      id: l.id || `cloot_${mon.id}_${idx}`,
      name: l.name || "Espólio de Campanha",
      qty: Math.max(1, Number(l.qty) || 1),
      weightKg: l.weightKg != null ? Number(l.weightKg) : 0.5,
      valuePo: Number(l.valuePo) || 0,
      desc: l.desc || "",
      source: l.source || mon.source || "Campanha: Onde dorme o Criador"
    }, l)) : [];

    const effectiveDC = (campExt && Number(campExt.dc)) ? Number(campExt.dc) : band.baseDC;
    const effectiveSkill = (campExt && campExt.skill) ? String(campExt.skill) : typeProfile.skill;
    const effectiveAltSkill = (campExt && campExt.altSkill) ? String(campExt.altSkill) : typeProfile.altSkill;
    const effectiveMinutes = (campExt && Number(campExt.minutes)) ? Number(campExt.minutes) : sizeMeta.minutes;

    return {
      monsterId: mon.id,
      monsterName: mon.name,
      cr: String(mon.cr != null ? mon.cr : crNum),
      crNum,
      tier: band.tier,
      baseDC: effectiveDC,
      typeKey,
      sizeKey,
      harvestMinutes: effectiveMinutes,
      skill: effectiveSkill,
      altSkill: effectiveAltSkill,
      kitLabel: typeProfile.kitLabel,
      materials,
      poisonIngredients,
      culinary,
      essence,
      herbs,
      campaignDrops,
      campaignLoot
    };
  }

  /* --------------------------------------------------------------------------
     6. ROLADOR DE TESTE DE EXTRAÇÃO & ENTREGA NO INVENTÁRIO / QR LOOT
     -------------------------------------------------------------------------- */
  function rollHarvestAttempt(mon, cfg) {
    const profile = getExtractionProfile(mon);
    if (!profile) return { ok: false, reason: "Criatura inválida." };

    const o = cfg || {};
    const dc = Math.max(8, parseInt(o.dc, 10) || profile.baseDC);
    const bonus = parseInt(o.bonus, 10) || 0;
    const mode = o.advantage === "adv" ? "adv" : (o.advantage === "dis" ? "dis" : "normal");

    const r1 = rollDie(20);
    const r2 = mode === "normal" ? r1 : rollDie(20);
    const d20 = mode === "adv" ? Math.max(r1, r2) : (mode === "dis" ? Math.min(r1, r2) : r1);
    const total = d20 + bonus;
    const isCrit = d20 === 20;
    const isFumble = d20 === 1;
    const success = isCrit || (!isFumble && total >= dc);
    const ruined = isFumble || (!success && (dc - total) >= 5);
    const yieldMult = isCrit ? 2 : (success ? 1 : 0);

    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll({
        label: `Extração (${o.targetLabel || mon.name})`,
        source: "Extração do Bestiário",
        expression: `${mode === "adv" ? "2d20kh1" : (mode === "dis" ? "2d20kl1" : "1d20")}${bonus >= 0 ? `+${bonus}` : bonus}`,
        total,
        breakdown: `[${d20}] ${bonus >= 0 ? `+${bonus}` : bonus} vs CD ${dc} (${profile.skill}/${profile.altSkill}) → ${isCrit ? "20 NAT (Colheita 2×!)" : (success ? "Sucesso!" : (ruined ? "Peça arruinada!" : "Falha limpa"))}`,
        isCrit,
        isFumble
      });
    }

    const summary = isCrit
      ? `🌟 20 NATURAL (${total} vs CD ${dc})! Colheita perfeita em ${mon.name} — rendimento DOBRADO (2×)!`
      : (success
        ? `🔪 Extração bem-sucedida (${d20}${bonus >= 0 ? `+${bonus}` : bonus}=${total} vs CD ${dc}) em ${mon.name}!`
        : (ruined
          ? `💥 Falha grave (${total} vs CD ${dc})! A peça delicada de ${mon.name} foi danificada durante a extração.`
          : `⚠️ Extração incompleta (${total} vs CD ${dc}) — a peça não pôde ser aproveitada.`));

    return { ok: true, success, ruined, isCrit, isFumble, d20, total, dc, yieldMult, summary, profile };
  }

  function buildHarvestBundle(mon, options) {
    const ext = getExtractionProfile(mon);
    if (!ext) return null;
    const o = options || {};
    const mult = Math.max(1, parseInt(o.yieldMult, 10) || 1);
    const items = [];
    const unlockMaterialIds = [];
    const orbs = [];
    const herbs = {};

    if (o.includeMaterials !== false) {
      ext.materials.forEach((mEntry) => {
        if (o.onlyMaterialId && mEntry.mat.id !== o.onlyMaterialId) return;
        const q = (mEntry.qty || 1) * mult;
        items.push({
          name: `${mEntry.mat.name} bruto (${mon.name})`,
          category: "material",
          subType: "raw_material",
          materialId: mEntry.mat.id,
          qty: q,
          weightKg: 1.5,
          valuePo: mEntry.unitValuePo,
          containerId: "cont_mochila",
          desc: `[Extração • Tier ${mEntry.mat.tier} • ${mEntry.mat.family}] ${mEntry.note} Usa-se na Oficina NPC (−50% custo) ou Bancada de Forja.`
        });
        unlockMaterialIds.push(mEntry.mat.id);
      });
    }

    if (o.includePoisons !== false) {
      ext.poisonIngredients.forEach((pEntry) => {
        if (o.onlyPoisonIngId && pEntry.ingredient.id !== o.onlyPoisonIngId) return;
        const q = (pEntry.qty || 1) * mult;
        items.push({
          name: pEntry.ingredient.name,
          category: "material",
          subType: "poison_ingredient",
          ingredientId: pEntry.ingredient.id,
          qty: q,
          weightKg: 0.15,
          valuePo: Number(pEntry.ingredient.costPo) || 25,
          containerId: "cont_mochila",
          desc: `[Ingrediente Toxicológico • Extraído de ${mon.name}] ${pEntry.ingredient.desc || "Usado na Bancada de Venenos."}`
        });
      });
    }

    if (o.includeMeat && ext.culinary.edible) {
      const timeApi = getTime();
      const nowHrs = timeApi && typeof timeApi.getTotalHours === "function" ? timeApi.getTotalHours() : 0;
      const mutNames = ext.culinary.suggestedMutations.map((m) => m.name).join(", ");
      items.push({
        name: `Corte Culinário de ${mon.name} (${ext.culinary.mealsLabel})`,
        category: "material",
        subType: "monster_meat",
        creatureName: mon.name,
        creatureSize: ext.culinary.sizeLabel,
        mealsCount: ext.culinary.meals,
        qty: mult,
        weightKg: ext.culinary.meatKg,
        valuePo: ext.culinary.valuePo,
        expiresAtTotalHours: nowHrs + 24,
        containerId: "cont_mochila",
        desc: `[Cozinha Monstruosa • Validade 24h • ${ext.culinary.mealsLabel}] Mutações sugeridas: ${mutNames || "Perícia Selvagem"}.`
      });
    }

    if (o.includeEssence && ext.essence) {
      orbs.push({
        tier: ext.essence.orbTier,
        category: ext.essence.orbCategory,
        qty: (ext.essence.qty || 1) * mult
      });
    }

    if (o.includeHerbs && ext.herbs) {
      ext.herbs.colors.forEach((c) => {
        herbs[c] = (herbs[c] || 0) + (ext.herbs.qty || 1) * mult;
      });
    }

    const regMagic = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || null;
    const pushCampaignEntry = (entry, applyMult) => {
      if (!entry) return;
      const q = (entry.qty || 1) * (applyMult ? mult : 1);
      if (entry.isOrb) {
        orbs.push({
          tier: entry.orbTier || "padrao",
          category: entry.orbCategory || "universal",
          qty: q
        });
        return;
      }
      if (entry.magicItemId && regMagic && typeof regMagic.getById === "function" && typeof regMagic.toInventoryPayload === "function") {
        const mItem = regMagic.getById(entry.magicItemId);
        if (mItem) {
          const payload = regMagic.toInventoryPayload(mItem, { qty: q, containerId: "cont_mochila" });
          if (payload) {
            items.push(payload);
            return;
          }
        }
      }
      items.push({
        name: entry.name,
        category: entry.invCategory || (entry.isMagicItem ? "magic" : "material"),
        subType: entry.subType || "campaign_extraction",
        qty: q,
        weightKg: Number(entry.weightKg) || 0.25,
        valuePo: Number(entry.valuePo) || 0,
        rarity: entry.rarity || "",
        source: entry.source || mon.source || "Campanha: Onde dorme o Criador",
        containerId: "cont_mochila",
        desc: `[${entry.source || mon.source || "Campanha: Onde dorme o Criador"} • Extraído de ${mon.name}] ${entry.desc || "Reagente de campanha."}`
      });
    };

    if (o.includeCampaignDrops !== false && Array.isArray(ext.campaignDrops) && ext.campaignDrops.length) {
      ext.campaignDrops.forEach((d) => {
        if (o.onlyCampaignDropId && d.id !== o.onlyCampaignDropId) return;
        pushCampaignEntry(d, true);
      });
    }

    if (o.includeCampaignLoot && Array.isArray(ext.campaignLoot) && ext.campaignLoot.length) {
      ext.campaignLoot.forEach((l) => {
        if (o.onlyCampaignLootId && l.id !== o.onlyCampaignLootId) return;
        pushCampaignEntry(l, false);
      });
    }

    return {
      title: `Colheita de ${mon.name} (ND ${ext.cr})`,
      items,
      unlockMaterialIds,
      orbs,
      herbs: Object.keys(herbs).length ? herbs : null,
      harvestMinutes: ext.harvestMinutes
    };
  }

  function deliverHarvestToHero(mon, heroProfile, options) {
    const st = getStore();
    const econ = getEcon();
    const matApi = getMatApi();
    const p = heroProfile || (st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null);
    if (!p || !st) return { ok: false, reason: "Selecione um personagem ativo no Capítulo 0." };

    const bundle = buildHarvestBundle(mon, options);
    if (!bundle || (!bundle.items.length && !bundle.orbs.length && !bundle.herbs)) {
      return { ok: false, reason: "Nenhum recurso selecionado para entrega." };
    }

    const summary = [];
    bundle.items.forEach((spec) => {
      st.addItemToInventory(spec, p);
      summary.push(`${spec.qty}× ${spec.name}`);
    });

    bundle.unlockMaterialIds.forEach((mid) => {
      if (matApi && typeof matApi.unlockMaterialForProfile === "function") {
        matApi.unlockMaterialForProfile(mid, p);
      } else if (typeof st.unlockMaterial === "function") {
        st.unlockMaterial(mid, p);
      }
    });

    bundle.orbs.forEach((orb) => {
      if (econ && typeof econ.adjustOrbs === "function") {
        econ.adjustOrbs(orb.tier, orb.qty, p, "extracao:criatura", orb.category);
      } else if (typeof st.adjustOrbs === "function") {
        st.adjustOrbs(orb.tier, orb.qty, p);
      }
      summary.push(`+${orb.qty} Orbe (${orb.tier})`);
    });

    if (bundle.herbs && p.inventory && p.inventory.herbs) {
      Object.keys(bundle.herbs).forEach((color) => {
        const q = bundle.herbs[color];
        if (q > 0 && color in p.inventory.herbs) {
          p.inventory.herbs[color] = (Number(p.inventory.herbs[color]) || 0) + q;
          summary.push(`+${q} Ramo ${color}`);
        }
      });
    }

    if (options && options.advanceTime && bundle.harvestMinutes > 0) {
      const timeApi = getTime();
      if (timeApi && typeof timeApi.advanceMinutes === "function") {
        timeApi.advanceMinutes(bundle.harvestMinutes, { reason: "extracao:criatura" });
      }
    }

    st.save("extracao:deliver");
    if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(p, { silent: false });

    return {
      ok: true,
      bundle,
      summary: `🔪 Colheita entregue a ${p.character.name}: ${summary.join(", ")}!`
    };
  }

  /* --------------------------------------------------------------------------
     7. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_EXTRACAO`)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_EXTRACAO = {
    VERSION: "7.0.0",
    TYPE_PROFILES,
    SIZE_HARVEST_META,
    parseCrNum,
    getExtractionProfile,
    rollHarvestAttempt,
    buildHarvestBundle,
    deliverHarvestToHero
  };
})(window);
