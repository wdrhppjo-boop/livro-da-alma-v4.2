/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 7, ENTREGA 7.6: MOTOR PROCEDURAL DA DUNGEON 2.0
   Arquivo: js/ui/mestre/geradores/dungeon-engine.js
   Exportação Global: window.LIVRO_ALMA_DUNGEON_ENGINE
   Dependências (lidas dinamicamente):
     - data/mestre/dungeon/temas-dungeon.js (LIVRO_ALMA_DUNGEON_TEMAS)
     - data/mestre/armadilhas/registro-armadilhas.js (LIVRO_ALMA_ARMADILHAS)
     - data/mestre/puzzles/registro-puzzles.js (LIVRO_ALMA_PUZZLES)
     - js/ui/mestre/geradores/gen-encontros.js (LIVRO_ALMA_GEN_ENCONTROS)
     - js/ui/mestre/geradores/gen-loot.js (LIVRO_ALMA_GEN_LOOT)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE)
   ============================================================================ */

(function (global) {
  "use strict";

  const SEED_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  /* --------------------------------------------------------------------------
     1. PRNG DETERMINÍSTICO POR SEED (FNV-1a + Mulberry32)
     -------------------------------------------------------------------------- */
  function generateRandomSeed() {
    let out = "LA-";
    for (let i = 0; i < 6; i++) {
      let idx = 0;
      if (global.crypto && typeof global.crypto.getRandomValues === "function") {
        const buf = new Uint32Array(1);
        global.crypto.getRandomValues(buf);
        idx = buf[0] % SEED_ALPHABET.length;
      } else {
        idx = Math.floor(Math.random() * SEED_ALPHABET.length);
      }
      out += SEED_ALPHABET[idx];
    }
    return out;
  }

  function hashSeedToUint32(seedStr) {
    const s = String(seedStr || "LA-ALMA01").trim().toUpperCase();
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function createSeededRng(seedStr) {
    let a = hashSeedToUint32(seedStr) || 0x9e3779b9;
    return function nextFloat() {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randInt(min, max, rng) {
    const lo = Math.ceil(min);
    const hi = Math.floor(max);
    if (hi <= lo) return lo;
    return lo + Math.floor(rng() * (hi - lo + 1));
  }

  function d(sides, rng) {
    return randInt(1, Math.max(2, sides), rng);
  }

  function pick(arr, rng) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[Math.floor(rng() * arr.length)] || arr[0];
  }

  function getTemas()   { return global.LIVRO_ALMA_DUNGEON_TEMAS || null; }
  function getTraps()   { return global.LIVRO_ALMA_ARMADILHAS || global.LIVRO_ALMA_ARMADILHAS_100 || null; }
  function getPuzzles() { return global.LIVRO_ALMA_PUZZLES || null; }

  /* --------------------------------------------------------------------------
     2. CONSTRUTOR DE FORMAS DE SALA (7 GEOMETRIAS + MÁSCARA DE CÉLULAS)
     -------------------------------------------------------------------------- */
  function chooseRoomShape(themeCfg, isBossRoom, isEntrance, rng) {
    const geo = (themeCfg && themeCfg.geometry) || "architectural";

    if (isBossRoom) {
      if (geo === "organic") return pick(["organic", "circle"], rng);
      if (geo === "hybrid")  return pick(["octagon", "circle", "organic"], rng);
      return pick(["octagon", "circle", "cross"], rng);
    }

    if (isEntrance) {
      if (geo === "organic") return "organic";
      return pick(["rect", "octagon", "t_shape"], rng);
    }

    if (geo === "organic") {
      return d(100, rng) <= 82 ? "organic" : "circle";
    }
    if (geo === "hybrid") {
      const r = d(100, rng);
      if (r <= 46) return "organic";
      if (r <= 68) return "rect";
      if (r <= 82) return "l_shape";
      if (r <= 92) return "octagon";
      return "circle";
    }

    // Arquitetônica variada
    const r = d(100, rng);
    if (r <= 36) return "rect";
    if (r <= 56) return "l_shape";
    if (r <= 70) return "t_shape";
    if (r <= 82) return "octagon";
    if (r <= 92) return "circle";
    return "cross";
  }

  function buildRoomShapeData(rx, ry, rw, rh, shape, rng) {
    const cells = [];
    const meta = {
      lCorner: randInt(0, 3, rng), // 0:NW, 1:NE, 2:SE, 3:SW
      tDir: randInt(0, 3, rng),    // 0:N, 1:E, 2:S, 3:W
      organicSeed: randInt(1, 9999, rng)
    };

    const halfW = rw / 2;
    const halfH = rh / 2;
    const midX = rx + halfW - 0.5;
    const midY = ry + halfH - 0.5;

    const cutW = Math.max(2, Math.floor(rw * 0.42));
    const cutH = Math.max(2, Math.floor(rh * 0.42));

    for (let ly = 0; ly < rh; ly++) {
      for (let lx = 0; lx < rw; lx++) {
        const gx = rx + lx;
        const gy = ry + ly;
        let inside = true;

        if (shape === "l_shape" && rw >= 5 && rh >= 5) {
          if (meta.lCorner === 0 && lx < cutW && ly < cutH) inside = false;
          else if (meta.lCorner === 1 && lx >= rw - cutW && ly < cutH) inside = false;
          else if (meta.lCorner === 2 && lx >= rw - cutW && ly >= rh - cutH) inside = false;
          else if (meta.lCorner === 3 && lx < cutW && ly >= rh - cutH) inside = false;
        } else if (shape === "t_shape" && rw >= 5 && rh >= 5) {
          const sideW = Math.max(1, Math.floor(rw * 0.28));
          const sideH = Math.max(1, Math.floor(rh * 0.28));
          if (meta.tDir === 0 && ly >= Math.ceil(rh * 0.48) && (lx < sideW || lx >= rw - sideW)) inside = false;
          else if (meta.tDir === 2 && ly < Math.floor(rh * 0.52) && (lx < sideW || lx >= rw - sideW)) inside = false;
          else if (meta.tDir === 1 && lx < Math.floor(rw * 0.52) && (ly < sideH || ly >= rh - sideH)) inside = false;
          else if (meta.tDir === 3 && lx >= Math.ceil(rw * 0.48) && (ly < sideH || ly >= rh - sideH)) inside = false;
        } else if (shape === "cross" && rw >= 5 && rh >= 5) {
          const cw = Math.max(1, Math.floor(rw * 0.26));
          const ch = Math.max(1, Math.floor(rh * 0.26));
          const onLeft = lx < cw, onRight = lx >= rw - cw;
          const onTop = ly < ch, onBot = ly >= rh - ch;
          if ((onLeft || onRight) && (onTop || onBot)) inside = false;
        } else if (shape === "octagon" && rw >= 4 && rh >= 4) {
          const isCorner = (lx === 0 || lx === rw - 1) && (ly === 0 || ly === rh - 1);
          if (isCorner) inside = false;
        } else if (shape === "circle") {
          const nx = (gx - midX) / Math.max(1.5, halfW);
          const ny = (gy - midY) / Math.max(1.5, halfH);
          if (nx * nx + ny * ny > 0.96) inside = false;
        } else if (shape === "organic") {
          const nx = (gx - midX) / Math.max(1.5, halfW);
          const ny = (gy - midY) / Math.max(1.5, halfH);
          const ang = Math.atan2(ny, nx);
          const wobble = 0.16 * Math.sin(ang * 3 + meta.organicSeed) + 0.10 * Math.cos(ang * 5 - meta.organicSeed);
          if (nx * nx + ny * ny > (0.92 + wobble)) inside = false;
        }

        if (inside) cells.push([gx, gy]);
      }
    }

    // Garante célula central e mínimo viável caso o recorte fique muito estreito
    if (cells.length < 6) {
      cells.length = 0;
      for (let ly = 0; ly < rh; ly++) {
        for (let lx = 0; lx < rw; lx++) cells.push([rx + lx, ry + ly]);
      }
      return { shape: "rect", cells, cx: rx + Math.floor(rw / 2), cy: ry + Math.floor(rh / 2), meta };
    }

    // Centroide garantidamente dentro de `cells`
    let sumX = 0, sumY = 0;
    cells.forEach(([x, y]) => { sumX += x; sumY += y; });
    const avgX = sumX / cells.length;
    const avgY = sumY / cells.length;
    let best = cells[0], bestDist = Infinity;
    cells.forEach(([x, y]) => {
      const dist = Math.hypot(x - avgX, y - avgY);
      if (dist < bestDist) { bestDist = dist; best = [x, y]; }
    });

    return { shape, cells, cx: best[0], cy: best[1], meta };
  }

  /* --------------------------------------------------------------------------
     3. PROPS INTERNOS, PERIGOS AMBIENTAIS & POPULADORES INTEGRADOS
     -------------------------------------------------------------------------- */
  function placeRoomProps(rm, themeCfg, roleObj, rng) {
    const temas = getTemas();
    if (!temas) return [];
    const propDefs = temas.getPropsForRole(themeCfg.id, roleObj);
    if (!propDefs.length) return [];

    const validCells = (rm.cells || []).filter(([x, y]) => !(x === rm.cx && y === rm.cy));
    const usedKeys = new Set([`${rm.cx},${rm.cy}`]);
    const placed = [];

    // Pilares simétricos em salas grandes ou de chefe
    if ((rm.w >= 6 && rm.h >= 6 && propDefs.some((p) => p.id === "pilar")) || rm.isBossRoom) {
      const candidates = [
        [rm.x + 1, rm.y + 1],
        [rm.x + rm.w - 2, rm.y + 1],
        [rm.x + 1, rm.y + rm.h - 2],
        [rm.x + rm.w - 2, rm.y + rm.h - 2]
      ];
      const cellSet = new Set(rm.cells.map(([x, y]) => `${x},${y}`));
      candidates.forEach(([px, py]) => {
        const k = `${px},${py}`;
        if (cellSet.has(k) && !usedKeys.has(k)) {
          usedKeys.add(k);
          const def = temas.PROP_CATALOG.pilar;
          placed.push({ id: def.id, label: def.label, shape: def.shape, tactical: def.tactical, isLight: false, gx: px, gy: py });
        }
      });
    }

    const nonPillars = propDefs.filter((p) => p.id !== "pilar");
    nonPillars.slice(0, 4).forEach((def) => {
      for (let tries = 0; tries < 25; tries++) {
        const cell = pick(validCells, rng);
        if (!cell) break;
        const k = `${cell[0]},${cell[1]}`;
        if (usedKeys.has(k)) continue;
        usedKeys.add(k);
        placed.push({
          id: def.id,
          label: def.label,
          shape: def.shape,
          tactical: def.tactical,
          isLight: Boolean(def.isLight),
          gx: cell[0],
          gy: cell[1]
        });
        break;
      }
    });

    return placed;
  }

  function buildRoomHazard(rm, themeCfg, rng) {
    if (rm.isEntrance || rm.w < 5 || rm.h < 5) return null;
    const chance = rm.isBossRoom ? 55 : 26;
    if (d(100, rng) > chance) return null;

    const kind = (themeCfg && themeCfg.hazardKind) || "chasm";
    const vertical = rm.w >= rm.h;
    const metaMap = {
      water:  { label: "Rio / Canal Subterrâneo com Ponte",  tactical: "Água funda (Atletismo CD 11 p/ nadar; terreno difícil nas margens). Ponte de pedra larga 1,5 m." },
      lava:   { label: "Fenda de Magma com Passarela",       tactical: "Cair na lava causa 4d10 de Fogo imediato; calor intenso a 1,5 m da borda." },
      acid:   { label: "Fossa Ácida / Digestiva com Ponte",  tactical: "Contato com o líquido causa 2d8 de Ácido por turno; vapores reduzem visão leve." },
      chasm:  { label: "Fosso / Abismo Interno com Ponte",   tactical: "Queda de 9 m (3d6 Concussão). Empurrar inimigos exige TR DES CD 13 para se segurar na borda." },
      sand:   { label: "Fosso de Areia Movediça",            tactical: "Terreno difícil; encerrar o turno dentro exige FOR CD 12 ou fica Impedido." },
      arcane: { label: "Fenda de Energia Arcana",            tactical: "Atravessar sem a ponte exige TR CON CD 13 ou sofre 2d6 Energia; magias lançadas perto ganham faíscas." },
      sewage: { label: "Canal de Esgoto com Passarela",      tactical: "Passarela estreita escorregadia; cair no canal exige TR CON CD 11 contra náusea/doença." }
    };
    const info = metaMap[kind] || metaMap.chasm;

    return {
      kind,
      label: info.label,
      tactical: info.tactical,
      vertical,
      pos: vertical ? rm.cx : rm.cy,
      bridgePos: vertical ? rm.cy : rm.cx
    };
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
    return { title: `Guardas do Andar (Patamar ${tierNum})`, totalXp: 200 * tierNum, members: [] };
  }

  function rollTrapForRoom(tierNum, roomRole, themeCfg, locationId, isBossRoom, rng) {
    const trapApi = getTraps();
    if (!trapApi) return null;
    const allTraps = typeof trapApi.getAll === "function" ? trapApi.getAll() : (trapApi.LIST || []);
    if (!allTraps.length) return null;

    const allowedLocs = new Set((themeCfg && themeCfg.trapLocs) || ["sala", "corredor", "porta", "bau", "ponte_fosso", "altar"]);
    if (locationId === "floresta" || locationId === "pantano") allowedLocs.add("floresta_selva");
    if (locationId === "costa") allowedLocs.add("subaquatica_costa");
    if (locationId === "planos") allowedLocs.add("planar_covil");
    if (locationId === "urbano") allowedLocs.add("cidade_esgoto");
    if (locationId === "montanha" || locationId === "subterraneo") allowedLocs.add("caverna_mina");

    let roleLoc = null;
    if (/altar|capela|relic|templo|santu/i.test(roomRole || "")) roleLoc = "altar";
    else if (/cofre|tesour/i.test(roomRole || "")) roleLoc = "bau";
    else if (/biblioteca|laborat|observ|arcano|runic|planet|espelho/i.test(roomRole || "")) roleLoc = "torre_arcana";
    else if (/bueiro|canal|cisterna|esgoto|cais/i.test(roomRole || "")) roleLoc = "cidade_esgoto";
    else if (/tunel|vagonete|minerio|poco|estalag|forja/i.test(roomRole || "")) roleLoc = "caverna_mina";

    const wantComplex = isBossRoom ? (d(100, rng) <= 70) : (d(100, rng) <= 24);
    const themedPool = allTraps.filter((t) => t && allowedLocs.has(t.location));
    let pool = roleLoc ? themedPool.filter((t) => t.location === roleLoc) : themedPool;
    if (!pool.length) pool = themedPool.length ? themedPool : allTraps;
    const compPool = pool.filter((t) => Boolean(t.isComplex) === wantComplex);
    if (compPool.length) pool = compPool;

    const chosen = pick(pool, rng);
    if (!chosen) return null;

    const scaled = typeof trapApi.scaleTrapForTier === "function"
      ? trapApi.scaleTrapForTier(chosen, tierNum)
      : { detectDC: 13, disarmDC: 13, saveDC: 13, atkBonus: 6, isAttack: chosen.mode === "Ataque", dmgExpr: "2d10", avgDmg: 11 };

    return {
      id: chosen.id, num: chosen.num, name: chosen.name, severity: chosen.severity,
      location: chosen.location, mode: chosen.mode, dmgType: chosen.dmgType,
      detectDC: scaled.detectDC, disarmDC: scaled.disarmDC, saveDC: scaled.saveDC,
      atkBonus: scaled.atkBonus || 6, isAttack: Boolean(scaled.isAttack),
      dmgExpr: scaled.dmgExpr, avgDmg: scaled.avgDmg,
      trigger: chosen.trigger, effect: chosen.effect, disarm: chosen.disarm, counter: chosen.counter,
      conditionId: chosen.conditionId || null, isComplex: Boolean(chosen.isComplex),
      initiative: chosen.isComplex ? (chosen.initiative || 20) : null,
      activeElements: Array.isArray(chosen.activeElements) ? chosen.activeElements.slice() : [],
      dynamicElements: Array.isArray(chosen.dynamicElements) ? chosen.dynamicElements.slice() : [],
      constantElements: Array.isArray(chosen.constantElements) ? chosen.constantElements.slice() : [],
      countermeasures: Array.isArray(chosen.countermeasures) ? chosen.countermeasures.slice() : []
    };
  }

  function rollPuzzleForRoom(tierNum, themeId, usedIds, rng) {
    const puzApi = getPuzzles();
    if (!puzApi || typeof puzApi.getAll !== "function") return null;
    const all = puzApi.getAll();
    if (!all.length) return null;

    const themed = all.filter((p) => p && Array.isArray(p.themes) && p.themes.includes(themeId) && (!usedIds || !usedIds.has(p.id)));
    let pool = themed.length ? themed : all.filter((p) => p && (!usedIds || !usedIds.has(p.id)));
    if (!pool.length) pool = all;

    // Pequeno bônus de chance para puzzles com Mini-Tabuleiro Interativo SVG!
    const interPool = pool.filter((p) => Boolean(p.interactiveBoard));
    if (interPool.length && d(100, rng) <= 45) pool = interPool;

    const chosen = pick(pool, rng);
    if (!chosen) return null;
    if (usedIds) usedIds.add(chosen.id);

    const scaled = puzApi.scalePuzzleForTier(chosen, tierNum);
    return {
      id: chosen.id,
      num: chosen.num,
      name: chosen.name,
      type: chosen.type,
      difficulty: chosen.difficulty,
      readAloud: chosen.readAloud,
      solution: chosen.solution,
      altSolution: chosen.altSolution,
      failConsequence: chosen.failConsequence,
      failDmgType: chosen.failDmgType,
      failSave: chosen.failSave,
      maxAttempts: chosen.maxAttempts,
      rewardHook: chosen.rewardHook,
      hasBoard: Boolean(chosen.interactiveBoard),
      baseDC: scaled.baseDC,
      saveDC: scaled.saveDC,
      dmgExpr: scaled.dmgExpr,
      hintDCs: scaled.hintDCs,
      solved: false,
      errors: 0
    };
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
            name: e.name, qty: e.qty, badge: e.badge,
            orbTier: e.orbTier || null, orbCategory: e.orbCategory || null,
            payload: e.payload || (e.rawItem ? { name: e.rawItem.name, category: "quest", qty: e.qty || 1, weightKg: e.rawItem.weightKg || 0.5, valuePo: 0, desc: `[${e.rawItem.rarity}] ${e.rawItem.effect || ""}` } : null)
          }))
        };
      }
    }
    return { summary: `${50 * tierNum} PO + 1 Gema`, coins: { po: 50 * tierNum }, items: [] };
  }

  /* --------------------------------------------------------------------------
     4. GERADOR DE UM ANDAR COMPLETO (SALAS, CORREDORES, 7 PORTAS & CONTEÚDO)
     -------------------------------------------------------------------------- */
  function chooseDoorKind(isSecretLoop, hasPuzzleNear, rng) {
    if (isSecretLoop) return "secret";
    if (hasPuzzleNear && d(100, rng) <= 42) return "puzzle_sealed";
    const r = d(100, rng);
    if (r <= 52) return "common";
    if (r <= 65) return "reinforced";
    if (r <= 77) return "locked";
    if (r <= 86) return "portcullis";
    if (r <= 93) return "blocked";
    return "secret";
  }

  function getFloorLabelInfo(floorIdx, totalFloors, verticalMode) {
    if (verticalMode === "tower") {
      if (floorIdx === 0) return { code: "T", label: "Térreo (Entrada)" };
      if (floorIdx === totalFloors - 1) return { code: `${floorIdx}º`, label: `${floorIdx}º Andar (Topo)` };
      return { code: `${floorIdx}º`, label: `${floorIdx}º Andar` };
    }
    if (floorIdx === 0) return { code: "N−1", label: "Nível −1 (Entrada)" };
    if (floorIdx === totalFloors - 1) return { code: `N−${floorIdx + 1}`, label: `Nível −${floorIdx + 1} (Profundezas)` };
    return { code: `N−${floorIdx + 1}`, label: `Nível −${floorIdx + 1}` };
  }

  function generateFloor(cfg, floorIdx, totalFloors, usedPuzzleIds, rng) {
    const temas = getTemas();
    const sizeCfg = temas.SIZES[cfg.sizeId] || temas.SIZES.media;
    const themeCfg = temas.getTheme(cfg.typeId);
    const densityCfg = temas.DENSITIES[cfg.densityId] || temas.DENSITIES.equilibrada;
    const widthCfg = temas.CORRIDOR_WIDTHS[cfg.corridorWidthId] || temas.CORRIDOR_WIDTHS.misto;
    const W = sizeCfg.gridW;
    const H = sizeCfg.gridH;
    const tierNum = cfg.tierNum;
    const isFirstFloor = floorIdx === 0;
    const isFinalFloor = floorIdx === totalFloors - 1;
    const floorInfo = getFloorLabelInfo(floorIdx, totalFloors, cfg.verticalMode);

    const targetRooms = randInt(sizeCfg.minRooms, sizeCfg.maxRooms, rng);
    const grid = Array.from({ length: H }, () => new Array(W).fill(0)); // 0=parede, 1=sala, 2=corredor
    const roomByCell = new Map();
    const rooms = [];

    const overlaps = (rx, ry, rw, rh) => rooms.some((o) =>
      rx <= o.x + o.w + 1 && rx + rw + 1 >= o.x && ry <= o.y + o.h + 1 && ry + rh + 1 >= o.y
    );

    let attempts = 0;
    while (rooms.length < targetRooms && attempts < 550) {
      attempts++;
      const isFirst = rooms.length === 0;
      const rw = isFirst ? randInt(5, 7, rng) : randInt(4, 9, rng);
      const rh = isFirst ? randInt(5, 7, rng) : randInt(4, 8, rng);
      const rx = randInt(2, W - rw - 3, rng);
      const ry = randInt(2, H - rh - 3, rng);
      if (overlaps(rx, ry, rw, rh)) continue;

      const num = rooms.length + 1;
      const shapeChoice = chooseRoomShape(themeCfg, false, isFirst, rng);
      const shapeData = buildRoomShapeData(rx, ry, rw, rh, shapeChoice, rng);

      const rm = {
        id: num,
        num,
        floorIdx,
        x: rx, y: ry, w: rw, h: rh,
        cx: shapeData.cx, cy: shapeData.cy,
        shape: shapeData.shape,
        shapeMeta: shapeData.meta,
        cells: shapeData.cells,
        isEntrance: isFirst && isFirstFloor,
        isArrival: isFirst && !isFirstFloor,
        isBossRoom: false,
        revealed: Boolean(isFirst && isFirstFloor),
        status: (isFirst && isFirstFloor) ? "explorada" : "intacta",
        role: "",
        desc: "",
        sensory: null,
        props: [],
        hazard: null,
        encounter: null,
        trap: null,
        puzzle: null,
        treasure: null,
        transitionUp: null,
        transitionDown: null,
        notes: ""
      };

      rm.cells.forEach(([gx, gy]) => {
        grid[gy][gx] = 1;
        roomByCell.set(`${gx},${gy}`, rm);
      });
      rooms.push(rm);
    }

    if (!rooms.length) return null;

    // Sala mais distante da entrada deste andar: vira Câmara Principal no último andar ou Sala de Transição nos andares anteriores
    let farthest = rooms[rooms.length - 1];
    let maxDist = -1;
    rooms.forEach((rm) => {
      if (rm.num === 1) return;
      const dist = Math.hypot(rm.cx - rooms[0].cx, rm.cy - rooms[0].cy);
      if (dist > maxDist) { maxDist = dist; farthest = rm; }
    });

    if (farthest && farthest.num !== 1 && isFinalFloor) {
      farthest.isBossRoom = true;
      // Recalcula a geometria da sala do chefe para formato imponente (octogonal/circular/cruz/orgânico)
      const bossShape = chooseRoomShape(themeCfg, true, false, rng);
      const bossData = buildRoomShapeData(farthest.x, farthest.y, farthest.w, farthest.h, bossShape, rng);
      farthest.cells.forEach(([gx, gy]) => { grid[gy][gx] = 0; roomByCell.delete(`${gx},${gy}`); });
      farthest.shape = bossData.shape;
      farthest.shapeMeta = bossData.meta;
      farthest.cells = bossData.cells;
      farthest.cx = bossData.cx;
      farthest.cy = bossData.cy;
      farthest.cells.forEach(([gx, gy]) => { grid[gy][gx] = 1; roomByCell.set(`${gx},${gy}`, farthest); });
    }

    // 1. Popula conteúdo das salas ANTES das portas (assim portas adjacentes a Puzzles podem nascer Seladas por Puzzle!)
    const terrainForEnc = cfg.locationId || themeCfg.terrainId || "subterraneo";
    const rolesPool = themeCfg.roomRoles || [{ role: "Câmara", props: ["pilar"] }];
    const bossRoleObj = rolesPool.find((r) => r.boss) || rolesPool[rolesPool.length - 1];
    const normalRoles = rolesPool.filter((r) => !r.boss);
    const wts = densityCfg.weights;

    rooms.forEach((rm, idx) => {
      rm.sensory = temas.buildRoomSensory(themeCfg.id, tierNum, rng);

      if (rm.isEntrance || rm.isArrival) {
        const entryRole = normalRoles[0] || rolesPool[0];
        rm.role = rm.isEntrance ? `Entrada — ${entryRole.role}` : `Chegada (${floorInfo.code}) — ${entryRole.role}`;
        rm.desc = `${pick(themeCfg.descs, rng)} ${rm.isEntrance ? "Passagem principal conectando à superfície." : "Ponto de acesso vindo do andar anterior."}`;
        rm.props = placeRoomProps(rm, themeCfg, entryRole, rng);
        if (d(100, rng) <= 30) rm.trap = rollTrapForRoom(tierNum, rm.role, themeCfg, terrainForEnc, false, rng);
        return;
      }

      if (rm.isBossRoom) {
        rm.role = `Câmara Principal — ${bossRoleObj.role}`;
        rm.desc = `${pick(themeCfg.descs, rng)} O clímax desta masmorra aguarda sob os olhares atentos do guardião.`;
        rm.props = placeRoomProps(rm, themeCfg, bossRoleObj, rng);
        rm.hazard = buildRoomHazard(rm, themeCfg, rng);
        rm.encounter = rollEncounterForRoom(tierNum, terrainForEnc);
        rm.treasure = rollTreasureForRoom(tierNum);
        if (d(100, rng) <= 75) rm.trap = rollTrapForRoom(tierNum, rm.role, themeCfg, terrainForEnc, true, rng);
        if (d(100, rng) <= 45) rm.puzzle = rollPuzzleForRoom(tierNum, themeCfg.id, usedPuzzleIds, rng);
        return;
      }

      const roleObj = normalRoles[((idx + floorIdx * 3) % Math.max(1, normalRoles.length - 1)) + 1] || normalRoles[0];
      rm.role = roleObj.role;
      rm.desc = pick(themeCfg.descs, rng);
      rm.props = placeRoomProps(rm, themeCfg, roleObj, rng);
      rm.hazard = buildRoomHazard(rm, themeCfg, rng);

      const roll = d(100, rng);
      const t1 = wts.combat;
      const t2 = t1 + wts.trap;
      const t3 = t2 + wts.puzzle;
      const t4 = t3 + wts.combatTrap;

      if (roll <= t1) {
        rm.encounter = rollEncounterForRoom(tierNum, terrainForEnc);
        if (d(100, rng) <= densityCfg.treasureChance) rm.treasure = rollTreasureForRoom(tierNum);
      } else if (roll <= t2) {
        rm.trap = rollTrapForRoom(tierNum, rm.role, themeCfg, terrainForEnc, false, rng);
        if (d(100, rng) <= densityCfg.treasureChance) rm.treasure = rollTreasureForRoom(tierNum);
      } else if (roll <= t3) {
        rm.puzzle = rollPuzzleForRoom(tierNum, themeCfg.id, usedPuzzleIds, rng);
        if (d(100, rng) <= densityCfg.treasureChance + 15) rm.treasure = rollTreasureForRoom(tierNum);
      } else if (roll <= t4) {
        rm.encounter = rollEncounterForRoom(tierNum, terrainForEnc);
        rm.trap = rollTrapForRoom(tierNum, rm.role, themeCfg, terrainForEnc, false, rng);
        if (d(100, rng) <= densityCfg.treasureChance + 10) rm.treasure = rollTreasureForRoom(tierNum);
      } else {
        if (d(100, rng) <= densityCfg.treasureChance) rm.treasure = rollTreasureForRoom(tierNum);
        rm.notes = "Câmara sem combate imediato — excelente para investigação, pistas de facções ou Descanso Curto arriscado.";
      }
    });

    // 2. MST + Laços Extras para Corredores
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
      const a = pick(rooms, rng);
      const b = pick(rooms, rng);
      if (a && b && a.id !== b.id && !connections.some((c) => (c.a === a.id && c.b === b.id) || (c.a === b.id && c.b === a.id))) {
        connections.push({ a: a.id, b: b.id, isSecretLoop: d(100, rng) <= 58 });
      }
    }

    // 3. Escavação de Corredores (1,5 m / Mistos / 3 m) & 7 Tipos de Portas
    const corridors = [];
    const doors = [];
    const doorKeys = new Set();
    let doorSeq = 1;

    const addDoorAt = (gx, gy, orient, kind, roomA, roomB, linkedPuzzleRoomId) => {
      const key = `${gx},${gy}`;
      if (doorKeys.has(key)) return;
      doorKeys.add(key);
      const dMeta = temas.DOOR_TYPES[kind] || temas.DOOR_TYPES.common;
      const dc = dMeta.dcBase > 0 ? Math.min(24, dMeta.dcBase + (tierNum - 1) * 2) : 0;
      doors.push({
        id: `dr_${floorIdx}_${doorSeq++}`,
        x: gx, y: gy,
        orient,
        kind,
        dc,
        roomA,
        roomB,
        linkedPuzzleRoomId: linkedPuzzleRoomId || null,
        discovered: kind !== "secret",
        opened: false
      });
    };

    connections.forEach((conn) => {
      const rA = rooms.find((r) => r.id === conn.a);
      const rB = rooms.find((r) => r.id === conn.b);
      if (!rA || !rB) return;

      const wide = !conn.isSecretLoop && (widthCfg.widthCells === 2 || (widthCfg.mixed && d(100, rng) <= 45));
      const cells = [];
      const cellSet = new Set();
      let cx = rA.cx, cy = rA.cy;
      const horizFirst = d(2, rng) === 1;
      const hasPuzzleNear = Boolean(rA.puzzle || rB.puzzle);
      const puzzleRoomId = rA.puzzle ? rA.id : (rB.puzzle ? rB.id : null);

      const markCorr = (x, y) => {
        if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) return;
        const k = `${x},${y}`;
        if (grid[y][x] === 0) grid[y][x] = 2;
        if (grid[y][x] === 2 && !cellSet.has(k)) {
          cellSet.add(k);
          cells.push([x, y]);
        }
      };

      const stepTo = (tx, ty) => {
        while (cx !== tx || cy !== ty) {
          const prevX = cx, prevY = cy;
          const prevRoom = roomByCell.get(`${prevX},${prevY}`) || null;
          if (cx !== tx) cx += cx < tx ? 1 : -1;
          else if (cy !== ty) cy += cy < ty ? 1 : -1;

          const curRoom = roomByCell.get(`${cx},${cy}`) || null;
          markCorr(cx, cy);
          if (wide && !curRoom) {
            if (prevX !== cx) markCorr(cx, cy + 1);
            else markCorr(cx + 1, cy);
          }

          if (Boolean(prevRoom) !== Boolean(curRoom)) {
            const doorX = curRoom ? prevX : cx;
            const doorY = curRoom ? prevY : cy;
            const orient = prevX !== cx ? "v" : "h";
            const dKind = chooseDoorKind(conn.isSecretLoop, hasPuzzleNear, rng);
            addDoorAt(doorX, doorY, orient, dKind, rA.id, rB.id, dKind === "puzzle_sealed" ? puzzleRoomId : null);
          }
        }
      };

      if (horizFirst) { stepTo(rB.cx, rA.cy); stepTo(rB.cx, rB.cy); }
      else { stepTo(rA.cx, rB.cy); stepTo(rB.cx, rB.cy); }

      corridors.push({
        id: `cor_${floorIdx}_${conn.a}_${conn.b}`,
        a: rA.id,
        b: rB.id,
        wide,
        isSecretLoop: conn.isSecretLoop,
        cells
      });
    });

    return {
      index: floorIdx,
      code: floorInfo.code,
      label: floorInfo.label,
      gridW: W,
      gridH: H,
      rooms,
      corridors,
      doors,
      farthestRoomId: farthest ? farthest.id : rooms[rooms.length - 1].id,
      partyPos: { roomId: rooms[0].id, gx: rooms[0].cx, gy: rooms[0].cy },
      gmPins: [] // { id, kind, icon, label, gx, gy, visibleToPlayers }
    };
  }

  /* --------------------------------------------------------------------------
     5. CONSTRUTOR COMPLETO DA DUNGEON MULTINÍVEL (1–5 ANDARES + SEED)
     -------------------------------------------------------------------------- */
  function generateDungeon(rawCfg) {
    const temas = getTemas();
    if (!temas) return null;

    const c = rawCfg || {};
    const seed = String(c.seed || "").trim().toUpperCase() || generateRandomSeed();
    const rng = createSeededRng(seed);

    const sizeId = temas.SIZES[c.sizeId] ? c.sizeId : "media";
    const typeId = temas.THEMES[c.typeId] ? c.typeId : "cripta";
    const themeCfg = temas.getTheme(typeId);
    const tierNum = Math.max(1, Math.min(4, parseInt(c.tierNum, 10) || 1));
    const floorsCount = Math.max(1, Math.min(5, parseInt(c.floorsCount, 10) || 1));
    const densityId = temas.DENSITIES[c.densityId] ? c.densityId : "equilibrada";
    const corridorWidthId = temas.CORRIDOR_WIDTHS[c.corridorWidthId] ? c.corridorWidthId : "misto";
    const verticalMode = temas.VERTICAL_MODES[c.verticalMode] ? c.verticalMode : (themeCfg.defaultVertical || "subterranean");
    const visualStyle = temas.VISUAL_STYLES[c.visualStyle] ? c.visualStyle : "tatico";
    const locationId = c.locationId || themeCfg.terrainId || "subterraneo";
    const enableFactionConflict = c.enableFactionConflict !== false && (floorsCount >= 2 || sizeId !== "pequena");

    const cfg = { sizeId, typeId, tierNum, floorsCount, densityId, corridorWidthId, verticalMode, visualStyle, locationId };
    const usedPuzzleIds = new Set();

    const floors = [];
    for (let f = 0; f < floorsCount; f++) {
      const floorObj = generateFloor(cfg, f, floorsCount, usedPuzzleIds, rng);
      if (floorObj) floors.push(floorObj);
    }

    // Conecta transições sincronizadas entre andares consecutivos (f <-> f+1)
    for (let f = 0; f < floors.length - 1; f++) {
      const curFloor = floors[f];
      const nextFloor = floors[f + 1];
      const transId = pick(themeCfg.transitionPool || ["escada_caracol"], rng);
      const transMeta = temas.TRANSITION_TYPES[transId] || temas.TRANSITION_TYPES.escada_caracol;

      const exitRoom = curFloor.rooms.find((r) => r.id === curFloor.farthestRoomId) || curFloor.rooms[curFloor.rooms.length - 1];
      const entryRoom = nextFloor.rooms[0];

      if (exitRoom && entryRoom) {
        exitRoom.transitionDown = {
          typeId: transMeta.id,
          icon: transMeta.icon,
          label: transMeta.label,
          short: transMeta.short,
          note: transMeta.note,
          targetFloorIdx: f + 1,
          targetFloorCode: nextFloor.code,
          targetRoomId: entryRoom.id,
          dirLabel: verticalMode === "tower" ? `⬆ ${nextFloor.code}` : `⬇ ${nextFloor.code}`
        };
        entryRoom.transitionUp = {
          typeId: transMeta.id,
          icon: transMeta.icon,
          label: transMeta.label,
          short: transMeta.short,
          note: transMeta.note,
          targetFloorIdx: f,
          targetFloorCode: curFloor.code,
          targetRoomId: exitRoom.id,
          dirLabel: verticalMode === "tower" ? `⬇ ${curFloor.code}` : `⬆ ${curFloor.code}`
        };
      }
    }

    const locObj = temas.LOCATIONS_LIST.find((l) => l.id === locationId) || temas.LOCATIONS_LIST[0];
    const tierObj = temas.TIERS[tierNum - 1] || temas.TIERS[0];
    const sizeObj = temas.SIZES[sizeId];
    const densObj = temas.DENSITIES[densityId];
    const dossier = temas.buildOriginDossier(typeId, floors.length, enableFactionConflict, rng);
    const wanderingTable = temas.buildWanderingTable(typeId, rng);

    return {
      id: `dng_${Date.now().toString(36)}`,
      version: "7.0",
      seed,
      name: `${pick(themeCfg.nameA, rng)} ${pick(themeCfg.nameB, rng)}`,
      sizeId,
      sizeLabel: sizeObj.label,
      typeId,
      typeLabel: `${themeCfg.icon} ${themeCfg.label}`,
      tierNum,
      tierLabel: tierObj.label,
      locationId: locObj.id,
      locationLabel: locObj.label,
      densityId,
      densityLabel: `${densObj.icon} ${densObj.label}`,
      corridorWidthId,
      verticalMode,
      visualStyle,
      dossier,
      wanderingTable,
      turnCount: 0,
      activeFloorIdx: 0,
      floors
    };
  }

  /* --------------------------------------------------------------------------
     6. HELPERS DE JOGO AO VIVO (NÉVOA INTELIGENTE, PORTAS, TURNO & RERROLAGEM)
     -------------------------------------------------------------------------- */
  /**
   * Move o Pino do Grupo para `roomId` e revela automaticamente a sala
   * (Névoa Inteligente — Decisão 13-C) e marca como Explorada se estava Intacta.
   */
  function movePartyToRoom(dng, floorIdx, roomId) {
    if (!dng || !dng.floors || !dng.floors[floorIdx]) return false;
    const fl = dng.floors[floorIdx];
    const rm = fl.rooms.find((r) => r.id === roomId);
    if (!rm) return false;

    fl.partyPos = { roomId: rm.id, gx: rm.cx, gy: rm.cy };
    rm.revealed = true;
    if (rm.status === "intacta") rm.status = "explorada";
    return true;
  }

  function movePartyToGrid(dng, floorIdx, gx, gy) {
    if (!dng || !dng.floors || !dng.floors[floorIdx]) return false;
    const fl = dng.floors[floorIdx];
    fl.partyPos = { roomId: fl.partyPos ? fl.partyPos.roomId : 1, gx, gy };
    const hitRoom = fl.rooms.find((r) => (r.cells || []).some(([cx, cy]) => cx === gx && cy === gy));
    if (hitRoom) {
      fl.partyPos.roomId = hitRoom.id;
      hitRoom.revealed = true;
      if (hitRoom.status === "intacta") hitRoom.status = "explorada";
    }
    return true;
  }

  function toggleSecretDoor(dng, floorIdx, doorId) {
    const fl = dng && dng.floors && dng.floors[floorIdx];
    if (!fl) return null;
    const dr = (fl.doors || []).find((x) => x.id === doorId);
    if (!dr) return null;
    dr.discovered = !dr.discovered;
    return dr;
  }

  function rerollRoomContent(dng, floorIdx, roomId, what) {
    const temas = getTemas();
    const fl = dng && dng.floors && dng.floors[floorIdx];
    if (!temas || !fl) return null;
    const rm = fl.rooms.find((r) => r.id === roomId);
    if (!rm) return null;

    const rng = createSeededRng(`${dng.seed}-${Date.now()}-${roomId}-${what}`);
    const themeCfg = temas.getTheme(dng.typeId);
    const mode = what || "all";

    if (mode === "all" || mode === "sensory") {
      rm.sensory = temas.buildRoomSensory(dng.typeId, dng.tierNum, rng);
      rm.desc = pick(themeCfg.descs, rng);
    }
    if (mode === "all" || mode === "props") {
      const roleObj = pick(themeCfg.roomRoles, rng);
      rm.props = placeRoomProps(rm, themeCfg, roleObj, rng);
      rm.hazard = buildRoomHazard(rm, themeCfg, rng);
    }
    if (mode === "all" || mode === "encounter") {
      rm.encounter = rollEncounterForRoom(dng.tierNum, dng.locationId);
    }
    if (mode === "all" || mode === "trap") {
      rm.trap = rollTrapForRoom(dng.tierNum, rm.role, themeCfg, dng.locationId, rm.isBossRoom, rng);
    }
    if (mode === "all" || mode === "puzzle") {
      const used = new Set();
      (dng.floors || []).forEach((f) => (f.rooms || []).forEach((r) => { if (r.puzzle && r.id !== rm.id) used.add(r.puzzle.id); }));
      rm.puzzle = rollPuzzleForRoom(dng.tierNum, dng.typeId, used, rng);
    }
    if (mode === "all" || mode === "treasure") {
      rm.treasure = rollTreasureForRoom(dng.tierNum);
    }
    return rm;
  }

  /**
   * Avança 1 Turno de Masmorra (+10 min no Relógio + Dado de Tensão 1d6 — Decisão 10-C).
   */
  function rollExplorationTurn(dng, advanceClock) {
    if (!dng) return null;
    dng.turnCount = (Number(dng.turnCount) || 0) + 1;

    let clockMsg = "";
    if (advanceClock !== false && global.LIVRO_ALMA_TIME && typeof global.LIVRO_ALMA_TIME.advanceMinutes === "function") {
      global.LIVRO_ALMA_TIME.advanceMinutes(10, { reason: `dungeon:turno-${dng.turnCount}` });
      clockMsg = "⏳ Relógio +10 min";
    }

    const rollDie = (sides) => {
      if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.rollDie === "function") return global.LIVRO_ALMA_DICE.rollDie(sides);
      return Math.floor(Math.random() * sides) + 1;
    };

    const tension = rollDie(6);
    const table = Array.isArray(dng.wanderingTable) && dng.wanderingTable.length
      ? dng.wanderingTable
      : [{ roll: 1, text: "Patrulha ou movimento estranho ecoa no corredor próximo." }];

    let outcome = "calm";
    let eventText = "Corredores silenciosos — nenhuma ameaça imediata neste turno.";
    let eventRoll = null;

    if (tension === 1) {
      outcome = "encounter";
      eventRoll = rollDie(table.length);
      const hit = table[eventRoll - 1] || table[0];
      eventText = hit.text;
    } else if (tension === 2) {
      outcome = "omen";
      eventText = "Sinal de tensão: som distante, pegada recente, porta rangendo ou chama tremulando (alerta narrativo).";
    }

    const torchWarn = dng.turnCount % 6 === 0
      ? "🔥 1 hora de exploração completada — verifique tochas (1h) e magias de duração longa!"
      : "";

    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.recordExternalRoll === "function") {
      global.LIVRO_ALMA_DICE.recordExternalRoll({
        label: `Turno #${dng.turnCount} (${dng.name})`,
        source: "Dungeon SVG 2.0",
        expression: "1d6 Tensão",
        total: tension,
        breakdown: `${outcome === "encounter" ? `⚠️ EVENTO (#${eventRoll}): ` : (outcome === "omen" ? "👁️ Presságio: " : "✅ Calmo: ")}${eventText}`
      });
    }

    return {
      turn: dng.turnCount,
      tension,
      outcome,
      eventRoll,
      eventText,
      clockMsg,
      torchWarn
    };
  }

  /**
   * Migra automaticamente dungeons antigas salvas na v5/v6 (andar único)
   * para a estrutura multinível v7.0 sem perda de dados!
   */
  function normalizeLegacyDungeon(raw) {
    if (!raw) return null;
    if (Array.isArray(raw.floors) && raw.floors.length) return raw;
    const temas = getTemas();
    const themeCfg = temas ? temas.getTheme(raw.typeId || "cripta") : null;
    const rooms = (raw.rooms || []).map((rm) => {
      const cells = [];
      for (let y = rm.y; y < rm.y + rm.h; y++) {
        for (let x = rm.x; x < rm.x + rm.w; x++) cells.push([x, y]);
      }
      return Object.assign({
        floorIdx: 0,
        shape: "rect",
        shapeMeta: {},
        cells,
        status: rm.revealed ? "explorada" : "intacta",
        sensory: { light: rm.light || "Penumbra", smell: "Ar antigo", sound: "Silêncio", curio: "—", investigation: { skill: "Investigação", dc: 12, text: "—" } },
        props: [],
        hazard: null,
        puzzle: null,
        transitionUp: null,
        transitionDown: null
      }, rm);
    });
    const doors = (raw.doors || []).map((dr, idx) => Object.assign({
      id: `dr_leg_${idx}`,
      discovered: dr.kind !== "secret",
      opened: false
    }, dr));

    return Object.assign({
      version: "7.0",
      seed: "LEGADO",
      densityId: "equilibrada",
      densityLabel: "⚖️ Equilibrada",
      corridorWidthId: "estreito",
      verticalMode: "subterranean",
      visualStyle: "tatico",
      dossier: temas ? temas.buildOriginDossier(raw.typeId || "cripta", 1, false, Math.random) : null,
      wanderingTable: temas ? temas.buildWanderingTable(raw.typeId || "cripta", Math.random) : [],
      turnCount: 0,
      activeFloorIdx: 0
    }, raw, {
      typeLabel: raw.typeLabel || (themeCfg ? `${themeCfg.icon} ${themeCfg.label}` : "Masmorra"),
      floors: [{
        index: 0,
        code: "N−1",
        label: "Nível −1 (Entrada)",
        gridW: raw.gridW || 44,
        gridH: raw.gridH || 32,
        rooms,
        corridors: raw.corridors || [],
        doors,
        partyPos: rooms[0] ? { roomId: rooms[0].id, gx: rooms[0].cx, gy: rooms[0].cy } : { roomId: 1, gx: 4, gy: 4 },
        gmPins: []
      }]
    });
  }

  /* --------------------------------------------------------------------------
     7. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_DUNGEON_ENGINE`)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_DUNGEON_ENGINE = {
    VERSION: "7.0.0",
    generateRandomSeed,
    createSeededRng,
    generateDungeon,
    normalizeLegacyDungeon,
    movePartyToRoom,
    movePartyToGrid,
    toggleSecretDoor,
    rerollRoomContent,
    rollExplorationTurn
  };
})(window);
