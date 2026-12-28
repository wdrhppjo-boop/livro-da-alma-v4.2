/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 2, ENTREGA 2.9: PACK 8 DE CRIATURAS
   (EXTRAPLANARES, ABERRAÇÕES, FADAS, CELESTIAIS, ELEMENTAIS & CONSTRUCTOS — +20)
   Arquivo: js/core/art-packs/creatures-pack8-extraplanares-constructos.js
   Registro automático via: window.LIVRO_ALMA_CREATURE_ART.registerArchetypes(...)
   Arquétipos incluídos (20):
     [Parte 1/2] intellect_elder_brain, aboleth_eldritch, nothic_gibbering_grell,
                 star_spawn_aberration, gelatinous_cube_pudding, myconid_fungus,
                 shambling_blight_treant, pixie_sprite_dryad, angel_solar_deva,
                 elem_fire_efreeti
     [Parte 2/2] elem_water_marid, elem_air_djinn, elem_earth_dao, mephit_wisp,
                 golem_stone_clay, golem_iron_flesh, animated_armor_sword,
                 modron_marut, gargoyle_statue, scarecrow_homunculus
   ============================================================================ */

(function (global) {
  "use strict";

  const cArt = global.LIVRO_ALMA_CREATURE_ART;
  if (!cArt || typeof cArt.registerArchetypes !== "function" || !cArt.HELPERS) return;

  const H = cArt.HELPERS;
  const {
    inkStroke, rrPath, drawGlowingEye, drawBackWings, drawPortraitCrown,
    drawFurTufts, drawScalesPatch, drawShoulders, drawHeadGrad,
    drawRadialHeadGrad, drawHornsPair, drawFangs, drawPointedEars,
    drawCollarArmor, drawSparkle, shadeHex
  } = H;

  const LABELS = {
    intellect_elder_brain:   "Devorador de Intelecto / Cérebro Ancestral",
    aboleth_eldritch:        "Abolete (Aboleth)",
    nothic_gibbering_grell:  "Nothic / Abocanhador / Grell / Otyugh",
    star_spawn_aberration:   "Cria Estelar / Caos Aberrante",
    gelatinous_cube_pudding: "Cubo Gelatinoso / Pudim Negro / Geleia Ocre",
    myconid_fungus:          "Micônide / Fungo Violeta / Esporo",
    shambling_blight_treant: "Ente (Treant) / Monte Errante / Blight",
    pixie_sprite_dryad:      "Pixie / Sprite / Dríade / Redcap",
    angel_solar_deva:        "Anjo / Solar / Planetar / Deva",
    elem_fire_efreeti:       "Elemental do Fogo / Efreeti / Azer",
    elem_water_marid:        "Elemental da Água / Marid",
    elem_air_djinn:          "Elemental do Ar / Djinn",
    elem_earth_dao:          "Elemental da Terra / Dao / Xorn",
    mephit_wisp:             "Mephit / Fogo-Fátuo (Will-o'-Wisp)",
    golem_stone_clay:        "Golem de Pedra / Barro / Cristal",
    golem_iron_flesh:        "Golem de Ferro / Carne / Guardião de Escudo",
    animated_armor_sword:    "Armadura Animada / Horror de Elmo / Espada Voadora",
    modron_marut:            "Modron / Marut / Autômato Relojoeiro",
    gargoyle_statue:         "Gárgula / Estátua Viva",
    scarecrow_homunculus:    "Espantalho / Homúnculo / Marionete"
  };

  const ARCHETYPES = {};

  /* --------------------------------------------------------------------------
     1. DEVORADOR DE INTELECTO / CÉREBRO ANCESTRAL
        (CR >= 10 = Cérebro Ancestral colossal com ondas psíquicas e tentáculos;
         CR < 10 = Devorador de Intelecto quadrúpede com patas de garras!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.intellect_elder_brain = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isElder = tr.crNum >= 10 || tr.isLegendary;
    const brainHi = "#f9a8d4";
    const brainMain = "#d9779c";
    const brainLo = "#7c2d52";
    const psiCol = "#c084fc";

    // Ondas psiônicas concêntricas irradiando ao fundo
    ctx.save();
    ctx.strokeStyle = psiCol;
    ctx.lineWidth = 1.6;
    [34, 44].forEach((r, i) => {
      ctx.globalAlpha = i === 0 ? 0.48 : 0.26;
      ctx.beginPath(); ctx.arc(0, -8, r, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.restore();

    if (isElder) {
      // CÉREBRO ANCESTRAL — Tanque de fluido salino + tentáculos neurais flutuantes!
      [-28, -14, 14, 28].forEach((tx, idx) => {
        const sway = (idx % 2 === 0 ? -1 : 1) * 10;
        ctx.beginPath();
        ctx.moveTo(tx * 0.6, 12);
        ctx.bezierCurveTo(tx + sway, 24, tx - sway, 36, tx + sway * 0.5, 46);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.5; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = brainLo; ctx.lineWidth = 3.5; ctx.stroke();
      });

      // Tanque/piscina de salmoura luminosa na base
      ctx.beginPath();
      ctx.ellipse(0, 34, 42, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(192, 132, 252, 0.35)"; ctx.fill();
      ctx.strokeStyle = "#e9d5ff"; ctx.lineWidth = 2.0; ctx.stroke();
    } else {
      // DEVORADOR DE INTELECTO — 4 patas bestiais com garras sustentando o cérebro!
      [-1, 1].forEach((dir) => {
        [[18, 12, 34, 22, 30, 42], [10, 14, 18, 28, 14, 44]].forEach(([x0, y0, x1, y1, x2, y2]) => {
          ctx.beginPath();
          ctx.moveTo(dir * x0, y0); ctx.lineTo(dir * x1, y1); ctx.lineTo(dir * x2, y2);
          ctx.strokeStyle = "#160d08"; ctx.lineWidth = 7.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
          ctx.strokeStyle = "#a87860"; ctx.lineWidth = 4.2; ctx.stroke();
        });
      });
    }

    // Massa cerebral bilobada (hemisférios esquerdo e direito)
    const rx = isElder ? 36 : 29;
    const ry = isElder ? 28 : 23;
    ctx.beginPath();
    ctx.moveTo(0, -ry - 4);
    ctx.bezierCurveTo(rx * 0.9, -ry - 8, rx * 1.15, -4, rx * 0.85, ry * 0.72);
    ctx.quadraticCurveTo(0, ry + 4, -rx * 0.85, ry * 0.72);
    ctx.bezierCurveTo(-rx * 1.15, -4, -rx * 0.9, -ry - 8, 0, -ry - 4);
    ctx.closePath();
    const bg = ctx.createRadialGradient(-8, -14, 4, 0, -4, rx + 8);
    bg.addColorStop(0, brainHi); bg.addColorStop(0.55, brainMain); bg.addColorStop(1, brainLo);
    ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 2.4);

    // Sulcos e giros cerebrais sinuosos (detalhe anatômico!)
    ctx.strokeStyle = "#5c1b3a"; ctx.lineWidth = 2.0; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -ry - 2); ctx.lineTo(0, ry * 0.85); // fissura longitudinal
    // Giros esquerdos
    ctx.moveTo(-4, -18); ctx.bezierCurveTo(-18, -22, -24, -10, -10, -8);
    ctx.moveTo(-24, -4); ctx.bezierCurveTo(-28, 6, -12, 10, -5, 2);
    ctx.moveTo(-20, 12); ctx.quadraticCurveTo(-12, 18, -4, 12);
    // Giros direitos
    ctx.moveTo(4, -18); ctx.bezierCurveTo(18, -22, 24, -10, 10, -8);
    ctx.moveTo(24, -4); ctx.bezierCurveTo(28, 6, 12, 10, 5, 2);
    ctx.moveTo(20, 12); ctx.quadraticCurveTo(12, 18, 4, 12);
    ctx.stroke();

    // Brilhos sinápticos psíquicos correndo pelos sulcos
    drawSparkle(ctx, -14, -14, 3.2, "#f5d0fe");
    drawSparkle(ctx, 16, -8, 3.0, "#e9d5ff");
    drawSparkle(ctx, 0, -24, 3.6, "#ffffff");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. ABOLETE (ABOLETH)
        (Corpo abissal-aquático, 3 OLHOS VERMELHOS VERTICAIS & 4 tentáculos viscosos)
     -------------------------------------------------------------------------- */
  ARCHETYPES.aboleth_eldritch = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const bodyMain = tr.aura ? tr.skin : "#1f5e63";
    const bodyHi = shadeHex(bodyMain, 0.34);
    const bodyLo = shadeHex(bodyMain, -0.44);
    const finCol = "#0d9488";

    // Barbatanas membranosas abissais abertas atrás da cabeça
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -24);
      ctx.bezierCurveTo(dir * 46, -38, dir * 56, -8, dir * 42, 16);
      ctx.quadraticCurveTo(dir * 30, 8, dir * 20, 12);
      ctx.closePath();
      ctx.fillStyle = finCol; ctx.fill(); inkStroke(ctx, 2.0);
      ctx.strokeStyle = "rgba(186, 230, 253, 0.38)"; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(dir * 20, -16); ctx.lineTo(dir * 46, -20);
      ctx.moveTo(dir * 20, -4); ctx.lineTo(dir * 46, 2);
      ctx.stroke();
    });

    // 4 Tentáculos longos e viscosos ondulando nas laterais inferiores
    [-1, 1].forEach((dir) => {
      [[18, 8, 42, 18, 46, 42], [12, 16, 28, 32, 22, 48]].forEach(([x0, y0, cx, cy, x1, y1]) => {
        ctx.beginPath();
        ctx.moveTo(dir * x0, y0); ctx.quadraticCurveTo(dir * cx, cy, dir * x1, y1);
        ctx.strokeStyle = "#0e1d20"; ctx.lineWidth = 7.2; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = bodyMain; ctx.lineWidth = 4.2; ctx.stroke();
      });
    });

    // Cabeça fusiforme-larga pré-histórica do Abolete
    ctx.beginPath();
    ctx.moveTo(0, -38);
    ctx.bezierCurveTo(28, -34, 34, -4, 24, 18);
    ctx.quadraticCurveTo(0, 32, -24, 18);
    ctx.bezierCurveTo(-34, -4, -28, -34, 0, -38);
    ctx.closePath();
    const ag = ctx.createRadialGradient(-8, -16, 4, 0, -6, 36);
    ag.addColorStop(0, bodyHi); ag.addColorStop(0.55, bodyMain); ag.addColorStop(1, bodyLo);
    ctx.fillStyle = ag; ctx.fill(); inkStroke(ctx, 2.4);

    // Bocarra abissal sem mandíbula (fenda cheia de dentes-lampreia) na parte inferior
    ctx.beginPath();
    ctx.moveTo(-18, 12); ctx.quadraticCurveTo(0, 6, 18, 12);
    ctx.quadraticCurveTo(14, 26, 0, 27); ctx.quadraticCurveTo(-14, 26, -18, 12); ctx.closePath();
    ctx.fillStyle = "#3b0a18"; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.fillStyle = "#e2e8f0";
    [-10, -4, 4, 10].forEach((tx) => {
      ctx.beginPath(); ctx.moveTo(tx - 2, 11); ctx.lineTo(tx, 18); ctx.lineTo(tx + 2, 11); ctx.closePath(); ctx.fill();
    });

    // MARCA REGISTRADA DO ABOLETE: 3 OLHOS VERMELHOS ALINHADOS VERTICALMENTE NA TESTA!
    [-25, -13, -1].forEach((ey, idx) => {
      const rx = idx === 1 ? 6.8 : 5.4;
      const ry = idx === 1 ? 4.4 : 3.4;
      // Pálpebra viscosa protetora
      ctx.beginPath(); ctx.ellipse(0, ey, rx + 2.4, ry + 1.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = bodyLo; ctx.fill(); inkStroke(ctx, 1.3);
      drawGlowingEye(ctx, 0, ey, rx, ry, "#ef4444", true);
    });

    // Aura de muco psíquico bioluminescente
    drawSparkle(ctx, -28, -26, 3.0, "#67e8f9");
    drawSparkle(ctx, 28, -22, 2.8, "#c084fc");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. NOTHIC / ABOCANHADOR MATRAQUEANTE / GRELL / OTYUGH
        (0 = Nothic de olho único esmeralda; 1 = Abocanhador multi-olhos/bocas;
         2 = Grell cérebro-bico com tentáculos)
     -------------------------------------------------------------------------- */
  ARCHETYPES.nothic_gibbering_grell = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const mode = tr.variant % 3;

    if (mode === 1) {
      // ABOCANHADOR MATRAQUEANTE (GIBBERING MOUTHER) — Massa carnosa cheia de olhos e bocas!
      const meatMain = "#8c3b52";
      const meatHi = "#c46880";
      const meatLo = "#451424";

      ctx.beginPath();
      ctx.moveTo(-36, 36);
      ctx.bezierCurveTo(-46, 12, -38, -28, -10, -34);
      ctx.bezierCurveTo(14, -40, 44, -22, 40, 12);
      ctx.bezierCurveTo(42, 34, 18, 42, 0, 38);
      ctx.bezierCurveTo(-18, 44, -34, 42, -36, 36);
      ctx.closePath();
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, 0, 42, { skinLight: meatHi, skin: meatMain, skinDark: meatLo });
      ctx.fill(); inkStroke(ctx, 2.4);

      // Múltiplas bocas dentadas caóticas em vários ângulos!
      [[0, 14, 15, 8, 0.08], [-18, -8, 10, 6, -0.35], [20, -4, 10, 5.5, 0.3]].forEach(([mx, my, rx, ry, rot]) => {
        ctx.save(); ctx.translate(mx, my); ctx.rotate(rot);
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#26060e"; ctx.fill(); inkStroke(ctx, 1.7);
        ctx.fillStyle = "#fef9c3";
        for (let tx = -rx + 4; tx <= rx - 4; tx += 5) {
          ctx.beginPath(); ctx.moveTo(tx - 1.6, -ry + 1); ctx.lineTo(tx, -ry + 6); ctx.lineTo(tx + 1.6, -ry + 1); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      });

      // Vários olhos desiguais espalhados pela massa
      drawGlowingEye(ctx, -6, -22, 5.4, 5.4, "#fde047", false);
      drawGlowingEye(ctx, 12, -20, 4.4, 4.4, "#f43f5e", false);
      drawGlowingEye(ctx, -24, 12, 4.2, 4.2, "#38bdf8", false);
      drawGlowingEye(ctx, 22, 16, 4.8, 4.8, "#a3e635", false);
      drawGlowingEye(ctx, 2, -4, 3.6, 3.6, "#fde047", false);
      ctx.restore();
      return;
    }

    if (mode === 2) {
      // GRELL — Cérebro flutuante sem olhos com bico de papagaio afiado & 8 tentáculos!
      const brainCol = "#b88a78";
      const brainHi = "#e2bca8";
      const brainLo = "#6e4a3c";

      // Tentáculos paralisantes pendurados
      [-24, -14, -4, 6, 16, 26].forEach((tx, idx) => {
        const s = idx % 2 === 0 ? -6 : 6;
        ctx.beginPath();
        ctx.moveTo(tx * 0.7, 6); ctx.bezierCurveTo(tx + s, 22, tx - s, 34, tx + s * 0.5, 48);
        ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.stroke();
        ctx.strokeStyle = brainCol; ctx.lineWidth = 3.4; ctx.stroke();
      });

      // Cérebro arredondado sulcado
      ctx.beginPath(); ctx.ellipse(0, -12, 30, 26, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -12, 30, { skinLight: brainHi, skin: brainCol, skinDark: brainLo });
      ctx.fill(); inkStroke(ctx, 2.3);
      ctx.strokeStyle = brainLo; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-20, -22); ctx.quadraticCurveTo(-8, -14, -16, -4);
      ctx.moveTo(20, -22); ctx.quadraticCurveTo(8, -14, 16, -4);
      ctx.moveTo(-10, -28); ctx.quadraticCurveTo(0, -18, 10, -28);
      ctx.stroke();

      // Bico adunco escuro de papagaio rasgando a frente!
      ctx.beginPath();
      ctx.moveTo(-11, -2); ctx.quadraticCurveTo(0, -12, 11, -2);
      ctx.quadraticCurveTo(8, 16, 0, 24); ctx.quadraticCurveTo(-8, 16, -11, -2); ctx.closePath();
      ctx.fillStyle = "#27272a"; ctx.fill(); inkStroke(ctx, 2.2);
      ctx.restore();
      return;
    }

    // NOTHIC — Mago amaldiçoado corcunda com OLHO ÚNICO ESMERALDA COLOSSAL!
    const nothMain = "#5a6875";
    const nothHi = "#8b9aa8";
    const nothLo = "#2b3540";

    drawShoulders(ctx, nothLo, 38, 10);
    // Espinhos ósseos curvados nos ombros e nuca
    [-1, 1].forEach((dir) => {
      ctx.beginPath(); ctx.moveTo(dir * 16, -18); ctx.lineTo(dir * 28, -32); ctx.lineTo(dir * 24, -8); ctx.closePath();
      ctx.fillStyle = "#d9cca8"; ctx.fill(); inkStroke(ctx, 1.7);
    });

    // Crânio ossudo estreito dominado pelo olho único!
    ctx.beginPath();
    ctx.moveTo(0, -34); ctx.quadraticCurveTo(24, -30, 22, -2);
    ctx.lineTo(14, 20); ctx.quadraticCurveTo(0, 28, -14, 20);
    ctx.lineTo(-22, -2); ctx.quadraticCurveTo(-24, -30, 0, -34); ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 26, { skinLight: nothHi, skin: nothMain, skinDark: nothLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // OLHO ÚNICO ESMERALDA RADIANTE (Olhar Apodrecedor do Nothic!)
    ctx.save();
    ctx.shadowColor = "#22c55e"; ctx.shadowBlur = 11;
    ctx.beginPath(); ctx.ellipse(0, -10, 15.5, 13.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#dcfce7"; ctx.fill(); inkStroke(ctx, 2.1);
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.arc(0, -10, 9.2, 0, Math.PI * 2);
    ctx.fillStyle = "#16a34a"; ctx.fill(); inkStroke(ctx, 1.4);
    ctx.beginPath(); ctx.arc(0, -10, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = "#08120c"; ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(-3.5, -13.5, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Boca larga serrilhada de dentes finos
    ctx.beginPath(); ctx.moveTo(-14, 12); ctx.quadraticCurveTo(0, 22, 14, 12);
    ctx.quadraticCurveTo(0, 14, -14, 12); ctx.closePath();
    ctx.fillStyle = "#2b0912"; ctx.fill(); inkStroke(ctx, 1.7);
    drawFangs(ctx, 13, 6.5, 4.5, false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. CRIA ESTELAR / CAOS ABERRANTE (STAR SPAWN)
        (Silhueta de vazio estrelado, anéis cósmicos, fenda luminosa & tentáculos)
     -------------------------------------------------------------------------- */
  ARCHETYPES.star_spawn_aberration = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const voidCol = "#130b24";
    const nebMain = tr.aura ? tr.aura.main : "#7e22ce";
    const nebHi = tr.aura ? tr.aura.hi : "#e879f9";

    // Órbitas astrais inclinadas ao redor da entidade
    ctx.save();
    ctx.strokeStyle = nebHi; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.65;
    ctx.beginPath(); ctx.ellipse(0, -6, 46, 16, -0.45, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -6, 46, 16, 0.45, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    // Manto cósmico / ombros compostos de nebulosa e estrelas
    drawShoulders(ctx, voidCol, 40, 10);

    // Tentáculos cósmicos translúcidos emergindo dos ombros
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 18, 12); ctx.bezierCurveTo(dir * 42, -2, dir * 48, -28, dir * 32, -40);
      ctx.strokeStyle = nebMain; ctx.lineWidth = 5.2; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = nebHi; ctx.lineWidth = 1.6; ctx.stroke();
    });

    // Cabeça alongada feita de espaço sideral vivo (sem feições normais!)
    const headPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, -38);
      ctx.bezierCurveTo(24, -34, 24, -4, 16, 18);
      ctx.quadraticCurveTo(0, 30, -16, 18);
      ctx.bezierCurveTo(-24, -4, -24, -34, 0, -38);
      ctx.closePath();
    };
    headPath();
    const cg = ctx.createRadialGradient(0, -10, 4, 0, -4, 34);
    cg.addColorStop(0, nebMain); cg.addColorStop(0.55, voidCol); cg.addColorStop(1, "#05020a");
    ctx.fillStyle = cg; ctx.fill();

    // Estrelas internas cintilando dentro da silhueta
    ctx.save();
    headPath();
    ctx.clip();
    ctx.fillStyle = "#ffffff";
    [[-10, -24, 1.3], [8, -20, 1.1], [-12, 4, 1.2], [11, 10, 1.4], [2, -28, 1.0], [-4, 16, 1.2]].forEach(([sx, sy, sr]) => {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    headPath();
    ctx.strokeStyle = nebHi; ctx.lineWidth = 2.0; ctx.stroke();

    // Fenda estelar vertical brilhante dividindo o rosto + 5 olhos assimétricos!
    ctx.save();
    ctx.shadowColor = nebHi; ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(0, -26); ctx.quadraticCurveTo(6, -6, 0, 14); ctx.quadraticCurveTo(-6, -6, 0, -26); ctx.closePath();
    ctx.fillStyle = "#ffffff"; ctx.fill();
    ctx.restore();

    drawGlowingEye(ctx, -10, -12, 3.8, 2.6, "#fef08a", false);
    drawGlowingEye(ctx, 11, -15, 3.4, 2.4, "#38bdf8", false);
    drawGlowingEye(ctx, -9, 2, 2.8, 2.2, "#e879f9", false);
    drawGlowingEye(ctx, 10, 0, 3.8, 2.6, "#fef08a", false);

    drawSparkle(ctx, -34, -28, 3.8, "#fef08a");
    drawSparkle(ctx, 34, 18, 3.2, nebHi);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. CUBO GELATINOSO / PUDIM NEGRO / GELEIA OCRE / OBLEX
        (Par = Cubo Gelatinoso isométrico com ossos & espada suspensos dentro!;
         Ímpar = Pudim Negro / Geleia Ocre borbulhante com pseudópodes)
     -------------------------------------------------------------------------- */
  ARCHETYPES.gelatinous_cube_pudding = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const isCube = tr.variant % 2 === 0;

    if (isCube) {
      // CUBO GELATINOSO — Cubo translúcido isométrico 3D com tesouro e crânio suspensos!
      const gelMain = tr.aura ? tr.skin : "#38bdf8";
      const gelHi = "#e0f2fe";
      const gelLo = "#0369a1";

      // Face traseira interna translúcida
      ctx.save();
      ctx.globalAlpha = 0.58;
      ctx.beginPath();
      ctx.moveTo(0, -40); ctx.lineTo(38, -20); ctx.lineTo(38, 22);
      ctx.lineTo(0, 42); ctx.lineTo(-38, 22); ctx.lineTo(-38, -20); ctx.closePath();
      const cg = ctx.createLinearGradient(-38, -40, 38, 42);
      cg.addColorStop(0, gelHi); cg.addColorStop(0.5, gelMain); cg.addColorStop(1, gelLo);
      ctx.fillStyle = cg; ctx.fill();
      ctx.restore();

      // OBJETOS SUSPENSOS E DIGERINDO DENTRO DO CUBO:
      // 1) Crânio flutuante inclinado
      ctx.save();
      ctx.translate(-11, -6); ctx.rotate(-0.28);
      ctx.beginPath(); ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
      ctx.fillStyle = "#e7dec8"; ctx.fill(); inkStroke(ctx, 1.4);
      ctx.fillStyle = "#1e293b";
      ctx.beginPath(); ctx.arc(-3.5, 0, 2.2, 0, Math.PI * 2); ctx.arc(3.5, 0, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // 2) Espada curta atravessada dentro da gelatina
      ctx.save();
      ctx.translate(12, 2); ctx.rotate(0.65);
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-2.2, -18, 4.4, 24);
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.2; ctx.strokeRect(-2.2, -18, 4.4, 24);
      ctx.fillStyle = "#eab308"; ctx.fillRect(-7, 5, 14, 3);
      ctx.fillStyle = "#5c341d"; ctx.fillRect(-2, 8, 4, 8);
      ctx.restore();

      // 3) Moedas douradas e bolhas internas
      [[-18, 16], [-10, 22], [14, 20], [4, 26]].forEach(([mx, my]) => {
        ctx.beginPath(); ctx.arc(mx, my, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = "#eab308"; ctx.fill();
      });
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      [[0, -24, 3.8], [18, -12, 3.0], [-24, 4, 2.8], [8, 12, 2.4]].forEach(([bx, by, br]) => {
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      });

      // Arestas brilhantes frontais do cubo isométrico 3D
      ctx.strokeStyle = "#bae6fd"; ctx.lineWidth = 2.4; ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(0, -40); ctx.lineTo(38, -20); ctx.lineTo(38, 22);
      ctx.lineTo(0, 42); ctx.lineTo(-38, 22); ctx.lineTo(-38, -20); ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-38, -20); ctx.lineTo(0, 0); ctx.lineTo(38, -20);
      ctx.moveTo(0, 0); ctx.lineTo(0, 42);
      ctx.stroke();

      // Reflexo especular translúcido na face frontal esquerda
      ctx.strokeStyle = "rgba(255,255,255,0.72)"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-30, -10); ctx.lineTo(-30, 14); ctx.stroke();
      ctx.restore();
      return;
    }

    // PUDIM NEGRO / GELEIA OCRE — Massa amorfa corrosiva borbulhante com pseudópodes!
    const isOchre = tr.variant === 3;
    const oozeMain = isOchre ? "#ca8a04" : "#1e1b24";
    const oozeHi = isOchre ? "#fef08a" : "#52525b";
    const oozeLo = isOchre ? "#713f12" : "#09080d";

    // Pseudópodes corrosivos erguendo-se em ataque
    ctx.beginPath();
    ctx.moveTo(-42, 34);
    ctx.bezierCurveTo(-48, 8, -36, -10, -26, -30);
    ctx.quadraticCurveTo(-18, -42, -12, -18);
    ctx.quadraticCurveTo(-2, -38, 10, -34);
    ctx.quadraticCurveTo(18, -16, 28, -38);
    ctx.bezierCurveTo(42, -28, 48, 6, 42, 34);
    ctx.quadraticCurveTo(18, 44, 0, 38);
    ctx.quadraticCurveTo(-18, 44, -42, 34);
    ctx.closePath();
    const og = ctx.createRadialGradient(-10, -8, 6, 0, 8, 46);
    og.addColorStop(0, oozeHi); og.addColorStop(0.55, oozeMain); og.addColorStop(1, oozeLo);
    ctx.fillStyle = og; ctx.fill(); inkStroke(ctx, 2.4);

    // Bolhas de ácido borbulhando e estourando na superfície
    [[-16, 12, 7.5], [14, 16, 6.5], [0, 0, 8.2], [-22, -4, 4.5], [22, 0, 5.2]].forEach(([bx, by, br]) => {
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fillStyle = oozeHi; ctx.globalAlpha = 0.42; ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = "#120c10"; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.62)";
      ctx.beginPath(); ctx.arc(bx - br * 0.35, by - br * 0.35, br * 0.25, 0, Math.PI * 2); ctx.fill();
    });

    // Fumaça ácida discreta subindo
    drawSparkle(ctx, -20, -34, 3.0, isOchre ? "#fef08a" : "#84cc16");
    drawSparkle(ctx, 24, -36, 2.8, isOchre ? "#fef08a" : "#a855f7");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. MICÔNIDE / FUNGO VIOLETA / ESPORO DE GÁS
        (Chapéu de cogumelo bioluminescente pintalgado, lamelas & nuvem de esporos)
     -------------------------------------------------------------------------- */
  ARCHETYPES.myconid_fungus = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const capMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#7e22ce" : "#0f766e");
    const capHi = shadeHex(capMain, 0.38);
    const capLo = shadeHex(capMain, -0.44);
    const spotCol = tr.variant % 2 === 0 ? "#f0abfc" : "#99f6e4";
    const stemCol = "#dcd3be";
    const stemLo = "#8f8572";

    // Esporos bioluminescentes flutuando ao redor do Micônide
    ctx.save();
    ctx.shadowColor = spotCol; ctx.shadowBlur = 7;
    ctx.fillStyle = spotCol;
    [[-34, -22, 3.2], [36, -16, 2.8], [-30, 14, 2.4], [32, 18, 3.0], [18, -38, 2.5]].forEach(([sx, sy, sr]) => {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    // Corpo / estipe fibroso com ombros de cogumelo
    ctx.beginPath();
    ctx.moveTo(-26, 44);
    ctx.quadraticCurveTo(-24, 14, -15, -4);
    ctx.lineTo(15, -4);
    ctx.quadraticCurveTo(24, 14, 26, 44);
    ctx.closePath();
    const stg = ctx.createLinearGradient(-24, 0, 24, 44);
    stg.addColorStop(0, "#f3eee0"); stg.addColorStop(0.55, stemCol); stg.addColorStop(1, stemLo);
    ctx.fillStyle = stg; ctx.fill(); inkStroke(ctx, 2.2);

    // Estrias fibrosas no tronco/pescoço
    ctx.strokeStyle = "rgba(92, 82, 68, 0.45)"; ctx.lineWidth = 1.4;
    [-10, 0, 10].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, 12); ctx.lineTo(x * 1.2, 40); ctx.stroke(); });

    // Lamelas inferiores sob o chapéu (elipse sombreada radial)
    ctx.beginPath(); ctx.ellipse(0, -8, 38, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#5c4d42"; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.strokeStyle = "#3a2e28"; ctx.lineWidth = 1.2;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(Math.cos(a) * 36, -8 + Math.sin(a) * 12); ctx.stroke();
    }

    // Chapéu grande e ondulado de cogumelo coroando a cabeça!
    ctx.beginPath();
    ctx.moveTo(-42, -10);
    ctx.bezierCurveTo(-44, -40, -18, -50, 0, -50);
    ctx.bezierCurveTo(18, -50, 44, -40, 42, -10);
    ctx.quadraticCurveTo(20, -2, 0, -10);
    ctx.quadraticCurveTo(-20, -2, -42, -10);
    ctx.closePath();
    const cg = ctx.createRadialGradient(-10, -34, 5, 0, -22, 46);
    cg.addColorStop(0, capHi); cg.addColorStop(0.55, capMain); cg.addColorStop(1, capLo);
    ctx.fillStyle = cg; ctx.fill(); inkStroke(ctx, 2.4);

    // Pintas bioluminescentes no chapéu
    ctx.fillStyle = spotCol;
    [[-20, -24, 5.2], [-4, -36, 6.2], [18, -26, 5.5], [4, -20, 4.2], [-28, -15, 3.6], [28, -16, 3.8]].forEach(([px, py, pr]) => {
      ctx.beginPath(); ctx.ellipse(px, py, pr, pr * 0.72, 0, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.0);
    });

    // Olhos serenos luminosos na haste sob o chapéu (Micônide telepático!)
    drawGlowingEye(ctx, -7.5, 8, 4.2, 3.2, spotCol, false);
    drawGlowingEye(ctx, 7.5, 8, 4.2, 3.2, spotCol, false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. ENTE (TREANT) / MONTE ERRANTE (SHAMBLING MOUND) / BLIGHT
        (Par = Ente sábio de casca rugosa, copa frondosa & barba de musgo;
         Ímpar = Monte Errante / Blight de vinhas emaranhadas & olhos ardentes)
     -------------------------------------------------------------------------- */
  ARCHETYPES.shambling_blight_treant = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const isMound = tr.variant % 2 === 1;

    if (isMound) {
      // MONTE ERRANTE (SHAMBLING MOUND) — Massa colossal de vinhas, raízes e lodo vivo!
      const vineMain = "#2f5932";
      const vineHi = "#65a30d";
      const vineLo = "#152b18";

      ctx.beginPath();
      ctx.moveTo(-42, 44);
      ctx.bezierCurveTo(-48, 8, -36, -34, 0, -40);
      ctx.bezierCurveTo(36, -34, 48, 8, 42, 44);
      ctx.closePath();
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, 2, 44, { skinLight: vineHi, skin: vineMain, skinDark: vineLo });
      ctx.fill(); inkStroke(ctx, 2.4);

      // Vinhas grossas emaranhadas envolvendo toda a massa
      ctx.strokeStyle = "#162614"; ctx.lineWidth = 4.6; ctx.lineCap = "round";
      [[-34, 24, 0, 10, 36, 26], [-32, 0, 4, -14, 34, 4], [-22, -22, 0, -34, 24, -20]].forEach(([x0, y0, cx, cy, x1, y1]) => {
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
        ctx.strokeStyle = vineHi; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.strokeStyle = "#162614"; ctx.lineWidth = 4.6;
      });

      // Cavidade sombria central com 2 olhos brilhando e boca de cipós!
      ctx.beginPath(); ctx.ellipse(0, -4, 18, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#0b140c"; ctx.fill(); inkStroke(ctx, 1.8);
      drawGlowingEye(ctx, -8, -5, 4.4, 3.0, tr.aura ? tr.eye : "#fde047", false);
      drawGlowingEye(ctx, 8, -5, 4.4, 3.0, tr.aura ? tr.eye : "#fde047", false);
      ctx.restore();
      return;
    }

    // ENTE (TREANT) — Árvore ancestral viva com copa frondosa, casca fendida & barba de musgo!
    const barkMain = "#5c3d24";
    const barkHi = "#8c6239";
    const barkLo = "#2e1b0d";
    const leafMain = tr.element === "fire" ? "#c2410c" : "#15803d";
    const leafHi = tr.element === "fire" ? "#fb923c" : "#4ade80";

    // Copa frondosa e galhos retorcidos erguendo-se acima da cabeça
    ctx.strokeStyle = barkLo; ctx.lineWidth = 6.2; ctx.lineCap = "round";
    [[-16, -24, -38, -46], [0, -28, -4, -52], [16, -24, 38, -46]].forEach(([x0, y0, x1, y1]) => {
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    });
    [[-32, -38, 16], [-12, -44, 18], [14, -44, 17], [32, -36, 15], [0, -34, 16]].forEach(([lx, ly, lr], idx) => {
      ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.fillStyle = idx % 2 === 0 ? leafMain : leafHi; ctx.fill(); inkStroke(ctx, 1.8);
    });

    // Tronco maciço formando ombros e rosto ancestral
    ctx.beginPath();
    ctx.moveTo(-34, 44);
    ctx.quadraticCurveTo(-30, 8, -24, -26);
    ctx.quadraticCurveTo(0, -34, 24, -26);
    ctx.quadraticCurveTo(30, 8, 34, 44);
    ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -32, -28, 32, 44, { skinLight: barkHi, skin: barkMain, skinDark: barkLo });
    ctx.fill(); inkStroke(ctx, 2.4);

    // Fendas verticais de casca de carvalho antigo
    ctx.strokeStyle = barkLo; ctx.lineWidth = 1.8;
    [-18, -8, 10, 20].forEach((x) => {
      ctx.beginPath(); ctx.moveTo(x, -24); ctx.quadraticCurveTo(x + 2, 8, x - 2, 40); ctx.stroke();
    });

    // Barba longa e espessa feita de musgo e hera caindo do queixo!
    ctx.beginPath();
    ctx.moveTo(-20, 8); ctx.quadraticCurveTo(-22, 30, -10, 40);
    ctx.lineTo(0, 32); ctx.lineTo(10, 42); ctx.quadraticCurveTo(22, 30, 20, 8);
    ctx.quadraticCurveTo(0, 18, -20, 8); ctx.closePath();
    ctx.fillStyle = leafMain; ctx.fill(); inkStroke(ctx, 1.9);

    // Sobrancelhas de raízes + olhos sábios brilhando em âmbar/esmeralda
    ctx.strokeStyle = barkLo; ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.moveTo(-18, -14); ctx.quadraticCurveTo(-9, -18, -3, -12); ctx.moveTo(18, -14); ctx.quadraticCurveTo(9, -18, 3, -12); ctx.stroke();
    drawGlowingEye(ctx, -10, -8, 4.8, 3.4, tr.aura ? tr.eye : "#fde047", false);
    drawGlowingEye(ctx, 10, -8, 4.8, 3.4, tr.aura ? tr.eye : "#fde047", false);

    // Boca escavada na madeira
    ctx.beginPath(); ctx.moveTo(-11, 8); ctx.lineTo(-4, 12); ctx.lineTo(4, 9); ctx.lineTo(11, 12);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. PIXIE / SPRITE / DRÍADE / NINFA / REDCAP
        (0 = Pixie alada luminosa; 1 = Dríade de cabelos de folhas e flores;
         2 = Redcap feérico sinistro de gorro carmesim)
     -------------------------------------------------------------------------- */
  ARCHETYPES.pixie_sprite_dryad = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const mode = tr.variant % 3;

    if (mode === 2) {
      // REDCAP — Fada cruel de gorro vermelho encharcado, barba cinzenta & sorriso feroz!
      drawShoulders(ctx, "#3f2e24", 36, 12);
      drawPointedEars(ctx, 17, -6, 36, -16, "#b89b88", "#6e5548");

      ctx.beginPath(); ctx.ellipse(0, -4, 18, 20, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 20, { skinLight: "#d9c2b2", skin: "#b89b88", skinDark: "#6e5548" });
      ctx.fill(); inkStroke(ctx, 2.2);

      // Barba selvagem cinzenta
      ctx.beginPath(); ctx.moveTo(-17, 4); ctx.quadraticCurveTo(0, 30, 17, 4); ctx.quadraticCurveTo(0, 12, -17, 4); ctx.closePath();
      ctx.fillStyle = "#78716c"; ctx.fill(); inkStroke(ctx, 1.7);

      // Gorro pontudo caído vermelho-sangue (marca registrada do Redcap!)
      ctx.beginPath();
      ctx.moveTo(-21, -14); ctx.bezierCurveTo(-24, -42, 4, -50, 26, -34);
      ctx.quadraticCurveTo(16, -24, 21, -14); ctx.quadraticCurveTo(0, -18, -21, -14); ctx.closePath();
      ctx.fillStyle = "#991b1b"; ctx.fill(); inkStroke(ctx, 2.2);

      drawGlowingEye(ctx, -8, -7, 4.4, 3.0, "#ef4444", false);
      drawGlowingEye(ctx, 8, -7, 4.4, 3.0, "#ef4444", false);
      ctx.beginPath(); ctx.moveTo(-10, 7); ctx.quadraticCurveTo(0, 15, 10, 7); ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0; ctx.stroke();
      drawFangs(ctx, 8, 5, 4.5, false);
      ctx.restore();
      return;
    }

    if (mode === 1) {
      // DRÍADE / NINFA — Espírito da floresta de cabelos de folhas verdes e coroa de flores!
      const leafMain = "#15803d";
      const leafHi = "#4ade80";

      // Cabeleira exuberante de folhagens emoldurando os ombros
      ctx.fillStyle = leafMain;
      [[-24, -18, 12], [-14, -30, 13], [0, -34, 14], [14, -30, 13], [24, -18, 12], [-26, 2, 11], [26, 2, 11], [-22, 20, 11], [22, 20, 11]].forEach(([lx, ly, lr], idx) => {
        ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? leafMain : leafHi; ctx.fill(); inkStroke(ctx, 1.6);
      });

      drawShoulders(ctx, "#2f6b3e", 34, 14);
      drawPointedEars(ctx, 16, -8, 34, -20, "#c8e0b8", "#6e8f5e");

      ctx.beginPath(); ctx.ellipse(0, -6, 16.5, 20, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 20, { skinLight: "#e8f5de", skin: "#c8e0b8", skinDark: "#6e8f5e" });
      ctx.fill(); inkStroke(ctx, 2.0);

      // Flores silvestres coloridas nos cabelos
      [[-14, -24, "#f472b6"], [0, -28, "#facc15"], [14, -24, "#f472b6"]].forEach(([fx, fy, fcol]) => {
        ctx.beginPath(); ctx.arc(fx, fy, 4.8, 0, Math.PI * 2);
        ctx.fillStyle = fcol; ctx.fill(); inkStroke(ctx, 1.1);
        ctx.beginPath(); ctx.arc(fx, fy, 1.8, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();
      });

      drawGlowingEye(ctx, -6.8, -8, 4.2, 2.8, "#4ade80", false);
      drawGlowingEye(ctx, 6.8, -8, 4.2, 2.8, "#4ade80", false);
      ctx.strokeStyle = "#166534"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-5, 5); ctx.quadraticCurveTo(0, 8, 5, 5); ctx.stroke();
      ctx.restore();
      return;
    }

    // PIXIE / SPRITE — Asas iridescentes de borboleta + pó feérico brilhante!
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.globalAlpha = 0.72;
      // Asa superior
      ctx.beginPath();
      ctx.moveTo(dir * 10, -4);
      ctx.bezierCurveTo(dir * 32, -46, dir * 58, -36, dir * 50, -6);
      ctx.bezierCurveTo(dir * 42, 10, dir * 22, 8, dir * 10, 6);
      ctx.closePath();
      const wg = ctx.createLinearGradient(0, -38, dir * 50, 8);
      wg.addColorStop(0, "#f472b6"); wg.addColorStop(0.5, "#c084fc"); wg.addColorStop(1, "#67e8f9");
      ctx.fillStyle = wg; ctx.fill();
      ctx.globalAlpha = 1;
      inkStroke(ctx, 1.7);

      // Asa inferior
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.moveTo(dir * 10, 6); ctx.bezierCurveTo(dir * 40, 8, dir * 38, 32, dir * 16, 28);
      ctx.closePath();
      ctx.fillStyle = "#a7f3d0"; ctx.fill();
      ctx.globalAlpha = 1;
      inkStroke(ctx, 1.5);
      ctx.restore();
    });

    drawShoulders(ctx, "#db2777", 26, 14);
    drawPointedEars(ctx, 14, -8, 34, -22, "#f5d5c6", "#c99684");

    // Rosto delicado luminoso + cabelo brilhante
    ctx.beginPath(); ctx.ellipse(0, -8, 16, 19, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#f5d5c6"; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.beginPath();
    ctx.moveTo(-17, -12); ctx.quadraticCurveTo(-14, -32, 0, -32);
    ctx.quadraticCurveTo(14, -32, 17, -12); ctx.quadraticCurveTo(0, -22, -17, -12); ctx.closePath();
    ctx.fillStyle = "#f472b6"; ctx.fill(); inkStroke(ctx, 1.7);

    drawGlowingEye(ctx, -6.5, -8, 4.2, 3.4, "#a7f3d0", false);
    drawGlowingEye(ctx, 6.5, -8, 4.2, 3.4, "#a7f3d0", false);
    ctx.strokeStyle = "#9d174d"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-4.5, 4); ctx.quadraticCurveTo(0, 7.5, 4.5, 4); ctx.stroke();

    // Pó de fada brilhante no ar
    drawSparkle(ctx, -34, -32, 3.8, "#fef08a");
    drawSparkle(ctx, 36, -28, 3.4, "#fbcfe8");
    drawSparkle(ctx, 30, 26, 2.8, "#a7f3d0");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. ANJO / SOLAR / PLANETAR / DEVA / EMPYREAN
        (4 asas emplumadas, auréola solar flamejante, armadura ouro & olhos de luz)
     -------------------------------------------------------------------------- */
  ARCHETYPES.angel_solar_deva = function (ctx, tr) {
    // 2º par de asas mais altas (Serafim / Solar)
    ctx.save();
    ctx.translate(0, -14);
    drawBackWings(ctx, "#e2e8f0", true);
    ctx.restore();
    drawBackWings(ctx, "#f8fafc", true);

    ctx.save();
    ctx.translate(64, 70);

    const isPlanetar = tr.variant === 1 || tr.variant === 3;
    const gold = "#eab308";
    const skinMain = isPlanetar ? "#6ee7b7" : "#f5e3c6";
    const skinHi = isPlanetar ? "#d1fae5" : "#fffbeb";
    const skinLo = isPlanetar ? "#059669" : "#b89062";

    // Auréola solar radiante atrás da cabeça com raios dourados!
    ctx.save();
    ctx.shadowColor = "#facc15"; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(0, -14, 30, 0, Math.PI * 2);
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 30, -14 + Math.sin(a) * 30);
      ctx.lineTo(Math.cos(a) * (i % 2 === 0 ? 44 : 37), -14 + Math.sin(a) * (i % 2 === 0 ? 44 : 37));
      ctx.stroke();
    }
    ctx.restore();

    // Armadura celestial dourada e branca com gema radiante no peito
    drawCollarArmor(ctx, 12, "#f8fafc", gold);
    ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(8, 28); ctx.lineTo(0, 38); ctx.lineTo(-8, 28); ctx.closePath();
    ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 1.5);
    ctx.beginPath(); ctx.arc(0, 28, 3.2, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();

    // Rosto divino, simétrico e imponente
    ctx.beginPath();
    ctx.moveTo(0, -30); ctx.quadraticCurveTo(18, -28, 17, -6);
    ctx.lineTo(12, 13); ctx.quadraticCurveTo(0, 21, -12, 13);
    ctx.lineTo(-17, -6); ctx.quadraticCurveTo(-18, -28, 0, -30); ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 22, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.1);

    // Elmo / diadema alado celestial na testa
    ctx.beginPath();
    ctx.moveTo(-18, -16); ctx.lineTo(-24, -28); ctx.lineTo(-10, -22);
    ctx.lineTo(0, -32); ctx.lineTo(10, -22); ctx.lineTo(24, -28); ctx.lineTo(18, -16);
    ctx.quadraticCurveTo(0, -21, -18, -16); ctx.closePath();
    ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 1.8);

    // Olhos de pura luz branca-dourada sem pupila
    [-7, 7].forEach((ex) => {
      ctx.save();
      ctx.shadowColor = "#facc15"; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.ellipse(ex, -8, 4.4, 2.6, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.fill();
      ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 1.1; ctx.stroke();
      ctx.restore();
    });

    ctx.strokeStyle = skinLo; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-5.5, 6); ctx.lineTo(5.5, 6); ctx.stroke();
    drawSparkle(ctx, -30, -34, 4.0, "#fef08a");
    drawSparkle(ctx, 30, -34, 3.6, "#ffffff");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. ELEMENTAL DO FOGO / EFREETI / MAGMIN / AZER
         (CR >= 7 ou Coroado = Efreeti nobre de pele carvão, chifres & turbante;
          Caso contrário = Elemental do Fogo puro como vórtex vivo de labaredas!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.elem_fire_efreeti = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isEfreeti = tr.crNum >= 7 || tr.isCrowned || tr.variant % 2 === 1;

    if (isEfreeti) {
      // EFREETI / AZER — Gênio nobre do fogo: pele obsidiana-rubra, chifres, turbante & barba de brasa!
      drawCollarArmor(ctx, 10, "#7c2d12", "#eab308");
      drawHornsPair(ctx, { xBase: 14, yBase: -22, cx: 34, cy: -34, xTip: 30, yTip: -52, color: "#1c1917" });

      // Rosto largo majestoso de pele rubra-carvão
      rrPath(ctx, -20, -28, 40, 44, 12);
      ctx.fillStyle = drawHeadGrad(ctx, -20, -28, 20, 16, { skinLight: "#dc2626", skin: "#7f1d1d", skinDark: "#2b0909" });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Turbante de seda de fogo com rubi e pluma de chamas!
      ctx.beginPath();
      ctx.moveTo(-22, -16); ctx.bezierCurveTo(-26, -38, -8, -46, 0, -42);
      ctx.bezierCurveTo(8, -46, 26, -38, 22, -16); ctx.quadraticCurveTo(0, -21, -22, -16); ctx.closePath();
      ctx.fillStyle = "#b45309"; ctx.fill(); inkStroke(ctx, 2.0);
      ctx.beginPath(); ctx.arc(0, -29, 5.2, 0, Math.PI * 2); ctx.fillStyle = "#fef08a"; ctx.fill(); inkStroke(ctx, 1.3);

      // Barba flamejante ardendo sob o queixo
      ctx.beginPath();
      ctx.moveTo(-18, 4); ctx.lineTo(-16, 24); ctx.lineTo(-8, 34); ctx.lineTo(0, 42);
      ctx.lineTo(8, 34); ctx.lineTo(16, 24); ctx.lineTo(18, 4); ctx.quadraticCurveTo(0, 14, -18, 4); ctx.closePath();
      const bg = ctx.createLinearGradient(0, 4, 0, 42);
      bg.addColorStop(0, "#fef08a"); bg.addColorStop(0.5, "#f97316"); bg.addColorStop(1, "#b91c1c");
      ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 1.8);

      drawGlowingEye(ctx, -9, -8, 4.6, 2.8, "#fef08a", false);
      drawGlowingEye(ctx, 9, -8, 4.6, 2.8, "#fef08a", false);
      ctx.restore();
      return;
    }

    // ELEMENTAL DO FOGO PURO — Vórtex vivo de labaredas em 3 camadas incandescentes!
    ctx.save();
    ctx.shadowColor = "#ea580c"; ctx.shadowBlur = 14;

    // Camada externa vermelho-alaranjada
    ctx.beginPath();
    ctx.moveTo(-24, 46);
    ctx.bezierCurveTo(-48, 22, -44, -16, -26, -36);
    ctx.lineTo(-18, -20);
    ctx.bezierCurveTo(-20, -46, -2, -56, 4, -56);
    ctx.bezierCurveTo(10, -44, 18, -36, 24, -44);
    ctx.bezierCurveTo(44, -22, 48, 18, 24, 46);
    ctx.closePath();
    const fg1 = ctx.createLinearGradient(0, -54, 0, 46);
    fg1.addColorStop(0, "#f97316"); fg1.addColorStop(0.6, "#dc2626"); fg1.addColorStop(1, "#7f1d1d");
    ctx.fillStyle = fg1; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.shadowBlur = 0;

    // Camada intermediária laranja-dourada
    ctx.beginPath();
    ctx.moveTo(-16, 42);
    ctx.bezierCurveTo(-34, 18, -28, -14, -10, -34);
    ctx.quadraticCurveTo(0, -46, 12, -30);
    ctx.bezierCurveTo(30, -12, 34, 18, 16, 42);
    ctx.closePath();
    ctx.fillStyle = "#fb923c"; ctx.fill();

    // Núcleo branco-amarelo fervente
    ctx.beginPath(); ctx.ellipse(0, 2, 16, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#fef08a"; ctx.fill();
    ctx.restore();

    // Olhos incandescentes brancos e fenda bucal de chama
    drawGlowingEye(ctx, -10, -8, 5.4, 3.4, "#ffffff", false);
    drawGlowingEye(ctx, 10, -8, 5.4, 3.4, "#ffffff", false);
    ctx.beginPath(); ctx.moveTo(-12, 8); ctx.quadraticCurveTo(0, 18, 12, 8); ctx.quadraticCurveTo(0, 11, -12, 8); ctx.closePath();
    ctx.fillStyle = "#ffffff"; ctx.fill();

    // Brasas voando para fora
    drawSparkle(ctx, -34, -28, 3.4, "#fef08a");
    drawSparkle(ctx, 34, -24, 3.0, "#f97316");
    ctx.restore();
  };

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     11. ELEMENTAL DA ÁGUA / MARID / ESTRANHO DA ÁGUA
         (CR >= 7 ou Coroado = Marid nobre dos oceanos;
          Caso contrário = Elemental da Água como onda viva espumante!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.elem_water_marid = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isMarid = tr.crNum >= 7 || tr.isCrowned || tr.variant % 2 === 1;

    if (isMarid) {
      // MARID — Gênio majestoso dos mares com turbante de pérolas, barba fluida & coral!
      const skinMain = "#0284c7";
      const skinHi = "#7dd3fc";
      const skinLo = "#0c4a6e";
      const gold = "#eab308";

      drawCollarArmor(ctx, 10, "#0f4c5c", gold);

      // Orelhas em barbatana translúcida
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 16, -12); ctx.lineTo(dir * 34, -22);
        ctx.quadraticCurveTo(dir * 32, -4, dir * 28, 4); ctx.lineTo(dir * 16, 0); ctx.closePath();
        ctx.fillStyle = "#38bdf8"; ctx.fill(); inkStroke(ctx, 1.7);
      });

      // Rosto nobre azul-turquesa
      rrPath(ctx, -19, -28, 38, 44, 12);
      ctx.fillStyle = drawHeadGrad(ctx, -19, -28, 19, 16, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
      ctx.fill(); inkStroke(ctx, 2.2);

      // Turbante oceânico com pérola gigante e adorno de coral dourado
      ctx.beginPath();
      ctx.moveTo(-22, -16); ctx.bezierCurveTo(-26, -38, -8, -46, 0, -42);
      ctx.bezierCurveTo(8, -46, 26, -38, 22, -16); ctx.quadraticCurveTo(0, -21, -22, -16); ctx.closePath();
      ctx.fillStyle = "#155e75"; ctx.fill(); inkStroke(ctx, 2.1);
      ctx.strokeStyle = gold; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-18, -26); ctx.quadraticCurveTo(0, -34, 18, -26); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -29, 5.4, 0, Math.PI * 2);
      ctx.fillStyle = "#f8fafc"; ctx.fill(); inkStroke(ctx, 1.4);

      // Barba fluida de espuma e correntes marinhas
      ctx.beginPath();
      ctx.moveTo(-18, 4); ctx.quadraticCurveTo(-20, 26, -8, 36);
      ctx.lineTo(0, 44); ctx.lineTo(8, 36); ctx.quadraticCurveTo(20, 26, 18, 4);
      ctx.quadraticCurveTo(0, 14, -18, 4); ctx.closePath();
      const bg = ctx.createLinearGradient(0, 4, 0, 44);
      bg.addColorStop(0, "#e0f2fe"); bg.addColorStop(0.55, "#38bdf8"); bg.addColorStop(1, "#0369a1");
      ctx.fillStyle = bg; ctx.fill(); inkStroke(ctx, 1.8);

      drawGlowingEye(ctx, -8.5, -8, 4.4, 2.8, "#e0f2fe", false);
      drawGlowingEye(ctx, 8.5, -8, 4.4, 2.8, "#e0f2fe", false);
      drawSparkle(ctx, -28, -26, 3.4, "#e0f2fe");
      ctx.restore();
      return;
    }

    // ELEMENTAL DA ÁGUA PURO — Onda antropomórfica translúcida com cristas espumantes e bolhas!
    ctx.save();
    ctx.shadowColor = "#0284c7"; ctx.shadowBlur = 11;
    ctx.beginPath();
    ctx.moveTo(-36, 46);
    ctx.bezierCurveTo(-46, 14, -40, -24, -14, -38);
    ctx.quadraticCurveTo(4, -52, 26, -34);
    ctx.quadraticCurveTo(10, -32, 16, -20);
    ctx.bezierCurveTo(42, -16, 46, 16, 36, 46);
    ctx.closePath();
    const wg = ctx.createRadialGradient(-8, -12, 6, 0, 4, 46);
    wg.addColorStop(0, "#bae6fd"); wg.addColorStop(0.5, "#0284c7"); wg.addColorStop(1, "#082f49");
    ctx.fillStyle = wg; ctx.globalAlpha = 0.9; ctx.fill();
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    inkStroke(ctx, 2.1);

    // Cristas de espuma branca e correntes internas
    ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-26, -12); ctx.quadraticCurveTo(-12, -36, 18, -32);
    ctx.moveTo(-22, 18); ctx.quadraticCurveTo(0, 6, 24, 22);
    ctx.stroke();

    // Bolhas de ar suspensas dentro do corpo aquoso
    ctx.fillStyle = "rgba(224, 242, 254, 0.65)";
    [[-16, 8, 3.6], [18, 2, 4.2], [-6, 26, 3.0], [12, 30, 2.5], [22, -14, 2.8]].forEach(([bx, by, br]) => {
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
    });

    // Olhos de brilho aquático puro
    drawGlowingEye(ctx, -10.5, -6, 5.2, 3.2, "#ffffff", false);
    drawGlowingEye(ctx, 10.5, -6, 5.2, 3.2, "#ffffff", false);
    ctx.restore();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. ELEMENTAL DO AR / DJINN / CAÇADOR INVISÍVEL
         (CR >= 7 ou Coroado = Djinn nobre dos ventos;
          Caso contrário = Elemental do Ar como ciclone vivo com relâmpagos!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.elem_air_djinn = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isDjinn = tr.crNum >= 7 || tr.isCrowned || tr.variant % 2 === 1;

    if (isDjinn) {
      // DJINN — Gênio nobre dos céus: pele azul-celeste, turbante safira, cavanhaque & anéis de vento!
      const skinMain = "#6ea8d6";
      const skinHi = "#dbeafe";
      const skinLo = "#2b547e";
      const gold = "#eab308";

      // Anel de vento dourado girando atrás dos ombros
      ctx.strokeStyle = "rgba(224, 242, 254, 0.65)"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(0, 6, 44, 14, -0.2, 0, Math.PI * 2); ctx.stroke();

      drawCollarArmor(ctx, 12, "#1e3a8a", gold);

      // Orelhas pontudas discretas + rosto nobre e confiante
      drawPointedEars(ctx, 16, -8, 28, -16, skinMain, skinLo);
      ctx.beginPath(); ctx.ellipse(0, -6, 18, 21, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 21, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
      ctx.fill(); inkStroke(ctx, 2.1);

      // Turbante de seda celeste com safira e pluma branca
      ctx.beginPath();
      ctx.moveTo(-21, -15); ctx.bezierCurveTo(-25, -38, -8, -46, 0, -42);
      ctx.bezierCurveTo(8, -46, 25, -38, 21, -15); ctx.quadraticCurveTo(0, -20, -21, -15); ctx.closePath();
      ctx.fillStyle = "#1d4ed8"; ctx.fill(); inkStroke(ctx, 2.1);
      ctx.beginPath(); ctx.arc(0, -28, 5.0, 0, Math.PI * 2);
      ctx.fillStyle = "#fef08a"; ctx.fill(); inkStroke(ctx, 1.4);

      // Bigode curvado e cavanhaque estiloso de Djinn
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.moveTo(-12, 4); ctx.quadraticCurveTo(0, -1, 12, 4); ctx.quadraticCurveTo(0, 7, -12, 4); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-5, 11); ctx.lineTo(0, 22); ctx.lineTo(5, 11); ctx.closePath(); ctx.fill(); inkStroke(ctx, 1.2);

      drawGlowingEye(ctx, -7.8, -8, 4.2, 2.8, "#fef08a", false);
      drawGlowingEye(ctx, 7.8, -8, 4.2, 2.8, "#fef08a", false);
      drawSparkle(ctx, 30, -24, 3.6, "#fef08a");
      ctx.restore();
      return;
    }

    // ELEMENTAL DO AR PURO — Ciclone/vórtex translúcido em espirais de nuvem & relâmpagos!
    ctx.save();
    ctx.shadowColor = "#bae6fd"; ctx.shadowBlur = 12;

    // Funil de vento / nuvem tempestuosa
    ctx.beginPath();
    ctx.moveTo(-40, -22);
    ctx.bezierCurveTo(-44, -44, 44, -44, 40, -22);
    ctx.bezierCurveTo(36, 4, 18, 26, 4, 46);
    ctx.lineTo(-4, 46);
    ctx.bezierCurveTo(-18, 26, -36, 4, -40, -22);
    ctx.closePath();
    const ag = ctx.createLinearGradient(0, -42, 0, 46);
    ag.addColorStop(0, "rgba(241, 245, 249, 0.92)");
    ag.addColorStop(0.55, "rgba(148, 163, 184, 0.72)");
    ag.addColorStop(1, "rgba(56, 189, 248, 0.35)");
    ctx.fillStyle = ag; ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 1.8; ctx.stroke();

    // Espirais de vento cortante girando em torno do funil
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    [[-28, -22, 28, -16], [-24, -2, 26, 4], [-16, 16, 18, 22], [-9, 32, 10, 36]].forEach(([x0, y0, x1, y1]) => {
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(0, y0 + 10, x1, y1); ctx.stroke();
    });

    // Centelhas elétricas dentro da tempestade
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-24, -26); ctx.lineTo(-14, -18); ctx.lineTo(-20, -12); ctx.lineTo(-10, -4); ctx.stroke();

    // Olhos luminosos emergindo do olho do furacão
    drawGlowingEye(ctx, -11, -18, 5.2, 3.0, "#ffffff", false);
    drawGlowingEye(ctx, 11, -18, 5.2, 3.0, "#ffffff", false);
    ctx.restore();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. ELEMENTAL DA TERRA / DAO / XORN / GALEB DUHR
         (var=2 = Xorn radial de bocarra superior e 3 olhos;
          CR >= 7/Coroado = Dao nobre com gemas; Padrão = Monólito de Rocha!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.elem_earth_dao = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isXorn = tr.variant === 2 && tr.crNum < 10;
    const isDao = !isXorn && (tr.crNum >= 7 || tr.isCrowned || tr.variant === 1);

    if (isXorn) {
      // XORN — Elemental devorador de gemas: corpo pétreo redondo, bocarra no topo & 3 olhos!
      const rockMain = "#786c5e";
      const rockHi = "#b5a694";
      const rockLo = "#3b342c";

      // Corpo pétreo maciço em barril com fendas
      ctx.beginPath();
      ctx.ellipse(0, 8, 34, 34, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, 8, 36, { skinLight: rockHi, skin: rockMain, skinDark: rockLo });
      ctx.fill(); inkStroke(ctx, 2.4);

      // Bocarra gigante no TOPO da cabeça com dentes de pedra mastigando uma gema!
      ctx.beginPath(); ctx.ellipse(0, -22, 24, 10, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#2b1612"; ctx.fill(); inkStroke(ctx, 2.2);
      ctx.fillStyle = "#dfd5c0";
      [-16, -8, 0, 8, 16].forEach((tx) => {
        ctx.beginPath(); ctx.moveTo(tx - 3, -27); ctx.lineTo(tx, -17); ctx.lineTo(tx + 3, -27); ctx.closePath(); ctx.fill();
      });
      // Gema azul cintilante na boca do Xorn
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(6, -24); ctx.lineTo(0, -18); ctx.lineTo(-6, -24); ctx.closePath();
      ctx.fillStyle = "#38bdf8"; ctx.fill(); inkStroke(ctx, 1.3);

      // 3 Olhos pétreos grandes simétricos ao redor do corpo!
      drawGlowingEye(ctx, -20, 4, 5.2, 4.6, "#fde047", false);
      drawGlowingEye(ctx, 0, 10, 5.8, 5.0, "#fde047", false);
      drawGlowingEye(ctx, 20, 4, 5.2, 4.6, "#fde047", false);
      ctx.restore();
      return;
    }

    if (isDao) {
      // DAO — Gênio nobre da terra: pele de bronze-granito facetada, esmeraldas & barba de cristais!
      drawCollarArmor(ctx, 10, "#44403c", "#eab308");
      // Cristais de esmeralda nos ombros
      [[-30, 16], [30, 16]].forEach(([gx, gy]) => {
        ctx.beginPath(); ctx.moveTo(gx, gy - 12); ctx.lineTo(gx + 6, gy); ctx.lineTo(gx, gy + 8); ctx.lineTo(gx - 6, gy); ctx.closePath();
        ctx.fillStyle = "#10b981"; ctx.fill(); inkStroke(ctx, 1.5);
      });

      rrPath(ctx, -20, -28, 40, 44, 10);
      ctx.fillStyle = drawHeadGrad(ctx, -20, -28, 20, 16, { skinLight: "#c49a6c", skin: "#8c6239", skinDark: "#452e18" });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Turbante dourado-obsidiana com esmeralda central
      ctx.beginPath();
      ctx.moveTo(-22, -16); ctx.bezierCurveTo(-26, -38, -8, -46, 0, -42);
      ctx.bezierCurveTo(8, -46, 26, -38, 22, -16); ctx.quadraticCurveTo(0, -21, -22, -16); ctx.closePath();
      ctx.fillStyle = "#292524"; ctx.fill(); inkStroke(ctx, 2.1);
      ctx.beginPath(); ctx.moveTo(0, -35); ctx.lineTo(6, -28); ctx.lineTo(0, -21); ctx.lineTo(-6, -28); ctx.closePath();
      ctx.fillStyle = "#10b981"; ctx.fill(); inkStroke(ctx, 1.3);

      // Barba angulosa de pedra e cristais
      ctx.beginPath();
      ctx.moveTo(-18, 4); ctx.lineTo(-14, 28); ctx.lineTo(0, 38); ctx.lineTo(14, 28); ctx.lineTo(18, 4);
      ctx.quadraticCurveTo(0, 14, -18, 4); ctx.closePath();
      ctx.fillStyle = "#3f3834"; ctx.fill(); inkStroke(ctx, 1.9);

      drawGlowingEye(ctx, -9, -8, 4.4, 2.8, "#34d399", false);
      drawGlowingEye(ctx, 9, -8, 4.4, 2.8, "#34d399", false);
      ctx.restore();
      return;
    }

    // ELEMENTAL DA TERRA PURO — Colosso de blocos de granito e veios de quartzo/âmbar!
    const rockMain = "#6b6359";
    const rockHi = "#a89f91";
    const rockLo = "#36312b";
    const veinCol = tr.aura ? tr.aura.hi : "#f59e0b";

    // Ombros de rochedos brutos irregulares
    ctx.beginPath();
    ctx.moveTo(-46, 46); ctx.lineTo(-42, 6); ctx.lineTo(-26, -4);
    ctx.lineTo(26, -4); ctx.lineTo(42, 6); ctx.lineTo(46, 46); ctx.closePath();
    ctx.fillStyle = rockLo; ctx.fill(); inkStroke(ctx, 2.4);

    // Cabeça monolítica poligonal de rocha lascada
    ctx.beginPath();
    ctx.moveTo(-12, -38); ctx.lineTo(14, -36); ctx.lineTo(28, -14);
    ctx.lineTo(24, 14); ctx.lineTo(10, 26); ctx.lineTo(-12, 26);
    ctx.lineTo(-26, 12); ctx.lineTo(-26, -16); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -26, -38, 28, 26, { skinLight: rockHi, skin: rockMain, skinDark: rockLo });
    ctx.fill(); inkStroke(ctx, 2.5);

    // Facetas de pedra + rachaduras brilhando em âmbar telúrico
    ctx.strokeStyle = veinCol; ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-16, -24); ctx.lineTo(-6, -14); ctx.lineTo(-14, 4);
    ctx.moveTo(16, -22); ctx.lineTo(8, -12); ctx.lineTo(14, 8);
    ctx.stroke();

    // Pedregulhos orbitando em levitação ao redor da cabeça
    [[-36, -24, 5.5], [36, -18, 5.0], [-30, -38, 3.8]].forEach(([rx, ry, rr]) => {
      ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.fillStyle = rockHi; ctx.fill(); inkStroke(ctx, 1.5);
    });

    // Fendas oculares brilhantes no granito
    drawGlowingEye(ctx, -11, -8, 5.0, 3.0, veinCol, false);
    drawGlowingEye(ctx, 11, -8, 5.0, 3.0, veinCol, false);
    ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-12, 12); ctx.lineTo(-4, 15); ctx.lineTo(4, 11); ctx.lineTo(12, 14); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. MEPHIT / FOGO-FÁTUO (WILL-O'-WISP)
         (Espectral ou Ímpar = Fogo-Fátuo luminoso com crânio sutil no núcleo;
          Par = Mephit pequeno elemental alado travesso adaptado ao elemento!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.mephit_wisp = function (ctx, tr) {
    const isWisp = tr.isSpectral || tr.variant % 2 === 1;

    if (!isWisp) {
      drawBackWings(ctx, tr.skinDark, false);
    }
    ctx.save();
    ctx.translate(64, 68);

    if (isWisp) {
      // FOGO-FÁTUO (WILL-O'-WISP) — Orbe de plasma etéreo flutuante com crânio sutil no interior!
      const coreMain = tr.aura ? tr.aura.main : "#38bdf8";
      const coreHi = tr.aura ? tr.aura.hi : "#e0f2fe";

      // Cauda de chamas etéreas ondulando para cima
      ctx.save();
      ctx.shadowColor = coreMain; ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.moveTo(-24, 6);
      ctx.bezierCurveTo(-32, -16, -12, -34, 4, -52);
      ctx.bezierCurveTo(6, -34, 24, -28, 22, -12);
      ctx.bezierCurveTo(32, 4, 20, 28, 0, 30);
      ctx.bezierCurveTo(-20, 28, -28, 18, -24, 6);
      ctx.closePath();
      const wg = ctx.createRadialGradient(0, 4, 4, 0, -4, 40);
      wg.addColorStop(0, "#ffffff"); wg.addColorStop(0.45, coreHi); wg.addColorStop(0.8, coreMain); wg.addColorStop(1, "rgba(2,132,199,0)");
      ctx.fillStyle = wg; ctx.fill();

      // Núcleo esférico brilhante
      ctx.beginPath(); ctx.arc(0, 4, 19, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.globalAlpha = 0.85; ctx.fill();
      ctx.restore();

      // Crânio fantasmagórico sutil visível dentro da esfera de luz!
      ctx.fillStyle = "rgba(8, 47, 73, 0.45)";
      ctx.beginPath(); ctx.ellipse(-6, 1, 3.6, 4.4, 0, 0, Math.PI * 2); ctx.ellipse(6, 1, 3.6, 4.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(2, 10); ctx.lineTo(-2, 10); ctx.closePath(); ctx.fill();

      // Centelhas orbitando o Fogo-Fátuo
      drawSparkle(ctx, -30, -14, 3.6, coreHi);
      drawSparkle(ctx, 28, -22, 3.2, "#ffffff");
      drawSparkle(ctx, 24, 24, 2.8, coreMain);
      ctx.restore();
      return;
    }

    // MEPHIT — Pequeno elemental alado de orelhas pontudas, nariz longo e sorriso travesso!
    const skinMain = tr.aura ? tr.aura.main : "#64748b";
    const skinHi = shadeHex(skinMain, 0.36);
    const skinLo = shadeHex(skinMain, -0.40);

    drawShoulders(ctx, skinLo, 26, 14);
    drawHornsPair(ctx, { xBase: 8, yBase: -22, cx: 18, cy: -36, xTip: 16, yTip: -44, color: skinLo });
    drawPointedEars(ctx, 15, -8, 36, -20, skinMain, skinLo);

    ctx.beginPath();
    ctx.moveTo(0, -26); ctx.quadraticCurveTo(18, -22, 18, -2);
    ctx.lineTo(10, 18); ctx.lineTo(0, 24); ctx.lineTo(-10, 18);
    ctx.lineTo(-18, -2); ctx.quadraticCurveTo(-18, -22, 0, -26); ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -2, 22, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.1);

    drawGlowingEye(ctx, -8, -6, 4.4, 3.2, tr.aura ? tr.aura.hi : "#fef08a", true);
    drawGlowingEye(ctx, 8, -6, 4.4, 3.2, tr.aura ? tr.aura.hi : "#fef08a", true);
    ctx.beginPath(); ctx.moveTo(-10, 10); ctx.quadraticCurveTo(0, 19, 10, 10); ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.0; ctx.stroke();
    drawFangs(ctx, 11, 5, 4.5, false);
    drawSparkle(ctx, -26, -24, 3.2, tr.aura ? tr.aura.hi : "#e2e8f0");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. GOLEM DE PEDRA / GOLEM DE BARRO / GOLEM DE CRISTAL
         (0 = Pedra esculpida clássica; 1 = Barro com selo rúnico na testa;
          2 = Cristal prismático facetado!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.golem_stone_clay = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const mode = tr.variant % 3;

    if (mode === 2) {
      // GOLEM DE CRISTAL — Corpo e cabeça formados por prismas facetados translúcidos!
      const crysMain = tr.aura ? tr.aura.main : "#0ea5e9";
      const crysHi = tr.aura ? tr.aura.hi : "#e0f2fe";
      const crysLo = shadeHex(crysMain, -0.45);

      // Cristais pontudos brotando dos ombros
      [[-32, 34, -44, -6, -18, 12], [32, 34, 44, -6, 18, 12]].forEach(([x0, y0, xT, yT, x1, y1]) => {
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xT, yT); ctx.lineTo(x1, y1); ctx.closePath();
        ctx.fillStyle = crysLo; ctx.fill(); inkStroke(ctx, 2.0);
      });
      drawShoulders(ctx, crysLo, 38, 10);

      // Cabeça em prisma hexagonal lapidado
      ctx.beginPath();
      ctx.moveTo(0, -40); ctx.lineTo(22, -20); ctx.lineTo(20, 10);
      ctx.lineTo(0, 26); ctx.lineTo(-20, 10); ctx.lineTo(-22, -20); ctx.closePath();
      const cg = ctx.createLinearGradient(-22, -40, 22, 26);
      cg.addColorStop(0, crysHi); cg.addColorStop(0.5, crysMain); cg.addColorStop(1, crysLo);
      ctx.fillStyle = cg; ctx.fill(); inkStroke(ctx, 2.2);

      // Linhas de lapidação das facetas
      ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -40); ctx.lineTo(0, 26);
      ctx.moveTo(-22, -20); ctx.lineTo(0, -10); ctx.lineTo(22, -20);
      ctx.moveTo(-20, 10); ctx.lineTo(0, 2); ctx.lineTo(20, 10);
      ctx.stroke();

      drawGlowingEye(ctx, -9, -8, 4.4, 2.8, "#ffffff", false);
      drawGlowingEye(ctx, 9, -8, 4.4, 2.8, "#ffffff", false);
      drawSparkle(ctx, -18, -32, 3.8, "#ffffff");
      ctx.restore();
      return;
    }

    if (mode === 1) {
      // GOLEM DE BARRO / ARGILA — Silhueta moldada bruta com pergaminho/selo rúnico na testa!
      const clayMain = "#9c6340";
      const clayHi = "#c88d66";
      const clayLo = "#52301b";

      drawShoulders(ctx, clayLo, 44, 6);
      rrPath(ctx, -22, -34, 44, 54, 14);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 28, { skinLight: clayHi, skin: clayMain, skinDark: clayLo });
      ctx.fill(); inkStroke(ctx, 2.4);

      // Rachaduras secas no barro
      ctx.strokeStyle = clayLo; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-18, -12); ctx.lineTo(-12, -2); ctx.lineTo(-16, 8);
      ctx.moveTo(16, 4); ctx.lineTo(10, 12);
      ctx.stroke();

      // Selo rúnico sagrado (`shem`) incrustado no meio da testa!
      rrPath(ctx, -8, -28, 16, 12, 2);
      ctx.fillStyle = "#f4ebd7"; ctx.fill(); inkStroke(ctx, 1.5);
      ctx.strokeStyle = "#b91c1c"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-4, -22); ctx.lineTo(4, -22); ctx.moveTo(0, -26); ctx.lineTo(0, -18); ctx.stroke();

      drawGlowingEye(ctx, -10, -6, 4.4, 3.0, "#fef08a", false);
      drawGlowingEye(ctx, 10, -6, 4.4, 3.0, "#fef08a", false);
      ctx.strokeStyle = "#2b160c"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(-10, 10); ctx.lineTo(10, 10); ctx.stroke();
      ctx.restore();
      return;
    }

    // GOLEM DE PEDRA — Estátua monumental cinzelada em mármore/granito com runas arcanas!
    const stMain = "#8c929c";
    const stHi = "#cbd5e1";
    const stLo = "#475569";

    drawCollarArmor(ctx, 8, stLo, "#cbd5e1");

    // Cabeça esculpida em estilo clássico monumental com barba de pedra retangular
    ctx.beginPath();
    ctx.moveTo(-18, -36); ctx.lineTo(18, -36); ctx.lineTo(22, -16);
    ctx.lineTo(20, 16); ctx.lineTo(12, 28); ctx.lineTo(-12, 28);
    ctx.lineTo(-20, 16); ctx.lineTo(-22, -16); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -22, -36, 22, 28, { skinLight: stHi, skin: stMain, skinDark: stLo });
    ctx.fill(); inkStroke(ctx, 2.4);

    // Runa arcana brilhando na testa + rachadura diagonal na pedra
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(6, -22); ctx.lineTo(0, -16); ctx.lineTo(-6, -22); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(14, -34); ctx.lineTo(9, -20); ctx.lineTo(13, -12); ctx.stroke();

    // Sobrancelha esculpida severa + olhos arcanos azuis
    ctx.fillStyle = stLo;
    ctx.fillRect(-17, -14, 34, 4.5);
    drawGlowingEye(ctx, -9.5, -7, 4.4, 2.8, "#38bdf8", false);
    drawGlowingEye(ctx, 9.5, -7, 4.4, 2.8, "#38bdf8", false);
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-9, 12); ctx.lineTo(9, 12); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. GOLEM DE FERRO / GOLEM DE CARNE / GUARDIÃO DE ESCUDO
         (0 = Golem de Ferro com fornalha acesa; 1 = Golem de Carne costurado;
          2 = Guardião de Escudo com núcleo arcano no peito)
     -------------------------------------------------------------------------- */
  ARCHETYPES.golem_iron_flesh = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const mode = tr.variant % 3;

    if (mode === 1) {
      // GOLEM DE CARNE — Colosso costurado de retalhos com eletrodos de cobre e faíscas!
      const fleshMain = "#8c9c88";
      const fleshHi = "#b8c8b4";
      const fleshLo = "#4d594a";

      drawShoulders(ctx, "#3f3834", 44, 8);

      // Eletrodos metálicos de cobre saindo das têmporas com arcos elétricos!
      [-1, 1].forEach((dir) => {
        rrPath(ctx, dir === -1 ? -32 : 20, -6, 12, 8, 2);
        ctx.fillStyle = "#b87333"; ctx.fill(); inkStroke(ctx, 1.8);
        ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(dir * 32, -2); ctx.lineTo(dir * 40, -10); ctx.lineTo(dir * 36, -18); ctx.stroke();
      });

      // Cabeça larga e achatada no topo
      rrPath(ctx, -20, -34, 40, 52, 7);
      ctx.fillStyle = drawHeadGrad(ctx, -20, -34, 20, 18, { skinLight: fleshHi, skin: fleshMain, skinDark: fleshLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Costuras cirúrgicas grossas atravessando a testa e bochecha!
      ctx.strokeStyle = "#261c18"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-18, -20); ctx.lineTo(18, -16); ctx.stroke();
      [-12, -6, 0, 6, 12].forEach((sx) => {
        ctx.beginPath(); ctx.moveTo(sx, -23); ctx.lineTo(sx, -14); ctx.stroke();
      });

      // Olhos fundos pálidos/amarelos + boca tensa
      drawGlowingEye(ctx, -9.5, -7, 4.2, 2.8, "#fde047", false);
      drawGlowingEye(ctx, 9.5, -7, 4.2, 2.8, "#fde047", false);
      ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-10, 9); ctx.lineTo(10, 9); ctx.stroke();
      ctx.restore();
      return;
    }

    if (mode === 2) {
      // GUARDIÃO DE ESCUDO (SHIELD GUARDIAN) — Blindagem de bronze-aço + núcleo rúnico no peito!
      drawCollarArmor(ctx, 8, "#475569", "#d4a443");
      // Grande núcleo arcano circular brilhando no peito (ligado ao amuleto do mestre!)
      ctx.save();
      ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(0, 30, 11, 0, Math.PI * 2);
      ctx.fillStyle = "#0ea5e9"; ctx.fill(); inkStroke(ctx, 2.0);
      ctx.beginPath(); ctx.arc(0, 30, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#e0f2fe"; ctx.fill();
      ctx.restore();

      // Cabeça blindada abobadada com visor azul-celeste contínuo
      ctx.beginPath();
      ctx.arc(0, -10, 22, Math.PI, 0); ctx.lineTo(22, 10); ctx.lineTo(12, 20); ctx.lineTo(-12, 20); ctx.lineTo(-22, 10); ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -22, -32, 22, 20, { skinLight: "#cbd5e1", skin: "#7c8a99", skinDark: "#334155" });
      ctx.fill(); inkStroke(ctx, 2.3);

      rrPath(ctx, -16, -12, 32, 8, 3);
      ctx.fillStyle = "#082f49"; ctx.fill(); inkStroke(ctx, 1.5);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(-13, -10, 26, 4);
      ctx.restore();
      return;
    }

    // GOLEM DE FERRO — Colosso de aço negro rebitado com fornalha em brasa por dentro!
    const ironHi = "#64748b";
    const ironMain = "#334155";
    const ironLo = "#111827";

    // Ombreiras gigantes rebitadas com chaminés de vapor atrás
    [-26, 26].forEach((cx) => {
      rrPath(ctx, cx - 5, -24, 10, 30, 2);
      ctx.fillStyle = ironLo; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.fillStyle = "rgba(226, 232, 240, 0.35)";
      ctx.beginPath(); ctx.arc(cx, -32, 7, 0, Math.PI * 2); ctx.fill();
    });
    drawCollarArmor(ctx, 6, ironMain, "#f97316");

    // Cabeça pesada forjada em ferro fundido
    ctx.beginPath();
    ctx.moveTo(-18, -34); ctx.lineTo(18, -34); ctx.lineTo(24, -14);
    ctx.lineTo(22, 16); ctx.lineTo(12, 26); ctx.lineTo(-12, 26);
    ctx.lineTo(-22, 16); ctx.lineTo(-24, -14); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -24, -34, 24, 26, { skinLight: ironHi, skin: ironMain, skinDark: ironLo });
    ctx.fill(); inkStroke(ctx, 2.5);

    // Rebites de aço nas bordas
    [[-16, -26], [16, -26], [-18, 12], [18, 12]].forEach(([rx, ry]) => {
      ctx.beginPath(); ctx.arc(rx, ry, 2.2, 0, Math.PI * 2); ctx.fillStyle = "#94a3b8"; ctx.fill();
    });

    // Fenda ocular + grade de fornalha ardendo em brasa alaranjada na boca!
    ctx.save();
    ctx.shadowColor = "#f97316"; ctx.shadowBlur = 9;
    ctx.fillStyle = "#0f172a"; ctx.fillRect(-16, -13, 32, 8);
    ctx.fillStyle = "#fef08a"; ctx.fillRect(-12, -11, 8, 4); ctx.fillRect(4, -11, 8, 4);

    rrPath(ctx, -13, 6, 26, 11, 2);
    ctx.fillStyle = "#ea580c"; ctx.fill(); inkStroke(ctx, 1.6);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#111827"; ctx.lineWidth = 2.2;
    [-6, 0, 6].forEach((gx) => { ctx.beginPath(); ctx.moveTo(gx, 6); ctx.lineTo(gx, 17); ctx.stroke(); });
    ctx.restore();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. ARMADURA ANIMADA / HORROR DE ELMO / ESPADA VOADORA
         (Sem armadura & Ímpar = Espada Voadora em aura telecinética;
          Caso contrário = Armadura Animada / Horror de Elmo oca e flutuante!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.animated_armor_sword = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const magicCol = tr.aura ? tr.aura.main : "#38bdf8";
    const magicHi = tr.aura ? tr.aura.hi : "#bae6fd";
    const isSword = !tr.isArmored && tr.variant % 2 === 1;

    if (isSword) {
      // ESPADA VOADORA — Lâmina longa polida flutuando em anéis rúnicos telecinéticos!
      ctx.save();
      ctx.strokeStyle = magicCol; ctx.lineWidth = 1.8; ctx.globalAlpha = 0.65;
      ctx.beginPath(); ctx.ellipse(0, 6, 36, 12, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -10, 28, 9, 0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.rotate(-0.42);
      // Lâmina de aço com brilho mágico
      ctx.beginPath();
      ctx.moveTo(0, -52); ctx.lineTo(8, -36); ctx.lineTo(6.5, 16);
      ctx.lineTo(-6.5, 16); ctx.lineTo(-8, -36); ctx.closePath();
      const lg = ctx.createLinearGradient(-8, 0, 8, 0);
      lg.addColorStop(0, "#f8fafc"); lg.addColorStop(0.5, "#94a3b8"); lg.addColorStop(1, "#475569");
      ctx.fillStyle = lg; ctx.fill(); inkStroke(ctx, 2.2);

      // Runa brilhante no gume central
      ctx.strokeStyle = magicHi; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 12); ctx.stroke();

      // Guarda em cruz dourada + empunhadura + pomo
      rrPath(ctx, -20, 14, 40, 7, 3);
      ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 2.0);
      rrPath(ctx, -4, 21, 8, 18, 2);
      ctx.fillStyle = "#5c341d"; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.beginPath(); ctx.arc(0, 42, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.restore();

      drawSparkle(ctx, -26, -24, 3.8, magicHi);
      drawSparkle(ctx, 28, 16, 3.2, "#fef08a");
      ctx.restore();
      return;
    }

    // ARMADURA ANIMADA / HORROR DE ELMO — Elmo flutuando sobre o gorjal com energia no vão!
    const steelHi = "#e2e8f0";
    const steelMain = "#64748b";
    const steelLo = "#1e293b";

    // Energia arcana sustentando a armadura vazia no vão do pescoço!
    ctx.save();
    ctx.shadowColor = magicCol; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.ellipse(0, 14, 16, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = magicCol; ctx.fill();
    ctx.restore();

    // Ombreiras e peitoral góticos vazios
    drawCollarArmor(ctx, 16, steelMain, "#d4a443");

    // Elmo gótico flutuando alguns pixels ACIMA do colarinho (marca da Armadura Animada!)
    ctx.beginPath();
    ctx.moveTo(0, -40);
    ctx.quadraticCurveTo(22, -36, 22, -12);
    ctx.lineTo(17, 10);
    ctx.lineTo(0, 18);
    ctx.lineTo(-17, 10);
    ctx.lineTo(-22, -12);
    ctx.quadraticCurveTo(-22, -36, 0, -40);
    ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -22, -40, 22, 18, { skinLight: steelHi, skin: steelMain, skinDark: steelLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Aletas laterais pontudas de Horror de Elmo
    [-1, 1].forEach((dir) => {
      ctx.beginPath(); ctx.moveTo(dir * 20, -24); ctx.lineTo(dir * 34, -38); ctx.lineTo(dir * 22, -10); ctx.closePath();
      ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 1.8);
    });

    // Viseira em V escura ardendo com luz de constructo!
    ctx.beginPath();
    ctx.moveTo(-16, -14); ctx.lineTo(0, -10); ctx.lineTo(16, -14);
    ctx.lineTo(13, -6); ctx.lineTo(0, -2); ctx.lineTo(-13, -6); ctx.closePath();
    ctx.fillStyle = "#090d16"; ctx.fill(); inkStroke(ctx, 1.6);

    drawGlowingEye(ctx, -7.5, -9, 3.8, 2.0, magicHi, false);
    drawGlowingEye(ctx, 7.5, -9, 3.8, 2.0, magicHi, false);
    drawSparkle(ctx, -26, 4, 3.2, magicHi);
    drawSparkle(ctx, 26, 4, 3.2, magicHi);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. MODRON / MARUT / AUTÔMATO RELOJOEIRO
         (CR >= 10 = Marut Inevitável de bronze & astrolábio;
          CR < 10 = Modron cúbico/esférico de Mecanus com engrenagens e lente!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.modron_marut = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const isMarut = tr.crNum >= 10 || tr.isLegendary;
    const brassHi = "#fef08a";
    const brassMain = "#d4a443";
    const brassLo = "#785315";

    if (isMarut) {
      // MARUT / INEVITÁVEL — Juiz cósmico de Mecanus com anéis astrolábios & máscara dourada!
      ctx.save();
      ctx.strokeStyle = brassMain; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, -8, 42, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.arc(0, -8, 48, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      drawCollarArmor(ctx, 12, "#1e1b24", brassMain);

      // Rosto-máscara simétrico perfeito de bronze e obsidiana
      ctx.beginPath();
      ctx.moveTo(0, -36); ctx.lineTo(20, -24); ctx.lineTo(20, 6);
      ctx.lineTo(10, 24); ctx.lineTo(-10, 24); ctx.lineTo(-20, 6); ctx.lineTo(-20, -24); ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -20, -36, 20, 24, { skinLight: brassHi, skin: brassMain, skinDark: brassLo });
      ctx.fill(); inkStroke(ctx, 2.3);

      // Linha vertical de simetria absoluta + olhos de pura justiça
      ctx.strokeStyle = "#1e1b24"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(0, 24); ctx.stroke();
      drawGlowingEye(ctx, -9, -8, 4.4, 2.4, "#e0f2fe", false);
      drawGlowingEye(ctx, 9, -8, 4.4, 2.4, "#e0f2fe", false);
      ctx.restore();
      return;
    }

    // MODRON / AUTÔMATO RELOJOEIRO — Corpo cúbico de latão, engrenagens, asas & olho único!
    // Engrenagem girando atrás do chassi
    ctx.save();
    ctx.translate(28, -24);
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const r = i % 2 === 0 ? 18 : 13;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = brassLo; ctx.fill(); inkStroke(ctx, 1.6);
    ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fillStyle = "#1c1917"; ctx.fill();
    ctx.restore();

    // Pequenas asas mecânicas de latão nas laterais
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 26, -6); ctx.lineTo(dir * 48, -24);
      ctx.lineTo(dir * 46, 2); ctx.lineTo(dir * 26, 8); ctx.closePath();
      ctx.fillStyle = "#94a3b8"; ctx.fill(); inkStroke(ctx, 1.9);
    });

    // Corpo cúbico / poligonal simétrico de Modron (Quadrone / Monodrone)
    rrPath(ctx, -28, -28, 56, 56, 8);
    ctx.fillStyle = drawHeadGrad(ctx, -28, -28, 28, 28, { skinLight: brassHi, skin: brassMain, skinDark: brassLo });
    ctx.fill(); inkStroke(ctx, 2.4);

    // Rebites nos 4 cantos do cubo
    [[-21, -21], [21, -21], [-21, 21], [21, 21]].forEach(([rx, ry]) => {
      ctx.beginPath(); ctx.arc(rx, ry, 2.4, 0, Math.PI * 2); ctx.fillStyle = "#451a03"; ctx.fill();
    });

    // Lente ocular mecânica única central gigante!
    ctx.beginPath(); ctx.arc(0, -6, 14, 0, Math.PI * 2);
    ctx.fillStyle = "#475569"; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.beginPath(); ctx.arc(0, -6, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#e0f2fe"; ctx.fill(); inkStroke(ctx, 1.4);
    ctx.beginPath(); ctx.arc(0, -6, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = "#0284c7"; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -6, 2.2, 0, Math.PI * 2); ctx.fillStyle = "#0f172a"; ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(-3.5, -9.5, 2.2, 0, Math.PI * 2); ctx.fill();

    // Boca-grade mecânica retangular na parte inferior
    rrPath(ctx, -14, 13, 28, 8, 2);
    ctx.fillStyle = "#1e293b"; ctx.fill(); inkStroke(ctx, 1.6);
    ctx.strokeStyle = brassMain; ctx.lineWidth = 1.6;
    [-7, 0, 7].forEach((gx) => { ctx.beginPath(); ctx.moveTo(gx, 13); ctx.lineTo(gx, 21); ctx.stroke(); });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. GÁRGULA / ESTÁTUA VIVA
         (Asas de pedra rachadas, chifres góticos, musgo & olhos despertando!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.gargoyle_statue = function (ctx, tr) {
    drawBackWings(ctx, "#52525b", false);
    ctx.save();
    ctx.translate(64, 70);

    const stMain = "#71717a";
    const stHi = "#a1a1aa";
    const stLo = "#3f3f46";

    // Ombros pétreos angulosos agachados em cornija de catedral
    drawShoulders(ctx, stLo, 40, 8);

    // Chifres góticos de pedra curvando para trás e para cima
    drawHornsPair(ctx, { xBase: 11, yBase: -22, cx: 30, cy: -34, xTip: 34, yTip: -52, color: stLo });

    // Orelhas pontudas esculpidas em granito
    drawPointedEars(ctx, 16, -10, 34, -22, stMain, stLo);

    // Rosto carrancudo de gárgula gótica com mandíbula feroz
    ctx.beginPath();
    ctx.moveTo(0, -32); ctx.lineTo(20, -18); ctx.lineTo(20, 6);
    ctx.lineTo(13, 24); ctx.lineTo(0, 28); ctx.lineTo(-13, 24);
    ctx.lineTo(-20, 6); ctx.lineTo(-20, -18); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -20, -32, 20, 28, { skinLight: stHi, skin: stMain, skinDark: stLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Rachaduras de erosão + pequeno tufo de musgo na têmpora
    ctx.strokeStyle = "#18181b"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-12, -26); ctx.lineTo(-7, -16); ctx.lineTo(-10, -8); ctx.stroke();
    ctx.fillStyle = "#3f6212";
    ctx.beginPath(); ctx.arc(15, -20, 4.2, 0, Math.PI * 2); ctx.arc(19, -17, 3.0, 0, Math.PI * 2); ctx.fill();

    // Sobrancelhas de pedra pesadas + olhos despertando em brasa rubra/âmbar
    ctx.strokeStyle = "#18181b"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-16, -13); ctx.lineTo(-4, -8); ctx.moveTo(16, -13); ctx.lineTo(4, -8); ctx.stroke();
    drawGlowingEye(ctx, -9.5, -6, 4.4, 2.8, tr.aura ? tr.eye : "#f59e0b", true);
    drawGlowingEye(ctx, 9.5, -6, 4.4, 2.8, tr.aura ? tr.eye : "#f59e0b", true);

    // Boca rosnando em pedra com presas esculpidas
    ctx.beginPath(); ctx.moveTo(-12, 13); ctx.quadraticCurveTo(0, 10, 12, 13);
    ctx.quadraticCurveTo(8, 22, 0, 22); ctx.quadraticCurveTo(-8, 22, -12, 13); ctx.closePath();
    ctx.fillStyle = "#18181b"; ctx.fill(); inkStroke(ctx, 1.8);
    drawFangs(ctx, 13, 7, 5.5, false);
    drawFangs(ctx, 21, 5.5, 4.5, true);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. ESPANTALHO / HOMÚNCULO / MARIONETE
         (CR < 1 & Ímpar = Homúnculo alquímico alado;
          Caso contrário = Espantalho macabro de estopa costurada, palha & fogo!)
     -------------------------------------------------------------------------- */
  ARCHETYPES.scarecrow_homunculus = function (ctx, tr) {
    const isHomunculus = tr.crNum < 1 && tr.variant % 2 === 1;

    if (isHomunculus) {
      drawBackWings(ctx, "#526356", false);
    }
    ctx.save();
    ctx.translate(64, 72);

    if (isHomunculus) {
      // HOMÚNCULO — Pequeno constructo alquímico alado de olhos enormes e orelhas compridas!
      const skinMain = "#8fa892";
      const skinHi = "#c6dbc8";
      const skinLo = "#4a5e4d";

      drawShoulders(ctx, skinLo, 24, 14);
      drawPointedEars(ctx, 14, -8, 34, -20, skinMain, skinLo);

      ctx.beginPath(); ctx.ellipse(0, -6, 17, 19, 0, 0, Math.PI * 2);
      ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 19, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
      ctx.fill(); inkStroke(ctx, 2.1);

      // Olhos enormes expressivos de criatura alquímica + presinhas
      drawGlowingEye(ctx, -7.5, -8, 5.2, 4.8, tr.aura ? tr.eye : "#fde047", false);
      drawGlowingEye(ctx, 7.5, -8, 5.2, 4.8, tr.aura ? tr.eye : "#fde047", false);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(-7, 6); ctx.quadraticCurveTo(0, 10, 7, 6); ctx.stroke();
      drawFangs(ctx, 7, 4.2, 3.8, false);
      drawSparkle(ctx, -26, -24, 3.0, "#a7f3d0");
      ctx.restore();
      return;
    }

    // ESPANTALHO (SCARECROW) — Saco de estopa costurado, chapéu torto, palha & olhos em brasa!
    const sackMain = "#b89b6e";
    const sackHi = "#dfd0b0";
    const sackLo = "#6e5838";
    const strawCol = "#eab308";

    // Camisa remendada + tufos de palha seca espetando para fora da gola!
    drawShoulders(ctx, "#4a3324", 40, 12);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.2; ctx.lineCap = "round";
    [[-26, 20, -38, 12], [-22, 16, -32, 4], [26, 20, 38, 12], [22, 16, 32, 4], [-12, 14, -18, 28], [12, 14, 18, 28]].forEach(([x0, y0, x1, y1]) => {
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.strokeStyle = strawCol; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.2;
    });

    // Corda amarrada no pescoço fechando o saco da cabeça
    rrPath(ctx, -15, 12, 30, 7, 3);
    ctx.fillStyle = "#8c6239"; ctx.fill(); inkStroke(ctx, 1.8);

    // Cabeça de saco de estopa arredondada e levemente murcha
    ctx.beginPath();
    ctx.ellipse(0, -6, 21, 23, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 23, { skinLight: sackHi, skin: sackMain, skinDark: sackLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Remendo costurado na bochecha + textura de estopa
    rrPath(ctx, 7, -1, 10, 9, 1.5);
    ctx.fillStyle = "#8f754e"; ctx.fill(); inkStroke(ctx, 1.2);

    // Chapéu velho de fazendeiro caído e torto!
    ctx.save();
    ctx.rotate(-0.14);
    ctx.beginPath(); ctx.ellipse(0, -22, 36, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#3f2e22"; ctx.fill(); inkStroke(ctx, 2.2);
    ctx.beginPath();
    ctx.moveTo(-19, -22); ctx.quadraticCurveTo(-12, -46, 10, -52);
    ctx.quadraticCurveTo(10, -36, 19, -22); ctx.quadraticCurveTo(0, -18, -19, -22); ctx.closePath();
    ctx.fillStyle = "#4d3828"; ctx.fill(); inkStroke(ctx, 2.2);
    ctx.restore();

    // Boca larga macabra costurada em pontos de linha negra!
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-14, 7); ctx.quadraticCurveTo(0, 15, 14, 7); ctx.stroke();
    [-10, -5, 0, 5, 10].forEach((sx) => {
      ctx.beginPath(); ctx.moveTo(sx, 5); ctx.lineTo(sx, 14); ctx.stroke();
    });

    // Buracos irregulares dos olhos ardendo em fogo sobrenatural laranja-amarelo!
    [-8.5, 8.5].forEach((ex) => {
      ctx.beginPath(); ctx.ellipse(ex, -8, 5.4, 4.8, ex < 0 ? -0.2 : 0.2, 0, Math.PI * 2);
      ctx.fillStyle = "#120a07"; ctx.fill(); inkStroke(ctx, 1.4);
      ctx.save();
      ctx.shadowColor = "#f97316"; ctx.shadowBlur = 9;
      ctx.beginPath(); ctx.arc(ex, -8, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = "#fef08a"; ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  };

  cArt.registerArchetypes(ARCHETYPES, LABELS, {
    id: "creatures_pack_8_extraplanares_constructos",
    label: "Pack 8 Criaturas: Extraplanares, Elementais & Constructos (+20)",
    version: "7.4.0"
  });
})(window);
