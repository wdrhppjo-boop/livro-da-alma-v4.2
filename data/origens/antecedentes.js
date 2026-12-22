/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 22: 17 ORIGENS (ANTECEDENTES PHB 2024)
   Arquivo: data/origens/antecedentes.js
   Dependência: data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
   Conteúdo:
     - Todas as 16 Origens Oficiais do PHB 2024 + Origem Personalizada (17)
     - Atributos de Origem (+2/+1 ou +1/+1/+1), Talento de Origem, 2 Perícias,
       Ferramentas/Instrumentos fixos ou de escolha e Pacote Físico vs. 50 PO
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ORIGENS || typeof global.LIVRO_ALMA_ORIGENS.registerBackgrounds !== "function") {
    console.error("LIVRO_ALMA_ORIGENS não encontrado. Carregue registro-origens.js antes de antecedentes.js.");
    return;
  }

  global.LIVRO_ALMA_ORIGENS.registerBackgrounds([
    {
      id: "acolito", name: "Acólito", enName: "Acolyte", icon: "🕯️",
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
      id: "artesao", name: "Artesão", enName: "Artisan", icon: "⚒️",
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
      id: "charlatao", name: "Charlatão", enName: "Charlatan", icon: "🎭",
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
      id: "criminoso", name: "Criminoso", enName: "Criminal", icon: "🗝️",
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
      id: "artista", name: "Artista", enName: "Entertainer", icon: "🎵",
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
      id: "fazendeiro", name: "Fazendeiro", enName: "Farmer", icon: "🌾",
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
      id: "guarda", name: "Guarda", enName: "Guard", icon: "🛡️",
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
      id: "guia", name: "Guia", enName: "Guide", icon: "🧭",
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
      id: "eremita", name: "Eremita", enName: "Hermit", icon: "🌿",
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
      id: "mercador", name: "Mercador", enName: "Merchant", icon: "💰",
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
      id: "nobre", name: "Nobre", enName: "Noble", icon: "👑",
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
      id: "sabio", name: "Sábio", enName: "Sage", icon: "📚",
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
      id: "marinheiro", name: "Marinheiro", enName: "Sailor", icon: "⚓",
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
      id: "escriba", name: "Escriba", enName: "Scribe", icon: "🖋️",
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
      id: "soldado", name: "Soldado", enName: "Soldier", icon: "⚔️",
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
      id: "andarilho", name: "Andarilho", enName: "Wayfarer", icon: "🎒",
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
    {
      id: "personalizado", name: "Personalizado", enName: "Custom", icon: "✨",
      flavor: "Origem livre definida com o Mestre: escolha atributos, 2 perícias, 1 ferramenta/instrumento e 50 PO.",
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
