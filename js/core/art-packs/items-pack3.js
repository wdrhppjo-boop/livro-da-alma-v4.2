/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 1, ENTREGA 1.4: PACK 3 DE SILHUETAS DE ITENS
   (RELÍQUIAS, OCULTISMO, ITENS MARAVILHOSOS, MAGIA & TESOUROS — +20 ARTES)
   Arquivo: js/core/art-packs/items-pack3.js
   Registro automático via: window.LIVRO_ALMA_ART.registerDrawers(...)
   Silhuetas incluídas (20):
     skull_relic, idol_statuette, dice_cards, coin_pouch, feather_plume,
     horn_trumpet, mystic_eye, dark_heart, carpet_rug, broom_flying,
     horseshoe_saddle, boat_folding, lantern_bullseye, censer_incense,
     crystal_cluster, holy_symbol, harp_lyre, bag_holding,
     figurine_wondrous, elixir_decanter
   ============================================================================ */

(function (global) {
  "use strict";

  const art = global.LIVRO_ALMA_ART;
  if (!art || typeof art.registerDrawers !== "function" || !art.HELPERS) return;

  const H = art.HELPERS;
  const {
    rrPath, inkStroke, makeMetalGrad, makeWoodGrad,
    drawLeatherStitching, drawWoodGrainClip, drawFabricFoldsClip,
    drawCrossHatchClip, drawAgedCracks, drawGem, drawEmblem,
    drawSparkle, shadeHex, tintHex, norm, resolvePotionColor
  } = H;

  const LABELS = {
    skull_relic:       "💀 Crânio Ritual / Relíquia Óssea",
    idol_statuette:    "🗿 Estatueta / Ídolo",
    dice_cards:        "🃏 Baralho / Tarô / Dados",
    coin_pouch:        "💰 Algibeira / Saco de Moedas",
    feather_plume:     "🪶 Pluma Mágica / Pena de Fênix",
    horn_trumpet:      "📯 Trompa / Chifre de Guerra",
    mystic_eye:        "👁️ Olho Místico / Orbe Ocular",
    dark_heart:        "🫀 Coração Sombrio / Filactéria",
    carpet_rug:        "🧞 Tapete Voador / Tapeçaria",
    broom_flying:      "🧹 Vassoura Voadora",
    horseshoe_saddle:  "🧲 Ferradura / Sela",
    boat_folding:      "⛵ Barco Dobrável / Embarcação",
    lantern_bullseye:  "🔦 Lanterna Furta-Fogo / Focal",
    censer_incense:    "🪔 Incensário / Turíbulo / Braseiro",
    crystal_cluster:   "💎 Drusa de Cristais / Pedra Ioun",
    holy_symbol:       "✝️ Símbolo Sagrado / Relicário",
    harp_lyre:         "🎵 Harpa / Lira",
    bag_holding:       "🎒 Bolsa de Carga / Saco Dimensional",
    figurine_wondrous: "🦁 Figurinha Maravilhosa",
    elixir_decanter:   "🏺 Decanter / Garrafa Interminável"
  };

  const DRAWERS = {};

  /* --------------------------------------------------------------------------
     1. CRÂNIO RITUAL / RELÍQUIA ÓSSEA (osso gravado, gemas nas órbitas & runas)
     -------------------------------------------------------------------------- */
  DRAWERS.skull_relic = function (ctx, p) {
    const dna = p.dna;
    const glow = p.elem ? p.elem.main : dna.gemColor;
    const boneBase = dna.variant % 3 === 0 ? "#e8dec6" : (dna.variant % 3 === 1 ? "#d6cbb2" : "#cbd5e1");
    ctx.save();
    ctx.translate(64, 66);

    // Base / pedestal ritual discreto ou aura de fumaça
    ctx.beginPath();
    ctx.ellipse(0, 32, 26, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = dna.trimColor;
    ctx.fill(); inkStroke(ctx, 2.0);

    // Crânio anatômico (calota + zigomas + maxilar)
    ctx.beginPath();
    ctx.arc(0, -10, 26, Math.PI * 0.82, Math.PI * 2.18);
    ctx.quadraticCurveTo(28, 6, 18, 13);
    ctx.lineTo(15, 29);
    ctx.quadraticCurveTo(0, 34, -15, 29);
    ctx.lineTo(-18, 13);
    ctx.quadraticCurveTo(-28, 6, -22, 4);
    ctx.closePath();
    const bg = ctx.createRadialGradient(-8, -18, 4, 0, -4, 34);
    bg.addColorStop(0, "#fdfaf2");
    bg.addColorStop(0.55, boneBase);
    bg.addColorStop(1, shadeHex(boneBase, -0.35));
    ctx.fillStyle = bg;
    ctx.fill(); inkStroke(ctx, 2.3);

    // Fissura craniana + runa gravada na testa
    ctx.strokeStyle = "rgba(34,20,11,0.48)"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-14, -30); ctx.lineTo(-9, -22); ctx.lineTo(-12, -16); ctx.stroke();
    drawEmblem(ctx, 0, -22, 5.8, dna.emblemType, p.elem ? p.elem.main : "#5c3d22");

    // Órbitas oculares profundas com brilho arcano / gemas
    [-10, 10].forEach((ex) => {
      ctx.beginPath();
      ctx.ellipse(ex, -2, 7.2, 6.2, ex < 0 ? -0.15 : 0.15, 0, Math.PI * 2);
      ctx.fillStyle = "#160d0a"; ctx.fill(); inkStroke(ctx, 1.4);
      ctx.beginPath(); ctx.arc(ex, -2, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = glow; ctx.fill();
      ctx.beginPath(); ctx.arc(ex - 1, -3, 1.2, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.fill();
    });

    // Fossa nasal invertida
    ctx.beginPath();
    ctx.moveTo(0, 4); ctx.lineTo(3.5, 13); ctx.lineTo(0, 11.5); ctx.lineTo(-3.5, 13); ctx.closePath();
    ctx.fillStyle = "#160d0a"; ctx.fill();

    // Arcada dentária detalhada
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-12, 22); ctx.quadraticCurveTo(0, 25, 12, 22); ctx.stroke();
    [-9, -4.5, 0, 4.5, 9].forEach((tx) => {
      ctx.beginPath(); ctx.moveTo(tx, 18); ctx.lineTo(tx, 27); ctx.stroke();
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. ESTATUETA / ÍDOLO ANTIGO (ouro/jade/obsidiana esculpido com pedestal)
     -------------------------------------------------------------------------- */
  DRAWERS.idol_statuette = function (ctx, p) {
    const dna = p.dna;
    const matCol = (dna.sem && dna.sem.colorHit && dna.sem.colorHit.hex) ||
      (dna.variant % 3 === 0 ? "#d4a443" : (dna.variant % 3 === 1 ? "#15803d" : "#64748b"));
    const matPal = { light: shadeHex(matCol, 0.38), base: matCol, dark: shadeHex(matCol, -0.42) };
    ctx.save();
    ctx.translate(64, 66);

    // Pedestal escalonado em 2 degraus
    rrPath(ctx, -26, 26, 52, 10, 2);
    ctx.fillStyle = shadeHex(matCol, -0.25); ctx.fill(); inkStroke(ctx, 2.1);
    rrPath(ctx, -20, 18, 40, 9, 2);
    ctx.fillStyle = matCol; ctx.fill(); inkStroke(ctx, 2.0);

    // Corpo monolítico esculpido com braços cruzados
    ctx.beginPath();
    ctx.moveTo(-17, 18);
    ctx.lineTo(-21, -8);
    ctx.quadraticCurveTo(-18, -22, -11, -24);
    ctx.lineTo(11, -24);
    ctx.quadraticCurveTo(18, -22, 21, -8);
    ctx.lineTo(17, 18);
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -21, -24, 21, 18, matPal);
    ctx.fill(); inkStroke(ctx, 2.2);

    // Cabeça / cocar ancestral
    ctx.beginPath();
    ctx.moveTo(-15, -22); ctx.lineTo(-20, -36); ctx.lineTo(-8, -32);
    ctx.lineTo(0, -44); ctx.lineTo(8, -32); ctx.lineTo(20, -36);
    ctx.lineTo(15, -22); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -20, -44, 20, -22, matPal);
    ctx.fill(); inkStroke(ctx, 2.1);

    // Olhos incrustados de gema
    const eyeCol = p.elem ? p.elem.main : dna.gemColor;
    drawGem(ctx, -6, -15, 3.2, 0, eyeCol);
    drawGem(ctx, 6, -15, 3.2, 0, eyeCol);

    // Entalhes geométricos no peito e braços
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-15, 0); ctx.lineTo(0, 7); ctx.lineTo(15, 0);
    ctx.moveTo(-13, 8); ctx.lineTo(13, 8);
    ctx.stroke();
    drawGem(ctx, 0, -2, 4.2, dna.gemShape, eyeCol);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. BARALHO / TARÔ / DADOS (leque de 3 cartas arcanas + d20 facetado)
     -------------------------------------------------------------------------- */
  DRAWERS.dice_cards = function (ctx, p) {
    const dna = p.dna;
    const backCol = p.elem ? p.elem.dark : dna.clothColor;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 66);

    const drawCard = (ox, oy, rot, isFront) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      rrPath(ctx, -17, -28, 34, 52, 4);
      ctx.fillStyle = isFront ? "#f8f0dc" : backCol;
      ctx.fill(); inkStroke(ctx, 2.0);
      rrPath(ctx, -13, -24, 26, 44, 2);
      ctx.strokeStyle = trim; ctx.lineWidth = 1.5; ctx.stroke();
      if (isFront) {
        drawEmblem(ctx, 0, -2, 10, dna.emblemType, p.elem ? p.elem.main : backCol);
        ctx.fillStyle = backCol;
        ctx.beginPath(); ctx.arc(-9, -19, 2, 0, Math.PI * 2); ctx.arc(9, 15, 2, 0, Math.PI * 2); ctx.fill();
      } else {
        drawEmblem(ctx, 0, -2, 8, (dna.emblemType + 2) % 8, trim);
      }
      ctx.restore();
    };

    drawCard(-14, -4, -0.32, false);
    drawCard(12, -2, 0.28, false);
    drawCard(-1, -6, 0.02, true);

    // Dado icosaédrico (d20) na base direita
    ctx.save();
    ctx.translate(22, 20);
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      if (i === 0) ctx.moveTo(Math.cos(a) * 15, Math.sin(a) * 15);
      else ctx.lineTo(Math.cos(a) * 15, Math.sin(a) * 15);
    }
    ctx.closePath();
    ctx.fillStyle = p.elem ? p.elem.main : dna.gemColor;
    ctx.fill(); inkStroke(ctx, 2.0);
    // Triângulo interno do d20
    ctx.beginPath();
    ctx.moveTo(0, -10); ctx.lineTo(9, 6); ctx.lineTo(-9, 6); ctx.closePath();
    ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 8.5px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("20", 0, 1.5);
    ctx.restore();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. ALGIBEIRA / SACO DE MOEDAS (bolsa franzida de couro + moedas de ouro)
     -------------------------------------------------------------------------- */
  DRAWERS.coin_pouch = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 68);

    // Topo franzido da bolsa
    ctx.beginPath();
    ctx.moveTo(-12, -16); ctx.lineTo(-19, -34); ctx.lineTo(-7, -29);
    ctx.lineTo(0, -37); ctx.lineTo(7, -29); ctx.lineTo(19, -34);
    ctx.lineTo(12, -16); ctx.closePath();
    ctx.fillStyle = shadeHex(dna.wrapColor, 0.16); ctx.fill(); inkStroke(ctx, 2.1);

    // Corpo bojudo da algibeira
    const pouchPath = () => {
      ctx.beginPath();
      ctx.moveTo(-12, -16);
      ctx.bezierCurveTo(-34, -4, -34, 28, 0, 30);
      ctx.bezierCurveTo(34, 28, 34, -4, 12, -16);
      ctx.closePath();
    };
    pouchPath();
    const pg = ctx.createRadialGradient(-8, 0, 4, 0, 8, 34);
    pg.addColorStop(0, shadeHex(dna.wrapColor, 0.3));
    pg.addColorStop(0.55, dna.wrapColor);
    pg.addColorStop(1, shadeHex(dna.wrapColor, -0.4));
    ctx.fillStyle = pg; ctx.fill();
    ctx.save(); pouchPath(); ctx.clip(); drawFabricFoldsClip(ctx, -28, -14, 56, 44, 4); ctx.restore();
    pouchPath();
    inkStroke(ctx, 2.3);

    // Cordão dourado amarrado no pescoço da bolsa
    rrPath(ctx, -14, -19, 28, 6, 3);
    ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.strokeStyle = "#d4a443"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-10, -14); ctx.quadraticCurveTo(-20, -4, -15, 6); ctx.stroke();

    // Pilha de moedas de ouro brilhantes na base direita
    [[14, 26], [24, 29], [19, 21], [-20, 27]].forEach(([cx, cy]) => {
      ctx.beginPath(); ctx.ellipse(cx, cy, 8.5, 4.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#eab308"; ctx.fill(); inkStroke(ctx, 1.6);
      ctx.beginPath(); ctx.ellipse(cx, cy - 1.5, 6, 2.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#fef08a"; ctx.fill();
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. PLUMA MÁGICA / PENA DE FÊNIX (pena exuberante em gradiente + brilho)
     -------------------------------------------------------------------------- */
  DRAWERS.feather_plume = function (ctx, p) {
    const dna = p.dna;
    const cMain = p.elem ? p.elem.main : dna.gemColor;
    const cHi = p.elem ? p.elem.light : shadeHex(cMain, 0.52);
    const cDark = p.elem ? p.elem.dark : shadeHex(cMain, -0.36);
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(0.45 + dna.tilt * 0.5);

    // Contorno elegante da pluma com 3 entalhes naturais
    ctx.beginPath();
    ctx.moveTo(0, 24);
    ctx.bezierCurveTo(-18, 12, -24, -12, -12, -26);
    ctx.lineTo(-5, -22);
    ctx.lineTo(-14, -32);
    ctx.bezierCurveTo(-12, -44, -4, -50, 0, -54);
    ctx.bezierCurveTo(8, -48, 18, -36, 17, -20);
    ctx.lineTo(8, -16);
    ctx.lineTo(16, -10);
    ctx.bezierCurveTo(16, 6, 10, 18, 0, 24);
    ctx.closePath();

    const fg = ctx.createLinearGradient(0, -54, 0, 26);
    fg.addColorStop(0, cHi);
    fg.addColorStop(0.5, cMain);
    fg.addColorStop(1, cDark);
    ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.1);

    // Olho ornamental tipo pavão/fênix próximo à ponta
    ctx.beginPath(); ctx.ellipse(0, -34, 6, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#fef9c3"; ctx.fill(); inkStroke(ctx, 1.2);
    ctx.beginPath(); ctx.ellipse(0, -34, 3, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = cDark; ctx.fill();

    // Estrias finas das barbas
    ctx.strokeStyle = "rgba(255,255,255,0.42)"; ctx.lineWidth = 1.1;
    for (let y = -18; y <= 14; y += 7) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(-11, y - 5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(11, y - 4); ctx.stroke();
    }

    // Ráquis central + cálamo inferior
    ctx.beginPath(); ctx.moveTo(0, -48); ctx.quadraticCurveTo(-2, 0, 0, 44);
    ctx.strokeStyle = "#f5ebd4"; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.4; ctx.stroke();

    drawSparkle(ctx, 16, -34, 3.8, cHi);
    drawSparkle(ctx, -18, 6, 3.0, cHi);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. TROMPA / CHIFRE DE GUERRA (chifre curvo marfim + faixas de metal + cordão)
     -------------------------------------------------------------------------- */
  DRAWERS.horn_trumpet = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);

    // Cordão de transporte pendurado
    ctx.beginPath();
    ctx.moveTo(-20, -24); ctx.quadraticCurveTo(0, 26, 26, 12);
    ctx.strokeStyle = dna.clothColor; ctx.lineWidth = 3; ctx.stroke();

    // Corpo curvo do chifre (bocal à esquerda superior -> campana larga à direita inferior)
    const hornPath = () => {
      ctx.beginPath();
      ctx.moveTo(-36, -24);
      ctx.bezierCurveTo(-18, -32, 22, -14, 36, 14);
      ctx.quadraticCurveTo(28, 30, 12, 34);
      ctx.bezierCurveTo(6, 10, -14, -8, -36, -16);
      ctx.closePath();
    };
    hornPath();
    const hg = ctx.createLinearGradient(-36, -24, 34, 30);
    hg.addColorStop(0, "#4a3320");
    hg.addColorStop(0.45, "#cdb892");
    hg.addColorStop(1, "#f5ecd6");
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.3);

    // Abertura escura da campana
    ctx.beginPath(); ctx.ellipse(25, 24, 7, 13, 0.72, 0, Math.PI * 2);
    ctx.fillStyle = "#22140b"; ctx.fill();
    ctx.strokeStyle = trim; ctx.lineWidth = 3.2; ctx.stroke();

    // Faixas metálicas gravadas abraçando o chifre
    ctx.save();
    hornPath();
    ctx.clip();
    ctx.strokeStyle = trim; ctx.lineWidth = 7.5;
    ctx.beginPath(); ctx.moveTo(-18, -32); ctx.lineTo(-10, -4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, -18); ctx.lineTo(-2, 16); ctx.stroke();
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-21, -32); ctx.lineTo(-13, -4); ctx.moveTo(-15, -32); ctx.lineTo(-7, -4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(3, -18); ctx.lineTo(-5, 16); ctx.moveTo(9, -18); ctx.lineTo(1, 16); ctx.stroke();
    ctx.restore();

    // Bocal metálico
    rrPath(ctx, -40, -25, 7, 10, 2);
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. OLHO MÍSTICO / ORBE OCULAR (moldura dourada alada + íris detalhada)
     -------------------------------------------------------------------------- */
  DRAWERS.mystic_eye = function (ctx, p) {
    const dna = p.dna;
    const iris = p.elem ? p.elem.main : dna.gemColor;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);

    // Raios arcanos discretos ao redor
    ctx.strokeStyle = trim; ctx.lineWidth = 1.8;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const r0 = 26;
      const r1 = i % 2 === 0 ? 44 : 36;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 * 0.72);
      ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1 * 0.72);
      ctx.stroke();
    }

    // Moldura amendoada dourada
    ctx.beginPath();
    ctx.moveTo(-42, 0);
    ctx.quadraticCurveTo(0, -32, 42, 0);
    ctx.quadraticCurveTo(0, 32, -42, 0);
    ctx.closePath();
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 2.3);

    // Esclera
    const scleraPath = () => {
      ctx.beginPath();
      ctx.moveTo(-34, 0);
      ctx.quadraticCurveTo(0, -24, 34, 0);
      ctx.quadraticCurveTo(0, 24, -34, 0);
      ctx.closePath();
    };
    scleraPath();
    const sg = ctx.createRadialGradient(0, 0, 8, 0, 0, 34);
    sg.addColorStop(0, "#ffffff");
    sg.addColorStop(0.75, "#f1e8d6");
    sg.addColorStop(1, "#c7bba6");
    ctx.fillStyle = sg; ctx.fill();

    // Íris + pupila recortadas dentro da esclera
    ctx.save();
    scleraPath();
    ctx.clip();
    ctx.beginPath(); ctx.arc(0, 0, 15.5, 0, Math.PI * 2);
    const ig = ctx.createRadialGradient(-3, -3, 2, 0, 0, 16);
    ig.addColorStop(0, shadeHex(iris, 0.48));
    ig.addColorStop(0.55, iris);
    ig.addColorStop(1, shadeHex(iris, -0.5));
    ctx.fillStyle = ig; ctx.fill(); inkStroke(ctx, 1.6);

    // Pupila (fendida se dracônico/sombrio, redonda nos demais)
    ctx.fillStyle = "#120a08";
    if (dna.variant % 2 === 0 || (dna.sem && (dna.sem.motif === "dragon" || dna.sem.motif === "infernal"))) {
      ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 11.5, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(0, 0, 6.2, 0, Math.PI * 2); ctx.fill();
    }

    // Brilho úmido
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath(); ctx.arc(-5, -5, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(5, 4, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    scleraPath();
    inkStroke(ctx, 2.0);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. CORAÇÃO SOMBRIO / FILACTÉRIA (coração cristalino preso em gaiola de ferro)
     -------------------------------------------------------------------------- */
  DRAWERS.dark_heart = function (ctx, p) {
    const dna = p.dna;
    const core = p.elem ? p.elem.main : "#dc2626";
    const cage = p.grau >= 1 ? "#eab308" : "#4b5563";
    ctx.save();
    ctx.translate(64, 66);

    // Coração estilizado pulsante
    ctx.beginPath();
    ctx.moveTo(0, 34);
    ctx.bezierCurveTo(-36, 14, -36, -24, -14, -28);
    ctx.bezierCurveTo(-4, -30, 0, -18, 0, -14);
    ctx.bezierCurveTo(0, -18, 4, -30, 14, -28);
    ctx.bezierCurveTo(36, -24, 36, 14, 0, 34);
    ctx.closePath();

    const hg = ctx.createRadialGradient(-8, -8, 4, 0, 2, 34);
    hg.addColorStop(0, shadeHex(core, 0.55));
    hg.addColorStop(0.5, core);
    hg.addColorStop(1, shadeHex(core, -0.58));
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.3);

    // Gaiola de filactéria / bandas metálicas envolvendo o coração
    ctx.strokeStyle = cage; ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(-25, -4); ctx.quadraticCurveTo(0, 8, 25, -4);
    ctx.moveTo(-18, 14); ctx.quadraticCurveTo(0, 22, 18, 14);
    ctx.moveTo(0, -16); ctx.lineTo(0, 34);
    ctx.stroke();

    // Contorno escuro fino nas bandas
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-25, -6); ctx.quadraticCurveTo(0, 6, 25, -6);
    ctx.moveTo(-25, -2); ctx.quadraticCurveTo(0, 10, 25, -2);
    ctx.stroke();

    // Coroa de selo no topo + reflexo luminoso
    drawGem(ctx, 0, -2, 5.5, 1, shadeHex(core, 0.35));
    drawSparkle(ctx, -12, -14, 3.2, "#ffffff");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. TAPETE VOADOR / TAPEÇARIA (perspectiva ondulada, bordado & franjas)
     -------------------------------------------------------------------------- */
  DRAWERS.carpet_rug = function (ctx, p) {
    const dna = p.dna;
    const baseCol = p.elem ? p.elem.main : dna.clothColor;
    const gold = "#eab308";
    ctx.save();
    ctx.translate(64, 66);

    // Franjas douradas nas duas extremidades
    ctx.strokeStyle = "#f4e4c1"; ctx.lineWidth = 2.0;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(-36 + i * 2.5, 12 + i * 3.5); ctx.lineTo(-44 + i * 2.5, 16 + i * 3.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(36 + i * 2.5, -18 + i * 3.5); ctx.lineTo(44 + i * 2.5, -22 + i * 3.5); ctx.stroke();
    }

    // Corpo ondulado do tapete em perspectiva isométrica
    const rugPath = () => {
      ctx.beginPath();
      ctx.moveTo(-40, 6);
      ctx.bezierCurveTo(-18, -8, 6, -34, 30, -28);
      ctx.lineTo(42, -6);
      ctx.bezierCurveTo(18, 2, -6, 28, -28, 26);
      ctx.closePath();
    };
    rugPath();
    const rg = ctx.createLinearGradient(-40, 20, 42, -26);
    rg.addColorStop(0, shadeHex(baseCol, -0.25));
    rg.addColorStop(0.5, baseCol);
    rg.addColorStop(1, shadeHex(baseCol, 0.25));
    ctx.fillStyle = rg; ctx.fill(); inkStroke(ctx, 2.3);

    // Borda interna dourada e medalhão central em losango
    ctx.save();
    rugPath();
    ctx.clip();
    ctx.strokeStyle = gold; ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-32, 6); ctx.bezierCurveTo(-14, -5, 6, -26, 26, -21);
    ctx.lineTo(34, -7); ctx.bezierCurveTo(14, 0, -6, 20, -24, 19); ctx.closePath();
    ctx.stroke();

    // Medalhão central
    ctx.fillStyle = shadeHex(baseCol, -0.35);
    ctx.beginPath();
    ctx.moveTo(-14, 2); ctx.lineTo(2, -10); ctx.lineTo(16, -2); ctx.lineTo(0, 10); ctx.closePath();
    ctx.fill(); ctx.strokeStyle = gold; ctx.lineWidth = 1.6; ctx.stroke();
    drawGem(ctx, 1, 0, 3.8, 1, p.elem ? p.elem.light : gold);
    ctx.restore();

    // Borlas nos 4 cantos
    [[-39, 6], [-28, 26], [30, -28], [42, -6]].forEach(([tx, ty]) => {
      ctx.beginPath(); ctx.arc(tx, ty, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 1.3);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. VASSOURA VOADORA (cabo retorcido de madeira, cerdas amarradas & estrelas)
     -------------------------------------------------------------------------- */
  DRAWERS.broom_flying = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.clothColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.5);

    // Cabo de madeira orgânico levemente sinuoso
    ctx.beginPath();
    ctx.moveTo(-3.5, -48);
    ctx.quadraticCurveTo(2, -16, -3, 14);
    ctx.lineTo(3.5, 14);
    ctx.quadraticCurveTo(8, -16, 3.5, -48);
    ctx.closePath();
    ctx.fillStyle = makeWoodGrad(ctx, -4, -48, 6, 14, dna);
    ctx.fill(); inkStroke(ctx, 2.1);

    // Ramo de cerdas de palha/vime em leque na base
    ctx.beginPath();
    ctx.moveTo(-7, 12);
    ctx.quadraticCurveTo(-20, 28, -16, 48);
    ctx.lineTo(-6, 44); ctx.lineTo(0, 50); ctx.lineTo(6, 44); ctx.lineTo(16, 48);
    ctx.quadraticCurveTo(20, 28, 7, 12);
    ctx.closePath();
    const bg = ctx.createLinearGradient(-18, 12, 18, 48);
    bg.addColorStop(0, "#e2c07a");
    bg.addColorStop(0.55, "#b98e46");
    bg.addColorStop(1, "#7c5922");
    ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.2);

    // Linhas das cerdas
    ctx.strokeStyle = "#5c3d16"; ctx.lineWidth = 1.2;
    [-9, -4, 0, 4, 9].forEach((bx) => {
      ctx.beginPath(); ctx.moveTo(bx * 0.5, 16); ctx.quadraticCurveTo(bx * 1.1, 32, bx * 1.3, 45); ctx.stroke();
    });

    // Amarração de fita / aro dourado
    rrPath(ctx, -9, 10, 18, 8, 3);
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.9);
    drawGem(ctx, 0, 14, 3.2, dna.gemShape, p.elem ? p.elem.light : "#eab308");

    // Rastro mágico ao redor do cabo
    drawSparkle(ctx, -16, -24, 3.8, p.elem ? p.elem.light : "#fef08a");
    drawSparkle(ctx, 18, -8, 3.2, p.elem ? p.elem.main : "#c084fc");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     11. FERRADURA / SELA (ferradura forjada com cravos ou sela de montaria)
     -------------------------------------------------------------------------- */
  DRAWERS.horseshoe_saddle = function (ctx, p) {
    const dna = p.dna;
    const nm = norm((p.item && p.item.name) || "");
    const isSaddle = /\b(sela|estribos|saddle)\b/.test(nm) && !/\b(ferradura|horseshoe)\b/.test(nm);
    ctx.save();
    ctx.translate(64, 66);

    if (isSaddle) {
      // Manta bordada sob a sela
      ctx.beginPath();
      ctx.moveTo(-34, -2); ctx.lineTo(34, -2); ctx.lineTo(30, 26); ctx.lineTo(-30, 26); ctx.closePath();
      ctx.fillStyle = dna.clothColor; ctx.fill(); inkStroke(ctx, 2.1);

      // Corpo curvo da sela de couro
      ctx.beginPath();
      ctx.moveTo(-30, -24); ctx.quadraticCurveTo(-18, -28, -14, -12);
      ctx.quadraticCurveTo(0, 0, 16, -12); ctx.quadraticCurveTo(22, -26, 32, -18);
      ctx.quadraticCurveTo(30, 10, 16, 16); ctx.lineTo(-16, 16);
      ctx.quadraticCurveTo(-32, 10, -30, -24); ctx.closePath();
      ctx.fillStyle = makeWoodGrad(ctx, -30, -24, 30, 16, dna);
      ctx.fill(); inkStroke(ctx, 2.3);
      drawLeatherStitching(ctx, -20, 8, 20, 8);

      // Estribo pendurado no centro
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, 22); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 28, 7, Math.PI, 0); ctx.lineTo(7, 32); ctx.lineTo(-7, 32); ctx.closePath();
      ctx.strokeStyle = p.mat.base; ctx.lineWidth = 3; ctx.stroke();
      ctx.restore();
      return;
    }

    // Ferradura de ferro/ouro forjada (U invertido ou para cima)
    ctx.beginPath();
    ctx.arc(0, -2, 31, Math.PI * 0.22, Math.PI * 0.78, true);
    ctx.lineTo(-22, 30);
    ctx.lineTo(-12, 26);
    ctx.arc(0, -2, 19, Math.PI * 0.74, Math.PI * 0.26, false);
    ctx.lineTo(22, 30);
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -31, -33, 31, 30, p.mat);
    ctx.fill(); inkStroke(ctx, 2.3);

    // 6 Furos de cravo quadrados ao longo da ferradura
    [-2.4, -1.9, -1.35, -0.75, -0.25, 0.25].forEach((offset, i) => {
      const a = Math.PI * (0.95 + i * 0.22);
      const hx = Math.cos(a) * 25;
      const hy = -2 + Math.sin(a) * 25;
      ctx.fillStyle = "#22140b";
      ctx.fillRect(hx - 2, hy - 2, 4, 4);
    });
    drawGem(ctx, 0, -27, 4.2, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. BARCO DOBRÁVEL / EMBARCAÇÃO (casco de carvalho, mastro, vela & ondas)
     -------------------------------------------------------------------------- */
  DRAWERS.boat_folding = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 68);

    // Mastro central
    ctx.fillStyle = dna.woodPal[2];
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
    ctx.fillRect(-2.5, -42, 5, 52); ctx.strokeRect(-2.5, -42, 5, 52);

    // Vela quadrada enfunada pelo vento + emblema
    ctx.beginPath();
    ctx.moveTo(-2, -36);
    ctx.quadraticCurveTo(26, -34, 30, -14);
    ctx.quadraticCurveTo(18, -4, -2, -2);
    ctx.quadraticCurveTo(10, -18, -2, -36);
    ctx.closePath();
    ctx.fillStyle = "#f7eed6"; ctx.fill(); inkStroke(ctx, 2.1);
    drawEmblem(ctx, 13, -18, 7, dna.emblemType, dna.clothColor);

    // Flâmula no topo do mastro
    ctx.beginPath(); ctx.moveTo(-2, -42); ctx.lineTo(-16, -38); ctx.lineTo(-2, -34); ctx.closePath();
    ctx.fillStyle = dna.clothColor; ctx.fill(); inkStroke(ctx, 1.4);

    // Casco de madeira com proa curva
    const hullPath = () => {
      ctx.beginPath();
      ctx.moveTo(-36, 4); ctx.lineTo(36, 4);
      ctx.quadraticCurveTo(28, 24, 16, 26);
      ctx.lineTo(-20, 26);
      ctx.quadraticCurveTo(-32, 22, -36, 4);
      ctx.closePath();
    };
    hullPath();
    ctx.fillStyle = makeWoodGrad(ctx, -36, 4, 36, 26, dna);
    ctx.fill();
    ctx.save(); hullPath(); ctx.clip(); drawWoodGrainClip(ctx, -36, 4, 72, 24, dna.seed); ctx.restore();
    hullPath();
    inkStroke(ctx, 2.3);

    // Escudos na amurada
    [-16, 0, 16].forEach((sx) => {
      ctx.beginPath(); ctx.arc(sx, 11, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = dna.trimColor; ctx.fill(); inkStroke(ctx, 1.3);
    });

    // Ondas azuis na base
    ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-40, 28); ctx.quadraticCurveTo(-28, 22, -16, 28);
    ctx.quadraticCurveTo(-4, 34, 8, 28); ctx.quadraticCurveTo(20, 22, 32, 28);
    ctx.quadraticCurveTo(38, 31, 42, 27);
    ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. LANTERNA FURTA-FOGO / FOCAL (corpo cilíndrico + lente + cone de luz)
     -------------------------------------------------------------------------- */
  DRAWERS.lantern_bullseye = function (ctx, p) {
    const dna = p.dna;
    const beamCol = p.elem ? p.elem.light : "#fef08a";
    const brass = p.grau >= 1 ? "#eab308" : "#c6923a";
    ctx.save();
    ctx.translate(64, 68);

    // Feixe cônico de luz projetado para a direita
    const bg = ctx.createLinearGradient(8, -2, 48, -2);
    bg.addColorStop(0, beamCol);
    bg.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = bg;
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(6, -12); ctx.lineTo(48, -32); ctx.lineTo(48, 26); ctx.lineTo(6, 10); ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    // Alça traseira
    ctx.beginPath(); ctx.arc(-26, 2, 12, Math.PI * 0.5, Math.PI * 1.5);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = brass; ctx.lineWidth = 3; ctx.stroke();

    // Chaminé cônica superior
    ctx.beginPath();
    ctx.moveTo(-22, -22); ctx.lineTo(-10, -38); ctx.lineTo(2, -38); ctx.lineTo(10, -22); ctx.closePath();
    ctx.fillStyle = "#3f3f46"; ctx.fill(); inkStroke(ctx, 2.0);

    // Corpo metálico escuro da lanterna furta-fogo
    rrPath(ctx, -26, -22, 36, 44, 5);
    ctx.fillStyle = makeMetalGrad(ctx, -26, -22, 10, 22, { light: "#64748b", base: "#334155", dark: "#18181b" });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Aro de latão e lente convexa frontal (olho-de-boi)
    ctx.beginPath(); ctx.ellipse(10, -1, 9, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 2.1);

    ctx.beginPath(); ctx.ellipse(11, -1, 6, 12, 0, 0, Math.PI * 2);
    const lg = ctx.createRadialGradient(11, -3, 1, 11, -1, 12);
    lg.addColorStop(0, "#ffffff");
    lg.addColorStop(0.55, beamCol);
    lg.addColorStop(1, p.elem ? p.elem.main : "#f59e0b");
    ctx.fillStyle = lg; ctx.fill(); inkStroke(ctx, 1.5);

    // Base
    rrPath(ctx, -28, 22, 42, 7, 2);
    ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 1.9);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. INCENSÁRIO / TURÍBULO / BRASEIRO (correntes, tigela vazada & fumaça)
     -------------------------------------------------------------------------- */
  DRAWERS.censer_incense = function (ctx, p) {
    const dna = p.dna;
    const metal = p.grau >= 1 ? "#eab308" : "#d4a443";
    const smokeCol = p.elem ? p.elem.light : "rgba(226, 232, 240, 0.78)";
    ctx.save();
    ctx.translate(64, 68);

    // Volutas de fumaça perfumada/mágica subindo
    ctx.strokeStyle = smokeCol; ctx.lineWidth = 3.2; ctx.lineCap = "round";
    ctx.globalAlpha = 0.72;
    [[-10, -8], [0, -12], [10, -6]].forEach(([sx, sy], i) => {
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(sx - 10, sy - 12, sx + 12, sy - 22, sx + (i - 1) * 6, sy - 34);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // 3 Correntes convergindo para argola superior
    ctx.strokeStyle = "#4b5563"; ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(0, -40); ctx.lineTo(-22, 0);
    ctx.moveTo(0, -40); ctx.lineTo(22, 0);
    ctx.moveTo(0, -40); ctx.lineTo(0, -14);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -43, 5, 0, Math.PI * 2);
    ctx.strokeStyle = metal; ctx.lineWidth = 2.6; ctx.stroke();

    // Cúpula perfurada do turíbulo
    ctx.beginPath();
    ctx.moveTo(-22, 0); ctx.quadraticCurveTo(0, -24, 22, 0); ctx.closePath();
    ctx.fillStyle = shadeHex(metal, 0.12); ctx.fill(); inkStroke(ctx, 2.1);
    // Fendas de brasa brilhantes na tampa
    ctx.fillStyle = p.elem ? p.elem.main : "#f97316";
    [-10, 0, 10].forEach((hx) => {
      ctx.beginPath(); ctx.ellipse(hx, -6, 2.4, 4, 0, 0, Math.PI * 2); ctx.fill();
    });

    // Tigela inferior + pé torneado
    ctx.beginPath();
    ctx.moveTo(-24, 0); ctx.lineTo(24, 0);
    ctx.quadraticCurveTo(22, 22, 0, 24);
    ctx.quadraticCurveTo(-22, 22, -24, 0); ctx.closePath();
    const cg = ctx.createLinearGradient(-24, 0, 24, 24);
    cg.addColorStop(0, shadeHex(metal, 0.35));
    cg.addColorStop(0.5, metal);
    cg.addColorStop(1, shadeHex(metal, -0.4));
    ctx.fillStyle = cg; ctx.fill(); inkStroke(ctx, 2.2);

    ctx.beginPath(); ctx.moveTo(-12, 32); ctx.lineTo(12, 32); ctx.lineTo(6, 23); ctx.lineTo(-6, 23); ctx.closePath();
    ctx.fillStyle = shadeHex(metal, -0.2); ctx.fill(); inkStroke(ctx, 1.9);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. DRUSA DE CRISTAIS / PEDRA IOUN (5 prismas hexagonais facetados)
     -------------------------------------------------------------------------- */
  DRAWERS.crystal_cluster = function (ctx, p) {
    const dna = p.dna;
    const col = p.elem ? p.elem.main : dna.gemColor;
    const hi = p.elem ? p.elem.light : shadeHex(col, 0.55);
    const dk = p.elem ? p.elem.dark : shadeHex(col, -0.42);
    ctx.save();
    ctx.translate(64, 72);

    const drawShard = (ox, oy, w, h, rot) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      // Corpo do prisma
      ctx.beginPath();
      ctx.moveTo(-w, 0); ctx.lineTo(-w, -h * 0.72); ctx.lineTo(0, -h);
      ctx.lineTo(w, -h * 0.72); ctx.lineTo(w, 0); ctx.closePath();
      const sg = ctx.createLinearGradient(-w, -h, w, 0);
      sg.addColorStop(0, hi); sg.addColorStop(0.45, col); sg.addColorStop(1, dk);
      ctx.fillStyle = sg; ctx.fill(); inkStroke(ctx, 1.9);

      // Faceta iluminada esquerda
      ctx.beginPath();
      ctx.moveTo(-w, 0); ctx.lineTo(-w, -h * 0.72); ctx.lineTo(0, -h); ctx.lineTo(0, 0); ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.48)"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(0, -h); ctx.lineTo(0, 0); ctx.stroke();
      ctx.restore();
    };

    // Base rochosa discreta
    ctx.beginPath();
    ctx.moveTo(-32, 22); ctx.lineTo(-24, 6); ctx.lineTo(24, 6); ctx.lineTo(32, 22); ctx.closePath();
    ctx.fillStyle = "#52525b"; ctx.fill(); inkStroke(ctx, 2.0);

    // 5 cristais irradiando em ângulos diferentes
    drawShard(-18, 12, 7.5, 34, -0.45);
    drawShard(18, 12, 7.5, 36, 0.42);
    drawShard(-9, 14, 9, 46, -0.18);
    drawShard(10, 14, 8.5, 42, 0.2);
    drawShard(0, 16, 11, 58, 0);

    drawSparkle(ctx, -16, -30, 3.6, "#ffffff");
    drawSparkle(ctx, 20, -24, 3.0, hi);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. SÍMBOLO SAGRADO / RELICÁRIO (cruz/sol radiante com halo & gema central)
     -------------------------------------------------------------------------- */
  DRAWERS.holy_symbol = function (ctx, p) {
    const dna = p.dna;
    const gold = "#eab308";
    const goldPal = { light: "#fef08a", base: gold, dark: "#854d0e" };
    const gem = p.elem ? p.elem.main : dna.gemColor;
    ctx.save();
    ctx.translate(64, 64);

    // Halo circular atrás da cruz/estrela
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 7.5; ctx.stroke();
    ctx.strokeStyle = gold; ctx.lineWidth = 4.2; ctx.stroke();

    // Raios diagonais curtos
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
      ctx.lineTo(Math.cos(a) * 34, Math.sin(a) * 34);
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 4.8; ctx.stroke();
      ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.2; ctx.stroke();
    }

    // Cruz pátea / estelar ornamentada
    ctx.beginPath();
    ctx.moveTo(-7, -38); ctx.lineTo(7, -38); ctx.lineTo(4, -6);
    ctx.lineTo(34, -9); ctx.lineTo(34, 5); ctx.lineTo(4, 2);
    ctx.lineTo(8, 40); ctx.lineTo(-8, 40); ctx.lineTo(-4, 2);
    ctx.lineTo(-34, 5); ctx.lineTo(-34, -9); ctx.lineTo(-4, -6);
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -34, -38, 34, 40, goldPal);
    ctx.fill(); inkStroke(ctx, 2.2);

    // Relicário central com gema sagrada
    ctx.beginPath(); ctx.arc(0, -2, 11, 0, Math.PI * 2);
    ctx.fillStyle = shadeHex(gold, -0.2); ctx.fill(); inkStroke(ctx, 1.9);
    drawGem(ctx, 0, -2, 7.5, dna.gemShape, gem);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. HARPA / LIRA (moldura curva dourada/madeira + cordas tensionadas)
     -------------------------------------------------------------------------- */
  DRAWERS.harp_lyre = function (ctx, p) {
    const dna = p.dna;
    const isLyre = /\b(lira|lyre)\b/.test(norm((p.item && p.item.name) || "")) || dna.variant % 2 === 1;
    const gold = "#d4a443";
    ctx.save();
    ctx.translate(64, 66);

    if (isLyre) {
      // Cordas verticais
      ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 1.25;
      [-10, -5, 0, 5, 10].forEach((sx) => {
        ctx.beginPath(); ctx.moveTo(sx, -28); ctx.lineTo(sx, 18); ctx.stroke();
      });

      // Travessão superior
      rrPath(ctx, -28, -32, 56, 7, 3);
      ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 2.0);

      // Braços em S da lira clássica
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 22, -26);
        ctx.bezierCurveTo(dir * 34, -14, dir * 28, 12, dir * 14, 18);
        ctx.strokeStyle = "#22140b"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = gold; ctx.lineWidth = 4.6; ctx.stroke();
      });

      // Caixa acústica na base
      rrPath(ctx, -22, 12, 44, 22, 9);
      ctx.fillStyle = makeWoodGrad(ctx, -22, 12, 22, 34, dna);
      ctx.fill(); inkStroke(ctx, 2.2);
      drawGem(ctx, 0, 23, 4.5, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
      ctx.restore();
      return;
    }

    // Harpa celta / élfica com coluna tall e braço em onda
    ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 1.2;
    [-14, -8, -2, 4, 10, 16].forEach((sx, i) => {
      const topY = -28 + i * 3.2;
      ctx.beginPath(); ctx.moveTo(sx, topY); ctx.lineTo(sx, 26 - i * 1.4); ctx.stroke();
    });

    // Corpo da harpa
    ctx.beginPath();
    ctx.moveTo(-24, 34);
    ctx.lineTo(-22, -36);
    ctx.bezierCurveTo(-4, -38, 10, -18, 28, -24);
    ctx.bezierCurveTo(32, 4, 14, 28, -24, 34);
    ctx.closePath();
    // Vazar o interior com stroke grosso na moldura
    ctx.lineWidth = 8.5; ctx.strokeStyle = "#22140b"; ctx.lineJoin = "round"; ctx.stroke();
    ctx.lineWidth = 5; ctx.strokeStyle = makeWoodGrad(ctx, -24, -36, 28, 34, dna); ctx.stroke();

    // Caixa de ressonância inclinada à direita + ponta dourada
    ctx.beginPath();
    ctx.moveTo(-24, 34); ctx.lineTo(28, -24); ctx.lineTo(32, -16); ctx.lineTo(-14, 36); ctx.closePath();
    ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 1.9);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. BOLSA DE CARGA / SACO DIMENSIONAL (bolsa com fenda estrelada arcana)
     -------------------------------------------------------------------------- */
  DRAWERS.bag_holding = function (ctx, p) {
    const dna = p.dna;
    const bagCol = dna.wrapColor;
    const portalCol = p.elem ? p.elem.main : "#7c3aed";
    ctx.save();
    ctx.translate(64, 68);

    // Alça de ombro
    ctx.beginPath();
    ctx.arc(0, -16, 26, Math.PI * 1.05, Math.PI * 1.95);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 7; ctx.stroke();
    ctx.strokeStyle = shadeHex(bagCol, 0.2); ctx.lineWidth = 3.8; ctx.stroke();

    // Brilho astral escapando da boca da bolsa
    const ag = ctx.createRadialGradient(0, -18, 2, 0, -24, 24);
    ag.addColorStop(0, "#ffffff");
    ag.addColorStop(0.4, shadeHex(portalCol, 0.35));
    ag.addColorStop(1, "rgba(124, 58, 237, 0)");
    ctx.fillStyle = ag;
    ctx.beginPath(); ctx.arc(0, -24, 24, 0, Math.PI * 2); ctx.fill();

    // Corpo da bolsa de couro robusto
    ctx.beginPath();
    ctx.moveTo(-22, -18); ctx.lineTo(22, -18);
    ctx.bezierCurveTo(36, -4, 34, 30, 0, 34);
    ctx.bezierCurveTo(-34, 30, -36, -4, -22, -18);
    ctx.closePath();
    ctx.fillStyle = makeWoodGrad(ctx, -32, -18, 32, 34, dna);
    ctx.fill(); inkStroke(ctx, 2.4);

    // Boca aberta mostrando o espaço astral estrelado
    ctx.beginPath(); ctx.ellipse(0, -18, 20, 7.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#170b2b"; ctx.fill(); inkStroke(ctx, 2.0);
    [[-8, -19], [2, -17], [10, -20], [-2, -21]].forEach(([sx, sy]) => {
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.arc(sx, sy, 1.3, 0, Math.PI * 2); ctx.fill();
    });

    // Fivela frontal + runas de expansão espacial
    rrPath(ctx, -18, -8, 36, 8, 3);
    ctx.fillStyle = dna.trimColor; ctx.fill(); inkStroke(ctx, 1.8);
    drawEmblem(ctx, 0, 14, 10, 6, shadeHex(portalCol, 0.45));
    drawSparkle(ctx, -12, -32, 3.6, "#e9d5ff");
    drawSparkle(ctx, 14, -30, 3.0, "#fef08a");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. FIGURINHA MARAVILHOSA (miniatura lapidada em ônix/marfim/jade sobre base)
     -------------------------------------------------------------------------- */
  DRAWERS.figurine_wondrous = function (ctx, p) {
    const dna = p.dna;
    const stone = (dna.sem && dna.sem.colorHit && dna.sem.colorHit.hex) ||
      (dna.variant % 3 === 0 ? "#334155" : (dna.variant % 3 === 1 ? "#e7dec8" : "#0f766e"));
    const hi = shadeHex(stone, 0.42);
    const dk = shadeHex(stone, -0.4);
    ctx.save();
    ctx.translate(64, 70);

    // Base oval lapidada
    ctx.beginPath(); ctx.ellipse(0, 26, 30, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = dna.trimColor; ctx.fill(); inkStroke(ctx, 2.1);

    // Silhueta esculpida de fera/grifo sentado em perfil
    ctx.beginPath();
    ctx.moveTo(-20, 24);
    ctx.quadraticCurveTo(-24, 4, -12, -6);
    ctx.quadraticCurveTo(-18, -22, -6, -34); // cabeça / crista
    ctx.lineTo(8, -32);
    ctx.quadraticCurveTo(18, -24, 10, -14);  // focinho
    ctx.quadraticCurveTo(14, 4, 22, 24);     // patas dianteiras
    ctx.lineTo(8, 24);
    ctx.quadraticCurveTo(4, 10, -4, 14);
    ctx.lineTo(-8, 24);
    ctx.closePath();

    const fg = ctx.createLinearGradient(-22, -34, 22, 26);
    fg.addColorStop(0, hi); fg.addColorStop(0.5, stone); fg.addColorStop(1, dk);
    ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.2);

    // Asa lapidada sobre o flanco
    ctx.beginPath();
    ctx.moveTo(-6, -12); ctx.quadraticCurveTo(-28, -26, -30, -4);
    ctx.quadraticCurveTo(-20, 6, -6, 6); ctx.closePath();
    ctx.fillStyle = hi; ctx.fill(); inkStroke(ctx, 1.8);

    // Olho de gema cintilante + reflexos de polimento
    drawGem(ctx, 2, -25, 3, 0, p.elem ? p.elem.main : "#eab308");
    drawSparkle(ctx, -18, -32, 3.2, "#ffffff");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. DECANTER / GARRAFA INTERMINÁVEL (ânfora mágica + jato de água/fumaça)
     -------------------------------------------------------------------------- */
  DRAWERS.elixir_decanter = function (ctx, p) {
    const dna = p.dna;
    const liq = resolvePotionColor(p.item, dna);
    const nm = norm((p.item && p.item.name) || "");
    const isSmoke = /\b(fumaca|eversmoking|nevoa)\b/.test(nm);
    const streamCol = isSmoke ? "#cbd5e1" : (p.elem ? p.elem.main : "#0ea5e9");
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 68);

    // Jato jorrando do bico inclinado (água ou nuvem de fumaça)
    ctx.save();
    if (isSmoke) {
      ctx.fillStyle = "rgba(226, 232, 240, 0.78)";
      [[18, -26, 9], [28, -34, 11], [36, -24, 8], [24, -18, 7]].forEach(([sx, sy, sr]) => {
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.3);
      });
    } else {
      ctx.beginPath();
      ctx.moveTo(10, -26);
      ctx.quadraticCurveTo(34, -34, 40, 6);
      ctx.quadraticCurveTo(32, 12, 28, 4);
      ctx.quadraticCurveTo(26, -18, 8, -20);
      ctx.closePath();
      const sg = ctx.createLinearGradient(10, -26, 38, 6);
      sg.addColorStop(0, "#e0f2fe"); sg.addColorStop(0.5, streamCol); sg.addColorStop(1, shadeHex(streamCol, -0.2));
      ctx.fillStyle = sg; ctx.fill(); inkStroke(ctx, 1.6);
    }
    ctx.restore();

    // Corpo inclinado da garrafa/decanter ornamentado
    ctx.save();
    ctx.translate(-8, 6);
    ctx.rotate(0.45);

    // Alça elegante
    ctx.beginPath(); ctx.arc(-17, -6, 12, Math.PI * 0.45, Math.PI * 1.55);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = trim; ctx.lineWidth = 3; ctx.stroke();

    // Corpo bojudo + gargalo
    ctx.beginPath();
    ctx.moveTo(-6, -34); ctx.lineTo(6, -34); ctx.lineTo(5, -18);
    ctx.bezierCurveTo(22, -12, 24, 18, 12, 26);
    ctx.lineTo(-12, 26);
    ctx.bezierCurveTo(-24, 18, -22, -12, -5, -18);
    ctx.closePath();
    const dg = ctx.createLinearGradient(-20, -20, 20, 26);
    dg.addColorStop(0, shadeHex(liq, 0.35));
    dg.addColorStop(0.5, trim);
    dg.addColorStop(1, shadeHex(trim, -0.42));
    ctx.fillStyle = dg; ctx.fill(); inkStroke(ctx, 2.2);

    // Bocal + faixa com gema
    rrPath(ctx, -9, -38, 18, 6, 2);
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.8);
    drawGem(ctx, 0, 4, 6, dna.gemShape, streamCol);
    ctx.restore();
    ctx.restore();
  };

  art.registerDrawers(DRAWERS, LABELS, {
    id: "items_pack_3",
    label: "Pack 3: Relíquias, Ocultismo, Magia & Tesouros (+20)",
    version: "7.4.0"
  });
})(window);
