/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 2, ENTREGA 2.5: PACK 4 DE CRIATURAS
   (POVOS HUMANOIDES, GOBLINOIDES & LINHAGENS — +20 ARQUÉTIPOS ANATÔMICOS)
   Arquivo: js/core/art-packs/creatures-pack4-humanoides-povos.js
   Registro automático via: window.LIVRO_ALMA_CREATURE_ART.registerArchetypes(...)
   Arquétipos incluídos (20):
     [Parte 1/2] goblin_imp, kobold_drakekin, hobgoblin_soldier, orc_orog,
                 bugbear_brute, gnoll_flind, lizardfolk_yuanti, elf_drow,
                 dwarf_duergar, halfling_gnome
     [Parte 2/2] tiefling_cambion, dragonborn_halfdrag, gith_warrior,
                 tabaxi_leonin, minotaur_beastman, centaur_satyr,
                 goliath_firbolg, kenku_hooded, genasi_elemental_kin,
                 doppelganger_changeling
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
    goblin_imp:              "Goblin / Nilbog / Verdan",
    kobold_drakekin:         "Kobold / Urd",
    hobgoblin_soldier:       "Hobgoblin Soldado / Capitão",
    orc_orog:                "Orc / Orog / Meio-Orc",
    bugbear_brute:           "Bugurso (Bugbear)",
    gnoll_flind:             "Gnoll / Flind",
    lizardfolk_yuanti:       "Povo-Lagarto / Yuan-Ti / Troglodita",
    elf_drow:                "Elfo / Drow / Eladrin",
    dwarf_duergar:           "Anão / Duergar",
    halfling_gnome:          "Halfling / Gnomo / Svirfneblin",
    tiefling_cambion:        "Tiefling / Cambion",
    dragonborn_halfdrag:     "Draconato / Meio-Dragão",
    gith_warrior:            "Githyanki / Githzerai",
    tabaxi_leonin:           "Tabaxi / Leonino",
    minotaur_beastman:       "Minotauro",
    centaur_satyr:           "Centauro / Sátiro / Fauno",
    goliath_firbolg:         "Golias / Firbolg",
    kenku_hooded:            "Kenku / Aarakocra / Owlin",
    genasi_elemental_kin:    "Genasi (Fogo / Água / Ar / Terra)",
    doppelganger_changeling: "Duplicante / Doppelganger / Metamorfo"
  };

  const ARCHETYPES = {};

  /* --------------------------------------------------------------------------
     1. GOBLIN / NILBOG / VERDAN
        (Orelhões horizontais rasgados, nariz adunco grande & sorriso malicioso)
     -------------------------------------------------------------------------- */
  ARCHETYPES.goblin_imp = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#5a7d32" : "#7c8236");
    const skinHi = shadeHex(skinMain, 0.34);
    const skinLo = shadeHex(skinMain, -0.40);
    const ragCol = tr.variant % 2 === 0 ? "#5c3b24" : "#3f3830";

    // Ombros estreitos cobertos por trapos de couro remendados e correia
    drawShoulders(ctx, ragCol, 32, 12);
    ctx.strokeStyle = "#8c6239";
    ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(-22, 46); ctx.lineTo(14, 14); ctx.stroke();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-24, 44); ctx.lineTo(12, 12); ctx.moveTo(-20, 48); ctx.lineTo(16, 16); ctx.stroke();

    // Orelhas gigantes horizontais pontudas (com entalhe e argola metálica!)
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -12);
      ctx.quadraticCurveTo(dir * 36, -24, dir * 50, -18);
      if (dir === -1) {
        // Entalhe de briga na orelha esquerda
        ctx.lineTo(dir * 38, -8);
        ctx.lineTo(dir * 42, -3);
      }
      ctx.quadraticCurveTo(dir * 34, 4, dir * 18, 2);
      ctx.closePath();
      ctx.fillStyle = skinMain; ctx.fill(); inkStroke(ctx, 2.1);

      // Canal interno da orelha
      ctx.beginPath();
      ctx.moveTo(dir * 19, -8); ctx.quadraticCurveTo(dir * 32, -14, dir * 42, -13);
      ctx.quadraticCurveTo(dir * 31, -3, dir * 19, -2); ctx.closePath();
      ctx.fillStyle = skinLo; ctx.fill();
    });

    // Argola de latão na orelha direita
    ctx.beginPath(); ctx.arc(34, -2, 4.5, 0, Math.PI * 2);
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.0; ctx.stroke();

    // Cabeça achatada e larga nas têmporas com queixo pontudo
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(21, -26, 22, -6);
    ctx.lineTo(18, 10);
    ctx.quadraticCurveTo(8, 22, 0, 24);
    ctx.quadraticCurveTo(-8, 22, -18, 10);
    ctx.lineTo(-22, -6);
    ctx.quadraticCurveTo(-21, -26, 0, -28);
    ctx.closePath();
    const hg = ctx.createRadialGradient(-5, -14, 4, 0, -4, 26);
    hg.addColorStop(0, skinHi); hg.addColorStop(0.55, skinMain); hg.addColorStop(1, skinLo);
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.2);

    // Tufos desgrenhados ou capuz/capacete improvisado
    if (tr.isArmored) {
      // Elmo enferrujado amassado
      ctx.beginPath();
      ctx.arc(0, -16, 20, Math.PI * 1.04, Math.PI * 1.96);
      ctx.lineTo(20, -13); ctx.lineTo(-20, -13); ctx.closePath();
      ctx.fillStyle = "#52525b"; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.fillStyle = "#a16207"; ctx.fillRect(-18, -17, 36, 4);
    } else {
      ctx.fillStyle = "#261c16";
      ctx.beginPath();
      ctx.moveTo(-14, -22); ctx.lineTo(-8, -36); ctx.lineTo(-2, -26);
      ctx.lineTo(4, -38); ctx.lineTo(10, -25); ctx.lineTo(15, -32); ctx.lineTo(14, -20);
      ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.6);
    }

    // Sobrancelhas inclinadas maliciosas
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-17, -14); ctx.lineTo(-5, -8);
    ctx.moveTo(17, -14); ctx.lineTo(5, -8);
    ctx.stroke();

    // Olhos grandes amarelos/vermelhos arregalados
    drawGlowingEye(ctx, -10.5, -6, 5.2, 4.0, tr.aura ? tr.eye : (tr.variant % 2 === 0 ? "#fde047" : "#ef4444"), false);
    drawGlowingEye(ctx, 10.5, -6, 5.2, 4.0, tr.aura ? tr.eye : (tr.variant % 2 === 0 ? "#fde047" : "#ef4444"), false);

    // Nariz adunco comprido e verruguento
    ctx.beginPath();
    ctx.moveTo(-4, -5);
    ctx.quadraticCurveTo(-7, 6, 0, 12);
    ctx.quadraticCurveTo(7, 6, 4, -5);
    ctx.closePath();
    ctx.fillStyle = skinHi; ctx.fill(); inkStroke(ctx, 1.9);
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.arc(-2.4, 7, 1.3, 0, Math.PI * 2); ctx.arc(2.4, 7, 1.3, 0, Math.PI * 2); ctx.fill();

    // Sorriso largo de orelha a orelha cheio de dentes irregulares
    ctx.beginPath();
    ctx.moveTo(-15, 10);
    ctx.quadraticCurveTo(0, 24, 15, 10);
    ctx.quadraticCurveTo(0, 15, -15, 10);
    ctx.closePath();
    ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.8);

    ctx.fillStyle = "#fef9c3";
    [-10, -5, 0, 5, 10].forEach((tx, i) => {
      const h = i % 2 === 0 ? 5.2 : 3.6;
      ctx.beginPath(); ctx.moveTo(tx - 1.8, 12); ctx.lineTo(tx, 12 + h); ctx.lineTo(tx + 1.8, 12); ctx.closePath(); ctx.fill();
    });

    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. KOBOLD / URD
        (Focinho reptiliano esguio, chifrinhos para trás, escamas & asas se Urd)
     -------------------------------------------------------------------------- */
  ARCHETYPES.kobold_drakekin = function (ctx, tr) {
    if (tr.isWinged) {
      drawBackWings(ctx, shadeHex(tr.skinDark, -0.1), false);
    }
    ctx.save();
    ctx.translate(64, 70);

    const scaleMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#a84420" : "#8c5a2b");
    const scaleHi = shadeHex(scaleMain, 0.34);
    const scaleLo = shadeHex(scaleMain, -0.40);

    // Ombros miúdos com túnica de armadilheiro e colar de ossinhos/dentes
    drawShoulders(ctx, "#4a3322", 30, 14);
    ctx.fillStyle = "#ede3cc";
    [-10, -5, 0, 5, 10].forEach((bx, i) => {
      const by = 18 + (2 - Math.abs(i - 2)) * 2.5;
      ctx.beginPath(); ctx.moveTo(bx - 2, by); ctx.lineTo(bx, by + 6); ctx.lineTo(bx + 2, by); ctx.closePath();
      ctx.fill(); inkStroke(ctx, 0.9);
    });

    // Chifres pequenos e delicados inclinados para trás + pequenas abas laterais
    drawHornsPair(ctx, { xBase: 9, yBase: -22, cx: 22, cy: -34, xTip: 28, yTip: -46, color: "#dfd5be" });
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -12); ctx.lineTo(dir * 28, -18); ctx.lineTo(dir * 22, -2); ctx.closePath();
      ctx.fillStyle = scaleLo; ctx.fill(); inkStroke(ctx, 1.6);
    });

    // Crânio dracônico compacto com focinho longo afunilado para frente/baixo
    const headPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.quadraticCurveTo(18, -24, 19, -4);
      ctx.lineTo(11, 20);
      ctx.quadraticCurveTo(0, 26, -11, 20);
      ctx.lineTo(-19, -4);
      ctx.quadraticCurveTo(-18, -24, 0, -28);
      ctx.closePath();
    };
    headPath();
    const kg = ctx.createLinearGradient(-19, -28, 19, 24);
    kg.addColorStop(0, scaleHi); kg.addColorStop(0.55, scaleMain); kg.addColorStop(1, scaleLo);
    ctx.fillStyle = kg; ctx.fill();
    ctx.save(); headPath(); ctx.clip(); drawScalesPatch(ctx, -20, -26, 40, 52, "rgba(22,13,8,0.28)"); ctx.restore();
    headPath();
    inkStroke(ctx, 2.2);

    // Crista nasal clara + narinas na ponta do focinho
    ctx.strokeStyle = scaleHi; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 12); ctx.stroke();
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.arc(-4.2, 13, 1.6, 0, Math.PI * 2); ctx.arc(4.2, 13, 1.6, 0, Math.PI * 2); ctx.fill();

    // Mandíbula esperta com presinhas afiadas
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(-11, 17); ctx.quadraticCurveTo(0, 22, 11, 17); ctx.stroke();
    drawFangs(ctx, 18, 6.5, 5.5, false);

    // Olhos grandes e espertos de réptil (pupila vertical)
    drawGlowingEye(ctx, -9.5, -7, 5.0, 3.8, tr.aura ? tr.eye : "#facc15", true);
    drawGlowingEye(ctx, 9.5, -7, 5.0, 3.8, tr.aura ? tr.eye : "#facc15", true);

    // Bandana/lenço de minerador opcional em variantes ímpares
    if (tr.variant % 2 === 1) {
      ctx.fillStyle = "#dc2626";
      ctx.beginPath(); ctx.moveTo(-16, 16); ctx.lineTo(16, 16); ctx.lineTo(0, 30); ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.6);
    }
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. HOBGOBLIN SOLDADO / CAPITÃO
        (Pele carmesim-laranja, disciplina marcial, elmo emplumado & lamelar)
     -------------------------------------------------------------------------- */
  ARCHETYPES.hobgoblin_soldier = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = tr.aura ? tr.skin : "#b84326";
    const skinHi = shadeHex(skinMain, 0.30);
    const skinLo = shadeHex(skinMain, -0.38);
    const armorCol = "#333942";
    const plumeCol = tr.isCrowned || tr.crNum >= 3 ? "#eab308" : "#dc2626";

    // Ombreiras lamelares segmentadas de legião hobgoblin
    drawCollarArmor(ctx, 10, armorCol, "#dc2626");
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    [22, 32, 42].forEach((y) => {
      ctx.beginPath(); ctx.moveTo(-36, y); ctx.lineTo(-14, y - 4); ctx.moveTo(36, y); ctx.lineTo(14, y - 4); ctx.stroke();
    });

    // Orelhas pontudas firmes saindo sob o elmo
    drawPointedEars(ctx, 18, -8, 34, -18, skinMain, skinLo);

    // Rosto largo e severo com mandíbula quadrada
    ctx.beginPath();
    ctx.moveTo(0, -28); ctx.lineTo(19, -18); ctx.lineTo(20, 6);
    ctx.lineTo(13, 22); ctx.lineTo(0, 26); ctx.lineTo(-13, 22);
    ctx.lineTo(-20, 6); ctx.lineTo(-19, -18); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -20, -28, 20, 26, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Elmo militar estilo kabuto/legionário com crista alta emplumada
    ctx.beginPath();
    ctx.moveTo(-4, -30); ctx.quadraticCurveTo(0, -54, 18, -44);
    ctx.quadraticCurveTo(10, -34, 6, -28); ctx.closePath();
    ctx.fillStyle = plumeCol; ctx.fill(); inkStroke(ctx, 1.8);

    ctx.beginPath();
    ctx.moveTo(-24, -12);
    ctx.quadraticCurveTo(-22, -34, 0, -35);
    ctx.quadraticCurveTo(22, -34, 24, -12);
    ctx.lineTo(16, -15);
    ctx.lineTo(0, -10);
    ctx.lineTo(-16, -15);
    ctx.closePath();
    ctx.fillStyle = "#525b68"; ctx.fill(); inkStroke(ctx, 2.2);

    // Ornamento frontal em V no elmo
    ctx.strokeStyle = "#d4a443"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-10, -28); ctx.lineTo(0, -19); ctx.lineTo(10, -28); ctx.stroke();

    // Nariz achatado azulado/escuro (detalhe clássico de Hobgoblin D&D!)
    ctx.beginPath();
    ctx.moveTo(-4, -6); ctx.lineTo(4, -6); ctx.lineTo(6, 5); ctx.lineTo(0, 8); ctx.lineTo(-6, 5); ctx.closePath();
    ctx.fillStyle = "#4c5a70"; ctx.fill(); inkStroke(ctx, 1.6);

    // Bigode escuro disciplinado + presas inferiores discretas
    ctx.beginPath();
    ctx.moveTo(-14, 15); ctx.quadraticCurveTo(0, 7, 14, 15);
    ctx.quadraticCurveTo(0, 13, -14, 15); ctx.closePath();
    ctx.fillStyle = "#1c1614"; ctx.fill();
    drawFangs(ctx, 17, 7, 5, true);

    // Sobrancelhas pesadas + olhar estratégico severo
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-16, -11); ctx.lineTo(-4, -8); ctx.moveTo(16, -11); ctx.lineTo(4, -8); ctx.stroke();
    drawGlowingEye(ctx, -9.5, -5, 4.2, 2.8, tr.aura ? tr.eye : "#fde047", false);
    drawGlowingEye(ctx, 9.5, -5, 4.2, 2.8, tr.aura ? tr.eye : "#fde047", false);
    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. ORC / OROG / MEIO-ORC / TANARUKK
        (Mandíbula enorme, presas inferiores proeminentes, coque & ombreira de ferro)
     -------------------------------------------------------------------------- */
  ARCHETYPES.orc_orog = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#536e42" : "#646e5e");
    const skinHi = shadeHex(skinMain, 0.30);
    const skinLo = shadeHex(skinMain, -0.38);

    // Coque guerreiro alto atrás da cabeça
    ctx.beginPath();
    ctx.moveTo(-7, -28); ctx.quadraticCurveTo(-12, -46, 0, -48);
    ctx.quadraticCurveTo(12, -46, 7, -28); ctx.closePath();
    ctx.fillStyle = "#1c1614"; ctx.fill(); inkStroke(ctx, 1.9);
    ctx.fillStyle = "#dc2626"; ctx.fillRect(-6, -34, 12, 4);

    // Ombros largos com ombreira cravejada de guerra
    drawShoulders(ctx, tr.isArmored ? "#475569" : "#4a2e1b", 44, 6);
    [-32, 32].forEach((sx) => {
      ctx.beginPath(); ctx.moveTo(sx - 4, 14); ctx.lineTo(sx + (sx < 0 ? -7 : 7), 2); ctx.lineTo(sx + 4, 14); ctx.closePath();
      ctx.fillStyle = "#cbd5e1"; ctx.fill(); inkStroke(ctx, 1.6);
    });

    // Orelhas pontudas grossas
    drawPointedEars(ctx, 19, -8, 33, -18, skinMain, skinLo);

    // Crânio pesado + maxilar extremamente largo de Orc
    ctx.beginPath();
    ctx.moveTo(0, -31);
    ctx.quadraticCurveTo(21, -28, 22, -6);
    ctx.lineTo(24, 12);
    ctx.quadraticCurveTo(18, 28, 0, 30);
    ctx.quadraticCurveTo(-18, 28, -24, 12);
    ctx.lineTo(-22, -6);
    ctx.quadraticCurveTo(-21, -28, 0, -31);
    ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -24, -30, 24, 30, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Pintura de guerra tribal (variante par) ou elmo aberto Orog (armored)
    if (tr.isArmored) {
      ctx.beginPath();
      ctx.arc(0, -14, 21.5, Math.PI * 1.02, Math.PI * 1.98);
      ctx.lineTo(22, -10); ctx.lineTo(0, -16); ctx.lineTo(-22, -10); ctx.closePath();
      ctx.fillStyle = "#52525b"; ctx.fill(); inkStroke(ctx, 2.0);
    } else if (tr.variant % 2 === 0) {
      ctx.fillStyle = "rgba(185, 28, 28, 0.72)";
      ctx.fillRect(-19, -11, 38, 8);
    }

    // Arcada superciliar espessa + olhos ferozes
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3.0;
    ctx.beginPath(); ctx.moveTo(-18, -14); ctx.lineTo(-4, -9); ctx.moveTo(18, -14); ctx.lineTo(4, -9); ctx.stroke();
    drawGlowingEye(ctx, -10, -7, 4.4, 3.0, tr.aura ? tr.eye : "#ef4444", false);
    drawGlowingEye(ctx, 10, -7, 4.4, 3.0, tr.aura ? tr.eye : "#ef4444", false);

    // Nariz largo arrebitado com argola opcional
    ctx.beginPath();
    ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.lineTo(8, 7); ctx.lineTo(-8, 7); ctx.closePath();
    ctx.fillStyle = skinLo; ctx.fill(); inkStroke(ctx, 1.6);
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.arc(-3.5, 4.5, 1.8, 0, Math.PI * 2); ctx.arc(3.5, 4.5, 1.8, 0, Math.PI * 2); ctx.fill();

    // Boca rosnando com 2 PRESAS INFERIORES COLOSSAIS apontando para cima!
    ctx.beginPath();
    ctx.moveTo(-16, 17); ctx.quadraticCurveTo(0, 12, 16, 17);
    ctx.quadraticCurveTo(0, 24, -16, 17); ctx.closePath();
    ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.9);

    [-11, 11].forEach((tx, idx) => {
      const tipY = idx === 0 && tr.scarStyle === 1 ? 6 : 1; // presa lascada opcional
      ctx.beginPath();
      ctx.moveTo(tx - 3.6, 19);
      ctx.quadraticCurveTo(tx + (tx < 0 ? -4 : 4), 10, tx, tipY);
      ctx.quadraticCurveTo(tx + (tx < 0 ? 1 : -1), 10, tx + 3.4, 19);
      ctx.closePath();
      ctx.fillStyle = "#f5ecd2"; ctx.fill(); inkStroke(ctx, 1.7);
    });

    // Anel metálico na presa direita
    if (tr.variant === 1) {
      ctx.fillStyle = "#d4a443";
      ctx.fillRect(8.2, 11, 5.4, 3);
    }

    drawScarOverlay(ctx, tr);
    if (tr.isCrowned) drawPortraitCrown(ctx, -36, "#d4a443");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. BUGURSO (BUGBEAR)
        (Pelagem espessa cor de cobre/marrom, orelhas goblinoides, focinho largo)
     -------------------------------------------------------------------------- */
  ARCHETYPES.bugbear_brute = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const furMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#7c4b27" : "#5e412c");
    const furHi = shadeHex(furMain, 0.30);
    const furLo = shadeHex(furMain, -0.40);

    // Ombros enormes felpudos com couro rústico e espinhos
    drawFurTufts(ctx, 0, 18, 42, 16, furLo);
    drawShoulders(ctx, "#3d281c", 45, 4);

    // Juba selvagem ao redor da face
    drawManeRing(ctx, 0, -4, 24, 35, 14, furLo);

    // Orelhas pontudas compridas e peludas saindo pelas laterais
    drawPointedEars(ctx, 18, -14, 42, -32, furMain, "#5c2e2b");

    // Cabeça larga e brutal de híbrido urso-goblin
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.quadraticCurveTo(25, -26, 26, 0);
    ctx.quadraticCurveTo(22, 22, 10, 28);
    ctx.lineTo(-10, 28);
    ctx.quadraticCurveTo(-22, 22, -26, 0);
    ctx.quadraticCurveTo(-25, -26, 0, -30);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -2, 27, { skinLight: furHi, skin: furMain, skinDark: furLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Focinho largo e achatado de urso
    ctx.beginPath(); ctx.ellipse(0, 12, 14.5, 11, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#b88962"; ctx.fill(); inkStroke(ctx, 1.9);

    ctx.beginPath();
    ctx.moveTo(-7, 4); ctx.lineTo(7, 4); ctx.quadraticCurveTo(5, 11, 0, 11); ctx.quadraticCurveTo(-5, 11, -7, 4); ctx.closePath();
    ctx.fillStyle = "#1c1210"; ctx.fill();

    // Rosnado feroz com caninos superiores e inferiores
    ctx.beginPath(); ctx.ellipse(0, 18, 10.5, 5.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.6);
    drawFangs(ctx, 13, 7, 6.2, false);
    drawFangs(ctx, 23, 6, 5.0, true);

    // Sobrancelhas enormes peludas + olhos ferozes
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(-19, -13); ctx.lineTo(-5, -8); ctx.moveTo(19, -13); ctx.lineTo(5, -8); ctx.stroke();
    drawGlowingEye(ctx, -10.5, -5, 4.6, 3.2, tr.aura ? tr.eye : "#f59e0b", false);
    drawGlowingEye(ctx, 10.5, -5, 4.6, 3.2, tr.aura ? tr.eye : "#f59e0b", false);
    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. GNOLL / FLIND
        (Cabeça de hiena manchada, moicano eriçado, colar de ossos & armadura)
     -------------------------------------------------------------------------- */
  ARCHETYPES.gnoll_flind = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isFlind = tr.crNum >= 5 || tr.isCrowned;
    const coatMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#b88e50" : "#967448");
    const coatHi = shadeHex(coatMain, 0.30);
    const coatLo = shadeHex(coatMain, -0.40);
    const maneCol = "#261914";

    // Moicano/crina selvagem espessa erguida atrás da cabeça
    ctx.beginPath();
    ctx.moveTo(-18, -14); ctx.lineTo(-14, -40); ctx.lineTo(-5, -32);
    ctx.lineTo(0, -48); ctx.lineTo(5, -32); ctx.lineTo(14, -40);
    ctx.lineTo(18, -14); ctx.closePath();
    ctx.fillStyle = isFlind ? "#7f1d1d" : maneCol;
    ctx.fill(); inkStroke(ctx, 2.0);

    // Ombros com placas de sucata e colar de ossos/crânios
    drawShoulders(ctx, isFlind ? "#3f3f46" : "#4a2e1d", 42, 6);
    ctx.fillStyle = "#ede3cc";
    [-16, -8, 0, 8, 16].forEach((bx, i) => {
      const by = 22 + (2 - Math.abs(i - 2)) * 3;
      rrPath(ctx, bx - 3, by, 6, 10, 2);
      ctx.fill(); inkStroke(ctx, 1.3);
    });

    // Orelhas grandes arredondadas de hiena (uma com entalhe)
    drawRoundEars(ctx, 22, -24, 10.5, coatMain, maneCol);

    // Crânio de hiena-humanoide feroz com manchas
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(23, -22, 23, 0);
    ctx.lineTo(15, 25);
    ctx.quadraticCurveTo(0, 31, -15, 25);
    ctx.lineTo(-23, 0);
    ctx.quadraticCurveTo(-23, -22, 0, -28);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -2, 26, { skinLight: coatHi, skin: coatMain, skinDark: coatLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Manchas escuras nas bochechas e testa
    ctx.fillStyle = maneCol;
    [[-14, -14, 2.8], [14, -14, 2.6], [-17, 2, 2.8], [17, 3, 2.5], [0, -20, 2.8]].forEach(([sx, sy, sr]) => {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    });

    // Focinho escuro alongado + boca escancarada babando/rosnando
    ctx.beginPath(); ctx.ellipse(0, 14, 14, 12, 0, 0, Math.PI * 2);
    ctx.fillStyle = maneCol; ctx.fill(); inkStroke(ctx, 1.9);

    ctx.beginPath();
    ctx.moveTo(-11, 15); ctx.quadraticCurveTo(0, 29, 11, 15); ctx.quadraticCurveTo(0, 12, -11, 15); ctx.closePath();
    ctx.fillStyle = "#5c111e"; ctx.fill(); inkStroke(ctx, 1.6);

    // Dentes pontiagudos de carnificina
    drawFangs(ctx, 14, 7.5, 6.5, false);
    drawFangs(ctx, 24, 5.5, 4.5, true);

    // Trufa negra
    ctx.beginPath(); ctx.ellipse(0, 8, 6, 3.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#120c0a"; ctx.fill();

    // Olhos vermelhos/âmbar insanos (frenesi de Yeenoghu!)
    drawGlowingEye(ctx, -10.5, -7, 4.6, 3.2, isFlind ? "#ef4444" : (tr.aura ? tr.eye : "#fde047"), true);
    drawGlowingEye(ctx, 10.5, -7, 4.6, 3.2, isFlind ? "#ef4444" : (tr.aura ? tr.eye : "#fde047"), true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. POVO-LAGARTO / YUAN-TI / TROGLODITA / REPTANTE
        (Caster/Ímpar = Yuan-Ti ofídio com cocar dourado; Par = Povo-Lagarto guerreiro)
     -------------------------------------------------------------------------- */
  ARCHETYPES.lizardfolk_yuanti = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isYuanTi = tr.isCaster || tr.variant % 2 === 1;

    if (isYuanTi) {
      // YUAN-TI — Rosto ofídio elegante, capelo/cocar egípcio-serpentino dourado e língua bifurcada
      const skinCol = tr.aura ? tr.skin : "#5e8c58";
      const skinHi = shadeHex(skinCol, 0.34);
      const skinLo = shadeHex(skinCol, -0.38);

      // Capelo / cocar cerimonial listrado ouro e esmeralda
      ctx.beginPath();
      ctx.moveTo(-36, 38);
      ctx.bezierCurveTo(-44, -8, -32, -38, 0, -42);
      ctx.bezierCurveTo(32, -38, 44, -8, 36, 38);
      ctx.closePath();
      ctx.fillStyle = "#065f46"; ctx.fill(); inkStroke(ctx, 2.2);

      // Listras douradas no cocar
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.6;
      [-24, -12, 0, 12, 24].forEach((y) => {
        ctx.beginPath(); ctx.moveTo(-32, y); ctx.lineTo(32, y); ctx.stroke();
      });

      drawCollarArmor(ctx, 12, "#064e3b", "#eab308");

      // Rosto afilado escamado
      const facePath = () => {
        ctx.beginPath();
        ctx.moveTo(0, -28); ctx.quadraticCurveTo(18, -24, 17, -4);
        ctx.lineTo(11, 15); ctx.lineTo(0, 21); ctx.lineTo(-11, 15);
        ctx.lineTo(-17, -4); ctx.quadraticCurveTo(-18, -24, 0, -28); ctx.closePath();
      };
      facePath();
      ctx.fillStyle = drawHeadGrad(ctx, -18, -28, 18, 22, { skinLight: skinHi, skin: skinCol, skinDark: skinLo });
      ctx.fill();
      ctx.save(); facePath(); ctx.clip(); drawScalesPatch(ctx, -18, -26, 36, 48, "rgba(255,255,255,0.22)"); ctx.restore();
      facePath();
      inkStroke(ctx, 2.1);

      // Adorno de serpente dourada na testa
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(5, -24); ctx.lineTo(0, -18); ctx.lineTo(-5, -24); ctx.closePath();
      ctx.fillStyle = "#eab308"; ctx.fill(); inkStroke(ctx, 1.4);

      // Língua bifurcada escarlate
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 1.8; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 13); ctx.lineTo(0, 25); ctx.lineTo(-3.5, 29);
      ctx.moveTo(0, 25); ctx.lineTo(3.5, 29); ctx.stroke();

      drawGlowingEye(ctx, -7.5, -8, 4.6, 2.8, tr.aura ? tr.eye : "#fde047", true);
      drawGlowingEye(ctx, 7.5, -8, 4.6, 2.8, tr.aura ? tr.eye : "#fde047", true);
      ctx.restore();
      return;
    }

    // POVO-LAGARTO / TROGLODITA — Crista dorsal de espinhos/penas, focinho reptiliano e colar de dentes
    const lizMain = tr.aura ? tr.skin : "#3c6e47";
    const lizHi = shadeHex(lizMain, 0.32);
    const lizLo = shadeHex(lizMain, -0.40);

    // Crista de espinhos e penas tribais atrás da cabeça
    ctx.beginPath();
    ctx.moveTo(-22, -8); ctx.lineTo(-32, -28); ctx.lineTo(-14, -22);
    ctx.lineTo(-12, -44); ctx.lineTo(-2, -28); ctx.lineTo(0, -48);
    ctx.lineTo(2, -28); ctx.lineTo(12, -44); ctx.lineTo(14, -22);
    ctx.lineTo(32, -28); ctx.lineTo(22, -8); ctx.closePath();
    ctx.fillStyle = tr.accent; ctx.fill(); inkStroke(ctx, 1.9);

    drawShoulders(ctx, lizLo, 38, 10);

    // Peitoral de couro e ossos amarrados
    ctx.strokeStyle = "#ede3cc"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-22, 18); ctx.quadraticCurveTo(0, 34, 22, 18); ctx.stroke();

    // Cabeça reptiliana alongada com mandíbula forte
    const headPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -28); ctx.lineTo(20, -14); ctx.lineTo(20, 6);
      ctx.lineTo(13, 24); ctx.quadraticCurveTo(0, 29, -13, 24);
      ctx.lineTo(-20, 6); ctx.lineTo(-20, -14); ctx.closePath();
    };
    headPath();
    ctx.fillStyle = drawHeadGrad(ctx, -20, -28, 20, 28, { skinLight: lizHi, skin: lizMain, skinDark: lizLo });
    ctx.fill();
    ctx.save(); headPath(); ctx.clip(); drawScalesPatch(ctx, -20, -28, 40, 56); ctx.restore();
    headPath();
    inkStroke(ctx, 2.3);

    // Pintura de guerra branca no focinho
    ctx.strokeStyle = "rgba(245, 240, 224, 0.72)"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-12, 2); ctx.lineTo(-5, 6); ctx.moveTo(12, 2); ctx.lineTo(5, 6); ctx.stroke();

    // Narinas + linha bucal dentada
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.arc(-5, 13, 1.7, 0, Math.PI * 2); ctx.arc(5, 13, 1.7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-13, 19); ctx.quadraticCurveTo(0, 24, 13, 19); ctx.stroke();
    drawFangs(ctx, 19, 8, 5, false);

    drawGlowingEye(ctx, -10, -7, 4.6, 3.0, tr.aura ? tr.eye : "#facc15", true);
    drawGlowingEye(ctx, 10, -7, 4.6, 3.0, tr.aura ? tr.eye : "#facc15", true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. ELFO / DROW / ELADRIN / SHADAR-KAI
        (Orelhas compridas pontudas, cabelos esvoaçantes, diadema & feições finas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.elf_drow = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const isDrow = tr.element === "necrotic" || tr.variant === 1 || tr.variant === 4;
    const skinMain = isDrow ? "#3b364a" : (tr.variant === 2 ? "#c99a6b" : "#f0d3bc");
    const skinHi = shadeHex(skinMain, 0.25);
    const skinLo = shadeHex(skinMain, -0.32);
    const hairCol = isDrow ? "#eef2f7" : (tr.variant === 0 ? "#e2b857" : (tr.variant === 2 ? "#4a2511" : "#2f855a"));
    const tunicCol = isDrow ? "#311847" : (tr.variant === 2 ? "#1e4d36" : "#1e3a5f");
    const trimCol = isDrow ? "#c0c8d4" : "#eab308";

    // Cabelo longo fluido caindo sobre os ombros
    ctx.beginPath();
    ctx.moveTo(-26, 46);
    ctx.bezierCurveTo(-34, 10, -30, -34, 0, -40);
    ctx.bezierCurveTo(30, -34, 34, 10, 26, 46);
    ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 2.1);

    // Gola alta élfica com bordado foliar
    drawCollarArmor(ctx, 12, tunicCol, trimCol);

    // Orelhas longas e esguias apontando para fora e para cima
    drawPointedEars(ctx, 15, -10, 38, -24, skinMain, skinLo);

    // Rosto esbelto e anguloso de elfo
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(18, -26, 17, -6);
    ctx.lineTo(11, 12);
    ctx.quadraticCurveTo(0, 20, -11, 12);
    ctx.lineTo(-17, -6);
    ctx.quadraticCurveTo(-18, -26, 0, -28);
    ctx.closePath();
    const fg = ctx.createRadialGradient(-5, -14, 3, 0, -6, 24);
    fg.addColorStop(0, skinHi); fg.addColorStop(0.55, skinMain); fg.addColorStop(1, skinLo);
    ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.1);

    // Franja elegante emoldurando o rosto
    ctx.beginPath();
    ctx.moveTo(-18, -12); ctx.quadraticCurveTo(-8, -26, 0, -18);
    ctx.quadraticCurveTo(8, -26, 18, -12);
    ctx.quadraticCurveTo(16, -32, 0, -34);
    ctx.quadraticCurveTo(-16, -32, -18, -12);
    ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.6);

    // Diadema élfico fino com gema na testa
    ctx.strokeStyle = trimCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-16, -21); ctx.quadraticCurveTo(0, -16, 16, -21); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -23); ctx.lineTo(3.5, -18); ctx.lineTo(0, -13); ctx.lineTo(-3.5, -18); ctx.closePath();
    ctx.fillStyle = isDrow ? "#ef4444" : "#38bdf8"; ctx.fill(); inkStroke(ctx, 1.0);

    // Olhos amendoados luminosos
    const eyeCol = tr.aura ? tr.eye : (isDrow ? "#f43f5e" : (tr.variant === 2 ? "#22c55e" : "#38bdf8"));
    drawGlowingEye(ctx, -7, -8, 4.4, 2.6, eyeCol, false);
    drawGlowingEye(ctx, 7, -8, 4.4, 2.6, eyeCol, false);

    // Nariz fino e boca serena
    ctx.strokeStyle = skinLo; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(-1, 2); ctx.lineTo(1, 2); ctx.stroke();
    ctx.strokeStyle = isDrow ? "#1e1424" : "#8c4a4a"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(-5, 8); ctx.quadraticCurveTo(0, 10.5, 5, 8); ctx.stroke();

    if (tr.isCrowned) drawPortraitCrown(ctx, -38, trimCol);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. ANÃO / DUERGAR
        (Barba trançada com anéis rúnicos, ombreiras maciças & elmo geométrico)
     -------------------------------------------------------------------------- */
  ARCHETYPES.dwarf_duergar = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isDuergar = tr.variant === 3 || tr.element === "necrotic" || tr.element === "psychic";
    const skinMain = isDuergar ? "#737b86" : "#dfaa86";
    const skinHi = shadeHex(skinMain, 0.25);
    const skinLo = shadeHex(skinMain, -0.34);
    const beardCol = isDuergar ? "#cbd5e1" : (tr.variant % 2 === 0 ? "#9a3412" : "#3f2e21");
    const beardLo = shadeHex(beardCol, -0.36);

    // Ombros extremamente largos e blindados com gravuras geométricas
    drawCollarArmor(ctx, 8, isDuergar ? "#334155" : "#64748b", "#d4a443");

    // Rosto largo robusto
    rrPath(ctx, -20, -28, 40, 40, 10);
    ctx.fillStyle = drawHeadGrad(ctx, -20, -28, 20, 12, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Elmo anão geométrico com guarda nasal (ou calva rúnica no Duergar)
    if (!isDuergar || tr.isArmored) {
      ctx.beginPath();
      ctx.moveTo(-23, -12);
      ctx.quadraticCurveTo(-22, -36, 0, -37);
      ctx.quadraticCurveTo(22, -36, 23, -12);
      ctx.lineTo(4, -12);
      ctx.lineTo(3, 1);
      ctx.lineTo(-3, 1);
      ctx.lineTo(-4, -12);
      ctx.closePath();
      ctx.fillStyle = isDuergar ? "#475569" : "#94a3b8";
      ctx.fill(); inkStroke(ctx, 2.2);

      // Faixa dourada com padrão geométrico anão
      ctx.fillStyle = "#d4a443";
      ctx.fillRect(-21, -18, 42, 5);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.4;
      ctx.strokeRect(-21, -18, 42, 5);
    }

    // Sobrancelhas super espessas e nariz largo redondo
    ctx.fillStyle = beardCol;
    rrPath(ctx, -17, -13, 13, 4.5, 2); ctx.fill(); inkStroke(ctx, 1.3);
    rrPath(ctx, 4, -13, 13, 4.5, 2); ctx.fill(); inkStroke(ctx, 1.3);

    drawGlowingEye(ctx, -9.5, -6, 3.8, 2.8, isDuergar ? "#38bdf8" : (tr.aura ? tr.eye : "#fef3c7"), false);
    drawGlowingEye(ctx, 9.5, -6, 3.8, 2.8, isDuergar ? "#38bdf8" : (tr.aura ? tr.eye : "#fef3c7"), false);

    // Barba monumental dividida em 3 tranças com anéis dourados!
    ctx.beginPath();
    ctx.moveTo(-21, -2);
    ctx.lineTo(-24, 24);
    ctx.lineTo(-14, 42);
    ctx.lineTo(-7, 30);
    ctx.lineTo(0, 46);
    ctx.lineTo(7, 30);
    ctx.lineTo(14, 42);
    ctx.lineTo(24, 24);
    ctx.lineTo(21, -2);
    ctx.quadraticCurveTo(0, 10, -21, -2);
    ctx.closePath();
    const bg = ctx.createLinearGradient(0, 0, 0, 46);
    bg.addColorStop(0, beardCol); bg.addColorStop(1, beardLo);
    ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.2);

    // Tramas de trança e anéis metálicos dourados na barba
    ctx.strokeStyle = beardLo; ctx.lineWidth = 1.5;
    [-14, 0, 14].forEach((bx) => {
      ctx.beginPath(); ctx.moveTo(bx, 14); ctx.lineTo(bx, 38); ctx.stroke();
      ctx.fillStyle = "#d4a443";
      ctx.fillRect(bx - 4, 24, 8, 4.5);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.2;
      ctx.strokeRect(bx - 4, 24, 8, 4.5);
    });

    // Bigode volumoso varrendo para os lados + nariz largo por cima
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(-10, -1, -24, 6, -24, 16);
    ctx.quadraticCurveTo(-12, 16, 0, 9);
    ctx.quadraticCurveTo(12, 16, 24, 16);
    ctx.bezierCurveTo(24, 6, 10, -1, 0, 2);
    ctx.closePath();
    ctx.fillStyle = beardCol; ctx.fill(); inkStroke(ctx, 1.9);

    ctx.beginPath(); ctx.ellipse(0, 1, 6.8, 5.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = skinHi; ctx.fill(); inkStroke(ctx, 1.7);

    if (tr.isCrowned) drawPortraitCrown(ctx, -38, "#eab308");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. HALFLING / GNOMO / SVIRFNEBLIN
         (Par = Halfling acolhedor de cachos e capa; Ímpar = Gnomo excêntrico c/ óculos)
     -------------------------------------------------------------------------- */
  ARCHETYPES.halfling_gnome = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const isGnome = tr.variant % 2 === 1;
    const skinMain = tr.aura ? tr.skin : (isGnome && tr.variant === 3 ? "#8b929e" : "#f0c9a8");
    const skinHi = shadeHex(skinMain, 0.25);
    const skinLo = shadeHex(skinMain, -0.32);
    const hairCol = isGnome ? (tr.variant === 3 ? "#cbd5e1" : "#e67e22") : "#5c341d";
    const cloakCol = isGnome ? "#581c87" : "#2f6b3e";

    // Capa de viajante / avental de artífice com broche dourado
    drawShoulders(ctx, cloakCol, 32, 12);
    ctx.beginPath();
    ctx.moveTo(-14, 14); ctx.lineTo(0, 28); ctx.lineTo(14, 14); ctx.closePath();
    ctx.fillStyle = "#f4ebd7"; ctx.fill(); inkStroke(ctx, 1.6);
    ctx.beginPath(); ctx.arc(0, 22, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = "#eab308"; ctx.fill(); inkStroke(ctx, 1.3);

    // Orelhas levemente pontudas (maiores no gnomo)
    drawPointedEars(ctx, 16, -8, isGnome ? 32 : 26, isGnome ? -18 : -13, skinMain, skinLo);

    // Rosto expressivo e compacto
    ctx.beginPath(); ctx.ellipse(0, -8, 17, 19, 0, 0, Math.PI * 2);
    const fg = ctx.createRadialGradient(-5, -14, 3, 0, -8, 20);
    fg.addColorStop(0, skinHi); fg.addColorStop(0.55, skinMain); fg.addColorStop(1, skinLo);
    ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.1);

    if (isGnome) {
      // Cabelos arrepiados excêntricos de gnomo inventor
      ctx.beginPath();
      ctx.moveTo(-18, -14); ctx.lineTo(-28, -28); ctx.lineTo(-14, -26);
      ctx.lineTo(-12, -42); ctx.lineTo(-2, -30); ctx.lineTo(6, -44);
      ctx.lineTo(12, -28); ctx.lineTo(26, -32); ctx.lineTo(18, -14);
      ctx.quadraticCurveTo(0, -24, -18, -14); ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.9);

      // Óculos de latão de artífice apoiados na testa!
      ctx.strokeStyle = "#5c341d"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(-19, -20); ctx.lineTo(19, -20); ctx.stroke();
      [-8.5, 8.5].forEach((gx) => {
        ctx.beginPath(); ctx.arc(gx, -20, 6.2, 0, Math.PI * 2);
        ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 1.6);
        ctx.beginPath(); ctx.arc(gx, -20, 4.0, 0, Math.PI * 2);
        ctx.fillStyle = "#7dd3fc"; ctx.fill();
      });

      // Nariz bem proeminente + cavanhaque pontudo
      ctx.beginPath(); ctx.ellipse(0, -1, 5.8, 4.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = skinHi; ctx.fill(); inkStroke(ctx, 1.5);
      ctx.beginPath(); ctx.moveTo(-9, 9); ctx.lineTo(0, 22); ctx.lineTo(9, 9); ctx.quadraticCurveTo(0, 12, -9, 9); ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.5);
    } else {
      // Cabelo encaracolado fofo de Halfling
      ctx.fillStyle = hairCol;
      [[-14, -22, 8], [-6, -27, 9], [4, -28, 9], [13, -22, 8], [-17, -14, 6], [17, -14, 6]].forEach(([cx, cy, cr]) => {
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.5);
      });

      // Bochechas coradas + sorriso simpático
      ctx.fillStyle = "rgba(225, 90, 90, 0.25)";
      ctx.beginPath(); ctx.arc(-10, -1, 4.2, 0, Math.PI * 2); ctx.arc(10, -1, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#5c341d"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-6, 4); ctx.quadraticCurveTo(0, 9, 6, 4); ctx.stroke();
    }

    // Olhos grandes brilhantes e curiosos
    drawGlowingEye(ctx, -6.8, -8, 4.0, 3.4, tr.aura ? tr.eye : "#38bdf8", false);
    drawGlowingEye(ctx, 6.8, -8, 4.0, 3.4, tr.aura ? tr.eye : "#38bdf8", false);
    ctx.restore();
  };

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     11. TIEFLING / CAMBION
         (Chifres anelados curvados, olhos sem pupila luminosos & asas se Cambion)
     -------------------------------------------------------------------------- */
  ARCHETYPES.tiefling_cambion = function (ctx, tr) {
    if (tr.isWinged || tr.crNum >= 5) {
      drawBackWings(ctx, "#3d0e18", false);
    }
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#a32a36" : "#6b316e");
    const skinHi = shadeHex(skinMain, 0.30);
    const skinLo = shadeHex(skinMain, -0.40);
    const hairCol = "#1a141c";
    const hornCol = "#261d22";

    // Cabelo escuro elegante emoldurando os ombros
    ctx.beginPath();
    ctx.moveTo(-26, 44);
    ctx.bezierCurveTo(-32, 10, -28, -30, 0, -34);
    ctx.bezierCurveTo(28, -30, 32, 10, 26, 44);
    ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 2.0);

    // Gola alta aristocrática / traje de bruxo com broche infernal
    drawCollarArmor(ctx, 11, "#241422", "#d4a443");
    ctx.beginPath();
    ctx.moveTo(-18, 12); ctx.lineTo(-24, -4); ctx.lineTo(-10, 8);
    ctx.moveTo(18, 12); ctx.lineTo(24, -4); ctx.lineTo(10, 8);
    ctx.fillStyle = "#3b1322"; ctx.fill(); inkStroke(ctx, 1.8);

    // Chifres infernais longos, curvados e anelados saindo da testa
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 9, -22);
      ctx.bezierCurveTo(dir * 26, -32, dir * 42, -46, dir * 24, -56);
      ctx.bezierCurveTo(dir * 30, -44, dir * 22, -32, dir * 16, -15);
      ctx.closePath();
      ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 2.0);

      // Anéis/estrias horizontais nos chifres + aro dourado opcional
      ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 1.3;
      [[18, -28, 22, -24], [24, -36, 28, -32], [27, -44, 31, -41]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath(); ctx.moveTo(dir * x1, y1); ctx.lineTo(dir * x2, y2); ctx.stroke();
      });
    });

    // Orelhas pontudas finas
    drawPointedEars(ctx, 15, -8, 30, -18, skinMain, skinLo);

    // Rosto afilado e carismático
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(18, -26, 17, -4);
    ctx.lineTo(11, 14);
    ctx.quadraticCurveTo(0, 22, -11, 14);
    ctx.lineTo(-17, -4);
    ctx.quadraticCurveTo(-18, -26, 0, -28);
    ctx.closePath();
    const fg = ctx.createRadialGradient(-5, -14, 3, 0, -6, 24);
    fg.addColorStop(0, skinHi); fg.addColorStop(0.55, skinMain); fg.addColorStop(1, skinLo);
    ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.1);

    // Franja caída lateral
    ctx.beginPath();
    ctx.moveTo(-17, -14); ctx.quadraticCurveTo(-4, -26, 6, -16);
    ctx.quadraticCurveTo(14, -22, 17, -12); ctx.quadraticCurveTo(14, -30, 0, -30);
    ctx.quadraticCurveTo(-14, -30, -17, -14); ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.5);

    // Olhos monocromáticos luminosos sem pupila (traço clássico de Tiefling 5e!)
    const eyeCol = tr.aura ? tr.eye : (tr.variant % 2 === 0 ? "#fde047" : "#f8fafc");
    [-7.2, 7.2].forEach((ex) => {
      ctx.save();
      ctx.shadowColor = eyeCol; ctx.shadowBlur = 7;
      ctx.beginPath();
      ctx.moveTo(ex - 4.8, -7); ctx.quadraticCurveTo(ex, -11, ex + 4.8, -7);
      ctx.quadraticCurveTo(ex, -4, ex - 4.8, -7); ctx.closePath();
      ctx.fillStyle = eyeCol; ctx.fill();
      ctx.shadowBlur = 0;
      inkStroke(ctx, 1.2);
      ctx.restore();
    });

    // Sorriso confiante + caninos discretos
    ctx.strokeStyle = "#260c12"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, 8); ctx.quadraticCurveTo(0, 12, 6, 8); ctx.stroke();
    drawFangs(ctx, 9, 4, 3.5, false);

    if (tr.isCrowned) drawPortraitCrown(ctx, -36, "#eab308");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. DRACONATO / MEIO-DRAGÃO
         (Cabeça dracônica nobre, cristas/tentáculos ósseos & gorjal de guerra)
     -------------------------------------------------------------------------- */
  ARCHETYPES.dragonborn_halfdrag = function (ctx, tr) {
    if (tr.isWinged) {
      drawBackWings(ctx, tr.skinDark, false);
    }
    ctx.save();
    ctx.translate(64, 70);

    const scaleMain = tr.aura ? tr.skin : (tr.variant % 3 === 0 ? "#b91c1c" : (tr.variant % 3 === 1 ? "#c6923a" : "#1d4ed8"));
    const scaleHi = shadeHex(scaleMain, 0.34);
    const scaleLo = shadeHex(scaleMain, -0.40);
    const crestCol = shadeHex(scaleMain, -0.22);

    // Gorjal / armadura nobre de guerreiro draconato
    drawCollarArmor(ctx, 10, "#475569", "#eab308");

    // Cristas / dreads ósseos flexíveis caindo da nuca (marca visual do Draconato!)
    [-1, 1].forEach((dir) => {
      [[-24, -18, -36, -8, -30, 14], [-20, -24, -38, -28, -34, -4], [-14, -28, -30, -44, -22, -24]].forEach(([x0, y0, cx, cy, x1, y1]) => {
        ctx.beginPath();
        ctx.moveTo(dir * Math.abs(x0), y0);
        ctx.quadraticCurveTo(dir * Math.abs(cx), cy, dir * Math.abs(x1), y1);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 7.4; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = crestCol; ctx.lineWidth = 4.4; ctx.stroke();
      });
    });

    // Pescoço escamado com placas ventrais claras
    ctx.beginPath();
    ctx.moveTo(-16, 22); ctx.lineTo(-13, -4); ctx.lineTo(13, -4); ctx.lineTo(16, 22); ctx.closePath();
    ctx.fillStyle = scaleLo; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.fillStyle = "#e5d7b8";
    ctx.fillRect(-7, 6, 14, 15);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.2;
    [11, 16].forEach((y) => { ctx.beginPath(); ctx.moveTo(-7, y); ctx.lineTo(7, y); ctx.stroke(); });

    // Cabeça dracônica larga e orgulhosa
    const headPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.lineTo(20, -18);
      ctx.lineTo(22, 2);
      ctx.lineTo(15, 22);
      ctx.quadraticCurveTo(0, 28, -15, 22);
      ctx.lineTo(-22, 2);
      ctx.lineTo(-20, -18);
      ctx.closePath();
    };
    headPath();
    ctx.fillStyle = drawHeadGrad(ctx, -22, -32, 22, 26, { skinLight: scaleHi, skin: scaleMain, skinDark: scaleLo });
    ctx.fill();
    ctx.save(); headPath(); ctx.clip(); drawScalesPatch(ctx, -22, -30, 44, 58); ctx.restore();
    headPath();
    inkStroke(ctx, 2.3);

    // Crista nasal óssea + placas sobrancelares fortes
    ctx.beginPath();
    ctx.moveTo(-4, -26); ctx.lineTo(4, -26); ctx.lineTo(6, 10); ctx.lineTo(0, 15); ctx.lineTo(-6, 10); ctx.closePath();
    ctx.fillStyle = scaleHi; ctx.fill(); inkStroke(ctx, 1.5);

    // Narinas fumegantes + linha de mandíbula poderosa com presas
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.ellipse(-6.5, 11, 2.2, 1.5, -0.3, 0, Math.PI * 2); ctx.ellipse(6.5, 11, 2.2, 1.5, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(-14, 18); ctx.quadraticCurveTo(0, 23, 14, 18); ctx.stroke();
    drawFangs(ctx, 18, 8.5, 5.5, false);

    // Olhos dracônicos intensos
    drawGlowingEye(ctx, -10.5, -8, 4.8, 3.0, tr.aura ? tr.eye : "#fde047", true);
    drawGlowingEye(ctx, 10.5, -8, 4.8, 3.0, tr.aura ? tr.eye : "#fde047", true);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-17, -14); ctx.lineTo(-5, -10); ctx.moveTo(17, -14); ctx.lineTo(5, -10); ctx.stroke();

    if (tr.isCrowned) drawPortraitCrown(ctx, -38, "#eab308");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. GITHYANKI / GITHZERAI
         (Pele ocre-esverdeada, maçãs altas, nariz plano, orelhas finas & armadura astral)
     -------------------------------------------------------------------------- */
  ARCHETYPES.gith_warrior = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isGithzerai = !tr.isArmored && tr.variant % 2 === 1;
    const skinMain = tr.aura ? tr.skin : "#a8a34b";
    const skinHi = shadeHex(skinMain, 0.30);
    const skinLo = shadeHex(skinMain, -0.38);

    // Armadura astral ornamentada (Githyanki) ou manto monástico com faixas (Githzerai)
    if (isGithzerai) {
      drawShoulders(ctx, "#5c3b24", 36, 12);
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 4.0;
      ctx.beginPath(); ctx.moveTo(-20, 14); ctx.lineTo(0, 32); ctx.lineTo(20, 14); ctx.stroke();
    } else {
      drawCollarArmor(ctx, 10, "#94a3b8", "#b91c1c");
      // Gola astral pontiaguda atrás da nuca
      ctx.beginPath();
      ctx.moveTo(-26, 10); ctx.lineTo(-36, -18); ctx.lineTo(-16, -2);
      ctx.lineTo(16, -2); ctx.lineTo(36, -18); ctx.lineTo(26, 10); ctx.closePath();
      ctx.fillStyle = "#b91c1c"; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.0; ctx.stroke();
    }

    // Coque alto / trança guerreira (Githyanki)
    if (!isGithzerai) {
      ctx.beginPath();
      ctx.moveTo(-8, -28); ctx.quadraticCurveTo(-14, -48, 0, -50);
      ctx.quadraticCurveTo(14, -48, 8, -28); ctx.closePath();
      ctx.fillStyle = "#5c1a1a"; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.fillStyle = "#eab308"; ctx.fillRect(-7, -34, 14, 4);
    }

    // Orelhas finas muito pontudas e estriadas
    drawPointedEars(ctx, 14, -10, 36, -24, skinMain, skinLo);

    // Crânio esquálido e muito anguloso (maçãs altas + queixo fino)
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.quadraticCurveTo(18, -28, 17, -8);
    ctx.lineTo(20, 2);  // maçãs do rosto salientes
    ctx.lineTo(11, 17);
    ctx.lineTo(0, 24);
    ctx.lineTo(-11, 17);
    ctx.lineTo(-20, 2);
    ctx.lineTo(-17, -8);
    ctx.quadraticCurveTo(-18, -28, 0, -32);
    ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -20, -32, 20, 24, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Manchas sutis de pele + bochechas encovadas
    ctx.strokeStyle = skinLo; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-14, 6); ctx.lineTo(-7, 13);
    ctx.moveTo(14, 6); ctx.lineTo(7, 13);
    ctx.stroke();

    // Nariz plano e pequeno com narinas estreitas (marca anatômica dos Gith!)
    ctx.fillStyle = "#262312";
    ctx.beginPath();
    ctx.ellipse(-2.5, 2, 1.3, 2.2, -0.35, 0, Math.PI * 2);
    ctx.ellipse(2.5, 2, 1.3, 2.2, 0.35, 0, Math.PI * 2);
    ctx.fill();

    // Boca fina severa
    ctx.strokeStyle = "#262312"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(-8, 13); ctx.quadraticCurveTo(0, 11, 8, 13); ctx.stroke();

    // Tiara astral de prata (Githyanki) ou centelha psiônica na testa (Githzerai)
    if (isGithzerai) {
      drawSparkle(ctx, 0, -21, 5.2, "#e879f9");
    } else {
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-16, -21); ctx.lineTo(0, -16); ctx.lineTo(16, -21); ctx.stroke();
      ctx.fillStyle = "#dc2626";
      ctx.beginPath(); ctx.arc(0, -17, 3.2, 0, Math.PI * 2); ctx.fill();
    }

    // Olhos amarelos/psíquicos profundos
    drawGlowingEye(ctx, -7.5, -8, 4.4, 2.6, isGithzerai ? "#e879f9" : (tr.aura ? tr.eye : "#fde047"), false);
    drawGlowingEye(ctx, 7.5, -8, 4.4, 2.6, isGithzerai ? "#e879f9" : (tr.aura ? tr.eye : "#fde047"), false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. TABAXI / LEONINO
         (Par = Tabaxi ágil manchado com lenço e brinco; Ímpar = Leonino com juba e bronze)
     -------------------------------------------------------------------------- */
  ARCHETYPES.tabaxi_leonin = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isLeonin = tr.variant % 2 === 1;

    if (isLeonin) {
      // LEONINO — Guerreiro-leão orgulhoso com juba espessa trançada e ombreira de bronze
      const coat = tr.aura ? tr.skin : "#d6a44e";
      const maneCol = "#5c3014";

      drawCollarArmor(ctx, 12, "#854d0e", "#eab308");
      drawManeRing(ctx, 0, -6, 25, 39, 16, maneCol);

      // Contas douradas trançadas na juba
      ctx.fillStyle = "#eab308";
      [[-24, 10], [24, 10], [-20, 22], [20, 22]].forEach(([bx, by]) => {
        ctx.beginPath(); ctx.arc(bx, by, 3.0, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.0);
      });

      drawRoundEars(ctx, 18, -26, 7.2, coat, maneCol);

      // Face leonina humanoide nobre
      ctx.beginPath();
      ctx.moveTo(0, -28); ctx.quadraticCurveTo(20, -24, 20, -2);
      ctx.lineTo(14, 20); ctx.quadraticCurveTo(0, 26, -14, 20);
      ctx.lineTo(-20, -2); ctx.quadraticCurveTo(-20, -24, 0, -28); ctx.closePath();
      ctx.fillStyle = coat; ctx.fill(); inkStroke(ctx, 2.2);

      // Focinho claro + nariz escuro + presas firmes
      ctx.beginPath(); ctx.ellipse(0, 12, 11, 8.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#f2dfb8"; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-6, 4); ctx.lineTo(6, 4); ctx.lineTo(0, 10); ctx.closePath();
      ctx.fillStyle = "#2b1914"; ctx.fill(); inkStroke(ctx, 1.4);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, 15); ctx.moveTo(-8, 16); ctx.quadraticCurveTo(0, 20, 8, 16); ctx.stroke();

      drawGlowingEye(ctx, -9.5, -8, 4.6, 3.0, tr.aura ? tr.eye : "#fde047", true);
      drawGlowingEye(ctx, 9.5, -8, 4.6, 3.0, tr.aura ? tr.eye : "#fde047", true);
      drawScarOverlay(ctx, tr);
      ctx.restore();
      return;
    }

    // TABAXI — Felino humanoide ágil, rosetas de onça, brinco de ouro & lenço de explorador
    const furMain = tr.aura ? tr.skin : "#d99b43";
    const furHi = shadeHex(furMain, 0.30);
    const furLo = shadeHex(furMain, -0.38);

    drawShoulders(ctx, "#3f4f3c", 34, 12);

    // Lenço de explorador enrolado no pescoço
    ctx.beginPath();
    ctx.moveTo(-22, 14); ctx.quadraticCurveTo(0, 34, 22, 14);
    ctx.lineTo(18, 28); ctx.lineTo(0, 38); ctx.lineTo(-18, 28); ctx.closePath();
    ctx.fillStyle = "#b91c1c"; ctx.fill(); inkStroke(ctx, 1.9);

    // Orelhas pontudas felinas (com brinco dourado na direita)
    drawPointedEars(ctx, 10, -22, 24, -44, furMain, "#d48c94");
    ctx.beginPath(); ctx.arc(22, -28, 3.6, 0, Math.PI * 2);
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.0; ctx.stroke();

    // Cabeça felina elegante
    ctx.beginPath();
    ctx.moveTo(0, -28); ctx.quadraticCurveTo(20, -26, 22, -4);
    ctx.quadraticCurveTo(20, 12, 10, 20); ctx.quadraticCurveTo(0, 24, -10, 20);
    ctx.quadraticCurveTo(-20, 12, -22, -4); ctx.quadraticCurveTo(-20, -26, 0, -28); ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 24, { skinLight: furHi, skin: furMain, skinDark: furLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Rosetas de jaguar/ocelote na testa e bochechas
    ctx.strokeStyle = "#261810"; ctx.lineWidth = 1.6;
    [[-12, -16], [12, -16], [-15, 0], [15, 0], [0, -21]].forEach(([rx, ry]) => {
      ctx.beginPath(); ctx.arc(rx, ry, 2.8, 0, Math.PI * 2); ctx.stroke();
    });

    // Focinho claro + nariz rosado + bigodes
    ctx.beginPath(); ctx.ellipse(0, 11, 10, 7.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#f5ebd6"; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-4.5, 5); ctx.lineTo(4.5, 5); ctx.lineTo(0, 10); ctx.closePath();
    ctx.fillStyle = "#c97b84"; ctx.fill(); inkStroke(ctx, 1.3);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, 14); ctx.moveTo(-6, 14); ctx.quadraticCurveTo(0, 17, 6, 14); ctx.stroke();
    drawWhiskers(ctx, 11, 10, 17, "rgba(240, 234, 220, 0.8)");

    drawGlowingEye(ctx, -9.5, -7, 4.8, 3.4, tr.aura ? tr.eye : "#22c55e", true);
    drawGlowingEye(ctx, 9.5, -7, 4.8, 3.4, tr.aura ? tr.eye : "#22c55e", true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. MINOTAURO
         (Ombros monumentais com alça de machado, chifres anelados & argola nasal)
     -------------------------------------------------------------------------- */
  ARCHETYPES.minotaur_beastman = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const hideMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#6e4228" : "#3a2d28");
    const hideHi = shadeHex(hideMain, 0.30);
    const hideLo = shadeHex(hideMain, -0.40);
    const hornCol = "#ede3cc";

    // Ombros colossais blindados com correia diagonal de guerreiro de labirinto
    drawShoulders(ctx, hideLo, 46, 4);
    ctx.strokeStyle = "#5c2e16"; ctx.lineWidth = 7.5;
    ctx.beginPath(); ctx.moveTo(-30, 48); ctx.lineTo(22, 8); ctx.stroke();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-34, 46); ctx.lineTo(18, 6); ctx.moveTo(-26, 48); ctx.lineTo(26, 10); ctx.stroke();
    // Fivela de ferro na correia
    rrPath(ctx, -7, 22, 12, 12, 2);
    ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 1.6);

    // Chifres massivos curvos para frente/cima com faixas de bronze
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 13, -22);
      ctx.bezierCurveTo(dir * 38, -22, dir * 50, -32, dir * 40, -52);
      ctx.bezierCurveTo(dir * 38, -36, dir * 28, -30, dir * 16, -12);
      ctx.closePath();
      ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 2.2);

      // Ponteira escura + banda de bronze no chifre
      ctx.fillStyle = "#261f1c";
      ctx.beginPath(); ctx.moveTo(dir * 40, -52); ctx.lineTo(dir * 43, -38); ctx.lineTo(dir * 36, -40); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#d4a443"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(dir * 26, -24); ctx.lineTo(dir * 31, -17); ctx.stroke();
    });

    // Orelhas bovinas laterais
    [-1, 1].forEach((dir) => {
      ctx.beginPath(); ctx.ellipse(dir * 25, -10, 10, 4.8, dir * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = hideMain; ctx.fill(); inkStroke(ctx, 1.8);
    });

    // Crânio pesado e feroz de Minotauro
    ctx.beginPath();
    ctx.moveTo(0, -32); ctx.lineTo(22, -20); ctx.lineTo(22, 6);
    ctx.lineTo(17, 24); ctx.quadraticCurveTo(0, 31, -17, 24);
    ctx.lineTo(-22, 6); ctx.lineTo(-22, -20); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -22, -32, 22, 28, { skinLight: hideHi, skin: hideMain, skinDark: hideLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Topete selvagem na testa
    ctx.fillStyle = "#241712";
    ctx.beginPath();
    ctx.moveTo(-14, -26); ctx.lineTo(-6, -36); ctx.lineTo(0, -28); ctx.lineTo(6, -36); ctx.lineTo(14, -26);
    ctx.quadraticCurveTo(0, -18, -14, -26); ctx.closePath();
    ctx.fill(); inkStroke(ctx, 1.6);

    // Focinho largo escuro com narinas bufando e argola dourada grossa
    rrPath(ctx, -18, 9, 36, 17, 8);
    ctx.fillStyle = "#2b1d1a"; ctx.fill(); inkStroke(ctx, 2.1);
    ctx.fillStyle = "#120a08";
    ctx.beginPath();
    ctx.ellipse(-8.5, 16, 3.8, 2.6, -0.35, 0, Math.PI * 2);
    ctx.ellipse(8.5, 16, 3.8, 2.6, 0.35, 0, Math.PI * 2);
    ctx.fill();

    // Argola nasal pesada de bronze/ouro
    ctx.beginPath(); ctx.arc(0, 26, 9, -Math.PI * 0.15, Math.PI * 1.15);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.0; ctx.stroke();
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 3.2; ctx.stroke();

    // Arcada feroz + olhos vermelhos incandescentes
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3.0;
    ctx.beginPath(); ctx.moveTo(-19, -12); ctx.lineTo(-5, -8); ctx.moveTo(19, -12); ctx.lineTo(5, -8); ctx.stroke();
    drawGlowingEye(ctx, -11.5, -5, 4.4, 3.0, tr.aura ? tr.eye : "#ef4444", false);
    drawGlowingEye(ctx, 11.5, -5, 4.4, 3.0, tr.aura ? tr.eye : "#ef4444", false);
    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. CENTAURO / SÁTIRO / FAUNO
         (Par/CR>=2 = Centauro silvestre nobre; Ímpar = Sátiro de chifres e coroa de folhas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.centaur_satyr = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isSatyr = tr.typeKey === "fada" || tr.variant % 2 === 1;
    const skinMain = tr.aura ? tr.skin : (isSatyr ? "#dfaa86" : "#d9a77e");
    const skinHi = shadeHex(skinMain, 0.25);
    const skinLo = shadeHex(skinMain, -0.32);
    const hairCol = isSatyr ? "#6e3818" : "#3a2417";

    // Ombros silvestres com faixa de couro / folhas
    drawShoulders(ctx, isSatyr ? "#2f6b3e" : "#5c3b24", 36, 12);

    if (isSatyr) {
      // Chifres caprinos anelados curvando para trás
      drawHornsPair(ctx, { xBase: 8, yBase: -24, cx: 22, cy: -48, xTip: 34, yTip: -42, color: "#b89f78" });

      // Orelhas pontudas horizontais peludas de fauno
      drawPointedEars(ctx, 16, -8, 34, -14, skinMain, skinLo);

      // Cabelos cacheados selvagens ao fundo
      ctx.fillStyle = hairCol;
      [[-18, -22, 10], [-8, -28, 11], [6, -28, 11], [18, -22, 10], [-20, -10, 8], [20, -10, 8]].forEach(([cx, cy, cr]) => {
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.5);
      });
    } else {
      // CENTAURO — Cabeleira longa varrida pelo vento + correia de aljava e penas
      ctx.beginPath();
      ctx.moveTo(-26, 44);
      ctx.bezierCurveTo(-36, 8, -32, -32, 0, -38);
      ctx.bezierCurveTo(32, -32, 36, 8, 26, 44);
      ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 2.0);

      // Penas silvestres atrás da orelha e faixa de couro no peito
      ctx.strokeStyle = "#8c5a2b"; ctx.lineWidth = 5.2;
      ctx.beginPath(); ctx.moveTo(-20, 44); ctx.lineTo(18, 12); ctx.stroke();
      drawPointedEars(ctx, 16, -8, 28, -16, skinMain, skinLo);
    }

    // Rosto expressivo humanoide-silvestre
    ctx.beginPath();
    ctx.ellipse(0, -8, 17, 21, 0, 0, Math.PI * 2);
    const fg = ctx.createRadialGradient(-5, -16, 3, 0, -8, 22);
    fg.addColorStop(0, skinHi); fg.addColorStop(0.55, skinMain); fg.addColorStop(1, skinLo);
    ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.1);

    if (isSatyr) {
      // Coroa de folhas de videira / hera na testa + cavanhaque alegre
      ctx.fillStyle = "#22c55e";
      [-14, -6, 2, 10, 16].forEach((lx, i) => {
        ctx.beginPath(); ctx.ellipse(lx, -23 + Math.abs(lx) * 0.18, 5.5, 3.2, (i - 2) * 0.25, 0, Math.PI * 2);
        ctx.fill(); inkStroke(ctx, 1.2);
      });

      // Cavanhaque caprino pontudo
      ctx.beginPath(); ctx.moveTo(-7, 10); ctx.lineTo(0, 25); ctx.lineTo(7, 10); ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.5);

      // Sorriso travesso + flauta de Pã no canto inferior
      ctx.strokeStyle = "#3a1e12"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-7, 4); ctx.quadraticCurveTo(0, 9, 7, 4); ctx.stroke();

      // Flauta de Pã (siringe) na base direita
      for (let p = 0; p < 4; p++) {
        rrPath(ctx, 14 + p * 4.5, 22 + p * 2.2, 4, 18 - p * 2.2, 1.5);
        ctx.fillStyle = "#e3c478"; ctx.fill(); inkStroke(ctx, 1.1);
      }
    } else {
      // Franja varrida + faixa de couro tribal na testa do Centauro
      ctx.fillStyle = "#2f6b3e";
      ctx.fillRect(-17, -21, 34, 5);
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.2;
      ctx.strokeRect(-17, -21, 34, 5);
      ctx.strokeStyle = "#3a1e12"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-6, 5); ctx.lineTo(6, 5); ctx.stroke();
    }

    drawGlowingEye(ctx, -7, -8, 4.0, 2.8, tr.aura ? tr.eye : (isSatyr ? "#fde047" : "#22c55e"), false);
    drawGlowingEye(ctx, 7, -8, 4.0, 2.8, tr.aura ? tr.eye : (isSatyr ? "#fde047" : "#22c55e"), false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. GOLIAS / FIRBOLG
         (Par = Golias cinza-pedra com tatuagens tribais geométricas;
          Ímpar = Firbolg gentil-gigante cinza-azulado de orelhas caídas e nariz rosado)
     -------------------------------------------------------------------------- */
  ARCHETYPES.goliath_firbolg = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isFirbolg = tr.variant % 2 === 1;

    if (isFirbolg) {
      // FIRBOLG — Pele cinza-azulada, orelhas longas drooping, nariz largo rosado & barba selvagem
      const skinCol = tr.aura ? tr.skin : "#8fa1b3";
      const skinHi = shadeHex(skinCol, 0.28);
      const skinLo = shadeHex(skinCol, -0.36);
      const hairCol = "#7c3f1c";

      drawShoulders(ctx, "#2d5a3b", 42, 8);
      // Folhas presas no manto druídico
      ctx.fillStyle = "#4ade80";
      [[-24, 24], [24, 24], [-18, 34], [18, 34]].forEach(([lx, ly]) => {
        ctx.beginPath(); ctx.ellipse(lx, ly, 6, 3.2, lx < 0 ? -0.4 : 0.4, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.1);
      });

      // Cabeleira espessa e selvagem
      ctx.beginPath();
      ctx.ellipse(0, -14, 27, 24, 0, 0, Math.PI * 2);
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 2.0);

      // Orelhas compridas caídas de Firbolg (tipo bovino/feérico)
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 18, -12);
        ctx.quadraticCurveTo(dir * 38, -14, dir * 42, 4);
        ctx.quadraticCurveTo(dir * 28, 6, dir * 18, -2);
        ctx.closePath();
        ctx.fillStyle = skinCol; ctx.fill(); inkStroke(ctx, 1.9);
      });

      // Rosto largo bondoso/sábio
      rrPath(ctx, -19, -28, 38, 42, 12);
      ctx.fillStyle = drawHeadGrad(ctx, -19, -28, 19, 14, { skinLight: skinHi, skin: skinCol, skinDark: skinLo });
      ctx.fill(); inkStroke(ctx, 2.2);

      // Barba espessa emoldurando o queixo
      ctx.beginPath();
      ctx.moveTo(-19, 2); ctx.quadraticCurveTo(-22, 26, 0, 34);
      ctx.quadraticCurveTo(22, 26, 19, 2); ctx.quadraticCurveTo(0, 12, -19, 2); ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.9);

      // Nariz largo e rosado (traço icônico dos Firbolgs 5e!)
      ctx.beginPath(); ctx.ellipse(0, 1, 8.5, 6.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#c97a7e"; ctx.fill(); inkStroke(ctx, 1.7);

      // Olhos gentis e profundos
      drawGlowingEye(ctx, -9, -11, 4.0, 3.0, tr.aura ? tr.eye : "#34d399", false);
      drawGlowingEye(ctx, 9, -11, 4.0, 3.0, tr.aura ? tr.eye : "#34d399", false);
      ctx.restore();
      return;
    }

    // GOLIAS — Gigante das montanhas calvo, pele de granito & tatuagens tribais geométricas!
    const stoneMain = tr.aura ? tr.skin : "#8f98a3";
    const stoneHi = shadeHex(stoneMain, 0.30);
    const stoneLo = shadeHex(stoneMain, -0.38);

    // Ombros largos com manto de pele de urso/lobo
    drawFurTufts(ctx, 0, 20, 42, 16, "#5c4a3c");
    drawShoulders(ctx, "#3f3630", 45, 6);

    // Crânio forte, calvo e quadrado de Golias
    rrPath(ctx, -20, -34, 40, 52, 13);
    ctx.fillStyle = drawHeadGrad(ctx, -20, -34, 20, 18, { skinLight: stoneHi, skin: stoneMain, skinDark: stoneLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Orelhas discretas
    drawRoundEars(ctx, 21, -8, 4.8, stoneMain, stoneLo);

    // Tatuagens geométricas simétricas (litodermas) na testa e bochechas!
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.4; ctx.lineJoin = "miter";
    ctx.beginPath();
    ctx.moveTo(0, -32); ctx.lineTo(-7, -21); ctx.lineTo(0, -14); ctx.lineTo(7, -21); ctx.closePath();
    ctx.moveTo(-18, -16); ctx.lineTo(-10, -24);
    ctx.moveTo(18, -16); ctx.lineTo(10, -24);
    ctx.moveTo(-17, 2); ctx.lineTo(-10, 8); ctx.lineTo(-15, 14);
    ctx.moveTo(17, 2); ctx.lineTo(10, 8); ctx.lineTo(15, 14);
    ctx.stroke();

    // Arcada superciliar pesada + expressão estoica
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-16, -13); ctx.lineTo(-4, -10); ctx.moveTo(16, -13); ctx.lineTo(4, -10); ctx.stroke();
    drawGlowingEye(ctx, -9.5, -7, 4.0, 2.8, tr.aura ? tr.eye : "#38bdf8", false);
    drawGlowingEye(ctx, 9.5, -7, 4.0, 2.8, tr.aura ? tr.eye : "#38bdf8", false);

    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(-8, 10); ctx.lineTo(8, 10); ctx.stroke();
    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. KENKU / AARAKOCRA / OWLIN
         (Par = Kenku encapuzado de bico negro; Ímpar/Alado = Aarakocra/Owlin emplumado)
     -------------------------------------------------------------------------- */
  ARCHETYPES.kenku_hooded = function (ctx, tr) {
    const isAarakocra = tr.isWinged && tr.variant % 2 === 1;

    if (isAarakocra) {
      drawBackWings(ctx, tr.skinDark, true);
    }
    ctx.save();
    ctx.translate(64, 70);

    if (isAarakocra) {
      // AARAKOCRA / OWLIN — Guerreiro alado de plumagem viva, colar de couro e bico adunco
      const plumCol = tr.aura ? tr.skin : "#c25e28";
      const plumHi = shadeHex(plumCol, 0.34);
      const plumLo = shadeHex(plumCol, -0.40);

      drawShoulders(ctx, "#5c3b24", 36, 10);

      // Penacho atrás da cabeça
      ctx.beginPath();
      ctx.moveTo(-16, -16); ctx.lineTo(-32, -32); ctx.lineTo(-16, -28);
      ctx.lineTo(-22, -44); ctx.lineTo(-6, -32); ctx.lineTo(8, -38); ctx.lineTo(14, -20);
      ctx.closePath();
      ctx.fillStyle = plumHi; ctx.fill(); inkStroke(ctx, 1.9);

      // Cabeça aviária nobre em 3/4
      ctx.beginPath(); ctx.ellipse(-2, -12, 19, 18, 0, 0, Math.PI * 2);
      ctx.fillStyle = plumCol; ctx.fill(); inkStroke(ctx, 2.2);

      // Máscara facial branca/creme + bico adunco dourado
      ctx.beginPath(); ctx.ellipse(4, -12, 12, 11, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#f4ead4"; ctx.fill();

      ctx.beginPath();
      ctx.moveTo(10, -18); ctx.quadraticCurveTo(31, -20, 36, -3);
      ctx.quadraticCurveTo(32, 6, 25, 10); ctx.quadraticCurveTo(26, -2, 12, -3); ctx.closePath();
      ctx.fillStyle = "#eab308"; ctx.fill(); inkStroke(ctx, 2.1);

      drawGlowingEye(ctx, 3, -13, 4.4, 3.2, tr.aura ? tr.eye : "#f59e0b", false);
      ctx.restore();
      return;
    }

    // KENKU — Corvo humanoide misterioso sob capuz sombrio de ladino/batedor!
    const cloakCol = tr.variant % 2 === 0 ? "#2d3748" : "#3f2e24";
    const cloakLo = shadeHex(cloakCol, -0.40);

    // Manto com ombros encapuzados
    drawShoulders(ctx, cloakCol, 38, 10);

    // Capuz pontudo profundo envolvendo a cabeça
    ctx.beginPath();
    ctx.moveTo(-28, 16);
    ctx.bezierCurveTo(-36, -18, -18, -42, 0, -44);
    ctx.bezierCurveTo(18, -42, 36, -18, 28, 16);
    ctx.quadraticCurveTo(0, 26, -28, 16);
    ctx.closePath();
    ctx.fillStyle = cloakCol; ctx.fill(); inkStroke(ctx, 2.3);

    // Interior sombrio do capuz
    ctx.beginPath();
    ctx.ellipse(0, -8, 21, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#120d14"; ctx.fill(); inkStroke(ctx, 1.8);

    // Cabeça emplumada negra azulada do Kenku espiando sob a sombra do capuz
    ctx.beginPath(); ctx.ellipse(-2, -10, 15, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#1f2436"; ctx.fill();

    // Bico longo e afiado de corvo saindo do capuz em perspectiva
    ctx.beginPath();
    ctx.moveTo(-6, -6);
    ctx.quadraticCurveTo(0, -12, 6, -6);
    ctx.lineTo(12, 10);
    ctx.quadraticCurveTo(0, 22, -12, 10);
    ctx.closePath();
    const bg = ctx.createLinearGradient(-10, -8, 10, 20);
    bg.addColorStop(0, "#4b5563"); bg.addColorStop(0.55, "#27272a"); bg.addColorStop(1, "#09090b");
    ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, 16); ctx.stroke();

    // Olhos curiosos brilhantes sob o capuz
    drawGlowingEye(ctx, -9, -12, 4.0, 3.6, tr.aura ? tr.eye : "#fde047", false);
    drawGlowingEye(ctx, 9, -12, 4.0, 3.6, tr.aura ? tr.eye : "#fde047", false);

    // Broche metálico brilhante (Kenkus adoram bugigangas reluzentes!)
    ctx.beginPath(); ctx.arc(0, 24, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = "#eab308"; ctx.fill(); inkStroke(ctx, 1.5);
    drawSparkle(ctx, 0, 24, 2.8, "#fef08a");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. GENASI ELEMENTAL (FOGO / ÁGUA / AR / TERRA)
         (Adapta automaticamente cabelos, pele e ornamentos ao plano elemental!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.genasi_elemental_kin = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    let mode = tr.variant % 4; // 0=fogo, 1=água, 2=ar, 3=terra
    if (tr.element === "fire") mode = 0;
    else if (tr.element === "frost") mode = 1;
    else if (tr.element === "lightning") mode = 2;
    else if (tr.element === "acid" || tr.element === "poison") mode = 3;

    const pal = [
      { skin: "#5c2c24", hi: "#9a3412", lo: "#2b120e", hair: "#f97316", hairHi: "#fef08a", eye: "#fef08a", robe: "#451a03" }, // Fogo
      { skin: "#2b7a8a", hi: "#67e8f9", lo: "#134e5e", hair: "#0284c7", hairHi: "#bae6fd", eye: "#e0f2fe", robe: "#0c4a6e" }, // Água
      { skin: "#9ecae1", hi: "#e0f2fe", lo: "#4b7799", hair: "#f1f5f9", hairHi: "#ffffff", eye: "#fef08a", robe: "#334155" }, // Ar
      { skin: "#6e655c", hi: "#a89f91", lo: "#3b352e", hair: "#27272a", hairHi: "#34d399", eye: "#fde047", robe: "#44403c" }  // Terra
    ][mode];

    drawCollarArmor(ctx, 12, pal.robe, pal.hairHi);

    // Cabelo / coroa elemental dinâmica atrás da cabeça
    if (mode === 0) {
      // Cabelo flamejante subindo em línguas de fogo
      ctx.beginPath();
      ctx.moveTo(-20, -10); ctx.lineTo(-28, -32); ctx.lineTo(-14, -26);
      ctx.lineTo(-10, -48); ctx.lineTo(-1, -34); ctx.lineTo(6, -52);
      ctx.lineTo(13, -32); ctx.lineTo(28, -36); ctx.lineTo(20, -10); ctx.closePath();
      ctx.fillStyle = pal.hair; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.beginPath();
      ctx.moveTo(-12, -16); ctx.lineTo(-7, -38); ctx.lineTo(0, -28); ctx.lineTo(6, -42); ctx.lineTo(12, -16); ctx.closePath();
      ctx.fillStyle = pal.hairHi; ctx.fill();
    } else if (mode === 1) {
      // Cabelo fluido aquático ondulado + barbatanas sutis
      ctx.beginPath();
      ctx.moveTo(-26, 36); ctx.bezierCurveTo(-38, 4, -30, -36, 0, -40);
      ctx.bezierCurveTo(30, -36, 38, 4, 26, 36); ctx.closePath();
      ctx.fillStyle = pal.hair; ctx.fill(); inkStroke(ctx, 2.0);
    } else if (mode === 2) {
      // Cabelo de nuvem/vento varrido dramaticamente para o lado
      ctx.beginPath();
      ctx.moveTo(-20, -10);
      ctx.bezierCurveTo(-24, -38, 4, -48, 38, -36);
      ctx.quadraticCurveTo(26, -24, 42, -18);
      ctx.quadraticCurveTo(24, -10, 16, -6);
      ctx.closePath();
      ctx.fillStyle = pal.hair; ctx.fill(); inkStroke(ctx, 1.9);
    } else {
      // Cristais de quartzo/esmeralda brotando da cabeça e ombros (Terra!)
      [[-18, -22, -26, -42, -8, -28], [-4, -28, 0, -48, 6, -28], [10, -26, 26, -40, 18, -18]].forEach(([x0, y0, xT, yT, x1, y1]) => {
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xT, yT); ctx.lineTo(x1, y1); ctx.closePath();
        ctx.fillStyle = pal.hairHi; ctx.fill(); inkStroke(ctx, 1.8);
      });
    }

    // Rosto humanoide elemental esculpido
    ctx.beginPath();
    ctx.moveTo(0, -28); ctx.quadraticCurveTo(18, -25, 18, -6);
    ctx.lineTo(12, 14); ctx.quadraticCurveTo(0, 21, -12, 14);
    ctx.lineTo(-18, -6); ctx.quadraticCurveTo(-18, -25, 0, -28); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -18, -28, 18, 21, { skinLight: pal.hi, skin: pal.skin, skinDark: pal.lo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Marcas elementais faciais (fendas de brasa / linhas de água / veios de pedra)
    ctx.strokeStyle = pal.hairHi; ctx.lineWidth = 1.6;
    if (mode === 0) {
      ctx.beginPath(); ctx.moveTo(-12, 2); ctx.lineTo(-6, 8); ctx.moveTo(12, 2); ctx.lineTo(6, 8); ctx.moveTo(0, -24); ctx.lineTo(0, -14); ctx.stroke();
    } else if (mode === 1) {
      ctx.beginPath(); ctx.arc(-11, 4, 3, 0, Math.PI * 2); ctx.arc(11, 4, 3, 0, Math.PI * 2); ctx.stroke();
    } else if (mode === 2) {
      ctx.beginPath(); ctx.moveTo(-14, -18); ctx.quadraticCurveTo(0, -23, 14, -18); ctx.stroke();
    } else {
      ctx.strokeStyle = "#1c1917";
      ctx.beginPath(); ctx.moveTo(-15, -12); ctx.lineTo(-8, -4); ctx.lineTo(-12, 6); ctx.stroke();
    }

    drawGlowingEye(ctx, -7.2, -8, 4.4, 2.8, pal.eye, false);
    drawGlowingEye(ctx, 7.2, -8, 4.4, 2.8, pal.eye, false);
    ctx.strokeStyle = pal.lo; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, 7); ctx.lineTo(6, 7); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. DUPLICANTE / DOPPELGANGER / METAMORFO (CHANGELING)
         (Rosto pálido suave e enigmático + silhueta dupla translúcida em transição)
     -------------------------------------------------------------------------- */
  ARCHETYPES.doppelganger_changeling = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const paleMain = tr.aura ? tr.skinLight : "#d4dbe3";
    const paleHi = "#f8fafc";
    const paleLo = "#7c8899";

    // Silhueta fantasmagórica secundária deslocando-se lateralmente (efeito de metamorfose!)
    ctx.save();
    ctx.globalAlpha = 0.36;
    ctx.translate(15, -3);
    ctx.beginPath(); ctx.ellipse(0, -8, 18, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#a78bfa"; ctx.fill();
    ctx.strokeStyle = "#e9d5ff"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.24;
    ctx.translate(-14, 2);
    ctx.beginPath(); ctx.ellipse(0, -8, 18, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#38bdf8"; ctx.fill();
    ctx.restore();

    // Manto neutro discreto de infiltrador
    drawShoulders(ctx, "#2e3140", 36, 12);

    // Crânio liso, esguio e inquietantemente simétrico (sem cabelos/sobrancelhas)
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.bezierCurveTo(21, -32, 22, -8, 17, 10);
    ctx.quadraticCurveTo(10, 24, 0, 26);
    ctx.quadraticCurveTo(-10, 24, -17, 10);
    ctx.bezierCurveTo(-22, -8, -21, -32, 0, -34);
    ctx.closePath();
    const dg = ctx.createRadialGradient(-6, -16, 4, 0, -6, 28);
    dg.addColorStop(0, paleHi); dg.addColorStop(0.58, paleMain); dg.addColorStop(1, paleLo);
    ctx.fillStyle = dg; ctx.fill(); inkStroke(ctx, 2.2);

    // Linha de transição ondulada no meio do rosto (metade assumindo forma sombria)
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "rgba(99, 102, 241, 0.16)";
    ctx.beginPath();
    ctx.moveTo(3, -36); ctx.bezierCurveTo(-4, -14, 10, 4, 2, 28);
    ctx.lineTo(26, 28); ctx.lineTo(26, -36); ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Olhos grandes pálidos e vazios (branco-âmbar ou prata sem pupila definida)
    const eyeCol = tr.aura ? tr.eye : "#fef08a";
    [-7.8, 7.8].forEach((ex) => {
      ctx.beginPath();
      ctx.ellipse(ex, -7, 5.2, 3.6, ex < 0 ? 0.12 : -0.12, 0, Math.PI * 2);
      ctx.fillStyle = "#1e293b"; ctx.fill();
      ctx.beginPath();
      ctx.ellipse(ex, -7, 4.0, 2.6, 0, 0, Math.PI * 2);
      ctx.fillStyle = eyeCol; ctx.fill();
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.1; ctx.stroke();
    });

    // Narinas discretas e boca quase apagada / enigmática
    ctx.fillStyle = "#64748b";
    ctx.beginPath(); ctx.arc(-2, 3, 1.0, 0, Math.PI * 2); ctx.arc(2, 3, 1.0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-6, 13); ctx.quadraticCurveTo(0, 14.5, 6, 13); ctx.stroke();

    // Centelhas sutis de ilusão/metamorfose
    drawSparkle(ctx, 24, -18, 3.4, "#e9d5ff");
    drawSparkle(ctx, -24, 6, 2.8, "#bae6fd");
    ctx.restore();
  };

  cArt.registerArchetypes(ARCHETYPES, LABELS, {
    id: "creatures_pack_4_humanoides_povos",
    label: "Pack 4 Criaturas: Povos Humanoides & Linhagens (+20)",
    version: "7.4.0"
  });
})(window);
