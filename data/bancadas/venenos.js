/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 1, ENTREGA 1.2: BANCADA 4 — VENENOS (60 FÓRMULAS)
   Arquivo: data/bancadas/venenos.js
   Dependência: data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
   Conteúdo v7.0:
     - 60 Venenos (4 Clássicos + 14 DMG 2024 + 12 Inéditos v4 + 30 Expansão v7)
     - 60 Ingredientes Toxicológicos Especiais com lista `creatures` p/ Extrator
     - 16 Venenos Ilegais (8 originais + 8 inéditos) ligados à Multa 10×
     - Sinergia direta com as 11 Condições Humanoides e Teste de Dureza
     - Trava dupla (proficiência + posse física do Kit de Venenos), Ramo Marrom
       restrito a Curandeiro Nv. 10+, Toxicologia do Curandeiro e registro na
       Central de Rolagens 5.5e (`LIVRO_ALMA_DICE`)
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_BANCADAS;
  if (!hub || typeof hub.registerBench !== "function") {
    console.error("LIVRO_ALMA_BANCADAS não encontrado. Carregue registro-bancadas.js antes de venenos.js.");
    return;
  }

  const FINE_MULTIPLIER = 10;

  /* --------------------------------------------------------------------------
     1. METADADOS DE RAMOS, APLICAÇÃO & ALERTAS PREVENTIVOS (16 ILEGAIS)
     -------------------------------------------------------------------------- */
  const HERB_META = {
    amarelo:  { id: "amarelo",  label: "Amarelo",  costPo: 5,   rarity: "comum" },
    verde:    { id: "verde",    label: "Verde",    costPo: 5,   rarity: "comum" },
    laranja:  { id: "laranja",  label: "Laranja",  costPo: 5,   rarity: "comum" },
    roxo:     { id: "roxo",     label: "Roxo",     costPo: 5,   rarity: "comum" },
    vermelho: { id: "vermelho", label: "Vermelho", costPo: 50,  rarity: "incomum" },
    azul:     { id: "azul",     label: "Azul",     costPo: 50,  rarity: "incomum" },
    branco:   { id: "branco",   label: "Branco",   costPo: 150, rarity: "raro" },
    preto:    { id: "preto",    label: "Preto",    costPo: 150, rarity: "raro" },
    marrom:   { id: "marrom",   label: "Marrom (Raiz Coringa — Curandeiro Nv.10+)", costPo: 1, rarity: "especial", exclusiveCurandeiro: true }
  };

  const APPLICATION_TYPES = {
    ferimento: { id: "ferimento", label: "Ferimento", icon: "🗡️", badgeClass: "badge-wax",
      usage: "Ação Bônus (5.5e): cobre 1 arma Cortante/Perfurante ou até 3 munições (1 min ou até causar dano; dobra em Virestal/Quitina)." },
    ingestao:  { id: "ingestao",  label: "Ingestão",  icon: "🍷", badgeClass: "badge-arcane",
      usage: "Precisa ser engolido em comida ou bebida (dose inteira)." },
    inalacao:  { id: "inalacao",  label: "Inalação",  icon: "💨", badgeClass: "badge-steel",
      usage: "Ação Utilizar: libera pó ou gás em cubo de 1,5 m (arremessável a 6 m); prender a respiração não protege." },
    contato:   { id: "contato",   label: "Contato",   icon: "🧤", badgeClass: "badge-gold",
      usage: "Ação Utilizar: aplicado sobre objeto ou superfície; afeta a 1ª criatura que tocar com pele exposta." }
  };

  const LEGALITY_TIERS = {
    legal: {
      id: "legal", illegal: false, degree: 0,
      label: "Legal / Controlado", shortLabel: "Legal", icon: "✅", badgeClass: "badge-emerald",
      penaltySummary: "Posse permitida para caça, defesa ou ofício de boticário."
    },
    ilegal_1: {
      id: "ilegal_1", illegal: true, degree: 1,
      label: "⚠️ Cuidado — Ilegal Grau I (Risco de Multa 10× ou Prisão)", shortLabel: "⚠️ Ilegal (Grau I)", icon: "⚠️", badgeClass: "badge-gold",
      penaltySummary: "Aviso preventivo: substância proibida. SE for pego portando em vistoria da guarda, ficará sujeito a confisco + multa de 10× o valor da dose (ou detenção de 1d4 semanas). A vistoria e a reação acontecem na mesa presencial."
    },
    ilegal_2: {
      id: "ilegal_2", illegal: true, degree: 2,
      label: "⚠️ Cuidado Extremo — Ilegal Grau II (Risco de Prisão + Multa 10×)", shortLabel: "⚠️ Ilegal (Grau II)", icon: "☠️", badgeClass: "badge-wax",
      penaltySummary: "Aviso de cautela extrema (Crime Hediondo / Arma de Regicídio): SE for pego portando em vistoria, a pena prevista é confisco + prisão para julgamento + multa de 10× o valor por dose. A condução da cena fica inteiramente para a mesa presencial."
    }
  };

  const POISON_GROUPS = {
    classico:    { id: "classico",    label: "Clássicos da Campanha (4)",  icon: "🧪" },
    dmg2024:     { id: "dmg2024",     label: "Guia do Mestre 2024 (14)",   icon: "📖" },
    inedito:     { id: "inedito",     label: "Inéditos da Campanha (12)",  icon: "☠️" },
    expansao_v7: { id: "expansao_v7", label: "Expansão v7.0 — Tático (30)", icon: "⚗️" }
  };

  /* --------------------------------------------------------------------------
     2. 60 INGREDIENTES ESPECIAIS (30 ORIGINAIS + 30 v7.0 COM MAPA BESTIÁRIO)
     -------------------------------------------------------------------------- */
  const SPECIAL_INGREDIENTS = [
    /* === 30 ORIGINAIS (COM `creatures` P/ EXTRATOR UNIVERSAL DO LOTE 4) === */
    { id: "ing_raiz_amarga",        name: "Suco de Raiz Amarga",                    costPo: 5,   source: "boticario",     crHint: 0,  creatures: ["planta", "arbusto"],
      desc: "Raiz comum usada como base fixadora de venenos simples." },
    { id: "ing_bile_sapo",          name: "Bile de Sapo-Comum",                     costPo: 10,  source: "hibrido",       crHint: 0,  creatures: ["sapo", "ra", "bullywug"],
      desc: "Secreção cáustica leve extraída de anfíbios de brejo." },
    { id: "ing_vesicula_peconha",   name: "Extrato de Vesícula Peçonhenta",         costPo: 25,  source: "extracao",      crHint: 1,  creatures: ["aranha", "vibora", "escorpiao", "cobra"],
      desc: "Extraído de aranhas, víboras ou escorpiões menores." },
    { id: "ing_pocao_cura_base",    name: "Poção de Cura Menor (Base Adulterada)",  costPo: 50,  source: "boticario",     crHint: 0,  creatures: [],
      desc: "Frasco de cura comum corrompido por reagentes sombrios." },
    { id: "ing_sangue_alcool",      name: "Sangue Coagulado em Álcool",             costPo: 20,  source: "boticario",     crHint: 0,  creatures: ["vampiro", "morcego"],
      desc: "Mistura alquímica rubra usada em venenos de ingestão." },
    { id: "ing_orvalho_lunar",      name: "Pó de Língua-de-Prata / Orvalho Lunar",  costPo: 25,  source: "boticario",     crHint: 0,  creatures: ["fada", "driade", "pixie"],
      desc: "Catalisador claro que inibe o raciocínio defensivo." },
    { id: "ing_presa_serpente",     name: "Presa de Serpente Venenosa",             costPo: 30,  source: "extracao",      crHint: 1,  creatures: ["cobra", "serpente", "yuan-ti", "naga"],
      desc: "Extraído de Cobras Venenosas, Yuan-ti ou Nagas." },
    { id: "ing_glandula_carnica",   name: "Glândula de Verme da Carniça",           costPo: 40,  source: "extracao",      crHint: 2,  creatures: ["verme da carnica", "carrion crawler", "caranguejo"],
      desc: "Secreção paralisante colhida de Vermes da Carniça ou Caranguejos subterrâneos." },
    { id: "ing_peconha_subterr",    name: "Peçonha de Aranha Subterrânea",          costPo: 45,  source: "extracao",      crHint: 2,  creatures: ["aranha gigante", "aranha", "drider", "drow"],
      desc: "Colhida de Aranhas Gigantes, Driders ou cavernas profundas." },
    { id: "ing_cogumelo_cegante",   name: "Pó de Cogumelo Cegante",                 costPo: 50,  source: "hibrido",       crHint: 2,  creatures: ["fungo", "miconideo", "esporo"],
      desc: "Esporos irritantes de fungos de caverna ou mercado clandestino." },
    { id: "ing_mercurio_palido",    name: "Lodo de Cemitério & Mercúrio Pálido",    costPo: 60,  source: "mercado_negro", crHint: 4,  creatures: ["carnical", "ghoul", "zumbi", "espectro"],
      desc: "Reagente ilícito que impede cicatrização natural." },
    { id: "ing_eter_alquimico",     name: "Destilado de Éter Alquímico",            costPo: 60,  source: "boticario",     crHint: 0,  creatures: ["elemental do ar", "fantasma"],
      desc: "Líquido volátil incolor usado em anestesias e inalação." },
    { id: "ing_raiz_taggit",        name: "Raiz de Taggit Prensada em Óleo",        costPo: 80,  source: "hibrido",       crHint: 3,  creatures: ["planta", "ente", "bruxa"],
      desc: "Raiz oleosa rara que penetra rapidamente pela pele." },
    { id: "ing_resina_othur",       name: "Resina Seca de Othur & Enxofre",         costPo: 100, source: "mercado_negro", crHint: 6,  creatures: ["diabo", "demonio", "elemental do fogo"],
      desc: "Queima liberando fumaça cáustica persistente nos pulmões." },
    { id: "ing_flor_letargo",       name: "Néctar de Flor-do-Letargo",              costPo: 120, source: "hibrido",       crHint: 5,  creatures: ["planta", "bruxa", "fada"],
      desc: "Pólen narcótico raro de pântanos profundos." },
    { id: "ing_ferrao_wyvern",      name: "Bolsa de Ferrão de Wyvern",              costPo: 250, source: "extracao",      crHint: 6,  creatures: ["wyvern", "dragao verde", "draco"],
      desc: "Extraído da cauda de Wyverns (ND 6) ou Dragões Verdes." },
    { id: "ing_orvalho_eclipse",    name: "Orvalho de Lua Nova & Cristal Negro",    costPo: 350, source: "mercado_negro", crHint: 10, creatures: ["sombra", "vampiro", "bruxa da noite", "shadar-kai"],
      desc: "Reagente sombrio que sincroniza toxinas ao ciclo noturno." },
    { id: "ing_glandula_purpura",   name: "Glândula de Verme Púrpura",              costPo: 500, source: "extracao",      crHint: 15, creatures: ["verme purpura", "purple worm"],
      desc: "Extraído do ferrão caudal de um Verme Púrpura (ND 15)." },
    { id: "ing_urtiga_rubra",       name: "Folha Fresca de Urtiga-Rubra",           costPo: 10,  source: "boticario",     crHint: 0,  creatures: ["planta", "praga"],
      desc: "Planta urticante de florestas fechadas." },
    { id: "ing_lingua_sapo",        name: "Extrato de Língua-de-Sapo",              costPo: 20,  source: "hibrido",       crHint: 1,  creatures: ["sapo gigante", "bullywug", "slaad"],
      desc: "Adstringente forte que paralisa as cordas vocais." },
    { id: "ing_esporo_miconideo",   name: "Esporos de Cogumelo Miconídeo",          costPo: 20,  source: "extracao",      crHint: 1,  creatures: ["miconideo", "fungo", "gas spore"],
      desc: "Colhido de Miconídeos ou fungos subterrâneos sonolentos." },
    { id: "ing_ferrao_escorpiao",   name: "Ferrão de Escorpião Gigante",            costPo: 35,  source: "extracao",      crHint: 3,  creatures: ["escorpiao gigante", "escorpiao", "tlincalli"],
      desc: "Extraído de Escorpiões Gigantes (ND 3) em desertos." },
    { id: "ing_bile_basilisco",     name: "Bile de Basilisco ou Cocatriz",          costPo: 75,  source: "extracao",      crHint: 3,  creatures: ["basilisco", "cocatriz", "medusa"],
      desc: "Fluido calcificante extraído de Basiliscos (ND 3) ou Cocatrizes." },
    { id: "ing_polen_alucinogeno",  name: "Pólen de Flor Alucinógena",              costPo: 70,  source: "hibrido",       crHint: 3,  creatures: ["planta", "fada", "pixie", "satiro"],
      desc: "Pó iridescente que destrói o senso de equilíbrio." },
    { id: "ing_saliva_sanguessuga", name: "Saliva de Sanguessuga Gigante",          costPo: 90,  source: "extracao",      crHint: 4,  creatures: ["sanguessuga", "stirge", "vampiro"],
      desc: "Anticoagulante sombrio que bloqueia cura corporal." },
    { id: "ing_lotus_nevoa",        name: "Vinho Envelhecido & Cinza de Lótus",     costPo: 100, source: "boticario",     crHint: 4,  creatures: ["fada", "esfinge", "bruxa"],
      desc: "Destilado aromático que apaga memórias recentes." },
    { id: "ing_bile_quimera",       name: "Bile Ácida de Quimera ou Manticora",     costPo: 160, source: "extracao",      crHint: 6,  creatures: ["quimera", "manticora", "hidra"],
      desc: "Extraído de monstros híbridos de alta vitalidade." },
    { id: "ing_icor_demoniaco",     name: "Icor Demoníaco ou Lodo de Limo",         costPo: 200, source: "extracao",      crHint: 8,  creatures: ["demonio", "corruptor", "pudim negro", "limo"],
      desc: "Fluido profano de Corruptores ou Pudim Negro." },
    { id: "ing_osso_morto_vivo",    name: "Pó de Osso Morto-Vivo & Esporos Negros", costPo: 300, source: "extracao",      crHint: 10, creatures: ["lich", "mumia", "aparicao", "wraith", "morto-vivo"],
      desc: "Reagente necrótico de Liches, Múmias ou Aparições." },
    { id: "ing_sangue_hidra",       name: "Sangue de Hidra ou Salamandra",          costPo: 450, source: "extracao",      crHint: 8,  creatures: ["hidra", "salamandra", "dragao vermelho"],
      desc: "Sangue tóxico fervente extraído de Hidras (ND 8) ou Salamandras." },

    /* === +30 NOVOS INGREDIENTES TOXICOLÓGICOS (EXPANSÃO v7.0 — #31 a #60) === */
    { id: "ing_seiva_arbusto_espinhoso", name: "Seiva Rubra de Praga de Espinhos",  costPo: 20,  source: "extracao",      crHint: 1,  creatures: ["praga", "arbusto", "vinha", "planta"],
      desc: "Seiva anticoagulante extraída de Pragas de Espinhos, Vinhas ou Arbustos Despertos (CD 12)." },
    { id: "ing_muco_sapo_gigante",       name: "Muco Condutor de Sapo Gigante",     costPo: 20,  source: "extracao",      crHint: 1,  creatures: ["sapo gigante", "ra gigante", "bullywug"],
      desc: "Secreção aquosa eletricamente condutiva colhida de Sapos Gigantes ou Bullywugs (CD 12)." },
    { id: "ing_ferrao_vespa_gigante",    name: "Glândula Ígnea de Vespa / Besouro", costPo: 25,  source: "extracao",      crHint: 1,  creatures: ["vespa gigante", "besouro de fogo", "stirge"],
      desc: "Óleo volátil colhido de Vespas Gigantes ou Besouros de Fogo (CD 12)." },
    { id: "ing_olho_coruja_gigante",     name: "Humor Vítreo de Predador Noturno",  costPo: 25,  source: "extracao",      crHint: 1,  creatures: ["coruja gigante", "morcego gigante", "grimlock"],
      desc: "Fluido ocular opalescente colhido de predadores noturnos ou subterrâneos (CD 12)." },
    { id: "ing_mandibula_centopeia",     name: "Mandíbula de Centopeia Gigante",    costPo: 30,  source: "extracao",      crHint: 1,  creatures: ["centopeia gigante", "ankheg", "inseto"],
      desc: "Toxina paralítica de articulações extraída de Centopeias Gigantes ou Ankhegs (CD 12)." },
    { id: "ing_antena_ferrugem",         name: "Pó de Antena de Monstro da Ferrugem", costPo: 35, source: "extracao",     crHint: 1,  creatures: ["monstro da ferrugem", "rust monster", "limo cinzento"],
      desc: "Catalisador oxidante colhido das antenas de um Monstro da Ferrugem (CD 12)." },
    { id: "ing_vesicula_mephit_lama",    name: "Vesícula de Mephit da Lama/Vapor",  costPo: 35,  source: "extracao",      crHint: 1,  creatures: ["mephit", "elemental"],
      desc: "Bolsa gasosa de Mephits que libera fumaça desorientadora (CD 12)." },
    { id: "ing_glandula_harpia",         name: "Glândula Vocal de Harpia",          costPo: 40,  source: "extracao",      crHint: 1,  creatures: ["harpia", "sereia", "banshee"],
      desc: "Extrato da garganta de Harpias capaz de silenciar a fala de quem o ingere (CD 12)." },
    { id: "ing_bolsa_ettercap",          name: "Bolsa de Peçonha de Ettercap",      costPo: 60,  source: "extracao",      crHint: 2,  creatures: ["ettercap", "aranha fase", "aranha gigante"],
      desc: "Peçonha viscosa que enrijece tendões, colhida de Ettercaps ou Aranhas Fase (CD 12)." },
    { id: "ing_nucleo_cubo_gel",         name: "Núcleo Ácido de Cubo Gelatinoso",   costPo: 70,  source: "extracao",      crHint: 2,  creatures: ["cubo gelatinoso", "geleia ocre", "limo"],
      desc: "Gel transparente de altíssima acidez extraído de Cubos Gelatinosos ou Geleias Ocres (CD 12)." },
    { id: "ing_esporo_fungo_violeta",    name: "Esporos Necróticos de Fungo Violeta", costPo: 85, source: "extracao",     crHint: 5,  creatures: ["fungo violeta", "monte vagante", "shambling mound"],
      desc: "Esporos púrpuras que corroem tecidos internos, extraídos de Fungos Violetas (CD 13)." },
    { id: "ing_vesicula_troll",          name: "Vesícula Biliar de Troll",          costPo: 95,  source: "extracao",      crHint: 5,  creatures: ["troll", "ogro", "oni"],
      desc: "Bile verde efervescente colhida de Trolls que desregula a cicatrização (CD 13)." },
    { id: "ing_espinho_manticora",       name: "Base de Espinho de Manticora",      costPo: 100, source: "extracao",      crHint: 3,  creatures: ["manticora", "quimera", "grifo"],
      desc: "Secreção hemorrágica da cauda de Manticoras (CD 12)." },
    { id: "ing_bile_salamandra",         name: "Bile Incandescente de Salamandra",  costPo: 120, source: "extracao",      crHint: 5,  creatures: ["salamandra", "azer", "elemental do fogo", "efreeti"],
      desc: "Óleo vulcânico colhido de Salamandras de Fogo que entra em combustão ao tocar a pele (CD 13)." },
    { id: "ing_essencia_lobo_invernal",  name: "Glândula Gélida de Lobo Invernal",  costPo: 125, source: "extracao",      crHint: 3,  creatures: ["lobo invernal", "yeti", "dragao branco", "remorhaz"],
      desc: "Condensado criogênico colhido de Lobos Invernais ou Yetis (CD 12)." },
    { id: "ing_serpente_medusa",         name: "Peçonha Petrificante de Medusa",    costPo: 160, source: "extracao",      crHint: 6,  creatures: ["medusa", "gorgona", "basilisco"],
      desc: "Veneno mineralizante ilícito extraído das serpentes de uma Medusa (CD 13)." },
    { id: "ing_glandula_drider",         name: "Glândula Sombria de Drider",        costPo: 175, source: "extracao",      crHint: 6,  creatures: ["drider", "drow", "aranha gigante"],
      desc: "Peçonha do Subterrâneo usada por assassinos drow; cega e debilita a vítima (CD 13)." },
    { id: "ing_muco_abolete",            name: "Muco Translucente de Abolete",      costPo: 200, source: "extracao",      crHint: 10, creatures: ["abolete", "chuul", "aberracao"],
      desc: "Muco psíquico ilícito colhido de Aboletes ou Chuuls (CD 15)." },
    { id: "ing_glandula_slaad",          name: "Glândula Caótica de Slaad",         costPo: 220, source: "extracao",      crHint: 7,  creatures: ["slaad", "aberracao"],
      desc: "Fluido mutagênico de Slaads que embaralha sinapses e reflexos (CD 14)." },
    { id: "ing_glandula_behir",          name: "Bolsa Voltaica de Behir",           costPo: 260, source: "extracao",      crHint: 11, creatures: ["behir", "dragao azul", "dragao de bronze"],
      desc: "Órgão elétrico extraído de Behirs ou Dragões Azuis que trava músculos ao impacto (CD 16)." },
    { id: "ing_po_mumia_real",           name: "Areia Maldita de Senhor das Múmias", costPo: 280, source: "extracao",     crHint: 15, creatures: ["mumia", "senhor das mumias", "morto-vivo"],
      desc: "Pó funerário ilícito impregnado com podridão ancestral (CD 17)." },
    { id: "ing_bolsa_dragao_verde",      name: "Bolsa Gasosa de Dragão Verde",      costPo: 360, source: "extracao",      crHint: 8,  creatures: ["dragao verde", "wyvern", "dragao"],
      desc: "Gás clorídrico mágico condensado das glândulas de um Dragão Verde (CD 14)." },
    { id: "ing_glandula_remorhaz",       name: "Glândula Termal de Remorhaz",       costPo: 300, source: "extracao",      crHint: 11, creatures: ["remorhaz", "dragao vermelho", "salamandra"],
      desc: "Óleo fervente extraído das placas dorsais de um Remorhaz (CD 16)." },
    { id: "ing_fluido_ilitide",          name: "Fluido Sináptico de Devorador",     costPo: 340, source: "extracao",      crHint: 7,  creatures: ["devorador de mentes", "ilitide", "mind flayer", "ulitharid"],
      desc: "Líquido violeta extraído de Devoradores de Mentes que silencia mentes arcanas (CD 14)." },
    { id: "ing_icor_diabo_osso",         name: "Icor Cortante de Diabo dos Ossos",  costPo: 380, source: "extracao",      crHint: 9,  creatures: ["diabo dos ossos", "diabo chifrudo", "diabo das correntes", "diabo"],
      desc: "Sangue infernal coagulado que rasga veias por dentro (CD 15)." },
    { id: "ing_po_lich",                 name: "Cinza Necrótica de Lich",           costPo: 480, source: "extracao",      crHint: 17, creatures: ["lich", "demilich", "cavaleiro da morte", "dracolich"],
      desc: "Cinza profana altamente ilegal que expõe a essência vital da vítima (CD 18)." },
    { id: "ing_sangue_balor",            name: "Sangue Incandescente de Balor",     costPo: 580, source: "extracao",      crHint: 19, creatures: ["balor", "marilith", "pit fiend", "demonio"],
      desc: "Sangue abissal fervente proibido em todos os reinos civilizados (CD 19)." },
    { id: "ing_essencia_astral",         name: "Essência do Olho de Observador",    costPo: 500, source: "extracao",      crHint: 13, creatures: ["observador", "beholder", "astral", "aberracao"],
      desc: "Fluido antimagia colhido do olho central de Observadores ou entidades astrais (CD 17)." },
    { id: "ing_glandula_dragao_negro",   name: "Glândula Ácida de Dragão Negro",    costPo: 650, source: "extracao",      crHint: 14, creatures: ["dragao negro", "dragao de cobre", "dragao"],
      desc: "Ácido primordial ilícito colhido de Dragões Negros adultos ou anciões (CD 17)." },
    { id: "ing_tinta_kraken",            name: "Tinta Voltaica do Kraken",          costPo: 620, source: "extracao",      crHint: 20, creatures: ["kraken", "leviata", "abolete"],
      desc: "Tinta abissal carregada de relâmpagos colhida de Krakens ou Leviatãs (CD 20)." }
  ];

  const INGREDIENTS_BY_ID = {};
  SPECIAL_INGREDIENTS.forEach((ing) => { INGREDIENTS_BY_ID[ing.id] = ing; });

  /* --------------------------------------------------------------------------
     3. CATÁLOGO DOS 60 VENENOS (PARTE 1: #01 a #30 ORIGINAIS PRESERVADOS)
     -------------------------------------------------------------------------- */
  function makePoison(cfg) {
    const leg = LEGALITY_TIERS[cfg.legality || "legal"] || LEGALITY_TIERS.legal;
    const pricePo = Math.max(0, Number(cfg.pricePo) || 50);
    const finePo = leg.illegal ? Math.round(pricePo * FINE_MULTIPLIER) : 0;
    const ingObj = INGREDIENTS_BY_ID[cfg.specialIngredientId] || SPECIAL_INGREDIENTS[0];

    return {
      num: cfg.num,
      id: cfg.id,
      name: cfg.name,
      enName: cfg.enName || "",
      group: cfg.group || "dmg2024",
      tier: Number(cfg.tier) || (pricePo >= 1600 ? 4 : (pricePo >= 800 ? 3 : (pricePo >= 220 ? 2 : 1))),
      appType: APPLICATION_TYPES[cfg.appType] ? cfg.appType : "ferimento",
      type: (APPLICATION_TYPES[cfg.appType] || APPLICATION_TYPES.ferimento).label,
      pricePo,
      costPo: pricePo,
      saveDC: cfg.saveDC != null ? Number(cfg.saveDC) : null,
      dc: cfg.saveDC != null ? Number(cfg.saveDC) : null,
      saveAttr: cfg.saveDC != null ? (cfg.saveAttr || "CON") : null,
      dmgDice: cfg.dmgDice || null,
      extraDmgDice: cfg.extraDmgDice || null,
      extraDmgType: cfg.extraDmgType || null,
      conditions: Array.isArray(cfg.conditions) ? cfg.conditions.slice() : [],
      duration: cfg.duration || "Instantânea",
      effect: cfg.effect,
      curandeiroNote: cfg.curandeiroNote || "",
      herbs: Object.assign({}, cfg.herbs || {}),
      specialIngredientId: ingObj.id,
      specialIngredientName: ingObj.name,
      specialIngredientCostPo: ingObj.costPo,
      craftDC: Number(cfg.craftDC) || 12,
      craftMinutes: Number(cfg.craftMinutes) || 60,
      craftTimeLabel: cfg.craftTimeLabel || "1 hora",
      legality: leg.id,
      isIllegal: leg.illegal,
      illegalDegree: leg.degree || 0,
      finePo,
      isStarterDefault: Boolean(cfg.isStarterDefault),
      curandeiroAutoKnown: Boolean(cfg.curandeiroAutoKnown),
      weightKg: 0.1
    };
  }

  const POISONS_LIST = [
    /* === 4 CLÁSSICOS (#01–#04) === */
    makePoison({ num: 1, id: "veneno_basico_5e", name: "Veneno Básico (Clássico 5e)", enName: "Basic Poison (5e)", group: "classico", tier: 1, appType: "ferimento", pricePo: 50, saveDC: 10, dmgDice: "1d4", duration: "1 minuto",
      effect: "Cobre 1 arma Cortante/Perfurante ou até 3 munições por 1 min. Ao sofrer dano, o alvo faz TR CON CD 10 ou sofre 1d4 Veneno.",
      herbs: { roxo: 1, amarelo: 1, laranja: 1, verde: 1 }, specialIngredientId: "ing_raiz_amarga", craftDC: 10, craftMinutes: 10, craftTimeLabel: "10 min", legality: "legal", isStarterDefault: true }),
    makePoison({ num: 2, id: "veneno_basico_2024", name: "Veneno Básico (2024)", enName: "Basic Poison (2024)", group: "classico", tier: 1, appType: "ferimento", pricePo: 100, saveDC: null, dmgDice: "1d4", duration: "1 minuto",
      effect: "Ação Bônus: cobre 1 arma Cortante/Perfurante ou até 3 munições por 1 min. Todo acerto causa +1d4 Veneno direto (sem TR!).",
      herbs: { azul: 1, roxo: 1, amarelo: 1 }, specialIngredientId: "ing_bile_sapo", craftDC: 11, craftMinutes: 15, craftTimeLabel: "15 min", legality: "legal", isStarterDefault: true }),
    makePoison({ num: 3, id: "veneno_potente", name: "Veneno Potente", enName: "Potent Poison", group: "classico", tier: 1, appType: "ferimento", pricePo: 150, saveDC: 14, dmgDice: "2d8", conditions: ["envenenado"], duration: "1 minuto",
      effect: "Cobre 1 arma ou munição por 1 min (até 1 acerto). TR CON CD 14 ou 2d8 Veneno e Envenenado até fim do próximo turno.",
      herbs: { vermelho: 1, roxo: 1, verde: 1 }, specialIngredientId: "ing_vesicula_peconha", craftDC: 13, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 4, id: "pocao_envenenamento", name: "Poção de Envenenamento", enName: "Potion of Poison", group: "classico", tier: 2, appType: "ingestao", pricePo: 500, saveDC: 13, dmgDice: "3d6", conditions: ["envenenado"], duration: "Até 3 sucessos",
      effect: "Idêntica a uma Poção de Cura. Ao beber: 3d6 Veneno imediato + TR CON CD 13 ou Envenenado sofrendo 3d6/turno (cada sucesso reduz 1d6).",
      herbs: { branco: 1, preto: 1, qualquer: 1 }, specialIngredientId: "ing_pocao_cura_base", craftDC: 15, craftMinutes: 120, craftTimeLabel: "2 horas", legality: "legal", curandeiroAutoKnown: true }),

    /* === 14 DMG 2024 (#05–#18) === */
    makePoison({ num: 5, id: "sangue_assassino", name: "Sangue de Assassino", enName: "Assassin's Blood", group: "dmg2024", tier: 1, appType: "ingestao", pricePo: 150, saveDC: 10, dmgDice: "1d12", conditions: ["envenenado"], duration: "24 horas",
      effect: "TR CON CD 10: 1d12 Veneno e Envenenado por 24h (sucesso: metade, sem condição).",
      herbs: { vermelho: 1, roxo: 2 }, specialIngredientId: "ing_sangue_alcool", craftDC: 12, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 6, id: "soro_verdade", name: "Soro da Verdade", enName: "Truth Serum", group: "dmg2024", tier: 1, appType: "ingestao", pricePo: 150, saveDC: 11, dmgDice: null, conditions: ["envenenado"], duration: "1 hora",
      effect: "TR CON CD 11: fica Envenenado por 1h e não consegue mentir deliberadamente.",
      curandeiroNote: "Variante Toxicologia do Curandeiro (250 po, 1 Branco + 1 Azul): TR CAR (CD 8 + Medicina), impede mentiras por 1 min.",
      herbs: { branco: 1, azul: 1, laranja: 1 }, specialIngredientId: "ing_orvalho_lunar", craftDC: 12, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal", curandeiroAutoKnown: true }),
    makePoison({ num: 7, id: "veneno_serpente", name: "Veneno de Serpente", enName: "Serpent Venom", group: "dmg2024", tier: 1, appType: "ferimento", pricePo: 200, saveDC: 11, dmgDice: "3d6", duration: "Instantânea",
      effect: "TR CON CD 11: 3d6 Veneno em falha ou metade em sucesso.",
      herbs: { verde: 1, amarelo: 1, roxo: 1 }, specialIngredientId: "ing_presa_serpente", craftDC: 13, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 8, id: "muco_verme_carnica", name: "Muco de Verme da Carniça", enName: "Carrion Crawler Mucus", group: "dmg2024", tier: 1, appType: "contato", pricePo: 200, saveDC: 13, dmgDice: null, conditions: ["envenenado", "paralisado"], duration: "1 minuto",
      effect: "TR CON CD 13: Envenenado e Paralisado por 1 min (repete TR no fim de cada turno).",
      herbs: { verde: 2, azul: 1 }, specialIngredientId: "ing_glandula_carnica", craftDC: 14, craftMinutes: 120, craftTimeLabel: "2 horas", legality: "legal" }),
    makePoison({ num: 9, id: "ferroada_lolth", name: "Ferroada de Lolth", enName: "Lolth's Sting", group: "dmg2024", tier: 1, appType: "ferimento", pricePo: 200, saveDC: 13, dmgDice: null, conditions: ["envenenado", "inconsciente"], duration: "1 hora",
      effect: "TR CON CD 13: Envenenado por 1h. Falhar por 5+ deixa Inconsciente até sofrer dano ou ser sacudido.",
      herbs: { preto: 1, roxo: 1, azul: 1 }, specialIngredientId: "ing_peconha_subterr", craftDC: 14, craftMinutes: 120, craftTimeLabel: "2 horas", legality: "legal" }),
    makePoison({ num: 10, id: "malicia", name: "Malícia", enName: "Malice", group: "dmg2024", tier: 2, appType: "inalacao", pricePo: 250, saveDC: 15, dmgDice: null, conditions: ["envenenado", "cego"], duration: "1 hora",
      effect: "TR CON CD 15: fica Envenenado e Cego por 1 hora.",
      herbs: { roxo: 2, vermelho: 1, amarelo: 1 }, specialIngredientId: "ing_cogumelo_cegante", craftDC: 14, craftMinutes: 120, craftTimeLabel: "2 horas", legality: "legal" }),
    makePoison({ num: 11, id: "tintura_palida", name: "Tintura Pálida", enName: "Pale Tincture", group: "dmg2024", tier: 2, appType: "ingestao", pricePo: 250, saveDC: 16, dmgDice: "1d6", conditions: ["envenenado"], duration: "Até 7 sucessos (dias)",
      effect: "⚠️ CUIDADO — ILEGAL (Grau I: se pego em vistoria, risco de confisco + multa de 2.500 po). TR CON CD 16: 1d6 Veneno + Envenenado; repete a cada 24h (dano não curável até 7 sucessos!).",
      herbs: { branco: 1, preto: 1, azul: 1 }, specialIngredientId: "ing_mercurio_palido", craftDC: 16, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "ilegal_1" }),
    makePoison({ num: 12, id: "essencia_eter", name: "Essência de Éter", enName: "Essence of Ether", group: "dmg2024", tier: 2, appType: "inalacao", pricePo: 300, saveDC: 15, dmgDice: null, conditions: ["envenenado", "inconsciente"], duration: "8 horas",
      effect: "TR CON CD 15: fica Envenenado e Inconsciente por 8 horas (acorda ao sofrer dano ou ser sacudido).",
      herbs: { azul: 2, branco: 1 }, specialIngredientId: "ing_eter_alquimico", craftDC: 15, craftMinutes: 120, craftTimeLabel: "2 horas", legality: "legal" }),
    makePoison({ num: 13, id: "oleo_taggit", name: "Óleo de Taggit", enName: "Oil of Taggit", group: "dmg2024", tier: 2, appType: "contato", pricePo: 400, saveDC: 13, dmgDice: null, conditions: ["envenenado", "inconsciente"], duration: "24 horas",
      effect: "TR CON CD 13: fica Envenenado e Inconsciente por 24 horas (acorda ao sofrer dano).",
      herbs: { azul: 2, verde: 2, laranja: 1 }, specialIngredientId: "ing_raiz_taggit", craftDC: 15, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "legal" }),
    makePoison({ num: 14, id: "fumaca_othur", name: "Fumaça de Othur Queimado", enName: "Burnt Othur Fumes", group: "dmg2024", tier: 2, appType: "inalacao", pricePo: 500, saveDC: 13, dmgDice: "3d6", duration: "Até 3 sucessos",
      effect: "⚠️ CUIDADO — ILEGAL (Grau I: se pego em vistoria, risco de confisco + multa de 5.000 po). TR CON CD 13: 3d6 Veneno + repete no início do turno (1d6 por falha) até 3 sucessos.",
      herbs: { vermelho: 2, roxo: 2, preto: 1 }, specialIngredientId: "ing_resina_othur", craftDC: 16, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "ilegal_1" }),
    makePoison({ num: 15, id: "torpor", name: "Torpor", enName: "Torpor", group: "dmg2024", tier: 2, appType: "ingestao", pricePo: 600, saveDC: 15, dmgDice: null, conditions: ["envenenado"], duration: "4d6 horas",
      effect: "TR CON CD 15: fica Envenenado por 4d6 horas e tem seu Deslocamento reduzido pela metade (regra 5.5e).",
      herbs: { azul: 2, branco: 1, laranja: 2 }, specialIngredientId: "ing_flor_letargo", craftDC: 16, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "legal" }),
    makePoison({ num: 16, id: "veneno_wyvern", name: "Veneno de Wyvern", enName: "Wyvern Poison", group: "dmg2024", tier: 3, appType: "ferimento", pricePo: 1200, saveDC: 14, dmgDice: "7d6", duration: "Instantânea",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 12.000 po). TR CON CD 14: 7d6 Veneno em falha ou metade em sucesso.",
      herbs: { vermelho: 2, preto: 2, roxo: 1 }, specialIngredientId: "ing_ferrao_wyvern", craftDC: 18, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),
    makePoison({ num: 17, id: "lagrimas_meia_noite", name: "Lágrimas da Meia-Noite", enName: "Midnight Tears", group: "dmg2024", tier: 3, appType: "ingestao", pricePo: 1500, saveDC: 17, dmgDice: "9d6", duration: "Ativa à meia-noite",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 15.000 po). Sem sintomas até a meia-noite; ao soar: TR CON CD 17 ou 9d6 Veneno (metade em sucesso).",
      herbs: { branco: 2, preto: 2, azul: 2 }, specialIngredientId: "ing_orvalho_eclipse", craftDC: 19, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),
    makePoison({ num: 18, id: "veneno_verme_purpura", name: "Veneno de Verme Púrpura", enName: "Purple Worm Poison", group: "dmg2024", tier: 4, appType: "ferimento", pricePo: 2000, saveDC: 21, dmgDice: "10d6", duration: "Instantânea",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 20.000 po). TR CON CD 21: 10d6 Veneno em falha ou metade em sucesso.",
      herbs: { preto: 3, vermelho: 2, roxo: 2 }, specialIngredientId: "ing_glandula_purpura", craftDC: 20, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),

    /* === 12 INÉDITOS DA CAMPANHA (#19–#30) === */
    makePoison({ num: 19, id: "seiva_urtiga_rubra", name: "Seiva de Urtiga-Rubra", enName: "Red-Nettle Sap", group: "inedito", tier: 1, appType: "contato", pricePo: 75, saveDC: 12, dmgDice: "1d6", conditions: ["envenenado"], duration: "10 minutos",
      effect: "TR CON CD 12: 1d6 Veneno, Envenenado por 10 min e Desvantagem em TR de Concentração.",
      herbs: { vermelho: 1, verde: 1 }, specialIngredientId: "ing_urtiga_rubra", craftDC: 11, craftMinutes: 30, craftTimeLabel: "30 min", legality: "legal" }),
    makePoison({ num: 20, id: "nectar_silencio", name: "Néctar do Silêncio", enName: "Nectar of Silence", group: "inedito", tier: 1, appType: "ingestao", pricePo: 120, saveDC: 13, dmgDice: null, conditions: ["envenenado", "mudo"], duration: "1 hora",
      effect: "TR CON CD 13: Envenenado e Mudo por 1h (incapaz de falar ou conjurar magias com componente Verbal).",
      herbs: { azul: 1, laranja: 1, roxo: 1 }, specialIngredientId: "ing_lingua_sapo", craftDC: 12, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 21, id: "po_esporo_sonolento", name: "Pó de Esporo Sonolento", enName: "Drowsy Spore Powder", group: "inedito", tier: 1, appType: "inalacao", pricePo: 125, saveDC: 12, dmgDice: null, conditions: ["exaustao"], duration: "10 minutos",
      effect: "TR CON CD 12: +1 nível de Exaustão temporária (some no Descanso Curto) e −3 m deslocamento por 10 min.",
      herbs: { laranja: 2, azul: 1 }, specialIngredientId: "ing_esporo_miconideo", craftDC: 12, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 22, id: "peconha_escorpiao_deserto", name: "Peçonha de Escorpião do Deserto", enName: "Desert Scorpion Venom", group: "inedito", tier: 1, appType: "ferimento", pricePo: 175, saveDC: 13, dmgDice: "2d6", extraDmgDice: "1d6", extraDmgType: "Veneno", duration: "2 rodadas",
      effect: "TR CON CD 13: 2d6 Veneno imediato + 1d6 Veneno no início do próximo turno (sucesso: metade do inicial).",
      herbs: { amarelo: 1, vermelho: 1, laranja: 1 }, specialIngredientId: "ing_ferrao_escorpiao", craftDC: 13, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 23, id: "bile_basilisco", name: "Bile de Basilisco", enName: "Basilisk Bile", group: "inedito", tier: 2, appType: "contato", pricePo: 350, saveDC: 14, dmgDice: null, conditions: ["envenenado", "impedido", "petrificado"], duration: "1 min (1h petrif.)",
      effect: "TR CON CD 14: Envenenado e Impedido por 1 min (repete TR no fim do turno; 3 falhas = Petrificado por 1h!).",
      herbs: { verde: 2, preto: 1, amarelo: 1 }, specialIngredientId: "ing_bile_basilisco", craftDC: 15, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "legal" }),
    makePoison({ num: 24, id: "nevoa_vertigem", name: "Névoa da Vertigem", enName: "Vertigo Mist", group: "inedito", tier: 2, appType: "inalacao", pricePo: 350, saveDC: 14, dmgDice: null, conditions: ["envenenado"], duration: "1 minuto",
      effect: "TR CON CD 14: Envenenado por 1 min, sem Reações e −2 na CA (repete TR no fim do turno).",
      herbs: { roxo: 2, branco: 1, amarelo: 1 }, specialIngredientId: "ing_polen_alucinogeno", craftDC: 15, craftMinutes: 120, craftTimeLabel: "2 horas", legality: "legal" }),
    makePoison({ num: 25, id: "gota_sanguessuga_sombria", name: "Gota de Sanguessuga-Sombria", enName: "Shadowleech Drop", group: "inedito", tier: 2, appType: "ferimento", pricePo: 450, saveDC: 15, dmgDice: "3d8", duration: "1 minuto",
      effect: "TR CON CD 15: 3d8 Veneno e NÃO pode recuperar PV por 1 min (repete TR no fim do turno; sucesso: metade e cura normal).",
      herbs: { preto: 1, vermelho: 2, roxo: 1 }, specialIngredientId: "ing_saliva_sanguessuga", craftDC: 16, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "legal" }),
    makePoison({ num: 26, id: "vinho_amnesia", name: "Vinho da Amnésia", enName: "Wine of Amnesia", group: "inedito", tier: 2, appType: "ingestao", pricePo: 500, saveDC: 15, dmgDice: null, conditions: ["envenenado"], duration: "1 hora",
      effect: "TR CON CD 15: Envenenado por 1h e esquece os eventos dos últimos 10 min (Restauração Menor/Maior reverte).",
      herbs: { branco: 2, azul: 1, roxo: 1 }, specialIngredientId: "ing_lotus_nevoa", craftDC: 16, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "legal" }),
    makePoison({ num: 27, id: "lagrima_quimera", name: "Lágrima de Quimera", enName: "Chimera's Tear", group: "inedito", tier: 3, appType: "ingestao", pricePo: 800, saveDC: 16, dmgDice: "4d8", duration: "1 minuto",
      effect: "TR CON CD 16: 4d8 Veneno e causa apenas METADE do dano com armas por 1 min (repete TR no fim do turno).",
      herbs: { vermelho: 2, amarelo: 2, branco: 1 }, specialIngredientId: "ing_bile_quimera", craftDC: 17, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "legal" }),
    makePoison({ num: 28, id: "orvalho_abismo", name: "Orvalho do Abismo", enName: "Abyssal Dew", group: "inedito", tier: 3, appType: "contato", pricePo: 900, saveDC: 16, dmgDice: "5d6", extraDmgDice: "2d6", extraDmgType: "Ácido", conditions: ["envenenado"], duration: "1 minuto",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 9.000 po). TR CON CD 16: 5d6 Veneno + 2d6 Ácido e Envenenado por 1 min (sucesso: metade).",
      herbs: { preto: 2, verde: 2, vermelho: 1 }, specialIngredientId: "ing_icor_demoniaco", craftDC: 18, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),
    makePoison({ num: 29, id: "sopro_peste_cinzenta", name: "Sopro da Peste Cinzenta", enName: "Gray Plague Breath", group: "inedito", tier: 3, appType: "inalacao", pricePo: 1400, saveDC: 17, dmgDice: "6d6", extraDmgDice: "2d6", extraDmgType: "Necrótico", conditions: ["exaustao"], duration: "Instantânea",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 14.000 po). TR CON CD 17: 6d6 Veneno + 2d6 Necrótico e +1 nível de Exaustão 5.5e (sucesso: metade, sem Exaustão).",
      herbs: { preto: 3, roxo: 2, branco: 1 }, specialIngredientId: "ing_osso_morto_vivo", craftDC: 19, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),
    makePoison({ num: 30, id: "sangue_hidra_fervente", name: "Sangue de Hidra Fervente", enName: "Boiling Hydra Blood", group: "inedito", tier: 4, appType: "ferimento", pricePo: 1800, saveDC: 18, dmgDice: "8d6", extraDmgDice: "2d6", extraDmgType: "Fogo", duration: "Instantânea",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 18.000 po). TR CON CD 18: 8d6 Veneno + 2d6 Fogo e IGNORA Resistência a Veneno (sucesso: metade).",
      herbs: { vermelho: 3, preto: 2, amarelo: 2 }, specialIngredientId: "ing_sangue_hidra", craftDC: 20, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),

    /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
    /* === +30 EXPANSÃO v7.0 — TÁTICO & 11 CONDIÇÕES HUMANOIDES (#31–#60) === */
    makePoison({ num: 31, id: "seiva_hemorragica", name: "Seiva Hemorrágica de Espinhos", enName: "Blight-Thorn Bleed Sap", group: "expansao_v7", tier: 1, appType: "ferimento", pricePo: 90, saveDC: 12, dmgDice: "1d6", conditions: ["hemorragia"], duration: "1 minuto",
      effect: "TR CON CD 12: 1d6 Veneno e aplica condição Hemorragia (1d4 de sangramento contínuo no início do turno até cura mágica ou Medicina CD 12).",
      herbs: { vermelho: 1, verde: 1, amarelo: 1 }, specialIngredientId: "ing_seiva_arbusto_espinhoso", craftDC: 11, craftMinutes: 30, craftTimeLabel: "30 min", legality: "legal" }),
    makePoison({ num: 32, id: "oleo_condutor_brejo", name: "Óleo Condutor do Brejo", enName: "Marsh Conductive Oil", group: "expansao_v7", tier: 1, appType: "contato", pricePo: 80, saveDC: 11, dmgDice: "1d4", conditions: ["ensopado"], duration: "10 minutos",
      effect: "TR CON CD 11: 1d4 Veneno e aplica condição Ensopado por 10 min (Vulnerável a dano Elétrico e Frio; Resistência a Fogo).",
      herbs: { azul: 1, verde: 2 }, specialIngredientId: "ing_muco_sapo_gigante", craftDC: 11, craftMinutes: 30, craftTimeLabel: "30 min", legality: "legal" }),
    makePoison({ num: 33, id: "resina_vespa_ignea", name: "Resina de Vespa Ígnea", enName: "Fire-Wasp Resin", group: "expansao_v7", tier: 1, appType: "contato", pricePo: 100, saveDC: 12, dmgDice: "1d6", conditions: ["inflamavel"], duration: "10 minutos",
      effect: "TR CON CD 12: 1d6 Veneno e aplica condição Inflamável por 10 min (primeiro dano de Fogo sofrido causa +2d6 Fogo extra e aplica Queimando).",
      herbs: { laranja: 2, vermelho: 1 }, specialIngredientId: "ing_ferrao_vespa_gigante", craftDC: 12, craftMinutes: 45, craftTimeLabel: "45 min", legality: "legal" }),
    makePoison({ num: 34, id: "bruma_ofuscante", name: "Bruma Ofuscante Noturna", enName: "Night-Glare Mist", group: "expansao_v7", tier: 1, appType: "inalacao", pricePo: 110, saveDC: 12, dmgDice: "1d4", conditions: ["visao_prej"], duration: "1 minuto",
      effect: "TR CON CD 12: 1d4 Veneno e aplica condição Visão Prejudicada por 1 min (Desvantagem em Percepção visual e ataques à distância além de 6 m; repete TR no fim do turno).",
      herbs: { roxo: 2, azul: 1 }, specialIngredientId: "ing_olho_coruja_gigante", craftDC: 12, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 35, id: "peconha_mancadora", name: "Peçonha Mancadora de Centopeia", enName: "Centipede Hobble Venom", group: "expansao_v7", tier: 1, appType: "ferimento", pricePo: 130, saveDC: 12, dmgDice: "2d4", conditions: ["manco"], duration: "1 minuto",
      effect: "TR CON CD 12: 2d4 Veneno e aplica condição Manco por 1 min (deslocamento reduzido pela metade e Desvantagem em Acrobacia/Atletismo para correr ou saltar).",
      herbs: { amarelo: 2, verde: 1 }, specialIngredientId: "ing_mandibula_centopeia", craftDC: 12, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 36, id: "po_ferrugem_corrosivo", name: "Pó Corrosivo de Ferrugem", enName: "Rust-Blight Dust", group: "expansao_v7", tier: 1, appType: "contato", pricePo: 140, saveDC: 13, dmgDice: "1d8", extraDmgDice: "1d4", extraDmgType: "Ácido", conditions: ["envenenado"], duration: "Instantânea",
      effect: "TR CON CD 13: 1d8 Veneno + 1d4 Ácido e força 1 Teste de Dureza imediato em armadura, escudo ou arma metálica tocada (falha 1–2 causa −1 Desgaste).",
      herbs: { laranja: 1, roxo: 2 }, specialIngredientId: "ing_antena_ferrugem", craftDC: 13, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 37, id: "vapor_nauseante_mephit", name: "Vapor Desorientador de Mephit", enName: "Mephit Dizzy Vapor", group: "expansao_v7", tier: 1, appType: "inalacao", pricePo: 145, saveDC: 13, dmgDice: "1d6", conditions: ["atordoado_leve", "envenenado"], duration: "1 minuto",
      effect: "TR CON CD 13: 1d6 Veneno, Envenenado e aplica Abalado / Tonto até o fim do próximo turno (perde a Reação e escolhe apenas Ação OU Movimento).",
      herbs: { amarelo: 1, roxo: 1, laranja: 1 }, specialIngredientId: "ing_vesicula_mephit_lama", craftDC: 13, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 38, id: "licor_garganta_muda", name: "Licor de Garganta Muda", enName: "Harpy-Hush Cordial", group: "expansao_v7", tier: 1, appType: "ingestao", pricePo: 160, saveDC: 13, dmgDice: "1d6", conditions: ["mudo"], duration: "2 horas",
      effect: "TR CON CD 13: 1d6 Veneno e aplica condição Mudo por 2 horas (incapaz de falar, gritar ordens ou conjurar magias com componente Verbal).",
      herbs: { azul: 1, laranja: 2 }, specialIngredientId: "ing_glandula_harpia", craftDC: 13, craftMinutes: 60, craftTimeLabel: "1 hora", legality: "legal" }),
    makePoison({ num: 39, id: "extrato_tendao_rigido", name: "Extrato de Tendão Rígido", enName: "Ettercap Lock-Sinew", group: "expansao_v7", tier: 2, appType: "ferimento", pricePo: 240, saveDC: 14, dmgDice: "2d8", conditions: ["membro_inut", "manco"], duration: "1 minuto",
      effect: "TR CON CD 14: 2d8 Veneno e aplica Membro Inutilizado no braço ou perna atingido por 1 min (repete TR no fim do turno; sucesso: metade do dano, sem condição).",
      herbs: { verde: 2, vermelho: 1, azul: 1 }, specialIngredientId: "ing_bolsa_ettercap", craftDC: 14, craftMinutes: 120, craftTimeLabel: "2 horas", legality: "legal" }),
    makePoison({ num: 40, id: "gel_acido_transparente", name: "Gel Cáustico de Cubo", enName: "Gelatinous Caustic Gel", group: "expansao_v7", tier: 2, appType: "contato", pricePo: 280, saveDC: 14, dmgDice: "2d6", extraDmgDice: "2d6", extraDmgType: "Ácido", conditions: ["visao_prej"], duration: "1 minuto",
      effect: "TR CON CD 14: 2d6 Veneno + 2d6 Ácido (incolor e quase invisível sobre maçanetas/armas) e aplica Visão Prejudicada por 1 min pelos vapores ácidos.",
      herbs: { verde: 2, roxo: 2 }, specialIngredientId: "ing_nucleo_cubo_gel", craftDC: 14, craftMinutes: 120, craftTimeLabel: "2 horas", legality: "legal" }),
    makePoison({ num: 41, id: "esporos_ulcerantes", name: "Esporos Ulcerantes Violetas", enName: "Violet Ulcer Spores", group: "expansao_v7", tier: 2, appType: "inalacao", pricePo: 320, saveDC: 14, dmgDice: "2d8", extraDmgDice: "1d8", extraDmgType: "Necrótico", conditions: ["ferimento_int"], duration: "1 minuto",
      effect: "TR CON CD 14: 2d8 Veneno + 1d8 Necrótico e aplica Ferimento Interno (ao realizar Ação ou correr, TR CON ou sofre dor aguda perdendo Reação e Concentração).",
      herbs: { roxo: 2, preto: 1, verde: 1 }, specialIngredientId: "ing_esporo_fungo_violeta", craftDC: 15, craftMinutes: 120, craftTimeLabel: "2 horas", legality: "legal" }),
    makePoison({ num: 42, id: "bile_anti_cicatrizante", name: "Bile Anticoagulante de Troll", enName: "Troll-Bile Hemotoxin", group: "expansao_v7", tier: 2, appType: "ingestao", pricePo: 360, saveDC: 15, dmgDice: "3d6", conditions: ["hemorragia", "envenenado"], duration: "10 minutos",
      effect: "TR CON CD 15: 3d6 Veneno, aplica Hemorragia (1d6/turno) e reduz qualquer cura recebida pela metade por 10 min (sucesso: metade do dano, cura normal).",
      herbs: { vermelho: 2, verde: 2 }, specialIngredientId: "ing_vesicula_troll", craftDC: 15, craftMinutes: 180, craftTimeLabel: "3 horas", legality: "legal" }),
    makePoison({ num: 43, id: "agulha_sangrenta_manticora", name: "Soro Cortante de Manticora", enName: "Manticore Razor-Serum", group: "expansao_v7", tier: 2, appType: "ferimento", pricePo: 400, saveDC: 15, dmgDice: "3d8", conditions: ["hemorragia"], duration: "1 minuto",
      effect: "TR CON CD 15: 3d8 Veneno e rasga vasos aplicando Hemorragia severa (1d8 de sangramento/turno até receber cura mágica ou Medicina CD 15).",
      herbs: { vermelho: 2, amarelo: 1, roxo: 1 }, specialIngredientId: "ing_espinho_manticora", craftDC: 15, craftMinutes: 180, craftTimeLabel: "3 horas", legality: "legal" }),
    makePoison({ num: 44, id: "oleo_brasa_salamandra", name: "Óleo de Brasa de Salamandra", enName: "Salamander Ember-Oil", group: "expansao_v7", tier: 2, appType: "contato", pricePo: 420, saveDC: 15, dmgDice: "2d8", extraDmgDice: "2d6", extraDmgType: "Fogo", conditions: ["queimando", "inflamavel"], duration: "1 minuto",
      effect: "TR CON CD 15: 2d8 Veneno + 2d6 Fogo e aplica Queimando (1d6 Fogo/turno) + Inflamável (sucesso: metade do dano, sem incendiar).",
      herbs: { vermelho: 2, laranja: 2 }, specialIngredientId: "ing_bile_salamandra", craftDC: 15, craftMinutes: 180, craftTimeLabel: "3 horas", legality: "legal" }),
    makePoison({ num: 45, id: "essencia_geada_invernal", name: "Essência de Geada Invernal", enName: "Winter-Wolf Frost Essence", group: "expansao_v7", tier: 2, appType: "inalacao", pricePo: 450, saveDC: 15, dmgDice: "2d8", extraDmgDice: "2d6", extraDmgType: "Frio", conditions: ["ensopado", "manco"], duration: "1 minuto",
      effect: "TR CON CD 15: 2d8 Veneno + 2d6 Frio, encharca as vias/roupas aplicando Ensopado e Manco (−50% deslocamento) por 1 min.",
      herbs: { azul: 2, branco: 1, verde: 1 }, specialIngredientId: "ing_essencia_lobo_invernal", craftDC: 15, craftMinutes: 180, craftTimeLabel: "3 horas", legality: "legal" }),
    makePoison({ num: 46, id: "peconha_gorgona", name: "Peçonha Calcificante de Medusa", enName: "Medusa Calcifying Venom", group: "expansao_v7", tier: 2, appType: "ferimento", pricePo: 650, saveDC: 15, dmgDice: "3d8", conditions: ["membro_inut", "petrificado"], duration: "1 min (24h petrif.)",
      effect: "⚠️ CUIDADO — ILEGAL (Grau I: se pego em vistoria, risco de confisco + multa de 6.500 po). TR CON CD 15: 3d8 Veneno e aplica Membro Inutilizado; se falhar em 2 TR seguidos no fim do turno, fica Petrificado por 24h!",
      herbs: { preto: 1, verde: 2, roxo: 2 }, specialIngredientId: "ing_serpente_medusa", craftDC: 16, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "ilegal_1" }),
    makePoison({ num: 47, id: "veneno_crepusculo_drider", name: "Veneno do Crepúsculo Drider", enName: "Drider Dusk-Venom", group: "expansao_v7", tier: 2, appType: "ferimento", pricePo: 550, saveDC: 15, dmgDice: "4d6", conditions: ["envenenado", "visao_prej"], duration: "1 hora",
      effect: "TR CON CD 15: 4d6 Veneno, Envenenado e Visão Prejudicada por 1h (reduz Visão no Escuro a 3 m e impõe Desvantagem em ataques à distância).",
      herbs: { preto: 1, azul: 2, roxo: 1 }, specialIngredientId: "ing_glandula_drider", craftDC: 16, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "legal" }),
    makePoison({ num: 48, id: "muco_servidao_abolete", name: "Muco de Vulnerabilidade do Abolete", enName: "Aboleth Frailty Mucus", group: "expansao_v7", tier: 3, appType: "contato", pricePo: 850, saveDC: 16, dmgDice: "3d8", extraDmgDice: "2d6", extraDmgType: "Psíquico", conditions: ["vulneravel", "ensopado"], duration: "1 minuto",
      effect: "⚠️ CUIDADO — ILEGAL (Grau I: se pego em vistoria, risco de confisco + multa de 8.500 po). TR CON CD 16: 3d8 Veneno + 2d6 Psíquico, deixa a pele translúcida (Ensopado + Vulnerável por 1 rodada; repete TR no fim do turno).",
      herbs: { azul: 2, branco: 1, preto: 1 }, specialIngredientId: "ing_muco_abolete", craftDC: 17, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "ilegal_1" }),
    makePoison({ num: 49, id: "elixir_caos_slaad", name: "Veneno Sináptico de Slaad", enName: "Slaad Synapse Venom", group: "expansao_v7", tier: 3, appType: "ingestao", pricePo: 750, saveDC: 16, dmgDice: "4d6", extraDmgDice: "2d6", extraDmgType: "Psíquico", conditions: ["atordoado_leve", "envenenado"], duration: "10 minutos",
      effect: "TR CON CD 16: 4d6 Veneno + 2d6 Psíquico, Envenenado e Abalado / Tonto por 1 min (perde Reações e só realiza Ação OU Movimento; repete TR no fim do turno).",
      herbs: { roxo: 2, amarelo: 2, branco: 1 }, specialIngredientId: "ing_glandula_slaad", craftDC: 17, craftMinutes: 240, craftTimeLabel: "4 horas", legality: "legal" }),
    makePoison({ num: 50, id: "descarga_paralisante_behir", name: "Descarga Paralisante de Behir", enName: "Behir Shock-Venom", group: "expansao_v7", tier: 3, appType: "ferimento", pricePo: 950, saveDC: 16, dmgDice: "4d8", extraDmgDice: "2d8", extraDmgType: "Elétrico", conditions: ["paralisado"], duration: "1 minuto",
      effect: "TR CON CD 16: 4d8 Veneno + 2d8 Elétrico e Paralisado até o fim do próximo turno (se o alvo estiver Ensopado, tem Desvantagem neste TR!).",
      herbs: { azul: 2, amarelo: 2, preto: 1 }, specialIngredientId: "ing_glandula_behir", craftDC: 17, craftMinutes: 300, craftTimeLabel: "5 horas", legality: "legal" }),
    makePoison({ num: 51, id: "po_podridao_mumia", name: "Pó de Podridão Real", enName: "Royal Mummy-Rot Dust", group: "expansao_v7", tier: 3, appType: "inalacao", pricePo: 1050, saveDC: 17, dmgDice: "4d8", extraDmgDice: "3d6", extraDmgType: "Necrótico", conditions: ["ferimento_int"], duration: "Até cura mágica",
      effect: "⚠️ CUIDADO — ILEGAL (Grau I: se pego em vistoria, risco de confisco + multa de 10.500 po). TR CON CD 17: 4d8 Veneno + 3d6 Necrótico, aplica Ferimento Interno e impede recuperação de PV até receber Restauração Menor/Remover Maldição.",
      herbs: { preto: 2, amarelo: 2, branco: 1 }, specialIngredientId: "ing_po_mumia_real", craftDC: 18, craftMinutes: 360, craftTimeLabel: "6 horas", legality: "ilegal_1" }),
    makePoison({ num: 52, id: "sopro_cloridrico_verde", name: "Sopro Condensado de Dragão Verde", enName: "Green-Dragon Condensed Breath", group: "expansao_v7", tier: 3, appType: "inalacao", pricePo: 1350, saveDC: 17, dmgDice: "8d6", conditions: ["envenenado", "ferimento_int"], duration: "Instantânea",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 13.500 po). Nuvem ampliada (cubo de 3 m): TR CON CD 17 ou 8d6 Veneno, Envenenado por 1 min e Ferimento Interno (sucesso: metade).",
      herbs: { verde: 3, preto: 2, roxo: 2 }, specialIngredientId: "ing_bolsa_dragao_verde", craftDC: 18, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),
    makePoison({ num: 53, id: "oleo_termal_remorhaz", name: "Óleo Termal de Remorhaz", enName: "Remorhaz Thermal Oil", group: "expansao_v7", tier: 3, appType: "contato", pricePo: 1100, saveDC: 17, dmgDice: "4d8", extraDmgDice: "3d8", extraDmgType: "Fogo", conditions: ["queimando"], duration: "1 minuto",
      effect: "TR CON CD 17: 4d8 Veneno + 3d8 Fogo e aplica Queimando severo (2d6 Fogo no início do turno até gastar Ação apagando as chamas; sucesso: metade do dano).",
      herbs: { vermelho: 3, laranja: 2, azul: 1 }, specialIngredientId: "ing_glandula_remorhaz", craftDC: 18, craftMinutes: 360, craftTimeLabel: "6 horas", legality: "legal" }),
    makePoison({ num: 54, id: "extrato_silencio_arcano", name: "Extrato Ilitide do Silêncio Arcano", enName: "Illithid Mind-Mute Extract", group: "expansao_v7", tier: 3, appType: "ingestao", pricePo: 1200, saveDC: 17, saveAttr: "INT", dmgDice: "4d8", extraDmgDice: "3d6", extraDmgType: "Psíquico", conditions: ["mudo", "atordoado_leve"], duration: "10 minutos",
      effect: "TR INT CD 17: 4d8 Veneno + 3d6 Psíquico, quebra Concentração imediatamente e aplica Mudo + Abalado por 1 min (repete TR INT no fim do turno).",
      herbs: { roxo: 3, branco: 2, azul: 1 }, specialIngredientId: "ing_fluido_ilitide", craftDC: 18, craftMinutes: 360, craftTimeLabel: "6 horas", legality: "legal" }),
    makePoison({ num: 55, id: "icor_lacera_ossos", name: "Icor Lacera-Ossos Infernal", enName: "Bone-Devil Rending Ichor", group: "expansao_v7", tier: 3, appType: "ferimento", pricePo: 1450, saveDC: 17, dmgDice: "6d8", conditions: ["hemorragia", "membro_inut"], duration: "1 minuto",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 14.500 po). TR CON CD 17: 6d8 Veneno, aplica Hemorragia (2d6/turno) e Membro Inutilizado (sucesso: metade do dano, sem condições).",
      herbs: { preto: 2, vermelho: 3, roxo: 1 }, specialIngredientId: "ing_icor_diabo_osso", craftDC: 19, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),
    makePoison({ num: 56, id: "cinza_fragilidade_lich", name: "Cinza da Fragilidade do Lich", enName: "Lich-Ash Frailty", group: "expansao_v7", tier: 4, appType: "ingestao", pricePo: 2100, saveDC: 19, dmgDice: "6d8", extraDmgDice: "4d8", extraDmgType: "Necrótico", conditions: ["vulneravel", "exaustao"], duration: "1 hora",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 21.000 po). TR CON CD 19: 6d8 Veneno + 4d8 Necrótico, +1 Exaustão e aplica Vulnerável por 1 min (repete TR no fim do turno; sucesso: metade).",
      herbs: { preto: 3, branco: 2, roxo: 2 }, specialIngredientId: "ing_po_lich", craftDC: 20, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),
    makePoison({ num: 57, id: "sangue_abissal_balor", name: "Sangue Incandescente de Balor", enName: "Balor Abyssal-Flame Blood", group: "expansao_v7", tier: 4, appType: "contato", pricePo: 2400, saveDC: 20, dmgDice: "8d6", extraDmgDice: "4d6", extraDmgType: "Fogo", conditions: ["queimando", "ferimento_int"], duration: "1 minuto",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 24.000 po). TR CON CD 20: 8d6 Veneno + 4d6 Fogo (ignora Resistência a Veneno), aplica Queimando (2d6 Fogo/turno) e Ferimento Interno.",
      herbs: { vermelho: 3, preto: 3, laranja: 2 }, specialIngredientId: "ing_sangue_balor", craftDC: 21, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),
    makePoison({ num: 58, id: "soro_nulificador_astral", name: "Soro Nulificador do Observador", enName: "Beholder Null-Magic Serum", group: "expansao_v7", tier: 4, appType: "ingestao", pricePo: 1900, saveDC: 18, saveAttr: "INT", dmgDice: "5d8", extraDmgDice: "3d8", extraDmgType: "Energia", conditions: ["mudo", "atordoado_leve"], duration: "1 minuto",
      effect: "TR INT CD 18: 5d8 Veneno + 3d8 Energia, dissipa todas as magias de até 5º círculo sobre o alvo e impede o alvo de conjurar magias por 1 min (repete TR INT no fim do turno).",
      herbs: { branco: 3, azul: 2, preto: 1 }, specialIngredientId: "ing_essencia_astral", craftDC: 20, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "legal" }),
    makePoison({ num: 59, id: "vitriolo_dragao_negro", name: "Vitríolo Negro Ancestral", enName: "Ancient Black-Dragon Vitriol", group: "expansao_v7", tier: 4, appType: "inalacao", pricePo: 2500, saveDC: 20, dmgDice: "7d6", extraDmgDice: "5d6", extraDmgType: "Ácido", conditions: ["visao_prej", "ferimento_int"], duration: "1 minuto",
      effect: "⚠️ CUIDADO — ILEGAL (Grau II: se pego em vistoria, risco de prisão + multa de 25.000 po). TR CON CD 20: 7d6 Veneno + 5d6 Ácido, aplica Visão Prejudicada + Ferimento Interno e causa −1 Desgaste imediato em armadura não mágica.",
      herbs: { preto: 3, verde: 3, roxo: 2 }, specialIngredientId: "ing_glandula_dragao_negro", craftDC: 21, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "ilegal_2" }),
    makePoison({ num: 60, id: "tinta_tormenta_kraken", name: "Tinta Tormentosa do Kraken", enName: "Kraken Storm-Ink Venom", group: "expansao_v7", tier: 4, appType: "ingestao", pricePo: 2300, saveDC: 19, dmgDice: "7d8", extraDmgDice: "3d8", extraDmgType: "Elétrico", conditions: ["ensopado", "paralisado"], duration: "1 minuto",
      effect: "TR CON CD 19: 7d8 Veneno + 3d8 Elétrico, aplica Ensopado e Paralisado por 1 min (repete TR no fim do turno; sucesso: metade do dano, apenas Ensopado).",
      herbs: { azul: 3, preto: 2, branco: 2 }, specialIngredientId: "ing_tinta_kraken", craftDC: 20, craftMinutes: 480, craftTimeLabel: "8 horas", legality: "legal" })
  ];

  const BY_ID = {};
  const BY_NORM_NAME = {};
  const ILLEGAL_POISONS = [];

  POISONS_LIST.forEach((p) => {
    BY_ID[p.id] = p;
    BY_NORM_NAME[hub.norm(p.name)] = p;
    if (p.enName) BY_NORM_NAME[hub.norm(p.enName)] = p;
    if (p.isIllegal) ILLEGAL_POISONS.push(p);
  });

  function getById(id) { return BY_ID[id] || null; }
  function getIngredientById(id) { return INGREDIENTS_BY_ID[id] || null; }

  function recordInDice(payload) {
    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.recordExternalRoll === "function") {
      global.LIVRO_ALMA_DICE.recordExternalRoll(payload);
    }
  }

  function findByName(name) {
    const n = hub.norm(name);
    if (!n) return null;
    if (BY_NORM_NAME[n]) return BY_NORM_NAME[n];
    const stripped = n.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
    if (stripped && BY_NORM_NAME[stripped]) return BY_NORM_NAME[stripped];
    return POISONS_LIST.find((p) => {
      const pn = hub.norm(p.name);
      return stripped.startsWith(pn) || n.includes(pn) || (p.enName && n.includes(hub.norm(p.enName)));
    }) || null;
  }

  /**
   * Localiza ingredientes toxicológicos compatíveis com uma criatura do Bestiário
   * (consumido pelo Extrator Universal de Criaturas no Lote 4).
   */
  function findIngredientsForCreature(creatureName, creatureType) {
    const hay = hub.norm(`${creatureName || ""} ${creatureType || ""}`);
    if (!hay) return [];
    return SPECIAL_INGREDIENTS.filter((ing) =>
      Array.isArray(ing.creatures) && ing.creatures.some((kw) => hay.includes(hub.norm(kw)))
    );
  }

  function formatHerbsText(herbsMap) {
    const parts = [];
    Object.keys(herbsMap || {}).forEach((k) => {
      const qty = Math.max(0, Number(herbsMap[k]) || 0);
      if (qty <= 0) return;
      if (k === "qualquer" || k === "any") parts.push(`${qty}× Qualquer cor`);
      else parts.push(`${qty}× ${(HERB_META[k] && HERB_META[k].label) || k}`);
    });
    return parts.join(", ") || "Nenhum";
  }

  function getCraftCostEstimatePo(poisonOrId) {
    const poison = typeof poisonOrId === "string" ? getById(poisonOrId) : poisonOrId;
    if (!poison) return { herbsPo: 0, ingredientPo: 0, totalPo: 0 };
    let herbsPo = 0;
    Object.keys(poison.herbs || {}).forEach((k) => {
      const qty = Math.max(0, Number(poison.herbs[k]) || 0);
      if (qty > 0) herbsPo += qty * (k === "qualquer" ? 5 : ((HERB_META[k] && HERB_META[k].costPo) || 5));
    });
    const ingredientPo = Number(poison.specialIngredientCostPo) || 0;
    return { herbsPo, ingredientPo, totalPo: herbsPo + ingredientPo };
  }

  /* --------------------------------------------------------------------------
     4. PROFICIÊNCIA, POSSE FÍSICA & RECEITAS CONHECIDAS (INTEGRADO AO HUB)
     -------------------------------------------------------------------------- */
  function hasPoisonerProficiency(profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.character) return false;
    if (hub.hasToolProficiency(p, "kit_venenos")) return true;
    const prereq = global.LIVRO_ALMA_PREREQ;
    if (prereq && typeof prereq.hasTitle === "function" && prereq.hasTitle(p, "Venenoso")) return true;
    return false;
  }

  function hasPhysicalPoisonKit(profile) {
    return hub.hasPhysicalToolInInventory(profile, "kit_venenos");
  }

  function canAccessPoisonBench(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const reasons = [];
    if (!p || !p.character) return { ok: false, hasProf: false, hasPhys: false, reasons: ["Selecione um personagem."] };
    const hasProf = hasPoisonerProficiency(p);
    const hasPhys = hasPhysicalPoisonKit(p);
    if (!hasProf) reasons.push("Exige proficiência em Kit de Venenos.");
    if (opts.checkInventory !== false && !hasPhys) reasons.push("Você precisa portar um Kit de Venenos no Inventário.");
    return { ok: reasons.length === 0, hasProf, hasPhys, requiredToolId: "kit_venenos", reasons };
  }

  function isPoisonSpecialist(profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.character) return false;
    if (hub.getClassLevel(p, "curandeiro") >= 3 && hub.norm(hub.getClassSubclass(p, "curandeiro")).includes("morte")) return true;
    if (hub.getClassLevel(p, "ladino") >= 3 && hub.norm(hub.getClassSubclass(p, "ladino")).includes("assass")) return true;
    if (hub.hasFeatId(p, "envenenador") || hub.hasFeatId(p, "poisoner")) return true;
    const prereq = global.LIVRO_ALMA_PREREQ;
    return Boolean(prereq && typeof prereq.hasTitle === "function" && prereq.hasTitle(p, "Venenoso"));
  }

  function canUseBrownWildcard(profile) {
    return hub.canUseBrownBranch(profile, false);
  }

  function hasReliableTalentForPoison(profile) {
    return hub.getClassLevel(profile, "curandeiro") >= 7 && hasPoisonerProficiency(profile);
  }

  function getKnownRecipes(profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.character) return [];
    const merged = new Set(hub.getKnownRecipes("venenos", p));
    (p.character.knownPoisonRecipes || []).forEach((id) => merged.add(id));
    return Array.from(merged);
  }

  function ensureKnownRecipes(profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.character) return [];
    const list = getKnownRecipes(p);
    p.character.knownPoisonRecipes = list.slice();
    if (!p.character.knownRecipes) p.character.knownRecipes = {};
    p.character.knownRecipes.venenos = list.slice();
    return list;
  }

  function knowsRecipe(poisonId, profile) {
    return getKnownRecipes(profile).includes(poisonId);
  }

  function getRecipeAllowanceSummary(profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.character || !hasPoisonerProficiency(p)) {
      return { eligible: false, specialist: false, starterPicks: 0, milestonePicks: 0, totalFreePicks: 0, nonBasicKnown: 0, remainingFreePicks: 0, maxStarterPricePo: 0 };
    }
    const attrs = hub.getEffectiveAttrs(p);
    const bestMod = Math.max(hub.getMod(attrs.INT), hub.getMod(attrs.SAB));
    const specialist = isPoisonSpecialist(p);
    const starterPicks = Math.max(1, 1 + bestMod) + (specialist ? 2 : 0);
    const milestonePicks = [5, 9, 13, 17].filter((m) => hub.getTotalLevel(p) >= m).length;
    const autoIds = ["veneno_basico_5e", "veneno_basico_2024"].concat(hub.isCurandeiro(p) ? ["pocao_envenenamento", "soro_verdade"] : []);
    const nonBasicKnown = getKnownRecipes(p).filter((id) => !autoIds.includes(id)).length;
    return {
      eligible: true,
      specialist,
      starterPicks,
      milestonePicks,
      totalFreePicks: starterPicks + milestonePicks,
      nonBasicKnown,
      remainingFreePicks: Math.max(0, (starterPicks + milestonePicks) - nonBasicKnown),
      maxStarterPricePo: specialist ? 400 : 250
    };
  }

  function getMaxKnownSlots(profile) {
    const s = getRecipeAllowanceSummary(profile);
    const autoBase = hub.isCurandeiro(profile) ? 4 : 2;
    return s.eligible ? (autoBase + s.totalFreePicks) : 0;
  }

  function learnRecipe(poisonId, sourceLabel, profile) {
    const p = hub.getProfile(profile);
    const res = hub.learnRecipe("venenos", poisonId, sourceLabel, p);
    if (res.ok && p && p.character) ensureKnownRecipes(p);
    return res;
  }

  function forgetRecipe(poisonId, profile) {
    const p = hub.getProfile(profile);
    const ok = hub.forgetRecipe("venenos", poisonId, p);
    if (p && p.character && Array.isArray(p.character.knownPoisonRecipes)) {
      p.character.knownPoisonRecipes = p.character.knownPoisonRecipes.filter((id) => id !== poisonId);
    }
    return ok;
  }

  /* --------------------------------------------------------------------------
     5. ESTOQUE DE INGREDIENTES, DOSES, DESTILAÇÃO, ANÁLISE & EXTRAÇÃO
     -------------------------------------------------------------------------- */
  function getSpecialIngredientStockCount(ingredientId, profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) return 0;
    return p.inventory.items
      .filter((it) => it && it.subType === "poison_ingredient" && it.ingredientId === ingredientId)
      .reduce((acc, it) => acc + Math.max(0, Number(it.qty) || 0), 0);
  }

  function consumeSpecialIngredientFromProfile(profile, ingredientId, qty) {
    const p = hub.getProfile(profile);
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) return false;
    let rem = Math.max(1, parseInt(qty, 10) || 1);
    for (let i = 0; i < p.inventory.items.length && rem > 0; i++) {
      const it = p.inventory.items[i];
      if (it && it.subType === "poison_ingredient" && it.ingredientId === ingredientId && (Number(it.qty) || 0) > 0) {
        const take = Math.min(Number(it.qty), rem);
        it.qty -= take;
        rem -= take;
      }
    }
    p.inventory.items = p.inventory.items.filter((x) => x && (Number(x.qty) || 0) > 0);
    return rem === 0;
  }

  function addPoisonDoseToInventory(profile, poison, qty, purityBonusDC, metaOverrides) {
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    if (!p || !st || !poison) return null;
    const meta = metaOverrides || {};
    const count = Math.max(1, parseInt(qty, 10) || 1);
    const appType = APPLICATION_TYPES[meta.appType] ? meta.appType : poison.appType;
    const appMeta = APPLICATION_TYPES[appType];
    const dcBoost = Number(purityBonusDC) || 0;

    const tags = [];
    if (dcBoost > 0) tags.push(`Puro +${dcBoost} CD`);
    if (meta.appType && meta.appType !== poison.appType) tags.push(appMeta.label);
    if (meta.diluted) tags.push("Diluído 1/2 Dano");
    if (meta.saturated) tags.push("Saturado 2× Dados");
    if (meta.bypassCreatureName) tags.push(`Síntese: ${meta.bypassCreatureName}`);

    const finalName = tags.length ? `${poison.name} (${tags.join(" • ")})` : poison.name;
    const cautionTag = poison.isIllegal
      ? ` • ⚠️ Cuidado: Ilegal (se pego em vistoria, risco de multa de ${poison.finePo.toLocaleString("pt-BR")} po)`
      : "";

    return st.addItemToInventory({
      name: finalName,
      category: "consumable",
      subType: "poison_dose",
      poisonId: poison.id,
      appType,
      isIllegal: poison.isIllegal,
      illegalDegree: poison.illegalDegree,
      finePo: poison.finePo,
      purityBonusDC: dcBoost,
      diluted: Boolean(meta.diluted),
      saturated: Boolean(meta.saturated),
      bypassCreatureName: meta.bypassCreatureName || null,
      qty: count,
      weightKg: 0.1,
      valuePo: meta.diluted ? Math.floor(poison.pricePo / 2) : poison.pricePo,
      containerId: "cont_mochila",
      desc: `[${appMeta.label}${cautionTag}] ${poison.effect}`
    }, p);
  }

  function addSpecialIngredientToInventory(profile, ingredientId, qty) {
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    const ing = getIngredientById(ingredientId);
    if (!p || !st || !ing) return null;
    return st.addItemToInventory({
      name: `Ingrediente Tóxico: ${ing.name}`,
      category: "material",
      subType: "poison_ingredient",
      ingredientId: ing.id,
      qty: Math.max(1, parseInt(qty, 10) || 1),
      weightKg: 0.15,
      valuePo: ing.costPo,
      containerId: "cont_mochila",
      desc: `[Kit de Venenos] ${ing.desc}`
    }, p);
  }

  function canCraftPoison(poisonId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const poison = getById(poisonId);
    if (!p || !poison) return { ok: false, reasons: ["Personagem ou receita inválida."], herbPlan: {} };

    const reasons = [];
    if (!hub.isGmUnlocked()) {
      const access = canAccessPoisonBench(p, opts);
      if (!access.ok) reasons.push(...access.reasons);
      if (!opts.ignoreKnownCheck && !knowsRecipe(poison.id, p)) {
        reasons.push("Você ainda não conhece esta fórmula.");
      }
    }

    let herbPlan = {};
    if (opts.consumeStock !== false) {
      const herbChk = hub.checkHerbStockForRecipe(p.inventory && p.inventory.herbs, poison.herbs, p, opts);
      herbPlan = herbChk.plan;
      if (!herbChk.ok) reasons.push(`Faltam Ramos: ${herbChk.missing.join(", ")}`);
      if (getSpecialIngredientStockCount(poison.specialIngredientId, p) < 1) {
        reasons.push(`Falta 1× ${poison.specialIngredientName}`);
      }
    }

    return { ok: reasons.length === 0, reasons, poison, herbPlan };
  }

  function getDistillCheckBonus(profile, preferredAttr) {
    const p = hub.getProfile(profile);
    const attrs = hub.getEffectiveAttrs(p);
    const bp = hub.getBP(p);
    const attr = (preferredAttr === "INT" || preferredAttr === "SAB")
      ? preferredAttr
      : ((Number(attrs.SAB) || 10) > (Number(attrs.INT) || 10) ? "SAB" : "INT");
    const mod = hub.getMod(attrs[attr]);
    const prof = hasPoisonerProficiency(p) ? bp : 0;
    return { attr, mod, bonus: mod + prof, bp, reliableFloor: hasReliableTalentForPoison(p) };
  }

  function rollDistillPoison(poisonId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    const chk = canCraftPoison(poisonId, p, opts);
    if (!chk.ok) return { ok: false, success: false, reason: chk.reasons.join(" • ") };

    const poison = chk.poison;
    const specialist = isPoisonSpecialist(p);
    const checkInfo = getDistillCheckBonus(p, opts.attr);

    const rawD20 = hub.rollDie(20);
    const isCrit = rawD20 === 20;
    const isFumble = rawD20 === 1;
    const reliableApplied = !isFumble && checkInfo.reliableFloor && rawD20 < 10;
    const d20 = reliableApplied ? 10 : rawD20;
    const total = d20 + checkInfo.bonus;
    const success = isCrit || (!isFumble && total >= poison.craftDC);
    const failMargin = success ? 0 : (poison.craftDC - total);
    const effectiveMinutes = specialist ? Math.max(5, Math.floor(poison.craftMinutes / 2)) : poison.craftMinutes;

    if (opts.consumeStock !== false) {
      hub.consumeHerbStock(p, poison.herbs, opts);
      if (success || isFumble || failMargin >= 5) {
        consumeSpecialIngredientFromProfile(p, poison.specialIngredientId, 1);
      }
    }

    let dosesCreated = 0;
    let purityBonusDC = 0;
    let summary = "";

    if (isCrit) {
      if (opts.critMode === "dc") {
        dosesCreated = 1;
        purityBonusDC = 1;
        summary = `🌟 20 NATURAL (Destilação Pura)! 1 dose concentrada de ${poison.name} (+1 na CD do TR)!`;
      } else {
        dosesCreated = 2;
        summary = `🌟 20 NATURAL (Destilação Pura)! Rendimento dobrado: 2 doses de ${poison.name}!`;
      }
      addPoisonDoseToInventory(p, poison, dosesCreated, purityBonusDC);
    } else if (success) {
      dosesCreated = 1;
      addPoisonDoseToInventory(p, poison, 1, 0);
      summary = `☠️ Destilação concluída (${d20}+${checkInfo.bonus}=${total} vs CD ${poison.craftDC}${reliableApplied ? " • Mão Firme" : ""})! 1 dose de ${poison.name} adicionada à mochila.`;
    } else if (isFumble) {
      summary = `💥 1 NATURAL — VAZAMENTO TÓXICO! Insumos perdidos e exposição imediata a ${poison.name}!`;
    } else if (failMargin >= 5) {
      summary = `⚠️ Falha grave (${total} vs CD ${poison.craftDC}): Ramos e ${poison.specialIngredientName} foram perdidos.`;
    } else {
      summary = `⚠️ Falha controlada (${total} vs CD ${poison.craftDC}): Ramos perdidos, mas você salvou o(a) ${poison.specialIngredientName}!`;
    }

    recordInDice({
      label: `Destilação: ${poison.name}`,
      source: "Bancada de Venenos",
      expression: `1d20+${checkInfo.bonus}`,
      total,
      breakdown: `[${d20}] +${checkInfo.bonus} vs CD ${poison.craftDC} → ${isCrit ? "20 NAT" : (success ? "Sucesso" : (isFumble ? "1 NAT (Vazamento)" : "Falha"))}`,
      isCrit,
      isFumble
    });

    if (opts.advanceTime && global.LIVRO_ALMA_TIME && typeof global.LIVRO_ALMA_TIME.advanceMinutes === "function") {
      global.LIVRO_ALMA_TIME.advanceMinutes(effectiveMinutes, { reason: "poison:distill" });
    }

    if (st) {
      st.save("poison:distilled");
      st.emit("poison:distilled", { poison, success, isCrit, isFumble, dosesCreated, total });
    }

    return { ok: true, success, isCrit, isFumble, rawD20, d20, reliableApplied, bonus: checkInfo.bonus, attr: checkInfo.attr, total, craftDC: poison.craftDC, dosesCreated, purityBonusDC, effectiveMinutes, toxicLeak: isFumble, summary, poison };
  }

  function rollReverseEngineer(poisonId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const poison = getById(poisonId);
    if (!p || !poison) return { ok: false, reason: "Personagem ou veneno inválido." };
    const access = canAccessPoisonBench(p, opts);
    if (!access.ok && !hub.isGmUnlocked()) return { ok: false, reason: access.reasons.join(" • ") };
    if (knowsRecipe(poison.id, p)) return { ok: false, reason: `Você já conhece a fórmula de ${poison.name}.` };

    if (!opts.ignoreSample && p.inventory && Array.isArray(p.inventory.items)) {
      const sampleItem = p.inventory.items.find((it) => it && it.subType === "poison_dose" && it.poisonId === poison.id && (Number(it.qty) || 0) > 0);
      if (!sampleItem) return { ok: false, reason: `Você precisa ter 1 dose intacta de ${poison.name} na mochila para analisar.` };
      sampleItem.qty -= 1;
      p.inventory.items = p.inventory.items.filter((x) => x && (Number(x.qty) || 0) > 0);
    }

    const checkInfo = getDistillCheckBonus(p, opts.attr);
    const specialist = isPoisonSpecialist(p);
    const r1 = hub.rollDie(20);
    const r2 = specialist ? hub.rollDie(20) : r1;
    const rawBest = Math.max(r1, r2);
    const d20 = (rawBest !== 1 && checkInfo.reliableFloor && rawBest < 10) ? 10 : rawBest;
    const total = d20 + checkInfo.bonus;
    const success = rawBest === 20 || (rawBest !== 1 && total >= poison.craftDC);

    recordInDice({
      label: `Engenharia Reversa: ${poison.name}`,
      source: "Bancada de Venenos",
      expression: specialist ? `2d20kh1+${checkInfo.bonus}` : `1d20+${checkInfo.bonus}`,
      total,
      breakdown: `[${d20}] +${checkInfo.bonus} vs CD ${poison.craftDC} → ${success ? "Fórmula decifrada!" : "Falhou"}`,
      isCrit: rawBest === 20,
      isFumble: rawBest === 1
    });

    if (success) learnRecipe(poison.id, "Decifrada via Análise Toxicológica", p);
    else if (global.LIVRO_ALMA_STORE) global.LIVRO_ALMA_STORE.save("poison:analysis-failed");

    return {
      ok: true, success, d20, total, craftDC: poison.craftDC, poison,
      summary: success
        ? `🔬 Análise concluída (${total} vs CD ${poison.craftDC})! Fórmula de ${poison.name} decifrada!`
        : `🔬 Análise falhou (${total} vs CD ${poison.craftDC}) — amostra consumida.`
    };
  }

  function rollExtractIngredient(ingredientId, creatureCr, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const ing = getIngredientById(ingredientId);
    if (!p || !ing) return { ok: false, reason: "Personagem ou ingrediente inválido." };
    const access = canAccessPoisonBench(p, opts);
    if (!access.ok && !hub.isGmUnlocked()) return { ok: false, reason: access.reasons.join(" • ") };

    const cr = Math.max(0, Number(creatureCr != null ? creatureCr : ing.crHint) || 0);
    const dc = Math.max(12, 10 + Math.floor(cr / 2));
    const checkInfo = getDistillCheckBonus(p, opts.attr);
    const specialist = isPoisonSpecialist(p);
    const r1 = hub.rollDie(20);
    const r2 = specialist ? hub.rollDie(20) : r1;
    const rawBest = Math.max(r1, r2);
    const d20 = (rawBest !== 1 && checkInfo.reliableFloor && rawBest < 10) ? 10 : rawBest;
    const total = d20 + checkInfo.bonus;
    const success = rawBest === 20 || (rawBest !== 1 && total >= dc);

    let qty = 0;
    if (success) {
      qty = rawBest === 20 ? 4 : hub.rollDie(4);
      addSpecialIngredientToInventory(p, ing.id, qty);
      if (global.LIVRO_ALMA_STORE) global.LIVRO_ALMA_STORE.save("poison:extracted");
    }

    recordInDice({
      label: `Extração: ${ing.name}`,
      source: "Bancada de Venenos",
      expression: specialist ? `2d20kh1+${checkInfo.bonus}` : `1d20+${checkInfo.bonus}`,
      total,
      breakdown: `[${d20}] +${checkInfo.bonus} vs CD ${dc} → ${success ? `Colheu ${qty}×` : "Glândula rompeu"}`,
      isCrit: rawBest === 20,
      isFumble: rawBest === 1
    });

    return {
      ok: true, success, d20, total, dc, qty, ingredient: ing,
      summary: success
        ? `🩸 Extração concluída (${total} vs CD ${dc})! Colheu ${qty}× ${ing.name}!`
        : `🩸 Extração falhou (${total} vs CD ${dc}) — a glândula rompeu.`
    };
  }

  /* --------------------------------------------------------------------------
     6. TÉCNICAS DO CURANDEIRO & ALERTA PREVENTIVO DOS 16 VENENOS ILEGAIS
     -------------------------------------------------------------------------- */
  function findDose(profile, itemId) {
    const p = hub.getProfile(profile);
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) return null;
    return p.inventory.items.find((it) => it && it.id === itemId && it.subType === "poison_dose" && (Number(it.qty) || 0) > 0) || null;
  }

  function decrementDose(profile, item) {
    item.qty = Math.max(0, (Number(item.qty) || 0) - 1);
    profile.inventory.items = profile.inventory.items.filter((x) => x && (Number(x.qty) || 0) > 0);
  }

  function applyToxicologyRetype(itemId, newAppType, profile, options) {
    const p = hub.getProfile(profile);
    if (!p || hub.getClassLevel(p, "curandeiro") < 1) return { ok: false, reason: "Exige Curandeiro Nv. 1 (Toxicologia)." };
    if (!APPLICATION_TYPES[newAppType]) return { ok: false, reason: "Modo de aplicação inválido." };
    const item = findDose(p, itemId);
    const poison = item ? (getById(item.poisonId) || findByName(item.name)) : null;
    if (!item || !poison) return { ok: false, reason: "Dose de veneno não encontrada." };
    const sp = hub.consumeHerbStock(p, { any: 1 }, options);
    if (!sp.ok) return { ok: false, reason: "Falta 1 ramo de qualquer cor." };
    decrementDose(p, item);
    const created = addPoisonDoseToInventory(p, poison, 1, item.purityBonusDC || 0, { appType: newAppType, diluted: item.diluted, saturated: item.saturated, bypassCreatureName: item.bypassCreatureName });
    if (global.LIVRO_ALMA_STORE) global.LIVRO_ALMA_STORE.save("poison:retype");
    return { ok: true, item: created, summary: `🧪 ${poison.name} convertido para ${APPLICATION_TYPES[newAppType].label}!` };
  }

  function applyToxicologyDilute(itemId, profile, options) {
    const p = hub.getProfile(profile);
    if (!p || hub.getClassLevel(p, "curandeiro") < 1) return { ok: false, reason: "Exige Curandeiro Nv. 1 (Toxicologia)." };
    const item = findDose(p, itemId);
    const poison = item ? (getById(item.poisonId) || findByName(item.name)) : null;
    if (!item || !poison) return { ok: false, reason: "Dose de veneno não encontrada." };
    if (item.diluted) return { ok: false, reason: "Esta dose já está diluída." };
    const sp = hub.consumeHerbStock(p, { any: 1 }, options);
    if (!sp.ok) return { ok: false, reason: "Falta 1 ramo de qualquer cor." };
    decrementDose(p, item);
    const created = addPoisonDoseToInventory(p, poison, 2, item.purityBonusDC || 0, { appType: item.appType || poison.appType, diluted: true, saturated: false, bypassCreatureName: item.bypassCreatureName });
    if (global.LIVRO_ALMA_STORE) global.LIVRO_ALMA_STORE.save("poison:dilute");
    return { ok: true, item: created, summary: `🧪 ${poison.name} dividido em 2 doses diluídas (metade do dano).` };
  }

  function applyVenomSynthesis(itemId, creatureName, profile) {
    const p = hub.getProfile(profile);
    if (!p || hub.getClassLevel(p, "curandeiro") < 8) return { ok: false, reason: "Exige Curandeiro Nv. 8 (Síntese de Veneno)." };
    const target = String(creatureName || "").trim();
    if (!target) return { ok: false, reason: "Informe o nome da criatura." };
    const item = findDose(p, itemId);
    const poison = item ? (getById(item.poisonId) || findByName(item.name)) : null;
    if (!item || !poison) return { ok: false, reason: "Dose de veneno não encontrada." };
    decrementDose(p, item);
    const created = addPoisonDoseToInventory(p, poison, 1, item.purityBonusDC || 0, { appType: item.appType || poison.appType, diluted: item.diluted, saturated: item.saturated, bypassCreatureName: target });
    if (global.LIVRO_ALMA_STORE) global.LIVRO_ALMA_STORE.save("poison:synthesis");
    return { ok: true, item: created, summary: `🩸 ${poison.name} sintetizado contra "${target}" (ignora resistência/imunidade)!` };
  }

  function applySaturatedVenom(itemId, profile, options) {
    const p = hub.getProfile(profile);
    if (!p || hub.getClassLevel(p, "curandeiro") < 15) return { ok: false, reason: "Exige Curandeiro Nv. 15 (Reagente Saturado)." };
    const item = findDose(p, itemId);
    const poison = item ? (getById(item.poisonId) || findByName(item.name)) : null;
    if (!item || !poison) return { ok: false, reason: "Dose de veneno não encontrada." };
    if (item.saturated) return { ok: false, reason: "Esta dose já está saturada." };
    const sp = hub.consumeHerbStock(p, { preto: 5, azul: 5 }, options);
    if (!sp.ok) return { ok: false, reason: "Faltam 5× Ramo Preto e 5× Ramo Azul." };
    decrementDose(p, item);
    const created = addPoisonDoseToInventory(p, poison, 1, item.purityBonusDC || 0, { appType: item.appType || poison.appType, diluted: false, saturated: true, bypassCreatureName: item.bypassCreatureName });
    if (global.LIVRO_ALMA_STORE) global.LIVRO_ALMA_STORE.save("poison:saturated");
    return { ok: true, item: created, summary: `⚗️ ${poison.name} saturado (dobra os dados de dano)!` };
  }

  function auditIllegalPossession(profile) {
    const p = hub.getProfile(profile);
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) {
      return { hasIllegal: false, totalDoses: 0, totalFinePo: 0, highestDegree: 0, entries: [], verdict: "Posse regular — nenhum veneno ilegal encontrado na mochila.", cautionHint: "" };
    }

    const entries = [];
    let totalDoses = 0;
    let totalFinePo = 0;
    let highestDegree = 0;

    p.inventory.items.forEach((it) => {
      if (!it || (Number(it.qty) || 0) <= 0 || it.subType === "poison_ingredient") return;
      const poison = (it.poisonId && getById(it.poisonId)) || findByName(it.name);
      if (poison && poison.isIllegal) {
        const qty = Math.max(1, parseInt(it.qty, 10) || 1);
        const fine = qty * poison.finePo;
        totalDoses += qty;
        totalFinePo += fine;
        highestDegree = Math.max(highestDegree, poison.illegalDegree);
        entries.push({ itemId: it.id, itemName: it.name, poison, qty, unitPricePo: poison.pricePo, finePo: fine, degree: poison.illegalDegree, tierInfo: LEGALITY_TIERS[poison.legality] });
      }
    });

    const verdict = !entries.length
      ? "Posse regular — nenhum veneno ilegal encontrado na mochila."
      : (highestDegree >= 2
        ? `⚠️ CUIDADO — PORTE ILEGAL (Grau II): ${totalDoses} dose(s) proibida(s). SE for pego em vistoria, risco de PRISÃO + Multa de ${totalFinePo.toLocaleString("pt-BR")} po (10×)!`
        : `⚠️ CUIDADO — PORTE ILEGAL (Grau I): ${totalDoses} dose(s) proibida(s). SE for pego em vistoria, risco de confisco + Multa de ${totalFinePo.toLocaleString("pt-BR")} po (10×).`);

    return {
      hasIllegal: entries.length > 0,
      totalDoses,
      totalFinePo,
      highestDegree,
      entries,
      verdict,
      cautionHint: entries.length ? "Alerta preventivo. A vistoria e a reação do personagem acontecem integralmente na mesa presencial." : ""
    };
  }

  function filterPoisons(filters, profile) {
    const f = filters || {};
    const q = hub.norm(f.query || "");
    const p = hub.getProfile(profile);
    return POISONS_LIST.filter((ps) => {
      if (f.group && f.group !== "all" && ps.group !== f.group) return false;
      if (f.appType && f.appType !== "all" && ps.appType !== f.appType) return false;
      if (f.tier && f.tier !== "all" && String(ps.tier) !== String(f.tier)) return false;
      if (f.legality === "illegal" && !ps.isIllegal) return false;
      if (f.legality === "legal" && ps.isIllegal) return false;
      if (f.knownOnly && !knowsRecipe(ps.id, p)) return false;
      if (f.unknownOnly && knowsRecipe(ps.id, p)) return false;
      if (q && !hub.norm(`${ps.name} ${ps.enName} ${ps.effect} ${ps.specialIngredientName} ${ps.appType} ${(ps.conditions || []).join(" ")}`).includes(q)) return false;
      return true;
    });
  }

  function buildFormulaQrPayload(poisonId, note) {
    const poison = getById(poisonId);
    if (!poison) return null;
    return {
      kind: "receita_veneno",
      poisonId: poison.id,
      title: `Fórmula de Veneno: ${poison.name}`,
      author: "Mestre / Guilda Clandestina",
      body: `Ramos: ${formatHerbsText(poison.herbs)} + 1× ${poison.specialIngredientName} (CD ${poison.craftDC} • ${poison.craftTimeLabel}). ${poison.effect}${note ? ` — Nota: ${note}` : ""}`,
      addQuest: false
    };
  }

  function applyFormulaQrPayload(payload, profile) {
    if (!payload || payload.kind !== "receita_veneno" || !payload.poisonId) {
      return { ok: false, reason: "Pacote QR de fórmula de veneno inválido." };
    }
    return learnRecipe(payload.poisonId, payload.author ? `Pergaminho QR (${payload.author})` : "Pergaminho QR", profile);
  }

  /* --------------------------------------------------------------------------
     7. REGISTRO NA CENTRAL DE BANCADAS & EXPORTAÇÃO `LIVRO_ALMA_VENENOS`
     -------------------------------------------------------------------------- */
  hub.registerRecipeDomain("venenos", {
    label: "Venenos & Toxicologia",
    catalog: POISONS_LIST,
    byId: BY_ID,
    starterDefaults: ["veneno_basico_5e", "veneno_basico_2024"],
    benchKey: "venenos",
    getAutoKnownIds(prof) {
      return {
        replaceAll: false,
        ids: hub.isCurandeiro(prof) ? ["pocao_envenenamento", "soro_verdade"] : []
      };
    },
    computeAllowance: getRecipeAllowanceSummary
  });

  const VENENOS_API = {
    VERSION: "7.0.0",
    name: "Bancada de Venenos",
    icon: "☠️",
    order: 3,
    requiredToolIds: ["kit_venenos"],
    FINE_MULTIPLIER,
    HERB_META,
    APPLICATION_TYPES,
    LEGALITY_TIERS,
    POISON_GROUPS,
    SPECIAL_INGREDIENTS,
    INGREDIENTS_BY_ID,
    LIST: POISONS_LIST,
    BY_ID,
    ILLEGAL_POISONS,
    COUNTS: {
      total: POISONS_LIST.length,
      classicos: POISONS_LIST.filter((p) => p.group === "classico").length,
      dmg2024: POISONS_LIST.filter((p) => p.group === "dmg2024").length,
      ineditos: POISONS_LIST.filter((p) => p.group === "inedito").length,
      expansaoV7: POISONS_LIST.filter((p) => p.group === "expansao_v7").length,
      ilegais: ILLEGAL_POISONS.length,
      ingredientes: SPECIAL_INGREDIENTS.length
    },
    checkAccess: canAccessPoisonBench,
    getById,
    findByName,
    getIngredientById,
    findIngredientsForCreature,
    formatHerbsText,
    getCraftCostEstimatePo,
    hasPoisonerProficiency,
    hasPhysicalPoisonKit,
    canAccessPoisonBench,
    isPoisonSpecialist,
    canUseBrownWildcard,
    hasReliableTalentForPoison,
    getKnownRecipes,
    ensureKnownRecipes,
    knowsRecipe,
    getRecipeAllowanceSummary,
    getMaxKnownSlots,
    learnRecipe,
    forgetRecipe,
    getSpecialIngredientStockCount,
    canCraftPoison,
    getDistillCheckBonus,
    rollDistillPoison,
    rollReverseEngineer,
    rollExtractIngredient,
    applyToxicologyRetype,
    applyToxicologyDilute,
    applyVenomSynthesis,
    applySaturatedVenom,
    addPoisonDoseToInventory,
    addSpecialIngredientToInventory,
    auditIllegalPossession,
    filterPoisons,
    buildFormulaQrPayload,
    applyFormulaQrPayload
  };

  hub.registerBench("venenos", VENENOS_API);
  global.LIVRO_ALMA_VENENOS = VENENOS_API;
})(window);
