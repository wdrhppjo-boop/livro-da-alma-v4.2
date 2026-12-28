/* ============================================================================
   LIVRO DA ALMA v8.1.0 — LOTE 4, ENTREGA 4.2: RENDERIZADOR CARTOGRÁFICO DE
   MASMORRAS EM <canvas> 2D HiDPI COM TEXTURAS REAIS (PEDRA, PERGAMINHO, MADEIRA)
   Arquivo: js/ui/mestre/geradores/dungeon-canvas-renderer.js
   Exportação Global:
     - window.LIVRO_ALMA_DUNGEON_RENDERER (API retrocompatível)
     - window.LIVRO_ALMA_DUNGEON_CANVAS   (alias direto)
   Dependências (lidas dinamicamente):
     - js/core/canvas-viewport.js (LIVRO_ALMA_CANVAS_VIEWPORT)
     - js/core/material-engine.js (LIVRO_ALMA_MATERIALS — stone, parchment, wood)
     - data/mestre/dungeon/temas-dungeon.js (LIVRO_ALMA_DUNGEON_TEMAS)
     - js/ui/mestre/geradores/dungeon-engine.js (LIVRO_ALMA_DUNGEON_ENGINE)
   ============================================================================ */

(function (global) {
  "use strict";

  const CELL_PX = 36;

  /* --------------------------------------------------------------------------
     1. ACESSORES, HASH DETERMINÍSTICO & PALETAS DE ESTILO
     -------------------------------------------------------------------------- */
  function getTemas() { return global.LIVRO_ALMA_DUNGEON_TEMAS || null; }
  function getViewportApi() { return global.LIVRO_ALMA_CANVAS_VIEWPORT || null; }
  function getMaterials() { return global.LIVRO_ALMA_MATERIALS || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hash2D(x, y, seed) {
    let h = ((x * 374761393) ^ (y * 668265263) ^ ((seed || 17) * 1442695041)) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function hashSeedStr(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || "LA-DNG");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function normalizeStyleId(rawStyle) {
    const s = String(rawStyle || "tatico").toLowerCase();
    if (s === "cartografia" || s === "hachurado" || s === "ink") return "cartografia";
    if (s === "blueprint" || s === "arcano") return "blueprint";
    return "tatico";
  }

  function resolveStylePalette(dng, styleId) {
    const temas = getTemas();
    const theme = temas ? temas.getTheme(dng && dng.typeId) : null;
    const p = (theme && theme.palette) || {
      bg: "#141118", wall: "#2f2638", floor: "#d7cebe", corr: "#c4b9a6",
      grid: "rgba(35,25,45,0.20)", fog: "#0a080f", accent: "#a855f7",
      liquid: "#1f1829", lightGlow: "rgba(251,146,60,0.34)"
    };

    const st = normalizeStyleId(styleId);
    if (st === "cartografia") {
      return {
        styleId: "cartografia",
        isBattlemap: false,
        isCartography: true,
        isBlueprint: false,
        bg: "#f5efe1",
        wallFill: "#e9dfc8",
        wallStroke: "#231c14",
        hatchInk: "rgba(42, 33, 24, 0.56)",
        floor: "#fbf7ee",
        corr: "#f3ecdc",
        grid: "rgba(62, 48, 32, 0.16)",
        fogPlayer: "#e7dec8",
        fogGm: "rgba(48, 37, 25, 0.34)",
        accent: "#8f1d24",
        liquid: "#8fa8b5",
        lightGlow: "rgba(217, 119, 6, 0.16)",
        textMain: "#1f160d",
        textMuted: "#5a4938",
        shadow: "rgba(35, 25, 15, 0.16)"
      };
    }

    if (st === "blueprint") {
      return {
        styleId: "blueprint",
        isBattlemap: false,
        isCartography: false,
        isBlueprint: true,
        bg: "#091c34",
        wallFill: "#0e294a",
        wallStroke: "#7dd3fc",
        hatchInk: "rgba(125, 211, 252, 0.28)",
        floor: "#12345d",
        corr: "#0f2d52",
        grid: "rgba(125, 211, 252, 0.22)",
        fogPlayer: "#061426",
        fogGm: "rgba(4, 15, 30, 0.58)",
        accent: "#38bdf8",
        liquid: "#0284c7",
        lightGlow: "rgba(56, 189, 248, 0.26)",
        textMain: "#e0f2fe",
        textMuted: "#93c5fd",
        shadow: "rgba(0, 8, 22, 0.45)"
      };
    }

    return {
      styleId: "tatico",
      isBattlemap: true,
      isCartography: false,
      isBlueprint: false,
      bg: p.bg,
      wallFill: p.wall,
      wallStroke: "#0b0a0e",
      hatchInk: "rgba(255,255,255,0.06)",
      floor: p.floor,
      corr: p.corr,
      grid: p.grid,
      fogPlayer: p.fog,
      fogGm: "rgba(6, 7, 14, 0.54)",
      accent: p.accent,
      liquid: p.liquid,
      lightGlow: p.lightGlow || "rgba(251, 146, 60, 0.36)",
      textMain: "#18130e",
      textMuted: "#4a3e32",
      shadow: "rgba(0, 0, 0, 0.48)"
    };
  }

  /* --------------------------------------------------------------------------
     2. INDEXADOR ESPACIAL DO ANDAR (MAPA DE CÉLULAS, SALAS E PORTAS VISÍVEIS)
     -------------------------------------------------------------------------- */
  function buildFloorSpatialIndex(fl, opts) {
    const W = fl.gridW || 44;
    const H = fl.gridH || 32;
    const playerMode = Boolean(opts && opts.playerMode);
    const cellType = new Uint8Array(W * H);
    const cellRoomId = new Int16Array(W * H);
    const roomMap = new Map();

    const rooms = Array.isArray(fl.rooms) ? fl.rooms : [];
    const corridors = Array.isArray(fl.corridors) ? fl.corridors : [];
    const doors = Array.isArray(fl.doors) ? fl.doors : [];

    rooms.forEach((rm) => {
      if (!rm) return;
      roomMap.set(rm.id, rm);
      const visibleInMode = !playerMode || Boolean(rm.revealed);
      if (!visibleInMode) return;
      (rm.cells || []).forEach(([gx, gy]) => {
        if (gx < 0 || gy < 0 || gx >= W || gy >= H) return;
        const idx = gy * W + gx;
        cellType[idx] = 1;
        cellRoomId[idx] = rm.id;
      });
    });

    const isCorridorVisible = (cor) => {
      if (!playerMode) return true;
      const rA = roomMap.get(cor.a);
      const rB = roomMap.get(cor.b);
      if (cor.isSecretLoop) {
        const hasDiscSecret = doors.some((dr) =>
          dr && dr.kind === "secret" && dr.discovered &&
          ((dr.roomA === cor.a && dr.roomB === cor.b) || (dr.roomA === cor.b && dr.roomB === cor.a))
        );
        if (!hasDiscSecret) return false;
      }
      return Boolean((rA && rA.revealed) || (rB && rB.revealed));
    };

    corridors.forEach((cor) => {
      if (!cor || !isCorridorVisible(cor)) return;
      (cor.cells || []).forEach(([gx, gy]) => {
        if (gx < 0 || gy < 0 || gx >= W || gy >= H) return;
        const idx = gy * W + gx;
        if (cellType[idx] === 0) cellType[idx] = 2;
      });
    });

    const getCell = (gx, gy) => {
      if (gx < 0 || gy < 0 || gx >= W || gy >= H) return 0;
      return cellType[gy * W + gx];
    };

    const getRoomAt = (gx, gy) => {
      if (gx < 0 || gy < 0 || gx >= W || gy >= H) return null;
      const rid = cellRoomId[gy * W + gx];
      return rid > 0 ? roomMap.get(rid) || null : null;
    };

    return { W, H, cellType, cellRoomId, roomMap, getCell, getRoomAt, isCorridorVisible };
  }

  /* --------------------------------------------------------------------------
     3. FUNDO, HACHURAS CARTOGRÁFICAS, PISOS COM PEDRA/PERGAMINHO & PAREDES
     -------------------------------------------------------------------------- */
  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r || 4, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawMapBackdrop(ctx, vpApi, fl, pal, seedNum) {
    const W = fl.gridW * CELL_PX;
    const H = fl.gridH * CELL_PX;
    const matApi = getMaterials();

    vpApi.resetScreenTransform(ctx);
    ctx.fillStyle = pal.isCartography ? "#dfd4bc" : (pal.isBlueprint ? "#051223" : "#090a10");
    ctx.fillRect(0, 0, vpApi.width, vpApi.height);

    vpApi.applyWorldTransform(ctx);

    ctx.save();
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    if (pal.isCartography) {
      // Pergaminho físico real na prancha cartográfica (v8.1)
      if (matApi && typeof matApi.applySurface === "function") {
        matApi.applySurface(ctx, "parchment", { x: 0, y: 0, w: W, h: H, blend: "multiply", alpha: 0.42, scale: 0.85 });
      }
      for (let i = 0; i < 18; i++) {
        const px = hash2D(i, 1, seedNum) * W;
        const py = hash2D(i, 2, seedNum) * H;
        const rad = 90 + hash2D(i, 3, seedNum) * 180;
        const g = ctx.createRadialGradient(px, py, 10, px, py, rad);
        g.addColorStop(0, "rgba(154, 124, 78, 0.08)");
        g.addColorStop(1, "rgba(154, 124, 78, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pal.isBlueprint) {
      ctx.strokeStyle = "rgba(125, 211, 252, 0.07)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= W; x += CELL_PX) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (let y = 0; y <= H; y += CELL_PX) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
    } else {
      // Rocha mineral real na área não escavada do Battlemap (v8.1)
      if (matApi && typeof matApi.applySurface === "function") {
        matApi.applySurface(ctx, "stone", { x: 0, y: 0, w: W, h: H, blend: "overlay", alpha: 0.24, scale: 0.72 });
      }
      ctx.fillStyle = "rgba(255, 255, 255, 0.024)";
      for (let gy = 0; gy < fl.gridH; gy++) {
        for (let gx = 0; gx < fl.gridW; gx++) {
          const r = hash2D(gx, gy, seedNum + 13);
          if (r > 0.72) {
            ctx.fillRect(gx * CELL_PX + 2, gy * CELL_PX + 2, CELL_PX - 4, CELL_PX - 4);
          }
        }
      }
    }

    ctx.strokeStyle = pal.isCartography ? "#4a3b2a" : (pal.isBlueprint ? "#38bdf8" : "rgba(212, 164, 67, 0.35)");
    ctx.lineWidth = 2.5;
    ctx.strokeRect(1.5, 1.5, W - 3, H - 3);
    ctx.restore();
  }

  function drawWallSurroundAndHatching(ctx, spatial, pal, seedNum) {
    const { W, H, getCell } = spatial;

    if (pal.isCartography) {
      ctx.save();
      ctx.strokeStyle = pal.hatchInk;
      ctx.lineWidth = 1.15;
      ctx.lineCap = "round";

      for (let gy = 0; gy < H; gy++) {
        for (let gx = 0; gx < W; gx++) {
          if (getCell(gx, gy) !== 0) continue;

          let near1 = false;
          let near2 = false;
          for (let dy = -1; dy <= 1 && !near1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if ((dx !== 0 || dy !== 0) && getCell(gx + dx, gy + dy) > 0) {
                near1 = true;
                break;
              }
            }
          }
          if (!near1) {
            for (let dy = -2; dy <= 2 && !near2; dy++) {
              for (let dx = -2; dx <= 2; dx++) {
                if (Math.abs(dx) === 2 || Math.abs(dy) === 2) {
                  if (getCell(gx + dx, gy + dy) > 0) { near2 = true; break; }
                }
              }
            }
          }
          if (!near1 && !near2) continue;

          const px = gx * CELL_PX;
          const py = gy * CELL_PX;
          const r1 = hash2D(gx, gy, seedNum + 31);
          const r2 = hash2D(gx, gy, seedNum + 79);

          if (!near1 && r1 > 0.56) continue;

          if (near1) {
            ctx.fillStyle = "rgba(88, 70, 48, 0.08)";
            ctx.fillRect(px, py, CELL_PX, CELL_PX);
          }

          const horiz = ((gx + gy + (r1 > 0.5 ? 1 : 0)) % 2) === 0;
          const tilt = (r2 - 0.5) * 0.24;
          const count = near1 ? 4 : 3;
          const margin = near1 ? 4 : 7;
          const span = CELL_PX - margin * 2;

          ctx.globalAlpha = near1 ? 0.72 : 0.36;
          ctx.beginPath();
          for (let k = 0; k < count; k++) {
            const frac = (k + 0.5) / count;
            const jitter = (hash2D(gx * 7 + k, gy * 11 + k, seedNum) - 0.5) * 2.2;
            if (horiz) {
              const y0 = py + margin + frac * span + jitter;
              const x0 = px + margin;
              const x1 = px + CELL_PX - margin;
              ctx.moveTo(x0, y0 - tilt * 8);
              ctx.lineTo(x1, y0 + tilt * 8);
            } else {
              const x0 = px + margin + frac * span + jitter;
              const y0 = py + margin;
              const y1 = py + CELL_PX - margin;
              ctx.moveTo(x0 - tilt * 8, y0);
              ctx.lineTo(x0 + tilt * 8, y1);
            }
          }
          ctx.stroke();

          if (near1 && r2 > 0.68) {
            ctx.fillStyle = pal.hatchInk;
            ctx.beginPath();
            ctx.arc(px + 6 + r1 * 22, py + 6 + r2 * 22, 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();
      return;
    }

    const matApi = getMaterials();
    const stonePat = (pal.isBattlemap && matApi && typeof matApi.getPattern === "function")
      ? matApi.getPattern(ctx, "stone", 0.52, 0, 0)
      : null;

    ctx.save();
    for (let gy = 0; gy < H; gy++) {
      for (let gx = 0; gx < W; gx++) {
        if (getCell(gx, gy) !== 0) continue;
        let touchesFloor = false;
        for (let dy = -1; dy <= 1 && !touchesFloor; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if ((dx !== 0 || dy !== 0) && getCell(gx + dx, gy + dy) > 0) {
              touchesFloor = true;
              break;
            }
          }
        }
        if (!touchesFloor) continue;

        const px = gx * CELL_PX;
        const py = gy * CELL_PX;
        ctx.fillStyle = pal.wallFill;
        ctx.fillRect(px, py, CELL_PX, CELL_PX);

        if (pal.isBattlemap) {
          if (stonePat) {
            ctx.save();
            ctx.globalCompositeOperation = "multiply";
            ctx.globalAlpha = 0.42;
            ctx.fillStyle = stonePat;
            ctx.fillRect(px, py, CELL_PX, CELL_PX);
            ctx.restore();
          }
          const n = hash2D(gx, gy, seedNum + 41);
          ctx.strokeStyle = "rgba(0, 0, 0, 0.28)";
          ctx.lineWidth = 1;
          ctx.strokeRect(px + 1, py + 1, CELL_PX - 2, CELL_PX - 2);
          if (n > 0.45) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.045)";
            ctx.fillRect(px + 2, py + 2, CELL_PX - 4, 5);
          }
        } else if (pal.isBlueprint) {
          ctx.strokeStyle = pal.hatchInk;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(px + 4, py + CELL_PX - 4);
          ctx.lineTo(px + CELL_PX - 4, py + 4);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  function drawFloorsAndGrid(ctx, spatial, pal, opts, seedNum) {
    const { W, H, getCell } = spatial;
    const showGrid = opts.showGrid !== false;
    const matApi = getMaterials();
    const floorTexPat = (matApi && typeof matApi.getPattern === "function")
      ? (pal.isBattlemap
        ? matApi.getPattern(ctx, "stone", 0.56, 0, 0)
        : (pal.isCartography ? matApi.getPattern(ctx, "parchment", 0.72, 0, 0) : null))
      : null;

    ctx.save();

    // 1. Piso de cada célula escavada + textura mineral real nas lajes
    for (let gy = 0; gy < H; gy++) {
      for (let gx = 0; gx < W; gx++) {
        const t = getCell(gx, gy);
        if (t === 0) continue;

        const px = gx * CELL_PX;
        const py = gy * CELL_PX;
        ctx.fillStyle = t === 1 ? pal.floor : pal.corr;
        ctx.fillRect(px, py, CELL_PX + 0.4, CELL_PX + 0.4);

        if (floorTexPat) {
          ctx.save();
          ctx.globalCompositeOperation = "multiply";
          ctx.globalAlpha = pal.isBattlemap ? 0.30 : 0.22;
          ctx.fillStyle = floorTexPat;
          ctx.fillRect(px, py, CELL_PX + 0.4, CELL_PX + 0.4);
          ctx.restore();
        }

        const rnd = hash2D(gx, gy, seedNum + 97);

        if (pal.isBattlemap) {
          if (rnd < 0.28) {
            ctx.fillStyle = "rgba(0, 0, 0, 0.055)";
            ctx.fillRect(px + 1, py + 1, CELL_PX - 2, CELL_PX - 2);
          } else if (rnd > 0.78) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.075)";
            ctx.fillRect(px + 1, py + 1, CELL_PX - 2, CELL_PX - 2);
          }
          if (rnd > 0.92) {
            ctx.strokeStyle = "rgba(20, 15, 10, 0.22)";
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(px + 5, py + 7);
            ctx.lineTo(px + CELL_PX * 0.48, py + CELL_PX * 0.52);
            ctx.lineTo(px + CELL_PX - 6, py + CELL_PX * 0.44);
            ctx.stroke();
          }
        } else if (pal.isCartography && rnd > 0.93) {
          ctx.strokeStyle = "rgba(45, 35, 25, 0.26)";
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(px + 6, py + 9);
          ctx.lineTo(px + 16, py + 15);
          ctx.lineTo(px + 23, py + 12);
          ctx.stroke();
        }
      }
    }

    // 2. Oclusão ambiental (sombra interna ao longo das paredes no Battlemap)
    if (pal.isBattlemap) {
      const aoDepth = 8;
      for (let gy = 0; gy < H; gy++) {
        for (let gx = 0; gx < W; gx++) {
          if (getCell(gx, gy) === 0) continue;
          const px = gx * CELL_PX;
          const py = gy * CELL_PX;

          if (getCell(gx, gy - 1) === 0) {
            const g = ctx.createLinearGradient(px, py, px, py + aoDepth);
            g.addColorStop(0, "rgba(0,0,0,0.34)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = g;
            ctx.fillRect(px, py, CELL_PX, aoDepth);
          }
          if (getCell(gx, gy + 1) === 0) {
            const g = ctx.createLinearGradient(px, py + CELL_PX, px, py + CELL_PX - aoDepth);
            g.addColorStop(0, "rgba(0,0,0,0.24)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = g;
            ctx.fillRect(px, py + CELL_PX - aoDepth, CELL_PX, aoDepth);
          }
          if (getCell(gx - 1, gy) === 0) {
            const g = ctx.createLinearGradient(px, py, px + aoDepth, py);
            g.addColorStop(0, "rgba(0,0,0,0.30)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = g;
            ctx.fillRect(px, py, aoDepth, CELL_PX);
          }
          if (getCell(gx + 1, gy) === 0) {
            const g = ctx.createLinearGradient(px + CELL_PX, py, px + CELL_PX - aoDepth, py);
            g.addColorStop(0, "rgba(0,0,0,0.22)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = g;
            ctx.fillRect(px + CELL_PX - aoDepth, py, aoDepth, CELL_PX);
          }
        }
      }
    }

    // 3. Grade tática 1,5 m apenas nas células escavadas
    if (showGrid) {
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = pal.isBlueprint ? 0.95 : 0.8;
      ctx.beginPath();
      for (let gy = 0; gy < H; gy++) {
        for (let gx = 0; gx < W; gx++) {
          if (getCell(gx, gy) === 0) continue;
          const px = gx * CELL_PX;
          const py = gy * CELL_PX;
          if (getCell(gx + 1, gy) > 0) {
            ctx.moveTo(px + CELL_PX, py);
            ctx.lineTo(px + CELL_PX, py + CELL_PX);
          }
          if (getCell(gx, gy + 1) > 0) {
            ctx.moveTo(px, py + CELL_PX);
            ctx.lineTo(px + CELL_PX, py + CELL_PX);
          }
        }
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawWallPerimeterOutlines(ctx, spatial, pal) {
    const { W, H, getCell } = spatial;
    ctx.save();
    ctx.strokeStyle = pal.wallStroke;
    ctx.lineWidth = pal.isCartography ? 3.2 : (pal.isBlueprint ? 2.6 : 3.6);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    for (let gy = 0; gy < H; gy++) {
      for (let gx = 0; gx < W; gx++) {
        if (getCell(gx, gy) === 0) continue;
        const px = gx * CELL_PX;
        const py = gy * CELL_PX;
        if (getCell(gx, gy - 1) === 0) { ctx.moveTo(px, py); ctx.lineTo(px + CELL_PX, py); }
        if (getCell(gx, gy + 1) === 0) { ctx.moveTo(px, py + CELL_PX); ctx.lineTo(px + CELL_PX, py + CELL_PX); }
        if (getCell(gx - 1, gy) === 0) { ctx.moveTo(px, py); ctx.lineTo(px, py + CELL_PX); }
        if (getCell(gx + 1, gy) === 0) { ctx.moveTo(px + CELL_PX, py); ctx.lineTo(px + CELL_PX, py + CELL_PX); }
      }
    }
    ctx.stroke();

    if (pal.isCartography) {
      ctx.strokeStyle = "rgba(35, 28, 20, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gy = 0; gy < H; gy++) {
        for (let gx = 0; gx < W; gx++) {
          if (getCell(gx, gy) === 0) continue;
          const px = gx * CELL_PX;
          const py = gy * CELL_PX;
          if (getCell(gx, gy - 1) === 0) { ctx.moveTo(px + 2, py + 3); ctx.lineTo(px + CELL_PX - 2, py + 3); }
          if (getCell(gx, gy + 1) === 0) { ctx.moveTo(px + 2, py + CELL_PX - 3); ctx.lineTo(px + CELL_PX - 2, py + CELL_PX - 3); }
          if (getCell(gx - 1, gy) === 0) { ctx.moveTo(px + 3, py + 2); ctx.lineTo(px + 3, py + CELL_PX - 2); }
          if (getCell(gx + 1, gy) === 0) { ctx.moveTo(px + CELL_PX - 3, py + 2); ctx.lineTo(px + CELL_PX - 3, py + CELL_PX - 2); }
        }
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     4. PERIGOS AMBIENTAIS COM PONTES DE MADEIRA REAL & 19 ADEREÇOS TÁTICOS
     -------------------------------------------------------------------------- */
  function drawRoomHazards(ctx, fl, pal, opts) {
    if (opts.showProps === false) return;
    const playerMode = Boolean(opts.playerMode);
    const matApi = getMaterials();
    const woodPat = (matApi && typeof matApi.getPattern === "function")
      ? matApi.getPattern(ctx, "wood", 0.42, 0, 0)
      : null;

    const hazardColors = {
      water:  { fill: pal.isCartography ? "rgba(110, 150, 170, 0.34)" : "#156582", edge: "#38bdf8", glow: false },
      lava:   { fill: pal.isCartography ? "rgba(180, 95, 55, 0.36)"  : "#ea580c", edge: "#facc15", glow: true  },
      acid:   { fill: pal.isCartography ? "rgba(115, 160, 80, 0.34)" : "#4d7c0f", edge: "#a3e635", glow: true  },
      chasm:  { fill: pal.isCartography ? "rgba(40, 34, 28, 0.35)"   : "#09090d", edge: "#64748b", glow: false },
      sand:   { fill: pal.isCartography ? "rgba(185, 152, 85, 0.38)" : "#b48a3e", edge: "#fde68a", glow: false },
      arcane: { fill: pal.isCartography ? "rgba(120, 85, 175, 0.32)" : "#581c87", edge: "#c084fc", glow: true  },
      sewage: { fill: pal.isCartography ? "rgba(95, 120, 80, 0.36)"  : "#365314", edge: "#84cc16", glow: false }
    };

    (fl.rooms || []).forEach((rm) => {
      if (!rm || !rm.hazard) return;
      if (playerMode && !rm.revealed) return;
      const hz = rm.hazard;
      const hc = hazardColors[hz.kind] || hazardColors.chasm;

      const stripCells = (rm.cells || []).filter(([gx, gy]) =>
        hz.vertical ? gx === hz.pos : gy === hz.pos
      );
      if (!stripCells.length) return;

      ctx.save();
      stripCells.forEach(([gx, gy]) => {
        const px = gx * CELL_PX;
        const py = gy * CELL_PX;
        ctx.fillStyle = hc.fill;
        ctx.fillRect(px + 2, py + 2, CELL_PX - 4, CELL_PX - 4);

        ctx.strokeStyle = hc.edge;
        ctx.globalAlpha = pal.isCartography ? 0.55 : 0.45;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        if (hz.vertical) {
          ctx.moveTo(px + CELL_PX * 0.35, py + 4);
          ctx.quadraticCurveTo(px + CELL_PX * 0.62, py + CELL_PX * 0.5, px + CELL_PX * 0.35, py + CELL_PX - 4);
        } else {
          ctx.moveTo(px + 4, py + CELL_PX * 0.38);
          ctx.quadraticCurveTo(px + CELL_PX * 0.5, py + CELL_PX * 0.64, px + CELL_PX - 4, py + CELL_PX * 0.38);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      const bx = (hz.vertical ? hz.pos : hz.bridgePos) * CELL_PX;
      const by = (hz.vertical ? hz.bridgePos : hz.pos) * CELL_PX;
      roundRectPath(ctx, bx + 2, by + 2, CELL_PX - 4, CELL_PX - 4, 3);
      ctx.fillStyle = pal.isCartography ? "#e7d8b9" : (pal.isBlueprint ? "#1e4b7a" : "#8c6b48");
      ctx.fill();
      if (woodPat && !pal.isBlueprint) {
        ctx.save();
        roundRectPath(ctx, bx + 2, by + 2, CELL_PX - 4, CELL_PX - 4, 3);
        ctx.clip();
        ctx.globalCompositeOperation = "multiply";
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = woodPat;
        ctx.fillRect(bx + 2, by + 2, CELL_PX - 4, CELL_PX - 4);
        ctx.restore();
      }
      ctx.strokeStyle = pal.isCartography ? "#2c2219" : (pal.isBlueprint ? "#bae6fd" : "#2e1f12");
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.strokeStyle = pal.isCartography ? "rgba(44,34,25,0.45)" : "rgba(0,0,0,0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 1; i <= 3; i++) {
        const d = (CELL_PX - 4) * (i / 4);
        if (hz.vertical) { ctx.moveTo(bx + 2 + d, by + 3); ctx.lineTo(bx + 2 + d, by + CELL_PX - 3); }
        else { ctx.moveTo(bx + 3, by + 2 + d); ctx.lineTo(bx + CELL_PX - 3, by + 2 + d); }
      }
      ctx.stroke();
      ctx.restore();
    });
  }

  function drawSingleProp(ctx, pr, pal) {
    const cx = (pr.gx + 0.5) * CELL_PX;
    const cy = (pr.gy + 0.5) * CELL_PX;
    const ink = pal.isCartography ? "#241c14" : (pal.isBlueprint ? "#bae6fd" : "#1c150f");
    const wood = pal.isCartography ? "#d6c39c" : (pal.isBlueprint ? "#1e4d7a" : "#7c4a26");
    const stone = pal.isCartography ? "#d5ccb8" : (pal.isBlueprint ? "#1d456f" : "#6b7280");
    const gold = pal.isCartography ? "#9a6c20" : (pal.isBlueprint ? "#38bdf8" : "#eab308");
    const s = pr.shape || "pillar";

    ctx.save();
    ctx.translate(cx, cy);

    if (pal.isBattlemap && s !== "dais" && s !== "rune" && s !== "rail") {
      ctx.fillStyle = "rgba(0,0,0,0.30)";
      ctx.beginPath();
      ctx.arc(2.5, 3, 10, 0, Math.PI * 2);
      ctx.fill();
    }

    if (s === "pillar") {
      ctx.fillStyle = stone;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
      ctx.stroke();
    } else if (s === "altar") {
      roundRectPath(ctx, -12, -7.5, 24, 15, 2.5);
      ctx.fillStyle = stone; ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.strokeStyle = gold; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.moveTo(0, -4.5); ctx.lineTo(0, 4.5); ctx.stroke();
    } else if (s === "sarcophagus") {
      ctx.fillStyle = stone; ctx.strokeStyle = ink; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-12, -5.5); ctx.lineTo(-8, -8); ctx.lineTo(8, -8); ctx.lineTo(12, -5.5);
      ctx.lineTo(12, 5.5); ctx.lineTo(8, 8); ctx.lineTo(-8, 8); ctx.lineTo(-12, 5.5);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.stroke();
    } else if (s === "statue") {
      ctx.fillStyle = stone; ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
      ctx.fillRect(-9, -9, 18, 18); ctx.strokeRect(-9, -9, 18, 18);
      ctx.fillStyle = gold;
      ctx.beginPath(); ctx.arc(0, 0, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (s === "brazier") {
      ctx.fillStyle = "#374151"; ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.isBlueprint ? "#38bdf8" : "#f97316";
      ctx.beginPath(); ctx.arc(0, 0, 4.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.arc(0, 0, 2.3, 0, Math.PI * 2); ctx.fill();
    } else if (s === "rune") {
      ctx.strokeStyle = pal.isCartography ? "#6d28d9" : (pal.isBlueprint ? "#7dd3fc" : "#c084fc");
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const x = Math.cos(a) * 11;
        const y = Math.sin(a) * 11;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.stroke();
    } else if (s === "bookshelf") {
      roundRectPath(ctx, -13, -5, 26, 10, 2);
      ctx.fillStyle = wood; ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.strokeStyle = pal.isCartography ? ink : "#fef3c7";
      ctx.lineWidth = 1;
      ctx.beginPath();
      [-8, -4, 0, 4, 8].forEach((bx) => { ctx.moveTo(bx, -4); ctx.lineTo(bx, 4); });
      ctx.stroke();
    } else if (s === "table") {
      roundRectPath(ctx, -11.5, -7, 23, 14, 2.5);
      ctx.fillStyle = wood; ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();
    } else if (s === "chest") {
      roundRectPath(ctx, -9, -6.5, 18, 13, 2);
      ctx.fillStyle = wood; ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = gold;
      ctx.fillRect(-9, -1.5, 18, 3);
      ctx.fillRect(-2.2, -3, 4.4, 6);
    } else if (s === "bars") {
      ctx.strokeStyle = ink; ctx.lineWidth = 2;
      ctx.beginPath();
      [-10, -5, 0, 5, 10].forEach((bx) => { ctx.moveTo(bx, -11); ctx.lineTo(bx, 11); });
      ctx.moveTo(-12, 0); ctx.lineTo(12, 0);
      ctx.stroke();
    } else if (s === "crate") {
      ctx.fillStyle = wood; ctx.strokeStyle = ink; ctx.lineWidth = 1.4;
      ctx.fillRect(-9.5, -8.5, 11, 11); ctx.strokeRect(-9.5, -8.5, 11, 11);
      ctx.beginPath(); ctx.moveTo(-9.5, -8.5); ctx.lineTo(1.5, 2.5); ctx.stroke();
      ctx.beginPath(); ctx.arc(6.5, 4.5, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (s === "rock") {
      ctx.fillStyle = stone; ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-10, 4); ctx.lineTo(-7, -8); ctx.lineTo(4, -10);
      ctx.lineTo(11, -1); ctx.lineTo(6, 9); ctx.lineTo(-5, 9);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (s === "fungus") {
      const capCol = pal.isCartography ? "#7c9c70" : (pal.isBlueprint ? "#38bdf8" : "#22d37a");
      ctx.fillStyle = capCol; ctx.strokeStyle = ink; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(-4, -2, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(5.5, 4, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (s === "rail") {
      ctx.strokeStyle = ink; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-15, -5); ctx.lineTo(15, -5); ctx.moveTo(-15, 5); ctx.lineTo(15, 5); ctx.stroke();
      ctx.strokeStyle = wood; ctx.lineWidth = 2;
      ctx.beginPath();
      [-10, -3, 4, 11].forEach((rx) => { ctx.moveTo(rx, -7); ctx.lineTo(rx, 7); });
      ctx.stroke();
    } else if (s === "well") {
      ctx.fillStyle = stone; ctx.strokeStyle = ink; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.liquid;
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
    } else if (s === "dais") {
      ctx.fillStyle = pal.isCartography ? "rgba(143,29,36,0.16)" : (pal.isBlueprint ? "rgba(56,189,248,0.22)" : "rgba(143,29,36,0.52)");
      ctx.strokeStyle = gold; ctx.lineWidth = 1.3;
      ctx.fillRect(-13, -10, 26, 20); ctx.strokeRect(-13, -10, 26, 20);
    } else if (s === "roots") {
      ctx.strokeStyle = pal.isCartography ? "#4a3f28" : (pal.isBlueprint ? "#7dd3fc" : "#3f6212");
      ctx.lineWidth = 2.2; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-12, -9); ctx.quadraticCurveTo(-2, 0, 12, 10);
      ctx.moveTo(10, -10); ctx.quadraticCurveTo(0, 2, -10, 9);
      ctx.stroke();
    } else if (s === "pod") {
      ctx.fillStyle = pal.isCartography ? "#a78bfa" : (pal.isBlueprint ? "#38bdf8" : "#c026d3");
      ctx.strokeStyle = ink; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -10.5); ctx.lineTo(8, 0); ctx.lineTo(0, 10.5); ctx.lineTo(-8, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (s === "throne") {
      roundRectPath(ctx, -11, -11, 22, 22, 3);
      ctx.fillStyle = pal.isCartography ? "#e5d3a8" : (pal.isBlueprint ? "#1e3a8a" : "#7f1d1d");
      ctx.fill(); ctx.strokeStyle = gold; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = gold;
      ctx.fillRect(-6, -7, 12, 4);
    }

    ctx.restore();
  }

  function drawRoomProps(ctx, fl, pal, opts) {
    if (opts.showProps === false) return;
    const playerMode = Boolean(opts.playerMode);
    (fl.rooms || []).forEach((rm) => {
      if (!rm || (playerMode && !rm.revealed)) return;
      (rm.props || []).forEach((pr) => drawSingleProp(ctx, pr, pal));
    });
  }

  /* --------------------------------------------------------------------------
     5. ILUMINAÇÃO DINÂMICA RADIAL (MODO BATTLEMAP ILUMINADO)
     -------------------------------------------------------------------------- */
  function drawBattlemapLighting(ctx, fl, pal, opts) {
    if (!pal.isBattlemap) return;
    const playerMode = Boolean(opts.playerMode);
    const lights = [];

    (fl.rooms || []).forEach((rm) => {
      if (!rm || (playerMode && !rm.revealed)) return;
      (rm.props || []).forEach((pr) => {
        if (!pr || !pr.isLight) return;
        let col = "rgba(251, 146, 60, 0.34)";
        let rad = CELL_PX * 3.1;
        if (pr.shape === "rune") { col = "rgba(168, 85, 247, 0.32)"; rad = CELL_PX * 2.7; }
        else if (pr.shape === "fungus") { col = "rgba(52, 211, 153, 0.28)"; rad = CELL_PX * 2.5; }
        else if (pr.shape === "pod") { col = "rgba(217, 70, 239, 0.30)"; rad = CELL_PX * 2.6; }
        lights.push({ x: (pr.gx + 0.5) * CELL_PX, y: (pr.gy + 0.5) * CELL_PX, r: rad, color: col });
      });

      if (rm.hazard && (rm.hazard.kind === "lava" || rm.hazard.kind === "arcane")) {
        const hx = (rm.cx + 0.5) * CELL_PX;
        const hy = (rm.cy + 0.5) * CELL_PX;
        lights.push({
          x: hx,
          y: hy,
          r: Math.max(rm.w, rm.h) * CELL_PX * 0.65,
          color: rm.hazard.kind === "lava" ? "rgba(249, 115, 22, 0.30)" : "rgba(168, 85, 247, 0.26)"
        });
      }
    });

    if (fl.partyPos) {
      lights.push({
        x: (fl.partyPos.gx + 0.5) * CELL_PX,
        y: (fl.partyPos.gy + 0.5) * CELL_PX,
        r: CELL_PX * 4.4,
        color: "rgba(254, 215, 102, 0.34)"
      });
    }

    if (!lights.length) return;

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    lights.forEach((L) => {
      const g = ctx.createRadialGradient(L.x, L.y, 4, L.x, L.y, L.r);
      g.addColorStop(0, L.color);
      g.addColorStop(0.55, L.color.replace(/[\d.]+\)$/, "0.10)"));
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(L.x, L.y, L.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     6. PORTAS (7 TIPOS), TRANSIÇÕES DE ANDAR, NÚMEROS & ÍCONES TÁTICOS
     -------------------------------------------------------------------------- */
  function isDoorVisibleInMode(dr, fl, playerMode, showSecrets) {
    if (!dr) return false;
    if (dr.kind === "secret") {
      if (playerMode && !dr.discovered) return false;
      if (!playerMode && showSecrets === false) return false;
    }
    if (playerMode) {
      const rooms = Array.isArray(fl.rooms) ? fl.rooms : [];
      const rA = rooms.find((r) => r && r.id === dr.roomA);
      const rB = rooms.find((r) => r && r.id === dr.roomB);
      if (!(rA && rA.revealed) && !(rB && rB.revealed)) return false;
    }
    return true;
  }

  function drawDoors(ctx, fl, pal, opts) {
    const temas = getTemas();
    const playerMode = Boolean(opts.playerMode);
    const showSecrets = opts.showSecrets !== false;
    const doors = Array.isArray(fl.doors) ? fl.doors : [];

    ctx.save();
    doors.forEach((dr) => {
      if (!isDoorVisibleInMode(dr, fl, playerMode, showSecrets)) return;
      const dMeta = (temas && temas.DOOR_TYPES && temas.DOOR_TYPES[dr.kind]) || { color: "#92400e", short: "" };
      const cx = (dr.x + 0.5) * CELL_PX;
      const cy = (dr.y + 0.5) * CELL_PX;
      const horiz = dr.orient === "h";

      ctx.save();
      ctx.translate(cx, cy);

      if (dr.kind === "secret") {
        const strokeCol = dr.discovered ? "#10b981" : "#a855f7";
        ctx.fillStyle = pal.isCartography ? "rgba(126, 34, 206, 0.14)" : "rgba(126, 34, 206, 0.28)";
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.isCartography ? "#581c87" : "#f3e8ff";
        ctx.font = "800 11px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("S", 0, 0.5);
        ctx.restore();
        return;
      }

      const w = horiz ? CELL_PX * 0.78 : 9;
      const h = horiz ? 9 : CELL_PX * 0.78;
      const fillCol = dr.opened
        ? "#10b981"
        : (pal.isBlueprint ? "#38bdf8" : (dMeta.color || "#92400e"));

      roundRectPath(ctx, -w / 2, -h / 2, w, h, 2.5);
      ctx.fillStyle = fillCol;
      ctx.fill();
      ctx.strokeStyle = pal.isCartography ? "#1f160d" : (pal.isBlueprint ? "#e0f2fe" : "#120c08");
      ctx.lineWidth = 1.6;
      ctx.stroke();

      if (dr.kind === "portcullis") {
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        if (horiz) {
          [-8, -3, 2, 7].forEach((ox) => { ctx.moveTo(ox, -4); ctx.lineTo(ox, 4); });
        } else {
          [-8, -3, 2, 7].forEach((oy) => { ctx.moveTo(-4, oy); ctx.lineTo(4, oy); });
        }
        ctx.stroke();
      } else if (dr.kind === "blocked") {
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-6, -6); ctx.lineTo(6, 6);
        ctx.moveTo(6, -6); ctx.lineTo(-6, 6);
        ctx.stroke();
      }

      if (!playerMode && dMeta.short && dr.kind !== "blocked") {
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = dr.opened ? "#34d399" : "#fde047";
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.fillStyle = "#fef9c3";
        ctx.font = "800 8.5px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(dr.opened ? "✓" : dMeta.short, 0, 0.5);
      }

      ctx.restore();
    });
    ctx.restore();
  }

  function getRoomTransitionPos(rm, which) {
    if (!rm) return null;
    const tx = which === "up"
      ? (rm.x + 0.85) * CELL_PX
      : (rm.x + rm.w - 0.85) * CELL_PX;
    const ty = which === "up"
      ? (rm.y + 0.85) * CELL_PX
      : (rm.y + rm.h - 0.85) * CELL_PX;
    return { x: tx, y: ty };
  }

  function drawRoomOverlaysAndBadges(ctx, fl, pal, opts) {
    const playerMode = Boolean(opts.playerMode);
    const showNumbers = opts.showNumbers !== false;
    const showIcons = opts.showIcons !== false;
    const selectedRoomId = Number(opts.selectedRoomId) || 0;
    const rooms = Array.isArray(fl.rooms) ? fl.rooms : [];

    ctx.save();
    rooms.forEach((rm) => {
      if (!rm) return;
      if (playerMode && !rm.revealed) return;

      const cx = (rm.cx + 0.5) * CELL_PX;
      const cy = (rm.cy + 0.5) * CELL_PX;

      if (!playerMode && rm.id === selectedRoomId) {
        ctx.save();
        ctx.fillStyle = pal.isBlueprint ? "rgba(56, 189, 248, 0.16)" : "rgba(250, 204, 21, 0.16)";
        (rm.cells || []).forEach(([gx, gy]) => {
          ctx.fillRect(gx * CELL_PX, gy * CELL_PX, CELL_PX, CELL_PX);
        });
        ctx.strokeStyle = pal.isBlueprint ? "#7dd3fc" : "#facc15";
        ctx.lineWidth = 2.4;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(rm.x * CELL_PX + 2, rm.y * CELL_PX + 2, rm.w * CELL_PX - 4, rm.h * CELL_PX - 4);
        ctx.setLineDash([]);
        ctx.restore();
      }

      ["up", "down"].forEach((dir) => {
        const tr = dir === "up" ? rm.transitionUp : rm.transitionDown;
        if (!tr) return;
        const pos = getRoomTransitionPos(rm, dir);
        if (!pos) return;

        ctx.save();
        ctx.translate(pos.x, pos.y);
        roundRectPath(ctx, -15, -13, 30, 26, 6);
        ctx.fillStyle = pal.isCartography ? "#f4ead3" : (pal.isBlueprint ? "#0c2d57" : "rgba(15, 23, 42, 0.9)");
        ctx.fill();
        ctx.strokeStyle = dir === "up" ? "#38bdf8" : "#f59e0b";
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.strokeStyle = dir === "up" ? "rgba(56,189,248,0.4)" : "rgba(245,158,11,0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let s = -8; s <= 8; s += 4) { ctx.moveTo(-10, s); ctx.lineTo(10, s); }
        ctx.stroke();

        ctx.fillStyle = pal.isCartography ? "#1f160d" : "#f8fafc";
        ctx.font = "800 9.5px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tr.dirLabel || (dir === "up" ? "⬆" : "⬇"), 0, 0.5);
        ctx.restore();
      });

      if (showNumbers) {
        const badgeR = rm.isBossRoom ? 14 : 11.5;
        ctx.save();
        ctx.translate(cx, cy - (showIcons && !playerMode ? 6 : 0));

        ctx.beginPath();
        ctx.arc(0, 0, badgeR, 0, Math.PI * 2);
        if (rm.isBossRoom) {
          ctx.fillStyle = pal.isCartography ? "#8f1d24" : "#991b1b";
        } else if (rm.isEntrance || rm.isArrival) {
          ctx.fillStyle = pal.isCartography ? "#166534" : "#15803d";
        } else {
          ctx.fillStyle = pal.isCartography ? "#faf3e3" : (pal.isBlueprint ? "#0c2444" : "rgba(15, 23, 42, 0.88)");
        }
        ctx.fill();

        ctx.strokeStyle = rm.id === selectedRoomId && !playerMode
          ? "#fde047"
          : (pal.isCartography ? "#2b2116" : (pal.isBlueprint ? "#7dd3fc" : "rgba(255,255,255,0.45)"));
        ctx.lineWidth = rm.id === selectedRoomId && !playerMode ? 2.4 : 1.5;
        ctx.stroke();

        ctx.fillStyle = (rm.isBossRoom || rm.isEntrance || rm.isArrival)
          ? "#fffbeb"
          : (pal.isCartography ? "#1f160d" : "#f8fafc");
        ctx.font = `800 ${rm.isBossRoom ? 11.5 : 10.5}px system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(rm.num), 0, 0.5);
        ctx.restore();
      }

      if (!playerMode && showIcons) {
        const icons = [];
        if (rm.encounter) icons.push("⚔️");
        if (rm.trap) icons.push(rm.trap.isComplex ? "⏱️" : "🪤");
        if (rm.puzzle) icons.push(rm.puzzle.solved ? "✅" : "🧩");
        if (rm.treasure) icons.push("💰");

        if (icons.length) {
          const txt = icons.join(" ");
          ctx.save();
          ctx.font = "700 11px system-ui, sans-serif";
          const tw = Math.max(24, ctx.measureText(txt).width + 10);
          roundRectPath(ctx, cx - tw / 2, cy + 9, tw, 17, 5);
          ctx.fillStyle = pal.isCartography ? "rgba(250, 243, 227, 0.92)" : "rgba(10, 14, 24, 0.86)";
          ctx.fill();
          ctx.strokeStyle = pal.isCartography ? "rgba(43, 33, 22, 0.45)" : "rgba(255, 255, 255, 0.22)";
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = pal.textMain;
          ctx.fillText(txt, cx, cy + 17.8);
          ctx.restore();
        }
      }
    });
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     7. FOG-OF-WAR, PINO DO GRUPO, PINOS DO MESTRE, RÉGUA & LEGENDA
     -------------------------------------------------------------------------- */
  function drawFogOfWar(ctx, fl, pal, opts) {
    const playerMode = Boolean(opts.playerMode);
    if (playerMode) {
      const rooms = Array.isArray(fl.rooms) ? fl.rooms : [];
      const roomById = new Map(rooms.map((r) => [r.id, r]));
      ctx.save();
      (fl.doors || []).forEach((dr) => {
        if (!dr || (dr.kind === "secret" && !dr.discovered)) return;
        const rA = roomById.get(dr.roomA);
        const rB = roomById.get(dr.roomB);
        const oneHidden = Boolean(rA && rB && (Boolean(rA.revealed) !== Boolean(rB.revealed)));
        if (!oneHidden) return;
        const px = (dr.x + 0.5) * CELL_PX;
        const py = (dr.y + 0.5) * CELL_PX;
        const g = ctx.createRadialGradient(px, py, 4, px, py, CELL_PX * 1.1);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(1, pal.isCartography ? "rgba(231,222,200,0.45)" : "rgba(6,8,14,0.55)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, CELL_PX * 1.1, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
      return;
    }

    ctx.save();
    (fl.rooms || []).forEach((rm) => {
      if (!rm || rm.revealed) return;

      ctx.fillStyle = pal.fogGm;
      (rm.cells || []).forEach(([gx, gy]) => {
        ctx.fillRect(gx * CELL_PX, gy * CELL_PX, CELL_PX, CELL_PX);
      });

      const fx = (rm.x + 0.45) * CELL_PX;
      const fy = (rm.y + 0.45) * CELL_PX;
      ctx.fillStyle = pal.isCartography ? "rgba(31,22,13,0.72)" : "rgba(226,232,240,0.82)";
      ctx.font = "700 10px system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("🌫️", fx, fy);
    });
    ctx.restore();
  }

  function drawPartyAndGmPins(ctx, fl, pal, opts) {
    const playerMode = Boolean(opts.playerMode);

    if (fl.partyPos) {
      const px = (fl.partyPos.gx + 0.5) * CELL_PX;
      const py = (fl.partyPos.gy + 0.5) * CELL_PX;

      ctx.save();
      ctx.translate(px, py);

      const halo = ctx.createRadialGradient(0, 0, 5, 0, 0, 22);
      halo.addColorStop(0, "rgba(250, 204, 21, 0.55)");
      halo.addColorStop(1, "rgba(250, 204, 21, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
      ctx.fillStyle = "#ca8a04";
      ctx.fill();
      ctx.strokeStyle = "#fef9c3";
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.fillStyle = "#1c1304";
      ctx.font = "800 12px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🧭", 0, 0.8);
      ctx.restore();
    }

    const pins = Array.isArray(fl.gmPins) ? fl.gmPins : [];
    pins.forEach((pin) => {
      if (!pin) return;
      if (playerMode && !pin.visibleToPlayers) return;
      const px = (pin.gx + 0.5) * CELL_PX;
      const py = (pin.gy + 0.5) * CELL_PX;

      ctx.save();
      ctx.translate(px, py);
      ctx.beginPath();
      ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
      ctx.fillStyle = pin.visibleToPlayers ? "#0f766e" : "#7e22ce";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.font = "700 11.5px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(pin.icon || "📌", 0, 0.6);
      ctx.restore();
    });
  }

  function drawLiveRuler(ctx, ruler) {
    if (!ruler || ruler.x1 == null || ruler.x2 == null) return;
    const dxC = (ruler.x2 - ruler.x1) / CELL_PX;
    const dyC = (ruler.y2 - ruler.y1) / CELL_PX;
    const distC = Math.hypot(dxC, dyC);
    const distM = (distC * 1.5).toFixed(1).replace(".0", "");
    const mx = (ruler.x1 + ruler.x2) / 2;
    const my = (ruler.y1 + ruler.y2) / 2;

    ctx.save();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(ruler.x1, ruler.y1);
    ctx.lineTo(ruler.x2, ruler.y2);
    ctx.stroke();
    ctx.setLineDash([]);

    [[ruler.x1, ruler.y1], [ruler.x2, ruler.y2]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#facc15";
      ctx.fill();
      ctx.strokeStyle = "#1c1304";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    });

    const label = `${distM} m (${distC.toFixed(1)} q.)`;
    ctx.font = "800 12px system-ui, sans-serif";
    const lw = Math.max(96, ctx.measureText(label).width + 18);
    roundRectPath(ctx, mx - lw / 2, my - 26, lw, 22, 6);
    ctx.fillStyle = "rgba(15, 23, 42, 0.94)";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, mx, my - 15);
    ctx.restore();
  }

  function drawMapLegendAndCompass(ctx, dng, fl, pal, opts) {
    if (opts.showLegend === false) return;
    const W = fl.gridW * CELL_PX;
    const H = fl.gridH * CELL_PX;
    const playerMode = Boolean(opts.playerMode);

    ctx.save();

    const title = `${dng.name || "Masmorra"} — ${fl.label || "Andar 1"}`;
    const sub = playerMode
      ? `Mapa dos Jogadores • 1 q. = 1,5 m • ${dng.typeLabel || ""}`
      : `Mapa do Mestre • Seed ${dng.seed || "—"} • 1 q. = 1,5 m`;

    ctx.font = "800 14px Georgia, serif";
    const tw1 = ctx.measureText(title).width;
    ctx.font = "700 10.5px system-ui, sans-serif";
    const tw2 = ctx.measureText(sub).width;
    const boxW = Math.min(W - 110, Math.max(tw1, tw2) + 28);

    roundRectPath(ctx, 14, 14, boxW, 48, 8);
    ctx.fillStyle = pal.isCartography ? "rgba(250, 243, 227, 0.92)" : (pal.isBlueprint ? "rgba(8, 26, 52, 0.92)" : "rgba(12, 14, 22, 0.88)");
    ctx.fill();
    ctx.strokeStyle = pal.isCartography ? "#4a3b2a" : (pal.isBlueprint ? "#7dd3fc" : "rgba(212, 164, 67, 0.65)");
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = pal.isCartography ? "#1f160d" : "#fef3c7";
    ctx.font = "800 13.5px Georgia, serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(title, 26, 22);

    ctx.fillStyle = pal.isCartography ? "#5a4938" : "#cbd5e1";
    ctx.font = "700 10.5px system-ui, sans-serif";
    ctx.fillText(sub, 26, 42);

    const cx = W - 44;
    const cy = 44;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fillStyle = pal.isCartography ? "rgba(250, 243, 227, 0.92)" : "rgba(12, 16, 28, 0.86)";
    ctx.fill();
    ctx.strokeStyle = pal.isCartography ? "#3b2e20" : (pal.isBlueprint ? "#7dd3fc" : "#d4a64a");
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -17); ctx.lineTo(5, 0); ctx.lineTo(0, -4); ctx.closePath();
    ctx.fillStyle = pal.isCartography ? "#8f1d24" : "#facc15";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, -17); ctx.lineTo(-5, 0); ctx.lineTo(0, -4); ctx.closePath();
    ctx.fillStyle = pal.isCartography ? "#2b2116" : "#94a3b8";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, 17); ctx.lineTo(4, 2); ctx.lineTo(-4, 2); ctx.closePath();
    ctx.fillStyle = pal.isCartography ? "#786552" : "#475569";
    ctx.fill();

    ctx.fillStyle = pal.isCartography ? "#1f160d" : "#fef08a";
    ctx.font = "800 9.5px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("N", 0, -29 + 11);
    ctx.restore();

    const scaleCells = 4;
    const barW = scaleCells * CELL_PX;
    const sx = 18;
    const sy = H - 30;
    roundRectPath(ctx, sx - 6, sy - 16, barW + 12, 32, 6);
    ctx.fillStyle = pal.isCartography ? "rgba(250, 243, 227, 0.9)" : "rgba(12, 16, 28, 0.84)";
    ctx.fill();
    ctx.strokeStyle = pal.isCartography ? "#4a3b2a" : "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1;
    ctx.stroke();

    for (let i = 0; i < scaleCells; i++) {
      ctx.fillStyle = i % 2 === 0
        ? (pal.isCartography ? "#2b2116" : "#facc15")
        : (pal.isCartography ? "#fbf7ee" : "#1e293b");
      ctx.fillRect(sx + i * CELL_PX, sy, CELL_PX, 7);
    }
    ctx.strokeStyle = pal.isCartography ? "#2b2116" : "#94a3b8";
    ctx.lineWidth = 1;
    ctx.strokeRect(sx, sy, barW, 7);

    ctx.fillStyle = pal.isCartography ? "#1f160d" : "#e2e8f0";
    ctx.font = "700 9.5px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText("0 m", sx, sy - 2);
    ctx.textAlign = "center";
    ctx.fillText("3 m", sx + barW / 2, sy - 2);
    ctx.textAlign = "right";
    ctx.fillText("6 m (4 q.)", sx + barW, sy - 2);

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     8. ORQUESTRADOR DE RENDERIZAÇÃO DO ANDAR & HIT-TEST PRECISO
     -------------------------------------------------------------------------- */
  function renderFloorToContext(ctx, vpApi, dng, floorIdx, rawOpts) {
    const fl = dng && dng.floors && dng.floors[floorIdx];
    if (!ctx || !vpApi || !fl) return;

    const opts = Object.assign({
      visualStyle: (dng && dng.visualStyle) || "tatico",
      playerMode: false,
      showGrid: true,
      showNumbers: true,
      showSecrets: true,
      showIcons: true,
      showProps: true,
      showLegend: true,
      selectedRoomId: 0,
      ruler: null
    }, rawOpts || {});

    const pal = resolveStylePalette(dng, opts.visualStyle);
    const seedNum = hashSeedStr(`${dng.seed || "LA"}-${floorIdx}`);
    const spatial = buildFloorSpatialIndex(fl, opts);

    drawMapBackdrop(ctx, vpApi, fl, pal, seedNum);
    drawWallSurroundAndHatching(ctx, spatial, pal, seedNum);
    drawFloorsAndGrid(ctx, spatial, pal, opts, seedNum);
    drawRoomHazards(ctx, fl, pal, opts);
    drawWallPerimeterOutlines(ctx, spatial, pal);
    drawRoomProps(ctx, fl, pal, opts);
    drawBattlemapLighting(ctx, fl, pal, opts);
    drawDoors(ctx, fl, pal, opts);
    drawFogOfWar(ctx, fl, pal, opts);
    drawRoomOverlaysAndBadges(ctx, fl, pal, opts);
    drawPartyAndGmPins(ctx, fl, pal, opts);
    if (!vpApi.isExport) drawLiveRuler(ctx, opts.ruler);
    drawMapLegendAndCompass(ctx, dng, fl, pal, opts);
  }

  function hitTestFloor(fl, wx, wy, opts) {
    if (!fl) return null;
    const playerMode = Boolean(opts && opts.playerMode);
    const showSecrets = !(opts && opts.showSecrets === false);
    const gx = Math.floor(wx / CELL_PX);
    const gy = Math.floor(wy / CELL_PX);

    const rooms = Array.isArray(fl.rooms) ? fl.rooms : [];
    for (let i = 0; i < rooms.length; i++) {
      const rm = rooms[i];
      if (!rm || (playerMode && !rm.revealed)) continue;
      if (rm.transitionUp) {
        const p = getRoomTransitionPos(rm, "up");
        if (p && Math.hypot(wx - p.x, wy - p.y) <= 18) {
          return { kind: "transition", transition: rm.transitionUp, room: rm, gx, gy };
        }
      }
      if (rm.transitionDown) {
        const p = getRoomTransitionPos(rm, "down");
        if (p && Math.hypot(wx - p.x, wy - p.y) <= 18) {
          return { kind: "transition", transition: rm.transitionDown, room: rm, gx, gy };
        }
      }
    }

    const pins = Array.isArray(fl.gmPins) ? fl.gmPins : [];
    for (let i = pins.length - 1; i >= 0; i--) {
      const pin = pins[i];
      if (!pin || (playerMode && !pin.visibleToPlayers)) continue;
      const px = (pin.gx + 0.5) * CELL_PX;
      const py = (pin.gy + 0.5) * CELL_PX;
      if (Math.hypot(wx - px, wy - py) <= 16) {
        return { kind: "pin", pin, gx, gy };
      }
    }

    const doors = Array.isArray(fl.doors) ? fl.doors : [];
    for (let i = 0; i < doors.length; i++) {
      const dr = doors[i];
      if (!isDoorVisibleInMode(dr, fl, playerMode, showSecrets)) continue;
      const dx = (dr.x + 0.5) * CELL_PX;
      const dy = (dr.y + 0.5) * CELL_PX;
      if (Math.hypot(wx - dx, wy - dy) <= 17) {
        return { kind: "door", door: dr, gx, gy };
      }
    }

    for (let i = 0; i < rooms.length; i++) {
      const rm = rooms[i];
      if (!rm || (playerMode && !rm.revealed)) continue;
      const hitCell = (rm.cells || []).some(([cx, cy]) => cx === gx && cy === gy);
      if (hitCell) return { kind: "room", room: rm, gx, gy };
    }

    if (gx >= 0 && gy >= 0 && gx < fl.gridW && gy < fl.gridH) {
      return { kind: "cell", gx, gy };
    }
    return null;
  }

  /* --------------------------------------------------------------------------
     9. VIEWPORT INTERATIVO MULTI-TOQUE SOBRE `LIVRO_ALMA_CANVAS_VIEWPORT`
     -------------------------------------------------------------------------- */
  const activeCleanupByHost = new WeakMap();

  function mountFloorViewport(hostEl, dng, floorIdx, callbacks, rawOpts) {
    const vpFactory = getViewportApi();
    const fl = dng && dng.floors && dng.floors[floorIdx];
    if (!hostEl || !fl || !vpFactory) return null;

    const prev = activeCleanupByHost.get(hostEl);
    if (typeof prev === "function") {
      try { prev(); } catch (_) {}
      activeCleanupByHost.delete(hostEl);
    }

    const cb = callbacks || {};
    const stateOpts = Object.assign({
      visualStyle: (dng && dng.visualStyle) || "tatico",
      playerMode: false,
      tool: "select",
      showGrid: true,
      showNumbers: true,
      showSecrets: true,
      showIcons: true,
      showProps: true,
      showLegend: true,
      selectedRoomId: 0,
      ruler: null,
      heightPx: 520,
      initialCam: null,
      autoFit: true
    }, rawOpts || {});

    const worldBounds = {
      minX: 0,
      minY: 0,
      maxX: fl.gridW * CELL_PX,
      maxY: fl.gridH * CELL_PX
    };

    let destroyed = false;

    const vp = vpFactory.create(hostEl, {
      minScale: 0.24,
      maxScale: 4.0,
      heightPx: stateOpts.heightPx,
      initialCam: stateOpts.initialCam,
      worldBounds,
      autoFit: stateOpts.autoFit !== false && !stateOpts.initialCam,
      showDock: true,
      inertia: stateOpts.tool !== "ruler",
      onCameraChange: (cam) => {
        if (typeof cb.onCameraChange === "function") cb.onCameraChange(cam);
      },
      onRender: (ctx, vpApi) => {
        renderFloorToContext(ctx, vpApi, dng, floorIdx, stateOpts);
      },
      onHover: ({ wx, wy }) => {
        if (stateOpts.tool === "ruler" || stateOpts.tool === "pin" || stateOpts.tool === "party") {
          vp.setCursorPointer(true);
          return;
        }
        const hit = hitTestFloor(fl, wx, wy, stateOpts);
        vp.setCursorPointer(Boolean(hit && hit.kind !== "cell"));
      },
      onTap: ({ wx, wy, originalEvent }) => {
        if (stateOpts.tool === "ruler") return;
        const gx = Math.max(0, Math.min(fl.gridW - 1, Math.floor(wx / CELL_PX)));
        const gy = Math.max(0, Math.min(fl.gridH - 1, Math.floor(wy / CELL_PX)));

        if (stateOpts.tool === "pin") {
          const hit = hitTestFloor(fl, wx, wy, stateOpts);
          if (hit && hit.kind === "pin" && cb.onPinClick) {
            cb.onPinClick(hit.pin.id, Boolean(originalEvent && originalEvent.shiftKey));
            return;
          }
          if (cb.onPlacePin) cb.onPlacePin(gx, gy);
          return;
        }

        if (stateOpts.tool === "party") {
          const hit = hitTestFloor(fl, wx, wy, stateOpts);
          if (hit && hit.kind === "transition" && cb.onTransitionClick) {
            cb.onTransitionClick(hit.transition.targetFloorIdx, hit.transition.targetRoomId);
            return;
          }
          if (cb.onMovePartyCell) cb.onMovePartyCell(gx, gy);
          return;
        }

        const hit = hitTestFloor(fl, wx, wy, stateOpts);
        if (!hit) return;

        if (hit.kind === "transition" && cb.onTransitionClick) {
          cb.onTransitionClick(hit.transition.targetFloorIdx, hit.transition.targetRoomId);
        } else if (hit.kind === "pin" && cb.onPinClick) {
          cb.onPinClick(hit.pin.id, Boolean(originalEvent && originalEvent.shiftKey));
        } else if (hit.kind === "door" && cb.onDoorClick) {
          cb.onDoorClick(hit.door.id);
        } else if (hit.kind === "room" && cb.onRoomClick) {
          cb.onRoomClick(hit.room.id);
        }
      }
    });

    if (!vp) return null;

    // Atualiza o mapa automaticamente quando as texturas reais carregarem (v8.1)
    const matApi = getMaterials();
    if (matApi && typeof matApi.onReady === "function") {
      matApi.onReady(() => {
        if (!destroyed && vp && typeof vp.requestRender === "function") {
          vp.requestRender();
        }
      });
    }

    let rulerDragging = false;
    const stageEl = vp.stageEl;

    const getLocalWorld = (ev) => {
      const rect = stageEl.getBoundingClientRect();
      return vp.screenToWorld(ev.clientX - rect.left, ev.clientY - rect.top);
    };

    const onRulerDown = (ev) => {
      if (stateOpts.tool !== "ruler") return;
      if (ev.target && ev.target.closest(".cvp-zoom-dock")) return;
      ev.stopImmediatePropagation();
      ev.preventDefault();
      rulerDragging = true;
      try { stageEl.setPointerCapture(ev.pointerId); } catch (_) {}
      const w = getLocalWorld(ev);
      stateOpts.ruler = { x1: w.x, y1: w.y, x2: w.x, y2: w.y };
      if (typeof cb.onRulerChange === "function") cb.onRulerChange(stateOpts.ruler);
      vp.requestRender();
    };

    const onRulerMove = (ev) => {
      if (!rulerDragging || stateOpts.tool !== "ruler") return;
      ev.stopImmediatePropagation();
      const w = getLocalWorld(ev);
      if (stateOpts.ruler) {
        stateOpts.ruler.x2 = w.x;
        stateOpts.ruler.y2 = w.y;
        if (typeof cb.onRulerChange === "function") cb.onRulerChange(stateOpts.ruler);
        vp.requestRender();
      }
    };

    const onRulerUp = (ev) => {
      if (!rulerDragging) return;
      ev.stopImmediatePropagation();
      rulerDragging = false;
      vp.requestRender();
    };

    stageEl.addEventListener("pointerdown", onRulerDown, true);
    stageEl.addEventListener("pointermove", onRulerMove, true);
    stageEl.addEventListener("pointerup", onRulerUp, true);
    stageEl.addEventListener("pointercancel", onRulerUp, true);

    if (stateOpts.tool === "ruler") stageEl.style.cursor = "crosshair";
    else if (stateOpts.tool === "pin" || stateOpts.tool === "party") stageEl.style.cursor = "cell";

    const cleanup = () => {
      destroyed = true;
      stageEl.removeEventListener("pointerdown", onRulerDown, true);
      stageEl.removeEventListener("pointermove", onRulerMove, true);
      stageEl.removeEventListener("pointerup", onRulerUp, true);
      stageEl.removeEventListener("pointercancel", onRulerUp, true);
      vp.destroy();
    };
    activeCleanupByHost.set(hostEl, cleanup);

    return {
      viewport: vp,
      fitCenter: () => vp.fitBounds(worldBounds, { animate: true, maxScale: 1.5 }),
      zoomIn: () => vp.zoomBy(1.32, true),
      zoomOut: () => vp.zoomBy(1 / 1.32, true),
      requestRender: () => vp.requestRender(),
      updateOpts: (patch) => {
        Object.assign(stateOpts, patch || {});
        vp.requestRender();
      },
      destroy: cleanup
    };
  }

  /* --------------------------------------------------------------------------
     10. EXPORTAÇÃO PNG HiDPI (MESTRE E JOGADORES), MARKDOWN & DOSSIÊ PDF A4
     -------------------------------------------------------------------------- */
  function renderFloorToDataUrl(dng, floorIdx, rawOpts) {
    const fl = dng && dng.floors && dng.floors[floorIdx];
    if (!fl || !global.document) return "";

    const opts = Object.assign({
      visualStyle: (dng && dng.visualStyle) || "tatico",
      playerMode: false,
      showGrid: true,
      showNumbers: true,
      showSecrets: true,
      showIcons: true,
      showProps: true,
      showLegend: true,
      selectedRoomId: 0,
      scale: 2
    }, rawOpts || {});

    const worldW = fl.gridW * CELL_PX;
    const worldH = fl.gridH * CELL_PX;
    const targetScale = Math.min(2.2, Math.max(1, Number(opts.scale) || 2), 3600 / Math.max(worldW, worldH));
    const outW = Math.round(worldW * targetScale);
    const outH = Math.round(worldH * targetScale);

    const off = global.document.createElement("canvas");
    off.width = outW;
    off.height = outH;
    const ctx = off.getContext("2d");
    if (!ctx) return "";

    const exportApi = {
      dpr: 1,
      width: outW,
      height: outH,
      cam: { x: 0, y: 0, scale: targetScale },
      isExport: true,
      resetScreenTransform: (c) => (c || ctx).setTransform(1, 0, 0, 1, 0, 0),
      applyWorldTransform: (c) => (c || ctx).setTransform(targetScale, 0, 0, targetScale, 0, 0)
    };

    renderFloorToContext(ctx, exportApi, dng, floorIdx, opts);
    return off.toDataURL("image/png");
  }

  function exportFloorPng(dng, floorIdx, rawOpts, hub) {
    const fl = dng && dng.floors && dng.floors[floorIdx];
    if (!fl) return "";

    const opts = Object.assign({}, rawOpts || {});
    const isPlayer = Boolean(opts.playerMode);
    const dataUrl = renderFloorToDataUrl(dng, floorIdx, opts);
    if (!dataUrl) {
      if (hub && typeof hub.toast === "function") hub.toast("⚠️ Não foi possível gerar a imagem PNG deste andar.");
      return "";
    }

    const safeName = String(dng.name || "masmorra")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .toLowerCase();
    const safeFloor = String(fl.code || `andar-${floorIdx + 1}`).replace(/[^a-zA-Z0-9-]+/g, "");
    const suffix = isPlayer ? "jogadores" : "mestre";
    const filename = `${safeName}-${safeFloor}-${suffix}.png`;

    const a = global.document.createElement("a");
    a.href = dataUrl;
    a.download = filename;
    a.click();

    if (hub && typeof hub.playSfx === "function") hub.playSfx("coin");
    if (hub && typeof hub.toast === "function") {
      hub.toast(`🖼️ PNG HiDPI (${isPlayer ? "Jogadores" : "Mestre"}) salvo: <strong>${esc(filename)}</strong>`);
    }
    return dataUrl;
  }

  function exportAllFloorsPng(dng, rawOpts, hub) {
    if (!dng || !Array.isArray(dng.floors) || !dng.floors.length) return;
    dng.floors.forEach((fl, idx) => {
      global.setTimeout(() => {
        exportFloorPng(dng, idx, rawOpts, idx === dng.floors.length - 1 ? hub : null);
      }, idx * 360);
    });
    if (hub && typeof hub.toast === "function") {
      hub.toast(`🖼️ Exportando ${dng.floors.length} andar(es) em PNG HiDPI...`);
    }
  }

  function buildFloorSvgString(dng, floorIdx, opts) {
    const fl = dng && dng.floors && dng.floors[floorIdx];
    if (!fl) return "";
    const w = fl.gridW * CELL_PX;
    const h = fl.gridH * CELL_PX;
    const png = renderFloorToDataUrl(dng, floorIdx, Object.assign({ scale: 1.4 }, opts || {}));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><image href="${png}" width="${w}" height="${h}"/></svg>`;
  }

  function buildMarkdownDossier(dng) {
    if (!dng) return "";
    const lines = [
      `# 🗺️ ${dng.name}`,
      `**Tema:** ${dng.typeLabel || dng.typeId} | **Patamar:** ${dng.tierLabel || dng.tierNum} | **Seed:** \`${dng.seed || "—"}\` | **Andares:** ${(dng.floors || []).length}`,
      ""
    ];

    if (dng.dossier) {
      lines.push("## 📜 Dossiê de Origem & Facções");
      lines.push(`- **Construtores:** ${dng.dossier.builder}`);
      lines.push(`- **Catástrofe:** ${dng.dossier.catastrophe}`);
      if (dng.dossier.mainFaction) {
        lines.push(`- **Facção Dominante:** ${dng.dossier.mainFaction.name} — ${dng.dossier.mainFaction.goal} (${dng.dossier.mainFaction.attitude})`);
      }
      if (dng.dossier.rivalFaction) {
        lines.push(`- **Facção Rival:** ${dng.dossier.rivalFaction.name} — ${dng.dossier.rivalFaction.goal}`);
      }
      if (dng.dossier.conflictNote) lines.push(`- **Conflito:** ${dng.dossier.conflictNote}`);
      lines.push(`- **Gancho:** ${dng.dossier.hook}`);
      lines.push(`- **Segredo:** ${dng.dossier.secret}`);
      lines.push("");
    }

    if (Array.isArray(dng.wanderingTable) && dng.wanderingTable.length) {
      lines.push("## 🎲 Tabela de Encontros Errantes (1d6)");
      dng.wanderingTable.forEach((ev, i) => lines.push(`${i + 1}. ${ev.text}`));
      lines.push("");
    }

    (dng.floors || []).forEach((fl) => {
      lines.push(`---`);
      lines.push(`## ${fl.label} (${fl.code})`);
      (fl.rooms || []).forEach((rm) => {
        const dims = `${(rm.w * 1.5).toFixed(1).replace(".0", "")}×${(rm.h * 1.5).toFixed(1).replace(".0", "")} m`;
        lines.push(`### Sala #${rm.num} — ${rm.role} (${dims})`);
        if (rm.desc) lines.push(`> "${rm.desc}"`);
        const s = rm.sensory || {};
        if (s.light || s.smell || s.sound) {
          lines.push(`- **Sentidos:** Luz: ${s.light || "—"} | Cheiro: ${s.smell || "—"} | Som: ${s.sound || "—"}`);
        }
        if (s.investigation && s.investigation.text) {
          lines.push(`- **Pista (${s.investigation.skill} CD ${s.investigation.dc}):** ${s.investigation.text}`);
        }
        if (rm.hazard) lines.push(`- **Perigo Ambiental:** ${rm.hazard.label} — ${rm.hazard.tactical}`);
        if (rm.props && rm.props.length) {
          lines.push(`- **Adereços:** ${rm.props.map((p) => p.label).join(", ")}`);
        }
        if (rm.encounter) {
          const mobStr = (rm.encounter.members || []).map((m) => `${m.qty}× ${m.name} (ND ${m.cr})`).join(", ");
          lines.push(`- **Encontro:** ${rm.encounter.title} (${rm.encounter.totalXp || 0} XP)${mobStr ? ` — ${mobStr}` : ""}`);
        }
        if (rm.trap) {
          lines.push(`- **Armadilha:** ${rm.trap.name} (Detectar CD ${rm.trap.detectDC}, Desarmar CD ${rm.trap.disarmDC}, ${rm.trap.dmgExpr} ${rm.trap.dmgType}) — ${rm.trap.effect}`);
        }
        if (rm.puzzle) {
          lines.push(`- **Puzzle:** ${rm.puzzle.name} — *Solução:* ${rm.puzzle.solution}`);
        }
        if (rm.treasure) lines.push(`- **Tesouro:** ${rm.treasure.summary}`);
        if (rm.notes) lines.push(`- **Notas:** ${rm.notes}`);
        lines.push("");
      });
    });

    return lines.join("\n");
  }

  function openPrintDossier(dng, opts, hub) {
    if (!dng) return;
    const styleId = (opts && opts.visualStyle) || dng.visualStyle || "cartografia";
    const win = global.open("", "_blank");
    if (!win) {
      if (hub && typeof hub.toast === "function") hub.toast("⚠️ Permita pop-ups para abrir o Dossiê A4 de impressão.");
      return;
    }

    const floorsHtml = (dng.floors || []).map((fl, idx) => {
      const gmPng = renderFloorToDataUrl(dng, idx, { visualStyle: styleId, playerMode: false, scale: 1.6 });
      const roomsHtml = (fl.rooms || []).map((rm) => `
        <div class="room-box">
          <h4>Sala #${rm.num} — ${esc(rm.role)}</h4>
          <p class="quote">“${esc(rm.desc)}”</p>
          ${rm.encounter ? `<p><strong>⚔️ Encontro:</strong> ${esc(rm.encounter.title)} (${rm.encounter.totalXp || 0} XP)</p>` : ""}
          ${rm.trap ? `<p><strong>🪤 Armadilha:</strong> ${esc(rm.trap.name)} — Detectar CD ${rm.trap.detectDC} • ${esc(rm.trap.dmgExpr)} ${esc(rm.trap.dmgType)}. ${esc(rm.trap.effect)}</p>` : ""}
          ${rm.puzzle ? `<p><strong>🧩 Puzzle:</strong> ${esc(rm.puzzle.name)} — <em>Solução:</em> ${esc(rm.puzzle.solution)}</p>` : ""}
          ${rm.treasure ? `<p><strong>💰 Tesouro:</strong> ${esc(rm.treasure.summary)}</p>` : ""}
          ${rm.notes ? `<p><strong>📝 Notas:</strong> ${esc(rm.notes)}</p>` : ""}
        </div>`).join("");

      return `
        <section class="floor-section">
          <h2>${esc(fl.label)} (${esc(fl.code)})</h2>
          <div class="map-frame"><img src="${gmPng}" alt="${esc(fl.label)}"></div>
          <div class="rooms-grid">${roomsHtml}</div>
        </section>`;
    }).join("");

    win.document.write(`<!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>Dossiê A4 — ${esc(dng.name)}</title>
        <style>
          body { font-family: Georgia, serif; color: #1f160d; margin: 18px; background: #fff; }
          h1 { margin: 0 0 4px; border-bottom: 2px solid #4a3b2a; padding-bottom: 4px; }
          .meta { font-family: system-ui, sans-serif; font-size: 12px; color: #555; margin-bottom: 14px; }
          .floor-section { page-break-after: always; margin-bottom: 20px; }
          .map-frame img { width: 100%; height: auto; border: 1.5px solid #4a3b2a; border-radius: 4px; display: block; margin-bottom: 12px; }
          .rooms-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-family: system-ui, sans-serif; font-size: 11.5px; }
          .room-box { border: 1px solid #cbbda3; border-left: 3px solid #8f1d24; padding: 6px 8px; break-inside: avoid; }
          .room-box h4 { margin: 0 0 4px; font-size: 12.5px; }
          .room-box p { margin: 2px 0; }
          .quote { font-style: italic; color: #444; }
          @media print { .no-print { display: none; } body { margin: 8mm; } }
        </style>
      </head>
      <body>
        <div class="no-print" style="margin-bottom:12px;">
          <button onclick="window.print()" style="padding:6px 14px; font-weight:700; cursor:pointer;">🖨️ Imprimir / Salvar PDF A4</button>
        </div>
        <h1>🗺️ ${esc(dng.name)}</h1>
        <div class="meta">${esc(dng.typeLabel || "")} • ${esc(dng.tierLabel || "")} • Seed: ${esc(dng.seed || "—")} • ${(dng.floors || []).length} andar(es)</div>
        ${floorsHtml}
      </body>
      </html>`);
    win.document.close();
  }

  /* --------------------------------------------------------------------------
     11. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_DUNGEON_RENDERER` & `CANVAS` v8.1.0)
     -------------------------------------------------------------------------- */
  const API = {
    VERSION: "8.1.0",
    CELL_PX,
    normalizeStyleId,
    resolveStylePalette,
    renderFloorToContext,
    hitTestFloor,
    mountFloorViewport,
    renderFloorToDataUrl,
    exportFloorPng,
    exportAllFloorsPng,
    buildFloorSvgString,
    buildMarkdownDossier,
    openPrintDossier
  };

  global.LIVRO_ALMA_DUNGEON_RENDERER = API;
  global.LIVRO_ALMA_DUNGEON_CANVAS = API;
})(window);
