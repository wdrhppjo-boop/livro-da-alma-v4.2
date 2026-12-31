/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 30: REGISTRADOR MODULAR DE CLASSES
   Arquivo: data/classes/registro-classes.js
   Dependências (lidas dinamicamente):
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - js/core/store.js (LIVRO_ALMA_STORE)
   Responsabilidades:
     - Contrato modular `registerClass(classDef)` para as 19 classes individuais
       (12 PHB 2024 na Onda 3 + 7 Classes Extras dos PDFs na Onda 4)
     - Eliminação do fallback silencioso em `getClassById()` (Fix B2.2)
     - Ponte transparente para `SPECIES_55E`, `BACKGROUNDS_55E`, `TOOLS_DB` e
       `INSTRUMENTS_DB` (retrocompatibilidade total com Oficina v3.0 — B8)
     - Motor de limites individuais de conjuração por classe com validador
       rígido `checkSpellAdditionLimit()` (Fix B5.1 / B5.2)
     - Delegação de hooks modulares por classe (`computeACBonus`,
       `computeSpeedBonus`, `buildResources`, `renderPanel`, `onShortRest`,
       `onLongRest`) para Ficha, Jornada e Arena (Fix B3.1, B3.2, B3.4, B4.3)
     - Temas dinâmicos das 19 classes (Claro/Escuro/Pergaminho) sem emojis □ (B0.2)
   ============================================================================ */

