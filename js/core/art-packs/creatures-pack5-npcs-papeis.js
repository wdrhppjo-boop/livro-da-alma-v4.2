/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 2, ENTREGA 2.6: PACK 5 DE CRIATURAS
   (PAPÉIS DE NPCS, CLASSES, ARQUÉTIPOS MARCIAIS & SOMBRIOS — +20 ARQUÉTIPOS)
   Arquivo: js/core/art-packs/creatures-pack5-npcs-papeis.js
   Registro automático via: window.LIVRO_ALMA_CREATURE_ART.registerArchetypes(...)
   Arquétipos incluídos (20):
     [Parte 1/2] npc_knight_paladin, npc_guard_soldier, npc_mage_archmage,
                 npc_assassin_rogue, npc_bandit_thug, npc_pirate_corsair,
                 npc_priest_cleric, npc_cultist_warlock, npc_druid_shaman,
                 npc_barbarian_gladiator
     [Parte 2/2] npc_ranger_scout, npc_bard_minstrel, npc_monk_martial,
                 npc_artificer_alchemist, npc_noble_monarch, npc_merchant_commoner,
                 npc_hag_witch, npc_werewolf_lycan, npc_vampire_lord,
                 npc_death_knight
   ============================================================================ */

(function (global) {
  "use strict";

  const cArt = global.LIVRO_ALMA_CREATURE_ART;
  if (!cArt || typeof cArt.registerArchetypes !== "function" || !cArt.HELPERS) return;

  const H = cArt.HELPERS;
  const {
    inkStroke, rrPath, drawGlowingEye, drawPortraitCrown,
    drawFurTufts, drawShoulders, drawHeadGrad, drawRadialHeadGrad,
    drawFangs, drawRoundEars, drawCollarArmor, drawScarOverlay,
    drawSparkle, shadeHex
  } = H;

  const LABELS = {
    npc_knight_paladin:      "Cavaleiro / Paladino / Campeão",
    npc_guard_soldier:       "Guarda / Soldado / Veterano",
    npc_mage_archmage:       "Mago / Arquimago / Feiticeiro",
    npc_assassin_rogue:      "Assassino / Ladino / Shinobi",
    npc_bandit_thug:         "Bandido / Capanga / Salteador",
    npc_pirate_corsair:      "Pirata / Corsário / Bucaneiro",
    npc_priest_cleric:       "Sacerdote / Clérigo / Inquisidor",
    npc_cultist_warlock:     "Cultista / Bruxo / Necromante",
    npc_druid_shaman:        "Druida / Xamã / Arquidruida",
    npc_barbarian_gladiator: "Bárbaro / Gladiador / Berserker",
    npc_ranger_scout:        "Patrulheiro / Arqueiro / Batedor",
    npc_bard_minstrel:       "Bardo / Menestrel / Trovador",
    npc_monk_martial:        "Monge / Samurai / Asceta",
    npc_artificer_alchemist: "Artífice / Alquimista / Ferreiro",
    npc_noble_monarch:       "Nobre / Rei / Rainha / Monarca",
    npc_merchant_commoner:   "Mercador / Plebeu / Taverneiro",
    npc_hag_witch:           "Bruxa / Megera (Hag)",
    npc_werewolf_lycan:      "Lobisomem / Licantropo",
    npc_vampire_lord:        "Lorde Vampiro / Nosferatu",
    npc_death_knight:        "Cavaleiro da Morte / Guarda Negro"
  };

  const ARCHETYPES = {};

  /* --------------------------------------------------------------------------
     1. CAVALEIRO / PALADINO / CAMPEÃO / TEMPLÁRIO
        (Armadura de placas polida, tabardo heráldico, grande elmo com penacho)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_knight_paladin = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isRadiant = tr.element === "radiant" || tr.crNum >= 6 || tr.variant % 2 === 0;
    const steelMain = "#94a3b8";
    const steelHi = "#e2e8f0";
    const steelLo = "#475569";
    const tabardCol = tr.aura ? tr.aura.main : (tr.variant % 3 === 0 ? "#1d4ed8" : (tr.variant % 3 === 1 ? "#b91c1c" : "#f8fafc"));
    const trimCol = "#eab308";

    // Halo discreto para Paladinos / Campeões sagrados
    if (isRadiant) {
      ctx.save();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.globalAlpha = 0.55;
      ctx.beginPath(); ctx.arc(0, -10, 36, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // Penacho majestoso esvoaçando atrás do elmo
    ctx.beginPath();
    ctx.moveTo(-4, -32);
    ctx.bezierCurveTo(-10, -56, 26, -54, 34, -32);
    ctx.quadraticCurveTo(20, -34, 14, -22);
    ctx.quadraticCurveTo(6, -34, -4, -32);
    ctx.closePath();
    ctx.fillStyle = tabardCol === "#f8fafc" ? "#dc2626" : tabardCol;
    ctx.fill(); inkStroke(ctx, 1.9);

    // Ombreiras largas de placas articuladas
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.ellipse(dir * 32, 24, 15, 19, dir * -0.25, 0, Math.PI * 2);
      const pg = ctx.createLinearGradient(dir * 18, 8, dir * 46, 40);
      pg.addColorStop(0, steelHi); pg.addColorStop(0.5, steelMain); pg.addColorStop(1, steelLo);
      ctx.fillStyle = pg; ctx.fill(); inkStroke(ctx, 2.2);
      ctx.strokeStyle = trimCol; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(dir * 32, 24, 12, Math.PI * 0.9, Math.PI * 1.9); ctx.stroke();
    });

    // Peitoral + tabardo heráldico central com cruz dourada
    drawCollarArmor(ctx, 12, steelMain, trimCol);
    ctx.fillStyle = tabardCol;
    ctx.fillRect(-13, 18, 26, 30);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.8;
    ctx.strokeRect(-13, 18, 26, 30);
    // Cruz heráldica
    ctx.fillStyle = trimCol;
    ctx.fillRect(-2.5, 22, 5, 20);
    ctx.fillRect(-8.5, 28, 17, 4.5);

    // Grande Elmo / Armet fechado de Cavaleiro com crista vertical
    ctx.beginPath();
    ctx.moveTo(0, -37);
    ctx.quadraticCurveTo(22, -35, 23, -10);
    ctx.lineTo(18, 16);
    ctx.lineTo(0, 24);
    ctx.lineTo(-18, 16);
    ctx.lineTo(-23, -10);
    ctx.quadraticCurveTo(-22, -35, 0, -37);
    ctx.closePath();
    const hg = ctx.createLinearGradient(-23, -36, 23, 24);
    hg.addColorStop(0, steelHi); hg.addColorStop(0.45, steelMain); hg.addColorStop(1, steelLo);
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.3);

    // Crista dourada vertical + faixa em T do elmo
    ctx.fillStyle = trimCol;
    ctx.fillRect(-2.6, -36, 5.2, 58);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.2;
    ctx.strokeRect(-2.6, -36, 5.2, 58);

    // Viseira horizontal sombria com fendas de respiração
    ctx.beginPath();
    ctx.moveTo(-18, -11); ctx.lineTo(18, -11); ctx.lineTo(15, -4); ctx.lineTo(-15, -4); ctx.closePath();
    ctx.fillStyle = "#120c0a"; ctx.fill(); inkStroke(ctx, 1.5);

    // Olhos luminosos através da viseira (dourados para Paladino)
    if (isRadiant || tr.aura) {
      drawGlowingEye(ctx, -8.5, -7.5, 3.6, 1.8, tr.aura ? tr.eye : "#fef08a", false);
      drawGlowingEye(ctx, 8.5, -7.5, 3.6, 1.8, tr.aura ? tr.eye : "#fef08a", false);
    }

    // Fendas de ventilação nas faces da viseira
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    [-12, -8, 8, 12].forEach((vx) => {
      ctx.beginPath(); ctx.moveTo(vx, 3); ctx.lineTo(vx, 12); ctx.stroke();
    });

    if (tr.isCrowned) drawPortraitCrown(ctx, -38, trimCol);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     2. GUARDA / SOLDADO / VETERANO / SENTINELA
        (Elmo aberto de aço com nasal, coifa de malha, alabarda & rosto severo)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_guard_soldier = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = tr.variant % 2 === 0 ? "#dfaa86" : "#b8825e";
    const skinHi = shadeHex(skinMain, 0.25);
    const skinLo = shadeHex(skinMain, -0.34);
    const steelMain = "#7c8a99";
    const steelHi = "#cbd5e1";
    const steelLo = "#3f4a56";
    const coatCol = tr.variant % 3 === 0 ? "#1e3a5f" : (tr.variant % 3 === 1 ? "#7f1d1d" : "#2f5233");

    // Lâmina de alabarda / lança da guarda despontando atrás do ombro direito
    ctx.save();
    ctx.translate(28, -4);
    ctx.rotate(0.18);
    ctx.fillStyle = "#5c3b24";
    ctx.fillRect(-2.5, -24, 5, 76);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    ctx.strokeRect(-2.5, -24, 5, 76);
    // Ponta e machado da alabarda
    ctx.beginPath();
    ctx.moveTo(0, -44); ctx.lineTo(5, -22); ctx.lineTo(-5, -22); ctx.closePath();
    ctx.fillStyle = steelHi; ctx.fill(); inkStroke(ctx, 1.6);
    ctx.beginPath();
    ctx.moveTo(2.5, -22); ctx.quadraticCurveTo(16, -24, 18, -8); ctx.quadraticCurveTo(12, -2, 2.5, -6); ctx.closePath();
    ctx.fillStyle = steelMain; ctx.fill(); inkStroke(ctx, 1.6);
    ctx.restore();

    // Túnica da milícia + gorjal metálico + brasão no peito
    drawShoulders(ctx, coatCol, 38, 12);
    drawCollarArmor(ctx, 14, steelMain, "#d4a443");

    // Coifa de cota de malha envolvendo pescoço e laterais da cabeça
    ctx.beginPath();
    ctx.ellipse(0, 2, 23, 26, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#525b66"; ctx.fill(); inkStroke(ctx, 2.1);
    ctx.strokeStyle = "rgba(22,13,8,0.4)"; ctx.lineWidth = 1.1;
    for (let y = 10; y <= 24; y += 5) {
      ctx.beginPath(); ctx.moveTo(-16, y); ctx.lineTo(16, y); ctx.stroke();
    }

    // Rosto firme e experiente de soldado
    ctx.beginPath();
    rrPath(ctx, -16, -22, 32, 36, 10);
    ctx.fillStyle = drawHeadGrad(ctx, -16, -22, 16, 14, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.0);

    // Elmo aberto estilo barbute / kettle-helm com aba reforçada e nasal
    ctx.beginPath();
    ctx.moveTo(-26, -11);
    ctx.quadraticCurveTo(-24, -34, 0, -36);
    ctx.quadraticCurveTo(24, -34, 26, -11);
    ctx.quadraticCurveTo(0, -16, -26, -11);
    ctx.closePath();
    const eg = ctx.createLinearGradient(-26, -34, 26, -10);
    eg.addColorStop(0, steelHi); eg.addColorStop(0.5, steelMain); eg.addColorStop(1, steelLo);
    ctx.fillStyle = eg; ctx.fill(); inkStroke(ctx, 2.2);

    // Protetor nasal vertical + rebites da aba
    ctx.fillStyle = steelMain;
    ctx.fillRect(-2.5, -16, 5, 16);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.5;
    ctx.strokeRect(-2.5, -16, 5, 16);
    [-18, -10, 10, 18].forEach((rx) => {
      ctx.beginPath(); ctx.arc(rx, -14, 1.4, 0, Math.PI * 2); ctx.fillStyle = "#d4a443"; ctx.fill();
    });

    // Bigode disciplinado ou barba curta de veterano
    if (tr.variant % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(-11, 5); ctx.quadraticCurveTo(0, 0, 11, 5);
      ctx.quadraticCurveTo(0, 6, -11, 5); ctx.closePath();
      ctx.fillStyle = "#3a2518"; ctx.fill(); inkStroke(ctx, 1.3);
    }
    ctx.strokeStyle = "#26160e"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, 8); ctx.lineTo(6, 8); ctx.stroke();

    // Olhar atento e sério
    drawGlowingEye(ctx, -8, -7, 3.6, 2.4, tr.aura ? tr.eye : "#fef3c7", false);
    drawGlowingEye(ctx, 8, -7, 3.6, 2.4, tr.aura ? tr.eye : "#fef3c7", false);
    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     3. MAGO / ARQUIMAGO / FEITICEIRO / EVOCADOR
        (Robe com gola alta rúnica, chapéu pontudo de aba larga, barba & runas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_mage_archmage = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const isArchmage = tr.crNum >= 8 || tr.isCrowned;
    const robeMain = tr.aura ? tr.aura.main : (tr.variant % 3 === 0 ? "#3b1c6e" : (tr.variant % 3 === 1 ? "#1e3a8a" : "#7f1d1d"));
    const robeLo = shadeHex(robeMain, -0.42);
    const trimCol = "#eab308";
    const skinMain = tr.variant % 2 === 0 ? "#edd0b8" : "#c69672";
    const beardCol = isArchmage || tr.variant % 2 === 0 ? "#e2e8f0" : "#4a3222";

    // Gola alta de arquimago erguendo-se atrás da nuca
    ctx.beginPath();
    ctx.moveTo(-34, 44);
    ctx.lineTo(-32, 8);
    ctx.lineTo(-28, -16);
    ctx.lineTo(0, -4);
    ctx.lineTo(28, -16);
    ctx.lineTo(32, 8);
    ctx.lineTo(34, 44);
    ctx.closePath();
    ctx.fillStyle = robeLo; ctx.fill(); inkStroke(ctx, 2.2);
    ctx.strokeStyle = trimCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-27, -14); ctx.lineTo(0, -2); ctx.lineTo(27, -14); ctx.stroke();

    // Estola frontal dourada com símbolos arcanos
    ctx.fillStyle = robeMain;
    ctx.beginPath(); ctx.moveTo(-22, 14); ctx.lineTo(22, 14); ctx.lineTo(26, 44); ctx.lineTo(-26, 44); ctx.closePath();
    ctx.fill(); inkStroke(ctx, 1.9);
    ctx.fillStyle = trimCol; ctx.fillRect(-5, 16, 10, 28);

    // Cabelo comprido caindo sob o chapéu
    ctx.fillStyle = beardCol;
    ctx.beginPath();
    ctx.ellipse(-18, 0, 7, 16, 0.15, 0, Math.PI * 2);
    ctx.ellipse(18, 0, 7, 16, -0.15, 0, Math.PI * 2);
    ctx.fill(); inkStroke(ctx, 1.6);

    // Rosto sábio / concentrado
    ctx.beginPath(); ctx.ellipse(0, -6, 16.5, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 19, { skinLight: shadeHex(skinMain, 0.24), skin: skinMain, skinDark: shadeHex(skinMain, -0.32) });
    ctx.fill(); inkStroke(ctx, 2.1);

    // Barba longa e bigode de conjurador (em variantes pares ou Arquimago)
    if (isArchmage || tr.variant % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(-16, 2);
      ctx.quadraticCurveTo(-18, 28, 0, 40);
      ctx.quadraticCurveTo(18, 28, 16, 2);
      ctx.quadraticCurveTo(0, 12, -16, 2);
      ctx.closePath();
      ctx.fillStyle = beardCol; ctx.fill(); inkStroke(ctx, 1.9);

      ctx.beginPath();
      ctx.moveTo(-12, 5); ctx.quadraticCurveTo(0, 0, 12, 5);
      ctx.quadraticCurveTo(0, 9, -12, 5); ctx.closePath();
      ctx.fillStyle = shadeHex(beardCol, 0.12); ctx.fill(); inkStroke(ctx, 1.3);
    } else {
      ctx.strokeStyle = "#4a2a24"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(-5, 6); ctx.quadraticCurveTo(0, 8, 5, 6); ctx.stroke();
    }

    // Sobrancelhas expressivas + olhos brilhando com poder arcano
    ctx.strokeStyle = beardCol; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-13, -13); ctx.lineTo(-4, -10); ctx.moveTo(13, -13); ctx.lineTo(4, -10); ctx.stroke();
    const eyeCol = tr.aura ? tr.eye : "#38bdf8";
    drawGlowingEye(ctx, -7, -7, 3.8, 2.6, eyeCol, false);
    drawGlowingEye(ctx, 7, -7, 3.8, 2.6, eyeCol, false);

    // Chapéu pontudo clássico de mago com aba larga e fivela estrelada
    ctx.beginPath();
    ctx.ellipse(0, -20, 34, 8.5, -0.05, 0, Math.PI * 2);
    ctx.fillStyle = robeMain; ctx.fill(); inkStroke(ctx, 2.1);

    ctx.beginPath();
    ctx.moveTo(-19, -21);
    ctx.quadraticCurveTo(-10, -48, 12, -56);
    ctx.quadraticCurveTo(10, -38, 19, -21);
    ctx.quadraticCurveTo(0, -16, -19, -21);
    ctx.closePath();
    ctx.fillStyle = robeMain; ctx.fill(); inkStroke(ctx, 2.2);

    // Faixa dourada + estrelas no chapéu
    ctx.strokeStyle = trimCol; ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.moveTo(-18, -22); ctx.quadraticCurveTo(0, -18, 18, -22); ctx.stroke();
    drawSparkle(ctx, -4, -34, 3.2, "#fef08a");
    drawSparkle(ctx, 7, -42, 2.4, "#fef08a");

    // Orbe mágico flutuando perto do ombro direito
    ctx.save();
    ctx.shadowColor = eyeCol; ctx.shadowBlur = 9;
    ctx.beginPath(); ctx.arc(32, 10, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = eyeCol; ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.ellipse(32, 10, 12, 4.2, -0.5, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     4. ASSASSINO / LADINO / SHINOBI / ESPIÃO
        (Capuz escuro pontudo, máscara inferior, olhar frio & adaga nas costas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_assassin_rogue = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const cloakMain = tr.variant % 2 === 0 ? "#242733" : "#2f2429";
    const cloakLo = "#12131a";
    const trimCol = tr.aura ? tr.aura.main : "#991b1b";
    const skinMain = "#ddb496";

    // Cabo de adaga/espada curta despontando atrás do ombro esquerdo
    ctx.save();
    ctx.translate(-26, -6);
    ctx.rotate(-0.55);
    ctx.fillStyle = "#5c341e"; ctx.fillRect(-3, -24, 6, 22);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6; ctx.strokeRect(-3, -24, 6, 22);
    ctx.fillStyle = "#94a3b8"; ctx.fillRect(-10, -4, 20, 4.5); ctx.strokeRect(-10, -4, 20, 4.5);
    ctx.beginPath(); ctx.arc(0, -26, 4, 0, Math.PI * 2); ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 1.4);
    ctx.restore();

    // Ombros ágeis em couro escuro com bandoleira de facas de arremesso
    drawShoulders(ctx, cloakMain, 38, 10);
    ctx.strokeStyle = "#3f2e24"; ctx.lineWidth = 5.0;
    ctx.beginPath(); ctx.moveTo(-24, 46); ctx.lineTo(18, 14); ctx.stroke();
    // 2 faquinhas presas na bandoleira
    [[-8, 32], [4, 24]].forEach(([kx, ky]) => {
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(kx - 2, ky - 5, 4, 10);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.1; ctx.strokeRect(kx - 2, ky - 5, 4, 10);
    });

    // Capuz profundo pontudo de assassino
    ctx.beginPath();
    ctx.moveTo(-29, 18);
    ctx.bezierCurveTo(-36, -18, -18, -42, 0, -45);
    ctx.bezierCurveTo(18, -42, 36, -18, 29, 18);
    ctx.quadraticCurveTo(0, 28, -29, 18);
    ctx.closePath();
    const cg = ctx.createLinearGradient(-30, -42, 30, 24);
    cg.addColorStop(0, shadeHex(cloakMain, 0.25)); cg.addColorStop(0.55, cloakMain); cg.addColorStop(1, cloakLo);
    ctx.fillStyle = cg; ctx.fill(); inkStroke(ctx, 2.3);

    // Borda colorida sutil do capuz
    ctx.strokeStyle = trimCol; ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-22, 12); ctx.bezierCurveTo(-24, -14, -10, -32, 0, -34);
    ctx.bezierCurveTo(10, -32, 24, -14, 22, 12); ctx.stroke();

    // Abertura sombria interna do capuz
    ctx.beginPath();
    ctx.ellipse(0, -6, 20, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#0e0c12"; ctx.fill(); inkStroke(ctx, 1.8);

    // Faixa superior visível do rosto sob sombra
    ctx.beginPath();
    ctx.ellipse(0, -6, 15.5, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = shadeHex(skinMain, -0.18); ctx.fill();

    // Sombra projetada pela aba do capuz sobre a testa
    ctx.beginPath();
    ctx.moveTo(-17, -14); ctx.lineTo(0, -24); ctx.lineTo(17, -14);
    ctx.lineTo(14, -8); ctx.lineTo(0, -14); ctx.lineTo(-14, -8); ctx.closePath();
    ctx.fillStyle = "rgba(10, 8, 14, 0.78)"; ctx.fill();

    // Máscara de pano cobrindo nariz e boca (visual clássico de assassino/shinobi)
    ctx.beginPath();
    ctx.moveTo(-17, -2);
    ctx.quadraticCurveTo(0, -6, 17, -2);
    ctx.lineTo(18, 14);
    ctx.quadraticCurveTo(0, 22, -18, 14);
    ctx.closePath();
    ctx.fillStyle = cloakLo; ctx.fill(); inkStroke(ctx, 1.9);

    // Dobras finas da máscara
    ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-13, 4); ctx.quadraticCurveTo(0, 8, 13, 4);
    ctx.moveTo(-11, 10); ctx.quadraticCurveTo(0, 14, 11, 10);
    ctx.stroke();

    // Olhos estreitos letais brilhando na penumbra
    drawGlowingEye(ctx, -7.5, -8, 4.4, 2.2, tr.aura ? tr.eye : "#34d399", false);
    drawGlowingEye(ctx, 7.5, -8, 4.4, 2.2, tr.aura ? tr.eye : "#34d399", false);
    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. BANDIDO / CAPANGA / RUFIÃO / SALTEADOR
        (Bandana amarrada na testa, gibão cravejado, argola, cicatriz & deboche)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_bandit_thug = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = tr.variant % 2 === 0 ? "#d9a27e" : "#a87452";
    const skinHi = shadeHex(skinMain, 0.26);
    const skinLo = shadeHex(skinMain, -0.34);
    const bandCol = tr.variant % 3 === 0 ? "#b91c1c" : (tr.variant % 3 === 1 ? "#374151" : "#9a3412");

    // Colete de couro gasto com ombreira assimétrica cravejada
    drawShoulders(ctx, "#4a3220", 38, 12);
    // Ombreira de sucata no ombro esquerdo
    ctx.beginPath(); ctx.ellipse(-28, 22, 13, 15, 0.25, 0, Math.PI * 2);
    ctx.fillStyle = "#52525b"; ctx.fill(); inkStroke(ctx, 1.9);
    [[-32, 18], [-24, 20], [-28, 27]].forEach(([sx, sy]) => {
      ctx.beginPath(); ctx.arc(sx, sy, 2.0, 0, Math.PI * 2); ctx.fillStyle = "#cbd5e1"; ctx.fill();
    });

    // Pontas da bandana esvoaçando atrás da orelha direita
    ctx.beginPath();
    ctx.moveTo(16, -20); ctx.lineTo(36, -26); ctx.lineTo(30, -16);
    ctx.lineTo(38, -8); ctx.lineTo(18, -12); ctx.closePath();
    ctx.fillStyle = bandCol; ctx.fill(); inkStroke(ctx, 1.8);

    // Orelhas + argola dourada na esquerda
    drawRoundEars(ctx, 18, -6, 4.8, skinMain, skinLo);
    ctx.beginPath(); ctx.arc(-20, 0, 3.8, 0, Math.PI * 2);
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.0; ctx.stroke();

    // Rosto quadrado e mal-encarado
    rrPath(ctx, -18, -28, 36, 44, 11);
    ctx.fillStyle = drawHeadGrad(ctx, -18, -28, 18, 16, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Barba por fazer (sombra no queixo)
    ctx.save();
    rrPath(ctx, -18, -28, 36, 44, 11); ctx.clip();
    ctx.fillStyle = "rgba(38, 24, 16, 0.28)";
    ctx.fillRect(-20, 2, 40, 18);
    ctx.restore();

    // Bandana amarrada na testa
    ctx.beginPath();
    ctx.moveTo(-20, -14);
    ctx.quadraticCurveTo(-18, -34, 0, -34);
    ctx.quadraticCurveTo(18, -34, 20, -14);
    ctx.quadraticCurveTo(0, -18, -20, -14);
    ctx.closePath();
    ctx.fillStyle = bandCol; ctx.fill(); inkStroke(ctx, 2.1);

    // Cicatriz diagonal marcante sobre o olho esquerdo
    ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 2.0; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-13, -15); ctx.lineTo(-4, 2); ctx.stroke();

    // Sobrancelhas franzidas + olhar desconfiado
    ctx.strokeStyle = "#1c120d"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-15, -12); ctx.lineTo(-4, -9); ctx.moveTo(15, -13); ctx.lineTo(4, -9); ctx.stroke();
    drawGlowingEye(ctx, -8.5, -7, 3.6, 2.4, tr.aura ? tr.eye : "#fef3c7", false);
    drawGlowingEye(ctx, 8.5, -7, 3.6, 2.4, tr.aura ? tr.eye : "#fef3c7", false);

    // Nariz levemente torto + sorriso torto / bandana no pescoço
    ctx.strokeStyle = skinLo; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(2, 2); ctx.lineTo(-2, 3); ctx.stroke();

    ctx.beginPath(); ctx.moveTo(-9, 9); ctx.quadraticCurveTo(0, 14, 10, 7);
    ctx.strokeStyle = "#26150e"; ctx.lineWidth = 2.1; ctx.stroke();
    // Dente de ouro / sorriso cínico
    ctx.fillStyle = "#eab308"; ctx.fillRect(2, 9.5, 3, 2.5);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     6. PIRATA / CORSÁRIO / BUCANEIRO / MARINHEIRO
        (Chapéu tricórnio c/ caveira e pluma, tapa-olho, casaco dourado & barba)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_pirate_corsair = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const coatCol = tr.variant % 2 === 0 ? "#7f1d1d" : "#1e293b";
    const skinMain = tr.variant % 2 === 0 ? "#d9a27c" : "#ad7652";
    const skinHi = shadeHex(skinMain, 0.25);
    const skinLo = shadeHex(skinMain, -0.34);
    const hairCol = "#261812";

    // Pluma longa exuberante atrás do chapéu de capitão
    ctx.beginPath();
    ctx.moveTo(12, -36);
    ctx.bezierCurveTo(34, -56, 52, -38, 42, -18);
    ctx.quadraticCurveTo(32, -26, 20, -20);
    ctx.closePath();
    ctx.fillStyle = "#ef4444"; ctx.fill(); inkStroke(ctx, 1.9);

    // Casaco de corsário de gola alta virada + botões dourados + lenço branco
    drawShoulders(ctx, coatCol, 40, 10);
    ctx.fillStyle = "#f4ebd7";
    ctx.beginPath(); ctx.moveTo(-10, 14); ctx.lineTo(10, 14); ctx.lineTo(0, 34); ctx.closePath();
    ctx.fill(); inkStroke(ctx, 1.6);
    // Lapelas douradas
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-18, 12); ctx.lineTo(-10, 38); ctx.moveTo(18, 12); ctx.lineTo(10, 38); ctx.stroke();
    [[-16, 22], [-14, 31], [16, 22], [14, 31]].forEach(([bx, by]) => {
      ctx.beginPath(); ctx.arc(bx, by, 2.2, 0, Math.PI * 2); ctx.fillStyle = "#eab308"; ctx.fill();
    });

    // Orelhas com argola dourada grande
    drawRoundEars(ctx, 17, -6, 4.5, skinMain, skinLo);
    ctx.beginPath(); ctx.arc(20, 1, 4.4, 0, Math.PI * 2);
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.2; ctx.stroke();

    // Rosto curtido pelo sal do mar
    ctx.beginPath(); ctx.ellipse(0, -6, 17, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawHeadGrad(ctx, -17, -26, 17, 14, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.1);

    // Barba trançada com contas douradas
    ctx.beginPath();
    ctx.moveTo(-15, 2); ctx.lineTo(-13, 20); ctx.lineTo(-7, 28); ctx.lineTo(-3, 18);
    ctx.lineTo(3, 18); ctx.lineTo(7, 28); ctx.lineTo(13, 20); ctx.lineTo(15, 2);
    ctx.quadraticCurveTo(0, 10, -15, 2); ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.fillStyle = "#eab308";
    ctx.fillRect(-10, 19, 5, 3); ctx.fillRect(5, 19, 5, 3);

    // Tapa-olho clássico com correia diagonal sobre o olho esquerdo
    ctx.strokeStyle = "#120c0a"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-17, -14); ctx.lineTo(15, -20); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-7.5, -8, 5.8, 4.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#1a1718"; ctx.fill(); inkStroke(ctx, 1.5);

    // Olho direito astuto + sorriso maroto
    drawGlowingEye(ctx, 8, -8, 3.8, 2.8, tr.aura ? tr.eye : "#fef3c7", false);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-5, 6); ctx.quadraticCurveTo(1, 10, 8, 5); ctx.stroke();

    // Chapéu Tricórnio / Bicórnio largo de capitão pirata com caveirinha!
    ctx.beginPath();
    ctx.moveTo(-38, -20);
    ctx.quadraticCurveTo(-22, -46, 0, -40);
    ctx.quadraticCurveTo(22, -46, 38, -20);
    ctx.quadraticCurveTo(0, -12, -38, -20);
    ctx.closePath();
    ctx.fillStyle = "#1f1d24"; ctx.fill(); inkStroke(ctx, 2.3);
    // Debrum dourado do chapéu
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-34, -22); ctx.quadraticCurveTo(-20, -42, 0, -37); ctx.quadraticCurveTo(20, -42, 34, -22); ctx.stroke();
    // Caveira branca em miniatura no chapéu
    ctx.fillStyle = "#f4ebd7";
    ctx.beginPath(); ctx.arc(0, -28, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-2.5, -24, 5, 2.5);
    ctx.fillStyle = "#160d08";
    ctx.fillRect(-2.2, -29, 1.4, 1.4); ctx.fillRect(0.8, -29, 1.4, 1.4);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. SACERDOTE / CLÉRIGO / ACÓLITO / INQUISIDOR / CURANDEIRO
        (Auréola discreta, mitra/capuz litúrgico, estola bordada & amuleto solar)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_priest_cleric = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const vestMain = tr.variant % 2 === 0 ? "#f4efe2" : "#7f1d1d";
    const vestLo = shadeHex(vestMain, -0.25);
    const gold = "#eab308";
    const skinMain = tr.variant % 2 === 0 ? "#ebc7a6" : "#b8825e";

    // Raios solares sagrados suaves atrás da cabeça
    ctx.save();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.8; ctx.globalAlpha = 0.52;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 24, -10 + Math.sin(a) * 24);
      ctx.lineTo(Math.cos(a) * (i % 2 === 0 ? 44 : 35), -10 + Math.sin(a) * (i % 2 === 0 ? 44 : 35));
      ctx.stroke();
    }
    ctx.restore();

    // Vestes clericais com estola vertical dourada
    drawShoulders(ctx, vestMain, 38, 12);
    ctx.fillStyle = gold;
    ctx.fillRect(-16, 14, 6, 34);
    ctx.fillRect(10, 14, 6, 34);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.3;
    ctx.strokeRect(-16, 14, 6, 34);
    ctx.strokeRect(10, 14, 6, 34);

    // Amuleto solar sagrado no peito
    ctx.beginPath(); ctx.arc(0, 28, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 1.7);
    ctx.beginPath(); ctx.arc(0, 28, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = "#fef9c3"; ctx.fill();

    // Rosto sereno e solene
    ctx.beginPath(); ctx.ellipse(0, -6, 16.5, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 20, { skinLight: shadeHex(skinMain, 0.24), skin: skinMain, skinDark: shadeHex(skinMain, -0.32) });
    ctx.fill(); inkStroke(ctx, 2.1);

    // Mitra cerimonial alta (Clérigo/Bispo) ou capuz branco-dourado (Curandeiro/Acólito)
    if (tr.variant % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(-20, -18);
      ctx.quadraticCurveTo(-18, -36, 0, -50);
      ctx.quadraticCurveTo(18, -36, 20, -18);
      ctx.quadraticCurveTo(0, -14, -20, -18);
      ctx.closePath();
      ctx.fillStyle = vestMain; ctx.fill(); inkStroke(ctx, 2.2);
      // Cruz/faixa dourada na mitra
      ctx.fillStyle = gold;
      ctx.fillRect(-2.5, -45, 5, 28);
      ctx.fillRect(-18, -22, 36, 4.5);
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.2;
      ctx.strokeRect(-18, -22, 36, 4.5);
    } else {
      // Capuz litúrgico emoldurando o rosto
      ctx.beginPath();
      ctx.moveTo(-24, 16); ctx.bezierCurveTo(-28, -18, -14, -38, 0, -38);
      ctx.bezierCurveTo(14, -38, 28, -18, 24, 16);
      ctx.lineTo(18, 12); ctx.bezierCurveTo(20, -14, 10, -28, 0, -28);
      ctx.bezierCurveTo(-10, -28, -20, -14, -18, 12); ctx.closePath();
      ctx.fillStyle = vestMain; ctx.fill(); inkStroke(ctx, 2.1);
      ctx.strokeStyle = gold; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-18, 10); ctx.bezierCurveTo(-20, -14, -10, -28, 0, -28); ctx.bezierCurveTo(10, -28, 20, -14, 18, 10); ctx.stroke();
    }

    // Olhos calmos radiantes + expressão compassiva
    drawGlowingEye(ctx, -6.8, -8, 3.8, 2.6, tr.aura ? tr.eye : "#fef08a", false);
    drawGlowingEye(ctx, 6.8, -8, 3.8, 2.6, tr.aura ? tr.eye : "#fef08a", false);
    ctx.strokeStyle = "#5c3424"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-5, 5); ctx.quadraticCurveTo(0, 7.5, 5, 5); ctx.stroke();

    drawSparkle(ctx, -28, -28, 3.2, "#fef08a");
    drawSparkle(ctx, 28, -28, 3.2, "#fef08a");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. CULTISTA / BRUXO / NECROMANTE / FANÁTICO
        (Capuz ocultista pontudo com runas, máscara ritual/vazio & névoa eldritch)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_cultist_warlock = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const robeMain = tr.variant % 2 === 0 ? "#4a0e1c" : "#27103d";
    const robeLo = "#140712";
    const occultCol = tr.aura ? tr.aura.main : (tr.variant % 2 === 0 ? "#ef4444" : "#a855f7");
    const occultHi = tr.aura ? tr.aura.hi : (tr.variant % 2 === 0 ? "#fca5a5" : "#e9d5ff");

    // Volutas eldritch / névoa ritual subindo atrás dos ombros
    ctx.save();
    ctx.strokeStyle = occultCol; ctx.lineWidth = 3.0; ctx.globalAlpha = 0.65; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-36, 36); ctx.bezierCurveTo(-48, 8, -32, -16, -42, -38);
    ctx.moveTo(36, 36); ctx.bezierCurveTo(48, 8, 32, -16, 42, -38);
    ctx.stroke();
    ctx.restore();

    // Manto ritual com medalhão de estrela invertida / olho ocultista
    drawShoulders(ctx, robeMain, 40, 10);
    ctx.strokeStyle = "#d4a443"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(0, 28, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 20); ctx.lineTo(7, 34); ctx.lineTo(-7, 34); ctx.closePath();
    ctx.stroke();

    // Capuz alto e afiado de cultista com ponta caída
    ctx.beginPath();
    ctx.moveTo(-30, 18);
    ctx.bezierCurveTo(-36, -16, -20, -40, 0, -50);
    ctx.bezierCurveTo(20, -40, 36, -16, 30, 18);
    ctx.quadraticCurveTo(0, 28, -30, 18);
    ctx.closePath();
    const cg = ctx.createLinearGradient(-30, -48, 30, 24);
    cg.addColorStop(0, shadeHex(robeMain, 0.25)); cg.addColorStop(0.55, robeMain); cg.addColorStop(1, robeLo);
    ctx.fillStyle = cg; ctx.fill(); inkStroke(ctx, 2.3);

    // Runas douradas bordadas ao redor da abertura do capuz
    ctx.strokeStyle = "#d4a443"; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(-22, 12); ctx.bezierCurveTo(-24, -14, -12, -34, 0, -36);
    ctx.bezierCurveTo(12, -34, 24, -14, 22, 12); ctx.stroke();
    ctx.setLineDash([]);

    // Profundeza escura dentro do capuz
    ctx.beginPath(); ctx.ellipse(0, -6, 19, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#09040c"; ctx.fill(); inkStroke(ctx, 1.8);

    if (tr.variant % 2 === 1) {
      // Máscara cerimonial dourada/óssea de cultista fanático
      ctx.beginPath();
      ctx.moveTo(0, -24); ctx.lineTo(15, -12); ctx.lineTo(12, 12);
      ctx.lineTo(0, 18); ctx.lineTo(-12, 12); ctx.lineTo(-15, -12); ctx.closePath();
      ctx.fillStyle = "#c9b382"; ctx.fill(); inkStroke(ctx, 1.8);
      // Símbolo ritual na testa da máscara
      ctx.strokeStyle = occultCol; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, -10); ctx.moveTo(-5, -15); ctx.lineTo(5, -15); ctx.stroke();
    } else {
      // Símbolo arcano brilhante flutuando na testa nas sombras
      ctx.strokeStyle = occultHi; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-6, -18); ctx.quadraticCurveTo(0, -23, 6, -18);
      ctx.quadraticCurveTo(0, -13, -6, -18); ctx.stroke();
    }

    // Olhos sinistros ardendo nas trevas do capuz
    drawGlowingEye(ctx, -7.5, -5, 4.4, 2.8, occultHi, false);
    drawGlowingEye(ctx, 7.5, -5, 4.4, 2.8, occultHi, false);
    drawSparkle(ctx, -28, -28, 3.0, occultHi);
    drawSparkle(ctx, 28, -24, 2.8, occultHi);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. DRUIDA / XAMÃ / ARQUIDRUIDA
        (Cocar de galhadas com folhas e penas, peles musgosas & pintura facial)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_druid_shaman = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const skinMain = tr.variant % 2 === 0 ? "#d9a984" : "#ad7b58";
    const skinHi = shadeHex(skinMain, 0.25);
    const skinLo = shadeHex(skinMain, -0.34);
    const hairCol = tr.variant % 2 === 0 ? "#5c3b20" : "#cbd5e1";

    // Galhadas rituais saindo da coroa de ramos do druida/xamã!
    [-1, 1].forEach((dir) => {
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.lineJoin = "round";
      const drawAnt = () => {
        ctx.beginPath();
        ctx.moveTo(dir * 12, -24);
        ctx.quadraticCurveTo(dir * 26, -38, dir * 36, -54);
        ctx.moveTo(dir * 22, -36); ctx.lineTo(dir * 16, -52);
        ctx.moveTo(dir * 28, -42); ctx.lineTo(dir * 42, -44);
        ctx.stroke();
      };
      drawAnt();
      ctx.strokeStyle = "#c9b68e"; ctx.lineWidth = 3.2; drawAnt();

      // Folhas vivas brotando nas galhadas
      ctx.fillStyle = "#22c55e";
      ctx.beginPath(); ctx.ellipse(dir * 38, -48, 5.5, 3, dir * 0.4, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.1);
      ctx.beginPath(); ctx.ellipse(dir * 19, -46, 4.5, 2.6, dir * -0.4, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.1);
    });

    // Manto de pele selvagem + folhas + colar de presas/contas
    drawFurTufts(ctx, 0, 22, 38, 14, "#4d3826");
    drawShoulders(ctx, "#2d5a34", 40, 10);
    // Colar totêmico
    ctx.fillStyle = "#efe5cc";
    [-12, -6, 0, 6, 12].forEach((cx, i) => {
      const cy = 18 + (2 - Math.abs(i - 2)) * 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 2.2, cy); ctx.lineTo(cx, cy + 7.5); ctx.lineTo(cx + 2.2, cy); ctx.closePath();
      ctx.fill(); inkStroke(ctx, 1.0);
    });

    // Cabeleira natural comprida com penas presas
    ctx.beginPath();
    ctx.moveTo(-25, 36); ctx.bezierCurveTo(-30, 4, -26, -30, 0, -34);
    ctx.bezierCurveTo(26, -30, 30, 4, 25, 36); ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 2.0);

    // Rosto conectado à natureza
    ctx.beginPath(); ctx.ellipse(0, -6, 17, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 20, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.1);

    // Coroa de ramos trançados e folhas na testa
    ctx.strokeStyle = "#5c3b20"; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(-18, -20); ctx.quadraticCurveTo(0, -25, 18, -20); ctx.stroke();
    ctx.fillStyle = "#4ade80";
    [-12, -4, 4, 12].forEach((lx) => {
      ctx.beginPath(); ctx.ellipse(lx, -22, 4.8, 2.8, 0.2, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.0);
    });

    // Pintura ritual tribal verde/turquesa nas bochechas e testa
    const paintCol = tr.aura ? tr.aura.main : "#10b981";
    ctx.strokeStyle = paintCol; ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(-14, 1); ctx.lineTo(-6, 3);
    ctx.moveTo(14, 1); ctx.lineTo(6, 3);
    ctx.moveTo(0, -18); ctx.lineTo(0, -11);
    ctx.stroke();

    // Barba silvestre em variantes ímpares
    if (tr.variant % 2 === 1) {
      ctx.beginPath();
      ctx.moveTo(-15, 4); ctx.quadraticCurveTo(0, 28, 15, 4); ctx.quadraticCurveTo(0, 12, -15, 4); ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.6);
    }

    drawGlowingEye(ctx, -7, -8, 4.0, 2.8, tr.aura ? tr.eye : "#4ade80", false);
    drawGlowingEye(ctx, 7, -8, 4.0, 2.8, tr.aura ? tr.eye : "#4ade80", false);
    drawSparkle(ctx, -30, -18, 3.0, "#86efac");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. BÁRBARO / BERSERKER / GLADIADOR / LUTADOR
         (Ombros maciços, peles, pintura de guerra, cabelos selvagens & brado)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_barbarian_gladiator = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isGladiator = tr.isArmored && tr.variant % 2 === 1;
    const skinMain = tr.variant % 2 === 0 ? "#d99e74" : "#9c6644";
    const skinHi = shadeHex(skinMain, 0.26);
    const skinLo = shadeHex(skinMain, -0.36);
    const hairCol = tr.variant % 3 === 0 ? "#241914" : (tr.variant % 3 === 1 ? "#8c3814" : "#c6923a");

    // Ombros musculosos enormes + capa de pele de fera e correia diagonal
    drawFurTufts(ctx, 0, 18, 42, 16, "#5c4330");
    drawShoulders(ctx, skinMain, 44, 6);
    // Tira de couro e metal cruzando o peito musculoso
    ctx.strokeStyle = "#4a2c16"; ctx.lineWidth = 8.0;
    ctx.beginPath(); ctx.moveTo(-30, 48); ctx.lineTo(22, 8); ctx.stroke();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-34, 46); ctx.lineTo(18, 6); ctx.moveTo(-26, 48); ctx.lineTo(26, 10); ctx.stroke();
    // Fivela/espinho metálico
    ctx.beginPath(); ctx.arc(-4, 28, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = "#94a3b8"; ctx.fill(); inkStroke(ctx, 1.5);

    // Cabeleira selvagem espetada / tranças guerreiras ao fundo
    if (!isGladiator) {
      ctx.beginPath();
      ctx.moveTo(-28, 16); ctx.lineTo(-36, -12); ctx.lineTo(-24, -32);
      ctx.lineTo(-8, -42); ctx.lineTo(0, -34); ctx.lineTo(10, -42);
      ctx.lineTo(26, -32); ctx.lineTo(36, -12); ctx.lineTo(28, 16);
      ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 2.1);
    }

    // Rosto largo e feroz de guerreiro em fúria
    rrPath(ctx, -19, -30, 38, 46, 10);
    ctx.fillStyle = drawHeadGrad(ctx, -19, -30, 19, 16, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    if (isGladiator) {
      // Elmo de gladiador com crista de crina e proteção facial parcial
      ctx.beginPath();
      ctx.moveTo(-4, -34); ctx.quadraticCurveTo(0, -54, 16, -44); ctx.lineTo(6, -30); ctx.closePath();
      ctx.fillStyle = "#dc2626"; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.beginPath();
      ctx.moveTo(-22, -10); ctx.quadraticCurveTo(-22, -36, 0, -36); ctx.quadraticCurveTo(22, -36, 22, -10);
      ctx.lineTo(18, 10); ctx.lineTo(11, 8); ctx.lineTo(12, -12);
      ctx.lineTo(-12, -12); ctx.lineTo(-11, 8); ctx.lineTo(-18, 10); ctx.closePath();
      ctx.fillStyle = "#94a3b8"; ctx.fill(); inkStroke(ctx, 2.1);
    } else {
      // Faixa de pintura de guerra azul/vermelha atravessando os olhos!
      ctx.fillStyle = tr.variant % 2 === 0 ? "rgba(37, 99, 235, 0.72)" : "rgba(185, 28, 28, 0.72)";
      ctx.fillRect(-18, -13, 36, 9);
    }

    // Sobrancelhas furiosas + olhos intensos em fúria
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3.0;
    ctx.beginPath(); ctx.moveTo(-16, -15); ctx.lineTo(-4, -9); ctx.moveTo(16, -15); ctx.lineTo(4, -9); ctx.stroke();
    drawGlowingEye(ctx, -9, -7, 4.0, 2.8, tr.aura ? tr.eye : "#fef08a", false);
    drawGlowingEye(ctx, 9, -7, 4.0, 2.8, tr.aura ? tr.eye : "#fef08a", false);

    // Grito de batalha (boca aberta mostrando os dentes cerrados)
    ctx.beginPath();
    rrPath(ctx, -11, 3, 22, 10, 4);
    ctx.fillStyle = "#3b0a14"; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.fillStyle = "#fef9c3";
    ctx.fillRect(-8, 4.5, 16, 3.2);
    ctx.fillRect(-7, 9, 14, 2.6);

    // Barba selvagem curta opcional
    if (!isGladiator && tr.variant % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(-18, 6); ctx.quadraticCurveTo(0, 26, 18, 6);
      ctx.lineTo(14, 18); ctx.quadraticCurveTo(0, 28, -14, 18); ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.6);
    }

    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     11. PATRULHEIRO / ARQUEIRO / BATEDOR / CAÇADOR
         (Aljava de flechas às costas, capuz verde-floresta, broche foliar & foco)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_ranger_scout = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const cloakMain = tr.variant % 2 === 0 ? "#245435" : "#3a4f2d";
    const cloakLo = shadeHex(cloakMain, -0.42);
    const skinMain = tr.variant % 2 === 0 ? "#d9a47e" : "#ad7956";
    const skinHi = shadeHex(skinMain, 0.25);
    const skinLo = shadeHex(skinMain, -0.34);
    const hairCol = tr.variant % 2 === 0 ? "#3f2618" : "#6b4423";

    // Aljava com 3 flechas emplumadas despontando atrás do ombro esquerdo
    ctx.save();
    ctx.translate(-26, -2);
    ctx.rotate(-0.42);
    rrPath(ctx, -6, -8, 12, 24, 3);
    ctx.fillStyle = "#5c3820"; ctx.fill(); inkStroke(ctx, 1.7);
    [-4, 0, 4].forEach((ax, i) => {
      ctx.strokeStyle = "#c8a36b"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(ax, -8); ctx.lineTo(ax, -28 + i * 2); ctx.stroke();
      ctx.fillStyle = i % 2 === 0 ? "#f4ebd7" : "#dc2626";
      ctx.beginPath();
      ctx.moveTo(ax, -28 + i * 2); ctx.lineTo(ax - 3.5, -20 + i * 2);
      ctx.lineTo(ax, -22 + i * 2); ctx.lineTo(ax + 3.5, -20 + i * 2); ctx.closePath();
      ctx.fill(); inkStroke(ctx, 0.9);
    });
    ctx.restore();

    // Arco recurvo despontando discretamente atrás do ombro direito
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(26, -34);
    ctx.quadraticCurveTo(44, -8, 34, 24);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = "#8c5a2b"; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.strokeStyle = "#e7dcc4"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(26, -33); ctx.lineTo(34, 23); ctx.stroke();
    ctx.restore();

    // Manto de couro e lã silvestre com broche de folha dourada
    drawShoulders(ctx, cloakMain, 38, 10);
    ctx.beginPath();
    ctx.moveTo(-24, 14); ctx.quadraticCurveTo(0, 34, 24, 14);
    ctx.lineTo(20, 26); ctx.quadraticCurveTo(0, 40, -20, 26); ctx.closePath();
    ctx.fillStyle = cloakLo; ctx.fill(); inkStroke(ctx, 1.8);
    // Broche foliar dourado
    ctx.beginPath(); ctx.ellipse(0, 24, 6.2, 3.8, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = "#d4a443"; ctx.fill(); inkStroke(ctx, 1.3);

    // Capuz frouxo emoldurando a cabeça
    ctx.beginPath();
    ctx.moveTo(-26, 16);
    ctx.bezierCurveTo(-32, -16, -18, -38, 0, -40);
    ctx.bezierCurveTo(18, -38, 32, -16, 26, 16);
    ctx.closePath();
    ctx.fillStyle = cloakMain; ctx.fill(); inkStroke(ctx, 2.2);

    ctx.beginPath(); ctx.ellipse(0, -6, 20, 23, 0, 0, Math.PI * 2);
    ctx.fillStyle = cloakLo; ctx.fill();

    // Rosto focado e curtido pelas trilhas
    ctx.beginPath(); ctx.ellipse(0, -6, 16.5, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 20, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.0);

    // Mechas de cabelo saindo sob o capuz
    ctx.beginPath();
    ctx.moveTo(-17, -14); ctx.quadraticCurveTo(-6, -24, 2, -16);
    ctx.quadraticCurveTo(10, -24, 17, -14); ctx.quadraticCurveTo(12, -28, 0, -28);
    ctx.quadraticCurveTo(-12, -28, -17, -14); ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.5);

    // Riscos sutis de camuflagem nas maçãs do rosto
    ctx.strokeStyle = "#2d4a26"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(-7, 1); ctx.moveTo(13, 0); ctx.lineTo(7, 1); ctx.stroke();

    // Olhar preciso de atirador + expressão determinada
    drawGlowingEye(ctx, -7, -7, 3.8, 2.4, tr.aura ? tr.eye : "#86efac", false);
    drawGlowingEye(ctx, 7, -7, 3.8, 2.4, tr.aura ? tr.eye : "#86efac", false);
    ctx.strokeStyle = "#3a1e12"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-5.5, 6); ctx.lineTo(5.5, 6); ctx.stroke();
    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     12. BARDO / MENESTREL / TROVADOR / BUFÃO
         (Chapéu emplumado extravagante, alaúde às costas, gola rendada & música)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_bard_minstrel = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const coatMain = tr.variant % 3 === 0 ? "#881337" : (tr.variant % 3 === 1 ? "#581c87" : "#115e59");
    const coatHi = shadeHex(coatMain, 0.30);
    const gold = "#eab308";
    const skinMain = tr.variant % 2 === 0 ? "#f0cbb0" : "#c6926c";
    const hairCol = tr.variant % 2 === 0 ? "#4a2511" : "#c6923a";

    // Braço de alaúde / violino com cravelhas despontando atrás do ombro direito
    ctx.save();
    ctx.translate(28, -6);
    ctx.rotate(0.45);
    rrPath(ctx, -3.5, -28, 7, 36, 2);
    ctx.fillStyle = "#784928"; ctx.fill(); inkStroke(ctx, 1.7);
    ctx.fillStyle = "#d4a443";
    [-25, -20, -15].forEach((py) => { ctx.fillRect(-6, py, 12, 2); });
    ctx.restore();

    // Pluma extravagante longa saindo do chapéu
    ctx.beginPath();
    ctx.moveTo(14, -30);
    ctx.bezierCurveTo(36, -56, 52, -32, 38, -14);
    ctx.quadraticCurveTo(28, -22, 16, -18);
    ctx.closePath();
    ctx.fillStyle = "#f4ebd7"; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.strokeStyle = gold; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(16, -24); ctx.quadraticCurveTo(34, -38, 38, -20); ctx.stroke();

    // Gibão elegante com mangas bufantes e gola rendada (rufo)
    drawShoulders(ctx, coatMain, 38, 12);
    ctx.fillStyle = "#f8f4e8";
    [-12, -4, 4, 12].forEach((rx) => {
      ctx.beginPath(); ctx.arc(rx, 15, 6.2, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.3);
    });
    // Bordados dourados verticais no gibão
    ctx.strokeStyle = gold; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-10, 22); ctx.lineTo(-10, 44); ctx.moveTo(10, 22); ctx.lineTo(10, 44); ctx.stroke();

    // Cabelos ondulados elegantes
    ctx.beginPath();
    ctx.ellipse(0, -4, 23, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.9);

    // Rosto carismático com sorriso galanteador
    ctx.beginPath(); ctx.ellipse(0, -6, 16.5, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 19, { skinLight: shadeHex(skinMain, 0.24), skin: skinMain, skinDark: shadeHex(skinMain, -0.32) });
    ctx.fill(); inkStroke(ctx, 2.0);

    // Chapéu de menestrel inclinado (estilo cavaleiro/boina larga)
    ctx.save();
    ctx.rotate(-0.14);
    ctx.beginPath();
    ctx.ellipse(0, -22, 31, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = coatMain; ctx.fill(); inkStroke(ctx, 2.0);
    ctx.beginPath();
    ctx.moveTo(-20, -22); ctx.quadraticCurveTo(-18, -42, 4, -40);
    ctx.quadraticCurveTo(22, -38, 20, -22); ctx.quadraticCurveTo(0, -18, -20, -22); ctx.closePath();
    ctx.fillStyle = coatHi; ctx.fill(); inkStroke(ctx, 2.1);
    ctx.strokeStyle = gold; ctx.lineWidth = 3.0;
    ctx.beginPath(); ctx.moveTo(-19, -23); ctx.quadraticCurveTo(0, -19, 19, -23); ctx.stroke();
    ctx.restore();

    // Bigode fino estiloso + cavanhaque em variantes pares
    if (tr.variant % 2 === 0) {
      ctx.strokeStyle = hairCol; ctx.lineWidth = 2.2; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 2); ctx.quadraticCurveTo(-6, 0, -11, 3);
      ctx.moveTo(0, 2); ctx.quadraticCurveTo(6, 0, 11, 3);
      ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-4, 11); ctx.lineTo(0, 16); ctx.lineTo(4, 11); ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill();
    }

    // Sorriso charmoso + olhos vivos
    ctx.strokeStyle = "#4a2118"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-7, 5); ctx.quadraticCurveTo(0, 10, 8, 4); ctx.stroke();
    drawGlowingEye(ctx, -6.8, -8, 3.8, 2.8, tr.aura ? tr.eye : "#38bdf8", false);
    drawGlowingEye(ctx, 6.8, -8, 3.8, 2.8, tr.aura ? tr.eye : "#38bdf8", false);

    // Nota musical dourada flutuando no ar (Inspiração Bárdica!)
    ctx.save();
    ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.ellipse(-34, -18, 4.2, 3.2, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-30.5, -18); ctx.lineTo(-30.5, -33); ctx.lineTo(-22, -30); ctx.stroke();
    drawSparkle(ctx, -38, -28, 3.0, "#fef08a");
    ctx.restore();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     13. MONGE / SAMURAI / ASCETA / ARTES MARCIAIS
         (Par = Monge asceta de rosário `mala` & Ki; Ímpar = Ronin de chapéu `kasa`)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_monk_martial = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const isKasa = tr.variant % 2 === 1;
    const robeCol = isKasa ? "#1e3a5f" : "#c2591a";
    const robeLo = shadeHex(robeCol, -0.40);
    const skinMain = tr.variant % 2 === 0 ? "#dfb18a" : "#c2926d";
    const skinHi = shadeHex(skinMain, 0.24);
    const skinLo = shadeHex(skinMain, -0.34);
    const kiCol = tr.aura ? tr.aura.hi : "#38bdf8";

    // Aura de energia Ki circular serena ao fundo
    ctx.save();
    ctx.strokeStyle = kiCol; ctx.lineWidth = 2.0; ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.arc(0, -6, 36, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.arc(0, -6, 43, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Túnica marcial com gola cruzada em Y
    drawShoulders(ctx, robeCol, 36, 12);
    ctx.strokeStyle = "#f4ebd7"; ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(-16, 12); ctx.lineTo(10, 44);
    ctx.moveTo(16, 12); ctx.lineTo(-4, 34);
    ctx.stroke();

    // Colar de grandes contas de madeira de oração (Mala)
    ctx.fillStyle = "#5c341d";
    [-16, -11, -5.5, 0, 5.5, 11, 16].forEach((bx, i) => {
      const by = 18 + (3 - Math.abs(i - 3)) * 2.8;
      ctx.beginPath(); ctx.arc(bx, by, 3.8, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.2);
    });

    // Orelhas discretas
    drawRoundEars(ctx, 17, -6, 4.4, skinMain, skinLo);

    // Rosto calmo e disciplinado
    ctx.beginPath(); ctx.ellipse(0, -8, 16.5, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -8, 20, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.1);

    if (isKasa) {
      // Chapéu cônico largo de palha trançada (`kasa` de ronin/monge andarilho)
      ctx.beginPath();
      ctx.moveTo(-46, -14);
      ctx.quadraticCurveTo(0, -48, 46, -14);
      ctx.quadraticCurveTo(0, -6, -46, -14);
      ctx.closePath();
      const kg = ctx.createLinearGradient(0, -44, 0, -10);
      kg.addColorStop(0, "#e5c984"); kg.addColorStop(0.6, "#b89042"); kg.addColorStop(1, "#6e511e");
      ctx.fillStyle = kg; ctx.fill(); inkStroke(ctx, 2.2);
      // Linhas radiais da palha
      ctx.strokeStyle = "rgba(38, 22, 8, 0.4)"; ctx.lineWidth = 1.2;
      [-28, -14, 0, 14, 28].forEach((kx) => {
        ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(kx, -12); ctx.stroke();
      });
      // Cordão do chapéu sob o queixo
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-16, -10); ctx.quadraticCurveTo(0, 18, 16, -10); ctx.stroke();
    } else {
      // Crânio raspado de monge com marcas rituais na testa
      ctx.fillStyle = "#d97706";
      [[-4, -22], [0, -22], [4, -22], [-4, -17], [0, -17], [4, -17]].forEach(([dx, dy]) => {
        ctx.beginPath(); ctx.arc(dx, dy, 1.3, 0, Math.PI * 2); ctx.fill();
      });
      // Faixa vermelha/dourada na testa opcional
      if (tr.variant === 2) {
        ctx.fillStyle = "#b91c1c"; ctx.fillRect(-16, -21, 32, 4.5);
      }
    }

    // Olhos focados emanando serenidade / Ki
    drawGlowingEye(ctx, -6.8, -8, 3.8, 2.4, kiCol, false);
    drawGlowingEye(ctx, 6.8, -8, 3.8, 2.4, kiCol, false);

    ctx.strokeStyle = "#3a2216"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(-5.5, 5); ctx.lineTo(5.5, 5); ctx.stroke();
    drawSparkle(ctx, -32, 8, 3.4, kiCol);
    drawSparkle(ctx, 32, 4, 3.0, kiCol);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     14. ARTÍFICE / ALQUIMISTA / INVENTOR / FERREIRO / COZINHEIRO
         (Avental de couro com frascos brilhantes, óculos de latão & engrenagens)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_artificer_alchemist = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = tr.variant % 2 === 0 ? "#e6bc9c" : "#b8825e";
    const skinHi = shadeHex(skinMain, 0.25);
    const skinLo = shadeHex(skinMain, -0.34);
    const hairCol = tr.variant % 2 === 0 ? "#4a2e1d" : "#64748b";
    const brass = "#d4a443";

    // Engrenagem metálica girando discretamente atrás do ombro esquerdo
    ctx.save();
    ctx.translate(-32, -16);
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const r = i % 2 === 0 ? 15 : 11;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 1.5);
    ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#1c1917"; ctx.fill();
    ctx.restore();

    // Avental grosso de couro de oficina com bandoleira de frascos alquímicos
    drawShoulders(ctx, "#5c3820", 38, 12);
    ctx.fillStyle = "#3f2414";
    ctx.fillRect(-20, 16, 40, 32);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.8;
    ctx.strokeRect(-20, 16, 40, 32);

    // 3 Frascos alquímicos luminosos encaixados no peito do avental
    [[-12, 26, "#22c55e"], [0, 26, "#38bdf8"], [12, 26, "#f97316"]].forEach(([fx, fy, fcol]) => {
      rrPath(ctx, fx - 3.5, fy, 7, 13, 3);
      ctx.fillStyle = fcol; ctx.fill(); inkStroke(ctx, 1.3);
      ctx.fillStyle = "#92400e"; ctx.fillRect(fx - 2.5, fy - 3, 5, 3);
    });

    // Cabelo bagunçado de inventor com mancha de fuligem
    ctx.beginPath();
    ctx.moveTo(-22, -6); ctx.lineTo(-28, -22); ctx.lineTo(-16, -24);
    ctx.lineTo(-12, -38); ctx.lineTo(-2, -30); ctx.lineTo(8, -40);
    ctx.lineTo(14, -26); ctx.lineTo(28, -26); ctx.lineTo(22, -6); ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.9);

    // Rosto expressivo de criador
    ctx.beginPath(); ctx.ellipse(0, -6, 17, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 20, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.1);

    // Mancha discreta de fuligem na bochecha direita
    ctx.fillStyle = "rgba(30, 24, 20, 0.24)";
    ctx.beginPath(); ctx.ellipse(9, 2, 5, 2.6, -0.2, 0, Math.PI * 2); ctx.fill();

    // Óculos de latão assimétricos de relojoeiro/artífice (lente telescópica!)
    ctx.strokeStyle = "#3f2414"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(-18, -10); ctx.lineTo(18, -10); ctx.stroke();

    // Lente esquerda normal
    ctx.beginPath(); ctx.arc(-8.5, -10, 7.2, 0, Math.PI * 2);
    ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 1.7);
    ctx.beginPath(); ctx.arc(-8.5, -10, 4.8, 0, Math.PI * 2);
    ctx.fillStyle = "#7dd3fc"; ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.beginPath(); ctx.arc(-10, -11.5, 1.6, 0, Math.PI * 2); ctx.fill();

    // Lente direita com lupa dupla telescópica
    ctx.beginPath(); ctx.arc(9, -10, 8.6, 0, Math.PI * 2);
    ctx.fillStyle = brass; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.beginPath(); ctx.arc(9, -10, 5.8, 0, Math.PI * 2);
    ctx.fillStyle = tr.aura ? tr.eye : "#fde047"; ctx.fill();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(9, -10, 3.2, 0, Math.PI * 2); ctx.stroke();

    // Sorriso entusiasmado + bigode/barba curta opcional
    ctx.strokeStyle = "#3a1e12"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, 5); ctx.quadraticCurveTo(0, 9.5, 6, 5); ctx.stroke();
    drawSparkle(ctx, 26, -24, 3.4, "#7dd3fc");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     15. NOBRE / REI / RAINHA / MONARCA / LORDE
         (Manto de veludo com arminho, colar real dourado & coroa cravejada)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_noble_monarch = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const royalCol = tr.variant % 3 === 0 ? "#7f1d1d" : (tr.variant % 3 === 1 ? "#4c1d95" : "#1e3a8a");
    const gold = "#eab308";
    const skinMain = tr.variant % 2 === 0 ? "#f0cfb5" : "#c6926c";
    const hairCol = tr.variant % 2 === 0 ? "#3f2414" : "#d6cbb8";

    // Manto real de veludo + gola volumosa de arminho (branco com pintas pretas!)
    drawShoulders(ctx, royalCol, 42, 10);
    ctx.beginPath();
    ctx.moveTo(-36, 20); ctx.quadraticCurveTo(-24, 6, -12, 10);
    ctx.lineTo(12, 10); ctx.quadraticCurveTo(24, 6, 36, 20);
    ctx.quadraticCurveTo(24, 34, 0, 34); ctx.quadraticCurveTo(-24, 34, -36, 20);
    ctx.closePath();
    ctx.fillStyle = "#f8f4ec"; ctx.fill(); inkStroke(ctx, 2.0);
    // Pintinhas clássicas de arminho
    ctx.fillStyle = "#1c1917";
    [[-24, 18], [-16, 24], [-8, 16], [8, 16], [16, 24], [24, 18]].forEach(([ex, ey]) => {
      ctx.beginPath(); ctx.ellipse(ex, ey, 1.4, 2.8, 0, 0, Math.PI * 2); ctx.fill();
    });

    // Corrente de ofício dourada com rubi central no peito
    ctx.strokeStyle = gold; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(-18, 18); ctx.quadraticCurveTo(0, 38, 18, 18); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 31, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 1.5);
    ctx.beginPath(); ctx.arc(0, 31, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = "#dc2626"; ctx.fill();

    // Cabelo arrumado real
    ctx.beginPath();
    ctx.ellipse(0, -6, 22, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.9);

    // Rosto aristocrático altivo
    ctx.beginPath(); ctx.ellipse(0, -6, 16.5, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 19, { skinLight: shadeHex(skinMain, 0.24), skin: skinMain, skinDark: shadeHex(skinMain, -0.32) });
    ctx.fill(); inkStroke(ctx, 2.0);

    // Barba real aparada em variante par ou brincos de pérola em variante ímpar
    if (tr.variant % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(-15, 2); ctx.quadraticCurveTo(0, 22, 15, 2);
      ctx.quadraticCurveTo(0, 10, -15, 2); ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.5);
    } else {
      [-17, 17].forEach((bx) => {
        ctx.beginPath(); ctx.arc(bx, 1, 3.0, 0, Math.PI * 2);
        ctx.fillStyle = "#f8fafc"; ctx.fill(); inkStroke(ctx, 1.1);
      });
    }

    // Coroa real alta com veludo interno e gemas preciosas
    ctx.beginPath();
    ctx.moveTo(-18, -22); ctx.lineTo(-22, -40); ctx.lineTo(-10, -30);
    ctx.lineTo(0, -47); ctx.lineTo(10, -30); ctx.lineTo(22, -40);
    ctx.lineTo(18, -22); ctx.quadraticCurveTo(0, -18, -18, -22); ctx.closePath();
    ctx.fillStyle = gold; ctx.fill(); inkStroke(ctx, 2.0);

    // Gemas na faixa da coroa
    [[-10, -25, "#2563eb"], [0, -26, "#dc2626"], [10, -25, "#16a34a"]].forEach(([gx, gy, gcol]) => {
      ctx.beginPath(); ctx.arc(gx, gy, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = gcol; ctx.fill(); inkStroke(ctx, 1.0);
    });

    // Olhar nobre e sereno
    drawGlowingEye(ctx, -6.8, -8, 3.8, 2.6, tr.aura ? tr.eye : "#fef3c7", false);
    drawGlowingEye(ctx, 6.8, -8, 3.8, 2.6, tr.aura ? tr.eye : "#fef3c7", false);
    ctx.strokeStyle = "#5c2a24"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-5, 5); ctx.lineTo(5, 5); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     16. MERCADOR / PLEBEU / CAMPONÊS / TAVERNEIRO
         (Boina/chapéu de pano, colete acolchoado, bochechas coradas & moeda)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_merchant_commoner = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    const vestCol = tr.variant % 3 === 0 ? "#7c4a26" : (tr.variant % 3 === 1 ? "#365314" : "#6b3b4e");
    const skinMain = tr.variant % 2 === 0 ? "#ecc3a2" : "#b8825e";
    const hairCol = tr.variant % 2 === 0 ? "#5c3b20" : "#78716c";

    // Camisa de linho com colete abotoado e lenço de trabalho
    drawShoulders(ctx, vestCol, 38, 12);
    ctx.beginPath();
    ctx.moveTo(-12, 12); ctx.lineTo(12, 12); ctx.lineTo(8, 44); ctx.lineTo(-8, 44); ctx.closePath();
    ctx.fillStyle = "#f2e8d4"; ctx.fill(); inkStroke(ctx, 1.7);
    // Cordão / atacador da camisa
    ctx.strokeStyle = "#784928"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-4, 18); ctx.lineTo(4, 24); ctx.moveTo(4, 18); ctx.lineTo(-4, 24); ctx.stroke();

    // Orelhas + rosto arredondado simpático e acolhedor
    drawRoundEars(ctx, 18, -6, 4.6, skinMain, shadeHex(skinMain, -0.32));
    ctx.beginPath(); ctx.ellipse(0, -6, 18, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -6, 20, { skinLight: shadeHex(skinMain, 0.22), skin: skinMain, skinDark: shadeHex(skinMain, -0.30) });
    ctx.fill(); inkStroke(ctx, 2.1);

    // Bochechas rosadas joviais
    ctx.fillStyle = "rgba(220, 90, 90, 0.25)";
    ctx.beginPath(); ctx.arc(-10, -1, 4.6, 0, Math.PI * 2); ctx.arc(10, -1, 4.6, 0, Math.PI * 2); ctx.fill();

    // Boina de pano medieval / touca de mercador inclinada
    ctx.beginPath();
    ctx.moveTo(-22, -16);
    ctx.bezierCurveTo(-28, -36, -6, -42, 14, -36);
    ctx.bezierCurveTo(28, -32, 26, -16, 18, -15);
    ctx.quadraticCurveTo(0, -21, -22, -16);
    ctx.closePath();
    ctx.fillStyle = shadeHex(vestCol, 0.16); ctx.fill(); inkStroke(ctx, 2.1);

    // Bigodão amigável de taverneiro (variante par) + sorriso aberto
    if (tr.variant % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(-12, 5); ctx.quadraticCurveTo(0, -1, 12, 5);
      ctx.quadraticCurveTo(0, 7, -12, 5); ctx.closePath();
      ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.4);
    }
    ctx.strokeStyle = "#4a2416"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(-7, 6); ctx.quadraticCurveTo(0, 12, 7, 6); ctx.stroke();

    // Olhos amigáveis atentos
    drawGlowingEye(ctx, -7, -8, 3.8, 3.0, tr.aura ? tr.eye : "#fef3c7", false);
    drawGlowingEye(ctx, 7, -8, 3.8, 3.0, tr.aura ? tr.eye : "#fef3c7", false);

    // Moeda de ouro brilhando perto da lapela (símbolo de mercador/taverneiro)
    ctx.beginPath(); ctx.arc(24, 24, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = "#eab308"; ctx.fill(); inkStroke(ctx, 1.6);
    ctx.beginPath(); ctx.arc(24, 24, 4.5, 0, Math.PI * 2);
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     17. BRUXA / MEGERA (HAG — VERDE / NOTURNA / MARINHA / ANNIS)
         (Pele esverdeada-cinza rugosa, cabelos emaranhados c/ ossos, nariz adunco)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_hag_witch = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = tr.aura ? tr.skin : (tr.variant % 3 === 0 ? "#5a754c" : (tr.variant % 3 === 1 ? "#5c4d6e" : "#4a6b6e"));
    const skinHi = shadeHex(skinMain, 0.30);
    const skinLo = shadeHex(skinMain, -0.42);
    const hairCol = "#44403c";
    const hexCol = tr.aura ? tr.aura.hi : "#a3e635";

    // Fogo-fátuo / brilho de maldição flutuando ao lado
    ctx.save();
    ctx.shadowColor = hexCol; ctx.shadowBlur = 9;
    ctx.beginPath(); ctx.arc(-34, -22, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = hexCol; ctx.fill();
    ctx.beginPath(); ctx.arc(36, -12, 4.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Cabeleira emaranhada selvagem com galhos secos e ossinhos espetados!
    ctx.beginPath();
    ctx.moveTo(-34, 34); ctx.lineTo(-40, 2); ctx.lineTo(-32, -26);
    ctx.lineTo(-14, -40); ctx.lineTo(0, -34); ctx.lineTo(16, -42);
    ctx.lineTo(34, -24); ctx.lineTo(40, 6); ctx.lineTo(34, 34);
    ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 2.1);

    // Gravetos tortos e crânio pequeno presos nos cabelos
    ctx.strokeStyle = "#5c3b20"; ctx.lineWidth = 2.8; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-18, -32); ctx.lineTo(-36, -46); ctx.moveTo(-26, -38); ctx.lineTo(-24, -48);
    ctx.moveTo(20, -30); ctx.lineTo(38, -42);
    ctx.stroke();

    // Xale esfarrapado corcunda com colar de ossos e frascos
    drawShoulders(ctx, "#292226", 40, 12);
    ctx.strokeStyle = "#d6cbb8"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-16, 18); ctx.quadraticCurveTo(0, 32, 16, 18); ctx.stroke();

    // Rosto enrugado, ossudo e alongado de megera
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(20, -24, 19, -4);
    ctx.lineTo(14, 14);
    ctx.quadraticCurveTo(0, 28, -14, 14);
    ctx.lineTo(-19, -4);
    ctx.quadraticCurveTo(-20, -24, 0, -28);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -4, 24, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Rugas profundas na testa e bochechas
    ctx.strokeStyle = skinLo; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-10, -20); ctx.quadraticCurveTo(0, -17, 10, -20);
    ctx.moveTo(-14, 4); ctx.quadraticCurveTo(-10, 12, -12, 16);
    ctx.moveTo(14, 4); ctx.quadraticCurveTo(10, 12, 12, 16);
    ctx.stroke();

    // Sorriso perverso largo com dentes tortos e falhados
    ctx.beginPath();
    ctx.moveTo(-13, 10); ctx.quadraticCurveTo(0, 22, 13, 10);
    ctx.quadraticCurveTo(0, 14, -13, 10); ctx.closePath();
    ctx.fillStyle = "#260910"; ctx.fill(); inkStroke(ctx, 1.7);
    ctx.fillStyle = "#e2d6a6";
    [[-8, 12], [-2, 13], [6, 12]].forEach(([tx, ty]) => {
      ctx.fillRect(tx, ty, 2.8, 4.2);
    });

    // Nariz adunco comprido, torto e com verruga!
    ctx.beginPath();
    ctx.moveTo(-3, -8);
    ctx.quadraticCurveTo(-6, 5, 2, 12);
    ctx.quadraticCurveTo(8, 8, 4, -8);
    ctx.closePath();
    ctx.fillStyle = skinHi; ctx.fill(); inkStroke(ctx, 1.9);
    ctx.beginPath(); ctx.arc(4.5, 4, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = skinLo; ctx.fill(); inkStroke(ctx, 1.0);

    // Olhos esbugalhados sinistros e incandescentes
    drawGlowingEye(ctx, -8.5, -9, 4.8, 3.6, hexCol, true);
    drawGlowingEye(ctx, 8.5, -9, 4.8, 3.6, hexCol, true);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-16, -15); ctx.lineTo(-4, -11); ctx.moveTo(16, -15); ctx.lineTo(4, -11); ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     18. LOBISOMEM / LICANTROPO (WEREWOLF / WERETIGER / WEREBEAR)
         (Ombros monstruosos com trapos rasgados, juba lupina & bocarra feroz)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_werewolf_lycan = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const furMain = tr.aura ? tr.skin : (tr.variant % 2 === 0 ? "#4a4e57" : "#5c4230");
    const furHi = shadeHex(furMain, 0.34);
    const furLo = shadeHex(furMain, -0.44);

    // Lua cheia pálida sutil no topo do fundo (evocação de licantropia!)
    ctx.save();
    ctx.fillStyle = "rgba(254, 249, 195, 0.22)";
    ctx.beginPath(); ctx.arc(0, -18, 38, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Ombros lupinos gigantescos e eriçados
    drawFurTufts(ctx, 0, 20, 42, 18, furLo);
    drawShoulders(ctx, furLo, 45, 4);

    // Restos de camisa humana rasgada pendurados no peito peludo!
    ctx.beginPath();
    ctx.moveTo(-34, 46); ctx.lineTo(-26, 22); ctx.lineTo(-16, 36);
    ctx.lineTo(-8, 26); ctx.lineTo(0, 42); ctx.lineTo(10, 26);
    ctx.lineTo(18, 36); ctx.lineTo(28, 22); ctx.lineTo(34, 46); ctx.closePath();
    ctx.fillStyle = "#cfc3ad"; ctx.fill(); inkStroke(ctx, 1.8);

    // Orelhas altas pontudas de lobo-monstro (uma com corte de batalha)
    H.drawPointedEars(ctx, 12, -20, 28, -48, furMain, "#5c262a");

    // Juba/bochechas selvagens espetadas
    H.drawManeRing(ctx, 0, -2, 22, 32, 14, furLo);

    // Crânio alongado de lobisomem em rosnado feroz
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.lineTo(22, -16);
    ctx.lineTo(20, 6);
    ctx.lineTo(13, 24);
    ctx.lineTo(0, 30);
    ctx.lineTo(-13, 24);
    ctx.lineTo(-20, 6);
    ctx.lineTo(-22, -16);
    ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -22, -32, 22, 30, { skinLight: furHi, skin: furMain, skinDark: furLo });
    ctx.fill(); inkStroke(ctx, 2.3);

    // Focinho escuro + nariz lupino grande
    ctx.beginPath(); ctx.ellipse(0, 10, 12, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = furHi; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-6.5, 4); ctx.lineTo(6.5, 4); ctx.lineTo(0, 11); ctx.closePath();
    ctx.fillStyle = "#160d08"; ctx.fill();

    // Bocarra escancarada em uivo/mordida com 4 presas longas!
    ctx.beginPath();
    ctx.moveTo(-14, 14); ctx.quadraticCurveTo(0, 11, 14, 14);
    ctx.quadraticCurveTo(12, 28, 0, 29); ctx.quadraticCurveTo(-12, 28, -14, 14); ctx.closePath();
    ctx.fillStyle = "#4a0b16"; ctx.fill(); inkStroke(ctx, 2.0);
    drawFangs(ctx, 13, 8, 8.5, false);
    drawFangs(ctx, 26, 6.5, 6.0, true);

    // Sobrancelhas bestiais + olhos incandescentes cor de lua/sangue
    ctx.strokeStyle = "#120a08"; ctx.lineWidth = 3.0;
    ctx.beginPath(); ctx.moveTo(-18, -14); ctx.lineTo(-5, -8); ctx.moveTo(18, -14); ctx.lineTo(5, -8); ctx.stroke();
    drawGlowingEye(ctx, -10.5, -7, 4.8, 3.0, tr.aura ? tr.eye : "#facc15", true);
    drawGlowingEye(ctx, 10.5, -7, 4.8, 3.0, tr.aura ? tr.eye : "#facc15", true);
    drawScarOverlay(ctx, tr);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     19. LORDE VAMPIRO / NOSFERATU / CRIA VAMPÍRICA
         (Gola gótica altíssima carmesim, feições aristocráticas pálidas & presas)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_vampire_lord = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const skinMain = "#e2dce6";
    const skinHi = "#f8fafc";
    const skinLo = "#948ca0";
    const hairCol = "#14111a";
    const cloakCol = "#1c131d";
    const crimson = "#991b1b";

    // Gola gótica dramática altíssima com forro carmesim atrás da cabeça!
    ctx.beginPath();
    ctx.moveTo(-36, 44);
    ctx.lineTo(-42, -26);
    ctx.quadraticCurveTo(-22, -34, -14, -14);
    ctx.lineTo(14, -14);
    ctx.quadraticCurveTo(22, -34, 42, -26);
    ctx.lineTo(36, 44);
    ctx.closePath();
    ctx.fillStyle = cloakCol; ctx.fill(); inkStroke(ctx, 2.3);

    // Forro interno vermelho sangue da gola
    ctx.beginPath();
    ctx.moveTo(-30, 38); ctx.lineTo(-35, -20);
    ctx.quadraticCurveTo(-20, -24, -12, -8); ctx.lineTo(12, -8);
    ctx.quadraticCurveTo(20, -24, 35, -20); ctx.lineTo(30, 38); ctx.closePath();
    ctx.fillStyle = crimson; ctx.fill(); inkStroke(ctx, 1.6);

    // Traje nobre escuro com jabot branco e broche rubi de sangue
    drawCollarArmor(ctx, 14, "#1e1624", "#eab308");
    ctx.beginPath(); ctx.moveTo(-8, 16); ctx.lineTo(8, 16); ctx.lineTo(0, 36); ctx.closePath();
    ctx.fillStyle = "#f1f5f9"; ctx.fill(); inkStroke(ctx, 1.4);
    ctx.beginPath(); ctx.arc(0, 22, 4.8, 0, Math.PI * 2);
    ctx.fillStyle = "#dc2626"; ctx.fill(); inkStroke(ctx, 1.3);

    // Orelhas pontudas discretas vampíricas
    H.drawPointedEars(ctx, 16, -8, 28, -18, skinMain, skinLo);

    // Rosto aristocrático pálido, esguio e gélido
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.quadraticCurveTo(18, -28, 17, -6);
    ctx.lineTo(12, 13);
    ctx.quadraticCurveTo(0, 22, -12, 13);
    ctx.lineTo(-17, -6);
    ctx.quadraticCurveTo(-18, -28, 0, -32);
    ctx.closePath();
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -8, 24, { skinLight: skinHi, skin: skinMain, skinDark: skinLo });
    ctx.fill(); inkStroke(ctx, 2.2);

    // Cabelo penteado para trás com clássico bico-de-viúva (widow's peak) + mechas prateadas
    ctx.beginPath();
    ctx.moveTo(-18, -10);
    ctx.quadraticCurveTo(-18, -36, 0, -37);
    ctx.quadraticCurveTo(18, -36, 18, -10);
    ctx.quadraticCurveTo(12, -24, 0, -16); // bico de viúva
    ctx.quadraticCurveTo(-12, -24, -18, -10);
    ctx.closePath();
    ctx.fillStyle = hairCol; ctx.fill(); inkStroke(ctx, 1.8);
    // Mechas grisalhas aristocráticas nas têmporas
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-16, -18); ctx.lineTo(-12, -28); ctx.moveTo(16, -18); ctx.lineTo(12, -28); ctx.stroke();

    // Sobrancelhas arqueadas altivas + olhos rubros hipnóticos
    ctx.strokeStyle = hairCol; ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-14, -13); ctx.quadraticCurveTo(-8, -16, -4, -11);
    ctx.moveTo(14, -13); ctx.quadraticCurveTo(8, -16, 4, -11);
    ctx.stroke();

    drawGlowingEye(ctx, -7.2, -8, 4.4, 2.8, tr.aura ? tr.eye : "#ef4444", false);
    drawGlowingEye(ctx, 7.2, -8, 4.4, 2.8, tr.aura ? tr.eye : "#ef4444", false);

    // Sorriso sinistro exibindo presas afiadas (com gota de sangue carmesim)
    ctx.beginPath();
    ctx.moveTo(-9, 7); ctx.quadraticCurveTo(0, 12, 9, 7);
    ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 2.0; ctx.stroke();
    drawFangs(ctx, 8, 5.2, 6.2, false);
    // Pequena gota de sangue no canto do lábio
    ctx.beginPath(); ctx.arc(5.5, 16, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = "#dc2626"; ctx.fill();

    if (tr.isCrowned) drawPortraitCrown(ctx, -38, "#d4a443");
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     20. CAVALEIRO DA MORTE / GUARDA NEGRO / PALADINO CAÍDO
         (Armadura negra com espinhos e correntes, elmo chifrudo & fogo necrótico)
     -------------------------------------------------------------------------- */
  ARCHETYPES.npc_death_knight = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 70);

    const armorMain = "#242730";
    const armorHi = "#525866";
    const armorLo = "#0e1014";
    const flameCol = tr.aura ? tr.aura.main : (tr.variant % 2 === 0 ? "#ef4444" : "#38bdf8");
    const flameHi = tr.aura ? tr.aura.hi : (tr.variant % 2 === 0 ? "#fef08a" : "#e0f2fe");

    // Chifres curvos negros de aço forjado saindo do elmo!
    H.drawHornsPair(ctx, { xBase: 14, yBase: -22, cx: 36, cy: -34, xTip: 34, yTip: -54, color: "#1c1e26" });

    // Ombreiras colossais negras com espinhos metálicos
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.ellipse(dir * 34, 24, 16, 20, dir * -0.25, 0, Math.PI * 2);
      ctx.fillStyle = armorMain; ctx.fill(); inkStroke(ctx, 2.3);
      // 2 espinhos em cada ombreira
      ctx.beginPath();
      ctx.moveTo(dir * 28, 8); ctx.lineTo(dir * 38, -10); ctx.lineTo(dir * 38, 12); ctx.closePath();
      ctx.fillStyle = armorHi; ctx.fill(); inkStroke(ctx, 1.8);
      ctx.beginPath();
      ctx.moveTo(dir * 38, 14); ctx.lineTo(dir * 52, 6); ctx.lineTo(dir * 42, 24); ctx.closePath();
      ctx.fillStyle = armorHi; ctx.fill(); inkStroke(ctx, 1.7);
    });

    // Peitoral negro com correntes quebradas penduradas
    drawCollarArmor(ctx, 12, armorMain, "#7f1d1d");
    ctx.strokeStyle = "#71717a"; ctx.lineWidth = 2.4; ctx.setLineDash([4, 2]);
    ctx.beginPath(); ctx.moveTo(-24, 22); ctx.quadraticCurveTo(0, 38, 24, 22); ctx.stroke();
    ctx.setLineDash([]);

    // Elmo negro gótico-coroado em pontas afiadas
    ctx.beginPath();
    ctx.moveTo(-22, -16);
    ctx.lineTo(-24, -36); ctx.lineTo(-12, -28);
    ctx.lineTo(0, -44);
    ctx.lineTo(12, -28); ctx.lineTo(24, -36);
    ctx.lineTo(22, -16);
    ctx.lineTo(20, 14);
    ctx.lineTo(0, 26);
    ctx.lineTo(-20, 14);
    ctx.closePath();
    const hg = ctx.createLinearGradient(-24, -40, 24, 26);
    hg.addColorStop(0, armorHi); hg.addColorStop(0.5, armorMain); hg.addColorStop(1, armorLo);
    ctx.fillStyle = hg; ctx.fill(); inkStroke(ctx, 2.4);

    // Abertura frontal angular revelando trevas abissais e maxilar esquelético!
    ctx.beginPath();
    ctx.moveTo(-15, -14); ctx.lineTo(15, -14);
    ctx.lineTo(13, 8); ctx.lineTo(8, 20); ctx.lineTo(-8, 20); ctx.lineTo(-13, 8); ctx.closePath();
    ctx.fillStyle = "#08060a"; ctx.fill(); inkStroke(ctx, 1.8);

    // Crânio / mandíbula óssea sombreada visível dentro do elmo
    ctx.fillStyle = "#949ca8";
    ctx.beginPath();
    ctx.moveTo(-10, 4); ctx.lineTo(10, 4); ctx.lineTo(7, 17); ctx.lineTo(-7, 17); ctx.closePath();
    ctx.fill();
    // Fossa nasal óssea + grade de dentes
    ctx.fillStyle = "#08060a";
    ctx.beginPath(); ctx.moveTo(0, 1); ctx.lineTo(2.4, 6); ctx.lineTo(-2.4, 6); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#08060a"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-8, 11); ctx.lineTo(8, 11); ctx.stroke();
    [-5, -1.5, 1.5, 5].forEach((dx) => { ctx.beginPath(); ctx.moveTo(dx, 8); ctx.lineTo(dx, 15); ctx.stroke(); });

    // Chamas sombrias queimando nos olhos vazios do Cavaleiro da Morte!
    [-7.5, 7.5].forEach((ex) => {
      ctx.save();
      ctx.shadowColor = flameCol; ctx.shadowBlur = 10;
      // Cauda de chama escapando para os lados
      ctx.beginPath();
      ctx.moveTo(ex, -8);
      ctx.quadraticCurveTo(ex + (ex < 0 ? -9 : 9), -12, ex + (ex < 0 ? -14 : 14), -17);
      ctx.quadraticCurveTo(ex + (ex < 0 ? -6 : 6), -6, ex, -4);
      ctx.closePath();
      ctx.fillStyle = flameCol; ctx.fill();
      // Núcleo incandescente
      ctx.beginPath(); ctx.arc(ex, -6, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = flameHi; ctx.fill();
      ctx.restore();
    });

    // Brasas flutuando ao redor do elmo
    drawSparkle(ctx, -28, -28, 3.4, flameHi);
    drawSparkle(ctx, 28, -22, 3.0, flameCol);
    ctx.restore();
  };

  cArt.registerArchetypes(ARCHETYPES, LABELS, {
    id: "creatures_pack_5_npcs_papeis",
    label: "Pack 5 Criaturas: Papéis de NPCs & Arquétipos (+20)",
    version: "7.4.0"
  });
})(window);
