/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 2, ENTREGA 2.2: PACK 1 DE CRIATURAS
   (MAMÍFEROS DIFERENCIADOS — +20 ARQUÉTIPOS ANATÔMICOS)
   Arquivo: js/core/art-packs/creatures-pack1-mamiferos.js
   Registro automático via: window.LIVRO_ALMA_CREATURE_ART.registerArchetypes(...)
   Arquétipos incluídos (20):
     [Parte 1/2] rat_mouse, meerkat_weasel, badger_wolverine, squirrel_rabbit,
                 bat_stirge, unicorn_pegasus, horse_nightmare, deer_elk,
                 goat_ram, boar_warthog
     [Parte 2/2] bull_bison, elephant_mammoth, rhino_hippo,
                 armadillo_mole_porcupine, camel_llama, ape_gorilla,
                 hyena_jackal_fox, bear_dedicated, panther_cat, lion_tiger
   ============================================================================ */

(function (global) {
  "use strict";

  const cArt = global.LIVRO_ALMA_CREATURE_ART;
  if (!cArt || typeof cArt.registerArchetypes !== "function" || !cArt.HELPERS) return;

  const H = cArt.HELPERS;
  const {
    inkStroke, rrPath, drawGlowingEye, drawBackWings,
    drawFurTufts, drawShoulders, drawHeadGrad, drawRadialHeadGrad,
    drawFangs, drawWhiskers, drawPointedEars, drawRoundEars,
    drawSparkle, shadeHex
  } = H;

  const LABELS = {
    rat_mouse:                "Rato / Camundongo / Craniorato",
    meerkat_weasel:           "Suricato / Doninha / Guaxinim",
    badger_wolverine:         "Texugo / Carcaju",
    squirrel_rabbit:          "Esquilo / Coelho / Castor",
    bat_stirge:               "Morcego / Stirge",
    unicorn_pegasus:          "Unicórnio / Pégaso / Alicórnio",
    horse_nightmare:          "Cavalo / Corcel / Pesadelo",
    deer_elk:                 "Cervo / Alce / Rena",
    goat_ram:                 "Cabra / Carneiro / Ovelha",
    boar_warthog:             "Javali / Porco / Warthog",
    bull_bison:               "Touro / Bisão / Búfalo",
    elephant_mammoth:         "Elefante / Mamute",
    rhino_hippo:              "Rinoceronte / Hipopótamo",
    armadillo_mole_porcupine: "Tatu / Toupeira / Porco-Espinho",
    camel_llama:              "Camelo / Lhama / Girafa",
    ape_gorilla:              "Gorila / Macaco / Babuíno",
    hyena_jackal_fox:         "Hiena / Chacal / Raposa",
    bear_dedicated:           "Urso (Pardo / Polar / Negro)",
    panther_cat:              "Pantera / Gato / Lince",
    lion_tiger:               "Leão / Tigre / Dentes-de-Sabre"
  };

  const ARCHETYPES = {};

  /* --------------------------------------------------------------------------
     1. RATO / CAMUNDONGO / RATAZANA / CRANIORATO
        (Orelhas enormes arredondadas, focinho em cunha, incisivos e bigodes)
     -------------------------------------------------------------------------- */
  ARCHETYPES.rat_mouse = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const isCranium = tr.element === "psychic";
    const earInner = isCranium ? "#f472b6" : "#d99ca0";
    const noseCol = "#e39ca0";

    // Ombros curvados e pequenos
    ctx.beginPath();
    ctx.moveTo(-28, 42);
    ctx.quadraticCurveTo(-24, 16, -12, 8);
    ctx.lineTo(12, 8);
    ctx.quadraticCurveTo(24, 16, 28, 42);
    ctx.closePath();
    ctx.fillStyle = tr.skinDark;
    ctx.fill();
    inkStroke(ctx, 2.1);

    // Cauda fina rosada enrolando lateralmente ao fundo
    ctx.beginPath();
    ctx.moveTo(22, 34);
    ctx.bezierCurveTo(44, 30, 48, 4, 34, -2);
    ctx.strokeStyle = "#160d08";
    ctx.lineWidth = 6.2;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.strokeStyle = "#d99ca0";
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // Orelhas enormes bem altas (traço inconfundível de roedor)
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.ellipse(dir * 22, -24, 16, 17, dir * -0.25, 0, Math.PI * 2);
      ctx.fillStyle = tr.skin;
      ctx.fill();
      inkStroke(ctx, 2.0);

      ctx.beginPath();
      ctx.ellipse(dir * 22, -23, 10.5, 11.5, dir * -0.25, 0, Math.PI * 2);
      ctx.fillStyle = earInner;
      ctx.fill();
      ctx.strokeStyle = "rgba(92, 42, 48, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    // Crânio triangular + focinho comprido afunilado
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(18, -24, 21, -4);
    ctx.quadraticCurveTo(22, 8, 12, 17);
    ctx.lineTo(6, 26);
    ctx.lineTo(-6, 26);
    ctx.lineTo(-12, 17);
    ctx.quadraticCurveTo(-22, 8, -21, -4);
    ctx.quadraticCurveTo(-18, -24, 0, -28);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 26, tr);
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Craniorato: cérebro psíquico exposto pulsante
    if (isCranium) {
      ctx.save();
      ctx.shadowColor = "#ec4899";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.ellipse(0, -20, 14, 10, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#f472b6";
      ctx.fill();
      inkStroke(ctx, 1.6);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#831843";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(0, -30); ctx.lineTo(0, -10);
      ctx.moveTo(-10, -22); ctx.quadraticCurveTo(-4, -18, -9, -14);
      ctx.moveTo(10, -22); ctx.quadraticCurveTo(4, -18, 9, -14);
      ctx.stroke();
      ctx.restore();
    }

    // Incisivos duplos proeminentes
    ctx.fillStyle = "#fef9c3";
    ctx.strokeStyle = "#160d08";
    ctx.lineWidth = 1.2;
    ctx.fillRect(-5, 22, 4.6, 8);
    ctx.strokeRect(-5, 22, 4.6, 8);
    ctx.fillRect(0.4, 22, 4.6, 8);
    ctx.strokeRect(0.4, 22, 4.6, 8);

    // Bochecha/focinho claro e trufa rosada
    ctx.beginPath();
    ctx.ellipse(0, 16, 7.2, 5.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = noseCol;
    ctx.fill();
    inkStroke(ctx, 1.6);
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.beginPath();
    ctx.ellipse(-2, 14.5, 2.2, 1.2, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Bigodes longos curvados
    drawWhiskers(ctx, 15, 7, 26, "rgba(235, 225, 210, 0.85)");

    // Olhos redondos brilhantes de roedor (negros ou arcanos se elemento ativo)
    const eyeCol = tr.aura ? tr.eye : "#1f1414";
    [-9.5, 9.5].forEach((ex) => {
      if (tr.aura || isCranium) {
        drawGlowingEye(ctx, ex, -3, 4.4, 4.4, tr.eye, false);
      } else {
        ctx.beginPath();
        ctx.arc(ex, -3, 4.4, 0, Math.PI * 2);
        ctx.fillStyle = eyeCol;
        ctx.fill();
        ctx.strokeStyle = "#0e0807";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(ex - 1.5, -4.5, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. SURICATO / DONINHA / FURÃO / LONTRA / QUATI / GUAXINIM
        (Postura ereta esbelta, máscara escura nos olhos e peitoral claro)
     -------------------------------------------------------------------------- */
  ARCHETYPES.meerkat_weasel = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isRaccoon = tr.variant === 4;
    const isOtter = tr.variant === 3;
    const maskCol = "#261a14";
    const chestCol = "#f3e6cf";

    // Pescoço e tronco eretos esguios (pose sentinela típica do suricato)
    ctx.beginPath();
    ctx.moveTo(-22, 46);
    ctx.quadraticCurveTo(-19, 18, -13, 0);
    ctx.lineTo(13, 0);
    ctx.quadraticCurveTo(19, 18, 22, 46);
    ctx.closePath();
    ctx.fillStyle = tr.skin;
    ctx.fill();
    inkStroke(ctx, 2.1);

    // Peitoral creme claro
    ctx.beginPath();
    ctx.moveTo(-11, 46);
    ctx.quadraticCurveTo(-10, 18, -7, 4);
    ctx.lineTo(7, 4);
    ctx.quadraticCurveTo(10, 18, 11, 46);
    ctx.closePath();
    ctx.fillStyle = chestCol;
    ctx.fill();

    // Braços recolhidos discretamente no peito (pose curiosa de suricato)
    if (!isRaccoon && !isOtter) {
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 16, 20);
        ctx.quadraticCurveTo(dir * 19, 34, dir * 8, 38);
        ctx.quadraticCurveTo(dir * 6, 32, dir * 11, 22);
        ctx.closePath();
        ctx.fillStyle = tr.skinDark;
        ctx.fill();
        inkStroke(ctx, 1.7);
      });
    }

    // Orelhas pequenas baixas / arredondadas laterais
    drawRoundEars(ctx, 19, -20, isRaccoon ? 8.5 : 6.2, isRaccoon ? maskCol : tr.skinDark, chestCol);

    // Cabeça oval levemente larga nas bochechas
    ctx.beginPath();
    ctx.ellipse(0, -14, isRaccoon ? 22 : 19, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -14, 21, tr);
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Máscara escura típica de suricato / guaxinim ao redor dos olhos
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.ellipse(dir * 8.5, -16, isRaccoon ? 9.5 : 7.2, isRaccoon ? 6.2 : 5.4, dir * 0.25, 0, Math.PI * 2);
      ctx.fillStyle = maskCol;
      ctx.fill();
    });

    // Risca clara na testa (guaxinim) ou focinho claro (suricato/doninha)
    ctx.beginPath();
    ctx.ellipse(0, -5, 10, 8.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = chestCol;
    ctx.fill();
    inkStroke(ctx, 1.5);

    // Focinho afunilado escuro com brilho
    ctx.beginPath();
    ctx.moveTo(-4.8, -8);
    ctx.lineTo(4.8, -8);
    ctx.quadraticCurveTo(0, -1, -4.8, -8);
    ctx.closePath();
    ctx.fillStyle = "#18100d";
    ctx.fill();

    // Linha vertical da boca sorridente/alerta
    ctx.strokeStyle = "#18100d";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -3); ctx.lineTo(0, 0);
    ctx.moveTo(-4.5, 1); ctx.quadraticCurveTo(0, 3, 4.5, 1);
    ctx.stroke();

    // Bigodes finos
    drawWhiskers(ctx, -4, 9, 16, "rgba(240, 232, 216, 0.78)");

    // Olhos expressivos atentos sobre a máscara escura
    [-8.5, 8.5].forEach((ex) => {
      if (tr.aura) {
        drawGlowingEye(ctx, ex, -16, 3.8, 3.8, tr.eye, false);
      } else {
        ctx.beginPath();
        ctx.arc(ex, -16, 3.8, 0, Math.PI * 2);
        ctx.fillStyle = "#120c0a";
        ctx.fill();
        ctx.strokeStyle = "#f2e6cf";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(ex - 1.3, -17.3, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. TEXUGO / CARCAJU
        (Corpo largo musculoso, cabeça em cunha, faixas P&B faciais e garras)
     -------------------------------------------------------------------------- */
  ARCHETYPES.badger_wolverine = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const stripeWhite = "#efe9dc";
    const stripeBlack = "#1f1d20";

    // Ombros largos e maciços com tufos de pelos
    drawFurTufts(ctx, 0, 22, 33, 14, tr.skinDark);
    drawShoulders(ctx, stripeBlack, 42, 6);

    // Orelhas pequenas baixas com borda branca
    drawRoundEars(ctx, 21, -22, 8, stripeBlack, stripeWhite);

    // Cabeça larga afunilada em cunha
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.quadraticCurveTo(25, -24, 28, -2);
    ctx.quadraticCurveTo(26, 16, 12, 26);
    ctx.lineTo(-12, 26);
    ctx.quadraticCurveTo(-26, 16, -28, -2);
    ctx.quadraticCurveTo(-25, -24, 0, -30);
    ctx.closePath();
    ctx.fillStyle = stripeWhite;
    ctx.fill();
    inkStroke(ctx, 2.3);

    // Faixas pretas icônicas passando sobre os olhos (marca registrada do texugo)
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 5, -28);
      ctx.quadraticCurveTo(dir * 19, -22, dir * 24, -4);
      ctx.quadraticCurveTo(dir * 20, 8, dir * 11, 11);
      ctx.lineTo(dir * 7, 11);
      ctx.quadraticCurveTo(dir * 10, -8, dir * 4, -28);
      ctx.closePath();
      ctx.fillStyle = stripeBlack;
      ctx.fill();
    });

    // Borda lateral escura das bochechas
    ctx.fillStyle = tr.skinDark;
    ctx.beginPath(); ctx.ellipse(0, 17, 13, 8.5, 0, 0, Math.PI * 2); ctx.fill();
    inkStroke(ctx, 1.8);

    // Trufa larga preta
    ctx.beginPath();
    ctx.ellipse(0, 12, 8, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#120e0e";
    ctx.fill();

    // Rosnado feroz com presas
    ctx.beginPath();
    ctx.moveTo(-9, 20); ctx.quadraticCurveTo(0, 24, 9, 20);
    ctx.strokeStyle = "#120e0e"; ctx.lineWidth = 2.2; ctx.stroke();
    drawFangs(ctx, 19, 6.5, 6.5, false);

    // Olhos pequenos e determinados
    drawGlowingEye(ctx, -11.5, -6, 3.8, 2.8, tr.aura ? tr.eye : "#f59e0b", false);
    drawGlowingEye(ctx, 11.5, -6, 3.8, 2.8, tr.aura ? tr.eye : "#f59e0b", false);

    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. ESQUILO / COELHO / LEBRE / CAPIVARA / CASTOR
        (Variante par = Coelho de orelhas longas; Variante ímpar = Esquilo c/ cauda)
     -------------------------------------------------------------------------- */
  ARCHETYPES.squirrel_rabbit = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const isRabbit = tr.variant % 2 === 0;
    const bellyCol = "#f3e8d4";

    if (!isRabbit) {
      // Cauda felpuda gigante arqueando atrás do esquilo/castor
      ctx.beginPath();
      ctx.moveTo(14, 34);
      ctx.bezierCurveTo(46, 32, 52, -18, 28, -36);
      ctx.bezierCurveTo(16, -42, 6, -28, 16, -12);
      ctx.bezierCurveTo(24, 0, 16, 16, 8, 26);
      ctx.closePath();
      ctx.fillStyle = tr.skinDark;
      ctx.fill();
      inkStroke(ctx, 2.2);

      // Destaque claro na borda da cauda
      ctx.strokeStyle = tr.skinLight;
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.bezierCurveTo(42, 18, 45, -12, 28, -28);
      ctx.stroke();
    }

    // Tronco fofo / peitoral claro
    ctx.beginPath();
    ctx.moveTo(-28, 44);
    ctx.quadraticCurveTo(-24, 14, -12, 6);
    ctx.lineTo(12, 6);
    ctx.quadraticCurveTo(24, 14, 28, 44);
    ctx.closePath();
    ctx.fillStyle = tr.skin;
    ctx.fill();
    inkStroke(ctx, 2.1);

    ctx.beginPath();
    ctx.ellipse(0, 28, 14, 17, 0, 0, Math.PI * 2);
    ctx.fillStyle = bellyCol;
    ctx.fill();

    if (isRabbit) {
      // Orelhas compridas de coelho / lebre
      [-1, 1].forEach((dir) => {
        ctx.save();
        ctx.translate(dir * 10, -24);
        ctx.rotate(dir * (tr.variant === 2 ? 0.36 : 0.16));
        ctx.beginPath();
        ctx.ellipse(0, -18, 7.5, 24, 0, 0, Math.PI * 2);
        ctx.fillStyle = tr.skin;
        ctx.fill();
        inkStroke(ctx, 2.0);
        ctx.beginPath();
        ctx.ellipse(0, -16, 3.8, 16, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#e2a2a8";
        ctx.fill();
        ctx.restore();
      });
    } else {
      // Orelhas compactas arredondadas com tufos no topo (esquilo)
      drawRoundEars(ctx, 16, -24, 9, tr.skin, "#d9a59c");
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 14, -31); ctx.lineTo(dir * 20, -40); ctx.lineTo(dir * 21, -30);
        ctx.closePath();
        ctx.fillStyle = tr.skinDark;
        ctx.fill();
      });
    }

    // Cabeça arredondada com bochechas fofas
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.quadraticCurveTo(20, -24, 22, -4);
    ctx.quadraticCurveTo(26, 8, 12, 16);
    ctx.lineTo(-12, 16);
    ctx.quadraticCurveTo(-26, 8, -22, -4);
    ctx.quadraticCurveTo(-20, -24, 0, -26);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 24, tr);
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Bochechas claras
    ctx.fillStyle = bellyCol;
    ctx.beginPath();
    ctx.ellipse(-9, 8, 8.5, 6.2, -0.1, 0, Math.PI * 2);
    ctx.ellipse(9, 8, 8.5, 6.2, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Incisivos grandes de roedor / lagomorfo
    ctx.fillStyle = "#fef9c3";
    ctx.strokeStyle = "#160d08";
    ctx.lineWidth = 1.2;
    ctx.fillRect(-4.6, 11, 4.4, 7.5);
    ctx.strokeRect(-4.6, 11, 4.4, 7.5);
    ctx.fillRect(0.2, 11, 4.4, 7.5);
    ctx.strokeRect(0.2, 11, 4.4, 7.5);

    // Focinho em Y rosado + bigodes
    ctx.beginPath();
    ctx.moveTo(-4.5, 4); ctx.lineTo(4.5, 4); ctx.lineTo(0, 9.5); ctx.closePath();
    ctx.fillStyle = isRabbit ? "#e09aa2" : "#221614";
    ctx.fill();
    inkStroke(ctx, 1.2);
    drawWhiskers(ctx, 7, 10, 18, "rgba(235, 228, 215, 0.78)");

    // Olhos grandes doces / atentos
    [-10, 10].forEach((ex) => {
      if (tr.aura) {
        drawGlowingEye(ctx, ex, -7, 4.5, 4.5, tr.eye, false);
      } else {
        ctx.beginPath();
        ctx.arc(ex, -7, 4.6, 0, Math.PI * 2);
        ctx.fillStyle = "#1a110f";
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(ex - 1.6, -8.6, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. MORCEGO / STIRGE
        (Asas recortadas com hastes ósseas, orelhas estriadas e folha nasal)
     -------------------------------------------------------------------------- */
  ARCHETYPES.bat_stirge = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const wingCol = tr.skinDark;
    const earInner = "#7c3f4c";

    // Asas membranosas de morcego com garras no topo e nervuras de dedos
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 8, 2);
      ctx.lineTo(dir * 38, -32);
      ctx.lineTo(dir * 54, -14);
      ctx.quadraticCurveTo(dir * 42, -10, dir * 48, 8);
      ctx.quadraticCurveTo(dir * 36, 4, dir * 34, 20);
      ctx.quadraticCurveTo(dir * 22, 10, dir * 18, 24);
      ctx.quadraticCurveTo(dir * 12, 14, dir * 8, 18);
      ctx.closePath();
      ctx.fillStyle = wingCol;
      ctx.fill();
      inkStroke(ctx, 1.9);

      // Falanges / nervuras radiando do polegar
      ctx.strokeStyle = "#160d08";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(dir * 38, -32); ctx.lineTo(dir * 48, 8);
      ctx.moveTo(dir * 38, -32); ctx.lineTo(dir * 34, 20);
      ctx.moveTo(dir * 38, -32); ctx.lineTo(dir * 18, 24);
      ctx.stroke();

      // Garra do polegar
      ctx.beginPath();
      ctx.moveTo(dir * 36, -30); ctx.lineTo(dir * 42, -38); ctx.lineTo(dir * 40, -28);
      ctx.closePath();
      ctx.fillStyle = "#dfd5c0";
      ctx.fill();
    });

    // Corpo peludo compacto
    ctx.beginPath();
    ctx.ellipse(0, 16, 17, 26, 0, 0, Math.PI * 2);
    ctx.fillStyle = tr.skinDark;
    ctx.fill();
    inkStroke(ctx, 2.1);

    // Orelhas gigantes afuniladas com estrias internas
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 7, -18);
      ctx.quadraticCurveTo(dir * 20, -48, dir * 30, -34);
      ctx.quadraticCurveTo(dir * 30, -16, dir * 18, -4);
      ctx.closePath();
      ctx.fillStyle = tr.skin;
      ctx.fill();
      inkStroke(ctx, 2.0);

      ctx.beginPath();
      ctx.moveTo(dir * 11, -18);
      ctx.quadraticCurveTo(dir * 20, -38, dir * 26, -28);
      ctx.quadraticCurveTo(dir * 25, -16, dir * 17, -8);
      ctx.closePath();
      ctx.fillStyle = earInner;
      ctx.fill();

      // Dobras auditivas
      ctx.strokeStyle = "rgba(22,13,8,0.45)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(dir * 16, -22); ctx.lineTo(dir * 24, -18);
      ctx.moveTo(dir * 17, -15); ctx.lineTo(dir * 23, -12);
      ctx.stroke();
    });

    // Cabeça larga e achatada de morcego
    ctx.beginPath();
    ctx.ellipse(0, -4, 21, 17, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 21, tr);
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Folha nasal característica (triangular para cima)
    ctx.beginPath();
    ctx.moveTo(-6, 2); ctx.lineTo(0, -8); ctx.lineTo(6, 2);
    ctx.quadraticCurveTo(0, 6, -6, 2);
    ctx.closePath();
    ctx.fillStyle = earInner;
    ctx.fill();
    inkStroke(ctx, 1.5);
    ctx.fillStyle = "#160d08";
    ctx.beginPath();
    ctx.arc(-2.6, 1.5, 1.3, 0, Math.PI * 2);
    ctx.arc(2.6, 1.5, 1.3, 0, Math.PI * 2);
    ctx.fill();

    // Boca aberta guinchando com presas finas
    ctx.beginPath();
    ctx.ellipse(0, 9.5, 10, 4.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#2b0d14";
    ctx.fill();
    inkStroke(ctx, 1.5);
    drawFangs(ctx, 6, 5.5, 6, false);

    // Olhos pequenos incandescentes
    drawGlowingEye(ctx, -10.5, -7, 3.8, 3.2, tr.eye, false);
    drawGlowingEye(ctx, 10.5, -7, 3.8, 3.2, tr.eye, false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. UNICÓRNIO / PÉGASO / ALICÓRNIO
        (Pescoço equino nobre, crina fluida, asas emplumadas & chifre espiral)
     -------------------------------------------------------------------------- */
  ARCHETYPES.unicorn_pegasus = function (ctx, tr) {
    if (tr.isWinged) {
      drawBackWings(ctx, "#f8fafc", true);
    }
    ctx.save();
    ctx.translate(64, 70);

    const coat = tr.typeKey === "celestial" || !tr.aura ? "#f5f2eb" : tr.skinLight;
    const maneCol = tr.aura ? tr.aura.main : (tr.variant % 2 === 0 ? "#c084fc" : "#60a5fa");
    const hornCol = "#fef08a";
    const hasHorn = !tr.isWinged || tr.variant % 2 === 0;

    // Crina esvoaçante atrás do pescoço
    ctx.beginPath();
    ctx.moveTo(-6, -26);
    ctx.bezierCurveTo(-28, -24, -36, 4, -32, 34);
    ctx.quadraticCurveTo(-24, 24, -18, 42);
    ctx.lineTo(-4, 42);
    ctx.closePath();
    ctx.fillStyle = maneCol;
    ctx.fill();
    inkStroke(ctx, 2.0);

    // Pescoço equino elegante arqueado
    ctx.beginPath();
    ctx.moveTo(-18, 46);
    ctx.quadraticCurveTo(-18, 8, -10, -18);
    ctx.lineTo(8, -16);
    ctx.quadraticCurveTo(18, 12, 22, 46);
    ctx.closePath();
    ctx.fillStyle = coat;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Orelhas pontudas finas
    drawPointedEars(ctx, 6, -24, 15, -42, coat, "#e2c6cf");

    // Cabeça equina alongada em perfil ¾ elegante
    ctx.beginPath();
    ctx.moveTo(-10, -28);
    ctx.quadraticCurveTo(6, -32, 16, -16);
    ctx.lineTo(28, 8);
    ctx.quadraticCurveTo(28, 19, 18, 22);
    ctx.lineTo(4, 18);
    ctx.quadraticCurveTo(-6, 8, -14, -4);
    ctx.quadraticCurveTo(-18, -18, -10, -28);
    ctx.closePath();
    ctx.fillStyle = coat;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Narina delicada + linha labial
    ctx.beginPath();
    ctx.ellipse(21, 13, 2.8, 1.8, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = "#5e4c5a";
    ctx.fill();
    ctx.strokeStyle = "#5e4c5a";
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(15, 20); ctx.lineTo(23, 18); ctx.stroke();

    // Franja da crina caindo na testa
    ctx.beginPath();
    ctx.moveTo(-6, -28);
    ctx.quadraticCurveTo(10, -30, 8, -14);
    ctx.quadraticCurveTo(0, -18, -10, -10);
    ctx.closePath();
    ctx.fillStyle = maneCol;
    ctx.fill();
    inkStroke(ctx, 1.7);

    // Chifre dourado espiralado (Unicórnio / Alicórnio)
    if (hasHorn) {
      ctx.save();
      ctx.shadowColor = "#facc15";
      ctx.shadowBlur = 7;
      ctx.beginPath();
      ctx.moveTo(1, -24);
      ctx.lineTo(14, -56);
      ctx.lineTo(9, -22);
      ctx.closePath();
      ctx.fillStyle = hornCol;
      ctx.fill();
      inkStroke(ctx, 1.7);
      ctx.shadowBlur = 0;

      // Roscas espirais no chifre
      ctx.strokeStyle = "#ca8a04";
      ctx.lineWidth = 1.3;
      for (let t = 0.2; t <= 0.8; t += 0.2) {
        const lx = 1 + (14 - 1) * t;
        const ly = -24 + (-56 + 24) * t;
        const rx = 9 + (14 - 9) * t;
        const ry = -22 + (-56 + 22) * t;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.stroke();
      }
      ctx.restore();
      drawSparkle(ctx, 14, -56, 4.2, "#fef08a");
    }

    // Olho sereno luminoso
    drawGlowingEye(ctx, 5, -9, 4.2, 3.0, tr.aura ? tr.eye : "#38bdf8", false);
    drawSparkle(ctx, -28, -28, 3.0, "#e9d5ff");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. CAVALO / PÔNEI / MULA / PESADELO
        (Cabeça equina forte; se fogo/corruptor/morto-vivo vira Pesadelo!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.horse_nightmare = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isNightmare = tr.element === "fire" || tr.typeKey === "corruptor" || tr.typeKey === "morto_vivo";
    const coat = isNightmare ? "#1f1d24" : tr.skin;
    const coatDark = isNightmare ? "#0d0c10" : tr.skinDark;
    const maneCol = isNightmare ? "#ea580c" : shadeHex("#3a2417", (tr.variant - 2) * 0.12);

    // Crina espessa / chamas ardentes no Pesadelo
    ctx.beginPath();
    ctx.moveTo(-12, -26);
    if (isNightmare) {
      ctx.lineTo(-32, -36); ctx.lineTo(-22, -16);
      ctx.lineTo(-40, -6); ctx.lineTo(-28, 8);
      ctx.lineTo(-42, 26); ctx.lineTo(-22, 42);
    } else {
      ctx.bezierCurveTo(-30, -18, -32, 12, -28, 42);
    }
    ctx.lineTo(-6, 42);
    ctx.closePath();
    ctx.fillStyle = maneCol;
    ctx.fill();
    inkStroke(ctx, 2.0);
    if (isNightmare) {
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.moveTo(-16, -18); ctx.lineTo(-28, -10); ctx.lineTo(-18, -2);
      ctx.lineTo(-30, 12); ctx.lineTo(-16, 22);
      ctx.closePath();
      ctx.fill();
    }

    // Pescoço robusto arqueado
    ctx.beginPath();
    ctx.moveTo(-22, 46);
    ctx.quadraticCurveTo(-20, 6, -12, -20);
    ctx.lineTo(10, -18);
    ctx.quadraticCurveTo(20, 10, 22, 46);
    ctx.closePath();
    ctx.fillStyle = coatDark;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Orelhas equinas alertas
    drawPointedEars(ctx, 4, -24, 10, -44, coat, isNightmare ? "#9a3412" : "#5c3b28");

    // Cabeça longa e expressiva em ¾
    ctx.beginPath();
    ctx.moveTo(-10, -28);
    ctx.quadraticCurveTo(8, -30, 18, -14);
    ctx.lineTo(31, 10);
    ctx.quadraticCurveTo(30, 23, 18, 25);
    ctx.lineTo(4, 20);
    ctx.quadraticCurveTo(-6, 10, -16, -2);
    ctx.quadraticCurveTo(-18, -18, -10, -28);
    ctx.closePath();
    ctx.fillStyle = coat;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Mancha branca frontal (estrela/lista) em cavalos comuns
    if (!isNightmare && tr.variant % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(6, -18); ctx.lineTo(11, -16); ctx.lineTo(25, 14); ctx.lineTo(19, 14);
      ctx.closePath();
      ctx.fillStyle = "rgba(245, 240, 228, 0.72)";
      ctx.fill();
    }

    // Narina (com brasa se Pesadelo) e linha da boca
    ctx.beginPath();
    ctx.ellipse(23, 15, 3.6, 2.4, -0.35, 0, Math.PI * 2);
    ctx.fillStyle = isNightmare ? "#f97316" : "#18100c";
    ctx.fill();
    ctx.strokeStyle = "#18100c";
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(14, 23); ctx.lineTo(25, 20); ctx.stroke();

    // Rédea discreta de couro em montarias de guerra
    if (tr.isArmored && !isNightmare) {
      ctx.strokeStyle = "#7c2d12";
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(6, 18); ctx.lineTo(16, -4);
      ctx.moveTo(14, 10); ctx.lineTo(26, 4);
      ctx.stroke();
      ctx.fillStyle = "#d4a443";
      ctx.beginPath(); ctx.arc(11, 14, 2.8, 0, Math.PI * 2); ctx.fill();
    }

    drawGlowingEye(ctx, 5, -9, 4.2, 3.2, isNightmare ? "#fde047" : (tr.aura ? tr.eye : "#f5e6c8"), false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. CERVO / ALCE / RENA / GAZELA / ANTÍLOPE
        (Galhadas amplas ramificadas ou palmadas, orelhas longas e focinho fino)
     -------------------------------------------------------------------------- */
  ARCHETYPES.deer_elk = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 76);

    const isElk = tr.variant % 2 === 1;
    const antlerCol = "#cbb994";

    // Galhadas altas majestosas (ramificadas ou palmadas de alce)
    [-1, 1].forEach((dir) => {
      if (isElk) {
        ctx.beginPath();
        ctx.moveTo(dir * 8, -22);
        ctx.quadraticCurveTo(dir * 26, -34, dir * 48, -42);
        ctx.lineTo(dir * 46, -54); ctx.lineTo(dir * 38, -44);
        ctx.lineTo(dir * 34, -60); ctx.lineTo(dir * 26, -46);
        ctx.lineTo(dir * 18, -56); ctx.lineTo(dir * 16, -40);
        ctx.quadraticCurveTo(dir * 16, -30, dir * 12, -20);
        ctx.closePath();
        ctx.fillStyle = antlerCol;
        ctx.fill();
        inkStroke(ctx, 1.8);
      } else {
        ctx.strokeStyle = "#160d08";
        ctx.lineWidth = 6.2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const drawBranch = () => {
          ctx.beginPath();
          ctx.moveTo(dir * 7, -20);
          ctx.quadraticCurveTo(dir * 20, -36, dir * 32, -52);
          ctx.moveTo(dir * 16, -32); ctx.lineTo(dir * 28, -36);
          ctx.moveTo(dir * 22, -40); ctx.lineTo(dir * 18, -56);
          ctx.moveTo(dir * 26, -44); ctx.lineTo(dir * 40, -48);
          ctx.stroke();
        };
        drawBranch();
        ctx.strokeStyle = antlerCol;
        ctx.lineWidth = 3.2;
        drawBranch();
      }
    });

    // Pescoço esguio e elegante + peitoral claro
    ctx.beginPath();
    ctx.moveTo(-22, 42);
    ctx.quadraticCurveTo(-18, 12, -10, -4);
    ctx.lineTo(10, -4);
    ctx.quadraticCurveTo(18, 12, 22, 42);
    ctx.closePath();
    ctx.fillStyle = tr.skinDark;
    ctx.fill();
    inkStroke(ctx, 2.1);

    ctx.beginPath();
    ctx.moveTo(-8, 42); ctx.quadraticCurveTo(0, 2, 8, 42); ctx.closePath();
    ctx.fillStyle = "#efe4ce";
    ctx.fill();

    // Orelhas compridas em forma de folha apontadas para fora
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.translate(dir * 12, -18);
      ctx.rotate(dir * 0.95);
      ctx.beginPath();
      ctx.ellipse(0, -10, 6.2, 13, 0, 0, Math.PI * 2);
      ctx.fillStyle = tr.skin;
      ctx.fill();
      inkStroke(ctx, 1.8);
      ctx.beginPath();
      ctx.ellipse(0, -9, 3.2, 8, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#e5d4be";
      ctx.fill();
      ctx.restore();
    });

    // Cabeça esbelta em losango suave
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.quadraticCurveTo(17, -22, 15, -4);
    ctx.lineTo(9, 16);
    ctx.quadraticCurveTo(0, 22, -9, 16);
    ctx.lineTo(-15, -4);
    ctx.quadraticCurveTo(-17, -22, 0, -26);
    ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -16, -26, 16, 20, tr);
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Focinho escuro em coração
    ctx.beginPath();
    ctx.moveTo(-6, 10); ctx.quadraticCurveTo(0, 6, 6, 10);
    ctx.quadraticCurveTo(4, 17, 0, 18); ctx.quadraticCurveTo(-4, 17, -6, 10);
    ctx.closePath();
    ctx.fillStyle = tr.element === "frost" ? "#b91c1c" : "#1f1512";
    ctx.fill();

    drawGlowingEye(ctx, -8.5, -7, 4.0, 3.2, tr.aura ? tr.eye : "#f5e6c8", false);
    drawGlowingEye(ctx, 8.5, -7, 4.0, 3.2, tr.aura ? tr.eye : "#f5e6c8", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. CABRA / CARNEIRO / BODE / OVELHA
        (Pupilas horizontais icônicas, cavanhaque, chifres anelados em espiral)
     -------------------------------------------------------------------------- */
  ARCHETYPES.goat_ram = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isRam = tr.variant % 2 === 0;
    const isWoolly = tr.variant === 0 || tr.variant === 3;
    const hornCol = "#b8a07a";
    const fleeceCol = "#f3ede0";

    // Gola lanosa (ovelha/carneiro) ou ombros caprinos
    if (isWoolly) {
      drawFurTufts(ctx, 0, 26, 30, 12, fleeceCol);
      ctx.beginPath(); ctx.ellipse(0, 28, 30, 22, 0, 0, Math.PI * 2);
      ctx.fillStyle = fleeceCol; ctx.fill(); inkStroke(ctx, 2.1);
    } else {
      drawShoulders(ctx, tr.skinDark, 32, 8);
    }

    // Chifres curvos em espiral (carneiro) ou cimitarra anelada (bode)
    [-1, 1].forEach((dir) => {
      if (isRam) {
        ctx.beginPath();
        ctx.moveTo(dir * 6, -24);
        ctx.bezierCurveTo(dir * 32, -48, dir * 48, -14, dir * 32, 8);
        ctx.bezierCurveTo(dir * 22, 18, dir * 16, 4, dir * 24, -4);
        ctx.bezierCurveTo(dir * 34, -12, dir * 26, -30, dir * 12, -16);
        ctx.closePath();
        ctx.fillStyle = hornCol;
        ctx.fill();
        inkStroke(ctx, 2.0);
        // Ranhuras aneladas
        ctx.strokeStyle = "#5c4a32"; ctx.lineWidth = 1.3;
        [[26, -32, 21, -24], [36, -20, 28, -16], [36, -4, 28, -4]].forEach(([x1, y1, x2, y2]) => {
          ctx.beginPath(); ctx.moveTo(dir * x1, y1); ctx.lineTo(dir * x2, y2); ctx.stroke();
        });
      } else {
        ctx.beginPath();
        ctx.moveTo(dir * 6, -24);
        ctx.quadraticCurveTo(dir * 20, -48, dir * 34, -42);
        ctx.quadraticCurveTo(dir * 22, -30, dir * 13, -18);
        ctx.closePath();
        ctx.fillStyle = hornCol;
        ctx.fill();
        inkStroke(ctx, 2.0);
      }
    });

    // Orelhas horizontais caídas
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.ellipse(dir * 21, -10, 9.5, 4.2, dir * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = tr.skin;
      ctx.fill();
      inkStroke(ctx, 1.8);
    });

    // Cavanhaque característico do bode
    ctx.beginPath();
    ctx.moveTo(-6, 18); ctx.lineTo(0, 36); ctx.lineTo(6, 18); ctx.closePath();
    ctx.fillStyle = isWoolly ? fleeceCol : tr.skinDark;
    ctx.fill();
    inkStroke(ctx, 1.7);

    // Cabeça caprina alongada + topete de lã
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(18, -24, 17, -4);
    ctx.lineTo(10, 18);
    ctx.quadraticCurveTo(0, 23, -10, 18);
    ctx.lineTo(-17, -4);
    ctx.quadraticCurveTo(-18, -24, 0, -28);
    ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -17, -28, 17, 22, tr);
    ctx.fill();
    inkStroke(ctx, 2.2);

    if (isWoolly) {
      ctx.beginPath();
      ctx.arc(-6, -24, 7, 0, Math.PI * 2);
      ctx.arc(6, -24, 7, 0, Math.PI * 2);
      ctx.arc(0, -27, 8, 0, Math.PI * 2);
      ctx.fillStyle = fleeceCol;
      ctx.fill();
      inkStroke(ctx, 1.6);
    }

    // Narinas em V e boca
    ctx.strokeStyle = "#18100c";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-5, 11); ctx.lineTo(0, 14); ctx.lineTo(5, 11);
    ctx.moveTo(0, 14); ctx.lineTo(0, 18);
    ctx.stroke();

    // Pupilas horizontais retangulares (detalhe clássico de cabras/ovelhas!)
    [-9.5, 9.5].forEach((ex) => {
      ctx.beginPath();
      ctx.ellipse(ex, -8, 4.8, 3.6, 0, 0, Math.PI * 2);
      ctx.fillStyle = tr.aura ? tr.eye : "#fde047";
      ctx.fill();
      inkStroke(ctx, 1.2);
      ctx.fillStyle = "#140e0b";
      ctx.fillRect(ex - 3.6, -9.2, 7.2, 2.3);
    });

    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. JAVALI / PORCO / WARTHOG
         (Crina eriçada, focinho em disco achatado & presas curvas inferiores)
     -------------------------------------------------------------------------- */
  ARCHETYPES.boar_warthog = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    // Crina dorsal eriçada no topo da cabeça
    ctx.beginPath();
    ctx.moveTo(-18, -22); ctx.lineTo(-14, -36); ctx.lineTo(-7, -28);
    ctx.lineTo(0, -42); ctx.lineTo(7, -28); ctx.lineTo(14, -36);
    ctx.lineTo(18, -22); ctx.closePath();
    ctx.fillStyle = tr.skinDark;
    ctx.fill();
    inkStroke(ctx, 2.0);

    // Ombros largos e atarracados
    drawShoulders(ctx, tr.skinDark, 40, 4);

    // Orelhas curtas peludas apontadas para cima/fora
    drawPointedEars(ctx, 16, -20, 31, -36, tr.skin, "#7c4a46");

    // Cabeça larga e pesada
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(25, -24, 28, 2);
    ctx.quadraticCurveTo(24, 20, 12, 26);
    ctx.lineTo(-12, 26);
    ctx.quadraticCurveTo(-24, 20, -28, 2);
    ctx.quadraticCurveTo(-25, -24, 0, -28);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, 0, 28, tr);
    ctx.fill();
    inkStroke(ctx, 2.3);

    // Presas inferiores curvas de marfim saindo para cima ao lado do focinho
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 11, 18);
      ctx.quadraticCurveTo(dir * 32, 20, dir * 34, -4);
      ctx.quadraticCurveTo(dir * 25, 10, dir * 13, 9);
      ctx.closePath();
      ctx.fillStyle = "#f5ebd2";
      ctx.fill();
      inkStroke(ctx, 1.9);
    });

    // Focinho redondo achatado em disco com 2 narinas ovais
    ctx.beginPath();
    ctx.ellipse(0, 13, 14, 10.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#c98b88";
    ctx.fill();
    inkStroke(ctx, 2.2);

    ctx.fillStyle = "#2b1614";
    ctx.beginPath();
    ctx.ellipse(-4.8, 12.5, 3, 4.2, -0.15, 0, Math.PI * 2);
    ctx.ellipse(4.8, 12.5, 3, 4.2, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Sobrancelhas pesadas + olhos ferozes
    ctx.strokeStyle = "#160d08";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-20, -11); ctx.lineTo(-7, -7);
    ctx.moveTo(20, -11); ctx.lineTo(7, -7);
    ctx.stroke();

    drawGlowingEye(ctx, -12, -4, 3.8, 2.8, tr.aura ? tr.eye : "#facc15", false);
    drawGlowingEye(ctx, 12, -4, 3.8, 2.8, tr.aura ? tr.eye : "#facc15", false);
    ctx.restore();
  };

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     11. TOURO / BISÃO / BÚFALO / BOI / IAQUE
         (Ombros maciços, chifres espessos curvos, focinho amplo & argola nasal)
     -------------------------------------------------------------------------- */
  ARCHETYPES.bull_bison = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isBison = tr.variant % 2 === 1;
    const hornCol = "#e3d6b8";
    const noseCol = "#2e221e";

    // Giba / ombros colossais (felpudos no bisão, musculosos no touro)
    if (isBison) {
      drawFurTufts(ctx, 0, 14, 38, 16, tr.skinDark);
      ctx.beginPath();
      ctx.ellipse(0, 18, 40, 30, 0, 0, Math.PI * 2);
      ctx.fillStyle = tr.skinDark;
      ctx.fill();
      inkStroke(ctx, 2.2);
    } else {
      drawShoulders(ctx, tr.skinDark, 44, 4);
    }

    // Chifres bovinos grossos curvando para fora e para cima
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 13, -22);
      ctx.bezierCurveTo(dir * 34, -22, dir * 48, -28, dir * 42, -48);
      ctx.bezierCurveTo(dir * 38, -32, dir * 28, -30, dir * 16, -12);
      ctx.closePath();
      ctx.fillStyle = hornCol;
      ctx.fill();
      inkStroke(ctx, 2.0);

      // Ponteira escura do chifre
      ctx.beginPath();
      ctx.moveTo(dir * 42, -48);
      ctx.quadraticCurveTo(dir * 43, -40, dir * 39, -35);
      ctx.lineTo(dir * 36, -38);
      ctx.closePath();
      ctx.fillStyle = "#261f1c";
      ctx.fill();
    });

    // Orelhas laterais horizontais abaixo dos chifres
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.ellipse(dir * 25, -10, 10, 4.8, dir * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = tr.skin;
      ctx.fill();
      inkStroke(ctx, 1.8);
    });

    // Crânio bovino largo afunilando até o focinho pesado
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.lineTo(22, -22);
    ctx.lineTo(21, 4);
    ctx.lineTo(17, 22);
    ctx.quadraticCurveTo(0, 30, -17, 22);
    ctx.lineTo(-21, 4);
    ctx.lineTo(-22, -22);
    ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -22, -30, 22, 26, tr);
    ctx.fill();
    inkStroke(ctx, 2.3);

    // Topete encaracolado na testa
    ctx.fillStyle = tr.skinDark;
    [[-9, -24, 6.5], [0, -26, 7.5], [9, -24, 6.5], [-4, -19, 5.5], [4, -19, 5.5]].forEach(([fx, fy, fr]) => {
      ctx.beginPath();
      ctx.arc(fx, fy, fr, 0, Math.PI * 2);
      ctx.fill();
    });

    // Focinho largo e úmido com narinas dilatadas
    rrPath(ctx, -18, 10, 36, 17, 8);
    ctx.fillStyle = noseCol;
    ctx.fill();
    inkStroke(ctx, 2.0);

    ctx.fillStyle = "#120c0a";
    ctx.beginPath();
    ctx.ellipse(-8.5, 17, 3.6, 2.4, -0.35, 0, Math.PI * 2);
    ctx.ellipse(8.5, 17, 3.6, 2.4, 0.35, 0, Math.PI * 2);
    ctx.fill();

    // Argola nasal de bronze/ouro em touros de guerra/variante par
    if (!isBison || tr.variant === 1) {
      ctx.beginPath();
      ctx.arc(0, 26, 8.5, -Math.PI * 0.15, Math.PI * 1.15);
      ctx.strokeStyle = "#160d08";
      ctx.lineWidth = 5.2;
      ctx.stroke();
      ctx.strokeStyle = "#d4a443";
      ctx.lineWidth = 2.8;
      ctx.stroke();
    }

    // Arcada sobrancelar pesada + olhos determinados
    ctx.strokeStyle = "#160d08";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-19, -11); ctx.lineTo(-6, -8);
    ctx.moveTo(19, -11); ctx.lineTo(6, -8);
    ctx.stroke();

    drawGlowingEye(ctx, -12, -5, 4.0, 2.9, tr.aura ? tr.eye : "#fef08a", false);
    drawGlowingEye(ctx, 12, -5, 4.0, 2.9, tr.aura ? tr.eye : "#fef08a", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. ELEFANTE / MAMUTE / MASTODONTE
         (Orelhas em leque, cúpula craniana, tromba sulcada & presas de marfim)
     -------------------------------------------------------------------------- */
  ARCHETYPES.elephant_mammoth = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const isMammoth = tr.element === "frost" || tr.variant % 2 === 1;
    const skinMain = isMammoth ? "#6b442a" : (tr.aura ? tr.skin : "#7b818c");
    const skinHi = shadeHex(skinMain, 0.28);
    const skinLo = shadeHex(skinMain, -0.36);

    // Orelhas enormes em leque (maiores no elefante, menores/felpudas no mamute)
    const earW = isMammoth ? 19 : 28;
    const earH = isMammoth ? 24 : 33;
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -24);
      ctx.bezierCurveTo(dir * (20 + earW), -36, dir * (24 + earW), 6, dir * (14 + earW * 0.55), 22);
      ctx.quadraticCurveTo(dir * 18, 22, dir * 14, 6);
      ctx.closePath();
      ctx.fillStyle = skinLo;
      ctx.fill();
      inkStroke(ctx, 2.2);

      // Nervuras internas da orelha
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(dir * 20, -10); ctx.lineTo(dir * (18 + earW * 0.65), -14);
      ctx.moveTo(dir * 20, 0); ctx.lineTo(dir * (18 + earW * 0.7), 2);
      ctx.stroke();
    });

    // Pescoço e ombros largos
    drawShoulders(ctx, skinLo, 38, 8);

    // Cabeça abobadada (com topete alto peludo no mamute)
    ctx.beginPath();
    ctx.moveTo(0, isMammoth ? -40 : -34);
    ctx.bezierCurveTo(22, -34, 26, -12, 23, 8);
    ctx.quadraticCurveTo(14, 20, 0, 20);
    ctx.quadraticCurveTo(-14, 20, -23, 8);
    ctx.bezierCurveTo(-26, -12, -22, -34, 0, isMammoth ? -40 : -34);
    ctx.closePath();
    const hg = ctx.createRadialGradient(-6, -16, 4, 0, -6, 32);
    hg.addColorStop(0, skinHi);
    hg.addColorStop(0.55, skinMain);
    hg.addColorStop(1, skinLo);
    ctx.fillStyle = hg;
    ctx.fill();
    inkStroke(ctx, 2.3);

    if (isMammoth) {
      // Franja lanosa espessa na testa do mamute
      ctx.beginPath();
      ctx.moveTo(-16, -28); ctx.lineTo(-8, -42); ctx.lineTo(0, -34);
      ctx.lineTo(8, -42); ctx.lineTo(16, -28); ctx.closePath();
      ctx.fillStyle = skinLo;
      ctx.fill();
      inkStroke(ctx, 1.8);
    }

    // Presas curvas gigantes de marfim
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 10, 8);
      if (isMammoth) {
        ctx.bezierCurveTo(dir * 32, 16, dir * 42, 34, dir * 24, 46);
        ctx.bezierCurveTo(dir * 30, 32, dir * 24, 22, dir * 13, 18);
      } else {
        ctx.quadraticCurveTo(dir * 26, 22, dir * 32, 42);
        ctx.quadraticCurveTo(dir * 20, 32, dir * 13, 17);
      }
      ctx.closePath();
      ctx.fillStyle = "#f5ecd4";
      ctx.fill();
      inkStroke(ctx, 2.0);
    });

    // Tromba longa curvando suavemente na ponta com pregas horizontais
    ctx.beginPath();
    ctx.moveTo(-10, -2);
    ctx.quadraticCurveTo(-11, 22, -5, 38);
    ctx.quadraticCurveTo(2, 48, 13, 44);
    ctx.quadraticCurveTo(16, 38, 9, 36);
    ctx.quadraticCurveTo(5, 22, 10, -2);
    ctx.closePath();
    ctx.fillStyle = skinMain;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Pregas/anéis dérmicos ao longo da tromba
    ctx.strokeStyle = "rgba(22, 13, 8, 0.45)";
    ctx.lineWidth = 1.4;
    [6, 13, 20, 27, 34].forEach((ty, idx) => {
      const w = 8 - idx * 0.8;
      ctx.beginPath();
      ctx.moveTo(-w, ty);
      ctx.quadraticCurveTo(0, ty + 2.5, w, ty);
      ctx.stroke();
    });

    // Olhos pequenos e expressivos posicionados nas laterais da face
    drawGlowingEye(ctx, -14, -10, 3.6, 2.8, tr.aura ? tr.eye : "#fef3c7", false);
    drawGlowingEye(ctx, 14, -10, 3.6, 2.8, tr.aura ? tr.eye : "#fef3c7", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. RINOCERONTE / HIPOPÓTAMO / ANTA
         (Par = Rinoceronte blindado de 2 chifres; Ímpar = Hipopótamo de bocarra)
     -------------------------------------------------------------------------- */
  ARCHETYPES.rhino_hippo = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isHippo = tr.variant % 2 === 1;
    const hideCol = tr.aura ? tr.skin : (isHippo ? "#6c6474" : "#737a84");
    const hideHi = shadeHex(hideCol, 0.28);
    const hideLo = shadeHex(hideCol, -0.35);

    drawShoulders(ctx, hideLo, 42, 4);

    if (isHippo) {
      // Orelhas pequeninas redondas no alto do crânio
      drawRoundEars(ctx, 16, -28, 6.2, hideCol, "#c98b96");

      // Crânio superior largo
      ctx.beginPath();
      ctx.ellipse(0, -14, 24, 18, 0, 0, Math.PI * 2);
      ctx.fillStyle = hideCol;
      ctx.fill();
      inkStroke(ctx, 2.2);

      // Focinho gigantesco de hipopótamo em formato de barril
      rrPath(ctx, -28, -2, 56, 30, 14);
      const hg = ctx.createLinearGradient(0, -2, 0, 28);
      hg.addColorStop(0, hideHi);
      hg.addColorStop(0.6, hideCol);
      hg.addColorStop(1, hideLo);
      ctx.fillStyle = hg;
      ctx.fill();
      inkStroke(ctx, 2.3);

      // Narinas altas e grandes
      [-12, 12].forEach((nx) => {
        ctx.beginPath();
        ctx.ellipse(nx, 6, 5.2, 3.6, nx < 0 ? -0.3 : 0.3, 0, Math.PI * 2);
        ctx.fillStyle = "#22161a";
        ctx.fill();
        inkStroke(ctx, 1.3);
      });

      // Boca larga com 2 presas rombas inferiores salientes
      ctx.strokeStyle = "#160d08";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-22, 20); ctx.quadraticCurveTo(0, 27, 22, 20);
      ctx.stroke();

      ctx.fillStyle = "#f5ecd4";
      [-14, 14].forEach((tx) => {
        rrPath(ctx, tx - 3, 18, 6, 9, 2);
        ctx.fill();
        inkStroke(ctx, 1.4);
      });

      // Olhos salientes no topo da cabeça (adaptados para espiar na água)
      drawGlowingEye(ctx, -14, -18, 4.2, 3.4, tr.aura ? tr.eye : "#fde047", false);
      drawGlowingEye(ctx, 14, -18, 4.2, 3.4, tr.aura ? tr.eye : "#fde047", false);
      ctx.restore();
      return;
    }

    // RINOCERONTE BLINDADO
    // Orelhas tubulares pontudas no topo
    drawPointedEars(ctx, 14, -26, 23, -44, hideCol, "#4a4348");

    // Cabeça angular blindada com placas dérmicas
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.lineTo(22, -22);
    ctx.lineTo(26, 4);
    ctx.lineTo(18, 26);
    ctx.lineTo(-18, 26);
    ctx.lineTo(-26, 4);
    ctx.lineTo(-22, -22);
    ctx.closePath();
    const rg = ctx.createLinearGradient(-26, -32, 26, 26);
    rg.addColorStop(0, hideHi);
    rg.addColorStop(0.5, hideCol);
    rg.addColorStop(1, hideLo);
    ctx.fillStyle = rg;
    ctx.fill();
    inkStroke(ctx, 2.3);

    // Dobras da pele encouraçada (armadura natural)
    ctx.strokeStyle = "rgba(22,13,8,0.52)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-22, -6); ctx.quadraticCurveTo(0, -12, 22, -6);
    ctx.moveTo(-23, 8); ctx.quadraticCurveTo(0, 3, 23, 8);
    ctx.stroke();

    // Chifre traseiro menor (na ponte do nariz)
    ctx.beginPath();
    ctx.moveTo(-6, -12); ctx.lineTo(0, -27); ctx.lineTo(6, -12); ctx.closePath();
    ctx.fillStyle = "#b8ae9c";
    ctx.fill();
    inkStroke(ctx, 1.8);

    // Chifre frontal principal maciço em queratina estriada
    ctx.beginPath();
    ctx.moveTo(-10, 14);
    ctx.quadraticCurveTo(-8, -14, 0, -42);
    ctx.quadraticCurveTo(8, -14, 10, 14);
    ctx.quadraticCurveTo(0, 19, -10, 14);
    ctx.closePath();
    const hg = ctx.createLinearGradient(-10, -40, 10, 14);
    hg.addColorStop(0, "#ede5d2");
    hg.addColorStop(0.55, "#c2b69e");
    hg.addColorStop(1, "#706658");
    ctx.fillStyle = hg;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Narinas laterais baixas + olhos pequenos ferozes
    ctx.fillStyle = "#160d08";
    ctx.beginPath();
    ctx.ellipse(-12, 18, 2.8, 1.8, -0.3, 0, Math.PI * 2);
    ctx.ellipse(12, 18, 2.8, 1.8, 0.3, 0, Math.PI * 2);
    ctx.fill();

    drawGlowingEye(ctx, -16, -9, 3.6, 2.6, tr.aura ? tr.eye : "#fbbf24", false);
    drawGlowingEye(ctx, 16, -9, 3.6, 2.6, tr.aura ? tr.eye : "#fbbf24", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. TATU / TOUPEIRA / PORCO-ESPINHO / OURIÇO
         (0 = Porco-Espinho; 1 = Tatu encouraçado; 2 = Toupeira escavadora)
     -------------------------------------------------------------------------- */
  ARCHETYPES.armadillo_mole_porcupine = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const mode = tr.variant % 3;

    if (mode === 0) {
      // PORCO-ESPINHO / OURIÇO — Leque radiante de espinhos bicolores!
      for (let i = -8; i <= 8; i++) {
        const a = -Math.PI / 2 + i * 0.16;
        const len = 46 + (Math.abs(i) % 2) * 8;
        const bx = Math.cos(a) * 14;
        const by = 4 + Math.sin(a) * 14;
        const tx = Math.cos(a) * len;
        const ty = 4 + Math.sin(a) * len;
        ctx.strokeStyle = "#160d08";
        ctx.lineWidth = 4.6;
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(tx, ty); ctx.stroke();

        ctx.strokeStyle = i % 2 === 0 ? "#f5f0e2" : "#38302b";
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(tx, ty); ctx.stroke();

        ctx.strokeStyle = "#f5f0e2";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(bx + (tx - bx) * 0.72, by + (ty - by) * 0.72);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      }

      drawShoulders(ctx, tr.skinDark, 30, 12);
      drawRoundEars(ctx, 17, -14, 7, tr.skinDark, "#c9968c");

      ctx.beginPath();
      ctx.ellipse(0, 4, 21, 18, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, 4, 21, tr);
      ctx.fill();
      inkStroke(ctx, 2.2);

      // Focinho pontudo com nariz escuro e bigodes
      ctx.beginPath();
      ctx.ellipse(0, 16, 8, 6, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#261a16";
      ctx.fill();
      drawWhiskers(ctx, 14, 9, 18, "rgba(245, 240, 226, 0.75)");

      drawGlowingEye(ctx, -9, -1, 3.8, 3.8, tr.aura ? tr.eye : "#facc15", false);
      drawGlowingEye(ctx, 9, -1, 3.8, 3.8, tr.aura ? tr.eye : "#facc15", false);
      ctx.restore();
      return;
    }

    if (mode === 1) {
      // TATU / PANGOLIM — Carapaça segmentada em faixas sobre ombros e cabeça
      ctx.beginPath();
      ctx.arc(0, 18, 36, Math.PI, 0);
      ctx.lineTo(36, 44); ctx.lineTo(-36, 44); ctx.closePath();
      ctx.fillStyle = tr.skinDark;
      ctx.fill();
      inkStroke(ctx, 2.2);

      // Faixas da carapaça dorsal
      ctx.strokeStyle = "#160d08";
      ctx.lineWidth = 2.0;
      [-4, 8, 20].forEach((ay) => {
        ctx.beginPath();
        ctx.moveTo(-34, ay + 12);
        ctx.quadraticCurveTo(0, ay - 8, 34, ay + 12);
        ctx.stroke();
      });

      // Orelhas grandes de tatu
      drawPointedEars(ctx, 11, -24, 22, -44, tr.skin, "#d9a59c");

      // Cabeça com escudo frontal ósseo + focinho cônico comprido
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(18, -14);
      ctx.lineTo(14, 8);
      ctx.lineTo(6, 26);
      ctx.lineTo(-6, 26);
      ctx.lineTo(-14, 8);
      ctx.lineTo(-18, -14);
      ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -18, -28, 18, 26, tr);
      ctx.fill();
      inkStroke(ctx, 2.2);

      // Placas no topo da cabeça
      ctx.strokeStyle = "rgba(22,13,8,0.45)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-12, -16); ctx.lineTo(12, -16);
      ctx.moveTo(-11, -6); ctx.lineTo(11, -6);
      ctx.stroke();

      ctx.beginPath(); ctx.ellipse(0, 24, 5.5, 3.6, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#261a16"; ctx.fill();
      drawGlowingEye(ctx, -9, -4, 3.6, 3.2, tr.aura ? tr.eye : "#fde047", false);
      drawGlowingEye(ctx, 9, -4, 3.6, 3.2, tr.aura ? tr.eye : "#fde047", false);
      ctx.restore();
      return;
    }

    // TOUPEIRA ESCAVADORA — Corpo aveludado, patas com garras longas & nariz estrelado
    drawShoulders(ctx, "#352e2d", 36, 8);

    // Patas dianteiras enormes com garras escavadoras erguidas ao lado do rosto
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.ellipse(dir * 28, 18, 11, 14, dir * -0.3, 0, Math.PI * 2);
      ctx.fillStyle = "#d99ea2";
      ctx.fill();
      inkStroke(ctx, 1.9);

      // 4 garras escavadoras compridas
      for (let g = -1.5; g <= 1.5; g += 1) {
        const gx = dir * (28 + g * 4.5);
        ctx.beginPath();
        ctx.moveTo(gx - 1.5, 6);
        ctx.lineTo(gx + dir * 2, -6);
        ctx.lineTo(gx + 1.5, 6);
        ctx.closePath();
        ctx.fillStyle = "#f2ead8";
        ctx.fill();
        inkStroke(ctx, 1.1);
      }
    });

    // Cabeça arredondada sem orelhas externas
    ctx.beginPath();
    ctx.ellipse(0, -2, 22, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#473f3d";
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Nariz estrelado / rosado protuberante
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const r = i % 2 === 0 ? 11 : 5.5;
      const px = Math.cos(a) * r;
      const py = 10 + Math.sin(a) * r * 0.85;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = "#e88a96";
    ctx.fill();
    inkStroke(ctx, 1.5);

    // Olhos minúsculos semicerrados
    ctx.fillStyle = "#120c0a";
    ctx.beginPath();
    ctx.arc(-9, -8, 2.4, 0, Math.PI * 2);
    ctx.arc(9, -8, 2.4, 0, Math.PI * 2);
    ctx.fill();
    drawWhiskers(ctx, 10, 11, 16, "rgba(235, 226, 212, 0.7)");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. CAMELO / DROMEDÁRIO / LHAMA / GIRAFA
         (Pescoço longo erguido; Camelo de pálpebras pesadas vs Lhama/Girafa)
     -------------------------------------------------------------------------- */
  ARCHETYPES.camel_llama = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const isGiraffe = tr.variant === 3;
    const isLlama = tr.variant % 2 === 1 && !isGiraffe;
    const coat = isGiraffe ? "#e2b24c" : (isLlama ? "#efe5d2" : "#c69c5d");
    const coatDark = shadeHex(coat, -0.34);

    // Pescoço muito alto e esguio
    ctx.beginPath();
    ctx.moveTo(-18, 46);
    ctx.quadraticCurveTo(-16, 12, -11, -14);
    ctx.lineTo(11, -14);
    ctx.quadraticCurveTo(16, 12, 18, 46);
    ctx.closePath();
    ctx.fillStyle = coatDark;
    ctx.fill();
    inkStroke(ctx, 2.2);

    if (isGiraffe) {
      // Manchas poligonais de girafa no pescoço
      ctx.fillStyle = "#7c471e";
      [[-6, 10, 5], [7, 18, 5.5], [-4, 28, 6], [6, 36, 4.5], [1, 2, 4]].forEach(([sx, sy, sr]) => {
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
      });

      // Ossicones (chifres rombos peludos de girafa)
      [-1, 1].forEach((dir) => {
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(dir * 7, -30); ctx.lineTo(dir * 9, -46); ctx.stroke();
        ctx.strokeStyle = coat; ctx.lineWidth = 3.2; ctx.stroke();
        ctx.beginPath(); ctx.arc(dir * 9, -47, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#5c3416"; ctx.fill(); inkStroke(ctx, 1.4);
      });
    }

    if (isLlama) {
      // Orelhas altas em formato de banana da lhama
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 8, -24);
        ctx.quadraticCurveTo(dir * 22, -38, dir * 13, -52);
        ctx.quadraticCurveTo(dir * 8, -38, dir * 16, -20);
        ctx.closePath();
        ctx.fillStyle = coat;
        ctx.fill();
        inkStroke(ctx, 1.9);
      });
    } else {
      // Orelhas curtas laterais do camelo / girafa
      drawRoundEars(ctx, 19, -24, 6.2, coat, coatDark);
    }

    // Cabeça alongada para baixo com focinho macio
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.quadraticCurveTo(19, -28, 17, -8);
    ctx.lineTo(13, 12);
    ctx.quadraticCurveTo(0, 22, -13, 12);
    ctx.lineTo(-17, -8);
    ctx.quadraticCurveTo(-19, -28, 0, -32);
    ctx.closePath();
    ctx.fillStyle = coat;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Narinas em fenda (camelo) + lábio superior fendido
    ctx.strokeStyle = "#2b1c12";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-8, 4); ctx.lineTo(-3, 7);
    ctx.moveTo(8, 4); ctx.lineTo(3, 7);
    ctx.moveTo(0, 8); ctx.lineTo(0, 15);
    ctx.moveTo(-8, 13); ctx.quadraticCurveTo(0, 17, 8, 13);
    ctx.stroke();

    // Pálpebras pesadas sonolentas/serenas com cílios longos
    drawGlowingEye(ctx, -10.5, -13, 4.4, 3.2, tr.aura ? tr.eye : "#fef3c7", false);
    drawGlowingEye(ctx, 10.5, -13, 4.4, 3.2, tr.aura ? tr.eye : "#fef3c7", false);
    ctx.fillStyle = coatDark;
    ctx.fillRect(-15.5, -17.5, 10, 3.6);
    ctx.fillRect(5.5, -17.5, 10, 3.6);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. GORILA / MACACO / BABUÍNO / GIRALLON
         (Ombros maciços, crista sagital, arcada funda & mandíbula poderosa)
     -------------------------------------------------------------------------- */
  ARCHETYPES.ape_gorilla = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const furCol = tr.aura ? tr.skinDark : (tr.variant % 2 === 0 ? "#2d2c33" : "#5c3b24");
    const furHi = shadeHex(furCol, 0.25);
    const faceSkin = tr.variant % 2 === 0 ? "#3f3b40" : "#b88768";

    // Ombros largos corcundas de gorila/símio
    drawFurTufts(ctx, 0, 20, 38, 14, furCol);
    drawShoulders(ctx, furCol, 44, 4);

    // Orelhas pequenas coladas nas laterais
    drawRoundEars(ctx, 24, -8, 6.5, faceSkin, shadeHex(faceSkin, -0.35));

    // Cabeça larga com crista sagital no topo
    ctx.beginPath();
    ctx.moveTo(0, -38);
    ctx.quadraticCurveTo(18, -36, 24, -14);
    ctx.quadraticCurveTo(28, 6, 20, 22);
    ctx.quadraticCurveTo(0, 32, -20, 22);
    ctx.quadraticCurveTo(-28, 6, -24, -14);
    ctx.quadraticCurveTo(-18, -36, 0, -38);
    ctx.closePath();
    ctx.fillStyle = furCol;
    ctx.fill();
    inkStroke(ctx, 2.3);

    // Máscara facial sem pelos (olhos + focinho amplo)
    ctx.beginPath();
    ctx.moveTo(-17, -14);
    ctx.quadraticCurveTo(0, -20, 17, -14);
    ctx.quadraticCurveTo(20, 4, 16, 18);
    ctx.quadraticCurveTo(0, 26, -16, 18);
    ctx.quadraticCurveTo(-20, 4, -17, -14);
    ctx.closePath();
    ctx.fillStyle = faceSkin;
    ctx.fill();
    inkStroke(ctx, 1.9);

    // Arcada superciliar muito proeminente
    ctx.beginPath();
    ctx.moveTo(-19, -14);
    ctx.quadraticCurveTo(0, -8, 19, -14);
    ctx.quadraticCurveTo(16, -22, 0, -20);
    ctx.quadraticCurveTo(-16, -22, -19, -14);
    ctx.closePath();
    ctx.fillStyle = furHi;
    ctx.fill();
    inkStroke(ctx, 1.8);

    // Nariz largo achatado com grandes narinas
    ctx.beginPath();
    ctx.ellipse(0, 1, 10.5, 6.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = shadeHex(faceSkin, -0.2);
    ctx.fill();
    inkStroke(ctx, 1.6);
    ctx.fillStyle = "#120c0a";
    ctx.beginPath();
    ctx.ellipse(-4.5, 1.5, 2.6, 3.2, -0.2, 0, Math.PI * 2);
    ctx.ellipse(4.5, 1.5, 2.6, 3.2, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Boca larga rugindo com caninos afiados
    ctx.beginPath();
    ctx.ellipse(0, 14, 13, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#2b0d14";
    ctx.fill();
    inkStroke(ctx, 1.8);
    drawFangs(ctx, 9, 7.5, 6.5, false);
    drawFangs(ctx, 19, 6.5, 5.0, true);

    drawGlowingEye(ctx, -9, -10, 3.8, 2.7, tr.aura ? tr.eye : "#f59e0b", false);
    drawGlowingEye(ctx, 9, -10, 3.8, 2.7, tr.aura ? tr.eye : "#f59e0b", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. HIENA / CHACAL / RAPOSA / COIOTE
         (0/3 = Raposa elegante; 1/4 = Hiena pintada; 2 = Chacal esguio)
     -------------------------------------------------------------------------- */
  ARCHETYPES.hyena_jackal_fox = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isFox = tr.variant === 0 || tr.variant === 3;
    const isJackal = tr.variant === 2;

    if (isFox) {
      // RAPOSA — Pelagem alaranjada/ruiva, bochechas brancas e orelhões de pontas escuras
      const foxCol = tr.aura ? tr.skin : "#d95f1e";
      const foxDark = shadeHex(foxCol, -0.35);

      drawShoulders(ctx, foxDark, 32, 10);
      ctx.beginPath();
      ctx.moveTo(-12, 46); ctx.quadraticCurveTo(0, 8, 12, 46); ctx.closePath();
      ctx.fillStyle = "#f7f1e3"; ctx.fill();

      // Orelhas grandes pontudas com pontas pretas
      drawPointedEars(ctx, 9, -20, 26, -46, foxCol, "#f7f1e3");
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 26, -46); ctx.lineTo(dir * 18, -36); ctx.lineTo(dir * 22, -32);
        ctx.closePath();
        ctx.fillStyle = "#1c1614"; ctx.fill();
      });

      // Cabeça larga nas bochechas e muito fina no focinho
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.quadraticCurveTo(22, -22, 28, 0);
      ctx.lineTo(10, 16);
      ctx.lineTo(4, 26);
      ctx.lineTo(-4, 26);
      ctx.lineTo(-10, 16);
      ctx.lineTo(-28, 0);
      ctx.quadraticCurveTo(-22, -22, 0, -28);
      ctx.closePath();
      ctx.fillStyle = foxCol;
      ctx.fill();
      inkStroke(ctx, 2.2);

      // Bochechas felpudas brancas
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 26, 0);
        ctx.quadraticCurveTo(dir * 14, 18, 0, 22);
        ctx.quadraticCurveTo(dir * 8, 6, dir * 18, -2);
        ctx.closePath();
        ctx.fillStyle = "#f7f1e3";
        ctx.fill();
      });

      // Trufa preta pequena + bigodes
      ctx.beginPath(); ctx.arc(0, 22, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = "#160d08"; ctx.fill();
      drawWhiskers(ctx, 18, 7, 18, "rgba(25, 18, 14, 0.72)");

      drawGlowingEye(ctx, -10.5, -5, 4.6, 2.9, tr.aura ? tr.eye : "#fde047", true);
      drawGlowingEye(ctx, 10.5, -5, 4.6, 2.9, tr.aura ? tr.eye : "#fde047", true);
      ctx.restore();
      return;
    }

    if (isJackal) {
      // CHACAL — Orelhas muito altas estreitas estilo Anúbis e focinho esguio
      drawShoulders(ctx, tr.skinDark, 30, 10);
      drawPointedEars(ctx, 8, -20, 20, -52, tr.skin, "#3a251c");

      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(18, -12);
      ctx.lineTo(14, 10);
      ctx.lineTo(6, 28);
      ctx.lineTo(-6, 28);
      ctx.lineTo(-14, 10);
      ctx.lineTo(-18, -12);
      ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -18, -28, 18, 28, tr);
      ctx.fill();
      inkStroke(ctx, 2.2);

      ctx.beginPath(); ctx.moveTo(-4.5, 22); ctx.lineTo(4.5, 22); ctx.lineTo(0, 28); ctx.closePath();
      ctx.fillStyle = "#160d08"; ctx.fill();
      drawGlowingEye(ctx, -8.5, -6, 4.4, 2.8, tr.eye, true);
      drawGlowingEye(ctx, 8.5, -6, 4.4, 2.8, tr.eye, true);
      ctx.restore();
      return;
    }

    // HIENA PINTADA — Crina eriçada, orelhas redondas largas, focinho escuro & sorriso
    const hyenaCol = tr.aura ? tr.skin : "#b8955c";
    const hyenaDark = "#38281c";

    // Crina dorsal escura atrás da cabeça
    ctx.beginPath();
    ctx.moveTo(-18, -16); ctx.lineTo(-12, -38); ctx.lineTo(-4, -30);
    ctx.lineTo(0, -42); ctx.lineTo(4, -30); ctx.lineTo(12, -38);
    ctx.lineTo(18, -16); ctx.closePath();
    ctx.fillStyle = hyenaDark;
    ctx.fill();
    inkStroke(ctx, 1.9);

    drawShoulders(ctx, shadeHex(hyenaCol, -0.2), 38, 6);

    // Orelhas grandes e arredondadas (marca da hiena!)
    drawRoundEars(ctx, 21, -24, 10.5, hyenaCol, hyenaDark);

    // Cabeça robusta com mandíbula trituradora
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(23, -22, 23, 0);
    ctx.lineTo(15, 24);
    ctx.quadraticCurveTo(0, 30, -15, 24);
    ctx.lineTo(-23, 0);
    ctx.quadraticCurveTo(-23, -22, 0, -28);
    ctx.closePath();
    ctx.fillStyle = hyenaCol;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Pintas escuras típicas da hiena
    ctx.fillStyle = hyenaDark;
    [[-14, -14, 2.6], [13, -15, 2.4], [-17, 2, 2.8], [16, 4, 2.5], [0, -20, 2.6]].forEach(([sx, sy, sr]) => {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    });

    // Focinho escuro largo com sorriso maníaco cheio de dentes
    ctx.beginPath();
    ctx.ellipse(0, 14, 13.5, 11, 0, 0, Math.PI * 2);
    ctx.fillStyle = hyenaDark;
    ctx.fill();
    inkStroke(ctx, 1.8);

    ctx.beginPath();
    ctx.moveTo(-9, 16); ctx.quadraticCurveTo(0, 25, 9, 16); ctx.quadraticCurveTo(0, 14, -9, 16); ctx.closePath();
    ctx.fillStyle = "#2b0d14"; ctx.fill();
    drawFangs(ctx, 16, 6.5, 5.5, false);

    ctx.beginPath(); ctx.ellipse(0, 9, 5.5, 3.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#120c0a"; ctx.fill();

    drawGlowingEye(ctx, -10, -7, 4.2, 3.2, tr.aura ? tr.eye : "#fde047", false);
    drawGlowingEye(ctx, 10, -7, 4.2, 3.2, tr.aura ? tr.eye : "#fde047", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. URSO DEDICADO (PARDO / NEGRO / POLAR / URSO DAS CAVERNAS)
         (Ombros maciços, bochechas largas, focinho cilíndrico projetado e rugido)
     -------------------------------------------------------------------------- */
  ARCHETYPES.bear_dedicated = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isPolar = tr.element === "frost";
    const bearMain = isPolar ? "#e8edf2" : (tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#6e4427" : "#302b2a"));
    const bearHi = shadeHex(bearMain, 0.25);
    const bearLo = shadeHex(bearMain, -0.35);
    const muzzleCol = isPolar ? "#ffffff" : "#b89068";

    // Ombros enormes e peludos
    drawFurTufts(ctx, 0, 22, 40, 16, bearLo);
    drawShoulders(ctx, bearLo, 45, 4);

    // Orelhas redondas espessas bem separadas
    drawRoundEars(ctx, 22, -26, 9.5, bearMain, bearLo);

    // Crânio largo com bochechas peludas salientes
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.bezierCurveTo(24, -30, 32, -8, 30, 8);
    ctx.quadraticCurveTo(26, 24, 14, 28);
    ctx.lineTo(-14, 28);
    ctx.quadraticCurveTo(-26, 24, -30, 8);
    ctx.bezierCurveTo(-32, -8, -24, -30, 0, -32);
    ctx.closePath();
    const bg = ctx.createRadialGradient(-6, -12, 4, 0, 0, 34);
    bg.addColorStop(0, bearHi);
    bg.addColorStop(0.55, bearMain);
    bg.addColorStop(1, bearLo);
    ctx.fillStyle = bg;
    ctx.fill();
    inkStroke(ctx, 2.4);

    // Focinho cilíndrico espesso claro (traço que distingue urso de felino!)
    ctx.beginPath();
    ctx.ellipse(0, 12, 15.5, 14.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = muzzleCol;
    ctx.fill();
    inkStroke(ctx, 2.0);

    // Boca aberta rugindo na parte inferior do focinho
    ctx.beginPath();
    ctx.ellipse(0, 19, 10, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#2b0d14";
    ctx.fill();
    inkStroke(ctx, 1.5);
    drawFangs(ctx, 14, 6.5, 6.2, false);
    drawFangs(ctx, 24, 5.5, 4.5, true);

    // Trufa negra grande e brilhante
    ctx.beginPath();
    ctx.moveTo(-8, 4);
    ctx.quadraticCurveTo(0, 1, 8, 4);
    ctx.quadraticCurveTo(7, 12, 0, 13);
    ctx.quadraticCurveTo(-7, 12, -8, 4);
    ctx.closePath();
    ctx.fillStyle = "#140e0c";
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath(); ctx.ellipse(-3, 5.5, 2.4, 1.2, -0.2, 0, Math.PI * 2); ctx.fill();

    // Olhos pequenos profundos e intensos
    drawGlowingEye(ctx, -12, -10, 3.8, 3.0, tr.aura ? tr.eye : "#f59e0b", false);
    drawGlowingEye(ctx, 12, -10, 3.8, 3.0, tr.aura ? tr.eye : "#f59e0b", false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. PANTERA / GATO / LINCE / JAGUAR / FERA DESLOCADORA
         (Silhueta felina ágil, orelhas triangulares, bigodes & tentáculos opcionais)
     -------------------------------------------------------------------------- */
  ARCHETYPES.panther_cat = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isDisplacer = tr.crNum >= 3 && (tr.element === "psychic" || tr.typeKey === "monstruosidade");
    const isLynx = tr.variant === 2;
    const isSpotted = tr.variant === 1 || tr.variant === 3;
    const catMain = isDisplacer ? "#1c1f2e" : tr.skin;
    const catHi = shadeHex(catMain, 0.3);
    const catLo = shadeHex(catMain, -0.38);

    // Fera Deslocadora: tentáculos saindo dos ombros!
    if (isDisplacer) {
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 16, 12);
        ctx.bezierCurveTo(dir * 42, -4, dir * 50, -34, dir * 32, -44);
        ctx.strokeStyle = "#120c14";
        ctx.lineWidth = 7.2;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.strokeStyle = "#3b2c5e";
        ctx.lineWidth = 4.2;
        ctx.stroke();
        // Almofada espinhosa na ponta do tentáculo
        ctx.beginPath(); ctx.arc(dir * 32, -44, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = "#9f1239"; ctx.fill(); inkStroke(ctx, 1.4);
      });
    }

    // Pescoço felino esguio
    drawShoulders(ctx, catLo, 32, 10);

    // Orelhas triangulares felinas (com tufos se lince)
    drawPointedEars(ctx, 11, -20, 26, -42, catMain, "#5e363c");
    if (isLynx) {
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6;
      [-1, 1].forEach((dir) => {
        ctx.beginPath(); ctx.moveTo(dir * 26, -42); ctx.lineTo(dir * 29, -50); ctx.stroke();
      });
    }

    // Cabeça felina esculpida (maçãs do rosto largas e queixo delicado)
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(22, -26, 25, -4);
    ctx.quadraticCurveTo(24, 12, 12, 20);
    ctx.quadraticCurveTo(0, 25, -12, 20);
    ctx.quadraticCurveTo(-24, 12, -25, -4);
    ctx.quadraticCurveTo(-22, -26, 0, -28);
    ctx.closePath();
    const cg = ctx.createRadialGradient(-5, -10, 4, 0, -2, 28);
    cg.addColorStop(0, catHi);
    cg.addColorStop(0.55, catMain);
    cg.addColorStop(1, catLo);
    ctx.fillStyle = cg;
    ctx.fill();
    inkStroke(ctx, 2.2);

    // Rosetas de jaguar/leopardo quando aplicável
    if (isSpotted && !isDisplacer) {
      ctx.strokeStyle = "#221610";
      ctx.lineWidth = 1.6;
      [[-14, -14], [14, -14], [-17, 2], [17, 2], [0, -19]].forEach(([rx, ry]) => {
        ctx.beginPath(); ctx.arc(rx, ry, 3.2, 0, Math.PI * 2); ctx.stroke();
      });
    }

    // Almofadas dos bigodes + queixo
    ctx.fillStyle = shadeHex(catMain, 0.22);
    ctx.beginPath();
    ctx.ellipse(-6.5, 11, 7.5, 5.5, 0, 0, Math.PI * 2);
    ctx.ellipse(6.5, 11, 7.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Narizinho triangular felino
    ctx.beginPath();
    ctx.moveTo(-5, 4); ctx.lineTo(5, 4); ctx.lineTo(0, 9.5); ctx.closePath();
    ctx.fillStyle = isDisplacer ? "#181018" : "#c77d88";
    ctx.fill();
    inkStroke(ctx, 1.4);

    // Boca felina em W + presinhas sutis
    ctx.strokeStyle = "#160d08";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 9.5); ctx.lineTo(0, 14);
    ctx.moveTo(-7, 14.5); ctx.quadraticCurveTo(-3.5, 17, 0, 14);
    ctx.quadraticCurveTo(3.5, 17, 7, 14.5);
    ctx.stroke();

    drawWhiskers(ctx, 12, 11, 20, "rgba(240, 235, 224, 0.8)");

    // Olhos grandes amendoados com pupila vertical felina
    drawGlowingEye(ctx, -10.5, -6, 5.4, 3.6, isDisplacer ? "#22c55e" : tr.eye, true);
    drawGlowingEye(ctx, 10.5, -6, 5.4, 3.6, isDisplacer ? "#22c55e" : tr.eye, true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. LEÃO / TIGRE / DENTES-DE-SABRE
         (Par = Leão com juba dupla majestosa; Ímpar = Tigre listrado / Sabre)
     -------------------------------------------------------------------------- */
  ARCHETYPES.lion_tiger = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const isTiger = tr.variant % 2 === 1;
    const isSabertooth = tr.variant === 3;

    if (!isTiger) {
      // LEÃO — Juba dupla radiante majestosa + rosto nobre quadrado
      const coat = tr.aura ? tr.skin : "#d6a44e";
      const maneOuter = shadeHex(coat, -0.52);
      const maneInner = shadeHex(coat, -0.30);

      drawShoulders(ctx, maneOuter, 38, 12);
      H.drawManeRing(ctx, 0, -2, 33, 45, 16, maneOuter);
      H.drawManeRing(ctx, 0, -2, 26, 36, 14, maneInner);

      // Orelhas redondas despontando da juba
      drawRoundEars(ctx, 19, -24, 7.5, coat, maneOuter);

      // Face leonina nobre
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.quadraticCurveTo(21, -24, 22, -2);
      ctx.lineTo(15, 22);
      ctx.quadraticCurveTo(0, 28, -15, 22);
      ctx.lineTo(-22, -2);
      ctx.quadraticCurveTo(-21, -24, 0, -28);
      ctx.closePath();
      ctx.fillStyle = coat;
      ctx.fill();
      inkStroke(ctx, 2.2);

      // Queixo claro e focinho imponente
      ctx.beginPath(); ctx.ellipse(0, 14, 12, 9, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#f2dfb8"; ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-7, 5); ctx.lineTo(7, 5); ctx.lineTo(0, 12); ctx.closePath();
      ctx.fillStyle = "#2b1914"; ctx.fill();
      inkStroke(ctx, 1.5);

      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(0, 12); ctx.lineTo(0, 17);
      ctx.moveTo(-9, 18); ctx.quadraticCurveTo(0, 22, 9, 18);
      ctx.stroke();
      drawFangs(ctx, 18, 6.5, 6.5, false);
      drawWhiskers(ctx, 14, 12, 18, "rgba(250, 240, 215, 0.78)");

      drawGlowingEye(ctx, -10, -7, 4.8, 3.2, tr.aura ? tr.eye : "#fde047", true);
      drawGlowingEye(ctx, 10, -7, 4.8, 3.2, tr.aura ? tr.eye : "#fde047", true);
      ctx.restore();
      return;
    }

    // TIGRE / DENTES-DE-SABRE — Listras negras marcantes, rufos brancos & presas colossais
    const tigerCol = tr.element === "frost" ? "#e8edf2" : (tr.aura ? tr.skin : "#dc6b19");
    const tigerLo = shadeHex(tigerCol, -0.32);

    drawShoulders(ctx, tigerLo, 38, 10);
    drawRoundEars(ctx, 21, -24, 8.5, "#1a1412", "#f5f0e6");

    // Rufos brancos laterais das bochechas
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -2);
      ctx.lineTo(dir * 33, 6);
      ctx.lineTo(dir * 26, 16);
      ctx.lineTo(dir * 30, 22);
      ctx.lineTo(dir * 12, 22);
      ctx.closePath();
      ctx.fillStyle = "#f5f0e6";
      ctx.fill();
      inkStroke(ctx, 1.9);
    });

    // Cabeça poderosa do tigre
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.quadraticCurveTo(24, -26, 25, -2);
    ctx.lineTo(16, 24);
    ctx.quadraticCurveTo(0, 29, -16, 24);
    ctx.lineTo(-25, -2);
    ctx.quadraticCurveTo(-24, -26, 0, -30);
    ctx.closePath();
    ctx.fillStyle = tigerCol;
    ctx.fill();
    inkStroke(ctx, 2.3);

    // Listras negras icônicas na testa e bochechas
    ctx.fillStyle = "#161110";
    // Marca em M/tridente na testa
    ctx.beginPath();
    ctx.moveTo(-2, -28); ctx.lineTo(2, -28); ctx.lineTo(1, -12); ctx.lineTo(-1, -12); ctx.closePath(); ctx.fill();
    [-1, 1].forEach((dir) => {
      // Listras na testa
      ctx.beginPath();
      ctx.moveTo(dir * 5, -26); ctx.lineTo(dir * 14, -22); ctx.lineTo(dir * 7, -18); ctx.closePath(); ctx.fill();
      // Listras laterais das bochechas
      ctx.beginPath();
      ctx.moveTo(dir * 24, -6); ctx.lineTo(dir * 13, -3); ctx.lineTo(dir * 23, 1); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(dir * 23, 5); ctx.lineTo(dir * 12, 7); ctx.lineTo(dir * 21, 12); ctx.closePath(); ctx.fill();
    });

    // Focinho branco + nariz rosado/escuro
    ctx.beginPath(); ctx.ellipse(0, 14, 13, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#f5f0e6"; ctx.fill();

    ctx.beginPath(); ctx.moveTo(-7, 5); ctx.lineTo(7, 5); ctx.lineTo(0, 11.5); ctx.closePath();
    ctx.fillStyle = "#b85d68"; ctx.fill(); inkStroke(ctx, 1.5);

    // Boca rugindo + presas (extra-longas no Dentes-de-Sabre!)
    ctx.beginPath(); ctx.ellipse(0, 19, 10, 5.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#2b0d14"; ctx.fill();
    inkStroke(ctx, 1.5);

    if (isSabertooth) {
      [-7.5, 7.5].forEach((fx) => {
        ctx.beginPath();
        ctx.moveTo(fx - 2.6, 15);
        ctx.quadraticCurveTo(fx + (fx < 0 ? -1.5 : 1.5), 26, fx, 37);
        ctx.quadraticCurveTo(fx + (fx < 0 ? 1.5 : -1.5), 26, fx + 2.6, 15);
        ctx.closePath();
        ctx.fillStyle = "#fef9c3";
        ctx.fill();
        inkStroke(ctx, 1.4);
      });
    } else {
      drawFangs(ctx, 15, 7, 7, false);
    }

    drawWhiskers(ctx, 13, 12, 20, "rgba(250, 245, 235, 0.85)");
    drawGlowingEye(ctx, -10.5, -7, 5.0, 3.4, tr.aura ? tr.eye : "#fde047", true);
    drawGlowingEye(ctx, 10.5, -7, 5.0, 3.4, tr.aura ? tr.eye : "#fde047", true);
    ctx.restore();
  };

  cArt.registerArchetypes(ARCHETYPES, LABELS, {
    id: "creatures_pack_1_mamiferos",
    label: "Pack 1 Criaturas: Mamíferos Diferenciados (+20)",
    version: "7.4.0"
  });
})(window);
