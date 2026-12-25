/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 6, ENTREGA 6.2B: GERADOR DE ENCONTROS (d100)
   Arquivo: js/ui/mestre/geradores/gen-encontros.js
   Exportação Global: window.LIVRO_ALMA_GEN_ENCONTROS
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Histórico de Rolagens 5.5e)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - js/core/svg-tree-engine.js (LIVRO_ALMA_SVG_TREE — Mapa de Biomas SVG)
     - data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
   Novidades v6.0 (Lote 6):
     - Registro automático de todas as rolagens 1d100 na Central de Dados 5.5e
     - Botão "⚡ Iniciativa" para rolar a iniciativa dos inimigos do encontro
     - Botão "⚔️ Arena" enviando qualquer monstro sorteado direto p/ Arena 2D
     - Glossário Vivo clicável nos eventos narrativos, statblocks e Mapa SVG
   ============================================================================ */

(function (global) {
  "use strict";

  // Orçamento oficial de XP por personagem (DMG 2024 — Níveis 1 a 20)
  const XP_BUDGET_2024 = {
    1:  { low: 50,   mod: 75,    high: 100 },
    2:  { low: 100,  mod: 150,   high: 200 },
    3:  { low: 150,  mod: 225,   high: 400 },
    4:  { low: 250,  mod: 375,   high: 500 },
    5:  { low: 500,  mod: 750,   high: 1100 },
    6:  { low: 600,  mod: 1000,  high: 1400 },
    7:  { low: 750,  mod: 1300,  high: 1700 },
    8:  { low: 1000, mod: 1700,  high: 2100 },
    9:  { low: 1300, mod: 2000,  high: 2600 },
    10: { low: 1600, mod: 2300,  high: 3100 },
    11: { low: 1900, mod: 2900,  high: 4100 },
    12: { low: 2200, mod: 3700,  high: 4700 },
    13: { low: 2600, mod: 4200,  high: 5400 },
    14: { low: 2900, mod: 4900,  high: 6200 },
    15: { low: 3300, mod: 5400,  high: 7800 },
    16: { low: 3800, mod: 6100,  high: 9800 },
    17: { low: 4500, mod: 7200,  high: 11700 },
    18: { low: 5000, mod: 8700,  high: 14200 },
    19: { low: 5500, mod: 10700, high: 17200 },
    20: { low: 6400, mod: 13200, high: 22000 }
  };

  const CR_XP_MAP = {
    "0": 10, "1/8": 25, "1/4": 50, "1/2": 100,
    "1": 200, "2": 450, "3": 700, "4": 1100, "5": 1800,
    "6": 2300, "7": 2900, "8": 3900, "9": 5000, "10": 5900,
    "11": 7200, "12": 8400, "13": 10000, "14": 11500, "15": 13000,
    "16": 15000, "17": 18000, "18": 20000, "19": 22000, "20": 25000,
    "21": 33000, "22": 41000, "23": 50000, "24": 62000, "25": 75000,
    "26": 90000, "27": 105000, "28": 120000, "29": 135000, "30": 155000
  };

  const TERRAINS = [
    {
      id: "floresta", name: "Floresta", icon: "🌲", bough: "selvagem",
      typesHint: ["besta", "fada", "planta", "monstruosidade", "humanoide"],
      nameHints: ["lobo", "urso", "aranha", "goblin", "elfo", "driade", "ente", "javali", "coruja", "pantera", "gnoll", "troll"],
      narratives: [
        { title: "Santuário Silvestre Esquecido", desc: "Um altar coberto de musgo com oferendas frescas e ervas raras crescendo ao redor (1d4 Ramos aleatórios; Natureza CD 13)." },
        { title: "Caravana de Lenhadores Encurralada", desc: "Três carroças com um eixo partido cercadas por pegadas recentes; pagam 30 po por escolta até a estrada principal." },
        { title: "Névoa Feérica Repentina", desc: "Luzes azuladas dançam entre os troncos por 1 hora (Sobrevivência CD 14 para não andar em círculos e perder 2h de viagem)." },
        { title: "Acampamento Abandonado às Pressas", desc: "Fogueira ainda morna, mochila rasgada e um diário ensanguentado apontando uma ruína próxima." },
        { title: "Árvore Ancestral Sussurrante", desc: "Uma árvore colossal cujo tronco guarda runas druídicas; oferece um presságio útil a quem deixar água limpa ou prata." }
      ]
    },
    {
      id: "montanha", name: "Montanha & Colinas", icon: "⛰️", bough: "selvagem",
      typesHint: ["gigante", "dragao", "monstruosidade", "elemental", "humanoide"],
      nameHints: ["gigante", "dragao", "grifo", "harpia", "orc", "ogro", "manticora", "roc", "wyvern", "gargula", "goblin", "anao"],
      narratives: [
        { title: "Deslizamento de Pedras na Trilha", desc: "Pedregulhos despencam do desfiladeiro (Percepção CD 14 para aviso prévio; TR DES CD 13 ou 3d6 Concussão e trilha bloqueada por 2h)." },
        { title: "Torre de Vigia em Ruínas", desc: "Antigo posto anão com vista panorâmica de 15 km; abriga um baú enferrujado e pistas sobre criaturas nos picos." },
        { title: "Bando de Cabras Montesas em Fuga", desc: "Dezenas de animais correm ladeira abaixo fugindo de um predador voador grande visto à distância." },
        { title: "Ponte de Cordas Deteriorada", desc: "Atravessa um abismo de 45 m sob ventos fortes (Investigação CD 12 revela que 2 cordas foram parcialmente serradas)." },
        { title: "Eremita Minerador", desc: "Um velho proscrito troca informações sobre cavernas locais e um filão de minério por rações e notícias da cidade." }
      ]
    },
    {
      id: "pantano", name: "Pântano & Brejo", icon: "🐊", bough: "selvagem",
      typesHint: ["besta", "morto-vivo", "monstruosidade", "planta", "limo", "dragao"],
      nameHints: ["crocodilo", "sapo", "hidra", "troll", "bruxa", "zumbi", "esqueleto", "lagarto", "dragao negro", "limo", "serpente"],
      narratives: [
        { title: "Gás de Pântano Inflamável", desc: "Bolhas fétidas sobem da lama em raio de 9 m (Natureza CD 13 identifica risco: qualquer chama aberta detona 3d6 Fogo, TR DES CD 13 ½)." },
        { title: "Barco Afundado pela Metade", desc: "Casco antigo preso em raízes com caixa estanque contendo mapas encharcados e 2d10 po em moedas antigas." },
        { title: "Fogos-Fátuos Guiando para Areia Movediça", desc: "Luzes pálidas atraem viajantes para um bolsão de lama funda (Sobrevivência CD 14 evita afundar; FOR CD 13 para sair)." },
        { title: "Cabana sobre Palafitas", desc: "Moradia de uma herborista reclusa que vende poções básicas e conhece a localização de um covil no brejo." },
        { title: "Árvore dos Enforcados", desc: "Carvalho seco com amuletos de ossos pendurados marcando fronteira territorial de uma tribo ou bruxa local." }
      ]
    },
    {
      id: "planicie", name: "Planície & Estrada", icon: "🌾", bough: "civilizacao",
      typesHint: ["humanoide", "besta", "monstruosidade", "gigante"],
      nameHints: ["bandido", "cavalo", "lobo", "gnoll", "orc", "leao", "grifo", "centauro", "ankheg", "guarda", "veterano"],
      narratives: [
        { title: "Mercador Ambulante de Beira de Estrada", desc: "Carroça colorida puxada por duas mulas oferecendo suprimentos, rumores frescos da capital e troca de moedas." },
        { title: "Patrulha da Guarda Local", desc: "Quatro soldados montados revistam viajantes em busca de contrabando (atenção redobrada se o grupo portar Venenos Ilegais!)." },
        { title: "Tempestade de Verão Repentina", desc: "Chuva torrencial e relâmpagos reduzem visibilidade a 18 m e transformam a estrada em lama (terreno difícil por 1d4 horas)." },
        { title: "Monólito de Fronteira Caído", desc: "Marco antigo com inscrições apagadas (História CD 13 revela rota de contrabando que corta 1 dia de viagem)." },
        { title: "Cavalo Sem Cavaleiro", desc: "Um cavalo de montaria agitado corre pela estrada com alforjes rasgados e uma carta lacrada presa à sela." }
      ]
    },
    {
      id: "urbano", name: "Urbano & Esgotos", icon: "🏰", bough: "civilizacao",
      typesHint: ["humanoide", "morto-vivo", "corruptor", "constructo", "monstruosidade"],
      nameHints: ["bandido", "assassino", "guarda", "nobre", "cultista", "espiao", "mago", "rato", "vampiro", "gargula", "mimico", "doppelganger"],
      narratives: [
        { title: "Batedor de Carteiras na Multidão", desc: "Um jovem ágil tenta furtar a bolsa de um personagem (Percepção Passiva vs 15); se pego, oferece informação sobre a guilda local." },
        { title: "Pregador de Praça & Tumulto", desc: "Uma multidão cerca um orador denunciando desaparecimentos noturnos nos esgotos — gancho imediato de missão." },
        { title: "Beco Interditado pela Milícia", desc: "Guardas isolam a cena de um crime recente com marcas arcanas na parede (Arcanismo/Investigação CD 14)." },
        { title: "Leilão Clandestino em Porão", desc: "Um informante oferece convite para um leilão noturno onde circula um item incomum ou um Orbe de Essência." },
        { title: "Incêndio em Oficina Vizinha", desc: "Fumaça toma a rua; salvar o artesão preso garante desconto permanente ou favor da guilda." }
      ]
    },
    {
      id: "deserto", name: "Deserto & Dunas", icon: "🏜️", bough: "extremo",
      typesHint: ["monstruosidade", "morto-vivo", "elemental", "dragao", "besta", "corruptor"],
      nameHints: ["escorpiao", "mumia", "dragao azul", "verme", "lamia", "genio", "efreeti", "esfinge", "chacal", "hiena", "gnoll", "elemental"],
      narratives: [
        { title: "Tempestade de Areia (Simun)", desc: "Visibilidade cai para 3 m por 1d4 horas; sem abrigo exige TR CON CD 13 ou +1 nível de Exaustão." },
        { title: "Oásis Miragem ou Real", desc: "Palmeiras avistadas a 1 km; 50% de chance de ser um oásis verdadeiro com água fresca (e pegadas frescas na margem)." },
        { title: "Obelisco Meio Soterrado", desc: "Ponta de um templo antigo emergindo da duna após o vento da noite anterior — entrada estreita desce à escuridão." },
        { title: "Caravana de Especiarias Sem Água", desc: "Mercadores oferecem 100 po ou 1 gema de 50 po por 4 cantis de água e orientação até a próxima cidade." },
        { title: "Ossada Colossal de Verme Púrpura", desc: "Costelas brancas formam abrigo natural contra o sol; entre as vértebras brilham fragmentos metálicos antigos." }
      ]
    },
    {
      id: "subterraneo", name: "Subterrâneo & Cavernas", icon: "🕳️", bough: "extremo",
      typesHint: ["aberracao", "limo", "monstruosidade", "morto-vivo", "humanoide", "constructo"],
      nameHints: ["drow", "duergar", "devorador", "observador", "limo", "cubo", "aranha", "mimico", "troglodita", "drider", "golem", "esqueleto", "roper"],
      narratives: [
        { title: "Floresta de Fungos Bioluminescentes", desc: "Cogumelos gigantes emitem Penumbra azulada em 30 m; esporos liberados se agitados (Natureza CD 13 identifica ramos úteis)." },
        { title: "Tremor Sísmico Profundo", desc: "Estalactites caem do teto (TR DES CD 13 ou 2d6 Perfurante) e uma fenda nova se abre revelando passagem secreta." },
        { title: "Rio Subterrâneo de Correnteza Forte", desc: "Água gelada corta o túnel (6 m de largura); um barco abandonado está preso na margem oposta." },
        { title: "Sinais de Giz de Exploradores Anteriores", desc: "Símbolos de aviso ('PERIGO À ESQUERDA', 'FALSO PISO') salvam o grupo da próxima armadilha." },
        { title: "Ecos de Cantos Distantes", desc: "Vozes abafadas reverberam pelos túneis impossibilitando saber a direção exata sem teste de Percepção CD 15." }
      ]
    },
    {
      id: "costa", name: "Costa, Ilhas & Mar", icon: "🌊", bough: "civilizacao",
      typesHint: ["besta", "monstruosidade", "elemental", "humanoide", "dragao", "gigante"],
      nameHints: ["sahuagin", "tubarao", "polvo", "sereia", "harpia", "pirata", "bandido", "dragao bronze", "kraken", "elemental da agua", "caranguejo"],
      narratives: [
        { title: "Naufrágio na Maré Baixa", desc: "O casco partido de um galeão fica acessível por apenas 2 horas antes da maré subir — tesouros e madeira encharcada." },
        { title: "Banco de Neblina Marítima", desc: "Névoa espessa encobre a costa (visibilidade 6 m); ouve-se o sino de um navio sem luzes passando próximo." },
        { title: "Náufrago Agarrado a Destroços", desc: "Um marinheiro exausto possui metade de um mapa de enseada pirata e avisa sobre monstros na baía." },
        { title: "Pescadores com Rede Rasgada", desc: "Uma criatura enorme atravessou as redes há poucos minutos deixando escamas iridescentes presas às cordas." },
        { title: "Farol Apagado", desc: "A lanterna do farol local apagou-se ao anoitecer; navios correm risco de encalhar se ninguém subir para investigar." }
      ]
    },
    {
      id: "artico", name: "Ártico & Tundra", icon: "❄️", bough: "extremo",
      typesHint: ["besta", "gigante", "monstruosidade", "dragao", "elemental", "morto-vivo"],
      nameHints: ["yeti", "urso polar", "lobo invernal", "gigante do gelo", "dragao branco", "remorhaz", "mamute", "mephit", "elemental"],
      narratives: [
        { title: "Nevasca Cortante", desc: "Temperatura despenca drasticamente; sem roupas de frio ou magia exige TR CON CD 12/hora ou +1 Exaustão." },
        { title: "Fenda Oculta sob Neve Fina", desc: "Ponte de neve cede sob o primeiro viajante (Sobrevivência CD 14 detecta; TR DES CD 13 evita queda de 9 m)." },
        { title: "Aurora Boreal Arcana", desc: "O céu pulsa em cortinas esmeralda e violeta; conjuradores sentem energia vibrante (+1d4 temporário no próximo teste de Arcanismo)." },
        { title: "Trenó Abandonado no Gelo", desc: "Cargas intactas de peles e rações, mas os cães sumiram e há marcas de garras enormes ao redor." },
        { title: "Fonte Termal Escondida", desc: "Pequeno vale protegido do vento com águas quentes — local perfeito para um Descanso Longo seguro." }
      ]
    },
    {
      id: "planos", name: "Planos Exteriores & Ruínas Arcanas", icon: "🌌", bough: "extremo",
      typesHint: ["corruptor", "celestial", "aberracao", "elemental", "fada", "constructo", "morto-vivo"],
      nameHints: ["demonio", "diabo", "anjo", "deva", "elemental", "golem", "lich", "balor", "balgura", "slaad", "modron", "abolete", "marut"],
      narratives: [
        { title: "Fenda de Magia Selvagem", desc: "A próxima magia de 1º círculo+ conjurada na área dispara um efeito colateral colorido e caótico (ou recupera 1 espaço de 1º círculo)." },
        { title: "Eco Temporal do Passado", desc: "Ilusões translúcidas reencenam uma batalha antiga no local, revelando a fraqueza de uma criatura ou senha de um portal." },
        { title: "Viajante Planar Perdido", desc: "Uma entidade neutra oferece trocar um segredo cósmico ou 1 Orbe de Essência por uma memória, um item curioso ou ajuda na rota." },
        { title: "Gravidade Alterada", desc: "Por 10 minutos a gravidade cai pela metade na câmara/região: saltos dobram e quedas causam metade do dano." },
        { title: "Obelisco de Sintonização", desc: "Cristal flutuante que recarrega 1 carga de item mágico ou restaura 1 espaço de magia de até 2º círculo (1× por criatura)." }
      ]
    }
  ];

  const ui = {
    viewMode: "generator", // "generator" | "svg"
    terrainId: "floresta",
    balanceMode: "party",  // "party" | "cr"
    partySize: 4,
    partyLevel: 3,
    difficulty: "mod",     // "low" | "mod" | "high"
    targetCr: "3",
    showFullTable: false,
    lastRoll: null,        // { d100, entry, budget, terrain, rolledAt }
    lastInitList: null,    // [{ name, qty, roll, bonus, total }]
    cachedTableKey: "",
    cachedTable: []
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES, UTILITÁRIOS DE CR / XP & LEITURA DINÂMICA DO BESTIÁRIO
     -------------------------------------------------------------------------- */
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function enhanceScope(el, hub) {
    if (hub && typeof hub.enhanceScope === "function") {
      hub.enhanceScope(el);
      return;
    }
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function recordInDice(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll(payload);
    }
  }

  function sendMonsterToArena(monId, hub) {
    if (!monId) return;
    if (global.LIVRO_ALMA_SHELL && typeof global.LIVRO_ALMA_SHELL.closeDialog === "function") {
      global.LIVRO_ALMA_SHELL.closeDialog();
    }
    if (hub && typeof hub.sendMonsterToArena === "function") {
      hub.sendMonsterToArena(monId);
    } else if (global.LIVRO_ALMA_ARENA && typeof global.LIVRO_ALMA_ARENA.openWithMonster === "function") {
      global.LIVRO_ALMA_ARENA.openWithMonster(monId);
    }
  }

  function parseCrNum(cr) {
    const s = String(cr == null ? "0" : cr).trim();
    if (s === "1/8") return 0.125;
    if (s === "1/4") return 0.25;
    if (s === "1/2") return 0.5;
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : 0;
  }

  function getMonsterXp(m) {
    if (m && Number.isFinite(Number(m.xp)) && Number(m.xp) > 0) return Number(m.xp);
    const key = String((m && m.cr) || "0").trim();
    if (CR_XP_MAP[key] != null) return CR_XP_MAP[key];
    const num = Math.round(parseCrNum(key));
    return CR_XP_MAP[String(num)] || 200;
  }

  function getMonsterInitBonus(m) {
    if (m && m.initBonus != null && Number.isFinite(Number(m.initBonus))) return Number(m.initBonus);
    const des = (m && m.attrs && Number(m.attrs.DES)) || 10;
    return Math.floor((des - 10) / 2);
  }

  function getAllBestiaryMonsters(hub) {
    const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO || null;
    const custom = hub && typeof hub.getCustomCreatures === "function" ? hub.getCustomCreatures() : [];
    if (monApi && typeof monApi.getAll === "function") return monApi.getAll(custom);
    if (monApi && Array.isArray(monApi.LIST)) return custom.concat(monApi.LIST);
    return custom.slice();
  }

  function monsterMatchesTerrain(m, terrain) {
    if (!m || !terrain) return false;
    if (Array.isArray(m.habitats) && m.habitats.length) {
      const tNorm = norm(terrain.name);
      const tidNorm = norm(terrain.id);
      if (m.habitats.some((h) => {
        const hn = norm(h);
        return hn.includes(tidNorm) || tNorm.includes(hn) || hn === "qualquer";
      })) return true;
    }
    const nm = norm(`${m.name || ""} ${m.en || ""}`);
    if ((terrain.nameHints || []).some((kw) => nm.includes(norm(kw)))) return true;
    const tp = norm(m.type || "");
    if ((terrain.typesHint || []).some((th) => tp.includes(norm(th)))) return true;
    return false;
  }

  function computeTargetXpBudget() {
    if (ui.balanceMode === "cr") {
      const crXp = CR_XP_MAP[String(ui.targetCr)] || 700;
      return {
        budgetXp: Math.round(crXp * 1.5),
        maxSingleXp: Math.round(crXp * 1.35),
        minSingleXp: Math.max(10, Math.round(crXp * 0.12)),
        label: `ND Alvo ${ui.targetCr} (~${Math.round(crXp * 1.5).toLocaleString("pt-BR")} XP)`
      };
    }
    const lvl = Math.max(1, Math.min(20, parseInt(ui.partyLevel, 10) || 1));
    const size = Math.max(1, Math.min(8, parseInt(ui.partySize, 10) || 4));
    const perChar = (XP_BUDGET_2024[lvl] && XP_BUDGET_2024[lvl][ui.difficulty]) || 150;
    const total = perChar * size;
    const diffLabel = ui.difficulty === "low" ? "Baixa" : (ui.difficulty === "high" ? "Alta" : "Moderada");
    return {
      budgetXp: total,
      maxSingleXp: Math.round(total * 1.15),
      minSingleXp: Math.max(10, Math.round(total * 0.06)),
      label: `${size}× Nv.${lvl} • ${diffLabel} (${total.toLocaleString("pt-BR")} XP)`
    };
  }

  /* --------------------------------------------------------------------------
     2. CONSTRUTOR DA TABELA d100 DINÂMICA (80% COMBATE / 20% NARRATIVO)
     -------------------------------------------------------------------------- */
  function buildD100Table(terrainId, budgetInfo, allMonsters) {
    const terrain = TERRAINS.find((t) => t.id === terrainId) || TERRAINS[0];
    const maxXp = budgetInfo.maxSingleXp;
    const minXp = budgetInfo.minSingleXp;

    const inBudget = allMonsters.filter((m) => {
      const xp = getMonsterXp(m);
      return xp >= minXp && xp <= maxXp;
    });
    const terrainInBudget = inBudget.filter((m) => monsterMatchesTerrain(m, terrain));

    let pool = terrainInBudget;
    if (pool.length < 6) {
      const nearBudget = allMonsters
        .filter((m) => monsterMatchesTerrain(m, terrain))
        .sort((a, b) => Math.abs(getMonsterXp(a) - budgetInfo.budgetXp / 2) - Math.abs(getMonsterXp(b) - budgetInfo.budgetXp / 2));
      pool = Array.from(new Set(pool.concat(nearBudget.slice(0, 12))));
    }
    if (pool.length < 6) {
      const anyNear = allMonsters
        .slice()
        .sort((a, b) => Math.abs(getMonsterXp(a) - budgetInfo.budgetXp / 2) - Math.abs(getMonsterXp(b) - budgetInfo.budgetXp / 2));
      pool = Array.from(new Set(pool.concat(anyNear.slice(0, 16))));
    }

    const combatSlots = 16;
    const rows = [];
    const sortedPool = pool.slice().sort((a, b) => getMonsterXp(a) - getMonsterXp(b));

    for (let i = 0; i < combatSlots; i++) {
      const minRoll = i * 5 + 1;
      const maxRoll = (i + 1) * 5;
      if (!sortedPool.length) {
        rows.push({
          min: minRoll, max: maxRoll, kind: "narrative",
          title: "Trilha Silenciosa", desc: "Nenhum monstro disponível no Bestiário para este filtro."
        });
        continue;
      }

      const idx = Math.floor((i / combatSlots) * sortedPool.length);
      const mon = sortedPool[idx % sortedPool.length];
      const monXp = Math.max(10, getMonsterXp(mon));
      let qty = Math.max(1, Math.min(10, Math.round(budgetInfo.budgetXp / monXp)));
      if (parseCrNum(mon.cr) >= 10) qty = Math.min(2, qty);
      else if (parseCrNum(mon.cr) >= 5) qty = Math.min(4, qty);

      const members = [{ monster: mon, qty, xpEach: monXp }];
      if (i % 3 === 2 && sortedPool.length > 2 && qty >= 2) {
        const buddy = sortedPool[(idx + 1) % sortedPool.length];
        if (buddy && buddy.id !== mon.id) {
          const bXp = Math.max(10, getMonsterXp(buddy));
          const remXp = Math.max(bXp, budgetInfo.budgetXp - monXp);
          const bQty = Math.max(1, Math.min(4, Math.floor(remXp / bXp)));
          members[0].qty = 1;
          members.push({ monster: buddy, qty: bQty, xpEach: bXp });
        }
      }

      const totalXp = members.reduce((s, x) => s + x.qty * x.xpEach, 0);
      const headline = members.map((x) => `${x.qty}× ${x.monster.name}`).join(" + ");

      rows.push({
        min: minRoll,
        max: maxRoll,
        kind: "combat",
        title: headline,
        members,
        totalXp,
        terrainMatch: members.every((x) => monsterMatchesTerrain(x.monster, terrain))
      });
    }

    const narrs = terrain.narratives || [];
    for (let j = 0; j < 5; j++) {
      const nItem = narrs[j % narrs.length] || { title: "Evento Ambiental", desc: "Um presságio incomum marca o horizonte." };
      rows.push({
        min: 81 + j * 4,
        max: 84 + j * 4,
        kind: "narrative",
        title: nItem.title,
        desc: nItem.desc,
        totalXp: 0
      });
    }

    return rows;
  }

  /* --------------------------------------------------------------------------
     3. HELPER PÚBLICO PARA O GERADOR DE DUNGEON SVG
     -------------------------------------------------------------------------- */
  function rollQuickEncounterForDungeon(tierNum, terrainId) {
    const hub = global.LIVRO_ALMA_MESTRE_HUB || null;
    const all = getAllBestiaryMonsters(hub);
    const tier = Math.max(1, Math.min(4, parseInt(tierNum, 10) || 1));
    const lvlMap = { 1: 3, 2: 7, 3: 13, 4: 18 };
    const lvl = lvlMap[tier] || 3;
    const budgetXp = (XP_BUDGET_2024[lvl].mod || 225) * 4;
    const tbl = buildD100Table(terrainId || "subterraneo", {
      budgetXp,
      maxSingleXp: Math.round(budgetXp * 1.1),
      minSingleXp: Math.max(10, Math.round(budgetXp * 0.08))
    }, all);
    const combatRows = tbl.filter((r) => r.kind === "combat");
    if (!combatRows.length) return null;
    const pick = combatRows[(hub ? hub.rollDie(combatRows.length) : Math.floor(Math.random() * combatRows.length) + 1) - 1] || combatRows[0];
    return pick;
  }

  /* --------------------------------------------------------------------------
     4. VISUALIZAÇÃO RÁPIDA DE STATBLOCK, INICIATIVA & MAPA SVG DE BIOMAS
     -------------------------------------------------------------------------- */
  function rollEncounterInitiative(entry, hub) {
    if (!entry || entry.kind !== "combat" || !Array.isArray(entry.members)) return;
    const rolled = entry.members.map((mb) => {
      const m = mb.monster;
      const bonus = getMonsterInitBonus(m);
      const d20 = hub.rollDie(20);
      return {
        name: m.name,
        qty: mb.qty,
        d20,
        bonus,
        total: d20 + bonus
      };
    }).sort((a, b) => b.total - a.total);

    ui.lastInitList = rolled;
    const summaryTxt = rolled
      .map((r) => `${r.qty}× ${r.name}: ${r.total} (d20=${r.d20}${r.bonus >= 0 ? `+${r.bonus}` : r.bonus})`)
      .join(" | ");

    recordInDice({
      label: `Iniciativa do Encontro (${entry.title})`,
      source: "Gerador de Encontros",
      expression: "1d20 + DES",
      total: rolled[0] ? rolled[0].total : 10,
      breakdown: summaryTxt
    });

    hub.playSfx("dice");
    hub.toast(`⚡ <strong>Iniciativa rolada:</strong> ${hub.esc(summaryTxt)}`, 4800);
  }

  function openQuickMonsterModal(mon, hub) {
    if (!mon || !hub) return;
    const attrs = mon.attrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    const modStr = (v) => { const m = Math.floor(((Number(v) || 10) - 10) / 2); return m >= 0 ? `+${m}` : `${m}`; };
    const speedTxt = typeof mon.speed === "object" && mon.speed
      ? `${mon.speed.walk || 9} m${mon.speed.fly ? `, Voo ${mon.speed.fly} m` : ""}${mon.speed.swim ? `, Natação ${mon.speed.swim} m` : ""}`
      : (mon.speed || "9 m");

    const html = `
      <div class="gm-stat-panel">
        <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
          <div>
            <h3>🐉 ${hub.esc(mon.name)}</h3>
            <div class="muted-note">${hub.esc(mon.size || "Médio")} • ${hub.esc(mon.type || "Criatura")}${mon.alignment ? ` • ${hub.esc(mon.alignment)}` : ""}</div>
          </div>
          <span class="badge badge-wax">ND ${hub.esc(mon.cr)} (${getMonsterXp(mon).toLocaleString("pt-BR")} XP)</span>
        </div>
        <div class="tag-list no-glossary" style="margin-bottom:0.45rem;">
          <span class="badge badge-steel">🛡️ CA ${mon.ac}</span>
          <span class="badge badge-emerald">❤️ PV ${mon.hp}${mon.hpFormula ? ` (${hub.esc(mon.hpFormula)})` : ""}</span>
          <span class="badge badge-ink">🧭 ${hub.esc(speedTxt)}</span>
        </div>
        <div class="tag-list no-glossary" style="margin-bottom:0.5rem;">
          ${["FOR", "DES", "CON", "INT", "SAB", "CAR"].map((k) => `<span class="tag-chip"><strong>${k}</strong> ${attrs[k] || 10} (${modStr(attrs[k])})</span>`).join("")}
        </div>
        ${(mon.resistances && mon.resistances.length) ? `<div style="font-size:0.79rem;"><strong>Resistências:</strong> ${hub.esc(mon.resistances.join(", "))}</div>` : ""}
        ${(mon.immunities && mon.immunities.length) ? `<div style="font-size:0.79rem; margin-bottom:0.3rem;"><strong>Imunidades:</strong> ${hub.esc(mon.immunities.join(", "))}</div>` : ""}
        ${(mon.traits || []).map((t) => `<div style="font-size:0.82rem; margin-bottom:0.25rem;"><strong>${hub.esc(t.name)}:</strong> ${hub.esc(t.desc)}</div>`).join("")}
        ${(mon.actions || []).length ? `<div class="mini-label no-glossary" style="margin-top:0.4rem;">⚔️ Ações</div>` : ""}
        ${(mon.actions || []).map((a) => `<div style="font-size:0.82rem; margin-top:0.2rem;"><strong>${hub.esc(a.name)}:</strong> ${hub.esc(a.desc)}</div>`).join("")}
        <div class="inline-controls wrap no-glossary" style="justify-content:flex-end; margin-top:0.65rem;">
          <button type="button" id="btn-enc-goto-arena" class="btn btn-wax btn-sm">⚔️ Testar na Arena</button>
          <button type="button" id="btn-enc-goto-best" class="btn btn-gold btn-sm">🐉 Abrir no Bestiário Completo</button>
        </div>
      </div>`;

    hub.openExpandedModal(`🐉 ${mon.name} (ND ${mon.cr})`, html, (mBody) => {
      const bArena = mBody.querySelector("#btn-enc-goto-arena");
      if (bArena) bArena.onclick = () => sendMonsterToArena(mon.id, hub);

      const bBest = mBody.querySelector("#btn-enc-goto-best");
      if (bBest) {
        bBest.onclick = () => {
          if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.closeDialog();
          hub.switchTab("bestiario", { monsterId: mon.id });
        };
      }
      enhanceScope(mBody, hub);
    });
  }

  function renderBiomesSvgMap(allMonsters, container, rootRender, hub) {
    const svgEngine = global.LIVRO_ALMA_SVG_TREE;
    if (!svgEngine) { ui.viewMode = "generator"; rootRender(); return; }

    const budget = computeTargetXpBudget();
    const W = 1600;
    const H = 1040;
    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };

    const root = addNode({
      id: "enc_root", x: 800, y: 925, r: 30, bough: "root", alwaysVisible: true, status: "reached",
      icon: "🧭", badge: "10 Biomas", shortLabel: "Atlas d100",
      title: "Atlas de Biomas & Encontros (d100)",
      subtitle: budget.label,
      desc: "Clique em qualquer bioma conectado para rolar 1d100 imediatamente ou abrir sua tabela completa."
    });

    const groups = {
      selvagem:    TERRAINS.filter((t) => t.bough === "selvagem"),
      civilizacao: TERRAINS.filter((t) => t.bough === "civilizacao"),
      extremo:     TERRAINS.filter((t) => t.bough === "extremo")
    };

    const placeBough = (list, boughId, baseX, stepX, baseY, stepY) => {
      list.forEach((tr, i) => {
        const compatCount = allMonsters.filter((m) => monsterMatchesTerrain(m, tr)).length;
        const isSel = tr.id === ui.terrainId;
        const nx = baseX + (i % 2) * stepX;
        const ny = baseY - Math.floor(i / 2) * stepY;
        const n = addNode({
          id: `bio_${tr.id}`, x: nx, y: ny, r: isSel ? 25 : 21, bough: boughId,
          status: isSel ? "current" : "reached",
          icon: tr.icon, badge: `${compatCount}🐉`, shortLabel: tr.name.slice(0, 14),
          title: `${tr.icon} ${tr.name}`,
          subtitle: `${compatCount} criatura(s) afinadas no Bestiário • 5 ganchos narrativos`,
          desc: `Orçamento ativo: ${budget.label}.`,
          details: (tr.narratives || []).map((nr) => `📜 ${nr.title}`),
          actionsHtml: `
            <button type="button" class="btn btn-wax btn-sm" data-svg-roll-bio="${tr.id}">🎲 Rolar 1d100 Aqui</button>
            <button type="button" class="btn btn-gold btn-sm" data-svg-pick-bio="${tr.id}">📋 Abrir Tabela</button>`
        });
        edges.push({ fromId: root.id, toId: n.id, bough: boughId, state: isSel ? "active" : "pending", curve: "organic" });
      });
    };

    placeBough(groups.selvagem,    "selvagem",    240, 210, 710, 220);
    placeBough(groups.civilizacao, "civilizacao", 700, 200, 670, 230);
    placeBough(groups.extremo,     "extremo",     1160, 210, 710, 220);

    container.innerHTML = `<div id="gm-enc-svg-host"></div>`;
    svgEngine.mount(container.querySelector("#gm-enc-svg-host"), {
      treeId: "mestre_encontros_biomas",
      width: W, height: H, heightPx: 540,
      boughs: [
        { id: "selvagem",    label: "Terras Selvagens",       shortLabel: "Selvagens",   icon: "🌲", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: groups.selvagem.length,    labelPos: { x: 350, y: 880 }, focusCam: { x: 240, y: -60, scale: 1.4 } },
        { id: "civilizacao", label: "Fronteiras & Costa",     shortLabel: "Fronteiras",  icon: "🏰", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: groups.civilizacao.length, labelPos: { x: 800, y: 850 }, focusCam: { x: -320, y: -60, scale: 1.35 } },
        { id: "extremo",     label: "Domínios Extremos",      shortLabel: "Extremos",    icon: "🕳️", color: "#f43f5e", glow: "#fb7185", dark: "#2d0b14", text: "#fff1f2", count: groups.extremo.length,     labelPos: { x: 1250, y: 880 }, focusCam: { x: -910, y: -60, scale: 1.4 } }
      ],
      nodes, edges,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn" data-enc-vm="generator">📋 Gerador d100</button>
        <button type="button" class="st-hud-btn active" data-enc-vm="svg">🌳 Mapa de Biomas SVG</button>`,
      onBindExtraHud: (shellEl) => {
        shellEl.querySelectorAll("[data-enc-vm]").forEach((b) => { b.onclick = () => { ui.viewMode = b.dataset.encVm; hub.playSfx("click"); rootRender(); }; });
      },
      bindInspector: (inspEl) => {
        inspEl.querySelectorAll("[data-svg-pick-bio]").forEach((b) => {
          b.onclick = () => { ui.terrainId = b.dataset.svgPickBio; ui.viewMode = "generator"; hub.playSfx("click"); rootRender(); };
        });
        inspEl.querySelectorAll("[data-svg-roll-bio]").forEach((b) => {
          b.onclick = () => {
            ui.terrainId = b.dataset.svgRollBio;
            ui.viewMode = "generator";
            executeRoll(allMonsters, hub);
            rootRender();
          };
        });
        enhanceScope(inspEl, hub);
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. EXECUÇÃO DO ROLADOR d100 (GRAVADO NA CENTRAL 5.5e) & RENDER PRINCIPAL
     -------------------------------------------------------------------------- */
  function executeRoll(allMonsters, hub, forcedD100) {
    const budget = computeTargetXpBudget();
    const tbl = buildD100Table(ui.terrainId, budget, allMonsters);
    const d100 = forcedD100 != null ? forcedD100 : hub.rollDie(100);
    const hit = tbl.find((r) => d100 >= r.min && d100 <= r.max) || tbl[0];
    const terrain = TERRAINS.find((t) => t.id === ui.terrainId) || TERRAINS[0];
    ui.lastInitList = null;
    ui.lastRoll = {
      d100,
      entry: hit,
      budget,
      terrain,
      rolledAt: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    };

    recordInDice({
      label: `Encontro (${terrain.name})`,
      source: "Gerador de Encontros",
      expression: "1d100",
      total: d100,
      breakdown: hit.kind === "combat"
        ? `⚔️ ${hit.title} (${(hit.totalXp || 0).toLocaleString("pt-BR")} XP)`
        : `📜 ${hit.title}`
    });

    hub.playSfx(hit.kind === "combat" ? "dice" : "page");
  }

  function render(ctx) {
    const { container, rootRender, hub } = ctx;
    const allMonsters = getAllBestiaryMonsters(hub);

    if (ui.viewMode === "svg" && global.LIVRO_ALMA_SVG_TREE) {
      renderBiomesSvgMap(allMonsters, container, rootRender, hub);
      return;
    }

    const budget = computeTargetXpBudget();
    const tableKey = `${ui.terrainId}|${ui.balanceMode}|${ui.partySize}|${ui.partyLevel}|${ui.difficulty}|${ui.targetCr}|${allMonsters.length}`;
    if (ui.cachedTableKey !== tableKey) {
      ui.cachedTable = buildD100Table(ui.terrainId, budget, allMonsters);
      ui.cachedTableKey = tableKey;
    }
    const tableRows = ui.cachedTable;
    const terrain = TERRAINS.find((t) => t.id === ui.terrainId) || TERRAINS[0];

    container.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--wax); margin-bottom:0.6rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>⚔️ Gerador de Encontros Aleatórios (d100 × Terreno)</h3>
            <div class="muted-note" style="font-size:0.77rem;">Conectado ao Bestiário (${allMonsters.length} criaturas) • 80% Combate / 20% Eventos Narrativos • Orçamento: <strong>${hub.esc(budget.label)}</strong></div>
          </div>
          <div class="segmented">
            <button type="button" class="seg-btn active" data-enc-vm="generator">📋 Gerador d100</button>
            <button type="button" class="seg-btn" data-enc-vm="svg">🌳 Mapa Biomas SVG</button>
          </div>
        </div>

        <div class="shelf-controls-row" style="margin-bottom:0.45rem;">
          <label for="enc-terrain" class="inline-field">Terreno:
            <select id="enc-terrain">
              ${TERRAINS.map((t) => `<option value="${t.id}" ${ui.terrainId === t.id ? "selected" : ""}>${t.icon} ${hub.esc(t.name)}</option>`).join("")}
            </select>
          </label>
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.balanceMode === "party" ? "active" : ""}" data-enc-bm="party">👥 Grupo (XP 2024)</button>
            <button type="button" class="seg-btn ${ui.balanceMode === "cr" ? "active" : ""}" data-enc-bm="cr">🐉 ND Alvo</button>
          </div>

          ${ui.balanceMode === "party" ? `
            <label for="enc-psize" class="inline-field">Jogadores:<input type="number" id="enc-psize" min="1" max="8" value="${ui.partySize}" style="width:58px;"></label>
            <label for="enc-plvl" class="inline-field">Nível:<input type="number" id="enc-plvl" min="1" max="20" value="${ui.partyLevel}" style="width:58px;"></label>
            <select id="enc-diff">
              <option value="low" ${ui.difficulty === "low" ? "selected" : ""}>Baixa</option>
              <option value="mod" ${ui.difficulty === "mod" ? "selected" : ""}>Moderada</option>
              <option value="high" ${ui.difficulty === "high" ? "selected" : ""}>Alta</option>
            </select>
          ` : `
            <label for="enc-cr" class="inline-field">ND Alvo:
              <select id="enc-cr">
                ${Object.keys(CR_XP_MAP).map((cr) => `<option value="${cr}" ${String(ui.targetCr) === cr ? "selected" : ""}>ND ${cr} (${CR_XP_MAP[cr].toLocaleString("pt-BR")} XP)</option>`).join("")}
              </select>
            </label>
          `}

          <button type="button" id="btn-enc-roll" class="btn btn-wax btn-sm">🎲 Rolar 1d100</button>
          <button type="button" id="btn-enc-tbl" class="btn btn-ink btn-sm">${ui.showFullTable ? "▲ Ocultar d100" : "📋 Ver Tabela d100"}</button>
        </div>
      </div>

      ${ui.lastRoll ? (() => {
        const lr = ui.lastRoll;
        const ent = lr.entry;
        const isCombat = ent.kind === "combat";
        return `
          <div id="enc-result-panel" class="gm-stat-panel" style="margin-bottom:0.65rem;">
            <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
              <div>
                <h3>${isCombat ? "⚔️" : "📜"} [d100 = ${lr.d100}] ${hub.esc(ent.title)}</h3>
                <div class="muted-note" style="font-size:0.77rem;">${lr.terrain.icon} ${hub.esc(lr.terrain.name)} • ${hub.esc(lr.budget.label)} • Rolado às ${lr.rolledAt}</div>
              </div>
              <div class="inline-controls wrap">
                <span class="badge ${isCombat ? "badge-wax" : "badge-emerald"}">${isCombat ? `Combate • ${ent.totalXp.toLocaleString("pt-BR")} XP` : "Evento Narrativo / Ambiental"}</span>
                ${isCombat ? `<button type="button" id="btn-enc-init" class="btn btn-emerald btn-sm">⚡ Iniciativa</button>` : ""}
                <button type="button" id="btn-enc-reroll" class="btn btn-gold btn-sm">🎲 Rolar Outro</button>
              </div>
            </div>

            ${isCombat && ui.lastInitList && ui.lastInitList.length ? `
              <div class="tag-list no-glossary" style="margin-bottom:0.45rem;">
                <span class="mini-label">⚡ Ordem dos Inimigos:</span>
                ${ui.lastInitList.map((r) => `<span class="badge badge-gold">${r.total} — ${r.qty}× ${hub.esc(r.name)} (d20=${r.d20}${r.bonus >= 0 ? `+${r.bonus}` : r.bonus})</span>`).join("")}
              </div>` : ""}

            ${isCombat ? `
              <div class="card-grid no-glossary" style="margin-top:0.4rem;">
                ${ent.members.map((mb, mIdx) => {
                  const m = mb.monster;
                  return `
                    <div class="feature-card" style="border-left-color:var(--wax);">
                      <div class="spell-card-head">
                        <strong>${mb.qty}× ${hub.esc(m.name)}</strong>
                        <span class="badge badge-wax">ND ${hub.esc(m.cr)}</span>
                      </div>
                      <div class="tag-list" style="margin:0.25rem 0;">
                        <span class="badge badge-steel">🛡️ CA ${m.ac}</span>
                        <span class="badge badge-emerald">❤️ PV ${m.hp}</span>
                        <span class="tag-chip">${hub.esc(m.type || "Criatura")}</span>
                      </div>
                      <div class="inline-controls wrap" style="justify-content:flex-end; margin-top:0.25rem;">
                        <button type="button" class="btn btn-wax btn-sm" data-enc-arena="${hub.esc(m.id || "")}">⚔️ Arena</button>
                        <button type="button" class="btn btn-ink btn-sm" data-enc-inspect="${mIdx}">👁️ Statblock</button>
                      </div>
                    </div>`;
                }).join("")}
              </div>
            ` : `
              <p style="font-size:0.87rem; line-height:1.5; margin:0.25rem 0 0;">${hub.esc(ent.desc)}</p>
            `}
          </div>`;
      })() : `
        <div class="feature-card no-glossary" style="border-left-color:var(--gold); text-align:center; padding:1rem; margin-bottom:0.6rem;">
          <p class="muted-note" style="margin:0;">Escolha o <strong>Terreno</strong> e o <strong>Orçamento do Grupo / ND</strong> acima e clique em <strong>🎲 Rolar 1d100</strong> para sortear um encontro pronto para a mesa.</p>
        </div>`}

      ${ui.showFullTable ? `
        <div class="parchment-box no-glossary">
          <div class="box-header" style="margin-bottom:0.35rem;">
            <h4>📋 Tabela d100 Dinâmica — ${terrain.icon} ${hub.esc(terrain.name)} (${hub.esc(budget.label)})</h4>
            <span class="badge badge-ink">Clique em qualquer linha para selecionar</span>
          </div>
          <div style="max-height:360px; overflow-y:auto; display:flex; flex-direction:column; gap:0.25rem;">
            ${tableRows.map((r) => `
              <button type="button" class="gm-list-item" data-enc-pick-roll="${r.min}">
                <span>
                  <span class="badge ${r.kind === "combat" ? "badge-wax" : "badge-emerald"}" style="margin-right:0.35rem;">${String(r.min).padStart(2, "0")}–${String(r.max).padStart(2, "0")}</span>
                  <strong>${hub.esc(r.title)}</strong>
                </span>
                <span class="muted-note" style="font-size:0.74rem;">${r.kind === "combat" ? `${r.totalXp.toLocaleString("pt-BR")} XP` : "Narrativo"}</span>
              </button>`).join("")}
          </div>
        </div>` : ""}
    `;

    container.querySelectorAll("[data-enc-vm]").forEach((b) => { b.onclick = () => { ui.viewMode = b.dataset.encVm; hub.playSfx("click"); rootRender(); }; });
    container.querySelector("#enc-terrain").onchange = (e) => { ui.terrainId = e.target.value; rootRender(); };
    container.querySelectorAll("[data-enc-bm]").forEach((b) => { b.onclick = () => { ui.balanceMode = b.dataset.encBm; hub.playSfx("click"); rootRender(); }; });

    const pSize = container.querySelector("#enc-psize"); if (pSize) pSize.onchange = (e) => { ui.partySize = Math.max(1, Math.min(8, parseInt(e.target.value, 10) || 4)); rootRender(); };
    const pLvl = container.querySelector("#enc-plvl");   if (pLvl) pLvl.onchange = (e) => { ui.partyLevel = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1)); rootRender(); };
    const pDif = container.querySelector("#enc-diff");   if (pDif) pDif.onchange = (e) => { ui.difficulty = e.target.value; rootRender(); };
    const tCr = container.querySelector("#enc-cr");      if (tCr) tCr.onchange = (e) => { ui.targetCr = e.target.value; rootRender(); };

    const doRoll = () => { executeRoll(allMonsters, hub); rootRender(); };
    container.querySelector("#btn-enc-roll").onclick = doRoll;
    const bReroll = container.querySelector("#btn-enc-reroll"); if (bReroll) bReroll.onclick = doRoll;
    container.querySelector("#btn-enc-tbl").onclick = () => { ui.showFullTable = !ui.showFullTable; hub.playSfx("click"); rootRender(); };

    container.querySelectorAll("[data-enc-pick-roll]").forEach((b) => {
      b.onclick = () => { executeRoll(allMonsters, hub, parseInt(b.dataset.encPickRoll, 10)); rootRender(); };
    });

    if (ui.lastRoll && ui.lastRoll.entry && ui.lastRoll.entry.kind === "combat") {
      const bInit = container.querySelector("#btn-enc-init");
      if (bInit) bInit.onclick = () => { rollEncounterInitiative(ui.lastRoll.entry, hub); rootRender(); };

      container.querySelectorAll("[data-enc-arena]").forEach((b) => {
        b.onclick = () => { if (b.dataset.encArena) sendMonsterToArena(b.dataset.encArena, hub); };
      });
      container.querySelectorAll("[data-enc-inspect]").forEach((b) => {
        b.onclick = () => {
          const mb = ui.lastRoll.entry.members[parseInt(b.dataset.encInspect, 10)];
          if (mb && mb.monster) openQuickMonsterModal(mb.monster, hub);
        };
      });
    }

    const resPanel = container.querySelector("#enc-result-panel");
    if (resPanel) enhanceScope(resPanel, hub);
  }

  const API = {
    TERRAINS,
    XP_BUDGET_2024,
    CR_XP_MAP,
    buildD100Table,
    rollQuickEncounterForDungeon,
    render
  };

  global.LIVRO_ALMA_GEN_ENCONTROS = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("encontros", API);
  }
})(window);
