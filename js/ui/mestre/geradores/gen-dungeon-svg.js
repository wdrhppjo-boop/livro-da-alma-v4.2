/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 6, ENTREGA 6.4B: GERADOR DE DUNGEON EM SVG
   Arquivo: js/ui/mestre/geradores/gen-dungeon-svg.js
   Exportação Global: window.LIVRO_ALMA_GEN_DUNGEON
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/ui/mestre/mestre-geradores.js (LIVRO_ALMA_MESTRE_GERADORES)
     - js/ui/mestre/geradores/gen-encontros.js (LIVRO_ALMA_GEN_ENCONTROS)
     - js/ui/mestre/geradores/gen-loot.js (LIVRO_ALMA_GEN_LOOT)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Histórico de Rolagens 5.5e)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - data/mestre/armadilhas-100.js (LIVRO_ALMA_ARMADILHAS_100)
   Novidades v6.0 (Lote 6):
     - Botão rápido "⚔️" para enviar monstros da sala direto para a Arena 2D
     - Botão "💥 Rolar" para disparar a armadilha da sala (gravado na Central 5.5e)
     - Botão "🎁 Entregar" para entregar o tesouro da sala direto ao Herói Ativo
     - Glossário Vivo clicável na chave da sala selecionada
   ============================================================================ */

