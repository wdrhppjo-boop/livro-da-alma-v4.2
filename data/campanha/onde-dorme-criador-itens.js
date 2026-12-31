/* ============================================================================
   LIVRO DA ALMA v8.15.0 — CAMPANHA: ONDE DORME O CRIADOR (ITENS & RECEITAS)
   Arquivo: data/campanha/onde-dorme-criador-itens.js
   Fonte: "Campanha: Onde dorme o Criador"
   Escopo:
     • 7 Armas de Fogo, Magitec e Cerco (GRIMORIO_ARMAS)
     • 2 Equipamentos Especiais (LIVRO_ALMA_ITENS_MUNDANOS)
     • 15 Consumíveis & Receitas integrados às Bancadas (Bombas, Alquimia/Poções,
       Herbalismo, Artífice e Xamã)
     • 28 Itens Mágicos, Relíquias Evolutivas, Artefatos e Dádiva Divina
       (SEM o item "Livro da Alma", pois o próprio app é o Livro da Alma)
     • Todos os Materiais de Extração com peso métrico oficial
     • 10 Itens-Chave de Aventura
   ============================================================================ */
(function (global) {
  "use strict";

  const SRC = "Campanha: Onde dorme o Criador";
  const PACK_META = {
    packId: "campanha_onde_dorme_criador",
    label: SRC,
    source: SRC,
    priority: 2
  };

  /* ==========================================================================
     1. ARMAS DE FOGO, MAGITEC E CERCO (7)
     ========================================================================== */
  if (global.GRIMORIO_ARMAS && typeof global.GRIMORIO_ARMAS.registerWeapons === "function") {
    global.GRIMORIO_ARMAS.registerWeapons([
      {
        id: "odc_arma_pistola_polvora_gravada",
        name: "Pistola de Pólvora Finamente Gravada",
        group: "Armas de Fogo",
        proficiency: "Marcial",
        combatMode: "Distância",
        spriteType: "pistol",
        damageDie: "1d10",
        damageTypes: ["Perfurante"],
        properties: ["Munição", "Recarga"],
        range: "9/27 m",
        baseMastery: "Vexar",
        weightKg: 1.5,
        costPo: 250,
        defaultMaterial: "Aço",
        rarity: "Comum",
        grau: "Grau 1+",
        source: SRC,
        desc: "Arma de Fogo (Cap. 1 / Buldenford). Melhorável (Grau 1+). Distância 9/27 m; 1d10 perfurante; recarga, munição. Base ideal para modificações em Chumbo & Éter."
      },
      {
        id: "odc_arma_pistola_pesada",
        name: "Pistola Pesada",
        group: "Armas de Fogo",
        proficiency: "Marcial",
        combatMode: "Distância",
        spriteType: "pistol",
        damageDie: "1d12",
        damageTypes: ["Perfurante"],
        properties: ["Munição", "Recarga", "Pesada"],
        range: "12/36 m",
        baseMastery: "Empurrar",
        weightKg: 2.0,
        costPo: 350,
        defaultMaterial: "Aço",
        rarity: "Comum",
        grau: "Militar",
        source: SRC,
        desc: "Arma de Fogo (Cap. 2 / Buldenford). Distância 12/36 m; 1d12 perfurante; recarga, pesada (usada por Capitães Hemomânticos)."
      },
      {
        id: "odc_arma_rifle_steampunk",
        name: "Rifle Steampunk",
        group: "Armas de Fogo",
        proficiency: "Marcial",
        combatMode: "Distância",
        spriteType: "rifle",
        damageDie: "2d8",
        damageTypes: ["Perfurante"],
        properties: ["Munição", "Duas Mãos", "Recarga"],
        range: "24/72 m",
        baseMastery: "Lento",
        weightKg: 5.0,
        costPo: 500,
        defaultMaterial: "Aço",
        rarity: "Incomum",
        grau: "Militar",
        source: SRC,
        desc: "Arma de Fogo (Int. I / Buldenford). Distância 24/72 m; 2d8 perfurante; duas mãos, recarga."
      },
      {
        id: "odc_arma_carabina_eter",
        name: "Carabina de Éter",
        group: "Armas de Fogo",
        proficiency: "Exótica",
        combatMode: "Distância",
        spriteType: "rifle",
        damageDie: "2d10",
        damageTypes: ["Energia"],
        properties: ["Duas Mãos", "Magitec"],
        range: "24/72 m",
        baseMastery: "Vexar",
        weightKg: 5.0,
        costPo: 2500,
        defaultMaterial: "Bronze",
        rarity: "Raro",
        grau: "Grau 3",
        source: SRC,
        desc: "Arma Magitec (Int. II / Alamelon). Raro / Grau 3. Distância 24/72 m; 2d10 energia; duas mãos, alimentada por núcleo de éter."
      },
      {
        id: "odc_arma_balestra_bronze_naval",
        name: "Balestra de Bronze Naval",
        group: "Armas de Cerco",
        proficiency: "Exótica",
        combatMode: "Distância",
        spriteType: "cannon",
        damageDie: "3d10",
        damageTypes: ["Perfurante"],
        properties: ["Cerco", "Fixa em Embarcação", "Recarga"],
        range: "36/144 m",
        baseMastery: "Derrubar",
        weightKg: 50.0,
        costPo: 1500,
        defaultMaterial: "Bronze",
        rarity: "Incomum",
        grau: "Embarcação",
        source: SRC,
        desc: "Arma de Cerco (Cap. 2 / Estreito). Fixa em proa (A Serpente de Latão); +7 para acertar, 36/144 m, 16 (3d10) perfurante (1 Ação para disparar, 1 Ação para recarregar)."
      },
      {
        id: "odc_arma_rifle_magitec_pacto",
        name: "Rifle Magitec do Pacto",
        group: "Armas de Fogo",
        proficiency: "Exótica",
        combatMode: "Distância",
        spriteType: "rifle",
        damageDie: "2d8",
        damageTypes: ["Energia", "Cortante"],
        properties: ["Duas Mãos", "Recarga", "Baioneta de Mitril (1d10 cortante)"],
        range: "24/72 m",
        baseMastery: "Empurrar",
        weightKg: 6.0,
        costPo: 3000,
        defaultMaterial: "Mitril",
        rarity: "Raro",
        grau: "Elite / Grau 3",
        source: SRC,
        desc: "Arma Magitec (Cap. 3 — Ep. 9 / Bastilha). Elite / Grau 3. Distância 24/72 m; 2d8 energia + baioneta de mitril (1d10 cortante corpo a corpo); duas mãos, recarga."
      },
      {
        id: "odc_arma_rifle_vapor_pressurizado",
        name: "Rifle de Vapor Pressurizado",
        group: "Armas de Fogo",
        proficiency: "Exótica",
        combatMode: "Distância",
        spriteType: "rifle",
        damageDie: "2d10",
        damageTypes: ["Perfurante", "Fogo"],
        properties: ["Duas Mãos", "Recarga", "Magitec"],
        range: "24/72 m",
        baseMastery: "Empurrar",
        weightKg: 8.0,
        costPo: 6500,
        defaultMaterial: "Bronze",
        rarity: "Muito Raro",
        grau: "Grau 3–4",
        source: SRC,
        desc: "Arma Magitec (Cap. 4 — Ep. 13 / Alamelon). Muito Raro / Grau 3–4. Distância 24/72 m; 2d10 perfurante + 1d6 fogo; duas mãos, recarga; em acerto, alvo Grande ou menor faz TR FOR CD 16 ou é empurrado 3 m."
      }
    ]);
  }

  /* ==========================================================================
     2. SUPLEMENTOS DE DETONAÇÃO — BOMBAS & PÓLVORA (5 + 1)
     ========================================================================== */
  const CAMPAIGN_BOMBS = [
    {
      id: "odc_bomb_nanquim",
      name: "Bomba de Nanquim",
      pricePo: 30,
      craftDC: 13,
      radiusM: 3,
      save: "CON CD 13",
      dmgDice: "2d6",
      dmgType: "necrótico",
      recipe: "1 carga de Pólvora + 1 Resina de Nanquim (ou 1 erva preta)",
      powderCharges: 1,
      herbs: { preto: 1 },
      effect: "Arremesso 9 m (raio 3 m); TR CON CD 13 ou sofre 2d6 necrótico (versão Vesper) e fica Cego até o fim do próximo turno.",
      bombinhaEffect: "Raio 1,5 m: 1d6 necrótico e Cego 1 turno em falha de TR CON CD 11.",
      source: SRC
    },
    {
      id: "odc_bomb_concussao",
      name: "Bomba de Concussão (Receita Grau 2)",
      pricePo: 100,
      craftDC: 14,
      radiusM: 4.5,
      save: "CON CD 14",
      dmgDice: "3d8",
      dmgType: "trovejante",
      recipe: "1 carga de Pólvora Alquímica Refinada + 1 erva laranja + 1 erva amarela",
      powderCharges: 1,
      herbs: { laranja: 1, amarelo: 1 },
      effect: "Receita militar de Buldenford (Grau 2). Esfera 4,5 m: TR CON CD 14 ou sofre 3d8 trovejante, é empurrado 3 m e cai Caído (metade sem empurrão em sucesso).",
      bombinhaEffect: "Raio 3 m: 1d8 trovejante e empurra 1,5 m (TR CON CD 12).",
      source: SRC
    },
    {
      id: "odc_bomb_eter_disruptor",
      name: "Bomba de Éter Disruptor (Receita Grau 3)",
      pricePo: 250,
      craftDC: 15,
      radiusM: 3,
      save: "DES CD 15",
      dmgDice: "4d8",
      dmgType: "energia",
      recipe: "2 cargas de Pólvora + 1 erva azul + 1 erva roxa (ou Núcleo Magitec)",
      powderCharges: 2,
      herbs: { azul: 1, roxo: 1 },
      effect: "Esfera de 3 m (Grau 3); TR DES CD 15 ou sofre 4d8 de dano de energia (metade em sucesso) e perde Reações até o próximo turno.",
      bombinhaEffect: "Raio 1,5 m: 2d8 energia e perde Reação (TR DES CD 13).",
      source: SRC
    },
    {
      id: "odc_bomb_poeira_negra",
      name: "Bomba de Poeira Negra",
      pricePo: 150,
      craftDC: 15,
      radiusM: 3,
      save: "FOR CD 15",
      dmgDice: "4d8",
      dmgType: "necrótico",
      recipe: "1 carga de Pólvora + 1 Areia de Nanquim (ou 1 erva preta + 1 marrom/laranja)",
      powderCharges: 1,
      herbs: { preto: 1, laranja: 1 },
      effect: "Arremesso 18 m (raio 3 m); cria areia movediça por 2 rodadas: TR FOR CD 15 ou 4d8 necrótico, Impedido e Cego (Ação, Atletismo CD 15 para sair).",
      bombinhaEffect: "Raio 1,5 m: 2d8 necrótico e terreno difícil por 1 rodada.",
      source: SRC
    },
    {
      id: "odc_bomb_municao_mitril_rompe_magia",
      name: "Munição de Mitril Rompe-Magia (Receita Grau 4)",
      pricePo: 400,
      craftDC: 17,
      radiusM: 0,
      save: "CON CD 17",
      dmgDice: "2d6",
      dmgType: "energia",
      recipe: "2 cargas de Pólvora Refinada + Placa de Mitril Purificado + 1 erva branca + 1 azul",
      powderCharges: 2,
      herbs: { branco: 1, azul: 1 },
      effect: "Munição especial (lote de 5) para armas de fogo (Grau 4): adiciona +2d6 energia e força TR CON CD 17 contra Concentração em acerto.",
      bombinhaEffect: "1 bala especial: +2d6 energia e força TR CON CD 17 contra Concentração.",
      source: SRC
    }
  ];

  if (global.LIVRO_ALMA_BOMBAS) {
    const B = global.LIVRO_ALMA_BOMBAS;
    if (Array.isArray(B.BOMBS_DB)) {
      CAMPAIGN_BOMBS.forEach((b) => {
        if (!B.BOMBS_BY_ID[b.id]) {
          B.BOMBS_DB.push(b);
          B.BOMBS_BY_ID[b.id] = b;
        }
      });
    }
    if (Array.isArray(B.BOMB_POWDERS) && !B.BOMB_POWDERS.some((p) => p.id === "odc_polvora_alquimica_refinada")) {
      B.BOMB_POWDERS.push({
        id: "odc_polvora_alquimica_refinada",
        name: "Pólvora Alquímica Refinada (Buldenford)",
        effect: "Pólvora militar de Buldenford para munições especiais e receitas de Detonação Grau 2+ (+1 CD ou +1d4 dano em bombas de campanha).",
        source: SRC
      });
    }
  }

  /* ==========================================================================
     3. ALQUIMIA, POÇÕES & HERBALISMO (6 CONSUMÍVEIS / RECEITAS)
     ========================================================================== */
  const CAMPAIGN_POTIONS = [
    {
      id: "odc_alc_oleo_radiante",
      name: "Óleo Radiante",
      itemType: "Poção",
      rarity: "Comum",
      attunement: false,
      valuePo: 50,
      weightKg: 0.25,
      themes: ["implements", "arcana"],
      isConsumable: true,
      unidentifiedName: "Frasco de Óleo Dourado",
      surfaceDesc: "Óleo alquímico luminoso preparado contra marcas de tinta e escudos de nanquim (Cap. 1–2).",
      effect: "Aplica em 1 arma ou 5 munições: adiciona +1d6 radiante por 1 minuto (rompe marcas na nuca e escudos de tinta).",
      craftable: true,
      benchId: "alquimia",
      craftDC: 13,
      craftCostPo: 25,
      craftTime: "1 hora",
      craftMinutes: 60,
      ingredients: { branco: 1, amarelo: 1 },
      source: SRC
    },
    {
      id: "odc_alc_agua_benta_prata_selada",
      name: "Água Benta em Prata Selada",
      itemType: "Poção",
      rarity: "Comum",
      attunement: false,
      valuePo: 50,
      weightKg: 0.25,
      themes: ["relics", "implements"],
      isConsumable: true,
      unidentifiedName: "Frasco Selado em Prata",
      surfaceDesc: "Frasco selado em prata que resiste ao 2º Presságio (Cap. 2).",
      effect: "Arremessar ou usar (Ação): limpa bloqueio de cura em 1 aliado e causa 3d6 radiante em criaturas corrompidas por cinzas/tinta.",
      craftable: true,
      benchId: "alquimia",
      craftDC: 13,
      craftCostPo: 25,
      craftTime: "1 hora",
      craftMinutes: 60,
      ingredients: { branco: 2 },
      source: SRC
    },
    {
      id: "odc_alc_antitoxina_reforcada",
      name: "Antitoxina Reforçada",
      itemType: "Poção",
      rarity: "Incomum",
      attunement: false,
      valuePo: 75,
      weightKg: 0.25,
      themes: ["implements"],
      isConsumable: true,
      unidentifiedName: "Frasco de Antitoxina Verde-Prata",
      surfaceDesc: "Fórmula alquímica reforçada contra venenos comuns e toxinas de nanquim (Int. I / Cap. 2).",
      effect: "Concede Vantagem contra venenos e resistência a dano de veneno por 1 hora (inclui toxinas de nanquim).",
      craftable: true,
      benchId: "alquimia",
      craftDC: 13,
      craftCostPo: 35,
      craftTime: "1 hora",
      craftMinutes: 60,
      ingredients: { verde: 1, azul: 1 },
      source: SRC
    },
    {
      id: "odc_alc_oleo_chama_branca",
      name: "Óleo de Chama Branca (Receita Grau 4)",
      itemType: "Poção",
      rarity: "Muito Raro",
      attunement: false,
      valuePo: 500,
      weightKg: 0.25,
      themes: ["arcana", "armaments"],
      isConsumable: true,
      unidentifiedName: "Frasco de Óleo Branco Incandescente",
      surfaceDesc: "Receita de Alquimia/Artífice Grau 4 desenvolvida em Alamelon (Int. III).",
      effect: "Aplica em 1 arma ou 5 munições por 1 min: adiciona +2d6 radiante/energia e dissipa efeitos de chamas negras/tinta de 4º círculo ou menor.",
      craftable: true,
      benchId: "alquimia",
      craftDC: 17,
      craftCostPo: 250,
      craftTime: "4 horas",
      craftMinutes: 240,
      ingredients: { branco: 2, laranja: 1, azul: 1 },
      source: SRC
    },
    {
      id: "odc_herb_elixir_duna_fria",
      name: "Elixir da Duna Fria (Receita Grau 3)",
      itemType: "Poção",
      rarity: "Raro",
      attunement: false,
      valuePo: 250,
      weightKg: 0.25,
      themes: ["implements", "relics"],
      isConsumable: true,
      unidentifiedName: "Frasco de Elixir Azulado Gélido",
      surfaceDesc: "Receita de Herbalismo/Xamã Grau 3 do Oásis de Vermillion (Int. II / Cap. 3).",
      effect: "Cura 4d4 + 4 PV e remove 1 nível de Exaustão (2024) imediatamente (máximo 1 uso por semana por criatura).",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 15,
      craftCostPo: 125,
      craftTime: "2 horas",
      craftMinutes: 120,
      ingredients: { azul: 2, verde: 1, branco: 1 },
      source: SRC
    },
    {
      id: "odc_herb_elixir_primordial_vermillion",
      name: "Elixir Primordial de Vermillion",
      itemType: "Poção",
      rarity: "Lendário",
      attunement: false,
      valuePo: 2500,
      weightKg: 0.25,
      themes: ["relics", "implements"],
      isConsumable: true,
      unidentifiedName: "Âmfora de Elixir Dourado-Esmeralda",
      surfaceDesc: "Poção lendária Grau 5 das Tribos Unificadas de Vermillion (Int. IV).",
      effect: "Cura 10d4 + 20 PV, remove até 2 níveis de Exaustão (2024) e encerra 1 condição incapacitante ou Ferimento Persistente imediatamente.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 18,
      craftCostPo: 1200,
      craftTime: "8 horas",
      craftMinutes: 480,
      ingredients: { branco: 2, verde: 2, azul: 2, vermelho: 2 },
      source: SRC
    }
  ];

  // Registra em LIVRO_ALMA_POCOES (que também alimenta LIVRO_ALMA_ALQUIMIA dinamicamente)
  if (global.LIVRO_ALMA_POCOES) {
    const P = global.LIVRO_ALMA_POCOES;
    CAMPAIGN_POTIONS.forEach((pot) => {
      if (!P.BY_ID[pot.id]) {
        P.LIST.push(pot);
        P.BY_ID[pot.id] = pot;
      }
      if (pot.craftable && !P.CRAFTABLE_BY_ID[pot.id]) {
        P.CRAFTABLE_LIST.push(pot);
        P.CRAFTABLE_BY_ID[pot.id] = pot;
      }
    });
    if (P.COUNTS) {
      P.COUNTS.total = P.LIST.length;
      P.COUNTS.craftable = P.CRAFTABLE_LIST.length;
      P.COUNTS.alquimia = P.CRAFTABLE_LIST.filter((x) => x.benchId === "alquimia").length;
      P.COUNTS.herbalismo = P.CRAFTABLE_LIST.filter((x) => x.benchId === "herbalismo").length;
    }
  }

  // Registra os 2 Elixires também na bancada de Herbalismo
  if (global.LIVRO_ALMA_HERBALISMO && Array.isArray(global.LIVRO_ALMA_HERBALISMO.HERB_RECIPES)) {
    const H = global.LIVRO_ALMA_HERBALISMO;
    const herbCampaignRecipes = [
      {
        id: "odc_herb_elixir_duna_fria",
        name: "Elixir da Duna Fria (Receita Grau 3)",
        pricePo: 250,
        scope: "Geral",
        tool: "kit_herbalismo",
        craftDC: 15,
        ingredients: { azul: 2, verde: 1, branco: 1 },
        healDice: "4d4+4",
        effect: "Cura 4d4 + 4 PV e remove 1 nível de Exaustão (2024) imediatamente (máximo 1 uso por semana por criatura).",
        source: SRC
      },
      {
        id: "odc_herb_elixir_primordial_vermillion",
        name: "Elixir Primordial de Vermillion (Grau 5)",
        pricePo: 2500,
        scope: "Geral",
        tool: "kit_herbalismo",
        craftDC: 18,
        ingredients: { branco: 2, verde: 2, azul: 2, vermelho: 2 },
        healDice: "10d4+20",
        effect: "Poção lendária das Tribos Unificadas: cura 10d4 + 20 PV, remove até 2 níveis de Exaustão (2024) e encerra 1 condição incapacitante ou Ferimento Persistente imediatamente.",
        source: SRC
      }
    ];
    herbCampaignRecipes.forEach((r) => {
      if (!H.HERB_RECIPES_BY_ID[r.id]) {
        H.HERB_RECIPES.push(r);
        H.HERB_RECIPES_BY_ID[r.id] = r;
      }
    });
  }

  /* ==========================================================================
     4. RECEITAS DE ARTÍFICE & XAMÃ (4 PLANOS / RITUAIS)
     ========================================================================== */
  const CAMPAIGN_ARTIFICER_PLANS = [
    {
      id: "odc_art_revestimento_chumbo_psiquico",
      minLvl: 6,
      minLevel: 6,
      name: "Revestimento de Chumbo Psíquico (Receita Grau 3)",
      attune: false,
      desc: "Receita de melhoria para armaduras/elmos (Int. II — Grau 3) concedendo proteção contra ataques mentais e detecção psíquica (Vantagem em TR de INT contra invasão mental/Illithids).",
      source: SRC
    },
    {
      id: "odc_art_selo_estelar",
      minLvl: 6,
      minLevel: 6,
      name: "Selo Estelar (Receita Grau 3)",
      attune: false,
      desc: "Receita de Artífice/Xamã (Int. II — Grau 3). Imbui 1 arma ou escudo conferindo resistência a 1 tipo de dano elemental escolhido por 10 minutos.",
      source: SRC
    },
    {
      id: "odc_art_anel_contramagica_gravada",
      minLvl: 10,
      minLevel: 10,
      name: "Anel de Contramágica Gravada (Receita Grau 4)",
      attune: true,
      desc: "Receita arcana de Littlewing (Int. III — Grau 4) para gravar um selo de Contramágica (1/Dia sem gastar espaço de magia) em um anel ou foco.",
      source: SRC
    },
    {
      id: "odc_art_selo_anulacao_temporal",
      minLvl: 14,
      minLevel: 14,
      name: "Selo de Anulação Temporal (Receita Grau 5)",
      attune: true,
      desc: "Receita arcana suprema da Número 1 (Int. IV / Littlewing — Grau 5): grava em 1 escudo ou foco a capacidade de conceder Vantagem contra efeitos de alteração temporal ou apagamento de memória/ações por 10 minutos (1/Descanso Longo).",
      source: SRC
    }
  ];

  if (global.LIVRO_ALMA_ARTIFICE && Array.isArray(global.LIVRO_ALMA_ARTIFICE.ARTIFICER_PLANS)) {
    const A = global.LIVRO_ALMA_ARTIFICE;
    CAMPAIGN_ARTIFICER_PLANS.forEach((pl) => {
      if (!A.PLANS_BY_ID[pl.id]) {
        A.ARTIFICER_PLANS.push(pl);
        A.PLANS_BY_ID[pl.id] = pl;
      }
    });
  }

  if (global.LIVRO_ALMA_XAMA && Array.isArray(global.LIVRO_ALMA_XAMA.SHAMAN_HERB_CASTS)) {
    const X = global.LIVRO_ALMA_XAMA;
    const xamaCasts = [
      {
        id: "odc_xama_selo_estelar",
        name: "Selo Estelar (Ritual Grau 3)",
        minLvl: 5,
        reqClass: "xama",
        ingredients: { branco: 1, azul: 1, roxo: 1 },
        desc: "Imbui 1 arma ou escudo conferindo resistência a 1 tipo de dano elemental escolhido por 10 minutos (Campanha: Onde dorme o Criador — Int. II).",
        source: SRC
      },
      {
        id: "odc_xama_elixir_duna_fria",
        name: "Elixir da Duna Fria (Preparo Xamânico Grau 3)",
        minLvl: 5,
        reqClass: "xama",
        ingredients: { azul: 2, verde: 1, branco: 1 },
        desc: "Cura 4d4 + 4 PV e remove 1 nível de Exaustão (2024) imediatamente (máx. 1 uso por semana por criatura).",
        source: SRC
      }
    ];
    xamaCasts.forEach((xc) => {
      if (!X.SHAMAN_HERB_CASTS.some((it) => it.id === xc.id)) {
        X.SHAMAN_HERB_CASTS.push(xc);
      }
    });
  }

  /* ==========================================================================
     5. 28 ITENS MÁGICOS, RELÍQUIAS EVOLUTIVAS, ARTEFATOS & DÁDIVA DIVINA
        (SEM o item "Livro da Alma", pois o próprio app é o Livro da Alma!)
     ========================================================================== */
  const CAMPAIGN_MAGIC_ITEMS = [
    {
      id: "odc_magic_tinteiro_nanquim_nyrmniano",
      name: "Tinteiro de Nanquim Nyrmniano",
      itemType: "Item Maravilhoso",
      rarity: "Incomum",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 1–2)",
      valuePo: 400,
      weightKg: 0.5,
      themes: ["arcana", "relics"],
      unidentifiedName: "Tinteiro Negro com Runas Nyrmnianas",
      surfaceDesc: "Origem: Cap. 1 (Lílian). Relíquia Evolutiva (Grau 1–2).",
      effect: "3 cargas (recupera 1d3 ao amanhecer). Ação Bônus (1 carga): imbui 1 arma ou foco com +1d4 necrótico ou psíquico por 1 minuto. Pode ser desmontado em oficina gerando 1 Orbe de Essência Mágica.",
      source: SRC
    },
    {
      id: "odc_magic_montante_rasura_carmim",
      name: "Montante (ou Espada Longa) da Rasura Carmim",
      itemType: "Arma",
      rarity: "Raro",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 2)",
      valuePo: 2500,
      weightKg: 3.0,
      themes: ["armaments", "relics"],
      unidentifiedName: "Lâmina Carmim com Veios de Tinta",
      surfaceDesc: "Origem: Cap. 2 (Sérvia). Relíquia Evolutiva (Grau 2).",
      effect: "Arma +1 em ataques e dano; causa +1d6 necrótico contra criaturas abaixo dos PV máximos. 1/Descanso Curto (Ação Bônus): ao acertar, impõe Hemorragia (1d8 necrótico no início do próximo turno e bloqueia recuperação de PV; TR CON CD 15).",
      source: SRC
    },
    {
      id: "odc_magic_turibulo_cinzas_silentes",
      name: "Turíbulo das Cinzas Silentes",
      itemType: "Item Maravilhoso",
      rarity: "Muito Raro",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 2–3)",
      valuePo: 6000,
      weightKg: 2.0,
      themes: ["relics", "arcana"],
      unidentifiedName: "Turíbulo de Prata Envelhecida e Cinzas",
      surfaceDesc: "Origem: Cap. 2 (Malachai). Relíquia Evolutiva (Grau 2–3).",
      effect: "Foco Arcano/Divino ou Maça +2 em jogadas de ataque mágico e CD de magias. 1/Descanso Curto (Ação Bônus): libera nuvem de cinzas em raio de 3 m impondo Desvantagem em testes de Concentração por 1 minuto (ou converte 1 magia de cura em dano radiante/necrótico equivalente).",
      source: SRC
    },
    {
      id: "odc_magic_florete_bengala_esquecimento",
      name: "Florete-Bengala do Esquecimento",
      itemType: "Arma",
      rarity: "Muito Raro",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 3)",
      valuePo: 8000,
      weightKg: 1.0,
      themes: ["armaments", "relics"],
      unidentifiedName: "Bengala de Obsidiana com Lâmina Oculta",
      surfaceDesc: "Origem: Cap. 2 (Cassian Valen). Relíquia Evolutiva (Grau 3).",
      effect: "Florete +2 em ataques e dano; causa +1d6 psíquico e impede o alvo de realizar Reações até o início do próximo turno dele. 1/Descanso Curto (Ação Bônus): fica Invisível até atacar ou até o fim do turno.",
      source: SRC
    },
    {
      id: "odc_magic_amuleto_chumbo_alquimico",
      name: "Amuleto de Chumbo Alquímico",
      itemType: "Item Maravilhoso",
      rarity: "Raro",
      attunement: false,
      attunementNote: "Grau 3 (Não requer sintonia)",
      valuePo: 1800,
      weightKg: 0.25,
      themes: ["arcana", "implements"],
      unidentifiedName: "Pingente de Chumbo Gravado",
      surfaceDesc: "Origem: Int. II (Lunariana). Grau 3.",
      effect: "Concede Vantagem em testes de resistência de Inteligência contra efeitos psíquicos e invasão mental (essencial contra Illithids).",
      source: SRC
    },
    {
      id: "odc_magic_coleira_runica_zahara",
      name: "Coleira Rúnica & Dial de Controle de Zahara",
      itemType: "Item Maravilhoso",
      rarity: "Artefato",
      attunement: true,
      attunementNote: "Exclusiva de Zahara, a Pequena (Artefato Secreto)",
      valuePo: 50000,
      weightKg: 0.5,
      themes: ["relics", "arcana"],
      unidentifiedName: "Pequeno Dial de Latão Rúnico",
      surfaceDesc: "Origem: Cap. 3 (Vermillion). Artefato Secreto.",
      effect: "Invenção secreta de Zahara, a Pequena: uma coleira mágica colossal acoplada ao Tarrasque e controlada à distância por um pequeno dial de latão. Apenas Zahara conhece sua existência; é o segredo oculto de sua autoridade sobre a Grande Besta.",
      source: SRC
    },
    {
      id: "odc_magic_orbe_essencia_magica",
      name: "Orbe de Essência Mágica (Menor / Padrão)",
      itemType: "Item Maravilhoso",
      rarity: "Raro",
      attunement: false,
      attunementNote: "Recurso Mágico — Catalisador de Oficina",
      valuePo: 500,
      weightKg: 0.25,
      themes: ["arcana", "relics"],
      unidentifiedName: "Esfera Cristalina Pulsante",
      surfaceDesc: "Origem: Toda a Campanha. Recurso Mágico central.",
      effect: "Catalisador central para evoluir armas/relíquias em oficinas (Grau 2: 1 Orbe; Grau 3: 2 Orbes; Grau 4: 3 Orbes; Grau 5: 4 Orbes) e executar rituais maiores (como o Ritual da Separação). Também pode ser extraído ao desmontar relíquias excedentes.",
      source: SRC
    },
    {
      id: "odc_magic_bastao_psiquico_fenda",
      name: "Bastão Psíquico da Fenda",
      itemType: "Cajado",
      rarity: "Muito Raro",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 3)",
      valuePo: 10000,
      weightKg: 2.0,
      themes: ["arcana", "relics"],
      unidentifiedName: "Cajado Violeta com Filamentos Astrais",
      surfaceDesc: "Origem: Cap. 3 (Ulitharid da Fenda). Relíquia Evolutiva (Grau 3).",
      effect: "Cajado/Foco Arcano +2 em ataques mágicos e CD de magias; concede Telepatia 18 m e Resistência a dano psíquico. 3 cargas (1d3/amanhecer): 1 carga (Ação) dispara Raio Psíquico (4d8 psíquico + TR INT CD 17 ou sem Reação); 2 cargas conjura Telecinese ou Barreira Mental (Vantagem em TR INT/SAB por 1 min).",
      source: SRC
    },
    {
      id: "odc_magic_diadema_escudo_mental_pacto",
      name: "Diadema de Escudo Mental do Pacto",
      itemType: "Item Maravilhoso",
      rarity: "Muito Raro",
      attunement: true,
      attunementNote: "Sintonia (Grau 3)",
      valuePo: 9000,
      weightKg: 0.5,
      themes: ["arcana", "relics"],
      unidentifiedName: "Diadema de Prata com Símbolo do Pacto",
      surfaceDesc: "Origem: Cap. 3 (Conselho). Grau 3.",
      effect: "Imunidade a leitura de pensamentos, detecção de localização/alinhamento e condição Enfeitiçado; concede Vantagem em TR de Inteligência contra poderes psíquicos e Illithids.",
      source: SRC
    },
    {
      id: "odc_magic_arco_longo_cacada_palida",
      name: "Arco Longo da Caçada Pálida",
      itemType: "Arma",
      rarity: "Muito Raro",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 3–4)",
      valuePo: 12000,
      weightKg: 1.5,
      themes: ["armaments", "relics"],
      unidentifiedName: "Arco Longo de Osso Pálido e Nanquim",
      surfaceDesc: "Origem: Cap. 3 (Orin). Relíquia Evolutiva (Grau 3–4).",
      effect: "Arco longo +2 em ataques e dano; ignora meia e três-quartos de cobertura e causa +1d8 necrótico extra (+2d8 contra alvos abaixo da metade dos PV). 1/Descanso Curto (Bônus): marca 1 alvo visível em 36 m por 1 min, ignorando Invisibilidade e ampliando crítico para 19–20.",
      source: SRC
    },
    {
      id: "odc_magic_manto_areia_sem_pegadas",
      name: "Manto de Areia Sem Pegadas",
      itemType: "Item Maravilhoso",
      rarity: "Muito Raro",
      attunement: true,
      attunementNote: "Sintonia (Grau 3)",
      valuePo: 9500,
      weightKg: 1.0,
      themes: ["implements", "relics"],
      unidentifiedName: "Manto Cinzento de Poeira Seca",
      surfaceDesc: "Origem: Cap. 3 (Orin). Grau 3.",
      effect: "Concede Vantagem em Furtividade, ignora terreno difícil natural e impede rastreamento não-mágico. 2/Dia (Ação Bônus): teleporta até 9 m para penumbra ou escuridão e fica Invisível até atacar ou fim do turno.",
      source: SRC
    },
    {
      id: "odc_magic_faixas_punho_inversao_escarlate",
      name: "Faixas de Punho da Inversão Escarlate",
      itemType: "Arma",
      rarity: "Muito Raro",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 4)",
      valuePo: 15000,
      weightKg: 0.5,
      themes: ["armaments", "relics"],
      unidentifiedName: "Faixas de Tecido Escarlate com Runas",
      surfaceDesc: "Origem: Cap. 3 (Helena Corvus). Relíquia Evolutiva (Grau 4).",
      effect: "Faixas marciais para combate desarmado ou armas naturais: +2 em ataques e dano, +1d8 energia ou psíquico e crítico em 19–20. 1/Descanso Curto (Reação): reduz dano de 1 ataque visível em 3d10 + Mod. CON e converte metade do valor reduzido em PV Temporários.",
      source: SRC
    },
    {
      id: "odc_magic_selo_sangue_submundo",
      name: "Selo de Sangue do Submundo",
      itemType: "Anel",
      rarity: "Raro",
      attunement: false,
      attunementNote: "Grau 3 (Não requer sintonia)",
      valuePo: 2500,
      weightKg: 0.1,
      themes: ["implements", "relics"],
      unidentifiedName: "Anel de Sinete Rubro",
      surfaceDesc: "Origem: Cap. 3 (La Señora — Caminho B). Grau 3.",
      effect: "Anel com o emblema de La Señora. Acesso gratuito a esconderijos seguros (Safe Havens), informações e bancadas da rede de Helena nas Sete Nações (25% de desconto em reagentes) e 1/Arco convoca suporte tático ou extração.",
      source: SRC
    },
    {
      id: "odc_magic_condensador_arcano_primordial",
      name: "Condensador Arcano Primordial",
      itemType: "Item Maravilhoso",
      rarity: "Lendário",
      attunement: false,
      attunementNote: "Uso Único — Artefato Coletivo (não consome limite Grau 2+)",
      valuePo: 25000,
      weightKg: 4.0,
      themes: ["arcana", "relics"],
      isConsumable: true,
      unidentifiedName: "Cilindro de Bronze Antigo da Era do Sangue",
      surfaceDesc: "Origem: Int. III (Alamelon). Relíquia da Era do Sangue — Uso Único.",
      effect: "Relíquia da Era do Sangue. No Ep. 14 (Grandes Forjas), pode ser ativado (Ação) para reduzir o Medidor dos Enxames em -3 ou anular 1 Ação de Covil de Valkor (e estabilizar o Cristal Arcano).",
      source: SRC
    },
    {
      id: "odc_magic_manopla_condensador_alamelon",
      name: "Manopla do Condensador de Alamelon",
      itemType: "Item Maravilhoso",
      rarity: "Muito Raro",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 4)",
      valuePo: 16000,
      weightKg: 2.0,
      themes: ["arcana", "armaments"],
      unidentifiedName: "Manopla Magitec de Bronze e Bobinas",
      surfaceDesc: "Origem: Cap. 4 (Archimedes Vane). Relíquia Evolutiva (Grau 4).",
      effect: "Foco Arcano/Artífice ou arma desarmada +2; Resistência a fogo ou elétrico (escolhido em Descanso Curto). 3 cargas (1d3/amanhecer): como Reação ao sofrer dano elemental/energia, gaste 1 carga para reduzir em 4d8 e carregar a manopla (próximo ataque/magia causa +3d8 energia extras).",
      source: SRC
    },
    {
      id: "odc_magic_machado_fornalha_apaga_chamas",
      name: "Machado-Fornalha do Apaga-Chamas",
      itemType: "Arma",
      rarity: "Lendário",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 4–5)",
      valuePo: 35000,
      weightKg: 4.5,
      themes: ["armaments", "relics"],
      unidentifiedName: "Machado Obsidiano com Fornalha Fria",
      surfaceDesc: "Origem: Cap. 4 (Valkor). Relíquia Evolutiva (Grau 4–5).",
      effect: "Machado Grande ou Martelo de Guerra +3; causa +2d6 fogo frio ou energia extras (ignora resistência a fogo; trata imunidade como resistência). 1/Descanso Curto (Bônus): ao acertar, conjura Dissipar Magia (5º nv.) ou força TR CON CD 18 contra Concentração com Desvantagem.",
      source: SRC
    },
    {
      id: "odc_magic_manto_contencao_forjas",
      name: "Manto de Contenção das Forjas",
      itemType: "Item Maravilhoso",
      rarity: "Muito Raro",
      attunement: true,
      attunementNote: "Sintonia (Grau 4)",
      valuePo: 18000,
      weightKg: 1.5,
      themes: ["arcana", "relics"],
      unidentifiedName: "Manto Escuro com Fios de Bronze Negro",
      surfaceDesc: "Origem: Cap. 4 (Valkor / Alamelon). Grau 4.",
      effect: "Resistência a fogo e energia e +1 em TRs contra magias. 1/Descanso Curto (Reação): ao ser alvo único de magia ≤ 4º círculo, absorve o feitiço anulando seus efeitos e ganhando 30 PV Temporários (ou recuperando 1 espaço ≤ 3º círculo).",
      source: SRC
    },
    {
      id: "odc_magic_pena_copista_eras",
      name: "Pena do Copista das Eras",
      itemType: "Varinha",
      rarity: "Lendário",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 5)",
      valuePo: 42000,
      weightKg: 0.25,
      themes: ["arcana", "relics"],
      unidentifiedName: "Pena Metálica com Nanquim Flutuante",
      surfaceDesc: "Origem: Cap. 4 (Balthazar Orlov). Relíquia Evolutiva (Grau 5).",
      effect: "Foco Arcano/Varinha +3 em ataques mágicos e CD; magias de ataque causam +1d8 energia ou psíquico extra. 1/Descanso Curto (Reação): ao ver magia ≤ 6º círculo em 27 m, transcreve-a (dura 10 min) e pode conjurá-la 1× sem gastar espaço.",
      source: SRC
    },
    {
      id: "odc_magic_manto_observatorio_fraturado",
      name: "Manto do Observatório Fraturado",
      itemType: "Item Maravilhoso",
      rarity: "Lendário",
      attunement: true,
      attunementNote: "Sintonia (Grau 4–5)",
      valuePo: 38000,
      weightKg: 1.5,
      themes: ["arcana", "relics"],
      unidentifiedName: "Manto Estrelado de Tinta Líquida",
      surfaceDesc: "Origem: Cap. 4 (Balthazar Orlov). Grau 4–5.",
      effect: "+2 na CA (sem armadura) ou +1 na CA (com armadura), Resistência a energia e psíquico e Vantagem em TRs contra magias ≤ 6º círculo. 2/Dia (Bônus): teleporta até 9 m deixando esfera de 3 m de tinta fortemente obscurecida por 1 rodada.",
      source: SRC
    },
    {
      id: "odc_magic_ancora_mitril_anti_apagar",
      name: "Âncora de Mitril Anti-Apagar",
      itemType: "Item Maravilhoso",
      rarity: "Artefato",
      attunement: false,
      attunementNote: "Uso Único — Artefato Coletivo (não consome limite Grau 2+)",
      valuePo: 50000,
      weightKg: 8.0,
      themes: ["relics", "arcana"],
      isConsumable: true,
      unidentifiedName: "Estaca-Âncora de Mitril Primordial",
      surfaceDesc: "Origem: Int. IV (Buldenford & Alamelon). Forjada com mitril da jaula de Jirv Farl el Nix.",
      effect: "No Ep. 18, cravada no solo (Ação ou Reação) anula completamente 1 uso de Apagar Turno Inteiro de Duque Zaratrusta, travando a linha do tempo na arena por 1 minuto.",
      source: SRC
    },
    {
      id: "odc_magic_diadema_barreira_zunistra",
      name: "Diadema da Barreira de Zunistra",
      itemType: "Item Maravilhoso",
      rarity: "Lendário",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 5)",
      valuePo: 45000,
      weightKg: 0.5,
      themes: ["arcana", "relics"],
      unidentifiedName: "Diadema de Cristal Cósmico",
      surfaceDesc: "Origem: Int. IV (Colmeia Illithid). Relíquia Evolutiva (Grau 5).",
      effect: "Forjada com fragmentos da barreira cósmica: Imunidade a dano psíquico, Imunidade a Enfeitiçado/Amedrontado, +2 em TRs de INT e SAB e conjura Mente em Branco (1/Dia, sem gastar espaço).",
      source: SRC
    },
    {
      id: "odc_magic_chave_semente_primordial",
      name: "Chave da Semente Primordial",
      itemType: "Item Maravilhoso",
      rarity: "Artefato",
      attunement: false,
      attunementNote: "Artefato Coletivo (não consome limite Grau 2+)",
      valuePo: 50000,
      weightKg: 0.5,
      themes: ["relics"],
      unidentifiedName: "Chave Viva de Raiz Cristalina",
      surfaceDesc: "Origem: Cap. 5 (Zamindya — Ep. 16). Artefato.",
      effect: "Abre o Portão do Primeiro Ciclo sem acionar a armadilha. No Coração da Terra, aura de 9 m concede Vantagem contra Exaustão e 1/Dia (Ação) cura 6d8 + 20 PV de todos os aliados em 9 m e remove 1 nível de Exaustão (2024).",
      source: SRC
    },
    {
      id: "odc_magic_lamina_primeiro_ciclo",
      name: "Lâmina do Primeiro Ciclo",
      itemType: "Arma",
      rarity: "Lendário",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 5)",
      valuePo: 48000,
      weightKg: 3.0,
      themes: ["armaments", "relics"],
      unidentifiedName: "Espada Primordial de Luz e Nanquim",
      surfaceDesc: "Origem: Cap. 5 (Arauto do Primeiro Ciclo — Ep. 16). Relíquia Evolutiva (Grau 5).",
      effect: "Espada Grande/Longa +3; causa +2d8 radiante ou energia e crítico em 19–20. 1/Descanso Curto (Bônus): ao acertar, desfaz 1 efeito mágico ≤ 6º círculo ou ignora imunidade/resistência a cortante e energia até o fim do turno.",
      source: SRC
    },
    {
      id: "odc_magic_armadura_tectonica_nanquim",
      name: "Armadura Tectônica de Nanquim",
      itemType: "Armadura",
      rarity: "Lendário",
      attunement: true,
      attunementNote: "Sintonia (Grau 5)",
      valuePo: 46000,
      weightKg: 25.0,
      themes: ["armaments", "relics"],
      unidentifiedName: "Armadura de Placas Tectônicas Negras",
      surfaceDesc: "Origem: Cap. 5 (Arauto do Primeiro Ciclo — Ep. 16). Grau 5.",
      effect: "Placas ou Meia-Armadura +2; Resistência a fogo e necrótico, Imunidade a empurrão/Caído involuntário e 1/Descanso Curto (Reação) transforma 1 acerto crítico sofrido em acerto normal.",
      source: SRC
    },
    {
      id: "odc_magic_calice_memoria_intacta",
      name: "Cálice da Memória Intacta",
      itemType: "Item Maravilhoso",
      rarity: "Artefato",
      attunement: true,
      attunementNote: "Sintonia (Lendário / Artefato Menor — Grau 5)",
      valuePo: 50000,
      weightKg: 1.0,
      themes: ["relics", "arcana"],
      unidentifiedName: "Cálice Dourado que Nunca Transborda",
      surfaceDesc: "Origem: Cap. 5 (Vestíbulo — Ep. 17). Lendário / Artefato Menor (Grau 5).",
      effect: "Imunidade a perda de memória, confusão e apagamento de habilidades (inclusive Rasura Tática) e +2 em TRs de INT/SAB. 1/Descanso Longo (Ação): aliado em 9 m recupera 1 espaço ≤ 7º círculo (ou habilidade de Descanso Longo) e remove 1 Exaustão.",
      source: SRC
    },
    {
      id: "odc_magic_escudo_vestibulo_selado",
      name: "Escudo do Vestíbulo Selado",
      itemType: "Armadura",
      rarity: "Lendário",
      attunement: true,
      attunementNote: "Sintonia (Relíquia Evolutiva Grau 5)",
      valuePo: 45000,
      weightKg: 3.0,
      themes: ["armaments", "relics"],
      unidentifiedName: "Escudo de Obsidiana Líquida Rúnica",
      surfaceDesc: "Origem: Cap. 5 (Leviatã — Ep. 17). Relíquia Evolutiva (Grau 5).",
      effect: "Escudo +3; Resistência a necrótico e psíquico e Vantagem em TRs contra área. 1/Descanso Curto (Reação): reduz dano de ataque/magia no portador ou aliado a 3 m em 5d10 + BP e impede empurrão ou condição.",
      source: SRC
    },
    {
      id: "odc_magic_pena_primordial_realidade",
      name: "Pena Primordial da Realidade",
      itemType: "Varinha",
      rarity: "Artefato",
      attunement: true,
      attunementNote: "Sintonia (Artefato Grau 5+ / Único)",
      valuePo: 100000,
      weightKg: 0.25,
      themes: ["arcana", "relics"],
      unidentifiedName: "Pena de Luz Dourada e Tinta Cósmica",
      surfaceDesc: "Origem: Cap. 5 (Duque Zaratrusta — Ep. 18). Artefato Único (Grau 5+).",
      effect: "A pena original de Duque Zaratrusta. Se purificada no desfecho, atua como foco +3 permitindo 1/Dia conjurar Desejo (restrito a restaurar/curar/preservar o equilíbrio) ou evitar a morte iminente de 1 criatura.",
      source: SRC
    },
    {
      id: "odc_magic_bencao_equilibrio_polaryz",
      name: "Bênção do Equilíbrio de Polaryz",
      itemType: "Item Maravilhoso",
      rarity: "Artefato",
      attunement: false,
      attunementNote: "Dádiva Divina (Nv. 20 — Especial)",
      valuePo: 0,
      weightKg: 0,
      themes: ["relics"],
      unidentifiedName: "Selo Dourado de Polaryz",
      surfaceDesc: "Origem: Cap. 5 (Polaryz — Ep. 18). Dádiva Divina (Nv. 20).",
      effect: "Concedida aos sobreviventes no Coração da Terra: o Livro da Alma fecha-se em ouro puro, encerrando a erosão das almas, removendo todas as Cicatrizes da Alma e gravando os heróis na história permanente de Mundus.",
      source: SRC
    },
    // Versões em item mágico das 4 receitas de Artífice/Xamã para consulta e entrega no Hub do Mestre
    {
      id: "odc_magic_revestimento_chumbo_psiquico",
      name: "Revestimento de Chumbo Psíquico (Receita)",
      itemType: "Item Maravilhoso",
      rarity: "Raro",
      attunement: false,
      attunementNote: "Bancada Artífice Grau 3",
      valuePo: 500,
      weightKg: 2.0,
      themes: ["armaments", "implements"],
      unidentifiedName: "Placas Finas de Chumbo Alquímico",
      surfaceDesc: "Origem: Int. II (Artífice — Bancada Grau 3).",
      effect: "Receita de melhoria para armaduras/elmos concedendo proteção contra ataques mentais e detecção psíquica.",
      craftable: true,
      benchId: "artifice",
      craftDC: 15,
      craftCostPo: 250,
      source: SRC
    },
    {
      id: "odc_magic_selo_estelar",
      name: "Selo Estelar (Receita)",
      itemType: "Item Maravilhoso",
      rarity: "Raro",
      attunement: false,
      attunementNote: "Bancada Artífice / Xamã Grau 3",
      valuePo: 400,
      weightKg: 0.25,
      themes: ["arcana", "relics"],
      unidentifiedName: "Selo Gravado com Constelações",
      surfaceDesc: "Origem: Int. II (Artífice / Xamã — Bancada Grau 3).",
      effect: "Imbui 1 arma ou escudo conferindo resistência a 1 tipo de dano elemental escolhido por 10 minutos.",
      craftable: true,
      benchId: "artifice",
      craftDC: 15,
      craftCostPo: 200,
      source: SRC
    },
    {
      id: "odc_magic_anel_contramagica_gravada",
      name: "Anel de Contramágica Gravada (Receita Grau 4)",
      itemType: "Anel",
      rarity: "Muito Raro",
      attunement: true,
      attunementNote: "Sintonia (Bancada Artífice Grau 4)",
      valuePo: 2500,
      weightKg: 0.1,
      themes: ["arcana"],
      unidentifiedName: "Anel Rúnico de Littlewing",
      surfaceDesc: "Origem: Int. III (Littlewing — Bancada Artífice Grau 4).",
      effect: "Receita arcana de Littlewing para gravar um selo de Contramágica (1/Dia sem gastar espaço de magia) em um anel ou foco.",
      craftable: true,
      benchId: "artifice",
      craftDC: 17,
      craftCostPo: 1000,
      source: SRC
    },
    {
      id: "odc_magic_selo_anulacao_temporal",
      name: "Selo de Anulação Temporal (Receita Grau 5)",
      itemType: "Item Maravilhoso",
      rarity: "Lendário",
      attunement: true,
      attunementNote: "Sintonia (Bancada Artífice Grau 5)",
      valuePo: 8000,
      weightKg: 0.25,
      themes: ["arcana", "relics"],
      unidentifiedName: "Selo Cronomântico de Platina",
      surfaceDesc: "Origem: Int. IV (Littlewing — Receita Suprema da Número 1 — Grau 5).",
      effect: "Grava em 1 escudo ou foco a capacidade de conceder Vantagem contra efeitos de alteração temporal ou apagamento de memória/ações por 10 minutos (1/Descanso Longo).",
      craftable: true,
      benchId: "artifice",
      craftDC: 18,
      craftCostPo: 3000,
      source: SRC
    }
  ];

  if (global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS && typeof global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS.registerMagicItems === "function") {
    global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS.registerMagicItems(
      CAMPAIGN_MAGIC_ITEMS.concat(CAMPAIGN_POTIONS),
      PACK_META
    );
  }

  /* ==========================================================================
     6. EQUIPAMENTOS ESPECIAIS, CONSUMÍVEIS DE DETONAÇÃO, MATERIAIS DE EXTRAÇÃO
        E 10 ITENS-CHAVE DE AVENTURA (LIVRO_ALMA_ITENS_MUNDANOS)
     ========================================================================== */
  const mat = (id, name, weightKg, valuePo, rarity, desc) => ({
    id,
    name,
    group: "Material de Extração",
    invCategory: "material",
    rarity: rarity || "Incomum",
    weightKg,
    valuePo,
    desc,
    shopTypes: ["alquimista", "ferreiro", "arcanista"],
    source: SRC
  });

  const keyItem = (id, name, desc) => ({
    id,
    name,
    group: "Item-Chave de Aventura",
    invCategory: "quest",
    rarity: "Especial",
    weightKg: 0.25,
    valuePo: 0,
    desc,
    shopTypes: [],
    source: SRC
  });

  const MUNDANE_AND_MATERIALS = [
    /* --- 2 Equipamentos Especiais --- */
    {
      id: "odc_eq_manto_termico_vermillion",
      name: "Manto Térmico de Vermillion",
      group: "Equipamento Especial",
      invCategory: "outros",
      rarity: "Comum",
      weightKg: 1.5,
      valuePo: 60,
      desc: "Equipamento Especial (Int. II / Cap. 3). Tecido tratado tribal; concede Vantagem em testes de resistência contra Exaustão por calor extremo no deserto.",
      shopTypes: ["geral", "alfaiate"],
      source: SRC
    },
    {
      id: "odc_eq_tambores_calma",
      name: "Tambores de Calma",
      group: "Equipamento Especial",
      invCategory: "outros",
      rarity: "Incomum",
      weightKg: 4.0,
      valuePo: 250,
      desc: "Equipamento Ritualístico (Vermillion). Instrumentos xamânicos sincronizados ao Leito da Grande Besta; sustentam o ritmo contínuo que acalma o Tarrasque.",
      shopTypes: ["geral", "bardo"],
      source: SRC
    },

    /* --- 5 Consumíveis de Detonação (espelhados no Compêndio de Itens do Mestre) --- */
    ...CAMPAIGN_BOMBS.map((b) => ({
      id: b.id,
      name: b.name,
      group: "Suplemento de Detonação",
      invCategory: "consumivel",
      rarity: b.pricePo >= 400 ? "Muito Raro" : b.pricePo >= 200 ? "Raro" : b.pricePo >= 100 ? "Incomum" : "Comum",
      weightKg: 0.5,
      valuePo: b.pricePo,
      desc: `${b.effect} [CD ${b.craftDC} • Bancada de Bombas/Detonação]`,
      shopTypes: ["alquimista", "armeiro"],
      source: SRC
    })),

    /* --- Materiais de Extração Oficiais (Cap. 1 a Cap. 5 & Interlúdios I–IV) --- */
    mat("odc_mat_resina_nanquim", "Resina de Nanquim", 0.25, 25, "Comum", "Origem: Borrões, Autômatos, Escribas (Cap. 1–2). Detonação (bombas de fumaça/cegueira) ou Alquimia (+1d4 necrótico em 5 munições ou 1 arma por 10 min)."),
    mat("odc_mat_resina_nanquim_refinada", "Resina de Nanquim Refinada", 0.25, 60, "Incomum", "Origem: Mestres-Escribas (Cap. 2). Detonação ou Alquimia avançada Grau 2."),
    mat("odc_mat_nucleo_magitec_danificado", "Núcleo Magitec Danificado", 4.0, 60, "Incomum", "Origem: Autômatos de Nanquim (Cap. 1). Melhoria Grau 1 / Detonação."),
    mat("odc_mat_nucleo_magitec_puro", "Núcleo Magitec Puro", 4.0, 500, "Raro", "Origem: Engrenagem Silente (Int. II). Evolui 1 arma/relíquia para Grau 3 sem custo em ouro."),
    mat("odc_mat_essencia_tinta_primordial", "Essência de Tinta Primordial", 0.25, 80, "Incomum", "Origem: Lílian (Cap. 1). Reagente raro de Alquimia/Artífice Grau 1–2."),
    mat("odc_mat_polvora_alquimica_refinada", "Pólvora Alquímica Refinada", 0.5, 50, "Incomum", "Origem: Buldenford (Int. I). Munições especiais e receitas de Detonação Grau 2."),
    mat("odc_mat_escamas_draconicas_cinzentas", "Escamas Dracônicas Cinzentas", 4.0, 150, "Incomum", "Origem: Dragão Cinzento Jovem Instável (Int. I). Melhorias de armadura/arma Grau 2."),
    mat("odc_mat_icor_coagulado", "Icor Coagulado", 0.25, 75, "Incomum", "Origem: Mastins de Sangue e Hemomânticos (Cap. 2). 75 PO ou +1d4 necrótico em munições."),
    mat("odc_mat_essencia_carmim", "Essência Carmim", 0.25, 120, "Raro", "Origem: Sérvia, a Carmim (Cap. 2). Reagente Grau 2 / Poções de Vitalidade."),
    mat("odc_mat_fragmento_marmore_runico", "Fragmento de Mármore Rúnico", 4.0, 90, "Incomum", "Origem: Sentinelas de Mármore Corrompidas (Cap. 2). Artífice e melhorias Grau 2–3."),
    mat("odc_mat_tinta_abissal_concentrada", "Tinta Abissal Concentrada", 0.5, 150, "Raro", "Origem: Serpente Abissal Rasurada (Cap. 2). Imbui arma Grau 2 com +1,5 m alcance ou +1d6 necrótico."),
    mat("odc_mat_escama_tinta_viva", "Escama de Tinta Viva", 4.0, 150, "Raro", "Origem: Serpente Abissal Rasurada (Cap. 2). Artífice/Armadura Grau 2."),
    mat("odc_mat_cinza_palida", "Cinza Pálida", 0.25, 80, "Incomum", "Origem: Rastejadores das Cinzas (Cap. 2). Alquimia, antídotos e melhorias Grau 2–3."),
    mat("odc_mat_cinza_sacralizada", "Cinza Sacralizada", 0.25, 150, "Raro", "Origem: Malachai, o Apóstata (Cap. 2). Alquimia, antídotos, melhorias Grau 2–3 e Poções de Restauração Maior."),
    mat("odc_mat_po_incenso_negro", "Pó de Incenso Negro", 0.25, 90, "Incomum", "Origem: Arautos das Cinzas (Cap. 2). Alquimia, antídotos e Poções de Restauração Maior."),
    mat("odc_mat_po_rasura_branca", "Pó de Rasura Branca", 0.25, 100, "Raro", "Origem: Guardas do Silêncio [Rasurados] (Cap. 2). Melhorias Grau 3, Poções de Invisibilidade Maior e Detonação."),
    mat("odc_mat_frasco_eter_silente", "Frasco de Éter Silente", 0.25, 120, "Raro", "Origem: Agentes do Vazio [Casa Valen] (Cap. 2). Melhorias Grau 3, Invisibilidade Maior, Venenos e Detonação."),
    mat("odc_mat_essencia_vazio_branco", "Essência do Vazio Branco", 0.25, 200, "Raro", "Origem: Lord Cassian Valen (Cap. 2). Melhorias Grau 3, Poções de Invisibilidade Maior, Venenos e Detonação."),
    mat("odc_mat_icor_psiquico", "Icor Psíquico", 0.25, 150, "Raro", "Origem: Tecelão de Mentes (Int. II). Antídotos psíquicos/Chumbo, Venenos e Detonação Grau 3."),
    mat("odc_mat_quitina_termica", "Quitina Térmica", 0.5, 130, "Raro", "Origem: Verme-Cão Rasurado (Int. II). Herbalismo/Xamã e proteção térmica Grau 3."),
    mat("odc_mat_engrenagem_magitec", "Engrenagem Magitec", 4.0, 150, "Raro", "Origem: Golem de Latão Rasurado (Int. II). Artífice e Detonação Grau 3."),
    mat("odc_mat_escama_basalto_runico", "Escama de Basalto Rúnico", 6.0, 250, "Raro", "Origem: Dragão de Basalto Adulto Rasurado (Int. II). Melhorias de armadura/arma Grau 3."),
    mat("odc_mat_glandula_psiquica_illithid", "Glândula Psíquica Illithid", 0.25, 180, "Raro", "Origem: Devoradores de Mentes Infiltradores (Cap. 3 — Ep. 9). Poções de Resistência Psíquica ou melhoria Grau 3 (+1d6 psíquico)."),
    mat("odc_mat_glandula_psiquica_ulitharid", "Glândula Psíquica de Ulitharid", 0.25, 240, "Muito Raro", "Origem: Ulitharid da Fenda (Cap. 3 — Ep. 9). Poções de Resistência Psíquica ou melhoria Grau 3."),
    mat("odc_mat_fragmento_barreira_zunistra", "Fragmento de Barreira de Zunistra", 0.5, 400, "Muito Raro", "Origem: Ulitharid da Fenda (Cap. 3 — Ep. 9). Catalisador raro Grau 3–4 para escudos contra extraplanares."),
    mat("odc_mat_areia_nanquim", "Areia de Nanquim", 0.5, 120, "Raro", "Origem: Escribas de Areia (Cap. 3 — Ep. 10). Reagente de Detonação Grau 3."),
    mat("odc_mat_tinta_selvagem", "Tinta Selvagem", 0.25, 160, "Raro", "Origem: Deserto de Vermillion / Oásis (Cap. 3). Reagente de Alquimia, Detonação e Herbalismo Grau 3."),
    mat("odc_mat_quitina_rasurada_colosso", "Quitina Rasurada de Colosso", 6.0, 250, "Muito Raro", "Origem: Escorpião-Colosso Rasurado (Cap. 3 — Ep. 10). Armadura/escudo Grau 3 (resistência a veneno ou necrótico)."),
    mat("odc_mat_glandula_tinta_venenosa", "Glândula de Tinta Venenosa", 0.5, 180, "Raro", "Origem: Escorpião-Colosso Rasurado (Cap. 3 — Ep. 10). Venenos/Alquimia Grau 3."),
    mat("odc_mat_medula_cacador_palido", "Medula de Caçador Pálido", 0.25, 200, "Muito Raro", "Origem: Orin e Caçadores Pálidos (Cap. 3 — Ep. 11). Melhorias Grau 3–4 de furtividade/dano necrótico e Venenos."),
    mat("odc_mat_fio_sombra_cacada", "Fio de Sombra da Caçada", 0.25, 220, "Muito Raro", "Origem: Mastim-Fantasma de Tinta (Cap. 3 — Ep. 11). Melhorias Grau 3–4 de furtividade/dano necrótico e Xamã."),
    mat("odc_mat_seiva_corrompida_raiz", "Seiva Corrompida de Raiz", 0.5, 200, "Raro", "Origem: Besta-Raiz Rasurada (Cap. 3 — Ep. 11). Poções de Regeneração ou venenos Grau 3 (Herbalismo)."),
    mat("odc_mat_semente_cristal_selvagem", "Semente de Cristal Selvagem", 0.5, 500, "Muito Raro", "Origem: Kaelen / Oásis Perdido (Cap. 3 — Ep. 11). Catalisador único para o Ritual da Separação (Ep. 12) ou evolução Grau 4."),
    mat("odc_mat_essencia_reescrita_escarlate", "Essência de Reescrita Escarlate", 0.25, 250, "Muito Raro", "Origem: Helena Corvus, Eco Reescrito, Sombras e Sentinelas Escarlates (Cap. 3 — Ep. 12). Melhorias Grau 4 de absorção/inversão ou Poções de Cura Suprema."),
    mat("odc_mat_po_osso_leviata", "Pó de Osso de Leviatã", 0.5, 220, "Muito Raro", "Origem: Enseada dos Ossos (Cap. 3 — Ep. 12). Reagente de Artífice/Xamã Grau 3–4."),
    mat("odc_mat_nucleo_magitec_purificado", "Núcleo Magitec Purificado", 6.0, 300, "Muito Raro", "Origem: Canhão-Autômato Rasurado (Int. III). Evolução e melhorias magitec Grau 4."),
    mat("odc_mat_placa_mitril_purificado", "Placa de Mitril Purificado", 8.0, 350, "Muito Raro", "Origem: Canhão-Autômato Rasurado (Int. III). Melhorias de armadura/escudo Grau 4 (resistência a fogo/necrótico ou +1 CA)."),
    mat("odc_mat_tinta_transcricao", "Tinta de Transcrição", 0.25, 250, "Muito Raro", "Origem: Arquiescriba Copista (Int. III). Reagente Grau 4 de Artífice, Alquimia e Detonação."),
    mat("odc_mat_brasa_chama_negra", "Brasa de Chama Negra", 0.5, 250, "Muito Raro", "Origem: Piroclastas, Forjador-Chefe e Incineradores do Vazio (Int. III / Cap. 4). Reagente Grau 4 de Alquimia, Artífice e Detonação."),
    mat("odc_mat_glandula_psiquica_arcanista", "Glândula Psíquica de Arcanista", 0.25, 280, "Muito Raro", "Origem: Arcanista Illithid da Fenda (Int. III). Reagente Grau 4 para poções psíquicas e melhorias arcanas."),
    mat("odc_mat_engrenagem_nyrmniana", "Engrenagem Nyrmniana", 4.0, 320, "Muito Raro", "Origem: Esfinge de Ferro Rasurada (Int. III). Reagente Grau 4 de Artífice, Alquimia e Detonação."),
    mat("odc_mat_escama_obsidiana_estelar", "Escama de Obsidiana Estelar", 6.0, 400, "Muito Raro", "Origem: Dragão de Obsidiana Adulto Enfurecido (Int. III). Melhorias de armadura/escudo Grau 4 (resistência a fogo/necrótico ou +1 CA)."),
    mat("odc_mat_valvula_eter_puro", "Válvula de Éter Puro", 4.0, 250, "Muito Raro", "Origem: Sentinela de Vapor Rasurada (Cap. 4 — Ep. 13). Melhorias Grau 4 de Artífice/Alquimia contra sobrecarga arcana."),
    mat("odc_mat_liga_bronze_negro", "Liga de Bronze Negro", 6.0, 250, "Muito Raro", "Origem: Colosso Forjado, Forjador-Chefe e Sentinelas de Vapor (Cap. 4 — Ep. 13). Melhorias Grau 4 com proteção contra fogo frio."),
    mat("odc_mat_nucleo_colosso_forjado", "Núcleo de Colosso Forjado", 10.0, 450, "Muito Raro", "Origem: Colosso Forjado Rasurado (Cap. 4 — Ep. 13). Evolução Grau 4 de arma/armadura magitec ou bomba sísmica de Detonação."),
    mat("odc_mat_nucleo_enxame_belico", "Núcleo de Enxame Bélico", 4.0, 260, "Muito Raro", "Origem: Enxame Bélico Desperto (Cap. 4 — Ep. 14). Armaduras/escudos Grau 4, drones de Artífice ou bombas de sobrecarga."),
    mat("odc_mat_placa_fornalha_rasurada", "Placa de Fornalha Rasurada", 8.0, 300, "Muito Raro", "Origem: Carcereiro de Forja Rasurado (Cap. 4 — Ep. 14). Armaduras pesadas/escudos Grau 4."),
    mat("odc_mat_coracao_chama_fria", "Coração de Chama Fria", 0.5, 450, "Lendário", "Origem: Valkor, o Apaga-Chamas (Cap. 4 — Ep. 14). Evolução Grau 4–5 de armas/focos (ignora resistência a fogo ou adiciona dano frio/necrótico)."),
    mat("odc_mat_pergaminho_transcricao_primordial", "Pergaminho de Transcrição Primordial", 0.25, 400, "Lendário", "Origem: Balthazar Orlov e Copista-Mestre (Cap. 4 — Ep. 15). Melhorias e evoluções Grau 5 de focos, grimórios, armaduras leves ou pergaminhos."),
    mat("odc_mat_nucleo_tinta_copista", "Núcleo de Tinta Copista", 0.5, 400, "Lendário", "Origem: Golem de Páginas Rasurado (Cap. 4 — Ep. 15). Melhorias e evoluções Grau 5 de focos e grimórios."),
    mat("odc_mat_carapaca_terra_devastada", "Carapaça da Terra Devastada", 8.0, 420, "Lendário", "Origem: Horror de Nanquim das Terras Devastadas (Cap. 4 — Ep. 15). Armaduras pesadas/escudos Grau 4–5."),
    mat("odc_mat_fragmento_ciclo_apagado", "Fragmento de Ciclo Apagado", 0.25, 500, "Lendário", "Origem: Sombra de Ciclo Apagado (Int. IV). Reagente supremo Grau 5 para evoluções finais e rituais de Xamã."),
    mat("odc_mat_nucleo_sinaptico_illithid", "Núcleo Sináptico Illithid", 0.25, 480, "Lendário", "Origem: Inquisidor Psíquico Illithid (Int. IV). Reagente supremo Grau 5 para escudos mentais e poções épicas."),
    mat("odc_mat_lingote_mitril_primordial", "Lingote de Mitril Primordial", 8.0, 550, "Lendário", "Origem: Golem de Mitril Rasurado (Int. IV). Reagente supremo Grau 5 para armaduras +3, escudos anti-magia e armas lendárias."),
    mat("odc_mat_tinta_nucleo_selado", "Tinta do Núcleo Selado", 0.25, 550, "Lendário", "Origem: Arquiescriba do Núcleo / dos Quatro Verbos (Int. IV / Cap. 5). Reagente supremo Grau 5 para evoluções finais e poções épicas."),
    mat("odc_mat_nucleo_tita_mitril", "Núcleo de Titã de Mitril", 12.0, 600, "Lendário", "Origem: Titã-Autômato Rasurado (Int. IV). Reagente supremo Grau 5 para evoluções finais, armaduras +3 e munições lendárias."),
    mat("odc_mat_cortex_fenda_cosmica", "Córtex da Fenda Cósmica", 0.5, 650, "Lendário", "Origem: Cérebro Ancião da Fenda (Int. IV). Reagente supremo Grau 5 para evoluções finais antes da descida ao Coração da Terra."),
    mat("odc_mat_escama_dragao_anciao_rasurado", "Escama de Dragão Ancião Rasurado", 8.0, 600, "Lendário", "Origem: Dragão de Cinza Ancião Rasurado (Int. IV). Reagente supremo Grau 5 para armaduras +3 e escudos lendários."),
    mat("odc_mat_tinta_primeiro_ciclo", "Tinta do Primeiro Ciclo", 0.25, 550, "Lendário", "Origem: Arauto do Primeiro Ciclo e Cavaleiros da Tinta Abissal (Cap. 5 — Ep. 16). Reagente supremo Grau 5 resistente a magma e rasura temporal."),
    mat("odc_mat_nucleo_tectonico_primordial", "Núcleo Tectônico Primordial", 10.0, 600, "Lendário", "Origem: Beemote Tectônico Rasurado (Cap. 5 — Ep. 16). Reagente supremo Grau 5 para armas/armaduras lendárias resistentes a magma."),
    mat("odc_mat_cristal_memoria_esquecida", "Cristal de Memória Esquecida", 0.5, 600, "Lendário", "Origem: Sentinelas do Limiar e Ecos de Heróis Apagados (Cap. 5 — Ep. 17). Reagente final Grau 5 para selos contra os Quatro Verbos e elixires supremos."),
    mat("odc_mat_coracao_nanquim_primordial", "Coração de Nanquim Primordial", 1.0, 800, "Lendário", "Origem: Leviatã de Nanquim Primordial (Cap. 5 — Ep. 17). Reagente final Grau 5 para a última preparação antes de Duque Zaratrusta."),

    /* --- 10 Itens-Chave de Aventura (Cap. 1 a 5) --- */
    keyItem("odc_key_diario_queimado", "Diário Queimado", "Item-Chave de Aventura (Cap. 1). Anotações parcialmente consumidas pelo fogo com pistas iniciais sobre os Sem-Nome e a tinta primordial."),
    keyItem("odc_key_chave_latao", "Chave de Latão", "Item-Chave de Aventura (Cap. 1–2). Chave gravada de mecanismo antigo ligada a passagens seladas da Balança."),
    keyItem("odc_key_caderno_rasgado", "Caderno Rasgado", "Item-Chave de Aventura (Cap. 1–2). Páginas arrancadas contendo registros fragmentados dos ciclos anteriores."),
    keyItem("odc_key_chave_prata_confessor", "Chave de Prata do Confessor", "Item-Chave de Aventura (Cap. 2). Chave sagrada em prata pura vinculada ao confessionário e aos arquivos de Malachai."),
    keyItem("odc_key_codice_ritual_separacao", "Códice do Ritual da Separação (Kaelen)", "Item-Chave de Aventura (Cap. 3). Tratado ritualístico de Kaelen necessário para executar o Ritual da Separação com a Semente de Cristal Selvagem."),
    keyItem("odc_key_selo_passagem_conselho", "Selo de Passagem do Conselho dos Senhores", "Item-Chave de Aventura (Cap. 3–4). Credencial oficial que autoriza passagem diplomática e acesso restrito sob o Pacto."),
    keyItem("odc_key_carta_secreta_rota_zamindya", "Carta Secreta da Rota de Zamindya", "Item-Chave de Aventura (Cap. 3–5). Correspondência cifrada indicando a rota oculta até Zamindya e o Portão do Primeiro Ciclo."),
    keyItem("odc_key_carta_lacrada_mentira_sangue", "Carta Lacrada da Mentira de Sangue", "Item-Chave de Aventura (Cap. 3). Prova documental contra Duque Zaratrusta sobre o destino do marido de Helena Corvus."),
    keyItem("odc_key_selo_emergencia_archimedes_vane", "Selo de Emergência de Archimedes Vane", "Item-Chave de Aventura (Cap. 4). Selo magitec de autorização emergencial das oficinas e forjas de Alamelon."),
    keyItem("odc_key_mapa_coracao_terra", "Mapa do Coração da Terra (Página Selada de Balthazar)", "Item-Chave de Aventura (Cap. 4–5). Página selada obtida de Balthazar Orlov revelando o caminho até o Vestíbulo e o Coração da Terra.")
  ];

  if (global.LIVRO_ALMA_ITENS_MUNDANOS && typeof global.LIVRO_ALMA_ITENS_MUNDANOS.registerItems === "function") {
    global.LIVRO_ALMA_ITENS_MUNDANOS.registerItems(MUNDANE_AND_MATERIALS);
  }
})(typeof window !== "undefined" ? window : globalThis);
