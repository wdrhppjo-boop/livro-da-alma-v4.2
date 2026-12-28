/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 2, ENTREGA 2.7: PACK 6 DE CRIATURAS
   (DRAGÕES, GIGANTES & MONSTRUOSIDADES CLÁSSICAS — +20 ARQUÉTIPOS ANATÔMICOS)
   Arquivo: js/core/art-packs/creatures-pack6-dragoes-gigantes-monstros.js
   Registro automático via: window.LIVRO_ALMA_CREATURE_ART.registerArchetypes(...)
   Arquétipos incluídos (20):
     [Parte 1/2] dragon_chromatic, dragon_metallic, dragon_oriental_kirin,
                 wyvern_drake, dracolich_bone, owlbear, medusa_gorgon,
                 manticore_chimera, sphinx_lamia, mimic_chest
     [Parte 2/2] tarrasque_colossus, bulette_landshark, umber_hulk_hook,
                 roper_cloaker, hydra_multihead, ogre_ettin_oni, troll_beast,
                 cyclops_fomorian, giant_elemental_kin, yeti_wendigo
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
    drawScarOverlay, drawSparkle, shadeHex, tintHex
  } = H;

  const LABELS = {
    dragon_chromatic:      "Dragão Cromático (Vermelho / Azul / Negro / Verde / Branco)",
    dragon_metallic:       "Dragão Metálico (Ouro / Prata / Bronze / Latão / Cobre)",
    dragon_oriental_kirin: "Dragão Oriental / Ki-Rin",
    wyvern_drake:          "Wyvern / Drake / Pseudodragão",
    dracolich_bone:        "Dracolich Ósseo",
    owlbear:               "Coruja-Urso (Owlbear)",
    medusa_gorgon:         "Medusa / Górgona",
    manticore_chimera:     "Mantícora / Quimera",
    sphinx_lamia:          "Esfinge / Lâmia",
    mimic_chest:           "Mímico (Baú Dentado)",
    tarrasque_colossus:    "Tarrasque / Colosso Bestial",
    bulette_landshark:     "Bulette (Tubarão-da-Terra)",
    umber_hulk_hook:       "Umber Hulk / Horror de Gancho",
    roper_cloaker:         "Roper / Manto Negro (Cloaker)",
    hydra_multihead:       "Hidra Multi-Cabeças",
    ogre_ettin_oni:        "Ogro / Ettin / Oni",
    troll_beast:           "Troll Regenerador",
    cyclops_fomorian:      "Ciclope / Fomoriano",
    giant_elemental_kin:   "Gigante Elemental (Fogo / Gelo / Tempestade / Pedra)",
    yeti_wendigo:          "Yeti / Wendigo"
  };

  const ARCHETYPES = {};

  /* --------------------------------------------------------------------------
     1. DRAGÃO CROMÁTICO CLÁSSICO
        (Asas membranosas, chifres monumentais, crista espinhosa & baforada)
     -------------------------------------------------------------------------- */
  ARCHETYPES.dragon_chromatic = function (ctx, tr) {
    drawBackWings(ctx, tr.skinDark, false);
    ctx.save();
    ctx.translate(64, 70);

    const scaleMain = tr.skin;
    const scaleHi = tr.skinLight;
    const scaleLo = tr.skinDark;
    const hornCol = tr.element === "frost" ? "#e2e8f0" : (tr.element === "necrotic" || tr.element === "acid" ? "#262328" : "#d9cca8");
    const breathCol = (tr.aura && tr.aura.main) || "#f97316";
    const breathHi = (tr.aura && tr.aura.hi) || "#fef08a";

    // Pescoço grosso musculoso com placas ventrais segmentadas
    ctx.beginPath();
    ctx.moveTo(-26, 46);
    ctx.quadraticCurveTo(-22, 12, -16, -8);
    ctx.lineTo(16, -8);
    ctx.quadraticCurveTo(22, 12, 26, 46);
    ctx.closePath();
    ctx.fillStyle = scaleLo; ctx.fill(); inkStroke(ctx, 2.3);

    // Escamas ventrais blindadas no pescoço
    ctx.beginPath();
    ctx.moveTo(-13, 46); ctx.lineTo(-10, 6); ctx.lineTo(10, 6); ctx.lineTo(13, 46); ctx.closePath();
    ctx.fillStyle = shadeHex(tr.accent, 0.15); ctx.fill(); inkStroke(ctx, 1.6);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    [14, 22, 30, 38].forEach((y) => {
      ctx.beginPath(); ctx.moveTo(-11, y); ctx.quadraticCurveTo(0, y + 4, 11, y); ctx.stroke();
    });

    // Par principal de chifres longos e poderosos varrendo para trás/cima
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 10, -20);
      ctx.bezierCurveTo(dir * 30, -28, dir * 44, -44, dir * 40, -56);
      ctx.bezierCurveTo(dir * 34, -40, dir * 24, -30, dir * 16, -12);
      ctx.closePath();
      ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 2.0);

      // Chifres jugais inferiores (espinhos laterais da mandíbula)
      ctx.beginPath();
      ctx.moveTo(dir * 18, -4); ctx.lineTo(dir * 36, -12); ctx.lineTo(dir * 26, 4);
      ctx.lineTo(dir * 32, 12); ctx.lineTo(dir * 16, 12); ctx.closePath();
      ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 1.8);
    });

    // Crista central espinhosa no topo do crânio (chifre nasal se Azul!)
    ctx.beginPath();
    ctx.moveTo(-4, -26); ctx.lineTo(0, -44); ctx.lineTo(4, -26); ctx.closePath();
    ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 1.7);

    // Crânio dracônico imponente com focinho facetado
    const headPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(22, -18);
      ctx.lineTo(23, 2);
      ctx.lineTo(15, 22);
      ctx.lineTo(7, 30);
      ctx.lineTo(0, 33);
      ctx.lineTo(-7, 30);
      ctx.lineTo(-15, 22);
      ctx.lineTo(-23, 2);
      ctx.lineTo(-22, -18);
      ctx.closePath();
    };
    headPath();
    ctx.fillStyle = drawHeadGrad(ctx, -23, -34, 23, 33, { skinLight: scaleHi, skin: scaleMain, skinDark: scaleLo });
    ctx.fill();
    ctx.save(); headPath(); ctx.clip(); drawScalesPatch(ctx, -24, -32, 48, 66); ctx.restore();
    headPath();
    inkStroke(ctx, 2.4);

    // Chifre nasal (se elétrico/dragão azul) ou ponte nasal blindada
    if (tr.element === "lightning") {
      ctx.beginPath();
      ctx.moveTo(-5, 16); ctx.lineTo(0, -4); ctx.lineTo(5, 16); ctx.closePath();
      ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 1.8);
    } else {
      ctx.strokeStyle = scaleHi; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(0, 14); ctx.stroke();
    }

    // Fendas das narinas exalando faíscas/vapor elemental
    [-6.5, 6.5].forEach((nx) => {
      ctx.save();
      ctx.shadowColor = breathCol; ctx.shadowBlur = 7;
      ctx.beginPath(); ctx.ellipse(nx, 16, 2.8, 1.8, nx < 0 ? -0.4 : 0.4, 0, Math.PI * 2);
      ctx.fillStyle = breathHi; ctx.fill();
      ctx.restore();
    });

    // Fenda bucal brilhando por dentro com a baforada + presas colossais
    ctx.beginPath();
    ctx.moveTo(-14, 21); ctx.quadraticCurveTo(0, 29, 14, 21);
    ctx.quadraticCurveTo(0, 24, -14, 21); ctx.closePath();
    ctx.fillStyle = breathCol; ctx.fill(); inkStroke(ctx, 1.8);
    drawFangs(ctx, 22, 9, 8.5, false);
    drawFangs(ctx, 24, 4, 6.0, false);

    // Sobrancelhas blindadas pesadas + olhos ferozes com pupila fendida
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.moveTo(-20, -14); ctx.lineTo(-5, -8);
    ctx.moveTo(20, -14); ctx.lineTo(5, -8);
    ctx.stroke();
    drawGlowingEye(ctx, -11, -6, 5.4, 3.2, tr.eye, true);
    drawGlowingEye(ctx, 11, -6, 5.4, 3.2, tr.eye, true);

    if (tr.isCrowned) drawPortraitCrown(ctx, -38, "#eab308");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. DRAGÃO METÁLICO DE CRISTA (OURO / PRATA / BRONZE / LATÃO / COBRE)
        (Brilho metálico polido, leque facial elegante, bigodes e olhar nobre)
     -------------------------------------------------------------------------- */
  ARCHETYPES.dragon_metallic = function (ctx, tr) {
    const metalPal = [
      { main: "#d4a443", hi: "#fef3c7", lo: "#785315", wing: "#926218", eye: "#fef08a" }, // Ouro
      { main: "#cbd5e1", hi: "#ffffff", lo: "#64748b", wing: "#475569", eye: "#7dd3fc" }, // Prata
      { main: "#b87333", hi: "#fed7aa", lo: "#5c3412", wing: "#6e3e16", eye: "#34d399" }, // Bronze/Cobre
      { main: "#c9a648", hi: "#fef9c3", lo: "#6e5618", wing: "#7c601c", eye: "#fde047" }  // Latão
    ][tr.element === "frost" ? 1 : (tr.element === "lightning" ? 2 : (tr.variant % 4))];

    drawBackWings(ctx, metalPal.wing, false);
    ctx.save();
    ctx.translate(64, 70);

    // Leque / crista metálica majestosa atrás das bochechas e topo do crânio
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 12, -24);
      ctx.quadraticCurveTo(dir * 38, -42, dir * 44, -20);
      ctx.quadraticCurveTo(dir * 42, -2, dir * 32, 10);
      ctx.lineTo(dir * 16, 4);
      ctx.closePath();
      const fg = ctx.createLinearGradient(0, -36, dir * 42, 10);
      fg.addColorStop(0, metalPal.hi); fg.addColorStop(0.5, metalPal.main); fg.addColorStop(1, metalPal.lo);
      ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 2.0);

      // Raios da crista
      ctx.strokeStyle = metalPal.lo; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(dir * 16, -16); ctx.lineTo(dir * 40, -24);
      ctx.moveTo(dir * 18, -8); ctx.lineTo(dir * 39, -8);
      ctx.moveTo(dir * 18, 0); ctx.lineTo(dir * 33, 4);
      ctx.stroke();
    });

    // Pescoço esguio blindado em placas polidas
    ctx.beginPath();
    ctx.moveTo(-22, 46); ctx.quadraticCurveTo(-18, 12, -14, -6);
    ctx.lineTo(14, -6); ctx.quadraticCurveTo(18, 12, 22, 46); ctx.closePath();
    ctx.fillStyle = metalPal.lo; ctx.fill(); inkStroke(ctx, 2.2);

    ctx.beginPath();
    ctx.moveTo(-11, 46); ctx.lineTo(-9, 8); ctx.lineTo(9, 8); ctx.lineTo(11, 46); ctx.closePath();
    ctx.fillStyle = metalPal.hi; ctx.fill(); inkStroke(ctx, 1.5);
    ctx.strokeStyle = metalPal.lo; ctx.lineWidth = 1.4;
    [16, 24, 32, 40].forEach((y) => { ctx.beginPath(); ctx.moveTo(-10, y); ctx.quadraticCurveTo(0, y + 3, 10, y); ctx.stroke(); });

    // Crista frontal elegante elevada no topo do crânio
    ctx.beginPath();
    ctx.moveTo(-6, -24); ctx.quadraticCurveTo(0, -52, 6, -24); ctx.closePath();
    ctx.fillStyle = metalPal.hi; ctx.fill(); inkStroke(ctx, 1.9);

    // Crânio nobre e esbelto com reflexo especular metálico
    const headPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(20, -18);
      ctx.lineTo(19, 4);
      ctx.lineTo(12, 24);
      ctx.quadraticCurveTo(0, 31, -12, 24);
      ctx.lineTo(-19, 4);
      ctx.lineTo(-20, -18);
      ctx.closePath();
    };
    headPath();
    const mg = ctx.createLinearGradient(-22, -34, 22, 30);
    mg.addColorStop(0, metalPal.hi);
    mg.addColorStop(0.32, metalPal.main);
    mg.addColorStop(0.65, metalPal.hi);
    mg.addColorStop(1, metalPal.lo);
    ctx.fillStyle = mg; ctx.fill(); inkStroke(ctx, 2.3);

    // Bigodes fluidos dourados/prateados saindo do focinho (Dragão Dourado/Nobre!)
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 10, 14);
      ctx.bezierCurveTo(dir * 26, 10, dir * 38, 22, dir * 44, 14);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.2; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = metalPal.hi; ctx.lineWidth = 2.2; ctx.stroke();
    });

    // Narinas finas + boca serena poderosa + presas discretas
    ctx.fillStyle = metalPal.lo;
    ctx.beginPath(); ctx.ellipse(-5, 16, 2.2, 1.4, -0.3, 0, Math.PI * 2); ctx.ellipse(5, 16, 2.2, 1.4, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(-11, 22); ctx.quadraticCurveTo(0, 26, 11, 22); ctx.stroke();

    // Olhos nobres radiantes + brilhos especulares metálicos
    drawGlowingEye(ctx, -9.5, -6, 5.0, 3.0, metalPal.eye, true);
    drawGlowingEye(ctx, 9.5, -6, 5.0, 3.0, metalPal.eye, true);
    drawSparkle(ctx, -18, -28, 3.8, "#ffffff");
    drawSparkle(ctx, 22, -16, 3.0, metalPal.hi);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. DRAGÃO ORIENTAL / KI-RIN
        (Nuvens místicas, galhadas ramificadas, juba fluida, bigodes & pérola)
     -------------------------------------------------------------------------- */
  ARCHETYPES.dragon_oriental_kirin = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const scaleMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#c6923a" : "#0d9488");
    const scaleHi = shadeHex(scaleMain, 0.38);
    const scaleLo = shadeHex(scaleMain, -0.40);
    const maneCol = tr.variant % 2 === 0 ? "#b91c1c" : "#fef3c7";

    // Nuvens estilizadas orientais ao fundo
    ctx.fillStyle = "rgba(241, 245, 249, 0.24)";
    [[-34, 18, 12], [-22, 22, 10], [34, -22, 12], [24, -18, 9]].forEach(([cx, cy, cr]) => {
      ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill();
    });

    // Corpo/pescoço serpentino escamado em S ao fundo
    const neckPath = () => {
      ctx.beginPath();
      ctx.moveTo(-34, 46);
      ctx.bezierCurveTo(-42, 18, -28, -4, -12, -6);
      ctx.lineTo(12, -6);
      ctx.bezierCurveTo(6, 14, 14, 30, 8, 46);
      ctx.closePath();
    };
    neckPath();
    ctx.fillStyle = scaleLo; ctx.fill();
    ctx.save(); neckPath(); ctx.clip(); drawScalesPatch(ctx, -44, -8, 60, 56, "rgba(254, 240, 138, 0.35)"); ctx.restore();
    neckPath();
    inkStroke(ctx, 2.2);

    // Galhadas ramificadas celestiais (marca dos Dragões Orientais e Ki-Rin!)
    [-1, 1].forEach((dir) => {
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.0; ctx.lineCap = "round"; ctx.lineJoin = "round";
      const drawAntler = () => {
        ctx.beginPath();
        ctx.moveTo(dir * 9, -24);
        ctx.quadraticCurveTo(dir * 24, -38, dir * 32, -56);
        ctx.moveTo(dir * 20, -38); ctx.lineTo(dir * 14, -54);
        ctx.moveTo(dir * 26, -44); ctx.lineTo(dir * 42, -46);
        ctx.stroke();
      };
      drawAntler();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.0; drawAntler();
    });

    // Juba esvoaçante em chamas/ondas emoldurando toda a cabeça
    drawManeRing(ctx, 0, -6, 20, 34, 14, maneCol);

    // Cabeça oriental alongada com sobrancelhas volumosas e focinho amplo
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(20, -24, 18, -4);
    ctx.lineTo(16, 16);
    ctx.quadraticCurveTo(0, 25, -16, 16);
    ctx.lineTo(-18, -4);
    ctx.quadraticCurveTo(-20, -24, 0, -28);
    ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -18, -28, 18, 24, { skinLight: scaleHi, skin: scaleMain, skinDark: scaleLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Barba fluida longa descendo sob o queixo
    ctx.beginPath();
    ctx.moveTo(-10, 20); ctx.quadraticCurveTo(0, 44, 0, 48); ctx.quadraticCurveTo(4, 38, 10, 20); ctx.closePath();
    ctx.fillStyle = maneCol; ctx.fill(); inkStroke(ctx, 1.7);

    // Bigodes sinuosos compridos varrendo para fora
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 12, 10);
      ctx.bezierCurveTo(dir * 28, 2, dir * 38, 26, dir * 48, 12);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.4; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.2; ctx.stroke();
    });

    // Narinas espiraladas + presas + sobrancelhas flamejantes
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.arc(-6, 10, 2.2, 0, Math.PI * 2); ctx.arc(6, 10, 2.2, 0, Math.PI * 2); ctx.fill();
    drawFangs(ctx, 17, 7, 5.5, false);

    drawGlowingEye(ctx, -9, -7, 4.8, 3.2, "#fef08a", false);
    drawGlowingEye(ctx, 9, -7, 4.8, 3.2, "#fef08a", false);

    // Pérola da Sabedoria flutuando luminosa no canto superior direito
    ctx.save();
    ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(34, -20, 7.5, 0, Math.PI * 2);
    const pg = ctx.createRadialGradient(32, -22, 1, 34, -20, 8);
    pg.addColorStop(0, "#ffffff"); pg.addColorStop(0.55, "#7dd3fc"); pg.addColorStop(1, "#0284c7");
    ctx.fillStyle = pg; ctx.fill(); inkStroke(ctx, 1.3);
    ctx.restore();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. WYVERN / DRAKE / PSEUDODRAGÃO
        (Crânio em cunha ágil, orelhas/abas membranosas & ferrão caudal venenoso)
     -------------------------------------------------------------------------- */
  ARCHETYPES.wyvern_drake = function (ctx, tr) {
    drawBackWings(ctx, tr.skinDark, false);
    ctx.save();
    ctx.translate(64, 70);

    const scaleMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#6b543c" : "#3f5e42");
    const scaleHi = shadeHex(scaleMain, 0.34);
    const scaleLo = shadeHex(scaleMain, -0.42);
    const poisonCol = tr.aura ? tr.aura.main : "#22c55e";

    // Cauda de Wyvern com FERRÃO VENENOSO erguendo-se atrás do ombro direito!
    ctx.beginPath();
    ctx.moveTo(16, 36);
    ctx.bezierCurveTo(46, 22, 50, -24, 34, -40);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = scaleLo; ctx.lineWidth = 6; ctx.stroke();

    // Ferrão farpado em ponta de flecha gotejando veneno
    ctx.beginPath();
    ctx.moveTo(34, -40);
    ctx.lineTo(18, -50);
    ctx.lineTo(28, -32);
    ctx.lineTo(36, -30);
    ctx.closePath();
    ctx.fillStyle = "#261e1c"; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.beginPath(); ctx.arc(17, -48, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = poisonCol; ctx.fill();

    // Pescoço fino e fibroso de réptil voador
    ctx.beginPath();
    ctx.moveTo(-22, 46); ctx.quadraticCurveTo(-18, 14, -12, -4);
    ctx.lineTo(12, -4); ctx.quadraticCurveTo(18, 14, 22, 46); ctx.closePath();
    ctx.fillStyle = scaleLo; ctx.fill(); inkStroke(ctx, 2.1);

    // Chifres curtos varridos + abas auriculares pontudas (típicas de Wyvern/Pseudodragão)
    drawHornsPair(ctx, { xBase: 10, yBase: -22, cx: 24, cy: -34, xTip: 30, yTip: -46, color: "#cbbba0" });
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -12); ctx.lineTo(dir * 34, -20); ctx.lineTo(dir * 26, -2); ctx.closePath();
      ctx.fillStyle = scaleMain; ctx.fill(); inkStroke(ctx, 1.8);
    });

    // Cabeça mais esguia e pontuda em formato de lança
    const headPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.lineTo(20, -14);
      ctx.lineTo(15, 12);
      ctx.lineTo(5, 29);
      ctx.lineTo(0, 32);
      ctx.lineTo(-5, 29);
      ctx.lineTo(-15, 12);
      ctx.lineTo(-20, -14);
      ctx.closePath();
    };
    headPath();
    ctx.fillStyle = drawHeadGrad(ctx, -20, -32, 20, 32, { skinLight: scaleHi, skin: scaleMain, skinDark: scaleLo });
    ctx.fill();
    ctx.save(); headPath(); ctx.clip(); drawScalesPatch(ctx, -20, -30, 40, 62); ctx.restore();
    headPath();
    inkStroke(ctx, 2.2);

    // Presas afiadas + língua bifurcada
    drawFangs(ctx, 21, 7, 7.5, false);
    ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 29); ctx.lineTo(0, 38); ctx.lineTo(-3.5, 42); ctx.moveTo(0, 38); ctx.lineTo(3.5, 42); ctx.stroke();

    // Olhos predatórios amarelos/verdes
    drawGlowingEye(ctx, -9.5, -7, 4.8, 3.0, tr.aura ? tr.eye : "#facc15", true);
    drawGlowingEye(ctx, 9.5, -7, 4.8, 3.0, tr.aura ? tr.eye : "#facc15", true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. DRACOLICH ÓSSEO
        (Asas esqueléticas rasgadas, vértebras, crânio dracônico & fogo necrótico)
     -------------------------------------------------------------------------- */
  ARCHETYPES.dracolich_bone = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const boneHi = "#f3eee2";
    const boneMain = "#cfc6b2";
    const boneLo = "#736b5d";
    const soulCol = tr.aura ? tr.aura.main : "#22c55e";
    const soulHi = tr.aura ? tr.aura.hi : "#bbf7d0";

    // Asas esqueléticas (dedos ósseos com restos de membrana rasgada!)
    [-1, 1].forEach((dir) => {
      // Restos rasgados de membrana escura
      ctx.beginPath();
      ctx.moveTo(dir * 12, 4); ctx.lineTo(dir * 46, -34); ctx.lineTo(dir * 52, -10);
      ctx.lineTo(dir * 38, -6); ctx.lineTo(dir * 44, 14); ctx.lineTo(dir * 26, 6);
      ctx.lineTo(dir * 24, 22); ctx.lineTo(dir * 12, 16); ctx.closePath();
      ctx.fillStyle = "rgba(28, 22, 34, 0.72)"; ctx.fill();

      // Ossos das asas
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 5.4; ctx.lineCap = "round";
      const drawBones = (col, lw) => {
        ctx.strokeStyle = col; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(dir * 10, 4); ctx.lineTo(dir * 46, -34); ctx.lineTo(dir * 52, -8);
        ctx.moveTo(dir * 46, -34); ctx.lineTo(dir * 42, 16);
        ctx.moveTo(dir * 46, -34); ctx.lineTo(dir * 24, 24);
        ctx.stroke();
      };
      drawBones("#160d08", 5.6);
      drawBones(boneMain, 2.8);
    });

    // Coluna cervical esquelética (vértebras empilhadas com aura necrótica)
    [36, 26, 16, 6].forEach((vy) => {
      rrPath(ctx, -11, vy, 22, 8, 3);
      ctx.fillStyle = boneLo; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.fillStyle = boneMain;
      ctx.fillRect(-6, vy + 1.5, 12, 5);
    });

    // Chifres ósseos rachados e escurecidos
    drawHornsPair(ctx, { xBase: 11, yBase: -22, cx: 34, cy: -34, xTip: 38, yTip: -54, color: boneLo });

    // Brilho necrótico escapando de dentro do crânio
    ctx.save();
    ctx.shadowColor = soulCol; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.ellipse(0, 6, 14, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = soulCol; ctx.fill();
    ctx.restore();

    // Mandíbula inferior esquelética
    ctx.beginPath();
    ctx.moveTo(-14, 14); ctx.lineTo(-9, 34); ctx.lineTo(9, 34); ctx.lineTo(14, 14);
    ctx.lineTo(9, 26); ctx.lineTo(-9, 26); ctx.closePath();
    ctx.fillStyle = boneMain; ctx.fill(); inkStroke(ctx, 2.0);

    // Crânio dracônico esqueletizado com zigomas marcados e fossas vazias
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.lineTo(22, -18);
    ctx.lineTo(20, 2);
    ctx.lineTo(14, 18);
    ctx.lineTo(6, 25);
    ctx.lineTo(-6, 25);
    ctx.lineTo(-14, 18);
    ctx.lineTo(-20, 2);
    ctx.lineTo(-22, -18);
    ctx.closePath();
    const bg = ctx.createRadialGradient(-6, -16, 4, 0, -4, 30);
    bg.addColorStop(0, boneHi); bg.addColorStop(0.55, boneMain); bg.addColorStop(1, boneLo);
    ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.3);

    // Rachaduras cranianas
    ctx.strokeStyle = "#261e18"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-12, -26); ctx.lineTo(-6, -18); ctx.lineTo(-9, -11); ctx.stroke();

    // Fossas nasais escuras vazias
    ctx.fillStyle = "#120a14";
    ctx.beginPath(); ctx.ellipse(-4.5, 14, 2.4, 4.2, -0.2, 0, Math.PI * 2); ctx.ellipse(4.5, 14, 2.4, 4.2, 0.2, 0, Math.PI * 2); ctx.fill();

    // Fileira de presas ósseas superiores
    ctx.fillStyle = boneHi;
    [-11, -6, 0, 6, 11].forEach((tx, idx) => {
      const len = idx === 1 || idx === 3 ? 9.5 : 6.5;
      ctx.beginPath(); ctx.moveTo(tx - 2.2, 22); ctx.lineTo(tx, 22 + len); ctx.lineTo(tx + 2.2, 22); ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.2);
    });

    // Órbitas profundas com fogo espiritual necrótico!
    [-10.5, 10.5].forEach((ex) => {
      ctx.beginPath(); ctx.ellipse(ex, -6, 6.8, 5.2, ex < 0 ? 0.2 : -0.2, 0, Math.PI * 2);
      ctx.fillStyle = "#0e0714"; ctx.fill(); inkStroke(ctx, 1.5);
      ctx.save();
      ctx.shadowColor = soulCol; ctx.shadowBlur = 9;
      ctx.beginPath(); ctx.arc(ex, -6, 3.0, 0, Math.PI * 2);
      ctx.fillStyle = soulHi; ctx.fill();
      ctx.restore();
    });

    drawSparkle(ctx, -26, -24, 3.6, soulHi);
    drawSparkle(ctx, 26, 20, 3.0, soulCol);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. CORUJA-URSO (OWLBEAR)
        (Ombros colossais peludos de urso + disco facial emplumado + bico adunco)
     -------------------------------------------------------------------------- */
  ARCHETYPES.owlbear = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const furMain = tr.element === "frost" ? "#dce4ec" : (tr.aura ? tr.skin : "#6e4c32");
    const furHi = shadeHex(furMain, 0.30);
    const furLo = shadeHex(furMain, -0.40);
    const discCol = tr.element === "frost" ? "#ffffff" : "#f0e3c8";

    // Ombros enormes musculosos e peludos de urso (marca da Coruja-Urso!)
    drawFurTufts(ctx, 0, 20, 42, 18, furLo);
    drawShoulders(ctx, furLo, 46, 4);

    // Colarinho de penas espessas sobre os ombros peludos
    ctx.fillStyle = furMain;
    ctx.beginPath();
    ctx.moveTo(-34, 14); ctx.lineTo(-22, 32); ctx.lineTo(-10, 22);
    ctx.lineTo(0, 36); ctx.lineTo(10, 22); ctx.lineTo(22, 32); ctx.lineTo(34, 14);
    ctx.closePath();
    ctx.fill(); inkStroke(ctx, 2.0);

    // Tufos auriculares de penas eriçadas em fúria
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 12, -24); ctx.lineTo(dir * 34, -42); ctx.lineTo(dir * 26, -14); ctx.closePath();
      ctx.fillStyle = furLo; ctx.fill(); inkStroke(ctx, 2.0);
    });

    // Cabeça larga e maciça (crânio de urso coberto de plumagem de coruja)
    ctx.beginPath();
    ctx.ellipse(0, -8, 28, 25, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -8, 28, { skinLight: furHi, skin: furMain, skinDark: furLo });
    ctx.fill(); inkStroke(ctx, 2.4);

    // Disco facial claro duplo de coruja
    [-11.5, 11.5].forEach((dx) => {
      ctx.beginPath(); ctx.arc(dx, -8, 13.5, 0, Math.PI * 2);
      ctx.fillStyle = discCol; ctx.fill();
      ctx.strokeStyle = furLo; ctx.lineWidth = 2.0; ctx.stroke();
    });

    // Sobrancelha furiosa em V de penas
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(-22, -20); ctx.lineTo(0, -10); ctx.lineTo(22, -20); ctx.stroke();

    // Olhos redondos enormes e ferozes cor de âmbar/fogo
    drawGlowingEye(ctx, -11.5, -8, 6.2, 5.6, tr.aura ? tr.eye : "#f59e0b", false);
    drawGlowingEye(ctx, 11.5, -8, 6.2, 5.6, tr.aura ? tr.eye : "#f59e0b", false);

    // Bico adunco grande e poderoso entreaberto em guincho/rugido!
    ctx.beginPath();
    ctx.moveTo(-8, 6); ctx.lineTo(8, 6); ctx.lineTo(0, 22); ctx.closePath();
    ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.8);

    ctx.beginPath();
    ctx.moveTo(-9, -1);
    ctx.quadraticCurveTo(0, -8, 9, -1);
    ctx.quadraticCurveTo(8, 12, 0, 18);
    ctx.quadraticCurveTo(-8, 12, -9, -1);
    ctx.closePath();
    const bkg = ctx.createLinearGradient(0, -6, 0, 18);
    bkg.addColorStop(0, "#e7dcc4"); bkg.addColorStop(0.55, "#b59d6e"); bkg.addColorStop(1, "#5c4a2e");
    ctx.fillStyle = bkg; ctx.fill(); inkStroke(ctx, 2.2);

    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. MEDUSA / GÓRGONA
        (CA < 16 = Medusa com cabeleira viva de serpentes & olhar petrificante;
         CA >= 16 = Górgona touro metálico de ferro exalando gás verde petrificante)
     -------------------------------------------------------------------------- */
  ARCHETYPES.medusa_gorgon = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    if (tr.isArmored) {
      // GÓRGONA (TOURO DE FERRO) — Placas metálicas rebitadas + bafo verde petrificante!
      const ironHi = "#94a3b8";
      const ironMain = "#475569";
      const ironLo = "#1e293b";

      // Nuvem de gás petrificante verde-esmeralda saindo das narinas
      ctx.save();
      ctx.fillStyle = "rgba(74, 222, 128, 0.34)";
      [[-24, 24, 12], [24, 24, 12], [-34, 16, 9], [34, 16, 9]].forEach(([gx, gy, gr]) => {
        ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();

      drawCollarArmor(ctx, 6, ironLo, "#64748b");
      drawHornsPair(ctx, { xBase: 14, yBase: -22, cx: 40, cy: -24, xTip: 42, yTip: -48, color: ironHi });

      // Crânio bovino forjado em placas metálicas com rebites
      ctx.beginPath();
      ctx.moveTo(0, -32); ctx.lineTo(22, -20); ctx.lineTo(23, 6);
      ctx.lineTo(17, 24); ctx.lineTo(-17, 24); ctx.lineTo(-23, 6); ctx.lineTo(-22, -20); ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -23, -32, 23, 24, { skinLight: ironHi, skin: ironMain, skinDark: ironLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Juntas de placas de ferro e rebites
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-20, -4); ctx.lineTo(20, -4); ctx.moveTo(0, -32); ctx.lineTo(0, 12); ctx.stroke();
      [[-14, -18], [14, -18], [-16, 8], [16, 8]].forEach(([rx, ry]) => {
        ctx.beginPath(); ctx.arc(rx, ry, 2.0, 0, Math.PI * 2); ctx.fillStyle = ironHi; ctx.fill();
      });

      // Narinas acesas em gás verde petrificante + olhos verdes brilhantes
      ctx.fillStyle = "#4ade80";
      ctx.beginPath(); ctx.ellipse(-9, 17, 4.0, 2.6, -0.3, 0, Math.PI * 2); ctx.ellipse(9, 17, 4.0, 2.6, 0.3, 0, Math.PI * 2); ctx.fill();
      drawGlowingEye(ctx, -12, -10, 4.6, 3.0, "#4ade80", false);
      drawGlowingEye(ctx, 12, -10, 4.6, 3.0, "#4ade80", false);
      ctx.restore();
      return;
    }

    // MEDUSA — Cabeleira contorcida de víboras vivas + rosto pálido + olhar petrificante!
    const skinMain = "#9bb89e";
    const skinHi = "#d4e6d6";
    const skinLo = "#4d6b52";
    const snakeCol = "#2f7a44";
    const snakeHi = "#4ade80";

    // Colar grego dourado + ombros escamados
    drawCollarArmor(ctx, 14, "#1e3a34", "#eab308");

    // 7 Serpentes vivas agitando-se como cabelos ao redor do rosto!
    const snakes = [
      [-12, -22, -32, -46, -40, -30],
      [-4,  -26, -16, -54, -22, -40],
      [6,   -26, 18,  -54, 24,  -40],
      [14,  -22, 34,  -46, 42,  -28],
      [-18, -10, -44, -16, -42, 4],
      [18,  -10, 44,  -16, 42,  4],
      [-16, 4,   -38, 16,  -32, 30]
    ];
    snakes.forEach(([x0, y0, cx, cy, x1, y1], idx) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 7.4; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = idx % 2 === 0 ? snakeCol : "#15803d"; ctx.lineWidth = 4.4; ctx.stroke();

      // Cabeça triangular de cada serpente com olhinho amarelo e língua vermelha
      ctx.beginPath(); ctx.ellipse(x1, y1, 5.2, 3.6, Math.atan2(y1 - cy, x1 - cx), 0, Math.PI * 2);
      ctx.fillStyle = snakeHi; ctx.fill(); inkStroke(ctx, 1.3);
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(x1, y1 - 1, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 1.1;
      const dx = x1 > 0 ? 5 : -5;
      ctx.beginPath(); ctx.moveTo(x1 + dx * 0.7, y1); ctx.lineTo(x1 + dx * 1.4, y1 + 2); ctx.stroke();
    });

    // Rosto clássico belo e terrível de Medusa
    ctx.beginPath();
    ctx.moveTo(0, -28); ctx.quadraticCurveTo(18, -24, 17, -4);
    ctx.lineTo(11, 14); ctx.quadraticCurveTo(0, 22, -11, 14);
    ctx.lineTo(-17, -4); ctx.quadraticCurveTo(-18, -24, 0, -28); ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 22, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Tiara dourada na testa
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-16, -19); ctx.quadraticCurveTo(0, -24, 16, -19); ctx.stroke();

    // Olhar petrificante radiante verde-dourado!
    drawGlowingEye(ctx, -7.2, -7, 4.8, 3.0, "#a3e635", true);
    drawGlowingEye(ctx, 7.2, -7, 4.8, 3.0, "#a3e635", true);

    // Sorriso gélido com presinhas ofídias
    ctx.strokeStyle = "#14532d"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, 7); ctx.quadraticCurveTo(0, 10, 6, 7); ctx.stroke();
    drawFangs(ctx, 8, 4.2, 4.0, false);

    drawSparkle(ctx, -16, -6, 3.4, "#d9f99d");
    drawSparkle(ctx, 16, -6, 3.4, "#d9f99d");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. QUIMERA / MANTÍCORA
        (isMultiHead = Quimera tricéfala: Leão + Dragão + Bode;
         Caso contrário = Mantícora de asas de morcego, 3 fileiras de dentes & espinhos)
     -------------------------------------------------------------------------- */
  ARCHETYPES.manticore_chimera = function (ctx, tr) {
    drawBackWings(ctx, tr.isMultiHead ? "#5c1414" : "#3d221c", false);
    ctx.save();
    ctx.translate(64, 70);

    if (tr.isMultiHead) {
      // QUIMERA — 3 cabeças icônicas: Dragão Vermelho (esq), Bode Chifrudo (dir) e Leão (centro)!
      drawShoulders(ctx, "#5c341d", 42, 12);

      // 1) Cabeça de Dragão à esquerda
      ctx.save();
      ctx.translate(-24, -6);
      ctx.rotate(-0.22);
      drawHornsPair(ctx, { xBase: 6, yBase: -14, cx: 16, cy: -22, xTip: 18, yTip: -30, color: "#dfd5be" });
      ctx.beginPath();
      ctx.moveTo(0, -20); ctx.lineTo(13, -8); ctx.lineTo(9, 16); ctx.lineTo(0, 20); ctx.lineTo(-9, 16); ctx.lineTo(-13, -8); ctx.closePath();
      ctx.fillStyle = "#b91c1c"; ctx.fill(); inkStroke(ctx, 1.9);
      drawGlowingEye(ctx, -5, -4, 3.2, 2.2, "#fef08a", true);
      drawGlowingEye(ctx, 5, -4, 3.2, 2.2, "#fef08a", true);
      drawFangs(ctx, 14, 4.5, 4.5, false);
      ctx.restore();

      // 2) Cabeça de Bode à direita
      ctx.save();
      ctx.translate(25, -4);
      ctx.rotate(0.22);
      drawHornsPair(ctx, { xBase: 5, yBase: -15, cx: 16, cy: -28, xTip: 20, yTip: -24, color: "#4a433e" });
      ctx.beginPath();
      ctx.moveTo(0, -19); ctx.quadraticCurveTo(12, -16, 11, -2); ctx.lineTo(6, 15); ctx.quadraticCurveTo(0, 19, -6, 15);
      ctx.lineTo(-11, -2); ctx.quadraticCurveTo(-12, -16, 0, -19); ctx.closePath();
      ctx.fillStyle = "#47434a"; ctx.fill(); inkStroke(ctx, 1.9);
      // Pupilas horizontais caprinas
      [-5, 5].forEach((ex) => {
        ctx.beginPath(); ctx.ellipse(ex, -5, 3.2, 2.4, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#fde047"; ctx.fill(); inkStroke(ctx, 1.0);
        ctx.fillStyle = "#160d08"; ctx.fillRect(ex - 2.4, -5.8, 4.8, 1.6);
      });
      ctx.restore();

      // 3) Cabeça de Leão central dominante em primeiro plano
      drawManeRing(ctx, 0, 2, 18, 28, 14, "#5c2e14");
      ctx.beginPath(); ctx.ellipse(0, 2, 16, 17, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 2.1);
      ctx.beginPath(); ctx.ellipse(0, 11, 8.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#f2dfb8"; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-4.5, 5); ctx.lineTo(4.5, 5); ctx.lineTo(0, 10); ctx.closePath();
      ctx.fillStyle = "#261612"; ctx.fill();
      drawFangs(ctx, 14, 5, 5.5, false);
      drawGlowingEye(ctx, -6.5, -2, 3.6, 2.4, "#fde047", true);
      drawGlowingEye(ctx, 6.5, -2, 3.6, 2.4, "#fde047", true);
      ctx.restore();
      return;
    }

    // MANTÍCORA — Juba leonina selvagem, feições bestiais humanoides, cauda de espinhos & dentes triplos!
    const coat = tr.aura ? tr.skin : "#b86b32";
    const maneCol = "#4a2414";

    // Cauda de Mantícora erguida sobre o ombro direito cravejada de dardos/espinhos!
    ctx.beginPath();
    ctx.moveTo(22, 38); ctx.bezierCurveTo(46, 20, 50, -18, 34, -36);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 9.0; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = coat; ctx.lineWidth = 5.2; ctx.stroke();

    // Maça caudal disparando 5 espinhos negros
    ctx.beginPath(); ctx.arc(34, -36, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = maneCol; ctx.fill(); inkStroke(ctx, 1.8);
    for (let i = -2; i <= 2; i++) {
      const a = -Math.PI * 0.72 + i * 0.35;
      ctx.beginPath();
      ctx.moveTo(34 + Math.cos(a) * 6, -36 + Math.sin(a) * 6);
      ctx.lineTo(34 + Math.cos(a) * 19, -36 + Math.sin(a) * 19);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6; ctx.stroke();
    }

    drawShoulders(ctx, maneCol, 38, 12);
    drawManeRing(ctx, 0, -4, 24, 36, 16, maneCol);

    // Rosto feroz leonino-humanoide da Mantícora
    ctx.beginPath();
    ctx.moveTo(0, -28); ctx.quadraticCurveTo(22, -24, 21, -2);
    ctx.lineTo(15, 20); ctx.quadraticCurveTo(0, 27, -15, 20);
    ctx.lineTo(-21, -2); ctx.quadraticCurveTo(-22, -24, 0, -28); ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 24, { skinLight: shadeHex(coat, 0.3), skin: coat, skinDark: shadeHex(coat, -0.35) });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Bocarra cruel com fileira dupla de dentes de tubarão!
    ctx.beginPath(); ctx.ellipse(0, 14, 13, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.9);
    ctx.fillStyle = "#fef9c3";
    [-9, -4.5, 0, 4.5, 9].forEach((tx) => {
      ctx.beginPath(); ctx.moveTo(tx - 1.8, 8); ctx.lineTo(tx, 14); ctx.lineTo(tx + 1.8, 8); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx - 1.6, 20); ctx.lineTo(tx, 14.5); ctx.lineTo(tx + 1.6, 20); ctx.closePath(); ctx.fill();
    });

    // Nariz largo + sobrancelhas furiosas + olhos rubros/âmbar
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(0, 6); ctx.closePath();
    ctx.fillStyle = "#3a1e16"; ctx.fill();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-17, -14); ctx.lineTo(-4, -9); ctx.moveTo(17, -14); ctx.lineTo(4, -9); ctx.stroke();
    drawGlowingEye(ctx, -9.5, -7, 4.6, 3.0, tr.aura ? tr.eye : "#ef4444", true);
    drawGlowingEye(ctx, 9.5, -7, 4.6, 3.0, tr.aura ? tr.eye : "#ef4444", true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. ESFINGE / LÂMIA
        (isWinged = Esfinge majestosa com toucado Nemes e asas;
         Sem asas = Lâmia do deserto com véu dourado, joias e olhar encantador)
     -------------------------------------------------------------------------- */
  ARCHETYPES.sphinx_lamia = function (ctx, tr) {
    if (tr.isWinged) {
      drawBackWings(ctx, "#d4a443", true);
    }
    ctx.save();
    ctx.translate(64, 70);

    const gold = "#eab308";
    const lapis = "#1d4ed8";
    const skinMain = tr.variant % 2 === 0 ? "#c89666" : "#a8744a";
    const skinHi = shadeHex(skinMain, 0.28);
    const skinLo = shadeHex(skinMain, -0.34);

    if (tr.isWinged) {
      // ESFINGE — Toucado Nemes faraônico listrado ouro & lápis-lazúli + colar Usekh
      ctx.beginPath();
      ctx.moveTo(-36, 38);
      ctx.bezierCurveTo(-44, -6, -34, -38, 0, -40);
      ctx.bezierCurveTo(34, -38, 44, -6, 36, 38);
      ctx.lineTo(18, 42); ctx.lineTo(18, 12); ctx.lineTo(-18, 12); ctx.lineTo(-18, 42);
      ctx.closePath();
      ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 2.2);

      // Listras reais azul lápis-lazúli no toucado Nemes
      ctx.save();
      ctx.clip();
      ctx.fillStyle = lapis;
      [-28, -16, -4, 8, 20, 32].forEach((y) => { ctx.fillRect(-44, y, 88, 6); });
      ctx.restore();
      inkStroke(ctx, 2.0);

      // Peitoral leonino + colar largo egípcio dourado (Usekh)
      drawShoulders(ctx, "#b88a42", 34, 16);
      ctx.beginPath(); ctx.arc(0, 12, 22, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.strokeStyle = gold; ctx.lineWidth = 6.5; ctx.stroke();
      ctx.strokeStyle = lapis; ctx.lineWidth = 2.2; ctx.stroke();

      // Rosto enigmático sereno (Androsphinx com barba cerimonial ou Gynosphinx)
      ctx.beginPath(); ctx.ellipse(0, -6, 17, 21, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 20, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
      ctx.fill(); inkStroke(ctx, 2.1);

      if (tr.variant % 2 === 0) {
        // Barba trançada faraônica cerimonial
        rrPath(ctx, -4, 14, 8, 16, 2);
        ctx.fillStyle = "#1e293b"; ctx.fill(); inkStroke(ctx, 1.5);
        ctx.strokeStyle = gold; ctx.lineWidth = 1.4;
        [19, 24].forEach((y) => { ctx.beginPath(); ctx.moveTo(-4, y); ctx.lineTo(4, y); ctx.stroke(); });
      }

      // Naja Uraeus dourada erguida no topo da testa
      ctx.beginPath();
      ctx.moveTo(0, -38); ctx.quadraticCurveTo(6, -30, 0, -21); ctx.quadraticCurveTo(-6, -30, 0, -38); ctx.closePath();
      ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 1.5);

      // Olhos delineados a kohl emanando sabedoria atemporal
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-14, -7); ctx.lineTo(-4, -8); ctx.moveTo(14, -7); ctx.lineTo(4, -8); ctx.stroke();
      drawGlowingEye(ctx, -7.5, -7, 4.4, 2.8, "#fef08a", false);
      drawGlowingEye(ctx, 7.5, -7, 4.4, 2.8, "#fef08a", false);
      drawSparkle(ctx, 0, -40, 3.6, "#fef08a");
      ctx.restore();
      return;
    }

    // LÂMIA — Encantadora cruel do deserto com véu púrpura, joias & olhar felino!
    const veilCol = "#581c87";
    ctx.beginPath();
    ctx.moveTo(-34, 46); ctx.bezierCurveTo(-38, -10, -26, -38, 0, -40);
    ctx.bezierCurveTo(26, -38, 38, -10, 34, 46); ctx.closePath();
    ctx.fillStyle = veilCol; ctx.fill(); inkStroke(ctx, 2.2);

    drawShoulders(ctx, "#3b0764", 34, 14);
    ctx.beginPath(); ctx.ellipse(0, -6, 17, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 20, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.1);

    // Corrente de joias douradas na testa + véu translúcido sob o nariz
    ctx.strokeStyle = gold; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-16, -20); ctx.quadraticCurveTo(0, -14, 16, -20); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -15, 3.6, 0, Math.PI * 2); ctx.fillStyle = "#ec4899"; ctx.fill(); inkStroke(ctx, 1.1);

    // Véu roxo translúcido com borda dourada cobrindo a parte inferior do rosto
    ctx.beginPath();
    ctx.moveTo(-17, 0); ctx.quadraticCurveTo(0, -4, 17, 0);
    ctx.lineTo(15, 18); ctx.quadraticCurveTo(0, 26, -15, 18); ctx.closePath();
    ctx.fillStyle = "rgba(88, 28, 135, 0.78)"; ctx.fill();
    ctx.strokeStyle = gold; ctx.lineWidth = 1.8; ctx.stroke();

    // Olhos hipnóticos felinos com pupila fendida
    drawGlowingEye(ctx, -7.2, -8, 4.6, 2.8, "#facc15", true);
    drawGlowingEye(ctx, 7.2, -8, 4.6, 2.8, "#facc15", true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. MÍMICO (BAÚ DENTADO)
         (Baú de carvalho e ferro escancarado, fileiras de presas, olhos & língua)
     -------------------------------------------------------------------------- */
  ARCHETYPES.mimic_chest = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const woodMain = "#7c4a24";
    const woodHi = "#a66c3c";
    const woodLo = "#45250e";
    const ironCol = "#475569";
    const tongueCol = tr.aura ? tr.aura.main : "#9333ea";
    const tongueHi = tr.aura ? tr.aura.hi : "#d8b4fe";

    // Tampa superior do baú escancarada para cima em ângulo feroz!
    ctx.save();
    ctx.rotate(-0.18);
    ctx.beginPath();
    ctx.moveTo(-38, -8);
    ctx.quadraticCurveTo(-36, -38, 0, -40);
    ctx.quadraticCurveTo(36, -38, 38, -8);
    ctx.closePath();
    const lg = ctx.createLinearGradient(0, -40, 0, -8);
    lg.addColorStop(0, woodHi); lg.addColorStop(0.55, woodMain); lg.addColorStop(1, woodLo);
    ctx.fillStyle = lg; ctx.fill(); inkStroke(ctx, 2.3);

    // Bandas de ferro rebitadas na tampa
    ctx.fillStyle = ironCol; ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.7;
    [-26, 20].forEach((bx) => { ctx.fillRect(bx, -36, 7, 28); ctx.strokeRect(bx, -36, 7, 28); });

    // 3 Olhos sinistros e assimétricos brotando da madeira da tampa!
    drawGlowingEye(ctx, -11, -22, 5.2, 4.2, "#fde047", true);
    drawGlowingEye(ctx, 11, -20, 4.4, 3.6, "#fde047", true);
    drawGlowingEye(ctx, 0, -30, 3.2, 2.8, "#f97316", true);
    ctx.restore();

    // Bocarra abissal escancarada entre tampa e base + fios de saliva
    ctx.beginPath();
    ctx.moveTo(-37, -2); ctx.lineTo(37, -12); ctx.lineTo(35, 16); ctx.lineTo(-35, 18); ctx.closePath();
    ctx.fillStyle = "#2b0916"; ctx.fill(); inkStroke(ctx, 2.2);

    // Fios de saliva pegajosa esticando entre as mandíbulas
    ctx.strokeStyle = "rgba(216, 180, 254, 0.55)"; ctx.lineWidth = 1.6;
    [[-22, -4, -20, 14], [24, -8, 22, 12]].forEach(([x0, y0, x1, y1]) => {
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    });

    // Base do baú de madeira com ferragens e fechadura
    rrPath(ctx, -36, 14, 72, 30, 4);
    ctx.fillStyle = woodMain; ctx.fill(); inkStroke(ctx, 2.3);
    ctx.fillStyle = ironCol; ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.7;
    [-26, 20].forEach((bx) => { ctx.fillRect(bx, 14, 7, 30); ctx.strokeRect(bx, 14, 7, 30); });
    // Fechadura dourada no centro da base
    rrPath(ctx, -7, 15, 14, 13, 2);
    ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 1.6);
    ctx.fillStyle = "#160d08"; ctx.beginPath(); ctx.arc(0, 21, 2.2, 0, Math.PI * 2); ctx.fill();

    // Presas superiores e inferiores irregulares ao longo de toda a boca!
    ctx.fillStyle = "#fef9c3";
    [-28, -18, -8, 2, 12, 22, 30].forEach((tx, idx) => {
      const topY = -3 - idx * 1.4;
      const len = idx % 2 === 0 ? 11 : 7.5;
      ctx.beginPath(); ctx.moveTo(tx - 3.2, topY); ctx.lineTo(tx, topY + len); ctx.lineTo(tx + 3.2, topY); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.2; ctx.stroke();
    });
    [-25, -15, -5, 5, 15, 25].forEach((tx, idx) => {
      const len = idx % 2 === 1 ? 10 : 7;
      ctx.beginPath(); ctx.moveTo(tx - 3, 15); ctx.lineTo(tx, 15 - len); ctx.lineTo(tx + 3, 15); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.2; ctx.stroke();
    });

    // Língua longa, grossa e viscosa saindo enrolada para fora do baú!
    ctx.beginPath();
    ctx.moveTo(-4, 6);
    ctx.bezierCurveTo(14, 4, 34, 18, 24, 36);
    ctx.bezierCurveTo(18, 46, 2, 42, 6, 30);
    ctx.bezierCurveTo(10, 20, -2, 16, -8, 12);
    ctx.closePath();
    ctx.fillStyle = tongueCol; ctx.fill(); inkStroke(ctx, 2.1);

    // Brilho úmido na língua
    ctx.strokeStyle = tongueHi; ctx.lineWidth = 2.0; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(8, 10); ctx.quadraticCurveTo(22, 18, 18, 32); ctx.stroke();
    ctx.restore();
  };

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     11. TARRASQUE / COLOSSO BESTIAL
         (Carapaça refletora espinhosa, 4 chifres massivos & mandíbula titânica)
     -------------------------------------------------------------------------- */
  ARCHETYPES.tarrasque_colossus = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const hideMain = tr.aura ? tr.skin : "#635142";
    const hideHi = shadeHex(hideMain, 0.30);
    const hideLo = shadeHex(hideMain, -0.44);
    const plateCol = "#453a32";
    const plateHi = "#8c7b6b";
    const hornCol = "#e7dcc2";

    // Carapaça refletora titânica repleta de espinhos erguendo-se atrás dos ombros!
    ctx.beginPath();
    ctx.moveTo(-48, 44);
    ctx.lineTo(-46, -6); ctx.lineTo(-36, -24); ctx.lineTo(-26, -16);
    ctx.lineTo(-16, -42); ctx.lineTo(-6, -24); ctx.lineTo(0, -50);
    ctx.lineTo(6, -24); ctx.lineTo(16, -42); ctx.lineTo(26, -16);
    ctx.lineTo(36, -24); ctx.lineTo(46, -6); ctx.lineTo(48, 44);
    ctx.closePath();
    const cg = ctx.createLinearGradient(0, -48, 0, 44);
    cg.addColorStop(0, plateHi); cg.addColorStop(0.5, plateCol); cg.addColorStop(1, "#241d18");
    ctx.fillStyle = cg; ctx.fill(); inkStroke(ctx, 2.4);

    // Cristas brilhantes reflexivas na carapaça (Carapaça Refletora!)
    ctx.strokeStyle = "rgba(254, 240, 138, 0.45)"; ctx.lineWidth = 1.6;
    [[-34, -18, -26, 6], [-15, -36, -12, -4], [0, -44, 0, -10], [15, -36, 12, -4], [34, -18, 26, 6]].forEach(([x0, y0, x1, y1]) => {
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    });

    // Chifres superiores colossais curvando para frente/cima + par lateral secundário
    [-1, 1].forEach((dir) => {
      // Chifre superior principal
      ctx.beginPath();
      ctx.moveTo(dir * 12, -22);
      ctx.bezierCurveTo(dir * 32, -32, dir * 48, -42, dir * 42, -56);
      ctx.bezierCurveTo(dir * 36, -40, dir * 24, -30, dir * 18, -12);
      ctx.closePath();
      ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 2.1);

      // Chifre jugal inferior maciço
      ctx.beginPath();
      ctx.moveTo(dir * 20, -2);
      ctx.quadraticCurveTo(dir * 42, 0, dir * 44, 16);
      ctx.quadraticCurveTo(dir * 32, 12, dir * 18, 12);
      ctx.closePath();
      ctx.fillStyle = hornCol; ctx.fill(); inkStroke(ctx, 1.9);
    });

    // Pescoço blindado maciço
    ctx.beginPath();
    ctx.moveTo(-32, 46); ctx.lineTo(-24, 4); ctx.lineTo(24, 4); ctx.lineTo(32, 46); ctx.closePath();
    ctx.fillStyle = hideLo; ctx.fill(); inkStroke(ctx, 2.3);

    // Mandíbula inferior escancarada em rugido apocalíptico
    ctx.beginPath();
    ctx.moveTo(-22, 8); ctx.lineTo(22, 8);
    ctx.lineTo(18, 34); ctx.quadraticCurveTo(0, 40, -18, 34); ctx.closePath();
    ctx.fillStyle = "#3f0a16"; ctx.fill(); inkStroke(ctx, 2.2);

    // Crânio blindado colossal do Tarrasque
    const skullPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(24, -22);
      ctx.lineTo(27, 4);
      ctx.lineTo(20, 20);
      ctx.quadraticCurveTo(0, 26, -20, 20);
      ctx.lineTo(-27, 4);
      ctx.lineTo(-24, -22);
      ctx.closePath();
    };
    skullPath();
    ctx.fillStyle = drawHeadGrad(ctx, -27, -34, 27, 24, { skinLight: hideHi, skin: hideMain, skinDark: hideLo });
    ctx.fill();
    ctx.save(); skullPath(); ctx.clip(); drawScalesPatch(ctx, -28, -34, 56, 58, "rgba(22,13,8,0.34)"); ctx.restore();
    skullPath();
    inkStroke(ctx, 2.5);

    // Escudo ósseo frontal + placas sobrancelares em V
    ctx.beginPath();
    ctx.moveTo(-14, -26); ctx.lineTo(0, -12); ctx.lineTo(14, -26);
    ctx.lineTo(8, -32); ctx.lineTo(0, -24); ctx.lineTo(-8, -32); ctx.closePath();
    ctx.fillStyle = plateHi; ctx.fill(); inkStroke(ctx, 1.8);

    // Fileiras de presas gigantes superiores e inferiores
    ctx.fillStyle = "#fef9c3";
    [-16, -9, -3, 3, 9, 16].forEach((tx, idx) => {
      const len = idx === 0 || idx === 5 ? 11 : 8.5;
      ctx.beginPath(); ctx.moveTo(tx - 2.8, 19); ctx.lineTo(tx, 19 + len); ctx.lineTo(tx + 2.8, 19); ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.2);
    });
    [-12, -5, 5, 12].forEach((tx) => {
      ctx.beginPath(); ctx.moveTo(tx - 2.4, 34); ctx.lineTo(tx, 26); ctx.lineTo(tx + 2.4, 34); ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.1);
    });

    // Olhos rubros/incandescentes profundos sob a blindagem
    drawGlowingEye(ctx, -13, -7, 4.8, 3.0, tr.aura ? tr.eye : "#ef4444", true);
    drawGlowingEye(ctx, 13, -7, 4.8, 3.0, tr.aura ? tr.eye : "#ef4444", true);

    // Estilhaços de rocha voando na base (tremor colossal)
    ctx.fillStyle = "#52525b";
    [[-38, 42, 7], [38, 40, 8], [-24, 46, 5.5], [26, 46, 6]].forEach(([rx, ry, rr]) => {
      ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.4);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. BULETTE (TUBARÃO-DA-TERRA / LANDSHARK)
         (Carapaça em placas blindadas sobrepostas, crista fendida & bocarra)
     -------------------------------------------------------------------------- */
  ARCHETYPES.bulette_landshark = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const armorMain = tr.aura ? tr.skin : "#5e6a73";
    const armorHi = shadeHex(armorMain, 0.34);
    const armorLo = shadeHex(armorMain, -0.42);
    const fleshCol = "#8a7560";

    // Barbatana / crista dorsal de armadura erguida ao fundo (silhueta de tubarão!)
    ctx.beginPath();
    ctx.moveTo(-14, -18); ctx.quadraticCurveTo(0, -52, 14, -48);
    ctx.quadraticCurveTo(10, -30, 16, -16); ctx.closePath();
    ctx.fillStyle = armorLo; ctx.fill(); inkStroke(ctx, 2.2);

    // 3 faixas de carapaça blindada sobrepostas (ombros de tatu-tubarão)
    [[-38, 42, -32, 6, 32, 6, 38, 42], [-34, 24, -26, -8, 26, -8, 34, 24]].forEach(([x0, y0, x1, y1, x2, y2, x3, y3], idx) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x1, y1, 0, y1 - 10);
      ctx.quadraticCurveTo(x2, y2, x3, y3); ctx.closePath();
      ctx.fillStyle = idx === 0 ? armorLo : armorMain;
      ctx.fill(); inkStroke(ctx, 2.3);
    });

    // Garganta carnosa escura + mandíbula inferior maciça
    ctx.beginPath();
    ctx.moveTo(-22, 6); ctx.lineTo(22, 6); ctx.lineTo(16, 32);
    ctx.quadraticCurveTo(0, 38, -16, 32); ctx.closePath();
    ctx.fillStyle = "#3f0c18"; ctx.fill(); inkStroke(ctx, 2.2);

    ctx.beginPath();
    ctx.moveTo(-18, 24); ctx.quadraticCurveTo(0, 38, 18, 24);
    ctx.lineTo(14, 36); ctx.quadraticCurveTo(0, 42, -14, 36); ctx.closePath();
    ctx.fillStyle = fleshCol; ctx.fill(); inkStroke(ctx, 2.0);

    // Cabeça em cunha blindada pesada (elmo natural do Bulette!)
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.lineTo(26, -16);
    ctx.lineTo(30, 6);
    ctx.lineTo(20, 18);
    ctx.quadraticCurveTo(0, 10, -20, 18);
    ctx.lineTo(-30, 6);
    ctx.lineTo(-26, -16);
    ctx.closePath();
    const hg = ctx.createLinearGradient(-30, -32, 30, 18);
    hg.addColorStop(0, armorHi); hg.addColorStop(0.5, armorMain); hg.addColorStop(1, armorLo);
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.4);

    // Fenda central da placa craniana + escamas/cravos de escavação
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(0, -32); ctx.lineTo(0, 12);
    ctx.moveTo(-24, -4); ctx.lineTo(24, -4);
    ctx.stroke();

    // Dentes largos serrilhados de triturador de rocha
    ctx.fillStyle = "#f5ecd4";
    [-16, -9, -3, 3, 9, 16].forEach((tx, idx) => {
      const yTop = 14 - Math.abs(idx - 2.5) * 1.2;
      ctx.beginPath(); ctx.moveTo(tx - 2.8, yTop); ctx.lineTo(tx, yTop + 9); ctx.lineTo(tx + 2.8, yTop); ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.2);
    });
    [-11, -4, 4, 11].forEach((tx) => {
      ctx.beginPath(); ctx.moveTo(tx - 2.4, 29); ctx.lineTo(tx, 21); ctx.lineTo(tx + 2.4, 29); ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.1);
    });

    // Olhos pequenos e cruéis protegidos por fendas ósseas
    drawGlowingEye(ctx, -16, -10, 4.2, 2.6, tr.aura ? tr.eye : "#facc15", true);
    drawGlowingEye(ctx, 16, -10, 4.2, 2.6, tr.aura ? tr.eye : "#facc15", true);

    // Nuvem de terra e pedras voando ao romper o solo
    ctx.fillStyle = "#785c42";
    [[-38, 38, 8], [-26, 44, 6], [28, 44, 6.5], [39, 36, 7.5]].forEach(([rx, ry, rr]) => {
      ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.4);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. UMBER HULK / HORROR DE GANCHO (HOOK HORROR)
         (Par/CR>=5 = Umber Hulk de 4 olhos hipnóticos & mandíbulas laterais;
          Ímpar = Horror de Gancho com cabeça blindada de abutre & 2 ganchos erguidos)
     -------------------------------------------------------------------------- */
  ARCHETYPES.umber_hulk_hook = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isHookHorror = tr.crNum < 5 && tr.variant % 2 === 1;

    if (isHookHorror) {
      // HORROR DE GANCHO — Carapaça cinza-azulada, bico adunco & 2 braços em gancho ósseo!
      const chitMain = tr.aura ? tr.skin : "#525e6e";
      const chitHi = shadeHex(chitMain, 0.34);
      const chitLo = shadeHex(chitMain, -0.42);

      // Dois ganchos colossais curvos erguidos de cada lado da cabeça!
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 24, 44);
        ctx.lineTo(dir * 38, 8);
        ctx.bezierCurveTo(dir * 52, -24, dir * 34, -48, dir * 16, -34);
        ctx.quadraticCurveTo(dir * 30, -32, dir * 28, -14);
        ctx.lineTo(dir * 22, 16);
        ctx.lineTo(dir * 16, 44);
        ctx.closePath();
        ctx.fillStyle = "#dfd5c0"; ctx.fill(); inkStroke(ctx, 2.2);
      });

      drawShoulders(ctx, chitLo, 36, 10);

      // Cabeça blindada de abutre-besouro
      ctx.beginPath();
      ctx.ellipse(0, -10, 20, 22, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -10, 22, { skinLight: chitHi, skin: chitMain, skinDark: chitLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Bico adunco blindado central
      ctx.beginPath();
      ctx.moveTo(-10, -2); ctx.quadraticCurveTo(0, -10, 10, -2);
      ctx.quadraticCurveTo(9, 16, 0, 26); ctx.quadraticCurveTo(-9, 16, -10, -2); ctx.closePath();
      ctx.fillStyle = "#2b2a2e"; ctx.fill(); inkStroke(ctx, 2.1);

      // Olhos brilhantes subterrâneos (ecolocalização + visão no escuro)
      drawGlowingEye(ctx, -11, -13, 4.4, 3.2, tr.aura ? tr.eye : "#fde047", false);
      drawGlowingEye(ctx, 11, -13, 4.4, 3.2, tr.aura ? tr.eye : "#fde047", false);
      ctx.restore();
      return;
    }

    // UMBER HULK — Titã subterrâneo quitinoso, 4 olhos (2 compostos + 2 confusores) & mandíbulas!
    const hulkMain = tr.aura ? tr.skin : "#5c4a38";
    const hulkHi = shadeHex(hulkMain, 0.30);
    const hulkLo = shadeHex(hulkMain, -0.42);
    const gazeCol = tr.aura ? tr.eye : "#facc15";

    // Ombros largos e maciços cobertos por placas quitinosas
    drawShoulders(ctx, hulkLo, 46, 2);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-36, 24); ctx.quadraticCurveTo(0, 12, 36, 24); ctx.stroke();

    // Cabeça larga blindada sem pescoço (fundida nos ombros!)
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.quadraticCurveTo(28, -32, 30, -4);
    ctx.quadraticCurveTo(28, 18, 14, 24);
    ctx.lineTo(-14, 24);
    ctx.quadraticCurveTo(-28, 18, -30, -4);
    ctx.quadraticCurveTo(-28, -32, 0, -34);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 32, { skinLight: hulkHi, skin: hulkMain, skinDark: hulkLo });
    ctx.fill(); inkStroke(ctx, 2.4);

    // Crista óssea central na testa
    ctx.beginPath(); ctx.moveTo(-4, -32); ctx.lineTo(0, -40); ctx.lineTo(4, -32); ctx.closePath();
    ctx.fillStyle = hulkHi; ctx.fill(); inkStroke(ctx, 1.7);

    // 2 Olhos compostos escuros externos + 2 Olhos Confusores brilhantes centrais (marca do Umber Hulk!)
    [-20, 20].forEach((ex) => {
      ctx.beginPath(); ctx.ellipse(ex, -8, 6.2, 8.5, ex < 0 ? -0.2 : 0.2, 0, Math.PI * 2);
      ctx.fillStyle = "#1c1614"; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.strokeStyle = "rgba(255,255,255,0.32)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(ex - 1, -10, 3.2, Math.PI * 1.1, Math.PI * 1.6); ctx.stroke();
    });

    // Olhos hipnóticos confusores com anéis psicodélicos sutis
    drawGlowingEye(ctx, -8, -14, 5.2, 4.4, gazeCol, false);
    drawGlowingEye(ctx, 8, -14, 5.2, 4.4, gazeCol, false);
    ctx.strokeStyle = "rgba(250, 204, 21, 0.45)"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(-8, -14, 8, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(8, -14, 8, 0, Math.PI * 2); ctx.stroke();

    // Boca cavernosa + 2 MANDÍBULAS LATERAIS COLOSSAIS de besouro escavador!
    ctx.beginPath(); ctx.ellipse(0, 12, 12, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#2b0a12"; ctx.fill(); inkStroke(ctx, 1.9);

    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 20, 4);
      ctx.bezierCurveTo(dir * 38, 12, dir * 32, 34, dir * 8, 36);
      ctx.lineTo(dir * 14, 26); ctx.lineTo(dir * 7, 22); ctx.lineTo(dir * 16, 16);
      ctx.quadraticCurveTo(dir * 18, 10, dir * 12, 8);
      ctx.closePath();
      ctx.fillStyle = "#2b221a"; ctx.fill(); inkStroke(ctx, 2.1);
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. ROPER / MANTO NEGRO (CLOAKER / DARKMANTLE)
         (Par/Sem Voo = Roper estalagmite de olho único e 6 gavinhas;
          Ímpar/Alado = Cloaker capa viva sombria com asas, presas & olhos rubros)
     -------------------------------------------------------------------------- */
  ARCHETYPES.roper_cloaker = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isCloaker = tr.isWinged || tr.variant % 2 === 1;

    if (isCloaker) {
      // MANTO NEGRO (CLOAKER) — Asas abertas de capa sombria, fecho de marfim & face cruel!
      const cloakMain = "#1c1f2b";
      const cloakHi = "#3b4259";
      const cloakLo = "#0b0d14";

      // Asas de manto rasgado abertas ocupando toda a largura
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 8, -28);
        ctx.bezierCurveTo(dir * 34, -38, dir * 56, -12, dir * 52, 24);
        ctx.quadraticCurveTo(dir * 42, 18, dir * 38, 36);
        ctx.quadraticCurveTo(dir * 26, 22, dir * 20, 40);
        ctx.quadraticCurveTo(dir * 12, 26, 0, 36);
        ctx.closePath();
        const wg = ctx.createLinearGradient(0, -34, dir * 52, 36);
        wg.addColorStop(0, cloakHi); wg.addColorStop(0.5, cloakMain); wg.addColorStop(1, cloakLo);
        ctx.fillStyle = wg; ctx.fill(); inkStroke(ctx, 2.2);

        // Nervuras internas avermelhadas da membrana
        ctx.strokeStyle = "rgba(153, 27, 27, 0.55)"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(dir * 12, -16); ctx.lineTo(dir * 46, 14);
        ctx.moveTo(dir * 14, -6); ctx.lineTo(dir * 34, 28);
        ctx.stroke();
      });

      // Corpo central + "fecho de capa" falso de garras ósseas no topo!
      ctx.beginPath(); ctx.ellipse(0, -4, 20, 26, 0, 0, Math.PI * 2);
      ctx.fillStyle = cloakMain; ctx.fill(); inkStroke(ctx, 2.2);

      // Fecho ósseo enganoso (parece um broche de capa de viagem)
      [-9, 9].forEach((cx) => {
        ctx.beginPath(); ctx.ellipse(cx, -26, 5.5, 3.6, cx < 0 ? 0.35 : -0.35, 0, Math.PI * 2);
        ctx.fillStyle = "#e7dcc4"; ctx.fill(); inkStroke(ctx, 1.5);
      });

      // Olhos rubros estreitos + bocarra branca cheia de presas
      drawGlowingEye(ctx, -9, -12, 5.0, 2.8, "#ef4444", true);
      drawGlowingEye(ctx, 9, -12, 5.0, 2.8, "#ef4444", true);

      ctx.beginPath();
      ctx.moveTo(-16, 2); ctx.quadraticCurveTo(0, -4, 16, 2);
      ctx.quadraticCurveTo(14, 20, 0, 22); ctx.quadraticCurveTo(-14, 20, -16, 2); ctx.closePath();
      ctx.fillStyle = "#450a14"; ctx.fill(); inkStroke(ctx, 2.0);
      ctx.fillStyle = "#f8fafc";
      [-10, -5, 0, 5, 10].forEach((tx) => {
        ctx.beginPath(); ctx.moveTo(tx - 2, 1); ctx.lineTo(tx, 9); ctx.lineTo(tx + 2, 1); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(tx - 1.8, 19); ctx.lineTo(tx, 12); ctx.lineTo(tx + 1.8, 19); ctx.closePath(); ctx.fill();
      });
      ctx.restore();
      return;
    }

    // ROPER — Estalagmite de caverna cônica com 1 olho amarelo central, boca & 6 gavinhas!
    const rockMain = tr.aura ? tr.skin : "#635c54";
    const rockHi = shadeHex(rockMain, 0.30);
    const rockLo = shadeHex(rockMain, -0.42);

    // 6 Gavinhas pegajosas chicoteando de ambos os lados
    [-1, 1].forEach((dir) => {
      [[-18, -14, -46, -34, -44, -14], [-22, 4, -50, -2, -46, 20], [-20, 20, -44, 30, -34, 44]].forEach(([x0, y0, cx, cy, x1, y1]) => {
        ctx.beginPath();
        ctx.moveTo(dir * Math.abs(x0), y0);
        ctx.quadraticCurveTo(dir * Math.abs(cx), cy, dir * Math.abs(x1), y1);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = rockHi; ctx.lineWidth = 3.2; ctx.stroke();
      });
    });

    // Corpo cônico rochoso (estalagmite de caverna)
    ctx.beginPath();
    ctx.moveTo(-36, 44);
    ctx.lineTo(-28, 4);
    ctx.lineTo(-16, -24);
    ctx.lineTo(-6, -46);
    ctx.lineTo(2, -52);
    ctx.lineTo(12, -32);
    ctx.lineTo(26, 2);
    ctx.lineTo(36, 44);
    ctx.closePath();
    const rg = ctx.createLinearGradient(-34, -48, 34, 44);
    rg.addColorStop(0, rockHi); rg.addColorStop(0.55, rockMain); rg.addColorStop(1, rockLo);
    ctx.fillStyle = rg; ctx.fill(); inkStroke(ctx, 2.4);

    // Fissuras de pedra calcária
    ctx.strokeStyle = "rgba(22,13,8,0.42)"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-12, -26); ctx.lineTo(-18, -4);
    ctx.moveTo(12, -24); ctx.lineTo(18, 2);
    ctx.stroke();

    // OLHO ÚNICO CENTRAL enorme e predatório do Roper!
    drawGlowingEye(ctx, 0, -14, 10.5, 8.2, tr.aura ? tr.eye : "#fde047", true);

    // Bocarra horizontal imensa rasgando a rocha cheia de presas afiadas
    ctx.beginPath();
    ctx.moveTo(-24, 10); ctx.quadraticCurveTo(0, 2, 24, 10);
    ctx.quadraticCurveTo(20, 30, 0, 32); ctx.quadraticCurveTo(-20, 30, -24, 10); ctx.closePath();
    ctx.fillStyle = "#2b0912"; ctx.fill(); inkStroke(ctx, 2.1);

    ctx.fillStyle = "#fef9c3";
    [-16, -10, -4, 4, 10, 16].forEach((tx, idx) => {
      const len = idx % 2 === 0 ? 10 : 7;
      ctx.beginPath(); ctx.moveTo(tx - 2.4, 8); ctx.lineTo(tx, 8 + len); ctx.lineTo(tx + 2.4, 8); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx - 2.2, 29); ctx.lineTo(tx, 29 - len * 0.8); ctx.lineTo(tx + 2.2, 29); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. HIDRA MULTI-CABEÇAS (5 CABEÇAS EM LEQUE!)
         (5 pescoços escamados entrelaçados, cristas dorsais, presas & elemento)
     -------------------------------------------------------------------------- */
  ARCHETYPES.hydra_multihead = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const scaleMain = tr.aura ? tr.skin : "#2f6e49";
    const scaleHi = shadeHex(scaleMain, 0.34);
    const scaleLo = shadeHex(scaleMain, -0.40);
    const crestCol = tr.aura ? tr.aura.main : "#eab308";

    const drawHydraHead = (hx, hy, rot, sc, neckStartX) => {
      // Pescoço sinuoso ligando a base ao crânio
      ctx.beginPath();
      ctx.moveTo(neckStartX, 46);
      ctx.quadraticCurveTo(hx * 0.85, (hy + 46) * 0.45, hx, hy + 4);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 14 * sc; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = scaleLo; ctx.lineWidth = 9.5 * sc; ctx.stroke();
      ctx.strokeStyle = scaleMain; ctx.lineWidth = 5.5 * sc; ctx.stroke();

      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(rot);
      ctx.scale(sc, sc);

      // Crista espinhosa atrás da cabeça
      ctx.beginPath();
      ctx.moveTo(-10, -14); ctx.lineTo(-14, -28); ctx.lineTo(-4, -20);
      ctx.lineTo(0, -32); ctx.lineTo(4, -20); ctx.lineTo(14, -28); ctx.lineTo(10, -14);
      ctx.closePath();
      ctx.fillStyle = crestCol; ctx.fill(); inkStroke(ctx, 1.6);

      // Cabeça dracônica-serpentina
      ctx.beginPath();
      ctx.moveTo(0, -24); ctx.lineTo(16, -10); ctx.lineTo(12, 14);
      ctx.lineTo(0, 22); ctx.lineTo(-12, 14); ctx.lineTo(-16, -10); ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -16, -24, 16, 22, { skinLight: scaleHi, skin: scaleMain, skinDark: scaleLo });
      ctx.fill(); inkStroke(ctx, 2.0);

      // Língua bifurcada + presas
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, 29); ctx.lineTo(-3, 33); ctx.moveTo(0, 29); ctx.lineTo(3, 33); ctx.stroke();
      drawFangs(ctx, 16, 6, 6, false);

      drawGlowingEye(ctx, -7, -5, 4.0, 2.6, tr.eye, true);
      drawGlowingEye(ctx, 7, -5, 4.0, 2.6, tr.eye, true);
      ctx.restore();
    };

    // 2 cabeças traseiras altas nas laterais
    drawHydraHead(-34, -20, -0.45, 0.62, -16);
    drawHydraHead(34, -20, 0.45, 0.62, 16);

    // 2 cabeças intermediárias nos flancos
    drawHydraHead(-26, 8, -0.32, 0.72, -10);
    drawHydraHead(26, 8, 0.32, 0.72, 10);

    // 1 cabeça central alfa maior e dominante
    drawHydraHead(0, -26, 0, 0.88, 0);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. OGRO / ETTIN / ONI
         (isMultiHead = Ettin de 2 cabeças; isCaster/var=4 = Oni mágico chifrudo;
          Padrão = Ogro corcunda de queixo gigante e presas tortas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.ogre_ettin_oni = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    if (tr.isMultiHead) {
      // ETTIN — Gigante brutal com DUAS CABEÇAS discutindo nos mesmos ombros!
      const skinMain = tr.aura ? tr.skin : "#8f7a68";
      const skinHi = shadeHex(skinMain, 0.28);
      const skinLo = shadeHex(skinMain, -0.38);

      drawShoulders(ctx, "#4a3220", 46, 8);

      const drawEttinHead = (ox, oy, rot, angryLeft) => {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(rot);
        rrPath(ctx, -16, -24, 32, 38, 10);
        ctx.fillStyle = drawHeadGrad(ctx, -16, -24, 16, 14, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
        ctx.fill(); inkStroke(ctx, 2.1);

        // Cabelo despenteado sujo
        ctx.fillStyle = "#2b1e16";
        ctx.beginPath();
        ctx.moveTo(-16, -14); ctx.lineTo(-12, -30); ctx.lineTo(-2, -22);
        ctx.lineTo(6, -30); ctx.lineTo(16, -14); ctx.quadraticCurveTo(0, -20, -16, -14); ctx.closePath();
        ctx.fill(); inkStroke(ctx, 1.5);

        // Olhos tortos e rosnado com presas
        drawGlowingEye(ctx, -7, -8, 3.6, 2.6, tr.aura ? tr.eye : "#facc15", false);
        drawGlowingEye(ctx, 7, -8, 3.6, 2.6, tr.aura ? tr.eye : "#facc15", false);
        ctx.beginPath(); ctx.ellipse(0, 6, 9, 4.5, angryLeft ? -0.1 : 0.1, 0, Math.PI * 2);
        ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.5);
        drawFangs(ctx, 10, 5.5, 5.0, true);
        ctx.restore();
      };

      drawEttinHead(-21, -8, -0.14, true);
      drawEttinHead(21, -6, 0.16, false);
      ctx.restore();
      return;
    }

    if (tr.isCaster || tr.variant === 4) {
      // ONI — Ogro-Mago oriental de pele azul-índigo, chifres marfim, juba branca & presas!
      const oniMain = tr.aura ? tr.skin : "#2e5285";
      const oniHi = shadeHex(oniMain, 0.34);
      const oniLo = shadeHex(oniMain, -0.40);

      // Juba selvagem branca/prateada flamejante ao fundo
      drawManeRing(ctx, 0, -12, 22, 38, 16, "#e2e8f0");
      drawCollarArmor(ctx, 12, "#7f1d1d", "#eab308");

      // Dois chifres afiados de marfim saindo da testa
      drawHornsPair(ctx, { xBase: 10, yBase: -22, cx: 22, cy: -42, xTip: 18, yTip: -54, color: "#fef3c7" });

      // Rosto largo demoníaco-oriental
      rrPath(ctx, -20, -28, 40, 46, 12);
      ctx.fillStyle = drawHeadGrad(ctx, -20, -28, 20, 18, { skinLight: oniHi, skin: oniMain, skinDark: oniLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Sobrancelhas grossas brancas em chamas + olhos dourados sinistros
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath(); ctx.moveTo(-18, -14); ctx.lineTo(-4, -8); ctx.lineTo(-6, -15); ctx.closePath(); ctx.fill(); inkStroke(ctx, 1.3);
      ctx.beginPath(); ctx.moveTo(18, -14); ctx.lineTo(4, -8); ctx.lineTo(6, -15); ctx.closePath(); ctx.fill(); inkStroke(ctx, 1.3);

      drawGlowingEye(ctx, -9.5, -7, 4.8, 3.2, "#fde047", true);
      drawGlowingEye(ctx, 9.5, -7, 4.8, 3.2, "#fde047", true);

      // Sorriso cruel com presas longas inferiores e superiores
      ctx.beginPath(); ctx.ellipse(0, 9, 13, 6.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.8);
      drawFangs(ctx, 14, 8, 7.5, true);
      drawFangs(ctx, 4, 5, 5.0, false);
      ctx.restore();
      return;
    }

    // OGRO CLÁSSICO — Ombros maciços corcundas, cabeça pequena/larga no queixo & presas tortas
    const ogreMain = tr.aura ? tr.skin : "#9e866b";
    const ogreHi = shadeHex(ogreMain, 0.28);
    const ogreLo = shadeHex(ogreMain, -0.38);

    // Ombros enormes peludos/sujos elevando-se atrás das orelhas
    drawShoulders(ctx, "#4a3320", 48, 0);
    // Correia pesada de ferro atravessando o peito
    ctx.strokeStyle = "#2b1c12"; ctx.lineWidth = 8.0;
    ctx.beginPath(); ctx.moveTo(-34, 48); ctx.lineTo(26, 4); ctx.stroke();

    // Orelhas grandes caídas
    drawRoundEars(ctx, 22, -6, 6.5, ogreMain, ogreLo);

    // Crânio calvo estreito no topo e gigantesco na mandíbula!
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.quadraticCurveTo(18, -32, 20, -10);
    ctx.lineTo(25, 10);
    ctx.quadraticCurveTo(22, 28, 0, 30);
    ctx.quadraticCurveTo(-22, 28, -25, 10);
    ctx.lineTo(-20, -10);
    ctx.quadraticCurveTo(-18, -32, 0, -34);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -2, 28, { skinLight: ogreHi, skin: ogreMain, skinDark: ogreLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Arcada superciliar maciça + olhinhos furiosos
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(-17, -14); ctx.lineTo(-4, -10); ctx.moveTo(17, -14); ctx.lineTo(4, -10); ctx.stroke();
    drawGlowingEye(ctx, -9.5, -7, 3.8, 2.6, tr.aura ? tr.eye : "#facc15", false);
    drawGlowingEye(ctx, 9.5, -7, 3.8, 2.6, tr.aura ? tr.eye : "#facc15", false);

    // Nariz largo achatado + boca bruta com presas inferiores desiguais
    ctx.beginPath(); ctx.ellipse(0, 2, 7.5, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = ogreLo; ctx.fill(); inkStroke(ctx, 1.6);

    ctx.beginPath(); ctx.moveTo(-16, 15); ctx.quadraticCurveTo(0, 22, 16, 15);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6; ctx.stroke();
    drawFangs(ctx, 17, 9, 9.5, true);
    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. TROLL REGENERADOR
         (Pele verde-musgo verruguenta, nariz comprido torto, orelhas longas & regeneração)
     -------------------------------------------------------------------------- */
  ARCHETYPES.troll_beast = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const trollMain = tr.element === "frost" ? "#4b758a" : (tr.aura ? tr.skin : "#3d6b3c");
    const trollHi = shadeHex(trollMain, 0.34);
    const trollLo = shadeHex(trollMain, -0.42);
    const regenCol = tr.element === "frost" ? "#7dd3fc" : "#4ade80";

    // Ombros esguios e curvados com postura predatória
    drawShoulders(ctx, trollLo, 40, 8);

    // Cabeleira negra-esverdeada selvagem e emaranhada
    ctx.beginPath();
    ctx.moveTo(-26, 6); ctx.lineTo(-34, -20); ctx.lineTo(-20, -34);
    ctx.lineTo(-8, -46); ctx.lineTo(0, -34); ctx.lineTo(10, -48);
    ctx.lineTo(22, -34); ctx.lineTo(34, -18); ctx.lineTo(26, 6); ctx.closePath();
    ctx.fillStyle = "#1d261c"; ctx.fill(); inkStroke(ctx, 2.1);

    // Orelhas compridas pontudas caídas nas laterais
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -12);
      ctx.quadraticCurveTo(dir * 38, -20, dir * 44, -2);
      ctx.quadraticCurveTo(dir * 30, 4, dir * 16, 2);
      ctx.closePath();
      ctx.fillStyle = trollMain; ctx.fill(); inkStroke(ctx, 2.0);
    });

    // Rosto alongado, magro e monstruoso de Troll
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.quadraticCurveTo(20, -26, 19, -4);
    ctx.lineTo(16, 16);
    ctx.quadraticCurveTo(0, 32, -16, 16);
    ctx.lineTo(-19, -4);
    ctx.quadraticCurveTo(-20, -26, 0, -30);
    ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -20, -30, 20, 30, { skinLight: trollHi, skin: trollMain, skinDark: trollLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Verrugas e textura de borracha regeneradora
    ctx.fillStyle = trollLo;
    [[-13, 4, 2.4], [14, -1, 2.2], [-11, -18, 2.0], [12, 10, 2.5]].forEach(([wx, wy, wr]) => {
      ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.fill();
    });

    // Cicatriz brilhando em verde regenerativo na bochecha!
    ctx.save();
    ctx.strokeStyle = regenCol; ctx.lineWidth = 2.2;
    ctx.shadowColor = regenCol; ctx.shadowBlur = 7;
    ctx.beginPath(); ctx.moveTo(-14, -2); ctx.lineTo(-5, 9); ctx.stroke();
    ctx.restore();

    // Bocarra escancarada repleta de presas compridas e desiguais
    ctx.beginPath();
    ctx.moveTo(-15, 11); ctx.quadraticCurveTo(0, 6, 15, 11);
    ctx.quadraticCurveTo(13, 27, 0, 28); ctx.quadraticCurveTo(-13, 27, -15, 11); ctx.closePath();
    ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.9);
    drawFangs(ctx, 10, 8.5, 7.5, false);
    drawFangs(ctx, 25, 6.5, 7.0, true);

    // Nariz comprido, caído e torto (marca clássica dos Trolls D&D!)
    ctx.beginPath();
    ctx.moveTo(-4, -10);
    ctx.quadraticCurveTo(-7, 6, -1, 16);
    ctx.quadraticCurveTo(8, 13, 5, -10);
    ctx.closePath();
    ctx.fillStyle = trollHi; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.fillStyle = "#160d08";
    ctx.beginPath(); ctx.arc(-2.5, 11, 1.5, 0, Math.PI * 2); ctx.arc(2.5, 10, 1.5, 0, Math.PI * 2); ctx.fill();

    // Olhos profundos e famintos
    drawGlowingEye(ctx, -9.5, -10, 4.4, 3.0, tr.aura ? tr.eye : "#fde047", true);
    drawGlowingEye(ctx, 9.5, -10, 4.4, 3.0, tr.aura ? tr.eye : "#fde047", true);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-16, -16); ctx.lineTo(-4, -12); ctx.moveTo(16, -16); ctx.lineTo(4, -12); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. CICLOPE / FOMORIANO
         (Par = Ciclope de 1 olho colossal central & barba;
          Ímpar/Fada/Necrótico = Fomoriano assimétrico com Olho Maligno amaldiçoado)
     -------------------------------------------------------------------------- */
  ARCHETYPES.cyclops_fomorian = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isFomorian = tr.element === "necrotic" || tr.element === "psychic" || tr.variant % 2 === 1;

    if (isFomorian) {
      // FOMORIANO — Gigante deformado por maldição feérica, rosto assimétrico & Olho Maligno!
      const skinMain = tr.aura ? tr.skin : "#7a687c";
      const skinHi = shadeHex(skinMain, 0.30);
      const skinLo = shadeHex(skinMain, -0.40);
      const curseCol = "#c084fc";

      // Ombros assimétricos (um muito mais alto que o outro!)
      ctx.beginPath();
      ctx.moveTo(-44, 46); ctx.quadraticCurveTo(-44, -6, -18, -2);
      ctx.lineTo(18, 12); ctx.quadraticCurveTo(40, 18, 42, 46); ctx.closePath();
      ctx.fillStyle = "#3b2c3e"; ctx.fill(); inkStroke(ctx, 2.3);

      // Cabeça grotescamente assimétrica com protuberância craniana
      ctx.beginPath();
      ctx.moveTo(-10, -34);
      ctx.bezierCurveTo(18, -42, 30, -14, 24, 12);
      ctx.quadraticCurveTo(12, 28, -8, 26);
      ctx.quadraticCurveTo(-28, 22, -24, -4);
      ctx.bezierCurveTo(-26, -24, -20, -32, -10, -34);
      ctx.closePath();
      ctx.fillStyle = drawRadialHeadGrad(ctx, 2, -6, 30, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Olho esquerdo pequeno e encolhido vs OLHO MALIGNO DIREITO GIGANTE e brilhante!
      drawGlowingEye(ctx, -12, -4, 3.2, 2.4, "#fef08a", false);
      ctx.save();
      ctx.shadowColor = curseCol; ctx.shadowBlur = 12;
      drawGlowingEye(ctx, 9, -12, 10.5, 9.2, curseCol, true);
      ctx.restore();

      // Veias arroxeadas irradiando do Olho Maligno
      ctx.strokeStyle = "#581c87"; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(19, -18); ctx.lineTo(25, -24);
      ctx.moveTo(19, -6); ctx.lineTo(24, 0);
      ctx.moveTo(2, -22); ctx.lineTo(-4, -30);
      ctx.stroke();

      // Boca torta cheia de dentes irregulares
      ctx.beginPath();
      ctx.moveTo(-14, 14); ctx.quadraticCurveTo(2, 8, 16, 17);
      ctx.quadraticCurveTo(0, 25, -14, 14); ctx.closePath();
      ctx.fillStyle = "#2b0912"; ctx.fill(); inkStroke(ctx, 1.8);
      drawFangs(ctx, 14, 7, 6, false);
      ctx.restore();
      return;
    }

    // CICLOPE CLÁSSICO — Olho único gigantesco no centro da testa, sobrancelha e barba selvagem!
    const skinMain = tr.aura ? tr.skin : "#b88a68";
    const skinHi = shadeHex(skinMain, 0.28);
    const skinLo = shadeHex(skinMain, -0.36);
    const beardCol = "#3a2518";

    drawFurTufts(ctx, 0, 22, 42, 16, "#5c422c");
    drawShoulders(ctx, "#5c422c", 46, 6);
    drawRoundEars(ctx, 23, -6, 6.5, skinMain, skinLo);

    // Crânio colossal robusto
    rrPath(ctx, -22, -36, 44, 54, 14);
    ctx.fillStyle = drawHeadGrad(ctx, -22, -36, 22, 18, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.4);

    // Barba selvagem e espessa
    ctx.beginPath();
    ctx.moveTo(-22, 4); ctx.quadraticCurveTo(-24, 30, 0, 40);
    ctx.quadraticCurveTo(24, 30, 22, 4); ctx.quadraticCurveTo(0, 16, -22, 4); ctx.closePath();
    ctx.fillStyle = beardCol; ctx.fill(); inkStroke(ctx, 2.0);

    // Sobrancelha única gigantesca arqueada sobre o olho central
    ctx.beginPath();
    ctx.moveTo(-18, -22); ctx.quadraticCurveTo(0, -32, 18, -22);
    ctx.quadraticCurveTo(0, -24, -18, -22); ctx.closePath();
    ctx.fillStyle = beardCol; ctx.fill(); inkStroke(ctx, 1.7);

    // OLHO ÚNICO COLOSSAL NO CENTRO DO ROSTO!
    ctx.beginPath();
    ctx.ellipse(0, -10, 14, 10.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#f8f4e8"; ctx.fill(); inkStroke(ctx, 2.2);

    // Íris enorme detalhada + pupila
    ctx.beginPath(); ctx.arc(0, -10, 7.6, 0, Math.PI * 2);
    ctx.fillStyle = tr.aura ? tr.eye : "#d97706"; ctx.fill(); inkStroke(ctx, 1.5);
    ctx.beginPath(); ctx.arc(0, -10, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = "#120a07"; ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(-3, -13, 2.2, 0, Math.PI * 2); ctx.fill();

    // Nariz largo + boca rosnando sob a barba
    ctx.beginPath(); ctx.ellipse(0, 6, 7.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = skinLo; ctx.fill(); inkStroke(ctx, 1.6);
    ctx.beginPath(); ctx.moveTo(-10, 16); ctx.quadraticCurveTo(0, 12, 10, 16);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.4; ctx.stroke();
    drawFangs(ctx, 16, 6, 5.5, true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. GIGANTE ELEMENTAL (FOGO / GELO / TEMPESTADE / NUVENS / PEDRA)
         (4 identidades visuais distintas conforme elemento/variante!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.giant_elemental_kin = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    let kind = tr.variant % 4; // 0=fogo, 1=gelo, 2=tempestade, 3=pedra
    if (tr.element === "fire") kind = 0;
    else if (tr.element === "frost") kind = 1;
    else if (tr.element === "lightning") kind = 2;

    if (kind === 0) {
      // GIGANTE DO FOGO — Pele carvão, barba de chamas vivas & elmo forjado em ferro negro!
      drawCollarArmor(ctx, 8, "#27272a", "#f97316");
      rrPath(ctx, -21, -32, 42, 48, 11);
      ctx.fillStyle = drawHeadGrad(ctx, -21, -32, 21, 16, { skinLight: "#52525b", skin: "#2e2a2c", skinDark: "#141214" });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Barba flamejante ardendo em laranja e amarelo!
      ctx.beginPath();
      ctx.moveTo(-21, 2); ctx.lineTo(-24, 26); ctx.lineTo(-12, 38); ctx.lineTo(-6, 28);
      ctx.lineTo(0, 44); ctx.lineTo(6, 28); ctx.lineTo(12, 38); ctx.lineTo(24, 26);
      ctx.lineTo(21, 2); ctx.quadraticCurveTo(0, 14, -21, 2); ctx.closePath();
      const fg = ctx.createLinearGradient(0, 2, 0, 44);
      fg.addColorStop(0, "#fef08a"); fg.addColorStop(0.45, "#f97316"); fg.addColorStop(1, "#b91c1c");
      ctx.fillStyle = fg; ctx.fill(); inkStroke(ctx, 1.9);

      // Elmo de forja pesado com crista de metal incandescente
      ctx.beginPath();
      ctx.moveTo(-24, -14); ctx.lineTo(-20, -36); ctx.lineTo(0, -44); ctx.lineTo(20, -36); ctx.lineTo(24, -14);
      ctx.lineTo(0, -18); ctx.closePath();
      ctx.fillStyle = "#3f3f46"; ctx.fill(); inkStroke(ctx, 2.2);
      ctx.strokeStyle = "#f97316"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-21, -18); ctx.lineTo(21, -18); ctx.stroke();

      drawGlowingEye(ctx, -9.5, -7, 4.4, 2.8, "#fef08a", false);
      drawGlowingEye(ctx, 9.5, -7, 4.4, 2.8, "#fef08a", false);
      drawSparkle(ctx, -28, -22, 3.4, "#fde047");
      ctx.restore();
      return;
    }

    if (kind === 1) {
      // GIGANTE DO GELO — Pele azul-glacial, elmo viking chifrudo & barba branca com estalactites!
      drawFurTufts(ctx, 0, 20, 44, 16, "#e2e8f0");
      drawShoulders(ctx, "#334155", 46, 6);
      drawHornsPair(ctx, { xBase: 18, yBase: -24, cx: 40, cy: -28, xTip: 38, yTip: -52, color: "#f1f5f9" });

      rrPath(ctx, -20, -32, 40, 48, 11);
      ctx.fillStyle = drawHeadGrad(ctx, -20, -32, 20, 16, { skinLight: "#bae6fd", skin: "#5b89b0", skinDark: "#1e3a5f" });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Elmo de ferro nórdico
      ctx.beginPath();
      ctx.arc(0, -16, 22, Math.PI, 0); ctx.lineTo(22, -12); ctx.lineTo(-22, -12); ctx.closePath();
      ctx.fillStyle = "#64748b"; ctx.fill(); inkStroke(ctx, 2.2);

      // Barba congelada em pontas de gelo!
      ctx.beginPath();
      ctx.moveTo(-20, 2); ctx.lineTo(-18, 28); ctx.lineTo(-10, 40); ctx.lineTo(-4, 28);
      ctx.lineTo(0, 45); ctx.lineTo(4, 28); ctx.lineTo(10, 40); ctx.lineTo(18, 28);
      ctx.lineTo(20, 2); ctx.quadraticCurveTo(0, 14, -20, 2); ctx.closePath();
      ctx.fillStyle = "#e0f2fe"; ctx.fill(); inkStroke(ctx, 1.9);

      drawGlowingEye(ctx, -9.5, -7, 4.4, 2.8, "#7dd3fc", false);
      drawGlowingEye(ctx, 9.5, -7, 4.4, 2.8, "#7dd3fc", false);
      ctx.restore();
      return;
    }

    if (kind === 2) {
      // GIGANTE DA TEMPESTADE — Pele cinza-arroxeada real, coroa dourada, cabelo elétrico & raios!
      drawCollarArmor(ctx, 10, "#1e3a8a", "#eab308");

      // Cabelo tempestuoso erguido pela eletricidade
      ctx.beginPath();
      ctx.moveTo(-26, 12); ctx.lineTo(-34, -18); ctx.lineTo(-18, -38);
      ctx.lineTo(0, -44); ctx.lineTo(18, -38); ctx.lineTo(34, -18); ctx.lineTo(26, 12); ctx.closePath();
      ctx.fillStyle = "#cbd5e1"; ctx.fill(); inkStroke(ctx, 2.0);

      rrPath(ctx, -19, -30, 38, 46, 12);
      ctx.fillStyle = drawHeadGrad(ctx, -19, -30, 19, 16, { skinLight: "#c4b5fd", skin: "#6e6896", skinDark: "#312e54" });
      ctx.fill(); inkStroke(ctx, 2.2);

      // Barba nobre prateada + coroa de tempestade
      ctx.beginPath();
      ctx.moveTo(-18, 4); ctx.quadraticCurveTo(0, 36, 18, 4); ctx.quadraticCurveTo(0, 14, -18, 4); ctx.closePath();
      ctx.fillStyle = "#e2e8f0"; ctx.fill(); inkStroke(ctx, 1.8);
      drawPortraitCrown(ctx, -32, "#eab308");

      // Raios elétricos faiscando nos lados
      ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-36, -24); ctx.lineTo(-26, -16); ctx.lineTo(-32, -8); ctx.lineTo(-22, 0);
      ctx.moveTo(36, -24); ctx.lineTo(26, -16); ctx.lineTo(32, -8); ctx.lineTo(22, 0);
      ctx.stroke();

      drawGlowingEye(ctx, -9, -7, 4.6, 3.0, "#fef08a", false);
      drawGlowingEye(ctx, 9, -7, 4.6, 3.0, "#fef08a", false);
      ctx.restore();
      return;
    }

    // GIGANTE DE PEDRA — Rosto calvo esculpido em facetas de granito, solene e monolítico!
    drawShoulders(ctx, "#57534e", 46, 6);
    ctx.beginPath();
    ctx.moveTo(0, -38); ctx.lineTo(22, -24); ctx.lineTo(21, 8);
    ctx.lineTo(12, 26); ctx.lineTo(-12, 26); ctx.lineTo(-21, 8); ctx.lineTo(-22, -24); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -22, -38, 22, 26, { skinLight: "#a8a29e", skin: "#78716c", skinDark: "#44403c" });
    ctx.fill(); inkStroke(ctx, 2.4);

    // Linhas cinzeladas geométricas na face de granito
    ctx.strokeStyle = "rgba(28, 25, 23, 0.55)"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-18, -14); ctx.lineTo(0, -8); ctx.lineTo(18, -14);
    ctx.moveTo(0, -8); ctx.lineTo(0, 8);
    ctx.moveTo(-10, 16); ctx.lineTo(10, 16);
    ctx.stroke();

    drawGlowingEye(ctx, -9.5, -8, 4.0, 2.6, tr.aura ? tr.eye : "#e2e8f0", false);
    drawGlowingEye(ctx, 9.5, -8, 4.0, 2.6, tr.aura ? tr.eye : "#e2e8f0", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. YETI / WENDIGO
         (Par = Yeti branco-glacial com chifres curtos & olhar congelante;
          Ímpar/Necrótico = Wendigo com crânio de cervo galhado & brasas glaciais)
     -------------------------------------------------------------------------- */
  ARCHETYPES.yeti_wendigo = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isWendigo = tr.element === "necrotic" || tr.variant % 2 === 1;

    if (isWendigo) {
      // WENDIGO — Crânio descarnado de cervo galhado fundido a ombros peludos famintos!
      const boneHi = "#f3eee2";
      const boneMain = "#cfc6b4";
      const boneLo = "#6e675a";
      const eyeGlow = tr.aura ? tr.eye : "#38bdf8";

      // Galhadas negras retorcidas altíssimas ao fundo
      [-1, 1].forEach((dir) => {
        ctx.strokeStyle = "#0e0a0c"; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.lineJoin = "round";
        const drawAnt = () => {
          ctx.beginPath();
          ctx.moveTo(dir * 10, -24);
          ctx.quadraticCurveTo(dir * 26, -40, dir * 36, -56);
          ctx.moveTo(dir * 20, -38); ctx.lineTo(dir * 14, -54);
          ctx.moveTo(dir * 28, -44); ctx.lineTo(dir * 44, -42);
          ctx.stroke();
        };
        drawAnt();
        ctx.strokeStyle = "#3f3834"; ctx.lineWidth = 3.0; drawAnt();
      });

      // Ombros esqueléticos envoltos em pele rasgada e neve
      drawFurTufts(ctx, 0, 22, 38, 16, "#2c282a");
      drawShoulders(ctx, "#2c282a", 42, 8);

      // Crânio alongado de cervo descarnado
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.quadraticCurveTo(20, -28, 20, -6);
      ctx.lineTo(13, 18);
      ctx.lineTo(8, 30);
      ctx.lineTo(-8, 30);
      ctx.lineTo(-13, 18);
      ctx.lineTo(-20, -6);
      ctx.quadraticCurveTo(-20, -28, 0, -32);
      ctx.closePath();
      const bg = ctx.createRadialGradient(-5, -14, 4, 0, 0, 30);
      bg.addColorStop(0, boneHi); bg.addColorStop(0.55, boneMain); bg.addColorStop(1, boneLo);
      ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.3);

      // Fossa nasal profunda alongada + rachadura frontal
      ctx.fillStyle = "#120c10";
      ctx.beginPath(); ctx.ellipse(0, 14, 4.8, 9.5, 0, 0, Math.PI * 2); ctx.fill();

      // Órbitas vazias ardendo em fogo glacial azul
      [-10, 10].forEach((ex) => {
        ctx.beginPath(); ctx.ellipse(ex, -8, 6.2, 5.2, ex < 0 ? 0.2 : -0.2, 0, Math.PI * 2);
        ctx.fillStyle = "#0e0a10"; ctx.fill(); inkStroke(ctx, 1.5);
        ctx.save();
        ctx.shadowColor = eyeGlow; ctx.shadowBlur = 9;
        ctx.beginPath(); ctx.arc(ex, -8, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = "#e0f2fe"; ctx.fill();
        ctx.restore();
      });

      // Presas afiadas despontando da mandíbula óssea
      drawFangs(ctx, 26, 6, 7.5, false);
      ctx.restore();
      return;
    }

    // YETI DAS NEVES — Pelagem branca espessa, chifres curvados, face azul-gelo & olhar congelante!
    const furMain = "#eef4f8";
    const furLo = "#94a3b8";
    const faceCol = "#5b7f9c";

    // Ombros e juba colossais nevados
    drawFurTufts(ctx, 0, 18, 44, 18, furLo);
    drawShoulders(ctx, furMain, 46, 4);
    drawManeRing(ctx, 0, -4, 24, 38, 16, furMain);

    // Chifres escuros curvados despontando do topo da juba branca
    drawHornsPair(ctx, { xBase: 14, yBase: -22, cx: 36, cy: -30, xTip: 34, yTip: -48, color: "#334155" });

    // Face azul-glacial simiesca/bestial feroz
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.quadraticCurveTo(22, -22, 22, 0);
    ctx.quadraticCurveTo(20, 20, 0, 26);
    ctx.quadraticCurveTo(-20, 20, -22, 0);
    ctx.quadraticCurveTo(-22, -22, 0, -26);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -2, 25, { skinLight: "#93c5fd", skin: faceCol, skinDark: "#1e3a5f" });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Arcada pesada + olhar congelante brilhante (Olhar Arrepiante do Yeti!)
    ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-17, -13); ctx.lineTo(-4, -9); ctx.moveTo(17, -13); ctx.lineTo(4, -9); ctx.stroke();
    drawGlowingEye(ctx, -9.5, -7, 4.8, 3.2, "#38bdf8", false);
    drawGlowingEye(ctx, 9.5, -7, 4.8, 3.2, "#38bdf8", false);

    // Nariz largo escuro + bocarra em rugido com grandes presas
    ctx.beginPath(); ctx.ellipse(0, 2, 7.5, 4.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#1e293b"; ctx.fill();

    ctx.beginPath(); ctx.ellipse(0, 14, 13.5, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.9);
    drawFangs(ctx, 8, 8.5, 7.5, false);
    drawFangs(ctx, 20, 6.5, 6.0, true);

    // Cristais de geada brilhando no ar ao redor
    drawSparkle(ctx, -32, -22, 3.6, "#bae6fd");
    drawSparkle(ctx, 32, -16, 3.0, "#e0f2fe");
    ctx.restore();
  };

  cArt.registerArchetypes(ARCHETYPES, LABELS, {
    id: "creatures_pack_6_dragoes_gigantes_monstros",
    label: "Pack 6 Criaturas: Dragões, Gigantes & Monstruosidades (+20)",
    version: "7.4.0"
  });
})(window);
