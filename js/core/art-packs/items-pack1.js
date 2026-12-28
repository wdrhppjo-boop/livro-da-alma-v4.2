/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 1, ENTREGA 1.2: PACK 1 DE SILHUETAS DE ITENS
   (ARMAS EXÓTICAS, ARMAS DE FOGO ESPECIAIS & DEFESAS ARTICULADAS — +20 ARTES)
   Arquivo: js/core/art-packs/items-pack1.js
   Registro automático via: window.LIVRO_ALMA_ART.registerDrawers(...)
   Silhuetas incluídas (20):
     katana_odachi, greataxe_double, war_pick, morningstar, trident,
     net_bolas, chakram_shuriken, kunai_sai, blowgun, boomerang_dart,
     revolver_pepbox, hand_cannon, buckler_spiked, tower_pavise,
     pauldron_bracer, greaves_sabaton, mask_visor, hood_cowl,
     robe_archmage, quiver_case
   ============================================================================ */

(function (global) {
  "use strict";

  const art = global.LIVRO_ALMA_ART;
  if (!art || typeof art.registerDrawers !== "function" || !art.HELPERS) return;

  const H = art.HELPERS;
  const {
    rrPath, inkStroke, makeMetalGrad, makeWoodGrad,
    drawDamascusOverlay, drawDragonScalesClip, drawLeatherStitching,
    drawWoodGrainClip, drawFabricFoldsClip, drawAgedCracks,
    drawGem, drawEmblem, drawSparkle, shadeHex
  } = H;

  const LABELS = {
    katana_odachi:    "⚔️ Katana / Odachi / Wakizashi",
    greataxe_double:  "🪓 Machado Grande / Labrys Duplo",
    war_pick:         "⛏️ Picareta de Guerra / Bico de Corvo",
    morningstar:      "✴️ Estrela-d'Alva / Maça Cravejada",
    trident:          "🔱 Tridente Marinho",
    net_bolas:        "🕸️ Rede de Combate / Boleadeira",
    chakram_shuriken: "✴️ Chakram / Shuriken",
    kunai_sai:        "🗡️ Kunai / Sai",
    blowgun:          "🎋 Zarabatana com Dardos",
    boomerang_dart:   "🪃 Bumerangue / Dardos de Guerra",
    revolver_pepbox:  "🔫 Revólver / Pimenteira",
    hand_cannon:      "💥 Canhão de Mão",
    buckler_spiked:   "🛡️ Broquel Cravejado",
    tower_pavise:     "🛡️ Pavês / Escudo de Cerco",
    pauldron_bracer:  "🦾 Ombreira / Braçadeira",
    greaves_sabaton:  "🦿 Grevas / Perneiras de Placas",
    mask_visor:       "🎭 Máscara / Viseira",
    hood_cowl:        "🧥 Capuz / Cowl",
    robe_archmage:    "👘 Robe de Arquimago / Túnica",
    quiver_case:      "🏹 Aljava / Estojo de Virotes"
  };

  const DRAWERS = {};

  /* --------------------------------------------------------------------------
     1. KATANA / ODACHI / WAKIZASHI (lâmina curva, hamon, habaki, tsuba & tsuka)
     -------------------------------------------------------------------------- */
  DRAWERS.katana_odachi = function (ctx, p) {
    const dna = p.dna;
    const sem = dna.sem || {};
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.7);

    const drawBlade = () => {
      ctx.beginPath();
      ctx.moveTo(-2.5, 16);
      ctx.quadraticCurveTo(-7.5, -18, 3.5, -51);
      ctx.lineTo(7.2, -44);
      ctx.quadraticCurveTo(-1.2, -16, 3.5, 16);
      ctx.closePath();
    };

    drawBlade();
    ctx.fillStyle = makeMetalGrad(ctx, -7, -20, 8, 0, p.mat);
    ctx.fill();
    if (sem.isDamascus) {
      ctx.save(); drawBlade(); ctx.clip(); drawDamascusOverlay(ctx, -9, -52, 18, 68); ctx.restore();
    }
    drawBlade();
    inkStroke(ctx, 2.0);

    // Linha de têmpera ondulada (Hamon)
    ctx.beginPath();
    ctx.moveTo(-1, 12);
    for (let y = 6; y >= -42; y -= 8) {
      const cx = -3.8 + ((y + 50) / 66) * 2.5;
      ctx.quadraticCurveTo(cx - 2.2, y - 2, cx, y - 4);
    }
    ctx.strokeStyle = p.elem ? p.elem.light : "rgba(255,255,255,0.65)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Habaki (colar de latão na base da lâmina)
    ctx.fillStyle = trim;
    ctx.fillRect(-3.6, 11, 8.2, 6);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.6;
    ctx.strokeRect(-3.6, 11, 8.2, 6);

    // Tsuba (guarda circular/trevo japonesa)
    ctx.beginPath();
    ctx.ellipse(0.5, 19, 12.5, 4.4, 0, 0, Math.PI * 2);
    ctx.fillStyle = shadeHex(trim, -0.15);
    ctx.fill();
    inkStroke(ctx, 2.0);
    ctx.beginPath();
    ctx.ellipse(-5, 19, 2.4, 1.3, 0, 0, Math.PI * 2);
    ctx.ellipse(6, 19, 2.4, 1.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#22140b";
    ctx.fill();

    // Tsuka (empunhadura longa com trançado em losangos)
    ctx.fillStyle = dna.clothColor;
    ctx.fillRect(-3.8, 22, 8.4, 24);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.9;
    ctx.strokeRect(-3.8, 22, 8.4, 24);

    // Losangos de samegawa (pele de arraia clara)
    ctx.fillStyle = "#f1ead8";
    for (let y = 25; y <= 43; y += 5.5) {
      ctx.beginPath();
      ctx.moveTo(0.4, y - 1.8); ctx.lineTo(2.4, y); ctx.lineTo(0.4, y + 1.8); ctx.lineTo(-1.6, y);
      ctx.closePath(); ctx.fill();
    }

    // Kashira (pomo metálico) + borla opcional
    rrPath(ctx, -4.4, 45, 9.6, 5.5, 2);
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.7);
    if (dna.variant % 2 === 0) {
      ctx.strokeStyle = p.elem ? p.elem.main : dna.gemColor;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(4, 48); ctx.quadraticCurveTo(12, 52, 10, 42); ctx.stroke();
    }
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. MACHADO GRANDE DUPLO / LABRYS (lâminas vazadas, espigão & langets)
     -------------------------------------------------------------------------- */
  DRAWERS.greataxe_double = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.7);

    // Cabo longo de madeira com veios
    ctx.fillStyle = makeWoodGrad(ctx, -4.5, 0, 4.5, 0, dna);
    ctx.fillRect(-4.2, -32, 8.4, 80);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.1;
    ctx.strokeRect(-4.2, -32, 8.4, 80);

    // Espigão de topo
    ctx.beginPath();
    ctx.moveTo(0, -52); ctx.lineTo(5.5, -31); ctx.lineTo(-5.5, -31); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -5, -42, 5, -42, p.mat);
    ctx.fill(); inkStroke(ctx, 2.0);

    // Lâminas gêmeas largas em crescente
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 5, -28);
      ctx.quadraticCurveTo(dir * 24, -34, dir * 35, -43);
      ctx.bezierCurveTo(dir * 42, -22, dir * 42, -4, dir * 33, 12);
      ctx.quadraticCurveTo(dir * 22, 3, dir * 5, -2);
      ctx.closePath();
      ctx.fillStyle = makeMetalGrad(ctx, dir * 5, -20, dir * 40, -10, p.mat);
      ctx.fill(); inkStroke(ctx, 2.2);

      // Gume polido brilhante
      ctx.beginPath();
      ctx.moveTo(dir * 33, -40);
      ctx.bezierCurveTo(dir * 39, -22, dir * 39, -5, dir * 31, 9);
      ctx.strokeStyle = p.elem ? p.elem.light : p.mat.light;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Recorte vazado ornamental
      ctx.beginPath();
      ctx.arc(dir * 20, -15, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = "#22140b";
      ctx.fill();
      ctx.strokeStyle = trim; ctx.lineWidth = 1.2; ctx.stroke();
    });

    // Virola central reforçada + emblema
    rrPath(ctx, -7, -30, 14, 30, 3);
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 2.0);
    drawEmblem(ctx, 0, -15, 5, dna.emblemType, p.elem ? p.elem.light : "#22140b");

    // Empunhadura de couro + pomo metálico
    ctx.fillStyle = dna.wrapColor;
    ctx.fillRect(-4.8, 22, 9.6, 20);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
    ctx.strokeRect(-4.8, 22, 9.6, 20);
    rrPath(ctx, -6, 43, 12, 6, 2);
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. PICARETA DE GUERRA / BICO DE CORVO (bico curvo perfurante + martelo)
     -------------------------------------------------------------------------- */
  DRAWERS.war_pick = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.8);

    // Cabo com tiras metálicas laterais (langets)
    ctx.fillStyle = makeWoodGrad(ctx, -4, 0, 4, 0, dna);
    ctx.fillRect(-3.8, -28, 7.6, 74);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.0;
    ctx.strokeRect(-3.8, -28, 7.6, 74);

    // Ponta superior
    ctx.beginPath(); ctx.moveTo(0, -49); ctx.lineTo(4.5, -28); ctx.lineTo(-4.5, -28); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -4, -38, 4, -38, p.mat);
    ctx.fill(); inkStroke(ctx, 1.9);

    // Bico perfurante curvo à direita
    ctx.beginPath();
    ctx.moveTo(5, -26);
    ctx.quadraticCurveTo(24, -27, 38, -11);
    ctx.quadraticCurveTo(22, -16, 5, -13);
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, 5, -26, 38, -12, p.mat);
    ctx.fill(); inkStroke(ctx, 2.2);

    // Cabeça de martelo dentada à esquerda
    ctx.beginPath();
    ctx.moveTo(-5, -26); ctx.lineTo(-22, -28); ctx.lineTo(-24, -23);
    ctx.lineTo(-20, -20); ctx.lineTo(-24, -17); ctx.lineTo(-22, -12);
    ctx.lineTo(-5, -14); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -24, -28, -5, -12, p.mat);
    ctx.fill(); inkStroke(ctx, 2.1);

    // Colar central com rebites
    rrPath(ctx, -6.5, -28, 13, 18, 2);
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.9);
    ctx.fillStyle = dna.wrapColor;
    ctx.fillRect(-4.4, 18, 8.8, 22);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
    ctx.strokeRect(-4.4, 18, 8.8, 22);
    ctx.beginPath(); ctx.arc(0, 45, 5, 0, Math.PI * 2);
    ctx.strokeStyle = trim; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. ESTRELA-D'ALVA / MORNINGSTAR (esfera cravejada 3D + ponta superior)
     -------------------------------------------------------------------------- */
  DRAWERS.morningstar = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.8);

    // Cabo reforçado com anéis de ferro
    ctx.fillStyle = makeWoodGrad(ctx, -4, 0, 4, 0, dna);
    ctx.fillRect(-4, -8, 8, 54);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.0;
    ctx.strokeRect(-4, -8, 8, 54);

    // Cravos perimetrais (8 pontas)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const len = i === 6 ? 27 : 23; // espigão superior mais longo
      ctx.beginPath();
      ctx.moveTo(Math.cos(a - 0.16) * 12, -22 + Math.sin(a - 0.16) * 12);
      ctx.lineTo(Math.cos(a) * len, -22 + Math.sin(a) * len);
      ctx.lineTo(Math.cos(a + 0.16) * 12, -22 + Math.sin(a + 0.16) * 12);
      ctx.closePath();
      ctx.fillStyle = p.mat.light;
      ctx.fill(); inkStroke(ctx, 1.6);
    }

    // Cabeça esférica de aço
    ctx.beginPath();
    ctx.arc(0, -22, 15, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(-5, -27, 2, 0, -22, 16);
    g.addColorStop(0, p.mat.light);
    g.addColorStop(0.5, p.mat.base);
    g.addColorStop(1, p.mat.dark);
    ctx.fillStyle = g;
    ctx.fill(); inkStroke(ctx, 2.2);

    // Cravos frontais em perspectiva (3D)
    [[-6, -25], [6, -25], [0, -16], [0, -28]].forEach(([sx, sy]) => {
      ctx.beginPath(); ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.2);
      ctx.beginPath(); ctx.arc(sx - 0.8, sy - 0.8, 1, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.fill();
    });

    // Virola + empunhadura
    ctx.fillStyle = trim;
    ctx.fillRect(-5.5, -8, 11, 7);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
    ctx.strokeRect(-5.5, -8, 11, 7);
    ctx.fillStyle = dna.wrapColor;
    ctx.fillRect(-4.5, 22, 9, 18);
    ctx.strokeRect(-4.5, 22, 9, 18);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. TRIDENTE MARINHO (3 pontas farpadas, travessa ornamentada & gema)
     -------------------------------------------------------------------------- */
  DRAWERS.trident = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    const gemCol = p.elem ? p.elem.main : "#0ea5e9";
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.7);

    // Haste longa
    ctx.fillStyle = makeWoodGrad(ctx, -3.5, 0, 3.5, 0, dna);
    ctx.fillRect(-3.4, -10, 6.8, 58);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.0;
    ctx.strokeRect(-3.4, -10, 6.8, 58);

    // Braços curvos laterais do tridente
    ctx.beginPath();
    ctx.moveTo(-19, -34);
    ctx.quadraticCurveTo(-20, -14, -4, -14);
    ctx.lineTo(4, -14);
    ctx.quadraticCurveTo(20, -14, 19, -34);
    ctx.lineTo(14, -34);
    ctx.quadraticCurveTo(14, -19, 3, -19);
    ctx.lineTo(-3, -19);
    ctx.quadraticCurveTo(-14, -19, -14, -34);
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -20, -34, 20, -14, p.mat);
    ctx.fill(); inkStroke(ctx, 2.0);

    // Haste central superior
    ctx.fillStyle = makeMetalGrad(ctx, -3, -44, 3, -14, p.mat);
    ctx.fillRect(-2.6, -42, 5.2, 28);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
    ctx.strokeRect(-2.6, -42, 5.2, 28);

    // 3 Pontas farpadas
    const drawBarbedTip = (x, yTip, scale) => {
      ctx.beginPath();
      ctx.moveTo(x, yTip);
      ctx.lineTo(x + 6 * scale, yTip + 14 * scale);
      ctx.lineTo(x + 2 * scale, yTip + 11 * scale);
      ctx.lineTo(x - 2 * scale, yTip + 11 * scale);
      ctx.lineTo(x - 6 * scale, yTip + 14 * scale);
      ctx.closePath();
      ctx.fillStyle = makeMetalGrad(ctx, x - 6, yTip, x + 6, yTip + 14, p.mat);
      ctx.fill(); inkStroke(ctx, 1.8);
    };
    drawBarbedTip(0, -53, 1.08);
    drawBarbedTip(-16.5, -44, 0.85);
    drawBarbedTip(16.5, -44, 0.85);

    // Base ornamentada com gema marinha
    rrPath(ctx, -8, -16, 16, 9, 3);
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.8);
    drawGem(ctx, 0, -11.5, 4.2, dna.gemShape, gemCol);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. REDE DE COMBATE / BOLEADEIRA (malha com pesos ou 3 esferas trançadas)
     -------------------------------------------------------------------------- */
  DRAWERS.net_bolas = function (ctx, p) {
    const dna = p.dna;
    const isBolas = /\b(boleadeira|bolas)\b/.test(H.norm((p.item && p.item.name) || "")) || dna.variant % 2 === 1;
    ctx.save();
    ctx.translate(64, 64);

    if (isBolas) {
      // 3 cordas trançadas convergindo em argola central
      const pts = [[-28, -24], [30, -18], [-2, 34]];
      pts.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.moveTo(0, -2);
        ctx.quadraticCurveTo(x * 0.45 + 6, y * 0.45 - 6, x, y);
        ctx.strokeStyle = "#22140b"; ctx.lineWidth = 5.4; ctx.stroke();
        ctx.strokeStyle = dna.wrapColor; ctx.lineWidth = 3.0; ctx.stroke();

        // Peso esférico de ferro/pedra
        ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fillStyle = makeMetalGrad(ctx, x - 10, y - 10, x + 10, y + 10, p.mat);
        ctx.fill(); inkStroke(ctx, 2.0);
        ctx.strokeStyle = dna.wrapColor; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x + 9, y); ctx.stroke();
      });
      // Argola central
      ctx.beginPath(); ctx.arc(0, -2, 6, 0, Math.PI * 2);
      ctx.fillStyle = dna.trimColor; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.restore();
      return;
    }

    // Rede gladiatorial dobrada com malha em losangos e pesos de chumbo
    ctx.beginPath();
    ctx.moveTo(-34, -22); ctx.quadraticCurveTo(0, -34, 34, -22);
    ctx.quadraticCurveTo(38, 8, 24, 32);
    ctx.quadraticCurveTo(0, 40, -24, 32);
    ctx.quadraticCurveTo(-38, 8, -34, -22);
    ctx.closePath();

    ctx.save();
    ctx.clip();
    ctx.fillStyle = "rgba(180, 146, 100, 0.22)";
    ctx.fillRect(-40, -40, 80, 80);
    ctx.strokeStyle = "#5c3d22";
    ctx.lineWidth = 1.9;
    for (let d = -60; d <= 60; d += 10) {
      ctx.beginPath(); ctx.moveTo(d, -40); ctx.lineTo(d + 46, 42); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(d, -40); ctx.lineTo(d - 46, 42); ctx.stroke();
    }
    ctx.restore();

    // Borda de corda grossa
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = dna.woodPal[0]; ctx.lineWidth = 2.6; ctx.stroke();

    // Pesos metálicos no perímetro
    [[-33, -18], [0, -30], [33, -18], [32, 12], [20, 32], [-20, 32], [-32, 12]].forEach(([wx, wy]) => {
      ctx.beginPath(); ctx.arc(wx, wy, 4, 0, Math.PI * 2);
      ctx.fillStyle = p.mat.base; ctx.fill(); inkStroke(ctx, 1.5);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. CHAKRAM / SHURIKEN (anel cortante com empunhadura ou estrela ninja)
     -------------------------------------------------------------------------- */
  DRAWERS.chakram_shuriken = function (ctx, p) {
    const dna = p.dna;
    const nm = H.norm((p.item && p.item.name) || "");
    const isShuriken = /\b(shuriken|estrela)\b/.test(nm) || (!/\bchakram\b/.test(nm) && dna.variant % 2 === 1);
    ctx.save();
    ctx.translate(64, 64);

    if (isShuriken) {
      const pts = dna.variant % 3 === 0 ? 6 : 4;
      ctx.rotate(dna.tilt + Math.PI / 8);
      ctx.beginPath();
      for (let i = 0; i < pts * 2; i++) {
        const a = (i * Math.PI) / pts;
        const r = i % 2 === 0 ? 40 : 14;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fillStyle = makeMetalGrad(ctx, -38, -38, 38, 38, p.mat);
      ctx.fill(); inkStroke(ctx, 2.2);

      // Linhas de chanfro até o centro
      ctx.strokeStyle = p.mat.light; ctx.lineWidth = 1.3;
      for (let i = 0; i < pts; i++) {
        const a = (i * 2 * Math.PI) / pts;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 35, Math.sin(a) * 35); ctx.stroke();
      }
      // Orifício central
      ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = "#22140b"; ctx.fill();
      ctx.strokeStyle = dna.trimColor; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      return;
    }

    // Chakram cortante de borda chanfrada
    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.arc(0, 0, 22, 0, Math.PI * 2, true);
    ctx.fillStyle = makeMetalGrad(ctx, -36, -36, 36, 36, p.mat);
    ctx.fill("evenodd");

    ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); inkStroke(ctx, 2.2);
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); inkStroke(ctx, 2.0);
    ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.strokeStyle = p.elem ? p.elem.light : p.mat.light; ctx.lineWidth = 1.4; ctx.stroke();

    // Empunhadura de couro envolvida em um arco
    ctx.beginPath();
    ctx.arc(0, 0, 29, Math.PI * 0.28, Math.PI * 0.72);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 14; ctx.lineCap = "butt"; ctx.stroke();
    ctx.strokeStyle = dna.wrapColor; ctx.lineWidth = 10; ctx.stroke();

    drawGem(ctx, 0, -29, 4.2, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. KUNAI / SAI (folha shinobi com anel + fita ou tridente de mão sai)
     -------------------------------------------------------------------------- */
  DRAWERS.kunai_sai = function (ctx, p) {
    const dna = p.dna;
    const isSai = /\bsai\b/.test(H.norm((p.item && p.item.name) || "")) || dna.variant % 2 === 1;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.8);

    if (isSai) {
      // Espigão central longo
      ctx.beginPath();
      ctx.moveTo(-3.2, 16); ctx.lineTo(-1.8, -42); ctx.lineTo(0, -50);
      ctx.lineTo(1.8, -42); ctx.lineTo(3.2, 16); ctx.closePath();
      ctx.fillStyle = makeMetalGrad(ctx, -4, 0, 4, 0, p.mat);
      ctx.fill(); inkStroke(ctx, 2.0);

      // Pontas laterais curvas (yoku)
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 3, 15);
        ctx.quadraticCurveTo(dir * 20, 14, dir * 18, -10);
        ctx.lineTo(dir * 13, -6);
        ctx.quadraticCurveTo(dir * 13, 8, dir * 3, 9);
        ctx.closePath();
        ctx.fillStyle = makeMetalGrad(ctx, -18, 0, 18, 0, p.mat);
        ctx.fill(); inkStroke(ctx, 1.9);
      });

      // Cabo trançado + pomo
      ctx.fillStyle = dna.wrapColor;
      ctx.fillRect(-3.8, 16, 7.6, 22);
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.9;
      ctx.strokeRect(-3.8, 16, 7.6, 22);
      ctx.beginPath(); ctx.arc(0, 41, 5, 0, Math.PI * 2);
      ctx.fillStyle = dna.trimColor; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.restore();
      return;
    }

    // Kunai shinobi em losango chanfrado + anel + fita de pano
    ctx.beginPath();
    ctx.moveTo(0, -48); ctx.lineTo(13, -12); ctx.lineTo(4, 8);
    ctx.lineTo(-4, 8); ctx.lineTo(-13, -12); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -13, -20, 13, -20, p.mat);
    ctx.fill(); inkStroke(ctx, 2.2);
    ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(0, 6);
    ctx.strokeStyle = p.mat.light; ctx.lineWidth = 1.5; ctx.stroke();

    // Cabo enrolado em bandagem
    ctx.fillStyle = "#e8dec8";
    ctx.fillRect(-3.5, 8, 7, 22);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
    ctx.strokeRect(-3.5, 8, 7, 22);
    for (let y = 12; y <= 26; y += 5) {
      ctx.beginPath(); ctx.moveTo(-3.5, y); ctx.lineTo(3.5, y + 2); ctx.stroke();
    }

    // Anel traseiro + fita esvoaçante
    ctx.beginPath(); ctx.arc(0, 38, 8.5, 0, Math.PI * 2);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 5.5; ctx.stroke();
    ctx.strokeStyle = p.mat.base; ctx.lineWidth = 2.8; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(7, 42); ctx.quadraticCurveTo(20, 36, 24, 48);
    ctx.strokeStyle = p.elem ? p.elem.main : dna.clothColor;
    ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. ZARABATANA COM DARDOS (tubo de bambu com nós + 3 dardos envenenados)
     -------------------------------------------------------------------------- */
  DRAWERS.blowgun = function (ctx, p) {
    const dna = p.dna;
    const tipCol = p.elem ? p.elem.main : "#22c55e";
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt * 0.6);

    // Tubo principal de bambu/madeira
    rrPath(ctx, -5, -48, 10, 96, 3);
    ctx.fillStyle = makeWoodGrad(ctx, -5, 0, 5, 0, dna);
    ctx.fill(); inkStroke(ctx, 2.1);

    // Nós de bambu + amarrações de corda
    [-30, -6, 18].forEach((ny) => {
      ctx.fillStyle = dna.wrapColor;
      ctx.fillRect(-6, ny, 12, 5);
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.5;
      ctx.strokeRect(-6, ny, 12, 5);
    });

    // Bocal e ponteira de latão
    ctx.fillStyle = dna.trimColor;
    ctx.fillRect(-6.2, -50, 12.4, 6); ctx.strokeRect(-6.2, -50, 12.4, 6);
    ctx.fillRect(-6.2, 44, 12.4, 6); ctx.strokeRect(-6.2, 44, 12.4, 6);

    // 3 Dardos finos em leque ao lado
    [14, 21, 28].forEach((dx, i) => {
      const yOff = i * 4;
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(dx, -22 + yOff); ctx.lineTo(dx, 14 + yOff); ctx.stroke();
      // Ponta com gota tóxica
      ctx.beginPath(); ctx.arc(dx, -23 + yOff, 3, 0, Math.PI * 2);
      ctx.fillStyle = tipCol; ctx.fill(); inkStroke(ctx, 1.1);
      // Tufo de algodão/pena na base
      ctx.beginPath(); ctx.ellipse(dx, 14 + yOff, 3.8, 5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#fef3c7"; ctx.fill(); inkStroke(ctx, 1.2);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. BUMERANGUE / DARDOS DE GUERRA (madeira talhada + borda metálica)
     -------------------------------------------------------------------------- */
  DRAWERS.boomerang_dart = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(dna.tilt);

    // Arco assimétrico aerodinâmico de bumerangue de guerra
    const boomPath = () => {
      ctx.beginPath();
      ctx.moveTo(-36, 22);
      ctx.quadraticCurveTo(-22, -26, 2, -32);
      ctx.quadraticCurveTo(26, -34, 38, 12);
      ctx.quadraticCurveTo(34, 20, 26, 16);
      ctx.quadraticCurveTo(16, -16, 0, -16);
      ctx.quadraticCurveTo(-12, -16, -24, 24);
      ctx.quadraticCurveTo(-32, 30, -36, 22);
      ctx.closePath();
    };

    boomPath();
    ctx.fillStyle = makeWoodGrad(ctx, -36, -32, 38, 24, dna);
    ctx.fill();
    ctx.save(); boomPath(); ctx.clip(); drawWoodGrainClip(ctx, -38, -34, 76, 62, dna.seed); ctx.restore();
    boomPath();
    inkStroke(ctx, 2.2);

    // Faixas pintadas tribais + gume metálico
    ctx.strokeStyle = dna.clothColor; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(-22, -4); ctx.lineTo(-10, -2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, -18); ctx.lineTo(24, -14); ctx.stroke();

    ctx.strokeStyle = p.mat.light; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-32, 16); ctx.quadraticCurveTo(-18, -22, 2, -28); ctx.stroke();
    drawEmblem(ctx, 1, -23, 5, dna.emblemType, dna.trimColor);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     11. REVÓLVER / PIMENTEIRA (tambor canelado giratório + cano octogonal)
     -------------------------------------------------------------------------- */
  DRAWERS.revolver_pepbox = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 66);
    ctx.rotate(-Math.PI / 6 + dna.tilt * 0.6);

    // Coronha anatômica de madeira
    ctx.beginPath();
    ctx.moveTo(-16, 2); ctx.quadraticCurveTo(-30, 8, -34, 28);
    ctx.quadraticCurveTo(-24, 34, -16, 28);
    ctx.quadraticCurveTo(-11, 16, -4, 12);
    ctx.lineTo(-4, 0); ctx.closePath();
    ctx.fillStyle = makeWoodGrad(ctx, -34, 0, -4, 32, dna);
    ctx.fill(); inkStroke(ctx, 2.1);

    // Armação + cano longo com mira frontal
    ctx.fillStyle = makeMetalGrad(ctx, -14, -10, 44, 6, p.mat);
    ctx.fillRect(-14, -7, 58, 9);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.0;
    ctx.strokeRect(-14, -7, 58, 9);

    // Massa de mira na ponta
    ctx.beginPath(); ctx.moveTo(39, -7); ctx.lineTo(42, -12); ctx.lineTo(43, -7); ctx.closePath();
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.4);

    // Tambor rotativo canelado (destaque principal)
    rrPath(ctx, -6, -9, 19, 17, 3);
    ctx.fillStyle = makeMetalGrad(ctx, -6, -9, 13, 8, p.mat);
    ctx.fill(); inkStroke(ctx, 2.1);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.4;
    [-4, 0, 4].forEach((fy) => {
      ctx.beginPath(); ctx.moveTo(-3, fy); ctx.lineTo(10, fy); ctx.stroke();
    });

    // Cão, gatilho e guarda-mato de latão
    ctx.beginPath(); ctx.moveTo(-14, -7); ctx.quadraticCurveTo(-20, -14, -13, -15);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.beginPath(); ctx.arc(-5, 11, 7, 0, Math.PI);
    ctx.strokeStyle = trim; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, 8); ctx.quadraticCurveTo(-4, 13, -7, 15);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. CANHÃO DE MÃO (boca pesada reforçada, coronha grossa & pavio aceso)
     -------------------------------------------------------------------------- */
  DRAWERS.hand_cannon = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 66);
    ctx.rotate(-Math.PI / 5 + dna.tilt * 0.5);

    // Coronha pesada de madeira com cintas
    ctx.beginPath();
    ctx.moveTo(-44, 10); ctx.lineTo(-42, -4); ctx.lineTo(-10, -2);
    ctx.lineTo(18, -1); ctx.lineTo(18, 12); ctx.lineTo(-16, 12);
    ctx.lineTo(-38, 20); ctx.closePath();
    ctx.fillStyle = makeWoodGrad(ctx, -44, -4, 18, 20, dna);
    ctx.fill(); inkStroke(ctx, 2.2);

    // Tubo maciço de canhão com boca reforçada
    ctx.beginPath();
    ctx.moveTo(-18, -12); ctx.lineTo(32, -14); ctx.lineTo(42, -18);
    ctx.lineTo(42, 8); ctx.lineTo(32, 4); ctx.lineTo(-18, 4); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -18, -16, 42, 8, p.mat);
    ctx.fill(); inkStroke(ctx, 2.3);

    // Aros de reforço de bronze/latão
    ctx.fillStyle = trim;
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.7;
    [-4, 14, 30].forEach((rx) => {
      ctx.fillRect(rx, -14.5, 5.5, 19.5);
      ctx.strokeRect(rx, -14.5, 5.5, 19.5);
    });

    // Pavio aceso na culatra
    ctx.beginPath(); ctx.moveTo(-12, -12); ctx.quadraticCurveTo(-18, -26, -6, -28);
    ctx.strokeStyle = "#a16207"; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.beginPath(); ctx.arc(-4, -28, 5.5, 0, Math.PI * 2); ctx.fillStyle = "#f97316"; ctx.fill();
    ctx.beginPath(); ctx.arc(-4, -28, 2.5, 0, Math.PI * 2); ctx.fillStyle = "#fef08a"; ctx.fill();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. BROQUEL CRAVEJADO (disco concêntrico compacto + espigão central 3D)
     -------------------------------------------------------------------------- */
  DRAWERS.buckler_spiked = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);

    // Disco metálico compacto
    ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.fillStyle = makeMetalGrad(ctx, -32, -32, 32, 32, p.mat);
    ctx.fill(); inkStroke(ctx, 2.4);

    // Anel gravado + rebites
    ctx.beginPath(); ctx.arc(0, 0, 25, 0, Math.PI * 2);
    ctx.strokeStyle = trim; ctx.lineWidth = 3.2; ctx.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath(); ctx.arc(Math.cos(a) * 28.5, Math.sin(a) * 28.5, 2, 0, Math.PI * 2);
      ctx.fillStyle = "#22140b"; ctx.fill();
    }

    // Estrela/flanges ao redor do umbo
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const r = i % 2 === 0 ? 19 : 11;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = dna.clothColor; ctx.fill(); inkStroke(ctx, 1.6);

    // Espigão central cônico saliente (efeito 3D)
    ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fillStyle = p.mat.dark; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.beginPath();
    ctx.moveTo(-7, 5); ctx.lineTo(14, -16); ctx.lineTo(5, 7); ctx.closePath();
    ctx.fillStyle = p.mat.light; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. PAVÊS / ESCUDO DE CERCO (topo arqueado, crista central & pontas no solo)
     -------------------------------------------------------------------------- */
  DRAWERS.tower_pavise = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);

    // Pontas inferiores de fixação no solo
    [-16, 16].forEach((sx) => {
      ctx.beginPath(); ctx.moveTo(sx - 4, 34); ctx.lineTo(sx, 47); ctx.lineTo(sx + 4, 34); ctx.closePath();
      ctx.fillStyle = p.mat.dark; ctx.fill(); inkStroke(ctx, 1.8);
    });

    // Corpo arqueado do pavês
    const pavPath = () => {
      ctx.beginPath();
      ctx.moveTo(-26, -30);
      ctx.quadraticCurveTo(0, -45, 26, -30);
      ctx.lineTo(29, 34);
      ctx.quadraticCurveTo(0, 40, -29, 34);
      ctx.closePath();
    };
    pavPath();
    ctx.fillStyle = dna.clothColor;
    ctx.fill();
    ctx.save(); pavPath(); ctx.clip();
    drawWoodGrainClip(ctx, -30, -45, 60, 86, dna.seed);
    // Faixa diagonal pintada
    ctx.fillStyle = shadeHex(dna.clothColor, 0.25);
    ctx.beginPath(); ctx.moveTo(-32, -8); ctx.lineTo(32, -26); ctx.lineTo(32, -10); ctx.lineTo(-32, 8); ctx.closePath(); ctx.fill();
    ctx.restore();

    pavPath();
    ctx.strokeStyle = trim; ctx.lineWidth = 4.5; ctx.stroke();
    pavPath();
    inkStroke(ctx, 2.2);

    // Crista vertical metálica central + cinta horizontal
    ctx.fillStyle = makeMetalGrad(ctx, -4, -38, 4, 36, p.mat);
    ctx.fillRect(-3.5, -37, 7, 73);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.6;
    ctx.strokeRect(-3.5, -37, 7, 73);

    drawEmblem(ctx, 0, -2, 13, dna.emblemType, p.elem ? p.elem.light : "#fef3c7");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. OMBREIRA / BRAÇADEIRA ARTICULADA (3 lâminas curvas + correia)
     -------------------------------------------------------------------------- */
  DRAWERS.pauldron_bracer = function (ctx, p) {
    const dna = p.dna;
    const sem = dna.sem || {};
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);

    // Correias de couro com fivela saindo por baixo
    ctx.fillStyle = dna.wrapColor;
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
    ctx.fillRect(-24, 18, 48, 8); ctx.strokeRect(-24, 18, 48, 8);
    ctx.fillStyle = trim; ctx.fillRect(-6, 17, 12, 10); ctx.strokeRect(-6, 17, 12, 10);

    // 3 placas articuladas sobrepostas (de baixo para cima)
    const drawLame = (y, w, h) => {
      ctx.beginPath();
      ctx.moveTo(-w, y);
      ctx.quadraticCurveTo(0, y - h, w, y);
      ctx.quadraticCurveTo(w * 0.9, y + 14, 0, y + 18);
      ctx.quadraticCurveTo(-w * 0.9, y + 14, -w, y);
      ctx.closePath();
      ctx.fillStyle = makeMetalGrad(ctx, -w, y - h, w, y + 18, p.mat);
      ctx.fill();
      if (sem.motif === "dragon") {
        ctx.save(); ctx.clip(); drawDragonScalesClip(ctx, -w, y - h, w * 2, h + 20); ctx.restore();
      }
      inkStroke(ctx, 2.1);
      ctx.strokeStyle = trim; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-w * 0.85, y + 11); ctx.quadraticCurveTo(0, y + 16, w * 0.85, y + 11); ctx.stroke();
    };

    drawLame(10, 26, 12);
    drawLame(-6, 30, 14);
    drawLame(-22, 33, 20);

    drawGem(ctx, 0, -24, 5.2, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. GREVAS / PERNEIRAS DE PLACAS (joelheira alada + caneleira + sabatona)
     -------------------------------------------------------------------------- */
  DRAWERS.greaves_sabaton = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 66);

    // Coxa/correias traseiras
    ctx.fillStyle = dna.wrapColor;
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8;
    ctx.fillRect(-16, -24, 24, 48); ctx.strokeRect(-16, -24, 24, 48);

    // Caneleira frontal blindada
    ctx.beginPath();
    ctx.moveTo(-12, -18); ctx.lineTo(12, -18); ctx.lineTo(14, 18);
    ctx.lineTo(-10, 18); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -12, -18, 14, 18, p.mat);
    ctx.fill(); inkStroke(ctx, 2.2);

    // Sabatona articulada (pé blindado)
    ctx.beginPath();
    ctx.moveTo(-10, 18); ctx.lineTo(14, 18);
    ctx.quadraticCurveTo(28, 22, 32, 32);
    ctx.lineTo(-14, 32); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -14, 18, 32, 32, p.mat);
    ctx.fill(); inkStroke(ctx, 2.2);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.4;
    [4, 12, 20].forEach((sx) => { ctx.beginPath(); ctx.moveTo(sx, 20); ctx.lineTo(sx - 2, 32); ctx.stroke(); });

    // Joelheira esculpida (Poleyn) com asa lateral
    ctx.beginPath();
    ctx.moveTo(-16, -24); ctx.quadraticCurveTo(0, -40, 16, -24);
    ctx.quadraticCurveTo(18, -12, 0, -8); ctx.quadraticCurveTo(-18, -12, -16, -24); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -16, -38, 16, -8, p.mat);
    ctx.fill(); inkStroke(ctx, 2.2);

    ctx.strokeStyle = trim; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(2, -32); ctx.lineTo(2, 16); ctx.stroke();
    drawGem(ctx, 0, -23, 4.2, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. MÁSCARA / VISEIRA (teatral, arcana ou gótica com gemas & fitas)
     -------------------------------------------------------------------------- */
  DRAWERS.mask_visor = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    const isHalf = dna.variant % 2 === 1;
    ctx.save();
    ctx.translate(64, 64);

    // Fitas laterais de seda
    ctx.strokeStyle = dna.clothColor; ctx.lineWidth = 3.5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-28, -4); ctx.quadraticCurveTo(-40, 4, -44, -6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(28, -4); ctx.quadraticCurveTo(40, 4, 44, -6); ctx.stroke();

    // Silhueta da máscara
    ctx.beginPath();
    if (isHalf) {
      // Máscara veneziana / baile arcano (metade superior do rosto)
      ctx.moveTo(-34, -8);
      ctx.quadraticCurveTo(-24, -28, 0, -22);
      ctx.quadraticCurveTo(24, -28, 34, -8);
      ctx.quadraticCurveTo(28, 14, 12, 12);
      ctx.lineTo(0, 20);
      ctx.lineTo(-12, 12);
      ctx.quadraticCurveTo(-28, 14, -34, -8);
    } else {
      // Máscara completa esculpida
      ctx.moveTo(0, -36);
      ctx.quadraticCurveTo(30, -30, 28, -2);
      ctx.quadraticCurveTo(26, 26, 0, 38);
      ctx.quadraticCurveTo(-26, 26, -28, -2);
      ctx.quadraticCurveTo(-30, -30, 0, -36);
    }
    ctx.closePath();
    ctx.fillStyle = dna.variant % 3 === 0 ? "#efe7d3" : makeMetalGrad(ctx, -30, -34, 30, 34, p.mat);
    ctx.fill(); inkStroke(ctx, 2.3);

    // Filigrana dourada nas sobrancelhas
    ctx.strokeStyle = trim; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-24, -12); ctx.quadraticCurveTo(-12, -20, -4, -10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, -12); ctx.quadraticCurveTo(12, -20, 4, -10); ctx.stroke();

    // Fendas oculares amendoadas
    [-12, 12].forEach((ex) => {
      ctx.beginPath();
      ctx.moveTo(ex - 8, -4); ctx.quadraticCurveTo(ex, -11, ex + 8, -4);
      ctx.quadraticCurveTo(ex, 2, ex - 8, -4); ctx.closePath();
      ctx.fillStyle = "#180f0b"; ctx.fill();
      ctx.strokeStyle = trim; ctx.lineWidth = 1.4; ctx.stroke();
    });

    if (!isHalf) {
      // Boca esculpida serena
      ctx.beginPath(); ctx.moveTo(-8, 18); ctx.quadraticCurveTo(0, 22, 8, 18);
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2; ctx.stroke();
    }

    drawGem(ctx, 0, -21, 5, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. CAPUZ / COWL (capuz sombrio com abertura funda & ombreira de tecido)
     -------------------------------------------------------------------------- */
  DRAWERS.hood_cowl = function (ctx, p) {
    const dna = p.dna;
    const col = p.elem ? p.elem.dark : dna.clothColor;
    const trim = p.grau >= 1 ? "#eab308" : dna.clothAccent;
    ctx.save();
    ctx.translate(64, 68);

    // Ombreira / manto curto (cowl)
    ctx.beginPath();
    ctx.moveTo(-38, 28); ctx.quadraticCurveTo(-30, 4, -18, 0);
    ctx.lineTo(18, 0); ctx.quadraticCurveTo(30, 4, 38, 28);
    ctx.quadraticCurveTo(0, 38, -38, 28); ctx.closePath();
    ctx.fillStyle = shadeHex(col, -0.15);
    ctx.fill(); inkStroke(ctx, 2.2);

    // Capuz pontudo volumoso
    const hoodPath = () => {
      ctx.beginPath();
      ctx.moveTo(-24, 8);
      ctx.bezierCurveTo(-30, -26, -12, -44, 0, -44);
      ctx.bezierCurveTo(12, -44, 30, -26, 24, 8);
      ctx.quadraticCurveTo(0, 18, -24, 8);
      ctx.closePath();
    };
    hoodPath();
    const g = ctx.createLinearGradient(-26, -42, 26, 14);
    g.addColorStop(0, shadeHex(col, 0.25));
    g.addColorStop(0.55, col);
    g.addColorStop(1, shadeHex(col, -0.4));
    ctx.fillStyle = g;
    ctx.fill();
    ctx.save(); hoodPath(); ctx.clip(); drawFabricFoldsClip(ctx, -26, -42, 52, 56, 4); ctx.restore();
    hoodPath();
    inkStroke(ctx, 2.3);

    // Abertura escura interior
    ctx.beginPath();
    ctx.moveTo(-15, 6);
    ctx.bezierCurveTo(-18, -18, -8, -32, 0, -32);
    ctx.bezierCurveTo(8, -32, 18, -18, 15, 6);
    ctx.quadraticCurveTo(0, 12, -15, 6);
    ctx.closePath();
    ctx.fillStyle = "#140d0a";
    ctx.fill();
    ctx.strokeStyle = trim; ctx.lineWidth = 2.1; ctx.stroke();

    // Broche na garganta
    drawGem(ctx, 0, 14, 5, dna.gemShape, p.elem ? p.elem.light : dna.gemColor);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. ROBE DE ARQUIMAGO / TÚNICA CERIMONIAL (gola alta, estola & faixas)
     -------------------------------------------------------------------------- */
  DRAWERS.robe_archmage = function (ctx, p) {
    const dna = p.dna;
    const col = p.elem ? p.elem.main : dna.clothColor;
    const trim = p.grau >= 1 ? "#eab308" : dna.clothAccent;
    ctx.save();
    ctx.translate(64, 66);

    // Gola alta de conjurador ao fundo
    ctx.beginPath();
    ctx.moveTo(-18, -24); ctx.lineTo(-24, -40); ctx.lineTo(0, -32);
    ctx.lineTo(24, -40); ctx.lineTo(18, -24); ctx.closePath();
    ctx.fillStyle = shadeHex(col, -0.35); ctx.fill(); inkStroke(ctx, 2.0);

    // Corpo e mangas largas do robe
    const robePath = () => {
      ctx.beginPath();
      ctx.moveTo(-14, -28); ctx.lineTo(-38, -8); ctx.lineTo(-32, 10);
      ctx.lineTo(-20, 4); ctx.lineTo(-26, 36);
      ctx.quadraticCurveTo(0, 42, 26, 36);
      ctx.lineTo(20, 4); ctx.lineTo(32, 10);
      ctx.lineTo(38, -8); ctx.lineTo(14, -28);
      ctx.quadraticCurveTo(0, -22, -14, -28);
      ctx.closePath();
    };
    robePath();
    const g = ctx.createLinearGradient(-34, -30, 34, 40);
    g.addColorStop(0, shadeHex(col, 0.25));
    g.addColorStop(0.55, col);
    g.addColorStop(1, shadeHex(col, -0.45));
    ctx.fillStyle = g;
    ctx.fill();
    ctx.save(); robePath(); ctx.clip(); drawFabricFoldsClip(ctx, -26, -24, 52, 64, 6); ctx.restore();
    robePath();
    inkStroke(ctx, 2.2);

    // Estola vertical bordada + faixa na cintura
    ctx.fillStyle = trim;
    ctx.fillRect(-5, -24, 10, 62);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.4;
    ctx.strokeRect(-5, -24, 10, 62);

    ctx.fillStyle = shadeHex(col, -0.4);
    ctx.fillRect(-20, 2, 40, 7);
    ctx.strokeRect(-20, 2, 40, 7);
    drawGem(ctx, 0, 5.5, 4.5, dna.gemShape, p.elem ? p.elem.light : dna.gemColor);
    drawEmblem(ctx, 0, -10, 5.5, dna.emblemType, "#22140b");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. ALJAVA / ESTOJO DE VIROTES (couro costurado + leque de flechas)
     -------------------------------------------------------------------------- */
  DRAWERS.quiver_case = function (ctx, p) {
    const dna = p.dna;
    const fletchCol = p.elem ? p.elem.main : dna.clothColor;
    ctx.save();
    ctx.translate(64, 66);
    ctx.rotate(0.28 + dna.tilt * 0.5);

    // 5 flechas saindo da boca da aljava
    [-11, -5.5, 0, 5.5, 11].forEach((fx, i) => {
      const h = -44 + Math.abs(i - 2) * 3;
      ctx.strokeStyle = dna.woodPal[1]; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(fx, -14); ctx.lineTo(fx * 1.25, h); ctx.stroke();

      // Empenagem colorida
      ctx.fillStyle = i % 2 === 0 ? fletchCol : "#f4e4c1";
      ctx.beginPath();
      ctx.moveTo(fx * 1.25, h);
      ctx.lineTo(fx * 1.25 - 4.5, h + 11);
      ctx.lineTo(fx * 1.25, h + 8);
      ctx.lineTo(fx * 1.25 + 4.5, h + 11);
      ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.1);
    });

    // Alça de ombro curva
    ctx.beginPath();
    ctx.moveTo(-14, -10); ctx.bezierCurveTo(-34, -4, -32, 30, -8, 28);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 6.5; ctx.stroke();
    ctx.strokeStyle = dna.wrapColor; ctx.lineWidth = 3.6; ctx.stroke();

    // Corpo cônico da aljava de couro
    ctx.beginPath();
    ctx.moveTo(-17, -16); ctx.lineTo(17, -16);
    ctx.lineTo(11, 34); ctx.quadraticCurveTo(0, 40, -11, 34); ctx.closePath();
    ctx.fillStyle = makeWoodGrad(ctx, -17, -16, 17, 36, dna);
    ctx.fill(); inkStroke(ctx, 2.3);

    // Abertura + cintas de reforço com costura
    ctx.beginPath(); ctx.ellipse(0, -16, 17, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#2b190d"; ctx.fill(); inkStroke(ctx, 1.9);

    ctx.fillStyle = dna.trimColor;
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.6;
    ctx.fillRect(-15, -4, 30, 6); ctx.strokeRect(-15, -4, 30, 6);
    ctx.fillRect(-12.5, 20, 25, 6); ctx.strokeRect(-12.5, 20, 25, 6);
    drawLeatherStitching(ctx, -12, 8, 12, 8);
    ctx.restore();
  };

  art.registerDrawers(DRAWERS, LABELS, {
    id: "items_pack_1",
    label: "Pack 1: Armas Exóticas, Fogo & Defesas (+20)",
    version: "7.4.0"
  });
})(window);