(function (global) {
  "use strict";

  const CELL_PX = 24; // 1 quadrado = 1,5 m (5 pés)

  const SIZES = {
    pequena: { id: "pequena", label: "Pequena (5–7 salas)",   minRooms: 5,  maxRooms: 7,  gridW: 34, gridH: 24 },
    media:   { id: "media",   label: "Média (8–12 salas)",    minRooms: 8,  maxRooms: 12, gridW: 44, gridH: 32 },
    grande:  { id: "grande",  label: "Grande (13–18 salas)",  minRooms: 13, maxRooms: 18, gridW: 54, gridH: 40 }
  };

  const DUNGEON_TYPES = {
    cripta: {
      id: "cripta", icon: "⚰️", label: "Cripta / Catacumba", terrainId: "subterraneo",
      palette: { bg: "#141118", wall: "#2f2638", floor: "#d7cebe", corr: "#c4b9a6", grid: "rgba(35,25,45,0.22)", fog: "#0b090f", accent: "#a855f7" },
      nameA: ["Catacumbas", "Cripta", "Ossuário", "Mausoléu", "Tumba"],
      nameB: ["do Rei Pálido", "das Cinzas", "do Silêncio", "da Vigília", "dos Esquecidos"],
      roomRoles: ["Vestíbulo Fúnebre", "Galeria de Nichos", "Câmara de Embalsamamento", "Capela Profanada", "Ossuário", "Sala dos Sarcófagos", "Relicário Selado", "Altar das Sombras"],
      descs: [
        "Nichos escavados nas paredes abrigam crânios antigos; o ar cheira a cera velha e pó de ossos.",
        "Lajes trincadas exibem epitáfios gastos; um silêncio pesado abafa até os passos.",
        "Pilares esculpidos como figuras encapuzadas sustentam o teto abobadado coberto de teias.",
        "Urnas quebradas espalham cinzas acinzentadas pelo piso frio de mármore escuro."
      ],
      lights: ["Escuridão total", "Penumbra (braseiros azulados frios)", "Escuridão (velas apagadas recentes)", "Penumbra (frestas no teto)"]
    },
    caverna: {
      id: "caverna", icon: "🕳️", label: "Caverna Natural", terrainId: "subterraneo",
      palette: { bg: "#121714", wall: "#2c352d", floor: "#cfc7b2", corr: "#bab098", grid: "rgba(30,40,30,0.22)", fog: "#080c09", accent: "#22c55e" },
      nameA: ["Gruta", "Caverna", "Covil", "Abismo", "Fenda"],
      nameB: ["dos Ecos", "do Musgo Rubro", "Sem Fundo", "da Presa", "das Estalactites"],
      roomRoles: ["Boca da Gruta", "Salão de Estalagmites", "Lago Subterrâneo", "Bosque de Fungos", "Fenda Estreita", "Covil de Ossos", "Câmara de Cristais", "Toca do Predador"],
      descs: [
        "Gotas d'água ecoam ritmicamente caindo de estalactites sobre poças rasas.",
        "Cogumelos pálidos crescem nas frestas úmidas exalando um aroma terroso penetrante.",
        "Paredes de calcário irregulares mostram marcas recentes de garras e ossos roídos.",
        "Um riacho subterrâneo raso corta um canto da caverna sobre cascalho escorregadio."
      ],
      lights: ["Escuridão total", "Penumbra (fungos bioluminescentes)", "Escuridão (ar frio e correnteza)", "Penumbra (fenda natural alta)"]
    },
    fortaleza: {
      id: "fortaleza", icon: "🏰", label: "Fortaleza / Calabouço", terrainId: "urbano",
      palette: { bg: "#171412", wall: "#3c3128", floor: "#dfd5c0", corr: "#cbbda3", grid: "rgba(50,35,20,0.22)", fog: "#0e0c0a", accent: "#d97706" },
      nameA: ["Bastião", "Calabouço", "Forte", "Cidadela", "Torreão"],
      nameB: ["de Ferro", "da Guarda Quebrada", "do Carrasco", "do Penhasco", "da Coroa Negra"],
      roomRoles: ["Corpo de Guarda", "Caserna", "Sala de Interrogatório", "Arsenal", "Celas de Prisão", "Refeitório", "Sala de Guerra", "Cofre do Comandante"],
      descs: [
        "Suportes de armas vazios e estandartes rasgados pendem das paredes de pedra talhada.",
        "Grades de ferro enferrujadas dividem o ambiente; correntes balançam suavemente na corrente de ar.",
        "Mesas viradas formam barricadas improvisadas cheias de marcas de flechas e lâminas.",
        "Tochas consumidas repousam em arandelas de ferro junto a mapas táticos empoeirados."
      ],
      lights: ["Luz Plena (tochas acesas)", "Penumbra (braseiro quase apagado)", "Escuridão total", "Penumbra (frestas de seteiras)"]
    },
    ruina_arcana: {
      id: "ruina_arcana", icon: "🔮", label: "Ruína Arcana / Torre", terrainId: "planos",
      palette: { bg: "#0f1221", wall: "#252b4f", floor: "#d6d4e6", corr: "#bfbcdc", grid: "rgba(35,35,90,0.22)", fog: "#070914", accent: "#8b5cf6" },
      nameA: ["Santuário", "Observatório", "Pináculo", "Laboratório", "Câmara"],
      nameB: ["do Véu", "dos Astrolábios", "do Arquimago", "Cristalino", "da Fenda Estelar"],
      roomRoles: ["Antecâmara Rúnica", "Biblioteca Destruída", "Laboratório Alquímico", "Círculo de Invocação", "Galeria de Espelhos", "Planetário", "Arquivo Proibido", "Núcleo Arcano"],
      descs: [
        "Círculos geométricos de prata incrustados no chão pulsam fracamente quando alguém se aproxima.",
        "Estantes tombadas espalham pergaminhos chamuscados e frascos de vidro estilhaçados.",
        "Pequenas pedras flutuam a um palmo do solo girando lentamente sob energia residual.",
        "Um zumbido arcano quase inaudível faz os pelos dos braços se arrepiarem."
      ],
      lights: ["Penumbra (runas azuladas)", "Luz Plena (globos flutuantes)", "Penumbra (cristais rachados)", "Escuridão mágica parcial"]
    },
    esgoto: {
      id: "esgoto", icon: "🐀", label: "Esgotos & Submundo", terrainId: "urbano",
      palette: { bg: "#101614", wall: "#253830", floor: "#c9cfc0", corr: "#b3baa8", grid: "rgba(25,45,35,0.24)", fog: "#080d0b", accent: "#10b981" },
      nameA: ["Esgotos", "Cisterna", "Dutos", "Galeria", "Submundo"],
      nameB: ["da Cidade Baixa", "dos Contrabandistas", "do Canal Negro", "da Praga", "dos Ratos"],
      roomRoles: ["Bueiro de Acesso", "Canal de Drenagem", "Cisterna Central", "Esconderijo de Guilda", "Comporta Enferrujada", "Depósito Clandestino", "Câmara de Válvulas", "Cais Subterrâneo"],
      descs: [
        "Passarelas estreitas de tijolos limosos margeiam canais de água turva e odor fétido.",
        "Marcas de giz da guilda dos ladrões apontam rotas seguras nas paredes úmidas.",
        "Grades de ferro retêm detritos arrastados pela correnteza lenta e escura.",
        "Cano de cobre vaza vapor quente preenchendo parte do teto abobadado."
      ],
      lights: ["Escuridão total", "Penumbra (grade da rua acima)", "Penumbra (lanternas de contrabandistas)", "Escuridão úmida"]
    },
    mina: {
      id: "mina", icon: "⛏️", label: "Mina Abandonada", terrainId: "montanha",
      palette: { bg: "#19130f", wall: "#423023", floor: "#dcd0bd", corr: "#c8b9a0", grid: "rgba(65,45,25,0.22)", fog: "#0f0b08", accent: "#f59e0b" },
      nameA: ["Mina", "Galeria", "Escavação", "Filão", "Poço"],
      nameB: ["de Ferro Velho", "dos Anões Perdidos", "da Veia Rubra", "Profunda", "do Desabamento"],
      roomRoles: ["Boca do Túnel", "Pátio de Vagonetes", "Refeitório de Mineiros", "Depósito de Pólvora", "Câmara de Escoras", "Poço de Elevação", "Veio de Minério", "Caverna Rompida"],
      descs: [
        "Trilhos enferrujados de vagonetes cruzam o piso poeirento junto a picaretas abandonadas.",
        "Vigas de carvalho gemem sob o peso da montanha; cascalho solto rola ao menor tremor.",
        "Veios metálicos cintilam discretamente nas paredes escavadas à mão.",
        "Caixotes vazios de suprimentos e lanternas secas indicam uma evacuação apressada."
      ],
      lights: ["Escuridão total", "Penumbra (lanternas esquecidas)", "Escuridão (poeira suspensa)", "Penumbra (cristais de quartzo)"]
    }
  };

  const LOCATIONS_LIST = [
    { id: "subterraneo", label: "🕳️ Subterrâneo Profundo" },
    { id: "montanha",    label: "⛰️ Montanhas & Colinas" },
    { id: "floresta",    label: "🌲 Floresta Antiga" },
    { id: "urbano",      label: "🏰 Sob uma Cidade" },
    { id: "deserto",     label: "🏜️ Deserto & Dunas" },
    { id: "pantano",     label: "🐊 Pântano & Brejo" },
    { id: "costa",       label: "🌊 Costa & Penhasco" },
    { id: "artico",      label: "❄️ Geleira / Ártico" },
    { id: "planos",      label: "🌌 Fenda Planar" }
  ];

  const TIERS = [
    { num: 1, label: "Patamar I (Nv. 1–4)" },
    { num: 2, label: "Patamar II (Nv. 5–10)" },
    { num: 3, label: "Patamar III (Nv. 11–16)" },
    { num: 4, label: "Patamar IV (Nv. 17–20)" }
  ];

  const ui = {
    sizeId: "media",
    typeId: "cripta",
    tierNum: 1,
    locationId: "subterraneo",

    playerMode: false,
    fogBrush: false,
    showGrid: true,
    showNumbers: true,
    showSecrets: true,
    showIcons: true,

    camX: 0,
    camY: 0,
    zoom: 1,

    activeDungeon: null,
    selectedRoomId: 1
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES, CENTRAL 5.5e, GLOSSÁRIO VIVO & POPULADORES INTEGRADOS
     -------------------------------------------------------------------------- */
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }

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

  function d(sides, hub) {
    if (hub && typeof hub.rollDie === "function") return hub.rollDie(sides);
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") return global.LIVRO_ALMA_STORE.rollDie(sides);
    return Math.floor(Math.random() * sides) + 1;
  }

  function randInt(min, max, hub) {
    const span = Math.max(1, max - min + 1);
    return min + d(span, hub) - 1;
  }

  function pick(arr, hub) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[d(arr.length, hub) - 1] || arr[0];
  }

  function rollEncounterForRoom(tierNum, terrainId) {
    const encApi = global.LIVRO_ALMA_GEN_ENCONTROS || null;
    if (encApi && typeof encApi.rollQuickEncounterForDungeon === "function") {
      const hit = encApi.rollQuickEncounterForDungeon(tierNum, terrainId);
      if (hit && hit.kind === "combat") {
        return {
          title: hit.title,
          totalXp: hit.totalXp || 0,
          members: (hit.members || []).map((m) => ({
            id: m.monster && m.monster.id,
            name: m.monster && m.monster.name,
            cr: m.monster && m.monster.cr,
            ac: m.monster && m.monster.ac,
            hp: m.monster && m.monster.hp,
            qty: m.qty
          }))
        };
      }
    }
    return { title: "Guardas da Masmorra (2× Criaturas)", totalXp: 200 * tierNum, members: [] };
  }

  function rollTrapForRoom(tierNum, roomRole, hub) {
    const trapApi = global.LIVRO_ALMA_ARMADILHAS_100 || null;
    if (trapApi && typeof trapApi.rollRandomTrap === "function") {
      const locs = ["sala", "corredor", "porta", "bau", "altar", "ponte_fosso"];
      const loc = /altar|capela|relic/i.test(roomRole || "") ? "altar" : (/cofre|tesouro/i.test(roomRole || "") ? "bau" : pick(locs, hub));
      const rolled = trapApi.rollRandomTrap({ location: loc }, tierNum);
      if (rolled && rolled.trap) {
        return {
          id: rolled.trap.id,
          num: rolled.trap.num,
          name: rolled.trap.name,
          severity: rolled.trap.severity,
          mode: rolled.trap.mode,
          dmgType: rolled.trap.dmgType,
          detectDC: rolled.scaled.detectDC,
          disarmDC: rolled.scaled.disarmDC,
          saveDC: rolled.scaled.saveDC,
          dmgExpr: rolled.scaled.dmgExpr,
          avgDmg: rolled.scaled.avgDmg,
          trigger: rolled.trap.trigger,
          effect: rolled.trap.effect
        };
      }
    }
    return null;
  }

  function rollTreasureForRoom(tierNum) {
    const lootApi = global.LIVRO_ALMA_GEN_LOOT || null;
    if (lootApi && typeof lootApi.rollQuickLootForDungeon === "function") {
      const r = lootApi.rollQuickLootForDungeon(tierNum);
      if (r) {
        return {
          summary: r.summary,
          coins: r.pkg.coins,
          items: (r.pkg.entries || []).map((e) => ({
            name: e.name,
            qty: e.qty,
            badge: e.badge,
            orbTier: e.orbTier || null,
            orbCategory: e.orbCategory || null,
            payload: e.payload || (e.rawItem ? { name: e.rawItem.name, category: "quest", qty: e.qty || 1, weightKg: e.rawItem.weightKg || 0.5, valuePo: 0, desc: `[${e.rawItem.rarity}] ${e.rawItem.effect || ""}` } : null)
          }))
        };
      }
    }
    return { summary: `${50 * tierNum} PO + 1 Gema`, coins: { po: 50 * tierNum }, items: [] };
  }

  /* --------------------------------------------------------------------------
     2. ALGORITMO DE GERAÇÃO PROCEDURAL DA MASMORRA (GRID 1,5 M + MST + PORTAS)
     -------------------------------------------------------------------------- */
  function generateDungeon(hub) {
    const sizeCfg = SIZES[ui.sizeId] || SIZES.media;
    const typeCfg = DUNGEON_TYPES[ui.typeId] || DUNGEON_TYPES.cripta;
    const tierNum = Math.max(1, Math.min(4, parseInt(ui.tierNum, 10) || 1));
    const W = sizeCfg.gridW;
    const H = sizeCfg.gridH;
    const targetRooms = randInt(sizeCfg.minRooms, sizeCfg.maxRooms, hub);

    const grid = Array.from({ length: H }, () => new Array(W).fill(0));
    const rooms = [];

    const overlaps = (rx, ry, rw, rh) => {
      for (let i = 0; i < rooms.length; i++) {
        const o = rooms[i];
        if (rx <= o.x + o.w + 1 && rx + rw + 1 >= o.x && ry <= o.y + o.h + 1 && ry + rh + 1 >= o.y) {
          return true;
        }
      }
      return false;
    };

    let attempts = 0;
    while (rooms.length < targetRooms && attempts < 450) {
      attempts++;
      const rw = randInt(4, 8, hub);
      const rh = randInt(4, 7, hub);
      const rx = randInt(2, W - rw - 3, hub);
      const ry = randInt(2, H - rh - 3, hub);
      if (overlaps(rx, ry, rw, rh)) continue;

      const num = rooms.length + 1;
      rooms.push({
        id: num,
        num,
        x: rx, y: ry, w: rw, h: rh,
        cx: rx + Math.floor(rw / 2),
        cy: ry + Math.floor(rh / 2),
        isEntrance: num === 1,
        isBossRoom: false,
        revealed: num === 1,
        role: "",
        desc: "",
        light: pick(typeCfg.lights, hub),
        encounter: null,
        trap: null,
        treasure: null,
        notes: ""
      });

      for (let y = ry; y < ry + rh; y++) {
        for (let x = rx; x < rx + rw; x++) grid[y][x] = 1;
      }
    }

    if (!rooms.length) return null;

    let farthest = rooms[rooms.length - 1];
    let maxDist = -1;
    rooms.forEach((rm) => {
      if (rm.num === 1) return;
      const dist = Math.hypot(rm.cx - rooms[0].cx, rm.cy - rooms[0].cy);
      if (dist > maxDist) { maxDist = dist; farthest = rm; }
    });
    if (farthest && farthest.num !== 1) farthest.isBossRoom = true;

    const connected = new Set([0]);
    const connections = [];
    while (connected.size < rooms.length) {
      let bestA = 0, bestB = 0, bestD = Infinity;
      connected.forEach((ai) => {
        for (let bi = 0; bi < rooms.length; bi++) {
          if (connected.has(bi)) continue;
          const dist = Math.hypot(rooms[ai].cx - rooms[bi].cx, rooms[ai].cy - rooms[bi].cy);
          if (dist < bestD) { bestD = dist; bestA = ai; bestB = bi; }
        }
      });
      connected.add(bestB);
      connections.push({ a: rooms[bestA].id, b: rooms[bestB].id, isSecretLoop: false });
    }

    const extraLoops = Math.min(3, Math.max(1, Math.floor(rooms.length / 4)));
    for (let l = 0; l < extraLoops; l++) {
      const a = pick(rooms, hub);
      const b = pick(rooms, hub);
      if (a && b && a.id !== b.id && !connections.some((c) => (c.a === a.id && c.b === b.id) || (c.a === b.id && c.b === a.id))) {
        connections.push({ a: a.id, b: b.id, isSecretLoop: d(100, hub) <= 55 });
      }
    }

    const corridors = [];
    const doors = [];
    const doorKeys = new Set();

    const addDoorAt = (gx, gy, orient, kind, roomA, roomB) => {
      const key = `${gx},${gy}`;
      if (doorKeys.has(key)) return;
      doorKeys.add(key);
      doors.push({
        x: gx, y: gy,
        orient,
        kind,
        dc: kind === "secret" ? (13 + tierNum * 2) : (kind === "locked" ? (12 + tierNum * 2) : 0),
        roomA, roomB
      });
    };

    const getRoomAt = (gx, gy) => rooms.find((r) => gx >= r.x && gx < r.x + r.w && gy >= r.y && gy < r.y + r.h) || null;

    connections.forEach((conn) => {
      const rA = rooms.find((r) => r.id === conn.a);
      const rB = rooms.find((r) => r.id === conn.b);
      if (!rA || !rB) return;

      const cells = [];
      let cx = rA.cx;
      let cy = rA.cy;
      const horizFirst = d(2, hub) === 1;

      const stepTo = (tx, ty) => {
        while (cx !== tx || cy !== ty) {
          const prevX = cx, prevY = cy;
          const prevRoom = getRoomAt(prevX, prevY);
          if (cx !== tx) cx += cx < tx ? 1 : -1;
          else if (cy !== ty) cy += cy < ty ? 1 : -1;

          const curRoom = getRoomAt(cx, cy);
          if (grid[cy][cx] === 0) {
            grid[cy][cx] = 2;
            cells.push([cx, cy]);
          } else if (grid[cy][cx] === 2) {
            cells.push([cx, cy]);
          }

          if (Boolean(prevRoom) !== Boolean(curRoom)) {
            const doorX = curRoom ? prevX : cx;
            const doorY = curRoom ? prevY : cy;
            const orient = prevX !== cx ? "v" : "h";
            let dKind = "common";
            if (conn.isSecretLoop) dKind = "secret";
            else {
              const rRoll = d(100, hub);
              if (rRoll <= 18) dKind = "locked";
              else if (rRoll <= 26) dKind = "secret";
            }
            addDoorAt(doorX, doorY, orient, dKind, rA.id, rB.id);
          }
        }
      };

      if (horizFirst) { stepTo(rB.cx, rA.cy); stepTo(rB.cx, rB.cy); }
      else            { stepTo(rA.cx, rB.cy); stepTo(rB.cx, rB.cy); }

      corridors.push({ a: rA.id, b: rB.id, isSecretLoop: conn.isSecretLoop, cells });
    });

    const terrainForEnc = ui.locationId || typeCfg.terrainId || "subterraneo";
    rooms.forEach((rm, idx) => {
      if (rm.isEntrance) {
        rm.role = `Entrada — ${typeCfg.roomRoles[0]}`;
        rm.desc = `${pick(typeCfg.descs, hub)} Escadas ou passagem levam de volta à superfície.`;
        if (d(100, hub) <= 35) rm.trap = rollTrapForRoom(tierNum, rm.role, hub);
        return;
      }

      if (rm.isBossRoom) {
        rm.role = `Câmara Principal — ${typeCfg.roomRoles[typeCfg.roomRoles.length - 1]}`;
        rm.desc = `${pick(typeCfg.descs, hub)} O clímax desta masmorra aguarda aqui.`;
        rm.encounter = rollEncounterForRoom(tierNum, terrainForEnc);
        rm.treasure = rollTreasureForRoom(tierNum);
        if (d(100, hub) <= 60) rm.trap = rollTrapForRoom(tierNum, rm.role, hub);
        return;
      }

      rm.role = typeCfg.roomRoles[(idx % Math.max(1, typeCfg.roomRoles.length - 2)) + 1] || "Câmara";
      rm.desc = pick(typeCfg.descs, hub);

      const roll = d(100, hub);
      if (roll <= 48) {
        rm.encounter = rollEncounterForRoom(tierNum, terrainForEnc);
        if (d(100, hub) <= 45) rm.treasure = rollTreasureForRoom(tierNum);
      } else if (roll <= 72) {
        rm.trap = rollTrapForRoom(tierNum, rm.role, hub);
        if (d(100, hub) <= 40) rm.treasure = rollTreasureForRoom(tierNum);
      } else if (roll <= 86) {
        rm.encounter = rollEncounterForRoom(tierNum, terrainForEnc);
        rm.trap = rollTrapForRoom(tierNum, rm.role, hub);
      } else {
        if (d(100, hub) <= 50) rm.treasure = rollTreasureForRoom(tierNum);
        rm.notes = "Sala sem combate imediato — boa para pistas, exploração ou Descanso Curto arriscado.";
      }
    });

    const locObj = LOCATIONS_LIST.find((l) => l.id === ui.locationId) || LOCATIONS_LIST[0];

    return {
      id: `dng_${Date.now().toString(36)}`,
      name: `${pick(typeCfg.nameA, hub)} ${pick(typeCfg.nameB, hub)}`,
      sizeId: sizeCfg.id,
      sizeLabel: sizeCfg.label,
      typeId: typeCfg.id,
      typeLabel: `${typeCfg.icon} ${typeCfg.label}`,
      tierNum,
      tierLabel: (TIERS.find((t) => t.num === tierNum) || TIERS[0]).label,
      locationId: locObj.id,
      locationLabel: locObj.label,
      gridW: W,
      gridH: H,
      rooms,
      corridors,
      doors
    };
  }

  /* --------------------------------------------------------------------------
     3. RENDERIZADOR DO SVG VETORIAL (COM MODO JOGADOR & NÉVOA DE GUERRA)
     -------------------------------------------------------------------------- */
  function buildDungeonSvgString(dng, opts) {
    const o = opts || {};
    const playerView = Boolean(o.playerMode);
    const showGrid = o.showGrid !== false;
    const showNumbers = o.showNumbers !== false;
    const showSecrets = !playerView && o.showSecrets !== false;
    const showIcons = !playerView && o.showIcons !== false;
    const selectedId = o.selectedRoomId || null;

    const typeCfg = DUNGEON_TYPES[dng.typeId] || DUNGEON_TYPES.cripta;
    const pal = typeCfg.palette;
    const C = CELL_PX;
    const svgW = dng.gridW * C;
    const svgH = dng.gridH * C;

    const roomMap = {};
    (dng.rooms || []).forEach((r) => { roomMap[r.id] = r; });

    const corrParts = [];
    (dng.corridors || []).forEach((cor) => {
      const rA = roomMap[cor.a];
      const rB = roomMap[cor.b];
      const visibleInPlayer = (rA && rA.revealed) || (rB && rB.revealed);
      if (playerView && !visibleInPlayer) return;
      if (playerView && cor.isSecretLoop && !(rA && rA.revealed && rB && rB.revealed)) return;

      (cor.cells || []).forEach(([gx, gy]) => {
        corrParts.push(`<rect x="${gx * C}" y="${gy * C}" width="${C}" height="${C}" fill="${pal.corr}" stroke="${pal.wall}" stroke-width="0.6"/>`);
      });
    });

    const wallOutlines = [];
    (dng.corridors || []).forEach((cor) => {
      const rA = roomMap[cor.a];
      const rB = roomMap[cor.b];
      if (playerView && !((rA && rA.revealed) || (rB && rB.revealed))) return;
      if (playerView && cor.isSecretLoop && !(rA && rA.revealed && rB && rB.revealed)) return;
      (cor.cells || []).forEach(([gx, gy]) => {
        wallOutlines.push(`<rect x="${gx * C - 3}" y="${gy * C - 3}" width="${C + 6}" height="${C + 6}" rx="2" fill="${pal.wall}"/>`);
      });
    });
    (dng.rooms || []).forEach((rm) => {
      if (playerView && !rm.revealed) return;
      wallOutlines.push(`<rect x="${rm.x * C - 4}" y="${rm.y * C - 4}" width="${rm.w * C + 8}" height="${rm.h * C + 8}" rx="4" fill="${pal.wall}"/>`);
    });

    const roomLayers = [];
    (dng.rooms || []).forEach((rm) => {
      const rx = rm.x * C;
      const ry = rm.y * C;
      const rw = rm.w * C;
      const rh = rm.h * C;
      const isSel = !o.forExport && selectedId === rm.id;

      if (playerView && !rm.revealed) {
        roomLayers.push(`
          <g class="dng-room-hit" data-dng-room="${rm.id}" style="cursor:pointer;">
            <rect x="${rx - 2}" y="${ry - 2}" width="${rw + 4}" height="${rh + 4}" rx="4" fill="${pal.fog}" stroke="rgba(148,163,184,0.16)" stroke-dasharray="4 4"/>
          </g>`);
        return;
      }

      const strokeCol = isSel ? "#facc15" : (rm.isBossRoom && !playerView ? "#ef4444" : (rm.isEntrance ? "#22c55e" : pal.wall));
      const strokeW = isSel ? 3.5 : 2;
      const fogOverlayGm = !playerView && !rm.revealed
        ? `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="rgba(8,10,18,0.48)"/>`
        : "";

      const stairsSvg = rm.isEntrance
        ? `<g opacity="0.72">
             <rect x="${rx + 6}" y="${ry + 6}" width="18" height="18" fill="none" stroke="#15803d" stroke-width="1.5"/>
             <line x1="${rx + 6}" y1="${ry + 11}" x2="${rx + 24}" y2="${ry + 11}" stroke="#15803d" stroke-width="1.2"/>
             <line x1="${rx + 6}" y1="${ry + 16}" x2="${rx + 24}" y2="${ry + 16}" stroke="#15803d" stroke-width="1.2"/>
             <line x1="${rx + 6}" y1="${ry + 21}" x2="${rx + 24}" y2="${ry + 21}" stroke="#15803d" stroke-width="1.2"/>
           </g>`
        : "";

      const icons = [];
      if (showIcons) {
        if (rm.encounter) icons.push({ sym: "⚔️", bg: "#991b1b" });
        if (rm.trap && showSecrets) icons.push({ sym: "🪤", bg: "#b45309" });
        if (rm.treasure) icons.push({ sym: "💰", bg: "#a16207" });
      }
      const iconsSvg = icons.map((ic, iIdx) => {
        const ix = rx + rw - 13 - iIdx * 21;
        const iy = ry + rh - 13;
        return `<circle cx="${ix}" cy="${iy}" r="9" fill="${ic.bg}" stroke="#fff8eb" stroke-width="1"/><text x="${ix}" y="${iy + 3.5}" text-anchor="middle" font-size="10">${ic.sym}</text>`;
      }).join("");

      const numSvg = showNumbers
        ? `<circle cx="${rx + rw / 2}" cy="${ry + rh / 2}" r="11" fill="${rm.isBossRoom && !playerView ? "#991b1b" : (rm.isEntrance ? "#15803d" : "#1e1b2e")}" stroke="#facc15" stroke-width="1.4"/>
           <text x="${rx + rw / 2}" y="${ry + rh / 2 + 4}" text-anchor="middle" fill="#fffbeb" font-family="sans-serif" font-size="11" font-weight="800">${rm.num}</text>
           <text x="${rx + rw / 2}" y="${ry + rh - 4}" text-anchor="middle" fill="#3b2f24" font-family="sans-serif" font-size="8" font-weight="700" opacity="0.72">${(rm.w * 1.5).toFixed(1).replace(".0", "")}×${(rm.h * 1.5).toFixed(1).replace(".0", "")}m</text>`
        : "";

      const fogBadgeGm = !playerView && !rm.revealed
        ? `<text x="${rx + 6}" y="${ry + rh - 5}" font-size="10" opacity="0.85">🌫️</text>`
        : "";

      roomLayers.push(`
        <g class="dng-room-hit" data-dng-room="${rm.id}" style="cursor:pointer;">
          <rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="${pal.floor}" stroke="${strokeCol}" stroke-width="${strokeW}"/>
          ${stairsSvg}
          ${fogOverlayGm}
          ${numSvg}
          ${iconsSvg}
          ${fogBadgeGm}
        </g>`);
    });

    const gridLines = [];
    if (showGrid) {
      for (let gx = 0; gx <= dng.gridW; gx++) {
        gridLines.push(`<line x1="${gx * C}" y1="0" x2="${gx * C}" y2="${svgH}" stroke="${pal.grid}" stroke-width="0.8"/>`);
      }
      for (let gy = 0; gy <= dng.gridH; gy++) {
        gridLines.push(`<line x1="0" y1="${gy * C}" x2="${svgW}" y2="${gy * C}" stroke="${pal.grid}" stroke-width="0.8"/>`);
      }
    }

    const doorParts = [];
    (dng.doors || []).forEach((dr) => {
      const rA = roomMap[dr.roomA];
      const rB = roomMap[dr.roomB];
      if (playerView && !((rA && rA.revealed) || (rB && rB.revealed))) return;
      if (dr.kind === "secret" && (!showSecrets || playerView)) return;

      const dx = dr.x * C;
      const dy = dr.y * C;
      const fill = dr.kind === "secret" ? "#7e22ce" : (dr.kind === "locked" ? "#b91c1c" : "#92400e");
      if (dr.orient === "v") {
        doorParts.push(`<rect x="${dx + C / 2 - 4}" y="${dy + 2}" width="8" height="${C - 4}" rx="1.5" fill="${fill}" stroke="#fff8eb" stroke-width="1"/>`);
      } else {
        doorParts.push(`<rect x="${dx + 2}" y="${dy + C / 2 - 4}" width="${C - 4}" height="8" rx="1.5" fill="${fill}" stroke="#fff8eb" stroke-width="1"/>`);
      }
      if (dr.kind === "secret") {
        doorParts.push(`<text x="${dx + C / 2}" y="${dy + C / 2 + 3.5}" text-anchor="middle" fill="#fef08a" font-family="sans-serif" font-size="10" font-weight="900">S</text>`);
      } else if (dr.kind === "locked" && !playerView) {
        doorParts.push(`<text x="${dx + C / 2}" y="${dy + C / 2 + 3}" text-anchor="middle" fill="#fff" font-size="8">🔒</text>`);
      }
    });

    const compassSvg = `
      <g transform="translate(${svgW - 42}, 36)">
        <circle cx="0" cy="0" r="18" fill="rgba(15,18,28,0.82)" stroke="#eab308" stroke-width="1.3"/>
        <polygon points="0,-13 4,0 0,-3 -4,0" fill="#facc15"/>
        <polygon points="0,13 4,0 0,3 -4,0" fill="#94a3b8"/>
        <text x="0" y="-14" text-anchor="middle" fill="#fef08a" font-family="sans-serif" font-size="9" font-weight="800">N</text>
      </g>`;

    const scaleSvg = `
      <g transform="translate(16, ${svgH - 28})">
        <rect x="-6" y="-14" width="198" height="28" rx="5" fill="rgba(15,18,28,0.84)" stroke="rgba(250,204,21,0.45)"/>
        <rect x="0" y="0" width="${C}" height="6" fill="#facc15"/>
        <rect x="${C}" y="0" width="${C}" height="6" fill="#fff8eb"/>
        <rect x="${C * 2}" y="0" width="${C}" height="6" fill="#facc15"/>
        <rect x="${C * 3}" y="0" width="${C}" height="6" fill="#fff8eb"/>
        <text x="0" y="-4" fill="#fef08a" font-family="sans-serif" font-size="9" font-weight="700">1 quad. = 1,5 m (5 pés) • Barra = 6 m</text>
      </g>`;

    const titleRibbon = o.forExport
      ? `<g transform="translate(16, 22)">
           <rect x="-6" y="-14" width="290" height="24" rx="5" fill="rgba(15,18,28,0.86)" stroke="#eab308"/>
           <text x="4" y="2" fill="#fef08a" font-family="Georgia, serif" font-size="12" font-weight="700">${dng.name.replace(/&/g, "&amp;").replace(/</g, "&lt;")} ${playerView ? "(Mapa Jogadores)" : "(Mapa do Mestre)"}</text>
         </g>`
      : "";

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}" style="display:block; background:${pal.bg};">
      <rect width="${svgW}" height="${svgH}" fill="${pal.bg}"/>
      <g id="dng-walls">${wallOutlines.join("")}</g>
      <g id="dng-corridors">${corrParts.join("")}</g>
      <g id="dng-rooms">${roomLayers.join("")}</g>
      <g id="dng-grid" pointer-events="none">${gridLines.join("")}</g>
      <g id="dng-doors" pointer-events="none">${doorParts.join("")}</g>
      ${compassSvg}
      ${scaleSvg}
      ${titleRibbon}
    </svg>`;
  }

  /* --------------------------------------------------------------------------
     4. EXPORTAÇÃO PNG EM ALTA RESOLUÇÃO (VISÃO MESTRE OU VISÃO JOGADOR)
     -------------------------------------------------------------------------- */
  function exportDungeonPng(dng, asPlayerView, hub) {
    if (!dng) return;
    const svgStr = buildDungeonSvgString(dng, {
      playerMode: asPlayerView,
      showGrid: ui.showGrid,
      showNumbers: ui.showNumbers,
      showSecrets: !asPlayerView && ui.showSecrets,
      showIcons: !asPlayerView && ui.showIcons,
      forExport: true
    });

    const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const url = global.URL.createObjectURL(blob);
    const img = new global.Image();
    img.onload = () => {
      const scale = 2;
      const cv = global.document.createElement("canvas");
      cv.width = dng.gridW * CELL_PX * scale;
      cv.height = dng.gridH * CELL_PX * scale;
      const ctx = cv.getContext("2d");
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0);
      global.URL.revokeObjectURL(url);

      const safeName = String(dng.name || "dungeon").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const a = global.document.createElement("a");
      a.href = cv.toDataURL("image/png");
      a.download = `dungeon-${safeName}-${asPlayerView ? "jogador" : "mestre"}.png`;
      a.click();
      if (hub) {
        hub.playSfx("coin");
        hub.toast(`🖼️ PNG exportado (${asPlayerView ? "Visão do Jogador" : "Visão do Mestre"})!`);
      }
    };
    img.onerror = () => {
      global.URL.revokeObjectURL(url);
      if (hub) hub.toast("⚠️ Não foi possível renderizar o PNG.");
    };
    img.src = url;
  }

  /* --------------------------------------------------------------------------
     5. INTERAÇÃO PAN/ZOOM & MODAL TELA CHEIA (MODO MESA / TV)
     -------------------------------------------------------------------------- */
  function mountInteractiveViewport(hostEl, dng, onRoomClick, opts) {
    if (!hostEl || !dng) return;
    const svgHtml = buildDungeonSvgString(dng, opts);
    hostEl.innerHTML = `
      <div class="dng-pan-stage no-glossary" style="position:relative; width:100%; height:${opts.heightPx || 470}px; overflow:hidden; border-radius:8px; border:1.5px solid var(--border-strong); background:#0d0e14; cursor:grab; touch-action:none;">
        <div class="dng-pan-inner" style="transform-origin:0 0; will-change:transform; display:inline-block;">
          ${svgHtml}
        </div>
      </div>`;

    const stage = hostEl.querySelector(".dng-pan-stage");
    const inner = hostEl.querySelector(".dng-pan-inner");
    const svgW = dng.gridW * CELL_PX;
    const svgH = dng.gridH * CELL_PX;

    const fitCenter = () => {
      const rect = stage.getBoundingClientRect();
      const sw = rect.width || 640;
      const sh = rect.height || (opts.heightPx || 470);
      const fitScale = Math.min(1.15, Math.min((sw - 16) / svgW, (sh - 16) / svgH));
      ui.zoom = Math.max(0.45, Math.round(fitScale * 100) / 100);
      ui.camX = Math.round((sw - svgW * ui.zoom) / 2);
      ui.camY = Math.round((sh - svgH * ui.zoom) / 2);
      applyTransform();
    };

    const applyTransform = () => {
      inner.style.transform = `translate(${ui.camX}px, ${ui.camY}px) scale(${ui.zoom})`;
    };

    if (opts.autoFit) global.setTimeout(fitCenter, 10);
    else applyTransform();

    let dragging = false;
    let moved = false;
    let sx = 0, sy = 0, ox = 0, oy = 0;

    stage.onpointerdown = (e) => {
      dragging = true; moved = false;
      sx = e.clientX; sy = e.clientY; ox = ui.camX; oy = ui.camY;
      stage.style.cursor = "grabbing";
    };
    stage.onpointermove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (Math.hypot(dx, dy) > 5) moved = true;
      ui.camX = ox + dx;
      ui.camY = oy + dy;
      applyTransform();
    };
    stage.onpointerup = () => { dragging = false; stage.style.cursor = "grab"; };
    stage.onpointerleave = () => { dragging = false; stage.style.cursor = "grab"; };

    stage.onwheel = (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      ui.zoom = Math.max(0.35, Math.min(2.6, Math.round(ui.zoom * factor * 100) / 100));
      applyTransform();
    };

    inner.querySelectorAll("[data-dng-room]").forEach((g) => {
      g.onclick = (e) => {
        if (moved) return;
        e.stopPropagation();
        const rid = parseInt(g.dataset.dngRoom, 10);
        if (typeof onRoomClick === "function") onRoomClick(rid);
      };
    });

    return { fitCenter, applyTransform };
  }

  function openFullscreenTableView(dng, hub, rootRender) {
    if (!dng || !hub) return;

    const renderFsBody = (mBody) => {
      if (!mBody) return;
      const revCount = dng.rooms.filter((r) => r.revealed).length;
      mBody.innerHTML = `
        <div class="inline-controls wrap no-glossary" style="justify-content:space-between; margin-bottom:0.5rem;">
          <div class="inline-controls wrap">
            <button type="button" id="fs-mode-toggle" class="btn btn-sm ${ui.playerMode ? "btn-emerald" : "btn-wax"}">
              ${ui.playerMode ? "👁️ Modo Jogador ATIVO (Segredos Ocultos)" : "👑 Visão do Mestre"}
            </button>
            <button type="button" id="fs-fog-brush" class="btn btn-sm ${ui.fogBrush ? "btn-gold" : "btn-ink"}">
              🌫️ Pincel Névoa: ${ui.fogBrush ? "ON (clique p/ revelar)" : "OFF"}
            </button>
            <button type="button" id="fs-rev-all" class="btn btn-ink btn-sm">☀️ Revelar Tudo</button>
            <button type="button" id="fs-hid-all" class="btn btn-ink btn-sm">🌑 Ocultar (só Entrada)</button>
            <span class="badge badge-ink">Salas reveladas: ${revCount}/${dng.rooms.length}</span>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="fs-z-out" class="btn btn-ink btn-sm">−</button>
            <button type="button" id="fs-z-fit" class="btn btn-ink btn-sm">⌖ Ajustar</button>
            <button type="button" id="fs-z-in" class="btn btn-ink btn-sm">+</button>
            <button type="button" id="fs-png-pl" class="btn btn-gold btn-sm">🖼️ PNG Jogador</button>
          </div>
        </div>
        <div id="fs-dng-viewport"></div>`;

      const ctrl = mountInteractiveViewport(mBody.querySelector("#fs-dng-viewport"), dng, (rid) => {
        const rm = dng.rooms.find((r) => r.id === rid);
        if (!rm) return;
        if (ui.fogBrush || ui.playerMode) {
          rm.revealed = !rm.revealed;
          hub.playSfx("click");
          renderFsBody(mBody);
          rootRender();
        } else {
          ui.selectedRoomId = rid;
          hub.playSfx("click");
          hub.toast(`📍 Sala #${rm.num}: <strong>${hub.esc(rm.role)}</strong>`);
          renderFsBody(mBody);
        }
      }, {
        playerMode: ui.playerMode, showGrid: ui.showGrid, showNumbers: ui.showNumbers,
        showSecrets: ui.showSecrets, showIcons: ui.showIcons, selectedRoomId: ui.selectedRoomId,
        heightPx: Math.max(460, Math.min(680, global.innerHeight - 190)), autoFit: false
      });

      mBody.querySelector("#fs-mode-toggle").onclick = () => { ui.playerMode = !ui.playerMode; hub.playSfx("click"); renderFsBody(mBody); rootRender(); };
      mBody.querySelector("#fs-fog-brush").onclick = () => { ui.fogBrush = !ui.fogBrush; hub.playSfx("click"); renderFsBody(mBody); rootRender(); };
      mBody.querySelector("#fs-rev-all").onclick = () => { dng.rooms.forEach((r) => { r.revealed = true; }); hub.playSfx("unlock"); renderFsBody(mBody); rootRender(); };
      mBody.querySelector("#fs-hid-all").onclick = () => { dng.rooms.forEach((r) => { r.revealed = Boolean(r.isEntrance); }); hub.playSfx("click"); renderFsBody(mBody); rootRender(); };
      mBody.querySelector("#fs-z-in").onclick = () => { ui.zoom = Math.min(2.6, Math.round(ui.zoom * 1.18 * 100) / 100); if (ctrl) ctrl.applyTransform(); };
      mBody.querySelector("#fs-z-out").onclick = () => { ui.zoom = Math.max(0.35, Math.round(ui.zoom * 0.84 * 100) / 100); if (ctrl) ctrl.applyTransform(); };
      mBody.querySelector("#fs-z-fit").onclick = () => { if (ctrl) ctrl.fitCenter(); };
      mBody.querySelector("#fs-png-pl").onclick = () => exportDungeonPng(dng, true, hub);
    };

    hub.openExpandedModal(`🗺️ ${dng.name} — Mesa / Modo Jogador`, "", renderFsBody);
  }

  /* --------------------------------------------------------------------------
     6. RENDER PRINCIPAL DO GERADOR DE DUNGEON SVG (v6.0)
     -------------------------------------------------------------------------- */
  function render(ctx) {
    const { prof, container, rootRender, hub } = ctx;
    const savedDungeons = hub.getSavedDungeons();
    const dng = ui.activeDungeon;

    if (dng && !dng.rooms.some((r) => r.id === ui.selectedRoomId)) {
      ui.selectedRoomId = dng.rooms[0] ? dng.rooms[0].id : 1;
    }
    const selRoom = dng ? dng.rooms.find((r) => r.id === ui.selectedRoomId) : null;

    container.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--arcane); margin-bottom:0.6rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>🗺️ Gerador de Dungeon Procedural em SVG (Grid 1,5 m)</h3>
            <div class="muted-note" style="font-size:0.77rem;">Salas populadas automaticamente pelo Bestiário, 100 Armadilhas e Loot • <strong>👁️ Modo Jogador</strong> + <strong>🌫️ Névoa de Guerra</strong> + Exportação PNG.</div>
          </div>
          <button type="button" id="btn-dng-gen" class="btn btn-arcane">🎲 Gerar Nova Dungeon</button>
        </div>

        <div class="shelf-controls-row" style="margin-bottom:0.4rem;">
          <select id="dng-size">
            ${Object.values(SIZES).map((s) => `<option value="${s.id}" ${ui.sizeId === s.id ? "selected" : ""}>📏 ${hub.esc(s.label)}</option>`).join("")}
          </select>
          <select id="dng-type">
            ${Object.values(DUNGEON_TYPES).map((t) => `<option value="${t.id}" ${ui.typeId === t.id ? "selected" : ""}>${t.icon} ${hub.esc(t.label)}</option>`).join("")}
          </select>
          <select id="dng-tier">
            ${TIERS.map((ti) => `<option value="${ti.num}" ${Number(ui.tierNum) === ti.num ? "selected" : ""}>⚔️ ${hub.esc(ti.label)}</option>`).join("")}
          </select>
          <select id="dng-loc">
            ${LOCATIONS_LIST.map((l) => `<option value="${l.id}" ${ui.locationId === l.id ? "selected" : ""}>${hub.esc(l.label)}</option>`).join("")}
          </select>
        </div>

        ${savedDungeons.length ? `
          <div class="inline-controls wrap" style="margin-top:0.45rem; padding-top:0.45rem; border-top:1px dashed var(--border);">
            <span class="mini-label">💾 Dungeons Salvas (${savedDungeons.length}):</span>
            ${savedDungeons.map((sd) => `
              <span class="inline-controls" style="gap:0.15rem;">
                <button type="button" class="btn btn-sm ${dng && dng.id === sd.id ? "btn-arcane" : "btn-ink"}" data-dng-load="${hub.esc(sd.id)}">${hub.esc(sd.name)}</button>
                <button type="button" class="btn btn-wax btn-sm" data-dng-del="${hub.esc(sd.id)}" title="Apagar dungeon salva">✕</button>
              </span>`).join("")}
          </div>` : ""}
      </div>

      ${dng ? `
        <div class="parchment-box" style="margin-bottom:0.65rem;">
          <div class="box-header no-glossary" style="margin-bottom:0.4rem;">
            <div style="flex:1; min-width:200px;">
              <input type="text" id="dng-name-inp" value="${hub.esc(dng.name)}" style="font-size:1.02rem; font-weight:800; width:100%; max-width:340px;">
              <div class="tag-list" style="margin-top:0.2rem;">
                <span class="badge badge-arcane">${hub.esc(dng.typeLabel)}</span>
                <span class="badge badge-gold">${hub.esc(dng.tierLabel)}</span>
                <span class="badge badge-ink">${dng.rooms.length} salas • ${(dng.doors || []).length} portas</span>
                <span class="badge badge-emerald">Reveladas: ${dng.rooms.filter((r) => r.revealed).length}/${dng.rooms.length}</span>
              </div>
            </div>
            <div class="inline-controls wrap">
              <button type="button" id="btn-dng-player-mode" class="btn btn-sm ${ui.playerMode ? "btn-emerald" : "btn-wax"}">
                ${ui.playerMode ? "👁️ Modo Jogador: ON" : "👑 Visão do Mestre"}
              </button>
              <button type="button" id="btn-dng-fog-brush" class="btn btn-sm ${ui.fogBrush ? "btn-gold" : "btn-ink"}" title="Quando ON, clicar em qualquer sala alterna sua Névoa de Guerra">
                🌫️ Pincel Névoa: ${ui.fogBrush ? "ON" : "OFF"}
              </button>
              <button type="button" id="btn-dng-fs" class="btn btn-arcane btn-sm">⛶ Tela Cheia</button>
              <button type="button" id="btn-dng-save" class="btn btn-emerald btn-sm">💾 Salvar</button>
            </div>
          </div>

          <div class="inline-controls wrap no-glossary" style="justify-content:space-between; margin-bottom:0.45rem; gap:0.35rem;">
            <div class="tactical-checks">
              <label class="check-pill" for="dng-l-grid"><input type="checkbox" id="dng-l-grid" ${ui.showGrid ? "checked" : ""}><span>Grid 1,5 m</span></label>
              <label class="check-pill" for="dng-l-num"><input type="checkbox" id="dng-l-num" ${ui.showNumbers ? "checked" : ""}><span>Números</span></label>
              <label class="check-pill" for="dng-l-sec"><input type="checkbox" id="dng-l-sec" ${ui.showSecrets ? "checked" : ""} ${ui.playerMode ? "disabled" : ""}><span>Segredos/Armad.</span></label>
              <label class="check-pill" for="dng-l-ico"><input type="checkbox" id="dng-l-ico" ${ui.showIcons ? "checked" : ""} ${ui.playerMode ? "disabled" : ""}><span>Ícones</span></label>
            </div>
            <div class="inline-controls wrap">
              <button type="button" id="btn-dng-rev-all" class="btn btn-ink btn-sm">☀️ Revelar Tudo</button>
              <button type="button" id="btn-dng-hid-all" class="btn btn-ink btn-sm">🌑 Só Entrada</button>
              <button type="button" id="btn-dng-fit" class="btn btn-ink btn-sm">⌖ Ajustar</button>
              <button type="button" id="btn-dng-png-gm" class="btn btn-gold btn-sm">🖼️ PNG Mestre</button>
              <button type="button" id="btn-dng-png-pl" class="btn btn-emerald btn-sm">🖼️ PNG Jogador</button>
            </div>
          </div>

          <div class="gm-split-layout" style="grid-template-columns: minmax(0, 1.55fr) minmax(290px, 1fr);">
            <div id="dng-svg-viewport"></div>

            <!-- CHAVE COMPLETA DA SALA SELECIONADA -->
            <div id="dng-room-detail" class="gm-detail-col">
              ${selRoom ? `
                <div class="gm-stat-panel">
                  <div class="box-header no-glossary" style="margin-bottom:0.3rem;">
                    <div>
                      <h3>Sala #${selRoom.num} — ${hub.esc(selRoom.role)}</h3>
                      <div class="muted-note" style="font-size:0.76rem;">
                        ${(selRoom.w * 1.5).toFixed(1).replace(".0", "")}×${(selRoom.h * 1.5).toFixed(1).replace(".0", "")} m (${selRoom.w}×${selRoom.h} quad.) • 💡 ${hub.esc(selRoom.light)}
                      </div>
                    </div>
                    <button type="button" id="btn-rm-fog" class="btn btn-sm ${selRoom.revealed ? "btn-emerald" : "btn-ink"}">
                      ${selRoom.revealed ? "☀️ Revelada" : "🌫️ Sob Névoa"}
                    </button>
                  </div>

                  <p style="font-size:0.83rem; line-height:1.45; margin:0 0 0.5rem;">${hub.esc(selRoom.desc)}</p>

                  <!-- ENCONTRO DA SALA -->
                  <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.45rem; font-size:0.8rem;">
                    <div class="box-header no-glossary" style="margin-bottom:0.15rem;">
                      <strong>⚔️ Encontro</strong>
                      <button type="button" id="btn-rm-reroll-enc" class="btn btn-ink btn-sm" title="Sortear novo encontro do Bestiário">🎲</button>
                    </div>
                    ${selRoom.encounter ? `
                      <div><strong>${hub.esc(selRoom.encounter.title)}</strong> <span class="badge badge-wax no-glossary">${(selRoom.encounter.totalXp || 0).toLocaleString("pt-BR")} XP</span></div>
                      <div class="tag-list no-glossary" style="margin-top:0.25rem;">
                        ${(selRoom.encounter.members || []).map((m) => `
                          <span class="inline-controls" style="gap:0.15rem;">
                            <button type="button" class="gm-roll-chip" data-dng-open-mon="${hub.esc(m.id || "")}" title="Abrir no Bestiário">
                              🐉 ${m.qty}× ${hub.esc(m.name)} (ND ${hub.esc(m.cr)} • CA ${m.ac} • PV ${m.hp})
                            </button>
                            ${m.id ? `<button type="button" class="btn btn-wax btn-sm" style="padding:0.08rem 0.35rem;" data-dng-arena-mon="${hub.esc(m.id)}" title="Testar na Arena 2D">⚔️</button>` : ""}
                          </span>`).join("")}
                      </div>` : `<div class="muted-note">Sem inimigos nesta sala.</div>`}
                  </div>

                  <!-- ARMADILHA DA SALA -->
                  <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.45rem; font-size:0.8rem;">
                    <div class="box-header no-glossary" style="margin-bottom:0.15rem;">
                      <strong>🪤 Armadilha</strong>
                      <div class="inline-controls">
                        ${selRoom.trap ? `<button type="button" id="btn-rm-roll-trap" class="btn btn-wax btn-sm" title="Rolar dano desta armadilha na Central 5.5e">💥 Rolar</button>` : ""}
                        <button type="button" id="btn-rm-reroll-trap" class="btn btn-ink btn-sm" title="Sortear nova armadilha das 100">🎲</button>
                      </div>
                    </div>
                    ${selRoom.trap ? `
                      <div><strong>#${String(selRoom.trap.num).padStart(3, "0")} ${hub.esc(selRoom.trap.name)}</strong></div>
                      <div class="muted-note no-glossary" style="font-size:0.75rem;">Detectar/Desarmar CD ${selRoom.trap.detectDC} • ${hub.esc(selRoom.trap.mode)} • 💥 ${hub.esc(selRoom.trap.dmgExpr)} ${hub.esc(selRoom.trap.dmgType)}</div>
                      <div style="font-size:0.76rem; margin-top:0.15rem;">${hub.esc(selRoom.trap.trigger)} ${hub.esc(selRoom.trap.effect)}</div>` : `<div class="muted-note">Nenhuma armadilha detectada.</div>`}
                  </div>

                  <!-- TESOURO DA SALA -->
                  <div class="feature-card" style="border-left-color:var(--emerald); margin-bottom:0.45rem; font-size:0.8rem;">
                    <div class="box-header no-glossary" style="margin-bottom:0.15rem;">
                      <strong>💰 Tesouro</strong>
                      <div class="inline-controls">
                        ${selRoom.treasure && prof ? `<button type="button" id="btn-rm-loot-deliver" class="btn btn-emerald btn-sm" title="Entregar tesouro desta sala a ${hub.esc(prof.character.name)}">🎁 Entregar</button>` : ""}
                        ${selRoom.treasure ? `<button type="button" id="btn-rm-loot-qr" class="btn btn-gold btn-sm" title="Emitir QR deste tesouro">📷 QR</button>` : ""}
                        <button type="button" id="btn-rm-reroll-loot" class="btn btn-ink btn-sm" title="Sortear novo tesouro">🎲</button>
                      </div>
                    </div>
                    ${selRoom.treasure ? `<div>${hub.esc(selRoom.treasure.summary)}</div>` : `<div class="muted-note">Nenhum tesouro óbvio nesta sala.</div>`}
                  </div>

                  <label for="dng-rm-notes" class="mini-label no-glossary" style="display:block;">📝 Notas do Mestre (Sala #${selRoom.num}):
                    <textarea id="dng-rm-notes" rows="2" style="width:100%; margin-top:0.2rem; font-size:0.78rem;" placeholder="Pistas, NPCs presos, senhas...">${hub.esc(selRoom.notes || "")}</textarea>
                  </label>
                </div>` : ""}
            </div>
          </div>
        </div>
      ` : `
        <div class="feature-card no-glossary" style="border-left-color:var(--arcane); text-align:center; padding:1.1rem;">
          <p class="muted-note" style="margin:0;">Escolha o <strong>Tamanho</strong>, <strong>Tipo</strong>, <strong>Dificuldade</strong> e <strong>Localização</strong> acima e clique em <strong>🎲 Gerar Nova Dungeon</strong>.</p>
        </div>`}
    `;

    // Eventos de criação / salvos
    container.querySelector("#dng-size").onchange = (e) => { ui.sizeId = e.target.value; };
    container.querySelector("#dng-type").onchange = (e) => { ui.typeId = e.target.value; };
    container.querySelector("#dng-tier").onchange = (e) => { ui.tierNum = parseInt(e.target.value, 10) || 1; };
    container.querySelector("#dng-loc").onchange = (e) => { ui.locationId = e.target.value; };

    container.querySelector("#btn-dng-gen").onclick = () => {
      ui.activeDungeon = generateDungeon(hub);
      ui.selectedRoomId = 1;
      ui.playerMode = false;
      ui.fogBrush = false;
      if (ui.activeDungeon) {
        recordInDice({
          label: `Dungeon Gerada: ${ui.activeDungeon.name}`,
          source: "Dungeon SVG",
          expression: ui.activeDungeon.sizeLabel,
          total: `${ui.activeDungeon.rooms.length} salas`,
          breakdown: `${ui.activeDungeon.typeLabel} • ${ui.activeDungeon.tierLabel} • ${(ui.activeDungeon.doors || []).length} portas`
        });
      }
      hub.playSfx("unlock");
      rootRender();
    };

    container.querySelectorAll("[data-dng-load]").forEach((b) => {
      b.onclick = () => {
        const hit = savedDungeons.find((x) => x.id === b.dataset.dngLoad);
        if (hit) {
          ui.activeDungeon = JSON.parse(JSON.stringify(hit));
          ui.selectedRoomId = ui.activeDungeon.rooms[0] ? ui.activeDungeon.rooms[0].id : 1;
          hub.playSfx("page");
          rootRender();
        }
      };
    });

    container.querySelectorAll("[data-dng-del]").forEach((b) => {
      b.onclick = () => {
        const did = b.dataset.dngDel;
        hub.deleteDungeon(did);
        if (ui.activeDungeon && ui.activeDungeon.id === did) ui.activeDungeon = null;
        hub.playSfx("click");
        hub.toast("🗑️ Dungeon removida do acervo salvo.");
        rootRender();
      };
    });

    if (!dng) return;

    const nameInp = container.querySelector("#dng-name-inp");
    if (nameInp) nameInp.oninput = (e) => { dng.name = e.target.value; };

    const ctrl = mountInteractiveViewport(container.querySelector("#dng-svg-viewport"), dng, (rid) => {
      const rm = dng.rooms.find((r) => r.id === rid);
      if (!rm) return;
      if (ui.fogBrush) {
        rm.revealed = !rm.revealed;
        hub.playSfx("click");
        rootRender();
        return;
      }
      ui.selectedRoomId = rid;
      hub.playSfx("click");
      rootRender();
    }, {
      playerMode: ui.playerMode, showGrid: ui.showGrid, showNumbers: ui.showNumbers,
      showSecrets: ui.showSecrets, showIcons: ui.showIcons, selectedRoomId: ui.selectedRoomId,
      heightPx: 490, autoFit: ui.zoom === 1 && ui.camX === 0 && ui.camY === 0
    });

    container.querySelector("#btn-dng-player-mode").onclick = () => { ui.playerMode = !ui.playerMode; hub.playSfx("click"); rootRender(); };
    container.querySelector("#btn-dng-fog-brush").onclick = () => { ui.fogBrush = !ui.fogBrush; hub.playSfx("click"); rootRender(); };
    container.querySelector("#btn-dng-fs").onclick = () => openFullscreenTableView(dng, hub, rootRender);
    container.querySelector("#btn-dng-save").onclick = () => {
      const saved = hub.saveDungeon(dng);
      if (saved) {
        ui.activeDungeon.id = saved.id;
        hub.playSfx("unlock");
        hub.toast(`💾 Dungeon <strong>${hub.esc(dng.name)}</strong> salva na campanha!`);
        rootRender();
      }
    };

    container.querySelector("#dng-l-grid").onchange = (e) => { ui.showGrid = e.target.checked; rootRender(); };
    container.querySelector("#dng-l-num").onchange = (e) => { ui.showNumbers = e.target.checked; rootRender(); };
    container.querySelector("#dng-l-sec").onchange = (e) => { ui.showSecrets = e.target.checked; rootRender(); };
    container.querySelector("#dng-l-ico").onchange = (e) => { ui.showIcons = e.target.checked; rootRender(); };

    container.querySelector("#btn-dng-rev-all").onclick = () => { dng.rooms.forEach((r) => { r.revealed = true; }); hub.playSfx("unlock"); rootRender(); };
    container.querySelector("#btn-dng-hid-all").onclick = () => { dng.rooms.forEach((r) => { r.revealed = Boolean(r.isEntrance); }); hub.playSfx("click"); rootRender(); };
    container.querySelector("#btn-dng-fit").onclick = () => { if (ctrl) ctrl.fitCenter(); };
    container.querySelector("#btn-dng-png-gm").onclick = () => exportDungeonPng(dng, false, hub);
    container.querySelector("#btn-dng-png-pl").onclick = () => exportDungeonPng(dng, true, hub);

    if (selRoom) {
      container.querySelector("#btn-rm-fog").onclick = () => { selRoom.revealed = !selRoom.revealed; hub.playSfx("click"); rootRender(); };
      container.querySelector("#btn-rm-reroll-enc").onclick = () => { selRoom.encounter = rollEncounterForRoom(dng.tierNum, dng.locationId); hub.playSfx("dice"); rootRender(); };
      container.querySelector("#btn-rm-reroll-trap").onclick = () => { selRoom.trap = rollTrapForRoom(dng.tierNum, selRoom.role, hub); hub.playSfx("dice"); rootRender(); };
      container.querySelector("#btn-rm-reroll-loot").onclick = () => { selRoom.treasure = rollTreasureForRoom(dng.tierNum); hub.playSfx("coin"); rootRender(); };

      const bRollTrap = container.querySelector("#btn-rm-roll-trap");
      if (bRollTrap && selRoom.trap) {
        bRollTrap.onclick = () => {
          const tr = selRoom.trap;
          const dr = hub.rollFormula(tr.dmgExpr || "2d6", false);
          const msg = `🪤 <strong>${hub.esc(tr.name)}</strong> (Sala #${selRoom.num} • ${hub.esc(tr.mode)}) → <strong>${dr.total} ${hub.esc(tr.dmgType || "")}</strong> [${dr.text}]`;
          recordInDice({
            label: `Dungeon Sala #${selRoom.num}: ${tr.name}`,
            source: "Dungeon SVG",
            expression: tr.dmgExpr || "2d6",
            total: dr.total,
            breakdown: `${dr.text} ${tr.dmgType || ""} (${tr.mode})`,
            damageType: tr.dmgType
          });
          hub.playSfx("bomb");
          hub.toast(msg, 4500);
        };
      }

      const bDeliver = container.querySelector("#btn-rm-loot-deliver");
      if (bDeliver && selRoom.treasure && prof) {
        bDeliver.onclick = () => {
          const tr = selRoom.treasure;
          const orbsArr = (tr.items || [])
            .filter((x) => x.orbTier)
            .map((x) => ({ tier: x.orbTier, category: x.orbCategory || "universal", qty: x.qty || 1 }));
          const directItems = (tr.items || [])
            .filter((x) => !x.orbTier && x.payload)
            .map((x) => x.payload);
          hub.deliverLootBundleToActiveHero({
            coins: tr.coins || null,
            items: directItems,
            orbs: orbsArr.length ? orbsArr : null
          }, prof);
        };
      }

      const bLq = container.querySelector("#btn-rm-loot-qr");
      if (bLq && selRoom.treasure) {
        bLq.onclick = () => hub.emitLootQr({
          coins: selRoom.treasure.coins || null,
          items: (selRoom.treasure.items || []).filter((x) => x.payload).map((x) => x.payload),
          note: `${dng.name} — Sala #${selRoom.num}`
        });
      }

      container.querySelectorAll("[data-dng-open-mon]").forEach((b) => {
        b.onclick = () => { if (b.dataset.dngOpenMon) hub.switchTab("bestiario", { monsterId: b.dataset.dngOpenMon }); };
      });
      container.querySelectorAll("[data-dng-arena-mon]").forEach((b) => {
        b.onclick = () => { if (b.dataset.dngArenaMon) hub.sendMonsterToArena(b.dataset.dngArenaMon); };
      });

      const nTa = container.querySelector("#dng-rm-notes");
      if (nTa) nTa.oninput = (e) => { selRoom.notes = e.target.value; };

      const rmDetail = container.querySelector("#dng-room-detail");
      if (rmDetail) enhanceScope(rmDetail, hub);
    }
  }

  const API = {
    SIZES,
    DUNGEON_TYPES,
    generateDungeon,
    buildDungeonSvgString,
    exportDungeonPng,
    render
  };

  global.LIVRO_ALMA_GEN_DUNGEON = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("dungeon", API);
  }
})(window);
