/* ============================================================================
   LIVRO DA ALMA v7.0 — ADENDO 1.5B: BANCADA 7 — SUPRIMENTOS DE CERVEJEIRO
   Arquivo: data/bancadas/cervejeiro.js
   Exportação Global: window.LIVRO_ALMA_CERVEJEIRO
   Dependências (lidas dinamicamente):
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/time-engine.js (LIVRO_ALMA_TIME — Maturação & Relógio)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Histórico de Rolagens 5.5e)
   Diferenciais Mecânicos da Bancada:
     - 50 Bebidas Alcoólicas únicas em 5 categorias (10 por categoria)
     - 10 receitas iniciais já aprendidas (2 por categoria) + 40 receitas em
       Modo Zero-Spoiler (exigem aprendizado, estudo 1h ou Pergaminho QR)
     - Toda bebida equilibra um BENEFÍCIO real + CONSEQUÊNCIA específica
       (além da Escala de Embriaguez por Grau Etílico I–V)
     - 3 camadas de insumos: 12 Frutas + 12 Ingredientes Comuns + Ramos Herbais
     - Produção em Lote (4 doses padrão / 6 em 20 Nat / 8 em Barrilete)
     - Maturação pelo Relógio da Campanha: Jovem (0d), Maturado (+7d) e
       Reserva (+30d), pronta para integrar ao Gerador de Cardápio (Lote 5)
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_BANCADAS;
  if (!hub || typeof hub.registerBench !== "function") {
    console.error("LIVRO_ALMA_BANCADAS não encontrado. Carregue registro-bancadas.js antes de cervejeiro.js.");
    return;
  }

  /* --------------------------------------------------------------------------
     1. CATEGORIAS, GRAUS ETÍLICOS, ESCALA DE EMBRIAGUEZ & MATURAÇÃO
     -------------------------------------------------------------------------- */
  const CATEGORIES = {
    cervejas:   { id: "cervejas",   icon: "🍺", label: "Cervejas, Ales & Stouts",       color: "#d97706", desc: "Foco em vigor físico, PV Temporários, marcha e força — ao custo de peso, barulho ou sede." },
    vinhos:     { id: "vinhos",     icon: "🍷", label: "Vinhos, Cidras & Hidroméis",    color: "#be123c", desc: "Foco social (CAR), moral e Descanso Curto — ao custo de ingenuidade, letargia ou exposição." },
    destilados: { id: "destilados", icon: "🥃", label: "Destilados & Aguardentes",      color: "#b45309", desc: "Alto teor alcoólico: coragem, dano e resistência — ao custo de CA, Inflamável ou precisão." },
    licores:    { id: "licores",    icon: "🍸", label: "Licores & Infusões Herbais",    color: "#7c3aed", desc: "Foco mental, sentidos, reflexos e conjuração — ao custo de sensibilidade sensorial ou fadiga." },
    exoticos:   { id: "exoticos",   icon: "🏴‍☠️", label: "Fermentados Exóticos & Reservas", color: "#0f766e", desc: "Receitas raras de efeito intenso — trazem colaterais severos ligados às 11 Condições." }
  };

  const ALCOHOL_GRADES = {
    1: { grade: 1, roman: "I",   label: "Leve (Grau I)",     saveDC: 10, badgeClass: "badge-emerald", desc: "Baixo teor etílico (TR CON CD 10; Anões e resistência a veneno têm Vantagem)." },
    2: { grade: 2, roman: "II",  label: "Moderado (Grau II)",saveDC: 12, badgeClass: "badge-steel",   desc: "Teor médio encorpado (TR CON CD 12)." },
    3: { grade: 3, roman: "III", label: "Forte (Grau III)",  saveDC: 14, badgeClass: "badge-gold",    desc: "Destilação intensa que sobe rápido (TR CON CD 14)." },
    4: { grade: 4, roman: "IV",  label: "Abrasivo (Grau IV)",saveDC: 16, badgeClass: "badge-wax",     desc: "Aguardente bruta ou reserva potente (TR CON CD 16)." },
    5: { grade: 5, roman: "V",   label: "Abissal (Grau V)",  saveDC: 18, badgeClass: "badge-arcane",  desc: "Extremo — derruba veteranos em 1 gole (TR CON CD 18; falha por 5+ sobe 2 estágios)." }
  };

  const INTOXICATION_STAGES = [
    { level: 0, name: "Sóbrio",       icon: "🙂", badgeClass: "badge-emerald", effect: "Nenhuma penalidade etílica ativa." },
    { level: 1, name: "Alegre",       icon: "🍻", badgeClass: "badge-gold",    effect: "+1 em testes de Carisma p/ socialização, mas −1 em Sabedoria (Percepção e Intuição)." },
    { level: 2, name: "Tonto",        icon: "🥴", badgeClass: "badge-gold",    effect: "Desvantagem em testes de Destreza e Inteligência; −1,5 m de deslocamento; Concentração tem Desvantagem." },
    { level: 3, name: "Cambaleante",  icon: "😵", badgeClass: "badge-wax",     effect: "Condição Envenenado (5.5e), deslocamento pela metade e TR DES CD 12 ao usar Disparada ou cai Caído." },
    { level: 4, name: "Apagado",      icon: "💤", badgeClass: "badge-arcane",  effect: "Cai Inconsciente por 1d4 horas; acorda no amanhecer seguinte com Ressaca (+1 Exaustão temporária até beber água e descansar 1h)." }
  ];

  const MATURATION_TIERS = {
    jovem:    { id: "jovem",    label: "Jovem (Recém-Fermentado)", days: 0,  priceMult: 1.0, dcMod: 0,  durationNote: "Duração padrão" },
    maturado: { id: "maturado", label: "Maturado (+7 dias)",       days: 7,  priceMult: 1.5, dcMod: 0,  durationNote: "+50% duração do benefício" },
    reserva:  { id: "reserva",  label: "Reserva (+30 dias)",       days: 30, priceMult: 2.0, dcMod: -2, durationNote: "+50% duração e −2 na CD de Embriaguez" }
  };

  /* --------------------------------------------------------------------------
     2. DESPENSA DO CERVEJEIRO — 12 FRUTAS & 12 INGREDIENTES COMUNS
     -------------------------------------------------------------------------- */
  const FRUITS = [
    { id: "fru_uva",          name: "Uvas Frescas",          icon: "🍇", costPo: 0.2,  desc: "Cachos doces de vinhedo — base para vinhos, tintos e espumantes." },
    { id: "fru_maca",         name: "Maçãs do Pomar",        icon: "🍎", costPo: 0.1,  desc: "Fruta versátil e crocante usada em cidras e aguardentes." },
    { id: "fru_amora",        name: "Amoras Silvestres",     icon: "🫐", costPo: 0.3,  desc: "Bagas escuras e ácidas colhidas em bosques úmidos." },
    { id: "fru_cereja",       name: "Cerejas Negras",        icon: "🍒", costPo: 0.4,  desc: "Aroma intenso e cor carmesim profunda para licores e rosés." },
    { id: "fru_laranja",      name: "Laranja-Amarga",        icon: "🍊", costPo: 0.2,  desc: "Casca aromática cheia de óleos cítricos para sangrias e licores." },
    { id: "fru_pera",         name: "Peras Douradas",        icon: "🍐", costPo: 0.2,  desc: "Polpa suave e adocicada que fermenta limpa e cristalina." },
    { id: "fru_figo",         name: "Figos Maduros",         icon: "🫒", costPo: 0.5,  desc: "Altíssimo teor de açúcar natural para espumantes e reservas." },
    { id: "fru_ameixa",       name: "Ameixas Secas",         icon: "🍑", costPo: 0.3,  desc: "Notas profundas e terrosas para vinhos licorosos e destilados." },
    { id: "fru_maracuja",     name: "Maracujá Selvagem",     icon: "🍋", costPo: 0.4,  desc: "Polpa ácida com propriedades calmantes naturais." },
    { id: "fru_roma",         name: "Romã Rubra",            icon: "🍎", costPo: 0.6,  desc: "Sementes vibrantes associadas a vigor e hidroméis guerreiros." },
    { id: "fru_abacaxi",      name: "Abacaxi Tropical",      icon: "🍍", costPo: 0.8,  desc: "Fruta exótica de fermentação rápida e acidez marcante." },
    { id: "fru_baga_gelada",  name: "Bagas de Zimbro / Gelo",icon: "❄️", costPo: 1.0,  desc: "Bagas resinosas de montanhas frias usadas em gins e destilados." }
  ];

  const COMMON_INGREDIENTS = [
    { id: "com_malte",        name: "Malte de Cevada",       icon: "🌾", costPo: 0.1,  desc: "Grão maltado torrado — espinha dorsal de cervejas e uísques." },
    { id: "com_lupulo",       name: "Lúpulo Fresco",         icon: "🌿", costPo: 0.15, desc: "Flores amargas que conservam e perfumam ales e IPAs." },
    { id: "com_trigo",        name: "Grãos de Trigo / Aveia",icon: "🥖", costPo: 0.1,  desc: "Dá corpo cremoso e espuma densa a cervejas leves e stouts." },
    { id: "com_arroz",        name: "Arroz Polido",          icon: "🍚", costPo: 0.2,  desc: "Base limpa para fermentados orientais e destilados suaves." },
    { id: "com_mel",          name: "Mel Silvestre",         icon: "🍯", costPo: 0.5,  desc: "Néctar puro essencial para hidroméis e licores dourados." },
    { id: "com_acucar",       name: "Açúcar Mascavo / Melaço",icon: "🍬", costPo: 0.2, desc: "Base fermentável de alta graduação para rum e aguardentes." },
    { id: "com_especiarias",  name: "Canela, Cravo & Anis",  icon: "✨", costPo: 0.4,  desc: "Mistura aromática quente para rums, licores e vinhos quentes." },
    { id: "com_gengibre",     name: "Raiz de Gengibre",      icon: "🫚", costPo: 0.25, desc: "Picância fresca que acelera a circulação e limpa o estômago." },
    { id: "com_pimenta",      name: "Pimenta-Dragão Seca",   icon: "🌶️", costPo: 0.5,  desc: "Ardência extrema capaz de inflamar o hálito e despertar adrenalina." },
    { id: "com_cacau_cafe",   name: "Grãos de Café / Cacau", icon: "☕", costPo: 0.6,  desc: "Estimulante torrado para stouts imperiais e licores noturnos." },
    { id: "com_leite_creme",  name: "Creme / Leite Fresco",  icon: "🥛", costPo: 0.2,  desc: "Base aveludada para licores cremosos e fermentados nômades." },
    { id: "com_sal_carvao",   name: "Sal Marinho & Carvão",  icon: "🪨", costPo: 0.15, desc: "Filtragem defumada e mineralidade costeira." }
  ];

  const PANTRY_LIST = FRUITS.map((f) => Object.assign({ kind: "fruit" }, f))
    .concat(COMMON_INGREDIENTS.map((c) => Object.assign({ kind: "common" }, c)));

  const PANTRY_BY_ID = {};
  PANTRY_LIST.forEach((it) => { PANTRY_BY_ID[it.id] = it; });

  /* --------------------------------------------------------------------------
     3. HELPER DE DEFINIÇÃO DAS 50 BEBIDAS ALCOÓLICAS
     -------------------------------------------------------------------------- */
  function makeDrink(cfg) {
    const grade = Math.max(1, Math.min(5, Number(cfg.grade) || 1));
    const gMeta = ALCOHOL_GRADES[grade] || ALCOHOL_GRADES[1];
    return {
      num: cfg.num,
      id: cfg.id,
      name: cfg.name,
      category: CATEGORIES[cfg.category] ? cfg.category : "cervejas",
      isStarterDefault: Boolean(cfg.isStarterDefault),
      grade,
      gradeRoman: gMeta.roman,
      saveDC: gMeta.saveDC,
      pricePo: Number(cfg.pricePo) || 1,
      batchDoses: Number(cfg.batchDoses) || 4,
      tavernTier: Number(cfg.tavernTier) || Math.min(5, grade),
      craftDC: Number(cfg.craftDC) || (10 + grade),
      craftMinutes: Number(cfg.craftMinutes) || 120,
      craftTimeLabel: cfg.craftTimeLabel || "2 horas",
      fruits: Object.assign({}, cfg.fruits || {}),
      commons: Object.assign({}, cfg.commons || {}),
      herbs: Object.assign({}, cfg.herbs || {}),
      unidentifiedName: cfg.unidentifiedName || "Garrafa de Bebida Alcoólica",
      surfaceDesc: cfg.surfaceDesc || "Garrafa arrolhada com aroma fermentado marcante.",
      duration: cfg.duration || "1 hora",
      effect: cfg.effect,
      consequence: cfg.consequence,
      conditionsRisk: Array.isArray(cfg.conditionsRisk) ? cfg.conditionsRisk.slice() : [],
      weightKg: 0.4
    };
  }

  /* --------------------------------------------------------------------------
     4. CATÁLOGO DAS 50 BEBIDAS (PARTE 1: #01 a #25)
     -------------------------------------------------------------------------- */
  const DRINKS_LIST = [
    /* ========================================================================
       CATEGORIA 1 — CERVEJAS, ALES & STOUTS (10 BEBIDAS • #01–#02 INICIAIS)
       ======================================================================== */
    makeDrink({
      num: 1, id: "cerv_ale_taverna", name: "Ale Dourada da Taverna", category: "cervejas",
      isStarterDefault: true, grade: 1, pricePo: 0.5, tavernTier: 2, craftDC: 10, craftMinutes: 60, craftTimeLabel: "1 hora",
      fruits: {}, commons: { com_malte: 2, com_lupulo: 1 }, herbs: { amarelo: 1 },
      unidentifiedName: "Caneca de Cerveja Âmbar Clara",
      surfaceDesc: "Espuma cremosa e brilho dourado com cheiro acolhedor de pão fresco.",
      duration: "1 hora",
      effect: "Concede 1d6 + 2 Pontos de Vida Temporários e alivia fadiga leve de marcha.",
      consequence: "Peso no estômago: −1,5 m de deslocamento e Desvantagem em testes de Destreza (Acrobacia) por 1 hora."
    }),
    makeDrink({
      num: 2, id: "cerv_stout_ferreiro", name: "Stout Negra do Ferreiro", category: "cervejas",
      isStarterDefault: true, grade: 2, pricePo: 1.5, tavernTier: 2, craftDC: 11, craftMinutes: 90, craftTimeLabel: "1h30",
      fruits: {}, commons: { com_malte: 2, com_trigo: 1, com_sal_carvao: 1 }, herbs: { laranja: 1 },
      unidentifiedName: "Garrafa de Cerveja Escura Espessa",
      surfaceDesc: "Líquido quase preto com espuma bege densa e aroma de cevada torrada.",
      duration: "1 hora",
      effect: "Vantagem em testes de Força (Atletismo) e +15 kg na capacidade de carga por 1 hora.",
      consequence: "Respiração pesada e arrotos barulhentos: Desvantagem em Furtividade e −1 na Iniciativa durante o efeito."
    }),
    makeDrink({
      num: 3, id: "cerv_lager_trigo_mel", name: "Lager de Trigo & Mel", category: "cervejas",
      grade: 1, pricePo: 1, tavernTier: 2, craftDC: 11, craftMinutes: 90, craftTimeLabel: "1h30",
      fruits: { fru_pera: 1 }, commons: { com_trigo: 2, com_mel: 1 }, herbs: { verde: 1 },
      unidentifiedName: "Garrafa de Cerveja Turva Dourada",
      surfaceDesc: "Bebida refrescante de espuma macia com perfume floral de mel e pera.",
      duration: "Próximo Descanso Curto",
      effect: "Ao gastar Dados de Vida no próximo Descanso Curto (em até 2h), recupera +1d8 Pontos de Vida extras.",
      consequence: "Sonolência doce: −2 na Percepção Passiva e Desvantagem em testes/TR contra efeitos de sono por 2 horas."
    }),
    makeDrink({
      num: 4, id: "cerv_ipa_lupulo_amargo", name: "IPA de Lúpulo Amargo", category: "cervejas",
      grade: 2, pricePo: 2, tavernTier: 3, craftDC: 12, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: { fru_laranja: 1 }, commons: { com_malte: 1, com_lupulo: 3 }, herbs: { roxo: 1 },
      unidentifiedName: "Garrafa de Cerveja Cobre Aromática",
      surfaceDesc: "Aroma cítrico e resinoso muito forte que faz os olhos marejarem no primeiro gole.",
      duration: "1 hora",
      effect: "Concede +2 em Testes de Resistência de Sabedoria contra Amedrontado e Enfeitiçado por 1 hora.",
      consequence: "Boca extremamente seca: se não beber 1 dose de água na próxima hora, sofre Desvantagem em Persuasão e Atuação.",
      conditionsRisk: ["mudo"]
    }),
    makeDrink({
      num: 5, id: "cerv_porter_carvao", name: "Porter Defumada da Montanha", category: "cervejas",
      grade: 2, pricePo: 2.5, tavernTier: 3, craftDC: 12, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: { fru_ameixa: 1 }, commons: { com_malte: 2, com_sal_carvao: 2 }, herbs: { vermelho: 1 },
      unidentifiedName: "Garrafa de Cerveja Escura Fumegante",
      surfaceDesc: "Cheiro nítido de madeira queimada, ameixa seca e brasa de lareira.",
      duration: "1 hora",
      effect: "Concede Resistência a dano de Frio e imunidade a frio extremo ambiental por 1 hora.",
      consequence: "Superaquecimento: se sofrer dano de Fogo durante o efeito, recebe +1d6 de Fogo extra e fica suando (Desvantagem em TR contra calor)."
    }),
    makeDrink({
      num: 6, id: "cerv_bock_anao", name: "Bock de Pedra Anã", category: "cervejas",
      grade: 3, pricePo: 5, tavernTier: 3, craftDC: 14, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: {}, commons: { com_malte: 3, com_trigo: 2, com_mel: 1 }, herbs: { laranja: 1, amarelo: 1 },
      unidentifiedName: "Caneca de Ferro com Cerveja Densa",
      surfaceDesc: "Cerveja cor de mogno tão encorpada que parece quase um caldo maltado.",
      duration: "1 hora",
      effect: "Concede 2d6 + 4 PV Temporários e Vantagem em testes/TR contra ser empurrado ou derrubado Caído por 1 hora.",
      consequence: "Pernas de chumbo: seu deslocamento cai em −3 m e você não pode usar a ação Disparada enquanto o efeito durar."
    }),
    makeDrink({
      num: 7, id: "cerv_gengibre_picante", name: "Cerveja Picante de Gengibre", category: "cervejas",
      grade: 1, pricePo: 1.5, tavernTier: 2, craftDC: 11, craftMinutes: 60, craftTimeLabel: "1 hora",
      fruits: { fru_maca: 1 }, commons: { com_gengibre: 2, com_acucar: 1 }, herbs: { amarelo: 1 },
      unidentifiedName: "Garrafa Efervescente de Líquido Pálido",
      surfaceDesc: "Borbulha intensamente ao abrir, liberando aroma picante de gengibre fresco.",
      duration: "30 minutos",
      effect: "+1,5 m de deslocamento e encerra náusea ou a condição Envenenado de origem não-mágica (CD ≤ 12).",
      consequence: "Azia ardente: você tem Desvantagem em Testes de Resistência de Constituição para manter Concentração por 30 minutos."
    }),
    makeDrink({
      num: 8, id: "cerv_ale_amora", name: "Ale Rubra de Amoras", category: "cervejas",
      grade: 2, pricePo: 2, tavernTier: 3, craftDC: 12, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: { fru_amora: 2 }, commons: { com_malte: 1, com_trigo: 1 }, herbs: { roxo: 1 },
      unidentifiedName: "Garrafa de Cerveja Roxo-Rubra",
      surfaceDesc: "Espuma rosada e aroma frutado vibrante que mancha os lábios de roxo.",
      duration: "1 hora",
      effect: "Concede +1d4 em testes de Carisma (Intimidação e Atuação) durante a próxima hora.",
      consequence: "Olhar embaçado: aplica Visão Prejudicada contra alvos a mais de 9 m de distância por 30 minutos.",
      conditionsRisk: ["visao_prej"]
    }),
    makeDrink({
      num: 9, id: "cerv_stout_cafe", name: "Stout Imperial de Café", category: "cervejas",
      grade: 3, pricePo: 6, tavernTier: 4, craftDC: 14, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: {}, commons: { com_malte: 2, com_cacau_cafe: 2, com_acucar: 1 }, herbs: { vermelho: 1, amarelo: 1 },
      unidentifiedName: "Garrafa Negra de Espuma Caramelo",
      surfaceDesc: "Aroma intenso de café recém-passado e cacau amargo com teor alcoólico elevado.",
      duration: "2 horas",
      effect: "Ignora as penalidades de 1 nível de Exaustão por 2 horas e concede +2 na Iniciativa.",
      consequence: "Tremor acelerado nas mãos: Desvantagem em Prestidigitação, Ferramentas de Ladrão e ataques à distância durante o efeito."
    }),
    makeDrink({
      num: 10, id: "cerv_guerra_berserker", name: "Cerveja de Guerra do Berserker", category: "cervejas",
      grade: 4, pricePo: 15, tavernTier: 4, craftDC: 16, craftMinutes: 240, craftTimeLabel: "4 horas",
      fruits: { fru_roma: 1 }, commons: { com_malte: 3, com_pimenta: 1, com_mel: 1 }, herbs: { vermelho: 2, preto: 1 },
      unidentifiedName: "Cantil de Couro com Líquido Espumoso Rubro",
      surfaceDesc: "Ferve suavemente ao contato com o ar e exala odor selvagem de mel fermentado e especiarias.",
      duration: "10 minutos",
      effect: "+2 de dano em ataques corpo a corpo com Força e Imunidade à condição Amedrontado por 10 minutos.",
      consequence: "Imprudência cega: sofre −2 na CA e não pode usar as ações Esquivar nem Desengajar enquanto durar o efeito."
    }),

    /* ========================================================================
       CATEGORIA 2 — VINHOS, CIDRAS & HIDROMÉIS (10 BEBIDAS • #11–#12 INICIAIS)
       ======================================================================== */
    makeDrink({
      num: 11, id: "vin_tinto_colina", name: "Vinho Tinto da Colina", category: "vinhos",
      isStarterDefault: true, grade: 1, pricePo: 1, tavernTier: 2, craftDC: 10, craftMinutes: 90, craftTimeLabel: "1h30",
      fruits: { fru_uva: 2 }, commons: { com_acucar: 1 }, herbs: { laranja: 1 },
      unidentifiedName: "Garrafa de Vinho Vermelho-Rubi",
      surfaceDesc: "Vinho aromático de cor granada com notas de frutas maduras e carvalho.",
      duration: "1 hora",
      effect: "Concede +2 em Carisma (Persuasão e Atuação) ao conversar em ambientes sociais por 1 hora.",
      consequence: "Ingenuidade festiva: Desvantagem em Sabedoria (Intuição) para perceber mentiras ou intenções hostis."
    }),
    makeDrink({
      num: 12, id: "vin_cidra_maca", name: "Cidra Dourada de Maçã", category: "vinhos",
      isStarterDefault: true, grade: 1, pricePo: 0.8, tavernTier: 2, craftDC: 10, craftMinutes: 60, craftTimeLabel: "1 hora",
      fruits: { fru_maca: 3 }, commons: { com_especiarias: 1 }, herbs: { verde: 1 },
      unidentifiedName: "Garrafa de Líquido Dourado Frutado",
      surfaceDesc: "Bebida levemente frisante com cheiro doce de maçãs assadas e canela.",
      duration: "2 horas",
      effect: "Vantagem em TR de Constituição contra fadiga de marcha forçada por 2 horas.",
      consequence: "Aroma adocicado persistente: atrai insetos e bestas farejadoras (Desvantagem em Furtividade em terreno natural)."
    }),
    makeDrink({
      num: 13, id: "vin_hidromel_real", name: "Hidromel Dourado Real", category: "vinhos",
      grade: 2, pricePo: 3, tavernTier: 3, craftDC: 12, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: { fru_laranja: 1 }, commons: { com_mel: 3, com_especiarias: 1 }, herbs: { amarelo: 1 },
      unidentifiedName: "Garrafa Selada de Líquido Cor de Ouro",
      surfaceDesc: "Néctar brilhante e encorpado com cheiro de flores de campo e cera de abelha.",
      duration: "1 hora",
      effect: "Concede 1d8 + 4 PV Temporários e aliados a até 3 m ganham +1 no próximo TR contra Amedrontado.",
      consequence: "Euforia descuidada: −2 na Percepção Passiva e Ataques de Oportunidade feitos contra você recebem +2 no acerto."
    }),
    makeDrink({
      num: 14, id: "vin_branco_pera", name: "Vinho Branco de Pera", category: "vinhos",
      grade: 1, pricePo: 2, tavernTier: 3, craftDC: 11, craftMinutes: 90, craftTimeLabel: "1h30",
      fruits: { fru_pera: 2, fru_uva: 1 }, commons: {}, herbs: { azul: 1 },
      unidentifiedName: "Garrafa de Vinho Claro Translúcido",
      surfaceDesc: "Bebida leve, fria e cristalina com bouquet delicado de frutas brancas.",
      duration: "1 hora",
      effect: "Vantagem em testes de Inteligência (História, Natureza e Religião) por 1 hora.",
      consequence: "Língua solta: Desvantagem em Carisma (Enganação) e em TR contra efeitos que revelem a verdade."
    }),
    makeDrink({
      num: 15, id: "vin_sangria_laranja", name: "Sangria Especiada de Laranja", category: "vinhos",
      grade: 2, pricePo: 2.5, tavernTier: 3, craftDC: 12, craftMinutes: 90, craftTimeLabel: "1h30",
      fruits: { fru_uva: 1, fru_laranja: 2, fru_maca: 1 }, commons: { com_especiarias: 1 }, herbs: { vermelho: 1 },
      unidentifiedName: "Jarra de Vinho Escuro com Casca Cítrica",
      surfaceDesc: "Bebida aromática morna repleta de notas cítricas, cravo e canela.",
      duration: "30 minutos",
      effect: "Recupera 1d8 + 2 Pontos de Vida e encerra imediatamente a condição Ensopado e calafrios.",
      consequence: "Vapor alcoólico aquecido: aplica condição Inflamável por 10 minutos se exposto a fogo aberto.",
      conditionsRisk: ["inflamavel"]
    }),
    makeDrink({
      num: 16, id: "vin_rose_cereja", name: "Rosé Aromático de Cereja", category: "vinhos",
      grade: 2, pricePo: 3.5, tavernTier: 4, craftDC: 13, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: { fru_uva: 1, fru_cereja: 2 }, commons: { com_mel: 1 }, herbs: { laranja: 1 },
      unidentifiedName: "Garrafa Fina de Líquido Rosado Brilhante",
      surfaceDesc: "Vinho translúcido cor de pétala com aroma suave de cerejas silvestres.",
      duration: "1 hora",
      effect: "Uma vez na próxima hora, você pode usar a ação Ajudar como Ação Bônus para um aliado a até 4,5 m.",
      consequence: "Distração elegante: no primeiro turno do próximo combate iniciado nessa hora, você não pode usar Reações."
    }),
    makeDrink({
      num: 17, id: "vin_espumante_figo", name: "Espumante Nobre de Figo", category: "vinhos",
      grade: 3, pricePo: 8, tavernTier: 5, craftDC: 14, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: { fru_figo: 2, fru_uva: 2 }, commons: { com_acucar: 1 }, herbs: { branco: 1 },
      unidentifiedName: "Garrafa com Rolha Aramada e Bolhas Finas",
      surfaceDesc: "Ao estourar a rolha, centenas de microbolhas douradas sobem com perfume de figo maduro.",
      duration: "1 hora",
      effect: "Soma +1d4 em todos os testes de Carisma por 1 hora e concede 1d6 PV Temporários.",
      consequence: "Queda de humor aristocrática: ao terminar a 1 hora, sofre −2 em todos os testes de Carisma e Sabedoria pelas 2 horas seguintes."
    }),
    makeDrink({
      num: 18, id: "vin_porto_ameixa", name: "Vinho do Porto de Ameixa", category: "vinhos",
      grade: 3, pricePo: 7, tavernTier: 4, craftDC: 14, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: { fru_ameixa: 2, fru_uva: 2 }, commons: { com_acucar: 1, com_especiarias: 1 }, herbs: { azul: 1 },
      unidentifiedName: "Garrafa Escura de Vinho Licoroso",
      surfaceDesc: "Vinho doce, espesso e forte que escorre lentamente pelas paredes da taça.",
      duration: "Próximo Descanso Curto",
      effect: "No próximo Descanso Curto (em até 2h), o primeiro Dado de Vida gasto recupera o valor MÁXIMO possível.",
      consequence: "Peso nos membros: antes de concluir o descanso, você fica Manco (−1,5 m) e tem Desvantagem na Iniciativa.",
      conditionsRisk: ["manco"]
    }),
    makeDrink({
      num: 19, id: "vin_hidromel_roma", name: "Hidromel Rubro de Romã", category: "vinhos",
      grade: 3, pricePo: 9, tavernTier: 4, craftDC: 15, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: { fru_roma: 2 }, commons: { com_mel: 3, com_gengibre: 1 }, herbs: { vermelho: 1, amarelo: 1 },
      unidentifiedName: "Frasco de Cerâmica com Néctar Carmesim",
      surfaceDesc: "Hidromel vermelho-vivo de sabor agridoce que acelera imediatamente a pulsação.",
      duration: "10 minutos",
      effect: "Encerra imediatamente Abalado e concede +1 nas jogadas de ataque corpo a corpo por 10 minutos.",
      consequence: "Circulação acelerada: se sofrer dano Cortante ou Perfurante durante o efeito, passa a sofrer Hemorragia (1d4/turno).",
      conditionsRisk: ["hemorragia"]
    }),
    makeDrink({
      num: 20, id: "vin_calmo_maracuja", name: "Vinho Calmo de Maracujá", category: "vinhos",
      grade: 2, pricePo: 4, tavernTier: 3, craftDC: 13, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: { fru_maracuja: 2, fru_pera: 1 }, commons: { com_mel: 1 }, herbs: { azul: 1, verde: 1 },
      unidentifiedName: "Garrafa de Vinho Amarelo-Pálido",
      surfaceDesc: "Perfume tropical sereno que relaxa os ombros só de aproximar o copo.",
      duration: "1 hora",
      effect: "Encerra imediatamente Amedrontado e concede Vantagem em TR contra Fúria, provocações e pânico por 1 hora.",
      consequence: "Letargia pacífica: na primeira rodada de qualquer combate durante o efeito, você não pode usar Ataque Extra nem Ação Bônus ofensiva."
    }),

    /* ========================================================================
       CATEGORIA 3 — DESTILADOS & AGUARDENTES (PARTE 1: #21–#25 • #21–#22 INICIAIS)
       ======================================================================== */
    makeDrink({
      num: 21, id: "dest_aguardente_cana", name: "Aguardente Bruta de Cana", category: "destilados",
      isStarterDefault: true, grade: 3, pricePo: 2, tavernTier: 1, craftDC: 12, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: {}, commons: { com_acucar: 3 }, herbs: { amarelo: 1 },
      unidentifiedName: "Garrafa de Vidro Grosso com Líquido Transparente",
      surfaceDesc: "Destilado incolor de cheiro pungente que arde nos olhos ao abrir a rolha.",
      duration: "30 minutos",
      effect: "Coragem líquida: Vantagem em TR contra Amedrontado e ignora a primeira penalidade de Ferimento Interno por 30 minutos.",
      consequence: "Hálito inflamável e guarda aberta: sofre −1 na CA e fica Inflamável por 10 minutos.",
      conditionsRisk: ["inflamavel"]
    }),
    makeDrink({
      num: 22, id: "dest_rum_especiarias", name: "Rum Negro de Especiarias", category: "destilados",
      isStarterDefault: true, grade: 3, pricePo: 3.5, tavernTier: 2, craftDC: 13, craftMinutes: 150, craftTimeLabel: "2h30",
      fruits: { fru_laranja: 1 }, commons: { com_acucar: 2, com_especiarias: 2 }, herbs: { laranja: 1 },
      unidentifiedName: "Garrafa Bojuda de Líquido Âmbar Escuro",
      surfaceDesc: "Cheiro quente de melaço queimado, cravo, baunilha e maresia.",
      duration: "1 hora",
      effect: "Vantagem em Atletismo/Acrobacia em terreno difícil ou embarcações e Resistência a Frio por 1 hora.",
      consequence: "Horizonte oscilante: Desvantagem em jogadas de ataque à distância contra alvos além de 9 metros."
    }),
    makeDrink({
      num: 23, id: "dest_uisque_malte", name: "Uísque Envelhecido de Malte", category: "destilados",
      grade: 3, pricePo: 6, tavernTier: 3, craftDC: 14, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: {}, commons: { com_malte: 3, com_sal_carvao: 1 }, herbs: { verde: 1, laranja: 1 },
      unidentifiedName: "Garrafa Quadrada de Destilado Dourado",
      surfaceDesc: "Cor de âmbar polido com aroma amadeirado intenso e toque defumado.",
      duration: "10 minutos",
      effect: "Entorpecimento da dor: reduz em −2 todo dano Cortante, Perfurante e Concussão sofrido por 10 minutos.",
      consequence: "Reflexos amortecidos: sofre −2 em Acrobacia, Furtividade e Testes de Resistência de Destreza durante o efeito."
    }),
    makeDrink({
      num: 24, id: "dest_vodka_geada", name: "Destilado Cristalino da Geada", category: "destilados",
      grade: 4, pricePo: 8, tavernTier: 3, craftDC: 15, craftMinutes: 240, craftTimeLabel: "4 horas",
      fruits: { fru_baga_gelada: 1 }, commons: { com_trigo: 2, com_arroz: 1, com_sal_carvao: 1 }, herbs: { azul: 1 },
      unidentifiedName: "Garrafa Fria de Líquido Puro Incolor",
      surfaceDesc: "Quase sem cheiro, mas queima como gelo seco descendo pela garganta.",
      duration: "30 minutos",
      effect: "Resistência a Frio e Veneno por 30 minutos (se derramado sobre uma ferida, encerra Hemorragia como antisséptico).",
      consequence: "Garganta travada: ao beber, fica Mudo por 1d4 rodadas e sofre −2 em testes de Concentração por 30 minutos.",
      conditionsRisk: ["mudo"]
    }),
    makeDrink({
      num: 25, id: "dest_gim_zimbro", name: "Gim Seco de Zimbro", category: "destilados",
      grade: 3, pricePo: 7, tavernTier: 4, craftDC: 14, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: { fru_baga_gelada: 2, fru_laranja: 1 }, commons: { com_especiarias: 1 }, herbs: { roxo: 1 },
      unidentifiedName: "Garrafa Alta de Líquido Límpido Aromático",
      surfaceDesc: "Perfume seco de pinheiro, zimbro e casca de laranja que desperta o olfato.",
      duration: "30 minutos",
      effect: "Concede +2 em Inteligência (Investigação) e Sabedoria (Percepção auditiva/olfativa) por 30 minutos.",
      consequence: "Hipersensibilidade auditiva: qualquer dano Trovejante sofrido durante o efeito causa +1d6 extra e deixa você Surdo por 1 turno."
    }),

    /* === FIM DA PARTE 1/2 (25 BEBIDAS) — COLE A PARTE 2/2 LOGO ABAIXO === */
    /* ========================================================================
       CATEGORIA 3 (CONT.) — DESTILADOS & AGUARDENTES (#26–#30)
       ======================================================================== */
    makeDrink({
      num: 26, id: "dest_conhaque_uva", name: "Conhaque Nobre de Uva", category: "destilados",
      grade: 3, pricePo: 9, tavernTier: 4, craftDC: 14, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: { fru_uva: 3 }, commons: { com_especiarias: 1 }, herbs: { branco: 1 },
      unidentifiedName: "Garrafa Bojudinha de Destilado Dourado-Escuro",
      surfaceDesc: "Aroma rico de uvas passas e carvalho quente que perfuma toda a sala.",
      duration: "1 hora",
      effect: "Concede Vantagem em testes de Carisma (Persuasão) com nobres/autoridades e restaura 1d6 PV.",
      consequence: "Arrogância palpável: Desvantagem em Furtividade e em testes de Carisma com plebeus ou bandidos por 1 hora."
    }),
    makeDrink({
      num: 27, id: "dest_cachaca_pimenta", name: "Fogo-na-Guela de Pimenta-Dragão", category: "destilados",
      grade: 4, pricePo: 10, tavernTier: 3, craftDC: 15, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: { fru_abacaxi: 1 }, commons: { com_acucar: 2, com_pimenta: 2 }, herbs: { vermelho: 2 },
      unidentifiedName: "Garrafa Rubra com Pimentas Submersas",
      surfaceDesc: "Líquido avermelhado que aquece a mão só de segurar o gargalo.",
      duration: "10 minutos",
      effect: "Ação Bônus (1×): exala sopro ardente em cone de 3 m (TR DES CD 13 ou 2d6 Fogo, metade em sucesso) + Resistência a Frio por 10 min.",
      consequence: "Queimação interna: você sofre 1d4 de dano de Fogo ao beber e fica Inflamável por 10 minutos.",
      conditionsRisk: ["inflamavel", "queimando"]
    }),
    makeDrink({
      num: 28, id: "dest_brandy_maca", name: "Brandy Forte de Maçã", category: "destilados",
      grade: 3, pricePo: 5, tavernTier: 3, craftDC: 13, craftMinutes: 150, craftTimeLabel: "2h30",
      fruits: { fru_maca: 3 }, commons: { com_acucar: 1, com_especiarias: 1 }, herbs: { amarelo: 1 },
      unidentifiedName: "Cantil Metálico com Destilado Âmbar",
      surfaceDesc: "Cheiro adocicado de torta de maçã seguido por um golpe seco de álcool forte.",
      duration: "1 hora",
      effect: "Concede 1d10 + 2 PV Temporários e Vantagem em TR contra frio extremo por 1 hora.",
      consequence: "Tontura súbita: se sofrer um Acerto Crítico durante o efeito, fica Abalado até o fim do seu próximo turno.",
      conditionsRisk: ["atordoado_leve"]
    }),
    makeDrink({
      num: 29, id: "dest_sake_arroz", name: "Destilado Fino de Arroz (Shochu)", category: "destilados",
      grade: 3, pricePo: 6, tavernTier: 4, craftDC: 14, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: { fru_ameixa: 1 }, commons: { com_arroz: 3, com_gengibre: 1 }, herbs: { verde: 1 },
      unidentifiedName: "Garrafa de Porcelana Branca Selada",
      surfaceDesc: "Líquido límpido e suave com aroma floral discreto que esconde alto teor alcoólico.",
      duration: "30 minutos",
      effect: "+2 em Destreza (Acrobacia) e +1 de dano em ataques desarmados ou com armas sutis por 30 minutos.",
      consequence: "Efeito tardio enganoso: quando os 30 min terminam, faça outro TR CON contra embriaguez com Desvantagem."
    }),
    makeDrink({
      num: 30, id: "dest_absinto_esmeralda", name: "Absinto Esmeralda do Alquimista", category: "destilados",
      grade: 5, pricePo: 18, tavernTier: 5, craftDC: 17, craftMinutes: 240, craftTimeLabel: "4 horas",
      fruits: { fru_baga_gelada: 1 }, commons: { com_especiarias: 2, com_acucar: 1 }, herbs: { verde: 2, roxo: 2 },
      unidentifiedName: "Garrafa Lapidada de Líquido Verde-Neon",
      surfaceDesc: "Destilado verde translúcido que fica leitoso quando misturado a água fria.",
      duration: "30 minutos",
      effect: "Visão no Escuro de 18 m (ou +9 m), percebe criaturas Invisíveis a 4,5 m e +2 em Arcanismo por 30 min.",
      consequence: "Alucinações periféricas: sofre −2 na CA contra ataques à distância e Desvantagem em TR de Sabedoria contra ilusões."
    }),

    /* ========================================================================
       CATEGORIA 4 — LICORES & INFUSÕES HERBAIS (10 BEBIDAS • #31–#32 INICIAIS)
       ======================================================================== */
    makeDrink({
      num: 31, id: "lic_laranja_mel", name: "Licor Cítrico de Laranja & Mel", category: "licores",
      isStarterDefault: true, grade: 2, pricePo: 2, tavernTier: 2, craftDC: 11, craftMinutes: 90, craftTimeLabel: "1h30",
      fruits: { fru_laranja: 2 }, commons: { com_mel: 2 }, herbs: { laranja: 1 },
      unidentifiedName: "Garrafa Pequena de Licor Dourado-Vivo",
      surfaceDesc: "Licor espesso e brilhante com perfume intenso de casca de laranja cristalizada.",
      duration: "1 hora",
      effect: "Encerra imediatamente a condição Mudo (não-mágica) e concede +2 em testes de Carisma (Atuação) por 1 hora.",
      consequence: "Doçura pegajosa e sede: se conjurar mais de 2 magias com componente Verbal nessa hora, sofre −1 na CD da 3ª magia."
    }),
    makeDrink({
      num: 32, id: "lic_cafe_noturno", name: "Licor Noturno de Café & Cacau", category: "licores",
      isStarterDefault: true, grade: 2, pricePo: 3, tavernTier: 3, craftDC: 12, craftMinutes: 90, craftTimeLabel: "1h30",
      fruits: {}, commons: { com_cacau_cafe: 2, com_acucar: 1, com_leite_creme: 1 }, herbs: { amarelo: 1 },
      unidentifiedName: "Frasco Escuro de Licor Aveludado",
      surfaceDesc: "Bebida cremosa de cor marrom-escura com aroma irresistível de café e chocolate.",
      duration: "4 horas",
      effect: "Mantém você totalmente desperto em vigílias noturnas (+3 em Percepção durante turnos de guarda e imune a sono não-mágico).",
      consequence: "Insônia nervosa: você não consegue iniciar um Descanso Longo nas próximas 4 horas (precisa esperar o efeito passar)."
    }),
    makeDrink({
      num: 33, id: "lic_amora_silenciosa", name: "Licor de Amora Sombria", category: "licores",
      grade: 2, pricePo: 4.5, tavernTier: 3, craftDC: 13, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: { fru_amora: 2 }, commons: { com_mel: 1, com_especiarias: 1 }, herbs: { roxo: 1, azul: 1 },
      unidentifiedName: "Frasco Violeta de Licor Espesso",
      surfaceDesc: "Aroma fresco de bosque noturno que deixa a respiração silenciosa e ritmada.",
      duration: "30 minutos",
      effect: "Concede +3 em Destreza (Furtividade) e reduz o ruído de movimentos leves por 30 minutos.",
      consequence: "Pupilas dilatadas: em ambientes sob Luz Plena solar, sofre Visão Prejudicada até retornar à Penumbra ou Escuridão.",
      conditionsRisk: ["visao_prej"]
    }),
    makeDrink({
      num: 34, id: "lic_cereja_veludo", name: "Licor de Cereja & Creme", category: "licores",
      grade: 1, pricePo: 3, tavernTier: 4, craftDC: 12, craftMinutes: 90, craftTimeLabel: "1h30",
      fruits: { fru_cereja: 2 }, commons: { com_leite_creme: 2, com_acucar: 1 }, herbs: { verde: 1 },
      unidentifiedName: "Garrafa Translúcida de Licor Rosa-Cremoso",
      surfaceDesc: "Textura sedosa de sobremesa com aroma doce de cerejas maduras.",
      duration: "1 hora",
      effect: "Remove imediatamente a condição Envenenado de origem leve e concede +2 em Medicina e Adestrar Animais por 1 hora.",
      consequence: "Estômago sensível: se usar a ação Disparada ou sofrer queda durante o efeito, faz TR CON CD 11 ou fica Abalado por 1 turno.",
      conditionsRisk: ["atordoado_leve"]
    }),
    makeDrink({
      num: 35, id: "lic_gengibre_foco", name: "Infusão Etílica de Gengibre & Menta", category: "licores",
      grade: 2, pricePo: 5, tavernTier: 3, craftDC: 13, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: { fru_pera: 1 }, commons: { com_gengibre: 2, com_mel: 1 }, herbs: { azul: 2 },
      unidentifiedName: "Ampola Verde-Claro de Cheiro Forte",
      surfaceDesc: "Refrescância súbita que destranca o nariz e limpa a mente em segundos.",
      duration: "30 minutos",
      effect: "Concede Vantagem em TR de Constituição para manter Concentração em magias por 30 minutos.",
      consequence: "Foco em túnel: −3 na Percepção Passiva e Desvantagem em Percepção para detectar emboscadas laterais."
    }),
    makeDrink({
      num: 36, id: "lic_maracuja_sereno", name: "Licor Noturno de Maracujá", category: "licores",
      grade: 2, pricePo: 4, tavernTier: 3, craftDC: 13, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: { fru_maracuja: 2 }, commons: { com_mel: 1, com_leite_creme: 1 }, herbs: { azul: 1, laranja: 1 },
      unidentifiedName: "Garrafa de Licor Amarelo-Cremoso",
      surfaceDesc: "Cheiro suave de maracujá e camomila que acalma tremores de imediato.",
      duration: "Descanso Longo",
      effect: "Ao dormir após beber, recupera 1 Dado de Vida extra no Descanso Longo e tem Vantagem contra pesadelos/magia Sonho.",
      consequence: "Sono pesadíssimo: durante as primeiras 4h de sono, você tem −5 em Percepção Passiva e leva 1 turno inteiro para se erguer."
    }),
    makeDrink({
      num: 37, id: "lic_figo_memoria", name: "Elixir Etílico de Figo & Anis", category: "licores",
      grade: 3, pricePo: 7, tavernTier: 4, craftDC: 14, craftMinutes: 150, craftTimeLabel: "2h30",
      fruits: { fru_figo: 2, fru_ameixa: 1 }, commons: { com_especiarias: 2 }, herbs: { roxo: 2 },
      unidentifiedName: "Garrafa de Licor Púrpura Aromático",
      surfaceDesc: "Aroma intenso de anis estrelado e figos secos macerados em álcool fino.",
      duration: "1 hora",
      effect: "Soma +1d4 em todos os testes de Inteligência (Arcanismo, História, Investigação) por 1 hora.",
      consequence: "Enxaqueca pós-foco: ao terminar a 1 hora, sofre −2 em testes de Inteligência e Sabedoria até completar um Descanso Curto."
    }),
    makeDrink({
      num: 38, id: "lic_zimbro_olhos", name: "Infusão de Zimbro & Olho-Claro", category: "licores",
      grade: 3, pricePo: 8, tavernTier: 4, craftDC: 14, craftMinutes: 180, craftTimeLabel: "3 horas",
      fruits: { fru_baga_gelada: 2 }, commons: { com_gengibre: 1, com_mel: 1 }, herbs: { branco: 1, azul: 1 },
      unidentifiedName: "Frasco Azul-Cristalino com Bagas no Fundo",
      surfaceDesc: "Frio e penetrante, faz os olhos arderem brevemente antes de aguçar a nitidez.",
      duration: "30 minutos",
      effect: "Remove imediatamente Visão Prejudicada e concede +2 em ataques à distância dentro do alcance normal por 30 min.",
      consequence: "Lacrimejamento contínuo: se ficar sob fumaça, vento forte ou clarão, precisa passar em TR CON CD 13 ou fica Cego por 1 rodada."
    }),
    makeDrink({
      num: 39, id: "lic_abacaxi_reflexo", name: "Licor Ácido de Abacaxi & Gengibre", category: "licores",
      grade: 3, pricePo: 7.5, tavernTier: 4, craftDC: 14, craftMinutes: 150, craftTimeLabel: "2h30",
      fruits: { fru_abacaxi: 2 }, commons: { com_gengibre: 2, com_acucar: 1 }, herbs: { amarelo: 2 },
      unidentifiedName: "Garrafa de Licor Amarelo Vibrante",
      surfaceDesc: "Espuma ácida e picante que arrepia a nuca no instante em que toca a língua.",
      duration: "10 minutos",
      effect: "+3 na Iniciativa e +1,5 m de deslocamento durante os próximos 10 minutos.",
      consequence: "Músculos tensos: ao fim dos 10 minutos, seu deslocamento cai em −1,5 m por 30 minutos (câimbras leves)."
    }),
    makeDrink({
      num: 40, id: "lic_herbal_sagrado", name: "Licor Monástico das Sete Ervas", category: "licores",
      grade: 3, pricePo: 12, tavernTier: 5, craftDC: 15, craftMinutes: 240, craftTimeLabel: "4 horas",
      fruits: { fru_pera: 1, fru_laranja: 1 }, commons: { com_mel: 2, com_especiarias: 2 }, herbs: { branco: 1, verde: 2, roxo: 1 },
      unidentifiedName: "Garrafa Selada com Cera Dourada",
      surfaceDesc: "Licor verde-dourado de receita conventual com perfume complexo de dezenas de folhas.",
      duration: "1 hora",
      effect: "Recupera 2d6 + 2 PV, remove doenças leves e concede +1 em todos os Testes de Resistência por 1 hora.",
      consequence: "Voto de moderação: se você beber qualquer outra bebida alcoólica ou poção mágica nessa hora, vomita e fica Envenenado por 10 min."
    }),

    /* ========================================================================
       CATEGORIA 5 — FERMENTADOS EXÓTICOS & RESERVAS (10 BEBIDAS • #41–#42 INICIAIS)
       ======================================================================== */
    makeDrink({
      num: 41, id: "exo_kumis_nomade", name: "Kumis Fermentado das Estepes", category: "exoticos",
      isStarterDefault: true, grade: 2, pricePo: 2.5, tavernTier: 2, craftDC: 12, craftMinutes: 120, craftTimeLabel: "2 horas",
      fruits: {}, commons: { com_leite_creme: 3, com_mel: 1, com_sal_carvao: 1 }, herbs: { verde: 1 },
      unidentifiedName: "Odre de Couro com Líquido Branco Frisante",
      surfaceDesc: "Leite fermentado levemente ácido e efervescente tradicional de cavaleiros nômades.",
      duration: "2 horas",
      effect: "Conta como 1 dia completo de ração e água, concede 1d8 PV Temporários e Vantagem em Adestrar Animais (montarias) por 2h.",
      consequence: "Fermentação ativa: se não for acostumado (TR CON CD 11 na 1ª dose do dia), sofre desconforto abdominal (−1,5 m deslocamento por 30 min)."
    }),
    makeDrink({
      num: 42, id: "exo_grogue_pirata", name: "Grogue Salgado de Alto-Mar", category: "exoticos",
      isStarterDefault: true, grade: 3, pricePo: 3, tavernTier: 1, craftDC: 12, craftMinutes: 90, craftTimeLabel: "1h30",
      fruits: { fru_laranja: 1, fru_abacaxi: 1 }, commons: { com_acucar: 2, com_sal_carvao: 2 }, herbs: { laranja: 1 },
      unidentifiedName: "Garrafa Rústica de Líquido Turvo Âmbar",
      surfaceDesc: "Mistura forte de rum rústico, frutas cítricas e pitada de sal marinho.",
      duration: "1 hora",
      effect: "Remove a condição Ensopado, concede Vantagem em Atletismo (natação) e +1d4 em Intimidação por 1 hora.",
      consequence: "Sede de náufrago: se ficar 1 hora sem beber água doce após o grogue, sofre Desvantagem em testes de CON até se hidratar."
    }),
    makeDrink({
      num: 43, id: "exo_sangue_dragao_tinto", name: "Reserva Sangue-de-Dragão", category: "exoticos",
      grade: 4, pricePo: 25, tavernTier: 5, craftDC: 16, craftMinutes: 300, craftTimeLabel: "5 horas",
      fruits: { fru_roma: 2, fru_cereja: 2 }, commons: { com_pimenta: 2, com_mel: 2 }, herbs: { vermelho: 2, branco: 1 },
      unidentifiedName: "Garrafa Negra com Lacre Vermelho-Brilhante",
      surfaceDesc: "Líquido carmesim fumegante que brilha levemente como brasa dentro da taça.",
      duration: "10 minutos",
      effect: "Todos os seus ataques com arma causam +1d6 de dano de Fogo adicional e você ganha Resistência a Fogo por 10 minutos.",
      consequence: "Calor visceral: você sofre 1d6 de Fogo no final do efeito e fica Vulnerável a dano de Frio por 1 hora.",
      conditionsRisk: ["queimando"]
    }),
    makeDrink({
      num: 44, id: "exo_hidromel_valquiria", name: "Hidromel Dourado da Valquíria", category: "exoticos",
      grade: 4, pricePo: 30, tavernTier: 5, craftDC: 17, craftMinutes: 300, craftTimeLabel: "5 horas",
      fruits: { fru_figo: 2, fru_roma: 1 }, commons: { com_mel: 4, com_especiarias: 2 }, herbs: { branco: 2, amarelo: 2 },
      unidentifiedName: "Chifre Ornamentado com Hidromel Luminoso",
      surfaceDesc: "Hidromel dourado intenso que exala cheiro de flores de montanha e ozônio.",
      duration: "10 minutos",
      effect: "Concede 3d6 + 4 PV Temporários e, na 1ª vez que cair a 0 PV durante o efeito, permanece com 1 PV de pé!",
      consequence: "Queda heroica: ao fim dos 10 minutos (ou ao ativar o 1 PV), ganha imediatamente +1 nível de Exaustão (5.5e) e fica Vulnerável por 1 rodada.",
      conditionsRisk: ["vulneravel"]
    }),
    makeDrink({
      num: 45, id: "exo_vinho_lunar_feeric", name: "Vinho Lunar da Feywild", category: "exoticos",
      grade: 4, pricePo: 35, tavernTier: 5, craftDC: 17, craftMinutes: 300, craftTimeLabel: "5 horas",
      fruits: { fru_uva: 2, fru_amora: 2, fru_pera: 1 }, commons: { com_mel: 2 }, herbs: { azul: 2, branco: 2 },
      unidentifiedName: "Garrafa de Cristal Azul que Brilha no Escuro",
      surfaceDesc: "Vinho prateado-violeta cujas gotas flutuam um instante antes de cair.",
      duration: "10 minutos",
      effect: "Ação Bônus (1×): teleporta até 4,5 m em névoa prateada; Vantagem em Carisma e imune a sono mágico por 10 min.",
      consequence: "Encanto travesso: durante 1 hora, você tem Desvantagem em TR contra ficar Enfeitiçado por Feéricos e esquece o último detalhe que ouviu antes de beber."
    }),
    makeDrink({
      num: 46, id: "exo_cerveja_subterraneo", name: "Cerveja Fúngica do Subterrâneo", category: "exoticos",
      grade: 4, pricePo: 20, tavernTier: 4, craftDC: 16, craftMinutes: 240, craftTimeLabel: "4 horas",
      fruits: { fru_ameixa: 2 }, commons: { com_malte: 2, com_sal_carvao: 2 }, herbs: { roxo: 2, preto: 1 },
      unidentifiedName: "Cantil de Pedra com Líquido Fosforescente",
      surfaceDesc: "Espuma azulada bioluminescente com cheiro terroso de cogumelos de caverna.",
      duration: "1 hora",
      effect: "Concede Visão no Escuro 36 m, Resistência a Veneno e +2 em Sobrevivência subterrânea por 1 hora.",
      consequence: "Fotofobia severa: sob luz solar direta ou Luz Plena mágica, você fica Cego na 1ª rodada e com Visão Prejudicada enquanto permanecer iluminado.",
      conditionsRisk: ["visao_prej"]
    }),
    makeDrink({
      num: 47, id: "exo_destilado_tempestade", name: "Aguardente Voltaica da Tempestade", category: "exoticos",
      grade: 4, pricePo: 28, tavernTier: 4, craftDC: 17, craftMinutes: 240, craftTimeLabel: "4 horas",
      fruits: { fru_baga_gelada: 2, fru_abacaxi: 1 }, commons: { com_gengibre: 2, com_sal_carvao: 1 }, herbs: { azul: 2, amarelo: 2 },
      unidentifiedName: "Garrafa Azul-Ciano que Estala com Faíscas",
      surfaceDesc: "Pequenos arcos elétricos dançam na superfície do destilado ao sacudir.",
      duration: "10 minutos",
      effect: "+3 m de deslocamento, Resistência a Elétrico e seu próximo ataque corpo a corpo causa +2d6 Elétrico extra.",
      consequence: "Curto-circuito muscular: ao encerrar os 10 min (ou se ficar Ensopado), sofre 1d6 Elétrico e perde sua Reação por 1 rodada.",
      conditionsRisk: ["atordoado_leve"]
    }),
    makeDrink({
      num: 48, id: "exo_vinho_cinzas", name: "Vinho Negro de Cinzas Vulcânicas", category: "exoticos",
      grade: 5, pricePo: 40, tavernTier: 5, craftDC: 18, craftMinutes: 360, craftTimeLabel: "6 horas",
      fruits: { fru_uva: 3, fru_ameixa: 2 }, commons: { com_sal_carvao: 3, com_pimenta: 1 }, herbs: { preto: 2, vermelho: 2 },
      unidentifiedName: "Garrafa de Obsidiana Fosca",
      surfaceDesc: "Vinho espesso como tinta negra com brilho escarlate nas bordas e cheiro de basalto quente.",
      duration: "10 minutos",
      effect: "Concede +2 na CA, Resistência a dano Necrótico e Fogo, e ignora a condição Abalado por 10 minutos.",
      consequence: "Pele ressecada e frágil: ao terminar os 10 min, sofre 2d6 Necrótico (não-letal) e fica com Ferimento Interno até Descanso Curto.",
      conditionsRisk: ["ferimento_int"]
    }),
    makeDrink({
      num: 49, id: "exo_elixir_leviata", name: "Rum Abissal do Leviatã", category: "exoticos",
      grade: 5, pricePo: 45, tavernTier: 5, craftDC: 18, craftMinutes: 360, craftTimeLabel: "6 horas",
      fruits: { fru_abacaxi: 2, fru_laranja: 2 }, commons: { com_acucar: 3, com_sal_carvao: 3 }, herbs: { azul: 3, preto: 1 },
      unidentifiedName: "Garrafa Envolta em Rede com Líquido Azul-Abissal",
      surfaceDesc: "Cheiro profundo de tempestade oceânica, algas salgadas e especiarias raras.",
      duration: "1 hora",
      effect: "Permite respirar debaixo d'água, Deslocamento de Natação 12 m e Vantagem em testes de FOR sob a água por 1 hora.",
      consequence: "Peso das profundezas em terra firme: fora da água durante o efeito, você fica Ensopado e Manco (−3 m de deslocamento).",
      conditionsRisk: ["ensopado", "manco"]
    }),
    makeDrink({
      num: 50, id: "exo_reserva_coroa_eterna", name: "Reserva Imperial da Coroa Eterna", category: "exoticos",
      grade: 5, pricePo: 60, tavernTier: 5, craftDC: 19, craftMinutes: 480, craftTimeLabel: "8 horas",
      fruits: { fru_uva: 3, fru_figo: 2, fru_roma: 2 }, commons: { com_mel: 3, com_especiarias: 2, com_cacau_cafe: 1 }, herbs: { branco: 2, preto: 2, vermelho: 1 },
      unidentifiedName: "Garrafa Real de Cristal com Selo de Ouro",
      surfaceDesc: "Destilado lendário de cor rubi-dourada que perfuma o ar como uma adega secular.",
      duration: "10 minutos",
      effect: "Concede 4d6 + 6 PV Temporários, Vantagem em todos os testes de atributo e +2 em jogadas de ataque por 10 minutos!",
      consequence: "Preço da glória: ao fim dos 10 minutos, faz TR CON CD 18; em falha sobe 2 estágios de Embriaguez e ganha +1 Exaustão (em sucesso, +1 estágio e fica Vulnerável por 1 rodada).",
      conditionsRisk: ["vulneravel"]
    })
  ];

  /* --------------------------------------------------------------------------
     5. INDEXAÇÃO & UTILITÁRIOS INTERNOS
     -------------------------------------------------------------------------- */
  const BY_ID = {};
  const BY_NORM_NAME = {};
  const STARTER_IDS = [];

  DRINKS_LIST.forEach((d) => {
    BY_ID[d.id] = d;
    BY_NORM_NAME[hub.norm(d.name)] = d;
    if (d.isStarterDefault) STARTER_IDS.push(d.id);
  });

  function getById(id) { return BY_ID[id] || null; }
  function getPantryById(id) { return PANTRY_BY_ID[id] || null; }

  function findByName(name) {
    const n = hub.norm(name);
    if (!n) return null;
    if (BY_NORM_NAME[n]) return BY_NORM_NAME[n];
    return DRINKS_LIST.find((d) => n.includes(hub.norm(d.name))) || null;
  }

  function recordInDice(payload) {
    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.recordExternalRoll === "function") {
      global.LIVRO_ALMA_DICE.recordExternalRoll(payload);
    }
  }

  function getCurrentDay() {
    const st = global.LIVRO_ALMA_STORE;
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    return (camp && camp.time && Number(camp.time.day)) || 1;
  }

  function formatPantryMapText(map, multiplier) {
    const mult = Math.max(1, Number(multiplier) || 1);
    const parts = [];
    Object.keys(map || {}).forEach((id) => {
      const q = (Number(map[id]) || 0) * mult;
      if (q <= 0) return;
      const obj = PANTRY_BY_ID[id];
      parts.push(`${q}× ${obj ? `${obj.icon} ${obj.name}` : id}`);
    });
    return parts.join(" + ");
  }

  function formatHerbsText(herbsMap, multiplier) {
    const mult = Math.max(1, Number(multiplier) || 1);
    const parts = [];
    Object.keys(herbsMap || {}).forEach((k) => {
      const q = (Number(herbsMap[k]) || 0) * mult;
      if (q <= 0) return;
      parts.push(`${q}× ${k[0].toUpperCase()}${k.slice(1)}`);
    });
    return parts.join(" + ") || "Nenhum";
  }

  function scaleMap(map, mult) {
    const out = {};
    const m = Math.max(1, Number(mult) || 1);
    Object.keys(map || {}).forEach((k) => {
      const q = (Number(map[k]) || 0) * m;
      if (q > 0) out[k] = q;
    });
    return out;
  }

  function getRecipeIngredientsCostPo(drinkOrId, multiplier) {
    const d = typeof drinkOrId === "string" ? getById(drinkOrId) : drinkOrId;
    if (!d) return 0;
    const mult = Math.max(1, Number(multiplier) || 1);
    let sum = 0;
    [d.fruits, d.commons].forEach((m) => {
      Object.keys(m || {}).forEach((id) => {
        const obj = PANTRY_BY_ID[id];
        if (obj) sum += (Number(m[id]) || 0) * mult * (Number(obj.costPo) || 0);
      });
    });
    return Math.round(sum * 100) / 100;
  }

  /* --------------------------------------------------------------------------
     6. TRAVA DUPLA, RECEITAS CONHECIDAS (10 INICIAIS + 40 ZERO-SPOILER)
     -------------------------------------------------------------------------- */
  function isDwarfOrAlcoholResistant(profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.character) return false;
    const sp = hub.norm(p.character.speciesId);
    if (sp === "anao" || sp === "duergar" || sp === "yuan_ti" || sp === "yuan-ti") return true;
    const res = (p.character.damageProfile && p.character.damageProfile.resistances) || [];
    return res.some((r) => hub.norm(r).includes("veneno") || hub.norm(r).includes("poison"));
  }

  function checkBrewerAccess(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const reasons = [];
    if (!p || !p.character) return { ok: false, hasProf: false, hasPhys: false, reasons: ["Selecione um personagem."] };

    const hasProf = hub.hasToolProficiency(p, "suprimentos_cervejeiro");
    const hasPhys = hub.hasPhysicalToolInInventory(p, "suprimentos_cervejeiro");
    if (!hasProf) reasons.push("Exige proficiência em Suprimentos de Cervejeiro.");
    if (opts.checkInventory !== false && !hasPhys) {
      reasons.push("Você precisa portar Suprimentos de Cervejeiro no Inventário.");
    }
    return { ok: reasons.length === 0, hasProf, hasPhys, requiredToolId: "suprimentos_cervejeiro", reasons };
  }

  function getKnownDrinks(profile) {
    return hub.getKnownRecipes("cervejeiro", profile);
  }

  function ensureKnownDrinks(profile) {
    return hub.ensureKnownRecipes("cervejeiro", profile);
  }

  function knowsDrink(drinkId, profile) {
    return getKnownDrinks(profile).includes(drinkId);
  }

  function getRecipeAllowanceSummary(profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.character) {
      return { eligible: false, starterPicks: 0, milestonePicks: 0, totalFreePicks: 0, nonDefaultKnown: 0, remainingFreePicks: 0 };
    }
    const access = checkBrewerAccess(p, { checkInventory: false });
    if (!access.hasProf && !hub.isGmUnlocked()) {
      return { eligible: false, starterPicks: 0, milestonePicks: 0, totalFreePicks: 0, nonDefaultKnown: 0, remainingFreePicks: 0 };
    }
    const attrs = hub.getEffectiveAttrs(p);
    const bestMod = Math.max(hub.getMod(attrs.INT), hub.getMod(attrs.SAB));
    const dwarfBonus = hub.norm(p.character.speciesId) === "anao" ? 2 : 0;
    const cookBonus = hub.getClassLevel(p, "cozinheiro") >= 1 ? 1 : 0;
    const starterPicks = Math.max(2, 2 + bestMod) + dwarfBonus + cookBonus;
    const milestonePicks = [5, 9, 13, 17].filter((m) => hub.getTotalLevel(p) >= m).length * 2;
    const totalFreePicks = starterPicks + milestonePicks;
    const known = getKnownDrinks(p);
    const nonDefaultKnown = known.filter((id) => !STARTER_IDS.includes(id)).length;
    return {
      eligible: true,
      starterPicks,
      milestonePicks,
      totalFreePicks,
      nonDefaultKnown,
      remainingFreePicks: Math.max(0, totalFreePicks - nonDefaultKnown)
    };
  }

  function learnDrink(drinkId, sourceLabel, profile) {
    return hub.learnRecipe("cervejeiro", drinkId, sourceLabel || "Receita de Cervejeiro", profile);
  }

  /* --------------------------------------------------------------------------
     7. DESPENSA DO CERVEJEIRO (FRUTAS & INSUMOS COMUNS NO INVENTÁRIO)
     -------------------------------------------------------------------------- */
  function getPantryStockCount(ingredientId, profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) return 0;
    return p.inventory.items
      .filter((it) => it && it.subType === "brewer_ingredient" && it.ingredientId === ingredientId)
      .reduce((acc, it) => acc + Math.max(0, Number(it.qty) || 0), 0);
  }

  function addPantryItemToInventory(ingredientId, qty, profile) {
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    const ing = PANTRY_BY_ID[ingredientId];
    if (!p || !st || !ing) return null;
    return st.addItemToInventory({
      name: `${ing.icon} ${ing.name}`,
      category: "material",
      subType: "brewer_ingredient",
      ingredientId: ing.id,
      ingredientKind: ing.kind,
      qty: Math.max(1, parseInt(qty, 10) || 1),
      weightKg: 0.1,
      valuePo: ing.costPo,
      containerId: "cont_mochila",
      desc: `[Cervejeiro • ${ing.kind === "fruit" ? "Fruta" : "Insumo Comum"}] ${ing.desc}`
    }, p);
  }

  function buyPantryItem(ingredientId, qty, profile) {
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    const econ = global.LIVRO_ALMA_ECONOMY;
    const ing = PANTRY_BY_ID[ingredientId];
    const count = Math.max(1, parseInt(qty, 10) || 1);
    if (!p || !st || !ing) return { ok: false, reason: "Ingrediente inválido." };

    const totalCostPo = Math.round(ing.costPo * count * 100) / 100;
    if (totalCostPo > 0 && !hub.isGmUnlocked()) {
      const pay = econ && typeof econ.spendMoney === "function"
        ? econ.spendMoney(totalCostPo, "po", { profile: p, reason: "cervejeiro:buy-pantry", label: `${count}× ${ing.name}` })
        : st.spendMoney(totalCostPo, "po", { profile: p, reason: "cervejeiro:buy-pantry" });
      if (!pay.ok) return pay;
    }

    addPantryItemToInventory(ing.id, count, p);
    st.save("cervejeiro:buy-pantry");
    return { ok: true, ingredient: ing, qty: count, totalCostPo, summary: `🛒 Comprou ${count}× ${ing.name} (${totalCostPo.toLocaleString("pt-BR")} po).` };
  }

  function consumePantryMap(profile, ingMap) {
    const p = hub.getProfile(profile);
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) return false;
    Object.keys(ingMap || {}).forEach((id) => {
      let rem = Math.max(0, parseInt(ingMap[id], 10) || 0);
      for (let i = 0; i < p.inventory.items.length && rem > 0; i++) {
        const it = p.inventory.items[i];
        if (it && it.subType === "brewer_ingredient" && it.ingredientId === id && (Number(it.qty) || 0) > 0) {
          const take = Math.min(Number(it.qty), rem);
          it.qty -= take;
          rem -= take;
        }
      }
    });
    p.inventory.items = p.inventory.items.filter((x) => x && (Number(x.qty) || 0) > 0);
    return true;
  }

  function checkPantryStock(drink, profile, multiplier) {
    const mult = Math.max(1, Number(multiplier) || 1);
    const missing = [];
    const needed = {};
    let missingCostPo = 0;

    [drink.fruits, drink.commons].forEach((src) => {
      Object.keys(src || {}).forEach((id) => {
        const req = (Number(src[id]) || 0) * mult;
        if (req <= 0) return;
        needed[id] = (needed[id] || 0) + req;
        const have = getPantryStockCount(id, profile);
        if (have < req) {
          const def = req - have;
          const obj = PANTRY_BY_ID[id];
          missing.push(`${def}× ${obj ? obj.name : id}`);
          if (obj) missingCostPo += def * (Number(obj.costPo) || 0);
        }
      });
    });

    return { ok: missing.length === 0, missing, needed, missingCostPo: Math.round(missingCostPo * 100) / 100 };
  }

  function buyMissingPantryForDrink(drinkId, profile, multiplier) {
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    const econ = global.LIVRO_ALMA_ECONOMY;
    const drink = getById(drinkId);
    if (!p || !st || !drink) return { ok: false, reason: "Receita inválida." };

    const chk = checkPantryStock(drink, p, multiplier || 1);
    if (chk.ok) return { ok: true, boughtCount: 0, totalCostPo: 0, summary: "Todos os insumos comuns e frutas já estão na despensa." };

    if (chk.missingCostPo > 0 && !hub.isGmUnlocked()) {
      const pay = econ && typeof econ.spendMoney === "function"
        ? econ.spendMoney(chk.missingCostPo, "po", { profile: p, reason: "cervejeiro:buy-bundle", label: `Insumos p/ ${drink.name}` })
        : st.spendMoney(chk.missingCostPo, "po", { profile: p, reason: "cervejeiro:buy-bundle" });
      if (!pay.ok) return pay;
    }

    let boughtCount = 0;
    Object.keys(chk.needed).forEach((id) => {
      const def = chk.needed[id] - getPantryStockCount(id, p);
      if (def > 0) {
        addPantryItemToInventory(id, def, p);
        boughtCount += def;
      }
    });

    st.save("cervejeiro:buy-missing-bundle");
    return {
      ok: true,
      boughtCount,
      totalCostPo: chk.missingCostPo,
      summary: `🛒 Comprou ${boughtCount} insumo(s) faltante(s) para ${drink.name} por ${chk.missingCostPo.toLocaleString("pt-BR")} po!`
    };
  }

  /* --------------------------------------------------------------------------
     8. MOTOR DE FERMENTAÇÃO EM LOTE, ESTUDO & MATURAÇÃO PELO RELÓGIO
     -------------------------------------------------------------------------- */
  function getBrewCheckBonus(profile, preferredAttr) {
    const p = hub.getProfile(profile);
    const attrs = hub.getEffectiveAttrs(p);
    const bp = hub.getBP(p);
    const attr = (preferredAttr === "INT" || preferredAttr === "SAB")
      ? preferredAttr
      : ((Number(attrs.SAB) || 10) >= (Number(attrs.INT) || 10) ? "SAB" : "INT");
    const hasProf = checkBrewerAccess(p, { checkInventory: false }).hasProf;
    return {
      attr,
      mod: hub.getMod(attrs[attr]),
      bonus: hub.getMod(attrs[attr]) + (hasProf ? bp : 0),
      isDwarf: hub.norm(p && p.character && p.character.speciesId) === "anao"
    };
  }

  function canBrewDrink(drinkId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const drink = getById(drinkId);
    if (!p || !drink) return { ok: false, reasons: ["Receita ou personagem inválido."], drink: null };

    const mult = opts.batchMode === "barrilete" ? 2 : 1;
    const reasons = [];
    const gm = hub.isGmUnlocked();

    if (!gm) {
      const access = checkBrewerAccess(p, opts);
      if (!access.ok) reasons.push(...access.reasons);
      if (!opts.ignoreKnownCheck && !knowsDrink(drink.id, p)) {
        reasons.push("Receita desconhecida (aprenda, estude 1h ou leia Pergaminho QR).");
      }
    }

    const pantryChk = checkPantryStock(drink, p, mult);
    const scaledHerbs = scaleMap(drink.herbs, mult);
    const herbChk = Object.keys(scaledHerbs).length
      ? hub.checkHerbStockForRecipe(p.inventory && p.inventory.herbs, scaledHerbs, p, opts)
      : { ok: true, missing: [], plan: {} };

    if (opts.consumeStock !== false) {
      if (!pantryChk.ok) reasons.push(`Faltam Frutas/Insumos: ${pantryChk.missing.join(", ")}`);
      if (!herbChk.ok) reasons.push(`Faltam Ramos: ${herbChk.missing.join(", ")}`);
    }

    return { ok: reasons.length === 0, reasons, drink, mult, pantryChk, herbChk };
  }

  function rollBrewDrink(drinkId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    const chk = canBrewDrink(drinkId, p, opts);
    if (!chk.ok || !st) {
      return { ok: false, success: false, reason: (chk.reasons || ["Fermentação indisponível."]).join(" • ") };
    }

    const drink = chk.drink;
    const mult = chk.mult;
    const matKey = MATURATION_TIERS[opts.maturation] ? opts.maturation : "jovem";
    const matObj = MATURATION_TIERS[matKey];
    const bonusInfo = getBrewCheckBonus(p, opts.attr);

    const r1 = hub.rollDie(20);
    const r2 = bonusInfo.isDwarf ? hub.rollDie(20) : r1; // Anões têm Vantagem na fermentação!
    const d20 = Math.max(r1, r2);
    const isCrit = d20 === 20;
    const isFumble = d20 === 1;
    const total = d20 + bonusInfo.bonus;
    const success = hub.isGmUnlocked() || isCrit || (!isFumble && total >= drink.craftDC);
    const failMargin = success ? 0 : (drink.craftDC - total);

    if (opts.consumeStock !== false) {
      consumePantryMap(p, chk.pantryChk.needed);
      const scaledHerbs = scaleMap(drink.herbs, mult);
      if (Object.keys(scaledHerbs).length && (success || isFumble || failMargin >= 5)) {
        hub.consumeHerbStock(p, scaledHerbs, opts);
      }
    }

    const baseDoses = (Number(drink.batchDoses) || 4) * mult;
    let dosesCreated = 0;
    let finalMatKey = matKey;

    if (success) {
      dosesCreated = isCrit ? baseDoses + 2 : baseDoses;
      if (isCrit && finalMatKey === "jovem") finalMatKey = "maturado";
      const finalMat = MATURATION_TIERS[finalMatKey];
      const curDay = getCurrentDay();
      const readyAtDay = curDay + (isCrit && matKey === "jovem" ? 0 : finalMat.days);
      const unitValuePo = Math.round(drink.pricePo * finalMat.priceMult * 100) / 100;
      const effectiveSaveDC = Math.max(8, drink.saveDC + finalMat.dcMod);
      const tagStr = [
        `Grau ${drink.gradeRoman}`,
        finalMatKey !== "jovem" ? (readyAtDay > curDay ? `${finalMat.label} — Pronto Dia ${readyAtDay}` : `${finalMat.label}`) : "Jovem"
      ].join(" • ");

      st.addItemToInventory({
        name: `${drink.name} (${tagStr})`,
        category: "consumable",
        subType: "alcoholic_drink",
        drinkId: drink.id,
        alcoholGrade: drink.grade,
        saveDC: effectiveSaveDC,
        maturation: finalMatKey,
        readyAtDay,
        qty: dosesCreated,
        weightKg: drink.weightKg,
        valuePo: unitValuePo,
        containerId: "cont_mochila",
        desc: `[${CATEGORIES[drink.category].label} • ${tagStr} • CD Embriaguez ${effectiveSaveDC}] EFEITO (${drink.duration}): ${drink.effect} | CONSEQUÊNCIA: ${drink.consequence}`
      }, p);
    }

    recordInDice({
      label: `Fermentação: ${drink.name}`,
      source: "Bancada Cervejeiro",
      expression: bonusInfo.isDwarf ? `2d20kh1+${bonusInfo.bonus}` : `1d20+${bonusInfo.bonus}`,
      total,
      breakdown: `[${d20}] +${bonusInfo.bonus} vs CD ${drink.craftDC} → ${isCrit ? `20 NAT (${dosesCreated} doses!)` : (success ? `Sucesso (${dosesCreated} doses)` : "Lote azedou")}`,
      isCrit,
      isFumble
    });

    if (opts.advanceTime && drink.craftMinutes > 0 && global.LIVRO_ALMA_TIME && typeof global.LIVRO_ALMA_TIME.advanceMinutes === "function") {
      global.LIVRO_ALMA_TIME.advanceMinutes(drink.craftMinutes * mult, { reason: "cervejeiro:brew" });
    }

    st.save("cervejeiro:brewed");
    const summary = isCrit
      ? `🌟 20 NATURAL (Safra Prima)! Lote perfeito: ${dosesCreated} doses de ${drink.name} adicionadas à mochila!`
      : (success
        ? `🍺 Lote pronto (${d20}+${bonusInfo.bonus}=${total} vs CD ${drink.craftDC}): ${dosesCreated} doses de ${drink.name} (${matObj.label}) guardadas na mochila!`
        : (failMargin >= 5 || isFumble
          ? `💥 Fermentação azedou (${total} vs CD ${drink.craftDC}): insumos e ramos perdidos.`
          : `⚠️ Lote falhou (${total} vs CD ${drink.craftDC}): frutas/grãos perdidos, mas os Ramos Herbais foram salvos!`));

    return { ok: true, success, isCrit, isFumble, d20, total, craftDC: drink.craftDC, dosesCreated, summary, drink };
  }

  function rollStudyDrink(drinkId, profile, options) {
    const p = hub.getProfile(profile);
    const drink = getById(drinkId);
    if (!p || !drink) return { ok: false, reason: "Receita inválida." };
    const access = checkBrewerAccess(p, options);
    if (!access.ok && !hub.isGmUnlocked()) return { ok: false, reason: access.reasons.join(" • ") };
    if (knowsDrink(drink.id, p)) return { ok: false, reason: `Você já conhece a receita de ${drink.name}.` };

    const bonusInfo = getBrewCheckBonus(p);
    const r1 = hub.rollDie(20);
    const r2 = bonusInfo.isDwarf ? hub.rollDie(20) : r1;
    const d20 = Math.max(r1, r2);
    const total = d20 + bonusInfo.bonus;
    const success = d20 === 20 || (d20 !== 1 && total >= drink.craftDC);

    recordInDice({
      label: `Estudo de Receita: ${drink.name}`,
      source: "Bancada Cervejeiro",
      expression: bonusInfo.isDwarf ? `2d20kh1+${bonusInfo.bonus}` : `1d20+${bonusInfo.bonus}`,
      total,
      breakdown: `[${d20}] +${bonusInfo.bonus} vs CD ${drink.craftDC} → ${success ? "Receita aprendida!" : "Inconclusivo"}`,
      isCrit: d20 === 20,
      isFumble: d20 === 1
    });

    if (global.LIVRO_ALMA_TIME && typeof global.LIVRO_ALMA_TIME.advanceHours === "function") {
      global.LIVRO_ALMA_TIME.advanceHours(1, { reason: "cervejeiro:study" });
    }

    if (success) learnDrink(drink.id, "Decifrada por Estudo na Bancada", p);
    return {
      ok: true,
      success,
      d20,
      total,
      craftDC: drink.craftDC,
      drink,
      summary: success
        ? `📖 Estudo concluído (${total} vs CD ${drink.craftDC})! Receita de ${drink.name} desbloqueada!`
        : `📖 Estudo inconclusivo (${total} vs CD ${drink.craftDC}) — tente novamente após outra hora de testes.`
    };
  }

  /* --------------------------------------------------------------------------
     9. SIMULADOR DE DEGUSTAÇÃO, ESCALA DE EMBRIAGUEZ & CARDÁPIO DE TAVERNA
     -------------------------------------------------------------------------- */
  function getIntoxicationState(profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.character) return { level: 0, stage: INTOXICATION_STAGES[0], day: 1, hangover: false };
    if (!p.character.classState || typeof p.character.classState !== "object") p.character.classState = {};
    const cs = p.character.classState;
    const curDay = getCurrentDay();

    if (cs.intoxicationDay != null && Number(cs.intoxicationDay) < curDay && (Number(cs.intoxicationLevel) || 0) > 0) {
      const hadSevere = Number(cs.intoxicationLevel) >= 3;
      cs.intoxicationLevel = 0;
      cs.intoxicationDay = curDay;
      cs.hangoverActive = hadSevere;
    }

    const lvl = Math.max(0, Math.min(4, parseInt(cs.intoxicationLevel, 10) || 0));
    return {
      level: lvl,
      stage: INTOXICATION_STAGES[lvl] || INTOXICATION_STAGES[0],
      day: cs.intoxicationDay || curDay,
      hangover: Boolean(cs.hangoverActive)
    };
  }

  function setIntoxicationLevel(newLevel, profile) {
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    if (!p || !p.character) return getIntoxicationState(p);
    if (!p.character.classState) p.character.classState = {};
    p.character.classState.intoxicationLevel = Math.max(0, Math.min(4, parseInt(newLevel, 10) || 0));
    p.character.classState.intoxicationDay = getCurrentDay();
    if (p.character.classState.intoxicationLevel === 0) p.character.classState.hangoverActive = false;
    if (st) st.save("cervejeiro:intoxication");
    return getIntoxicationState(p);
  }

  function rollDrinkConsumption(drinkOrItemId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    if (!p || !p.character) return { ok: false, reason: "Nenhum personagem ativo." };

    let invItem = null;
    let drink = null;
    if (typeof drinkOrItemId === "string") {
      invItem = ((p.inventory && p.inventory.items) || []).find((it) => it && it.id === drinkOrItemId && it.subType === "alcoholic_drink") || null;
      drink = invItem ? getById(invItem.drinkId) : getById(drinkOrItemId);
    } else if (drinkOrItemId && drinkOrItemId.drinkId) {
      invItem = drinkOrItemId;
      drink = getById(drinkOrItemId.drinkId);
    } else {
      drink = drinkOrItemId;
    }

    if (!drink) return { ok: false, reason: "Bebida não encontrada." };

    const curDay = getCurrentDay();
    const matured = invItem ? (curDay >= (Number(invItem.readyAtDay) || 0)) : true;
    const matKey = (invItem && matured && MATURATION_TIERS[invItem.maturation]) ? invItem.maturation : "jovem";
    const matObj = MATURATION_TIERS[matKey];

    if (opts.consumeDose !== false && invItem && (Number(invItem.qty) || 0) > 0) {
      invItem.qty -= 1;
      p.inventory.items = p.inventory.items.filter((x) => x && (Number(x.qty) || 0) > 0);
    }

    const attrs = hub.getEffectiveAttrs(p);
    const conMod = hub.getMod(attrs.CON);
    const hasConSaveProf = Array.isArray(p.character.saveProfs) && p.character.saveProfs.includes("CON");
    const saveBonus = conMod + (hasConSaveProf ? hub.getBP(p) : 0);
    const hasAdv = isDwarfOrAlcoholResistant(p);
    const dc = Math.max(8, drink.saveDC + matObj.dcMod);

    const r1 = hub.rollDie(20);
    const r2 = hasAdv ? hub.rollDie(20) : r1;
    const d20 = Math.max(r1, r2);
    const total = d20 + saveBonus;
    const passed = d20 === 20 || (d20 !== 1 && total >= dc);

    const prevState = getIntoxicationState(p);
    let stepDelta = 0;
    if (!passed) {
      stepDelta = (drink.grade >= 5 && (dc - total) >= 5) ? 2 : 1;
    }
    const nextState = setIntoxicationLevel(prevState.level + stepDelta, p);

    recordInDice({
      label: `Degustação: ${drink.name} (TR CON)`,
      source: "Bancada Cervejeiro",
      expression: hasAdv ? `2d20kh1+${saveBonus}` : `1d20+${saveBonus}`,
      total,
      breakdown: `[${d20}] +${saveBonus} vs CD ${dc} → ${passed ? "Resistiu à embriaguez!" : `Subiu p/ ${nextState.stage.name} (Nv.${nextState.level})`}`,
      isCrit: d20 === 20,
      isFumble: d20 === 1
    });

    if (st) st.save("cervejeiro:consumed");
    return {
      ok: true,
      drink,
      maturation: matObj,
      matured,
      d20,
      hasAdv,
      saveBonus,
      total,
      dc,
      passed,
      intoxication: nextState,
      summary: `🍻 Bebeu ${drink.name} (${matObj.label}) • TR CON ${total} vs CD ${dc}: ${passed ? "manteve a sobriedade" : `ficou ${nextState.stage.name} (Estágio ${nextState.level}/4)`}!`
    };
  }

  function filterDrinks(filters, profile) {
    const f = filters || {};
    const q = hub.norm(f.query || "");
    const p = hub.getProfile(profile);
    return DRINKS_LIST.filter((d) => {
      if (f.category && f.category !== "all" && d.category !== f.category) return false;
      if (f.grade && f.grade !== "all" && String(d.grade) !== String(f.grade)) return false;
      if (f.knownOnly && !knowsDrink(d.id, p)) return false;
      if (f.unknownOnly && knowsDrink(d.id, p)) return false;
      if (q && !hub.norm(`${d.name} ${d.effect} ${d.consequence} ${d.surfaceDesc}`).includes(q)) return false;
      return true;
    });
  }

  /**
   * Fornece bebidas compatíveis para o Gerador de Cardápio de Tavernas (Lote 5).
   */
  function getDrinksForTavernTier(qualityTier) {
    const t = Math.max(1, Math.min(5, parseInt(qualityTier, 10) || 2));
    return DRINKS_LIST.filter((d) => d.tavernTier <= t);
  }

  function buildFormulaQrPayload(drinkId, note) {
    const d = getById(drinkId);
    if (!d) return null;
    const ingParts = [
      formatPantryMapText(d.fruits),
      formatPantryMapText(d.commons),
      `Ramos: ${formatHerbsText(d.herbs)}`
    ].filter(Boolean).join(" • ");
    return {
      kind: "receita_bebida",
      drinkId: d.id,
      title: `Receita de Cervejeiro: ${d.name}`,
      author: "Mestre / Taverneiro",
      body: `[${CATEGORIES[d.category].label} • Grau ${d.gradeRoman} • CD ${d.craftDC}] ${ingParts}. EFEITO: ${d.effect} | CONSEQUÊNCIA: ${d.consequence}${note ? ` — Nota: ${note}` : ""}`,
      addQuest: false
    };
  }

  function applyFormulaQrPayload(payload, profile) {
    if (!payload || payload.kind !== "receita_bebida" || !payload.drinkId) {
      return { ok: false, reason: "Pacote QR de receita de cervejeiro inválido." };
    }
    return learnDrink(payload.drinkId, payload.author ? `Pergaminho QR (${payload.author})` : "Pergaminho QR", profile);
  }

  /* --------------------------------------------------------------------------
     10. REGISTRO NA CENTRAL DE BANCADAS & EXPORTAÇÃO `LIVRO_ALMA_CERVEJEIRO`
     -------------------------------------------------------------------------- */
  hub.registerRecipeDomain("cervejeiro", {
    label: "Suprimentos de Cervejeiro",
    catalog: DRINKS_LIST,
    byId: BY_ID,
    starterDefaults: STARTER_IDS, // 10 receitas iniciais (2 por categoria); 40 Zero-Spoiler
    benchKey: "cervejeiro",
    computeAllowance: getRecipeAllowanceSummary
  });

  const CERVEJEIRO_API = {
    VERSION: "7.0.0",
    name: "Bancada de Cervejeiro",
    icon: "🍺",
    order: 7,
    requiredToolIds: ["suprimentos_cervejeiro"],
    CATEGORIES,
    ALCOHOL_GRADES,
    INTOXICATION_STAGES,
    MATURATION_TIERS,
    FRUITS,
    COMMON_INGREDIENTS,
    PANTRY_LIST,
    PANTRY_BY_ID,
    STARTER_IDS,
    LIST: DRINKS_LIST,
    BY_ID,
    COUNTS: {
      total: DRINKS_LIST.length,
      starters: STARTER_IDS.length,
      zeroSpoiler: DRINKS_LIST.length - STARTER_IDS.length,
      fruits: FRUITS.length,
      commons: COMMON_INGREDIENTS.length
    },
    checkAccess: checkBrewerAccess,
    checkBrewerAccess,
    isDwarfOrAlcoholResistant,
    getById,
    getPantryById,
    findByName,
    formatPantryMapText,
    formatHerbsText,
    getRecipeIngredientsCostPo,
    getKnownDrinks,
    ensureKnownDrinks,
    knowsDrink,
    getRecipeAllowanceSummary,
    learnDrink,
    getPantryStockCount,
    addPantryItemToInventory,
    buyPantryItem,
    checkPantryStock,
    buyMissingPantryForDrink,
    getBrewCheckBonus,
    canBrewDrink,
    rollBrewDrink,
    rollStudyDrink,
    getIntoxicationState,
    setIntoxicationLevel,
    rollDrinkConsumption,
    filterDrinks,
    getDrinksForTavernTier,
    buildFormulaQrPayload,
    applyFormulaQrPayload
  };

  hub.registerBench("cervejeiro", CERVEJEIRO_API);
  global.LIVRO_ALMA_CERVEJEIRO = CERVEJEIRO_API;
})(window);
