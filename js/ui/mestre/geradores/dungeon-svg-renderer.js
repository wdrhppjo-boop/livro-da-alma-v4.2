/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 7, ENTREGA 7.7: RENDERIZADOR SVG 2.0 & EXPORTAÇÃO
   (3 ESTILOS VISUAIS, 19 PROPS, PERIGOS, LEGENDA, PNG, MARKDOWN & PDF A4)
   Arquivo: js/ui/mestre/geradores/dungeon-svg-renderer.js
   Exportação Global: window.LIVRO_ALMA_DUNGEON_RENDERER
   Dependências (lidas dinamicamente):
     - data/mestre/dungeon/temas-dungeon.js (LIVRO_ALMA_DUNGEON_TEMAS)
   ============================================================================ */

(function (global) {
  "use strict";

  const CELL_PX = 26; // 1 quadrado = 1,5 m (5 pés)

  function getTemas() { return global.LIVRO_ALMA_DUNGEON_TEMAS || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* --------------------------------------------------------------------------
     1. PALETAS DOS 3 ESTILOS VISUAIS (TÁTICO, CARTOGRAFIA, BLUEPRINT)
     -------------------------------------------------------------------------- */
  function resolvePalette(dng, styleKey) {
    const temas = getTemas();
    const themeCfg = temas ? temas.getTheme(dng.typeId) : null;
    const base = (themeCfg && themeCfg.palette) || {
      bg: "#141118", wall: "#2f2638", floor: "#d7cebe", corr: "#c4b9a6",
      grid: "rgba(35,25,45,0.20)", fog: "#0a080f", accent: "#a855f7",
      liquid: "#1e5b73", lightGlow: "rgba(250,204,21,0.28)"
    };

    if (styleKey === "cartografia") {
      return {
        styleKey: "cartografia",
        bg: "#efe6d1",
        wall: "#1e1915",
        wallBorder: "#14100d",
        floor: "#fcf9f0",
        corr: "#f4eedc",
        grid: "rgba(65,48,30,0.18)",
        fog: "#cfc3a6",
        fogStroke: "rgba(40,30,20,0.25)",
        accent: "#7c2d12",
        liquid: "#cbd5e1",
        lightGlow: "rgba(180,83,9,0.16)",
        ink: "#1c1917",
        panelBg: "rgba(252,249,240,0.92)",
        panelText: "#1c1917",
        panelStroke: "#44403c"
      };
    }

    if (styleKey === "blueprint") {
      return {
        styleKey: "blueprint",
        bg: "#081c38",
        wall: "#38bdf8",
        wallBorder: "#7dd3fc",
        floor: "#0e2b54",
        corr: "#123466",
        grid: "rgba(125,211,252,0.20)",
        fog: "#051124",
        fogStroke: "rgba(56,189,248,0.25)",
        accent: "#facc15",
        liquid: "#0369a1",
        lightGlow: "rgba(250,204,21,0.24)",
        ink: "#e0f2fe",
        panelBg: "rgba(8,28,56,0.90)",
        panelText: "#e0f2fe",
        panelStroke: "#38bdf8"
      };
    }

    return Object.assign({
      styleKey: "tatico",
      wallBorder: base.wall,
      fogStroke: "rgba(148,163,184,0.18)",
      ink: "#1e1b2e",
      panelBg: "rgba(14,16,26,0.88)",
      panelText: "#fef08a",
      panelStroke: "rgba(250,204,21,0.55)"
    }, base);
  }

  /* --------------------------------------------------------------------------
     2. DEFS & PADRÕES VETORIAIS (HACHURA, LAJES, GRADE BLUEPRINT, BRILHOS)
     -------------------------------------------------------------------------- */
  function buildSvgDefs(pal, C) {
    return `
      <defs>
        <pattern id="pat-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#473c32" stroke-width="1.3" opacity="0.58"/>
          <line x1="5" y1="0" x2="5" y2="10" stroke="#473c32" stroke-width="0.9" opacity="0.38"/>
        </pattern>
        <pattern id="pat-stone" width="${C * 2}" height="${C * 2}" patternUnits="userSpaceOnUse">
          <rect width="${C * 2}" height="${C * 2}" fill="none"/>
          <path d="M0,${C} H${C * 2} M${C},0 V${C} M${C * 0.5},${C} V${C * 2}" stroke="rgba(0,0,0,0.06)" stroke-width="0.9"/>
        </pattern>
        <pattern id="pat-bp-bg" width="${C}" height="${C}" patternUnits="userSpaceOnUse">
          <path d="M ${C} 0 L 0 0 0 ${C}" fill="none" stroke="rgba(56,189,248,0.09)" stroke-width="0.8"/>
        </pattern>
        <pattern id="pat-hazard-chasm" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(0,0,0,0.42)" stroke-width="2"/>
        </pattern>
        <radialGradient id="grad-light-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${pal.lightGlow}"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
        </radialGradient>
        <filter id="dng-drop" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="1" dy="1.5" stdDeviation="1.4" flood-color="rgba(0,0,0,0.42)"/>
        </filter>
      </defs>`;
  }

  /* --------------------------------------------------------------------------
     3. DESENHO DOS 19 PROPS INTERNOS EM SVG (VISÃO TOP-DOWN)
     -------------------------------------------------------------------------- */
  function renderPropSvg(prop, C, pal) {
    const cx = prop.gx * C + C / 2;
    const cy = prop.gy * C + C / 2;
    const x = prop.gx * C;
    const y = prop.gy * C;
    const isInk = pal.styleKey === "cartografia";
    const isBp = pal.styleKey === "blueprint";

    const st = isBp ? "#7dd3fc" : (isInk ? "#1c1917" : "#2e241d");
    const wood = isBp ? "#1e3a8a" : (isInk ? "#d6cab0" : "#8b5a2b");
    const stone = isBp ? "#1d4ed8" : (isInk ? "#e7dfd0" : "#7c756d");
    const gold = isBp ? "#facc15" : (isInk ? "#44403c" : "#d97706");

    const halo = prop.isLight
      ? `<circle cx="${cx}" cy="${cy}" r="${C * 1.45}" fill="url(#grad-light-halo)" pointer-events="none"/>`
      : "";

    let body = "";
    switch (prop.shape) {
      case "pillar":
        body = `<rect x="${x + 5}" y="${y + 5}" width="${C - 10}" height="${C - 10}" rx="3" fill="${stone}" stroke="${st}" stroke-width="1.4"/>
                <circle cx="${cx}" cy="${cy}" r="3" fill="${isBp ? "#7dd3fc" : "rgba(255,255,255,0.28)"}"/>`;
        break;
      case "altar":
        body = `<rect x="${x + 2}" y="${y + 4}" width="${C - 4}" height="${C - 8}" rx="2" fill="${stone}" stroke="${st}" stroke-width="1.4"/>
                <line x1="${x + 6}" y1="${cy}" x2="${x + C - 6}" y2="${cy}" stroke="${gold}" stroke-width="1.6"/>
                <line x1="${cx}" y1="${y + 7}" x2="${cx}" y2="${y + C - 7}" stroke="${gold}" stroke-width="1.6"/>`;
        break;
      case "sarcophagus":
        body = `<polygon points="${cx - 6},${y + 3} ${cx + 6},${y + 3} ${cx + 8},${y + 9} ${cx + 5},${y + C - 3} ${cx - 5},${y + C - 3} ${cx - 8},${y + 9}" fill="${stone}" stroke="${st}" stroke-width="1.3"/>
                <line x1="${cx}" y1="${y + 6}" x2="${cx}" y2="${y + C - 6}" stroke="${st}" stroke-width="0.9"/>`;
        break;
      case "statue":
        body = `<circle cx="${cx}" cy="${cy}" r="${C * 0.36}" fill="${stone}" stroke="${st}" stroke-width="1.4"/>
                <polygon points="${cx},${cy - 6} ${cx + 4},${cy + 4} ${cx - 4},${cy + 4}" fill="${gold}" stroke="${st}" stroke-width="0.8"/>`;
        break;
      case "brazier":
        body = `<circle cx="${cx}" cy="${cy}" r="7.5" fill="${isBp ? "#1e3a8a" : "#3f2e26"}" stroke="${st}" stroke-width="1.2"/>
                <circle cx="${cx}" cy="${cy}" r="4.5" fill="${isInk ? "#b45309" : "#f97316"}"/>
                <circle cx="${cx}" cy="${cy}" r="2" fill="#fef08a"/>`;
        break;
      case "rune":
        body = `<circle cx="${cx}" cy="${cy}" r="${C * 0.42}" fill="none" stroke="${pal.accent}" stroke-width="1.3" stroke-dasharray="3 2"/>
                <polygon points="${cx},${cy - 7} ${cx + 6},${cy + 5} ${cx - 6},${cy + 5}" fill="none" stroke="${pal.accent}" stroke-width="1.1"/>`;
        break;
      case "bookshelf":
        body = `<rect x="${x + 2}" y="${y + 5}" width="${C - 4}" height="${C - 10}" rx="1.5" fill="${wood}" stroke="${st}" stroke-width="1.2"/>
                <line x1="${x + 6}" y1="${y + 5}" x2="${x + 6}" y2="${y + C - 5}" stroke="${st}" stroke-width="0.9"/>
                <line x1="${x + 12}" y1="${y + 5}" x2="${x + 12}" y2="${y + C - 5}" stroke="${st}" stroke-width="0.9"/>
                <line x1="${x + 18}" y1="${y + 5}" x2="${x + 18}" y2="${y + C - 5}" stroke="${st}" stroke-width="0.9"/>`;
        break;
      case "table":
        body = `<rect x="${x + 3}" y="${y + 5}" width="${C - 6}" height="${C - 10}" rx="2" fill="${wood}" stroke="${st}" stroke-width="1.2"/>
                <line x1="${x + 5}" y1="${cy}" x2="${x + C - 5}" y2="${cy}" stroke="rgba(0,0,0,0.22)" stroke-width="0.8"/>`;
        break;
      case "chest":
        body = `<rect x="${x + 4}" y="${y + 6}" width="${C - 8}" height="${C - 12}" rx="2" fill="${wood}" stroke="${st}" stroke-width="1.3"/>
                <rect x="${cx - 2}" y="${cy - 2}" width="4" height="4" fill="${gold}"/>`;
        break;
      case "bars":
        body = `<rect x="${x + 2}" y="${y + 3}" width="${C - 4}" height="${C - 6}" fill="none" stroke="${st}" stroke-width="1.3"/>
                <line x1="${x + 7}" y1="${y + 3}" x2="${x + 7}" y2="${y + C - 3}" stroke="${st}" stroke-width="1.2"/>
                <line x1="${x + 13}" y1="${y + 3}" x2="${x + 13}" y2="${y + C - 3}" stroke="${st}" stroke-width="1.2"/>
                <line x1="${x + 19}" y1="${y + 3}" x2="${x + 19}" y2="${y + C - 3}" stroke="${st}" stroke-width="1.2"/>`;
        break;
      case "crate":
        body = `<circle cx="${x + 8}" cy="${y + 9}" r="4.5" fill="${wood}" stroke="${st}" stroke-width="1.1"/>
                <rect x="${x + 12}" y="${y + 11}" width="10" height="10" rx="1" fill="${wood}" stroke="${st}" stroke-width="1.1"/>
                <line x1="${x + 12}" y1="${y + 11}" x2="${x + 22}" y2="${y + 21}" stroke="${st}" stroke-width="0.8"/>`;
        break;
      case "rock":
        body = `<polygon points="${cx - 7},${cy + 5} ${cx - 4},${cy - 6} ${cx + 3},${cy - 7} ${cx + 8},${cy + 2} ${cx + 2},${cy + 8}" fill="${stone}" stroke="${st}" stroke-width="1.3"/>`;
        break;
      case "fungus":
        body = `<circle cx="${cx - 4}" cy="${cy - 2}" r="5.5" fill="${isBp ? "#38bdf8" : (isInk ? "#a8a29e" : "#10b981")}" stroke="${st}" stroke-width="1"/>
                <circle cx="${cx + 5}" cy="${cy + 3}" r="4" fill="${isBp ? "#7dd3fc" : (isInk ? "#d6d3d1" : "#34d399")}" stroke="${st}" stroke-width="1"/>`;
        break;
      case "rail":
        body = `<line x1="${x}" y1="${y + 7}" x2="${x + C}" y2="${y + 7}" stroke="${st}" stroke-width="1.5"/>
                <line x1="${x}" y1="${y + C - 7}" x2="${x + C}" y2="${y + C - 7}" stroke="${st}" stroke-width="1.5"/>
                <line x1="${x + 5}" y1="${y + 5}" x2="${x + 5}" y2="${y + C - 5}" stroke="${wood}" stroke-width="1.8"/>
                <line x1="${x + 13}" y1="${y + 5}" x2="${x + 13}" y2="${y + C - 5}" stroke="${wood}" stroke-width="1.8"/>
                <line x1="${x + 21}" y1="${y + 5}" x2="${x + 21}" y2="${y + C - 5}" stroke="${wood}" stroke-width="1.8"/>`;
        break;
      case "well":
        body = `<circle cx="${cx}" cy="${cy}" r="${C * 0.40}" fill="${stone}" stroke="${st}" stroke-width="1.4"/>
                <circle cx="${cx}" cy="${cy}" r="${C * 0.24}" fill="${pal.liquid}" stroke="${st}" stroke-width="1"/>`;
        break;
      case "dais":
        body = `<rect x="${x + 2}" y="${y + 2}" width="${C - 4}" height="${C - 4}" rx="2" fill="${isBp ? "rgba(250,204,21,0.16)" : (isInk ? "rgba(124,45,18,0.12)" : "rgba(153,27,27,0.28)")}" stroke="${gold}" stroke-width="1.1" stroke-dasharray="3 2"/>`;
        break;
      case "roots":
        body = `<path d="M${x + 3},${y + C - 3} Q${cx},${cy} ${x + C - 3},${y + 4} M${x + 4},${y + 6} Q${cx},${cy + 3} ${x + C - 4},${y + C - 5}" fill="none" stroke="${isBp ? "#38bdf8" : (isInk ? "#3f3f46" : "#3f6212")}" stroke-width="2.2" stroke-linecap="round"/>`;
        break;
      case "pod":
        body = `<ellipse cx="${cx}" cy="${cy}" rx="6.5" ry="8.5" fill="${isBp ? "#38bdf8" : (isInk ? "#d6d3d1" : "#a21caf")}" stroke="${st}" stroke-width="1.2" opacity="0.88"/>
                <circle cx="${cx}" cy="${cy - 2}" r="2.2" fill="#f5d0fe"/>`;
        break;
      case "throne":
        body = `<rect x="${x + 4}" y="${y + 4}" width="${C - 8}" height="${C - 8}" rx="2" fill="${gold}" stroke="${st}" stroke-width="1.4"/>
                <rect x="${x + 6}" y="${y + 5}" width="${C - 12}" height="5" fill="${st}"/>`;
        break;
      default:
        body = `<circle cx="${cx}" cy="${cy}" r="5" fill="${stone}" stroke="${st}" stroke-width="1.2"/>`;
    }

    return `<g pointer-events="none">${halo}${body}</g>`;
  }

  /* --------------------------------------------------------------------------
     4. PERIGOS AMBIENTAIS DENTRO DAS SALAS (RIO, LAVA, FOSSO, ÁCIDO + PONTE)
     -------------------------------------------------------------------------- */
  function renderRoomHazardSvg(rm, C, pal) {
    if (!rm.hazard) return "";
    const hz = rm.hazard;
    const isInk = pal.styleKey === "cartografia";
    const isBp = pal.styleKey === "blueprint";

    const fillMap = {
      water:  isInk ? "#cbd5e1" : (isBp ? "rgba(14,165,233,0.45)" : "#0e7490"),
      sewage: isInk ? "#d6d3d1" : (isBp ? "rgba(16,185,129,0.38)" : "#3f6212"),
      lava:   isInk ? "#fed7aa" : (isBp ? "rgba(249,115,22,0.55)" : "#ea580c"),
      acid:   isInk ? "#d9f99d" : (isBp ? "rgba(163,230,53,0.45)" : "#65a30d"),
      chasm:  isInk ? "url(#pat-hazard-chasm)" : (isBp ? "#020617" : "#0b0912"),
      sand:   isInk ? "#e7d8b5" : (isBp ? "rgba(250,204,21,0.30)" : "#b48632"),
      arcane: isInk ? "#e9d5ff" : (isBp ? "rgba(192,132,252,0.42)" : "#6d28d9")
    };
    const fill = fillMap[hz.kind] || fillMap.chasm;

    const hzCells = (rm.cells || []).filter(([gx, gy]) => (hz.vertical ? gx === hz.pos : gy === hz.pos));
    if (!hzCells.length) return "";

    const strip = hzCells.map(([gx, gy]) =>
      `<rect x="${gx * C + 1}" y="${gy * C + 1}" width="${C - 2}" height="${C - 2}" fill="${fill}" opacity="0.86"/>`
    ).join("");

    // Ponte / Passarela atravessando o perigo na célula central
    const bx = hz.vertical ? hz.pos * C : hz.bridgePos * C;
    const by = hz.vertical ? hz.bridgePos * C : hz.pos * C;
    const bridgeColor = isBp ? "#facc15" : (isInk ? "#d6cab0" : "#92400e");
    const bridgeStroke = isBp ? "#e0f2fe" : "#291d14";
    const bridge = `
      <rect x="${bx - 1}" y="${by - 1}" width="${C + 2}" height="${C + 2}" rx="2" fill="${bridgeColor}" stroke="${bridgeStroke}" stroke-width="1.4"/>
      <line x1="${bx + 3}" y1="${by + 4}" x2="${bx + C - 3}" y2="${by + 4}" stroke="${bridgeStroke}" stroke-width="0.9"/>
      <line x1="${bx + 3}" y1="${by + C - 4}" x2="${bx + C - 3}" y2="${by + C - 4}" stroke="${bridgeStroke}" stroke-width="0.9"/>`;

    return `<g pointer-events="none">${strip}${bridge}</g>`;
  }

  /* --------------------------------------------------------------------------
     5. CONSTRUTOR DE CONTORNO PERIMETRAL DE CADA SALA (SEM COSTURAS INTERNAS)
     -------------------------------------------------------------------------- */
  function buildRoomPerimeterLines(cells, C, strokeCol, strokeW) {
    const set = new Set(cells.map(([x, y]) => `${x},${y}`));
    const segs = [];
    cells.forEach(([gx, gy]) => {
      const x = gx * C, y = gy * C;
      if (!set.has(`${gx},${gy - 1}`)) segs.push(`M${x},${y} H${x + C}`);
      if (!set.has(`${gx},${gy + 1}`)) segs.push(`M${x},${y + C} H${x + C}`);
      if (!set.has(`${gx - 1},${gy}`)) segs.push(`M${x},${y} V${y + C}`);
      if (!set.has(`${gx + 1},${gy}`)) segs.push(`M${x + C},${y} V${y + C}`);
    });
    return `<path d="${segs.join(" ")}" fill="none" stroke="${strokeCol}" stroke-width="${strokeW}" stroke-linecap="square"/>`;
  }

  /* --------------------------------------------------------------------------
     6. RENDERIZADOR PRINCIPAL DO SVG DE UM ANDAR (DUNGEON 2.0)
     -------------------------------------------------------------------------- */
  function buildFloorSvgString(dng, floorIdx, opts) {
    const o = opts || {};
    const fl = dng && dng.floors && dng.floors[floorIdx];
    if (!fl) return "";

    const temas = getTemas();
    const styleKey = o.visualStyle || dng.visualStyle || "tatico";
    const pal = resolvePalette(dng, styleKey);
    const playerView = Boolean(o.playerMode);
    const showGrid = o.showGrid !== false;
    const showNumbers = o.showNumbers !== false;
    const showSecrets = !playerView && o.showSecrets !== false;
    const showIcons = !playerView && o.showIcons !== false;
    const showProps = o.showProps !== false;
    const showLegend = o.showLegend !== false;
    const selectedId = o.selectedRoomId || null;

    const C = CELL_PX;
    const svgW = fl.gridW * C;
    const svgH = fl.gridH * C;

    const roomMap = {};
    (fl.rooms || []).forEach((r) => { roomMap[r.id] = r; });

    const usedLegendKeys = new Set();

    // Camada 1: Hachura Cartográfica (apenas no estilo Cartografia Clássica)
    const hatchParts = [];
    // Camada 2: Halo de Paredes
    const wallParts = [];
    // Camada 3: Corredores
    const corrParts = [];

    (fl.corridors || []).forEach((cor) => {
      const rA = roomMap[cor.a], rB = roomMap[cor.b];
      const vis = (rA && rA.revealed) || (rB && rB.revealed);
      if (playerView && !vis) return;
      if (playerView && cor.isSecretLoop) {
        const hasDiscSecret = (fl.doors || []).some((dr) => dr.kind === "secret" && dr.discovered && ((dr.roomA === cor.a && dr.roomB === cor.b) || (dr.roomA === cor.b && dr.roomB === cor.a)));
        if (!hasDiscSecret && !(rA && rA.revealed && rB && rB.revealed)) return;
      }
      (cor.cells || []).forEach(([gx, gy]) => {
        if (styleKey === "cartografia") {
          hatchParts.push(`<rect x="${gx * C - 12}" y="${gy * C - 12}" width="${C + 24}" height="${C + 24}" rx="4" fill="url(#pat-hatch)"/>`);
        }
        wallParts.push(`<rect x="${gx * C - 3}" y="${gy * C - 3}" width="${C + 6}" height="${C + 6}" rx="2" fill="${pal.wall}"/>`);
        corrParts.push(`<rect x="${gx * C - 0.3}" y="${gy * C - 0.3}" width="${C + 0.6}" height="${C + 0.6}" fill="${pal.corr}"/>`);
      });
    });

    // Camada 4: Salas (geometrias variadas, piso, textura, perigos, props, números, ícones, transições)
    const roomLayers = [];
    const statusColors = { intacta: "#64748b", explorada: "#38bdf8", limpa: "#f59e0b", segura: "#22c55e" };

    (fl.rooms || []).forEach((rm) => {
      const cells = Array.isArray(rm.cells) && rm.cells.length ? rm.cells : [[rm.cx, rm.cy]];
      const isOrganic = rm.shape === "organic";
      const isSel = !o.forExport && selectedId === rm.id;

      if (playerView && !rm.revealed) {
        const fogRects = cells.map(([gx, gy]) =>
          `<rect x="${gx * C - 1}" y="${gy * C - 1}" width="${C + 2}" height="${C + 2}" fill="${pal.fog}"/>`
        ).join("");
        roomLayers.push(`<g class="dng-room-hit" data-dng-room="${rm.id}" style="cursor:pointer;">${fogRects}</g>`);
        return;
      }

      cells.forEach(([gx, gy]) => {
        if (styleKey === "cartografia") {
          hatchParts.push(`<rect x="${gx * C - 14}" y="${gy * C - 14}" width="${C + 28}" height="${C + 28}" rx="${isOrganic ? 10 : 4}" fill="url(#pat-hatch)"/>`);
        }
        wallParts.push(`<rect x="${gx * C - 4}" y="${gy * C - 4}" width="${C + 8}" height="${C + 8}" rx="${isOrganic ? 9 : 3}" fill="${pal.wall}"/>`);
      });

      const floorRects = cells.map(([gx, gy]) =>
        `<rect x="${gx * C - 0.4}" y="${gy * C - 0.4}" width="${C + 0.8}" height="${C + 0.8}" rx="${isOrganic ? 4 : 0}" fill="${pal.floor}"/>`
      ).join("");

      const stoneTex = styleKey === "tatico"
        ? cells.map(([gx, gy]) => `<rect x="${gx * C}" y="${gy * C}" width="${C}" height="${C}" fill="url(#pat-stone)"/>`).join("")
        : "";

      const hazardSvg = showProps && rm.hazard ? renderRoomHazardSvg(rm, C, pal) : "";
      if (rm.hazard) usedLegendKeys.add("hazard");

      const propsSvg = showProps
        ? (rm.props || []).map((pr) => renderPropSvg(pr, C, pal)).join("")
        : "";

      const fogGm = !playerView && !rm.revealed
        ? cells.map(([gx, gy]) => `<rect x="${gx * C}" y="${gy * C}" width="${C}" height="${C}" fill="rgba(8,10,18,0.44)" pointer-events="none"/>`).join("")
        : "";

      const borderCol = isSel
        ? "#facc15"
        : (rm.isBossRoom && !playerView ? "#ef4444" : (rm.isEntrance ? "#22c55e" : pal.wallBorder));
      const borderW = isSel ? 3.2 : (styleKey === "blueprint" ? 1.8 : 2.1);
      const perimeterSvg = buildRoomPerimeterLines(cells, C, borderCol, borderW);

      // Centro visual da sala
      const midX = rm.cx * C + C / 2;
      const midY = rm.cy * C + C / 2;

      // Escada de Entrada
      const entryStairs = rm.isEntrance
        ? `<g opacity="0.82" pointer-events="none">
             <rect x="${rm.x * C + 5}" y="${rm.y * C + 5}" width="18" height="18" fill="rgba(21,128,61,0.16)" stroke="#15803d" stroke-width="1.4"/>
             <line x1="${rm.x * C + 5}" y1="${rm.y * C + 10}" x2="${rm.x * C + 23}" y2="${rm.y * C + 10}" stroke="#15803d" stroke-width="1.2"/>
             <line x1="${rm.x * C + 5}" y1="${rm.y * C + 15}" x2="${rm.x * C + 23}" y2="${rm.y * C + 15}" stroke="#15803d" stroke-width="1.2"/>
             <line x1="${rm.x * C + 5}" y1="${rm.y * C + 20}" x2="${rm.x * C + 23}" y2="${rm.y * C + 20}" stroke="#15803d" stroke-width="1.2"/>
           </g>`
        : "";

      // Marcadores de Transição entre Andares (clicáveis para trocar de andar!)
      let transSvg = "";
      const drawTrans = (tr, offsetX) => {
        if (!tr) return "";
        usedLegendKeys.add("transition");
        const tx = midX + offsetX;
        const ty = midY - C * 0.85;
        return `
          <g class="dng-trans-hit" data-dng-trans="${tr.targetFloorIdx}:${tr.targetRoomId}" style="cursor:pointer;" filter="url(#dng-drop)">
            <rect x="${tx - 23}" y="${ty - 9}" width="46" height="18" rx="9" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4"/>
            <text x="${tx}" y="${ty + 3.5}" text-anchor="middle" fill="#e0f2fe" font-family="sans-serif" font-size="9.5" font-weight="800">${esc(tr.dirLabel)}</text>
          </g>`;
      };
      if (rm.transitionUp) transSvg += drawTrans(rm.transitionUp, rm.transitionDown ? -26 : 0);
      if (rm.transitionDown) transSvg += drawTrans(rm.transitionDown, rm.transitionUp ? 26 : 0);

      // Número da sala + selo de status discreto (Mestre)
      let numSvg = "";
      if (showNumbers) {
        const numBg = rm.isBossRoom && !playerView ? "#991b1b" : (rm.isEntrance ? "#15803d" : (styleKey === "blueprint" ? "#1d4ed8" : "#1e1b2e"));
        const stDot = !playerView && rm.status && rm.status !== "intacta"
          ? `<circle cx="${midX + 10}" cy="${midY - 9}" r="4.2" fill="${statusColors[rm.status] || "#94a3b8"}" stroke="#fff" stroke-width="1"/>`
          : "";
        numSvg = `
          <g pointer-events="none">
            <circle cx="${midX}" cy="${midY}" r="11" fill="${numBg}" stroke="#facc15" stroke-width="1.4"/>
            <text x="${midX}" y="${midY + 4}" text-anchor="middle" fill="#fffbeb" font-family="sans-serif" font-size="11" font-weight="800">${rm.num}</text>
            ${stDot}
          </g>`;
      }

      // Ícones táticos do Mestre (Combate, Armadilha Simples/Complexa, Puzzle, Tesouro)
      let iconsSvg = "";
      if (showIcons) {
        const icons = [];
        if (rm.encounter) { icons.push({ sym: "⚔️", bg: "#991b1b" }); usedLegendKeys.add("encounter"); }
        if (rm.trap && showSecrets) {
          if (rm.trap.isComplex) { icons.push({ sym: "⏱️", bg: "#7e22ce" }); usedLegendKeys.add("trap_complex"); }
          else { icons.push({ sym: "🪤", bg: "#b45309" }); usedLegendKeys.add("trap"); }
        }
        if (rm.puzzle) { icons.push({ sym: "🧩", bg: "#1d4ed8" }); usedLegendKeys.add("puzzle"); }
        if (rm.treasure) { icons.push({ sym: "💰", bg: "#a16207" }); usedLegendKeys.add("treasure"); }

        iconsSvg = icons.map((ic, idx) => {
          const ix = midX - ((icons.length - 1) * 10) + idx * 20;
          const iy = midY + 21;
          return `<g pointer-events="none"><circle cx="${ix}" cy="${iy}" r="8.5" fill="${ic.bg}" stroke="#fff8eb" stroke-width="1"/><text x="${ix}" y="${iy + 3.3}" text-anchor="middle" font-size="9.5">${ic.sym}</text></g>`;
        }).join("");
      }

      roomLayers.push(`
        <g class="dng-room-hit" data-dng-room="${rm.id}" style="cursor:pointer;">
          ${floorRects}
          ${stoneTex}
          ${hazardSvg}
          ${propsSvg}
          ${entryStairs}
          ${fogGm}
          ${perimeterSvg}
          ${numSvg}
          ${iconsSvg}
          ${transSvg}
        </g>`);
    });

    // Camada 5: Grid 1,5 m
    const gridLines = [];
    if (showGrid) {
      for (let gx = 0; gx <= fl.gridW; gx++) {
        gridLines.push(`<line x1="${gx * C}" y1="0" x2="${gx * C}" y2="${svgH}" stroke="${pal.grid}" stroke-width="0.75"/>`);
      }
      for (let gy = 0; gy <= fl.gridH; gy++) {
        gridLines.push(`<line x1="0" y1="${gy * C}" x2="${svgW}" y2="${gy * C}" stroke="${pal.grid}" stroke-width="0.75"/>`);
      }
    }

    // Camada 6: 7 Tipos de Portas & Controle Individual de Portas Secretas
    const doorParts = [];
    (fl.doors || []).forEach((dr) => {
      const rA = roomMap[dr.roomA], rB = roomMap[dr.roomB];
      const adjRevealed = (rA && rA.revealed) || (rB && rB.revealed);
      if (playerView && !adjRevealed) return;
      if (dr.kind === "secret") {
        if (playerView && !dr.discovered) return;
        if (!playerView && !showSecrets && !dr.discovered) return;
      }

      const dMeta = (temas && temas.DOOR_TYPES && temas.DOOR_TYPES[dr.kind]) || { color: "#92400e", short: "" };
      usedLegendKeys.add(`door_${dr.kind}`);

      const dx = dr.x * C;
      const dy = dr.y * C;
      const fill = dr.kind === "secret" && dr.discovered ? "#9333ea" : dMeta.color;
      const dash = dr.kind === "secret" && !dr.discovered ? `stroke-dasharray="2 2"` : "";
      const rectSvg = dr.orient === "v"
        ? `<rect x="${dx + C / 2 - 4.5}" y="${dy + 2}" width="9" height="${C - 4}" rx="1.8" fill="${fill}" stroke="#fff8eb" stroke-width="1.1" ${dash}/>`
        : `<rect x="${dx + 2}" y="${dy + C / 2 - 4.5}" width="${C - 4}" height="9" rx="1.8" fill="${fill}" stroke="#fff8eb" stroke-width="1.1" ${dash}/>`;

      const showSym = dMeta.short && (!playerView || dr.kind !== "secret" || dr.discovered);
      const symSvg = showSym
        ? `<text x="${dx + C / 2}" y="${dy + C / 2 + 3.2}" text-anchor="middle" fill="#fef08a" font-family="sans-serif" font-size="8.5" font-weight="900">${esc(dMeta.short)}</text>`
        : "";

      doorParts.push(`<g class="dng-door-hit" data-dng-door="${esc(dr.id)}" style="cursor:pointer;">${rectSvg}${symSvg}</g>`);
    });

    // Camada 7: Pino do Grupo & Pinos do Mestre
    const pinParts = [];
    if (fl.partyPos && !o.hidePins) {
      const px = fl.partyPos.gx * C + C / 2;
      const py = fl.partyPos.gy * C + C / 2;
      usedLegendKeys.add("party");
      pinParts.push(`
        <g id="dng-party-pin" data-dng-party="1" style="cursor:grab;" filter="url(#dng-drop)">
          <circle cx="${px}" cy="${py}" r="11" fill="#eab308" stroke="#1e1b2e" stroke-width="2.2"/>
          <circle cx="${px}" cy="${py}" r="14" fill="none" stroke="#fef08a" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.85"/>
          <text x="${px}" y="${py + 4}" text-anchor="middle" font-size="11">🧭</text>
        </g>`);
    }

    (fl.gmPins || []).forEach((pin) => {
      if (o.hidePins) return;
      if (playerView && !pin.visibleToPlayers) return;
      const px = pin.gx * C + C / 2;
      const py = pin.gy * C + C / 2;
      pinParts.push(`
        <g class="dng-gmpin-hit" data-dng-gmpin="${esc(pin.id)}" style="cursor:pointer;" filter="url(#dng-drop)">
          <circle cx="${px}" cy="${py}" r="10" fill="${pin.visibleToPlayers ? "#0f766e" : "#4c1d95"}" stroke="#fde047" stroke-width="1.5"/>
          <text x="${px}" y="${py + 3.6}" text-anchor="middle" font-size="10">${esc(pin.icon || "❗")}</text>
        </g>`);
    });

    // Camada 8: Régua de Distância Ativa (se houver medição em curso)
    let rulerSvg = "";
    if (o.ruler && o.ruler.x1 != null && o.ruler.x2 != null && !o.forExport) {
      const { x1, y1, x2, y2 } = o.ruler;
      const dxCells = (x2 - x1) / C;
      const dyCells = (y2 - y1) / C;
      const distCells = Math.hypot(dxCells, dyCells);
      const distMeters = (distCells * 1.5).toFixed(1).replace(".0", "");
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      rulerSvg = `
        <g pointer-events="none">
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#facc15" stroke-width="2.6" stroke-dasharray="6 4"/>
          <circle cx="${x1}" cy="${y1}" r="4.5" fill="#facc15" stroke="#1e1b2e" stroke-width="1.5"/>
          <circle cx="${x2}" cy="${y2}" r="4.5" fill="#facc15" stroke="#1e1b2e" stroke-width="1.5"/>
          <rect x="${mx - 48}" y="${my - 22}" width="96" height="20" rx="5" fill="rgba(15,23,42,0.92)" stroke="#facc15" stroke-width="1.2"/>
          <text x="${mx}" y="${my - 8.5}" text-anchor="middle" fill="#fef08a" font-family="sans-serif" font-size="10.5" font-weight="800">${distMeters} m (${distCells.toFixed(1)} q.)</text>
        </g>`;
    }

    // Rosa dos Ventos
    const compassSvg = `
      <g transform="translate(${svgW - 44}, 40)" pointer-events="none">
        <circle cx="0" cy="0" r="20" fill="${pal.panelBg}" stroke="${pal.panelStroke}" stroke-width="1.4"/>
        <polygon points="0,-15 4,0 0,-3.5 -4,0" fill="#facc15"/>
        <polygon points="0,15 4,0 0,3.5 -4,0" fill="#94a3b8"/>
        <polygon points="-13,0 0,-3 0,3" fill="#94a3b8" opacity="0.65"/>
        <polygon points="13,0 0,-3 0,3" fill="#94a3b8" opacity="0.65"/>
        <text x="0" y="-16" text-anchor="middle" fill="${pal.panelText}" font-family="sans-serif" font-size="9" font-weight="900">N</text>
      </g>`;

    // Barra de Escala 1,5 m
    const scaleSvg = `
      <g transform="translate(16, ${svgH - 28})" pointer-events="none">
        <rect x="-6" y="-15" width="212" height="30" rx="5" fill="${pal.panelBg}" stroke="${pal.panelStroke}"/>
        <rect x="0" y="0" width="${C}" height="6" fill="#facc15"/>
        <rect x="${C}" y="0" width="${C}" height="6" fill="#fff8eb"/>
        <rect x="${C * 2}" y="0" width="${C}" height="6" fill="#facc15"/>
        <rect x="${C * 3}" y="0" width="${C}" height="6" fill="#fff8eb"/>
        <text x="0" y="-4" fill="${pal.panelText}" font-family="sans-serif" font-size="9" font-weight="700">1 quad. = 1,5 m (5 pés) • Barra = 6 m</text>
      </g>`;

    // Legenda Cartográfica Dinâmica (Decisão 12-C)
    let legendSvg = "";
    if (showLegend) {
      const items = [];
      if (!playerView) {
        if (usedLegendKeys.has("encounter")) items.push("⚔️ Combate");
        if (usedLegendKeys.has("trap")) items.push("🪤 Armadilha");
        if (usedLegendKeys.has("trap_complex")) items.push("⏱️ Complexa");
        if (usedLegendKeys.has("puzzle")) items.push("🧩 Puzzle");
        if (usedLegendKeys.has("treasure")) items.push("💰 Tesouro");
      }
      if (usedLegendKeys.has("door_locked")) items.push("🔒 Trancada");
      if (usedLegendKeys.has("door_secret") && !playerView) items.push("S Secreta");
      if (usedLegendKeys.has("door_portcullis")) items.push("G Grade");
      if (usedLegendKeys.has("door_puzzle_sealed")) items.push("✦ Selo Puzzle");
      if (usedLegendKeys.has("transition")) items.push("⬆⬇ Andares");
      if (usedLegendKeys.has("party")) items.push("🧭 Grupo");

      if (items.length) {
        const txt = items.slice(0, 7).join("  •  ");
        const boxW = Math.min(svgW - 255, Math.max(180, txt.length * 6.2 + 18));
        legendSvg = `
          <g transform="translate(${svgW - boxW - 14}, ${svgH - 28})" pointer-events="none">
            <rect x="0" y="-12" width="${boxW}" height="24" rx="5" fill="${pal.panelBg}" stroke="${pal.panelStroke}"/>
            <text x="${boxW / 2}" y="3.5" text-anchor="middle" fill="${pal.panelText}" font-family="sans-serif" font-size="9" font-weight="700">${esc(txt)}</text>
          </g>`;
      }
    }

    // Faixa de Título (Exportação / Impressão)
    const titleRibbon = o.forExport
      ? `<g transform="translate(16, 22)" pointer-events="none">
           <rect x="-6" y="-15" width="380" height="26" rx="5" fill="${pal.panelBg}" stroke="${pal.panelStroke}"/>
           <text x="4" y="2" fill="${pal.panelText}" font-family="Georgia, serif" font-size="11.5" font-weight="700">
             ${esc(dng.name)} — ${esc(fl.label)} ${playerView ? "(Jogadores)" : "(Mestre)"} • Seed ${esc(dng.seed || "")}
           </text>
         </g>`
      : "";

    const bpBg = styleKey === "blueprint"
      ? `<rect width="${svgW}" height="${svgH}" fill="url(#pat-bp-bg)"/>`
      : "";

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}" style="display:block; background:${pal.bg};">
      ${buildSvgDefs(pal, C)}
      <rect width="${svgW}" height="${svgH}" fill="${pal.bg}"/>
      ${bpBg}
      <g id="dng-hatch" pointer-events="none">${hatchParts.join("")}</g>
      <g id="dng-walls" pointer-events="none">${wallParts.join("")}</g>
      <g id="dng-corridors" pointer-events="none">${corrParts.join("")}</g>
      <g id="dng-rooms">${roomLayers.join("")}</g>
      <g id="dng-grid" pointer-events="none">${gridLines.join("")}</g>
      <g id="dng-doors">${doorParts.join("")}</g>
      <g id="dng-pins">${pinParts.join("")}</g>
      ${rulerSvg}
      ${compassSvg}
      ${scaleSvg}
      ${legendSvg}
      ${titleRibbon}
    </svg>`;
  }

  /* --------------------------------------------------------------------------
     7. EXPORTAÇÃO PNG (ANDAR ÚNICO OU TODOS OS ANDARES EM LOTE — DECISÃO 2-C)
     -------------------------------------------------------------------------- */
  function exportFloorPng(dng, floorIdx, opts, hub) {
    return new Promise((resolve) => {
      const fl = dng && dng.floors && dng.floors[floorIdx];
      if (!fl) { resolve(false); return; }
      const o = Object.assign({ forExport: true }, opts || {});
      const svgStr = buildFloorSvgString(dng, floorIdx, o);
      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = global.URL.createObjectURL(blob);
      const img = new global.Image();
      img.onload = () => {
        const scale = 2;
        const cv = global.document.createElement("canvas");
        cv.width = fl.gridW * CELL_PX * scale;
        cv.height = fl.gridH * CELL_PX * scale;
        const ctx = cv.getContext("2d");
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0);
        global.URL.revokeObjectURL(url);

        const safeName = String(dng.name || "dungeon")
          .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
          .toLowerCase().replace(/[^a-z0-9]+/g, "-");
        const safeFloor = String(fl.code || `f${floorIdx + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, "");
        const a = global.document.createElement("a");
        a.href = cv.toDataURL("image/png");
        a.download = `dungeon-${safeName}-${safeFloor}-${o.playerMode ? "jogador" : "mestre"}.png`;
        a.click();
        if (hub && !o.silent) {
          hub.playSfx("coin");
          hub.toast(`🖼️ PNG exportado (${fl.code} • ${o.playerMode ? "Jogador" : "Mestre"})!`);
        }
        resolve(true);
      };
      img.onerror = () => {
        global.URL.revokeObjectURL(url);
        resolve(false);
      };
      img.src = url;
    });
  }

  async function exportAllFloorsPng(dng, opts, hub) {
    if (!dng || !Array.isArray(dng.floors) || !dng.floors.length) return;
    for (let i = 0; i < dng.floors.length; i++) {
      await exportFloorPng(dng, i, Object.assign({}, opts, { silent: true }), hub);
      await new Promise((r) => global.setTimeout(r, 260));
    }
    if (hub) {
      hub.playSfx("unlock");
      hub.toast(`🖼️ ${dng.floors.length} mapas PNG exportados (${opts && opts.playerMode ? "Visão Jogador" : "Visão Mestre"})!`);
    }
  }

  /* --------------------------------------------------------------------------
     8. EXPORTAÇÃO MARKDOWN & IMPRESSÃO DE DOSSIÊ PDF A4 (DECISÃO 15-C)
     -------------------------------------------------------------------------- */
  function buildMarkdownDossier(dng) {
    if (!dng) return "";
    const temas = getTemas();
    const lines = [
      `# 🗺️ ${dng.name}`,
      `**Tema:** ${dng.typeLabel} | **Patamar:** ${dng.tierLabel} | **Andares:** ${(dng.floors || []).length} | **Seed:** \`${dng.seed || "—"}\``,
      ``
    ];

    if (dng.dossier) {
      lines.push(`## 📜 Dossiê de Origem & Facções`);
      lines.push(`- **Construtores:** ${dng.dossier.builder}`);
      lines.push(`- **O que deu errado:** ${dng.dossier.catastrophe}`);
      lines.push(`- **Facção Dominante:** ${dng.dossier.mainFaction.name} — ${dng.dossier.mainFaction.goal} (*${dng.dossier.mainFaction.attitude}*)`);
      if (dng.dossier.rivalFaction) {
        lines.push(`- **Facção Rival:** ${dng.dossier.rivalFaction.name} — ${dng.dossier.rivalFaction.goal}`);
        if (dng.dossier.conflictNote) lines.push(`- **Conflito:** ${dng.dossier.conflictNote}`);
      }
      lines.push(`- **Gancho:** ${dng.dossier.hook}`);
      lines.push(`- **Segredo:** ${dng.dossier.secret}`, ``);
    }

    if (Array.isArray(dng.wanderingTable) && dng.wanderingTable.length) {
      lines.push(`## ⏳ Tabela de Encontros Errantes & Eventos (1d6)`);
      dng.wanderingTable.forEach((e) => lines.push(`${e.roll}. ${e.text}`));
      lines.push(``);
    }

    (dng.floors || []).forEach((fl) => {
      lines.push(`---`, `## 🏛️ ${fl.label} (${fl.rooms.length} salas)`);
      (fl.rooms || []).forEach((rm) => {
        lines.push(`### Sala #${rm.num} — ${rm.role} (${(rm.w * 1.5).toFixed(1).replace(".0", "")}×${(rm.h * 1.5).toFixed(1).replace(".0", "")} m • ${rm.shape})`);
        lines.push(`> ${rm.desc}`);
        if (rm.sensory) {
          lines.push(`- **Sentidos:** 💡 ${rm.sensory.light} | 👃 ${rm.sensory.smell} | 👂 ${rm.sensory.sound}`);
          lines.push(`- **Detalhe:** ${rm.sensory.curio}`);
          if (rm.sensory.investigation) {
            lines.push(`- **Investigação (${rm.sensory.investigation.skill} CD ${rm.sensory.investigation.dc}):** ${rm.sensory.investigation.text}`);
          }
        }
        if (rm.hazard) lines.push(`- **Perigo Ambiental:** ${rm.hazard.label} — ${rm.hazard.tactical}`);
        if (rm.props && rm.props.length) lines.push(`- **Mobiliário/Cobertura:** ${rm.props.map((p) => p.label).join(", ")}`);
        if (rm.transitionUp) lines.push(`- **Transição (${rm.transitionUp.dirLabel}):** ${rm.transitionUp.label} → Sala #${rm.transitionUp.targetRoomId}`);
        if (rm.transitionDown) lines.push(`- **Transição (${rm.transitionDown.dirLabel}):** ${rm.transitionDown.label} → Sala #${rm.transitionDown.targetRoomId}`);
        if (rm.encounter) lines.push(`- **⚔️ Encontro:** ${rm.encounter.title} (${(rm.encounter.totalXp || 0).toLocaleString("pt-BR")} XP)`);
        if (rm.trap) lines.push(`- **${rm.trap.isComplex ? "⏱️ Armadilha Complexa" : "🪤 Armadilha"}:** #${String(rm.trap.num).padStart(3, "0")} ${rm.trap.name} (Detectar CD ${rm.trap.detectDC} • ${rm.trap.dmgExpr} ${rm.trap.dmgType})`);
        if (rm.puzzle) lines.push(`- **🧩 Puzzle:** #${String(rm.puzzle.num).padStart(3, "0")} ${rm.puzzle.name} — Solução: ${rm.puzzle.solution}`);
        if (rm.treasure) lines.push(`- **💰 Tesouro:** ${rm.treasure.summary}`);
        if (rm.notes) lines.push(`- **📝 Notas:** ${rm.notes}`);
        lines.push(``);
      });
      const specialDoors = (fl.doors || []).filter((dr) => dr.kind !== "common");
      if (specialDoors.length) {
        lines.push(`**Portas Especiais do Andar:**`);
        specialDoors.forEach((dr) => {
          const dm = temas && temas.DOOR_TYPES && temas.DOOR_TYPES[dr.kind];
          lines.push(`- ${dm ? dm.label : dr.kind} entre Salas #${dr.roomA} ↔ #${dr.roomB}${dr.dc ? ` (CD ${dr.dc})` : ""}`);
        });
        lines.push(``);
      }
    });

    return lines.join("\n");
  }

  function openPrintDossier(dng, opts, hub) {
    if (!dng) return;
    const win = global.open("", "_blank");
    if (!win) {
      if (hub) hub.toast("⚠️ Permita pop-ups no navegador para gerar o Dossiê PDF/Impressão.");
      return;
    }

    const styleKey = (opts && opts.visualStyle) || dng.visualStyle || "cartografia";
    const floorsHtml = (dng.floors || []).map((fl, fIdx) => {
      const svg = buildFloorSvgString(dng, fIdx, {
        visualStyle: styleKey,
        playerMode: false,
        showGrid: true,
        showNumbers: true,
        showSecrets: true,
        showIcons: true,
        showProps: true,
        showLegend: true,
        forExport: true
      });
      const roomsHtml = (fl.rooms || []).map((rm) => `
        <div class="rm-card">
          <h4>Sala #${rm.num} — ${esc(rm.role)} <small>(${(rm.w * 1.5).toFixed(1).replace(".0", "")}×${(rm.h * 1.5).toFixed(1).replace(".0", "")} m)</small></h4>
          <p class="desc">${esc(rm.desc)}</p>
          ${rm.sensory ? `<div class="meta"><strong>💡 Luz:</strong> ${esc(rm.sensory.light)} • <strong>👃 Cheiro:</strong> ${esc(rm.sensory.smell)} • <strong>👂 Som:</strong> ${esc(rm.sensory.sound)}</div>
            <div class="meta"><strong>🔍 Pista (${esc(rm.sensory.investigation.skill)} CD ${rm.sensory.investigation.dc}):</strong> ${esc(rm.sensory.investigation.text)}</div>` : ""}
          ${rm.hazard ? `<div class="meta"><strong>⚠️ Perigo:</strong> ${esc(rm.hazard.label)} — ${esc(rm.hazard.tactical)}</div>` : ""}
          ${rm.encounter ? `<div class="meta"><strong>⚔️ Encontro:</strong> ${esc(rm.encounter.title)} (${(rm.encounter.totalXp || 0).toLocaleString("pt-BR")} XP)</div>` : ""}
          ${rm.trap ? `<div class="meta"><strong>${rm.trap.isComplex ? "⏱️ Complexa" : "🪤 Armadilha"}:</strong> #${String(rm.trap.num).padStart(3, "0")} ${esc(rm.trap.name)} — Detectar CD ${rm.trap.detectDC} • ${esc(rm.trap.dmgExpr)} ${esc(rm.trap.dmgType)}. ${esc(rm.trap.effect)}</div>` : ""}
          ${rm.puzzle ? `<div class="meta"><strong>🧩 Puzzle:</strong> #${String(rm.puzzle.num).padStart(3, "0")} ${esc(rm.puzzle.name)} — <em>Solução:</em> ${esc(rm.puzzle.solution)}</div>` : ""}
          ${rm.treasure ? `<div class="meta"><strong>💰 Tesouro:</strong> ${esc(rm.treasure.summary)}</div>` : ""}
          ${rm.notes ? `<div class="meta"><strong>📝 Notas:</strong> ${esc(rm.notes)}</div>` : ""}
        </div>`).join("");

      return `
        <section class="floor-sec">
          <h2>${esc(fl.label)} (${fl.rooms.length} salas)</h2>
          <div class="svg-wrap">${svg}</div>
          <div class="rooms-grid">${roomsHtml}</div>
        </section>`;
    }).join("");

    const dossierHtml = dng.dossier ? `
      <div class="dossier-box">
        <div><strong>Construtores:</strong> ${esc(dng.dossier.builder)} • <strong>Catástrofe:</strong> ${esc(dng.dossier.catastrophe)}</div>
        <div><strong>Facção Dominante:</strong> ${esc(dng.dossier.mainFaction.name)} (${esc(dng.dossier.mainFaction.goal)})</div>
        ${dng.dossier.rivalFaction ? `<div><strong>Facção Rival:</strong> ${esc(dng.dossier.rivalFaction.name)} — ${esc(dng.dossier.conflictNote || "")}</div>` : ""}
        <div><strong>Gancho:</strong> ${esc(dng.dossier.hook)} • <strong>Segredo:</strong> ${esc(dng.dossier.secret)}</div>
      </div>` : "";

    const wanderingHtml = (dng.wanderingTable || []).length ? `
      <div class="dossier-box">
        <strong>⏳ Tabela de Encontros Errantes &amp; Eventos (1d6):</strong>
        <ol style="margin:4px 0 0 18px; padding:0;">${dng.wanderingTable.map((e) => `<li>${esc(e.text)}</li>`).join("")}</ol>
      </div>` : "";

    win.document.write(`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">
      <title>Dossiê — ${esc(dng.name)}</title>
      <style>
        @page { size: A4; margin: 12mm; }
        body { font-family: Georgia, serif; color: #1c1917; background: #fff; margin: 0; padding: 14px; font-size: 11px; line-height: 1.4; }
        h1 { margin: 0 0 4px; font-size: 20px; border-bottom: 2px solid #7c2d12; padding-bottom: 4px; }
        h2 { font-size: 15px; margin: 14px 0 6px; color: #7c2d12; border-bottom: 1px solid #d6d3d1; padding-bottom: 2px; }
        .sub { color: #57534e; margin-bottom: 8px; }
        .dossier-box { border: 1px solid #a8a29e; background: #fafaf9; padding: 7px 10px; border-radius: 5px; margin-bottom: 8px; }
        .floor-sec { page-break-before: auto; margin-bottom: 16px; }
        .floor-sec + .floor-sec { page-break-before: always; }
        .svg-wrap { text-align: center; margin: 6px 0 10px; }
        .svg-wrap svg { max-width: 100%; height: auto; max-height: 460px; border: 1px solid #78716c; border-radius: 4px; }
        .rooms-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
        .rm-card { border: 1px solid #d6d3d1; padding: 6px 8px; border-radius: 4px; break-inside: avoid; }
        .rm-card h4 { margin: 0 0 3px; font-size: 11.5px; color: #1c1917; }
        .rm-card .desc { margin: 0 0 4px; font-style: italic; color: #44403c; }
        .rm-card .meta { margin-bottom: 2px; }
        .no-print { text-align: right; margin-bottom: 10px; }
        @media print { .no-print { display: none; } body { padding: 0; } }
      </style></head><body>
      <div class="no-print"><button onclick="window.print()" style="padding:7px 14px; font-weight:700; cursor:pointer;">🖨️ Imprimir / Salvar em PDF</button></div>
      <h1>🗺️ ${esc(dng.name)}</h1>
      <div class="sub">${esc(dng.typeLabel)} • ${esc(dng.tierLabel)} • ${esc(dng.densityLabel)} • Seed: <strong>${esc(dng.seed || "—")}</strong></div>
      ${dossierHtml}
      ${wanderingHtml}
      ${floorsHtml}
      </body></html>`);
    win.document.close();
  }

  /* --------------------------------------------------------------------------
     9. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_DUNGEON_RENDERER`)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_DUNGEON_RENDERER = {
    VERSION: "7.0.0",
    CELL_PX,
    resolvePalette,
    buildFloorSvgString,
    exportFloorPng,
    exportAllFloorsPng,
    buildMarkdownDossier,
    openPrintDossier
  };
})(window);
