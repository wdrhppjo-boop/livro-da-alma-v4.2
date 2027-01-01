/* ============================================================================
   LIVRO DA ALMA v7.2 — STORE CENTRAL (SCHEMA v9 • SANEAMENTO & BLINDAGEM)
   Arquivo: js/core/store.js
   Exportações Globais:
     - window.LIVRO_ALMA_VERSION
     - window.LIVRO_ALMA_STORE
   Novidades v7.2 (Lote 1 — Entrega 1.3):
     - Bump não destrutivo para `schemaVersion: 9` (`7.2.0-b1`), preservando
       100% das fichas em `livro_da_alma_v43_state` e `LivroDaAlmaV43DB`
     - Poda limpa de legado descontinuado na migração: Arena 2D/Meditação,
       Economia de Turno, Macros/Rolagens da Ficha, Painel do Grupo, 5 Artesãos
       NPC, Fila de Oficina cronometrada, Relógio complexo e Validade de Perecíveis
     - Sanitização recursiva anti-prototype pollution para importações JSON
     - Higienização automática de referências órfãs em loadout, sintonização e
       recipientes largados
     - Trava real de "Largar Mochila em Combate" (itens em recipiente largado
       ficam estritamente inacessíveis)
   ============================================================================ */

(function (global) {
  "use strict";

  const APP_VERSION = "7.2.0";
  const APP_DISPLAY_VERSION = "v7.2";
  const APP_BUILD_TAG = "7.2.0-b1";
  const SCHEMA_VERSION = 9;

  const VERSION_INFO = Object.freeze({
    version: APP_VERSION,
    short: APP_DISPLAY_VERSION,
    build: APP_BUILD_TAG,
    schemaVersion: SCHEMA_VERSION,
    label: `Livro da Alma ${APP_DISPLAY_VERSION}`,
    fullLabel: `Livro da Alma ${APP_DISPLAY_VERSION} (${APP_BUILD_TAG})`
  });

  // Fonte única global de versão acessível por qualquer módulo carregado depois
  global.LIVRO_ALMA_VERSION = VERSION_INFO;

  const DB_NAME = "LivroDaAlmaV43DB";
  const LEGACY_DB_NAME = "LivroDaAlmaV42DB";
  const DB_VERSION = 1;
  const IDB_STORE = "app_state";
  const IDB_KEY = "root_v43";
  const LEGACY_IDB_KEY = "root_v42";
  const LS_KEY = "livro_da_alma_v43_state";
  const LEGACY_LS_KEY = "livro_da_alma_v42_state";
  const AUTO_BACKUPS_LS_KEY = "livro_da_alma_v6_autobackups";
  const MAX_AUTO_BACKUPS = 3;
  const MAX_SNAPSHOTS = 25;
  const MAX_LOOT_HISTORY = 50;
  const MAX_REST_HISTORY = 40;
  const LS_QUOTA_ESTIMATE_BYTES = 5 * 1024 * 1024; // Estimativa conservadora de 5 MB

  const FORBIDDEN_KEYS = new Set(["__proto__", "prototype", "constructor"]);
  const LEGACY_PROFILE_ROOT_KEYS = new Set(["arena"]);
  const LEGACY_CHAR_KEYS = new Set(["turnEconomy", "macros", "rollLog", "diceHistory"]);

  const ATTRS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];

  const ORB_TIERS = ["comum", "incomum", "raro", "muito_raro", "lendario"];
  const ORB_CATEGORIES = [
    "universal",
    "orb_marcial",
    "orb_bastiao",
    "orb_tecelagem",
    "orb_face",
    "orb_joalheria",
    "orb_arcana",
    "orb_travessia",
    "orb_recipientes",
    "orb_sonora",
    "orb_artifice",
    "orb_saber",
    "orb_dominio"
  ];

  // Mapa canônico de migração sem perdas (Orbes v4–v7.0 → 12+1 categorias v7.1+)
  const LEGACY_ORB_CATEGORY_MAP = {
    universal: "universal",
    coringa: "universal",
    pura: "universal",
    qualquer: "universal",
    espadas: "orb_marcial",
    sutis: "orb_marcial",
    haste: "orb_marcial",
    hastes: "orb_marcial",
    corporais: "orb_marcial",
    colossais: "orb_marcial",
    distancia: "orb_marcial",
    fogo: "orb_marcial",
    armas: "orb_marcial",
    arma: "orb_marcial",
    outras: "orb_marcial",
    marcial: "orb_marcial",
    armaduras: "orb_bastiao",
    armadura: "orb_bastiao",
    armaduras_leves: "orb_bastiao",
    armaduras_medias: "orb_bastiao",
    armaduras_pesadas: "orb_bastiao",
    armadura_leve: "orb_bastiao",
    armadura_media: "orb_bastiao",
    armadura_pesada: "orb_bastiao",
    leve: "orb_bastiao",
    media: "orb_bastiao",
    pesada: "orb_bastiao",
    escudos: "orb_bastiao",
    escudo: "orb_bastiao",
    bastiao: "orb_bastiao",
    roupas: "orb_tecelagem",
    roupa: "orb_tecelagem",
    vestes: "orb_tecelagem",
    veste: "orb_tecelagem",
    vestimentas: "orb_tecelagem",
    vestimenta: "orb_tecelagem",
    clothing: "orb_tecelagem",
    tecelagem: "orb_tecelagem",
    focos: "orb_arcana",
    foco: "orb_arcana",
    arcana: "orb_arcana",
    aneis: "orb_joalheria",
    anel: "orb_joalheria",
    amuletos: "orb_joalheria",
    joias: "orb_joalheria",
    joalheria: "orb_joalheria",
    ferramentas: "orb_artifice",
    artifice: "orb_artifice",
    instrumentos: "orb_sonora",
    sonora: "orb_sonora",
    face: "orb_face",
    travessia: "orb_travessia",
    recipientes: "orb_recipientes",
    saber: "orb_saber",
    dominio: "orb_dominio"
  };

  /* --------------------------------------------------------------------------
     BANCO CANÔNICO DOS 7 PACOTES DE EQUIPAMENTO (PHB 2024 → RECIPIENTES)
     -------------------------------------------------------------------------- */
  const EQUIPMENT_PACKS_DB = [
    {
      id: "pk_assaltante",
      name: "Pacote de Assaltante",
      aliases: ["pacote de assaltante", "pacote de ladrao", "burglar's pack", "burglars pack"],
      icon: "🗝️",
      valuePo: 16,
      capacityKg: 30,
      containerWeightKg: 2.5,
      contents: [
        { name: "Esferas de Metal (1.000 un.)", category: "consumable", qty: 1,  weightKg: 1,    valuePo: 1,    desc: "Cobre 3×3 m; TR DES CD 10 ou fica Caído." },
        { name: "Sino",                         category: "quest",      qty: 1,  weightKg: 0.1,  valuePo: 1,    desc: "Pequeno sino de bronze para alarme ou sinalização." },
        { name: "Vela",                         category: "consumable", qty: 10, weightKg: 0.02, valuePo: 0.01, desc: "Dura 1h (1,5 m Luz Plena + 1,5 m Penumbra)." },
        { name: "Pé de Cabra",                  category: "quest",      qty: 1,  weightKg: 2.5,  valuePo: 2,    desc: "Concede Vantagem em testes de Força com alavanca." },
        { name: "Lanterna Furta-Fogo",          category: "quest",      qty: 1,  weightKg: 1,    valuePo: 5,    desc: "Raio 9 m Luz Plena + 9 m Penumbra (6h por óleo)." },
        { name: "Óleo (Frasco)",                category: "consumable", qty: 7,  weightKg: 0.5,  valuePo: 0.1,  desc: "Combustível de lanterna (6h) ou arremesso inflamável (+5 Fogo)." },
        { name: "Rações de Viagem (1 dia)",     category: "consumable", qty: 5,  weightKg: 1,    valuePo: 0.5,  desc: "Alimento seco suficiente para 1 dia de marcha." },
        { name: "Corda de Cânhamo (15 m)",      category: "quest",      qty: 1,  weightKg: 2.5,  valuePo: 1,    desc: "Corda resistente (FOR CD 17 para romper)." },
        { name: "Pederneira (Caixa de Fogo)",   category: "quest",      qty: 1,  weightKg: 0.5,  valuePo: 0.5,  desc: "Ação Bônus acende tochas, velas ou lanternas." },
        { name: "Cantil (Odre)",                category: "quest",      qty: 1,  weightKg: 2.5,  valuePo: 0.2,  desc: "Armazena até 2 litros de água potável." }
      ]
    },
    {
      id: "pk_diplomata",
      name: "Pacote de Diplomata",
      aliases: ["pacote de diplomata", "diplomat's pack", "diplomats pack"],
      icon: "📜",
      valuePo: 39,
      capacityKg: 150,
      containerWeightKg: 12.5,
      contents: [
        { name: "Roupas Finas (Nobreza)",        category: "clothing",   qty: 1, weightKg: 3,    valuePo: 15,   nonStackable: true, desc: "Vestimenta nobre adequada a cortes (encantável com Essência de Tecelagem)." },
        { name: "Tinta (Frasco)",                category: "quest",      qty: 1, weightKg: 0.05, valuePo: 10,   desc: "Frasco de 30 ml de tinta preta para documentos." },
        { name: "Pena de Escrita",               category: "quest",      qty: 5, weightKg: 0.01, valuePo: 0.02, desc: "Pena aparada para caligrafia." },
        { name: "Lâmpada",                       category: "quest",      qty: 1, weightKg: 0.5,  valuePo: 0.5,  desc: "4,5 m Luz Plena + 9 m Penumbra (6h por óleo)." },
        { name: "Estojo de Mapas e Pergaminhos", category: "quest",      qty: 2, weightKg: 0.5,  valuePo: 1,    desc: "Tubo de couro impermeável para até 10 folhas." },
        { name: "Óleo (Frasco)",                 category: "consumable", qty: 4, weightKg: 0.5,  valuePo: 0.1,  desc: "Combustível para lâmpada (6h)." },
        { name: "Papel (Folha)",                 category: "quest",      qty: 5, weightKg: 0.01, valuePo: 0.2,  desc: "Papel fino para cartas oficiais." },
        { name: "Pergaminho (Folha)",            category: "quest",      qty: 5, weightKg: 0.01, valuePo: 0.1,  desc: "Folha tratada para mapas e tratados." },
        { name: "Perfume (Frasco)",              category: "consumable", qty: 1, weightKg: 0.05, valuePo: 5,    desc: "Fragrância refinada para ocasiões sociais." },
        { name: "Pederneira (Caixa de Fogo)",    category: "quest",      qty: 1, weightKg: 0.5,  valuePo: 0.5,  desc: "Acende lâmpadas e fogueiras." }
      ]
    },
    {
      id: "pk_masmorreiro",
      name: "Pacote de Masmorreiro",
      aliases: ["pacote de masmorreiro", "pacote de aventureiro", "dungeoneer's pack", "dungeoneers pack"],
      icon: "⛏️",
      valuePo: 12,
      capacityKg: 30,
      containerWeightKg: 2.5,
      contents: [
        { name: "Estrepes (Bolsa com 20)",    category: "consumable", qty: 1,  weightKg: 1,   valuePo: 1,    desc: "Cobre 1,5×1,5 m; TR DES CD 15 ou 1 Perfurante e −3 m desl." },
        { name: "Pé de Cabra",                category: "quest",      qty: 1,  weightKg: 2.5, valuePo: 2,    desc: "Concede Vantagem em testes de Força com alavanca." },
        { name: "Óleo (Frasco)",              category: "consumable", qty: 2,  weightKg: 0.5, valuePo: 0.1,  desc: "Combustível ou arremesso inflamável." },
        { name: "Rações de Viagem (1 dia)",   category: "consumable", qty: 10, weightKg: 1,   valuePo: 0.5,  desc: "Alimento seco suficiente para 1 dia de marcha." },
        { name: "Corda de Cânhamo (15 m)",    category: "quest",      qty: 1,  weightKg: 2.5, valuePo: 1,    desc: "Corda resistente (FOR CD 17 para romper)." },
        { name: "Pederneira (Caixa de Fogo)", category: "quest",      qty: 1,  weightKg: 0.5, valuePo: 0.5,  desc: "Ação Bônus acende tochas e lanternas." },
        { name: "Tocha",                      category: "consumable", qty: 10, weightKg: 0.5, valuePo: 0.01, desc: "Dura 1h (6 m Luz Plena + 6 m Penumbra)." },
        { name: "Cantil (Odre)",              category: "quest",      qty: 1,  weightKg: 2.5, valuePo: 0.2,  desc: "Armazena até 2 litros de água potável." }
      ]
    },
    {
      id: "pk_artista",
      name: "Pacote de Artista",
      aliases: ["pacote de artista", "entertainer's pack", "entertainers pack"],
      icon: "🎭",
      valuePo: 40,
      capacityKg: 30,
      containerWeightKg: 2.5,
      contents: [
        { name: "Saco de Dormir",             category: "quest",      qty: 1, weightKg: 3.5,  valuePo: 1,   desc: "Descanso confortável em viagem." },
        { name: "Sino",                       category: "quest",      qty: 1, weightKg: 0.1,  valuePo: 1,   desc: "Sino metálico de mão." },
        { name: "Lanterna Foco (Bullseye)",   category: "quest",      qty: 1, weightKg: 1,    valuePo: 10,  desc: "Cone de 18 m Luz Plena + 18 m Penumbra (6h por óleo)." },
        { name: "Fantasia / Traje Cênico",    category: "clothing",   qty: 3, weightKg: 2,    valuePo: 5,   desc: "Trajes elaborados para apresentações e disfarces." },
        { name: "Espelho de Aço Polido",      category: "quest",      qty: 1, weightKg: 0.25, valuePo: 5,   desc: "Espelho pequeno e resistente." },
        { name: "Óleo (Frasco)",              category: "consumable", qty: 8, weightKg: 0.5,  valuePo: 0.1, desc: "Combustível para lanterna (6h)." },
        { name: "Rações de Viagem (1 dia)",   category: "consumable", qty: 9, weightKg: 1,    valuePo: 0.5, desc: "Alimento seco suficiente para 1 dia." },
        { name: "Pederneira (Caixa de Fogo)", category: "quest",      qty: 1, weightKg: 0.5,  valuePo: 0.5, desc: "Acende lanternas e fogueiras." },
        { name: "Cantil (Odre)",              category: "quest",      qty: 1, weightKg: 2.5,  valuePo: 0.2, desc: "Armazena até 2 litros de água." }
      ]
    },
    {
      id: "pk_explorador",
      name: "Pacote de Explorador",
      aliases: ["pacote de explorador", "explorer's pack", "explorers pack"],
      icon: "🧭",
      valuePo: 10,
      capacityKg: 30,
      containerWeightKg: 2.5,
      contents: [
        { name: "Saco de Dormir",             category: "quest",      qty: 1,  weightKg: 3.5, valuePo: 1,    desc: "Mantém o aventureiro aquecido ao relento." },
        { name: "Óleo (Frasco)",              category: "consumable", qty: 2,  weightKg: 0.5, valuePo: 0.1,  desc: "Combustível ou arremesso inflamável." },
        { name: "Rações de Viagem (1 dia)",   category: "consumable", qty: 10, weightKg: 1,   valuePo: 0.5,  desc: "Alimento seco suficiente para 1 dia de marcha." },
        { name: "Corda de Cânhamo (15 m)",    category: "quest",      qty: 1,  weightKg: 2.5, valuePo: 1,    desc: "Corda resistente (FOR CD 17 para romper)." },
        { name: "Pederneira (Caixa de Fogo)", category: "quest",      qty: 1,  weightKg: 0.5, valuePo: 0.5,  desc: "Ação Bônus acende tochas e fogueiras." },
        { name: "Tocha",                      category: "consumable", qty: 10, weightKg: 0.5, valuePo: 0.01, desc: "Dura 1h (6 m Luz Plena + 6 m Penumbra)." },
        { name: "Cantil (Odre)",              category: "quest",      qty: 1,  weightKg: 2.5, valuePo: 0.2,  desc: "Armazena até 2 litros de água potável." }
      ]
    },
    {
      id: "pk_sacerdote",
      name: "Pacote de Sacerdote",
      aliases: ["pacote de sacerdote", "priest's pack", "priests pack"],
      icon: "☀️",
      valuePo: 33,
      capacityKg: 30,
      containerWeightKg: 2.5,
      contents: [
        { name: "Cobertor",                   category: "quest",      qty: 1, weightKg: 1.5, valuePo: 0.5, desc: "Cobertor grosso de lã para vigílias e viagens." },
        { name: "Água Benta (Frasco)",        category: "consumable", qty: 1, weightKg: 0.5, valuePo: 25,  desc: "Arremesso 6 m: 2d8 Radiante em Corruptores e Mortos-Vivos." },
        { name: "Lâmpada",                    category: "quest",      qty: 1, weightKg: 0.5, valuePo: 0.5, desc: "4,5 m Luz Plena + 9 m Penumbra." },
        { name: "Rações de Viagem (1 dia)",   category: "consumable", qty: 7, weightKg: 1,   valuePo: 0.5, desc: "Alimento seco suficiente para 1 dia." },
        { name: "Vestes Cerimoniais",         category: "clothing",   qty: 1, weightKg: 2,   valuePo: 1,   nonStackable: true, desc: "Vestimenta religiosa (encantável com Essência de Tecelagem)." },
        { name: "Pederneira (Caixa de Fogo)", category: "quest",      qty: 1, weightKg: 0.5, valuePo: 0.5, desc: "Acende lâmpadas e incensos." }
      ]
    },
    {
      id: "pk_erudito",
      name: "Pacote de Erudito",
      aliases: ["pacote de erudito", "pacote de estudioso", "scholar's pack", "scholars pack"],
      icon: "📚",
      valuePo: 40,
      capacityKg: 30,
      containerWeightKg: 2.5,
      contents: [
        { name: "Livro de Estudos",           category: "quest",      qty: 1,  weightKg: 2.5,  valuePo: 25,   desc: "Tomo de história, ciências ou estudos arcanos." },
        { name: "Tinta (Frasco)",             category: "quest",      qty: 1,  weightKg: 0.05, valuePo: 10,   desc: "Frasco de 30 ml de tinta preta." },
        { name: "Pena de Escrita",            category: "quest",      qty: 1,  weightKg: 0.01, valuePo: 0.02, desc: "Pena aparada para escrita." },
        { name: "Lâmpada",                    category: "quest",      qty: 1,  weightKg: 0.5,  valuePo: 0.5,  desc: "4,5 m Luz Plena + 9 m Penumbra." },
        { name: "Óleo (Frasco)",              category: "consumable", qty: 10, weightKg: 0.5,  valuePo: 0.1,  desc: "Combustível para lâmpada (6h por frasco)." },
        { name: "Pergaminho (Folha)",         category: "quest",      qty: 10, weightKg: 0.01, valuePo: 0.1,  desc: "Folha tratada para anotações e fórmulas." },
        { name: "Pederneira (Caixa de Fogo)", category: "quest",      qty: 1,  weightKg: 0.5,  valuePo: 0.5,  desc: "Acende lâmpadas e velas." }
      ]
    }
  ];

  const XP_THRESHOLDS = [
    0, 300, 900, 2700, 6500,
    14000, 23000, 34000, 48000, 64000,
    85000, 100000, 120000, 140000, 165000,
    195000, 225000, 265000, 305000, 355000
  ];

  const DEFAULT_ASI_LEVELS = [4, 8, 12, 16, 19];
  const CLASS_ASI_LEVELS = {
    guerreiro:  [4, 6, 8, 12, 14, 16, 19],
    lutador:    [4, 6, 8, 12, 14, 16, 19],
    ladino:     [4, 8, 10, 12, 16, 19],
    shinobi:    [4, 8, 10, 12, 16, 19],
    curandeiro: [4, 8, 10, 12, 16, 19]
  };

  const BOOK_TIERS = [
    { tier: 1, minLvl: 1,  maxLvl: 4,  id: "viajante",       icon: "📓", name: "Caderno de Viajante",   badge: "Patamar I • Despertar" },
    { tier: 2, minLvl: 5,  maxLvl: 10, id: "ferro_prata",    icon: "📘", name: "Tomo de Ferro & Prata", badge: "Patamar II • Forjado" },
    { tier: 3, minLvl: 11, maxLvl: 16, id: "grimorio_ouro",  icon: "📙", name: "Grimório Dourado",      badge: "Patamar III • Soberano" },
    { tier: 4, minLvl: 17, maxLvl: 20, id: "codice_estelar", icon: "✨", name: "Códice Estelar",        badge: "Patamar IV • Lendário" }
  ];

  const CLASS_ASCENSION_QUOTES = {
    barbaro:     "Seu sangue ferve mais quente que o aço na forja — a fúria ancestral responde ao seu chamado.",
    bardo:       "Um novo acorde ressoa pelas páginas da sua alma; lendas inteiras agora se curvam à sua melodia.",
    bruxo:       "O pacto pulsa em tinta viva nas bordas do grimório — um segredo proibido foi entregue a você.",
    clerigo:     "A luz da sua devoção incendeia o pergaminho; sua fé agora molda milagres ainda mais profundos.",
    druida:      "Raízes, ventos e marés sussurram o seu nome; o equilíbrio selvagem desperta em sua essência.",
    feiticeiro:  "A magia indomável em suas veias rompe outro selo — o próprio ar estala ao seu redor.",
    guerreiro:   "Cada cicatriz virou precisão absoluta; sua lâmina e sua disciplina alcançaram um novo degrau.",
    ladino:      "Nas sombras onde outros hesitam, você já encontrou a brecha — mais rápido, mais letal, intocável.",
    mago:        "Os véus arcanos se abrem com clareza cristalina; novas equações de poder se gravam em sua mente.",
    monge:       "Respiração, equilíbrio e foco fundem-se em perfeição — seu corpo é agora um templo em movimento.",
    paladino:    "Seu juramento brilha como um farol inquebrável; nem a escuridão mais densa resiste à sua convicção.",
    patrulheiro: "Nenhum rastro escapa ao seu olhar e nenhuma fronteira detém seus passos; a caçada evoluiu.",
    artifice:    "Engrenagens arcanas se encaixam em harmonia perfeita — sua genialidade redefine o possível.",
    martir:      "Sua resiliência transforma dor em milagre; cada sacrifício ecoa como esperança viva para seus aliados.",
    xama:        "Os espíritos antigos entoam seu nome ao redor do totem; a ponte entre mundos se alarga.",
    shinobi:     "Silêncio absoluto, golpe inevitável — sua arte oculta atravessou mais um véu de maestria.",
    curandeiro:  "Suas mãos carregam o pulsar da vida; fórmulas, ervas e cuidados alcançam precisão extraordinária.",
    cozinheiro:  "Aroma, calor e alquimia culinária se elevam a arte maior — cada banquete agora forja heróis.",
    lutador:     "Seus punhos e sua postura escrevem a própria lenda no campo de batalha; ninguém derruba seu ímpeto."
  };

  const MILESTONE_QUOTES = {
    2:  "Primeiro despertar concluído: os fundamentos da sua classe se consolidam em estilo próprio.",
    3:  "Marco de Subclasse! Um caminho decisivo se abre na Árvore da Alma e transforma a identidade do seu Livro.",
    5:  "Patamar II — Poder Dobrado! Seu Bônus de Proficiência sobe para +3 e o Livro evolui para Tomo de Ferro & Prata.",
    9:  "Veterano consagrado! Seu Bônus de Proficiência sobe para +4 e técnicas de alto risco agora obedecem ao seu comando.",
    11: "Patamar III — Grimório Dourado! Seu nome ecoa por reinos inteiros e o poder do seu herói transcende o comum.",
    15: "Mestre do Ofício e da Batalha! Poucos mortais já chegaram tão longe na Árvore da Alma.",
    17: "Patamar IV — Códice Estelar! Seu Bônus de Proficiência atinge +6 e forças capazes de abalar planos respondem a você.",
    20: "ÁPICE DA ALMA! Nível 20 alcançado — seu Livro se consagra como uma relíquia imortal na história da campanha."
  };

  const DEFAULT_CAMPAIGN_RULES = {
    highLoot: true,
    optCriticosBrutais: true,
    optCondicoesHumanoides: true,
    optRegra50: false,
    optAtaqueRaspao: true,
    optPesoMoedas: true,
    showTravelSupplies: false,
    countCoinWeight: false,
    allowMulticlass: true,
    skillTreeFog: "fog"
  };

  const DEFAULT_UI_PREFS = {
    themeMode: "parchment",
    fontScale: 100,
    cleanFont: false,
    highContrast: false,
    beginnerMode: true,
    gmSplitScreen: true,
    layoutMode: "auto",
    mobileDensity: "normal",
    combatCompactMode: false
  };

  const DEFAULT_CODEX_CHAPTERS = ["base", "combate", "glossario"];

  let state = null;
  let dbInstance = null;
  let storageBackend = "localStorage";
  let isReady = false;
  let initPromise = null;
  let saveTimer = null;
  let lastMigrationInfo = { migrated: false, fromVersion: APP_VERSION, fromSchema: SCHEMA_VERSION, at: null };
  const listeners = {};

  /* --------------------------------------------------------------------------
     1. UTILITÁRIOS PUROS, SANITIZAÇÃO & ACESSORES DE MOTORES DESACOPLADOS
     -------------------------------------------------------------------------- */
  function getEconomy()     { return global.LIVRO_ALMA_ECONOMY || null; }
  function getEncumbrance() { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getPrereq()      { return global.LIVRO_ALMA_PREREQ || null; }
  function getClassesApi()  { return global.LIVRO_ALMA_CLASSES || null; }

  function sanitizePlainObject(val, depth) {
    const d = depth || 0;
    if (d > 24 || val === null || typeof val !== "object") return val;
    if (Array.isArray(val)) return val.map((item) => sanitizePlainObject(item, d + 1));
    const clean = {};
    Object.keys(val).forEach((k) => {
      if (FORBIDDEN_KEYS.has(k)) return;
      clean[k] = sanitizePlainObject(val[k], d + 1);
    });
    return clean;
  }

  function deepClone(obj) {
    try { return sanitizePlainObject(JSON.parse(JSON.stringify(obj))); } catch (_) { return obj; }
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function estimateStringBytes(str) {
    if (!str) return 0;
    return String(str).length * 2; // UTF-16 (padrão de cota do localStorage)
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.randomInt === "function") {
      return global.LIVRO_ALMA_DICE.randomInt(1, s);
    }
    const cryptoObj = global.crypto || global.msCrypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / s) * s;
      let val = 0;
      do { cryptoObj.getRandomValues(buf); val = buf[0]; } while (val >= limit);
      return (val % s) + 1;
    }
    return Math.floor(Math.random() * s) + 1;
  }

  function genId(prefix) {
    const p = prefix || "id";
    const rnd = rollDie(999999).toString(36);
    return `${p}_${Date.now().toString(36)}_${rnd}`;
  }

  function nowShortBr() {
    try {
      const d = new Date();
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const hh = String(d.getHours()).padStart(2, "0");
      const mi = String(d.getMinutes()).padStart(2, "0");
      return `${dd}/${mm} ${hh}:${mi}`;
    } catch (_) {
      return "agora";
    }
  }

  function clamp(n, min, max) {
    const v = Number(n);
    if (Number.isNaN(v)) return min;
    return Math.max(min, Math.min(max, v));
  }

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  /* --------------------------------------------------------------------------
     2. BARRAMENTO DE EVENTOS REATIVO
     -------------------------------------------------------------------------- */
  function on(eventName, handler) {
    if (!eventName || typeof handler !== "function") return () => {};
    if (!listeners[eventName]) listeners[eventName] = [];
    if (!listeners[eventName].includes(handler)) listeners[eventName].push(handler);
    return () => off(eventName, handler);
  }

  function off(eventName, handler) {
    const arr = listeners[eventName];
    if (!arr) return;
    const idx = arr.indexOf(handler);
    if (idx >= 0) arr.splice(idx, 1);
  }

  function emit(eventName, payload) {
    const arr = listeners[eventName];
    if (Array.isArray(arr)) {
      arr.slice().forEach((fn) => {
        try { fn(payload); } catch (err) { console.error(`[STORE:${eventName}]`, err); }
      });
    }
    if (eventName !== "*") {
      const wild = listeners["*"];
      if (Array.isArray(wild)) {
        wild.slice().forEach((fn) => {
          try { fn({ event: eventName, payload }); } catch (_) {}
        });
      }
    }
  }

  function notifyVitalsRecalc(profile, reason) {
    const prof = profile || getActiveProfile();
    if (!prof) return;
    syncCharacterCompatibility(prof);
    emit("ac:recalc", { profileId: prof.id, profile: prof, reason: reason || "vitals" });
    emit("speed:recalc", { profileId: prof.id, profile: prof, reason: reason || "vitals" });
    emit("vitals:recalc", { profileId: prof.id, profile: prof, reason: reason || "vitals" });
    evaluateBloomUnlocks(prof, { silent: false });
  }

  function updateCachedVitals(profile, vitals) {
    const prof = profile || getActiveProfile();
    if (!prof || !prof.character || !vitals) return;
    let changed = false;
    if (vitals.ac != null && Number(vitals.ac) !== prof.character.cachedAC) {
      prof.character.cachedAC = Number(vitals.ac);
      changed = true;
    }
    if (vitals.acBreakdown != null) prof.character.acBreakdown = String(vitals.acBreakdown);
    if (vitals.speed != null && Number(vitals.speed) !== prof.character.cachedSpeed) {
      prof.character.cachedSpeed = Number(vitals.speed);
      changed = true;
    }
    if (vitals.speedBreakdown != null) prof.character.speedBreakdown = String(vitals.speedBreakdown);
    if (changed) {
      emit("vitals:updated", {
        profileId: prof.id,
        ac: prof.character.cachedAC,
        acBreakdown: prof.character.acBreakdown,
        speed: prof.character.cachedSpeed,
        speedBreakdown: prof.character.speedBreakdown
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. ORBES TIPADOS (5×13 • MIGRAÇÃO AUTOMÁTICA) & PACOTES-RECIPIENTE
     -------------------------------------------------------------------------- */
  function normalizeOrbCategoryId(rawCat) {
    if (!rawCat) return "universal";
    const raw = String(rawCat).trim().toLowerCase();
    if (ORB_CATEGORIES.includes(raw)) return raw;
    const clean = norm(raw).replace(/\s+/g, "_");
    if (ORB_CATEGORIES.includes(clean)) return clean;
    if (LEGACY_ORB_CATEGORY_MAP[clean]) return LEGACY_ORB_CATEGORY_MAP[clean];
    if (LEGACY_ORB_CATEGORY_MAP[raw]) return LEGACY_ORB_CATEGORY_MAP[raw];
    const eco = getEconomy();
    if (eco && typeof eco.normalizeOrbCategory === "function") {
      const res = eco.normalizeOrbCategory(rawCat);
      if (ORB_CATEGORIES.includes(res)) return res;
    }
    return "universal";
  }

  function createEmptyOrbTierBucket() {
    const b = {};
    ORB_CATEGORIES.forEach((cat) => { b[cat] = 0; });
    return b;
  }

  function createDefaultOrbs() {
    const out = {};
    ORB_TIERS.forEach((t) => { out[t] = createEmptyOrbTierBucket(); });
    return out;
  }

  function normalizeOrbsMap(rawOrbs) {
    const out = createDefaultOrbs();
    if (!rawOrbs || typeof rawOrbs !== "object") return out;
    ORB_TIERS.forEach((tier) => {
      const val = rawOrbs[tier];
      if (typeof val === "number") {
        out[tier].universal = Math.max(0, Math.floor(val) || 0);
      } else if (val && typeof val === "object") {
        Object.keys(val).forEach((rawCat) => {
          const qty = Math.max(0, Math.floor(Number(val[rawCat]) || 0));
          if (qty <= 0) return;
          const mapped = normalizeOrbCategoryId(rawCat);
          out[tier][mapped] = (out[tier][mapped] || 0) + qty;
        });
      }
    });
    return out;
  }

  function resolveEquipmentPack(itemSpecOrRef) {
    if (!itemSpecOrRef) return null;
    if (typeof itemSpecOrRef === "object" && itemSpecOrRef.skipPackUnpack) return null;
    const rawId = typeof itemSpecOrRef === "string"
      ? itemSpecOrRef
      : (itemSpecOrRef.packId || itemSpecOrRef.id || "");
    const rawName = typeof itemSpecOrRef === "string"
      ? itemSpecOrRef
      : (itemSpecOrRef.name || "");

    const nId = norm(rawId);
    const nName = norm(rawName);
    if (!nId && !nName) return null;

    return EQUIPMENT_PACKS_DB.find((pk) => {
      if (nId && norm(pk.id) === nId) return true;
      if (nName && norm(pk.name) === nName) return true;
      if (nName && pk.aliases.some((al) => norm(al) === nName)) return true;
      return false;
    }) || null;
  }

  function unpackEquipmentPack(packRef, profile, opts) {
    const p = profile || getActiveProfile();
    const packDef = resolveEquipmentPack(packRef);
    if (!p || !p.inventory || !packDef) return null;

    if (!Array.isArray(p.inventory.containers) || !p.inventory.containers.length) {
      p.inventory.containers = createDefaultContainers();
    }
    if (!Array.isArray(p.inventory.items)) p.inventory.items = [];

    const existingSame = p.inventory.containers.filter((c) => c && (c.packId === packDef.id || norm(c.name).startsWith(norm(packDef.name)))).length;
    const contId = `cont_pack_${packDef.id}_${Date.now().toString(36)}_${rollDie(9999).toString(36)}`;
    const contName = existingSame > 0 ? `${packDef.name} #${existingSame + 1}` : packDef.name;

    const newContainer = {
      id: contId,
      name: contName,
      icon: packDef.icon || "🎒",
      capacityKg: Number(packDef.capacityKg) || 30,
      weightKg: Number(packDef.containerWeightKg) || 2.5,
      weightless: false,
      extradimensional: false,
      carried: true,
      isPackContainer: true,
      packId: packDef.id
    };
    p.inventory.containers.push(newContainer);

    const createdItems = [];
    (packDef.contents || []).forEach((spec) => {
      const entry = {
        id: genId("itm"),
        name: spec.name,
        category: spec.category || "quest",
        qty: Math.max(1, Number(spec.qty) || 1),
        weightKg: Math.max(0, Number(spec.weightKg) || 0),
        valuePo: Math.max(0, Number(spec.valuePo) || 0),
        containerId: contId,
        fromPackId: packDef.id,
        fromPackName: contName,
        nonStackable: Boolean(spec.nonStackable),
        desc: spec.desc || ""
      };
      p.inventory.items.unshift(entry);
      createdItems.push(entry);
    });

    if (!(opts && opts.silent)) {
      save(`inv:pack-unpacked:${packDef.id}`);
      emit("inventory:changed", { profileId: p.id, unpackedPack: packDef.id, container: newContainer, items: createdItems });
      notifyVitalsRecalc(p, `inv:pack-unpacked:${packDef.id}`);
    }

    return { ok: true, unpackedPack: true, packDef, container: newContainer, items: createdItems };
  }

  function unpackPendingPackItems(profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !Array.isArray(p.inventory.items) || !p.inventory.items.length) return 0;

    const pending = [];
    const remaining = [];

    p.inventory.items.forEach((it) => {
      if (!it || it.fromPackId || it.skipPackUnpack) {
        remaining.push(it);
        return;
      }
      const pk = resolveEquipmentPack(it);
      if (pk) {
        const count = Math.max(1, Math.min(5, parseInt(it.qty, 10) || 1));
        for (let i = 0; i < count; i++) pending.push(pk);
      } else {
        remaining.push(it);
      }
    });

    if (!pending.length) return 0;
    p.inventory.items = remaining;
    pending.forEach((pk) => unpackEquipmentPack(pk, p, { silent: true }));
    return pending.length;
  }

  /* --------------------------------------------------------------------------
     4. FÁBRICAS DE ESTADO (v7.2 — SCHEMA v9 LIMPO & RETROCOMPATÍVEL)
     -------------------------------------------------------------------------- */
  function createDefaultContainers() {
    return [
      { id: "cont_mochila",  name: "Mochila",        icon: "🎒", capacityKg: 35,  weightKg: 2.5, weightless: false, extradimensional: false, carried: true },
      { id: "cont_cinto",    name: "Cinto & Bolsos", icon: "💼", capacityKg: 10,  weightKg: 0.5, weightless: false, extradimensional: false, carried: true },
      { id: "cont_corpo",    name: "No Corpo",       icon: "🛡️", capacityKg: 999, weightKg: 0,   weightless: false, extradimensional: false, carried: true }
    ];
  }

  function createClassSpellbookEntry() {
    return {
      cantripIds: [],
      preparedIds: [],
      spellbookIds: [],
      alwaysPreparedIds: [],
      slotsUsed: [0, 0, 0, 0, 0, 0, 0, 0, 0],
      pactSlotsUsed: 0
    };
  }

  function createDefaultRelicRecord(itemId, baseMaterial) {
    return {
      itemId: itemId || "",
      itemInstanceId: itemId || "",
      customName: "",
      grau: 0,
      sealedGrau: 0,
      trilhaId: null,
      sealedTrilhaId: null,
      trilhaSealed: false,
      trilhaName: "",
      element: null,
      evoAttrChoices: {},
      chargesSpent: 0,
      durabilityPenalty: 0,
      oilProtected: false,
      isMasterwork: false,
      isHaste: false,
      materials: [baseMaterial || "ferro"],
      elementiumType: "Fogo",
      modifications: [],
      enchantments: []
    };
  }

  function createDefaultProgression() {
    return {
      milestoneLevel: 1,
      levelHistory: [],
      asiSpentSlots: [],
      draftChoices: {},
      pendingAscensionNotifiedLevel: 1
    };
  }

  function createDefaultBloom() {
    return {
      seenBadges: {},
      unlockedFeatures: [],
      unlockedCodexChapters: DEFAULT_CODEX_CHAPTERS.slice(),
      awakeningHistory: [],
      pendingUnlockModals: []
    };
  }

  function createDefaultFavorites() {
    return {
      monsters: [],
      spells: [],
      items: [],
      rules: [],
      traps: []
    };
  }

  function createDefaultHomebrew() {
    return {
      items: [],
      relics: [],
      spells: [],
      feats: [],
      subclasses: [],
      recipes: [],
      titles: []
    };
  }

  function createDefaultCombatTracker() {
    return {
      round: 1,
      turnIdx: 0,
      active: false,
      combatants: [],
      log: []
    };
  }

  function createDefaultCampaign() {
    return {
      name: "Crônica do Livro da Alma",
      v6DefaultCombatRulesApplied: true,
      time: { day: 1, totalMinutes: 480 },
      restHistory: [],
      rules: Object.assign({}, DEFAULT_CAMPAIGN_RULES),
      customTitles: [],
      customCreatures: [],
      savedStores: [],
      savedDungeons: [],
      savedEncounters: [],
      savedNpcs: [],
      savedSettlements: [],
      savedTraps: [],
      savedFactions: [],
      savedQuests: [],
      lootHistory: [],
      sessionNotes: [],
      sealedLetters: [],
      homebrew: createDefaultHomebrew(),
      audioPresets: [],
      travelState: { terrain: "estrada", pace: "normal" },
      combatTracker: createDefaultCombatTracker()
    };
  }

  const MAX_PLAYER_PROFILES = 5;
  const DEFAULT_GM_PIN = "1973";

  function createDefaultRootState() {
    return {
      version: APP_VERSION,
      schemaVersion: SCHEMA_VERSION,
      gmPin: DEFAULT_GM_PIN,
      gmUnlocked: false,
      activeProfileId: null,
      uiPrefs: Object.assign({}, DEFAULT_UI_PREFS),
      campaign: createDefaultCampaign(),
      profiles: [],
      snapshots: []
    };
  }

  function createProfileObject(opts) {
    const o = opts || {};
    const id = o.id || genId("prof");
    const stamp = nowShortBr();
    const hpStart = Math.max(1, Number(o.hpMax) || 10);

    return {
      id,
      createdAt: o.createdAt || stamp,
      updatedAt: stamp,
      wizardCompleted: Boolean(o.wizardCompleted),

      appearance: {
        coverTexture: o.coverTexture || "couro_antigo",
        waxSealIcon: o.waxSealIcon || "📖",
        motto: o.motto || "",
        portraitDataUrl: o.portraitDataUrl || "",
        themeMode: o.themeMode || "parchment",
        themeClassOverride: o.themeClassOverride || "auto"
      },

      character: {
        name: String(o.name || "Novo Aventureiro").trim() || "Novo Aventureiro",
        playerName: String(o.playerName || ""),
        speciesId: o.speciesId || "humano",
        subraceId: o.subraceId || "",
        speciesCastAttr: o.speciesCastAttr || "CAR",
        size: o.size || "Médio",
        backgroundId: o.backgroundId || "guia",
        alignment: o.alignment || "Neutro e Bom",
        trinket: o.trinket || "",
        classes: Array.isArray(o.classes) ? deepClone(o.classes) : [],
        baseAttrs: Object.assign({ FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 }, o.baseAttrs || {}),
        originBonuses: Object.assign({ FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 }, o.originBonuses || {}),
        originAsi: Object.assign({ FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 }, o.originBonuses || {}),
        asiBonuses: Object.assign({ FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 }, o.asiBonuses || {}),
        hpCurrent: Number(o.hpCurrent) || hpStart,
        hpMax: hpStart,
        hpTemp: 0,
        vitals: {
          hpMax: hpStart,
          hpCurrent: Number(o.hpCurrent) || hpStart,
          hpTemp: 0,
          hitDiceSpent: 0,
          exhaustion: 0,
          heroicInspiration: false,
          conditions: []
        },
        hitDiceSpent: {},
        deathSaves: { succ: 0, fail: 0 },
        inspiration: false,
        exhaustion: 0,
        conditions: [],
        humanoidConditions: [],
        damageProfile: { resistances: [], immunities: [], vulnerabilities: [] },
        activeWildShape: null,
        skills: {},
        skillProfs: [],
        expertiseSkills: [],
        saveProfs: [],
        toolProfs: [],
        proficientTools: [],
        instrumentProfs: [],
        armorWeaponProfs: "",
        languages: "Comum",
        xp: Number(o.xp) || 0,
        xpMode: "xp",
        feats: [],
        customFeatures: [],
        sealedDecisions: {},
        gmOverrides: {},
        unlockedMaterialIds: [],
        classResources: {},
        classState: {},
        cachedAC: 10,
        acBreakdown: "Base 10 + DES 0",
        cachedSpeed: 9,
        speedBreakdown: "Base 9 m"
      },

      progression: createDefaultProgression(),
      bloom: createDefaultBloom(),
      favorites: createDefaultFavorites(),

      spells: {
        manualCaster: false,
        castingAttrOverride: "AUTO",
        activeClassTab: null,
        byClass: {},
        slotsUsed: [0, 0, 0, 0, 0, 0, 0, 0, 0],
        pactSlotsUsed: 0,
        arcanumUsed: {},
        innateUsesSpent: {},
        cantripIds: [],
        preparedIds: [],
        spellbookIds: [],
        extraAlwaysPrepared: [],
        metamagicIds: [],
        invocationIds: [],
        concentration: null,
        customSpells: []
      },

      inventory: {
        currencies: { pc: 0, pp: 0, pe: 0, po: Number(o.startGoldPo) || 0, pl: 0 },
        autoChange: true,
        orbs: createDefaultOrbs(),
        containers: createDefaultContainers(),
        activeContainerId: "cont_mochila",
        droppedPackIds: [],
        items: [],
        loadout: {
          mainHandId: null,
          offHandId: null,
          reserveId: null,
          armorId: null,
          shieldId: null,
          focusId: null
        },
        attunedIds: [],
        herbs: { verde: 0, azul: 0, vermelho: 0, amarelo: 0, branco: 0, preto: 0, marrom: 0 },
        oilUses: 0,
        supplies: { rations: 5, water: 2, torches: 5 },
        ammoCraftedStock: [],
        ammoStock: {},
        ammoModStock: {},
        powderStock: {}
      },

      relics: {
        activeItemId: null,
        byItemId: {},
        vault: []
      },

      crafting: {
        knownRecipes: { herbalismo: [], pocoes: [], venenos: [], bombas: [], cozinha: [], cervejeiro: [], artifice: [] },
        log: []
      },

      companions: [],
      titles: [],

      chronicle: {
        timeline: [],
        oathsScars: [],
        bio: "",
        quests: [],
        sessions: [],
        documents: [],
        npcsLocs: []
      }
    };
  }

  function syncCharacterCompatibility(prof) {
    if (!prof || !prof.character) return;
    const ch = prof.character;

    const ob = ch.originBonuses || { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
    const oa = ch.originAsi || null;
    const obSum = ATTRS.reduce((s, k) => s + (Number(ob[k]) || 0), 0);
    const oaSum = oa ? ATTRS.reduce((s, k) => s + (Number(oa[k]) || 0), 0) : 0;
    if (obSum === 0 && oaSum > 0) {
      ch.originBonuses = Object.assign({ FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 }, oa);
    }
    ch.originAsi = Object.assign({}, ch.originBonuses);

    if (!Array.isArray(ch.conditions)) ch.conditions = [];
    if (!Array.isArray(ch.humanoidConditions)) ch.humanoidConditions = [];

    if (!ch.vitals || typeof ch.vitals !== "object") {
      ch.vitals = {
        hpMax: Number(ch.hpMax) || 10,
        hpCurrent: Number(ch.hpCurrent) || 10,
        hpTemp: Number(ch.hpTemp) || 0,
        hitDiceSpent: 0,
        exhaustion: Number(ch.exhaustion) || 0,
        heroicInspiration: Boolean(ch.inspiration),
        conditions: ch.conditions.slice()
      };
    } else {
      if (Number(ch.vitals.hpMax) > 0 && (!ch.hpMax || ch.hpMax === 10)) ch.hpMax = Number(ch.vitals.hpMax);
      if (ch.vitals.hpCurrent != null && ch.hpCurrent == null) ch.hpCurrent = Number(ch.vitals.hpCurrent);
      ch.vitals.hpMax = Math.max(1, Number(ch.hpMax) || Number(ch.vitals.hpMax) || 10);
      ch.hpMax = ch.vitals.hpMax;
      if (ch.hpCurrent == null) ch.hpCurrent = ch.hpMax;
      ch.hpCurrent = clamp(ch.hpCurrent, 0, ch.hpMax);
      ch.vitals.hpCurrent = ch.hpCurrent;
      ch.hpTemp = Math.max(0, Number(ch.hpTemp != null ? ch.hpTemp : ch.vitals.hpTemp) || 0);
      ch.vitals.hpTemp = ch.hpTemp;
      ch.exhaustion = clamp(ch.exhaustion != null ? ch.exhaustion : ch.vitals.exhaustion, 0, 6);
      ch.vitals.exhaustion = ch.exhaustion;
      ch.inspiration = Boolean(ch.inspiration || ch.vitals.heroicInspiration);
      ch.vitals.heroicInspiration = ch.inspiration;
      ch.vitals.conditions = ch.conditions.slice();
    }

    if (!ch.skills || typeof ch.skills !== "object") ch.skills = {};
    if (Array.isArray(ch.skillProfs)) {
      ch.skillProfs.forEach((sid) => { if (sid && !ch.skills[sid]) ch.skills[sid] = 1; });
    }
    if (Array.isArray(ch.expertiseSkills)) {
      ch.expertiseSkills.forEach((sid) => { if (sid) ch.skills[sid] = 2; });
    }
    ch.skillProfs = Object.keys(ch.skills).filter((k) => Number(ch.skills[k]) >= 1);
    ch.expertiseSkills = Object.keys(ch.skills).filter((k) => Number(ch.skills[k]) >= 2);

    if (!Array.isArray(ch.toolProfs)) ch.toolProfs = [];
    if (Array.isArray(ch.proficientTools)) {
      ch.proficientTools.forEach((t) => { if (t && !ch.toolProfs.includes(t)) ch.toolProfs.push(t); });
    }
    ch.proficientTools = ch.toolProfs.slice();
  }

  /* --------------------------------------------------------------------------
     5. NORMALIZAÇÃO & MIGRAÇÃO NÃO DESTRUTIVA DE SCHEMA (v4.x–v7.1 → v7.2 S9)
     -------------------------------------------------------------------------- */
  function normalizeProfile(rawInput) {
    const raw = sanitizePlainObject(rawInput);
    const base = createProfileObject({ id: raw && raw.id, name: raw && raw.character && raw.character.name });
    if (!raw || typeof raw !== "object") return base;

    Object.keys(raw).forEach((k) => {
      if (LEGACY_PROFILE_ROOT_KEYS.has(k) || FORBIDDEN_KEYS.has(k)) return;
      if (!(k in base)) base[k] = deepClone(raw[k]);
    });

    base.createdAt = raw.createdAt || base.createdAt;
    base.updatedAt = raw.updatedAt || base.updatedAt;
    base.wizardCompleted = Boolean(raw.wizardCompleted);

    if (raw.appearance && typeof raw.appearance === "object") Object.assign(base.appearance, raw.appearance);

    if (raw.character && typeof raw.character === "object") {
      Object.keys(raw.character).forEach((k) => {
        if (LEGACY_CHAR_KEYS.has(k) || FORBIDDEN_KEYS.has(k)) return;
        base.character[k] = deepClone(raw.character[k]);
      });

      ["classes", "toolProfs", "proficientTools", "instrumentProfs", "conditions", "humanoidConditions", "feats", "customFeatures", "unlockedMaterialIds"].forEach((k) => {
        if (!Array.isArray(base.character[k])) base.character[k] = [];
      });
      ["sealedDecisions", "gmOverrides", "classResources", "classState"].forEach((k) => {
        if (!base.character[k] || typeof base.character[k] !== "object") base.character[k] = {};
      });
      if (!base.character.deathSaves || typeof base.character.deathSaves !== "object") {
        base.character.deathSaves = { succ: 0, fail: 0 };
      } else {
        base.character.deathSaves.succ = clamp(base.character.deathSaves.succ, 0, 3);
        base.character.deathSaves.fail = clamp(base.character.deathSaves.fail, 0, 3);
      }
      if (!base.character.damageProfile || typeof base.character.damageProfile !== "object") {
        base.character.damageProfile = { resistances: [], immunities: [], vulnerabilities: [] };
      } else {
        ["resistances", "immunities", "vulnerabilities"].forEach((k) => {
          if (!Array.isArray(base.character.damageProfile[k])) base.character.damageProfile[k] = [];
        });
      }
      if (!("activeWildShape" in base.character)) base.character.activeWildShape = null;
    }

    if (raw.progression && typeof raw.progression === "object") {
      Object.assign(base.progression, raw.progression);
      if (!Array.isArray(base.progression.levelHistory)) base.progression.levelHistory = [];
      if (!Array.isArray(base.progression.asiSpentSlots)) base.progression.asiSpentSlots = [];
      if (!base.progression.draftChoices || typeof base.progression.draftChoices !== "object") base.progression.draftChoices = {};
    }

    if (raw.bloom && typeof raw.bloom === "object") {
      Object.assign(base.bloom, raw.bloom);
      delete base.bloom.discoveredArtisanIds;
      if (!base.bloom.seenBadges || typeof base.bloom.seenBadges !== "object") base.bloom.seenBadges = {};
      if (!Array.isArray(base.bloom.unlockedFeatures)) base.bloom.unlockedFeatures = [];
      base.bloom.unlockedFeatures = base.bloom.unlockedFeatures.filter((fid) => fid !== "arena_meditacao" && !String(fid).startsWith("artisan_"));
      if (!Array.isArray(base.bloom.unlockedCodexChapters) || !base.bloom.unlockedCodexChapters.length) {
        base.bloom.unlockedCodexChapters = DEFAULT_CODEX_CHAPTERS.slice();
      }
      if (!Array.isArray(base.bloom.awakeningHistory)) base.bloom.awakeningHistory = [];
      if (!Array.isArray(base.bloom.pendingUnlockModals)) base.bloom.pendingUnlockModals = [];
      base.bloom.pendingUnlockModals = base.bloom.pendingUnlockModals.filter((m) => m && m.id !== "arena_meditacao" && !String(m.id || "").startsWith("artisan_"));
    }

    if (raw.favorites && typeof raw.favorites === "object") {
      base.favorites = Object.assign(createDefaultFavorites(), raw.favorites);
      ["monsters", "spells", "items", "rules", "traps"].forEach((k) => {
        if (!Array.isArray(base.favorites[k])) base.favorites[k] = [];
      });
    }

    if (raw.spells && typeof raw.spells === "object") {
      Object.assign(base.spells, raw.spells);
      if (!base.spells.byClass || typeof base.spells.byClass !== "object") base.spells.byClass = {};
      if (!Array.isArray(base.spells.slotsUsed) || base.spells.slotsUsed.length !== 9) {
        base.spells.slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
      }
    }

    if (raw.inventory && typeof raw.inventory === "object") {
      Object.assign(base.inventory, raw.inventory);
      base.inventory.currencies = Object.assign({ pc: 0, pp: 0, pe: 0, po: 0, pl: 0 }, raw.inventory.currencies || {});
      base.inventory.orbs = normalizeOrbsMap(raw.inventory.orbs);
      base.inventory.loadout = Object.assign({ mainHandId: null, offHandId: null, reserveId: null, armorId: null, shieldId: null, focusId: null }, raw.inventory.loadout || {});
      base.inventory.herbs = Object.assign({ verde: 0, azul: 0, vermelho: 0, amarelo: 0, branco: 0, preto: 0, marrom: 0 }, raw.inventory.herbs || {});
      base.inventory.supplies = Object.assign({ rations: 5, water: 2, torches: 5 }, raw.inventory.supplies || {});
      if (!Array.isArray(base.inventory.containers) || !base.inventory.containers.length) base.inventory.containers = createDefaultContainers();
      if (!Array.isArray(base.inventory.items)) base.inventory.items = [];
      if (!Array.isArray(base.inventory.attunedIds)) base.inventory.attunedIds = [];
      if (!Array.isArray(base.inventory.droppedPackIds)) base.inventory.droppedPackIds = [];

      // Remove validade de perecíveis legada dos itens
      base.inventory.items = base.inventory.items
        .filter((it) => it && typeof it === "object")
        .map((it) => {
          if ("expiresAtTotalHours" in it) delete it.expiresAtTotalHours;
          if ("perishableHours" in it) delete it.perishableHours;
          return it;
        });

      // Higieniza referências órfãs em loadout, sintonização e recipientes largados
      const validItemIds = new Set(base.inventory.items.map((it) => it.id).filter(Boolean));
      const validContIds = new Set(base.inventory.containers.map((c) => c && c.id).filter(Boolean));

      Object.keys(base.inventory.loadout).forEach((slot) => {
        const id = base.inventory.loadout[slot];
        if (id && !validItemIds.has(id)) base.inventory.loadout[slot] = null;
      });
      base.inventory.attunedIds = Array.from(new Set(base.inventory.attunedIds.filter((id) => validItemIds.has(id))));
      base.inventory.droppedPackIds = Array.from(new Set(base.inventory.droppedPackIds.filter((cid) => validContIds.has(cid))));

      if (!validContIds.has(base.inventory.activeContainerId)) {
        base.inventory.activeContainerId = base.inventory.containers[0] ? base.inventory.containers[0].id : "cont_mochila";
      }
    }

    if (raw.relics && typeof raw.relics === "object") {
      Object.assign(base.relics, raw.relics);
      if (!base.relics.byItemId || typeof base.relics.byItemId !== "object") base.relics.byItemId = {};
      if (!Array.isArray(base.relics.vault)) base.relics.vault = [];
      Object.keys(base.relics.byItemId).forEach((k) => {
        const rec = Object.assign(createDefaultRelicRecord(k), base.relics.byItemId[k] || {});
        if ("oilActiveUntilDay" in rec) delete rec.oilActiveUntilDay;
        if ((rec.grau || 0) > (rec.sealedGrau || 0)) rec.sealedGrau = rec.grau;
        if (rec.trilhaId && !rec.sealedTrilhaId) rec.sealedTrilhaId = rec.trilhaId;
        if (rec.sealedTrilhaId) rec.trilhaSealed = true;
        base.relics.byItemId[k] = rec;
      });
    }

    if (raw.crafting && typeof raw.crafting === "object") {
      Object.assign(base.crafting, raw.crafting);
      base.crafting.knownRecipes = Object.assign(
        { herbalismo: [], pocoes: [], venenos: [], bombas: [], cozinha: [], cervejeiro: [], artifice: [] },
        raw.crafting.knownRecipes || {}
      );
      ["herbalismo", "pocoes", "venenos", "bombas", "cozinha", "cervejeiro", "artifice"].forEach((k) => {
        if (!Array.isArray(base.crafting.knownRecipes[k])) base.crafting.knownRecipes[k] = [];
      });
      if (!Array.isArray(base.crafting.log)) base.crafting.log = [];
    }

    if (Array.isArray(raw.companions)) base.companions = deepClone(raw.companions);
    if (Array.isArray(raw.titles)) base.titles = deepClone(raw.titles);
    if (raw.chronicle && typeof raw.chronicle === "object") Object.assign(base.chronicle, raw.chronicle);
    base.sealedLetters = Array.isArray(raw.sealedLetters) ? deepClone(raw.sealedLetters) : [];

    syncCharacterCompatibility(base);
    unpackPendingPackItems(base);
    return base;
  }

  function normalizeRootState(rawInput) {
    const raw = sanitizePlainObject(rawInput);
    const root = createDefaultRootState();
    if (!raw || typeof raw !== "object") return root;

    const prevVersion = String(raw.version || "4.x");
    const prevSchema = Number(raw.schemaVersion) || 5;
    if (prevVersion !== APP_VERSION || prevSchema < SCHEMA_VERSION) {
      lastMigrationInfo = {
        migrated: true,
        fromVersion: prevVersion,
        fromSchema: prevSchema,
        toVersion: APP_VERSION,
        toSchema: SCHEMA_VERSION,
        at: nowShortBr()
      };
    }

    root.version = APP_VERSION;
    root.schemaVersion = SCHEMA_VERSION;
    const rawPin = String(raw.gmPin || "").trim();
    root.gmPin = (!rawPin || rawPin === "1234") ? DEFAULT_GM_PIN : rawPin;
    root.gmUnlocked = Boolean(raw.gmUnlocked);

    if (raw.uiPrefs && typeof raw.uiPrefs === "object") {
      Object.keys(DEFAULT_UI_PREFS).forEach((k) => {
        if (k in raw.uiPrefs) root.uiPrefs[k] = raw.uiPrefs[k];
      });
    }

    if (raw.campaign && typeof raw.campaign === "object") {
      root.campaign = Object.assign(createDefaultCampaign(), raw.campaign);

      // Limpa campos de campanha descontinuados na v7.2 (Schema 9)
      delete root.campaign.artisans;
      delete root.campaign.workshopOrders;
      delete root.campaign.craftingOrders;
      delete root.campaign.workshopLog;
      delete root.campaign.partyRoster;

      // Preserva dia e minutos acumulados do Relógio Vivo (padrão Dia 1, 08:00 = 480 min)
      const rawDay = Math.max(1, parseInt(raw.campaign.time && raw.campaign.time.day, 10) || 1);
      const rawTotalMin = raw.campaign.time && Number.isFinite(Number(raw.campaign.time.totalMinutes))
        ? Math.max(0, Math.floor(Number(raw.campaign.time.totalMinutes)))
        : ((rawDay - 1) * 1440 + 480);
      const derivedDay = Math.floor(rawTotalMin / 1440) + 1;
      root.campaign.time = {
        day: Math.max(1, derivedDay),
        totalMinutes: rawTotalMin
      };

      root.campaign.rules = Object.assign({}, DEFAULT_CAMPAIGN_RULES, raw.campaign.rules || {});
      delete root.campaign.rules.workshopDiscoveryMode;

      if (!raw.campaign.v6DefaultCombatRulesApplied) {
        root.campaign.rules.optCriticosBrutais = true;
        root.campaign.rules.optCondicoesHumanoides = true;
        root.campaign.v6DefaultCombatRulesApplied = true;
      }

      [
        "restHistory", "customTitles", "customCreatures", "savedStores", "savedDungeons",
        "savedEncounters", "savedNpcs", "savedSettlements", "savedTraps",
        "savedFactions", "savedQuests", "lootHistory", "sessionNotes", "sealedLetters", "audioPresets"
      ].forEach((k) => {
        if (!Array.isArray(root.campaign[k])) root.campaign[k] = [];
      });

      root.campaign.homebrew = Object.assign(createDefaultHomebrew(), root.campaign.homebrew || {});
      ["items", "relics", "spells", "feats", "subclasses", "recipes", "titles"].forEach((k) => {
        if (!Array.isArray(root.campaign.homebrew[k])) root.campaign.homebrew[k] = [];
      });

      root.campaign.travelState = {
        terrain: String((raw.campaign.travelState && raw.campaign.travelState.terrain) || "estrada"),
        pace: String((raw.campaign.travelState && raw.campaign.travelState.pace) || "normal")
      };

      root.campaign.combatTracker = Object.assign(createDefaultCombatTracker(), root.campaign.combatTracker || {});
      if (!Array.isArray(root.campaign.combatTracker.combatants)) root.campaign.combatTracker.combatants = [];
      if (!Array.isArray(root.campaign.combatTracker.log)) root.campaign.combatTracker.log = [];
    }

    root.profiles = Array.isArray(raw.profiles) ? raw.profiles.map(normalizeProfile) : [];
    root.snapshots = Array.isArray(raw.snapshots) ? raw.snapshots.slice(0, MAX_SNAPSHOTS) : [];
    root.activeProfileId = (raw.activeProfileId && root.profiles.some((p) => p.id === raw.activeProfileId))
      ? raw.activeProfileId
      : (root.profiles.length ? root.profiles[0].id : null);

    return root;
  }

  /* --------------------------------------------------------------------------
     6. PERSISTÊNCIA (INDEXEDDB + LOCALSTORAGE), AUTO-BACKUPS (3) & DIAGNÓSTICO
     -------------------------------------------------------------------------- */
  function openIdb(name) {
    return new Promise((resolve) => {
      if (!global.indexedDB) { resolve(null); return; }
      try {
        const req = global.indexedDB.open(name || DB_NAME, DB_VERSION);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = (ev) => resolve(ev.target.result);
        req.onerror = () => resolve(null);
      } catch (_) { resolve(null); }
    });
  }

  function idbRead(db, key) {
    return new Promise((resolve) => {
      if (!db) { resolve(null); return; }
      try {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(key || IDB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (_) { resolve(null); }
    });
  }

  function idbWrite(db, data) {
    return new Promise((resolve) => {
      if (!db) { resolve(false); return; }
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(data, IDB_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) { resolve(false); }
    });
  }

  function lsRead(key) {
    try {
      const txt = global.localStorage.getItem(key || LS_KEY);
      return txt ? JSON.parse(txt) : null;
    } catch (_) { return null; }
  }

  function lsWrite(data) {
    try {
      global.localStorage.setItem(LS_KEY, JSON.stringify(data));
      return true;
    } catch (err) {
      console.warn("[STORE] Falha ao espelhar em localStorage (cota ou modo privado):", err && err.name);
      return false;
    }
  }

  function readAutoBackupsRaw() {
    try {
      const txt = global.localStorage.getItem(AUTO_BACKUPS_LS_KEY);
      const parsed = txt ? JSON.parse(txt) : [];
      return Array.isArray(parsed) ? parsed.slice(0, MAX_AUTO_BACKUPS) : [];
    } catch (_) {
      return [];
    }
  }

  function writeAutoBackupsRaw(list) {
    const trimmed = Array.isArray(list) ? list.slice(0, MAX_AUTO_BACKUPS) : [];
    while (trimmed.length >= 0) {
      try {
        global.localStorage.setItem(AUTO_BACKUPS_LS_KEY, JSON.stringify(trimmed));
        return true;
      } catch (_) {
        if (trimmed.length <= 1) return false;
        trimmed.pop();
      }
    }
    return false;
  }

  function getAutoBackups() {
    return readAutoBackupsRaw().map((entry) => ({
      id: entry.id,
      reason: entry.reason || "Auto-backup pré-importação",
      createdAt: entry.createdAt || "",
      version: entry.version || APP_VERSION,
      profileCount: Number(entry.profileCount) || 0,
      sizeBytes: Number(entry.sizeBytes) || 0
    }));
  }

  function createAutoBackup(reason) {
    const st = ensureState();
    if (!st) return null;
    const compactPayload = deepClone(st);
    compactPayload.snapshots = [];
    const serialized = JSON.stringify(compactPayload);

    const record = {
      id: genId("autobkp"),
      reason: String(reason || "Antes de importar backup (.json)"),
      createdAt: nowShortBr(),
      version: st.version || APP_VERSION,
      profileCount: Array.isArray(st.profiles) ? st.profiles.length : 0,
      sizeBytes: estimateStringBytes(serialized),
      data: compactPayload
    };

    const list = readAutoBackupsRaw();
    list.unshift(record);
    const savedOk = writeAutoBackupsRaw(list.slice(0, MAX_AUTO_BACKUPS));
    if (savedOk) emit("autobackups:changed", { count: Math.min(list.length, MAX_AUTO_BACKUPS) });
    return savedOk ? record : null;
  }

  function restoreAutoBackup(autoId) {
    const list = readAutoBackupsRaw();
    const target = list.find((b) => b && b.id === autoId);
    if (!target || !target.data) return { ok: false, reason: "Auto-backup não encontrado." };

    const currentSnapshots = (state && Array.isArray(state.snapshots)) ? deepClone(state.snapshots) : [];
    state = normalizeRootState(target.data);
    if (!state.snapshots.length && currentSnapshots.length) {
      state.snapshots = currentSnapshots.slice(0, MAX_SNAPSHOTS);
    }
    persistNow();
    emit("store:restored", { autoBackupId: autoId });
    emit("profile:switched", { profile: getActiveProfile() });
    notifyVitalsRecalc(getActiveProfile(), "autobackup:restored");
    return { ok: true, profileCount: state.profiles.length };
  }

  function deleteAutoBackup(autoId) {
    const list = readAutoBackupsRaw().filter((b) => b && b.id !== autoId);
    writeAutoBackupsRaw(list);
    emit("autobackups:changed", { count: list.length });
    return true;
  }

  function clearAutoBackups() {
    try { global.localStorage.removeItem(AUTO_BACKUPS_LS_KEY); } catch (_) {}
    emit("autobackups:changed", { count: 0 });
    return true;
  }

  function getStorageDiagnostics() {
    const st = ensureState();
    const camp = st.campaign || {};
    let totalLsBytes = 0;
    let mainStateBytes = 0;
    let autoBackupsBytes = 0;
    let totalKeys = 0;

    try {
      const ls = global.localStorage;
      totalKeys = ls.length;
      for (let i = 0; i < ls.length; i++) {
        const k = ls.key(i);
        const v = ls.getItem(k) || "";
        const bytes = estimateStringBytes(k) + estimateStringBytes(v);
        totalLsBytes += bytes;
        if (k === LS_KEY) mainStateBytes = bytes;
        if (k === AUTO_BACKUPS_LS_KEY) autoBackupsBytes = bytes;
      }
    } catch (_) {}

    const usedPct = clamp(Math.round((totalLsBytes / LS_QUOTA_ESTIMATE_BYTES) * 100), 0, 100);
    const autoList = readAutoBackupsRaw();

    return {
      appVersion: APP_VERSION,
      displayVersion: APP_DISPLAY_VERSION,
      buildTag: APP_BUILD_TAG,
      schemaVersion: SCHEMA_VERSION,
      storageBackend,
      indexedDbAvailable: Boolean(global.indexedDB),
      serviceWorkerSupported: Boolean(global.navigator && "serviceWorker" in global.navigator),
      online: Boolean(global.navigator ? global.navigator.onLine : true),
      profileCount: Array.isArray(st.profiles) ? st.profiles.length : 0,
      snapshotCount: Array.isArray(st.snapshots) ? st.snapshots.length : 0,
      autoBackupCount: autoList.length,
      maxAutoBackups: MAX_AUTO_BACKUPS,
      homebrewItemCount: (camp.homebrew && Array.isArray(camp.homebrew.items)) ? camp.homebrew.items.length : 0,
      savedEncounterCount: Array.isArray(camp.savedEncounters) ? camp.savedEncounters.length : 0,
      savedNpcCount: Array.isArray(camp.savedNpcs) ? camp.savedNpcs.length : 0,
      savedSettlementCount: Array.isArray(camp.savedSettlements) ? camp.savedSettlements.length : 0,
      savedTrapCount: Array.isArray(camp.savedTraps) ? camp.savedTraps.length : 0,
      sessionNoteCount: Array.isArray(camp.sessionNotes) ? camp.sessionNotes.length : 0,
      totalLsKeys: totalKeys,
      mainStateBytes,
      autoBackupsBytes,
      totalLocalStorageBytes: totalLsBytes,
      quotaEstimateBytes: LS_QUOTA_ESTIMATE_BYTES,
      usedPct,
      lastMigration: deepClone(lastMigrationInfo)
    };
  }

  function init() {
    if (isReady && state) return Promise.resolve(state);
    if (initPromise) return initPromise;

    const quickLs = lsRead(LS_KEY) || lsRead(LEGACY_LS_KEY);
    if (quickLs && !state) state = normalizeRootState(quickLs);

    initPromise = (async () => {
      dbInstance = await openIdb(DB_NAME);
      let loaded = null;

      if (dbInstance) {
        storageBackend = "IndexedDB";
        loaded = await idbRead(dbInstance, IDB_KEY);
      }
      if (!loaded) loaded = lsRead(LS_KEY);

      if (!loaded) {
        const legacyDb = await openIdb(LEGACY_DB_NAME);
        if (legacyDb) loaded = await idbRead(legacyDb, LEGACY_IDB_KEY);
        if (!loaded) loaded = lsRead(LEGACY_LS_KEY);
      }

      state = normalizeRootState(loaded || state);
      isReady = true;

      persistNow();
      emit("store:ready", {
        backend: storageBackend,
        profileCount: state.profiles.length,
        version: APP_VERSION,
        schemaVersion: SCHEMA_VERSION,
        migrated: Boolean(lastMigrationInfo && lastMigrationInfo.migrated)
      });
      return state;
    })();

    return initPromise;
  }

  function persistNow() {
    if (!state) return;
    lsWrite(state);
    if (dbInstance) idbWrite(dbInstance, state);
  }

  function save(reason) {
    if (!state) state = createDefaultRootState();
    const active = getActiveProfile();
    if (active) {
      syncCharacterCompatibility(active);
      unpackPendingPackItems(active);
      active.updatedAt = nowShortBr();
    }

    if (saveTimer) global.clearTimeout(saveTimer);
    saveTimer = global.setTimeout(() => persistNow(), 50);

    emit("store:saved", { reason: reason || "save", activeProfileId: state.activeProfileId });
    return true;
  }

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     7. ACESSORES PRINCIPAIS: CAMPANHA, UI PREFS, PERFIS & MODO MESTRE
     -------------------------------------------------------------------------- */
  function ensureState() {
    if (!state) {
      const quick = lsRead(LS_KEY) || lsRead(LEGACY_LS_KEY);
      state = normalizeRootState(quick);
    }
    return state;
  }

  function getState()          { return ensureState(); }
  function getCampaign()       { return ensureState().campaign; }
  function getUiPrefs()        { return ensureState().uiPrefs; }
  function getStorageBackend() { return storageBackend; }
  function getProfiles()       { return ensureState().profiles; }

  function setUiPref(key, val) {
    if (!key || FORBIDDEN_KEYS.has(key)) return getUiPrefs();
    const prefs = getUiPrefs();
    prefs[key] = val;
    save(`ui:pref:${key}`);
    emit("ui:prefs-changed", { key, val, prefs });
    return prefs;
  }

  function getProfileById(id) {
    if (!id) return null;
    return getProfiles().find((p) => p && p.id === id) || null;
  }

  function getActiveProfile() {
    const st = ensureState();
    if (!st.activeProfileId) return null;
    return getProfileById(st.activeProfileId);
  }

  function canCreateProfile() {
    const st = ensureState();
    const count = Array.isArray(st.profiles) ? st.profiles.length : 0;
    const cloudGm = Boolean(
      global.LIVRO_ALMA_CLOUD_BRIDGE &&
      typeof global.LIVRO_ALMA_CLOUD_BRIDGE.isCloudGm === "function" &&
      global.LIVRO_ALMA_CLOUD_BRIDGE.isCloudGm()
    );
    const unlimited = isGmUnlocked() || cloudGm;
    if (unlimited || count < MAX_PLAYER_PROFILES) {
      return { ok: true, count, limit: MAX_PLAYER_PROFILES, unlimited };
    }
    return {
      ok: false,
      count,
      limit: MAX_PLAYER_PROFILES,
      unlimited: false,
      reason: `Limite de ${MAX_PLAYER_PROFILES} personagens por conta atingido. Exclua um perfil para criar outro.`
    };
  }

  function createProfile(opts) {
    const st = ensureState();
    const bypass = Boolean(opts && opts.bypassLimit);
    if (!bypass) {
      const gate = canCreateProfile();
      if (!gate.ok) {
        emit("profile:limit-reached", gate);
        return null;
      }
    }
    const prof = createProfileObject(opts);
    st.profiles.push(prof);
    st.activeProfileId = prof.id;
    recordAwakening(prof, {
      icon: "📖",
      kind: "birth",
      title: "Nascimento do Livro da Alma",
      desc: `${prof.character.name} iniciou sua jornada no Patamar I (Caderno de Viajante).`
    }, { silent: true });
    save("profile:created");
    emit("profile:created", { profile: prof });
    emit("profile:switched", { profile: prof });
    notifyVitalsRecalc(prof, "profile:created");
    return prof;
  }

  function switchProfile(profileId) {
    const st = ensureState();
    if (profileId === null) {
      st.activeProfileId = null;
      save("profile:zero");
      emit("profile:switched", { profile: null });
      return null;
    }
    const target = getProfileById(profileId);
    if (!target) return null;
    st.activeProfileId = target.id;
    save("profile:switched");
    emit("profile:switched", { profile: target });
    notifyVitalsRecalc(target, "profile:switched");
    return target;
  }

  function duplicateProfile(profileId) {
    const gate = canCreateProfile();
    if (!gate.ok) {
      emit("profile:limit-reached", gate);
      return null;
    }
    const src = getProfileById(profileId) || getActiveProfile();
    if (!src) return null;
    const copy = normalizeProfile(deepClone(src));
    copy.id = genId("prof");
    copy.createdAt = nowShortBr();
    copy.character.name = `${src.character.name} (Cópia)`;
    ensureState().profiles.push(copy);
    ensureState().activeProfileId = copy.id;
    save("profile:duplicated");
    emit("profile:created", { profile: copy });
    emit("profile:switched", { profile: copy });
    return copy;
  }

  function deleteProfile(profileId) {
    const st = ensureState();
    const before = st.profiles.length;
    st.profiles = st.profiles.filter((p) => p && p.id !== profileId);
    if (st.profiles.length === before) return false;
    if (st.activeProfileId === profileId) {
      st.activeProfileId = st.profiles.length ? st.profiles[0].id : null;
    }
    save("profile:deleted");
    emit("profile:deleted", { profileId });
    emit("profile:switched", { profile: getActiveProfile() });
    return true;
  }

  function isGmUnlocked() {
    return Boolean(ensureState().gmUnlocked);
  }

  function unlockGm(pinAttempt) {
    const st = ensureState();
    if (String(pinAttempt || "").trim() === String(st.gmPin || DEFAULT_GM_PIN)) {
      st.gmUnlocked = true;
      save("gm:unlocked");
      emit("gm:changed", { unlocked: true });
      return { ok: true };
    }
    return { ok: false, reason: "PIN incorreto." };
  }

  function lockGm() {
    const st = ensureState();
    st.gmUnlocked = false;
    save("gm:locked");
    emit("gm:changed", { unlocked: false });
    return true;
  }

  function changeGmPin(oldPin, newPin) {
    const st = ensureState();
    if (String(oldPin || "").trim() !== String(st.gmPin || DEFAULT_GM_PIN)) {
      return { ok: false, reason: "PIN atual incorreto." };
    }
    const clean = String(newPin || "").trim();
    if (clean.length < 3 || clean.length > 16) {
      return { ok: false, reason: "O novo PIN deve ter entre 3 e 16 caracteres." };
    }
    st.gmPin = clean;
    save("gm:pin-changed");
    return { ok: true };
  }

  function setGmPin(newPin) {
    if (!isGmUnlocked()) return { ok: false, reason: "Desbloqueie o Modo Mestre antes." };
    const clean = String(newPin || "").trim();
    if (clean.length < 3 || clean.length > 16) return { ok: false, reason: "Use entre 3 e 16 caracteres." };
    ensureState().gmPin = clean;
    save("gm:pin-set");
    return { ok: true };
  }

  function isRuleEnabled(ruleKey) {
    const rules = getCampaign().rules || DEFAULT_CAMPAIGN_RULES;
    if (ruleKey in rules && rules[ruleKey] !== undefined && rules[ruleKey] !== null) {
      return Boolean(rules[ruleKey]);
    }
    return Boolean(DEFAULT_CAMPAIGN_RULES[ruleKey]);
  }

  function getCampaignRule(ruleKey) {
    const rules = getCampaign().rules || DEFAULT_CAMPAIGN_RULES;
    return (ruleKey in rules && rules[ruleKey] !== undefined && rules[ruleKey] !== null)
      ? rules[ruleKey]
      : DEFAULT_CAMPAIGN_RULES[ruleKey];
  }

  function setCampaignRule(ruleKey, val) {
    if (!ruleKey || FORBIDDEN_KEYS.has(ruleKey)) return null;
    const camp = getCampaign();
    if (!camp.rules) camp.rules = Object.assign({}, DEFAULT_CAMPAIGN_RULES);
    camp.rules[ruleKey] = typeof DEFAULT_CAMPAIGN_RULES[ruleKey] === "boolean" ? Boolean(val) : val;
    camp.v6DefaultCombatRulesApplied = true;
    save(`rule:${ruleKey}`);
    emit("campaign:rule-changed", { key: ruleKey, value: camp.rules[ruleKey] });
    notifyVitalsRecalc(getActiveProfile(), `rule:${ruleKey}`);
    return camp.rules[ruleKey];
  }

  function getRestHistory() {
    const camp = getCampaign();
    if (!Array.isArray(camp.restHistory)) camp.restHistory = [];
    return camp.restHistory;
  }

  function recordRestHistory(entry) {
    const camp = getCampaign();
    if (!Array.isArray(camp.restHistory)) camp.restHistory = [];
    const rec = Object.assign({
      id: genId("rest"),
      kind: "short",
      profileId: getActiveProfile() ? getActiveProfile().id : null,
      profileName: getActiveProfile() && getActiveProfile().character ? getActiveProfile().character.name : "",
      day: (camp.time && camp.time.day) || 1,
      at: nowShortBr(),
      summary: ""
    }, deepClone(entry || {}));
    camp.restHistory.unshift(rec);
    if (camp.restHistory.length > MAX_REST_HISTORY) camp.restHistory.length = MAX_REST_HISTORY;
    save(`rest:${rec.kind}`);
    emit("rest:recorded", { entry: rec });
    return rec;
  }

  /* --------------------------------------------------------------------------
     8. MOTOR DE EVOLUÇÃO, MARCOS DINÂMICOS & RITUAL DE ASCENSÃO
     -------------------------------------------------------------------------- */
  function getClassAsiLevels(classId) {
    const cid = norm(classId);
    const clsApi = getClassesApi();
    const def = clsApi && typeof clsApi.getClassById === "function" ? clsApi.getClassById(cid) : null;
    if (def && Array.isArray(def.asiLevels) && def.asiLevels.length) {
      return def.asiLevels.map((n) => Number(n)).filter((n) => Number.isFinite(n));
    }
    if (def && Array.isArray(def.progression)) {
      const fromProg = def.progression
        .filter((p) => p && p.isAsiMilestone)
        .map((p) => Number(p.lvl))
        .filter((n) => Number.isFinite(n));
      if (fromProg.length) return fromProg;
    }
    return (CLASS_ASI_LEVELS[cid] || DEFAULT_ASI_LEVELS).slice();
  }

  function getProfileTotalLevel(profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character || !Array.isArray(p.character.classes)) return 1;
    const sum = p.character.classes.reduce((acc, c) => acc + (parseInt(c && c.level, 10) || 0), 0);
    return clamp(sum || 1, 1, 20);
  }

  function getBP(levelOrProfile) {
    const lvl = typeof levelOrProfile === "number"
      ? clamp(levelOrProfile, 1, 20)
      : getProfileTotalLevel(levelOrProfile);
    return Math.ceil(lvl / 4) + 1;
  }

  function getBookTier(levelOrProfile) {
    const lvl = typeof levelOrProfile === "number"
      ? clamp(levelOrProfile, 1, 20)
      : getProfileTotalLevel(levelOrProfile);
    return BOOK_TIERS.find((t) => lvl >= t.minLvl && lvl <= t.maxLvl) || BOOK_TIERS[0];
  }

  function getCelebrationQuote(classId, newLevel, subclassName) {
    const clsKey = norm(classId);
    const classLine = CLASS_ASCENSION_QUOTES[clsKey] || "Sua alma pulsa com vigor renovado e o Livro registra um novo capítulo de poder.";
    const milestoneLine = MILESTONE_QUOTES[newLevel] || "";
    const subLine = (newLevel === 3 && subclassName) ? ` Caminho selado: ${subclassName}.` : "";
    return {
      classLine,
      milestoneLine,
      isMilestone: Boolean(milestoneLine),
      fullText: milestoneLine ? `${milestoneLine} ${classLine}${subLine}` : `${classLine}${subLine}`
    };
  }

  function getXpProgress(profile) {
    const p = profile || getActiveProfile();
    const lvl = getProfileTotalLevel(p);
    const currentXp = Math.max(0, Number(p && p.character && p.character.xp) || 0);
    const curFloor = XP_THRESHOLDS[lvl - 1] || 0;
    const nextNeed = lvl < 20 ? XP_THRESHOLDS[lvl] : XP_THRESHOLDS[19];

    let eligibleLevelByXp = 1;
    for (let i = 0; i < XP_THRESHOLDS.length; i++) {
      if (currentXp >= XP_THRESHOLDS[i]) eligibleLevelByXp = i + 1;
    }

    const milestoneLevel = clamp(
      Number(p && p.progression && p.progression.milestoneLevel) || lvl,
      lvl,
      20
    );
    const targetLevel = Math.min(20, Math.max(lvl, eligibleLevelByXp, milestoneLevel));
    const pendingLevels = Math.max(0, targetLevel - lvl);
    const span = Math.max(1, nextNeed - curFloor);
    const pct = lvl >= 20 ? 100 : clamp(Math.round(((currentXp - curFloor) / span) * 100), 0, 100);

    return {
      level: lvl, xp: currentXp, currentXp, curFloor, xpCurrentFloor: curFloor,
      nextNeed, xpNextThreshold: nextNeed, xpRemaining: Math.max(0, nextNeed - currentXp),
      pct, eligibleLevelByXp, milestoneLevel, milestoneLevels: Math.max(0, milestoneLevel - lvl),
      targetLevel, pendingLevels, nextLevel: Math.min(20, lvl + 1), canLevelUp: lvl < 20 && pendingLevels > 0
    };
  }

  function addXp(amount, reason, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character) return { ok: false, reason: "Nenhum perfil ativo." };
    const delta = parseInt(amount, 10) || 0;
    const before = getXpProgress(p);
    p.character.xp = Math.max(0, (Number(p.character.xp) || 0) + delta);
    const progress = getXpProgress(p);

    if (delta !== 0 && p.chronicle && Array.isArray(p.chronicle.timeline)) {
      const day = (getCampaign().time && getCampaign().time.day) || 1;
      p.chronicle.timeline.unshift({
        id: genId("ev"), day, dateBr: nowShortBr(), kind: "xp",
        title: `${delta > 0 ? "+" : ""}${delta} XP`, text: String(reason || "Experiência registrada.")
      });
    }

    save("xp:changed");
    emit("xp:changed", { profileId: p.id, delta, progress });

    if (progress.canLevelUp && progress.targetLevel > before.level) {
      markBadgeUnseen(p, "ascension");
      emit("ascension:ready", {
        profileId: p.id, profile: p, currentLevel: progress.level, nextLevel: progress.nextLevel,
        pendingLevels: progress.pendingLevels, source: "xp", reason: reason || "XP acumulado"
      });
    }
    return { ok: true, progress };
  }

  function grantMilestoneLevel(levelsToAdd, reason, profile) {
    const p = profile || getActiveProfile();
    if (!p) return { ok: false, reason: "Nenhum perfil ativo." };
    if (!p.progression) p.progression = createDefaultProgression();

    const add = Math.max(1, parseInt(levelsToAdd, 10) || 1);
    const curProg = getXpProgress(p);
    const newTarget = clamp(curProg.targetLevel + add, curProg.level + 1, 20);
    p.progression.milestoneLevel = Math.max(Number(p.progression.milestoneLevel) || curProg.level, newTarget);

    const progress = getXpProgress(p);
    markBadgeUnseen(p, "ascension");
    save("milestone:granted");
    emit("xp:changed", { profileId: p.id, delta: 0, progress });
    emit("ascension:ready", {
      profileId: p.id, profile: p, currentLevel: progress.level, nextLevel: progress.nextLevel,
      pendingLevels: progress.pendingLevels, source: "milestone", reason: String(reason || "Marco concedido pelo Mestre")
    });
    return { ok: true, progress };
  }

  function rollLevelUpHp(hitDie, conMod, opts) {
    const o = opts || {};
    const die = Math.max(4, parseInt(hitDie, 10) || 8);
    const mod = Number(conMod) || 0;
    const extraFlat = (o.isDwarf ? 1 : 0) + (o.hasTough ? 2 : 0);

    if (o.method === "manual") {
      const manualVal = clamp(parseInt(o.manualRoll, 10) || 1, 1, die);
      const gained = Math.max(1, manualVal + mod) + extraFlat;
      return { method: "manual", hitDie: die, rawFirst: manualVal, finalRoll: manualVal, rerolledOne: false, conMod: mod, extraFlat, gained };
    }

    if (o.method === "roll") {
      const first = rollDie(die);
      let finalRoll = first;
      let rerolledOne = false;
      if (first === 1) { finalRoll = rollDie(die); rerolledOne = true; }
      const gained = Math.max(1, finalRoll + mod) + extraFlat;
      return { method: "roll", hitDie: die, rawFirst: first, finalRoll, rerolledOne, conMod: mod, extraFlat, gained };
    }

    const avg = Math.floor(die / 2) + 1;
    const gained = Math.max(1, avg + mod) + extraFlat;
    return { method: "average", hitDie: die, rawFirst: avg, finalRoll: avg, rerolledOne: false, conMod: mod, extraFlat, gained };
  }

  function getAscensionBudget(profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character) return { earned: 0, spent: 0, remaining: 0, available: 0, breakdown: [], spentList: [] };

    let earned = 0;
    const breakdown = [];
    (p.character.classes || []).forEach((ce) => {
      if (!ce) return;
      const cid = norm(ce.classId);
      const lvl = parseInt(ce.level, 10) || 0;
      const gates = getClassAsiLevels(cid);
      const reached = gates.filter((g) => lvl >= g);
      if (reached.length) { earned += reached.length; breakdown.push({ classId: cid, levels: reached }); }
    });

    const spentList = (p.progression && Array.isArray(p.progression.asiSpentSlots)) ? p.progression.asiSpentSlots : [];
    let spent = spentList.length;
    if (spent === 0) {
      const legacyAsiHist = Array.isArray(p.character.asiHistory) ? p.character.asiHistory.length : 0;
      const pts = p.character.asiBonuses
        ? ATTRS.reduce((s, k) => s + Math.max(0, Number(p.character.asiBonuses[k]) || 0), 0)
        : 0;
      spent = Math.max(legacyAsiHist, Math.ceil(pts / 2));
    }

    const remaining = Math.max(0, earned - spent);
    return { earned, spent, remaining, available: remaining, breakdown, spentList };
  }

  function getRelicAwakeningBudget(profile) {
    const p = profile || getActiveProfile();
    if (!p) return { purchasedCredits: 0, usedGraus: 0, reservedAvailable: 0, ascensionRemaining: 0, totalAvailable: 0 };
    const spentList = (p.progression && Array.isArray(p.progression.asiSpentSlots)) ? p.progression.asiSpentSlots : [];
    const purchasedCredits = spentList.filter((s) => s && s.kind === "relic").length;
    const byItem = (p.relics && p.relics.byItemId) || {};
    const usedGraus = Object.keys(byItem).reduce((sum, id) => {
      const rec = byItem[id];
      return sum + Math.max(0, Number(rec && (rec.sealedGrau || rec.grau)) || 0);
    }, 0);
    const reservedAvailable = Math.max(0, purchasedCredits - usedGraus);
    const ascensionRemaining = getAscensionBudget(p).remaining;
    return { purchasedCredits, usedGraus, reservedAvailable, ascensionRemaining, totalAvailable: reservedAvailable + ascensionRemaining };
  }

  function setDraftChoice(key, value, profile) {
    const p = profile || getActiveProfile();
    if (!p || !key || FORBIDDEN_KEYS.has(key)) return false;
    if (!p.progression) p.progression = createDefaultProgression();
    if (!p.progression.draftChoices) p.progression.draftChoices = {};
    if (value === null || value === undefined) delete p.progression.draftChoices[key];
    else p.progression.draftChoices[key] = deepClone(value);
    save(`draft:${key}`);
    emit("draft:changed", { profileId: p.id, key, value });
    return true;
  }

  function getDraftChoices(profile) {
    const p = profile || getActiveProfile();
    return (p && p.progression && p.progression.draftChoices) ? p.progression.draftChoices : {};
  }

  function spendAscensionSlot(slotSpec, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character || !slotSpec) return { ok: false, reason: "Dados inválidos." };

    const budget = getAscensionBudget(p);
    if (budget.remaining <= 0 && !isGmUnlocked()) {
      return { ok: false, reason: "Nenhum ponto de Evolução (ASI / Talento / Relíquia) disponível neste nível." };
    }

    if (!p.progression) p.progression = createDefaultProgression();
    if (!Array.isArray(p.progression.asiSpentSlots)) p.progression.asiSpentSlots = [];

    const kind = slotSpec.kind;
    const slotId = genId("asi");
    const curLvl = getProfileTotalLevel(p);

    if (kind === "asi") {
      const adds = slotSpec.attrs || {};
      const totalPts = ATTRS.reduce((s, k) => s + Math.max(0, parseInt(adds[k], 10) || 0), 0);
      if (totalPts !== 2) return { ok: false, reason: "Um Incremento de Atributo deve distribuir exatamente +2 pontos." };
      const prereq = getPrereq();
      const eff = prereq ? prereq.getEffectiveAttributes(p) : { finals: p.character.baseAttrs };
      for (let i = 0; i < ATTRS.length; i++) {
        const k = ATTRS[i];
        const add = parseInt(adds[k], 10) || 0;
        if (add > 0 && (eff.finals[k] || 10) + add > 20) {
          return { ok: false, reason: `${k} não pode ultrapassar 20 por Incremento de Atributo comum.` };
        }
      }
      if (!p.character.asiBonuses) p.character.asiBonuses = { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
      ATTRS.forEach((k) => { p.character.asiBonuses[k] = (Number(p.character.asiBonuses[k]) || 0) + (parseInt(adds[k], 10) || 0); });
      if (!Array.isArray(p.character.asiHistory)) p.character.asiHistory = [];
      p.character.asiHistory.push({ id: slotId, level: curLvl, changes: deepClone(adds), at: nowShortBr() });
    } else if (kind === "feat") {
      if (!slotSpec.feat || !slotSpec.feat.id) return { ok: false, reason: "Selecione um talento válido." };
      const ft = slotSpec.feat;
      const chosenAttr = slotSpec.asiAttr && ATTRS.includes(slotSpec.asiAttr) ? slotSpec.asiAttr : null;
      if (chosenAttr) {
        const cap = Number(ft.asiCap) || (ft.category === "epica" ? 30 : 20);
        const prereq = getPrereq();
        const eff = prereq ? prereq.getEffectiveAttributes(p) : { finals: p.character.baseAttrs };
        if ((eff.finals[chosenAttr] || 10) < cap) {
          if (!p.character.asiBonuses) p.character.asiBonuses = { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
          p.character.asiBonuses[chosenAttr] = (Number(p.character.asiBonuses[chosenAttr]) || 0) + 1;
        }
      }
      if (ft.mechanical && Array.isArray(ft.mechanical.grantTools)) {
        if (!Array.isArray(p.character.toolProfs)) p.character.toolProfs = [];
        ft.mechanical.grantTools.forEach((tid) => {
          if (!p.character.toolProfs.includes(tid)) p.character.toolProfs.push(tid);
        });
        p.character.proficientTools = p.character.toolProfs.slice();
      }
      p.character.feats.push({
        id: ft.id, name: ft.name, category: ft.category || "geral",
        source: `Evolução (Nv. ${curLvl})`, level: curLvl, asiAttr: chosenAttr, spentBudget: true, slotId
      });
    } else if (kind !== "relic") {
      return { ok: false, reason: "Tipo de evolução desconhecido." };
    }

    const record = {
      id: slotId, kind, level: curLvl,
      title: String(slotSpec.title || (kind === "asi" ? "Incremento de Atributo" : kind === "feat" ? slotSpec.feat.name : "Despertar / Evolução de Relíquia")),
      detail: deepClone(slotSpec), sealedAt: nowShortBr()
    };
    p.progression.asiSpentSlots.push(record);

    sealDecision(`ascension_slot:${slotId}`, {
      kind: "optional_irreversible", category: 3, slotId, title: record.title, value: record.title
    }, p);

    save(`ascension:slot:${kind}`);
    notifyVitalsRecalc(p, `ascension:slot:${kind}`);
    emit("ascension:slot-spent", { profileId: p.id, record });
    return { ok: true, record, remaining: getAscensionBudget(p).remaining };
  }

  function commitLevelUp(cfg, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character) return { ok: false, reason: "Nenhum perfil ativo." };
    const o = cfg || {};
    const prog = getXpProgress(p);
    if (prog.level >= 20) return { ok: false, reason: "Personagem já está no Nível máximo (20)." };
    if (!prog.canLevelUp && !isGmUnlocked()) return { ok: false, reason: "XP insuficiente e nenhum Marco de Nível pendente." };

    const clsApi = getClassesApi();
    const prereq = getPrereq();
    const primary = p.character.classes[0];
    const targetClassId = norm(o.classId || (primary && primary.classId) || "guerreiro");
    const existingIdx = p.character.classes.findIndex((c) => c && norm(c.classId) === targetClassId);
    const isMulticlass = existingIdx < 0;

    if (isMulticlass) {
      if (!isRuleEnabled("allowMulticlass") && !isGmUnlocked()) {
        return { ok: false, reason: "Multiclasse está desativada pelo Mestre nesta campanha." };
      }
      if (prereq && typeof prereq.checkMulticlassPrereq === "function") {
        const mc = prereq.checkMulticlassPrereq(p, targetClassId);
        if (!mc.ok) return mc;
      }
    }

    const clsDef = clsApi && typeof clsApi.getClassById === "function" ? clsApi.getClassById(targetClassId) : null;
    const hitDie = Number((clsDef && clsDef.hitDie) || o.hitDie) || 8;
    const eff = prereq && typeof prereq.getEffectiveAttributes === "function"
      ? prereq.getEffectiveAttributes(p)
      : { mods: { CON: getMod(p.character.baseAttrs && p.character.baseAttrs.CON) } };

    const isDwarf = norm(p.character.speciesId) === "anao";
    const hasTough = (p.character.feats || []).some((f) => {
      const key = norm(typeof f === "string" ? f : (f && (f.id || f.name)));
      return key === "vigoroso" || key === "tough";
    });

    const hpRes = o.preRolledHp && Number(o.preRolledHp.gained) > 0
      ? o.preRolledHp
      : rollLevelUpHp(hitDie, eff.mods.CON || 0, {
          method: o.hpMethod || "average",
          manualRoll: o.manualRoll,
          isDwarf,
          hasTough
        });

    const prevTier = getBookTier(prog.level);

    let newClassLevel = 1;
    let chosenSubclass = String(o.subclass || "").trim();
    if (existingIdx >= 0) {
      p.character.classes[existingIdx].level = (parseInt(p.character.classes[existingIdx].level, 10) || 0) + 1;
      newClassLevel = p.character.classes[existingIdx].level;
      if (chosenSubclass && !p.character.classes[existingIdx].subclass) {
        p.character.classes[existingIdx].subclass = chosenSubclass;
        sealDecision(`subclass:${targetClassId}`, {
          kind: "mandatory_irreversible", category: 1, classId: targetClassId, classLevel: newClassLevel,
          title: `Subclasse (${clsDef ? clsDef.name : targetClassId})`, value: chosenSubclass
        }, p);
      } else {
        chosenSubclass = p.character.classes[existingIdx].subclass || "";
      }
    } else {
      p.character.classes.push({ classId: targetClassId, level: 1, subclass: chosenSubclass || "" });
      newClassLevel = 1;
      sealDecision(`multiclass:${targetClassId}`, {
        kind: "mandatory_irreversible", category: 1, classId: targetClassId, classLevel: 1,
        title: "Multiclasse Aberta", value: clsDef ? clsDef.name : targetClassId
      }, p);
      if (chosenSubclass) {
        sealDecision(`subclass:${targetClassId}`, {
          kind: "mandatory_irreversible", category: 1, classId: targetClassId, classLevel: 1,
          title: `Subclasse (${clsDef ? clsDef.name : targetClassId})`, value: chosenSubclass
        }, p);
      }
    }

    p.character.hpMax = (Number(p.character.hpMax) || 10) + hpRes.gained;
    p.character.hpCurrent = Math.min(p.character.hpMax, (Number(p.character.hpCurrent) || 0) + hpRes.gained);

    const appliedSummaries = [];

    if (Array.isArray(o.expertiseSkills) && o.expertiseSkills.length) {
      if (!p.character.skills || typeof p.character.skills !== "object") p.character.skills = {};
      o.expertiseSkills.forEach((sid) => { if (sid) p.character.skills[sid] = 2; });
      sealDecision(`expertise:${targetClassId}:${newClassLevel}`, {
        kind: "mandatory_irreversible", classId: targetClassId, classLevel: newClassLevel,
        title: `Especialização (${clsDef ? clsDef.name : targetClassId} Nv. ${newClassLevel})`, value: o.expertiseSkills.join(", ")
      }, p);
      appliedSummaries.push(`Especialização: ${o.expertiseSkills.join(", ")}`);
    }

    if (o.fightingStyleFeat && o.fightingStyleFeat.id) {
      const fs = o.fightingStyleFeat;
      p.character.feats.push({
        id: fs.id, name: fs.name, category: "estilo",
        source: `Estilo de Luta (${clsDef ? clsDef.name : targetClassId} Nv. ${newClassLevel})`,
        level: getProfileTotalLevel(p), freeGrant: true
      });
      sealDecision(`fighting_style:${targetClassId}:${newClassLevel}`, {
        kind: "mandatory_irreversible", classId: targetClassId, classLevel: newClassLevel,
        title: `Estilo de Luta (Nv. ${newClassLevel})`, value: fs.name
      }, p);
      appliedSummaries.push(`Estilo de Luta: ${fs.name}`);
    }

    if (Array.isArray(o.classChoices) && o.classChoices.length) {
      o.classChoices.forEach((chItem) => {
        if (!chItem || !chItem.choiceKey || !chItem.value) return;
        sealDecision(chItem.choiceKey, {
          kind: "mandatory_irreversible", classId: targetClassId, classLevel: newClassLevel,
          title: chItem.title || chItem.choiceKey, value: chItem.value
        }, p);
        appliedSummaries.push(`${chItem.title || "Escolha"}: ${chItem.label || chItem.value}`);
      });
    }

    if (o.milestoneChoice && o.milestoneChoice.kind && o.milestoneChoice.kind !== "defer") {
      const mc = o.milestoneChoice;
      const spentRes = spendAscensionSlot(mc, p);
      if (spentRes.ok) {
        appliedSummaries.push(spentRes.record.title);
        if (mc.kind === "relic" && mc.itemId && Number(mc.targetGrau) >= 1) {
          const rRes = sealRelicGrau(mc.itemId, Number(mc.targetGrau), mc.attrChoice || null, p);
          if (rRes.ok) appliedSummaries.push(`Relíquia despertada: Grau ${["0", "I", "II", "III", "IV", "V"][mc.targetGrau]}`);
        }
      }
    }

    syncCharacterCompatibility(p);

    const newTotalLevel = getProfileTotalLevel(p);
    const newTier = getBookTier(newTotalLevel);
    const quoteObj = getCelebrationQuote(targetClassId, newTotalLevel, chosenSubclass);
    const day = (getCampaign().time && getCampaign().time.day) || 1;

    if (!p.progression) p.progression = createDefaultProgression();
    p.progression.levelHistory.unshift({
      level: newTotalLevel, classId: targetClassId, className: clsDef ? clsDef.name : targetClassId,
      classLevel: newClassLevel, subclass: chosenSubclass, hpGained: hpRes.gained, hpMethod: hpRes.method,
      hpRollRaw: hpRes.rawFirst, hpFinalRoll: hpRes.finalRoll, hpRerolledOne: Boolean(hpRes.rerolledOne),
      appliedChoices: appliedSummaries, quote: quoteObj.fullText, day, dateBr: nowShortBr()
    });

    recordAwakening(p, {
      icon: newTier.tier > prevTier.tier ? newTier.icon : "🌟", kind: "levelup", level: newTotalLevel,
      title: `Ascensão ao Nível ${newTotalLevel} (${clsDef ? clsDef.name : targetClassId} ${newClassLevel})`,
      desc: `+${hpRes.gained} PV${appliedSummaries.length ? ` • ${appliedSummaries.join(" • ")}` : ""}. ${quoteObj.fullText}`
    }, { silent: true });

    if (newTier.tier > prevTier.tier) {
      queueUnlockModal(p, {
        id: `book_tier_${newTier.tier}`, icon: newTier.icon, kicker: "Evolução Física do Livro da Alma",
        title: `${newTier.name} Desperto!`,
        desc: `Ao alcançar o Nível ${newTotalLevel}, seu livro transcendeu para o ${newTier.badge}.`
      });
    }

    const budget = getAscensionBudget(p);
    if (budget.remaining > 0 || newClassLevel === 3) markBadgeUnseen(p, "sub:sub-ficha-jornada");

    evaluateBloomUnlocks(p, { silent: false });
    const nextProgress = getXpProgress(p);
    if (!nextProgress.canLevelUp) markBadgeSeen(p, "ascension");

    save(`levelup:nv${newTotalLevel}`);
    notifyVitalsRecalc(p, `levelup:nv${newTotalLevel}`);
    emit("level:ascended", {
      profileId: p.id, profile: p, newLevel: newTotalLevel, classId: targetClassId,
      classLevel: newClassLevel, subclass: chosenSubclass, hpRes, appliedSummaries, quote: quoteObj,
      tierChanged: newTier.tier > prevTier.tier, newTier, remainingPendingLevels: nextProgress.pendingLevels, suggestBackup: true
    });

    return {
      ok: true, newLevel: newTotalLevel, hpRes, appliedSummaries, quote: quoteObj,
      tierChanged: newTier.tier > prevTier.tier, newTier, remainingPendingLevels: nextProgress.pendingLevels
    };
  }

  /* --------------------------------------------------------------------------
     9. DESABROCHAR PROGRESSIVO, TÍTULOS, RECEITAS & MATERIAIS
     -------------------------------------------------------------------------- */
  function ensureBloom(prof) {
    if (!prof) return null;
    if (!prof.bloom || typeof prof.bloom !== "object") prof.bloom = createDefaultBloom();
    if (!prof.bloom.seenBadges) prof.bloom.seenBadges = {};
    if (!Array.isArray(prof.bloom.unlockedFeatures)) prof.bloom.unlockedFeatures = [];
    if (!Array.isArray(prof.bloom.unlockedCodexChapters) || !prof.bloom.unlockedCodexChapters.length) prof.bloom.unlockedCodexChapters = DEFAULT_CODEX_CHAPTERS.slice();
    if (!Array.isArray(prof.bloom.awakeningHistory)) prof.bloom.awakeningHistory = [];
    if (!Array.isArray(prof.bloom.pendingUnlockModals)) prof.bloom.pendingUnlockModals = [];
    return prof.bloom;
  }

  function isBadgeUnseen(profile, key) {
    const p = profile || getActiveProfile();
    const bl = ensureBloom(p);
    return Boolean(bl && key && bl.seenBadges[key] === false);
  }

  function markBadgeUnseen(profile, key) {
    const p = profile || getActiveProfile();
    const bl = ensureBloom(p);
    if (!bl || !key) return;
    if (bl.seenBadges[key] !== false) {
      bl.seenBadges[key] = false;
      emit("bloom:badge-changed", { profileId: p.id, key, unseen: true });
    }
  }

  function markBadgeSeen(profile, key) {
    const p = profile || getActiveProfile();
    const bl = ensureBloom(p);
    if (!bl || !key) return;
    if (bl.seenBadges[key] !== true) {
      bl.seenBadges[key] = true;
      save(`bloom:seen:${key}`);
      emit("bloom:badge-changed", { profileId: p.id, key, unseen: false });
    }
  }

  function recordAwakening(profile, entry, opts) {
    const p = profile || getActiveProfile();
    const bl = ensureBloom(p);
    if (!bl || !entry) return null;
    const day = (getCampaign().time && getCampaign().time.day) || 1;
    const item = {
      id: genId("awk"), icon: entry.icon || "✨", kind: entry.kind || "unlock",
      level: entry.level || getProfileTotalLevel(p), title: String(entry.title || "Despertar"),
      desc: String(entry.desc || ""), day, dateBr: nowShortBr()
    };
    bl.awakeningHistory.unshift(item);
    if (bl.awakeningHistory.length > 100) bl.awakeningHistory.length = 100;
    if (!opts || !opts.silent) { save("bloom:awakening"); emit("bloom:awakening-added", { profileId: p.id, item }); }
    return item;
  }

  function queueUnlockModal(profile, cfg) {
    const p = profile || getActiveProfile();
    const bl = ensureBloom(p);
    if (!bl || !cfg || !cfg.id || bl.unlockedFeatures.includes(cfg.id)) return false;

    bl.unlockedFeatures.push(cfg.id);
    const payload = {
      id: cfg.id, icon: cfg.icon || "✨", kicker: cfg.kicker || "Nova Mecânica Desbloqueada",
      title: cfg.title || "Novo Recurso Desperto", desc: cfg.desc || "", badgeKey: cfg.badgeKey || null
    };
    if (cfg.badgeKey) markBadgeUnseen(p, cfg.badgeKey);
    bl.pendingUnlockModals.push(payload);
    recordAwakening(p, { icon: payload.icon, kind: "unlock", title: payload.title, desc: payload.desc }, { silent: true });
    emit("bloom:unlocked", { profileId: p.id, unlock: payload });
    return true;
  }

  function shiftPendingUnlockModal(profile) {
    const p = profile || getActiveProfile();
    const bl = ensureBloom(p);
    if (!bl || !bl.pendingUnlockModals.length) return null;
    const next = bl.pendingUnlockModals.shift();
    save("bloom:modal-consumed");
    return next;
  }

  function unlockCodexChapter(chapterId, title, profile) {
    const p = profile || getActiveProfile();
    const bl = ensureBloom(p);
    if (!bl || !chapterId || bl.unlockedCodexChapters.includes(chapterId)) return false;
    bl.unlockedCodexChapters.push(chapterId);
    markBadgeUnseen(p, "tab:view-codex");
    markBadgeUnseen(p, `codex:${chapterId}`);
    recordAwakening(p, {
      icon: "📚", kind: "codex", title: `Capítulo do Códex Liberado: ${title || chapterId}`,
      desc: "Novo capítulo adicionado ao seu Códex Vivo."
    }, { silent: true });
    save(`codex:unlock:${chapterId}`);
    emit("codex:chapter-unlocked", { profileId: p.id, chapterId, title });
    return true;
  }

  function evaluateBloomUnlocks(profile, opts) {
    const p = profile || getActiveProfile();
    const bl = ensureBloom(p);
    const prereq = getPrereq();
    if (!p || !bl || !prereq || typeof prereq.getProgressiveUnlockMap !== "function") return null;

    const map = prereq.getProgressiveUnlockMap(p);
    const isInitial = bl.unlockedFeatures.length === 0 && (opts && opts.silent);

    const checkFeature = (id, unlocked, cfg) => {
      if (!unlocked) {
        if (cfg.badgeKey && bl.seenBadges && cfg.badgeKey in bl.seenBadges) {
          delete bl.seenBadges[cfg.badgeKey];
        }
        const idx = bl.unlockedFeatures.indexOf(id);
        if (idx >= 0) bl.unlockedFeatures.splice(idx, 1);
        return;
      }
      if (bl.unlockedFeatures.includes(id)) return;
      if (isInitial) {
        bl.unlockedFeatures.push(id);
        if (cfg.codexChapter && !bl.unlockedCodexChapters.includes(cfg.codexChapter)) bl.unlockedCodexChapters.push(cfg.codexChapter);
        if (cfg.badgeKey && !(cfg.badgeKey in bl.seenBadges)) bl.seenBadges[cfg.badgeKey] = false;
        return;
      }
      if (cfg.codexChapter) unlockCodexChapter(cfg.codexChapter, cfg.codexTitle, p);
      queueUnlockModal(p, Object.assign({ id }, cfg));
    };

    checkFeature("tab_grimorio", map.grimorio, { icon: "🔮", title: "Grimório Desperto", badgeKey: "sub:sub-ficha-grimorio", codexChapter: "magia", codexTitle: "Magia & Conjuração", desc: "Sua afinidade arcana, divina ou primal despertou!" });
    checkFeature("tab_companheiros", map.companheiros, { icon: "🐾", title: "Companheiros & Invocações", badgeKey: "sub:sub-ficha-companheiros", codexChapter: "companheiros", codexTitle: "Companheiros & Formas", desc: "Aba Companheiros liberada na Ficha." });
    const relBud = getRelicAwakeningBudget(p);
    checkFeature("tab_reliquias", relBud.purchasedCredits > 0 || relBud.usedGraus > 0, { icon: "✨", title: "Despertar & Relíquias (Graus I–V)", badgeKey: "sub:sub-arsenal-forja", codexChapter: "reliquias", codexTitle: "Relíquias & Graus I–V", desc: "Você escolheu despertar seu equipamento em uma Relíquia viva!" });
    checkFeature("tab_bancadas", map.bancadas, { icon: "⚒️", title: "Bancadas de Ofício Liberadas", badgeKey: "sub:sub-arsenal-bancada", codexChapter: "bancadas", codexTitle: "Ofícios & Bancadas", desc: "Sua Bancada de produção pessoal agora está ativa no Arsenal!" });
    checkFeature("tab_titulos", map.titulos, { icon: "🏆", title: "Galeria de Títulos Desbloqueada", badgeKey: "sub:sub-ficha-cronica", codexChapter: "titulos", codexTitle: "Patamares de Títulos", desc: "Seu primeiro Título foi gravado na Crônica!" });

    return map;
  }

  function grantTitle(titleId, meta, profile) {
    const p = profile || getActiveProfile();
    if (!p || !titleId) return { ok: false, reason: "Perfil ou Título inválido." };
    if (!Array.isArray(p.titles)) p.titles = [];
    if (p.titles.some((t) => t && t.id === titleId && !t.revoked)) return { ok: false, reason: "Este Título já está ativo." };

    const rec = Object.assign({
      id: titleId, name: (meta && meta.name) || titleId, tier: (meta && meta.tier) || "harpia",
      nature: (meta && meta.nature) || "recompensa", reason: (meta && meta.reason) || "",
      chosenOption: (meta && meta.chosenOption) || null, grantedAt: nowShortBr(), revoked: false
    }, meta || {});

    p.titles.unshift(rec);
    recordAwakening(p, { icon: "🏆", kind: "title", title: `Título Conquistado: ${rec.name}`, desc: rec.reason || `Patamar ${rec.tier}.` }, { silent: true });
    evaluateBloomUnlocks(p, { silent: false });
    save("titles:granted");
    emit("titles:changed", { profileId: p.id, title: rec, action: "grant" });
    notifyVitalsRecalc(p, "titles:granted");
    return { ok: true, title: rec };
  }

  function revokeTitle(titleId, reason, profile) {
    const p = profile || getActiveProfile();
    if (!p || !Array.isArray(p.titles)) return false;
    const target = p.titles.find((t) => t && t.id === titleId && !t.revoked);
    if (!target) return false;
    target.revoked = true;
    target.revokedAt = nowShortBr();
    target.revokedReason = String(reason || "");
    save("titles:revoked");
    emit("titles:changed", { profileId: p.id, title: target, action: "revoke" });
    notifyVitalsRecalc(p, "titles:revoked");
    return true;
  }

  function ensureClassSpellbook(classId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.spells || !classId) return createClassSpellbookEntry();
    if (!p.spells.byClass || typeof p.spells.byClass !== "object") p.spells.byClass = {};
    if (!p.spells.byClass[classId]) p.spells.byClass[classId] = createClassSpellbookEntry();
    return p.spells.byClass[classId];
  }

  function learnRecipe(domain, recipeId, label, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.crafting || !domain || !recipeId) return false;
    if (!p.crafting.knownRecipes[domain]) p.crafting.knownRecipes[domain] = [];
    if (!p.crafting.knownRecipes[domain].includes(recipeId)) {
      p.crafting.knownRecipes[domain].push(recipeId);
      save(`recipe:learned:${domain}`);
      emit("recipe:learned", { profileId: p.id, domain, recipeId, label });
      return true;
    }
    return false;
  }

  function hasLearnedRecipe(domain, recipeId, profile) {
    const p = profile || getActiveProfile();
    const arr = p && p.crafting && p.crafting.knownRecipes && p.crafting.knownRecipes[domain];
    return Array.isArray(arr) && arr.includes(recipeId);
  }

  function unlockMaterial(materialId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character || !materialId) return false;
    if (!Array.isArray(p.character.unlockedMaterialIds)) p.character.unlockedMaterialIds = [];
    if (!p.character.unlockedMaterialIds.includes(materialId)) {
      p.character.unlockedMaterialIds.push(materialId);
      save("codex:material-unlocked");
      emit("material:unlocked", { profileId: p.id, materialId });
      return true;
    }
    return false;
  }

  /* --------------------------------------------------------------------------
     10. DECISÕES SELADAS & RELÍQUIAS IRREVERSÍVEIS
     -------------------------------------------------------------------------- */
  function sealDecision(key, meta, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character || !key || FORBIDDEN_KEYS.has(key)) return false;
    if (!p.character.sealedDecisions) p.character.sealedDecisions = {};
    const info = typeof meta === "object" && meta !== null
      ? Object.assign({ title: key, value: "", sealedAt: nowShortBr() }, meta)
      : { title: key, value: String(meta || ""), sealedAt: nowShortBr() };
    p.character.sealedDecisions[key] = info;
    if (p.progression && p.progression.draftChoices && key in p.progression.draftChoices) delete p.progression.draftChoices[key];
    save(`decision:sealed:${key}`);
    emit("decision:sealed", { profileId: p.id, key, info });
    return true;
  }

  function isDecisionSealed(key, profile) {
    const p = profile || getActiveProfile();
    return Boolean(p && p.character && p.character.sealedDecisions && p.character.sealedDecisions[key]);
  }

  function getSealedDecision(key, profile) {
    const p = profile || getActiveProfile();
    return (p && p.character && p.character.sealedDecisions && p.character.sealedDecisions[key]) || null;
  }

  function ensureRelicRecord(itemId, profile, defaultMaterial) {
    const p = profile || getActiveProfile();
    if (!p || !itemId) return createDefaultRelicRecord(itemId, defaultMaterial);
    if (!p.relics) p.relics = { activeItemId: null, byItemId: {}, vault: [] };
    if (!p.relics.byItemId) p.relics.byItemId = {};
    if (!p.relics.byItemId[itemId]) p.relics.byItemId[itemId] = createDefaultRelicRecord(itemId, defaultMaterial);
    return p.relics.byItemId[itemId];
  }

  function getRelicRecord(itemId, profile) {
    const p = profile || getActiveProfile();
    return (p && p.relics && p.relics.byItemId && itemId && p.relics.byItemId[itemId]) || null;
  }

  function getAwakenedItemsSummary(profile) {
    const p = profile || getActiveProfile();
    const map = (p && p.relics && p.relics.byItemId) || {};
    const items = (p && p.inventory && Array.isArray(p.inventory.items)) ? p.inventory.items : [];
    const validIds = new Set(items.map((it) => it && it.id));
    const awakenedIds = [];
    const grau2PlusIds = [];
    Object.keys(map).forEach((id) => {
      if (!validIds.has(id)) return;
      const g = Number(map[id] && map[id].grau) || 0;
      if (g >= 1) awakenedIds.push(id);
      if (g >= 2) grau2PlusIds.push(id);
    });
    return { awakenedIds, grau2PlusIds, countAwakened: awakenedIds.length, countGrau2Plus: grau2PlusIds.length };
  }

  const RELIC_MIN_LVL_BY_GRAU = [1, 4, 8, 12, 16, 19];

  function sealRelicGrau(itemId, newGrau, attrChoice, profile) {
    const p = profile || getActiveProfile();
    if (!p || !itemId) return { ok: false, reason: "Item inválido." };
    const target = clamp(parseInt(newGrau, 10) || 0, 0, 5);
    const rec = ensureRelicRecord(itemId, p);
    const currentSealed = Number(rec.sealedGrau || rec.grau || 0);
    const gmMode = isGmUnlocked();

    if (target < currentSealed && !gmMode) return { ok: false, reason: "O Despertar de Relíquia é irreversível." };
    if (target === currentSealed) return { ok: false, reason: `Já está selada no Grau ${currentSealed}.` };

    const totalLvl = getProfileTotalLevel(p);
    const minLvlReq = RELIC_MIN_LVL_BY_GRAU[target] || 4;
    if (!gmMode && totalLvl < minLvlReq) return { ok: false, reason: `Grau ${["0", "I", "II", "III", "IV", "V"][target]} exige Nível Total ${minLvlReq}+.` };

    if (target >= 2) {
      const otherG2 = getAwakenedItemsSummary(p).grau2PlusIds.find((id) => id !== itemId);
      if (otherG2 && !gmMode) return { ok: false, reason: "Regra Anti-Combo: você já possui outra Relíquia despertada em Grau II+." };
    }

    const steps = target - currentSealed;
    if (!gmMode && steps > 0) {
      const relBud = getRelicAwakeningBudget(p);
      if (relBud.totalAvailable < steps) {
        return { ok: false, reason: "Sem Crédito de Despertar ou Ponto de Evolução disponível!" };
      }
      const needToSpendSlots = Math.max(0, steps - relBud.reservedAvailable);
      const invItem = (p.inventory && p.inventory.items || []).find((i) => i && i.id === itemId);
      const itemLabel = (invItem && invItem.name) || itemId;
      for (let i = 0; i < needToSpendSlots; i++) {
        const spRes = spendAscensionSlot({
          kind: "relic", itemId, targetGrau: target,
          title: `Despertar de Relíquia — ${itemLabel} (Grau ${["0", "I", "II", "III", "IV", "V"][target]})`
        }, p);
        if (!spRes.ok) return spRes;
      }
    }

    const invItem = (p.inventory && p.inventory.items || []).find((i) => i && i.id === itemId);
    const itemName = (rec.customName) || (invItem ? invItem.name : itemId);
    rec.customName = itemName;
    rec.grau = target;
    rec.sealedGrau = target;
    if (attrChoice && ATTRS.includes(attrChoice)) {
      if (!rec.evoAttrChoices) rec.evoAttrChoices = {};
      rec.evoAttrChoices[target] = attrChoice;
    }

    sealDecision(`relic_grau:${itemId}`, {
      kind: "relic_grau", category: 3, itemId, title: `Despertar de Relíquia — ${itemName}`,
      value: `Grau ${["0", "I", "II", "III", "IV", "V"][target] || target}${attrChoice ? ` (+1 ${attrChoice})` : ""}`
    }, p);

    recordAwakening(p, {
      icon: "✨", kind: "relic", title: `${itemName} — Grau ${["0", "I", "II", "III", "IV", "V"][target] || target}`,
      desc: `Relíquia despertada${attrChoice ? ` com +1 em ${attrChoice}` : ""}.`
    }, { silent: true });

    save("relic:grau-sealed");
    notifyVitalsRecalc(p, "relic:grau-sealed");
    emit("relic:updated", { profileId: p.id, itemId, relic: rec });
    return { ok: true, relic: rec };
  }

  function sealRelicTrilha(itemId, trilhaId, trilhaName, element, profile) {
    const p = profile || getActiveProfile();
    if (!p || !itemId || !trilhaId) return { ok: false, reason: "Trilha inválida." };
    const rec = ensureRelicRecord(itemId, p);
    if (rec.sealedTrilhaId && rec.sealedTrilhaId !== trilhaId && !isGmUnlocked()) {
      return { ok: false, reason: "A Trilha Evolutiva já está selada." };
    }

    rec.trilhaId = trilhaId;
    rec.sealedTrilhaId = trilhaId;
    rec.trilhaSealed = true;
    rec.trilhaName = trilhaName || trilhaId;
    if (element) rec.element = element;

    const invItem = (p.inventory && p.inventory.items || []).find((i) => i && i.id === itemId);
    const itemName = rec.customName || (invItem ? invItem.name : itemId);
    sealDecision(`relic_trilha:${itemId}`, {
      kind: "relic_trilha", category: 1, itemId, title: `Trilha Evolutiva — ${itemName}`,
      value: `${rec.trilhaName}${rec.element ? ` (${rec.element})` : ""}`
    }, p);

    save("relic:trilha-sealed");
    notifyVitalsRecalc(p, "relic:trilha-sealed");
    emit("relic:updated", { profileId: p.id, itemId, relic: rec });
    return { ok: true, relic: rec };
  }

  function unsealDecision(key, profile) {
    if (!isGmUnlocked()) return { ok: false, reason: "Somente o Mestre pode destravar decisões seladas." };
    const p = profile || getActiveProfile();
    if (!p || !p.character || !key) return { ok: false, reason: "Perfil ou chave inválida." };

    if (key.startsWith("relic_grau:")) {
      const itemId = key.slice("relic_grau:".length);
      const rec = getRelicRecord(itemId, p);
      if (rec) {
        const nextGrau = Math.max(0, (Number(rec.grau) || 1) - 1);
        rec.grau = nextGrau; rec.sealedGrau = nextGrau;
        if (rec.evoAttrChoices) delete rec.evoAttrChoices[nextGrau + 1];
        if (nextGrau < 2) { rec.trilhaId = null; rec.sealedTrilhaId = null; rec.trilhaSealed = false; rec.trilhaName = ""; if (p.character.sealedDecisions) delete p.character.sealedDecisions[`relic_trilha:${itemId}`]; }
        emit("relic:updated", { profileId: p.id, itemId, relic: rec });
      }
    } else if (key.startsWith("relic_trilha:")) {
      const itemId = key.slice("relic_trilha:".length);
      const rec = getRelicRecord(itemId, p);
      if (rec) { rec.trilhaId = null; rec.sealedTrilhaId = null; rec.trilhaSealed = false; rec.trilhaName = ""; rec.element = null; emit("relic:updated", { profileId: p.id, itemId, relic: rec }); }
    } else if (key.startsWith("ascension_slot:")) {
      const slotId = key.slice("ascension_slot:".length);
      if (p.progression && Array.isArray(p.progression.asiSpentSlots)) {
        const idx = p.progression.asiSpentSlots.findIndex((s) => s && s.id === slotId);
        if (idx >= 0) {
          const removed = p.progression.asiSpentSlots.splice(idx, 1)[0];
          if (removed && removed.kind === "asi" && removed.detail && removed.detail.attrs && p.character.asiBonuses) {
            ATTRS.forEach((k) => { p.character.asiBonuses[k] = Math.max(0, (Number(p.character.asiBonuses[k]) || 0) - (parseInt(removed.detail.attrs[k], 10) || 0)); });
          } else if (removed && removed.kind === "feat") {
            p.character.feats = (p.character.feats || []).filter((f) => !(f && f.slotId === slotId));
          }
        }
      }
    } else if (key.startsWith("subclass:")) {
      const cid = key.slice("subclass:".length);
      const cEntry = (p.character.classes || []).find((c) => c && norm(c.classId) === norm(cid));
      if (cEntry) cEntry.subclass = "";
    }

    if (p.character.sealedDecisions && key in p.character.sealedDecisions) delete p.character.sealedDecisions[key];
    save(`gm:unseal:${key}`);
    emit("decision:unsealed", { profileId: p.id, key });
    notifyVitalsRecalc(p, `gm:unseal:${key}`);
    return { ok: true };
  }

  function gmRevertRelicGrau(itemId, targetGrau, profile) {
    if (!isGmUnlocked()) return { ok: false, reason: "Ação exclusiva do Modo Mestre." };
    const p = profile || getActiveProfile();
    const rec = getRelicRecord(itemId, p);
    if (!rec) return { ok: false, reason: "Relíquia não encontrada." };
    const g = clamp(parseInt(targetGrau, 10) || 0, 0, 5);
    rec.grau = g; rec.sealedGrau = g;
    if (rec.evoAttrChoices) Object.keys(rec.evoAttrChoices).forEach((k) => { if (Number(k) > g) delete rec.evoAttrChoices[k]; });
    if (g < 2) { rec.trilhaId = null; rec.sealedTrilhaId = null; rec.trilhaSealed = false; rec.trilhaName = ""; if (p.character.sealedDecisions) delete p.character.sealedDecisions[`relic_trilha:${itemId}`]; }
    if (g === 0 && p.character.sealedDecisions) delete p.character.sealedDecisions[`relic_grau:${itemId}`];
    else {
      const invItem = (p.inventory && p.inventory.items || []).find((i) => i && i.id === itemId);
      sealDecision(`relic_grau:${itemId}`, { kind: "relic_grau", itemId, title: `Despertar — ${invItem ? invItem.name : itemId}`, value: `Grau ${["0", "I", "II", "III", "IV", "V"][g] || g}` }, p);
    }
    save("gm:relic-grau-reverted");
    emit("relic:updated", { profileId: p.id, itemId, relic: rec });
    notifyVitalsRecalc(p, "gm:relic-grau-reverted");
    return { ok: true, relic: rec };
  }

  /* --------------------------------------------------------------------------
     11. INVENTÁRIO, TRAVA DE MOCHILA LARGADA, LOADOUT & DELEGAÇÕES
     -------------------------------------------------------------------------- */
  function getMaxAttunementSlots(profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character || !Array.isArray(p.character.classes)) return 3;
    const art = p.character.classes.find((c) => c && c.classId === "artifice");
    const artLvl = art ? (parseInt(art.level, 10) || 0) : 0;
    if (artLvl >= 18) return 6;
    if (artLvl >= 14) return 5;
    if (artLvl >= 10) return 4;
    return 3;
  }

  function isContainerDropped(containerId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !containerId) return false;
    const dropped = Array.isArray(p.inventory.droppedPackIds) ? p.inventory.droppedPackIds : [];
    return dropped.includes(containerId);
  }

  function isItemInDroppedContainer(itemOrId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !itemOrId) return false;
    const item = typeof itemOrId === "string"
      ? (p.inventory.items || []).find((it) => it && it.id === itemOrId)
      : itemOrId;
    if (!item || !item.containerId) return false;
    return isContainerDropped(item.containerId, p);
  }

  function getAccessibleItems(profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) return [];
    const droppedSet = new Set(Array.isArray(p.inventory.droppedPackIds) ? p.inventory.droppedPackIds : []);
    return p.inventory.items.filter((it) => it && !droppedSet.has(it.containerId));
  }

  function toggleDroppedPack(containerId, forceDropped, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !containerId) return { ok: false, reason: "Recipiente inválido." };
    if (containerId === "cont_corpo") return { ok: false, reason: "Itens equipados no corpo não podem ser largados como mochila." };
    if (!Array.isArray(p.inventory.droppedPackIds)) p.inventory.droppedPackIds = [];

    const exists = (p.inventory.containers || []).some((c) => c && c.id === containerId);
    if (!exists) return { ok: false, reason: "Recipiente não encontrado." };

    const currentlyDropped = p.inventory.droppedPackIds.includes(containerId);
    const nextDropped = typeof forceDropped === "boolean" ? forceDropped : !currentlyDropped;

    if (nextDropped && !currentlyDropped) {
      p.inventory.droppedPackIds.push(containerId);
      // Desequipa automaticamente qualquer item que estava no loadout mas guardado dentro da mochila largada
      const lo = p.inventory.loadout || {};
      let loadoutChanged = false;
      Object.keys(lo).forEach((slot) => {
        if (lo[slot] && isItemInDroppedContainer(lo[slot], p)) {
          lo[slot] = null;
          loadoutChanged = true;
        }
      });
      if (loadoutChanged) emit("loadout:changed", { profileId: p.id });
    } else if (!nextDropped && currentlyDropped) {
      p.inventory.droppedPackIds = p.inventory.droppedPackIds.filter((id) => id !== containerId);
    }

    save(`inv:drop-pack:${containerId}:${nextDropped ? "dropped" : "recovered"}`);
    emit("inventory:changed", { profileId: p.id, containerId, dropped: nextDropped });
    notifyVitalsRecalc(p, "inv:drop-pack");
    return { ok: true, containerId, dropped: nextDropped };
  }

  function addItemToInventory(itemSpec, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !itemSpec) return { ok: false, reason: "Perfil ou item inválido." };

    const matchedPack = resolveEquipmentPack(itemSpec);
    if (matchedPack) {
      const packQty = Math.max(1, Math.min(5, parseInt(itemSpec.qty, 10) || 1));
      const containers = [];
      const items = [];
      for (let i = 0; i < packQty; i++) {
        const res = unpackEquipmentPack(matchedPack, p, { silent: true });
        if (res && res.ok) {
          containers.push(res.container);
          items.push(...res.items);
        }
      }
      save(`inv:pack-added:${matchedPack.id}`);
      emit("inventory:changed", { profileId: p.id, unpackedPack: matchedPack.id, containers, items });
      notifyVitalsRecalc(p, `inv:pack-added:${matchedPack.id}`);
      return { ok: true, unpackedPack: true, packDef: matchedPack, container: containers[0], containers, items, item: items[0] || null };
    }

    const containerId = itemSpec.containerId || p.inventory.activeContainerId || "cont_mochila";
    const qty = Math.max(1, Number(itemSpec.qty) || 1);
    const weightKg = Math.max(0, Number(itemSpec.weightKg) || 0);

    const enc = getEncumbrance();
    if (enc && typeof enc.canFitInContainer === "function") {
      const fit = enc.canFitInContainer(p, containerId, weightKg * qty);
      if (!fit.ok) return fit;
    }

    const canStack = !itemSpec.nonStackable && !itemSpec.weaponId && !itemSpec.armorId && !itemSpec.shieldId && !itemSpec.focusId &&
      ["ammo", "consumable", "material", "bomb"].includes(itemSpec.category);

    if (canStack) {
      const existing = p.inventory.items.find((it) =>
        it && it.containerId === containerId && it.name === itemSpec.name &&
        it.category === itemSpec.category && (it.subType || "") === (itemSpec.subType || "") &&
        (it.materialId || "") === (itemSpec.materialId || "")
      );
      if (existing) {
        existing.qty = (Number(existing.qty) || 1) + qty;
        save("inv:item-stacked");
        emit("inventory:changed", { profileId: p.id, item: existing });
        notifyVitalsRecalc(p, "inv:item-stacked");
        return { ok: true, item: existing, stacked: true };
      }
    }

    const cleanSpec = sanitizePlainObject(itemSpec);
    delete cleanSpec.expiresAtTotalHours;
    delete cleanSpec.perishableHours;

    const entry = Object.assign({
      id: genId("itm"), name: "Item", category: "quest", qty, weightKg, valuePo: 0, containerId, desc: ""
    }, cleanSpec, { qty, weightKg, containerId });

    if (!entry.id) entry.id = genId("itm");
    p.inventory.items.unshift(entry);
    save("inv:item-added");
    emit("inventory:changed", { profileId: p.id, item: entry });
    notifyVitalsRecalc(p, "inv:item-added");
    return { ok: true, item: entry, stacked: false };
  }

  function removeItemFromInventory(itemId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !itemId) return false;
    const before = p.inventory.items.length;
    p.inventory.items = p.inventory.items.filter((it) => it && it.id !== itemId);
    if (p.inventory.items.length === before) return false;

    const lo = p.inventory.loadout || {};
    Object.keys(lo).forEach((slot) => { if (lo[slot] === itemId) lo[slot] = null; });
    if (Array.isArray(p.inventory.attunedIds)) {
      p.inventory.attunedIds = p.inventory.attunedIds.filter((id) => id !== itemId);
    }

    save("inv:item-removed");
    emit("inventory:changed", { profileId: p.id, removedId: itemId });
    emit("loadout:changed", { profileId: p.id });
    notifyVitalsRecalc(p, "inv:item-removed");
    return true;
  }

  function equipItemToSlot(slot, itemId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !slot) return { ok: false, reason: "Slot inválido." };
    const lo = p.inventory.loadout;
    if (!(slot in lo)) return { ok: false, reason: `Slot desconhecido: ${slot}` };

    if (itemId === null) {
      lo[slot] = null;
    } else {
      if (!p.inventory.items.some((it) => it && it.id === itemId)) return { ok: false, reason: "Item não encontrado." };
      if (isItemInDroppedContainer(itemId, p)) {
        return { ok: false, reason: "Este item está dentro de uma mochila largada e está inacessível no momento." };
      }
      ["mainHandId", "offHandId", "reserveId", "shieldId", "focusId"].forEach((s) => { if (s !== slot && lo[s] === itemId) lo[s] = null; });
      lo[slot] = itemId;
    }

    save(`loadout:${slot}`);
    emit("loadout:changed", { profileId: p.id, slot, itemId });
    notifyVitalsRecalc(p, `loadout:${slot}`);
    return { ok: true, loadout: lo };
  }

  function toggleAttunement(itemId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !itemId) return { ok: false, reason: "Item inválido." };
    if (!Array.isArray(p.inventory.attunedIds)) p.inventory.attunedIds = [];

    const idx = p.inventory.attunedIds.indexOf(itemId);
    if (idx >= 0) {
      p.inventory.attunedIds.splice(idx, 1);
      save("inv:unattuned");
      emit("inventory:changed", { profileId: p.id, itemId, attuned: false });
      notifyVitalsRecalc(p, "inv:unattuned");
      return { ok: true, attuned: false };
    }

    if (isItemInDroppedContainer(itemId, p)) {
      return { ok: false, reason: "Recupere a mochila largada antes de sintonizar este item." };
    }

    const maxSlots = getMaxAttunementSlots(p);
    if (p.inventory.attunedIds.length >= maxSlots && !isGmUnlocked()) {
      return { ok: false, reason: `Limite de Sintonização atingido (${maxSlots}/${maxSlots}).` };
    }
    p.inventory.attunedIds.push(itemId);
    save("inv:attuned");
    emit("inventory:changed", { profileId: p.id, itemId, attuned: true });
    notifyVitalsRecalc(p, "inv:attuned");
    return { ok: true, attuned: true };
  }

  function getTotalCopper(currencies) {
    const eco = getEconomy();
    if (eco && typeof eco.getTotalCopper === "function") return eco.getTotalCopper(currencies);
    const c = currencies || {};
    return Math.round((Number(c.pc) || 0) + (Number(c.pp) || 0) * 10 + (Number(c.pe) || 0) * 50 + (Number(c.po) || 0) * 100 + (Number(c.pl) || 0) * 1000);
  }

  function addMoney(amount, unit, opts) {
    const eco = getEconomy();
    if (eco && typeof eco.addMoney === "function") return eco.addMoney(amount, unit, opts);
    const p = (opts && opts.profile) || getActiveProfile();
    if (!p || !p.inventory) return { ok: false, reason: "Sem perfil ativo." };
    const u = String(unit || "po").toLowerCase();
    p.inventory.currencies[u] = Math.max(0, (Number(p.inventory.currencies[u]) || 0) + (Number(amount) || 0));
    save("economy:add-fallback");
    emit("economy:changed", { profileId: p.id });
    return { ok: true };
  }

  function spendMoney(amount, unit, opts) {
    const eco = getEconomy();
    if (eco && typeof eco.spendMoney === "function") return eco.spendMoney(amount, unit, opts);
    const p = (opts && opts.profile) || getActiveProfile();
    if (!p || !p.inventory) return { ok: false, reason: "Sem perfil ativo." };
    const costCopper = getTotalCopper({ [String(unit || "po").toLowerCase()]: Number(amount) || 0 });
    const haveCopper = getTotalCopper(p.inventory.currencies);
    if (haveCopper < costCopper) return { ok: false, reason: "Saldo insuficiente." };
    const rem = haveCopper - costCopper;
    p.inventory.currencies = { pl: Math.floor(rem / 1000), po: Math.floor((rem % 1000) / 100), pe: 0, pp: Math.floor((rem % 100) / 10), pc: rem % 10 };
    save("economy:spend-fallback");
    emit("economy:changed", { profileId: p.id });
    return { ok: true };
  }

  function adjustOrbs(tier, delta, profile, category) {
    const cKey = normalizeOrbCategoryId(category || "universal");
    const eco = getEconomy();
    if (eco && typeof eco.adjustOrbs === "function") {
      return eco.adjustOrbs(tier, delta, profile, `economy:orb:${tier}:${cKey}`, cKey);
    }
    const p = profile || getActiveProfile();
    if (!p || !p.inventory) return { ok: false };
    p.inventory.orbs = normalizeOrbsMap(p.inventory.orbs);
    const tKey = ORB_TIERS.includes(tier) ? tier : "comum";
    const next = (Number(p.inventory.orbs[tKey][cKey]) || 0) + (parseInt(delta, 10) || 0);
    if (next < 0) return { ok: false, reason: "Orbes insuficientes." };
    p.inventory.orbs[tKey][cKey] = next;
    save("economy:orbs-fallback");
    emit("economy:changed", { profileId: p.id });
    return { ok: true, tier: tKey, category: cKey, count: next };
  }

  function getEncumbranceState(profile) {
    const p = profile || getActiveProfile();
    const enc = getEncumbrance();
    if (enc && typeof enc.getEncumbranceState === "function") return enc.getEncumbranceState(p);
    return { carriedKg: 0, maxCarryKg: 200, pct: 0, level: 0, isOverloaded: false, speedPenaltyMeters: 0, hasDisadvantagePhysical: false, summary: "Dentro do limite confortável.", travelPenaltyNote: "" };
  }

  /* --------------------------------------------------------------------------
     12. SNAPSHOTS & BACKUP / RESTORE JSON (COM AUTO-BACKUP PRÉ-IMPORTAÇÃO)
     -------------------------------------------------------------------------- */
  function createSnapshot(label, isAuto) {
    const st = ensureState();
    const active = getActiveProfile();
    const snap = {
      id: genId("snap"),
      label: String(label || (active ? `Snapshot — ${active.character.name}` : "Snapshot Manual")),
      isAuto: Boolean(isAuto), createdAt: nowShortBr(), activeProfileId: st.activeProfileId,
      campaign: deepClone(st.campaign), profiles: deepClone(st.profiles)
    };
    st.snapshots.unshift(snap);
    if (st.snapshots.length > MAX_SNAPSHOTS) st.snapshots.length = MAX_SNAPSHOTS;
    save("snapshot:created");
    emit("snapshots:changed", { count: st.snapshots.length });
    return snap;
  }

  function restoreSnapshot(snapId) {
    const st = ensureState();
    const snap = st.snapshots.find((s) => s && s.id === snapId);
    if (!snap) return { ok: false, reason: "Snapshot não encontrado." };
    st.campaign = normalizeRootState({ campaign: snap.campaign }).campaign;
    st.profiles = Array.isArray(snap.profiles) ? snap.profiles.map(normalizeProfile) : [];
    st.activeProfileId = snap.activeProfileId && st.profiles.some((p) => p.id === snap.activeProfileId)
      ? snap.activeProfileId
      : (st.profiles[0] ? st.profiles[0].id : null);
    persistNow();
    emit("store:restored", { snapId });
    emit("profile:switched", { profile: getActiveProfile() });
    notifyVitalsRecalc(getActiveProfile(), "snapshot:restored");
    return { ok: true };
  }

  function deleteSnapshot(snapId) {
    const st = ensureState();
    st.snapshots = st.snapshots.filter((s) => s && s.id !== snapId);
    save("snapshot:deleted");
    emit("snapshots:changed", { count: st.snapshots.length });
    return true;
  }

  function exportFullBackup() {
    const st = ensureState();
    return {
      format: "LIVRO_DA_ALMA_BACKUP",
      version: APP_VERSION,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      data: deepClone(st)
    };
  }

  function importFullBackup(parsed, opts) {
    const safeParsed = sanitizePlainObject(parsed);
    if (!safeParsed || typeof safeParsed !== "object") return { ok: false, reason: "Arquivo JSON inválido." };
    const payload = safeParsed.data && typeof safeParsed.data === "object" ? safeParsed.data : safeParsed;
    if (!Array.isArray(payload.profiles)) {
      if (safeParsed.profile || payload.character) return importProfile(safeParsed, opts);
      return { ok: false, reason: "Estrutura de backup não reconhecida." };
    }

    let autoBackup = null;
    if (!(opts && opts.skipAutoBackup)) {
      autoBackup = createAutoBackup("Pré-importação de Backup Completo (.json)");
    }

    state = normalizeRootState(payload);
    persistNow();
    emit("store:restored", { fullBackup: true, autoBackupId: autoBackup ? autoBackup.id : null });
    emit("profile:switched", { profile: getActiveProfile() });
    notifyVitalsRecalc(getActiveProfile(), "backup:imported");
    return { ok: true, profileCount: state.profiles.length, autoBackupId: autoBackup ? autoBackup.id : null };
  }

  function exportProfile(profileId) {
    const prof = getProfileById(profileId) || getActiveProfile();
    if (!prof) return null;
    return {
      format: "LIVRO_DA_ALMA_PROFILE",
      version: APP_VERSION,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      profile: deepClone(prof)
    };
  }

  function importProfile(parsed, opts) {
    const safeParsed = sanitizePlainObject(parsed);
    if (!safeParsed || typeof safeParsed !== "object") return { ok: false, reason: "Arquivo inválido." };
    const raw = safeParsed.profile || (safeParsed.character ? safeParsed : null);
    if (!raw || !raw.character) return { ok: false, reason: "Nenhum personagem válido encontrado neste arquivo." };

    let autoBackup = null;
    if (!(opts && opts.skipAutoBackup)) {
      const charLabel = String((raw.character && raw.character.name) || "Personagem");
      autoBackup = createAutoBackup(`Pré-importação de Ficha (${charLabel})`);
    }

    const prof = normalizeProfile(raw);
    prof.id = genId("prof");
    prof.wizardCompleted = true;
    ensureState().profiles.push(prof);
    ensureState().activeProfileId = prof.id;
    save("profile:imported");
    emit("profile:created", { profile: prof });
    emit("profile:switched", { profile: prof });
    notifyVitalsRecalc(prof, "profile:imported");
    return { ok: true, profile: prof, autoBackupId: autoBackup ? autoBackup.id : null };
  }

  /* --------------------------------------------------------------------------
     13. CRUD DE ACERVOS DO MESTRE, HOMEBREW & RASTREADOR DE COMBATE
     -------------------------------------------------------------------------- */
  function invalidateOmnibox() {
    if (global.LIVRO_ALMA_SEARCH && typeof global.LIVRO_ALMA_SEARCH.invalidateIndex === "function") {
      global.LIVRO_ALMA_SEARCH.invalidateIndex();
    }
  }

  function getCampaignList(collectionKey) {
    if (!collectionKey || FORBIDDEN_KEYS.has(collectionKey)) return [];
    const camp = getCampaign();
    if (!Array.isArray(camp[collectionKey])) camp[collectionKey] = [];
    return camp[collectionKey];
  }

  function upsertCampaignListItem(collectionKey, itemObj, idPrefix) {
    if (!collectionKey || !itemObj || FORBIDDEN_KEYS.has(collectionKey)) return null;
    const list = getCampaignList(collectionKey);
    const copy = Object.assign({
      id: itemObj.id || genId(idPrefix || "rec"),
      savedAt: itemObj.savedAt || nowShortBr(),
      updatedAt: nowShortBr()
    }, deepClone(itemObj), { updatedAt: nowShortBr() });
    const idx = list.findIndex((x) => x && x.id === copy.id);
    if (idx >= 0) list[idx] = copy;
    else list.unshift(copy);
    save(`campaign:${collectionKey}:saved`);
    emit(`campaign:${collectionKey}-changed`, { item: copy, count: list.length });
    return copy;
  }

  function deleteCampaignListItem(collectionKey, itemId) {
    if (!collectionKey || !itemId || FORBIDDEN_KEYS.has(collectionKey)) return false;
    const camp = getCampaign();
    const list = getCampaignList(collectionKey);
    const before = list.length;
    camp[collectionKey] = list.filter((x) => x && x.id !== itemId);
    if (camp[collectionKey].length === before) return false;
    save(`campaign:${collectionKey}:deleted`);
    emit(`campaign:${collectionKey}-changed`, { removedId: itemId, count: camp[collectionKey].length });
    return true;
  }

  // Itens Mágicos Homebrew
  function getHomebrewItems() {
    const camp = getCampaign();
    if (!camp.homebrew || typeof camp.homebrew !== "object") camp.homebrew = createDefaultHomebrew();
    if (!Array.isArray(camp.homebrew.items)) camp.homebrew.items = [];
    return camp.homebrew.items;
  }
  function saveHomebrewItem(itemObj) {
    if (!itemObj) return null;
    const list = getHomebrewItems();
    const copy = Object.assign({
      id: itemObj.id || genId("hbi"),
      source: "Homebrew",
      isHomebrew: true,
      savedAt: itemObj.savedAt || nowShortBr(),
      updatedAt: nowShortBr()
    }, deepClone(itemObj), { isHomebrew: true, updatedAt: nowShortBr() });
    const idx = list.findIndex((x) => x && x.id === copy.id);
    if (idx >= 0) list[idx] = copy;
    else list.unshift(copy);
    save("homebrew:item-saved");
    invalidateOmnibox();
    emit("campaign:homebrew-items-changed", { item: copy, count: list.length });
    return copy;
  }
  function deleteHomebrewItem(itemId) {
    const camp = getCampaign();
    const list = getHomebrewItems();
    const before = list.length;
    camp.homebrew.items = list.filter((x) => x && x.id !== itemId);
    if (camp.homebrew.items.length === before) return false;
    save("homebrew:item-deleted");
    invalidateOmnibox();
    emit("campaign:homebrew-items-changed", { removedId: itemId, count: camp.homebrew.items.length });
    return true;
  }

  // Encontros, NPCs, Assentamentos/Tavernas, Armadilhas, Facções, Missões & Notas
  function getSavedEncounters()     { return getCampaignList("savedEncounters"); }
  function saveEncounter(obj)       { return upsertCampaignListItem("savedEncounters", obj, "enc"); }
  function deleteEncounter(id)      { return deleteCampaignListItem("savedEncounters", id); }

  function getSavedNpcs()           { return getCampaignList("savedNpcs"); }
  function saveNpc(obj)             { return upsertCampaignListItem("savedNpcs", obj, "npc"); }
  function deleteNpc(id)            { return deleteCampaignListItem("savedNpcs", id); }

  function getSavedSettlements()    { return getCampaignList("savedSettlements"); }
  function saveSettlement(obj)      { return upsertCampaignListItem("savedSettlements", obj, "set"); }
  function deleteSettlement(id)     { return deleteCampaignListItem("savedSettlements", id); }

  function getSavedTraps()          { return getCampaignList("savedTraps"); }
  function saveTrap(obj) {
    const saved = upsertCampaignListItem("savedTraps", obj, "ctrap");
    invalidateOmnibox();
    return saved;
  }
  function deleteTrap(id) {
    const ok = deleteCampaignListItem("savedTraps", id);
    if (ok) invalidateOmnibox();
    return ok;
  }

  function getSavedFactions()       { return getCampaignList("savedFactions"); }
  function saveFaction(obj)         { return upsertCampaignListItem("savedFactions", obj, "fac"); }
  function deleteFaction(id)        { return deleteCampaignListItem("savedFactions", id); }

  function getSavedQuests()         { return getCampaignList("savedQuests"); }
  function saveQuest(obj)           { return upsertCampaignListItem("savedQuests", obj, "qst"); }
  function deleteQuest(id)          { return deleteCampaignListItem("savedQuests", id); }

  function getSessionNotes()        { return getCampaignList("sessionNotes"); }
  function saveSessionNote(obj)     { return upsertCampaignListItem("sessionNotes", obj, "snote"); }
  function deleteSessionNote(id)    { return deleteCampaignListItem("sessionNotes", id); }

  // Histórico de Loots da Sessão
  function getLootHistory() { return getCampaignList("lootHistory"); }
  function pushLootHistory(entryObj) {
    if (!entryObj) return null;
    const list = getLootHistory();
    const rec = Object.assign({
      id: genId("lhist"),
      createdAt: nowShortBr()
    }, deepClone(entryObj));
    list.unshift(rec);
    if (list.length > MAX_LOOT_HISTORY) list.length = MAX_LOOT_HISTORY;
    save("campaign:loot-history");
    emit("campaign:lootHistory-changed", { entry: rec, count: list.length });
    return rec;
  }
  function clearLootHistory() {
    getCampaign().lootHistory = [];
    save("campaign:loot-history-cleared");
    emit("campaign:lootHistory-changed", { count: 0 });
    return true;
  }

  // Rastreador de Combate Persistente
  function getCombatTracker() {
    const camp = getCampaign();
    if (!camp.combatTracker || typeof camp.combatTracker !== "object") {
      camp.combatTracker = createDefaultCombatTracker();
    }
    if (!Array.isArray(camp.combatTracker.combatants)) camp.combatTracker.combatants = [];
    if (!Array.isArray(camp.combatTracker.log)) camp.combatTracker.log = [];
    return camp.combatTracker;
  }
  function saveCombatTracker(trackerObj) {
    const camp = getCampaign();
    camp.combatTracker = Object.assign(createDefaultCombatTracker(), deepClone(trackerObj || camp.combatTracker));
    if (!Array.isArray(camp.combatTracker.combatants)) camp.combatTracker.combatants = [];
    if (!Array.isArray(camp.combatTracker.log)) camp.combatTracker.log = [];
    save("combat:tracker-saved");
    emit("combat:tracker-changed", { tracker: camp.combatTracker });
    return camp.combatTracker;
  }
  function resetCombatTracker() {
    const camp = getCampaign();
    camp.combatTracker = createDefaultCombatTracker();
    save("combat:tracker-reset");
    emit("combat:tracker-changed", { tracker: camp.combatTracker });
    return camp.combatTracker;
  }

  /* --------------------------------------------------------------------------
     14. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_STORE` v7.2 • SCHEMA v9)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_STORE = {
    VERSION_INFO,
    APP_VERSION,
    APP_DISPLAY_VERSION,
    APP_BUILD_TAG,
    SCHEMA_VERSION,
    XP_THRESHOLDS,
    BOOK_TIERS,
    CLASS_ASCENSION_QUOTES,
    MILESTONE_QUOTES,
    DEFAULT_CAMPAIGN_RULES,
    DEFAULT_UI_PREFS,
    EQUIPMENT_PACKS_DB,
    ORB_TIERS,
    ORB_CATEGORIES,
    LEGACY_ORB_CATEGORY_MAP,

    init,
    save,
    persistNow,
    getState,
    getCampaign,
    getUiPrefs,
    setUiPref,
    getStorageBackend,
    getStorageDiagnostics,

    on,
    off,
    emit,
    notifyVitalsRecalc,
    updateCachedVitals,
    syncCharacterCompatibility,

    MAX_PLAYER_PROFILES,
    canCreateProfile,
    getProfiles,
    getAllProfiles: getProfiles,
    getProfileById,
    getActiveProfile,
    createProfile,
    switchProfile,
    setActiveProfile: switchProfile,
    duplicateProfile,
    deleteProfile,
    normalizeProfile,

    // Pacotes-Recipiente & Orbes Tipados (12+1)
    resolveEquipmentPack,
    unpackEquipmentPack,
    unpackPendingPackItems,
    normalizeOrbCategoryId,
    createDefaultOrbs,
    normalizeOrbsMap,

    isGmUnlocked,
    unlockGm,
    lockGm,
    changeGmPin,
    setGmPin,
    isRuleEnabled,
    getCampaignRule,
    setCampaignRule,
    setRuleEnabled: setCampaignRule,
    getRestHistory,
    recordRestHistory,

    getClassAsiLevels,
    getProfileTotalLevel,
    getBP,
    getBookTier,
    getCelebrationQuote,
    getXpProgress,
    addXp,
    grantMilestoneLevel,
    rollLevelUpHp,
    commitLevelUp,
    getAscensionBudget,
    getEvolutionBudget: getAscensionBudget,
    getRelicAwakeningBudget,
    setDraftChoice,
    getDraftChoices,
    spendAscensionSlot,

    isBadgeUnseen,
    markBadgeUnseen,
    markBadgeSeen,
    recordAwakening,
    queueUnlockModal,
    shiftPendingUnlockModal,
    unlockCodexChapter,
    evaluateBloomUnlocks,

    grantTitle,
    revokeTitle,
    ensureClassSpellbook,
    learnRecipe,
    hasLearnedRecipe,
    unlockMaterial,

    sealDecision,
    isDecisionSealed,
    getSealedDecision,
    unsealDecision,
    ensureRelicRecord,
    getRelicRecord,
    getAwakenedItemsSummary,
    sealRelicGrau,
    sealRelicTrilha,
    gmRevertRelicGrau,

    getMaxAttunementSlots,
    isContainerDropped,
    isItemInDroppedContainer,
    getAccessibleItems,
    toggleDroppedPack,
    addItemToInventory,
    removeItemFromInventory,
    equipItemToSlot,
    toggleAttunement,
    getTotalCopper,
    addMoney,
    spendMoney,
    adjustOrbs,
    getEncumbranceState,

    // Acervos & Ferramentas do Mestre
    getCampaignList,
    upsertCampaignListItem,
    deleteCampaignListItem,
    getHomebrewItems,
    saveHomebrewItem,
    deleteHomebrewItem,
    getSavedEncounters,
    saveEncounter,
    deleteEncounter,
    getSavedNpcs,
    saveNpc,
    deleteNpc,
    getSavedSettlements,
    saveSettlement,
    deleteSettlement,
    getSavedTraps,
    saveTrap,
    deleteTrap,
    getSavedFactions,
    saveFaction,
    deleteFaction,
    getSavedQuests,
    saveQuest,
    deleteQuest,
    getSessionNotes,
    saveSessionNote,
    deleteSessionNote,
    getLootHistory,
    pushLootHistory,
    clearLootHistory,
    getCombatTracker,
    saveCombatTracker,
    resetCombatTracker,

    // Auto-backups pré-importação (anel de 3)
    getAutoBackups,
    createAutoBackup,
    restoreAutoBackup,
    deleteAutoBackup,
    clearAutoBackups,

    createSnapshot,
    restoreSnapshot,
    deleteSnapshot,
    exportFullBackup,
    exportAllData: exportFullBackup,
    importFullBackup,
    importAllData: importFullBackup,
    exportProfile,
    importProfile,

    genId,
    deepClone,
    sanitizePlainObject,
    nowShortBr,
    rollDie
  };
})(window);
