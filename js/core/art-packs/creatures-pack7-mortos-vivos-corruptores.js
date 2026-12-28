/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 2, ENTREGA 2.8: PACK 7 DE CRIATURAS
   (MORTOS-VIVOS & CORRUPTORES / DEMÔNIOS / DIABOS — +20 ARQUÉTIPOS ANATÔMICOS)
   Arquivo: js/core/art-packs/creatures-pack7-mortos-vivos-corruptores.js
   Registro automático via: window.LIVRO_ALMA_CREATURE_ART.registerArchetypes(...)
   Arquétipos incluídos (20):
     [Parte 1/2] flameskull_demilich, crawling_claw_boneclaw, mummy_lord,
                 skeleton_warrior, zombie_ghoul, ghost_banshee,
                 wraith_specter_wight, revenant_bodak, hellhound_cerberus,
                 rakshasa_fiend
     [Parte 2/2] shadow_demon, balor_archdevil, balgura_hezrou, vrock_chasme,
                 marilith_glabrezu, succubus_erinyes, imp_quasit_lemure,
                 horned_ice_chain_devil, bone_barbed_devil, yugoloth_arcanaloth
   ============================================================================ */

(function (global) {
  "use strict";

  const cArt = global.LIVRO_ALMA_CREATURE_ART;
  if (!cArt || typeof cArt.registerArchetypes !== "function" || !cArt.HELPERS) return;

  const H = cArt.HELPERS;
  const {
    inkStroke, rrPath, drawGlowingEye, drawBackWings, drawPortraitCrown,
    drawFurTufts, drawScalesPatch, drawShoulders, drawHeadGrad,
    drawRadialHeadGrad, drawHornsPair, drawFangs, drawWhiskers,
    drawPointedEars, drawRoundEars, drawManeRing, drawCollarArmor,
    drawScarOverlay, drawSparkle, shadeHex
  } = H;

  const LABELS = {
    flameskull_demilich:    "Crânio Flamejante / Demilich",
    crawling_claw_boneclaw: "Garra Óssea / Mão Rastejante",
    mummy_lord:             "Múmia / Lorde Múmia",
    skeleton_warrior:       "Esqueleto Guerreiro",
    zombie_ghoul:           "Zumbi / Carniçal / Lívido",
    ghost_banshee:          "Fantasma / Banshee / Dama Branca",
    wraith_specter_wight:   "Espectro / Wraith / Sombra / Inumano",
    revenant_bodak:         "Revenã / Bodak",
    hellhound_cerberus:     "Cão Infernal / Cérbero / Mastim das Sombras",
    rakshasa_fiend:         "Rakshasa",
    shadow_demon:           "Demônio das Sombras / Babau",
    balor_archdevil:        "Balor / Arquidiabo / Diabo das Fossas",
    balgura_hezrou:         "Balgura / Hezrou / Goristro",
    vrock_chasme:           "Vrock / Chasme",
    marilith_glabrezu:      "Marilith / Glabrezu",
    succubus_erinyes:       "Súcubo / Íncubo / Erínia",
    imp_quasit_lemure:      "Diabrete / Quasit / Lêmure / Dretch",
    horned_ice_chain_devil: "Diabo dos Chifres / Gelo / Correntes",
    bone_barbed_devil:      "Diabo dos Ossos / Diabo Farpado",
    yugoloth_arcanaloth:    "Yugoloth / Arcanaloth / Ultroloth"
  };

  const ARCHETYPES = {};

  /* --------------------------------------------------------------------------
     1. CRÂNIO FLAMEJANTE / DEMILICH
        (CR >= 12 = Demilich com gemas de alma incrustadas;
         Caso contrário = Crânio Flamejante envolto em labaredas esmeralda/fogo)
     -------------------------------------------------------------------------- */
  ARCHETYPES.flameskull_demilich = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const isDemilich = tr.crNum >= 12 || tr.isLegendary;
    const flameOuter = tr.element === "fire" ? "#ea580c" : (isDemilich ? "#7e22ce" : "#16a34a");
    const flameInner = tr.element === "fire" ? "#fef08a" : (isDemilich ? "#e9d5ff" : "#bbf7d0");
    const boneHi = isDemilich ? "#e7dec8" : "#f1ede2";
    const boneMain = isDemilich ? "#b8ad96" : "#cfc6b4";
    const boneLo = "#5c5548";

    // Coroa de chamas arcanas / névoa de almas subindo atrás do crânio flutuante
    ctx.save();
    ctx.shadowColor = flameOuter;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(-28, 12);
    ctx.quadraticCurveTo(-44, -12, -32, -32);
    ctx.lineTo(-22, -24);
    ctx.quadraticCurveTo(-24, -48, -8, -54);
    ctx.lineTo(-2, -38);
    ctx.quadraticCurveTo(6, -58, 16, -46);
    ctx.lineTo(18, -28);
    ctx.quadraticCurveTo(38, -40, 34, -16);
    ctx.quadraticCurveTo(44, 0, 28, 16);
    ctx.quadraticCurveTo(0, 28, -28, 12);
    ctx.closePath();
    ctx.fillStyle = flameOuter;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Núcleo mais claro das labaredas
    ctx.beginPath();
    ctx.moveTo(-20, 6);
    ctx.quadraticCurveTo(-30, -14, -18, -32);
    ctx.lineTo(-8, -24);
    ctx.quadraticCurveTo(0, -46, 10, -34);
    ctx.lineTo(14, -20);
    ctx.quadraticCurveTo(28, -24, 22, 6);
    ctx.closePath();
    ctx.fillStyle = flameInner;
    ctx.globalAlpha = 0.78;
    ctx.fill();
    ctx.restore();

    // Crânio humanoide flutuante (sem corpo!)
    ctx.beginPath();
    ctx.arc(0, -8, 25, Math.PI * 0.84, Math.PI * 2.16);
    ctx.lineTo(20, 12);
    ctx.lineTo(15, 28);
    ctx.quadraticCurveTo(0, 34, -15, 28);
    ctx.lineTo(-20, 12);
    ctx.closePath();
    const bg = ctx.createRadialGradient(-7, -16, 4, 0, -2, 30);
    bg.addColorStop(0, boneHi); bg.addColorStop(0.55, boneMain); bg.addColorStop(1, boneLo);
    ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.3);

    // Rachaduras cranianas
    ctx.strokeStyle = "#261e18"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-12, -28); ctx.lineTo(-7, -19); ctx.lineTo(-10, -14); ctx.stroke();

    // Órbitas oculares (Gemas de Alma lapidadas no Demilich vs Fogo no Flameskull)
    [-10, 10].forEach((ex) => {
      ctx.beginPath(); ctx.ellipse(ex, -4, 6.8, 5.8, ex < 0 ? -0.12 : 0.12, 0, Math.PI * 2);
      ctx.fillStyle = "#120814"; ctx.fill(); inkStroke(ctx, 1.5);
      if (isDemilich) {
        // Gema de Alma púrpura-rubi facetada encaixada na órbita
        ctx.beginPath();
        ctx.moveTo(ex, -9); ctx.lineTo(ex + 4.8, -4); ctx.lineTo(ex, 1); ctx.lineTo(ex - 4.8, -4); ctx.closePath();
        ctx.fillStyle = "#e879f9"; ctx.shadowColor = "#c084fc"; ctx.shadowBlur = 7; ctx.fill(); ctx.shadowBlur = 0;
        inkStroke(ctx, 1.1);
      } else {
        ctx.save();
        ctx.shadowColor = flameOuter; ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(ex, -4, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = flameInner; ctx.fill();
        ctx.restore();
      }
    });

    // Fossa nasal
    ctx.fillStyle = "#120814";
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(3.4, 10); ctx.lineTo(-3.4, 10); ctx.closePath(); ctx.fill();

    // Arcada dentária (dentes substituídos por diamantes/rubis no Demilich!)
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-12, 19); ctx.quadraticCurveTo(0, 23, 12, 19); ctx.stroke();
    [-9, -4.5, 0, 4.5, 9].forEach((dx, idx) => {
      ctx.beginPath(); ctx.moveTo(dx, 15); ctx.lineTo(dx, 25); ctx.stroke();
      if (isDemilich && idx % 2 === 1) {
        ctx.beginPath(); ctx.arc(dx, 19.5, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "#38bdf8"; ctx.fill();
      }
    });

    if (isDemilich) {
      drawSparkle(ctx, -26, -26, 3.6, "#e9d5ff");
      drawSparkle(ctx, 26, -22, 3.2, "#7dd3fc");
    }
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. GARRA ÓSSEA (BONECLAW) / MÃO RASTEJANTE (CRAWLING CLAW)
        (CR < 2 = Mão Rastejante decepada andando sobre os dedos;
         CR >= 2 = Boneclaw esquelético-sombrio com garras longas afiadas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.crawling_claw_boneclaw = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isClaw = tr.crNum < 2;

    if (isClaw) {
      // MÃO RASTEJANTE — Mão decepada necrótica erguida em ataque com unhas longas!
      const deadMain = "#8c9684";
      const deadHi = "#b8c2ae";
      const deadLo = "#454d40";

      // Pulso decepado na base mostrando o osso do rádio/ulna
      ctx.beginPath();
      ctx.ellipse(-6, 30, 14, 7, 0.2, 0, Math.PI * 2);
      ctx.fillStyle = "#6b1d24"; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.fillStyle = "#ede3cc";
      ctx.beginPath(); ctx.arc(-9, 30, 3.8, 0, Math.PI * 2); ctx.arc(-2, 31, 3.4, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.2);

      // Palma cadavérica arqueada
      ctx.beginPath();
      ctx.moveTo(-18, 26);
      ctx.quadraticCurveTo(-24, 4, -14, -8);
      ctx.lineTo(14, -8);
      ctx.quadraticCurveTo(22, 6, 12, 26);
      ctx.closePath();
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, 8, 22, { skinLight: deadHi, skin: deadMain, skinDark: deadLo });
      ctx.fill(); inkStroke(ctx, 2.2);

      // 5 Dedos retorcidos em garra com unhas negras afiadas!
      [
        [-18, 6, -34, -8, -28, -22],    // polegar
        [-13, -6, -24, -26, -12, -40],  // indicador
        [-3,  -8, -4,  -30, 6,   -44],  // médio
        [7,   -7, 16,  -26, 22,  -38],  // anelar
        [14,  -2, 28,  -16, 34,  -26]   // mindinho
      ].forEach(([x0, y0, cx, cy, x1, y1]) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 8.4; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = deadMain; ctx.lineWidth = 5.0; ctx.stroke();
        // Unha negra pontuda
        ctx.beginPath();
        ctx.moveTo(x1 - 2, y1); ctx.lineTo(x1 + (x1 > 0 ? 5 : -3), y1 - 8); ctx.lineTo(x1 + 2.5, y1 + 1); ctx.closePath();
        ctx.fillStyle = "#1c1917"; ctx.fill(); inkStroke(ctx, 1.1);
      });

      // Aura necromântica roxa sutil na base
      drawSparkle(ctx, -28, 16, 3.0, "#c084fc");
      drawSparkle(ctx, 28, 12, 2.8, "#c084fc");
      ctx.restore();
      return;
    }

    // GARRA ÓSSEA (BONECLAW) — Morto-vivo alto de sombras com 2 garras ósseas colossais!
    const boneMain = "#d4ccb8";
    const boneLo = "#6e685c";
    const shadowCol = "#1c1526";

    // Ombros esfarrapados de sombras + garras ósseas longas cruzando a frente do retrato
    drawShoulders(ctx, shadowCol, 42, 8);

    [-1, 1].forEach((dir) => {
      // 3 garras ósseas enormes em leque saindo de cada lado
      for (let g = 0; g < 3; g++) {
        ctx.beginPath();
        ctx.moveTo(dir * (26 + g * 5), 42);
        ctx.quadraticCurveTo(dir * (36 + g * 6), 6, dir * (22 + g * 9), -24 + g * 10);
        ctx.strokeStyle = "#120a14"; ctx.lineWidth = 5.4; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = boneMain; ctx.lineWidth = 2.6; ctx.stroke();
      }
    });

    // Crânio alongado e cruel envolto em sombra
    ctx.beginPath();
    ctx.moveTo(0, -34); ctx.quadraticCurveTo(18, -30, 17, -8);
    ctx.lineTo(12, 16); ctx.quadraticCurveTo(0, 24, -12, 16);
    ctx.lineTo(-17, -8); ctx.quadraticCurveTo(-18, -30, 0, -34); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -18, -34, 18, 22, { skinLight: "#f1ede2", skin: boneMain, skinDark: boneLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Olhos arcanos púrpuras-vermelhos ardentes + sorriso esquelético
    drawGlowingEye(ctx, -7.5, -10, 4.4, 3.0, "#c084fc", false);
    drawGlowingEye(ctx, 7.5, -10, 4.4, 3.0, "#c084fc", false);
    ctx.strokeStyle = "#120a14"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-9, 10); ctx.lineTo(9, 10); ctx.stroke();
    [-6, -2, 2, 6].forEach((dx) => { ctx.beginPath(); ctx.moveTo(dx, 7); ctx.lineTo(dx, 14); ctx.stroke(); });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. MÚMIA / LORDE MÚMIA
        (Faixas de linho ressecado, toucado faraônico dourado & olhos em brasa)
     -------------------------------------------------------------------------- */
  ARCHETYPES.mummy_lord = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isLord = tr.crNum >= 8 || tr.isCrowned || tr.isLegendary;
    const wrapHi = "#ede3cc";
    const wrapMain = "#c9b892";
    const wrapLo = "#7c6b48";
    const gold = "#eab308";
    const eyeCol = tr.aura ? tr.eye : (isLord ? "#ef4444" : "#facc15");

    // Toucado faraônico Nemes rasgado (se Lorde Múmia)
    if (isLord) {
      ctx.beginPath();
      ctx.moveTo(-36, 38); ctx.bezierCurveTo(-42, -6, -32, -38, 0, -40);
      ctx.bezierCurveTo(32, -38, 42, -6, 36, 38); ctx.closePath();
      ctx.fillStyle = "#1e3a8a"; ctx.fill(); inkStroke(ctx, 2.2);
      ctx.strokeStyle = gold; ctx.lineWidth = 2.8;
      [-24, -12, 0, 12, 24].forEach((y) => { ctx.beginPath(); ctx.moveTo(-34, y); ctx.lineTo(34, y); ctx.stroke(); });
    }

    // Ombros enfaixados + colar dourado com escaravelho
    drawShoulders(ctx, wrapMain, 38, 12);
    ctx.strokeStyle = wrapLo; ctx.lineWidth = 1.6;
    [20, 28, 36, 44].forEach((y) => {
      ctx.beginPath(); ctx.moveTo(-34, y); ctx.quadraticCurveTo(0, y + 6, 34, y - 3); ctx.stroke();
    });

    if (isLord) {
      // Escaravelho real dourado no peito
      ctx.beginPath(); ctx.ellipse(0, 26, 7.5, 9.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 1.6);
      ctx.beginPath(); ctx.arc(0, 26, 3.2, 0, Math.PI * 2); ctx.fillStyle = "#0ea5e9"; ctx.fill();
    }

    // Cabeça totalmente envolta em ataduras antigas (com ponta solta esvoaçando!)
    ctx.beginPath();
    ctx.moveTo(16, -2); ctx.quadraticCurveTo(36, 4, 42, -10); ctx.lineTo(38, -2); ctx.quadraticCurveTo(30, 12, 16, 6);
    ctx.closePath();
    ctx.fillStyle = wrapMain; ctx.fill(); inkStroke(ctx, 1.6);

    const headPath = () => {
      ctx.beginPath();
      ctx.ellipse(0, -8, 19, 24, 0, 0, Math.PI * 2);
    };
    headPath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -8, 24, { skinLight: wrapHi, skin: wrapMain, skinDark: wrapLo });
    ctx.fill();

    // Faixas diagonais cruzadas sobre o rosto
    ctx.save();
    headPath();
    ctx.clip();
    ctx.strokeStyle = "#4a3b22"; ctx.lineWidth = 1.7;
    [-26, -18, -10, -2, 6, 14].forEach((y, idx) => {
      ctx.beginPath();
      ctx.moveTo(-22, y + (idx % 2 === 0 ? -3 : 3));
      ctx.lineTo(22, y + (idx % 2 === 0 ? 3 : -3));
      ctx.stroke();
    });
    // Fenda sombria onde os olhos brilham entre as faixas
    ctx.fillStyle = "#160d0a";
    ctx.fillRect(-16, -13, 32, 9);
    ctx.restore();

    headPath();
    inkStroke(ctx, 2.3);

    // Olhos ardendo em fogo necrótico através das ataduras!
    drawGlowingEye(ctx, -7.8, -8.5, 4.2, 2.8, eyeCol, false);
    drawGlowingEye(ctx, 7.8, -8.5, 4.2, 2.8, eyeCol, false);

    if (isLord) {
      drawPortraitCrown(ctx, -34, gold);
      drawSparkle(ctx, -28, -22, 3.2, "#fef08a");
    }
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. ESQUELETO GUERREIRO
        (Crânio limpo, elmo enferrujado amassado, clavículas/costelas & espada)
     -------------------------------------------------------------------------- */
  ARCHETYPES.skeleton_warrior = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const boneHi = "#f3eee2";
    const boneMain = "#d4ccb8";
    const boneLo = "#7c7567";
    const rustCol = "#5c4a3e";

    // Espada enferrujada despontando atrás do ombro direito
    ctx.save();
    ctx.translate(26, -6);
    ctx.rotate(0.42);
    ctx.fillStyle = "#78716c"; ctx.fillRect(-3, -34, 6, 44);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6; ctx.strokeRect(-3, -34, 6, 44);
    ctx.fillStyle = "#5c4a3e"; ctx.fillRect(-10, 6, 20, 4); ctx.strokeRect(-10, 6, 20, 4);
    ctx.restore();

    // Caixa torácica / clavículas e ombreiras enferrujadas
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 7.4; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-26, 22); ctx.quadraticCurveTo(0, 14, 26, 22); // clavícula
    ctx.moveTo(-18, 32); ctx.quadraticCurveTo(0, 26, 18, 32); // costela 1
    ctx.moveTo(-16, 40); ctx.quadraticCurveTo(0, 35, 16, 40); // costela 2
    ctx.stroke();
    ctx.strokeStyle = boneMain; ctx.lineWidth = 4.2; ctx.stroke();

    // Coluna vertebral central
    ctx.fillStyle = boneLo;
    ctx.fillRect(-3.5, 10, 7, 36);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.5;
    ctx.strokeRect(-3.5, 10, 7, 36);

    // Ombreira enferrujada quebrada no ombro esquerdo
    ctx.beginPath(); ctx.ellipse(-28, 26, 12, 14, 0.3, 0, Math.PI * 2);
    ctx.fillStyle = rustCol; ctx.fill(); inkStroke(ctx, 2.0);

    // Crânio esquelético clássico bem definido
    ctx.beginPath();
    ctx.arc(0, -12, 21, Math.PI * 0.85, Math.PI * 2.15);
    ctx.lineTo(16, 8); ctx.lineTo(12, 22); ctx.lineTo(-12, 22); ctx.lineTo(-16, 8); ctx.closePath();
    const sg = ctx.createRadialGradient(-5, -18, 4, 0, -6, 26);
    sg.addColorStop(0, boneHi); sg.addColorStop(0.58, boneMain); sg.addColorStop(1, boneLo);
    ctx.fillStyle = sg; ctx.fill(); inkStroke(ctx, 2.2);

    // Elmo medieval enferrujado e rachado no topo do crânio (variante par ou armored)
    if (tr.isArmored || tr.variant % 2 === 0) {
      ctx.beginPath();
      ctx.arc(0, -14, 22.5, Math.PI * 1.02, Math.PI * 1.98);
      ctx.lineTo(22.5, -10); ctx.lineTo(0, -15); ctx.lineTo(-22.5, -10); ctx.closePath();
      ctx.fillStyle = rustCol; ctx.fill(); inkStroke(ctx, 2.1);
      // Fenda de golpe de machado no elmo
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(8, -32); ctx.lineTo(4, -20); ctx.stroke();
    }

    // Órbitas vazias com pontinho de luz necrótica
    [-8.5, 8.5].forEach((ex) => {
      ctx.beginPath(); ctx.ellipse(ex, -6, 5.8, 5.0, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#120c10"; ctx.fill(); inkStroke(ctx, 1.4);
      ctx.beginPath(); ctx.arc(ex, -6, 2.0, 0, Math.PI * 2);
      ctx.fillStyle = tr.aura ? tr.eye : "#34d399"; ctx.fill();
    });

    // Fossa nasal + dentes
    ctx.fillStyle = "#120c10";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(2.8, 7); ctx.lineTo(-2.8, 7); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-10, 15); ctx.lineTo(10, 15); ctx.stroke();
    [-7, -3.5, 0, 3.5, 7].forEach((dx) => { ctx.beginPath(); ctx.moveTo(dx, 12); ctx.lineTo(dx, 20); ctx.stroke(); });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. ZUMBI / CARNIÇAL (GHOUL) / LÍVIDO (GHAST)
        (Pele putrefata cinza-esverdeada, feridas, língua comprida & olhos turvos)
     -------------------------------------------------------------------------- */
  ARCHETYPES.zombie_ghoul = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isGhoul = tr.crNum >= 1 || tr.variant % 2 === 1;
    const rotMain = isGhoul ? "#7a8574" : "#6c7a5c";
    const rotHi = shadeHex(rotMain, 0.28);
    const rotLo = shadeHex(rotMain, -0.42);

    // Roupas apodrecidas rasgadas nos ombros
    drawShoulders(ctx, "#3b322b", 38, 12);
    // Osso da clavícula rasgando a pele no ombro direito
    ctx.fillStyle = "#e7dec8";
    ctx.beginPath(); ctx.ellipse(16, 20, 9, 3.2, -0.25, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.3);

    // Orelhas pontudas/rasgadas
    drawPointedEars(ctx, 17, -8, isGhoul ? 30 : 23, isGhoul ? -18 : -10, rotMain, rotLo);

    // Cabeça cadavérica encovada e assimétrica
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.quadraticCurveTo(20, -28, 19, -6);
    ctx.lineTo(15, 16);
    ctx.quadraticCurveTo(0, 26, -15, 16);
    ctx.lineTo(-19, -6);
    ctx.quadraticCurveTo(-20, -28, 0, -30);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 24, { skinLight: rotHi, skin: rotMain, skinDark: rotLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Cabelo ralo em tufos mortos
    ctx.strokeStyle = "#26211c"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    [[-14, -22, -22, -32], [-6, -28, -10, -38], [6, -28, 12, -37], [15, -22, 23, -28]].forEach(([x0, y0, x1, y1]) => {
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    });

    // Ferida / bochecha rasgada revelando os dentes laterais!
    ctx.fillStyle = "#5c1420";
    ctx.beginPath(); ctx.ellipse(11, 8, 5.5, 4.2, 0.2, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.2);
    ctx.fillStyle = "#e7dec8";
    ctx.fillRect(8.5, 6.5, 2.2, 3.2); ctx.fillRect(11.5, 6.5, 2.2, 3.2);

    // Olhos fundos com olheiras escuras (turvos no Zumbi; famintos rubros no Carniçal)
    [-8.5, 8.5].forEach((ex, i) => {
      ctx.beginPath(); ctx.ellipse(ex, -8, 6.2, 4.6, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#2d2430"; ctx.fill();
      const col = isGhoul ? "#ef4444" : (i === 0 ? "#d9f99d" : "#cbd5e1");
      drawGlowingEye(ctx, ex, -8, 3.8, 3.0, tr.aura ? tr.eye : col, false);
    });

    // Nariz corroído
    ctx.fillStyle = "#261614";
    ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(3, 4); ctx.lineTo(-3, 4); ctx.closePath(); ctx.fill();

    // Bocarra aberta babando + língua comprida de Carniçal!
    ctx.beginPath(); ctx.ellipse(0, 13, 11, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.8);
    drawFangs(ctx, 8, 6.5, 5.5, false);

    if (isGhoul) {
      ctx.beginPath();
      ctx.moveTo(-3, 14); ctx.quadraticCurveTo(4, 24, 2, 34); ctx.quadraticCurveTo(-5, 28, -6, 15); ctx.closePath();
      ctx.fillStyle = "#be185d"; ctx.fill(); inkStroke(ctx, 1.5);
    }
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. FANTASMA / BANSHEE / DAMA BRANCA / POLTERGEIST
        (Silhueta etérea ciano-prata translúcida, cabelos flutuantes & grito)
     -------------------------------------------------------------------------- */
  ARCHETYPES.ghost_banshee = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const ectoHi = "#ecfeff";
    const ectoMain = tr.aura ? tr.aura.hi : "#67e8f9";
    const ectoLo = tr.aura ? tr.aura.main : "#0284c7";

    ctx.save();
    ctx.globalAlpha = 0.84;
    ctx.shadowColor = ectoMain;
    ctx.shadowBlur = 12;

    // Cabeleira espectral longa flutuando em ondas sem gravidade!
    ctx.beginPath();
    ctx.moveTo(-34, 42);
    ctx.bezierCurveTo(-48, 12, -40, -34, 0, -44);
    ctx.bezierCurveTo(40, -34, 48, 12, 34, 42);
    ctx.quadraticCurveTo(18, 28, 10, 44);
    ctx.quadraticCurveTo(0, 30, -10, 44);
    ctx.quadraticCurveTo(-18, 28, -34, 42);
    ctx.closePath();
    const hg = ctx.createRadialGradient(0, -10, 6, 0, 0, 48);
    hg.addColorStop(0, ectoHi); hg.addColorStop(0.55, ectoMain); hg.addColorStop(1, "rgba(2, 132, 199, 0.25)");
    ctx.fillStyle = hg; ctx.fill();
    ctx.strokeStyle = ectoHi; ctx.lineWidth = 1.6; ctx.stroke();

    // Rosto espectral pálido e melancólico/aterrorizante
    ctx.beginPath();
    ctx.ellipse(0, -8, 17, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = ectoHi; ctx.fill();
    ctx.strokeStyle = ectoLo; ctx.lineWidth = 1.8; ctx.stroke();

    // Órbitas fundas escuras vertendo lágrimas de névoa etérea
    [-7.5, 7.5].forEach((ex) => {
      ctx.beginPath(); ctx.ellipse(ex, -10, 4.8, 5.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#082f49"; ctx.fill();
      ctx.beginPath(); ctx.arc(ex, -10, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.fill();
    });

    // Boca escancarada em Lamento da Banshee com anéis de ondas sonoras!
    ctx.beginPath(); ctx.ellipse(0, 6, 6.5, 9.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#082f49"; ctx.fill();
    ctx.strokeStyle = ectoMain; ctx.lineWidth = 1.6; ctx.stroke();

    ctx.strokeStyle = "rgba(236, 254, 255, 0.55)"; ctx.lineWidth = 1.5;
    [16, 24].forEach((r) => {
      ctx.beginPath(); ctx.arc(0, 6, r, -0.4, Math.PI + 0.4); ctx.stroke();
    });

    ctx.restore();
    drawSparkle(ctx, -30, -28, 3.4, ectoHi);
    drawSparkle(ctx, 32, -16, 2.8, ectoMain);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. ESPECTRO / WRAITH / SOMBRA / INUMANO (WIGHT)
        (isArmored = Inumano/Wight blindado de rosto seco;
         Sem armadura = Wraith/Espectro encapuzado sem rosto com olhos ardentes)
     -------------------------------------------------------------------------- */
  ARCHETYPES.wraith_specter_wight = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const soulCol = tr.aura ? tr.aura.main : "#34d399";
    const soulHi = tr.aura ? tr.aura.hi : "#a7f3d0";

    if (tr.isArmored) {
      // INUMANO (WIGHT) — Guerreiro morto-vivo em armadura antiga oxidada + rosto ressecado
      drawCollarArmor(ctx, 10, "#334155", "#64748b");

      // Cabelos grisalhos secos sob coroa/elmo quebrado
      ctx.beginPath(); ctx.ellipse(0, -10, 22, 23, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#475569"; ctx.fill(); inkStroke(ctx, 1.9);

      // Face mumificada cinza-azulada com maçãs afundadas
      ctx.beginPath();
      ctx.moveTo(0, -30); ctx.quadraticCurveTo(18, -26, 17, -6);
      ctx.lineTo(12, 16); ctx.quadraticCurveTo(0, 22, -12, 16);
      ctx.lineTo(-17, -6); ctx.quadraticCurveTo(-18, -26, 0, -30); ctx.closePath();
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 22, { skinLight: "#cbd5e1", skin: "#8492a6", skinDark: "#334155" });
      ctx.fill(); inkStroke(ctx, 2.2);

      // Olhos gélidos incandescentes + expressão severa de comandante morto
      drawGlowingEye(ctx, -7.5, -8, 4.4, 2.8, soulHi, false);
      drawGlowingEye(ctx, 7.5, -8, 4.4, 2.8, soulHi, false);
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.moveTo(-8, 8); ctx.lineTo(8, 8); ctx.stroke();
      ctx.restore();
      return;
    }

    // WRAITH / ESPECTRO / SOMBRA — Manto rasgado flutuando sobre o vazio absoluto!
    ctx.save();
    ctx.shadowColor = soulCol; ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(-40, 46);
    ctx.bezierCurveTo(-44, 6, -30, -36, 0, -46);
    ctx.bezierCurveTo(30, -36, 44, 6, 40, 46);
    ctx.lineTo(26, 36); ctx.lineTo(14, 48); ctx.lineTo(0, 38);
    ctx.lineTo(-14, 48); ctx.lineTo(-26, 36);
    ctx.closePath();
    const wg = ctx.createLinearGradient(0, -46, 0, 48);
    wg.addColorStop(0, "#1e1b2e"); wg.addColorStop(0.65, "#0d0b14"); wg.addColorStop(1, "rgba(13, 11, 20, 0.35)");
    ctx.fillStyle = wg; ctx.fill();
    ctx.shadowBlur = 0;
    inkStroke(ctx, 2.2);
    ctx.restore();

    // Fenda profunda do capuz revelando apenas o vazio negro
    ctx.beginPath();
    ctx.ellipse(0, -8, 19, 25, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#040308"; ctx.fill();
    ctx.strokeStyle = soulCol; ctx.lineWidth = 1.6; ctx.stroke();

    // Dois olhos estreitos brilhando com chamas espectrais no vazio!
    [-7.5, 7.5].forEach((ex) => {
      ctx.save();
      ctx.shadowColor = soulCol; ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(ex - 5, -9); ctx.quadraticCurveTo(ex, -13, ex + 5, -9);
      ctx.quadraticCurveTo(ex, -5, ex - 5, -9); ctx.closePath();
      ctx.fillStyle = soulHi; ctx.fill();
      ctx.restore();
    });

    // Fios de névoa necrótica escapando da base do capuz
    ctx.strokeStyle = soulCol; ctx.lineWidth = 2.0; ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(-26, 26); ctx.quadraticCurveTo(-38, 8, -32, -14);
    ctx.moveTo(26, 26); ctx.quadraticCurveTo(38, 8, 32, -14);
    ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. REVENÃ (REVENANT) / BODAK
        (Par = Revenã vingativo com cicatrizes e olhos rubros;
         Ímpar = Bodak sem pelos, pele cinza-abissal e olhos ocos de morte)
     -------------------------------------------------------------------------- */
  ARCHETYPES.revenant_bodak = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isBodak = tr.variant % 2 === 1;

    if (isBodak) {
      // BODAK — Criatura do Abismo sem pelos, pele cinza-azulada & olhar mortal vazio!
      const skinMain = "#6e7b8b";
      const skinHi = "#a3b1c2";
      const skinLo = "#2c3540";

      drawShoulders(ctx, skinLo, 36, 12);

      // Crânio liso, cadavérico e perturbadoramente sem nariz/cabelos
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.bezierCurveTo(22, -32, 22, -8, 16, 12);
      ctx.quadraticCurveTo(8, 26, 0, 28);
      ctx.quadraticCurveTo(-8, 26, -16, 12);
      ctx.bezierCurveTo(-22, -8, -22, -32, 0, -34);
      ctx.closePath();
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 26, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Olhos enormes totalmente vazios irradiando anéis de energia necrótica!
      [-8.5, 8.5].forEach((ex) => {
        ctx.save();
        ctx.shadowColor = "#a855f7"; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.ellipse(ex, -8, 6.2, 7.6, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#09040e"; ctx.fill();
        ctx.strokeStyle = "#e9d5ff"; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();
      });

      // Boca verticalmente esticada em grito silencioso de morte
      ctx.beginPath(); ctx.ellipse(0, 12, 6.5, 9.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#09040e"; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.restore();
      return;
    }

    // REVENÃ (REVENANT) — Guerreiro morto-vivo movido por vingança pura!
    const deadMain = "#8b948c";
    const deadHi = "#bfc7c0";
    const deadLo = "#3f4640";

    drawCollarArmor(ctx, 12, "#2f323a", "#7f1d1d");

    // Cabelo desalinhado escuro
    ctx.beginPath(); ctx.ellipse(0, -10, 22, 23, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#1c1917"; ctx.fill(); inkStroke(ctx, 1.9);

    // Rosto pálido-cinza marcado por feridas de sua morte
    ctx.beginPath();
    rrPath(ctx, -17, -28, 34, 44, 10);
    ctx.fillStyle = drawHeadGrad(ctx, -17, -28, 17, 16, { skinLight: deadHi, skin: deadMain, skinDark: deadLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Ferida profunda de espada atravessando a testa e o rosto
    ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-12, -24); ctx.lineTo(10, 10); ctx.stroke();

    // Olhos rubros ardendo com juramento de vingança implacável!
    drawGlowingEye(ctx, -7.8, -8, 4.4, 2.8, "#ef4444", false);
    drawGlowingEye(ctx, 7.8, -8, 4.4, 2.8, "#ef4444", false);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-15, -14); ctx.lineTo(-4, -10); ctx.moveTo(15, -14); ctx.lineTo(4, -10); ctx.stroke();

    ctx.strokeStyle = "#261414"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-7, 8); ctx.lineTo(7, 8); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. CÃO INFERNAL / CÉRBERO / MASTIM DAS SOMBRAS
        (Pelagem de carvão e fendas de lava, coleira cravejada & 3 cabeças se Cérbero)
     -------------------------------------------------------------------------- */
  ARCHETYPES.hellhound_cerberus = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isShadow = tr.element === "necrotic";
    const coatMain = isShadow ? "#1e1b2e" : "#2b1c1c";
    const coatHi = isShadow ? "#4c1d95" : "#7c2d12";
    const coatLo = "#0d090a";
    const fireMain = isShadow ? "#a855f7" : "#ea580c";
    const fireHi = isShadow ? "#e9d5ff" : "#fef08a";

    const drawHoundHead = (ox, oy, sc, rot) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      ctx.scale(sc, sc);

      // Orelhas pontudas infernais
      drawPointedEars(ctx, 10, -18, 24, -44, coatMain, fireMain);

      // Crânio lupino-infernal
      ctx.beginPath();
      ctx.moveTo(0, -28); ctx.lineTo(21, -12); ctx.lineTo(18, 8);
      ctx.lineTo(10, 26); ctx.lineTo(0, 30); ctx.lineTo(-10, 26);
      ctx.lineTo(-18, 8); ctx.lineTo(-21, -12); ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -21, -28, 21, 30, { skinLight: coatHi, skin: coatMain, skinDark: coatLo });
      ctx.fill(); inkStroke(ctx, 2.2);

      // Fendas incandescentes de lava na testa e focinho
      ctx.strokeStyle = fireMain; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, -10); ctx.moveTo(-12, 4); ctx.lineTo(-5, 8); ctx.moveTo(12, 4); ctx.lineTo(5, 8); ctx.stroke();

      // Boca ardendo em fogo infernal + presas afiadas
      ctx.beginPath(); ctx.ellipse(0, 19, 10, 6.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = fireMain; ctx.fill(); inkStroke(ctx, 1.7);
      drawFangs(ctx, 14, 6.5, 7.5, false);

      ctx.beginPath(); ctx.moveTo(-5.5, 8); ctx.lineTo(5.5, 8); ctx.lineTo(0, 14); ctx.closePath();
      ctx.fillStyle = "#12090a"; ctx.fill();

      drawGlowingEye(ctx, -9.5, -7, 4.6, 3.0, fireHi, true);
      drawGlowingEye(ctx, 9.5, -7, 4.6, 3.0, fireHi, true);
      ctx.restore();
    };

    // Ombros envoltos em brasas/sombras + coleira de ferro cravejada
    drawFurTufts(ctx, 0, 22, 40, 16, fireMain);
    drawShoulders(ctx, coatLo, 42, 8);

    // Coleira de ferro com espinhos no pescoço
    ctx.strokeStyle = "#3f3f46"; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.moveTo(-22, 22); ctx.quadraticCurveTo(0, 32, 22, 22); ctx.stroke();
    ctx.fillStyle = "#cbd5e1";
    [-14, 0, 14].forEach((sx) => {
      ctx.beginPath(); ctx.moveTo(sx - 3, 25); ctx.lineTo(sx, 34); ctx.lineTo(sx + 3, 25); ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.1);
    });

    if (tr.isMultiHead) {
      drawHoundHead(-26, 2, 0.65, -0.3);
      drawHoundHead(26, 2, 0.65, 0.3);
      drawHoundHead(0, -8, 0.85, 0);
    } else {
      drawHoundHead(0, -2, 1.0, 0);
    }
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. RAKSHASA
         (Tigre demoníaco aristocrático, turbante de seda com rubi & olhar hipnótico)
     -------------------------------------------------------------------------- */
  ARCHETYPES.rakshasa_fiend = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const tigerMain = "#d96b1c";
    const tigerHi = "#f59e0b";
    const tigerLo = "#7c2d12";
    const silkMain = "#7f1d1d";
    const gold = "#eab308";

    // Traje real de seda escarlate bordado a ouro com gola alta
    drawCollarArmor(ctx, 12, silkMain, gold);
    ctx.beginPath(); ctx.arc(0, 26, 6.2, 0, Math.PI * 2);
    ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 1.5);
    ctx.beginPath(); ctx.arc(0, 26, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = "#10b981"; ctx.fill();

    // Orelhas felinas despontando nas laterais do turbante
    drawRoundEars(ctx, 21, -18, 7.5, "#1a1412", "#f5f0e6");

    // Rosto aristocrático e cruel de tigre humanoide
    ctx.beginPath();
    ctx.moveTo(0, -28); ctx.quadraticCurveTo(22, -24, 22, -2);
    ctx.lineTo(14, 20); ctx.quadraticCurveTo(0, 26, -14, 20);
    ctx.lineTo(-22, -2); ctx.quadraticCurveTo(-22, -24, 0, -28); ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -2, 24, { skinLight: tigerHi, skin: tigerMain, skinDark: tigerLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Listras negras elegantes nas bochechas
    ctx.fillStyle = "#161110";
    [-1, 1].forEach((dir) => {
      ctx.beginPath(); ctx.moveTo(dir * 21, -4); ctx.lineTo(dir * 12, -1); ctx.lineTo(dir * 20, 3); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(dir * 19, 6); ctx.lineTo(dir * 11, 8); ctx.lineTo(dir * 17, 13); ctx.closePath(); ctx.fill();
    });

    // Turbante real volumoso de seda e ouro com pluma e rubi central!
    ctx.beginPath();
    ctx.moveTo(-24, -14);
    ctx.bezierCurveTo(-28, -40, -10, -48, 0, -44);
    ctx.bezierCurveTo(10, -48, 28, -40, 24, -14);
    ctx.quadraticCurveTo(0, -20, -24, -14);
    ctx.closePath();
    ctx.fillStyle = silkMain; ctx.fill(); inkStroke(ctx, 2.2);

    // Dobras do turbante + broche de ouro com rubi e pena branca
    ctx.strokeStyle = gold; ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-21, -24); ctx.quadraticCurveTo(0, -34, 21, -24);
    ctx.moveTo(-16, -34); ctx.quadraticCurveTo(0, -26, 16, -34);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -44); ctx.quadraticCurveTo(12, -58, 18, -48); ctx.quadraticCurveTo(8, -42, 0, -34); ctx.closePath();
    ctx.fillStyle = "#f8fafc"; ctx.fill(); inkStroke(ctx, 1.5);

    ctx.beginPath(); ctx.arc(0, -30, 6.2, 0, Math.PI * 2);
    ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 1.5);
    ctx.beginPath(); ctx.arc(0, -30, 3.4, 0, Math.PI * 2);
    ctx.fillStyle = "#dc2626"; ctx.fill();

    // Focinho branco + bigodes + sorriso felino ardiloso
    ctx.beginPath(); ctx.ellipse(0, 12, 11, 8.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#f5f0e6"; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-5.5, 4); ctx.lineTo(5.5, 4); ctx.lineTo(0, 10); ctx.closePath();
    ctx.fillStyle = "#261614"; ctx.fill();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(-8, 14); ctx.quadraticCurveTo(0, 19, 8, 14); ctx.stroke();
    drawFangs(ctx, 15, 5, 4.5, false);
    drawWhiskers(ctx, 11, 11, 17, "rgba(250, 245, 235, 0.8)");

    // Olhos dourados hipnóticos de mestre das ilusões
    drawGlowingEye(ctx, -9.5, -7, 4.8, 3.0, tr.aura ? tr.eye : "#fde047", true);
    drawGlowingEye(ctx, 9.5, -7, 4.8, 3.0, tr.aura ? tr.eye : "#fde047", true);
    ctx.restore();
  };

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     11. DEMÔNIO DAS SOMBRAS / BABAU
         (Par = Demônio das Sombras de fumaça abissal; Ímpar = Babau viscoso)
     -------------------------------------------------------------------------- */
  ARCHETYPES.shadow_demon = function (ctx, tr) {
    const isBabau = tr.variant % 2 === 1;
    if (!isBabau) {
      drawBackWings(ctx, "rgba(18, 12, 28, 0.85)", false);
    }
    ctx.save();
    ctx.translate(64, 70);

    if (isBabau) {
      // BABAU — Demônio esguio de pele negra viscosa com chifre único longo atrás do crânio!
      const slimeCol = "#1e1b24";
      const slimeHi = "#4c445c";

      // Chifre curvo único saindo da nuca para cima
      ctx.beginPath();
      ctx.moveTo(-6, -24); ctx.quadraticCurveTo(6, -50, 26, -52);
      ctx.quadraticCurveTo(10, -36, 8, -20); ctx.closePath();
      ctx.fillStyle = "#2b2430"; ctx.fill(); inkStroke(ctx, 2.0);

      drawShoulders(ctx, "#14111a", 36, 10);

      // Crânio ossudo esguio coberto por muco ácido brilhante
      ctx.beginPath();
      ctx.moveTo(0, -30); ctx.quadraticCurveTo(18, -26, 17, -4);
      ctx.lineTo(13, 18); ctx.quadraticCurveTo(0, 26, -13, 18);
      ctx.lineTo(-17, -4); ctx.quadraticCurveTo(-18, -26, 0, -30); ctx.closePath();
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 22, { skinLight: slimeHi, skin: slimeCol, skinDark: "#09070d" });
      ctx.fill(); inkStroke(ctx, 2.2);

      // Brilho viscoso e gotas ácidas escorrendo
      ctx.strokeStyle = "rgba(163, 230, 53, 0.55)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-10, -18); ctx.lineTo(-12, -2); ctx.moveTo(11, 2); ctx.lineTo(12, 16); ctx.stroke();

      // Olhos rubros estreitos + sorriso de agulhas
      drawGlowingEye(ctx, -7.5, -8, 4.4, 2.6, "#ef4444", true);
      drawGlowingEye(ctx, 7.5, -8, 4.4, 2.6, "#ef4444", true);
      ctx.beginPath(); ctx.moveTo(-11, 12); ctx.quadraticCurveTo(0, 22, 11, 12);
      ctx.quadraticCurveTo(0, 14, -11, 12); ctx.closePath();
      ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.6);
      drawFangs(ctx, 12, 6, 5.5, false);
      ctx.restore();
      return;
    }

    // DEMÔNIO DAS SOMBRAS — Entidade de fumaça negra pura, garras etéreas & olhos rubros!
    ctx.save();
    ctx.shadowColor = "#7e22ce"; ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(-36, 44);
    ctx.bezierCurveTo(-44, 10, -32, -26, -16, -34);
    ctx.lineTo(-26, -48); ctx.lineTo(-6, -34); // chifre de fumaça esquerdo
    ctx.lineTo(6, -34);
    ctx.lineTo(26, -48); ctx.lineTo(16, -34);  // chifre de fumaça direito
    ctx.bezierCurveTo(32, -26, 44, 10, 36, 44);
    ctx.quadraticCurveTo(18, 32, 0, 44);
    ctx.quadraticCurveTo(-18, 32, -36, 44);
    ctx.closePath();
    const sg = ctx.createRadialGradient(0, -6, 4, 0, 0, 46);
    sg.addColorStop(0, "#2e1065"); sg.addColorStop(0.55, "#110a1a"); sg.addColorStop(1, "rgba(9, 6, 16, 0.45)");
    ctx.fillStyle = sg; ctx.fill();
    ctx.restore();

    // Olhos rubros rasgados + sorriso flamejante branco/vermelho na escuridão
    drawGlowingEye(ctx, -9.5, -10, 5.2, 2.8, "#f43f5e", true);
    drawGlowingEye(ctx, 9.5, -10, 5.2, 2.8, "#f43f5e", true);

    ctx.beginPath();
    ctx.moveTo(-14, 6); ctx.quadraticCurveTo(0, 18, 14, 6);
    ctx.quadraticCurveTo(0, 10, -14, 6); ctx.closePath();
    ctx.fillStyle = "#f43f5e"; ctx.fill();
    ctx.fillStyle = "#110a1a";
    [-8, -2, 4, 9].forEach((tx) => { ctx.fillRect(tx, 7, 2.2, 6); });

    drawSparkle(ctx, -30, -24, 3.0, "#c084fc");
    drawSparkle(ctx, 30, -18, 2.8, "#f43f5e");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. BALOR / ARQUIDIABO / DIABO DAS FOSSAS (PIT FIEND)
         (Asas colossais em brasa, chifres massivos, aura de fogo & bocarra de magma)
     -------------------------------------------------------------------------- */
  ARCHETYPES.balor_archdevil = function (ctx, tr) {
    drawBackWings(ctx, "#450a0a", false);
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = tr.aura ? tr.skin : "#991b1b";
    const skinHi = "#ef4444";
    const skinLo = "#3b0a0a";
    const fireMain = "#f97316";
    const fireHi = "#fef08a";

    // Aura de chamas abissais rugindo atrás dos ombros
    ctx.save();
    ctx.shadowColor = fireMain; ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(-42, 40); ctx.lineTo(-46, -6); ctx.lineTo(-32, -26);
    ctx.lineTo(-14, -46); ctx.lineTo(0, -36); ctx.lineTo(14, -46);
    ctx.lineTo(32, -26); ctx.lineTo(46, -6); ctx.lineTo(42, 40); ctx.closePath();
    ctx.fillStyle = fireMain; ctx.globalAlpha = 0.45; ctx.fill();
    ctx.restore();

    // Ombros colossais encouraçados em obsidiana e brasas
    drawCollarArmor(ctx, 6, "#271418", "#f97316");

    // Chifres monumentais de carneiro-demônio curvando para fora e para cima!
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 12, -22);
      ctx.bezierCurveTo(dir * 38, -28, dir * 50, -44, dir * 32, -56);
      ctx.bezierCurveTo(dir * 36, -42, dir * 26, -32, dir * 16, -12);
      ctx.closePath();
      ctx.fillStyle = "#1c1917"; ctx.fill(); inkStroke(ctx, 2.2);
      // Estrias de brasa nos chifres
      ctx.strokeStyle = fireMain; ctx.lineWidth = 1.4;
      [[24, -30, 28, -26], [32, -38, 36, -35]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath(); ctx.moveTo(dir * x1, y1); ctx.lineTo(dir * x2, y2); ctx.stroke();
      });
    });

    // Crânio demoníaco imponente e anguloso
    ctx.beginPath();
    ctx.moveTo(0, -34); ctx.lineTo(23, -18); ctx.lineTo(22, 8);
    ctx.lineTo(13, 28); ctx.lineTo(0, 33); ctx.lineTo(-13, 28);
    ctx.lineTo(-22, 8); ctx.lineTo(-23, -18); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -23, -34, 23, 33, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.4);

    // Crista frontal de espinhos ósseos
    ctx.fillStyle = "#1c1917";
    [[-6, -28], [0, -33], [6, -28]].forEach(([sx, sy]) => {
      ctx.beginPath(); ctx.moveTo(sx - 2.5, sy + 6); ctx.lineTo(sx, sy - 5); ctx.lineTo(sx + 2.5, sy + 6); ctx.closePath(); ctx.fill();
    });

    // Arcada superciliar brutal + olhos de fogo branco-amarelo
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(-19, -14); ctx.lineTo(-4, -8); ctx.moveTo(19, -14); ctx.lineTo(4, -8); ctx.stroke();
    drawGlowingEye(ctx, -10.5, -6, 5.2, 3.2, fireHi, true);
    drawGlowingEye(ctx, 10.5, -6, 5.2, 3.2, fireHi, true);

    // Bocarra rugindo preenchida por magma incandescente + presas negras/marfim!
    ctx.beginPath();
    ctx.moveTo(-16, 13); ctx.quadraticCurveTo(0, 8, 16, 13);
    ctx.quadraticCurveTo(14, 28, 0, 29); ctx.quadraticCurveTo(-14, 28, -16, 13); ctx.closePath();
    ctx.fillStyle = fireMain; ctx.fill(); inkStroke(ctx, 2.1);
    ctx.beginPath(); ctx.ellipse(0, 20, 9, 4.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = fireHi; ctx.fill();

    drawFangs(ctx, 12, 9, 8.5, false);
    drawFangs(ctx, 27, 7, 7.0, true);

    if (tr.isCrowned) drawPortraitCrown(ctx, -38, "#eab308");
    drawSparkle(ctx, -32, -18, 3.6, fireHi);
    drawSparkle(ctx, 32, -22, 3.2, fireHi);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. BALGURA / HEZROU / GORISTRO / NALFESHNEE
         (0 = Balgura gorila-demônio; 1 = Hezrou sapo-demônio espinhoso; 2 = Goristro)
     -------------------------------------------------------------------------- */
  ARCHETYPES.balgura_hezrou = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const mode = tr.variant % 3;

    if (mode === 1) {
      // HEZROU — Demônio-sapo abissal com espinhos dorsais, pele viscosa e bocarra dentada!
      const skinMain = tr.aura ? tr.skin : "#4a5d42";
      const skinHi = shadeHex(skinMain, 0.30);
      const skinLo = shadeHex(skinMain, -0.42);

      // Espinhos ósseos nas costas
      [[-24, -10, -34, -28], [0, -24, 0, -44], [24, -10, 34, -28]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath(); ctx.moveTo(x1 - 5, y1 + 4); ctx.lineTo(x2, y2); ctx.lineTo(x1 + 5, y1 + 4); ctx.closePath();
        ctx.fillStyle = "#d9cca8"; ctx.fill(); inkStroke(ctx, 1.8);
      });

      drawShoulders(ctx, skinLo, 44, 6);

      // Cabeça larga e achatada de sapo demoníaco
      ctx.beginPath();
      ctx.moveTo(-34, 4); ctx.quadraticCurveTo(-36, -22, 0, -26);
      ctx.quadraticCurveTo(36, -22, 34, 4); ctx.quadraticCurveTo(28, 24, 0, 26);
      ctx.quadraticCurveTo(-28, 24, -34, 4); ctx.closePath();
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -2, 34, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Olhos salientes amarelos + bocarra enorme cheia de presas
      drawGlowingEye(ctx, -16, -16, 5.6, 4.4, "#fde047", true);
      drawGlowingEye(ctx, 16, -16, 5.6, 4.4, "#fde047", true);

      ctx.beginPath();
      ctx.moveTo(-26, 8); ctx.quadraticCurveTo(0, 2, 26, 8);
      ctx.quadraticCurveTo(22, 24, 0, 25); ctx.quadraticCurveTo(-22, 24, -26, 8); ctx.closePath();
      ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 2.0);
      ctx.fillStyle = "#fef9c3";
      [-18, -11, -4, 4, 11, 18].forEach((tx) => {
        ctx.beginPath(); ctx.moveTo(tx - 2.2, 7); ctx.lineTo(tx, 15); ctx.lineTo(tx + 2.2, 7); ctx.closePath(); ctx.fill();
      });
      ctx.restore();
      return;
    }

    // BALGURA / GORISTRO — Bruto abissal corcunda (gorila-demônio carmesim ou touro-demônio)
    const furMain = mode === 2 ? "#4a251c" : "#7c2d1e";
    const furHi = shadeHex(furMain, 0.30);
    const furLo = shadeHex(furMain, -0.44);

    drawFurTufts(ctx, 0, 18, 42, 16, furLo);
    drawShoulders(ctx, furLo, 46, 4);

    if (mode === 2) {
      drawHornsPair(ctx, { xBase: 14, yBase: -22, cx: 40, cy: -24, xTip: 42, yTip: -48, color: "#dfd5be" });
    }

    // Cabeça simiesca-demoníaca brutal com crista sagital
    ctx.beginPath();
    ctx.moveTo(0, -36); ctx.quadraticCurveTo(22, -32, 24, -6);
    ctx.lineTo(20, 22); ctx.quadraticCurveTo(0, 30, -20, 22);
    ctx.lineTo(-24, -6); ctx.quadraticCurveTo(-22, -32, 0, -36); ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 28, { skinLight: furHi, skin: furMain, skinDark: furLo });
    ctx.fill(); inkStroke(ctx, 2.4);

    // Arcada superciliar pesada + olhos verdes/amarelos ferozes
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(-18, -14); ctx.lineTo(-4, -10); ctx.moveTo(18, -14); ctx.lineTo(4, -10); ctx.stroke();
    drawGlowingEye(ctx, -10, -7, 4.6, 3.0, "#a3e635", true);
    drawGlowingEye(ctx, 10, -7, 4.6, 3.0, "#a3e635", true);

    // Bocarra rugindo com presas enormes de javali/gorila
    ctx.beginPath(); ctx.ellipse(0, 14, 14, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 2.0);
    drawFangs(ctx, 21, 9, 10, true);
    drawFangs(ctx, 7, 6, 6, false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. VROCK / CHASME
         (Par = Vrock demônio-abutre emplumado com esporos;
          Ímpar = Chasme demônio-mosca de olhos compostos & probóscide longa)
     -------------------------------------------------------------------------- */
  ARCHETYPES.vrock_chasme = function (ctx, tr) {
    const isChasme = tr.variant % 2 === 1;
    drawBackWings(ctx, isChasme ? "rgba(186, 230, 253, 0.45)" : "#26232a", !isChasme);
    ctx.save();
    ctx.translate(64, 70);

    if (isChasme) {
      // CHASME — Demônio-mosca grotesco com olhos compostos vermelhos e probóscide sugadora!
      const flyMain = "#4a3b42";
      const flyHi = "#7a6670";
      const flyLo = "#1f171c";

      drawShoulders(ctx, flyLo, 38, 12);

      // Cabeça insetoide-demoníaca
      ctx.beginPath(); ctx.ellipse(0, -10, 22, 20, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -10, 22, { skinLight: flyHi, skin: flyMain, skinDark: flyLo });
      ctx.fill(); inkStroke(ctx, 2.2);

      // Olhos compostos gigantes vermelhos carmesim ocupando as laterais da cabeça
      [-14, 14].forEach((ex) => {
        ctx.beginPath(); ctx.ellipse(ex, -12, 10.5, 13.5, ex < 0 ? -0.2 : 0.2, 0, Math.PI * 2);
        const eg = ctx.createRadialGradient(ex - 3, -16, 2, ex, -12, 13);
        eg.addColorStop(0, "#fca5a5"); eg.addColorStop(0.5, "#dc2626"); eg.addColorStop(1, "#450a0a");
        ctx.fillStyle = eg; ctx.fill(); inkStroke(ctx, 1.9);
      });

      // Probóscide sugadora de sangue comprida descendo pelo centro!
      ctx.beginPath();
      ctx.moveTo(-6, 4); ctx.lineTo(6, 4);
      ctx.lineTo(3, 38); ctx.lineTo(0, 44); ctx.lineTo(-3, 38); ctx.closePath();
      ctx.fillStyle = "#2b161c"; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.beginPath(); ctx.arc(0, 45, 2.2, 0, Math.PI * 2); ctx.fillStyle = "#dc2626"; ctx.fill();
      ctx.restore();
      return;
    }

    // VROCK — Demônio-abutre com nuvem de esporos tóxicos, rufo escuro & bico adunco cruel!
    // Esporos tóxicos esverdeados flutuando no ar
    ctx.fillStyle = "rgba(132, 204, 22, 0.55)";
    [[-34, -22, 3.2], [36, -14, 2.8], [-28, 12, 2.5], [30, 20, 3.0], [0, -40, 2.6]].forEach(([sx, sy, sr]) => {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    });

    drawShoulders(ctx, "#26232a", 40, 10);

    // Rufo desgrenhado de penas escuras ao redor do pescoço pelado
    ctx.fillStyle = "#3f3a44";
    [-18, -9, 0, 9, 18].forEach((rx) => {
      ctx.beginPath(); ctx.arc(rx, 8, 9, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.6);
    });

    // Pescoço nu cinza-roxo + cabeça calva de abutre demoníaco
    ctx.beginPath();
    ctx.moveTo(-10, 8); ctx.quadraticCurveTo(-16, -10, -8, -24);
    ctx.lineTo(10, -22); ctx.quadraticCurveTo(6, -6, 10, 8); ctx.closePath();
    ctx.fillStyle = "#6e5c6b"; ctx.fill(); inkStroke(ctx, 2.0);

    ctx.beginPath(); ctx.ellipse(-2, -20, 16, 14, -0.1, 0, Math.PI * 2);
    ctx.fillStyle = "#7c6878"; ctx.fill(); inkStroke(ctx, 2.2);

    // Bico adunco escuro poderoso
    ctx.beginPath();
    ctx.moveTo(10, -26); ctx.quadraticCurveTo(30, -26, 36, -8);
    ctx.quadraticCurveTo(30, -3, 24, -12); ctx.lineTo(10, -13); ctx.closePath();
    ctx.fillStyle = "#27272a"; ctx.fill(); inkStroke(ctx, 2.1);

    drawGlowingEye(ctx, 4, -21, 4.4, 3.0, "#ef4444", true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. MARILITH / GLABREZU
         (Par = Marilith guerreira-serpente de 6 braços/lâminas;
          Ímpar = Glabrezu cabeça canídea de 4 chifres & pinças gigantes)
     -------------------------------------------------------------------------- */
  ARCHETYPES.marilith_glabrezu = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isGlabrezu = tr.variant % 2 === 1;

    if (isGlabrezu) {
      // GLABREZU — Demônio-tentador de cabeça canídea, 4 chifres e pinças de lagosta!
      const skinMain = tr.aura ? tr.skin : "#6b2638";
      const skinHi = shadeHex(skinMain, 0.30);
      const skinLo = shadeHex(skinMain, -0.42);

      // Pinças de lagosta demoníacas erguidas atrás dos ombros
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 24, 38); ctx.lineTo(dir * 42, 4);
        ctx.bezierCurveTo(dir * 52, -16, dir * 42, -32, dir * 28, -22);
        ctx.lineTo(dir * 34, -10); ctx.lineTo(dir * 24, -16);
        ctx.quadraticCurveTo(dir * 20, 0, dir * 28, 12); ctx.lineTo(dir * 18, 38); ctx.closePath();
        ctx.fillStyle = skinLo; ctx.fill(); inkStroke(ctx, 2.0);
      });

      drawShoulders(ctx, skinLo, 40, 10);
      drawHornsPair(ctx, { xBase: 10, yBase: -24, cx: 28, cy: -42, xTip: 24, yTip: -54, color: "#261c1e" });

      // Crânio canídeo-demoníaco feroz
      ctx.beginPath();
      ctx.moveTo(0, -32); ctx.lineTo(20, -16); ctx.lineTo(18, 8);
      ctx.lineTo(10, 26); ctx.lineTo(0, 30); ctx.lineTo(-10, 26);
      ctx.lineTo(-18, 8); ctx.lineTo(-20, -16); ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -20, -32, 20, 30, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      drawFangs(ctx, 20, 7, 7.5, false);
      drawGlowingEye(ctx, -9, -8, 4.6, 3.0, "#fde047", true);
      drawGlowingEye(ctx, 9, -8, 4.6, 3.0, "#fde047", true);
      ctx.restore();
      return;
    }

    // MARILITH — Generala demoníaca de 6 espadas em leque atrás dos ombros, joias & olhar letal!
    // Leque de 4 lâminas curvas erguidas atrás dos ombros (referência aos 6 braços!)
    [-1, 1].forEach((dir) => {
      [[-32, -26, -0.55], [-40, 2, -0.95]].forEach(([bx, by, rot]) => {
        ctx.save();
        ctx.translate(dir * Math.abs(bx), by);
        ctx.rotate(dir * Math.abs(rot));
        ctx.beginPath();
        ctx.moveTo(-3, 18); ctx.quadraticCurveTo(-5, -8, 4, -26); ctx.lineTo(6, -14); ctx.quadraticCurveTo(2, 2, 3, 18); ctx.closePath();
        ctx.fillStyle = "#cbd5e1"; ctx.fill(); inkStroke(ctx, 1.6);
        ctx.restore();
      });
    });

    // Cabeleira negra longa esvoaçante + colar dourado
    ctx.beginPath();
    ctx.moveTo(-26, 44); ctx.bezierCurveTo(-34, 6, -28, -32, 0, -38);
    ctx.bezierCurveTo(28, -32, 34, 6, 26, 44); ctx.closePath();
    ctx.fillStyle = "#16121a"; ctx.fill(); inkStroke(ctx, 2.0);

    drawCollarArmor(ctx, 14, "#14532d", "#eab308");

    // Rosto altivo e letal de Marilith
    ctx.beginPath(); ctx.ellipse(0, -6, 17, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 20, { skinLight: "#f0c8a8", skin: "#c99672", skinDark: "#7c5238" });
    ctx.fill(); inkStroke(ctx, 2.1);

    // Tiara dourada de serpente + rubi na testa
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-16, -18); ctx.quadraticCurveTo(0, -24, 16, -18); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -21, 3.6, 0, Math.PI * 2); ctx.fillStyle = "#dc2626"; ctx.fill(); inkStroke(ctx, 1.0);

    drawGlowingEye(ctx, -7, -7, 4.4, 2.6, "#ef4444", true);
    drawGlowingEye(ctx, 7, -7, 4.4, 2.6, "#ef4444", true);
    ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, 7); ctx.quadraticCurveTo(0, 10, 6, 7); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. SÚCUBO / ÍNCUBO / ERÍNIA
         (isArmored = Erínia de asas emplumadas negras e elmo;
          Sem armadura = Súcubo/Íncubo de asas de morcego e chifrinhos elegantes)
     -------------------------------------------------------------------------- */
  ARCHETYPES.succubus_erinyes = function (ctx, tr) {
    const isErinyes = tr.isArmored || tr.crNum >= 10;
    drawBackWings(ctx, isErinyes ? "#1f1d26" : "#4a0e24", isErinyes);
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = isErinyes ? "#e8d2c6" : "#d9a2b2";
    const skinHi = shadeHex(skinMain, 0.24);
    const skinLo = shadeHex(skinMain, -0.34);
    const hairCol = isErinyes ? "#1c1917" : "#261224";

    // Cabelo fluido dramático
    ctx.beginPath();
    ctx.moveTo(-26, 44); ctx.bezierCurveTo(-34, 8, -28, -32, 0, -38);
    ctx.bezierCurveTo(28, -32, 34, 8, 26, 44); ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 2.0);

    if (isErinyes) {
      drawCollarArmor(ctx, 12, "#7f1d1d", "#eab308");
    } else {
      drawCollarArmor(ctx, 14, "#3b0724", "#f43f5e");
      // Chifrinhos curvos delicados de Súcubo/Íncubo
      drawHornsPair(ctx, { xBase: 9, yBase: -24, cx: 20, cy: -40, xTip: 16, yTip: -48, color: "#1c1218" });
    }

    // Rosto hipnótico / severo
    ctx.beginPath(); ctx.ellipse(0, -6, 16.5, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 20, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.1);

    if (isErinyes) {
      // Diadema/elmo alado de ferro e rubi da Erínia
      ctx.beginPath();
      ctx.moveTo(-18, -16); ctx.lineTo(-10, -30); ctx.lineTo(0, -22); ctx.lineTo(10, -30); ctx.lineTo(18, -16);
      ctx.quadraticCurveTo(0, -20, -18, -16); ctx.closePath();
      ctx.fillStyle = "#52525b"; ctx.fill(); inkStroke(ctx, 1.8);
    }

    // Olhos encantadores rubros/dourados + sorriso sedutor/cruel
    drawGlowingEye(ctx, -6.8, -8, 4.4, 2.8, isErinyes ? "#ef4444" : "#f43f5e", false);
    drawGlowingEye(ctx, 6.8, -8, 4.4, 2.8, isErinyes ? "#ef4444" : "#f43f5e", false);
    ctx.strokeStyle = "#881337"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(-6, 6); ctx.quadraticCurveTo(0, 10, 6, 6); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. DIABRETE (IMP) / QUASIT / LÊMURE / DRETCH
         (Alado = Diabrete vermelho de ferrão; Não-alado par = Quasit; Ímpar = Lêmure)
     -------------------------------------------------------------------------- */
  ARCHETYPES.imp_quasit_lemure = function (ctx, tr) {
    if (tr.isWinged) {
      drawBackWings(ctx, "#5c1414", false);
    }
    ctx.save();
    ctx.translate(64, 72);

    const isLemure = !tr.isWinged && tr.variant % 2 === 1;

    if (isLemure) {
      // LÊMURE / DRETCH — Massa infernal derretida e atormentada de carne!
      const fleshMain = "#9e6b5e";
      const fleshHi = "#cfa094";
      const fleshLo = "#4d2b24";

      ctx.beginPath();
      ctx.moveTo(-38, 44);
      ctx.bezierCurveTo(-42, 10, -26, -28, 0, -30);
      ctx.bezierCurveTo(26, -28, 42, 10, 38, 44);
      ctx.closePath();
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, 4, 38, { skinLight: fleshHi, skin: fleshMain, skinDark: fleshLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Rosto derretido agonizante
      drawGlowingEye(ctx, -10, -8, 4.2, 3.2, "#fde047", false);
      drawGlowingEye(ctx, 10, -5, 3.6, 4.2, "#fde047", false);
      ctx.beginPath(); ctx.ellipse(0, 12, 12, 9, 0.1, 0, Math.PI * 2);
      ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.restore();
      return;
    }

    // DIABRETE (IMP) ou QUASIT — Pequeno corruptor travesso de orelhas enormes e cauda!
    const skinMain = tr.isWinged ? "#b91c1c" : "#4d6e42";
    const skinHi = shadeHex(skinMain, 0.34);
    const skinLo = shadeHex(skinMain, -0.40);

    // Cauda fina com ponta em seta/ferrão erguendo-se ao lado
    ctx.beginPath();
    ctx.moveTo(16, 32); ctx.bezierCurveTo(44, 24, 46, -12, 30, -24);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 5.4; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = skinMain; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(30, -24); ctx.lineTo(22, -32); ctx.lineTo(34, -30); ctx.lineTo(32, -20); ctx.closePath();
    ctx.fillStyle = skinLo; ctx.fill(); inkStroke(ctx, 1.3);

    drawShoulders(ctx, skinLo, 26, 14);
    drawHornsPair(ctx, { xBase: 7, yBase: -22, cx: 18, cy: -36, xTip: 16, yTip: -44, color: "#1c1917" });
    drawPointedEars(ctx, 15, -10, 36, -24, skinMain, skinLo);

    // Cabeça travessa e pontuda
    ctx.beginPath();
    ctx.moveTo(0, -26); ctx.quadraticCurveTo(18, -22, 18, -4);
    ctx.lineTo(10, 16); ctx.lineTo(0, 22); ctx.lineTo(-10, 16);
    ctx.lineTo(-18, -4); ctx.quadraticCurveTo(-18, -22, 0, -26); ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 22, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.1);

    drawGlowingEye(ctx, -8, -7, 4.4, 3.2, "#fde047", true);
    drawGlowingEye(ctx, 8, -7, 4.4, 3.2, "#fde047", true);
    ctx.beginPath(); ctx.moveTo(-10, 9); ctx.quadraticCurveTo(0, 18, 10, 9); ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0; ctx.stroke();
    drawFangs(ctx, 10, 5.5, 4.5, false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. DIABO DOS CHIFRES / DIABO DE GELO / DIABO DAS CORRENTES
         (Gelo = Diabo de Gelo insetoide; Par = Diabo das Correntes; Ímpar = Chifres)
     -------------------------------------------------------------------------- */
  ARCHETYPES.horned_ice_chain_devil = function (ctx, tr) {
    const isIce = tr.element === "frost";
    const isChain = !isIce && tr.variant % 2 === 0;

    if (!isIce && !isChain) {
      drawBackWings(ctx, "#3d1212", false);
    }
    ctx.save();
    ctx.translate(64, 70);

    if (isIce) {
      // DIABO DE GELO (GELUGON) — Face insetoide azul-glacial, antenas & mandíbulas!
      const iceMain = "#38bdf8";
      const iceHi = "#e0f2fe";
      const iceLo = "#0c4a6e";

      drawShoulders(ctx, iceLo, 40, 10);
      [-1, 1].forEach((dir) => {
        ctx.strokeStyle = "#082f49"; ctx.lineWidth = 4.2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(dir * 8, -24); ctx.lineTo(dir * 22, -46); ctx.lineTo(dir * 34, -36); ctx.stroke();
      });

      ctx.beginPath();
      ctx.moveTo(0, -32); ctx.lineTo(22, -16); ctx.lineTo(18, 14);
      ctx.lineTo(0, 26); ctx.lineTo(-18, 14); ctx.lineTo(-22, -16); ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -22, -32, 22, 26, { skinLight: iceHi, skin: iceMain, skinDark: iceLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Olhos compostos glaciais + mandíbulas de inseto
      drawGlowingEye(ctx, -12, -10, 6.2, 8.2, "#fef08a", false);
      drawGlowingEye(ctx, 12, -10, 6.2, 8.2, "#fef08a", false);
      [-1, 1].forEach((dir) => {
        ctx.beginPath(); ctx.moveTo(dir * 12, 12); ctx.quadraticCurveTo(dir * 20, 26, dir * 4, 30); ctx.lineTo(dir * 6, 16); ctx.closePath();
        ctx.fillStyle = iceLo; ctx.fill(); inkStroke(ctx, 1.8);
      });
      ctx.restore();
      return;
    }

    if (isChain) {
      // DIABO DAS CORRENTES (KYTON) — Envolto em correntes farpadas com ganchos!
      drawShoulders(ctx, "#27272a", 40, 10);

      // Correntes metálicas cruzando todo o busto e cabeça!
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.2; ctx.setLineDash([7, 4]);
      ctx.beginPath();
      ctx.moveTo(-38, 36); ctx.lineTo(38, -14);
      ctx.moveTo(38, 36); ctx.lineTo(-38, -14);
      ctx.stroke();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.setLineDash([]);

      // Cabeça pálida envolta em elos de corrente
      ctx.beginPath(); ctx.ellipse(0, -8, 18, 22, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#52525b"; ctx.fill(); inkStroke(ctx, 2.2);

      // Correntes enroladas na testa e queixo
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.8; ctx.setLineDash([5, 3]);
      ctx.beginPath(); ctx.moveTo(-18, -16); ctx.lineTo(18, -16); ctx.moveTo(-16, 4); ctx.lineTo(16, 4); ctx.stroke();
      ctx.setLineDash([]);

      drawGlowingEye(ctx, -7.5, -8, 4.2, 2.6, "#ef4444", false);
      drawGlowingEye(ctx, 7.5, -8, 4.2, 2.6, "#ef4444", false);
      ctx.restore();
      return;
    }

    // DIABO DOS CHIFRES (MALEBRANCHE) — Escamoso, chifres grossos curvos & olhar infernal
    drawShoulders(ctx, "#5c1414", 42, 8);
    drawHornsPair(ctx, { xBase: 12, yBase: -22, cx: 36, cy: -34, xTip: 34, yTip: -54, color: "#27272a" });

    ctx.beginPath();
    ctx.moveTo(0, -32); ctx.lineTo(22, -16); ctx.lineTo(20, 10);
    ctx.lineTo(10, 28); ctx.lineTo(-10, 28); ctx.lineTo(-20, 10); ctx.lineTo(-22, -16); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -22, -32, 22, 28, { skinLight: "#dc2626", skin: "#991b1b", skinDark: "#450a0a" });
    ctx.fill(); inkStroke(ctx, 2.3);

    drawGlowingEye(ctx, -9.5, -7, 4.6, 3.0, "#fde047", true);
    drawGlowingEye(ctx, 9.5, -7, 4.6, 3.0, "#fde047", true);
    drawFangs(ctx, 18, 7, 7, false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. DIABO DOS OSSOS (OSYLUTH) / DIABO FARPADO (HAMATULA)
         (Par = Diabo dos Ossos de crânio alongado + ferrão; Ímpar = Diabo Farpado)
     -------------------------------------------------------------------------- */
  ARCHETYPES.bone_barbed_devil = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isBarbed = tr.variant % 2 === 1;

    if (isBarbed) {
      // DIABO FARPADO (HAMATULA) — Corpo coberto de dezenas de espinhos longos!
      const mainCol = "#991b1b";
      const loCol = "#450a0a";

      // Espinhos longos irradiando de toda a cabeça e ombros
      for (let i = -6; i <= 6; i++) {
        const a = -Math.PI / 2 + i * 0.22;
        const bx = Math.cos(a) * 18;
        const by = -4 + Math.sin(a) * 18;
        const tx = Math.cos(a) * 44;
        const ty = -4 + Math.sin(a) * 44;
        ctx.beginPath();
        ctx.moveTo(bx + Math.sin(a) * 4, by - Math.cos(a) * 4);
        ctx.lineTo(tx, ty);
        ctx.lineTo(bx - Math.sin(a) * 4, by + Math.cos(a) * 4);
        ctx.closePath();
        ctx.fillStyle = "#e7dcc2"; ctx.fill(); inkStroke(ctx, 1.5);
      }

      drawShoulders(ctx, loCol, 38, 12);

      ctx.beginPath(); ctx.ellipse(0, -4, 21, 24, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 24, { skinLight: "#ef4444", skin: mainCol, skinDark: loCol });
      ctx.fill(); inkStroke(ctx, 2.3);

      drawGlowingEye(ctx, -9, -8, 4.6, 3.0, "#fde047", true);
      drawGlowingEye(ctx, 9, -8, 4.6, 3.0, "#fde047", true);
      drawFangs(ctx, 12, 7, 6.5, false);
      ctx.restore();
      return;
    }

    // DIABO DOS OSSOS (OSYLUTH) — Esqueleto insetoide com cauda de escorpião!
    const boneHi = "#f3eee2";
    const boneMain = "#cfc6b4";
    const boneLo = "#6e685c";

    // Cauda óssea de escorpião arqueada atrás do ombro direito
    ctx.beginPath();
    ctx.moveTo(16, 36); ctx.bezierCurveTo(46, 20, 48, -26, 28, -42);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 8.4; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = boneMain; ctx.lineWidth = 4.6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(28, -42); ctx.lineTo(14, -46); ctx.lineTo(24, -34); ctx.closePath();
    ctx.fillStyle = "#22c55e"; ctx.fill(); inkStroke(ctx, 1.4);

    // Caixa torácica fina + crânio alongado de Osyluth
    drawShoulders(ctx, "#3f3834", 34, 14);
    ctx.beginPath();
    ctx.moveTo(0, -34); ctx.lineTo(19, -18); ctx.lineTo(15, 16);
    ctx.lineTo(8, 28); ctx.lineTo(-8, 28); ctx.lineTo(-15, 16); ctx.lineTo(-19, -18); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -19, -34, 19, 28, { skinLight: boneHi, skin: boneMain, skinDark: boneLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Órbitas fundas com luz venenosa + dentes cerrados
    [-8.5, 8.5].forEach((ex) => {
      ctx.beginPath(); ctx.ellipse(ex, -8, 5.8, 4.6, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#120a0e"; ctx.fill();
      ctx.beginPath(); ctx.arc(ex, -8, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = "#f97316"; ctx.fill();
    });
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-9, 16); ctx.lineTo(9, 16); ctx.stroke();
    [-6, -2, 2, 6].forEach((dx) => { ctx.beginPath(); ctx.moveTo(dx, 12); ctx.lineTo(dx, 22); ctx.stroke(); });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. YUGOLOTH / ARCANALOTH / ULTROLOTH
         (Par/Caster = Arcanaloth cabeça de chacal sábio com vestes arcanas;
          Ímpar = Ultroloth rosto liso cinzento sem boca & olhos hipnóticos!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.yugoloth_arcanaloth = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isArcanaloth = tr.isCaster || tr.variant % 2 === 0;

    if (isArcanaloth) {
      // ARCANALOTH — Chacal-corruptor erudito em vestes arcanas bordadas a ouro!
      drawCollarArmor(ctx, 12, "#4c1d95", "#eab308");
      drawPointedEars(ctx, 9, -20, 22, -52, "#7c4a26", "#2b160e");

      // Cabeça esguia de chacal sábio
      ctx.beginPath();
      ctx.moveTo(0, -28); ctx.lineTo(18, -12); ctx.lineTo(14, 10);
      ctx.lineTo(6, 28); ctx.lineTo(-6, 28); ctx.lineTo(-14, 10); ctx.lineTo(-18, -12); ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -18, -28, 18, 28, { skinLight: "#b87a4a", skin: "#7c4a26", skinDark: "#3a1e0e" });
      ctx.fill(); inkStroke(ctx, 2.2);

      // Óculos / monóculo dourado arcano no olho direito
      ctx.beginPath(); ctx.arc(8.5, -6, 6.2, 0, Math.PI * 2);
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.0; ctx.stroke();

      ctx.beginPath(); ctx.moveTo(-4.5, 22); ctx.lineTo(4.5, 22); ctx.lineTo(0, 28); ctx.closePath();
      ctx.fillStyle = "#160d08"; ctx.fill();

      drawGlowingEye(ctx, -8.5, -6, 4.2, 2.8, "#c084fc", true);
      drawGlowingEye(ctx, 8.5, -6, 4.2, 2.8, "#c084fc", true);
      drawSparkle(ctx, -28, -22, 3.2, "#e9d5ff");
      ctx.restore();
      return;
    }

    // ULTROLOTH — Senhor dos Yugoloths: rosto cinzento perfeitamente liso sem boca + olhos hipnóticos!
    drawCollarArmor(ctx, 12, "#1e1b2e", "#a855f7");

    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.bezierCurveTo(22, -32, 22, -6, 15, 14);
    ctx.quadraticCurveTo(0, 26, -15, 14);
    ctx.bezierCurveTo(-22, -6, -22, -32, 0, -34);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -8, 26, { skinLight: "#cbd5e1", skin: "#7c8594", skinDark: "#334155" });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Olhos enormes hipnóticos em espiral/fogo multicolorido (Olhar Hipnótico do Ultroloth!)
    [-9.5, 9.5].forEach((ex) => {
      ctx.save();
      ctx.shadowColor = "#ec4899"; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.ellipse(ex, -8, 7.2, 5.2, ex < 0 ? 0.2 : -0.2, 0, Math.PI * 2);
      ctx.fillStyle = "#ec4899"; ctx.fill(); inkStroke(ctx, 1.5);
      ctx.beginPath(); ctx.arc(ex, -8, 3.4, 0, Math.PI * 2);
      ctx.fillStyle = "#fef08a"; ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  };

  cArt.registerArchetypes(ARCHETYPES, LABELS, {
    id: "creatures_pack_7_mortos_vivos_corruptores",
    label: "Pack 7 Criaturas: Mortos-Vivos & Corruptores (+20)",
    version: "7.4.0"
  });
})(window);
