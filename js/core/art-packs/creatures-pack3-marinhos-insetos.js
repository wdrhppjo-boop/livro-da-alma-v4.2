/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 2, ENTREGA 2.4: PACK 3 DE CRIATURAS
   (MARINHOS, ABISSAIS, CRUSTÁCEOS, ARACNÍDEOS & INSETOS — +20 ARQUÉTIPOS)
   Arquivo: js/core/art-packs/creatures-pack3-marinhos-insetos.js
   Registro automático via: window.LIVRO_ALMA_CREATURE_ART.registerArchetypes(...)
   Arquétipos incluídos (20):
     [Parte 1/2] shark_megalodon, whale_leviathan, octopus_kraken,
                 jellyfish_flumph, crab_chuul, eel_ray_fish,
                 seahorse_narwhal_walrus, merfolk_triton, sahuagin_kuotoa,
                 scorpion_arach
     [Parte 2/2] beetle_ankheg, wasp_bee, mantis_thrikreen, ant_kruthik,
                 moth_dragonfly, centipede_remorhaz, purple_worm,
                 rust_monster, drider_ettercap, flail_snail
   ============================================================================ */

(function (global) {
  "use strict";

  const cArt = global.LIVRO_ALMA_CREATURE_ART;
  if (!cArt || typeof cArt.registerArchetypes !== "function" || !cArt.HELPERS) return;

  const H = cArt.HELPERS;
  const {
    inkStroke, rrPath, drawGlowingEye, drawPortraitCrown,
    drawScalesPatch, drawShoulders, drawHeadGrad, drawRadialHeadGrad,
    drawWhiskers, drawSparkle, shadeHex
  } = H;

  const LABELS = {
    shark_megalodon:         "Tubarão / Megalodonte",
    whale_leviathan:         "Baleia / Orca / Leviatã",
    octopus_kraken:          "Polvo / Lula / Kraken",
    jellyfish_flumph:        "Água-Viva / Caravela / Flumph",
    crab_chuul:              "Caranguejo / Lagosta / Chuul",
    eel_ray_fish:            "Enguia / Arraia / Peixe Abissal",
    seahorse_narwhal_walrus: "Cavalo-Marinho / Narval / Morsa",
    merfolk_triton:          "Sereia / Tritão / Nereida",
    sahuagin_kuotoa:         "Sahuagin / Kuo-Toa",
    scorpion_arach:          "Escorpião / Lacrau",
    beetle_ankheg:           "Besouro / Escaravelho / Ankheg",
    wasp_bee:                "Vespa / Abelha / Marimbondo",
    mantis_thrikreen:        "Louva-a-Deus / Thri-Kreen",
    ant_kruthik:             "Formiga / Cupim / Kruthik",
    moth_dragonfly:          "Mariposa / Libélula / Enxame Alado",
    centipede_remorhaz:      "Centopeia / Verme da Carcaça / Remorhaz",
    purple_worm:             "Verme Púrpura / Neothelid",
    rust_monster:            "Monstro Ferrugem",
    drider_ettercap:         "Drider / Ettercap",
    flail_snail:             "Caracol Mangual / Lesma"
  };

  const ARCHETYPES = {};

  /* --------------------------------------------------------------------------
     1. TUBARÃO / CAÇÃO / MEGALODONTE
        (Barbatana dorsal ao fundo, fendas branquiais & mandíbulas com 2 fileiras)
     -------------------------------------------------------------------------- */
  ARCHETYPES.shark_megalodon = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isMega = tr.crNum >= 5;
    const topCol = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#4a6278" : "#384c61");
    const hiCol = shadeHex(topCol, 0.34);
    const loCol = shadeHex(topCol, -0.42);
    const bellyCol = "#e4ebf0";

    // Barbatana dorsal alta recortada ao fundo
    ctx.beginPath();
    ctx.moveTo(-12, -20);
    ctx.quadraticCurveTo(-2, -46, 12, -52);
    ctx.quadraticCurveTo(10, -34, 16, -18);
    ctx.closePath();
    ctx.fillStyle = loCol;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Nadadeiras peitorais laterais largas em ângulo
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 20, 12);
      ctx.quadraticCurveTo(dir * 46, 14, dir * 50, 32);
      ctx.quadraticCurveTo(dir * 34, 34, dir * 18, 28);
      ctx.closePath();
      ctx.fillStyle = loCol;
      ctx.fill();
      inkStroke(ctx, 2.0);
    });

    // Tronco fusiforme frontal / ventre claro
    ctx.beginPath();
    ctx.moveTo(-34, 46);
    ctx.quadraticCurveTo(-36, 4, -22, -22);
    ctx.quadraticCurveTo(0, -34, 22, -22);
    ctx.quadraticCurveTo(36, 4, 34, 46);
    ctx.closePath();
    const bg = ctx.createLinearGradient(0, -32, 0, 44);
    bg.addColorStop(0, hiCol);
    bg.addColorStop(0.55, topCol);
    bg.addColorStop(1, loCol);
    ctx.fillStyle = bg;
    ctx.fill();
    inkStroke(ctx, 2.4);

    // Ventre branco inferior
    ctx.beginPath();
    ctx.moveTo(-26, 46);
    ctx.quadraticCurveTo(-24, 14, -18, 4);
    ctx.lineTo(18, 4);
    ctx.quadraticCurveTo(24, 14, 26, 46);
    ctx.closePath();
    ctx.fillStyle = bellyCol;
    ctx.fill();

    // 4 pares de fendas branquiais laterais
    ctx.strokeStyle = "#160d08";
    ctx.lineWidth = 1.8;
    [-1, 1].forEach((dir) => {
      [6, 12, 18].forEach((gy) => {
        ctx.beginPath();
        ctx.moveTo(dir * 26, gy);
        ctx.quadraticCurveTo(dir * 29, gy + 3, dir * 27, gy + 7);
        ctx.stroke();
      });
    });

    // Cicatrizes de combate marinho em tubarões grandes / Megalodonte
    if (isMega || tr.scarStyle >= 2) {
      ctx.strokeStyle = "rgba(220, 232, 240, 0.55)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-16, -20); ctx.lineTo(-4, -11);
      ctx.moveTo(-14, -15); ctx.lineTo(-6, -8);
      ctx.stroke();
    }

    // Focinho cônico proeminente + narinas oblíquas
    ctx.beginPath();
    ctx.moveTo(-26, 0);
    ctx.quadraticCurveTo(-22, -28, 0, -32);
    ctx.quadraticCurveTo(22, -28, 26, 0);
    ctx.quadraticCurveTo(0, -10, -26, 0);
    ctx.closePath();
    ctx.fillStyle = hiCol;
    ctx.fill();
    inkStroke(ctx, 2.0);

    ctx.fillStyle = "#160d08";
    ctx.beginPath();
    ctx.ellipse(-9, -15, 2.8, 1.4, -0.45, 0, Math.PI * 2);
    ctx.ellipse(9, -15, 2.8, 1.4, 0.45, 0, Math.PI * 2);
    ctx.fill();

    // Bocarra em arco repleta de dentes triangulares (2 fileiras!)
    ctx.beginPath();
    ctx.moveTo(-24, 4);
    ctx.quadraticCurveTo(0, -10, 24, 4);
    ctx.quadraticCurveTo(22, 26, 0, 30);
    ctx.quadraticCurveTo(-22, 26, -24, 4);
    ctx.closePath();
    ctx.fillStyle = "#3f0c18";
    ctx.fill();
    inkStroke(ctx, 2.3);

    // Gengiva superior + dentes triangulares superiores
    ctx.fillStyle = "#f8fafc";
    const upperX = [-18, -12, -6, 0, 6, 12, 18];
    upperX.forEach((tx, idx) => {
      const archY = 2 - Math.cos(((idx - 3) / 3) * 1.1) * 5;
      const len = isMega ? 10 : 7.8;
      ctx.beginPath();
      ctx.moveTo(tx - 3.2, archY);
      ctx.lineTo(tx, archY + len);
      ctx.lineTo(tx + 3.2, archY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.0; ctx.stroke();
    });

    // Fileira inferior de dentes
    [-14, -8, -2, 4, 10, 14].forEach((tx, idx) => {
      const baseY = 25 - Math.abs(idx - 2.5) * 1.6;
      ctx.beginPath();
      ctx.moveTo(tx - 2.4, baseY);
      ctx.lineTo(tx, baseY - 6.8);
      ctx.lineTo(tx + 2.4, baseY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.0; ctx.stroke();
    });

    // Olhos laterais escuros e gélidos (ou brilhantes se mágico/megalodonte)
    [-21, 21].forEach((ex) => {
      if (tr.aura || isMega) {
        drawGlowingEye(ctx, ex, -7, 4.2, 3.4, tr.eye, false);
      } else {
        ctx.beginPath(); ctx.arc(ex, -7, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = "#0b0d12"; ctx.fill(); inkStroke(ctx, 1.3);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(ex - 1.4, -8.4, 1.3, 0, Math.PI * 2); ctx.fill();
      }
    });

    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. BALEIA / ORCA / CACHALOTE / LEVIATÃ
        (Crânio cetáceo colossal, cracas/placas no Leviatã & jato d'água/raios)
     -------------------------------------------------------------------------- */
  ARCHETYPES.whale_leviathan = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isLeviathan = tr.crNum >= 10 || tr.typeKey === "elemental" || tr.typeKey === "monstruosidade";
    const isOrca = !isLeviathan && tr.variant % 2 === 1;
    const bodyMain = isOrca ? "#1c202a" : (isLeviathan ? "#0f4c5c" : (tr.aura ? tr.skin : "#2b547e"));
    const bodyHi = shadeHex(bodyMain, 0.34);
    const bodyLo = shadeHex(bodyMain, -0.42);

    // Esguicho d'água / coroa de ondas atrás da cabeça
    ctx.save();
    ctx.strokeStyle = isLeviathan ? "#7dd3fc" : "#e0f2fe";
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -28); ctx.quadraticCurveTo(-8, -46, -24, -44);
    ctx.moveTo(0, -28); ctx.quadraticCurveTo(8, -46, 24, -44);
    ctx.stroke();
    ctx.restore();

    // Espinhos marinhos / chifres de coral no Leviatã
    if (isLeviathan) {
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 16, -22);
        ctx.quadraticCurveTo(dir * 38, -36, dir * 44, -48);
        ctx.quadraticCurveTo(dir * 30, -28, dir * 24, -10);
        ctx.closePath();
        ctx.fillStyle = "#38bdf8";
        ctx.fill(); inkStroke(ctx, 1.9);
      });
    }

    // Cabeça cetácea colossal em 3/4 emergindo das ondas
    ctx.beginPath();
    ctx.moveTo(-42, 34);
    ctx.bezierCurveTo(-44, -16, -24, -36, 4, -34);
    ctx.bezierCurveTo(32, -32, 44, -10, 42, 14);
    ctx.quadraticCurveTo(38, 28, 16, 30);
    ctx.lineTo(-42, 34);
    ctx.closePath();
    const wg = ctx.createRadialGradient(-8, -14, 6, 0, 0, 46);
    wg.addColorStop(0, bodyHi);
    wg.addColorStop(0.55, bodyMain);
    wg.addColorStop(1, bodyLo);
    ctx.fillStyle = wg;
    ctx.fill();
    inkStroke(ctx, 2.4);

    // Marca branca icônica da Orca ou pregas ventrais da Baleia
    if (isOrca) {
      ctx.beginPath();
      ctx.ellipse(-10, -10, 12, 6, -0.35, 0, Math.PI * 2);
      ctx.fillStyle = "#f8fafc"; ctx.fill(); inkStroke(ctx, 1.4);

      ctx.beginPath();
      ctx.moveTo(-36, 32); ctx.quadraticCurveTo(10, 14, 40, 14);
      ctx.quadraticCurveTo(36, 28, 16, 32); ctx.closePath();
      ctx.fillStyle = "#f8fafc"; ctx.fill();
    } else {
      // Pregas gulares paralelas na mandíbula inferior
      ctx.beginPath();
      ctx.moveTo(-34, 32); ctx.quadraticCurveTo(6, 12, 40, 12);
      ctx.quadraticCurveTo(36, 28, 14, 32); ctx.closePath();
      ctx.fillStyle = isLeviathan ? "#67e8f9" : "#b8d0e0";
      ctx.fill(); inkStroke(ctx, 1.8);

      ctx.strokeStyle = "rgba(15, 23, 42, 0.42)"; ctx.lineWidth = 1.4;
      [18, 23, 28].forEach((y) => {
        ctx.beginPath(); ctx.moveTo(-24, y + 4); ctx.quadraticCurveTo(6, y - 4, 34, y - 2); ctx.stroke();
      });
    }

    // Cracas / placas bioluminescentes no dorso do cetáceo
    ctx.fillStyle = isLeviathan ? "#fef08a" : "#cbd5e1";
    [[-22, -16, 3.2], [-14, -22, 2.6], [16, -20, 3.0], [26, -12, 2.4]].forEach(([bx, by, br]) => {
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.1);
    });

    // Linha bucal (dentes se Leviatã/Orca)
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-12, 16); ctx.quadraticCurveTo(16, 10, 40, 12); ctx.stroke();

    if (isLeviathan) {
      ctx.fillStyle = "#e0f2fe";
      [8, 15, 22, 29, 35].forEach((tx) => {
        ctx.beginPath(); ctx.moveTo(tx - 2, 11); ctx.lineTo(tx, 18); ctx.lineTo(tx + 2, 11); ctx.closePath(); ctx.fill();
      });
    }

    // Olho profundo luminoso
    drawGlowingEye(ctx, 10, -4, 4.8, 3.6, isLeviathan ? "#7dd3fc" : (tr.aura ? tr.eye : "#fef08a"), isLeviathan);

    // Ondas oceânicas na base
    ctx.beginPath();
    ctx.moveTo(-48, 34);
    ctx.quadraticCurveTo(-30, 22, -14, 34);
    ctx.quadraticCurveTo(4, 42, 20, 30);
    ctx.quadraticCurveTo(36, 22, 48, 34);
    ctx.lineTo(48, 48); ctx.lineTo(-48, 48); ctx.closePath();
    ctx.fillStyle = "#0369a1"; ctx.fill();
    ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. POLVO / LULA / KRAKEN
        (Manto bulboso com nadadeiras, olhos horizontais & 6 tentáculos c/ ventosas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.octopus_kraken = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const isKraken = tr.crNum >= 8 || tr.isLegendary;
    const mainCol = tr.aura ? tr.skin : (isKraken ? "#7f1d1d" : (tr.variant % 2 === 0 ? "#9d2b57" : "#4338ca"));
    const hiCol = shadeHex(mainCol, 0.34);
    const loCol = shadeHex(mainCol, -0.40);
    const suckerCol = shadeHex(mainCol, 0.56);

    // Tentáculos traseiros agitados em espiral
    const drawTentacle = (pts, width) => {
      const [x0, y0, cx1, cy1, cx2, cy2, x1, y1] = pts;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x1, y1);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = width + 4.2; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = mainCol; ctx.lineWidth = width; ctx.stroke();

      // Ventosas ao longo do tentáculo
      ctx.fillStyle = suckerCol;
      for (let t = 0.22; t <= 0.85; t += 0.22) {
        const mt = 1 - t;
        const px = mt * mt * mt * x0 + 3 * mt * mt * t * cx1 + 3 * mt * t * t * cx2 + t * t * t * x1;
        const py = mt * mt * mt * y0 + 3 * mt * mt * t * cy1 + 3 * mt * t * t * cy2 + t * t * t * y1;
        ctx.beginPath(); ctx.arc(px, py + 2, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 0.8; ctx.stroke();
      }
    };

    // 4 tentáculos altos/laterais + 2 inferiores
    drawTentacle([-14, 14, -42, 8, -50, -14, -36, -26], 6.4);
    drawTentacle([14, 14, 42, 8, 50, -14, 36, -26], 6.4);
    drawTentacle([-18, 22, -40, 26, -44, 42, -26, 46], 6.0);
    drawTentacle([18, 22, 40, 26, 44, 42, 26, 46], 6.0);
    drawTentacle([-8, 24, -18, 36, -8, 44, -14, 48], 5.6);
    drawTentacle([8, 24, 18, 36, 8, 44, 14, 48], 5.6);

    // Nadadeiras laterais pontiagudas no topo do manto (Kraken / Lula)
    if (isKraken || tr.variant % 2 === 1) {
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 12, -38);
        ctx.lineTo(dir * 34, -26);
        ctx.lineTo(dir * 18, -14);
        ctx.closePath();
        ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 2.0);
      });
    }

    // Manto bulboso (cabeça grande abobadada)
    ctx.beginPath();
    ctx.moveTo(-22, 10);
    ctx.bezierCurveTo(-30, -16, -22, -46, 0, -46);
    ctx.bezierCurveTo(22, -46, 30, -16, 22, 10);
    ctx.quadraticCurveTo(18, 24, 0, 26);
    ctx.quadraticCurveTo(-18, 24, -22, 10);
    ctx.closePath();
    const mg = ctx.createRadialGradient(-8, -24, 5, 0, -12, 36);
    mg.addColorStop(0, hiCol); mg.addColorStop(0.55, mainCol); mg.addColorStop(1, loCol);
    ctx.fillStyle = mg; ctx.fill(); inkStroke(ctx, 2.4);

    // Manchas cromatóforas no manto
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    [[-10, -28, 4.5], [10, -24, 3.6], [2, -36, 3.2], [-14, -14, 3.0]].forEach(([sx, sy, sr]) => {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    });

    // Bico córneo central no encontro dos tentáculos
    ctx.beginPath();
    ctx.moveTo(-5, 16); ctx.lineTo(5, 16); ctx.lineTo(0, 25); ctx.closePath();
    ctx.fillStyle = "#261c18"; ctx.fill(); inkStroke(ctx, 1.5);

    // Olhos grandes com pupila horizontal típica de polvo/kraken
    [-12, 12].forEach((ex) => {
      ctx.beginPath(); ctx.ellipse(ex, 2, 7.2, 5.4, ex < 0 ? -0.18 : 0.18, 0, Math.PI * 2);
      ctx.fillStyle = isKraken ? "#fef08a" : (tr.aura ? tr.eye : "#facc15");
      ctx.fill(); inkStroke(ctx, 1.6);
      ctx.fillStyle = "#120a07";
      ctx.fillRect(ex - 4.8, 0.8, 9.6, 2.4);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.beginPath(); ctx.arc(ex - 2.4, -0.5, 1.5, 0, Math.PI * 2); ctx.fill();
    });

    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. ÁGUA-VIVA / CARAVELA / FLUMPH
        (Campânula translúcida brilhante + filamentos; Flumph tem hastes oculares!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.jellyfish_flumph = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 64);

    const isFlumph = tr.typeKey === "aberracao" || tr.variant % 2 === 1;
    const bellMain = isFlumph ? "#c4b5fd" : (tr.aura ? tr.skin : "#38bdf8");
    const bellHi = isFlumph ? "#f5f3ff" : "#e0f2fe";
    const bellGlow = isFlumph ? "#a78bfa" : "#0284c7";

    // Filamentos urticantes ondulados descendo sob a campânula
    ctx.save();
    const strandXs = [-24, -15, -6, 3, 12, 22];
    strandXs.forEach((sx, idx) => {
      const sway = (idx % 2 === 0 ? 1 : -1) * 7;
      ctx.beginPath();
      ctx.moveTo(sx, 6);
      ctx.bezierCurveTo(sx + sway, 22, sx - sway, 34, sx + sway * 0.6, 48);
      ctx.strokeStyle = idx % 2 === 0 ? bellMain : bellHi;
      ctx.lineWidth = idx === 2 || idx === 3 ? 3.2 : 1.9;
      ctx.lineCap = "round";
      ctx.stroke();
    });
    ctx.restore();

    // Brilho bioluminescente interno
    ctx.save();
    ctx.shadowColor = bellGlow;
    ctx.shadowBlur = 12;

    if (isFlumph) {
      // FLUMPH — Disco achatado flutuante com franjas, boca simpática e 2 hastes oculares!
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 12, -16);
        ctx.quadraticCurveTo(dir * 22, -32, dir * 18, -42);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 5.4; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = bellMain; ctx.lineWidth = 2.8; ctx.stroke();
        drawGlowingEye(ctx, dir * 18, -42, 4.8, 4.8, tr.aura ? tr.eye : "#fde047", false);
      });

      // Corpo em disco voador macio com fendas laterais
      ctx.beginPath();
      ctx.ellipse(0, -4, 38, 18, 0, 0, Math.PI * 2);
      const fg = ctx.createRadialGradient(-8, -10, 4, 0, -4, 38);
      fg.addColorStop(0, bellHi); fg.addColorStop(0.55, bellMain); fg.addColorStop(1, shadeHex(bellMain, -0.32));
      ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.2);

      // Anel bioluminescente ao redor do disco
      ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.0; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.ellipse(0, -4, 28, 10, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      // Boca pequena simpática na frente
      ctx.beginPath(); ctx.arc(0, 4, 4, 0, Math.PI);
      ctx.strokeStyle = "#2e1065"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.restore();
      ctx.restore();
      return;
    }

    // ÁGUA-VIVA / CARAVELA BIOLUMINESCENTE
    ctx.beginPath();
    ctx.moveTo(-36, 4);
    ctx.bezierCurveTo(-38, -32, -18, -46, 0, -46);
    ctx.bezierCurveTo(18, -46, 38, -32, 36, 4);
    // Borda inferior ondulada em 4 lobos
    ctx.quadraticCurveTo(24, 14, 16, 6);
    ctx.quadraticCurveTo(6, 16, 0, 8);
    ctx.quadraticCurveTo(-6, 16, -16, 6);
    ctx.quadraticCurveTo(-24, 14, -36, 4);
    ctx.closePath();

    ctx.globalAlpha = 0.86;
    const jg = ctx.createRadialGradient(-6, -24, 4, 0, -14, 42);
    jg.addColorStop(0, bellHi);
    jg.addColorStop(0.52, bellMain);
    jg.addColorStop(1, shadeHex(bellMain, -0.35));
    ctx.fillStyle = jg; ctx.fill();
    ctx.globalAlpha = 1;
    inkStroke(ctx, 2.1);
    ctx.restore();

    // Órgãos internos luminosos (4 gônadas em trevo dentro da campânula)
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    [[-9, -22], [9, -22], [-11, -12], [11, -12]].forEach(([gx, gy]) => {
      ctx.beginPath(); ctx.ellipse(gx, gy, 5.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();
    });

    // Reflexos translúcidos + pontos bioluminescentes
    ctx.strokeStyle = "rgba(255,255,255,0.72)"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(-6, -18, 22, Math.PI * 1.12, Math.PI * 1.48); ctx.stroke();
    drawSparkle(ctx, -26, -34, 3.0, "#e0f2fe");
    drawSparkle(ctx, 28, 22, 2.6, bellHi);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. CARANGUEJO / LAGOSTA / SIRI / CHUUL
        (Carapaça serrilhada, pinças gigantes erguidas & tentáculos no Chuul)
     -------------------------------------------------------------------------- */
  ARCHETYPES.crab_chuul = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isChuul = tr.crNum >= 3 || tr.typeKey === "aberracao";
    const shellMain = tr.aura ? tr.skin : (isChuul ? "#6b3e26" : "#c2410c");
    const shellHi = shadeHex(shellMain, 0.34);
    const shellLo = shadeHex(shellMain, -0.40);

    // Pernas articuladas laterais saindo por baixo
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.lineJoin = "round";
    const drawLegs = (col, lw) => {
      ctx.strokeStyle = col; ctx.lineWidth = lw;
      [-1, 1].forEach((dir) => {
        [[20, 12, 38, 16, 44, 30], [18, 20, 36, 28, 38, 42], [14, 26, 28, 38, 26, 48]].forEach(([x0, y0, x1, y1, x2, y2]) => {
          ctx.beginPath();
          ctx.moveTo(dir * x0, y0); ctx.lineTo(dir * x1, y1); ctx.lineTo(dir * x2, y2);
          ctx.stroke();
        });
      });
    };
    drawLegs("#160d08", 6.2);
    drawLegs(shellLo, 3.2);

    // Duas pinças / quelas colossais erguidas em guarda
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 18, -2);
      ctx.quadraticCurveTo(dir * 34, -8, dir * 40, -24);
      ctx.bezierCurveTo(dir * 52, -34, dir * 44, -54, dir * 28, -48);
      ctx.lineTo(dir * 34, -34); // vão interno da pinça aberta
      ctx.lineTo(dir * 22, -42);
      ctx.bezierCurveTo(dir * 16, -30, dir * 22, -16, dir * 14, -8);
      ctx.closePath();
      ctx.fillStyle = shellMain;
      ctx.fill();
      inkStroke(ctx, 2.2);

      // Serrilha interna na pinça
      ctx.fillStyle = "#fef3c7";
      ctx.beginPath();
      ctx.arc(dir * 32, -41, 2.0, 0, Math.PI * 2);
      ctx.arc(dir * 28, -37, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });

    // Carapaça larga hexagonal serrilhada
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(24, -12);
    ctx.lineTo(32, 6);
    ctx.lineTo(22, 24);
    ctx.quadraticCurveTo(0, 30, -22, 24);
    ctx.lineTo(-32, 6);
    ctx.lineTo(-24, -12);
    ctx.closePath();
    const cg = ctx.createRadialGradient(-8, -6, 4, 0, 6, 34);
    cg.addColorStop(0, shellHi); cg.addColorStop(0.55, shellMain); cg.addColorStop(1, shellLo);
    ctx.fillStyle = cg; ctx.fill(); inkStroke(ctx, 2.4);

    // Cristas na carapaça
    ctx.strokeStyle = "rgba(22,13,8,0.42)"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-16, -2); ctx.quadraticCurveTo(0, 6, 16, -2);
    ctx.moveTo(-12, 12); ctx.quadraticCurveTo(0, 18, 12, 12);
    ctx.stroke();

    // Pedúnculos oculares erguidos
    [-11, 11].forEach((ex) => {
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.moveTo(ex, -14); ctx.lineTo(ex * 1.15, -26); ctx.stroke();
      ctx.strokeStyle = shellMain; ctx.lineWidth = 2.4; ctx.stroke();
      drawGlowingEye(ctx, ex * 1.15, -27, 4.2, 4.2, isChuul ? "#84cc16" : (tr.aura ? tr.eye : "#fde047"), false);
    });

    // Tentáculos paralisantes bucais no Chuul ou peças bucais no Caranguejo
    if (isChuul) {
      [-9, -3, 3, 9].forEach((tx, idx) => {
        const s = idx % 2 === 0 ? -5 : 5;
        ctx.beginPath();
        ctx.moveTo(tx, 18); ctx.quadraticCurveTo(tx + s, 30, tx - s * 0.6, 40);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.8; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = "#84cc16"; ctx.lineWidth = 2.4; ctx.stroke();
      });
    } else {
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-8, 14); ctx.lineTo(0, 18); ctx.lineTo(8, 14); ctx.stroke();
    }

    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. ENGUIA / ARRAIA-MANTA / PEIXE ABISSAL / PIRANHA
        (0 = Enguia dentada em S; 1 = Arraia-Manta alada; 2 = Piranha/Peixe abissal)
     -------------------------------------------------------------------------- */
  ARCHETYPES.eel_ray_fish = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const mode = tr.variant % 3;

    if (mode === 0) {
      // ENGUIA MORÉIA / ENGUIA ELÉTRICA — Corpo serpentino com barbatana dorsal contínua
      const mainCol = tr.element === "lightning" ? "#0284c7" : (tr.aura ? tr.skin : "#365c42");
      const hiCol = shadeHex(mainCol, 0.34);
      const loCol = shadeHex(mainCol, -0.40);

      // Barbatana dorsal translúcida acompanhando o corpo
      ctx.beginPath();
      ctx.moveTo(-36, 42);
      ctx.bezierCurveTo(-50, 14, -40, -26, -10, -36);
      ctx.lineTo(14, -22);
      ctx.bezierCurveTo(-18, -10, -18, 18, -8, 42);
      ctx.closePath();
      ctx.fillStyle = tr.element === "lightning" ? "#7dd3fc" : "#a3e635";
      ctx.fill(); inkStroke(ctx, 1.8);

      // Corpo sinuoso
      ctx.beginPath();
      ctx.moveTo(-28, 44);
      ctx.bezierCurveTo(-36, 16, -28, -18, -6, -24);
      ctx.lineTo(36, -12);
      ctx.lineTo(30, -2);
      ctx.lineTo(0, -4);
      ctx.bezierCurveTo(-10, 6, -12, 24, -6, 44);
      ctx.closePath();
      ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.2);

      // Mandíbula inferior aberta com dentes agulha
      ctx.beginPath();
      ctx.moveTo(-2, -6); ctx.lineTo(34, 4); ctx.quadraticCurveTo(28, 12, 16, 10); ctx.lineTo(-8, 4); ctx.closePath();
      ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 2.0);

      ctx.fillStyle = "#fef9c3";
      [6, 13, 20, 27].forEach((tx) => {
        ctx.beginPath(); ctx.moveTo(tx - 1.5, -5); ctx.lineTo(tx, 2); ctx.lineTo(tx + 1.5, -5); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(tx - 1.4, 4); ctx.lineTo(tx, -2); ctx.lineTo(tx + 1.4, 4); ctx.closePath(); ctx.fill();
      });

      drawGlowingEye(ctx, 6, -16, 4.4, 3.6, tr.element === "lightning" ? "#fef08a" : (tr.aura ? tr.eye : "#facc15"), true);
      ctx.restore();
      return;
    }

    if (mode === 1) {
      // ARRAIA-MANTA — Asas peitorais largas em losango + cauda chicote + chifres cefálicos
      const mainCol = tr.aura ? tr.skin : "#1e3a5f";
      const hiCol = shadeHex(mainCol, 0.32);
      const loCol = shadeHex(mainCol, -0.40);

      // Cauda longa fina chicoteando para baixo
      ctx.beginPath();
      ctx.moveTo(0, 18); ctx.quadraticCurveTo(10, 34, -6, 48);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 5.4; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = loCol; ctx.lineWidth = 2.6; ctx.stroke();

      // Corpo alado em losango curvo
      ctx.beginPath();
      ctx.moveTo(-12, -24);
      ctx.lineTo(-16, -38); // lóbulo cefálico esquerdo
      ctx.lineTo(-6, -24);
      ctx.lineTo(6, -24);
      ctx.lineTo(16, -38);  // lóbulo cefálico direito
      ctx.lineTo(12, -24);
      ctx.quadraticCurveTo(38, -14, 52, -2);
      ctx.quadraticCurveTo(32, 16, 0, 24);
      ctx.quadraticCurveTo(-32, 16, -52, -2);
      ctx.quadraticCurveTo(-38, -14, -12, -24);
      ctx.closePath();
      const rg = ctx.createRadialGradient(0, -6, 4, 0, 0, 48);
      rg.addColorStop(0, hiCol); rg.addColorStop(0.6, mainCol); rg.addColorStop(1, loCol);
      ctx.fillStyle = rg; ctx.fill(); inkStroke(ctx, 2.2);

      // Manchas claras simétricas nos "ombros" da arraia-manta
      ctx.fillStyle = "rgba(224, 242, 254, 0.55)";
      [-1, 1].forEach((dir) => {
        ctx.beginPath(); ctx.ellipse(dir * 16, -6, 9, 5, dir * 0.45, 0, Math.PI * 2); ctx.fill();
      });

      drawGlowingEye(ctx, -12, -20, 3.6, 2.8, tr.aura ? tr.eye : "#7dd3fc", false);
      drawGlowingEye(ctx, 12, -20, 3.6, 2.8, tr.aura ? tr.eye : "#7dd3fc", false);
      ctx.restore();
      return;
    }

    // PEIXE ABISSAL / PIRANHA (QUIPPER) — Mandíbula saliente + isca luminosa opcional
    const fishMain = tr.aura ? tr.skin : "#2d6a6b";
    const fishHi = shadeHex(fishMain, 0.35);
    const fishLo = shadeHex(fishMain, -0.40);

    // Barbatana dorsal espinhosa
    ctx.beginPath();
    ctx.moveTo(-28, -14); ctx.lineTo(-18, -36); ctx.lineTo(-8, -24);
    ctx.lineTo(0, -38); ctx.lineTo(10, -22); ctx.lineTo(18, -30); ctx.lineTo(20, -10);
    ctx.closePath();
    ctx.fillStyle = fishLo; ctx.fill(); inkStroke(ctx, 1.9);

    // Corpo oval compacto de piranha/peixe-pescador
    const fishPath = () => {
      ctx.beginPath();
      ctx.ellipse(-2, 4, 34, 25, 0, 0, Math.PI * 2);
    };
    fishPath();
    const fg = ctx.createRadialGradient(-10, -6, 4, -2, 4, 34);
    fg.addColorStop(0, fishHi); fg.addColorStop(0.55, fishMain); fg.addColorStop(1, fishLo);
    ctx.fillStyle = fg; ctx.fill();
    ctx.save(); fishPath(); ctx.clip(); drawScalesPatch(ctx, -36, -22, 68, 52, "rgba(255,255,255,0.22)"); ctx.restore();
    fishPath();
    inkStroke(ctx, 2.3);

    // Bocarra prognata cheia de dentes afiados à direita
    ctx.beginPath();
    ctx.moveTo(14, 2); ctx.lineTo(36, -4); ctx.quadraticCurveTo(38, 16, 24, 22); ctx.lineTo(10, 14); ctx.closePath();
    ctx.fillStyle = "#3f0c18"; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.fillStyle = "#fef9c3";
    [18, 24, 30].forEach((tx) => {
      ctx.beginPath(); ctx.moveTo(tx - 2, 1); ctx.lineTo(tx, 9); ctx.lineTo(tx + 2, 1); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx - 2, 18); ctx.lineTo(tx, 10); ctx.lineTo(tx + 2, 18); ctx.closePath(); ctx.fill();
    });

    // Antena com lanterna bioluminescente de peixe abissal
    ctx.beginPath();
    ctx.moveTo(4, -20); ctx.bezierCurveTo(18, -42, 40, -34, 42, -16);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.save();
    ctx.shadowColor = "#fef08a"; ctx.shadowBlur = 9;
    ctx.beginPath(); ctx.arc(42, -14, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = "#fef08a"; ctx.fill();
    ctx.restore();

    drawGlowingEye(ctx, 14, -8, 5.2, 4.4, tr.aura ? tr.eye : "#ef4444", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. CAVALO-MARINHO / NARVAL / MORSA / FOCA
        (0 = Cavalo-Marinho; 1 = Narval de presa espiral; 2 = Morsa de presas e bigodes)
     -------------------------------------------------------------------------- */
  ARCHETYPES.seahorse_narwhal_walrus = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const mode = tr.variant % 3;

    if (mode === 0) {
      // CAVALO-MARINHO — Crista óssea coroada, focinho tubular e placas aneladas
      const mainCol = tr.aura ? tr.skin : "#d97706";
      const hiCol = shadeHex(mainCol, 0.35);
      const loCol = shadeHex(mainCol, -0.36);

      // Barbatana dorsal translúcida nas costas
      ctx.beginPath();
      ctx.moveTo(-20, 6); ctx.quadraticCurveTo(-42, 0, -40, 24);
      ctx.quadraticCurveTo(-30, 32, -18, 28); ctx.closePath();
      ctx.fillStyle = "#fef08a"; ctx.globalAlpha = 0.72; ctx.fill(); ctx.globalAlpha = 1;
      inkStroke(ctx, 1.8);

      // Pescoço e tronco em S com anéis ósseos
      ctx.beginPath();
      ctx.moveTo(-16, 46);
      ctx.bezierCurveTo(-28, 24, -26, -4, -14, -22);
      ctx.lineTo(6, -16);
      ctx.bezierCurveTo(18, 4, 14, 28, 0, 46);
      ctx.closePath();
      ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.2);

      // Anéis ósseos segmentados no tronco
      ctx.strokeStyle = loCol; ctx.lineWidth = 1.8;
      [4, 14, 24, 34].forEach((y) => {
        ctx.beginPath(); ctx.moveTo(-20, y); ctx.quadraticCurveTo(-4, y - 4, 12, y + 2); ctx.stroke();
      });

      // Coroa espinhosa no topo da cabeça
      ctx.beginPath();
      ctx.moveTo(-14, -24); ctx.lineTo(-22, -40); ctx.lineTo(-8, -32);
      ctx.lineTo(-2, -44); ctx.lineTo(6, -30); ctx.lineTo(14, -36); ctx.lineTo(10, -20);
      ctx.closePath();
      ctx.fillStyle = hiCol; ctx.fill(); inkStroke(ctx, 1.9);

      // Cabeça + focinho tubular comprido de cavalo-marinho
      ctx.beginPath();
      ctx.moveTo(-16, -18);
      ctx.quadraticCurveTo(-4, -32, 10, -22);
      ctx.lineTo(38, -16);
      ctx.lineTo(38, -8);
      ctx.lineTo(12, -6);
      ctx.quadraticCurveTo(0, 0, -14, -6);
      ctx.closePath();
      ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.2);

      // Boca trombeta na ponta do focinho
      ctx.beginPath(); ctx.ellipse(39, -12, 3.2, 5.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 1.7);

      drawGlowingEye(ctx, 0, -17, 4.4, 4.4, tr.aura ? tr.eye : "#fef08a", false);
      ctx.restore();
      return;
    }

    if (mode === 1) {
      // NARVAL ÁRTICO — Cabeça arredondada malhada + presa espiralada longa de marfim
      const skinCol = tr.aura ? tr.skin : "#64748b";
      const hiCol = shadeHex(skinCol, 0.34);
      const loCol = shadeHex(skinCol, -0.38);

      // Corpo e cabeça arredondados emergindo do gelo
      ctx.beginPath();
      ctx.moveTo(-42, 36);
      ctx.bezierCurveTo(-42, -10, -22, -30, 0, -28);
      ctx.bezierCurveTo(22, -26, 30, -8, 26, 12);
      ctx.quadraticCurveTo(18, 28, -42, 36);
      ctx.closePath();
      const ng = ctx.createRadialGradient(-10, -12, 4, -6, 2, 42);
      ng.addColorStop(0, hiCol); ng.addColorStop(0.55, skinCol); ng.addColorStop(1, loCol);
      ctx.fillStyle = ng; ctx.fill(); inkStroke(ctx, 2.3);

      // Pintas prateadas/brancas típicas do narval
      ctx.fillStyle = "rgba(241, 245, 249, 0.62)";
      [[-24, -8, 4], [-14, -18, 3.5], [-26, 8, 4.5], [-4, -20, 3], [-12, 2, 3.2]].forEach(([sx, sy, sr]) => {
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
      });

      // Presa espiralada longa projetada em diagonal para a direita/cima
      ctx.beginPath();
      ctx.moveTo(18, -6);
      ctx.lineTo(54, -44);
      ctx.lineTo(24, 3);
      ctx.closePath();
      ctx.fillStyle = "#f5ecd6"; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.strokeStyle = "#9c8d72"; ctx.lineWidth = 1.3;
      for (let t = 0.2; t <= 0.8; t += 0.2) {
        ctx.beginPath();
        ctx.moveTo(18 + 36 * t, -6 - 38 * t);
        ctx.lineTo(24 + 30 * t, 3 - 47 * t);
        ctx.stroke();
      }
      drawSparkle(ctx, 54, -44, 3.6, "#bae6fd");

      drawGlowingEye(ctx, 8, -8, 4.0, 3.4, tr.aura ? tr.eye : "#38bdf8", false);

      // Água gelada na base
      ctx.beginPath();
      ctx.moveTo(-48, 34); ctx.quadraticCurveTo(-20, 26, 0, 36); ctx.quadraticCurveTo(24, 44, 48, 32);
      ctx.lineTo(48, 48); ctx.lineTo(-48, 48); ctx.closePath();
      ctx.fillStyle = "#0284c7"; ctx.fill();
      ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.restore();
      return;
    }

    // MORSA — Corpo gordo enrugado, bigodão cheio de cerdas & 2 longas presas para baixo
    const walMain = tr.aura ? tr.skin : "#8c6852";
    const walHi = shadeHex(walMain, 0.28);
    const walLo = shadeHex(walMain, -0.38);

    drawShoulders(ctx, walLo, 44, 4);

    // Cabeça arredondada sem orelhas externas
    ctx.beginPath();
    ctx.ellipse(0, -10, 24, 22, 0, 0, Math.PI * 2);
    const wg = ctx.createRadialGradient(-6, -18, 4, 0, -10, 25);
    wg.addColorStop(0, walHi); wg.addColorStop(0.55, walMain); wg.addColorStop(1, walLo);
    ctx.fillStyle = wg; ctx.fill(); inkStroke(ctx, 2.3);

    // Presas longas de marfim apontando para baixo
    [-11, 11].forEach((tx) => {
      ctx.beginPath();
      ctx.moveTo(tx - 4.2, 8);
      ctx.quadraticCurveTo(tx + (tx < 0 ? -2 : 2), 26, tx, 42);
      ctx.quadraticCurveTo(tx + (tx < 0 ? 4 : -4), 26, tx + 4.2, 8);
      ctx.closePath();
      ctx.fillStyle = "#f5ecd4"; ctx.fill(); inkStroke(ctx, 1.9);
    });

    // Almofadas enormes do bigode (vibrissas)
    [-11, 11].forEach((bx) => {
      ctx.beginPath(); ctx.ellipse(bx, 6, 13.5, 10, bx < 0 ? -0.15 : 0.15, 0, Math.PI * 2);
      ctx.fillStyle = shadeHex(walMain, 0.18); ctx.fill(); inkStroke(ctx, 2.0);
    });

    // Cerdas grossas do bigodão
    ctx.strokeStyle = "#e8dcc4"; ctx.lineWidth = 1.6;
    [-1, 1].forEach((dir) => {
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(dir * (8 + i * 3), 4 + i * 1.5);
        ctx.lineTo(dir * (24 + i * 4), 10 + i * 3);
        ctx.stroke();
      }
    });

    // Olhos pequenos brilhantes
    drawGlowingEye(ctx, -11, -14, 3.6, 3.2, tr.aura ? tr.eye : "#f5e6c8", false);
    drawGlowingEye(ctx, 11, -14, 3.6, 3.2, tr.aura ? tr.eye : "#f5e6c8", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. SEREIA / TRITÃO / NEREIDA / MERFOLK
        (Orelhas em barbatana, diadema de coral/pérola & escamas iridescentes)
     -------------------------------------------------------------------------- */
  ARCHETYPES.merfolk_triton = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const skinMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#4ba3a8" : "#6ea8c9");
    const skinHi = shadeHex(skinMain, 0.34);
    const skinLo = shadeHex(skinMain, -0.38);
    const hairCol = tr.variant % 2 === 0 ? "#0f4c5c" : "#155e75";
    const finCol = tr.aura ? tr.accent : "#34d399";

    // Cabelo fluido flutuando como algas/correnteza ao fundo
    ctx.beginPath();
    ctx.moveTo(-26, 44);
    ctx.bezierCurveTo(-44, 16, -38, -28, 0, -40);
    ctx.bezierCurveTo(38, -28, 44, 16, 26, 44);
    ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 2.2);

    // Ombros escamados com ombreira de conchas/coral
    drawShoulders(ctx, skinLo, 36, 12);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(-36, 48); ctx.quadraticCurveTo(-32, 14, -14, 12); ctx.lineTo(14, 12); ctx.quadraticCurveTo(32, 14, 36, 48); ctx.closePath();
    ctx.clip();
    drawScalesPatch(ctx, -36, 12, 72, 36, "rgba(186, 230, 253, 0.38)");
    ctx.restore();

    // Colar de pérolas marinhas no pescoço
    ctx.fillStyle = "#f8fafc";
    [-12, -6, 0, 6, 12].forEach((px, i) => {
      const py = 18 + (2 - Math.abs(i - 2)) * 2.2;
      ctx.beginPath(); ctx.arc(px, py, 2.8, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.0);
    });

    // Orelhas em leque de barbatana translúcida com raios
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -14);
      ctx.lineTo(dir * 36, -26);
      ctx.quadraticCurveTo(dir * 34, -8, dir * 32, 2);
      ctx.lineTo(dir * 16, -2);
      ctx.closePath();
      ctx.fillStyle = finCol; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(dir * 17, -10); ctx.lineTo(dir * 33, -20);
      ctx.moveTo(dir * 17, -6); ctx.lineTo(dir * 31, -8);
      ctx.stroke();
    });

    // Rosto gracioso élfico-aquático
    ctx.beginPath();
    ctx.ellipse(0, -8, 17, 22, 0, 0, Math.PI * 2);
    const fg = ctx.createRadialGradient(-5, -16, 3, 0, -8, 22);
    fg.addColorStop(0, skinHi); fg.addColorStop(0.55, skinMain); fg.addColorStop(1, skinLo);
    ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.1);

    // Brânquias finas discretas nas bochechas/pescoço
    ctx.strokeStyle = skinLo; ctx.lineWidth = 1.4;
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 11, 2); ctx.lineTo(dir * 15, 4);
      ctx.moveTo(dir * 10, 6); ctx.lineTo(dir * 14, 8);
      ctx.stroke();
    });

    // Diadema / coroa de coral e pérola na testa
    ctx.beginPath();
    ctx.moveTo(-16, -22); ctx.lineTo(-9, -32); ctx.lineTo(0, -37);
    ctx.lineTo(9, -32); ctx.lineTo(16, -22); ctx.quadraticCurveTo(0, -25, -16, -22); ctx.closePath();
    ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 1.7);
    ctx.beginPath(); ctx.arc(0, -28, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = "#38bdf8"; ctx.fill(); inkStroke(ctx, 1.1);

    // Olhos luminosos oceânicos + lábios serenos
    drawGlowingEye(ctx, -6.8, -9, 4.0, 2.8, tr.aura ? tr.eye : "#7dd3fc", false);
    drawGlowingEye(ctx, 6.8, -9, 4.0, 2.8, tr.aura ? tr.eye : "#7dd3fc", false);
    ctx.strokeStyle = "#164e63"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-5, 4); ctx.quadraticCurveTo(0, 6.5, 5, 4); ctx.stroke();

    if (tr.isCrowned) drawPortraitCrown(ctx, -38, "#eab308");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. SAHUAGIN / KUO-TOA / HOMEM-PEIXE
        (Par = Sahuagin de crista dorsal e dentes de tubarão;
         Ímpar = Kuo-Toa anfíbio-pisciano de olhos globosos laterais enormes)
     -------------------------------------------------------------------------- */
  ARCHETYPES.sahuagin_kuotoa = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isKuoToa = tr.variant % 2 === 1;

    if (isKuoToa) {
      // KUO-TOA — Olhos globosos gigantes virados para fora + barbilhos + boca escancarada
      const ktMain = tr.aura ? tr.skin : "#5c7578";
      const ktHi = shadeHex(ktMain, 0.32);
      const ktLo = shadeHex(ktMain, -0.38);

      drawShoulders(ctx, ktLo, 36, 12);

      // Crista gelatinosa ondulada no alto da cabeça
      ctx.beginPath();
      ctx.moveTo(-10, -24); ctx.quadraticCurveTo(0, -44, 10, -24); ctx.closePath();
      ctx.fillStyle = "#38bdf8"; ctx.fill(); inkStroke(ctx, 1.8);

      // Cabeça viscosa oval-triangular de peixe abissal
      ctx.beginPath();
      ctx.ellipse(0, -4, 23, 25, 0, 0, Math.PI * 2);
      const kg = ctx.createRadialGradient(-6, -14, 4, 0, -4, 26);
      kg.addColorStop(0, ktHi); kg.addColorStop(0.55, ktMain); kg.addColorStop(1, ktLo);
      ctx.fillStyle = kg; ctx.fill(); inkStroke(ctx, 2.2);

      // Olhos gigantes esbugalhados projetados nas laterais (traço clássico do Kuo-Toa!)
      [-22, 22].forEach((ex) => {
        ctx.beginPath(); ctx.arc(ex, -10, 10.5, 0, Math.PI * 2);
        ctx.fillStyle = "#fef9c3"; ctx.fill(); inkStroke(ctx, 2.0);
        // Pupila esbugalhada olhando ligeiramente para fora
        ctx.beginPath(); ctx.arc(ex + (ex < 0 ? -2.2 : 2.2), -10, 4.6, 0, Math.PI * 2);
        ctx.fillStyle = "#160d08"; ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(ex - 2, -13, 1.8, 0, Math.PI * 2); ctx.fill();
      });

      // Bocarra úmida cheia de dentes finos + barbilhos de bagre
      ctx.beginPath(); ctx.ellipse(0, 11, 14, 7.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#3b0d18"; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.fillStyle = "#fef9c3";
      for (let x = -10; x <= 10; x += 4) {
        ctx.beginPath(); ctx.moveTo(x - 1.4, 5); ctx.lineTo(x, 10); ctx.lineTo(x + 1.4, 5); ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = ktHi; ctx.lineWidth = 2.6; ctx.lineCap = "round";
      [-1, 1].forEach((dir) => {
        ctx.beginPath(); ctx.moveTo(dir * 14, 12); ctx.quadraticCurveTo(dir * 26, 18, dir * 24, 30); ctx.stroke();
      });
      ctx.restore();
      return;
    }

    // SAHUAGIN — Demônio-dos-Mares com crista espinhosa, barbatanas laterais & dentes serrilhados
    const sahMain = tr.aura ? tr.skin : "#2f6e5c";
    const sahHi = shadeHex(sahMain, 0.34);
    const sahLo = shadeHex(sahMain, -0.40);
    const finCol = "#16a34a";

    // Crista dorsal alta com espinhos
    ctx.beginPath();
    ctx.moveTo(-6, -24); ctx.lineTo(-10, -46); ctx.lineTo(-2, -38);
    ctx.lineTo(0, -50); ctx.lineTo(2, -38); ctx.lineTo(10, -46); ctx.lineTo(6, -24);
    ctx.closePath();
    ctx.fillStyle = finCol; ctx.fill(); inkStroke(ctx, 1.9);

    // Barbatanas laterais pontudas nas orelhas
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -12); ctx.lineTo(dir * 36, -24); ctx.lineTo(dir * 30, -8);
      ctx.lineTo(dir * 38, 2); ctx.lineTo(dir * 18, 6); ctx.closePath();
      ctx.fillStyle = finCol; ctx.fill(); inkStroke(ctx, 1.9);
    });

    drawShoulders(ctx, sahLo, 38, 10);

    // Cabeça feroz angulosa de predador marinho
    const headPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -30); ctx.lineTo(20, -16); ctx.lineTo(21, 6);
      ctx.lineTo(13, 24); ctx.lineTo(0, 28); ctx.lineTo(-13, 24);
      ctx.lineTo(-21, 6); ctx.lineTo(-20, -16); ctx.closePath();
    };
    headPath();
    const sg = ctx.createLinearGradient(-21, -30, 21, 28);
    sg.addColorStop(0, sahHi); sg.addColorStop(0.55, sahMain); sg.addColorStop(1, sahLo);
    ctx.fillStyle = sg; ctx.fill();
    ctx.save(); headPath(); ctx.clip(); drawScalesPatch(ctx, -22, -28, 44, 56); ctx.restore();
    headPath();
    inkStroke(ctx, 2.2);

    // Guelras nas bochechas
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    [-1, 1].forEach((dir) => {
      [2, 7, 12].forEach((gy) => {
        ctx.beginPath(); ctx.moveTo(dir * 14, gy); ctx.lineTo(dir * 18, gy + 2); ctx.stroke();
      });
    });

    // Boca larga cheia de dentes triangulares de tubarão
    ctx.beginPath();
    ctx.moveTo(-14, 13); ctx.quadraticCurveTo(0, 9, 14, 13);
    ctx.quadraticCurveTo(10, 24, 0, 24); ctx.quadraticCurveTo(-10, 24, -14, 13); ctx.closePath();
    ctx.fillStyle = "#3b0a16"; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.fillStyle = "#fef9c3";
    [-9, -3, 3, 9].forEach((tx) => {
      ctx.beginPath(); ctx.moveTo(tx - 2.2, 12); ctx.lineTo(tx, 19); ctx.lineTo(tx + 2.2, 12); ctx.closePath(); ctx.fill();
    });

    // Olhos vermelhos/dourados ferozes sob arcada severa
    drawGlowingEye(ctx, -9.5, -8, 4.8, 3.2, tr.aura ? tr.eye : "#ef4444", true);
    drawGlowingEye(ctx, 9.5, -8, 4.8, 3.2, tr.aura ? tr.eye : "#ef4444", true);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-16, -14); ctx.lineTo(-4, -10); ctx.moveTo(16, -14); ctx.lineTo(4, -10); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. ESCORPIÃO / LACRAU
         (Cauda segmentada arqueada acima da cabeça com ferrão + pinças abertas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.scorpion_arach = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const chitMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#8c3b1e" : "#2f2a33");
    const chitHi = shadeHex(chitMain, 0.36);
    const chitLo = shadeHex(chitMain, -0.42);
    const venCol = tr.aura ? tr.aura.main : "#22c55e";

    // Cauda segmentada curvando-se ameaçadoramente por cima da cabeça!
    [[0, -14, 10, 8], [0, -24, 9, 7.5], [0, -34, 8, 7], [0, -43, 7, 6.5]].forEach(([tx, ty, rx, ry]) => {
      ctx.beginPath(); ctx.ellipse(tx, ty, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = chitMain; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.beginPath(); ctx.ellipse(tx - 2, ty - 2, rx * 0.45, ry * 0.35, 0, 0, Math.PI * 2); ctx.fill();
    });

    // Télson bulboso + ferrão negro afiado gotejando veneno
    ctx.beginPath();
    ctx.ellipse(0, -48, 8.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = chitHi; ctx.fill(); inkStroke(ctx, 1.9);
    ctx.beginPath();
    ctx.moveTo(-3.5, -45); ctx.quadraticCurveTo(0, -32, 0, -25); ctx.quadraticCurveTo(2, -32, 3.5, -45); ctx.closePath();
    ctx.fillStyle = "#160d08"; ctx.fill();
    // Gota de veneno verde na ponta do ferrão
    ctx.beginPath();
    ctx.moveTo(0, -25); ctx.quadraticCurveTo(3.5, -20, 0, -17); ctx.quadraticCurveTo(-3.5, -20, 0, -25);
    ctx.fillStyle = venCol; ctx.fill();

    // Pernas articuladas laterais de aracnídeo
    const drawLegs = (col, lw) => {
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.lineJoin = "round";
      [-1, 1].forEach((dir) => {
        [[16, 12, 34, 10, 44, 24], [16, 18, 36, 22, 42, 36], [14, 24, 30, 34, 32, 46]].forEach(([x0, y0, x1, y1, x2, y2]) => {
          ctx.beginPath(); ctx.moveTo(dir * x0, y0); ctx.lineTo(dir * x1, y1); ctx.lineTo(dir * x2, y2); ctx.stroke();
        });
      });
    };
    drawLegs("#160d08", 5.4);
    drawLegs(chitLo, 2.8);

    // Pedipalpos (pinças enormes articuladas erguidas na frente)
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 15, 2);
      ctx.quadraticCurveTo(dir * 34, -4, dir * 38, -20);
      ctx.bezierCurveTo(dir * 48, -32, dir * 42, -46, dir * 26, -38);
      ctx.lineTo(dir * 32, -26);
      ctx.lineTo(dir * 20, -32);
      ctx.bezierCurveTo(dir * 16, -22, dir * 22, -10, dir * 13, -4);
      ctx.closePath();
      ctx.fillStyle = chitMain; ctx.fill(); inkStroke(ctx, 2.1);
    });

    // Cefalotórax / carapaça frontal quitinosa segmentada
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(20, -4);
    ctx.lineTo(22, 16);
    ctx.quadraticCurveTo(0, 28, -22, 16);
    ctx.lineTo(-20, -4);
    ctx.closePath();
    const sg = ctx.createRadialGradient(-5, 2, 3, 0, 8, 26);
    sg.addColorStop(0, chitHi); sg.addColorStop(0.55, chitMain); sg.addColorStop(1, chitLo);
    ctx.fillStyle = sg; ctx.fill(); inkStroke(ctx, 2.3);

    // Quelíceras dianteiras (pequenas pinças na boca)
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 4, 18); ctx.quadraticCurveTo(dir * 10, 28, dir * 2, 30); ctx.lineTo(dir * 2, 20); ctx.closePath();
      ctx.fillStyle = "#160d08"; ctx.fill();
    });

    // Olhos múltiplos brilhantes (2 centrais + 4 laterais)
    drawGlowingEye(ctx, -5.5, 4, 3.2, 3.2, tr.aura ? tr.eye : "#fde047", false);
    drawGlowingEye(ctx, 5.5, 4, 3.2, 3.2, tr.aura ? tr.eye : "#fde047", false);
    drawGlowingEye(ctx, -14, 1, 2.0, 2.0, tr.aura ? tr.eye : "#fde047", false);
    drawGlowingEye(ctx, 14, 1, 2.0, 2.0, tr.aura ? tr.eye : "#fde047", false);
    ctx.restore();
  };

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     11. BESOURO / ESCARAVELHO / ANKHEG
         (Élitros blindados com brilho especular; Ankheg com mandíbulas ácidas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.beetle_ankheg = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isAnkheg = tr.crNum >= 2 || tr.typeKey === "monstruosidade" || tr.element === "acid";
    const mainCol = isAnkheg ? "#6b4728" : (tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#245c4f" : "#3a345c"));
    const hiCol = shadeHex(mainCol, 0.38);
    const loCol = shadeHex(mainCol, -0.44);
    const acidCol = tr.aura ? tr.aura.main : "#84cc16";

    // Antenas segmentadas em leque / cotovelo
    [-1, 1].forEach((dir) => {
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.6; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(dir * 12, -16);
      ctx.lineTo(dir * 26, -34);
      ctx.lineTo(dir * 42, -28);
      ctx.stroke();
      ctx.strokeStyle = hiCol; ctx.lineWidth = 2.2; ctx.stroke();

      // Lamelas na ponta da antena (típicas de escaravelho)
      if (!isAnkheg) {
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.ellipse(dir * 43, -28 + k * 3.5, 4.5, 1.8, dir * 0.25, 0, Math.PI * 2);
          ctx.fillStyle = tr.accent; ctx.fill(); inkStroke(ctx, 1.0);
        }
      }
    });

    // Pernas dianteiras quitinosas escavadoras
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 22, 16);
      ctx.lineTo(dir * 42, 8);
      ctx.lineTo(dir * 48, 30);
      ctx.lineTo(dir * 40, 34);
      ctx.lineTo(dir * 34, 18);
      ctx.lineTo(dir * 20, 26);
      ctx.closePath();
      ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 1.9);
    });

    // Pronoto e élitros abobadados ao fundo (carapaça blindada com sulco central)
    ctx.beginPath();
    ctx.moveTo(-36, 44);
    ctx.bezierCurveTo(-40, 6, -28, -22, 0, -24);
    ctx.bezierCurveTo(28, -22, 40, 6, 36, 44);
    ctx.closePath();
    const bg = ctx.createRadialGradient(-10, -8, 5, 0, 12, 42);
    bg.addColorStop(0, hiCol); bg.addColorStop(0.55, mainCol); bg.addColorStop(1, loCol);
    ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.4);

    // Linha divisória dos élitros + brilho metálico iridescente
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, 44); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-32, 8); ctx.quadraticCurveTo(0, 0, 32, 8); ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,0.42)"; ctx.lineWidth = 3.0; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(-10, 18, 16, Math.PI * 1.15, Math.PI * 1.48); ctx.stroke();

    // Cabeça quitinosa encaixada no pronoto
    ctx.beginPath();
    ctx.moveTo(0, -18); ctx.lineTo(22, -8); ctx.lineTo(20, 12);
    ctx.quadraticCurveTo(0, 18, -20, 12); ctx.lineTo(-22, -8); ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -2, 22, { skinLight: hiCol, skin: mainCol, skinDark: loCol });
    ctx.fill(); inkStroke(ctx, 2.2);

    if (isAnkheg) {
      // Mandíbulas trituradoras enormes do Ankheg escorrendo ácido verde
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 14, 6);
        ctx.bezierCurveTo(dir * 32, 12, dir * 30, 34, dir * 8, 38);
        ctx.lineTo(dir * 12, 28);
        ctx.lineTo(dir * 6, 24);
        ctx.lineTo(dir * 14, 18);
        ctx.quadraticCurveTo(dir * 16, 12, dir * 9, 10);
        ctx.closePath();
        ctx.fillStyle = "#2b1b12"; ctx.fill(); inkStroke(ctx, 2.0);
      });

      // Gotas de ácido borbulhando entre as mandíbulas
      ctx.fillStyle = acidCol;
      [[-4, 24, 3.2], [5, 29, 2.8], [0, 36, 3.6]].forEach(([gx, gy, gr]) => {
        ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.0);
      });
    } else {
      // Chifre cefálico curvo de besouro-rinoceronte / escaravelho sagrado
      ctx.beginPath();
      ctx.moveTo(-6, -6);
      ctx.quadraticCurveTo(-8, -30, 0, -46);
      ctx.quadraticCurveTo(8, -30, 6, -6);
      ctx.quadraticCurveTo(0, -1, -6, -6);
      ctx.closePath();
      ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 2.0);
      // Pontas bifurcadas no topo do chifre
      ctx.beginPath();
      ctx.moveTo(-3, -38); ctx.lineTo(-9, -48); ctx.lineTo(0, -43);
      ctx.lineTo(9, -48); ctx.lineTo(3, -38); ctx.closePath();
      ctx.fillStyle = hiCol; ctx.fill(); inkStroke(ctx, 1.5);

      // Pinças menores na boca
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 8, 12); ctx.quadraticCurveTo(dir * 16, 22, dir * 6, 27);
        ctx.lineTo(dir * 4, 15); ctx.closePath();
        ctx.fillStyle = "#160d08"; ctx.fill();
      });
    }

    // Olhos compostos facetados brilhantes
    drawGlowingEye(ctx, -14, -4, 4.8, 3.8, isAnkheg ? "#fde047" : (tr.aura ? tr.eye : "#f59e0b"), false);
    drawGlowingEye(ctx, 14, -4, 4.8, 3.8, isAnkheg ? "#fde047" : (tr.aura ? tr.eye : "#f59e0b"), false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. VESPA / ABELHA / MARIMBONDO
         (Asas translúcidas com nervuras, listras preto/amarelo & olhos compostos)
     -------------------------------------------------------------------------- */
  ARCHETYPES.wasp_bee = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isBee = tr.variant % 2 === 1;
    const stripeCol = tr.aura ? tr.accent : "#eab308";
    const darkCol = "#1a1714";

    // Par duplo de asas membranosas translúcidas com nervuras
    [-1, 1].forEach((dir) => {
      // Asa superior longa
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.moveTo(dir * 10, -4);
      ctx.bezierCurveTo(dir * 32, -40, dir * 56, -34, dir * 50, -10);
      ctx.bezierCurveTo(dir * 44, 4, dir * 24, 4, dir * 10, 4);
      ctx.closePath();
      ctx.fillStyle = "#e0f2fe"; ctx.fill();
      ctx.globalAlpha = 1;
      inkStroke(ctx, 1.7);
      // Nervuras da asa
      ctx.strokeStyle = "rgba(30, 41, 59, 0.45)"; ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(dir * 12, -2); ctx.lineTo(dir * 44, -22);
      ctx.moveTo(dir * 26, -12); ctx.lineTo(dir * 45, -10);
      ctx.moveTo(dir * 20, -6); ctx.lineTo(dir * 36, -2);
      ctx.stroke();

      // Asa inferior menor
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.moveTo(dir * 10, 4);
      ctx.quadraticCurveTo(dir * 38, 6, dir * 36, 22);
      ctx.quadraticCurveTo(dir * 22, 26, dir * 10, 12);
      ctx.closePath();
      ctx.fillStyle = "#bae6fd"; ctx.fill();
      ctx.globalAlpha = 1;
      inkStroke(ctx, 1.4);
      ctx.restore();
    });

    // Tórax e abdômen listrados ao fundo (peludo na abelha, blindado na vespa)
    if (isBee) {
      H.drawFurTufts(ctx, 0, 20, 28, 14, stripeCol);
    }
    ctx.beginPath();
    ctx.ellipse(0, 24, 24, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = stripeCol; ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = darkCol;
    ctx.fillRect(-26, 6, 52, 7);
    ctx.fillRect(-26, 20, 52, 8);
    ctx.fillRect(-26, 35, 52, 8);
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(0, 24, 24, 24, 0, 0, Math.PI * 2);
    inkStroke(ctx, 2.2);

    // Antenas finas dobradas em joelho
    [-1, 1].forEach((dir) => {
      ctx.strokeStyle = darkCol; ctx.lineWidth = 3.2; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(dir * 6, -22); ctx.lineTo(dir * 16, -42); ctx.lineTo(dir * 30, -34);
      ctx.stroke();
    });

    // Cabeça triangular invertida de vespa/abelha
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(22, -26, 22, -8);
    ctx.lineTo(10, 14);
    ctx.lineTo(0, 18);
    ctx.lineTo(-10, 14);
    ctx.lineTo(-22, -8);
    ctx.quadraticCurveTo(-22, -26, 0, -28);
    ctx.closePath();
    ctx.fillStyle = isBee ? darkCol : stripeCol;
    ctx.fill(); inkStroke(ctx, 2.2);

    // Máscara facial contrastante (triângulo negro na vespa / faixa dourada na abelha)
    ctx.beginPath();
    ctx.moveTo(-10, -24); ctx.lineTo(10, -24); ctx.lineTo(0, -4); ctx.closePath();
    ctx.fillStyle = isBee ? stripeCol : darkCol;
    ctx.fill();

    // 3 Ocelos (olhos simples) no topo da testa
    ctx.fillStyle = "#fef08a";
    [[-4, -21], [0, -23], [4, -21]].forEach(([ox, oy]) => {
      ctx.beginPath(); ctx.arc(ox, oy, 1.5, 0, Math.PI * 2); ctx.fill();
    });

    // Grandes olhos compostos em formato de feijão nas laterais da cabeça
    [-15, 15].forEach((ex) => {
      ctx.beginPath();
      ctx.ellipse(ex, -8, 7.2, 11.5, ex < 0 ? -0.18 : 0.18, 0, Math.PI * 2);
      ctx.fillStyle = tr.aura ? tr.eye : "#1e1b24";
      ctx.fill(); inkStroke(ctx, 1.7);
      // Brilho de facetas
      ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(ex - 1, -10, 4.5, Math.PI * 1.1, Math.PI * 1.65); ctx.stroke();
    });

    // Mandíbulas mastigadoras agudas na ponta do rosto
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 9, 10); ctx.lineTo(dir * 3, 24); ctx.lineTo(dir * 1, 14); ctx.closePath();
      ctx.fillStyle = darkCol; ctx.fill(); inkStroke(ctx, 1.3);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. LOUVA-A-DEUS / THRI-KREEN
         (Cabeça triangular rotacionada, olhos globosos laterais & foices raptoriais)
     -------------------------------------------------------------------------- */
  ARCHETYPES.mantis_thrikreen = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isThriKreen = tr.typeKey === "monstruosidade" || tr.typeKey === "humanoide" || tr.crNum >= 1;
    const mainCol = tr.aura ? tr.skin : (isThriKreen ? "#b5853b" : "#4ea832");
    const hiCol = shadeHex(mainCol, 0.36);
    const loCol = shadeHex(mainCol, -0.40);

    // Tórax esguio alongado + ombreiras/bandoleira se Thri-Kreen
    ctx.beginPath();
    ctx.moveTo(-16, 46); ctx.lineTo(-10, 4); ctx.lineTo(10, 4); ctx.lineTo(16, 46); ctx.closePath();
    ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 2.1);

    if (isThriKreen) {
      // Correia diagonal de guerreiro do deserto
      ctx.strokeStyle = "#5c341e"; ctx.lineWidth = 5.0;
      ctx.beginPath(); ctx.moveTo(-15, 36); ctx.lineTo(12, 14); ctx.stroke();
      ctx.strokeStyle = "#d4a443"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(-1, 25, 3.2, 0, Math.PI * 2); ctx.stroke();
    }

    // Braços raptoriais dobrados em "oração" com espinhos serrilhados nas bordas!
    [-1, 1].forEach((dir) => {
      // Fêmur subindo
      ctx.beginPath();
      ctx.moveTo(dir * 10, 26);
      ctx.lineTo(dir * 34, 16);
      ctx.lineTo(dir * 38, -8);
      ctx.lineTo(dir * 28, -8);
      ctx.lineTo(dir * 25, 10);
      ctx.lineTo(dir * 10, 18);
      ctx.closePath();
      ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.0);

      // Tíbia em foice descendo com dentes raptoriais
      ctx.beginPath();
      ctx.moveTo(dir * 34, -10);
      ctx.lineTo(dir * 46, 12);
      ctx.lineTo(dir * 36, 26);
      ctx.lineTo(dir * 38, 12);
      ctx.lineTo(dir * 28, -4);
      ctx.closePath();
      ctx.fillStyle = hiCol; ctx.fill(); inkStroke(ctx, 1.9);
    });

    // Antenas finas longas e sensíveis varrendo para cima
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 5, -24);
      ctx.bezierCurveTo(dir * 14, -44, dir * 32, -48, dir * 44, -38);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3.2; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = hiCol; ctx.lineWidth = 1.5; ctx.stroke();
    });

    // Cabeça triangular icônica de louva-a-deus (larga no topo, fina na boca)
    ctx.beginPath();
    ctx.moveTo(-24, -22);
    ctx.quadraticCurveTo(0, -30, 24, -22);
    ctx.lineTo(12, 2);
    ctx.lineTo(0, 14);
    ctx.lineTo(-12, 2);
    ctx.closePath();
    const hg = ctx.createLinearGradient(0, -28, 0, 14);
    hg.addColorStop(0, hiCol); hg.addColorStop(0.55, mainCol); hg.addColorStop(1, loCol);
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.2);

    // Grandes olhos compostos globosos nos vértices superiores do triângulo
    [-22, 22].forEach((ex) => {
      ctx.beginPath();
      ctx.ellipse(ex, -19, 10.5, 11.5, ex < 0 ? -0.3 : 0.3, 0, Math.PI * 2);
      ctx.fillStyle = tr.aura ? tr.eye : (isThriKreen ? "#1e1b24" : "#a3e635");
      ctx.fill(); inkStroke(ctx, 2.0);
      // Pseudopupila (ponto escuro que parece sempre encarar o observador!)
      ctx.beginPath(); ctx.arc(ex + (ex < 0 ? 2 : -2), -19, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = "#0e0a09"; ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.beginPath(); ctx.arc(ex - 3, -23, 2.2, 0, Math.PI * 2); ctx.fill();
    });

    // 3 Ocelos frontais + mandíbulas articuladas na ponta inferior
    ctx.fillStyle = "#fef08a";
    [[-4, -18], [0, -14], [4, -18]].forEach(([ox, oy]) => {
      ctx.beginPath(); ctx.arc(ox, oy, 1.8, 0, Math.PI * 2); ctx.fill();
    });

    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 7, 7); ctx.lineTo(dir * 3, 20); ctx.lineTo(dir * 1, 12); ctx.closePath();
      ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 1.3);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. FORMIGA / CUPIM / KRUTHIK
         (Antenas em cotovelo, cabeça bilobada de soldado & mandíbulas serrilhadas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.ant_kruthik = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isKruthik = tr.crNum >= 1 || tr.typeKey === "monstruosidade";
    const mainCol = tr.aura ? tr.skin : (isKruthik ? "#7c5a2c" : (tr.variant % 2 === 0 ? "#7c2d12" : "#2b2524"));
    const hiCol = shadeHex(mainCol, 0.35);
    const loCol = shadeHex(mainCol, -0.42);

    // Tórax segmentado + espinhos dorsais se Kruthik
    ctx.beginPath();
    ctx.ellipse(0, 26, 22, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 2.2);

    if (isKruthik) {
      // Colarinho de placas quitinosas afiadas (Kruthik de D&D!)
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 14, -18); ctx.lineTo(dir * 38, -36); ctx.lineTo(dir * 28, -8);
        ctx.lineTo(dir * 44, 0); ctx.lineTo(dir * 22, 14); ctx.closePath();
        ctx.fillStyle = "#cbb892"; ctx.fill(); inkStroke(ctx, 1.9);
      });
    } else {
      // Antenas dobradas em L características de formiga
      [-1, 1].forEach((dir) => {
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.6; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(dir * 7, -14); ctx.lineTo(dir * 22, -38); ctx.lineTo(dir * 40, -24);
        ctx.stroke();
        ctx.strokeStyle = hiCol; ctx.lineWidth = 2.0; ctx.stroke();
      });
    }

    // Cabeça bilobada (formato de coração invertido de formiga-soldado / placa facial Kruthik)
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.bezierCurveTo(16, -34, 28, -18, 24, 0);
    ctx.quadraticCurveTo(20, 14, 10, 18);
    ctx.lineTo(-10, 18);
    ctx.quadraticCurveTo(-20, 14, -24, 0);
    ctx.bezierCurveTo(-28, -18, -16, -34, 0, -24);
    ctx.closePath();
    const hg = ctx.createRadialGradient(-6, -12, 4, 0, -4, 28);
    hg.addColorStop(0, hiCol); hg.addColorStop(0.55, mainCol); hg.addColorStop(1, loCol);
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.3);

    // Mandíbulas serrilhadas enormes projetando-se para baixo e se cruzando
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 14, 10);
      ctx.bezierCurveTo(dir * 24, 22, dir * 16, 36, dir * 2, 40);
      ctx.lineTo(dir * 6, 31);
      ctx.lineTo(dir * 1, 27);
      ctx.lineTo(dir * 7, 22);
      ctx.lineTo(dir * 2, 17);
      ctx.quadraticCurveTo(dir * 10, 15, dir * 8, 12);
      ctx.closePath();
      ctx.fillStyle = "#1e1410"; ctx.fill(); inkStroke(ctx, 1.9);
    });

    // Olhos laterais escuros/âmbar
    drawGlowingEye(ctx, -16, -8, 4.6, 5.4, tr.aura ? tr.eye : (isKruthik ? "#facc15" : "#fb923c"), false);
    drawGlowingEye(ctx, 16, -8, 4.6, 5.4, tr.aura ? tr.eye : (isKruthik ? "#facc15" : "#fb923c"), false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. MARIPOSA / BORBOLETA / LIBÉLULA / ENXAME ALADO
         (Par = Mariposa ocelada com antenas plumosas; Ímpar = Libélula iridescente)
     -------------------------------------------------------------------------- */
  ARCHETYPES.moth_dragonfly = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const isDragonfly = tr.variant % 2 === 1;

    if (isDragonfly) {
      // LIBÉLULA — 4 asas longas horizontais iridescentes + olhos globosos colossais
      const mainCol = tr.aura ? tr.skin : "#0d9488";
      const hiCol = shadeHex(mainCol, 0.38);
      const loCol = shadeHex(mainCol, -0.38);

      [-1, 1].forEach((dir) => {
        [[-10, -0.22, 46, 9], [6, 0.2, 42, 8]].forEach(([wy, rot, rx, ry]) => {
          ctx.save();
          ctx.translate(dir * 8, wy);
          ctx.rotate(dir * rot);
          ctx.globalAlpha = 0.72;
          ctx.beginPath(); ctx.ellipse(dir * (rx * 0.52), 0, rx * 0.52, ry, 0, 0, Math.PI * 2);
          ctx.fillStyle = "#cffafe"; ctx.fill();
          ctx.globalAlpha = 1;
          inkStroke(ctx, 1.6);
          ctx.strokeStyle = "rgba(15, 118, 110, 0.45)"; ctx.lineWidth = 1.0;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dir * rx, 0); ctx.stroke();
          ctx.restore();
        });
      });

      // Tórax + abdômen longo segmentado descendo
      rrPath(ctx, -6, 10, 12, 36, 5);
      ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.strokeStyle = hiCol; ctx.lineWidth = 1.4;
      [18, 26, 34].forEach((y) => { ctx.beginPath(); ctx.moveTo(-5, y); ctx.lineTo(5, y); ctx.stroke(); });

      ctx.beginPath(); ctx.ellipse(0, 2, 12, 15, 0, 0, Math.PI * 2);
      ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.1);

      // Cabeça dominada por dois olhos compostos imensos que quase se tocam
      [-10.5, 10.5].forEach((ex) => {
        ctx.beginPath(); ctx.ellipse(ex, -16, 13.5, 14.5, ex < 0 ? -0.15 : 0.15, 0, Math.PI * 2);
        const eg = ctx.createRadialGradient(ex - 4, -21, 2, ex, -16, 15);
        eg.addColorStop(0, "#a7f3d0"); eg.addColorStop(0.5, tr.aura ? tr.eye : "#0ea5e9"); eg.addColorStop(1, "#0c4a6e");
        ctx.fillStyle = eg; ctx.fill(); inkStroke(ctx, 2.0);
        ctx.fillStyle = "rgba(255,255,255,0.68)";
        ctx.beginPath(); ctx.ellipse(ex - 4, -22, 3.8, 2.4, -0.4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
      return;
    }

    // MARIPOSA GIGANTE / BORBOLETA FEÉRICA — Asas oceladas aveludadas + antenas plumosas
    const wingCol = tr.aura ? tr.skin : (tr.variant === 0 ? "#8b4a7a" : "#b86b2b");
    const wingHi = shadeHex(wingCol, 0.36);
    const wingLo = shadeHex(wingCol, -0.42);
    const oceloCol = tr.aura ? tr.eye : "#fde047";

    [-1, 1].forEach((dir) => {
      // Asa superior ampla com ponta curva
      ctx.beginPath();
      ctx.moveTo(dir * 8, -8);
      ctx.bezierCurveTo(dir * 26, -44, dir * 56, -42, dir * 52, -10);
      ctx.bezierCurveTo(dir * 48, 8, dir * 24, 10, dir * 8, 6);
      ctx.closePath();
      ctx.fillStyle = wingCol; ctx.fill(); inkStroke(ctx, 2.1);

      // Ocelo (olho falso) colorido na asa superior
      ctx.beginPath(); ctx.arc(dir * 32, -16, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = "#181014"; ctx.fill();
      ctx.strokeStyle = oceloCol; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath(); ctx.arc(dir * 32, -16, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = wingHi; ctx.fill();

      // Asa inferior com cauda de mariposa-lua
      ctx.beginPath();
      ctx.moveTo(dir * 8, 6);
      ctx.bezierCurveTo(dir * 40, 8, dir * 44, 34, dir * 22, 36);
      ctx.lineTo(dir * 26, 48);
      ctx.lineTo(dir * 16, 34);
      ctx.quadraticCurveTo(dir * 10, 30, dir * 8, 20);
      ctx.closePath();
      ctx.fillStyle = wingLo; ctx.fill(); inkStroke(ctx, 2.0);
    });

    // Antenas plumosas em formato de pena (marca clássica da mariposa!)
    [-1, 1].forEach((dir) => {
      ctx.strokeStyle = "#f4e4c1"; ctx.lineWidth = 2.2; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(dir * 6, -20); ctx.quadraticCurveTo(dir * 18, -38, dir * 28, -42); ctx.stroke();
      for (let t = 0.25; t <= 0.9; t += 0.16) {
        const ax = dir * (6 + 22 * t);
        const ay = -20 - 22 * t - Math.sin(t * Math.PI) * 5;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax - dir * 4, ay - 5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + dir * 5, ay + 2); ctx.stroke();
      }
    });

    // Corpo peludo e macio de mariposa
    ctx.beginPath(); ctx.ellipse(0, 14, 13, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#e6dcc8"; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.beginPath(); ctx.arc(0, -12, 13, 0, Math.PI * 2);
    ctx.fillStyle = "#f4ebd8"; ctx.fill(); inkStroke(ctx, 2.1);

    drawGlowingEye(ctx, -8.5, -13, 4.4, 4.4, tr.aura ? tr.eye : "#1f141a", false);
    drawGlowingEye(ctx, 8.5, -13, 4.4, 4.4, tr.aura ? tr.eye : "#1f141a", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. CENTOPEIA / VERME DA CARCAÇA / REMORHAZ
         (Segmentos anelados + patas; Remorhaz com crista dorsal incandescente!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.centipede_remorhaz = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isRemorhaz = tr.crNum >= 5 || tr.element === "fire" || tr.element === "frost";
    const mainCol = isRemorhaz ? "#1e4b75" : (tr.aura ? tr.skin : "#7c2d12");
    const hiCol = shadeHex(mainCol, 0.34);
    const loCol = shadeHex(mainCol, -0.40);
    const finGlow = isRemorhaz ? "#f97316" : tr.accent;

    // Segmentos serpenteantes subindo pelo fundo com pernas laterais
    const segs = [[-24, 34, 22], [-14, 22, 22], [-2, 10, 21], [4, -4, 20]];
    segs.forEach(([sx, sy, sr], idx) => {
      // Pernas pontiagudas laterais
      [-1, 1].forEach((dir) => {
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 5.0; ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(sx + dir * (sr - 4), sy);
        ctx.lineTo(sx + dir * (sr + 12), sy - 4);
        ctx.lineTo(sx + dir * (sr + 16), sy + 10);
        ctx.stroke();
        ctx.strokeStyle = isRemorhaz ? "#38bdf8" : "#d97706"; ctx.lineWidth = 2.4; ctx.stroke();
      });

      // Corpo segmentado blindado
      ctx.beginPath(); ctx.ellipse(sx, sy, sr, sr * 0.62, 0, 0, Math.PI * 2);
      ctx.fillStyle = idx % 2 === 0 ? mainCol : loCol; ctx.fill(); inkStroke(ctx, 2.0);

      // Placas dorsais em brasa no Remorhaz
      if (isRemorhaz) {
        ctx.save();
        ctx.shadowColor = "#ea580c"; ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.moveTo(sx - 6, sy - 6); ctx.lineTo(sx, sy - 20); ctx.lineTo(sx + 6, sy - 6); ctx.closePath();
        ctx.fillStyle = finGlow; ctx.fill(); inkStroke(ctx, 1.3);
        ctx.restore();
      }
    });

    // Capelo/crista expansível do Remorhaz ou antenas chicote da Centopeia
    if (isRemorhaz) {
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 10, -24);
        ctx.bezierCurveTo(dir * 36, -34, dir * 48, -6, dir * 24, 6);
        ctx.closePath();
        ctx.fillStyle = "#ea580c"; ctx.fill(); inkStroke(ctx, 2.0);
        ctx.beginPath();
        ctx.moveTo(dir * 14, -20); ctx.quadraticCurveTo(dir * 32, -20, dir * 24, -2); ctx.closePath();
        ctx.fillStyle = "#fde047"; ctx.fill();
      });
    } else {
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 10, -26);
        ctx.bezierCurveTo(dir * 26, -46, dir * 44, -40, dir * 42, -24);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.2; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.0; ctx.stroke();
      });
    }

    // Cabeça achatada blindada
    ctx.beginPath();
    ctx.ellipse(0, -14, 21, 16, 0, 0, Math.PI * 2);
    const hg = ctx.createRadialGradient(-5, -20, 3, 0, -14, 22);
    hg.addColorStop(0, hiCol); hg.addColorStop(0.55, mainCol); hg.addColorStop(1, loCol);
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.3);

    // Forcípulas venenosas / mandíbulas gigantes
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 15, -6);
      ctx.bezierCurveTo(dir * 30, 0, dir * 24, 18, dir * 6, 20);
      ctx.quadraticCurveTo(dir * 14, 10, dir * 10, -1);
      ctx.closePath();
      ctx.fillStyle = "#1e120e"; ctx.fill(); inkStroke(ctx, 1.8);
    });

    // Olhos múltiplos brilhantes
    drawGlowingEye(ctx, -11, -15, 4.4, 3.4, isRemorhaz ? "#fef08a" : (tr.aura ? tr.eye : "#fde047"), true);
    drawGlowingEye(ctx, 11, -15, 4.4, 3.4, isRemorhaz ? "#fef08a" : (tr.aura ? tr.eye : "#fde047"), true);
    drawGlowingEye(ctx, -17, -11, 2.2, 2.2, isRemorhaz ? "#fde047" : "#f97316", false);
    drawGlowingEye(ctx, 17, -11, 2.2, 2.2, isRemorhaz ? "#fde047" : "#f97316", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. VERME PÚRPURA / NEOTHELID / VERME GIGANTE
         (Corpo anelado colossal + boca circular abissal com anéis de presas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.purple_worm = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const isNeothelid = tr.element === "psychic" || tr.typeKey === "aberracao";
    const mainCol = tr.aura && tr.element !== "psychic" ? tr.skin : "#6d2879";
    const hiCol = shadeHex(mainCol, 0.36);
    const loCol = shadeHex(mainCol, -0.44);

    // Anéis colossais do corpo emergindo da rocha/solo
    [[-12, 34, 40, 20], [-6, 20, 39, 20], [-2, 6, 38, 20]].forEach(([ax, ay, rx, ry], idx) => {
      ctx.beginPath(); ctx.ellipse(ax, ay, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = idx % 2 === 0 ? loCol : mainCol; ctx.fill(); inkStroke(ctx, 2.2);
    });

    // Placas quitinosas radiando na coroa ao redor da bocarra
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const px = Math.cos(a) * 35;
      const py = -8 + Math.sin(a) * 35;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a - 0.24) * 28, -8 + Math.sin(a - 0.24) * 28);
      ctx.lineTo(px + Math.cos(a) * 7, py + Math.sin(a) * 7);
      ctx.lineTo(Math.cos(a + 0.24) * 28, -8 + Math.sin(a + 0.24) * 28);
      ctx.closePath();
      ctx.fillStyle = hiCol; ctx.fill(); inkStroke(ctx, 1.6);
    }

    // Anel externo musculoso da boca circular
    ctx.beginPath(); ctx.arc(0, -8, 33, 0, Math.PI * 2);
    const mg = ctx.createRadialGradient(-8, -16, 6, 0, -8, 34);
    mg.addColorStop(0, hiCol); mg.addColorStop(0.55, mainCol); mg.addColorStop(1, loCol);
    ctx.fillStyle = mg; ctx.fill(); inkStroke(ctx, 2.4);

    // Garganta abissal profunda
    ctx.beginPath(); ctx.arc(0, -8, 25, 0, Math.PI * 2);
    const tg = ctx.createRadialGradient(0, -8, 2, 0, -8, 25);
    tg.addColorStop(0, "#0d040a");
    tg.addColorStop(0.6, "#3b0a22");
    tg.addColorStop(1, "#6b1535");
    ctx.fillStyle = tg; ctx.fill(); inkStroke(ctx, 2.0);

    // Anel externo de presas colossais apontando para o centro
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const bx = Math.cos(a) * 25;
      const by = -8 + Math.sin(a) * 25;
      const tx = Math.cos(a) * 13;
      const ty = -8 + Math.sin(a) * 13;
      ctx.beginPath();
      ctx.moveTo(bx + Math.sin(a) * 3.6, by - Math.cos(a) * 3.6);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx - Math.sin(a) * 3.6, by + Math.cos(a) * 3.6);
      ctx.closePath();
      ctx.fillStyle = "#fef9c3"; ctx.fill(); inkStroke(ctx, 1.2);
    }

    // 2ª fileira interna de dentes girados
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      const bx = Math.cos(a) * 15;
      const by = -8 + Math.sin(a) * 15;
      const tx = Math.cos(a) * 6;
      const ty = -8 + Math.sin(a) * 6;
      ctx.beginPath();
      ctx.moveTo(bx + Math.sin(a) * 2.2, by - Math.cos(a) * 2.2);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx - Math.sin(a) * 2.2, by + Math.cos(a) * 2.2);
      ctx.closePath();
      ctx.fillStyle = "#e8dcc4"; ctx.fill();
    }

    // Neothelid: 4 tentáculos psíquicos brotando da bocarra!
    if (isNeothelid) {
      [[-10, 0, -28, 30], [-4, 2, -10, 38], [4, 2, 10, 38], [10, 0, 28, 30]].forEach(([x0, y0, x1, y1]) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 * 1.6, 18, x1, y1);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 3.4; ctx.stroke();
      });
    }

    // Fragmentos de rocha na base do retrato
    ctx.fillStyle = "#52525b";
    [[-34, 42, 11], [-18, 46, 9], [20, 45, 10], [36, 40, 12]].forEach(([rx, ry, rr]) => {
      ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.6);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. MONSTRO FERRUGEM (RUST MONSTER)
         (Carapaça ferruginosa, cauda em hélice ao fundo & antenas plumosas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.rust_monster = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const rustMain = tr.aura ? tr.skin : "#b84a1e";
    const rustHi = shadeHex(rustMain, 0.34);
    const rustLo = shadeHex(rustMain, -0.40);
    const tanCol = "#d9b47a";

    // Cauda em hélice/leque dupla característica erguida atrás das costas
    ctx.save();
    ctx.translate(18, -22);
    ctx.rotate(0.35);
    ctx.beginPath();
    ctx.ellipse(-9, -8, 10, 5.5, -0.5, 0, Math.PI * 2);
    ctx.ellipse(9, -8, 10, 5.5, 0.5, 0, Math.PI * 2);
    ctx.fillStyle = rustMain; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.restore();

    // Carapaça encouraçada segmentada nos ombros (tatu-inseto)
    ctx.beginPath();
    ctx.arc(0, 20, 36, Math.PI, 0);
    ctx.lineTo(36, 44); ctx.lineTo(-36, 44); ctx.closePath();
    ctx.fillStyle = rustLo; ctx.fill(); inkStroke(ctx, 2.2);

    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.9;
    [2, 14, 26].forEach((y) => {
      ctx.beginPath(); ctx.moveTo(-33, y + 8); ctx.quadraticCurveTo(0, y - 10, 33, y + 8); ctx.stroke();
    });

    // Antenas plumosas icônicas devoradoras de metal (longas e felpudas!)
    [-1, 1].forEach((dir) => {
      // Haste curva principal
      ctx.beginPath();
      ctx.moveTo(dir * 7, -14);
      ctx.bezierCurveTo(dir * 20, -40, dir * 42, -46, dir * 48, -22);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.6; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = rustHi; ctx.lineWidth = 2.4; ctx.stroke();

      // Franjas plumosas (barbas de ferrugem) ao longo de cada antena
      ctx.strokeStyle = "#f97316"; ctx.lineWidth = 1.8;
      const pts = [[16, -28], [24, -36], [33, -38], [41, -34], [46, -26]];
      pts.forEach(([px, py]) => {
        ctx.beginPath();
        ctx.moveTo(dir * px, py); ctx.lineTo(dir * (px + 4), py - 9);
        ctx.moveTo(dir * px, py); ctx.lineTo(dir * (px - 5), py - 7);
        ctx.stroke();
      });
    });

    // Cabeça alongada em escudo quitinoso com focinho estreito
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.quadraticCurveTo(22, -20, 21, 0);
    ctx.lineTo(11, 22);
    ctx.quadraticCurveTo(0, 28, -11, 22);
    ctx.lineTo(-21, 0);
    ctx.quadraticCurveTo(-22, -20, 0, -24);
    ctx.closePath();
    const rg = ctx.createLinearGradient(-22, -24, 22, 26);
    rg.addColorStop(0, rustHi); rg.addColorStop(0.55, rustMain); rg.addColorStop(1, rustLo);
    ctx.fillStyle = rg; ctx.fill(); inkStroke(ctx, 2.3);

    // Ventre facial mais claro + mandíbulas pequenas mastigando metal
    ctx.beginPath(); ctx.ellipse(0, 14, 9, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = tanCol; ctx.fill(); inkStroke(ctx, 1.5);

    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-6, 18); ctx.lineTo(0, 23); ctx.lineTo(6, 18); ctx.stroke();

    // Grandes olhos redondos brilhantes (curiosos por armaduras!)
    drawGlowingEye(ctx, -13, -6, 5.2, 4.6, tr.aura ? tr.eye : "#fef08a", false);
    drawGlowingEye(ctx, 13, -6, 5.2, 4.6, tr.aura ? tr.eye : "#fef08a", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. DRIDER / ETTERCAP / ARANHA DE FASE
         (Par/CR>=4 = Drider drow de cabelos brancos + 8 patas;
          Ímpar = Ettercap aracnídeo de quelíceras venenosas & teias)
     -------------------------------------------------------------------------- */
  ARCHETYPES.drider_ettercap = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isDrider = tr.crNum >= 4 || tr.variant % 2 === 0;

    // Patas de aranha esguias elevando-se ameaçadoramente atrás dos ombros
    const legCol = isDrider ? "#241d2e" : "#4a3342";
    [-1, 1].forEach((dir) => {
      [[18, 22, 38, -22, 50, 12], [22, 28, 44, -4, 52, 32], [20, 34, 42, 16, 46, 44]].forEach(([x0, y0, x1, y1, x2, y2]) => {
        ctx.strokeStyle = "#120a0e"; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath(); ctx.moveTo(dir * x0, y0); ctx.lineTo(dir * x1, y1); ctx.lineTo(dir * x2, y2); ctx.stroke();
        ctx.strokeStyle = legCol; ctx.lineWidth = 3.2; ctx.stroke();
      });
    });

    if (isDrider) {
      // DRIDER — Busto de elfo drow sombrio emergindo sobre corpo de aranha
      drawShoulders(ctx, "#2e1f3d", 32, 10);

      // Cabeleira branca prateada longa de drow
      ctx.beginPath();
      ctx.moveTo(-24, 30);
      ctx.bezierCurveTo(-30, 0, -26, -34, 0, -38);
      ctx.bezierCurveTo(26, -34, 30, 0, 24, 30);
      ctx.closePath();
      ctx.fillStyle = "#e2e8f0"; ctx.fill(); inkStroke(ctx, 2.0);

      // Orelhas pontudas longas de drow
      H.drawPointedEars(ctx, 15, -10, 32, -22, "#3b364a", "#262230");

      // Rosto cinza-obsidiana / índigo de drow
      ctx.beginPath();
      ctx.moveTo(0, -28); ctx.quadraticCurveTo(18, -26, 17, -6);
      ctx.lineTo(10, 12); ctx.lineTo(0, 17); ctx.lineTo(-10, 12);
      ctx.lineTo(-17, -6); ctx.quadraticCurveTo(-18, -26, 0, -28); ctx.closePath();
      ctx.fillStyle = "#3b364a"; ctx.fill(); inkStroke(ctx, 2.2);

      // Franja branca partida
      ctx.beginPath();
      ctx.moveTo(-17, -14); ctx.quadraticCurveTo(-4, -22, 0, -14);
      ctx.quadraticCurveTo(4, -22, 17, -14); ctx.quadraticCurveTo(14, -30, 0, -30);
      ctx.quadraticCurveTo(-14, -30, -17, -14); ctx.closePath();
      ctx.fillStyle = "#f1f5f9"; ctx.fill(); inkStroke(ctx, 1.5);

      // Marca da aranha na testa + olhos vermelhos carmesim
      ctx.fillStyle = "#dc2626";
      ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(3, -15); ctx.lineTo(0, -11); ctx.lineTo(-3, -15); ctx.closePath(); ctx.fill();

      drawGlowingEye(ctx, -7, -8, 4.2, 2.6, tr.aura ? tr.eye : "#ef4444", false);
      drawGlowingEye(ctx, 7, -8, 4.2, 2.6, tr.aura ? tr.eye : "#ef4444", false);

      // Sorriso sinistro com presas aracnídeas
      ctx.strokeStyle = "#120a0e"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-7, 6); ctx.quadraticCurveTo(0, 10, 7, 6); ctx.stroke();
      H.drawFangs(ctx, 7, 4.5, 4.5, false);
      ctx.restore();
      return;
    }

    // ETTERCAP — Humanoide aracnídeo curvado com cabeça bulbosa roxa e quelíceras enormes
    const etMain = tr.aura ? tr.skin : "#5c436b";
    const etHi = shadeHex(etMain, 0.34);
    const etLo = shadeHex(etMain, -0.40);

    // Teias sutis nos cantos superiores
    ctx.strokeStyle = "rgba(226, 232, 240, 0.32)"; ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-48, -48); ctx.lineTo(-18, -18);
    ctx.moveTo(48, -48); ctx.lineTo(18, -18);
    ctx.moveTo(-46, -24); ctx.quadraticCurveTo(-32, -32, -24, -46);
    ctx.moveTo(46, -24); ctx.quadraticCurveTo(32, -32, 24, -46);
    ctx.stroke();

    drawShoulders(ctx, etLo, 34, 10);

    // Cabeça bulbosa e enrugada de Ettercap
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.bezierCurveTo(24, -30, 26, -4, 18, 12);
    ctx.lineTo(0, 18); ctx.lineTo(-18, 12);
    ctx.bezierCurveTo(-26, -4, -24, -30, 0, -32);
    ctx.closePath();
    const eg = ctx.createRadialGradient(-6, -16, 4, 0, -6, 28);
    eg.addColorStop(0, etHi); eg.addColorStop(0.55, etMain); eg.addColorStop(1, etLo);
    ctx.fillStyle = eg; ctx.fill(); inkStroke(ctx, 2.2);

    // Quelíceras curvas venenosas salientes abaixo da boca
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 12, 8);
      ctx.quadraticCurveTo(dir * 22, 22, dir * 5, 30);
      ctx.quadraticCurveTo(dir * 8, 18, dir * 5, 10);
      ctx.closePath();
      ctx.fillStyle = "#1c121e"; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.beginPath(); ctx.arc(dir * 5, 31, 2.0, 0, Math.PI * 2);
      ctx.fillStyle = "#84cc16"; ctx.fill();
    });

    // 4 pares de olhos aracnídeos brilhantes
    drawGlowingEye(ctx, -8, -8, 4.6, 4.0, tr.aura ? tr.eye : "#84cc16", false);
    drawGlowingEye(ctx, 8, -8, 4.6, 4.0, tr.aura ? tr.eye : "#84cc16", false);
    drawGlowingEye(ctx, -14, -15, 2.4, 2.4, "#fde047", false);
    drawGlowingEye(ctx, 14, -15, 2.4, 2.4, "#fde047", false);
    drawGlowingEye(ctx, -4, -17, 2.0, 2.0, "#fde047", false);
    drawGlowingEye(ctx, 4, -17, 2.0, 2.0, "#fde047", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. CARACOL MANGUAL / LESMA GIGANTE (FLAIL SNAIL)
         (Concha espiralada iridescente ao fundo + 5 tentáculos-mangual pesados)
     -------------------------------------------------------------------------- */
  ARCHETYPES.flail_snail = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const isFlail = tr.crNum >= 1 || tr.typeKey === "elemental" || tr.variant % 2 === 0;
    const bodyCol = tr.aura ? tr.skin : "#8f7a5e";
    const bodyHi = shadeHex(bodyCol, 0.30);
    const bodyLo = shadeHex(bodyCol, -0.38);

    // Concha espiralada enorme iridescente elevando-se atrás do corpo!
    ctx.save();
    ctx.beginPath();
    ctx.arc(4, -6, 36, 0, Math.PI * 2);
    const sg = ctx.createLinearGradient(-32, -42, 40, 30);
    if (isFlail) {
      // Concha prismática mágica do Flail Snail (reflete magias!)
      sg.addColorStop(0, "#f472b6");
      sg.addColorStop(0.28, "#facc15");
      sg.addColorStop(0.55, "#34d399");
      sg.addColorStop(0.8, "#38bdf8");
      sg.addColorStop(1, "#a855f7");
    } else {
      sg.addColorStop(0, "#d9b88c");
      sg.addColorStop(0.55, "#8b5a2b");
      sg.addColorStop(1, "#4a2c16");
    }
    ctx.fillStyle = sg; ctx.fill(); inkStroke(ctx, 2.4);

    // Espiral de Arquimedes desenhada sobre a concha
    ctx.strokeStyle = "rgba(22, 13, 8, 0.65)"; ctx.lineWidth = 2.2; ctx.lineCap = "round";
    ctx.beginPath();
    for (let t = 0; t < 28; t++) {
      const a = t * 0.42;
      const r = 2 + t * 1.15;
      const sx = 4 + Math.cos(a) * r;
      const sy = -6 + Math.sin(a) * r;
      if (t === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.restore();

    // Corpo mole e musculoso de gastrópode saindo pela base/esquerda
    ctx.beginPath();
    ctx.moveTo(-40, 44);
    ctx.quadraticCurveTo(-36, 12, -20, 4);
    ctx.lineTo(14, 8);
    ctx.quadraticCurveTo(30, 18, 36, 44);
    ctx.closePath();
    const bg = ctx.createLinearGradient(-34, 4, 24, 44);
    bg.addColorStop(0, bodyHi); bg.addColorStop(0.55, bodyCol); bg.addColorStop(1, bodyLo);
    ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.2);

    if (isFlail) {
      // 5 Tentáculos-mangual erguidos com esferas pesadas cintilantes nas pontas!
      const flails = [
        [-22, 8, -42, -8, -40, -28],
        [-14, 6, -28, -22, -22, -44],
        [-4,  6, -4,  -24, 2,   -48],
        [6,   8, 22,  -18, 28,  -38],
        [14,  12, 34, -2,  42,  -18]
      ];
      flails.forEach(([x0, y0, cx, cy, x1, y1], idx) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = bodyCol; ctx.lineWidth = 3.4; ctx.stroke();

        // Maça/clava óssea na ponta do tentáculo
        ctx.beginPath(); ctx.arc(x1, y1, 6.2, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? "#cbd5e1" : "#facc15";
        ctx.fill(); inkStroke(ctx, 1.7);
      });
      drawSparkle(ctx, 22, -26, 3.6, "#ffffff");
    } else {
      // Antenas oculares clássicas de caracol/lesma gigante
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(-8 + dir * 8, 8);
        ctx.quadraticCurveTo(-8 + dir * 16, -12, -8 + dir * 22, -26);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 5.4; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = bodyCol; ctx.lineWidth = 2.8; ctx.stroke();
        drawGlowingEye(ctx, -8 + dir * 22, -27, 4.4, 4.4, tr.aura ? tr.eye : "#fde047", false);
      });
    }

    // Boca/rádula frontal + trilha brilhante de muco na base
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-16, 26); ctx.quadraticCurveTo(-6, 31, 4, 26); ctx.stroke();
    ctx.strokeStyle = "rgba(186, 230, 253, 0.55)"; ctx.lineWidth = 3.0; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-42, 42); ctx.quadraticCurveTo(0, 38, 42, 42); ctx.stroke();
    ctx.restore();
  };

  cArt.registerArchetypes(ARCHETYPES, LABELS, {
    id: "creatures_pack_3_marinhos_insetos",
    label: "Pack 3 Criaturas: Marinhos, Abissais, Crustáceos & Insetos (+20)",
    version: "7.4.0"
  });
})(window);
