/* ============================================================================
   LIVRO DA ALMA v4.0 — ENTREGA 19: GUIA DO MESTRE 2024 (PARTE 1: REGRAS & TESOUROS)
   Arquivo: data/codex/dmg-regras-tesouros.js
   Camada Exclusiva do Mestre (🔒 PIN):
     - Protegido contra spoilers: bloqueado para jogadores comuns no Códex até
       que o Mestre desbloqueie o PIN (`LIVRO_ALMA_STORE.isGmUnlocked()`).
     - Funda o objeto global `LIVRO_ALMA_CODEX_DMG` (que receberá a Parte 2:
       Catálogo de Itens Mágicos 2024 e Tabelas por Tema na Entrega 20).
   Conteúdo 100% completo (DMG 2024 + Regras da Campanha):
     1. Orçamento de XP por Encontro 2024 (Níveis 1–20: Baixo / Moderado / Alto)
        + Regras de Horda (Mob Combat) e Escala de Dano Improvisado
     2. Armadilhas 2024 (10 Armadilhas Clássicas + Escala de CD/Dano por Patamar)
     3. Perigos Ambientais & Clima Extremo (12 Perigos oficiais do DMG 2024)
     4. Equipamentos de Cerco, Contágios Mágicos, Maldições, Bênçãos & Amuletos
     5. Referência Legal da Guarda (ponte com os 8 Venenos Ilegais — Multa 10×)
     6. Sistema Completo de Bastiões 2024 (Cap. 8):
        - Instalações Básicas, 25 Instalações Especiais (Nv. 5, 9, 13 e 17),
          Ordens de Bastião e Rolador 1d100 de Eventos de Bastião
     7. Tesouros Oficiais DMG 2024 (para o Gerador QR de Baús de Espólio #26):
        - Todas as 6 Faixas de Gemas (10, 50, 100, 500, 1.000 e 5.000 po)
        - Todas as 5 Faixas de Objetos de Arte (25, 250, 750, 2.500 e 7.500 po)
        - Roladores CSPRNG de Tesouro Individual e Tesouro Acumulado (Hoard)
          por Patamar de ND (0–4, 5–10, 11–16 e 17+).
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     UTILITÁRIOS CSPRNG & PROTEÇÃO DO MODO MESTRE
     -------------------------------------------------------------------------- */
  function rollDie(sides) {
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(sides);
    }
    return Math.floor(Math.random() * sides) + 1;
  }

  function rollDice(count, sides) {
    let total = 0;
    const rolls = [];
    const n = Math.max(1, parseInt(count, 10) || 1);
    const s = Math.max(2, parseInt(sides, 10) || 6);
    for (let i = 0; i < n; i++) {
      const r = rollDie(s);
      total += r;
      rolls.push(r);
    }
    return { total, rolls };
  }

  function pickRandom(arr) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[rollDie(arr.length) - 1] || arr[0];
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function isGmUnlocked() {
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.isGmUnlocked === "function") {
      return global.LIVRO_ALMA_STORE.isGmUnlocked();
    }
    return false;
  }

  /* --------------------------------------------------------------------------
     1. ORÇAMENTO DE XP POR ENCONTRO (DMG 2024 — CAP. 4) & DANO IMPROVISADO
     -------------------------------------------------------------------------- */
  // Valores oficiais DMG 2024 por PERSONAGEM (multiplique pelo nº de jogadores!)
  const ENCOUNTER_XP_BUDGET_2024 = [
    { level: 1,  low: 50,   moderate: 75,    high: 100   },
    { level: 2,  low: 100,  moderate: 150,   high: 200   },
    { level: 3,  low: 150,  moderate: 225,   high: 400   },
    { level: 4,  low: 250,  moderate: 375,   high: 500   },
    { level: 5,  low: 500,  moderate: 750,   high: 1100  },
    { level: 6,  low: 600,  moderate: 1000,  high: 1400  },
    { level: 7,  low: 750,  moderate: 1300,  high: 1700  },
    { level: 8,  low: 1000, moderate: 1700,  high: 2100  },
    { level: 9,  low: 1300, moderate: 2000,  high: 2600  },
    { level: 10, low: 1600, moderate: 2300,  high: 3100  },
    { level: 11, low: 1900, moderate: 2900,  high: 4100  },
    { level: 12, low: 2200, moderate: 3700,  high: 4700  },
    { level: 13, low: 2600, moderate: 4200,  high: 5400  },
    { level: 14, low: 2900, moderate: 4900,  high: 6200  },
    { level: 15, low: 3300, moderate: 5400,  high: 7800  },
    { level: 16, low: 3800, moderate: 6100,  high: 9800  },
    { level: 17, low: 4500, moderate: 7200,  high: 11700 },
    { level: 18, low: 5000, moderate: 8700,  high: 14200 },
    { level: 19, low: 5500, moderate: 10700, high: 17200 },
    { level: 20, low: 6400, moderate: 13200, high: 22000 }
  ];

  function getEncounterXpBudget(partyLevels) {
    const levels = Array.isArray(partyLevels) && partyLevels.length ? partyLevels : [1, 1, 1, 1];
    let low = 0, moderate = 0, high = 0;
    levels.forEach((lv) => {
      const clamped = Math.max(1, Math.min(20, parseInt(lv, 10) || 1));
      const row = ENCOUNTER_XP_BUDGET_2024[clamped - 1];
      if (row) {
        low += row.low;
        moderate += row.moderate;
        high += row.high;
      }
    });
    return {
      partySize: levels.length,
      low,
      moderate,
      high,
      note: "Na 5.5e (DMG 2024), NÃO existe mais multiplicador por número de monstros — apenas some o XP base dos monstros e compare ao orçamento!"
    };
  }

  // Escala de Dano & CD por Patamar (Armadilhas, Perigos e Improviso — DMG 2024)
  const HAZARD_SEVERITY_BY_TIER = [
    { tier: 1, levels: "Nv. 1–4",   nuisance: "1d10 (5)",  deadly: "2d10 (11)",  dc: "10–13", atkBonus: "+4 a +6" },
    { tier: 2, levels: "Nv. 5–10",  nuisance: "2d10 (11)", deadly: "4d10 (22)",  dc: "12–15", atkBonus: "+6 a +8" },
    { tier: 3, levels: "Nv. 11–16", nuisance: "4d10 (22)", deadly: "10d10 (55)", dc: "15–18", atkBonus: "+8 a +10" },
    { tier: 4, levels: "Nv. 17–20", nuisance: "10d10 (55)",deadly: "18d10 (99)", dc: "17–20", atkBonus: "+10 a +12" }
  ];

  // Tabela Rápida de Regras de Horda (Mob Combat — DMG 2024)
  const MOB_COMBAT_TABLE = [
    { d20Needed: "1–5",   attackersPerHit: 1 },
    { d20Needed: "6–12",  attackersPerHit: 2 },
    { d20Needed: "13–14", attackersPerHit: 3 },
    { d20Needed: "15–16", attackersPerHit: 4 },
    { d20Needed: "17–18", attackersPerHit: 5 },
    { d20Needed: "19",    attackersPerHit: 10 },
    { d20Needed: "20",    attackersPerHit: 20 }
  ];

  /* --------------------------------------------------------------------------
     2. ARMADILHAS OFICIAIS (DMG 2024 — CAP. 3)
     -------------------------------------------------------------------------- */
  const TRAPS_2024 = [
    {
      id: "trap_fossa_escondida", name: "Fossa Escondida com Estacas", enName: "Spiked Pit",
      tier: "Nv. 1–4 (Incômodo / Mortal)", detectDC: 15, disarmDC: 15,
      trigger: "Pisar sobre a tampa camuflada (3×3 m, profundidade 3 m ou 6 m).",
      effect: "TR DES CD 15 ou cai no fosso: 1d6 Concussão por 3 m de queda + 2d10 Perfurante das estacas (sucesso evita cair). Escalar exige Atletismo CD 15."
    },
    {
      id: "trap_agulha_envenenada", name: "Agulha Envenenada em Fechadura", enName: "Poisoned Needle",
      tier: "Nv. 1–4 (Incômodo)", detectDC: 15, disarmDC: 15,
      trigger: "Abrir baú/porta sem a chave ou falhar ao destrancar sem desarmar antes.",
      effect: "1 Perfurante + TR CON CD 15 ou 2d10 Veneno + condição Envenenado por 1 hora (sucesso = metade do dano, sem condição)."
    },
    {
      id: "trap_rede_queda", name: "Rede Suspensa", enName: "Falling Net",
      tier: "Nv. 1–4 (Incômodo)", detectDC: 10, disarmDC: 15,
      trigger: "Romper fio de disparo atravessando passagem (3×3 m).",
      effect: "TR FOR CD 10 ou fica Impedido sob a rede (Atletismo CD 10 ou 5 Cortante contra CA 10 liberta)."
    },
    {
      id: "trap_dardos_envenenados", name: "Chuva de Dardos Envenenados", enName: "Poisoned Darts",
      tier: "Nv. 1–4 (Mortal)", detectDC: 15, disarmDC: 15,
      trigger: "Pisar em placa de pressão em corredor.",
      effect: "Dispara 1d3 dardos (+8 ataque, 1d4 Perfurante + TR CON CD 15 ou 2d10 Veneno cada; sucesso = metade)."
    },
    {
      id: "trap_teto_desabando", name: "Teto Desabando", enName: "Collapsing Roof",
      tier: "Nv. 5–10 (Mortal)", detectDC: 10, disarmDC: 15,
      trigger: "Romper fio de disparo sustentando escoras de pedra (3×3 m).",
      effect: "TR DES CD 15 ou 4d10 Concussão + cai Caído e Soterrado/Impedido sob escombros (Atletismo CD 15 para sair; sucesso = metade e não soterrado)."
    },
    {
      id: "trap_estatua_fogo", name: "Estátua Cuspideira de Fogo", enName: "Fire-Breathing Statue",
      tier: "Nv. 5–10 (Mortal)", detectDC: 15, disarmDC: 15,
      trigger: "Pisar em placa na frente da estátua (Cone de 9 m).",
      effect: "TR DES CD 15 ou 4d10 de dano de Fogo (metade em sucesso). Pode ser neutralizada com Dissipar Magia (CD 13) ou travando o mecanismo."
    },
    {
      id: "trap_lamina_ceifadora", name: "Lâminas Ceifadoras de Parede", enName: "Scything Blades",
      tier: "Nv. 5–10 (Mortal)", detectDC: 15, disarmDC: 15,
      trigger: "Placa de pressão ou gatilho rúnico em corredor de 6 m.",
      effect: "Ataque +8 contra todas criaturas no corredor: acerto causa 4d10 Cortante (rearma-se automaticamente todo turno até ser desarmada)."
    },
    {
      id: "trap_esfera_rolante", name: "Esfera de Pedra Rolante", enName: "Rolling Sphere",
      tier: "Nv. 11–16 (Mortal)", detectDC: 15, disarmDC: 20,
      trigger: "Pisar em placa oculta libera esfera de pedra de 3 m de diâmetro (Iniciativa +8, move 18 m/rodada).",
      effect: "Atravessa criaturas no caminho: TR DES CD 15 ou 10d10 Concussão + cai Caído! Parar a esfera exige Ação + Atletismo CD 20 (reduz velocidade em 4,5 m)."
    },
    {
      id: "trap_fossa_acida", name: "Fossa Profunda de Ácido & Alçapão", enName: "Acid Pit & Trapdoor",
      tier: "Nv. 11–16 (Mortal)", detectDC: 18, disarmDC: 18,
      trigger: "Alçapão trancado por mola sobre poço de 9 m com ácido no fundo.",
      effect: "TR DES CD 17 ou cai (3d6 Concussão + 6d10 Ácido imediato e 4d10 Ácido no início de cada turno submerso; alçapão fecha em 1 rodada!)."
    },
    {
      id: "trap_esfera_aniquilacao", name: "Armadilha da Esfera de Aniquilação", enName: "Sphere of Annihilation Trap",
      tier: "Nv. 17–20 (Mortal)", detectDC: 20, disarmDC: 20,
      trigger: "Boca demoníaca escura em estátua antiga escondendo uma Esfera de Aniquilação.",
      effect: "Qualquer objeto ou criatura que tocar a escuridão faz TR DES CD 19 ou sofre 8d10 de dano de Energia (reduzir a 0 PV apaga o corpo da existência!)."
    }
  ];

  /* --------------------------------------------------------------------------
     3. PERIGOS AMBIENTAIS, CLIMA, CERCO & REGRAS DO MESTRE (DMG 2024)
     -------------------------------------------------------------------------- */
  const ENVIRONMENTAL_HAZARDS = [
    { id: "haz_mofo_marrom",  name: "Mofo Marrom",         enName: "Brown Mold",     desc: "Cresce em lugares escuros (3×3 m). Quem inicia turno ou entra a 1,5 m faz TR CON CD 12 ou 4d10 Frio. Fogo faz o mofo CRESCER instantaneamente; qualquer dano de Frio o destrói!" },
    { id: "haz_limo_verde",   name: "Limo Verde",          enName: "Green Slime",    desc: "Goteja de tetos (TR DES CD 10 evita). Causa 1d10 Ácido/turno (2d10 em madeira/metal!), destrói equipamentos não mágicos. Destruído por Luz Solar, Fogo, Frio ou Radiante." },
    { id: "haz_mofo_amarelo", name: "Mofo Amarelo",        enName: "Yellow Mold",    desc: "Ao ser tocado ejeta nuvem de esporos (cubo 3 m): TR CON CD 15 ou 2d10 Veneno + Envenenado por 1 min (1d10/turno). Luz Solar ou Fogo destrói." },
    { id: "haz_areia_moved",  name: "Areia Movediça",      enName: "Quicksand",      desc: "Pisar afunda 1d4×30 cm (Impedido). Escapar: Ação + Atletismo CD 10 + 30 cm afundado; afundar acima da cabeça inicia Sufocamento!" },
    { id: "haz_vinha_navalh", name: "Vinha-Navalha",       enName: "Razorvine",      desc: "Trepadeira afiada (CA 11, 25 PV por 3 m). Entrar ou iniciar turno em contato causa 1d10 Cortante (TR DES CD 10 evita)." },
    { id: "haz_gelo_fino",    name: "Gelo Fino & Água Gélida", enName: "Thin Ice",   desc: "Suporta peso limitado (3d10×5 kg). Cair em água gelada exige TR CON CD 10 por minuto além de CON minutos ou +1 Exaustão!" },
    { id: "haz_gelo_esc",     name: "Gelo Escorregadio",   enName: "Slippery Ice",   desc: "Terreno Difícil: ao entrar pela 1ª vez no turno, TR DES CD 10 ou cai Caído." },
    { id: "haz_frio_ext",     name: "Frio Extremo (≤−18 °C)", enName: "Extreme Cold", desc: "A cada hora exposto sem roupas de frio ou Resistência a Frio: TR CON CD 10 ou +1 Exaustão (5.5e)." },
    { id: "haz_calor_ext",    name: "Calor Extremo (≥38 °C)", enName: "Extreme Heat", desc: "A cada hora sem água suficiente (dobro do normal!): TR CON CD 5 (+1 por hora adicional; Desvantagem em Armadura Média/Pesada) ou +1 Exaustão!" },
    { id: "haz_altitude",     name: "Grande Altitude (≥3.000 m)", enName: "High Altitude", desc: "Cada hora de viagem conta como 2 horas para fadiga até o grupo se aclimatar (30 dias)." },
    { id: "haz_vento_forte",  name: "Vento Forte",         enName: "Strong Wind",    desc: "Desvantagem em ataques com armas à distância e Percepção auditiva; dispersa gases/névoas e apaga chamas desprotegidas." },
    { id: "haz_chuva_forte",  name: "Chuva / Neve Forte",  enName: "Heavy Precipitation", desc: "Área Levemente Obscurecida (Desvantagem em Percepção visual/auditiva); apaga chamas abertas." }
  ];

  const SIEGE_EQUIPMENT = [
    { name: "Balista Pesada",      size: "Grande", ac: 15, hp: 50,  crew: "3 Ações (carregar, mirar, disparar)", atk: "+6 Dist (36/144 m)", dmg: "3d10 Perfurante" },
    { name: "Canhão de Cerco",     size: "Grande", ac: 19, hp: 75,  crew: "3 Ações",                             atk: "+6 Dist (180/720 m)", dmg: "8d10 Concussão" },
    { name: "Mangonel (Catapulta)",size: "Grande", ac: 15, hp: 100, crew: "5 Ações (não acerta a ≤18 m)",        atk: "+5 Dist (60/240 m)",  dmg: "5d10 Concussão" },
    { name: "Trabuquete",          size: "Enorme", ac: 15, hp: 150, crew: "5 Ações (não acerta a ≤18 m)",        atk: "+5 Dist (90/360 m)",  dmg: "8d10 Concussão" },
    { name: "Aríete Coberto",      size: "Grande", ac: 15, hp: 100, crew: "4+ criaturas (Cobertura Total em cima)",atk: "+8 CaC",              dmg: "3d10 Concussão (dobrado em estruturas)" },
    { name: "Caldeirão de Óleo",   size: "Grande", ac: 15, hp: 20,  crew: "3 Ações",                             atk: "Área 3×3 m abaixo",   dmg: "TR DES CD 15 ou 3d6 Fogo" }
  ];

  const MAGICAL_CONTAGIONS = [
    { name: "Febre da Gargalhada (Cackle Fever)", dc: 13, desc: "Afeta Humanoides (Gnomos imunes): +1 Exaustão; sob estresse faz TR CON ou ri Incapacitado por 1 min e contagia a 3 m!" },
    { name: "Praga dos Esgotos (Sewer Plague)",   dc: 11, desc: "Transmitida por ratos/esgotos: após 1d4 dias, +1 Exaustão e gastar Dados de Vida não cura PV até vencer 2 TR CON diários." },
    { name: "Podridão da Visão (Sight Rot)",      dc: 15, desc: "Transmitida por água contaminada: −1 cumulativo em testes visuais por dia até ficar Cego (curado por Restauração Menor ou pomada de olíbano 25 po)." }
  ];

  const SUPERNATURAL_GIFTS = [
    { kind: "Bênção", name: "Bênção da Saúde",           desc: "Constituição aumenta em +2 (teto sobe para 22)." },
    { kind: "Bênção", name: "Bênção da Proteção",        desc: "+1 na CA e +1 em todos os Testes de Resistência." },
    { kind: "Bênção", name: "Bênção da Resistência Mágica", desc: "Vantagem em Testes de Resistência contra magias." },
    { kind: "Bênção", name: "Bênção de Valhalla",        desc: "1×/7 dias convoca espíritos guerreiros (como Trombeta de Valhalla de Prata)." },
    { kind: "Amuleto", name: "Amuleto do Heroísmo",      desc: "1 uso: ganha os efeitos de Poção de Heroísmo (10 PV Temp + Bênção 1h)." },
    { kind: "Amuleto", name: "Amuleto da Vitalidade",    desc: "1 uso: ganha os efeitos de Poção de Vitalidade (remove Exaustão + cura máxima em DV)." },
    { kind: "Amuleto", name: "Amuleto da Restauração",   desc: "3 usos: conjura Restauração Maior ou Restauração Menor sem slot." }
  ];

  /* --------------------------------------------------------------------------
     4. SISTEMA DE BASTIÕES 2024 (DMG CAP. 8 — COMPLETO PARA MESTRES)
     -------------------------------------------------------------------------- */
  const BASTION_SYSTEM = {
    overview: "A partir do Nível 5, personagens podem fundar um Bastião (base própria). A cada 7 dias de campanha (1 Turno de Bastião), cada Instalação Especial executa 1 Ordem (Fabricar, Empoderar, Colher, Recrutar, Pesquisar ou Negociar) ou o Bastião inteiro executa Manter (disparando 1 Evento aleatório 1d100).",
    slotsByLevel: [
      { minLevel: 5,  specialFacilities: 2, note: "Funda o Bastião com 2 Instalações Básicas + 2 Especiais (Nv. 5)." },
      { minLevel: 9,  specialFacilities: 4, note: "Expande para 4 Instalações Especiais (libera instalações Nv. 9)." },
      { minLevel: 13, specialFacilities: 5, note: "Expande para 5 Instalações Especiais (libera instalações Nv. 13)." },
      { minLevel: 17, specialFacilities: 6, note: "Ápice: 6 Instalações Especiais (libera instalações Nv. 17)." }
    ],
    basicFacilities: [
      { name: "Quarto / Dormitório",     costPo: 500,  days: 20, size: "Aconchegante (4 quad.)" },
      { name: "Sala de Jantar",          costPo: 1000, days: 45, size: "Ampla (16 quad.)" },
      { name: "Cozinha",                 costPo: 500,  days: 20, size: "Aconchegante (4 quad.)" },
      { name: "Salão / Sala de Estar",   costPo: 1000, days: 45, size: "Ampla (16 quad.)" },
      { name: "Pátio Interno",           costPo: 3000, days: 125,size: "Vasto (36 quad.)" },
      { name: "Armazém / Depósito",      costPo: 500,  days: 20, size: "Aconchegante (4 quad.)" }
    ],
    specialFacilities: [
      // Nível 5+
      { minLvl: 5,  name: "Estúdio Arcano",      order: "Fabricar",  prereq: "Foco Arcano",         benefit: "Amuletos de Identificação; fabrica Foco Arcano, Livros ou Pergaminhos/Itens Comuns-Incomuns." },
      { minLvl: 5,  name: "Arsenal (Armory)",    order: "Negociar",  prereq: "Nenhum",              benefit: "Armazena armas/armaduras; reduz mortes de Defensores do Bastião (d8 em vez de d6!)." },
      { minLvl: 5,  name: "Quartel (Barracks)",  order: "Recrutar",  prereq: "Nenhum",              benefit: "Recruta até 12 Defensores do Bastião (25 se Vasto) para proteger a base." },
      { minLvl: 5,  name: "Jardim (Garden)",     order: "Colher",    prereq: "Nenhum",              benefit: "Colhe alimentos (100 dias), flores (50 po), Veneno Básico/Antitoxina ou 1 Poção de Cura/turno!" },
      { minLvl: 5,  name: "Biblioteca",          order: "Pesquisar", prereq: "Nenhum",              benefit: "Pesquisa até 3 fatos precisos sobre lendas, monstros ou locais da campanha." },
      { minLvl: 5,  name: "Santuário",           order: "Fabricar",  prereq: "Foco Divino/Druíd.",  benefit: "Amuletos de Palavra Curativa; fabrica Símbolos Sagrados e Água Benta." },
      { minLvl: 5,  name: "Forja (Smithy)",      order: "Fabricar",  prereq: "Nenhum",              benefit: "Forja armas, armaduras mundanas ou itens mágicos de Armamento (Nv. 9+)." },
      { minLvl: 5,  name: "Loja / Armazém",      order: "Negociar",  prereq: "Nenhum",              benefit: "Gera lucro comercial: 50 po (Nv.5), 100 po (Nv.9), 250 po (Nv.13) ou 500 po (Nv.17) por turno!" },
      { minLvl: 5,  name: "Oficina (Workshop)",  order: "Fabricar",  prereq: "Nenhum",              benefit: "6 ferramentas à escolha; gera Inspiração Heroica após Descanso Curto + fabrica itens/planos." },
      // Nível 9+
      { minLvl: 9,  name: "Estufa (Greenhouse)", order: "Colher",    prereq: "Nenhum",              benefit: "Cultiva Fruto Restaurador (Restauração Menor) + colhe Poção de Cura Maior ou venenos (Veneno de Serpente / Soro da Verdade / Assassino)!" },
      { minLvl: 9,  name: "Laboratório",         order: "Fabricar",  prereq: "Nenhum",              benefit: "Produz suprimentos alquímicos (Ácido, Fogo Alquímico) ou destila Venenos (Malícia, Othur, Taggit)!" },
      { minLvl: 9,  name: "Sacristia",           order: "Fabricar",  prereq: "Foco Divino/Druíd.",  benefit: "Recupera 1 espaço de magia (até 5º) após Descanso Curto; fabrica Relíquias e Água Benta." },
      { minLvl: 9,  name: "Escriptório",         order: "Fabricar",  prereq: "Nenhum",              benefit: "Copia livros, cria panfletos (influencia cidade) e escreve Pergaminhos de Magia até 3º círculo!" },
      { minLvl: 9,  name: "Estábulo",            order: "Negociar",  prereq: "Nenhum",              benefit: "Abriga 3+ montarias; Vantagem em Adestrar Animais; vende montarias com +20% de lucro." },
      { minLvl: 9,  name: "Círculo Teletransp.", order: "Recrutar",  prereq: "Nenhum",              benefit: "Círculo de Teletransporte permanente no Bastião + convida 1 Conjurador aliado por 14 dias!" },
      { minLvl: 9,  name: "Teatro",              order: "Empoderar", prereq: "Nenhum",              benefit: "Ensaia peças dando Dado de Teatro (d6→d10) para somar em qualquer d20 até o próximo turno!" },
      { minLvl: 9,  name: "Campo de Treino",     order: "Empoderar", prereq: "Nenhum",              benefit: "Treino de 8h concede bônus por 7 dias: Mestre de Batalha (+1d4 dano), Especialista (1 perícia) ou +1d4 em TR." },
      { minLvl: 9,  name: "Sala de Troféus",     order: "Pesquisar", prereq: "Nenhum",              benefit: "Exibe troféus de monstros; pesquisa segredos de criaturas ou localiza Bugigangas/Itens Comuns." },
      // Nível 13+
      { minLvl: 13, name: "Arquivo",             order: "Pesquisar", prereq: "Nenhum",              benefit: "Guarda 1 Livro de Referência (+5 em perícia INT) e pesquisa magias/conhecimentos lendários." },
      { minLvl: 13, name: "Câmara de Meditação", order: "Empoderar", prereq: "Nenhum",              benefit: "Meditar 7 dias concede Vantagem em 2 tipos de TR aleatórios pelos próximos 7 dias!" },
      { minLvl: 13, name: "Zoológico (Menagerie)", order: "Recrutar",prereq: "Nenhum",              benefit: "Abriga até 4 criaturas (Ex.: Urso-Coruja, Grifo, Tigre Dentes-de-Sabre) como Defensores!" },
      { minLvl: 13, name: "Observatório",        order: "Empoderar", prereq: "Nenhum",              benefit: "Amuleto de Visão no Escuro/Visão Verdadeira + gera Amuleto de Vitalidade/Heroísmo." },
      { minLvl: 13, name: "Taverna (Pub)",       order: "Pesquisar", prereq: "Nenhum",              benefit: "Rede de espiões locais (descobre segredos em 15 km) + serve bebidas mágicas (Efeito de Visão/Resistência/Aumentar)!" },
      { minLvl: 13, name: "Relicário",           order: "Colher",    prereq: "Foco Divino/Druíd.",  benefit: "Colhe Talismã que substitui componentes materiais de até 1.000 po (1 uso)!" },
      // Nível 17+
      { minLvl: 17, name: "Semiplano / Salão das Guildas / Santuário Supremo", order: "Empoderar", prereq: "Nv. 17+", benefit: "Semiplano (sala extradimensional pessoal + 5×Nv PV Temp), Salão de Guilda (50 especialistas) ou Santuário Supremo (cura máxima + Ressurreição 1×/ano!)." }
    ],
    events100: [
      { min: 1,  max: 50,  title: "Tudo Tranquilo",           effect: "A semana passa em paz sem incidentes. O Bastião opera normalmente." },
      { min: 51, max: 55,  title: "Ataque ao Bastião!",       effect: "Força hostil ataca: role 6d6 (cada 1 = 1 Defensor abatido; 0 defensores = 1 instalação desativada por 1 turno)." },
      { min: 56, max: 58,  title: "Criminoso Oportunista",    effect: "Um fugitivo pede abrigo oferecendo 1d6×100 po (guardas podem investigar depois!)." },
      { min: 59, max: 63,  title: "Visitantes Extraordinários",effect: "Personalidade nobre ou caravana paga 1d6×100 po para hospedar-se ou usar uma instalação." },
      { min: 64, max: 68,  title: "Hóspede Ilustre",          effect: "Um aliado influente visita trazendo 1 carta de recomendação, segredo ou presente de 250 po." },
      { min: 69, max: 72,  title: "Animais Perdidos",         effect: "Uma criatura dócil ou exótica aparece buscando abrigo (pode ir para Estábulo/Zoológico)." },
      { min: 73, max: 79,  title: "Descoberta Mágica",        effect: "Seus servos encontram ou criam acidentalmente 1 Poção ou Pergaminho Incomum grátis!" },
      { min: 80, max: 91,  title: "Refugiados",               effect: "2d4 refugiados pedem abrigo e pagam 1d6×100 po em serviços/oferendas se aceitos." },
      { min: 92, max: 98,  title: "Pedido de Socorro",        effect: "Um líder local pede ajuda dos Defensores do Bastião (enviar 4+ rende 1d6×100 po de recompensa!)." },
      { min: 99, max: 100, title: "Tesouro Encontrado!",      effect: "Ao reformar uma parede/porão, encontram um baú escondido com 1 Item Mágico Raro (ou 2d6×250 po)!" }
    ]
  };

  function rollBastionEvent() {
    const r = rollDie(100);
    const ev = BASTION_SYSTEM.events100.find((e) => r >= e.min && r <= e.max) || BASTION_SYSTEM.events100[0];
    return { roll: r, title: ev.title, effect: ev.effect };
  }

  /* --------------------------------------------------------------------------
     5. GEMAS (6 FAIXAS: 10–5.000 PO) & OBJETOS DE ARTE (5 FAIXAS: 25–7.500 PO)
        DMG 2024 CAP. 7 — ALIMENTA O GERADOR QR DE BAÚS DE ESPÓLIO (#26)
     -------------------------------------------------------------------------- */
  const GEMSTONES_DB = {
    10: [
      "Azurita (azul profundo mosqueado)", "Ágata Listada (marrom, azul e branco)", "Quartzo Azul (azul-claro translúcido)",
      "Ágata Olho (anéis cinza e marrom)", "Lápis-Lazúli (azul-celeste com pintas douradas)", "Malaquita (verde estriado)",
      "Ágata Musgo (rosa-claro com veios verdes)", "Obsidiana (negra vitrificada)", "Rodocrosita (rosa-claro opaco)",
      "Olho-de-Tigre (marrom translúcido com brilho dourado)", "Turquesa (azul-esverdeado claro)", "Hematita (cinza metálico)"
    ],
    50: [
      "Pedra-de-Sangue (cinza-escuro com manchas rubras)", "Cornalina (laranja-avermelhado)", "Calcedônia (branco leitoso)",
      "Crisoprásio (verde-maçã translúcido)", "Citrino (amarelo-dourado claro)", "Jaspe (vermelho-escuro opaco)",
      "Pedra-da-Lua (branco translúcido com brilho azulado)", "Ônix (faixas negras e brancas)", "Quartzo Fumê (cinza transparente)",
      "Sardônix (faixas vermelhas e brancas)", "Quartzo Rosa Estrelado (rosa com estrela luminosa)", "Zircão (azul-esverdeado brilhante)"
    ],
    100: [
      "Âmbar (dourado-mel transparente)", "Ametista (roxo profundo)", "Crisoberilo (amarelo-esverdeado)",
      "Coral (carmesim opaco)", "Granada (vermelho-vinho)", "Jade (verde-claro ou esmeralda translúcido)",
      "Azeviche (negro profundo aveludado)", "Pérola (branco, dourado ou rosa cintilante)", "Espinélio (vermelho vivo)",
      "Turmalina (verde-azulado transparente)"
    ],
    500: [
      "Alexandrita (verde-escuro que muda sob luz)", "Água-Marinha (azul-marinho cristalino)", "Pérola Negra (negro puro iridescente)",
      "Espinélio Azul (azul profundo transparente)", "Peridoto (verde-oliva brilhante)", "Topázio (amarelo-dourado luminoso)"
    ],
    1000: [
      "Opala Negra (verde-escuro com lampejos negros e dourados)", "Safira Azul (azul real transparente)", "Esmeralda (verde intenso cristalino)",
      "Opala de Fogo (vermelho flamejante translúcido)", "Opala Branca (azul-claro com reflexos arco-íris)", "Rubi Estrelado (rubi com estrela branca)",
      "Safira Estrelada (safira com estrela branca)", "Safira Amarela (dourado solar cristalino)"
    ],
    5000: [
      "Safira Negra (negro lustroso com brilhos estelares)", "Diamante (transparente azul-branco impecável)", "Jacinto (laranja flamejante puro)",
      "Rubi (carmesim profundo translúcido perfeito)"
    ]
  };

  const ART_OBJECTS_DB = {
    25: [
      "Jarro de prata gravado com videiras", "Estatueta esculpida em osso de dragão-fada", "Bracelete fino de ouro simples",
      "Vestimenta de tecido dourado bordado", "Máscara de veludo negro costurada com fios de prata", "Cálice de cobre com filigranas de prata",
      "Par de dados de osso gravados com runas antigas", "Pequeno espelho em moldura de madeira pintada", "Lenço de seda bordado com brasão nobre",
      "Medalhão de ouro contendo retrato pintado à mão"
    ],
    250: [
      "Anel de ouro cravejado com pedra-de-sangue", "Estatueta de marfim esculpida (cavaleiro alado)", "Bracelete largo de ouro maciço",
      "Gargantilha de prata com pingente de jade", "Coroa de bronze antiga com folhas de louro", "Robe de seda com bordados de fios de prata",
      "Tapeçaria nobre tecida com fios de ouro", "Caneca de latão decorada com jades", "Caixa de estatuetas de animais em turquesa",
      "Gaiola de pássaro em ouro com filigrana de electro"
    ],
    750: [
      "Cálice de prata cravejado com pedras-da-lua", "Espada longa cerimonial folheada a prata com azeviche no pomo", "Harpa esculpida em madeira exótica com marfim e zircões",
      "Pequeno ídolo de ouro maciço", "Pente de ouro em forma de dragão com olhos de granada", "Rolha de garrafa em ouro gravada com folhas e ametistas",
      "Adaga cerimonial de electro com pérola negra no punho", "Broche de prata e ouro em forma de coruja", "Estatueta de obsidiana com incrustações de ouro",
      "Máscara de guerra de ouro pintada"
    ],
    2500: [
      "Corrente fina de ouro cravejada com opala de fogo", "Pintura antiga a óleo obra-prima de mestre esquecido", "Manto bordado de veludo e seda com inúmeras pedras-da-lua",
      "Bracelete de platina cravejado com safira", "Luva cerimonial bordada com lascas de joias", "Tornozeleira de joias antigas de linhagem real",
      "Caixa de música de ouro finamente trabalhada", "Tiara de ouro adornada com quatro águas-marinhas", "Tapa-olho com olho falso de safira e pedra-da-lua",
      "Colar de pequenas pérolas rosadas perfeitas"
    ],
    7500: [
      "Coroa de ouro cravejada de diamantes e rubis", "Anel de platina com rubi estrela imperial", "Pequena estatueta de ouro adornada com rubis",
      "Taça de ouro cravejada de esmeraldas", "Caixa de joias de ouro com filigrana de platina", "Sarcófago infantil cerimonial pintado em ouro puro",
      "Jogo de tabuleiro em jade com peças de ouro maciço", "Chifre de bebida de marfim cravejado de diamantes com filigrana de ouro"
    ]
  };

  function rollGem(valuePo) {
    const valid = [10, 50, 100, 500, 1000, 5000];
    const tier = valid.includes(Number(valuePo)) ? Number(valuePo) : 50;
    const desc = pickRandom(GEMSTONES_DB[tier]);
    return { kind: "gem", valuePo: tier, name: desc.split(" (")[0], desc: `${desc} (Gema de ${tier.toLocaleString("pt-BR")} po)` };
  }

  function rollArtObject(valuePo) {
    const valid = [25, 250, 750, 2500, 7500];
    const tier = valid.includes(Number(valuePo)) ? Number(valuePo) : 250;
    const desc = pickRandom(ART_OBJECTS_DB[tier]);
    return { kind: "art", valuePo: tier, name: desc, desc: `Objeto de Arte avaliado em ${tier.toLocaleString("pt-BR")} po.` };
  }

  /* --------------------------------------------------------------------------
     6. TABELAS DE TESOURO INDIVIDUAL & ACUMULADO (HOARD — DMG 2024 CAP. 4/7)
     -------------------------------------------------------------------------- */
  const TREASURE_TIERS = {
    cr0_4: {
      id: "cr0_4", label: "Patamar I (ND 0–4)", minCr: 0, maxCr: 4,
      indivCoins: () => ({ pc: rollDice(3, 6).total * 10, pp: rollDice(2, 6).total, po: rollDie(6) }),
      hoardCoins: () => ({ pc: rollDice(6, 6).total * 100, pp: rollDice(3, 6).total * 100, po: rollDice(2, 6).total * 10 }),
      valuables: () => (rollDie(2) === 1
        ? { type: "gem", unitPo: 50, qty: rollDice(2, 4).total }
        : { type: "art", unitPo: 25, qty: rollDice(2, 4).total }),
      magicRolls: () => ({ count: rollDie(4) - 1, rarities: ["Comum", "Incomum"] })
    },
    cr5_10: {
      id: "cr5_10", label: "Patamar II (ND 5–10)", minCr: 5, maxCr: 10,
      indivCoins: () => ({ pp: rollDice(4, 6).total * 10, po: rollDice(2, 6).total * 10 }),
      hoardCoins: () => ({ pc: rollDice(2, 6).total * 100, pp: rollDice(2, 6).total * 1000, po: rollDice(6, 6).total * 100, pl: rollDice(3, 6).total * 10 }),
      valuables: () => (rollDie(2) === 1
        ? { type: "gem", unitPo: 100, qty: rollDice(3, 6).total }
        : { type: "art", unitPo: 250, qty: rollDice(2, 4).total }),
      magicRolls: () => ({ count: rollDie(3), rarities: ["Incomum", "Raro"] })
    },
    cr11_16: {
      id: "cr11_16", label: "Patamar III (ND 11–16)", minCr: 11, maxCr: 16,
      indivCoins: () => ({ po: rollDice(2, 6).total * 100, pl: rollDice(2, 6).total * 10 }),
      hoardCoins: () => ({ po: rollDice(4, 6).total * 1000, pl: rollDice(5, 6).total * 100 }),
      valuables: () => (rollDie(2) === 1
        ? { type: "gem", unitPo: 500, qty: rollDice(3, 6).total }
        : { type: "art", unitPo: 750, qty: rollDice(2, 4).total }),
      magicRolls: () => ({ count: rollDie(4), rarities: ["Raro", "Muito Raro"] })
    },
    cr17_plus: {
      id: "cr17_plus", label: "Patamar IV (ND 17+)", minCr: 17, maxCr: 30,
      indivCoins: () => ({ po: rollDice(2, 6).total * 1000, pl: rollDice(8, 6).total * 10 }),
      hoardCoins: () => ({ po: rollDice(12, 6).total * 1000, pl: rollDice(8, 6).total * 1000 }),
      valuables: () => (rollDie(2) === 1
        ? { type: "gem", unitPo: 1000, qty: rollDice(3, 6).total }
        : { type: "art", unitPo: 2500, qty: rollDice(1, 10).total }),
      magicRolls: () => ({ count: rollDie(6), rarities: ["Muito Raro", "Lendário"] })
    }
  };

  function resolveTreasureTierKey(crOrTierId) {
    if (TREASURE_TIERS[crOrTierId]) return crOrTierId;
    const n = Number(crOrTierId) || 0;
    if (n >= 17) return "cr17_plus";
    if (n >= 11) return "cr11_16";
    if (n >= 5) return "cr5_10";
    return "cr0_4";
  }

  function rollIndividualTreasure(crOrTierId) {
    const key = resolveTreasureTierKey(crOrTierId);
    const tier = TREASURE_TIERS[key];
    const coins = Object.assign({ pc: 0, pp: 0, pe: 0, po: 0, pl: 0 }, tier.indivCoins());
    const totalPo = Math.round((coins.pc * 0.01 + coins.pp * 0.1 + coins.pe * 0.5 + coins.po + coins.pl * 10) * 100) / 100;
    return { kind: "individual", tierId: key, tierLabel: tier.label, coins, totalPo };
  }

  /**
   * Rola um Baú de Espólio (Hoard) completo do DMG 2024 pronto para ser enviado
   * como QR Code (`LA4:LOOT`) pelo Hub do Mestre (#26)!
   * Se `dmg-itens-magicos.js` (Entrega 20) já estiver carregado, também sorteia
   * os itens mágicos automaticamente com descrições superficiais sem spoiler!
   */
  function rollTreasureHoard(crOrTierId, themeId) {
    const key = resolveTreasureTierKey(crOrTierId);
    const tier = TREASURE_TIERS[key];
    const coins = Object.assign({ pc: 0, pp: 0, pe: 0, po: 0, pl: 0 }, tier.hoardCoins());
    const valSpec = tier.valuables();

    const items = [];
    // Agrupa gemas/objetos de arte em até 3 lotes legíveis para o baú
    const distinctRolls = Math.min(3, valSpec.qty);
    const basePerRoll = Math.floor(valSpec.qty / distinctRolls);
    let extra = valSpec.qty % distinctRolls;

    for (let i = 0; i < distinctRolls; i++) {
      const q = basePerRoll + (extra > 0 ? 1 : 0);
      if (extra > 0) extra--;
      const obj = valSpec.type === "gem" ? rollGem(valSpec.unitPo) : rollArtObject(valSpec.unitPo);
      items.push({
        name: obj.name,
        category: "quest",
        qty: q,
        weightKg: valSpec.type === "gem" ? 0.01 : 0.5,
        valuePo: obj.valuePo,
        desc: obj.desc
      });
    }

    // Sorteio de Itens Mágicos conectado à Entrega 20 (quando carregada)
    const magicSpec = tier.magicRolls();
    const magicItemsRolled = [];
    const magicApi = global.LIVRO_ALMA_ITENS_MAGICOS;
    if (magicSpec.count > 0 && magicApi && typeof magicApi.rollRandomMagicItem === "function") {
      for (let i = 0; i < magicSpec.count; i++) {
        const rarity = pickRandom(magicSpec.rarities);
        const mi = magicApi.rollRandomMagicItem({ rarity, theme: themeId || "all" });
        if (mi) {
          magicItemsRolled.push(mi);
          items.push({
            name: mi.unidentifiedName || mi.name,
            realName: mi.name,
            rarity: mi.rarity,
            category: "quest",
            qty: 1,
            weightKg: Number(mi.weightKg) || 0.5,
            valuePo: Number(mi.valuePo) || 0,
            requiresAttunement: Boolean(mi.attunement),
            desc: mi.surfaceDesc || "Objeto de aura mágica sutil (use Identificação ou Descanso Curto para revelar propriedades)."
          });
        }
      }
    }

    const coinsPo = coins.pc * 0.01 + coins.pp * 0.1 + coins.pe * 0.5 + coins.po + coins.pl * 10;
    const valuablesPo = valSpec.qty * valSpec.unitPo;

    return {
      kind: "hoard",
      tierId: key,
      tierLabel: tier.label,
      coins,
      items,
      magicItemsRolled,
      totalEstimatedPo: Math.round(coinsPo + valuablesPo)
    };
  }

  /* --------------------------------------------------------------------------
     7. REFERÊNCIA LEGAL DA GUARDA (PONTE COM OS 30 VENENOS & 8 ILEGAIS)
     -------------------------------------------------------------------------- */
  function getGuardPoisonLawSummary() {
    const venApi = global.LIVRO_ALMA_VENENOS;
    const illegals = venApi ? venApi.ILLEGAL_POISONS : [];
    return {
      title: "Código Penal do Reino — Posse de Venenos Ilegais (Multa 10×)",
      fineMultiplier: 10,
      illegalCount: illegals.length,
      summary: "Qualquer personagem flagrado pela guarda portando um dos 8 Venenos Ilegais sofre confisco imediato + multa de 10× o valor de mercado por dose (Grau I: multa ou prisão de 1d4 semanas; Grau II: prisão obrigatória + multa 10×).",
      illegalPoisons: illegals.map((p) => ({
        id: p.id,
        name: p.name,
        degree: p.illegalDegree,
        pricePo: p.pricePo,
        finePo: p.finePo
      }))
    };
  }

  /* --------------------------------------------------------------------------
     8. BUSCA UNIFICADA NO DMG (PROTEGIDA POR PIN DO MESTRE)
     -------------------------------------------------------------------------- */
  function searchDmgRules(query, bypassGmLock) {
    if (!bypassGmLock && !isGmUnlocked()) return null;
    const q = norm(query || "");
    if (!q) {
      return {
        traps: TRAPS_2024,
        hazards: ENVIRONMENTAL_HAZARDS,
        siege: SIEGE_EQUIPMENT,
        bastionFacilities: BASTION_SYSTEM.specialFacilities,
        contagions: MAGICAL_CONTAGIONS,
        gifts: SUPERNATURAL_GIFTS
      };
    }

    return {
      traps: TRAPS_2024.filter((t) => norm(`${t.name} ${t.enName} ${t.trigger} ${t.effect}`).includes(q)),
      hazards: ENVIRONMENTAL_HAZARDS.filter((h) => norm(`${h.name} ${h.enName} ${h.desc}`).includes(q)),
      siege: SIEGE_EQUIPMENT.filter((s) => norm(`${s.name} ${s.dmg}`).includes(q)),
      bastionFacilities: BASTION_SYSTEM.specialFacilities.filter((b) => norm(`${b.name} ${b.order} ${b.benefit}`).includes(q)),
      contagions: MAGICAL_CONTAGIONS.filter((c) => norm(`${c.name} ${c.desc}`).includes(q)),
      gifts: SUPERNATURAL_GIFTS.filter((g) => norm(`${g.kind} ${g.name} ${g.desc}`).includes(q))
    };
  }

  /* --------------------------------------------------------------------------
     9. EXPORTAÇÃO GLOBAL (LIVRO_ALMA_CODEX_DMG)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_CODEX_DMG = {
    ENCOUNTER_XP_BUDGET_2024,
    HAZARD_SEVERITY_BY_TIER,
    MOB_COMBAT_TABLE,
    TRAPS_2024,
    ENVIRONMENTAL_HAZARDS,
    SIEGE_EQUIPMENT,
    MAGICAL_CONTAGIONS,
    SUPERNATURAL_GIFTS,
    BASTION_SYSTEM,
    GEMSTONES_DB,
    ART_OBJECTS_DB,
    TREASURE_TIERS,
    isGmUnlocked,
    getEncounterXpBudget,
    rollBastionEvent,
    rollGem,
    rollArtObject,
    rollIndividualTreasure,
    rollTreasureHoard,
    getGuardPoisonLawSummary,
    searchDmgRules
  };
})(window);