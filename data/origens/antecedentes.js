/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3C, ENTREGA 3.13: 50 ORIGENS / ANTECEDENTES (5.5e)
   Arquivo: data/origens/antecedentes.js
   Dependência: data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
   Conteúdo (Total: 50 Origens):
     - 16 Origens Oficiais do PHB 2024
     - 15 Origens Clássicas de Fantasia
     - 8 Origens Integradas às Bancadas & Mecânicas do Livro da Alma
       (Alquimista Pirotécnico atualizado para Suplementos de Detonação)
     - 10 Novas Origens v7.2 (incluindo Artilheiro de Cerco e Sapador de Minas
       com Suplementos de Detonação, Pistoleiro de Fronteira, Cervejeiro de
       Taverna, Vigia de Fronteira, Caravaneiro das Rotas, Alquimista de
       Laboratório, Arquivista de Tomos, Construtor de Fortalezas e Vidreiro)
     - 1 Origem Personalizada (Livre)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ORIGENS || typeof global.LIVRO_ALMA_ORIGENS.registerBackgrounds !== "function") {
    console.error("LIVRO_ALMA_ORIGENS não encontrado. Carregue registro-origens.js antes de antecedentes.js.");
    return;
  }

  global.LIVRO_ALMA_ORIGENS.registerBackgrounds([
    /* ========================================================================
       BLOCO 1: 16 ORIGENS OFICIAIS DO PHB 2024
       ======================================================================== */
    {
      id: "acolito", name: "Acólito", enName: "Acolyte", source: "PHB 2024", icon: "🕯️",
      flavor: "Criado em templos e santuários, dedicado a ritos sagrados, escrituras e amparo espiritual.",
      attrs: ["INT", "SAB", "CAR"],
      originFeat: "Iniciado em Magia (Clérigo)", originFeatId: "iniciado_em_magia",
      skills: ["intuicao", "religiao"],
      tool: "suprimentos_caligrafo", toolProfsFixed: ["suprimentos_caligrafo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 8,
        items: [
          { name: "Suprimentos de Calígrafo", toolId: "suprimentos_caligrafo", category: "tool", qty: 1, weightKg: 2.5 },
          { name: "Livro de Orações", category: "quest", qty: 1, weightKg: 2.5 },
          { name: "Amuleto (Símbolo Sagrado)", focusId: "foco_amuleto", category: "equip", qty: 1, weightKg: 0.5 },
          { name: "Manto de Acólito", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "artesao", name: "Artesão", enName: "Artisan", source: "PHB 2024", icon: "⚒️",
      flavor: "Treinado em oficinas e guildas comerciais, habituado a avaliar materiais e produzir obras duráveis.",
      attrs: ["FOR", "DES", "INT"],
      originFeat: "Artífice Habilidoso", originFeatId: "artifice_habilidoso",
      skills: ["investigacao", "persuasao"],
      tool: "ferramentas_ferreiro",
      toolProfsFixed: [],
      toolProfsChoice: { count: 1, category: "Artesão", label: "Origem Artesão: escolha 1 Ferramenta de Artesão" },
      gold: 50,
      equipmentPack: {
        goldPo: 32,
        items: [
          { name: "Ferramenta de Artesão (Escolhida)", fromChoice: "bg_tool", category: "tool", qty: 1, weightKg: 3 },
          { name: "Bolsa de Couro", category: "quest", qty: 2, weightKg: 0.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "charlatao", name: "Charlatão", enName: "Charlatan", source: "PHB 2024", icon: "🎭",
      flavor: "Mestre do blefe, dos documentos forjados e da leitura rápida das fraquezas alheias.",
      attrs: ["DES", "CON", "CAR"],
      originFeat: "Habilidoso", originFeatId: "habilidoso",
      skills: ["enganacao", "prestidigitacao"],
      tool: "kit_falsificacao", toolProfsFixed: ["kit_falsificacao"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 15,
        items: [
          { name: "Kit de Falsificação", toolId: "kit_falsificacao", category: "tool", qty: 1, weightKg: 2.5 },
          { name: "Fantasia / Traje de Disfarce", category: "quest", qty: 1, weightKg: 2 },
          { name: "Traje Fino", category: "quest", qty: 1, weightKg: 3 }
        ]
      }
    },
    {
      id: "criminoso", name: "Criminoso", enName: "Criminal", source: "PHB 2024", icon: "🗝️",
      flavor: "Acostumado a becos escuros, fechaduras teimosas e saídas de emergência bem planejadas.",
      attrs: ["DES", "CON", "INT"],
      originFeat: "Alerta", originFeatId: "alerta",
      skills: ["furtividade", "prestidigitacao"],
      tool: "ferramentas_ladrao", toolProfsFixed: ["ferramentas_ladrao"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 16,
        items: [
          { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 },
          { name: "Ferramentas de Ladrão", toolId: "ferramentas_ladrao", category: "tool", qty: 1, weightKg: 0.5 },
          { name: "Pé de Cabra", category: "quest", qty: 1, weightKg: 2.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "artista", name: "Artista", enName: "Entertainer", source: "PHB 2024", icon: "🎵",
      flavor: "Cresceu sob palcos, tavernas e praças públicas, conquistando multidões com música e acrobacia.",
      attrs: ["FOR", "DES", "CAR"],
      originFeat: "Músico", originFeatId: "musico",
      skills: ["acrobacia", "atuacao"],
      tool: "inst_alaude",
      toolProfsFixed: [],
      toolProfsChoice: { count: 1, category: "Instrumento", label: "Origem Artista: escolha 1 Instrumento Musical" },
      gold: 50,
      equipmentPack: {
        goldPo: 11,
        items: [
          { name: "Instrumento Musical (Escolhido)", fromChoice: "bg_tool", category: "tool", qty: 1, weightKg: 1 },
          { name: "Traje de Apresentação", category: "quest", qty: 2, weightKg: 2 },
          { name: "Espelho de Aço", category: "quest", qty: 1, weightKg: 0.25 }
        ]
      }
    },
    {
      id: "fazendeiro", name: "Fazendeiro", enName: "Farmer", source: "PHB 2024", icon: "🌾",
      flavor: "Calejado pelo trabalho no campo, conhecedor das estações, da terra e do manejo de animais.",
      attrs: ["FOR", "CON", "SAB"],
      originFeat: "Vigoroso", originFeatId: "vigoroso",
      skills: ["adestrar_animais", "natureza"],
      tool: "ferramentas_carpinteiro", toolProfsFixed: ["ferramentas_carpinteiro"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 30,
        items: [
          { name: "Foice Curta", weaponId: "foice_curta", category: "equip", qty: 1, weightKg: 1 },
          { name: "Ferramentas de Carpinteiro", toolId: "ferramentas_carpinteiro", category: "tool", qty: 1, weightKg: 3 },
          { name: "Kit de Primeiros Socorros", category: "consumable", qty: 1, weightKg: 1.5 },
          { name: "Pá", category: "quest", qty: 1, weightKg: 2.5 }
        ]
      }
    },
    {
      id: "guarda", name: "Guarda", enName: "Guard", source: "PHB 2024", icon: "🛡️",
      flavor: "Treinado em muralhas e patrulhas urbanas para detectar ameaças antes do primeiro golpe.",
      attrs: ["FOR", "INT", "SAB"],
      originFeat: "Alerta", originFeatId: "alerta",
      skills: ["atletismo", "percepcao"],
      tool: "conjunto_jogos", toolProfsFixed: ["conjunto_jogos"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 12,
        items: [
          { name: "Lança", weaponId: "lanca", category: "equip", qty: 1, weightKg: 1.5 },
          { name: "Besta Leve", weaponId: "besta_leve", category: "equip", qty: 1, weightKg: 2.5 },
          { name: "Virotes", category: "ammo", ammoTypeId: "virote", qty: 20, weightKg: 0.05 },
          { name: "Algemas", category: "quest", qty: 1, weightKg: 3 },
          { name: "Lanterna Furta-Fogo", category: "quest", qty: 1, weightKg: 1 }
        ]
      }
    },
    {
      id: "guia", name: "Guia", enName: "Guide", source: "PHB 2024", icon: "🧭",
      flavor: "Rastreador das estradas selvagens, capaz de conduzir expedições inteiras sem se perder.",
      attrs: ["DES", "CON", "SAB"],
      originFeat: "Iniciado em Magia (Druida)", originFeatId: "iniciado_em_magia",
      skills: ["furtividade", "sobrevivencia"],
      tool: "ferramentas_cartografo", toolProfsFixed: ["ferramentas_cartografo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 3,
        items: [
          { name: "Arco Curto", weaponId: "arco_curto", category: "equip", qty: 1, weightKg: 1 },
          { name: "Flechas", category: "ammo", ammoTypeId: "flecha", qty: 20, weightKg: 0.05 },
          { name: "Ferramentas de Cartógrafo", toolId: "ferramentas_cartografo", category: "tool", qty: 1, weightKg: 3 },
          { name: "Barraca e Saco de Dormir", category: "quest", qty: 1, weightKg: 9 }
        ]
      }
    },
    {
      id: "eremita", name: "Eremita", enName: "Hermit", source: "PHB 2024", icon: "🌿",
      flavor: "Passou anos em retiro longe das cidades, cultivando ervas medicinais e meditação profunda.",
      attrs: ["CON", "SAB", "CAR"],
      originFeat: "Curandeiro", originFeatId: "curandeiro_talento",
      skills: ["medicina", "religiao"],
      tool: "kit_herbalismo", toolProfsFixed: ["kit_herbalismo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 16,
        items: [
          { name: "Bordão", weaponId: "bordao", category: "equip", qty: 1, weightKg: 2 },
          { name: "Kit de Herbalismo", toolId: "kit_herbalismo", category: "tool", qty: 1, weightKg: 1.5 },
          { name: "Saco de Dormir", category: "quest", qty: 1, weightKg: 3.5 },
          { name: "Livro de Filosofia", category: "quest", qty: 1, weightKg: 2.5 }
        ]
      }
    },
    {
      id: "mercador", name: "Mercador", enName: "Merchant", source: "PHB 2024", icon: "💰",
      flavor: "Viajou por caravanas e portos negociando especiarias, metais raros e contratos lucrativos.",
      attrs: ["CON", "INT", "CAR"],
      originFeat: "Sortudo", originFeatId: "sortudo",
      skills: ["adestrar_animais", "persuasao"],
      tool: "ferramentas_navegador", toolProfsFixed: ["ferramentas_navegador"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 22,
        items: [
          { name: "Ferramentas de Navegador", toolId: "ferramentas_navegador", category: "tool", qty: 1, weightKg: 1 },
          { name: "Bolsas de Mercador", category: "quest", qty: 2, weightKg: 0.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "nobre", name: "Nobre", enName: "Noble", source: "PHB 2024", icon: "👑",
      flavor: "Educado em cortes e linhagens tradicionais, versado em etiqueta, história e diplomacia.",
      attrs: ["FOR", "INT", "CAR"],
      originFeat: "Habilidoso", originFeatId: "habilidoso",
      skills: ["historia", "persuasao"],
      tool: "conjunto_jogos", toolProfsFixed: ["conjunto_jogos"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 29,
        items: [
          { name: "Conjunto de Jogos", toolId: "conjunto_jogos", category: "tool", qty: 1, weightKg: 0.5 },
          { name: "Traje Fino", category: "quest", qty: 1, weightKg: 3 },
          { name: "Perfume", category: "consumable", qty: 1, weightKg: 0.1 }
        ]
      }
    },
    {
      id: "sabio", name: "Sábio", enName: "Sage", source: "PHB 2024", icon: "📚",
      flavor: "Dedicou a juventude a arquivos, bibliotecas e tratados antigos em busca de segredos arcanos.",
      attrs: ["CON", "INT", "SAB"],
      originFeat: "Iniciado em Magia (Mago)", originFeatId: "iniciado_em_magia",
      skills: ["arcanismo", "historia"],
      tool: "suprimentos_caligrafo", toolProfsFixed: ["suprimentos_caligrafo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 8,
        items: [
          { name: "Bordão", weaponId: "bordao", category: "equip", qty: 1, weightKg: 2 },
          { name: "Suprimentos de Calígrafo", toolId: "suprimentos_caligrafo", category: "tool", qty: 1, weightKg: 2.5 },
          { name: "Livro de História", category: "quest", qty: 1, weightKg: 2.5 },
          { name: "Manto de Erudito", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "marinheiro", name: "Marinheiro", enName: "Sailor", source: "PHB 2024", icon: "⚓",
      flavor: "Temperado por tempestades em alto-mar, cordames escorregadios e brigas de cais.",
      attrs: ["FOR", "DES", "SAB"],
      originFeat: "Brigão de Taverna", originFeatId: "brigao_de_taverna",
      skills: ["acrobacia", "percepcao"],
      tool: "ferramentas_navegador", toolProfsFixed: ["ferramentas_navegador"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 20,
        items: [
          { name: "Adaga", weaponId: "adaga", category: "equip", qty: 1, weightKg: 0.5 },
          { name: "Ferramentas de Navegador", toolId: "ferramentas_navegador", category: "tool", qty: 1, weightKg: 1 },
          { name: "Corda (15 m)", category: "quest", qty: 1, weightKg: 2.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "escriba", name: "Escriba", enName: "Scribe", source: "PHB 2024", icon: "🖋️",
      flavor: "Copista minucioso treinado para notar inconsistências sutis em contratos, mapas e tomos.",
      attrs: ["DES", "INT", "SAB"],
      originFeat: "Habilidoso", originFeatId: "habilidoso",
      skills: ["investigacao", "percepcao"],
      tool: "suprimentos_caligrafo", toolProfsFixed: ["suprimentos_caligrafo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 23,
        items: [
          { name: "Suprimentos de Calígrafo", toolId: "suprimentos_caligrafo", category: "tool", qty: 1, weightKg: 2.5 },
          { name: "Pergaminhos", category: "quest", qty: 10, weightKg: 0.05 },
          { name: "Lâmpada", category: "quest", qty: 1, weightKg: 0.5 },
          { name: "Traje Fino", category: "quest", qty: 1, weightKg: 3 }
        ]
      }
    },
    {
      id: "soldado", name: "Soldado", enName: "Soldier", source: "PHB 2024", icon: "⚔️",
      flavor: "Veterano de marchas, formações e acampamentos militares, pronto para o choque frontal.",
      attrs: ["FOR", "DES", "CON"],
      originFeat: "Atacante Selvagem", originFeatId: "atacante_selvagem",
      skills: ["atletismo", "intimidacao"],
      tool: "conjunto_jogos", toolProfsFixed: ["conjunto_jogos"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 14,
        items: [
          { name: "Lança", weaponId: "lanca", category: "equip", qty: 1, weightKg: 1.5 },
          { name: "Arco Curto", weaponId: "arco_curto", category: "equip", qty: 1, weightKg: 1 },
          { name: "Flechas", category: "ammo", ammoTypeId: "flecha", qty: 20, weightKg: 0.05 },
          { name: "Kit de Primeiros Socorros", category: "consumable", qty: 1, weightKg: 1.5 },
          { name: "Conjunto de Jogos", toolId: "conjunto_jogos", category: "tool", qty: 1, weightKg: 0.5 }
        ]
      }
    },
    {
      id: "andarilho", name: "Andarilho", enName: "Wayfarer", source: "PHB 2024", icon: "🎒",
      flavor: "Sobreviveu nas ruas e estradas confiando na intuição, na sorte e em mãos ligeiras.",
      attrs: ["DES", "SAB", "CAR"],
      originFeat: "Sortudo", originFeatId: "sortudo",
      skills: ["furtividade", "intuicao"],
      tool: "ferramentas_ladrao", toolProfsFixed: ["ferramentas_ladrao"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 16,
        items: [
          { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 },
          { name: "Ferramentas de Ladrão", toolId: "ferramentas_ladrao", category: "tool", qty: 1, weightKg: 0.5 },
          { name: "Saco de Dormir", category: "quest", qty: 1, weightKg: 3.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },

    /* ========================================================================
       BLOCO 2: 15 ORIGENS CLÁSSICAS DE FANTASIA
       ======================================================================== */
    {
      id: "cavaleiro_errante", name: "Cavaleiro Errante", enName: "Knight Errant", source: "Livro da Alma", icon: "🏇",
      flavor: "Formado sob códigos de honra e torneios de justa, percorre estradas defendendo juramentos sem depender de feudos.",
      attrs: ["FOR", "CON", "CAR"],
      originFeat: "Coração Inabalável", originFeatId: "coracao_inabalavel",
      skills: ["atletismo", "historia"],
      tool: "conjunto_jogos", toolProfsFixed: ["conjunto_jogos"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 20,
        items: [
          { name: "Lança", weaponId: "lanca", category: "equip", qty: 1, weightKg: 1.5 },
          { name: "Estandarte & Brasão Pessoal", category: "quest", qty: 1, weightKg: 1 },
          { name: "Traje Fino", category: "quest", qty: 1, weightKg: 3 },
          { name: "Óleo de Linhaça Fervido", category: "consumable", qty: 5, weightKg: 0.05 }
        ]
      }
    },
    {
      id: "cacador_recompensas", name: "Caçador de Recompensas", enName: "Bounty Hunter", source: "Livro da Alma", icon: "🎯",
      flavor: "Rastreador urbano e selvagem habituado a capturar foragidos vivos ou mortos por contratos da guilda.",
      attrs: ["DES", "SAB", "CAR"],
      originFeat: "Rastreador Implacável", originFeatId: "rastreador_implacavel",
      skills: ["investigacao", "sobrevivencia"],
      tool: "ferramentas_ladrao", toolProfsFixed: ["ferramentas_ladrao"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 15,
        items: [
          { name: "Besta Leve", weaponId: "besta_leve", category: "equip", qty: 1, weightKg: 2.5 },
          { name: "Virotes", category: "ammo", ammoTypeId: "virote", qty: 20, weightKg: 0.05 },
          { name: "Algemas", category: "quest", qty: 1, weightKg: 3 },
          { name: "Corda (15 m)", category: "quest", qty: 1, weightKg: 2.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "espiao", name: "Espião", enName: "Spy", source: "Livro da Alma", icon: "🕵️",
      flavor: "Agente de inteligência treinado em códigos cifrados, infiltrações silenciosas e identidades falsas.",
      attrs: ["DES", "INT", "CAR"],
      originFeat: "Sombra Urbana", originFeatId: "sombra_urbana",
      skills: ["enganacao", "furtividade"],
      tool: "kit_disfarce", toolProfsFixed: ["kit_disfarce"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 15,
        items: [
          { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 },
          { name: "Kit de Disfarce", toolId: "kit_disfarce", category: "tool", qty: 1, weightKg: 1.5 },
          { name: "Espelho de Aço", category: "quest", qty: 1, weightKg: 0.25 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "gladiador", name: "Gladiador", enName: "Gladiator", source: "Livro da Alma", icon: "🏟️",
      flavor: "Forjado sob o rugido das arquibancadas, transforma cada combate em espetáculo letal e resistência extrema.",
      attrs: ["FOR", "CON", "CAR"],
      originFeat: "Sangue de Arena", originFeatId: "sangue_de_arena",
      skills: ["acrobacia", "atuacao"],
      tool: "conjunto_jogos", toolProfsFixed: ["conjunto_jogos"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 22,
        items: [
          { name: "Lança", weaponId: "lanca", category: "equip", qty: 1, weightKg: 1.5 },
          { name: "Kit de Primeiros Socorros", category: "consumable", qty: 1, weightKg: 1.5 },
          { name: "Traje de Apresentação", category: "quest", qty: 1, weightKg: 2 },
          { name: "Lembrança de Vitória da Arena", category: "quest", qty: 1, weightKg: 0.2 }
        ]
      }
    },
    {
      id: "pirata", name: "Pirata / Corsário", enName: "Pirate", source: "Livro da Alma", icon: "🏴‍☠️",
      flavor: "Veterano de abordagens em alto-mar, mapas rasgados e rotas fora da lei entre ilhas e portos livres.",
      attrs: ["DES", "CON", "CAR"],
      originFeat: "Lobo do Mar", originFeatId: "lobo_do_mar",
      skills: ["atletismo", "intimidacao"],
      tool: "ferramentas_navegador", toolProfsFixed: ["ferramentas_navegador"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 18,
        items: [
          { name: "Adaga", weaponId: "adaga", category: "equip", qty: 1, weightKg: 0.5 },
          { name: "Ferramentas de Navegador", toolId: "ferramentas_navegador", category: "tool", qty: 1, weightKg: 1 },
          { name: "Corda de Seda (15 m)", category: "quest", qty: 1, weightKg: 1.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "heroi_do_povo", name: "Herói do Povo", enName: "Folk Hero", source: "Livro da Alma", icon: "🌟",
      flavor: "Nascido entre camponeses e trabalhadores, ergueu-se contra um tirano ou monstro e ganhou o respeito do povo.",
      attrs: ["FOR", "CON", "SAB"],
      originFeat: "Esperança do Povo", originFeatId: "esperanca_do_povo",
      skills: ["adestrar_animais", "sobrevivencia"],
      tool: "ferramentas_carpinteiro",
      toolProfsFixed: [],
      toolProfsChoice: { count: 1, category: "Artesão", label: "Origem Herói do Povo: escolha 1 Ferramenta de Artesão" },
      gold: 50,
      equipmentPack: {
        goldPo: 24,
        items: [
          { name: "Ferramenta de Artesão (Escolhida)", fromChoice: "bg_tool", category: "tool", qty: 1, weightKg: 3 },
          { name: "Pá", category: "quest", qty: 1, weightKg: 2.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 },
          { name: "Rações de Viagem (1 dia)", category: "consumable", qty: 5, weightKg: 1 }
        ]
      }
    },
    {
      id: "forasteiro", name: "Forasteiro / Nômade", enName: "Outlander", source: "Livro da Alma", icon: "🏕️",
      flavor: "Criado nas fronteiras indomadas longe de muralhas, lê o tempo nas nuvens e sobrevive em qualquer bioma.",
      attrs: ["FOR", "DES", "SAB"],
      originFeat: "Filho das Estradas", originFeatId: "filho_das_estradas",
      skills: ["atletismo", "sobrevivencia"],
      tool: "inst_flauta",
      toolProfsFixed: [],
      toolProfsChoice: { count: 1, category: "Instrumento", label: "Origem Forasteiro: escolha 1 Instrumento Musical" },
      gold: 50,
      equipmentPack: {
        goldPo: 14,
        items: [
          { name: "Bordão", weaponId: "bordao", category: "equip", qty: 1, weightKg: 2 },
          { name: "Instrumento Musical (Escolhido)", fromChoice: "bg_tool", category: "tool", qty: 1, weightKg: 1 },
          { name: "Saco de Dormir", category: "quest", qty: 1, weightKg: 3.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "investigador", name: "Investigador", enName: "Investigator", source: "Livro da Alma", icon: "🔍",
      flavor: "Detetive incansável que desmonta conspirações, rastreia pistas ocultas e desvenda crimes impossíveis.",
      attrs: ["INT", "SAB", "CAR"],
      originFeat: "Olho Clínico", originFeatId: "olho_clinico",
      skills: ["intuicao", "investigacao"],
      tool: "kit_falsificacao", toolProfsFixed: ["kit_falsificacao"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 15,
        items: [
          { name: "Kit de Falsificação", toolId: "kit_falsificacao", category: "tool", qty: 1, weightKg: 2.5 },
          { name: "Lanterna Furta-Fogo", category: "quest", qty: 1, weightKg: 1 },
          { name: "Caderno de Anotações & Tinta", category: "quest", qty: 1, weightKg: 0.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "cacador_monstros", name: "Caçador de Monstros", enName: "Monster Hunter", source: "Livro da Alma", icon: "🐺",
      flavor: "Treinado para identificar fraquezas de feras, mortos-vivos e abominações antes de entrar em seu covil.",
      attrs: ["FOR", "DES", "SAB"],
      originFeat: "Estudioso de Feras", originFeatId: "estudioso_de_feras",
      skills: ["natureza", "percepcao"],
      tool: "kit_herbalismo", toolProfsFixed: ["kit_herbalismo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 12,
        items: [
          { name: "Arco Curto", weaponId: "arco_curto", category: "equip", qty: 1, weightKg: 1 },
          { name: "Flechas", category: "ammo", ammoTypeId: "flecha", qty: 20, weightKg: 0.05 },
          { name: "Kit de Herbalismo", toolId: "kit_herbalismo", category: "tool", qty: 1, weightKg: 1.5 },
          { name: "Estaca de Madeira & Espelho de Aço", category: "quest", qty: 1, weightKg: 0.75 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "contrabandista", name: "Contrabandista", enName: "Smuggler", source: "Livro da Alma", icon: "📦",
      flavor: "Conhece postos de alfândega, fundos falsos e rotas noturnas onde mercadorias raras trocam de mãos sem perguntas.",
      attrs: ["DES", "INT", "CAR"],
      originFeat: "Mãos Ligeiras", originFeatId: "maos_ligeiras",
      skills: ["enganacao", "prestidigitacao"],
      tool: "ferramentas_navegador", toolProfsFixed: ["ferramentas_navegador"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 20,
        items: [
          { name: "Adaga", weaponId: "adaga", category: "equip", qty: 1, weightKg: 0.5 },
          { name: "Ferramentas de Navegador", toolId: "ferramentas_navegador", category: "tool", qty: 1, weightKg: 1 },
          { name: "Bolsa com Fundo Falso", category: "quest", qty: 1, weightKg: 0.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "arqueologo", name: "Arqueólogo", enName: "Archaeologist", source: "Livro da Alma", icon: "🏺",
      flavor: "Explorador de tumbas esquecidas, templos soterrados e línguas mortas, acostumado a evitar armadilhas antigas.",
      attrs: ["DES", "INT", "SAB"],
      originFeat: "Desbravador de Ruínas", originFeatId: "desbravador_de_ruinas",
      skills: ["historia", "sobrevivencia"],
      tool: "ferramentas_cartografo", toolProfsFixed: ["ferramentas_cartografo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 14,
        items: [
          { name: "Ferramentas de Cartógrafo", toolId: "ferramentas_cartografo", category: "tool", qty: 1, weightKg: 3 },
          { name: "Lanterna com Capuz", category: "quest", qty: 1, weightKg: 1 },
          { name: "Pé de Cabra", category: "quest", qty: 1, weightKg: 2.5 },
          { name: "Corda (15 m)", category: "quest", qty: 1, weightKg: 2.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "mercenario", name: "Mercenário Veterano", enName: "Mercenary Veteran", source: "Livro da Alma", icon: "🪙",
      flavor: "Lutou sob bandeiras de companhias livres, aprendendo a negociar soldo, manter aço afiado e sobreviver a cercos.",
      attrs: ["FOR", "DES", "CON"],
      originFeat: "Cicatrizes de Guerra", originFeatId: "cicatrizes_de_guerra",
      skills: ["atletismo", "persuasao"],
      tool: "conjunto_jogos", toolProfsFixed: ["conjunto_jogos"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 24,
        items: [
          { name: "Lança", weaponId: "lanca", category: "equip", qty: 1, weightKg: 1.5 },
          { name: "Conjunto de Jogos", toolId: "conjunto_jogos", category: "tool", qty: 1, weightKg: 0.5 },
          { name: "Kit de Primeiros Socorros", category: "consumable", qty: 1, weightKg: 1.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "medico_campo", name: "Médico de Campo", enName: "Field Medic", source: "Livro da Alma", icon: "🩹",
      flavor: "Acostumado a estancar hemorragias sob chuva de flechas e manter companheiros vivos no meio do caos.",
      attrs: ["CON", "INT", "SAB"],
      originFeat: "Cirurgião de Batalha", originFeatId: "cirurgiao_de_batalha",
      skills: ["medicina", "percepcao"],
      tool: "kit_herbalismo", toolProfsFixed: ["kit_herbalismo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 22,
        items: [
          { name: "Kit de Herbalismo", toolId: "kit_herbalismo", category: "tool", qty: 1, weightKg: 1.5 },
          { name: "Kit de Primeiros Socorros", category: "consumable", qty: 2, weightKg: 1.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "cortesao", name: "Cortesão / Diplomata", enName: "Courtier", source: "Livro da Alma", icon: "🕊️",
      flavor: "Navega intrigas de palácio, tratados entre reinos e salões nobres onde uma palavra vale mais que uma espada.",
      attrs: ["INT", "SAB", "CAR"],
      originFeat: "Língua de Prata", originFeatId: "lingua_de_prata",
      skills: ["intuicao", "persuasao"],
      tool: "suprimentos_caligrafo", toolProfsFixed: ["suprimentos_caligrafo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 20,
        items: [
          { name: "Suprimentos de Calígrafo", toolId: "suprimentos_caligrafo", category: "tool", qty: 1, weightKg: 2.5 },
          { name: "Traje Fino", category: "quest", qty: 1, weightKg: 3 },
          { name: "Anel de Sinete Diplomático", category: "quest", qty: 1, weightKg: 0.05 }
        ]
      }
    },
    {
      id: "orfao_guerra", name: "Órfão de Guerra", enName: "War Orphan", source: "Livro da Alma", icon: "🌑",
      flavor: "Cresceu entre ruínas e cidades sitiadas, desenvolvendo reflexos afiados e a determinação de nunca mais ficar indefeso.",
      attrs: ["DES", "CON", "SAB"],
      originFeat: "Instinto de Sobrevivência", originFeatId: "instinto_de_sobrevivencia",
      skills: ["furtividade", "sobrevivencia"],
      tool: "kit_disfarce", toolProfsFixed: ["kit_disfarce"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 18,
        items: [
          { name: "Adaga", weaponId: "adaga", category: "equip", qty: 1, weightKg: 0.5 },
          { name: "Kit de Disfarce", toolId: "kit_disfarce", category: "tool", qty: 1, weightKg: 1.5 },
          { name: "Saco de Dormir", category: "quest", qty: 1, weightKg: 3.5 },
          { name: "Rações de Viagem (1 dia)", category: "consumable", qty: 4, weightKg: 1 }
        ]
      }
    },

    /* ========================================================================
       BLOCO 3: 8 ORIGENS INTEGRADAS ÀS BANCADAS & MECÂNICAS DO LIVRO DA ALMA
       ======================================================================== */
    {
      id: "aprendiz_forjador", name: "Aprendiz de Forjador", enName: "Smith's Apprentice", source: "Livro da Alma", icon: "🔥",
      flavor: "Passou anos soprando foles e temperando lâminas na bigorna, reconhecendo a dureza de cada metal pelo som do martelo.",
      attrs: ["FOR", "CON", "INT"],
      originFeat: "Olho de Forja", originFeatId: "olho_de_forja",
      skills: ["atletismo", "investigacao"],
      tool: "ferramentas_ferreiro", toolProfsFixed: ["ferramentas_ferreiro"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 24,
        items: [
          { name: "Ferramentas de Ferreiro", toolId: "ferramentas_ferreiro", category: "tool", qty: 1, weightKg: 4 },
          { name: "Óleo de Linhaça Fervido", category: "consumable", qty: 5, weightKg: 0.05 },
          { name: "Avental de Couro & Traje de Viajante", category: "quest", qty: 1, weightKg: 2.5 }
        ]
      }
    },
    {
      id: "ervanario_ramos", name: "Ervanário dos Ramos", enName: "Branch Herbalist", source: "Livro da Alma", icon: "🌱",
      flavor: "Coletor especialista nas oito cores de ramos alquímicos, sabendo exatamente onde cada raiz brota após a chuva.",
      attrs: ["CON", "INT", "SAB"],
      originFeat: "Colhedor de Ramos", originFeatId: "colhedor_de_ramos",
      skills: ["medicina", "natureza"],
      tool: "kit_herbalismo", toolProfsFixed: ["kit_herbalismo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 26,
        items: [
          { name: "Kit de Herbalismo", toolId: "kit_herbalismo", category: "tool", qty: 1, weightKg: 1.5 },
          { name: "Foice Curta", weaponId: "foice_curta", category: "equip", qty: 1, weightKg: 1 },
          { name: "Bolsa Botânica de Ramos", category: "quest", qty: 1, weightKg: 0.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "cozinheiro_monstros", name: "Cozinheiro de Monstros", enName: "Monster Chef", source: "Livro da Alma", icon: "🍲",
      flavor: "Mestre do caldeirão de campanha que transforma cortes de criaturas exóticas em banquetes revigorantes.",
      attrs: ["FOR", "CON", "SAB"],
      originFeat: "Iniciado em Cozinha Mágica", originFeatId: "iniciado_cozinha_magica",
      skills: ["natureza", "sobrevivencia"],
      tool: "utensilios_cozinheiro", toolProfsFixed: ["utensilios_cozinheiro"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 28,
        items: [
          { name: "Utensílios de Cozinheiro", toolId: "utensilios_cozinheiro", category: "tool", qty: 1, weightKg: 4 },
          { name: "Adaga (Faca de Açougueiro)", weaponId: "adaga", category: "equip", qty: 1, weightKg: 0.5 },
          { name: "Caixa de Temperos Secos", category: "quest", qty: 1, weightKg: 0.5 },
          { name: "Rações de Viagem (1 dia)", category: "consumable", qty: 4, weightKg: 1 }
        ]
      }
    },
    {
      id: "pirotecnico", name: "Alquimista Pirotécnico", enName: "Pyrotechnic Alchemist", source: "Livro da Alma v7.2", icon: "💣",
      flavor: "Fascinado por misturas reativas, pólvoras especiais e pavios cronometrados para abrir caminhos e linhas inimigas.",
      attrs: ["DES", "CON", "INT"],
      originFeat: "Manuseio de Pólvora", originFeatId: "manuseio_de_polvora",
      skills: ["arcanismo", "prestidigitacao"],
      tool: "suplementos_detonacao", toolProfsFixed: ["suplementos_detonacao"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 8,
        items: [
          { name: "Suplementos de Detonação", toolId: "suplementos_detonacao", category: "tool", qty: 1, weightKg: 4 },
          { name: "Caixa de Fogo (Pederneira)", category: "quest", qty: 1, weightKg: 0.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "boticario_venenoso", name: "Boticário Venenoso", enName: "Venom Apothecary", source: "Livro da Alma", icon: "☠️",
      flavor: "Estudioso de toxinas naturais e antídotos, treinado para extrair glândulas perigosas sem se envenenar.",
      attrs: ["DES", "INT", "SAB"],
      originFeat: "Aprendiz Toxicólogo", originFeatId: "aprendiz_toxicologo",
      skills: ["medicina", "natureza"],
      tool: "kit_venenos", toolProfsFixed: ["kit_venenos"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 8,
        items: [
          { name: "Kit de Venenos", toolId: "kit_venenos", category: "tool", qty: 1, weightKg: 1 },
          { name: "Frascos de Vidro Vazios", category: "quest", qty: 5, weightKg: 0.1 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "cacador_reliquias", name: "Caçador de Relíquias", enName: "Relic Seeker", source: "Livro da Alma", icon: "💎",
      flavor: "Atrai-se pelo eco mágico de armas adormecidas, orbes de essência e artefatos despertos de eras antigas.",
      attrs: ["DES", "INT", "CAR"],
      originFeat: "Sensibilidade a Relíquias", originFeatId: "sensibilidade_a_reliquias",
      skills: ["arcanismo", "historia"],
      tool: "ferramentas_joalheiro", toolProfsFixed: ["ferramentas_joalheiro"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 15,
        items: [
          { name: "Ferramentas de Joalheiro", toolId: "ferramentas_joalheiro", category: "tool", qty: 1, weightKg: 1 },
          { name: "Lanterna com Capuz", category: "quest", qty: 1, weightKg: 1 },
          { name: "Pergaminhos", category: "quest", qty: 5, weightKg: 0.05 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "menestrel_viajante", name: "Menestrel Viajante", enName: "Traveling Minstrel", source: "Livro da Alma", icon: "🎻",
      flavor: "Percorre tavernas e estradas coletando crônicas, canções heroicas e rumores de tesouros esquecidos.",
      attrs: ["DES", "SAB", "CAR"],
      originFeat: "Melodia da Estrada", originFeatId: "melodia_da_estrada",
      skills: ["atuacao", "historia"],
      tool: "inst_alaude",
      toolProfsFixed: [],
      toolProfsChoice: { count: 1, category: "Instrumento", label: "Origem Menestrel Viajante: escolha 1 Instrumento Musical" },
      gold: 50,
      equipmentPack: {
        goldPo: 12,
        items: [
          { name: "Instrumento Musical (Escolhido)", fromChoice: "bg_tool", category: "tool", qty: 1, weightKg: 1 },
          { name: "Diário de Canções & Crônicas", category: "quest", qty: 1, weightKg: 0.5 },
          { name: "Saco de Dormir", category: "quest", qty: 1, weightKg: 3.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "engenheiro_oficina", name: "Engenheiro de Oficina", enName: "Workshop Engineer", source: "Livro da Alma", icon: "⚙️",
      flavor: "Inventor prático habituado a molas, engrenagens, armas mecânicas e reparos improvisados em campo.",
      attrs: ["DES", "CON", "INT"],
      originFeat: "Mecânico de Campo", originFeatId: "mecanico_de_campo",
      skills: ["arcanismo", "investigacao"],
      tool: "ferramentas_funileiro", toolProfsFixed: ["ferramentas_funileiro"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 10,
        items: [
          { name: "Ferramentas de Funileiro", toolId: "ferramentas_funileiro", category: "tool", qty: 1, weightKg: 5 },
          { name: "Óleo de Linhaça Fervido", category: "consumable", qty: 5, weightKg: 0.05 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },

    /* ========================================================================
       BLOCO 4: 10 NOVAS ORIGENS v7.2 (INCL. 2 C/ SUPLEMENTOS DE DETONAÇÃO)
       ======================================================================== */
    {
      id: "artilheiro_cerco", name: "Artilheiro de Cerco", enName: "Siege Gunner", source: "Livro da Alma v7.2", icon: "🔫",
      flavor: "Serviu em baterias de muralhas e navios de guerra, moldando munição de chumbo e calibrando cargas de pólvora sob fogo cerrado.",
      attrs: ["FOR", "DES", "INT"],
      originFeat: "Atirador de Pólvora", originFeatId: "atirador_de_polvora",
      skills: ["atletismo", "percepcao"],
      tool: "suplementos_detonacao", toolProfsFixed: ["suplementos_detonacao"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 8,
        items: [
          { name: "Suplementos de Detonação", toolId: "suplementos_detonacao", category: "tool", qty: 1, weightKg: 4 },
          { name: "Balas de Pistola / Mosquete", category: "ammo", subType: "ammo_firearm", qty: 10, weightKg: 0.025 },
          { name: "Pólvora Negra", category: "ammo", subType: "powder", powderId: "negra", qty: 10, weightKg: 0.04 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "sapador_mineiro", name: "Sapador de Minas", enName: "Mine Sapper", source: "Livro da Alma v7.2", icon: "🧨",
      flavor: "Especialista em abrir túneis em rocha viva, desarmar explosivos subterrâneos e derrubar barricadas com cargas calculadas.",
      attrs: ["FOR", "CON", "INT"],
      originFeat: "Sapador de Trincheira", originFeatId: "sapador_de_trincheira",
      skills: ["investigacao", "sobrevivencia"],
      tool: "suplementos_detonacao", toolProfsFixed: ["suplementos_detonacao"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 8,
        items: [
          { name: "Suplementos de Detonação", toolId: "suplementos_detonacao", category: "tool", qty: 1, weightKg: 4 },
          { name: "Picareta de Minerador", category: "quest", qty: 1, weightKg: 4.5 },
          { name: "Lanterna com Capuz", category: "quest", qty: 1, weightKg: 1 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "pistoleiro_errante", name: "Pistoleiro de Fronteira", enName: "Frontier Gunslinger", source: "Livro da Alma v7.2", icon: "🤠",
      flavor: "Percorreu terras sem lei confiando no coldre rápido, na manutenção impecável do cano e no olhar frio em duelos.",
      attrs: ["DES", "CON", "CAR"],
      originFeat: "Pistoleiro de Fronteira", originFeatId: "pistoleiro_de_fronteira",
      skills: ["intimidacao", "percepcao"],
      tool: "ferramentas_coureiro", toolProfsFixed: ["ferramentas_coureiro"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 24,
        items: [
          { name: "Ferramentas de Coureiro", toolId: "ferramentas_coureiro", category: "tool", qty: 1, weightKg: 2.5 },
          { name: "Balas de Pistola / Mosquete", category: "ammo", subType: "ammo_firearm", qty: 10, weightKg: 0.025 },
          { name: "Pólvora Negra", category: "ammo", subType: "powder", powderId: "negra", qty: 10, weightKg: 0.04 },
          { name: "Capa de Poeira & Coldre de Couro", category: "clothing", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "cervejeiro_taverna", name: "Cervejeiro de Taverna", enName: "Tavern Brewer", source: "Livro da Alma v7.2", icon: "🍺",
      flavor: "Mestre de barris, lúpulos raros e destilados regionais, acostumado a apaziguar ânimos e ouvir segredos no balcão.",
      attrs: ["CON", "SAB", "CAR"],
      originFeat: "Mestre Cervejeiro", originFeatId: "mestre_cervejeiro",
      skills: ["intuicao", "persuasao"],
      tool: "suprimentos_cervejeiro", toolProfsFixed: ["suprimentos_cervejeiro"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 20,
        items: [
          { name: "Suprimentos de Cervejeiro", toolId: "suprimentos_cervejeiro", category: "tool", qty: 1, weightKg: 4.5 },
          { name: "Cantil Reforçado", category: "quest", qty: 2, weightKg: 1.5 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "vigia_fronteira", name: "Vigia de Fronteira", enName: "Border Watchman", source: "Livro da Alma v7.2", icon: "🗼",
      flavor: "Acostumado a noites gélidas em torres avançadas, detectando fumaça, rastros e batedores a quilômetros de distância.",
      attrs: ["DES", "CON", "SAB"],
      originFeat: "Sentinela da Torre", originFeatId: "sentinela_da_torre",
      skills: ["percepcao", "sobrevivencia"],
      tool: "ferramentas_cartografo", toolProfsFixed: ["ferramentas_cartografo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 15,
        items: [
          { name: "Ferramentas de Cartógrafo", toolId: "ferramentas_cartografo", category: "tool", qty: 1, weightKg: 3 },
          { name: "Trombeta de Sinalização", category: "quest", qty: 1, weightKg: 0.5 },
          { name: "Lanterna Furta-Fogo", category: "quest", qty: 1, weightKg: 1 },
          { name: "Cobertor de Lã", category: "quest", qty: 1, weightKg: 1.5 }
        ]
      }
    },
    {
      id: "caravaneiro", name: "Caravaneiro das Rotas", enName: "Caravan Drover", source: "Livro da Alma v7.2", icon: "🐫",
      flavor: "Conduziu comboios carregados por desertos, serras e estradas perigosas, dominando logística, carga e trato com animais.",
      attrs: ["FOR", "CON", "CAR"],
      originFeat: "Caravaneiro Estradeiro", originFeatId: "caravaneiro_estradeiro",
      skills: ["adestrar_animais", "persuasao"],
      tool: "ferramentas_coureiro", toolProfsFixed: ["ferramentas_coureiro"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 24,
        items: [
          { name: "Ferramentas de Coureiro", toolId: "ferramentas_coureiro", category: "tool", qty: 1, weightKg: 2.5 },
          { name: "Corda de Cânhamo (15 m)", category: "quest", qty: 1, weightKg: 2.5 },
          { name: "Rações de Viagem (1 dia)", category: "consumable", qty: 6, weightKg: 1 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "alquimista_real", name: "Alquimista de Laboratório", enName: "Royal Alchemist", source: "Livro da Alma v7.2", icon: "⚗️",
      flavor: "Formado entre alambiques, tinturas elementais e óleos de têmpera para guildas acadêmicas e hospitais de corte.",
      attrs: ["CON", "INT", "SAB"],
      originFeat: "Instinto Arcano", originFeatId: "instinto_arcano",
      skills: ["arcanismo", "medicina"],
      tool: "suprimentos_alquimista", toolProfsFixed: ["suprimentos_alquimista"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 8,
        items: [
          { name: "Kit de Alquimista", toolId: "suprimentos_alquimista", category: "tool", qty: 1, weightKg: 4 },
          { name: "Frascos de Vidro Vazios", category: "quest", qty: 5, weightKg: 0.1 },
          { name: "Manto de Laboratório", category: "clothing", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "arquivista_proibido", name: "Arquivista de Tomos", enName: "Forbidden Archivist", source: "Livro da Alma v7.2", icon: "📜",
      flavor: "Catalogou grimórios selados, mapas antigos e registros esquecidos em cofres subterrâneos onde a memória vale ouro.",
      attrs: ["INT", "SAB", "CAR"],
      originFeat: "Memória Eidética", originFeatId: "memoria_eidetica",
      skills: ["arcanismo", "investigacao"],
      tool: "suprimentos_caligrafo", toolProfsFixed: ["suprimentos_caligrafo"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 20,
        items: [
          { name: "Suprimentos de Calígrafo", toolId: "suprimentos_caligrafo", category: "tool", qty: 1, weightKg: 2.5 },
          { name: "Estojo de Pergaminhos", category: "quest", qty: 2, weightKg: 0.5 },
          { name: "Lâmpada", category: "quest", qty: 1, weightKg: 0.5 },
          { name: "Traje de Erudito", category: "clothing", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "construtor_fortalezas", name: "Construtor de Fortalezas", enName: "Fortress Mason", source: "Livro da Alma v7.2", icon: "🏰",
      flavor: "Ergueu bastiões, pontes e muralhas de pedra, conhecendo pontos de suporte, passagens secretas e defesa de posição.",
      attrs: ["FOR", "CON", "INT"],
      originFeat: "Escudeiro Disciplinado", originFeatId: "escudeiro_disciplinado",
      skills: ["atletismo", "historia"],
      tool: "ferramentas_pedreiro", toolProfsFixed: ["ferramentas_pedreiro"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 24,
        items: [
          { name: "Ferramentas de Pedreiro", toolId: "ferramentas_pedreiro", category: "tool", qty: 1, weightKg: 4 },
          { name: "Giz e Fio de Prumo", category: "quest", qty: 1, weightKg: 0.25 },
          { name: "Traje de Viajante", category: "quest", qty: 1, weightKg: 2 }
        ]
      }
    },
    {
      id: "vidreiro_arcano", name: "Vidreiro de Relíquias", enName: "Arcane Glassblower", source: "Livro da Alma v7.2", icon: "🔮",
      flavor: "Moldou lentes de observatório, frascos resistentes a ácidos e recipientes de cristal para orbes e focos de conjuração.",
      attrs: ["DES", "INT", "CAR"],
      originFeat: "Negociador Nato", originFeatId: "negociador_nato",
      skills: ["arcanismo", "persuasao"],
      tool: "ferramentas_vidreiro", toolProfsFixed: ["ferramentas_vidreiro"], toolProfsChoice: null,
      gold: 50,
      equipmentPack: {
        goldPo: 12,
        items: [
          { name: "Ferramentas de Vidreiro", toolId: "ferramentas_vidreiro", category: "tool", qty: 1, weightKg: 2.5 },
          { name: "Lupa de Inspeção", category: "quest", qty: 1, weightKg: 0.1 },
          { name: "Frascos de Cristal Vazios", category: "quest", qty: 4, weightKg: 0.1 },
          { name: "Traje Fino", category: "clothing", qty: 1, weightKg: 3 }
        ]
      }
    },

    /* ========================================================================
       BLOCO 5: ORIGEM PERSONALIZADA (LIVRE — 50ª ORIGEM)
       ======================================================================== */
    {
      id: "personalizado", name: "Personalizado", enName: "Custom", source: "PHB 2024", icon: "✨",
      flavor: "Origem livre definida com o Mestre: escolha atributos (+2/+1 ou +1/+1/+1), qualquer Talento de Origem, 2 perícias, 1 ferramenta/instrumento e 50 PO.",
      attrs: ["FOR", "DES", "CON", "INT", "SAB", "CAR"],
      originFeat: "À escolha da mesa", originFeatId: null,
      skills: [],
      skillChoice: { count: 2, options: "any", label: "Origem Personalizada: escolha 2 Perícias" },
      tool: null,
      toolProfsFixed: [],
      toolProfsChoice: { count: 1, category: "all", label: "Origem Personalizada: escolha 1 Ferramenta ou Instrumento" },
      gold: 50,
      equipmentPack: { goldPo: 50, items: [] }
    }
  ]);
})(window);
