/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 2, ENTREGA 2.3: PACK 2 DE CRIATURAS
   (RÉPTEIS, ANFÍBIOS, AVES & DINOSSAUROS — +20 ARQUÉTIPOS ANATÔMICOS)
   Arquivo: js/core/art-packs/creatures-pack2-repteis-aves-dinos.js
   Registro automático via: window.LIVRO_ALMA_CREATURE_ART.registerArchetypes(...)
   Arquétipos incluídos (20):
     [Parte 1/2] crocodile_alligator, turtle_tortoise, lizard_basilisk,
                 cobra_viper, frog_toad_slaad, salamander_axolotl,
                 owl_bird, raven_crow, eagle_hawk_roc, vulture_harpy_peryton
     [Parte 2/2] phoenix_thunderbird, cockatrice_axebeak, trex_dino,
                 velociraptor_dino, triceratops_ankylo, brontosaurus_dino,
                 pteranodon_dino, plesiosaurus_dino, hippogriff_griffon,
                 couatl_feathered
   ============================================================================ */

(function (global) {
  "use strict";

  const cArt = global.LIVRO_ALMA_CREATURE_ART;
  if (!cArt || typeof cArt.registerArchetypes !== "function" || !cArt.HELPERS) return;

  const H = cArt.HELPERS;
  const {
    inkStroke, rrPath, drawGlowingEye, drawBackWings,
    drawScalesPatch, drawShoulders, drawHeadGrad, drawRadialHeadGrad,
    drawHornsPair, drawFangs, drawSparkle, shadeHex
  } = H;

  const LABELS = {
    crocodile_alligator:   "Crocodilo / Jacaré / Caimão",
    turtle_tortoise:       "Tartaruga / Tartaruga-Dragão",
    lizard_basilisk:       "Lagarto / Basilisco / Iguana",
    cobra_viper:           "Naja / Víbora / Píton",
    frog_toad_slaad:       "Sapo / Rã / Bullywug / Slaad",
    salamander_axolotl:    "Salamandra / Axolote / Gecko",
    owl_bird:              "Coruja / Mocho / Suindara",
    raven_crow:            "Corvo / Gralha / Pega",
    eagle_hawk_roc:        "Águia / Falcão / Roc",
    vulture_harpy_peryton: "Abutre / Harpia / Peryton",
    phoenix_thunderbird:   "Fênix / Pássaro Trovão",
    cockatrice_axebeak:    "Cocatriz / Bico-de-Machado",
    trex_dino:             "Tiranossauro / Alossauro",
    velociraptor_dino:     "Velociraptor / Deinonychus",
    triceratops_ankylo:    "Triceratops / Estegossauro / Anquilossauro",
    brontosaurus_dino:     "Brontossauro / Braquiossauro",
    pteranodon_dino:       "Pteranodonte / Quetzalcoatlus",
    plesiosaurus_dino:     "Plesiossauro / Mosassauro",
    hippogriff_griffon:    "Hipogrifo / Grifo",
    couatl_feathered:      "Couatl / Serpente Emplumada"
  };

  const ARCHETYPES = {};

  /* --------------------------------------------------------------------------
     1. CROCODILO / JACARÉ / GAVIAL / CAIMÃO
        (Osteodermos dorsais, focinho longo escamado, dentes entrelaçados)
     -------------------------------------------------------------------------- */
  ARCHETYPES.crocodile_alligator = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const mainCol = tr.aura ? tr.skin : "#3d6138";
    const hiCol = shadeHex(mainCol, 0.30);
    const loCol = shadeHex(mainCol, -0.40);
    const bellyCol = "#d4c89a";

    // Dorso encouraçado com cristas de osteodermos ao fundo
    ctx.beginPath();
    ctx.moveTo(-40, 46);
    ctx.quadraticCurveTo(-38, 12, -24, -4);
    ctx.lineTo(24, -4);
    ctx.quadraticCurveTo(38, 12, 40, 46);
    ctx.closePath();
    ctx.fillStyle = loCol;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Cristas serrilhadas no pescoço
    [-16, 0, 16].forEach((cx) => {
      ctx.beginPath();
      ctx.moveTo(cx - 5, -14); ctx.lineTo(cx, -28); ctx.lineTo(cx + 5, -14);
      ctx.closePath();
      ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 1.5);
    });

    // Garganta clara segmentada
    ctx.beginPath();
    ctx.moveTo(-18, 46); ctx.lineTo(-14, 18); ctx.lineTo(14, 18); ctx.lineTo(18, 46); ctx.closePath();
    ctx.fillStyle = bellyCol; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.strokeStyle = "rgba(22,13,8,0.45)"; ctx.lineWidth = 1.3;
    [26, 34, 41].forEach((y) => { ctx.beginPath(); ctx.moveTo(-15, y); ctx.lineTo(15, y); ctx.stroke(); });

    // Mandíbula inferior larga + boca semiaberta
    ctx.beginPath();
    ctx.moveTo(-22, 6); ctx.lineTo(22, 6);
    ctx.lineTo(16, 29); ctx.quadraticCurveTo(0, 35, -16, 29); ctx.closePath();
    ctx.fillStyle = "#5c1a24"; ctx.fill(); inkStroke(ctx, 2.1);

    // Crânio largo + focinho longo projetado em perspectiva frontal
    const snoutPath = () => {
      ctx.beginPath();
      ctx.moveTo(-24, -14);
      ctx.quadraticCurveTo(-18, -28, -8, -24);
      ctx.lineTo(8, -24);
      ctx.quadraticCurveTo(18, -28, 24, -14);
      ctx.lineTo(27, 4);
      ctx.lineTo(19, 20);
      ctx.quadraticCurveTo(0, 27, -19, 20);
      ctx.lineTo(-27, 4);
      ctx.closePath();
    };
    snoutPath();
    const g = ctx.createLinearGradient(-26, -26, 26, 24);
    g.addColorStop(0, hiCol); g.addColorStop(0.5, mainCol); g.addColorStop(1, loCol);
    ctx.fillStyle = g; ctx.fill();
    ctx.save(); snoutPath(); ctx.clip(); drawScalesPatch(ctx, -28, -22, 56, 48, "rgba(20, 35, 18, 0.35)"); ctx.restore();
    snoutPath();
    inkStroke(ctx, 2.3);

    // Crista nasal dupla + narinas elevadas na ponta
    ctx.strokeStyle = loCol; ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-8, -10); ctx.lineTo(-6, 12);
    ctx.moveTo(8, -10); ctx.lineTo(6, 12);
    ctx.stroke();

    [-6.5, 6.5].forEach((nx) => {
      ctx.beginPath(); ctx.arc(nx, 14, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = hiCol; ctx.fill(); inkStroke(ctx, 1.4);
      ctx.beginPath(); ctx.arc(nx, 14, 1.4, 0, Math.PI * 2);
      ctx.fillStyle = "#160d08"; ctx.fill();
    });

    // Fileira de dentes cônicos entrelaçados expostos nas bordas do focinho
    ctx.fillStyle = "#fef9c3";
    [-21, -15, -9, -3, 3, 9, 15, 21].forEach((tx, idx) => {
      const yBase = 16 + (idx === 0 || idx === 7 ? -6 : (idx === 1 || idx === 6 ? -2 : 4));
      const len = idx % 2 === 0 ? 7.5 : 5.2;
      ctx.beginPath();
      ctx.moveTo(tx - 2.2, yBase); ctx.lineTo(tx, yBase + len); ctx.lineTo(tx + 2.2, yBase); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.0; ctx.stroke();
    });

    // Arcadas oculares elevadas (para espiar acima da linha d'água)
    [-14, 14].forEach((ex) => {
      ctx.beginPath(); ctx.ellipse(ex, -16, 7.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 1.8);
      drawGlowingEye(ctx, ex, -16, 4.6, 3.4, tr.aura ? tr.eye : "#eab308", true);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. TARTARUGA / CÁGADO / TARTARUGA-DRAGÃO
        (Casco abobadado hexagonal ao fundo, pescoço enrugado e bico córneo)
     -------------------------------------------------------------------------- */
  ARCHETYPES.turtle_tortoise = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isDragonTurtle = tr.crNum >= 8 || tr.typeKey === "dragao" || tr.element === "fire";
    const shellMain = isDragonTurtle ? "#365345" : (tr.aura ? tr.skinDark : "#5c4a2e");
    const shellHi = shadeHex(shellMain, 0.28);
    const shellLo = shadeHex(shellMain, -0.38);
    const skinCol = isDragonTurtle ? "#2d6a4f" : (tr.aura ? tr.skin : "#527a46");

    // Casco abobadado gigante erguendo-se atrás do pescoço
    const shellPath = () => {
      ctx.beginPath();
      ctx.moveTo(-46, 38);
      ctx.bezierCurveTo(-48, -22, -24, -44, 0, -44);
      ctx.bezierCurveTo(24, -44, 48, -22, 46, 38);
      ctx.quadraticCurveTo(0, 44, -46, 38);
      ctx.closePath();
    };
    shellPath();
    const sg = ctx.createRadialGradient(-10, -24, 6, 0, -4, 48);
    sg.addColorStop(0, shellHi); sg.addColorStop(0.55, shellMain); sg.addColorStop(1, shellLo);
    ctx.fillStyle = sg; ctx.fill();

    // Escudos hexagonais no casco
    ctx.save();
    shellPath();
    ctx.clip();
    ctx.strokeStyle = "#1c140b"; ctx.lineWidth = 2.0;
    const hex = (cx, cy, r) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        if (i === 0) ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        else ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      ctx.closePath(); ctx.stroke();
    };
    hex(0, -26, 15);
    hex(-24, -14, 15);
    hex(24, -14, 15);
    hex(-30, 12, 15);
    hex(30, 12, 15);
    ctx.restore();

    shellPath();
    inkStroke(ctx, 2.4);

    // Espinhos/cravos no casco se for Tartaruga-Dragão
    if (isDragonTurtle) {
      [[-28, -28, -38, -42], [0, -42, 0, -54], [28, -28, 38, -42]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1 - 5, y1 + 4); ctx.lineTo(x2, y2); ctx.lineTo(x1 + 5, y1 + 4); ctx.closePath();
        ctx.fillStyle = "#dfd5c0"; ctx.fill(); inkStroke(ctx, 1.7);
      });
    }

    // Borda clara (plastrão / colarinho do casco)
    ctx.beginPath();
    ctx.ellipse(0, 32, 34, 14, 0, Math.PI, 0);
    ctx.fillStyle = "#d9c89e"; ctx.fill(); inkStroke(ctx, 2.0);

    // Pescoço enrugado saindo do casco
    ctx.beginPath();
    ctx.moveTo(-16, 44); ctx.quadraticCurveTo(-15, 22, -13, 6);
    ctx.lineTo(13, 6); ctx.quadraticCurveTo(15, 22, 16, 44); ctx.closePath();
    ctx.fillStyle = shadeHex(skinCol, -0.18); ctx.fill(); inkStroke(ctx, 2.1);
    ctx.strokeStyle = "rgba(22,13,8,0.45)"; ctx.lineWidth = 1.5;
    [18, 26, 34].forEach((y) => { ctx.beginPath(); ctx.moveTo(-12, y); ctx.quadraticCurveTo(0, y + 3, 12, y); ctx.stroke(); });

    // Chifres curtos atrás da cabeça se for Tartaruga-Dragão
    if (isDragonTurtle) {
      drawHornsPair(ctx, { xBase: 12, yBase: -10, cx: 28, cy: -16, xTip: 30, yTip: -30, color: "#dfd5c0" });
    }

    // Cabeça arredondada com bico córneo adunco
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.quadraticCurveTo(22, -16, 22, 2);
    ctx.lineTo(14, 18);
    ctx.lineTo(0, 24);
    ctx.lineTo(-14, 18);
    ctx.lineTo(-22, 2);
    ctx.quadraticCurveTo(-22, -16, 0, -18);
    ctx.closePath();
    const hg = ctx.createRadialGradient(-5, -8, 3, 0, 2, 24);
    hg.addColorStop(0, shadeHex(skinCol, 0.3));
    hg.addColorStop(0.55, skinCol);
    hg.addColorStop(1, shadeHex(skinCol, -0.35));
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.2);

    // Bico córneo serrilhado inferior
    ctx.beginPath();
    ctx.moveTo(-13, 12); ctx.quadraticCurveTo(0, 8, 13, 12);
    ctx.lineTo(8, 21); ctx.lineTo(0, 25); ctx.lineTo(-8, 21); ctx.closePath();
    ctx.fillStyle = "#b8a378"; ctx.fill(); inkStroke(ctx, 1.8);

    // Narinas + olhos antigos sábios/ferozes
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.arc(-4.5, 6, 1.5, 0, Math.PI * 2); ctx.arc(4.5, 6, 1.5, 0, Math.PI * 2); ctx.fill();
    drawGlowingEye(ctx, -11, -3, 4.4, 3.2, isDragonTurtle ? "#f97316" : (tr.aura ? tr.eye : "#fde047"), isDragonTurtle);
    drawGlowingEye(ctx, 11, -3, 4.4, 3.2, isDragonTurtle ? "#f97316" : (tr.aura ? tr.eye : "#fde047"), isDragonTurtle);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. LAGARTO / BASILISCO / IGUANA / CAMALEÃO / DRAGÃO DE KOMODO
        (Crista dorsal espinhosa, papada/barbela e olhos petrificantes)
     -------------------------------------------------------------------------- */
  ARCHETYPES.lizard_basilisk = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isBasilisk = tr.crNum >= 2 || tr.typeKey === "monstruosidade";
    const mainCol = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#3f7a44" : "#6c6345");
    const hiCol = shadeHex(mainCol, 0.32);
    const loCol = shadeHex(mainCol, -0.38);

    // Crista espinhosa alta atrás da cabeça (iguana / basilisco)
    ctx.beginPath();
    ctx.moveTo(-22, -6); ctx.lineTo(-28, -26); ctx.lineTo(-14, -18);
    ctx.lineTo(-10, -40); ctx.lineTo(-3, -24);
    ctx.lineTo(0, -46); ctx.lineTo(3, -24);
    ctx.lineTo(10, -40); ctx.lineTo(14, -18);
    ctx.lineTo(28, -26); ctx.lineTo(22, -6);
    ctx.closePath();
    ctx.fillStyle = isBasilisk ? tr.accent : loCol;
    ctx.fill(); inkStroke(ctx, 1.9);

    // Pescoço escamado + papada ventral (barbela)
    drawShoulders(ctx, loCol, 34, 8);
    ctx.beginPath();
    ctx.moveTo(-14, 14); ctx.quadraticCurveTo(0, 44, 14, 14); ctx.closePath();
    ctx.fillStyle = isBasilisk ? "#a3e635" : tr.accent;
    ctx.fill(); inkStroke(ctx, 1.8);

    // Cabeça reptiliana angular com focinho largo
    const headPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(22, -16);
      ctx.lineTo(24, 2);
      ctx.lineTo(14, 22);
      ctx.quadraticCurveTo(0, 27, -14, 22);
      ctx.lineTo(-24, 2);
      ctx.lineTo(-22, -16);
      ctx.closePath();
    };
    headPath();
    const g = ctx.createLinearGradient(-24, -28, 24, 24);
    g.addColorStop(0, hiCol); g.addColorStop(0.5, mainCol); g.addColorStop(1, loCol);
    ctx.fillStyle = g; ctx.fill();
    ctx.save(); headPath(); ctx.clip(); drawScalesPatch(ctx, -24, -26, 48, 52); ctx.restore();
    headPath();
    inkStroke(ctx, 2.3);

    // Escama frontal (escudo nasal)
    ctx.beginPath();
    ctx.moveTo(0, -18); ctx.lineTo(8, -4); ctx.lineTo(0, 12); ctx.lineTo(-8, -4); ctx.closePath();
    ctx.fillStyle = hiCol; ctx.fill(); inkStroke(ctx, 1.4);

    // Narinas + linha da mandíbula com presinhas
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.arc(-6, 13, 1.8, 0, Math.PI * 2); ctx.arc(6, 13, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-14, 18); ctx.quadraticCurveTo(0, 23, 14, 18); ctx.stroke();

    // Olhos petrificantes verde-ácido (basilisco) ou âmbar (lagarto)
    const eyeCol = isBasilisk ? "#84cc16" : (tr.aura ? tr.eye : "#f59e0b");
    drawGlowingEye(ctx, -12, -5, 5.2, 3.6, eyeCol, true);
    drawGlowingEye(ctx, 12, -5, 5.2, 3.6, eyeCol, true);

    if (isBasilisk) {
      // Par extra de olhos menores / brilho petrificante
      drawGlowingEye(ctx, -16, -13, 2.6, 2.0, eyeCol, true);
      drawGlowingEye(ctx, 16, -13, 2.6, 2.0, eyeCol, true);
      drawSparkle(ctx, -20, -4, 3.2, "#d9f99d");
      drawSparkle(ctx, 20, -4, 3.2, "#d9f99d");
    }
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. NAJA / VÍBORA / CASCAVEL / PÍTON / MAMBA
        (Capelo expandido com ocelos, cabeça em ponta de flecha & presas de veneno)
     -------------------------------------------------------------------------- */
  ARCHETYPES.cobra_viper = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const hasHood = tr.variant % 2 === 0;
    const mainCol = tr.aura ? tr.skin : (tr.variant % 3 === 0 ? "#2f6b3e" : (tr.variant % 3 === 1 ? "#78512b" : "#3a3f4a"));
    const hiCol = shadeHex(mainCol, 0.34);
    const loCol = shadeHex(mainCol, -0.40);
    const bellyCol = "#e7d8a8";

    // Pescoço sinuoso
    ctx.beginPath();
    ctx.moveTo(-14, 46);
    ctx.quadraticCurveTo(-24, 18, -10, -4);
    ctx.lineTo(10, -4);
    ctx.quadraticCurveTo(24, 18, 14, 46);
    ctx.closePath();
    ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 2.1);

    // Capelo largo de naja com faixas ventrais e ocelos hipnóticos
    if (hasHood) {
      ctx.beginPath();
      ctx.moveTo(-10, -24);
      ctx.bezierCurveTo(-44, -22, -48, 14, -20, 30);
      ctx.lineTo(20, 30);
      ctx.bezierCurveTo(48, 14, 44, -22, 10, -24);
      ctx.closePath();
      ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.3);

      // Ventre claro com costelas do capelo
      ctx.beginPath();
      ctx.moveTo(-12, -10);
      ctx.quadraticCurveTo(-28, 8, -14, 29);
      ctx.lineTo(14, 29);
      ctx.quadraticCurveTo(28, 8, 12, -10);
      ctx.closePath();
      ctx.fillStyle = bellyCol; ctx.fill(); inkStroke(ctx, 1.5);

      ctx.strokeStyle = loCol; ctx.lineWidth = 1.6;
      [2, 10, 18, 25].forEach((y) => { ctx.beginPath(); ctx.moveTo(-16, y); ctx.quadraticCurveTo(0, y + 3, 16, y); ctx.stroke(); });

      // Ocelos intimidadores nas abas do capelo
      [-28, 28].forEach((ox) => {
        ctx.beginPath(); ctx.ellipse(ox, 0, 6.5, 9, ox < 0 ? 0.25 : -0.25, 0, Math.PI * 2);
        ctx.fillStyle = "#160d08"; ctx.fill();
        ctx.strokeStyle = tr.accent; ctx.lineWidth = 2.0; ctx.stroke();
        ctx.beginPath(); ctx.arc(ox, 0, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = tr.accent; ctx.fill();
      });
    }

    // Língua bifurcada longa e trêmula
    ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.1; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 16); ctx.quadraticCurveTo(2, 26, 0, 34);
    ctx.lineTo(-5, 41); ctx.moveTo(0, 34); ctx.lineTo(5, 41);
    ctx.stroke();

    // Cabeça triangular de víbora em ataque
    const headPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.lineTo(22, -14);
      ctx.lineTo(16, 10);
      ctx.lineTo(0, 18);
      ctx.lineTo(-16, 10);
      ctx.lineTo(-22, -14);
      ctx.closePath();
    };
    headPath();
    const g = ctx.createLinearGradient(-22, -32, 22, 18);
    g.addColorStop(0, hiCol); g.addColorStop(0.55, mainCol); g.addColorStop(1, loCol);
    ctx.fillStyle = g; ctx.fill();
    ctx.save(); headPath(); ctx.clip(); drawScalesPatch(ctx, -22, -30, 44, 48); ctx.restore();
    headPath();
    inkStroke(ctx, 2.3);

    // Presas inoculadoras curvas com gota de veneno
    [-7.5, 7.5].forEach((fx) => {
      ctx.beginPath();
      ctx.moveTo(fx - 2.2, 13); ctx.lineTo(fx, 26); ctx.lineTo(fx + 2.2, 13); ctx.closePath();
      ctx.fillStyle = "#fef9c3"; ctx.fill(); inkStroke(ctx, 1.2);
      ctx.beginPath(); ctx.arc(fx, 27, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "#22c55e"; ctx.fill();
    });

    // Olhos ofídios ferozes sob escama supraocular
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-16, -13); ctx.lineTo(-4, -9);
    ctx.moveTo(16, -13); ctx.lineTo(4, -9);
    ctx.stroke();

    drawGlowingEye(ctx, -9.5, -6, 4.8, 3.0, tr.aura ? tr.eye : "#fde047", true);
    drawGlowingEye(ctx, 9.5, -6, 4.8, 3.0, tr.aura ? tr.eye : "#fde047", true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. SAPO / RÃ / BULLYWUG / GRUNG / SLAAD
        (Olhos globosos no topo, boca imensa, saco vocal inflado & gema Slaad)
     -------------------------------------------------------------------------- */
  ARCHETYPES.frog_toad_slaad = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isSlaad = tr.crNum >= 5 || tr.typeKey === "aberracao";
    const mainCol = tr.aura ? tr.skin : (isSlaad ? "#b91c1c" : (tr.variant % 2 === 0 ? "#4d8a35" : "#6c7a38"));
    const hiCol = shadeHex(mainCol, 0.34);
    const loCol = shadeHex(mainCol, -0.38);
    const throatCol = isSlaad ? "#e7c9a0" : "#e5e3a8";

    // Ombros largos anfíbios
    drawShoulders(ctx, loCol, 38, 12);

    // Saco vocal inflado na garganta (sapo/bullywug)
    ctx.beginPath();
    ctx.ellipse(0, 26, 25, 16, 0, 0, Math.PI * 2);
    const tg = ctx.createRadialGradient(-6, 22, 3, 0, 26, 26);
    tg.addColorStop(0, "#fdfae0"); tg.addColorStop(0.6, throatCol); tg.addColorStop(1, shadeHex(throatCol, -0.25));
    ctx.fillStyle = tg; ctx.fill(); inkStroke(ctx, 2.0);

    // Cabeça muito larga e achatada de anfíbio
    ctx.beginPath();
    ctx.moveTo(-34, 4);
    ctx.quadraticCurveTo(-36, -16, -16, -20);
    ctx.lineTo(16, -20);
    ctx.quadraticCurveTo(36, -16, 34, 4);
    ctx.quadraticCurveTo(28, 20, 0, 20);
    ctx.quadraticCurveTo(-28, 20, -34, 4);
    ctx.closePath();
    const hg = ctx.createRadialGradient(-8, -8, 4, 0, 0, 36);
    hg.addColorStop(0, hiCol); hg.addColorStop(0.55, mainCol); hg.addColorStop(1, loCol);
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.3);

    // Glândulas/manchas na pele
    ctx.fillStyle = loCol;
    [[-22, -4, 3.2], [22, -4, 3.2], [-26, 4, 2.4], [26, 4, 2.4], [0, -12, 3.5]].forEach(([sx, sy, sr]) => {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    });

    // Bocarra imensa de ponta a ponta
    ctx.beginPath();
    ctx.moveTo(-29, 8);
    ctx.quadraticCurveTo(0, isSlaad ? 19 : 14, 29, 8);
    if (isSlaad) {
      ctx.quadraticCurveTo(0, 4, -29, 8);
      ctx.closePath();
      ctx.fillStyle = "#2b0a12"; ctx.fill(); inkStroke(ctx, 2.0);
      // Dentes afiados de Slaad
      ctx.fillStyle = "#fef9c3";
      for (let x = -18; x <= 18; x += 6) {
        ctx.beginPath(); ctx.moveTo(x - 2, 9); ctx.lineTo(x, 15); ctx.lineTo(x + 2, 9); ctx.closePath(); ctx.fill();
      }
    } else {
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.4; ctx.stroke();
      // Língua rosada estalando para fora em variantes ímpares
      if (tr.variant % 2 === 1) {
        ctx.beginPath();
        ctx.moveTo(4, 12); ctx.quadraticCurveTo(18, 24, 28, 16);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 3.4; ctx.stroke();
      }
    }

    // Narinas pequenas
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.arc(-6, -2, 1.8, 0, Math.PI * 2); ctx.arc(6, -2, 1.8, 0, Math.PI * 2); ctx.fill();

    // Gema de controle incrustada na testa (Slaad!)
    if (isSlaad) {
      ctx.beginPath();
      ctx.moveTo(0, -19); ctx.lineTo(5.5, -12); ctx.lineTo(0, -5); ctx.lineTo(-5.5, -12); ctx.closePath();
      ctx.fillStyle = "#38bdf8"; ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 6; ctx.fill(); ctx.shadowBlur = 0;
      inkStroke(ctx, 1.4);
    }

    // Olhos globosos elevados no topo do crânio
    [-17, 17].forEach((ex) => {
      ctx.beginPath(); ctx.arc(ex, -22, 11.5, 0, Math.PI * 2);
      ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.1);
      ctx.beginPath(); ctx.arc(ex, -22, 8.2, 0, Math.PI * 2);
      ctx.fillStyle = isSlaad ? "#fde047" : (tr.aura ? tr.eye : "#f59e0b");
      ctx.fill(); inkStroke(ctx, 1.4);
      // Pupila horizontal elíptica anfíbia
      ctx.fillStyle = "#120c0a";
      ctx.beginPath(); ctx.ellipse(ex, -22, 5.2, 2.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath(); ctx.arc(ex - 2.6, -24.5, 1.8, 0, Math.PI * 2); ctx.fill();
    });

    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. SALAMANDRA / AXOLOTE / GECKO
        (Fogo/Elemental = Salamandra vulcânica; Demais = Axolote de brânquias plumosas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.salamander_axolotl = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isFireSal = tr.element === "fire" || tr.typeKey === "elemental" || tr.crNum >= 3;

    if (isFireSal) {
      // SALAMANDRA ELEMENTAL DE FOGO — Pele de obsidiana/brasa, crista de chamas
      ctx.beginPath();
      ctx.moveTo(-26, -8); ctx.lineTo(-34, -30); ctx.lineTo(-14, -22);
      ctx.lineTo(-12, -46); ctx.lineTo(0, -32); ctx.lineTo(12, -46);
      ctx.lineTo(14, -22); ctx.lineTo(34, -30); ctx.lineTo(26, -8); ctx.closePath();
      ctx.fillStyle = "#ea580c"; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.beginPath();
      ctx.moveTo(-16, -12); ctx.lineTo(-10, -34); ctx.lineTo(0, -24); ctx.lineTo(10, -34); ctx.lineTo(16, -12); ctx.closePath();
      ctx.fillStyle = "#fde047"; ctx.fill();

      drawShoulders(ctx, "#7c2d12", 34, 8);

      // Cabeça escamada ardente com rachaduras de magma
      ctx.beginPath();
      ctx.moveTo(0, -26); ctx.lineTo(21, -12); ctx.lineTo(18, 12);
      ctx.lineTo(8, 24); ctx.lineTo(-8, 24); ctx.lineTo(-18, 12); ctx.lineTo(-21, -12); ctx.closePath();
      const fg = ctx.createRadialGradient(0, -4, 4, 0, 2, 26);
      fg.addColorStop(0, "#fb923c"); fg.addColorStop(0.55, "#b91c1c"); fg.addColorStop(1, "#450a0a");
      ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.2);

      // Veios incandescentes na testa
      ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, -10); ctx.lineTo(-7, -14); ctx.moveTo(0, -10); ctx.lineTo(7, -14); ctx.stroke();

      drawGlowingEye(ctx, -10, -4, 4.8, 3.0, "#fef08a", true);
      drawGlowingEye(ctx, 10, -4, 4.8, 3.0, "#fef08a", true);
      drawFangs(ctx, 16, 6.5, 6, false);
      ctx.restore();
      return;
    }

    // AXOLOTE / SALAMANDRA AQUÁTICA — 3 pares de brânquias externas plumosas!
    const bodyCol = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#f5c2d1" : "#67a8a3");
    const gillCol = tr.aura ? tr.accent : (tr.variant % 2 === 0 ? "#db2777" : "#d97706");

    // 3 pares de brânquias externas irradiando atrás da cabeça
    [-1, 1].forEach((dir) => {
      [[-24, -18, -42, -32], [-26, -4, -46, -8], [-22, 10, -42, 14]].forEach(([x1, y1, x2, y2]) => {
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(dir * Math.abs(x1), y1); ctx.lineTo(dir * Math.abs(x2), y2); ctx.stroke();
        ctx.strokeStyle = gillCol; ctx.lineWidth = 3.4; ctx.stroke();
        // Filamentos fofos nas pontas
        ctx.beginPath(); ctx.arc(dir * Math.abs(x2), y2, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = shadeHex(gillCol, 0.25); ctx.fill();
      });
    });

    drawShoulders(ctx, shadeHex(bodyCol, -0.15), 28, 10);

    // Cabeça larga, lisa e simpática de axolote
    ctx.beginPath();
    ctx.ellipse(0, -4, 26, 21, 0, 0, Math.PI * 2);
    const ag = ctx.createRadialGradient(-6, -12, 4, 0, -4, 27);
    ag.addColorStop(0, shadeHex(bodyCol, 0.35));
    ag.addColorStop(0.6, bodyCol);
    ag.addColorStop(1, shadeHex(bodyCol, -0.22));
    ctx.fillStyle = ag; ctx.fill(); inkStroke(ctx, 2.2);

    // Sorriso largo suave
    ctx.strokeStyle = "#3a1e24"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-14, 7); ctx.quadraticCurveTo(0, 14, 14, 7); ctx.stroke();

    // Olhos redondos brilhantes
    [-12, 12].forEach((ex) => {
      if (tr.aura) {
        drawGlowingEye(ctx, ex, -7, 4.2, 4.2, tr.eye, false);
      } else {
        ctx.beginPath(); ctx.arc(ex, -7, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = "#1a1114"; ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(ex - 1.5, -8.5, 1.5, 0, Math.PI * 2); ctx.fill();
      }
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. CORUJA / MOCHO / SUINDARA
        (Disco facial emplumado, tufos auriculares, olhos gigantes & bico curto)
     -------------------------------------------------------------------------- */
  ARCHETYPES.owl_bird = function (ctx, tr) {
    drawBackWings(ctx, tr.skinDark, true);
    ctx.save();
    ctx.translate(64, 70);

    const mainCol = tr.element === "frost" ? "#e5e9f0" : (tr.aura ? tr.skin : "#8f6f4e");
    const hiCol = shadeHex(mainCol, 0.30);
    const loCol = shadeHex(mainCol, -0.38);
    const discCol = "#f4ebd7";

    // Peito emplumado com marcas em V
    ctx.beginPath();
    ctx.moveTo(-28, 46); ctx.quadraticCurveTo(-24, 10, -18, -4);
    ctx.lineTo(18, -4); ctx.quadraticCurveTo(24, 10, 28, 46); ctx.closePath();
    ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.2);

    ctx.strokeStyle = loCol; ctx.lineWidth = 1.6;
    [[-10, 24], [0, 20], [10, 24], [-14, 34], [0, 32], [14, 34]].forEach(([vx, vy]) => {
      ctx.beginPath(); ctx.moveTo(vx - 4, vy - 2); ctx.lineTo(vx, vy + 3); ctx.lineTo(vx + 4, vy - 2); ctx.stroke();
    });

    // Tufos auriculares emplumados (mocho/coruja-orelhuda)
    if (tr.variant % 2 === 0) {
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 10, -26); ctx.lineTo(dir * 28, -44); ctx.lineTo(dir * 22, -16); ctx.closePath();
        ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 1.9);
      });
    }

    // Cabeça redonda fofa
    ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2);
    const hg = ctx.createRadialGradient(-6, -18, 4, 0, -10, 26);
    hg.addColorStop(0, hiCol); hg.addColorStop(0.55, mainCol); hg.addColorStop(1, loCol);
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.2);

    // Disco facial duplo (marca registrada da coruja!)
    [-10.5, 10.5].forEach((dx) => {
      ctx.beginPath(); ctx.arc(dx, -9, 12.5, 0, Math.PI * 2);
      ctx.fillStyle = discCol; ctx.fill();
      ctx.strokeStyle = loCol; ctx.lineWidth = 1.9; ctx.stroke();
    });

    // Sobrancelha em V emplumada no centro da testa
    ctx.strokeStyle = loCol; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-20, -21); ctx.lineTo(0, -10); ctx.lineTo(20, -21);
    ctx.stroke();

    // Olhos enormes redondos cor de âmbar/ouro
    drawGlowingEye(ctx, -10.5, -9, 6.2, 6.2, tr.aura ? tr.eye : "#f59e0b", false);
    drawGlowingEye(ctx, 10.5, -9, 6.2, 6.2, tr.aura ? tr.eye : "#f59e0b", false);

    // Bico curto curvo bem no meio dos discos faciais
    ctx.beginPath();
    ctx.moveTo(-4.5, -3); ctx.quadraticCurveTo(0, -6, 4.5, -3);
    ctx.lineTo(0, 8); ctx.closePath();
    ctx.fillStyle = "#3f3834"; ctx.fill(); inkStroke(ctx, 1.7);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. CORVO / GRALHA / PEGA
        (Plumagem azul-negra iridescente, bico longo forte reto & perfil agudo)
     -------------------------------------------------------------------------- */
  ARCHETYPES.raven_crow = function (ctx, tr) {
    drawBackWings(ctx, "#161924", true);
    ctx.save();
    ctx.translate(64, 70);

    const plumMain = tr.aura ? tr.skinDark : "#1f2433";
    const plumSheen = tr.aura ? tr.accent : "#4338ca";
    const plumDark = "#0d1018";

    // Pescoço emplumado arrepiado (garganta de corvo)
    ctx.beginPath();
    ctx.moveTo(-26, 46); ctx.lineTo(-22, 16); ctx.lineTo(-14, -4);
    ctx.lineTo(14, -4); ctx.lineTo(22, 16); ctx.lineTo(26, 46); ctx.closePath();
    ctx.fillStyle = plumMain; ctx.fill(); inkStroke(ctx, 2.2);

    // Penas pontudas na garganta
    ctx.fillStyle = plumDark;
    [-10, 0, 10].forEach((fx) => {
      ctx.beginPath();
      ctx.moveTo(fx - 4, 14); ctx.lineTo(fx, 26); ctx.lineTo(fx + 4, 14); ctx.closePath();
      ctx.fill();
    });

    // Cabeça esguia em perfil ¾
    ctx.beginPath();
    ctx.ellipse(-4, -14, 18, 17, -0.1, 0, Math.PI * 2);
    const rg = ctx.createRadialGradient(-10, -22, 3, -4, -14, 20);
    rg.addColorStop(0, plumSheen); rg.addColorStop(0.5, plumMain); rg.addColorStop(1, plumDark);
    ctx.fillStyle = rg; ctx.fill(); inkStroke(ctx, 2.2);

    // Bico longo, reto e poderoso apontando para a direita
    ctx.beginPath();
    ctx.moveTo(8, -22);
    ctx.quadraticCurveTo(28, -20, 42, -7);
    ctx.lineTo(10, -4);
    ctx.closePath();
    ctx.fillStyle = "#2d323e"; ctx.fill(); inkStroke(ctx, 2.1);

    // Mandíbula inferior do bico
    ctx.beginPath();
    ctx.moveTo(10, -4); ctx.lineTo(35, -6); ctx.quadraticCurveTo(22, 3, 8, 2); ctx.closePath();
    ctx.fillStyle = "#1a1e26"; ctx.fill(); inkStroke(ctx, 1.9);

    // Cerdas nasais sobre a base do bico
    ctx.fillStyle = plumDark;
    ctx.beginPath(); ctx.moveTo(9, -21); ctx.lineTo(20, -17); ctx.lineTo(11, -12); ctx.closePath(); ctx.fill();

    // Reflexo metálico azul-violeta na testa
    ctx.strokeStyle = "rgba(129, 140, 248, 0.55)"; ctx.lineWidth = 2.0; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(-5, -16, 12, Math.PI * 1.15, Math.PI * 1.65); ctx.stroke();

    // Olho astuto brilhante
    drawGlowingEye(ctx, 1, -15, 4.0, 3.6, tr.aura ? tr.eye : "#38bdf8", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. ÁGUIA / FALCÃO / GAVIÃO / ROC
        (Cabeça emplumada imponente, sobrancelha severa e bico adunco dourado)
     -------------------------------------------------------------------------- */
  ARCHETYPES.eagle_hawk_roc = function (ctx, tr) {
    drawBackWings(ctx, tr.skinDark, true);
    ctx.save();
    ctx.translate(64, 70);

    const isBaldEagle = tr.variant % 2 === 0 && !tr.aura;
    const headCol = isBaldEagle ? "#f7f4ec" : tr.skin;
    const neckCol = isBaldEagle ? "#5c3b22" : tr.skinDark;
    const beakCol = "#eab308";

    // Ombros e peito de rapina
    ctx.beginPath();
    ctx.moveTo(-30, 46); ctx.quadraticCurveTo(-26, 12, -16, -2);
    ctx.lineTo(16, -2); ctx.quadraticCurveTo(26, 12, 30, 46); ctx.closePath();
    ctx.fillStyle = neckCol; ctx.fill(); inkStroke(ctx, 2.2);

    // Penas da nuca eriçadas
    ctx.beginPath();
    ctx.moveTo(-18, -10); ctx.lineTo(-30, -24); ctx.lineTo(-18, -22);
    ctx.lineTo(-26, -34); ctx.lineTo(-12, -28); ctx.lineTo(0, -34);
    ctx.lineTo(12, -28); ctx.lineTo(16, -12); ctx.closePath();
    ctx.fillStyle = headCol; ctx.fill(); inkStroke(ctx, 1.9);

    // Cabeça aerodinâmica em perfil ¾
    ctx.beginPath();
    ctx.ellipse(-2, -12, 19, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = headCol; ctx.fill(); inkStroke(ctx, 2.2);

    // Colarinho denteado de penas brancas (águia-careca)
    if (isBaldEagle) {
      ctx.beginPath();
      ctx.moveTo(-18, 4); ctx.lineTo(-11, 16); ctx.lineTo(-4, 8);
      ctx.lineTo(3, 18); ctx.lineTo(10, 8); ctx.lineTo(17, 15); ctx.lineTo(18, 2);
      ctx.closePath();
      ctx.fillStyle = headCol; ctx.fill(); inkStroke(ctx, 1.7);
    }

    // Cera do bico + bico adunco poderoso curvado para baixo
    ctx.beginPath();
    ctx.moveTo(10, -19);
    ctx.quadraticCurveTo(32, -20, 38, -2);
    ctx.quadraticCurveTo(35, 8, 28, 12);
    ctx.quadraticCurveTo(29, 0, 14, -2);
    ctx.closePath();
    ctx.fillStyle = beakCol; ctx.fill(); inkStroke(ctx, 2.2);

    ctx.beginPath();
    ctx.moveTo(12, -2); ctx.lineTo(27, -2); ctx.quadraticCurveTo(22, 6, 11, 4); ctx.closePath();
    ctx.fillStyle = shadeHex(beakCol, -0.2); ctx.fill(); inkStroke(ctx, 1.8);

    // Narina + arcada superciliar severa (olhar de águia!)
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.ellipse(19, -12, 2.5, 1.4, 0.2, 0, Math.PI * 2); ctx.fill();

    drawGlowingEye(ctx, 4, -13, 4.4, 3.2, tr.aura ? tr.eye : "#fde047", false);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-4, -18); ctx.lineTo(11, -15); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. ABUTRE / CONDOR / HARPIA / PERYTON
         (Par/Besta = Abutre de cabeça calva e rufo; Ímpar/Monstruosidade = Harpia/Peryton)
     -------------------------------------------------------------------------- */
  ARCHETYPES.vulture_harpy_peryton = function (ctx, tr) {
    drawBackWings(ctx, "#2b211e", true);
    ctx.save();
    ctx.translate(64, 70);

    const isMonster = tr.typeKey === "monstruosidade" || tr.crNum >= 1;

    if (isMonster) {
      // HARPIA / PERYTON — Feições sombrias, cabelos/penas emaranhadas e galhada no Peryton
      const isPeryton = tr.variant % 2 === 1;

      if (isPeryton) {
        // Galhada de cervo do Peryton sobre cabeça de rapina
        [-1, 1].forEach((dir) => {
          ctx.strokeStyle = "#160d08"; ctx.lineWidth = 5.4; ctx.lineCap = "round";
          const drawAnt = () => {
            ctx.beginPath();
            ctx.moveTo(dir * 7, -26); ctx.quadraticCurveTo(dir * 20, -40, dir * 30, -50);
            ctx.moveTo(dir * 18, -38); ctx.lineTo(dir * 14, -52);
            ctx.moveTo(dir * 22, -42); ctx.lineTo(dir * 34, -42);
            ctx.stroke();
          };
          drawAnt();
          ctx.strokeStyle = "#d4c39e"; ctx.lineWidth = 2.6; drawAnt();
        });
      }

      drawShoulders(ctx, "#3d2c28", 34, 8);

      // Cabeleira/plumagem selvagem desgrenhada
      ctx.beginPath();
      ctx.moveTo(-24, 16); ctx.lineTo(-30, -14); ctx.lineTo(-16, -34);
      ctx.lineTo(0, -30); ctx.lineTo(16, -34); ctx.lineTo(30, -14); ctx.lineTo(24, 16);
      ctx.closePath();
      ctx.fillStyle = "#261c1a"; ctx.fill(); inkStroke(ctx, 2.0);

      // Rosto pálido/feroz de harpia (ou bico feroz de peryton)
      ctx.beginPath(); ctx.ellipse(0, -8, 17, 21, 0, 0, Math.PI * 2);
      ctx.fillStyle = isPeryton ? tr.skin : "#bda89b";
      ctx.fill(); inkStroke(ctx, 2.1);

      if (isPeryton) {
        ctx.beginPath();
        ctx.moveTo(-7, -2); ctx.quadraticCurveTo(0, -8, 7, -2);
        ctx.quadraticCurveTo(5, 14, 0, 22); ctx.quadraticCurveTo(-5, 14, -7, -2); ctx.closePath();
        ctx.fillStyle = "#3f3834"; ctx.fill(); inkStroke(ctx, 1.9);
      } else {
        // Boca gritando em canto hipnótico
        ctx.beginPath(); ctx.ellipse(0, 6, 8, 5, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#3b0a16"; ctx.fill(); inkStroke(ctx, 1.5);
        drawFangs(ctx, 2, 4.5, 4.5, false);
      }

      drawGlowingEye(ctx, -7, -11, 4.2, 2.8, tr.aura ? tr.eye : "#ef4444", true);
      drawGlowingEye(ctx, 7, -11, 4.2, 2.8, tr.aura ? tr.eye : "#ef4444", true);
      ctx.restore();
      return;
    }

    // ABUTRE / CONDOR — Rufo fofo de penas no pescoço + cabeça calva rugosa + bico adunco
    ctx.beginPath();
    ctx.moveTo(-34, 46); ctx.quadraticCurveTo(-30, 12, -20, 6);
    ctx.lineTo(20, 6); ctx.quadraticCurveTo(30, 12, 34, 46); ctx.closePath();
    ctx.fillStyle = "#261f1d"; ctx.fill(); inkStroke(ctx, 2.2);

    // Colar fofo claro de penas ao redor do pescoço pelado
    ctx.fillStyle = "#e7dfd0";
    [-18, -9, 0, 9, 18].forEach((rx) => {
      ctx.beginPath(); ctx.arc(rx, 8, 9.5, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.6);
    });

    // Pescoço nu curvado rosado/avermelhado
    ctx.beginPath();
    ctx.moveTo(-10, 8); ctx.quadraticCurveTo(-18, -10, -8, -22);
    ctx.lineTo(8, -20); ctx.quadraticCurveTo(4, -6, 10, 8); ctx.closePath();
    ctx.fillStyle = "#c97d7d"; ctx.fill(); inkStroke(ctx, 2.0);

    // Cabeça calva estreita
    ctx.beginPath(); ctx.ellipse(0, -20, 14, 12, -0.15, 0, Math.PI * 2);
    ctx.fillStyle = "#d48d8d"; ctx.fill(); inkStroke(ctx, 2.1);

    // Bico longo enganchado pálido
    ctx.beginPath();
    ctx.moveTo(10, -25); ctx.quadraticCurveTo(28, -24, 34, -8);
    ctx.quadraticCurveTo(28, -4, 24, -12); ctx.lineTo(10, -13); ctx.closePath();
    ctx.fillStyle = "#dfd5be"; ctx.fill(); inkStroke(ctx, 2.0);

    drawGlowingEye(ctx, 4, -21, 3.6, 2.8, tr.aura ? tr.eye : "#fde047", false);
    ctx.restore();
  };

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     11. FÊNIX / PÁSSARO TROVÃO
         (Asas em chamas/raios, crista de plumas longas & olhar incandescente)
     -------------------------------------------------------------------------- */
  ARCHETYPES.phoenix_thunderbird = function (ctx, tr) {
    const isThunder = tr.element === "lightning" || (tr.element !== "fire" && tr.variant % 2 === 1);
    const mainCol = isThunder ? "#1d4ed8" : "#dc2626";
    const midCol  = isThunder ? "#38bdf8" : "#f97316";
    const hiCol   = isThunder ? "#e0f2fe" : "#fef08a";
    const darkCol = isThunder ? "#172554" : "#7c2d12";

    drawBackWings(ctx, mainCol, true);
    ctx.save();
    ctx.translate(64, 70);

    // Aura radiante atrás da cabeça (chamas ou relâmpagos)
    ctx.save();
    ctx.shadowColor = midCol;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    for (let i = 0; i < 14; i++) {
      const a = (i * Math.PI * 2) / 14 - Math.PI / 2;
      const r = i % 2 === 0 ? 44 : 26;
      const px = Math.cos(a) * r;
      const py = -8 + Math.sin(a) * r * 0.92;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = midCol;
    ctx.globalAlpha = 0.42;
    ctx.fill();
    ctx.restore();

    // Pescoço e peito de penas flamejantes/elétricas em camadas
    ctx.beginPath();
    ctx.moveTo(-28, 46);
    ctx.quadraticCurveTo(-24, 14, -14, -2);
    ctx.lineTo(14, -2);
    ctx.quadraticCurveTo(24, 14, 28, 46);
    ctx.closePath();
    const ng = ctx.createLinearGradient(0, -4, 0, 46);
    ng.addColorStop(0, midCol);
    ng.addColorStop(0.55, mainCol);
    ng.addColorStop(1, darkCol);
    ctx.fillStyle = ng;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Penas brilhantes no peito em escamas de fogo/raio
    ctx.fillStyle = hiCol;
    [[-9, 20], [9, 20], [0, 28], [-12, 34], [12, 34]].forEach(([px, py]) => {
      ctx.beginPath();
      ctx.moveTo(px - 4.5, py - 3); ctx.lineTo(px, py + 7); ctx.lineTo(px + 4.5, py - 3);
      ctx.closePath(); ctx.fill();
    });

    // Penacho majestoso de 3 plumas longas varrendo para trás e para cima
    [[-16, -26, -42, -46, -24, -14], [-8, -28, -28, -56, -10, -20], [0, -28, -10, -58, 6, -22]].forEach(([x0, y0, xTip, yTip, x1, y1], idx) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo((x0 + xTip) * 0.5 - 8, (y0 + yTip) * 0.5, xTip, yTip);
      ctx.quadraticCurveTo((x1 + xTip) * 0.5 + 4, (y1 + yTip) * 0.5, x1, y1);
      ctx.closePath();
      ctx.fillStyle = idx === 1 ? hiCol : midCol;
      ctx.fill();
      inkStroke(ctx, 1.7);
    });

    // Cabeça nobre de ave mítica em perfil ¾
    ctx.beginPath();
    ctx.ellipse(-2, -12, 18, 17, -0.08, 0, Math.PI * 2);
    const hg = ctx.createRadialGradient(-6, -18, 3, -2, -12, 20);
    hg.addColorStop(0, hiCol);
    hg.addColorStop(0.45, midCol);
    hg.addColorStop(1, mainCol);
    ctx.fillStyle = hg;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Bico adunco dourado brilhante
    ctx.beginPath();
    ctx.moveTo(10, -18);
    ctx.quadraticCurveTo(31, -20, 36, -3);
    ctx.quadraticCurveTo(32, 6, 26, 9);
    ctx.quadraticCurveTo(26, -2, 13, -3);
    ctx.closePath();
    ctx.fillStyle = isThunder ? "#cbd5e1" : "#facc15";
    ctx.fill();
    inkStroke(ctx, 2.1);

    ctx.beginPath();
    ctx.moveTo(11, -3); ctx.lineTo(25, -3); ctx.quadraticCurveTo(20, 5, 10, 3); ctx.closePath();
    ctx.fillStyle = isThunder ? "#94a3b8" : "#ca8a04";
    ctx.fill();
    inkStroke(ctx, 1.7);

    // Raios elétricos se for Pássaro Trovão, ou centelhas solares na Fênix
    if (isThunder) {
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-36, -18); ctx.lineTo(-24, -10); ctx.lineTo(-30, -2); ctx.lineTo(-18, 6);
      ctx.moveTo(26, -34); ctx.lineTo(34, -24); ctx.lineTo(26, -18); ctx.lineTo(38, -10);
      ctx.stroke();
    } else {
      drawSparkle(ctx, -32, -26, 4.2, "#fef08a");
      drawSparkle(ctx, 28, -32, 3.6, "#fde047");
      drawSparkle(ctx, 30, 18, 3.0, "#fb923c");
    }

    drawGlowingEye(ctx, 4, -13, 4.6, 3.2, hiCol, false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. COCATRIZ / BICO-DE-MACHADO / AVE TERROR
         (Monstruosidade/Par = Cocatriz com crista, barbela & asas de morcego;
          Besta/Ímpar = Bico-de-Machado com bico colossal em cutelo)
     -------------------------------------------------------------------------- */
  ARCHETYPES.cockatrice_axebeak = function (ctx, tr) {
    const isCockatrice = tr.typeKey === "monstruosidade" || tr.variant % 2 === 0;

    if (isCockatrice) {
      drawBackWings(ctx, "#3f4a32", false);
    }
    ctx.save();
    ctx.translate(64, 72);

    if (isCockatrice) {
      const neckCol = tr.aura ? tr.skin : "#5c6e38";
      const combCol = "#dc2626";

      // Pescoço escamado de réptil-galo
      ctx.beginPath();
      ctx.moveTo(-22, 44); ctx.quadraticCurveTo(-18, 14, -12, -4);
      ctx.lineTo(12, -4); ctx.quadraticCurveTo(18, 14, 22, 44); ctx.closePath();
      ctx.fillStyle = shadeHex(neckCol, -0.25); ctx.fill(); inkStroke(ctx, 2.1);

      // Crista vermelha denteada de galo no alto da cabeça
      ctx.beginPath();
      ctx.moveTo(-14, -22);
      ctx.quadraticCurveTo(-22, -42, -10, -34);
      ctx.quadraticCurveTo(-8, -48, 0, -36);
      ctx.quadraticCurveTo(8, -46, 10, -30);
      ctx.quadraticCurveTo(18, -32, 12, -18);
      ctx.closePath();
      ctx.fillStyle = combCol; ctx.fill(); inkStroke(ctx, 2.0);

      // Cabeça aviária-reptiliana
      ctx.beginPath();
      ctx.ellipse(-2, -12, 17, 16, 0, 0, Math.PI * 2);
      ctx.fillStyle = neckCol; ctx.fill(); inkStroke(ctx, 2.2);

      // Barbela vermelha pendurada sob o bico
      ctx.beginPath();
      ctx.ellipse(9, 4, 5.5, 9, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = combCol; ctx.fill(); inkStroke(ctx, 1.8);

      // Bico afiado curvo pronto para picada petrificante
      ctx.beginPath();
      ctx.moveTo(10, -17); ctx.quadraticCurveTo(28, -16, 35, -4);
      ctx.lineTo(12, -2); ctx.closePath();
      ctx.fillStyle = "#e5c158"; ctx.fill(); inkStroke(ctx, 2.0);
      ctx.beginPath();
      ctx.moveTo(12, -2); ctx.lineTo(28, -3); ctx.lineTo(11, 3); ctx.closePath();
      ctx.fillStyle = "#b5902c"; ctx.fill(); inkStroke(ctx, 1.7);

      // Olho petrificante verde-ácido / amarelo
      drawGlowingEye(ctx, 4, -13, 4.6, 3.6, tr.aura ? tr.eye : "#a3e635", true);
      drawSparkle(ctx, 35, -4, 3.2, "#d9f99d");
      ctx.restore();
      return;
    }

    // BICO-DE-MACHADO (AXE BEAK) — Ave corredora pré-histórica com bico em lâmina!
    const plumMain = tr.aura ? tr.skin : "#6c584c";
    const plumHi = shadeHex(plumMain, 0.30);
    const plumLo = shadeHex(plumMain, -0.35);

    // Pescoço comprido emplumado
    ctx.beginPath();
    ctx.moveTo(-24, 44);
    ctx.quadraticCurveTo(-24, 12, -18, -8);
    ctx.lineTo(-2, -8);
    ctx.quadraticCurveTo(4, 14, 6, 44);
    ctx.closePath();
    ctx.fillStyle = plumLo; ctx.fill(); inkStroke(ctx, 2.2);

    // Crista de penas espetadas na nuca
    ctx.beginPath();
    ctx.moveTo(-20, -18); ctx.lineTo(-36, -30); ctx.lineTo(-24, -26);
    ctx.lineTo(-34, -40); ctx.lineTo(-16, -30); ctx.lineTo(-20, -42); ctx.lineTo(-6, -28);
    ctx.closePath();
    ctx.fillStyle = tr.accent; ctx.fill(); inkStroke(ctx, 1.8);

    // Cabeça compacta
    ctx.beginPath();
    ctx.ellipse(-10, -18, 16, 14, -0.1, 0, Math.PI * 2);
    ctx.fillStyle = plumMain; ctx.fill(); inkStroke(ctx, 2.2);

    // BICO COLOSSAL EM FORMA DE MACHADO / CUTELO (silhueta marcante!)
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.quadraticCurveTo(26, -34, 42, -16);
    ctx.quadraticCurveTo(45, -2, 34, 10);
    ctx.quadraticCurveTo(28, -2, 0, -4);
    ctx.closePath();
    const bg = ctx.createLinearGradient(0, -32, 42, 8);
    bg.addColorStop(0, "#f5ecd4");
    bg.addColorStop(0.55, "#c8b384");
    bg.addColorStop(1, "#706044");
    ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.3);

    // Lâmina / gume metálico claro na borda do bico
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(6, -27); ctx.quadraticCurveTo(26, -29, 38, -14); ctx.stroke();

    // Mandíbula inferior forte
    ctx.beginPath();
    ctx.moveTo(0, -4); ctx.lineTo(31, -4); ctx.quadraticCurveTo(22, 6, -2, 4); ctx.closePath();
    ctx.fillStyle = "#8f7a52"; ctx.fill(); inkStroke(ctx, 2.0);

    // Olho predatório severo
    drawGlowingEye(ctx, -4, -19, 4.4, 3.2, tr.aura ? tr.eye : "#facc15", false);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-11, -24); ctx.lineTo(3, -21); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. TIRANOSSAURO / ALOSSAURO / ESPINOSSAURO
         (Crânio maciço de predador ápice em rugido, arcada pesada & dentes serra)
     -------------------------------------------------------------------------- */
  ARCHETYPES.trex_dino = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const mainCol = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#4c6b36" : "#7c3f2c");
    const hiCol = shadeHex(mainCol, 0.30);
    const loCol = shadeHex(mainCol, -0.40);
    const bellyCol = "#d9c598";

    // Pescoço colossal e musculoso entrando pela esquerda/baixo
    ctx.beginPath();
    ctx.moveTo(-44, 46);
    ctx.quadraticCurveTo(-40, 2, -26, -22);
    ctx.lineTo(0, -14);
    ctx.quadraticCurveTo(0, 18, 4, 46);
    ctx.closePath();
    ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 2.4);

    // Garganta clara com dobras musculares
    ctx.beginPath();
    ctx.moveTo(-14, 46); ctx.quadraticCurveTo(-12, 22, -4, 12);
    ctx.lineTo(6, 16); ctx.quadraticCurveTo(2, 32, 4, 46); ctx.closePath();
    ctx.fillStyle = bellyCol; ctx.fill(); inkStroke(ctx, 1.6);

    // Cavidade bucal vermelha aberta em rugido + língua
    ctx.beginPath();
    ctx.moveTo(-4, -2); ctx.lineTo(38, -6); ctx.lineTo(32, 22); ctx.lineTo(-8, 16); ctx.closePath();
    ctx.fillStyle = "#5c1420"; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.beginPath();
    ctx.moveTo(-4, 12); ctx.quadraticCurveTo(14, 4, 28, 12); ctx.lineTo(24, 18); ctx.lineTo(-4, 16); ctx.closePath();
    ctx.fillStyle = "#b83b4e"; ctx.fill();

    // Mandíbula inferior maciça
    ctx.beginPath();
    ctx.moveTo(-16, 10);
    ctx.lineTo(34, 14);
    ctx.quadraticCurveTo(36, 26, 24, 28);
    ctx.lineTo(-14, 24);
    ctx.quadraticCurveTo(-24, 20, -16, 10);
    ctx.closePath();
    ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.3);

    // Dentes inferiores afiados
    ctx.fillStyle = "#fef9c3";
    [4, 11, 18, 25].forEach((tx) => {
      ctx.beginPath(); ctx.moveTo(tx - 2.2, 14); ctx.lineTo(tx + 0.5, 6.5); ctx.lineTo(tx + 2.6, 14); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.1; ctx.stroke();
    });

    // Crânio superior colossal e quadrado do T-Rex
    const skullPath = () => {
      ctx.beginPath();
      ctx.moveTo(-28, -14);
      ctx.quadraticCurveTo(-20, -38, -2, -34);
      ctx.lineTo(14, -30);
      ctx.quadraticCurveTo(38, -28, 42, -10);
      ctx.quadraticCurveTo(42, 0, 32, 2);
      ctx.lineTo(-6, 4);
      ctx.quadraticCurveTo(-24, 2, -28, -14);
      ctx.closePath();
    };
    skullPath();
    const sg = ctx.createLinearGradient(-28, -36, 42, 4);
    sg.addColorStop(0, hiCol); sg.addColorStop(0.55, mainCol); sg.addColorStop(1, loCol);
    ctx.fillStyle = sg; ctx.fill();
    ctx.save(); skullPath(); ctx.clip();
    drawScalesPatch(ctx, -28, -36, 70, 40, "rgba(22, 13, 8, 0.25)");
    // Listras dorsais de predador
    ctx.fillStyle = loCol;
    [[-14, -34], [2, -31], [18, -27]].forEach(([sx, sy]) => {
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 6, sy + 14); ctx.lineTo(sx + 10, sy + 1); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
    skullPath();
    inkStroke(ctx, 2.4);

    // Dentes superiores enormes (serrilhados)
    ctx.fillStyle = "#fef9c3";
    [2, 9, 16, 23, 30, 36].forEach((tx, idx) => {
      const len = idx === 2 || idx === 3 ? 10.5 : 8.0;
      ctx.beginPath(); ctx.moveTo(tx - 2.6, 0); ctx.lineTo(tx, len); ctx.lineTo(tx + 2.6, 0); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.1; ctx.stroke();
    });

    // Narina oval na ponta do focinho + arcada óssea pesada sobre o olho
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.ellipse(31, -18, 3.6, 2.2, -0.25, 0, Math.PI * 2); ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-12, -28); ctx.quadraticCurveTo(-2, -33, 6, -24); ctx.lineTo(-10, -20); ctx.closePath();
    ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 1.7);

    drawGlowingEye(ctx, -2, -20, 4.8, 3.4, tr.aura ? tr.eye : "#f59e0b", true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. VELOCIRAPTOR / DEINONYCHUS
         (Focinho esguio e comprido, penacho de penas na cabeça & listras ágeis)
     -------------------------------------------------------------------------- */
  ARCHETYPES.velociraptor_dino = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const mainCol = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#8c4a2b" : "#3a6b5c");
    const hiCol = shadeHex(mainCol, 0.34);
    const loCol = shadeHex(mainCol, -0.38);
    const plumeCol = tr.aura ? tr.accent : (tr.variant % 2 === 0 ? "#dc2626" : "#eab308");

    // Penacho emplumado aerodinâmico varrendo para trás da cabeça/nuca
    [[-16, -26, -42, -38, -22, -16], [-18, -16, -44, -22, -22, -6], [-18, -6, -40, -6, -20, 6]].forEach(([x0, y0, xT, yT, x1, y1], idx) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo((x0 + xT) * 0.5, yT - 3, xT, yT);
      ctx.quadraticCurveTo((x1 + xT) * 0.5, yT + 6, x1, y1);
      ctx.closePath();
      ctx.fillStyle = idx % 2 === 0 ? plumeCol : hiCol;
      ctx.fill(); inkStroke(ctx, 1.7);
    });

    // Pescoço ágil em S
    ctx.beginPath();
    ctx.moveTo(-34, 46);
    ctx.quadraticCurveTo(-32, 12, -22, -12);
    ctx.lineTo(-4, -8);
    ctx.quadraticCurveTo(-6, 16, -8, 46);
    ctx.closePath();
    ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 2.2);

    // Boca aberta fina + mandíbula inferior
    ctx.beginPath();
    ctx.moveTo(-6, -2); ctx.lineTo(42, -4); ctx.lineTo(36, 14); ctx.lineTo(-8, 12); ctx.closePath();
    ctx.fillStyle = "#5c1420"; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-14, 6); ctx.lineTo(38, 10); ctx.quadraticCurveTo(36, 17, 26, 18); ctx.lineTo(-14, 16); ctx.closePath();
    ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.1);

    // Crânio estreito e elegante de raptor
    ctx.beginPath();
    ctx.moveTo(-24, -14);
    ctx.quadraticCurveTo(-16, -32, 0, -26);
    ctx.lineTo(42, -12);
    ctx.quadraticCurveTo(45, -4, 36, -2);
    ctx.lineTo(-8, 0);
    ctx.quadraticCurveTo(-22, -2, -24, -14);
    ctx.closePath();
    const rg = ctx.createLinearGradient(-24, -30, 44, 0);
    rg.addColorStop(0, hiCol); rg.addColorStop(0.55, mainCol); rg.addColorStop(1, loCol);
    ctx.fillStyle = rg; ctx.fill(); inkStroke(ctx, 2.2);

    // Listras de camuflagem no focinho
    ctx.fillStyle = loCol;
    [6, 16, 26].forEach((sx) => {
      ctx.beginPath(); ctx.moveTo(sx, -24 + (sx - 6) * 0.35); ctx.lineTo(sx + 4, -10); ctx.lineTo(sx + 7, -22 + (sx - 6) * 0.35); ctx.closePath(); ctx.fill();
    });

    // Dentes finos cortantes em serra
    ctx.fillStyle = "#fef9c3";
    for (let tx = 4; tx <= 34; tx += 5.5) {
      ctx.beginPath(); ctx.moveTo(tx - 1.6, -2); ctx.lineTo(tx, 5.5); ctx.lineTo(tx + 1.6, -2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx - 1.4, 10); ctx.lineTo(tx, 4.5); ctx.lineTo(tx + 1.4, 10); ctx.closePath(); ctx.fill();
    }

    // Narina estreita + olho alerta de caçador inteligente
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.ellipse(34, -11, 2.8, 1.4, -0.15, 0, Math.PI * 2); ctx.fill();
    drawGlowingEye(ctx, -4, -16, 5.0, 3.8, tr.aura ? tr.eye : "#fde047", true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. TRICERATOPS / ANQUILOSSAURO / ESTEGOSSAURO
         (Par = Triceratops com folho ósseo gigante e 3 chifres;
          Ímpar = Anquilossauro blindado com placas e chifres jugais)
     -------------------------------------------------------------------------- */
  ARCHETYPES.triceratops_ankylo = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const isAnkylo = tr.variant % 2 === 1;
    const mainCol = tr.aura ? tr.skin : (isAnkylo ? "#5c6652" : "#6b5a42");
    const hiCol = shadeHex(mainCol, 0.30);
    const loCol = shadeHex(mainCol, -0.38);
    const hornCol = "#ede3cc";

    if (isAnkylo) {
      // ANQUILOSSAURO / ESTEGOSSAURO — Carapaça cravada ao fundo + cabeça triangular blindada
      drawShoulders(ctx, loCol, 42, 6);

      // Placas dorsais / espinhos ósseos elevando-se nas costas
      [[-24, -4, -34, -22], [-8, -14, -12, -32], [8, -14, 12, -32], [24, -4, 34, -22]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1 - 7, y1 + 8); ctx.lineTo(x2, y2); ctx.lineTo(x1 + 7, y1 + 8); ctx.closePath();
        ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 1.9);
      });

      // Chifres laterais jugais (triangulares largos)
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 20, -14); ctx.lineTo(dir * 42, -24); ctx.lineTo(dir * 26, 0); ctx.closePath();
        ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 2.0);
        ctx.beginPath();
        ctx.moveTo(dir * 20, 4); ctx.lineTo(dir * 38, 12); ctx.lineTo(dir * 18, 18); ctx.closePath();
        ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 1.9);
      });

      // Cabeça larga blindada em mosaico de placas ósseas
      ctx.beginPath();
      ctx.moveTo(0, -24); ctx.lineTo(24, -16); ctx.lineTo(26, 6);
      ctx.lineTo(14, 24); ctx.lineTo(-14, 24); ctx.lineTo(-26, 6); ctx.lineTo(-24, -16); ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -26, -24, 26, 24, { skinLight: hiCol, skin: mainCol, skinDark: loCol });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Divisões das placas ósseas cranianas
      ctx.strokeStyle = "rgba(22,13,8,0.55)"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-20, -6); ctx.lineTo(20, -6);
      ctx.moveTo(-18, 8); ctx.lineTo(18, 8);
      ctx.moveTo(0, -24); ctx.lineTo(0, 14);
      ctx.stroke();

      drawGlowingEye(ctx, -15, -1, 3.8, 2.8, tr.aura ? tr.eye : "#facc15", false);
      drawGlowingEye(ctx, 15, -1, 3.8, 2.8, tr.aura ? tr.eye : "#facc15", false);
      ctx.restore();
      return;
    }

    // TRICERATOPS — Folho ósseo gigante recortado + 3 chifres icônicos + bico córneo
    // Folho ósseo (frill) atrás da cabeça com 9 pontas/osteodermos perimetrais
    ctx.beginPath();
    ctx.moveTo(-42, 4);
    ctx.bezierCurveTo(-48, -32, -22, -52, 0, -50);
    ctx.bezierCurveTo(22, -52, 48, -32, 42, 4);
    ctx.quadraticCurveTo(0, 16, -42, 4);
    ctx.closePath();
    const fg = ctx.createRadialGradient(0, -26, 6, 0, -18, 46);
    fg.addColorStop(0, hiCol); fg.addColorStop(0.6, mainCol); fg.addColorStop(1, loCol);
    ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.4);

    // Pintura natural em ocelos no folho + osteodermos na borda
    ctx.fillStyle = tr.accent;
    ctx.globalAlpha = 0.55;
    [-22, 22].forEach((ox) => { ctx.beginPath(); ctx.ellipse(ox, -26, 8, 11, ox < 0 ? -0.3 : 0.3, 0, Math.PI * 2); ctx.fill(); });
    ctx.globalAlpha = 1;

    for (let i = -4; i <= 4; i++) {
      const a = -Math.PI / 2 + i * 0.32;
      const bx = Math.cos(a) * 42;
      const by = -8 + Math.sin(a) * 40;
      ctx.beginPath(); ctx.arc(bx, by, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 1.3);
    }

    drawShoulders(ctx, loCol, 34, 16);

    // Cabeça frontal pesada afunilando para o bico de papagaio
    ctx.beginPath();
    ctx.moveTo(-20, -16); ctx.lineTo(20, -16);
    ctx.lineTo(22, 6); ctx.lineTo(10, 28); ctx.lineTo(0, 34);
    ctx.lineTo(-10, 28); ctx.lineTo(-22, 6); ctx.closePath();
    ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.3);

    // Bico córneo
    ctx.beginPath();
    ctx.moveTo(-9, 18); ctx.lineTo(9, 18); ctx.lineTo(0, 35); ctx.closePath();
    ctx.fillStyle = "#b5a078"; ctx.fill(); inkStroke(ctx, 1.9);

    // 2 Chifres supraorbitais longos projetando-se para frente e para cima
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 10, -14);
      ctx.quadraticCurveTo(dir * 26, -34, dir * 32, -52);
      ctx.quadraticCurveTo(dir * 28, -28, dir * 18, -8);
      ctx.closePath();
      ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 2.0);
    });

    // 3º Chifre nasal no meio do focinho
    ctx.beginPath();
    ctx.moveTo(-5.5, 14); ctx.lineTo(0, -8); ctx.lineTo(5.5, 14); ctx.closePath();
    ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 1.9);

    drawGlowingEye(ctx, -14, -4, 4.0, 3.0, tr.aura ? tr.eye : "#f59e0b", false);
    drawGlowingEye(ctx, 14, -4, 4.0, 3.0, tr.aura ? tr.eye : "#f59e0b", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. BRONTOSSAURO / BRAQUIOSSAURO / DIPLODOCO
         (Pescoço colossal curvado em S, cabeça abobadada & crista nasal alta)
     -------------------------------------------------------------------------- */
  ARCHETYPES.brontosaurus_dino = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const mainCol = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#4e735c" : "#6c6a52");
    const hiCol = shadeHex(mainCol, 0.30);
    const loCol = shadeHex(mainCol, -0.38);
    const bellyCol = "#d8cfb0";

    // Folhas de copa de árvore ao fundo para sugerir escala colossal
    ctx.fillStyle = "rgba(34, 197, 94, 0.25)";
    [[-34, -26, 16], [36, -18, 14], [-28, 12, 12]].forEach(([fx, fy, fr]) => {
      ctx.beginPath(); ctx.arc(fx, fy, fr, 0, Math.PI * 2); ctx.fill();
    });

    // Pescoço imenso curvando da esquerda/baixo até a cabeça alta
    const neckPath = () => {
      ctx.beginPath();
      ctx.moveTo(-38, 46);
      ctx.bezierCurveTo(-38, 6, -34, -24, -14, -34);
      ctx.lineTo(6, -24);
      ctx.bezierCurveTo(-8, -10, -4, 18, 6, 46);
      ctx.closePath();
    };
    neckPath();
    const ng = ctx.createLinearGradient(-38, -20, 10, 40);
    ng.addColorStop(0, hiCol); ng.addColorStop(0.55, mainCol); ng.addColorStop(1, loCol);
    ctx.fillStyle = ng; ctx.fill();
    ctx.save(); neckPath(); ctx.clip(); drawScalesPatch(ctx, -40, -34, 50, 82); ctx.restore();
    neckPath();
    inkStroke(ctx, 2.3);

    // Barriga/garganta clara acompanhando a curva do pescoço
    ctx.beginPath();
    ctx.moveTo(-6, 46);
    ctx.bezierCurveTo(-12, 22, -12, -4, 2, -16);
    ctx.lineTo(6, -12);
    ctx.bezierCurveTo(-4, 2, -2, 24, 6, 46);
    ctx.closePath();
    ctx.fillStyle = bellyCol; ctx.fill();

    // Pequenas cristas dorsais ao longo da nuca
    ctx.fillStyle = loCol;
    [[-26, -22], [-31, -8], [-34, 8], [-36, 24]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.arc(dx, dy, 3.6, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.3);
    });

    // Cabeça suave de saurópode com domo nasal elevado (estilo Braquiossauro)
    ctx.beginPath();
    ctx.moveTo(-16, -34);
    ctx.quadraticCurveTo(-4, -48, 12, -38); // crista nasal abobadada
    ctx.quadraticCurveTo(22, -30, 34, -26);
    ctx.quadraticCurveTo(42, -20, 36, -12); // focinho arredondado herbívoro
    ctx.lineTo(8, -10);
    ctx.quadraticCurveTo(-6, -10, -16, -22);
    ctx.closePath();
    ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.2);

    // Narina alta no domo + sorriso calmo de herbívoro + folha na boca opcional
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.ellipse(9, -36, 3.0, 1.8, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(12, -14); ctx.quadraticCurveTo(24, -12, 36, -16); ctx.stroke();

    if (tr.variant % 2 === 0) {
      ctx.fillStyle = "#22c55e";
      ctx.beginPath(); ctx.ellipse(38, -12, 7, 3.5, 0.5, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.3);
    }

    drawGlowingEye(ctx, 2, -24, 4.2, 3.4, tr.aura ? tr.eye : "#f5e6c8", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. PTERANODONTE / QUETZALCOATLUS / PTERODÁCTILO
         (Crista óssea longa para trás, bico em lança & asas membranosas amplas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.pteranodon_dino = function (ctx, tr) {
    drawBackWings(ctx, tr.skinDark, false);
    ctx.save();
    ctx.translate(64, 70);

    const mainCol = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#8f623e" : "#5a6b7c");
    const hiCol = shadeHex(mainCol, 0.32);
    const loCol = shadeHex(mainCol, -0.38);
    const beakCol = "#e3c478";

    // Pescoço fino e fibroso
    ctx.beginPath();
    ctx.moveTo(-18, 46); ctx.quadraticCurveTo(-16, 14, -12, -6);
    ctx.lineTo(4, -4); ctx.quadraticCurveTo(6, 16, 8, 46); ctx.closePath();
    ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 2.1);

    // Crista óssea pontiaguda varrendo drasticamente para trás (esquerda/cima)
    ctx.beginPath();
    ctx.moveTo(-2, -26);
    ctx.lineTo(-46, -44);
    ctx.quadraticCurveTo(-30, -24, -14, -8);
    ctx.closePath();
    const cg = ctx.createLinearGradient(-46, -44, -2, -10);
    cg.addColorStop(0, tr.accent); cg.addColorStop(0.6, mainCol); cg.addColorStop(1, loCol);
    ctx.fillStyle = cg; ctx.fill(); inkStroke(ctx, 2.2);

    // Cabeça + Bico em lança extremamente longo e afiado para a direita
    ctx.beginPath();
    ctx.moveTo(-14, -20);
    ctx.quadraticCurveTo(-4, -30, 8, -22);
    ctx.lineTo(50, -8);
    ctx.lineTo(10, -4);
    ctx.quadraticCurveTo(-6, -2, -14, -12);
    ctx.closePath();
    ctx.fillStyle = beakCol; ctx.fill(); inkStroke(ctx, 2.2);

    // Pele cobrindo a parte traseira do crânio até o olho
    ctx.beginPath();
    ctx.moveTo(-14, -20); ctx.quadraticCurveTo(-4, -30, 8, -22);
    ctx.lineTo(6, -5); ctx.quadraticCurveTo(-6, -2, -14, -12); ctx.closePath();
    ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 1.9);

    // Mandíbula inferior longa e fina + bolsa gular pequena
    ctx.beginPath();
    ctx.moveTo(4, -5); ctx.lineTo(44, -7); ctx.lineTo(10, 4); ctx.quadraticCurveTo(-2, 8, -6, 0); ctx.closePath();
    ctx.fillStyle = shadeHex(beakCol, -0.18); ctx.fill(); inkStroke(ctx, 1.9);

    // Narina fenestrada alongada
    ctx.fillStyle = "#22140b";
    ctx.beginPath(); ctx.ellipse(16, -14, 4.5, 1.8, 0.2, 0, Math.PI * 2); ctx.fill();

    drawGlowingEye(ctx, -2, -16, 4.2, 3.2, tr.aura ? tr.eye : "#fde047", true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. PLESIOSSAURO / MOSASSAURO
         (Ondas espumantes na base, pescoço marinho em S & dentes agulha)
     -------------------------------------------------------------------------- */
  ARCHETYPES.plesiosaurus_dino = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const mainCol = tr.aura ? tr.skin : "#1d6f7a";
    const hiCol = shadeHex(mainCol, 0.34);
    const loCol = shadeHex(mainCol, -0.40);
    const bellyCol = "#bfe3e0";

    // Pescoço sinuoso longo emergindo do mar
    const neckPath = () => {
      ctx.beginPath();
      ctx.moveTo(-30, 42);
      ctx.bezierCurveTo(-40, 12, -26, -18, -10, -24);
      ctx.lineTo(6, -16);
      ctx.bezierCurveTo(-6, -4, -10, 18, 2, 42);
      ctx.closePath();
    };
    neckPath();
    const ng = ctx.createLinearGradient(-34, -20, 8, 36);
    ng.addColorStop(0, hiCol); ng.addColorStop(0.55, mainCol); ng.addColorStop(1, loCol);
    ctx.fillStyle = ng; ctx.fill();
    ctx.save(); neckPath(); ctx.clip(); drawScalesPatch(ctx, -40, -26, 48, 70, "rgba(255,255,255,0.2)"); ctx.restore();
    neckPath();
    inkStroke(ctx, 2.2);

    // Ventre claro do pescoço
    ctx.beginPath();
    ctx.moveTo(-6, 40); ctx.bezierCurveTo(-14, 18, -10, -2, 4, -14);
    ctx.lineTo(8, -10); ctx.bezierCurveTo(-2, 4, -4, 22, 4, 40); ctx.closePath();
    ctx.fillStyle = bellyCol; ctx.fill();

    // Boca semiaberta + mandíbula inferior
    ctx.beginPath();
    ctx.moveTo(0, -14); ctx.lineTo(36, -12); ctx.lineTo(30, -2); ctx.lineTo(-2, -4); ctx.closePath();
    ctx.fillStyle = "#5c1420"; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-6, -8); ctx.lineTo(34, -4); ctx.quadraticCurveTo(30, 3, 20, 3); ctx.lineTo(-8, 0); ctx.closePath();
    ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.0);

    // Cabeça hidrodinâmica esguia
    ctx.beginPath();
    ctx.moveTo(-16, -22);
    ctx.quadraticCurveTo(-4, -36, 12, -26);
    ctx.lineTo(38, -16);
    ctx.quadraticCurveTo(40, -10, 32, -10);
    ctx.lineTo(-6, -10);
    ctx.quadraticCurveTo(-16, -12, -16, -22);
    ctx.closePath();
    ctx.fillStyle = mainCol; ctx.fill(); inkStroke(ctx, 2.2);

    // Dentes agulha entrelaçados de pescador marinho
    ctx.fillStyle = "#f8fafc";
    [8, 14, 20, 26, 32].forEach((tx) => {
      ctx.beginPath(); ctx.moveTo(tx - 1.2, -10); ctx.lineTo(tx + 0.5, -3); ctx.lineTo(tx + 1.4, -10); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx - 1.2, -4); ctx.lineTo(tx - 0.5, -10); ctx.lineTo(tx + 1.4, -4); ctx.closePath(); ctx.fill();
    });

    // Olho aquático brilhante
    drawGlowingEye(ctx, 2, -21, 4.2, 3.2, tr.aura ? tr.eye : "#7dd3fc", true);

    // Ondas espumantes na base do retrato + nadadeira despontando
    ctx.beginPath();
    ctx.moveTo(10, 34); ctx.quadraticCurveTo(30, 18, 42, 26); ctx.quadraticCurveTo(30, 38, 12, 42); ctx.closePath();
    ctx.fillStyle = loCol; ctx.fill(); inkStroke(ctx, 1.9);

    ctx.beginPath();
    ctx.moveTo(-48, 36);
    ctx.quadraticCurveTo(-32, 26, -16, 36);
    ctx.quadraticCurveTo(0, 44, 16, 34);
    ctx.quadraticCurveTo(32, 24, 48, 36);
    ctx.lineTo(48, 48); ctx.lineTo(-48, 48); ctx.closePath();
    ctx.fillStyle = "#0369a1"; ctx.fill();
    ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. HIPOGRIFO / GRIFO
         (Asas emplumadas majestosas; Par = Grifo de juba leonina + orelhas;
          Ímpar = Hipogrifo de orelhas equinas e crina + bico de águia)
     -------------------------------------------------------------------------- */
  ARCHETYPES.hippogriff_griffon = function (ctx, tr) {
    const isHippogriff = tr.variant % 2 === 1;
    const featherCol = isHippogriff ? "#d6cbb8" : "#f4ead4";
    const bodyCol = tr.aura ? tr.skin : (isHippogriff ? "#8b5a2b" : "#c6923a");
    const bodyLo = shadeHex(bodyCol, -0.35);

    drawBackWings(ctx, bodyLo, true);
    ctx.save();
    ctx.translate(64, 70);

    // Peitoral de leão (Grifo) ou cavalo (Hipogrifo)
    ctx.beginPath();
    ctx.moveTo(-34, 46); ctx.quadraticCurveTo(-30, 10, -18, 0);
    ctx.lineTo(18, 0); ctx.quadraticCurveTo(30, 10, 34, 46); ctx.closePath();
    ctx.fillStyle = bodyCol; ctx.fill(); inkStroke(ctx, 2.2);

    // Crina fluida (Hipogrifo) ou colarinho de penas/juba (Grifo)
    if (isHippogriff) {
      ctx.beginPath();
      ctx.moveTo(-12, -24); ctx.bezierCurveTo(-32, -16, -34, 10, -28, 34);
      ctx.lineTo(-10, 28); ctx.closePath();
      ctx.fillStyle = bodyLo; ctx.fill(); inkStroke(ctx, 1.9);
    } else {
      ctx.fillStyle = featherCol;
      ctx.beginPath();
      ctx.moveTo(-22, 4); ctx.lineTo(-14, 22); ctx.lineTo(-6, 12);
      ctx.lineTo(0, 26); ctx.lineTo(6, 12); ctx.lineTo(14, 22); ctx.lineTo(22, 4);
      ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.8);
    }

    // Orelhas pontudas atrás da cabeça de águia (marca registrada de Grifos e Hipogrifos!)
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 6, -24);
      ctx.lineTo(dir * (isHippogriff ? 18 : 26), isHippogriff ? -46 : -42);
      ctx.lineTo(dir * 16, -14);
      ctx.closePath();
      ctx.fillStyle = isHippogriff ? bodyCol : featherCol;
      ctx.fill(); inkStroke(ctx, 1.9);
    });

    // Cabeça nobre de águia em perfil ¾
    ctx.beginPath();
    ctx.ellipse(-2, -12, 19, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = featherCol; ctx.fill(); inkStroke(ctx, 2.2);

    // Bico adunco dourado real
    ctx.beginPath();
    ctx.moveTo(10, -19);
    ctx.quadraticCurveTo(32, -21, 38, -2);
    ctx.quadraticCurveTo(34, 7, 27, 11);
    ctx.quadraticCurveTo(28, -2, 13, -3);
    ctx.closePath();
    ctx.fillStyle = "#eab308"; ctx.fill(); inkStroke(ctx, 2.2);

    ctx.beginPath();
    ctx.moveTo(11, -3); ctx.lineTo(26, -3); ctx.quadraticCurveTo(21, 5, 10, 3); ctx.closePath();
    ctx.fillStyle = "#b45309"; ctx.fill(); inkStroke(ctx, 1.8);

    // Sobrancelha severa + olhar nobre dourado
    drawGlowingEye(ctx, 4, -13, 4.6, 3.2, tr.aura ? tr.eye : "#f59e0b", false);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-4, -18); ctx.lineTo(11, -15); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. COUATL / SERPENTE EMPLUMADA
         (Asas arco-íris, cocar de penas celestiais, escamas esmeralda & auréola)
     -------------------------------------------------------------------------- */
  ARCHETYPES.couatl_feathered = function (ctx, tr) {
    drawBackWings(ctx, "#0d9488", true);
    ctx.save();
    ctx.translate(64, 70);

    // Halo celestial dourado atrás da serpente emplumada
    ctx.save();
    ctx.beginPath(); ctx.arc(0, -14, 34, 0, Math.PI * 2);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.6;
    ctx.shadowColor = "#facc15"; ctx.shadowBlur = 7; ctx.stroke();
    ctx.restore();

    // Leque exuberante de penas arco-íris (vermelho, ouro, esmeralda, turquesa)
    const rainbowCols = ["#dc2626", "#f59e0b", "#10b981", "#0284c7", "#10b981", "#f59e0b", "#dc2626"];
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI * 0.92 + (i * Math.PI * 0.84) / 6;
      ctx.save();
      ctx.translate(0, -8);
      ctx.rotate(a + Math.PI / 2);
      ctx.beginPath();
      ctx.ellipse(0, -30, 6.5, 17, 0, 0, Math.PI * 2);
      ctx.fillStyle = rainbowCols[i];
      ctx.fill(); inkStroke(ctx, 1.5);
      // Olho dourado na ponta da pena
      ctx.beginPath(); ctx.arc(0, -39, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = "#fef08a"; ctx.fill();
      ctx.restore();
    }

    // Pescoço serpentino gracioso esmeralda e ouro
    const neckPath = () => {
      ctx.beginPath();
      ctx.moveTo(-16, 46);
      ctx.bezierCurveTo(-24, 22, -16, 2, -10, -8);
      ctx.lineTo(10, -8);
      ctx.bezierCurveTo(16, 2, 24, 22, 16, 46);
      ctx.closePath();
    };
    neckPath();
    ctx.fillStyle = "#059669"; ctx.fill();
    ctx.save(); neckPath(); ctx.clip(); drawScalesPatch(ctx, -24, -8, 48, 56, "rgba(254, 240, 138, 0.38)"); ctx.restore();
    neckPath();
    inkStroke(ctx, 2.2);

    // Ventre dourado segmentado
    ctx.beginPath();
    ctx.moveTo(-8, 46); ctx.quadraticCurveTo(0, 14, -6, 4);
    ctx.lineTo(6, 4); ctx.quadraticCurveTo(0, 14, 8, 46); ctx.closePath();
    ctx.fillStyle = "#fde047"; ctx.fill();

    // Cabeça dracônica-serpentina serena e divina
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.lineTo(19, -14);
    ctx.lineTo(14, 8);
    ctx.lineTo(0, 18);
    ctx.lineTo(-14, 8);
    ctx.lineTo(-19, -14);
    ctx.closePath();
    const cg = ctx.createLinearGradient(-19, -30, 19, 18);
    cg.addColorStop(0, "#34d399");
    cg.addColorStop(0.55, "#059669");
    cg.addColorStop(1, "#065f46");
    ctx.fillStyle = cg; ctx.fill(); inkStroke(ctx, 2.2);

    // Crista nasal dourada + joia solar na testa
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(0, 10); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -22); ctx.lineTo(4.5, -16); ctx.lineTo(0, -10); ctx.lineTo(-4.5, -16); ctx.closePath();
    ctx.fillStyle = "#fef08a"; ctx.fill(); inkStroke(ctx, 1.2);

    // Olhos celestiais radiantes + faíscas
    drawGlowingEye(ctx, -8.5, -7, 4.6, 3.0, "#fef08a", true);
    drawGlowingEye(ctx, 8.5, -7, 4.6, 3.0, "#fef08a", true);
    drawSparkle(ctx, -28, -32, 3.4, "#fef08a");
    drawSparkle(ctx, 28, -32, 3.4, "#fef08a");
    ctx.restore();
  };

  cArt.registerArchetypes(ARCHETYPES, LABELS, {
    id: "creatures_pack_2_repteis_aves_dinos",
    label: "Pack 2 Criaturas: Répteis, Aves & Dinossauros (+20)",
    version: "7.4.0"
  });
})(window);