(function (global) {
  "use strict";

  const APP_NAME = "Livro da Alma";
  const APP_VERSION = "4.2";

  /* --------------------------------------------------------------------------
     1. CONSTANTES BASE DA 5.5e & REGRAS DA MESA (v4.2)
     -------------------------------------------------------------------------- */
  const ATTRIBUTES = [
    { id: "FOR", name: "Força" },
    { id: "DES", name: "Destreza" },
    { id: "CON", name: "Constituição" },
    { id: "INT", name: "Inteligência" },
    { id: "SAB", name: "Sabedoria" },
    { id: "CAR", name: "Carisma" }
  ];

  const SKILLS_55E = [
    { id: "acrobacia",        name: "Acrobacia",        attr: "DES" },
    { id: "adestrar_animais", name: "Adestrar Animais", attr: "SAB" },
    { id: "arcanismo",        name: "Arcanismo",        attr: "INT" },
    { id: "atletismo",        name: "Atletismo",        attr: "FOR" },
    { id: "atuacao",          name: "Atuação",          attr: "CAR" },
    { id: "enganacao",        name: "Enganação",        attr: "CAR" },
    { id: "furtividade",      name: "Furtividade",      attr: "DES" },
    { id: "historia",         name: "História",         attr: "INT" },
    { id: "intimidacao",      name: "Intimidação",      attr: "CAR" },
    { id: "intuicao",         name: "Intuição",         attr: "SAB" },
    { id: "investigacao",     name: "Investigação",     attr: "INT" },
    { id: "medicina",         name: "Medicina",         attr: "SAB" },
    { id: "natureza",         name: "Natureza",         attr: "INT" },
    { id: "percepcao",        name: "Percepção",        attr: "SAB" },
    { id: "persuasao",        name: "Persuasão",        attr: "CAR" },
    { id: "prestidigitacao",  name: "Prestidigitação",  attr: "DES" },
    { id: "religiao",         name: "Religião",         attr: "INT" },
    { id: "sobrevivencia",    name: "Sobrevivência",    attr: "SAB" }
  ];

  const CARRY_MULTIPLIER_KG = 10;
  const CARRY_FORMULA_MODE = "STR_PLUS_CON";
  const BAG_OF_HOLDING_MULTIPLIER = 2;
  const BAG_OF_HOLDING_CAPACITY_KG = 450;

  const CURRENCIES = [
    { id: "pc", label: "PC", name: "Peças de Cobre",   inCopper: 1,    inGold: 0.01 },
    { id: "pp", label: "PP", name: "Peças de Prata",   inCopper: 10,   inGold: 0.1  },
    { id: "pe", label: "PE", name: "Peças de Electro", inCopper: 50,   inGold: 0.5  },
    { id: "po", label: "PO", name: "Peças de Ouro",    inCopper: 100,  inGold: 1    },
    { id: "pl", label: "PL", name: "Peças de Platina", inCopper: 1000, inGold: 10   }
  ];

  const XP_TABLE_55E = [
    0, 300, 900, 2700, 6500,
    14000, 23000, 34000, 48000, 64000,
    85000, 100000, 120000, 140000, 165000,
    195000, 225000, 265000, 305000, 355000
  ];

  const CHOICE_CATEGORIES = {
    mandatory_irreversible: {
      id: "mandatory_irreversible",
      label: "Obrigatória e Irreversível",
      shortLabel: "Obrigatória • Definitiva",
      icon: "🔒",
      blocksLevelUp: true,
      reversible: false,
      requiresSealConfirm: true,
      desc: "Trava a conclusão do nível até ser escolhida e torna-se definitiva após selada (apenas o Mestre pode destravar)."
    },
    mandatory_reversible: {
      id: "mandatory_reversible",
      label: "Obrigatória e Reversível",
      shortLabel: "Obrigatória • Trocável",
      icon: "🔄",
      blocksLevelUp: true,
      reversible: true,
      requiresSealConfirm: false,
      desc: "Exige preenchimento para avançar no nível, mas pode ser alterada depois conforme as regras (ex.: Magias Preparadas)."
    },
    optional_irreversible: {
      id: "optional_irreversible",
      label: "Não Obrigatória e Irreversível",
      shortLabel: "Opcional • Definitiva",
      icon: "🗝️",
      blocksLevelUp: false,
      reversible: false,
      requiresSealConfirm: true,
      desc: "Pode ficar pendente sem travar o nível, mas torna-se definitiva após confirmada."
    },
    optional_reversible: {
      id: "optional_reversible",
      label: "Não Obrigatória e Reversível",
      shortLabel: "Opcional • Livre",
      icon: "⚙️",
      blocksLevelUp: false,
      reversible: true,
      requiresSealConfirm: false,
      desc: "Pode ser ajustada livremente a qualquer momento."
    }
  };

  const LANGUAGES_55E = {
    standard: ["Comum", "Língua de Sinais Comum", "Dracônico", "Anão", "Élfico", "Gigante", "Gnômico", "Goblin", "Halfling", "Orc"],
    rare: ["Abissal", "Celestial", "Subterrâneo (Deep Speech)", "Druídico", "Infernal", "Primordial", "Silvestre", "Gíria de Ladrão", "Subcomum"]
  };

  const CONDITIONS_55E = [
    { id: "agarrado",      name: "Agarrado",      summary: "Deslocamento 0; Desvantagem em ataques contra outros além do agarrador." },
    { id: "amedrontado",   name: "Amedrontado",   summary: "Desvantagem em testes/ataques enquanto vê a fonte; não se aproxima dela." },
    { id: "atordoado",     name: "Atordoado",     summary: "Incapacitado; falha automática em TR FOR/DES; ataques contra você têm Vantagem." },
    { id: "caido",         name: "Caído",         summary: "Só rasteja; Desvantagem nos ataques; CaC inimigo tem Vantagem, Distância tem Desvantagem." },
    { id: "cego",          name: "Cego",          summary: "Falha em testes de visão; ataques seus têm Desvantagem; ataques contra você têm Vantagem." },
    { id: "enfeiticado",   name: "Enfeitiçado",   summary: "Não pode atacar o encantador; ele tem Vantagem em testes sociais contra você." },
    { id: "ensanguentado", name: "Ensanguentado", summary: "50% ou menos dos Pontos de Vida máximos (gatilho de habilidades 5.5e)." },
    { id: "envenenado",    name: "Envenenado",    summary: "Desvantagem em jogadas de ataque e testes de atributo." },
    { id: "hemorragia",    name: "Hemorragia",    summary: "Condição do Guia: sangramento contínuo no início do turno até ser estancado." },
    { id: "impedido",      name: "Impedido",      summary: "Deslocamento 0; Desvantagem em ataques e TR DES; ataques contra você têm Vantagem." },
    { id: "incapacitado",  name: "Incapacitado",  summary: "Não pode realizar Ações, Ações Bônus nem Reações; perde Concentração." },
    { id: "inconsciente",  name: "Inconsciente",  summary: "Incapacitado, Caído, larga objetos; falha TR FOR/DES; acerto a 1,5 m é Crítico." },
    { id: "invisivel",     name: "Invisível",     summary: "Vantagem na Iniciativa e ataques; ataques contra você têm Desvantagem." },
    { id: "paralisado",    name: "Paralisado",    summary: "Incapacitado; falha TR FOR/DES; acerto a 1,5 m é Crítico automático." },
    { id: "petrificado",   name: "Petrificado",   summary: "Transformado em pedra; Incapacitado; resistência a todo dano; imune a Veneno/Doença." },
    { id: "queimando",     name: "Queimando",     summary: "Condição: chamas ativas causando dano de Fogo por turno até apagar com Ação." },
    { id: "surdo",         name: "Surdo",         summary: "Não ouve e falha automaticamente em testes que dependam de audição." }
  ];

  /* --------------------------------------------------------------------------
     2. OPÇÕES TÁTICAS COMPARTILHADAS (MANOBRAS, GOLPES & POSTURAS)
     -------------------------------------------------------------------------- */
  const BATTLE_MASTER_MANEUVERS = [
    { id: "man_emboscada",   name: "Emboscada",           desc: "Soma Dado de Superioridade em Furtividade ou Iniciativa." },
    { id: "man_isca_troca",  name: "Isca e Troca",        desc: "Troca de lugar com aliado adjacente e soma dado na CA de um dos dois." },
    { id: "man_presenca",    name: "Presença de Comando", desc: "Soma dado em Intimidação, Atuação ou Persuasão." },
    { id: "man_golpe_cmd",   name: "Golpe de Comando",    desc: "Cede 1 ataque + Ação Bônus para um aliado atacar usando a Reação (+dado no dano)." },
    { id: "man_desarmar",    name: "Ataque Desarmante",   desc: "Ao acertar: +dado no dano e TR FOR ou alvo larga 1 objeto." },
    { id: "man_distrair",    name: "Golpe Distrativo",    desc: "Ao acertar: +dado no dano; próximo ataque de aliado contra o alvo tem Vantagem." },
    { id: "man_evasivo",     name: "Passo Evasivo",       desc: "Ao se mover, soma dado na CA até parar." },
    { id: "man_finta",       name: "Ataque de Finta",     desc: "Ação Bônus: Vantagem no próximo ataque contra alvo a 1,5 m (+dado no dano)." },
    { id: "man_incitar",     name: "Ataque Incitante",    desc: "Ao acertar: +dado; TR SAB ou alvo tem Desvantagem atacando outros além de você." },
    { id: "man_estocada",    name: "Ataque com Estocada", desc: "Aumenta alcance do ataque CaC em +1,5 m (+dado no dano)." },
    { id: "man_ameacador",   name: "Ataque Ameaçador",    desc: "Ao acertar: +dado e TR SAB ou alvo fica Amedrontado até fim do seu próximo turno." },
    { id: "man_aparar",      name: "Aparar",              desc: "Reação ao sofrer dano CaC: reduz dano em dado + DES/FOR." },
    { id: "man_precisao",    name: "Ataque de Precisão",  desc: "Soma Dado de Superioridade na jogada de ataque." },
    { id: "man_empurrao",    name: "Ataque de Empurrão",  desc: "Ao acertar: +dado e TR FOR (Grande−) ou empurra até 4,5 m." },
    { id: "man_reagrupar",   name: "Reagrupar",           desc: "Ação Bônus: aliado a 9 m ganha dado + metade do nível de Guerreiro em PV Temporários." },
    { id: "man_ripostar",    name: "Ripostar",            desc: "Reação quando inimigo erra CaC em você: contra-ataca (+dado no dano)." },
    { id: "man_varredura",   name: "Ataque de Varredura", desc: "Ao acertar CaC, causa o valor do dado a outro inimigo adjacente se ataque superaria a CA." },
    { id: "man_avaliacao",   name: "Avaliação Tática",    desc: "Soma dado em Investigação, História ou Intuição." },
    { id: "man_derrubar",    name: "Ataque de Derrubar",  desc: "Ao acertar: +dado e TR FOR (Grande−) ou alvo cai Caído." },
    { id: "man_arremesso",   name: "Arremesso Rápido",    desc: "Ação Bônus: saca e arremessa 1 arma com Arremesso (+dado no dano)." }
  ];

  const CUNNING_STRIKES = [
    { id: "cs_veneno",     minLvl: 5,  costDice: 1, name: "Veneno",           desc: "TR CON ou Envenenado por 1 min (requer Kit de Venenos)." },
    { id: "cs_derrubar",   minLvl: 5,  costDice: 1, name: "Derrubar",         desc: "TR DES (Grande−) ou alvo cai Caído." },
    { id: "cs_recuo",      minLvl: 5,  costDice: 1, name: "Recuo",            desc: "Move metade do deslocamento sem provocar Ataque de Oportunidade." },
    { id: "cs_ofuscar",    minLvl: 14, costDice: 2, name: "Atordoar (Daze)",  desc: "TR CON ou alvo só faz Movimento, Ação OU Bônus no próximo turno." },
    { id: "cs_nocaute",    minLvl: 14, costDice: 6, name: "Nocaute",          desc: "TR CON ou cai Inconsciente por 1 min (acorda se sofrer dano)." },
    { id: "cs_obscurecer", minLvl: 14, costDice: 3, name: "Obscurecer",       desc: "TR DES ou alvo fica Cego até fim do próximo turno dele." }
  ];

  const BRUTAL_STRIKES = [
    { id: "bs_forca",     minLvl: 9,  name: "Golpe Poderoso",    desc: "Empurra alvo 4,5 m e você pode avançar metade do deslocamento sem provocar AdO." },
    { id: "bs_aleijar",   minLvl: 9,  name: "Golpe Mutilador",   desc: "Reduz deslocamento do alvo em 4,5 m até início do seu próximo turno." },
    { id: "bs_cambalear", minLvl: 13, name: "Golpe Cambaleante", desc: "Alvo tem Desvantagem no próximo TR e não pode usar Ataques de Oportunidade." },
    { id: "bs_fender",    minLvl: 13, name: "Golpe Fendedor",    desc: "Próximo ataque de um aliado contra o alvo ganha +5 na jogada de ataque." }
  ];

  const SHINOBI_POSTURES = [
    { id: "chudan", name: "Chudan no Kamae (Equilíbrio)", desc: "+2 CA e +1 em TR de Destreza contra ataques frontais." },
    { id: "jodan",  name: "Jodan no Kamae (Céu/Ataque)",  desc: "Troca defesa por agressividade: +1 dado de dano em golpes de Foco Mortal." },
    { id: "gedan",  name: "Gedan no Kamae (Terra/Contra)",desc: "Prepara contra-golpe letal em Reação quando inimigo entra no alcance." },
    { id: "hasso",  name: "Hasso no Kamae (Oito Lados)",  desc: "Mobilidade e cortes múltiplos contra inimigos adjacentes." },
    { id: "waki",   name: "Waki no Kamae (Oculta)",       desc: "Oculta alcance da lâmina: Vantagem na 1ª investida ou finta." }
  ];

  const LUTADOR_POSTURES = [
    { id: "ofensiva",  name: "Postura Ofensiva",  desc: "Soma 2× modificador de FOR no dano dos golpes corporais/desarmados." },
    { id: "defensiva", name: "Postura Defensiva", desc: "Reduz dano físico sofrido em valor igual ao seu modificador de DES (+2 CA defensiva)." },
    { id: "agarrao",   name: "Postura de Agarrão",desc: "CD de Agarrão sobe para 8 + FOR + DES + BP; controle de chão." },
    { id: "agil",      name: "Postura Ágil",      desc: "+3 m de deslocamento e passos rápidos entre adversários." }
  ];

  /* --------------------------------------------------------------------------
     3. TABELAS DE CONJURAÇÃO (SLOTS PADRÃO, PACTO & TERÇO-CONJURADORES)
     -------------------------------------------------------------------------- */
  const FULL_CASTER_SLOTS = {
    0:  [0,0,0,0,0,0,0,0,0], 1:  [2,0,0,0,0,0,0,0,0], 2:  [3,0,0,0,0,0,0,0,0],
    3:  [4,2,0,0,0,0,0,0,0], 4:  [4,3,0,0,0,0,0,0,0], 5:  [4,3,2,0,0,0,0,0,0],
    6:  [4,3,3,0,0,0,0,0,0], 7:  [4,3,3,1,0,0,0,0,0], 8:  [4,3,3,2,0,0,0,0,0],
    9:  [4,3,3,3,1,0,0,0,0], 10: [4,3,3,3,2,0,0,0,0], 11: [4,3,3,3,2,1,0,0,0],
    12: [4,3,3,3,2,1,0,0,0], 13: [4,3,3,3,2,1,1,0,0], 14: [4,3,3,3,2,1,1,0,0],
    15: [4,3,3,3,2,1,1,1,0], 16: [4,3,3,3,2,1,1,1,0], 17: [4,3,3,3,2,1,1,1,1],
    18: [4,3,3,3,3,1,1,1,1], 19: [4,3,3,3,3,2,1,1,1], 20: [4,3,3,3,3,2,2,1,1]
  };

  const PACT_MAGIC_SLOTS = {
    1:  { slots: 1, circle: 1 }, 2:  { slots: 2, circle: 1 }, 3:  { slots: 2, circle: 2 },
    4:  { slots: 2, circle: 2 }, 5:  { slots: 2, circle: 3 }, 6:  { slots: 2, circle: 3 },
    7:  { slots: 2, circle: 4 }, 8:  { slots: 2, circle: 4 }, 9:  { slots: 2, circle: 5 },
    10: { slots: 2, circle: 5 }, 11: { slots: 3, circle: 5 }, 12: { slots: 3, circle: 5 },
    13: { slots: 3, circle: 5 }, 14: { slots: 3, circle: 5 }, 15: { slots: 3, circle: 5 },
    16: { slots: 3, circle: 5 }, 17: { slots: 4, circle: 5 }, 18: { slots: 4, circle: 5 },
    19: { slots: 4, circle: 5 }, 20: { slots: 4, circle: 5 }
  };

  const SUBCLASS_SPELLCASTING_PROFILES = {
    "Cavaleiro Arcano": {
      mode: "known",
      listId: "mago",
      attr: "INT",
      swapOn: "level_up",
      ritualCasting: false,
      cantripsByLevel:    [0,0,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3],
      spellsLimitByLevel: [0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13],
      maxCircleByLevel:   [0,0,1,1,1,1,2,2,2,2,2,2,3,3,3,3,3,3,4,4]
    },
    "Trapaceiro Arcano": {
      mode: "known",
      listId: "mago",
      attr: "INT",
      swapOn: "level_up",
      ritualCasting: false,
      cantripsByLevel:    [0,0,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
      spellsLimitByLevel: [0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13],
      maxCircleByLevel:   [0,0,1,1,1,1,2,2,2,2,2,2,3,3,3,3,3,3,4,4]
    }
  };

  /* --------------------------------------------------------------------------
     4. TEXTURAS DE CAPA & 19 TEMAS DINÂMICOS POR CLASSE (ZERO EMOJIS □ — B0.2)
     -------------------------------------------------------------------------- */
  const COVER_TEXTURES = [
    { id: "couro_antigo",   name: "Couro Antigo",     icon: "📕", desc: "Encadernação clássica de viajante." },
    { id: "veludo_real",    name: "Veludo Real",      icon: "🍷", desc: "Bordô profundo digno de cortes e bardos." },
    { id: "madeira_elfica", name: "Madeira Élfica",   icon: "🌿", desc: "Talhada em folhagem ancestral viva." },
    { id: "ferro_forjado",  name: "Ferro Forjado",    icon: "⛓️", desc: "Chaparia temperada de vanguarda." },
    { id: "obsidiana",      name: "Obsidiana Astral", icon: "🌌", desc: "Pedra noturna com reflexos arcanos." },
    { id: "pergaminho_cru", name: "Pergaminho Cru",   icon: "📜", desc: "Acabamento rústico de escriba." }
  ];

  const DEFAULT_PARCHMENT_THEME = {
    id: "default", name: "Pergaminho Padrão", emblem: "📖",
    accent: "#8f1d24", accentDark: "#631117", secondary: "#b58328", secondaryBright: "#dfb14f",
    leatherDark: "#2c1810", leatherMid: "#462417", leatherEdge: "#6d3b22", deskGlow: "#2a1d14",
    lightTint: "#f9f1de", lightBase: "#efe0bf", lightWarm: "#e4cfa3",
    darkBg: "#151210", darkSurface: "#201b18", darkCard: "#2a231f"
  };

  const CLASS_THEMES = {
    barbaro:     { id: "barbaro", name: "Fúria Primal", emblem: "🪓", accent: "#9e221b", accentDark: "#6b130e", secondary: "#c97b2e", secondaryBright: "#ed9e4c", leatherDark: "#2e120f", leatherMid: "#4d1d17", leatherEdge: "#7a3022", deskGlow: "#381410", lightTint: "#fbf2ed", lightBase: "#f2dfd4", lightWarm: "#e6c9b8", darkBg: "#170e0d", darkSurface: "#241513", darkCard: "#301d1a" },
    bardo:       { id: "bardo", name: "Veludo & Lira", emblem: "🎵", accent: "#7d1c4a", accentDark: "#521030", secondary: "#d9a441", secondaryBright: "#f2c66d", leatherDark: "#290f1d", leatherMid: "#471830", leatherEdge: "#6e274b", deskGlow: "#331224", lightTint: "#fbf1f6", lightBase: "#f2dce7", lightWarm: "#e5c3d4", darkBg: "#160e13", darkSurface: "#22151d", darkCard: "#2e1d27" },
    bruxo:       { id: "bruxo", name: "Pacto Oculto", emblem: "👁️", accent: "#5a247a", accentDark: "#391352", secondary: "#2bb673", secondaryBright: "#52de97", leatherDark: "#1a0f26", leatherMid: "#2d1942", leatherEdge: "#492969", deskGlow: "#241238", lightTint: "#f6f0fb", lightBase: "#e8dcf2", lightWarm: "#d7c3e8", darkBg: "#100c16", darkSurface: "#191324", darkCard: "#231b33" },
    clerigo:     { id: "clerigo", name: "Catedral & Luz", emblem: "☀️", accent: "#25578a", accentDark: "#16385c", secondary: "#d4a238", secondaryBright: "#f2c864", leatherDark: "#121f30", leatherMid: "#1e3452", leatherEdge: "#30527d", deskGlow: "#15263d", lightTint: "#f2f6fb", lightBase: "#dfe9f5", lightWarm: "#cadbed", darkBg: "#0d131a", darkSurface: "#141e29", darkCard: "#1d2a38" },
    druida:      { id: "druida", name: "Bosque Vivo", emblem: "🌿", accent: "#26613b", accentDark: "#164025", secondary: "#8f6234", secondaryBright: "#bd8b53", leatherDark: "#132419", leatherMid: "#1f3d2a", leatherEdge: "#335e42", deskGlow: "#152e1d", lightTint: "#f1f8f3", lightBase: "#dcece1", lightWarm: "#c6decb", darkBg: "#0d1610", darkSurface: "#142119", darkCard: "#1d2e23" },
    feiticeiro:  { id: "feiticeiro", name: "Sangue Arcano", emblem: "🔥", accent: "#b82b3f", accentDark: "#7d1827", secondary: "#e38b29", secondaryBright: "#ffb054", leatherDark: "#2b0f16", leatherMid: "#4a1925", leatherEdge: "#75293b", deskGlow: "#38121b", lightTint: "#fcf1f2", lightBase: "#f5dce0", lightWarm: "#ebc3c9", darkBg: "#170d10", darkSurface: "#241418", darkCard: "#301b21" },
    guerreiro:   { id: "guerreiro", name: "Vanguarda de Ferro", emblem: "⚔️", accent: "#3b4f66", accentDark: "#243242", secondary: "#992626", secondaryBright: "#c94040", leatherDark: "#181f26", leatherMid: "#293440", leatherEdge: "#415263", deskGlow: "#1d2630", lightTint: "#f3f5f8", lightBase: "#e2e7ee", lightWarm: "#cfd7e2", darkBg: "#101317", darkSurface: "#181d24", darkCard: "#222933" },
    ladino:      { id: "ladino", name: "Lâmina nas Sombras", emblem: "🗡️", accent: "#333a45", accentDark: "#1d2229", secondary: "#8c9aa8", secondaryBright: "#bac8d6", leatherDark: "#14171c", leatherMid: "#232830", leatherEdge: "#3a424f", deskGlow: "#1a1e24", lightTint: "#f4f5f7", lightBase: "#e4e7ec", lightWarm: "#d2d7df", darkBg: "#0d0f12", darkSurface: "#15181d", darkCard: "#1f242b" },
    mago:        { id: "mago", name: "Grimório Astral", emblem: "📖", accent: "#1f3f82", accentDark: "#122754", secondary: "#c99d3b", secondaryBright: "#ecc463", leatherDark: "#101a33", leatherMid: "#1b2c54", leatherEdge: "#2b4580", deskGlow: "#132145", lightTint: "#f1f4fc", lightBase: "#dce3f5", lightWarm: "#c6d2ed", darkBg: "#0c101c", darkSurface: "#13192b", darkCard: "#1c253d" },
    monge:       { id: "monge", name: "Fluxo de Ki", emblem: "☯️", accent: "#b06d24", accentDark: "#784612", secondary: "#2c7a6b", secondaryBright: "#4ca695", leatherDark: "#291c0f", leatherMid: "#473019", leatherEdge: "#704c28", deskGlow: "#332210", lightTint: "#fbf6ee", lightBase: "#f2e5d0", lightWarm: "#e6d2b3", darkBg: "#16120d", darkSurface: "#211b13", darkCard: "#2e251b" },
    paladino:    { id: "paladino", name: "Juramento Solar", emblem: "🛡️", accent: "#a67717", accentDark: "#6e4d0a", secondary: "#214578", secondaryBright: "#4574b5", leatherDark: "#29200e", leatherMid: "#453617", leatherEdge: "#6e5624", deskGlow: "#30250f", lightTint: "#fcf8ee", lightBase: "#f5ebd2", lightWarm: "#e8d8b0", darkBg: "#15130d", darkSurface: "#211d13", darkCard: "#2e281b" },
    patrulheiro: { id: "patrulheiro", name: "Rastreador do Ermo", emblem: "🏹", accent: "#2b5739", accentDark: "#193823", secondary: "#7a4c28", secondaryBright: "#a86f42", leatherDark: "#15241a", leatherMid: "#223b2b", leatherEdge: "#365c43", deskGlow: "#162b1d", lightTint: "#f2f7f3", lightBase: "#dfe9e1", lightWarm: "#cbdcca", darkBg: "#0e1510", darkSurface: "#162119", darkCard: "#1f2e24" },
    artifice:    { id: "artifice", name: "Oficina de Éter", emblem: "⚙️", accent: "#a85623", accentDark: "#703612", secondary: "#1d8fa8", secondaryBright: "#45bad4", leatherDark: "#261710", leatherMid: "#42271a", leatherEdge: "#6b402a", deskGlow: "#2e1b11", lightTint: "#fbf5f0", lightBase: "#f2e3d8", lightWarm: "#e5ceb9", darkBg: "#141110", darkSurface: "#201a17", darkCard: "#2c2420" },
    martir:      { id: "martir", name: "Vitral & Penitência", emblem: "🩸", accent: "#8a1829", accentDark: "#5c0c18", secondary: "#9aa6b5", secondaryBright: "#c8d2de", leatherDark: "#260d12", leatherMid: "#42161f", leatherEdge: "#692331", deskGlow: "#301016", lightTint: "#faf2f3", lightBase: "#f0dde0", lightWarm: "#e3c5ca", darkBg: "#150c0e", darkSurface: "#211316", darkCard: "#2e1b1f" },
    xama:        { id: "xama", name: "Elo dos Espíritos", emblem: "🍃", accent: "#1e6e6e", accentDark: "#114747", secondary: "#c49a52", secondaryBright: "#e6be75", leatherDark: "#0f2424", leatherMid: "#193d3d", leatherEdge: "#296161", deskGlow: "#112b2b", lightTint: "#f0f8f7", lightBase: "#dbedeb", lightWarm: "#c2dfdc", darkBg: "#0b1414", darkSurface: "#122121", darkCard: "#1a2e2e" },
    shinobi:     { id: "shinobi", name: "Vulto & Laca", emblem: "🌑", accent: "#22264d", accentDark: "#131530", secondary: "#b82538", secondaryBright: "#e0465a", leatherDark: "#101224", leatherMid: "#1c1f3d", leatherEdge: "#2e3361", deskGlow: "#151733", lightTint: "#f2f3fa", lightBase: "#e0e2f2", lightWarm: "#cacde6", darkBg: "#0b0c17", darkSurface: "#131526", darkCard: "#1d2038" },
    curandeiro:  { id: "curandeiro", name: "Boticário Vivo", emblem: "🌿", accent: "#247353", accentDark: "#144a34", secondary: "#c98f32", secondaryBright: "#ebb254", leatherDark: "#10241c", leatherMid: "#1b3d2f", leatherEdge: "#2c614b", deskGlow: "#122e23", lightTint: "#f0f9f5", lightBase: "#d9efe5", lightWarm: "#c0e2d3", darkBg: "#0b1511", darkSurface: "#12211b", darkCard: "#1b2e26" },
    cozinheiro:  { id: "cozinheiro", name: "Caldeirão Monstruoso", emblem: "🍲", accent: "#b54722", accentDark: "#7a2c12", secondary: "#d99b26", secondaryBright: "#f5bc4c", leatherDark: "#29140d", leatherMid: "#472216", leatherEdge: "#733723", deskGlow: "#36180f", lightTint: "#fcf5f0", lightBase: "#f5e3d6", lightWarm: "#e8ccb8", darkBg: "#170f0c", darkSurface: "#241712", darkCard: "#302019" },
    lutador:     { id: "lutador", name: "Arena & Brutalidade", emblem: "🥊", accent: "#8c3119", accentDark: "#5e1e0d", secondary: "#5c636b", secondaryBright: "#8b949e", leatherDark: "#24120d", leatherMid: "#3d1e16", leatherEdge: "#633124", deskGlow: "#2e150e", lightTint: "#faf3f0", lightBase: "#efe0da", lightWarm: "#e0cac0", darkBg: "#150e0c", darkSurface: "#211613", darkCard: "#2e1f1b" }
  };

  /* --------------------------------------------------------------------------
     5. REGISTRO MODULAR DE CLASSES (`registerClass`)
     -------------------------------------------------------------------------- */
  const CLASSES_DB = [];
  const CLASSES_BY_ID = {};
  const CLASSES_BY_NORM_NAME = {};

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

  function getBP(totalLevel) {
    return Math.ceil(Math.max(1, Math.min(20, Number(totalLevel) || 1)) / 4) + 1;
  }

  function registerClass(raw) {
    if (!raw || !raw.id) return null;
    const id = norm(raw.id);
    const cls = Object.assign({
      id,
      name: raw.name || id,
      source: "PHB 2024",
      hitDie: 8,
      primaryAttrs: ["FOR"],
      saves: ["FOR", "CON"],
      multiclassPrereq: null,
      casterType: "none",
      spellAttr: null,
      spellListId: null,
      spellcastingProfile: { mode: "none", listId: null, attr: null },
      weaponMasteriesAt: () => 0,
      asiLevels: [4, 8, 12, 16, 19],
      armorProf: "Nenhuma",
      weaponProf: "Simples",
      skillChoices: { count: 2, options: "any", label: "Perícias" },
      toolProfsFixed: [],
      toolProfsChoice: null,
      startingEquipment: { wealthOptionPo: 75, goldWithEquip: 10, fixedItems: [], choices: [] },
      panelType: `${id}_panel`,
      panelConfig: { id: `${id}_panel`, title: raw.name || id, icon: "✨", resources: [], subMechanics: [] },
      subclasses: [],
      subclassDetails: {},
      subclassAlwaysPrepared: {},
      subclassChoices: {},         // B4.3: escolhas extras por subclasse (ex.: animal do Bárbaro Selvagem)
      progression: [],
      computeACBonus: null,
      computeSpeedBonus: null,
      buildResources: null,
      renderPanel: null,
      onShortRest: null,
      onLongRest: null
    }, raw, { id });

    cls.keyFeatures = (cls.progression || []).filter((p) => p && !p.isAsiMilestone);
    if (raw.theme && typeof raw.theme === "object") {
      CLASS_THEMES[id] = Object.assign({ id }, raw.theme);
    }

    const idx = CLASSES_DB.findIndex((c) => c.id === id);
    if (idx >= 0) CLASSES_DB[idx] = cls;
    else CLASSES_DB.push(cls);

    CLASSES_BY_ID[id] = cls;
    CLASSES_BY_NORM_NAME[norm(cls.name)] = cls;
    return cls;
  }

  function getClassById(id) {
    if (!id) return null;
    const k = norm(id);
    const base = CLASSES_BY_ID[k] || CLASSES_BY_NORM_NAME[k] || null;
    if (!base) return null;
    const hb = global.LIVRO_ALMA_HOMEBREW;
    if (hb && typeof hb.getSubclasses === "function") {
      const hbSubs = hb.getSubclasses(base.id);
      if (Array.isArray(hbSubs) && hbSubs.length) {
        const mergedSubs = (base.subclasses || []).slice();
        const mergedDetails = Object.assign({}, base.subclassDetails || {});
        hbSubs.forEach((s) => {
          if (!s || !s.name) return;
          if (!mergedSubs.includes(s.name)) mergedSubs.push(s.name);
          const list = [];
          if (s.featuresByLevel && typeof s.featuresByLevel === "object") {
            Object.keys(s.featuresByLevel).forEach((lvl) => {
              (s.featuresByLevel[lvl] || []).forEach((f) => {
                list.push({ lvl: Number(lvl) || 3, name: f.name || s.name, desc: f.desc || s.summary || "" });
              });
            });
          }
          if (!list.length) list.push({ lvl: 3, name: s.name, desc: s.summary || "Subclasse Homebrew." });
          list.sort((a, b) => a.lvl - b.lvl);
          mergedDetails[s.name] = list;
        });
        return Object.assign({}, base, { subclasses: mergedSubs, subclassDetails: mergedDetails });
      }
    }
    return base;
  }

  function getAllClasses() {
    return CLASSES_DB.slice();
  }

  /* --------------------------------------------------------------------------
     6. PONTES PARA ESPÉCIES & ORIGENS MODULARES (ONDA 2)
     -------------------------------------------------------------------------- */
  function getSpeciesApi() { return global.LIVRO_ALMA_ESPECIES || null; }
  function getOriginsApi() { return global.LIVRO_ALMA_ORIGENS || null; }

  function getSpeciesById(id) {
    const api = getSpeciesApi();
    return api && typeof api.getById === "function" ? api.getById(id) : null;
  }

  function getBackgroundById(id) {
    const api = getOriginsApi();
    return api && typeof api.getBackgroundById === "function" ? api.getBackgroundById(id) : null;
  }

  function getToolById(id) {
    const api = getOriginsApi();
    return api && typeof api.getToolById === "function" ? api.getToolById(id) : null;
  }

  function getToolsByCategory(cat) {
    const api = getOriginsApi();
    return api && typeof api.getToolsByCategory === "function" ? api.getToolsByCategory(cat) : [];
  }

  /* --------------------------------------------------------------------------
     7. UTILITÁRIOS DE NÍVEL, XP, EXAUSTÃO, CARGA & CRIAÇÃO DE PERSONAGEM
     -------------------------------------------------------------------------- */
  function getExhaustionPenalties(level) {
    const lvl = Math.max(0, Math.min(6, Math.floor(Number(level) || 0)));
    return {
      level: lvl,
      d20Penalty: lvl * -2,
      speedPenaltyMeters: lvl * 1.5,
      isDead: lvl >= 6,
      summary: lvl === 0
        ? "Sem Exaustão"
        : (lvl >= 6 ? "Nível 6 — Morte!" : `Nível ${lvl}: −${lvl * 2} em testes d20 e −${(lvl * 1.5).toFixed(1).replace(".0", "")} m de deslocamento`)
    };
  }

  function getLevelForXp(xp) {
    const val = Math.max(0, Math.floor(Number(xp) || 0));
    let lvl = 1;
    for (let i = 0; i < XP_TABLE_55E.length; i++) {
      if (val >= XP_TABLE_55E[i]) lvl = i + 1;
      else break;
    }
    return Math.min(20, Math.max(1, lvl));
  }

  function getXpForNextLevel(currentLevel) {
    const lvl = Math.max(1, Math.min(20, Math.floor(Number(currentLevel) || 1)));
    return lvl >= 20 ? null : XP_TABLE_55E[lvl];
  }

  function computeCarryCapacityKg(forScore, conScore, sizeMultiplier) {
    const f = Math.max(1, Number(forScore) || 10);
    const c = Math.max(1, Number(conScore) || 10);
    const mult = Math.max(0.5, Number(sizeMultiplier) || 1);
    return Math.round(CARRY_MULTIPLIER_KG * (f + c) * mult);
  }

  function getTotalLevel(classEntries) {
    if (!Array.isArray(classEntries) || !classEntries.length) return 1;
    const sum = classEntries.reduce((acc, e) => acc + Math.max(0, parseInt(e && e.level, 10) || 0), 0);
    return Math.max(1, Math.min(20, sum));
  }

  function getStartingChoicesForCharacter(speciesId, classId, backgroundId) {
    const sp = getSpeciesById(speciesId) || { id: speciesId, name: "Espécie", toolProfsFixed: [], toolProfsChoice: null, skillChoice: null };
    const cls = getClassById(classId);
    const bg = getBackgroundById(backgroundId) || { id: backgroundId, name: "Origem", skills: [], toolProfsFixed: [], toolProfsChoice: null, gold: 50, equipmentPack: { goldPo: 50, items: [] } };

    const fixedSkills = Array.isArray(bg.skills) ? bg.skills.slice() : [];
    const skillPools = [];
    if (cls && cls.skillChoices) {
      skillPools.push({
        id: "class_skills",
        source: cls.name,
        count: cls.skillChoices.count,
        options: cls.skillChoices.options === "any" ? SKILLS_55E.map((s) => s.id) : cls.skillChoices.options.slice(),
        label: cls.skillChoices.label
      });
    }
    if (sp && sp.skillChoice) {
      skillPools.push({
        id: "species_skills",
        source: sp.name,
        count: sp.skillChoice.count,
        options: sp.skillChoice.options === "any" ? SKILLS_55E.map((s) => s.id) : sp.skillChoice.options.slice(),
        label: sp.skillChoice.label
      });
    }
    if (bg && bg.skillChoice) {
      skillPools.push({
        id: "bg_skills",
        source: bg.name,
        count: bg.skillChoice.count,
        options: bg.skillChoice.options === "any" ? SKILLS_55E.map((s) => s.id) : bg.skillChoice.options.slice(),
        label: bg.skillChoice.label
      });
    }

    const fixedToolsSet = new Set();
    [].concat(sp.toolProfsFixed || [], bg.toolProfsFixed || [], (cls && cls.toolProfsFixed) || []).forEach((tid) => {
      if (tid) fixedToolsSet.add(tid);
    });

    const toolChoicePools = [];
    const pushToolPool = (rawPool, prefix) => {
      if (!rawPool) return;
      const arr = Array.isArray(rawPool) ? rawPool : [rawPool];
      arr.forEach((p, idx) => {
        toolChoicePools.push({
          id: p.id || `${prefix}_${idx}`,
          count: p.count || 1,
          category: p.category || "all",
          label: p.label || "Escolha Ferramenta / Instrumento",
          options: getToolsByCategory(p.category)
        });
      });
    };
    pushToolPool(sp.toolProfsChoice, "sp_tool");
    pushToolPool(bg.toolProfsChoice, "bg_tool");
    if (cls) pushToolPool(cls.toolProfsChoice, "cls_tool");

    return {
      species: sp,
      cls,
      background: bg,
      fixedSkills,
      skillPools,
      fixedTools: Array.from(fixedToolsSet),
      toolChoicePools,
      classEquipment: (cls && cls.startingEquipment) || { wealthOptionPo: 75, goldWithEquip: 10, fixedItems: [], choices: [] },
      backgroundEquipment: bg.equipmentPack || { goldPo: bg.gold || 50, items: [] },
      backgroundWealthPo: Number(bg.gold) || 50
    };
  }

  /* --------------------------------------------------------------------------
     8. ÁRVORE DA JORNADA Nv. 1–20 & ESCOLHAS DE EVOLUÇÃO (FIX B4.3)
     -------------------------------------------------------------------------- */
  function getClassRoadmap(classId, currentClassLevel, chosenSubclass, classChoices) {
    const def = getClassById(classId);
    if (!def) return [];
    const curLvl = Math.max(0, parseInt(currentClassLevel, 10) || 0);
    const picks = classChoices || {};
    const subMap = def.subclassDetails || {};
    const subChoicesMap = def.subclassChoices || {};
    const allSubs = def.subclasses || [];

    return (def.progression || []).map((step) => {
      const unlocked = curLvl >= step.lvl;
      let pickedLabel = null;
      let subFeature = null;
      let unpickedPaths = [];
      let extraSubChoices = [];

      if (step.isSubclassMilestone) {
        if (chosenSubclass && subMap[chosenSubclass]) {
          subFeature = subMap[chosenSubclass].find((sf) => sf.lvl === step.lvl) || null;
          pickedLabel = chosenSubclass;
        }
        if (chosenSubclass && Array.isArray(subChoicesMap[chosenSubclass])) {
          extraSubChoices = subChoicesMap[chosenSubclass].filter((sc) => Number(sc.lvl) === step.lvl);
        }
        unpickedPaths = allSubs
          .filter((s) => s !== chosenSubclass)
          .map((s) => {
            const sf = subMap[s] ? (subMap[s].find((x) => x.lvl === step.lvl) || subMap[s][0]) : null;
            return { name: s, summary: sf ? `${sf.name}: ${sf.desc}` : "Caminho alternativo da classe." };
          });
      } else if (step.choiceKey && Array.isArray(step.choices)) {
        const pickedId = picks[step.choiceKey] || null;
        const pickedObj = step.choices.find((c) => c.id === pickedId) || null;
        pickedLabel = pickedObj ? pickedObj.name : null;
        unpickedPaths = step.choices
          .filter((c) => c.id !== pickedId)
          .map((c) => ({ id: c.id, name: c.name, summary: c.summary }));
      }

      const categoryKey = step.choiceCategory || (step.isAsiMilestone ? "mandatory_irreversible" : null);

      return {
        lvl: step.lvl,
        name: step.name,
        desc: step.desc,
        unlocked,
        isSubclassMilestone: Boolean(step.isSubclassMilestone),
        isAsiMilestone: Boolean(step.isAsiMilestone),
        isEpicBoon: Boolean(step.isEpicBoon),
        choiceCategory: categoryKey,
        choiceCategoryMeta: categoryKey ? CHOICE_CATEGORIES[categoryKey] : null,
        choiceKey: step.choiceKey || null,
        choices: step.choices || null,
        extraSubChoices,
        pickedLabel,
        subFeature,
        unpickedPaths
      };
    });
  }

  function getEvolutionRequirementsForLevel(classId, targetClassLevel, currentSubclass, classChoices) {
    const def = getClassById(classId);
    if (!def) return [];
    const lvl = Math.max(1, Math.min(20, parseInt(targetClassLevel, 10) || 1));
    const picks = classChoices || {};
    const reqs = [];

    if (lvl >= 2) {
      reqs.push({
        id: `hp_gain_${classId}_${lvl}`,
        kind: "hp_gain",
        title: `Pontos de Vida — Nível ${lvl} (d${def.hitDie})`,
        desc: `Escolha o valor médio (${Math.floor(def.hitDie / 2) + 1}) ou role 1d${def.hitDie} (se cair 1 na 1ª rolagem, repete uma vez).`,
        category: "mandatory_irreversible",
        hitDie: def.hitDie,
        fixedAvg: Math.floor(def.hitDie / 2) + 1
      });
    }

    const steps = (def.progression || []).filter((s) => s.lvl === lvl);
    steps.forEach((step) => {
      if (step.isSubclassMilestone && !currentSubclass) {
        reqs.push({
          id: `subclass_${classId}`,
          kind: "subclass",
          title: `Escolha de Subclasse (${def.name})`,
          desc: step.desc,
          category: "mandatory_irreversible",
          options: (def.subclasses || []).map((name) => {
            const det = (def.subclassDetails && def.subclassDetails[name]) || [];
            return { id: name, name, summary: det[0] ? `${det[0].name}: ${det[0].desc}` : "" };
          })
        });
      }

      if (step.choiceKey && Array.isArray(step.choices) && !picks[step.choiceKey]) {
        reqs.push({
          id: step.choiceKey,
          kind: "class_choice",
          title: step.name,
          desc: step.desc,
          category: step.choiceCategory || "mandatory_irreversible",
          options: step.choices
        });
      }

      if (step.isAsiMilestone) {
        reqs.push({
          id: `asi_milestone_${classId}_${lvl}`,
          kind: "asi_or_feat",
          title: step.isEpicBoon ? "Dádiva Épica / Talento / Despertar Grau V" : `Marco de Evolução — Nível ${lvl}`,
          desc: "Escolha obrigatória e irreversível entre: Incremento de Atributo (+2 ou +1/+1), Talento ou Despertar de Relíquia.",
          category: "mandatory_irreversible",
          isEpicBoon: Boolean(step.isEpicBoon),
          allowedModes: ["asi", "feat", "weapon_awakening"]
        });
      }
    });

    // B4.3: Escolhas específicas de Subclasse neste nível (ex.: Animal do Bárbaro Coração Selvagem!)
    if (currentSubclass && def.subclassChoices && Array.isArray(def.subclassChoices[currentSubclass])) {
      def.subclassChoices[currentSubclass]
        .filter((sc) => Number(sc.lvl) === lvl && !picks[sc.choiceKey])
        .forEach((sc) => {
          reqs.push({
            id: sc.choiceKey,
            kind: "class_choice",
            title: sc.title,
            desc: sc.desc || "",
            category: sc.choiceCategory || "mandatory_irreversible",
            options: sc.options || []
          });
        });
    }

    const prof = def.spellcastingProfile;
    if (prof && prof.mode !== "none") {
      const isPrep = prof.mode === "prepared";
      reqs.push({
        id: `spells_lvl_${classId}_${lvl}`,
        kind: "spells_update",
        title: isPrep ? `Preparação de Magias (${def.name})` : `Magias Conhecidas (${def.name})`,
        desc: isPrep
          ? "Atualize sua lista de magias preparadas para o novo nível (trocável após Descanso Longo)."
          : "Adicione novas magias ao repertório respeitando o limite da classe.",
        category: isPrep ? "mandatory_reversible" : "mandatory_irreversible"
      });
    }

    return reqs;
  }

  /* --------------------------------------------------------------------------
     9. MOTOR INDIVIDUAL DE CONJURAÇÃO & TRAVA REAL DE LIMITES (FIX B5.1/B5.2)
     -------------------------------------------------------------------------- */
  function computeMulticlassSlots(classEntries) {
    const entries = Array.isArray(classEntries) ? classEntries : [];
    let effectiveCasterLevel = 0;
    let pactLevel = 0;
    const pactSources = [];
    let hasStandardCasting = false;
    let mysticArcanumMax = 0;

    const activeEntries = entries.filter((e) => e && (Number(e.level) || 0) > 0);
    const isSingleClass = activeEntries.length === 1;

    activeEntries.forEach((e) => {
      const cls = getClassById(e.classId);
      if (!cls) return;
      const lvl = Math.max(1, Math.min(20, parseInt(e.level, 10) || 1));

      if (cls.casterType === "full") {
        effectiveCasterLevel += lvl;
        hasStandardCasting = true;
      } else if (cls.casterType === "artificer") {
        effectiveCasterLevel += Math.ceil(lvl / 2);
        hasStandardCasting = true;
      } else if (cls.casterType === "half") {
        effectiveCasterLevel += isSingleClass ? Math.ceil(lvl / 2) : Math.floor(lvl / 2);
        hasStandardCasting = true;
      } else if (cls.casterType === "pact") {
        pactLevel += lvl;
        pactSources.push({ classId: cls.id, name: cls.name, level: lvl });
        if (lvl >= 17) mysticArcanumMax = Math.max(mysticArcanumMax, 9);
        else if (lvl >= 15) mysticArcanumMax = Math.max(mysticArcanumMax, 8);
        else if (lvl >= 13) mysticArcanumMax = Math.max(mysticArcanumMax, 7);
        else if (lvl >= 11) mysticArcanumMax = Math.max(mysticArcanumMax, 6);
      } else if (Array.isArray(cls.thirdCasterSubclasses) && cls.thirdCasterSubclasses.includes(e.subclass) && lvl >= 3) {
        effectiveCasterLevel += Math.floor(lvl / 3);
        hasStandardCasting = true;
      }
    });

    const cappedEff = Math.min(20, effectiveCasterLevel);
    const standardSlots = hasStandardCasting ? FULL_CASTER_SLOTS[cappedEff].slice() : [0,0,0,0,0,0,0,0,0];
    const pactInfo = pactLevel > 0 ? PACT_MAGIC_SLOTS[Math.min(20, pactLevel)] : { slots: 0, circle: 0 };

    return {
      effectiveCasterLevel: cappedEff,
      standardSlots,
      pactSlots: pactInfo.slots,
      pactCircle: pactInfo.circle,
      pactSources,
      mysticArcanumMax
    };
  }

  function computeClassSpellcastingLimits(classEntries, finalAttrs, classChoices) {
    const entries = Array.isArray(classEntries) ? classEntries : [];
    const attrs = finalAttrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    const picks = classChoices || {};
    const totalLvl = getTotalLevel(entries);
    const bp = getBP(totalLvl);
    const perClass = [];

    entries.forEach((e) => {
      const cls = getClassById(e && e.classId);
      const lvl = Math.max(0, Math.min(20, parseInt(e && e.level, 10) || 0));
      if (!cls || lvl <= 0) return;

      let prof = cls.spellcastingProfile || { mode: "none" };
      if (prof.mode === "none" && e.subclass && SUBCLASS_SPELLCASTING_PROFILES[e.subclass] && lvl >= 3) {
        prof = SUBCLASS_SPELLCASTING_PROFILES[e.subclass];
      }
      if (!prof || prof.mode === "none") return;

      const idx = Math.max(0, Math.min(19, lvl - 1));
      let maxCantrips = Array.isArray(prof.cantripsByLevel) ? (prof.cantripsByLevel[idx] || 0) : 0;
      if (prof.extraCantripIfChoice && picks[prof.extraCantripIfChoice.choiceKey] === prof.extraCantripIfChoice.choiceVal) {
        maxCantrips += prof.extraCantripIfChoice.add || 1;
      }

      const maxSpells = Array.isArray(prof.spellsLimitByLevel) ? (prof.spellsLimitByLevel[idx] || 0) : 0;
      const castAttr = prof.attr || cls.spellAttr || "INT";
      const castMod = getMod(attrs[castAttr]);

      let maxCircle = 0;
      if (prof.maxCircleByLevel) {
        maxCircle = prof.maxCircleByLevel[idx] || 0;
      } else if (cls.casterType === "full") {
        maxCircle = Math.min(9, Math.ceil(lvl / 2));
      } else if (cls.casterType === "half" || cls.casterType === "artificer") {
        maxCircle = Math.min(5, Math.ceil(lvl / 4));
      } else if (cls.casterType === "pact") {
        maxCircle = PACT_MAGIC_SLOTS[lvl] ? PACT_MAGIC_SLOTS[lvl].circle : 1;
      }

      const alwaysPrepared = [];
      if (prof.alwaysPreparedByLevel) {
        Object.keys(prof.alwaysPreparedByLevel).forEach((reqL) => {
          if (lvl >= Number(reqL)) alwaysPrepared.push(...prof.alwaysPreparedByLevel[reqL]);
        });
      }
      if (cls.subclassAlwaysPrepared && e.subclass && cls.subclassAlwaysPrepared[e.subclass]) {
        const map = cls.subclassAlwaysPrepared[e.subclass];
        Object.keys(map).forEach((reqL) => {
          if (lvl >= Number(reqL)) alwaysPrepared.push(...map[reqL]);
        });
      }

      const minSpellbookCount = prof.usesSpellbook
        ? (prof.spellbookStart || 6) + Math.max(0, lvl - 1) * (prof.spellbookPerLevel || 2)
        : 0;

      const pactInfo = cls.casterType === "pact" ? PACT_MAGIC_SLOTS[lvl] : { slots: 0, circle: 0 };

      perClass.push({
        classId: cls.id,
        className: cls.name,
        subclass: e.subclass || "",
        classLevel: lvl,
        mode: prof.mode,           // "prepared" | "known" | "pact" | "initiate"
        casterType: cls.casterType,
        listId: prof.listId || cls.spellListId || cls.id,
        attr: castAttr,
        spellSaveDC: 8 + bp + castMod,
        spellAttackBonus: bp + castMod,
        maxCantrips,
        maxSpells,
        maxCircle,
        pactSlots: pactInfo.slots,
        pactCircle: pactInfo.circle,
        ritualCasting: Boolean(prof.ritualCasting),
        swapOn: prof.swapOn || "long_rest",
        usesSpellbook: Boolean(prof.usesSpellbook),
        minSpellbookCount,
        magicalSecretsUnlocked: Boolean(prof.magicalSecretsFromLevel && lvl >= prof.magicalSecretsFromLevel),
        maxInvocations: Array.isArray(prof.invocationsByLevel) ? (prof.invocationsByLevel[idx] || 0) : 0,
        maxMetamagic: Array.isArray(prof.metamagicByLevel) ? (prof.metamagicByLevel[idx] || 0) : 0,
        alwaysPrepared: Array.from(new Set(alwaysPrepared))
      });
    });

    return {
      isMulticlassCaster: perClass.length > 1,
      perClass,
      slots: computeMulticlassSlots(entries)
    };
  }

  /**
   * B5.1: Validador rígido de adição de Truque / Magia Preparada / Conhecida
   * respeitando o teto exato de cada classe (exceção apenas no Modo Mestre).
   */
  function checkSpellAdditionLimit(classLimitObj, classSpellbookState, spell, targetBucket, isGmBypass) {
    if (!spell) return { ok: false, reason: "Magia inválida." };
    if (isGmBypass) return { ok: true, bypassedByGm: true, reason: "" };
    if (!classLimitObj) return { ok: false, reason: "Esta classe não possui conjuração ativa." };

    const book = classSpellbookState || { cantripIds: [], preparedIds: [], spellbookIds: [] };
    const circle = Number(spell.level) || 0;

    // 1. Truque (Círculo 0)
    if (circle === 0) {
      if ((book.cantripIds || []).includes(spell.id)) {
        return { ok: false, reason: "Este truque já está no seu grimório desta classe." };
      }
      const cur = (book.cantripIds || []).length;
      if (cur >= classLimitObj.maxCantrips) {
        return {
          ok: false,
          reason: `Limite de Truques atingido para ${classLimitObj.className} Nv.${classLimitObj.classLevel} (${cur}/${classLimitObj.maxCantrips}).`
        };
      }
      return { ok: true, reason: "" };
    }

    // 2. Círculo máximo da classe
    if (circle > classLimitObj.maxCircle) {
      return {
        ok: false,
        reason: `${classLimitObj.className} Nv.${classLimitObj.classLevel} só pode preparar/conhecer magias até o ${classLimitObj.maxCircle}º círculo.`
      };
    }

    // 3. Cópia para o Grimório físico do Mago (sem limite superior rígido; só bloqueia duplicata)
    if (targetBucket === "spellbook" && classLimitObj.usesSpellbook) {
      if ((book.spellbookIds || []).includes(spell.id)) {
        return { ok: false, reason: "Esta magia já está copiada no seu Grimório." };
      }
      return { ok: true, reason: "" };
    }

    // 4. Sempre Preparada não consome vaga do limite
    if ((classLimitObj.alwaysPrepared || []).some((n) => norm(n) === norm(spell.name))) {
      return { ok: true, alwaysPreparedFree: true, reason: "" };
    }

    // 5. Trava rígida de Preparadas / Conhecidas
    const curList = (book.preparedIds || []).filter((id) => id !== spell.id);
    if ((book.preparedIds || []).includes(spell.id)) {
      return { ok: false, reason: "Esta magia já está preparada/conhecida nesta classe." };
    }
    if (curList.length >= classLimitObj.maxSpells) {
      const lbl = classLimitObj.mode === "prepared" ? "Magias Preparadas" : "Magias Conhecidas";
      return {
        ok: false,
        reason: `Limite de ${lbl} atingido para ${classLimitObj.className} Nv.${classLimitObj.classLevel} (${curList.length}/${classLimitObj.maxSpells}). Remova uma magia antes de adicionar outra.`
      };
    }

    return { ok: true, reason: "" };
  }

  function isSpellcastingCharacter(classEntries, manualCasterFlag) {
    if (manualCasterFlag) return true;
    return (classEntries || []).some((e) => {
      const cls = getClassById(e && e.classId);
      if (!cls || (Number(e.level) || 0) <= 0) return false;
      if (cls.casterType !== "none" || cls.hasInitiateMagic) return true;
      if (cls.id === "curandeiro" && e.subclass === "Hematologista" && Number(e.level) >= 3) return true;
      if (cls.id === "shinobi" && e.subclass === "Clã Elemental" && Number(e.level) >= 3) return true;
      if (Array.isArray(cls.thirdCasterSubclasses) && cls.thirdCasterSubclasses.includes(e.subclass) && Number(e.level) >= 3) return true;
      return false;
    });
  }

  function computeMaxAttunement(classEntries, extraBonus) {
    let maxAtt = 3;
    (classEntries || []).forEach((e) => {
      if (!e) return;
      if (e.classId === "artifice") {
        const lvl = Number(e.level) || 0;
        if (lvl >= 18) maxAtt = Math.max(maxAtt, 6);
        else if (lvl >= 14) maxAtt = Math.max(maxAtt, 5);
        else if (lvl >= 10) maxAtt = Math.max(maxAtt, 4);
      } else if (e.classId === "ladino" && e.subclass === "Ladrão" && Number(e.level) >= 13) {
        maxAtt = Math.max(maxAtt, 4);
      }
    });
    return maxAtt + (Number(extraBonus) || 0);
  }

  /* --------------------------------------------------------------------------
     10. FORJA DE MATERIAIS DO JOGADOR, PAINÉIS & RECURSOS POR CLASSE (B3.4)
     -------------------------------------------------------------------------- */
  function getForgeSuccessDC(mat, classEntries, totalLevelOverride) {
    const origins = getOriginsApi();
    const dcTable = (origins && origins.FORGE_MATERIAL_BASE_DC) || { D: 12, C: 15, B: 18, A: 22, S: 26 };
    const tier = (mat && mat.tier) || "C";
    const baseDC = dcTable[tier] || 15;
    const isArtifice = (classEntries || []).some((e) => e && e.classId === "artifice" && (Number(e.level) || 0) >= 1);
    const totalLvl = totalLevelOverride || getTotalLevel(classEntries);
    const bp = getBP(totalLvl);
    const artificeReduction = isArtifice ? bp : 0;
    return {
      baseDC,
      artificeReduction,
      finalDC: Math.max(5, baseDC - artificeReduction),
      requiresTest: true,
      note: isArtifice
        ? `Teste de Êxito obrigatório (Artífice reduz a CD em −${bp} pelo BP: CD ${Math.max(5, baseDC - bp)}).`
        : `Teste de Êxito obrigatório (CD ${baseDC}; personagens de jogadores não possuem níveis de Forjador).`
    };
  }

  function canPlayerSelfForgeMaterial(mat, classEntries, proficientToolIds, inventoryItems) {
    if (!mat) return { ok: false, reason: "Material inválido.", requiresTest: true };
    if (mat.tier !== "D" && mat.tier !== "C") {
      return { ok: false, reason: `Materiais Tier ${mat.tier} são exclusivos dos Artesãos NPC na Oficina.`, requiresTest: true };
    }
    const origins = getOriginsApi();
    const reqMap = (origins && origins.MATERIAL_FORGE_TOOL_REQUIREMENTS) || {};
    const req = reqMap[mat.family];
    if (!req) return { ok: false, reason: "Família de material desconhecida.", requiresTest: true };

    const tools = Array.isArray(proficientToolIds) ? proficientToolIds : [];
    const matchedToolId = req.toolIds.find((tid) => tools.includes(tid));
    if (!matchedToolId) {
      return {
        ok: false,
        reason: `Requer proficiência em ${req.label} para trabalhar materiais da família ${mat.family}.`,
        requiredToolIds: req.toolIds,
        requiresTest: true
      };
    }

    if (Array.isArray(inventoryItems)) {
      const hasPhysical = inventoryItems.some((it) => {
        if (!it || (Number(it.qty) || 0) <= 0) return false;
        if (it.toolId && req.toolIds.includes(it.toolId)) return true;
        const n = norm(it.name || "");
        return req.toolIds.some((tid) => {
          const def = getToolById(tid);
          return def && n.includes(norm(def.name));
        });
      });
      if (!hasPhysical) {
        return {
          ok: false,
          reason: `Você tem proficiência, mas precisa portar ${req.label} no Inventário para forjar ${mat.name}.`,
          requiredToolIds: req.toolIds,
          requiresTest: true
        };
      }
    }

    const dcInfo = getForgeSuccessDC(mat, classEntries);
    return {
      ok: true,
      toolId: matchedToolId,
      requiredToolIds: req.toolIds,
      dcInfo,
      requiresTest: true,
      reason: `Liberado com ${req.label}. ${dcInfo.note}`
    };
  }

  function getClassPanelConfigs(classEntries) {
    const entries = Array.isArray(classEntries) ? classEntries : [];
    return entries
      .filter((e) => e && e.classId && (Number(e.level) || 0) > 0)
      .map((e) => {
        const cls = getClassById(e.classId);
        if (!cls) return null;
        return {
          classId: cls.id,
          className: cls.name,
          classLevel: Number(e.level) || 1,
          subclass: e.subclass || "",
          panelType: cls.panelType,
          config: cls.panelConfig || { id: cls.panelType, title: cls.name, icon: "✨", resources: [], subMechanics: [] },
          renderPanel: cls.renderPanel || null
        };
      })
      .filter(Boolean);
  }

  function buildClassResourcePools(classEntries, finalAttrs, extraBonuses) {
    const entries = Array.isArray(classEntries) ? classEntries : [];
    const totalLvl = getTotalLevel(entries);
    const bp = getBP(totalLvl);
    const ex = extraBonuses || {};
    const attrs = finalAttrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    const mods = {
      FOR: getMod(attrs.FOR), DES: getMod(attrs.DES), CON: getMod(attrs.CON),
      INT: getMod(attrs.INT), SAB: getMod(attrs.SAB), CAR: getMod(attrs.CAR)
    };

    const pools = [];
    let totalKi = 0;

    entries.forEach((e) => {
      const cls = getClassById(e && e.classId);
      const lvl = parseInt(e && e.level, 10) || 0;
      if (!cls || lvl <= 0) return;

      if (cls.hasKiPoints && lvl >= (cls.kiStartsAtLevel || 2)) {
        totalKi += lvl;
      }

      if (typeof cls.buildResources === "function") {
        const list = cls.buildResources(lvl, mods, bp, e.subclass || "", ex);
        if (Array.isArray(list)) {
          list.forEach((p) => { if (p && p.id) pools.push(p); });
        }
      }
    });

    if (totalKi > 0) {
      pools.unshift({
        id: "res_ki",
        name: "Pontos de Ki / Foco",
        max: totalKi + (Number(ex.bonusKiPoint) || 0),
        rest: "short"
      });
    }
    return pools;
  }

  /* --------------------------------------------------------------------------
     11. TEMAS VISUAIS REFORMULADOS (5 TEMAS DE MANUSCRITO + SINCRONIA --la-*)
     -------------------------------------------------------------------------- */
  const ARCHIVAL_THEMES = {
    parchment: {
      id: "parchment",
      name: "Pergaminho Clássico",
      isDark: false,
      accent: "#7d2125",
      accentBright: "#982b30",
      accentDark: "#541215",
      secondary: "#b68e42",
      secondaryBright: "#dfc178",
      secondaryDark: "#7d5a20",
      leatherTop: "#3c281a",
      leatherMid: "#2b1c12",
      leatherBot: "#1d120b",
      leatherBorder: "#c49b4f",
      leatherText: "#eadbc0",
      leatherMuted: "#c4b08a",
      parchLight: "#faf3e4",
      parchBase: "#f0e4cc",
      parchWarm: "#e5d5b5",
      parchEdge: "#cfb98f",
      parchRecess: "#d9c59d",
      ink: "#2a1b10",
      inkSoft: "#4a3421",
      inkMuted: "#70583e",
      deskGlow: "#2a1d14"
    },
    "night-vellum": {
      id: "night-vellum",
      name: "Tomo Noturno",
      isDark: true,
      accent: "#b5363d",
      accentBright: "#d14950",
      accentDark: "#f29ca1",
      secondary: "#cba152",
      secondaryBright: "#ebd08b",
      secondaryDark: "#e3c173",
      leatherTop: "#241912",
      leatherMid: "#19110c",
      leatherBot: "#100a07",
      leatherBorder: "#c49c4f",
      leatherText: "#f2e6cf",
      leatherMuted: "#c4b08e",
      parchLight: "#27201a",
      parchBase: "#1b1612",
      parchWarm: "#221c16",
      parchEdge: "#14100c",
      parchRecess: "#130f0b",
      ink: "#f4e8d2",
      inkSoft: "#ddccb0",
      inkMuted: "#b49f7f",
      deskGlow: "#140e0a"
    },
    "ivory-royal": {
      id: "ivory-royal",
      name: "Velo de Marfim",
      isDark: false,
      accent: "#7b1e28",
      accentBright: "#992935",
      accentDark: "#521018",
      secondary: "#a98236",
      secondaryBright: "#d4b064",
      secondaryDark: "#705118",
      leatherTop: "#442027",
      leatherMid: "#2e1319",
      leatherBot: "#1d0a0e",
      leatherBorder: "#cfa85b",
      leatherText: "#f3e6cf",
      leatherMuted: "#cbb398",
      parchLight: "#fdfbf6",
      parchBase: "#f5f0e4",
      parchWarm: "#ebe2cf",
      parchEdge: "#d7c9ae",
      parchRecess: "#e0d3ba",
      ink: "#20150e",
      inkSoft: "#422f20",
      inkMuted: "#69543e",
      deskGlow: "#2b161a"
    }
  };

  function lightenHexForDark(hex, mixWhite) {
    const clean = String(hex || "").replace("#", "").trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#f2b89b";
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const t = Math.max(0, Math.min(1, Number(mixWhite) || 0.48));
    const nr = Math.round(r + (250 - r) * t);
    const ng = Math.round(g + (236 - g) * t);
    const nb = Math.round(b + (214 - b) * t);
    return `#${nr.toString(16).padStart(2, "0")}${ng.toString(16).padStart(2, "0")}${nb.toString(16).padStart(2, "0")}`;
  }

  function resolveCharacterTheme(classEntries, mode, preferredClassId, userLockedParchment) {
    const rawMode = String(mode || "parchment").trim().toLowerCase().replace("_", "-");
    if (rawMode === "night-vellum") {
      return { mode: "night-vellum", classId: null, theme: ARCHIVAL_THEMES["night-vellum"], isDark: true };
    }
    if (rawMode === "ivory-royal") {
      return { mode: "ivory-royal", classId: null, theme: ARCHIVAL_THEMES["ivory-royal"], isDark: false };
    }

    const valid = Array.isArray(classEntries)
      ? classEntries.filter((e) => e && e.classId && CLASS_THEMES[norm(e.classId)] && (Number(e.level) || 0) > 0)
      : [];

    if (rawMode === "parchment" || (rawMode === "parchment" && userLockedParchment)) {
      return { mode: "parchment", classId: null, theme: ARCHIVAL_THEMES.parchment, isDark: false };
    }

    if (!valid.length) {
      const isDarkFallback = rawMode === "class-dark";
      return {
        mode: isDarkFallback ? "class-dark" : "class-light",
        classId: null,
        theme: isDarkFallback ? ARCHIVAL_THEMES["night-vellum"] : ARCHIVAL_THEMES.parchment,
        isDark: isDarkFallback
      };
    }

    let chosenId = null;
    if (preferredClassId && valid.some((e) => norm(e.classId) === norm(preferredClassId))) {
      chosenId = norm(preferredClassId);
    } else {
      chosenId = norm(valid.slice().sort((a, b) => (Number(b.level) || 0) - (Number(a.level) || 0))[0].classId);
    }

    const ct = CLASS_THEMES[chosenId] || DEFAULT_PARCHMENT_THEME;
    const isDark = rawMode === "class-dark";
    const unified = {
      id: chosenId,
      name: ct.name || "Alma da Classe",
      isDark,
      accent: isDark ? lightenHexForDark(ct.accent || "#9e2e34", 0.22) : (ct.accent || "#7d2125"),
      accentBright: isDark ? lightenHexForDark(ct.accent || "#b5363d", 0.34) : (ct.accent || "#982b30"),
      accentDark: isDark ? lightenHexForDark(ct.accent || "#9e2e34", 0.56) : (ct.accentDark || "#541215"),
      secondary: isDark ? (ct.secondaryBright || "#d9b466") : (ct.secondary || "#b68e42"),
      secondaryBright: isDark ? lightenHexForDark(ct.secondaryBright || "#dfc178", 0.28) : (ct.secondaryBright || "#dfc178"),
      secondaryDark: isDark ? lightenHexForDark(ct.secondaryBright || "#d4ab58", 0.14) : (ct.accentDark || "#7d5a20"),
      leatherTop: ct.leatherMid || "#3c281a",
      leatherMid: ct.leatherDark || "#2b1c12",
      leatherBot: ct.darkBg || "#18100c",
      leatherBorder: ct.secondaryBright || "#c49b4f",
      leatherText: "#f2e6cf",
      leatherMuted: "#c8b798",
      parchLight: isDark ? (ct.darkCard || "#28211b") : (ct.lightTint || "#faf3e4"),
      parchBase: isDark ? (ct.darkBg || "#171310") : (ct.lightBase || "#f0e4cc"),
      parchWarm: isDark ? (ct.darkSurface || "#211b16") : (ct.lightWarm || "#e5d5b5"),
      parchEdge: isDark ? "#110d0a" : (ct.lightWarm || "#cfb98f"),
      parchRecess: isDark ? "#120e0b" : (ct.lightWarm || "#d9c59d"),
      ink: isDark ? "#f4e9d6" : "#24170f",
      inkSoft: isDark ? "#ddd0b8" : "#463120",
      inkMuted: isDark ? "#b4a287" : "#6c543d",
      deskGlow: ct.deskGlow || "#2a1d14"
    };
    return { mode: isDark ? "class-dark" : "class-light", classId: chosenId, theme: unified, isDark };
  }

  function applyThemeToDocument(classEntries, mode, preferredClassId, userLockedParchment) {
    const resolved = resolveCharacterTheme(classEntries, mode, preferredClassId, userLockedParchment);
    const root = global.document && global.document.documentElement;
    if (!root) return resolved;

    const t = resolved.theme;
    const isDark = Boolean(resolved.isDark);
    root.dataset.themeMode = resolved.mode;
    root.dataset.themeTone = isDark ? "dark" : "light";
    root.dataset.themeClass = resolved.classId || "default";

    /* Tokens v8/v9/v10 (--la-*) — Fonte única de verdade */
    root.style.setProperty("--la-wax", t.accent);
    root.style.setProperty("--la-wax-bright", t.accentBright || t.accent);
    root.style.setProperty("--la-wax-dark", t.accentDark);
    root.style.setProperty("--la-gold", t.secondary);
    root.style.setProperty("--la-gold-bright", t.secondaryBright);
    root.style.setProperty("--la-gold-dark", t.secondaryDark || t.accentDark);
    root.style.setProperty("--la-gold-hairline", isDark ? "rgba(214, 180, 108, 0.44)" : "rgba(156, 122, 62, 0.56)");

    root.style.setProperty("--la-leather-top", t.leatherTop);
    root.style.setProperty("--la-leather-mid", t.leatherMid);
    root.style.setProperty("--la-leather-bot", t.leatherBot);
    root.style.setProperty("--la-leather-border", t.leatherBorder);
    root.style.setProperty("--la-leather-border-dim", isDark ? "rgba(214, 178, 102, 0.38)" : "rgba(206, 166, 88, 0.44)");
    root.style.setProperty("--la-leather-text", t.leatherText || "#eadbc0");
    root.style.setProperty("--la-leather-muted", t.leatherMuted || "#c4b08a");

    root.style.setProperty("--la-parch-light", t.parchLight);
    root.style.setProperty("--la-parch-base", t.parchBase);
    root.style.setProperty("--la-parch-warm", t.parchWarm);
    root.style.setProperty("--la-parch-edge", t.parchEdge);
    root.style.setProperty("--la-parch-recess", t.parchRecess);

    root.style.setProperty("--la-ink", t.ink);
    root.style.setProperty("--la-ink-soft", t.inkSoft);
    root.style.setProperty("--la-ink-muted", t.inkMuted);

    if (isDark) {
      root.style.setProperty("--la-emerald", "#66cf93");
      root.style.setProperty("--la-emerald-dark", "#92e6b6");
      root.style.setProperty("--la-arcane", "#cca1f5");
      root.style.setProperty("--la-steel", "#b6c5d4");
      root.style.setProperty("--la-amber", "#f2bd52");
      root.style.setProperty("--la-ico-gold", t.secondaryBright || "#ebd08b");
      root.style.setProperty("--la-ico-wax", t.accentDark || "#f29ca1");
      root.style.setProperty("--la-ico-emerald", "#72d99d");
      root.style.setProperty("--la-ico-arcane", "#d4aff8");
      root.style.setProperty("--la-ico-steel", "#c2d0de");
      root.style.setProperty("--la-ico-ink", t.ink || "#f4e8d2");
      root.style.setProperty("--la-card-tint", `linear-gradient(180deg, color-mix(in srgb, ${t.parchLight} 92%, #ffffff 8%) 0%, color-mix(in srgb, ${t.parchWarm} 96%, #000000 4%) 100%)`);
      root.style.setProperty("--la-card-sub-tint", `linear-gradient(180deg, color-mix(in srgb, ${t.parchLight} 88%, #ffffff 12%) 0%, color-mix(in srgb, ${t.parchWarm} 94%, #000000 6%) 100%)`);
      root.style.setProperty("--la-vital-bg", `color-mix(in srgb, ${t.parchLight} 86%, #ffffff 6%)`);
      root.style.setProperty("--la-disk-bg", "radial-gradient(circle at 34% 28%, #473b2f 0%, #2f251c 68%, #1e1711 100%)");
      root.style.setProperty("--la-blush-bg", "rgba(186, 58, 64, 0.24)");
      root.style.setProperty("--la-shadow-card", "0 4px 14px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 240, 210, 0.07)");
    } else {
      root.style.setProperty("--la-emerald", "#356648");
      root.style.setProperty("--la-emerald-dark", "#224730");
      root.style.setProperty("--la-arcane", "#5d387a");
      root.style.setProperty("--la-steel", "#4b545e");
      root.style.setProperty("--la-amber", "#a1681c");
      root.style.setProperty("--la-ico-gold", t.secondaryDark || "#7d5a20");
      root.style.setProperty("--la-ico-wax", t.accent || "#7d2125");
      root.style.setProperty("--la-ico-emerald", "#2c6142");
      root.style.setProperty("--la-ico-arcane", "#5b3275");
      root.style.setProperty("--la-ico-steel", "#4a5560");
      root.style.setProperty("--la-ico-ink", t.ink || "#2a1b10");
      root.style.setProperty("--la-card-tint", "linear-gradient(180deg, rgba(255, 252, 244, 0.42) 0%, rgba(220, 198, 154, 0.24) 100%)");
      root.style.setProperty("--la-card-sub-tint", "linear-gradient(180deg, rgba(255, 253, 246, 0.54) 0%, rgba(226, 205, 164, 0.30) 100%)");
      root.style.setProperty("--la-vital-bg", "rgba(255, 251, 240, 0.52)");
      root.style.setProperty("--la-disk-bg", "radial-gradient(circle at 34% 26%, rgba(255, 253, 248, 0.94) 0%, rgba(238, 224, 192, 0.86) 58%, rgba(196, 169, 118, 0.88) 100%)");
      root.style.setProperty("--la-blush-bg", "rgba(138, 34, 38, 0.09)");
      root.style.setProperty("--la-shadow-card", "0 3px 10px rgba(38, 24, 12, 0.16), 0 1px 2px rgba(38, 24, 12, 0.12), inset 0 1px 0 rgba(255, 250, 236, 0.55)");
    }

    /* Tokens legados (--*) sincronizados para retrocompatibilidade total */
    root.style.setProperty("--wax", t.accent);
    root.style.setProperty("--wax-dark", t.accentDark);
    root.style.setProperty("--gold", t.secondary);
    root.style.setProperty("--gold-dark", t.secondaryDark || t.accentDark);
    root.style.setProperty("--gold-bright", t.secondaryBright);
    root.style.setProperty("--emerald", isDark ? "#66cf93" : "#246b45");
    root.style.setProperty("--emerald-dark", isDark ? "#92e6b6" : "#15452b");
    root.style.setProperty("--arcane", isDark ? "#cca1f5" : "#5a247a");
    root.style.setProperty("--steel", isDark ? "#b6c5d4" : "#364e68");
    root.style.setProperty("--amber-warn", isDark ? "#f2bd52" : "#c46b18");
    root.style.setProperty("--leather-dark", t.leatherBot);
    root.style.setProperty("--leather-mid", t.leatherMid);
    root.style.setProperty("--leather-edge", t.leatherTop);
    root.style.setProperty("--bg-desk-glow", t.deskGlow);
    root.style.setProperty("--bg-desk", isDark ? t.parchBase : "#16110e");
    root.style.setProperty("--parchment-light", t.parchLight);
    root.style.setProperty("--parchment-base", t.parchBase);
    root.style.setProperty("--parchment-warm", t.parchWarm);
    root.style.setProperty("--parchment-card", isDark ? `color-mix(in srgb, ${t.parchLight} 92%, #000000 8%)` : "rgba(255, 252, 245, 0.82)");
    root.style.setProperty("--parchment-card-strong", isDark ? `color-mix(in srgb, ${t.parchLight} 95%, #ffffff 5%)` : "rgba(255, 253, 248, 0.95)");
    root.style.setProperty("--ink", t.ink);
    root.style.setProperty("--ink-soft", t.inkSoft);
    root.style.setProperty("--ink-muted", t.inkMuted);
    root.style.setProperty("--border", isDark ? "rgba(214, 180, 108, 0.34)" : "rgba(156, 122, 62, 0.54)");
    root.style.setProperty("--border-strong", isDark ? t.secondaryBright : t.secondaryDark);

    const metaTheme = global.document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", t.leatherMid);

    return resolved;
  }

  /* --------------------------------------------------------------------------
     12. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_CLASSES v4.2 + GETTERS DINÂMICOS)
     -------------------------------------------------------------------------- */
  const API = {
    APP_NAME,
    APP_VERSION,
    ATTRIBUTES,
    SKILLS_55E,
    CARRY_MULTIPLIER_KG,
    CARRY_FORMULA_MODE,
    BAG_OF_HOLDING_MULTIPLIER,
    BAG_OF_HOLDING_CAPACITY_KG,
    CURRENCIES,
    XP_TABLE_55E,
    CHOICE_CATEGORIES,
    LANGUAGES_55E,
    CONDITIONS_55E,
    BATTLE_MASTER_MANEUVERS,
    CUNNING_STRIKES,
    BRUTAL_STRIKES,
    SHINOBI_POSTURES,
    LUTADOR_POSTURES,
    FULL_CASTER_SLOTS,
    PACT_MAGIC_SLOTS,
    SUBCLASS_SPELLCASTING_PROFILES,
    CLASSES_DB,
    CLASSES_BY_ID,
    COVER_TEXTURES,
    DEFAULT_PARCHMENT_THEME,
    CLASS_THEMES,

    // Registro e leitura de classes
    registerClass,
    getClassById,
    getAllClasses,

    // Pontes de Espécies, Origens & Ferramentas (compatibilidade Oficina v3.0)
    getSpeciesById,
    getBackgroundById,
    getToolById,
    getToolsByCategory,

    // Cálculos & Regras
    getMod,
    getBP,
    getExhaustionPenalties,
    getLevelForXp,
    getXpForNextLevel,
    computeCarryCapacityKg,
    getTotalLevel,
    getStartingChoicesForCharacter,
    getClassRoadmap,
    getEvolutionRequirementsForLevel,
    computeClassSpellcastingLimits,
    computeMulticlassSlots,
    checkSpellAdditionLimit,
    isSpellcastingCharacter,
    computeMaxAttunement,
    getForgeSuccessDC,
    canPlayerSelfForgeMaterial,
    getClassPanelConfigs,
    buildClassResourcePools,
    resolveCharacterTheme,
    applyThemeToDocument
  };

  // Getters dinâmicos para retrocompatibilidade direta com propriedades da v3.0/v4.1
  Object.defineProperties(API, {
    SPECIES_55E: { enumerable: true, get: () => (getSpeciesApi() ? getSpeciesApi().LIST : []) },
    BACKGROUNDS_55E: { enumerable: true, get: () => (getOriginsApi() ? getOriginsApi().BACKGROUNDS_55E : []) },
    TOOLS_DB: { enumerable: true, get: () => (getOriginsApi() ? getOriginsApi().TOOLS_DB : []) },
    INSTRUMENTS_DB: { enumerable: true, get: () => (getOriginsApi() ? getOriginsApi().INSTRUMENTS_DB : []) },
    ALL_TOOLS_AND_INSTRUMENTS: { enumerable: true, get: () => (getOriginsApi() ? getOriginsApi().ALL_TOOLS_AND_INSTRUMENTS : []) },
    MATERIAL_FORGE_TOOL_REQUIREMENTS: { enumerable: true, get: () => (getOriginsApi() ? getOriginsApi().MATERIAL_FORGE_TOOL_REQUIREMENTS : {}) },
    FORGE_MATERIAL_BASE_DC: { enumerable: true, get: () => (getOriginsApi() ? getOriginsApi().FORGE_MATERIAL_BASE_DC : { D: 12, C: 15, B: 18, A: 22, S: 26 }) }
  });

  global.LIVRO_ALMA_CLASSES = API;
})(window);
