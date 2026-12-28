/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 1, ENTREGA 1.3: PACK 2 DE SILHUETAS DE ITENS
   (ESCRITA, ESTUDO, NAVEGAÇÃO, ACAMPAMENTO & EXPLORAÇÃO — +20 ARTES)
   Arquivo: js/core/art-packs/items-pack2.js
   Registro automático via: window.LIVRO_ALMA_ART.registerDrawers(...)
   Silhuetas incluídas (20):
     quill_ink, spyglass, magnifying_glass, compass, hourglass,
     scales_balance, mirror_hand, bell_chime, tent_camp, bedroll_blanket,
     tinderbox_flint, crowbar, shovel_pick, grappling_hook, manacles_chain,
     candle_candelabra, waterskin_canteen, jug_amphora, lock_padlock,
     piton_caltrops
   ============================================================================ */

(function (global) {
  "use strict";

  const art = global.LIVRO_ALMA_ART;
  if (!art || typeof art.registerDrawers !== "function" || !art.HELPERS) return;

  const H = art.HELPERS;
  const {
    rrPath, inkStroke, makeMetalGrad, makeWoodGrad,
    drawLeatherStitching, drawWoodGrainClip, drawFabricFoldsClip,
    drawCrossHatchClip, drawGem, drawEmblem, drawSparkle, shadeHex, norm
  } = H;

  const LABELS = {
    quill_ink:         "🪶 Pena de Escrita & Tinteiro",
    spyglass:          "🔭 Luneta / Telescópio",
    magnifying_glass:  "🔍 Lupa / Lente de Aumento",
    compass:           "🧭 Bússola / Astrolábio",
    hourglass:         "⏳ Ampulheta",
    scales_balance:    "⚖️ Balança / Ábaco",
    mirror_hand:       "🪞 Espelho de Mão",
    bell_chime:        "🔔 Sino / Sineta",
    tent_camp:         "⛺ Barraca / Tenda",
    bedroll_blanket:   "🛏️ Saco de Dormir / Cobertor",
    tinderbox_flint:   "🔥 Pederneira / Caixa de Fogo",
    crowbar:           "🔧 Pé-de-Cabra / Alavanca",
    shovel_pick:       "⛏️ Pá / Picareta",
    grappling_hook:    "🪝 Arpeu / Gancho de Escalada",
    manacles_chain:    "⛓️ Algemas / Grilhões",
    candle_candelabra: "🕯️ Vela / Candelabro",
    waterskin_canteen: "💧 Cantil / Odre",
    jug_amphora:       "🏺 Jarro / Ânfora",
    lock_padlock:      "🔒 Cadeado / Fechadura",
    piton_caltrops:    "📌 Pitons / Estrepes"
  };

  const DRAWERS = {};

  /* --------------------------------------------------------------------------
     1. PENA DE ESCRITA & TINTEIRO (frasco facetado + pena longa + gota de tinta)
     -------------------------------------------------------------------------- */
  DRAWERS.quill_ink = function (ctx, p) {
    const dna = p.dna;
    const inkCol = p.elem ? p.elem.dark : (dna.variant % 3 === 0 ? "#1e1b2e" : (dna.variant % 3 === 1 ? "#581c87" : "#7f1d1d"));
    const plumeCol = p.elem ? p.elem.light : (dna.variant % 2 === 0 ? "#f8f4e6" : shadeHex(dna.clothColor, 0.32));
    ctx.save();
    ctx.translate(64, 68);

    // Frasco de tinteiro quadrado/facetado à esquerda
    ctx.save();
    ctx.translate(-14, 16);
    // Base do tinteiro
    ctx.beginPath();
    ctx.moveTo(-16, -6); ctx.lineTo(16, -6);
    ctx.lineTo(20, 16); ctx.quadraticCurveTo(20, 22, 12, 22);
    ctx.lineTo(-12, 22); ctx.quadraticCurveTo(-20, 22, -20, 16);
    ctx.closePath();
    ctx.fillStyle = "rgba(218, 228, 238, 0.72)";
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Tinta escura dentro do frasco
    ctx.save();
    ctx.clip();
    const ig = ctx.createLinearGradient(0, -2, 0, 22);
    ig.addColorStop(0, shadeHex(inkCol, 0.25));
    ig.addColorStop(0.5, inkCol);
    ig.addColorStop(1, "#09070c");
    ctx.fillStyle = ig;
    ctx.fillRect(-22, 0, 44, 24);
    ctx.restore();

    // Gargalo com aro de latão
    rrPath(ctx, -9, -14, 18, 9, 2);
    ctx.fillStyle = dna.trimColor;
    ctx.fill(); inkStroke(ctx, 1.9);
    ctx.beginPath(); ctx.ellipse(0, -14, 7.5, 2.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = inkCol; ctx.fill();

    // Brilho especular no vidro
    ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-14, 14); ctx.stroke();
    ctx.restore();

    // Pena longa de caligrafia mergulhada no tinteiro
    ctx.save();
    ctx.translate(-14, 2);
    ctx.rotate(0.42 + dna.tilt * 0.4);

    // Barbas da pena com recortes naturais
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.bezierCurveTo(-15, -24, -14, -46, 2, -62);
    ctx.bezierCurveTo(16, -50, 17, -34, 10, -26);
    ctx.lineTo(5, -24);
    ctx.lineTo(11, -20);
    ctx.bezierCurveTo(10, -13, 5, -9, 0, -8);
    ctx.closePath();
    const pg = ctx.createLinearGradient(-12, -60, 14, -8);
    pg.addColorStop(0, "#ffffff");
    pg.addColorStop(0.55, plumeCol);
    pg.addColorStop(1, shadeHex(plumeCol, -0.25));
    ctx.fillStyle = pg;
    ctx.fill(); inkStroke(ctx, 2.0);

    // Fenda lateral esquerda da pena
    ctx.strokeStyle = "rgba(34,20,11,0.35)"; ctx.lineWidth = 1.1;
    [-48, -38, -28, -18].forEach((py) => {
      ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(-8, py + 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(8, py + 3); ctx.stroke();
    });

    // Ráquis (haste central) + bico metálico com gota de tinta
    ctx.beginPath();
    ctx.moveTo(2, -56);
    ctx.quadraticCurveTo(-1, -24, 0, 8);
    ctx.strokeStyle = "#d9cba8"; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.2; ctx.stroke();

    // Ponta metálica mergulhada
    ctx.beginPath(); ctx.moveTo(-2, 1); ctx.lineTo(2, 1); ctx.lineTo(0, 10); ctx.closePath();
    ctx.fillStyle = inkCol; ctx.fill();
    ctx.restore();

    // Mancha discreta de tinta na base à direita
    ctx.beginPath(); ctx.ellipse(22, 34, 8, 3.2, -0.1, 0, Math.PI * 2);
    ctx.fillStyle = inkCol; ctx.globalAlpha = 0.72; ctx.fill();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. LUNETA / TELESCÓPIO (3 seções telescópicas em latão, couro e lente azul)
     -------------------------------------------------------------------------- */
  DRAWERS.spyglass = function (ctx, p) {
    const dna = p.dna;
    const brass = p.grau >= 1 ? "#eab308" : "#d4a443";
    const brassPal = { light: shadeHex(brass, 0.42), base: brass, dark: shadeHex(brass, -0.38) };
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.6);

    // Seção 1 (ocular estreita — base)
    rrPath(ctx, -6, 18, 12, 26, 2);
    ctx.fillStyle = makeMetalGrad(ctx, -6, 18, 6, 44, brassPal);
    ctx.fill(); inkStroke(ctx, 2.0);
    rrPath(ctx, -8, 40, 16, 6, 2);
    ctx.fillStyle = shadeHex(brass, -0.2); ctx.fill(); inkStroke(ctx, 1.8);

    // Seção 2 (tubo intermediário)
    rrPath(ctx, -9, -4, 18, 24, 2);
    ctx.fillStyle = makeMetalGrad(ctx, -9, -4, 9, 20, brassPal);
    ctx.fill(); inkStroke(ctx, 2.0);

    // Seção 3 (corpo principal encapado em couro com costura)
    rrPath(ctx, -12, -38, 24, 36, 3);
    ctx.fillStyle = dna.wrapColor;
    ctx.fill(); inkStroke(ctx, 2.2);
    drawLeatherStitching(ctx, -9, -34, -9, -6);
    drawLeatherStitching(ctx, 9, -34, 9, -6);

    // Anéis de latão superior e inferior do corpo principal
    ctx.fillStyle = makeMetalGrad(ctx, -14, 0, 14, 0, brassPal);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.9;
    rrPath(ctx, -14, -44, 28, 8, 2); ctx.fill(); ctx.stroke();
    rrPath(ctx, -13.5, -6, 27, 6, 2); ctx.fill(); ctx.stroke();

    // Lente objetiva de cristal brilhante no topo
    ctx.beginPath(); ctx.ellipse(0, -44, 12, 4.5, 0, 0, Math.PI * 2);
    const lg = ctx.createRadialGradient(-4, -45, 1, 0, -44, 12);
    lg.addColorStop(0, "#e0f2fe");
    lg.addColorStop(0.55, p.elem ? p.elem.main : "#0284c7");
    lg.addColorStop(1, "#0c4a6e");
    ctx.fillStyle = lg; ctx.fill(); inkStroke(ctx, 1.7);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. LUPA / LENTE DE AUMENTO (aro de latão, cabo torneado & brilho na lente)
     -------------------------------------------------------------------------- */
  DRAWERS.magnifying_glass = function (ctx, p) {
    const dna = p.dna;
    const rim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-0.45 + dna.tilt * 0.5);

    // Cabo de madeira torneado + virola de latão
    rrPath(ctx, -5, 16, 10, 32, 4);
    ctx.fillStyle = makeWoodGrad(ctx, -5, 16, 5, 48, dna);
    ctx.fill(); inkStroke(ctx, 2.1);
    ctx.fillStyle = rim;
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.7;
    ctx.fillRect(-6, 12, 12, 7); ctx.strokeRect(-6, 12, 12, 7);
    ctx.beginPath(); ctx.arc(0, 48, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = rim; ctx.fill(); inkStroke(ctx, 1.8);

    // Aro metálico externo da lente
    ctx.beginPath(); ctx.arc(0, -14, 28, 0, Math.PI * 2);
    ctx.fillStyle = rim; ctx.fill(); inkStroke(ctx, 2.3);

    // Vidro óptico translúcido
    ctx.beginPath(); ctx.arc(0, -14, 22, 0, Math.PI * 2);
    const lg = ctx.createRadialGradient(-7, -21, 3, 0, -14, 24);
    lg.addColorStop(0, "#ffffff");
    lg.addColorStop(0.45, p.elem ? shadeHex(p.elem.light, 0.25) : "#bae6fd");
    lg.addColorStop(1, p.elem ? p.elem.main : "#60a5fa");
    ctx.fillStyle = lg; ctx.fill(); inkStroke(ctx, 1.9);

    // Reflexo diagonal no vidro + pequeno símbolo ampliado
    ctx.save();
    ctx.beginPath(); ctx.arc(0, -14, 21, 0, Math.PI * 2); ctx.clip();
    drawEmblem(ctx, 2, -12, 9, dna.emblemType, "rgba(15, 23, 42, 0.22)");
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath();
    ctx.moveTo(-22, -26); ctx.lineTo(-4, -36); ctx.lineTo(12, -4); ctx.lineTo(-6, 8); ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. BÚSSOLA / ASTROLÁBIO (caixa de latão, rosa dos ventos & agulha imantada)
     -------------------------------------------------------------------------- */
  DRAWERS.compass = function (ctx, p) {
    const dna = p.dna;
    const brass = p.grau >= 1 ? "#eab308" : "#d4a443";
    ctx.save();
    ctx.translate(64, 68);

    // Argola de suspensão superior + coroa
    ctx.beginPath(); ctx.arc(0, -40, 8, 0, Math.PI * 2);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = brass; ctx.lineWidth = 2.6; ctx.stroke();
    rrPath(ctx, -6, -34, 12, 7, 2);
    ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 1.7);

    // Caixa circular de latão
    ctx.beginPath(); ctx.arc(0, 0, 33, 0, Math.PI * 2);
    const cg = ctx.createLinearGradient(-33, -33, 33, 33);
    cg.addColorStop(0, shadeHex(brass, 0.35));
    cg.addColorStop(0.5, brass);
    cg.addColorStop(1, shadeHex(brass, -0.4));
    ctx.fillStyle = cg; ctx.fill(); inkStroke(ctx, 2.4);

    // Mostrador de pergaminho/marfim
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fillStyle = "#f7efd8"; ctx.fill(); inkStroke(ctx, 1.8);

    // Traços de graus e rosa dos ventos (8 pontas)
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const r0 = i % 4 === 0 ? 19 : (i % 2 === 0 ? 21.5 : 23);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      ctx.lineTo(Math.cos(a) * 25.5, Math.sin(a) * 25.5);
      ctx.strokeStyle = "#3d2714";
      ctx.lineWidth = i % 4 === 0 ? 1.8 : 1;
      ctx.stroke();
    }

    // Estrela de fundo da rosa
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? 16 : 6;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = "rgba(180, 130, 48, 0.32)"; ctx.fill();
    ctx.strokeStyle = "#7c582b"; ctx.lineWidth = 1; ctx.stroke();

    // Agulha magnética (Norte vermelho / Sul azul-aço)
    ctx.save();
    ctx.rotate(-0.55 + dna.tilt * 1.4);
    ctx.beginPath(); ctx.moveTo(0, -21); ctx.lineTo(4.5, 0); ctx.lineTo(-4.5, 0); ctx.closePath();
    ctx.fillStyle = "#dc2626"; ctx.fill(); inkStroke(ctx, 1.3);
    ctx.beginPath(); ctx.moveTo(0, 21); ctx.lineTo(4.5, 0); ctx.lineTo(-4.5, 0); ctx.closePath();
    ctx.fillStyle = "#334155"; ctx.fill(); inkStroke(ctx, 1.3);
    ctx.beginPath(); ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 1.2);
    ctx.restore();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. AMPULHETA (armação torneada, colunas, vidro soprado & areia escorrendo)
     -------------------------------------------------------------------------- */
  DRAWERS.hourglass = function (ctx, p) {
    const dna = p.dna;
    const frameCol = p.grau >= 1 ? "#eab308" : dna.trimColor;
    const sandCol = p.elem ? p.elem.main : (dna.variant % 2 === 0 ? "#eab308" : dna.gemColor);
    ctx.save();
    ctx.translate(64, 64);

    // Colunas laterais de metal/madeira
    [-24, 24].forEach((px) => {
      ctx.fillStyle = frameCol;
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
      ctx.fillRect(px - 2.5, -34, 5, 68);
      ctx.strokeRect(px - 2.5, -34, 5, 68);
      // Anel central em cada coluna
      ctx.fillRect(px - 4, -3, 8, 6);
      ctx.strokeRect(px - 4, -3, 8, 6);
    });

    // Bulbos de vidro (superior e inferior)
    const bulbPath = () => {
      ctx.beginPath();
      ctx.moveTo(-18, -32);
      ctx.bezierCurveTo(-20, -10, -4, -5, -3, 0);
      ctx.bezierCurveTo(-4, 5, -20, 10, -18, 32);
      ctx.lineTo(18, 32);
      ctx.bezierCurveTo(20, 10, 4, 5, 3, 0);
      ctx.bezierCurveTo(4, -5, 20, -10, 18, -32);
      ctx.closePath();
    };

    bulbPath();
    ctx.fillStyle = "rgba(226, 238, 248, 0.72)";
    ctx.fill();

    // Areia no bulbo superior, filete caindo e cone no bulbo inferior
    ctx.save();
    bulbPath();
    ctx.clip();
    // Areia superior
    ctx.beginPath();
    ctx.moveTo(-16, -15); ctx.quadraticCurveTo(0, -12, 16, -15);
    ctx.lineTo(3, 0); ctx.lineTo(-3, 0); ctx.closePath();
    ctx.fillStyle = sandCol; ctx.fill();
    // Filete fino central
    ctx.strokeStyle = shadeHex(sandCol, 0.25); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, 26); ctx.stroke();
    // Monte de areia inferior
    ctx.beginPath();
    ctx.moveTo(-20, 33); ctx.quadraticCurveTo(0, 10, 20, 33); ctx.closePath();
    ctx.fillStyle = shadeHex(sandCol, -0.1); ctx.fill();
    ctx.restore();

    bulbPath();
    inkStroke(ctx, 2.0);

    // Reflexos de vidro
    ctx.strokeStyle = "rgba(255,255,255,0.68)"; ctx.lineWidth = 1.8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-12, -26); ctx.quadraticCurveTo(-12, -16, -6, -9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-12, 26); ctx.quadraticCurveTo(-12, 16, -6, 9); ctx.stroke();

    // Bases superior e inferior (madeira + guarnição metálica)
    [-39, 31].forEach((by) => {
      rrPath(ctx, -31, by, 62, 8, 3);
      ctx.fillStyle = makeWoodGrad(ctx, -31, by, 31, by + 8, dna);
      ctx.fill(); inkStroke(ctx, 2.2);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. BALANÇA / ÁBACO (haste central, travessão inclinado & dois pratos)
     -------------------------------------------------------------------------- */
  DRAWERS.scales_balance = function (ctx, p) {
    const dna = p.dna;
    const brass = p.grau >= 1 ? "#eab308" : "#d4a443";
    const tilt = dna.variant % 2 === 0 ? -0.10 : 0.08;
    ctx.save();
    ctx.translate(64, 68);

    // Pedestal + coluna central
    ctx.beginPath();
    ctx.moveTo(-22, 34); ctx.lineTo(22, 34); ctx.lineTo(14, 24);
    ctx.lineTo(4, 22); ctx.lineTo(3, -34); ctx.lineTo(-3, -34);
    ctx.lineTo(-4, 22); ctx.lineTo(-14, 24); ctx.closePath();
    ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 2.1);

    // Ponta ornamental superior
    ctx.beginPath(); ctx.arc(0, -39, 5, 0, Math.PI * 2);
    ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 1.8);

    // Travessão e pratos suspensos
    const lx = -30 * Math.cos(tilt), ly = -26 - 30 * Math.sin(tilt);
    const rx = 30 * Math.cos(tilt),  ry = -26 + 30 * Math.sin(tilt);

    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = brass; ctx.lineWidth = 3.2; ctx.stroke();

    const drawPan = (ax, ay, hasGem) => {
      const py = ay + 28;
      // 3 correntes finas
      ctx.strokeStyle = "#4b5563"; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(ax, ay); ctx.lineTo(ax - 13, py);
      ctx.moveTo(ax, ay); ctx.lineTo(ax + 13, py);
      ctx.moveTo(ax, ay); ctx.lineTo(ax, py + 2);
      ctx.stroke();

      if (hasGem) {
        drawGem(ctx, ax, py - 4, 5, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
      } else {
        // Pesinho de latão no outro prato
        rrPath(ctx, ax - 4, py - 7, 8, 7, 1.5);
        ctx.fillStyle = shadeHex(brass, -0.25); ctx.fill(); inkStroke(ctx, 1.4);
      }

      // Prato côncavo
      ctx.beginPath();
      ctx.moveTo(ax - 15, py); ctx.lineTo(ax + 15, py);
      ctx.quadraticCurveTo(ax + 11, py + 8, ax, py + 8);
      ctx.quadraticCurveTo(ax - 11, py + 8, ax - 15, py);
      ctx.closePath();
      ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 1.9);
    };

    drawPan(lx, ly, tilt > 0);
    drawPan(rx, ry, tilt <= 0);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. ESPELHO DE MÃO (moldura barroca prateada/dourada + reflexo especular)
     -------------------------------------------------------------------------- */
  DRAWERS.mirror_hand = function (ctx, p) {
    const dna = p.dna;
    const frame = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-0.22 + dna.tilt * 0.5);

    // Cabo esculpido com arabesco inferior
    ctx.beginPath();
    ctx.moveTo(-6, 14); ctx.quadraticCurveTo(-9, 32, -5, 44);
    ctx.quadraticCurveTo(0, 50, 5, 44);
    ctx.quadraticCurveTo(9, 32, 6, 14); ctx.closePath();
    ctx.fillStyle = frame; ctx.fill(); inkStroke(ctx, 2.1);

    // Moldura oval ornamentada
    ctx.beginPath(); ctx.ellipse(0, -12, 24, 30, 0, 0, Math.PI * 2);
    ctx.fillStyle = frame; ctx.fill(); inkStroke(ctx, 2.3);

    // Florões nos 4 pontos cardeais da moldura
    [[0, -43], [-24, -12], [24, -12]].forEach(([ox, oy]) => {
      ctx.beginPath(); ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = shadeHex(frame, 0.2); ctx.fill(); inkStroke(ctx, 1.5);
    });

    // Vidro espelhado com gradiente prateado e faixas diagonais
    ctx.beginPath(); ctx.ellipse(0, -12, 18.5, 24, 0, 0, Math.PI * 2);
    const mg = ctx.createLinearGradient(-18, -36, 18, 12);
    mg.addColorStop(0, "#f8fafc");
    mg.addColorStop(0.35, p.elem ? p.elem.light : "#cbd5e1");
    mg.addColorStop(0.65, "#94a3b8");
    mg.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = mg; ctx.fill();

    ctx.save();
    ctx.clip();
    ctx.strokeStyle = "rgba(255,255,255,0.78)";
    ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(-22, -16); ctx.lineTo(14, -38); ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-16, 4); ctx.lineTo(20, -18); ctx.stroke();
    ctx.restore();

    ctx.beginPath(); ctx.ellipse(0, -12, 18.5, 24, 0, 0, Math.PI * 2);
    inkStroke(ctx, 1.8);

    drawGem(ctx, 0, -43, 4.2, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. SINO / SINETA (bronze fundido, cabo de madeira, badalo & ondas sonoras)
     -------------------------------------------------------------------------- */
  DRAWERS.bell_chime = function (ctx, p) {
    const dna = p.dna;
    const bronze = p.grau >= 1 ? "#eab308" : "#c8963e";
    ctx.save();
    ctx.translate(64, 68);
    ctx.rotate(-0.18 + dna.tilt * 0.6);

    // Cabo torneado superior
    rrPath(ctx, -4.5, -44, 9, 20, 4);
    ctx.fillStyle = makeWoodGrad(ctx, -4.5, -44, 4.5, -24, dna);
    ctx.fill(); inkStroke(ctx, 2.0);
    ctx.beginPath(); ctx.arc(0, -45, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = bronze; ctx.fill(); inkStroke(ctx, 1.8);

    // Badalo pendurado saindo por baixo
    ctx.beginPath(); ctx.arc(2, 26, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = shadeHex(bronze, -0.35); ctx.fill(); inkStroke(ctx, 1.9);

    // Corpo do sino em perfil de campânula
    ctx.beginPath();
    ctx.moveTo(-8, -24);
    ctx.bezierCurveTo(-20, -22, -22, 4, -32, 20);
    ctx.quadraticCurveTo(0, 28, 32, 20);
    ctx.bezierCurveTo(22, 4, 20, -22, 8, -24);
    ctx.closePath();
    const bg = ctx.createLinearGradient(-30, 0, 30, 0);
    bg.addColorStop(0, shadeHex(bronze, 0.38));
    bg.addColorStop(0.45, bronze);
    bg.addColorStop(1, shadeHex(bronze, -0.42));
    ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.3);

    // Frisos gravados na saia do sino
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-24, 11); ctx.quadraticCurveTo(0, 17, 24, 11); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-17, -9); ctx.quadraticCurveTo(0, -5, 17, -9); ctx.stroke();

    // Ondas sonoras discretas ao lado
    ctx.strokeStyle = p.elem ? p.elem.light : "rgba(180, 130, 48, 0.65)";
    ctx.lineWidth = 1.8; ctx.lineCap = "round";
    [34, 40].forEach((r) => {
      ctx.beginPath(); ctx.arc(0, 4, r, -0.35, 0.35); ctx.stroke();
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. BARRACA / TENDA DE ACAMPAMENTO (lona em A, abertura, mastros & estacas)
     -------------------------------------------------------------------------- */
  DRAWERS.tent_camp = function (ctx, p) {
    const dna = p.dna;
    const canvasCol = dna.variant % 2 === 0 ? "#d9c59a" : shadeHex(dna.clothColor, 0.15);
    ctx.save();
    ctx.translate(64, 72);

    // Cordas de sustentação laterais presas a estacas
    ctx.strokeStyle = "#6b4c2e"; ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-32, 22); ctx.lineTo(-44, 28);
    ctx.moveTo(32, 22); ctx.lineTo(44, 28);
    ctx.stroke();
    [-44, 44].forEach((sx) => {
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(sx, 22); ctx.lineTo(sx, 31); ctx.stroke();
    });

    // Lateral traseira em perspectiva (3D)
    ctx.beginPath();
    ctx.moveTo(0, -34); ctx.lineTo(28, -28); ctx.lineTo(42, 18); ctx.lineTo(28, 26); ctx.closePath();
    ctx.fillStyle = shadeHex(canvasCol, -0.22);
    ctx.fill(); inkStroke(ctx, 2.1);

    // Face frontal triangular da barraca
    const frontPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(30, 26);
      ctx.lineTo(-36, 26);
      ctx.closePath();
    };
    frontPath();
    ctx.fillStyle = canvasCol;
    ctx.fill();
    ctx.save(); frontPath(); ctx.clip(); drawFabricFoldsClip(ctx, -36, -34, 66, 60, 5); ctx.restore();
    frontPath();
    inkStroke(ctx, 2.3);

    // Entrada aberta sombreada + abas dobradas
    ctx.beginPath();
    ctx.moveTo(-2, -16); ctx.lineTo(10, 26); ctx.lineTo(-16, 26); ctx.closePath();
    ctx.fillStyle = "#1c120b"; ctx.fill(); inkStroke(ctx, 1.8);

    // Flâmula no mastro superior
    ctx.strokeStyle = "#4a2c16"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -48); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(15, -43); ctx.lineTo(0, -38); ctx.closePath();
    ctx.fillStyle = dna.clothColor; ctx.fill(); inkStroke(ctx, 1.5);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. SACO DE DORMIR / COBERTOR ENROLADO (cilindro têxtil + espiral + correias)
     -------------------------------------------------------------------------- */
  DRAWERS.bedroll_blanket = function (ctx, p) {
    const dna = p.dna;
    const col = dna.clothColor;
    ctx.save();
    ctx.translate(64, 66);
    ctx.rotate(-0.22 + dna.tilt * 0.5);

    // Corpo cilíndrico do cobertor enrolado
    const bodyPath = () => {
      ctx.beginPath();
      ctx.moveTo(-34, -18);
      ctx.lineTo(26, -18);
      ctx.ellipse(26, 0, 11, 18, 0, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(-34, 18);
      ctx.ellipse(-34, 0, 11, 18, 0, Math.PI / 2, Math.PI * 1.5);
      ctx.closePath();
    };
    bodyPath();
    const g = ctx.createLinearGradient(0, -18, 0, 18);
    g.addColorStop(0, shadeHex(col, 0.25));
    g.addColorStop(0.55, col);
    g.addColorStop(1, shadeHex(col, -0.4));
    ctx.fillStyle = g; ctx.fill();
    ctx.save(); bodyPath(); ctx.clip(); drawCrossHatchClip(ctx, -38, -18, 72, 36, 7, 0.16); ctx.restore();
    bodyPath();
    inkStroke(ctx, 2.3);

    // Tampa lateral mostrando a espiral do rolo
    ctx.beginPath(); ctx.ellipse(26, 0, 10.5, 17.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#e8dcc0"; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.strokeStyle = shadeHex(col, -0.2); ctx.lineWidth = 2;
    ctx.beginPath();
    for (let t = 0; t < 20; t++) {
      const a = t * 0.52;
      const rx = 1 + t * 0.44;
      const ry = 1.6 + t * 0.72;
      const px = 26 + Math.cos(a) * rx;
      const py = Math.sin(a) * ry;
      if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Duas correias de couro com fivelas de latão
    [-18, 6].forEach((sx) => {
      ctx.fillStyle = dna.wrapColor;
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
      ctx.fillRect(sx - 4, -19, 8, 38); ctx.strokeRect(sx - 4, -19, 8, 38);
      rrPath(ctx, sx - 5.5, -5, 11, 10, 2);
      ctx.fillStyle = dna.trimColor; ctx.fill(); inkStroke(ctx, 1.6);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     11. PEDERNEIRA / CAIXA DE FOGO (estojo metálico, sílex, fuzil & faíscas)
     -------------------------------------------------------------------------- */
  DRAWERS.tinderbox_flint = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 68);

    // Caixa de latão/estanho na base
    rrPath(ctx, -34, 4, 68, 24, 5);
    ctx.fillStyle = makeMetalGrad(ctx, -34, 4, 34, 28, { light: "#e7c97a", base: "#c6923a", dark: "#78531b" });
    ctx.fill(); inkStroke(ctx, 2.2);
    ctx.fillStyle = "#5c341d";
    ctx.fillRect(-26, 9, 52, 6);

    // Pedra de sílex facetada à esquerda
    ctx.beginPath();
    ctx.moveTo(-28, 2); ctx.lineTo(-22, -20); ctx.lineTo(-6, -24);
    ctx.lineTo(2, -10); ctx.lineTo(-6, 4); ctx.closePath();
    ctx.fillStyle = "#52525b"; ctx.fill(); inkStroke(ctx, 2.1);
    ctx.strokeStyle = "#a1a1aa"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-22, -20); ctx.lineTo(-10, -10); ctx.lineTo(-6, 2); ctx.stroke();

    // Fuzil de aço em formato de C à direita
    ctx.beginPath();
    ctx.moveTo(8, -22);
    ctx.bezierCurveTo(32, -28, 36, 4, 10, 2);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 8.5; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = p.mat.base; ctx.lineWidth = 4.6; ctx.stroke();

    // Centelhas vivas saltando no ponto de impacto
    drawSparkle(ctx, 3, -18, 5.2, "#fef08a");
    drawSparkle(ctx, -4, -30, 3.6, "#f97316");
    drawSparkle(ctx, 14, -32, 3.2, "#fde047");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. PÉ-DE-CABRA / ALAVANCA (haste de ferro forjado, garra bifurcada & cinzel)
     -------------------------------------------------------------------------- */
  DRAWERS.crowbar = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.6);

    // Corpo curvo forjado com gancho de alavanca no topo
    ctx.beginPath();
    ctx.moveTo(-4, 44);
    ctx.lineTo(-4, -22);
    ctx.quadraticCurveTo(-4, -44, 14, -44);
    ctx.quadraticCurveTo(28, -44, 30, -28);
    ctx.lineTo(22, -26);
    ctx.quadraticCurveTo(21, -35, 13, -35);
    ctx.quadraticCurveTo(5, -35, 5, -22);
    ctx.lineTo(5, 44);
    ctx.lineTo(0, 50);
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -6, -44, 28, 48, p.mat);
    ctx.fill(); inkStroke(ctx, 2.2);

    // Fenda da garra puxa-pregos + vinco central
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(26, -27); ctx.lineTo(24, -34); ctx.stroke();
    ctx.strokeStyle = p.mat.light; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 38); ctx.stroke();

    // Faixa central de couro para pegada
    ctx.fillStyle = dna.wrapColor;
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.7;
    ctx.fillRect(-5.5, 4, 11, 18); ctx.strokeRect(-5.5, 4, 11, 18);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. PÁ / PICARETA DE MINERADOR (adapta pelo nome: pá ou picareta dupla)
     -------------------------------------------------------------------------- */
  DRAWERS.shovel_pick = function (ctx, p) {
    const dna = p.dna;
    const nm = norm((p.item && p.item.name) || "");
    const isPick = /\b(picareta|pick|miner)\b/.test(nm) || (!/\b(pa\b|shovel)\b/.test(nm) && dna.variant % 2 === 1);
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.6);

    if (isPick) {
      // Cabo de picareta
      ctx.fillStyle = makeWoodGrad(ctx, -4, 0, 4, 0, dna);
      ctx.fillRect(-4, -30, 8, 76);
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.1;
      ctx.strokeRect(-4, -30, 8, 76);

      // Cabeça dupla arqueada de minerador
      ctx.beginPath();
      ctx.moveTo(-36, -8);
      ctx.quadraticCurveTo(-18, -32, 0, -32);
      ctx.quadraticCurveTo(18, -32, 36, -8);
      ctx.lineTo(31, -4);
      ctx.quadraticCurveTo(16, -21, 0, -21);
      ctx.quadraticCurveTo(-16, -21, -31, -4);
      ctx.closePath();
      ctx.fillStyle = makeMetalGrad(ctx, -36, -32, 36, -4, p.mat);
      ctx.fill(); inkStroke(ctx, 2.2);

      // Olhal central
      rrPath(ctx, -6, -33, 12, 15, 2);
      ctx.fillStyle = p.mat.dark; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.restore();
      return;
    }

    // Pá de escavação com punho em D e lâmina pontuda rebitada
    ctx.beginPath();
    ctx.arc(0, 41, 9, 0, Math.PI * 2);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = dna.woodPal[1]; ctx.lineWidth = 3.2; ctx.stroke();

    ctx.fillStyle = makeWoodGrad(ctx, -3.5, 0, 3.5, 0, dna);
    ctx.fillRect(-3.6, -12, 7.2, 46);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.0;
    ctx.strokeRect(-3.6, -12, 7.2, 46);

    // Lâmina da pá
    ctx.beginPath();
    ctx.moveTo(-18, -10); ctx.lineTo(18, -10);
    ctx.lineTo(16, -34); ctx.quadraticCurveTo(0, -52, -16, -34); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -18, -50, 18, -10, p.mat);
    ctx.fill(); inkStroke(ctx, 2.2);

    // Soquete central + rebites
    ctx.fillStyle = p.mat.dark;
    ctx.fillRect(-5, -24, 10, 16); ctx.strokeRect(-5, -24, 10, 16);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. ARPEU / GANCHO DE ESCALADA (3 garras farpadas + olhal com corda)
     -------------------------------------------------------------------------- */
  DRAWERS.grappling_hook = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-0.32 + dna.tilt * 0.5);

    // Corda trançada saindo do olhal inferior
    ctx.beginPath();
    ctx.moveTo(0, 26); ctx.bezierCurveTo(-14, 34, 18, 42, -6, 48);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 7.2; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = dna.woodPal[0]; ctx.lineWidth = 4.2; ctx.stroke();

    // Haste central + olhal inferior
    ctx.fillStyle = makeMetalGrad(ctx, -4, -36, 4, 22, p.mat);
    ctx.fillRect(-4, -34, 8, 52);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.0;
    ctx.strokeRect(-4, -34, 8, 52);
    ctx.beginPath(); ctx.arc(0, 24, 8, 0, Math.PI * 2);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 5.5; ctx.stroke();
    ctx.strokeStyle = p.mat.base; ctx.lineWidth = 2.8; ctx.stroke();

    // Garras laterais curvas e farpadas
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 3, -34);
      ctx.bezierCurveTo(dir * 24, -44, dir * 40, -16, dir * 24, 4);
      ctx.lineTo(dir * 20, -6);
      ctx.bezierCurveTo(dir * 27, -18, dir * 18, -32, dir * 3, -24);
      ctx.closePath();
      ctx.fillStyle = makeMetalGrad(ctx, dir * 3, -40, dir * 36, 4, p.mat);
      ctx.fill(); inkStroke(ctx, 2.1);
    });

    // Garra frontal central (perspectiva)
    ctx.beginPath();
    ctx.moveTo(-4, -34); ctx.quadraticCurveTo(0, -46, 4, -34);
    ctx.lineTo(5, -14); ctx.lineTo(0, -4); ctx.lineTo(-5, -14); ctx.closePath();
    ctx.fillStyle = p.mat.light; ctx.fill(); inkStroke(ctx, 1.9);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. ALGEMAS / GRILHÕES COM CORRENTE (duas argolas + elos de ferro)
     -------------------------------------------------------------------------- */
  DRAWERS.manacles_chain = function (ctx, p) {
    ctx.save();
    ctx.translate(64, 64);

    // Corrente ligando as duas algemas
    [[-8, -2, 0.3], [0, 0, -0.35], [8, 2, 0.3]].forEach(([ex, ey, rot]) => {
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(rot);
      ctx.beginPath(); ctx.ellipse(0, 0, 9, 4.5, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 5.2; ctx.stroke();
      ctx.strokeStyle = p.mat.base; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.restore();
    });

    const drawCuff = (cx, cy, rot) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      // Aro grosso da algema
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 10; ctx.stroke();
      ctx.strokeStyle = p.mat.base; ctx.lineWidth = 6.2; ctx.stroke();
      ctx.strokeStyle = p.mat.light; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, 0, 19.5, Math.PI * 0.9, Math.PI * 1.6); ctx.stroke();

      // Bloco da fechadura com buraco de chave
      rrPath(ctx, -7, -23, 14, 10, 2);
      ctx.fillStyle = p.mat.dark; ctx.fill(); inkStroke(ctx, 1.7);
      ctx.fillStyle = "#120b09";
      ctx.beginPath(); ctx.arc(0, -18, 2.1, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };

    drawCuff(-22, -16, -0.4);
    drawCuff(22, 16, 0.4);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. VELA / CANDELABRO (cera derretendo, castiçal de latão & chama viva)
     -------------------------------------------------------------------------- */
  DRAWERS.candle_candelabra = function (ctx, p) {
    const dna = p.dna;
    const nm = norm((p.item && p.item.name) || "");
    const isTriple = /\b(candelabro|castical)\b/.test(nm) || dna.variant % 3 === 0;
    const brass = p.grau >= 1 ? "#eab308" : "#d4a443";
    const flameMain = p.elem ? p.elem.main : "#f97316";
    const flameHi = p.elem ? p.elem.light : "#fef08a";
    ctx.save();
    ctx.translate(64, 70);

    const drawCandleUnit = (cx, cy, w, h) => {
      // Corpo da vela de cera
      rrPath(ctx, cx - w / 2, cy - h, w, h, 2.5);
      ctx.fillStyle = "#f7eed6"; ctx.fill(); inkStroke(ctx, 1.8);
      // Cera escorrendo na borda
      ctx.beginPath();
      ctx.moveTo(cx - w / 2, cy - h + 2);
      ctx.quadraticCurveTo(cx - w / 4, cy - h + 11, cx, cy - h + 5);
      ctx.quadraticCurveTo(cx + w / 3, cy - h + 14, cx + w / 2, cy - h + 3);
      ctx.lineTo(cx + w / 2, cy - h); ctx.lineTo(cx - w / 2, cy - h); ctx.closePath();
      ctx.fillStyle = "#ffffff"; ctx.fill();
      // Pavio + chama em 2 camadas
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx, cy - h); ctx.lineTo(cx, cy - h - 5); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - h - 22);
      ctx.quadraticCurveTo(cx + 8, cy - h - 10, cx, cy - h - 4);
      ctx.quadraticCurveTo(cx - 8, cy - h - 10, cx, cy - h - 22);
      ctx.fillStyle = flameMain; ctx.fill(); inkStroke(ctx, 1.4);
      ctx.beginPath();
      ctx.moveTo(cx, cy - h - 16);
      ctx.quadraticCurveTo(cx + 3.5, cy - h - 9, cx, cy - h - 5);
      ctx.quadraticCurveTo(cx - 3.5, cy - h - 9, cx, cy - h - 16);
      ctx.fillStyle = flameHi; ctx.fill();
    };

    if (isTriple) {
      // Braços curvos de candelabro
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-26, -8); ctx.quadraticCurveTo(-26, 12, 0, 12); ctx.quadraticCurveTo(26, 12, 26, -8); ctx.stroke();
      ctx.strokeStyle = brass; ctx.lineWidth = 3.2; ctx.stroke();
      // Base
      ctx.beginPath(); ctx.moveTo(-18, 32); ctx.lineTo(18, 32); ctx.lineTo(6, 20); ctx.lineTo(3, -8); ctx.lineTo(-3, -8); ctx.lineTo(-6, 20); ctx.closePath();
      ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 2.0);
      drawCandleUnit(-26, -8, 9, 20);
      drawCandleUnit(26, -8, 9, 20);
      drawCandleUnit(0, -10, 10, 24);
    } else {
      // Alça de dedo + pires de latão
      ctx.beginPath(); ctx.arc(24, 18, 9, -Math.PI * 0.6, Math.PI * 0.6);
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 5; ctx.stroke();
      ctx.strokeStyle = brass; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 24, 28, 9, 0, 0, Math.PI * 2);
      ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 2.2);
      drawCandleUnit(0, 22, 16, 44);
    }
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. CANTIL / ODRE (cantil com cintas cruzadas ou odre curvo de couro)
     -------------------------------------------------------------------------- */
  DRAWERS.waterskin_canteen = function (ctx, p) {
    const dna = p.dna;
    const nm = norm((p.item && p.item.name) || "");
    const isSkin = /\b(odre|waterskin)\b/.test(nm) || (!/\bcantil\b/.test(nm) && dna.variant % 2 === 1);
    ctx.save();
    ctx.translate(64, 66);

    if (isSkin) {
      // Odre em formato de gota curva costurada
      ctx.beginPath();
      ctx.moveTo(10, -34);
      ctx.quadraticCurveTo(26, -24, 22, 4);
      ctx.bezierCurveTo(18, 30, -16, 38, -28, 16);
      ctx.bezierCurveTo(-36, -2, -16, -22, 2, -34);
      ctx.closePath();
      ctx.fillStyle = makeWoodGrad(ctx, -30, -30, 26, 32, dna);
      ctx.fill(); inkStroke(ctx, 2.3);
      drawLeatherStitching(ctx, -22, 14, 16, 6);

      // Bocal de madeira + rolha + cordão
      rrPath(ctx, -1, -42, 12, 10, 2);
      ctx.fillStyle = "#5c341d"; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.fillStyle = "#c6923a"; ctx.fillRect(1, -47, 8, 6); ctx.strokeRect(1, -47, 8, 6);
      ctx.restore();
      return;
    }

    // Cantil redondo de aventura com cintas cruzadas e tampa
    ctx.fillStyle = dna.trimColor;
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.9;
    rrPath(ctx, -7, -42, 14, 12, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#92400e"; ctx.fillRect(-5, -47, 10, 6); ctx.strokeRect(-5, -47, 10, 6);

    ctx.beginPath(); ctx.arc(0, 2, 31, 0, Math.PI * 2);
    ctx.fillStyle = makeWoodGrad(ctx, -31, -29, 31, 33, dna);
    ctx.fill(); inkStroke(ctx, 2.4);

    // Cintas cruzadas de couro
    ctx.save();
    ctx.beginPath(); ctx.arc(0, 2, 30, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = dna.wrapColor; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(26, 28); ctx.moveTo(26, -24); ctx.lineTo(-26, 28); ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, 2, 31, 0, Math.PI * 2); inkStroke(ctx, 2.2);

    // Fivela central
    ctx.beginPath(); ctx.arc(0, 2, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = dna.trimColor; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. JARRO / ÂNFORA (cerâmica terracota/esmaltada, alças & faixa pintada)
     -------------------------------------------------------------------------- */
  DRAWERS.jug_amphora = function (ctx, p) {
    const dna = p.dna;
    const clay = (dna.sem && dna.sem.colorHit && dna.sem.colorHit.hex) || (dna.variant % 2 === 0 ? "#b85d38" : "#9c7248");
    ctx.save();
    ctx.translate(64, 66);

    // Alças gêmeas curvas de ânfora
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 10, -28);
      ctx.bezierCurveTo(dir * 32, -30, dir * 34, -4, dir * 20, 4);
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 7; ctx.stroke();
      ctx.strokeStyle = shadeHex(clay, -0.15); ctx.lineWidth = 3.8; ctx.stroke();
    });

    // Corpo da ânfora/jarro
    const amphPath = () => {
      ctx.beginPath();
      ctx.moveTo(-13, -36); ctx.lineTo(13, -36);
      ctx.lineTo(10, -20);
      ctx.bezierCurveTo(28, -12, 28, 16, 12, 30);
      ctx.lineTo(14, 36); ctx.lineTo(-14, 36); ctx.lineTo(-12, 30);
      ctx.bezierCurveTo(-28, 16, -28, -12, -10, -20);
      ctx.closePath();
    };
    amphPath();
    const cg = ctx.createLinearGradient(-26, 0, 26, 0);
    cg.addColorStop(0, shadeHex(clay, 0.3));
    cg.addColorStop(0.5, clay);
    cg.addColorStop(1, shadeHex(clay, -0.4));
    ctx.fillStyle = cg; ctx.fill();

    // Faixa pintada geométrica grega/medieval no bojo
    ctx.save();
    amphPath();
    ctx.clip();
    ctx.fillStyle = "#2b190d";
    ctx.fillRect(-30, -4, 60, 12);
    ctx.strokeStyle = "#f4e4c1"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let x = -28; x <= 28; x += 8) {
      ctx.moveTo(x, 2); ctx.lineTo(x + 4, -2); ctx.lineTo(x + 8, 2);
    }
    ctx.stroke();
    ctx.restore();

    amphPath();
    inkStroke(ctx, 2.2);

    // Borda superior alargada
    rrPath(ctx, -16, -40, 32, 6, 3);
    ctx.fillStyle = shadeHex(clay, 0.15); ctx.fill(); inkStroke(ctx, 1.9);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. CADEADO / FECHADURA (arco de aço, caixa rebitada & buraco de chave)
     -------------------------------------------------------------------------- */
  DRAWERS.lock_padlock = function (ctx, p) {
    const dna = p.dna;
    const bodyCol = dna.variant % 2 === 0 ? p.mat : { light: "#f3d27c", base: "#c6923a", dark: "#6f4a16" };
    ctx.save();
    ctx.translate(64, 68);

    // Arco de aço superior (manilha)
    ctx.beginPath();
    ctx.moveTo(-16, -8); ctx.lineTo(-16, -24);
    ctx.arc(0, -24, 16, Math.PI, 0);
    ctx.lineTo(16, -8);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 10.5; ctx.lineCap = "butt"; ctx.stroke();
    ctx.strokeStyle = p.mat.base; ctx.lineWidth = 6.2; ctx.stroke();
    ctx.strokeStyle = p.mat.light; ctx.lineWidth = 1.6; ctx.stroke();

    // Corpo pesado do cadeado
    rrPath(ctx, -28, -10, 56, 44, 7);
    ctx.fillStyle = makeMetalGrad(ctx, -28, -10, 28, 34, bodyCol);
    ctx.fill(); inkStroke(ctx, 2.4);

    // Moldura interna + 4 rebites nos cantos
    rrPath(ctx, -22, -4, 44, 32, 4);
    ctx.strokeStyle = "rgba(34,20,11,0.35)"; ctx.lineWidth = 1.6; ctx.stroke();
    [[-21, -3], [21, -3], [-21, 27], [21, 27]].forEach(([rx, ry]) => {
      ctx.beginPath(); ctx.arc(rx, ry, 2.2, 0, Math.PI * 2); ctx.fillStyle = "#22140b"; ctx.fill();
    });

    // Buraco de chave clássico
    ctx.fillStyle = "#160e0a";
    ctx.beginPath(); ctx.arc(0, 7, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-3, 9); ctx.lineTo(3, 9); ctx.lineTo(5, 22); ctx.lineTo(-5, 22); ctx.closePath(); ctx.fill();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. PITONS / ESTREPES (3 estrepes tetraédricos ou par de pitons de escalada)
     -------------------------------------------------------------------------- */
  DRAWERS.piton_caltrops = function (ctx, p) {
    const dna = p.dna;
    const nm = norm((p.item && p.item.name) || "");
    const isPiton = /\b(piton|prego|cravo|spike)\b/.test(nm) || (!/\b(estrepe|caltrop)\b/.test(nm) && dna.variant % 2 === 1);
    ctx.save();
    ctx.translate(64, 64);

    if (isPiton) {
      // Par de pitons de escalada cruzados com olhal
      [[-10, 0, -0.45], [10, 2, 0.38]].forEach(([ox, oy, rot]) => {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(rot);
        // Lâmina cônica perfurante
        ctx.beginPath();
        ctx.moveTo(-5, -18); ctx.lineTo(5, -18); ctx.lineTo(2, 34); ctx.lineTo(0, 42); ctx.lineTo(-2, 34); ctx.closePath();
        ctx.fillStyle = makeMetalGrad(ctx, -5, 0, 5, 0, p.mat);
        ctx.fill(); inkStroke(ctx, 2.0);
        // Cabeça de batida + olhal lateral
        rrPath(ctx, -8, -26, 16, 9, 2);
        ctx.fillStyle = p.mat.dark; ctx.fill(); inkStroke(ctx, 1.8);
        ctx.beginPath(); ctx.arc(10, -18, 6, 0, Math.PI * 2);
        ctx.strokeStyle = "#22140b"; ctx.lineWidth = 4.6; ctx.stroke();
        ctx.strokeStyle = dna.trimColor; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
      return;
    }

    // 3 Estrepes metálicos (caltrops de 4 pontas) espalhados
    const drawCaltrop = (cx, cy, sc) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sc, sc);
      // 3 pernas inferiores + 1 espigão vertical
      const legs = [[0, -24], [-20, 14], [20, 14], [0, 18]];
      legs.forEach(([lx, ly]) => {
        ctx.beginPath();
        ctx.moveTo(-4, 0); ctx.lineTo(lx, ly); ctx.lineTo(4, 0); ctx.closePath();
        ctx.fillStyle = makeMetalGrad(ctx, -12, -20, 12, 16, p.mat);
        ctx.fill(); inkStroke(ctx, 1.8);
      });
      ctx.beginPath(); ctx.arc(0, 2, 6, 0, Math.PI * 2);
      ctx.fillStyle = p.mat.dark; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.restore();
    };

    drawCaltrop(-20, -12, 0.78);
    drawCaltrop(22, -8, 0.76);
    drawCaltrop(0, 18, 1.0);
    ctx.restore();
  };

  art.registerDrawers(DRAWERS, LABELS, {
    id: "items_pack_2",
    label: "Pack 2: Escrita, Estudo, Navegação & Acampamento (+20)",
    version: "7.4.0"
  });
})(window);
