/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 71: BANCADA 3 — BOMBAS & ALQUIMIA
   Arquivo: data/bancadas/bombas.js
   Dependência: data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
   Conteúdo (100% fiel ao Guia de Xyleff Págs. 216–221):
     - 11 Pólvoras Especiais (Negra, Poderosa, Refinada, Elukiana, Silente,
       Fumegante, Luz, Vermelha, Azul, Amarela, Verde)
     - 18 Bombas e suas variantes Bombinhas com CD, dano, receita e custo
     - Trava dupla: proficiência em Kit de Alquimista (ou Mestre em Bombas /
       Artífice Alquimista) + posse física do Kit no Inventário (sem o kit =
       explosão crítica automática)
     - Rolador CSPRNG de fabricação e inserção automática no Inventário
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_BANCADAS;
  if (!hub || typeof hub.registerBench !== "function") {
    console.error("LIVRO_ALMA_BANCADAS não encontrado. Carregue registro-bancadas.js antes de bombas.js.");
    return;
  }

  /* --------------------------------------------------------------------------
     1. 11 PÓLVORAS ESPECIAIS DO GUIA
     -------------------------------------------------------------------------- */
  const BOMB_POWDERS = [
    { id: "negra",     name: "Pólvora Negra",     effect: "Padrão básica. Não explode submersa." },
    { id: "poderosa",  name: "Pólvora Poderosa",  effect: "Dobra o raio da explosão e área de efeito da bomba." },
    { id: "refinada",  name: "Pólvora Refinada",  effect: "Causa dano extra igual ao nível do personagem (mesmo tipo da bomba, ou Fogo se sem dano)." },
    { id: "elukiana",  name: "Pólvora Elukiana",  effect: "Pavio queima submerso e bomba explode debaixo d'água." },
    { id: "silente",   name: "Pólvora Silente",   effect: "Pavio não produz som enquanto queima." },
    { id: "fumegante", name: "Pólvora Fumegante", effect: "Cria efeito da Bomba de Fumaça no local (ou dobra duração da Bomba de Fumaça / +2 rodadas na bombinha)." },
    { id: "luz",       name: "Pólvora de Luz",    effect: "Cria efeito da Bomba de Clarão na área (ou dobra duração)." },
    { id: "vermelha",  name: "Pólvora Vermelha",  effect: "Muda dano para Fogo (se já Fogo, +BP de dano extra)." },
    { id: "azul",      name: "Pólvora Azul",      effect: "Muda dano para Frio (se já Frio, +BP de dano extra)." },
    { id: "amarela",   name: "Pólvora Amarela",   effect: "Muda dano para Elétrico (se já Elétrico, +BP de dano extra)." },
    { id: "verde",     name: "Pólvora Verde",     effect: "Muda dano para Ácido (se já Ácido, +BP de dano extra)." }
  ];

  /* --------------------------------------------------------------------------
     2. 18 BOMBAS & BOMBINHAS DO GUIA
     -------------------------------------------------------------------------- */
  const BOMBS_DB = [
    { id: "bomba_estilhaco", name: "Bomba de Estilhaço", pricePo: 50, craftDC: 12, radiusM: 4.5, save: "DES", dmgDice: "4d6", dmgType: "Perfurante",
      recipe: "1 carga pólvora, recipiente, vidro e pregos", powderCharges: 1, herbs: {},
      effect: "4d6 Perfurante (TR DES metade).",
      bombinhaEffect: "Dano Perfurante igual ao BP em área de 1,5 m." },
    { id: "bomba_polvora", name: "Bomba de Pólvora", pricePo: 50, craftDC: 12, radiusM: 4.5, save: "DES", dmgDice: "4d6", dmgType: "Fogo", isStarterDefault: true,
      recipe: "2 cargas pólvora, recipiente", powderCharges: 2, herbs: {},
      effect: "4d6 Fogo (TR DES metade).",
      bombinhaEffect: "Usa só 1 carga pólvora; causa dano de Fogo (ou da pólvora) igual ao BP em 1,5 m." },
    { id: "bomba_fumaca", name: "Bomba de Fumaça", pricePo: 20, craftDC: 10, radiusM: 3, save: "Nenhum", dmgDice: null, dmgType: null, isStarterDefault: true,
      recipe: "1 carga pólvora, recipiente, carvão e 5 ramos Roxos (ou 1 Preto)", powderCharges: 1, herbs: { roxo: 5 },
      effect: "Esfera de fumaça opaca de 3 m por 3 rodadas (dispersa com vento ≥ 15 km/h).",
      bombinhaEffect: "Esfera de fumaça de 1,5 m por 1 rodada (+2 rodadas com Pólvora Fumegante)." },
    { id: "bomba_clarao", name: "Bomba de Clarão", pricePo: 50, craftDC: 15, radiusM: 18, save: "CON", dmgDice: null, dmgType: null,
      recipe: "1 carga pólvora, recipiente, pó de metal e salitre (ou Pedra Cegante)", powderCharges: 1, herbs: {},
      effect: "Criaturas que enxergam a até 18 m fazem TR CON ou ficam Cegas até o fim da próxima rodada.",
      bombinhaEffect: "Afeta apenas 1 criatura atingida (TR CON ou Cega)." },
    { id: "bomba_veneno", name: "Bomba de Veneno", pricePo: 100, craftDC: 15, radiusM: 4.5, save: "CON", dmgDice: "2d6", dmgType: "Veneno",
      recipe: "1 carga pólvora, recipiente, 1 Azul + 1 Roxo + 1 Amarelo", powderCharges: 1, herbs: { azul: 1, roxo: 1, amarelo: 1 },
      effect: "Nuvem opaca 1 min: 2d6 Veneno + Envenenado (repete TR no início do turno: falha = +1d6 Veneno).",
      bombinhaEffect: "+1d6 Veneno em 1,5 m (sem condição prolongada)." },
    { id: "bomba_empurrao", name: "Bomba de Empurrão", pricePo: 50, craftDC: 12, radiusM: 3, save: "FOR", dmgDice: "2d6", dmgType: "Concussão",
      recipe: "2 cargas pólvora e recipiente", powderCharges: 2, herbs: {},
      effect: "TR FOR ou 2d6 Concussão + empurrado 4,5 m para trás (sucesso = 0 dano).",
      bombinhaEffect: "Alvo único: TR FOR ou 1d4 Concussão + empurrado 1,5 m." },
    { id: "bomba_grudenta", name: "Bomba Grudenta", pricePo: 50, craftDC: 12, radiusM: 6, save: "FOR", dmgDice: null, dmgType: null,
      recipe: "1 carga pólvora, recipiente, resina e 1 ramo Verde", powderCharges: 1, herbs: { verde: 1 },
      effect: "Terreno difícil permanente + TR FOR ou Impedido (escapa com Atletismo no início do turno).",
      bombinhaEffect: "Alvo único: TR FOR ou Impedido até o fim do próximo turno dele (sem terreno difícil)." },
    { id: "bomba_sono", name: "Bomba de Sono", pricePo: 50, craftDC: 15, radiusM: 9, save: "CON", dmgDice: null, dmgType: null,
      recipe: "1 carga pólvora, recipiente e 1 ramo Azul", powderCharges: 1, herbs: { azul: 1 },
      effect: "Gás 3 rodadas (não funciona em combate acelerado): TR CON ou Inconsciente até acordar/sofrer dano.",
      bombinhaEffect: "Alvo único (fora de combate): TR CON ou Inconsciente até o início do próximo turno dele." },
    { id: "bomba_fedorenta", name: "Bomba Fedorenta", pricePo: 50, craftDC: 12, radiusM: 6, save: "CON (Bestas/Monstr.)", dmgDice: null, dmgType: null,
      recipe: "1 carga pólvora, recipiente, 2 Laranja + 1 Roxo e enxofre", powderCharges: 1, herbs: { laranja: 2, roxo: 1 },
      effect: "Nuvem 1 min: Desvantagem em ataques/testes; cheiro dura 10 min; Bestas/Monstruosidades fazem TR CON ou fogem Amedrontadas.",
      bombinhaEffect: "Alvo único impregnado por 10 min (sem nuvem; medo em Bestas/Monstruosidades funciona)." },
    { id: "bomba_acida", name: "Bomba Ácida", pricePo: 50, craftDC: 15, radiusM: 6, save: "DES", dmgDice: "4d6", dmgType: "Ácido",
      recipe: "1 carga pólvora, recipiente e 1 frasco de ácido", powderCharges: 1, herbs: {},
      effect: "4d6 Ácido (TR DES metade).",
      bombinhaEffect: "Alvo único: 2d6 Ácido (TR DES metade)." },
    { id: "bomba_oleo", name: "Bomba de Óleo", pricePo: 50, craftDC: 12, radiusM: 4.5, save: "Nenhum", dmgDice: "1d10", dmgType: "Fogo",
      recipe: "1 carga pólvora, recipiente e óleo", powderCharges: 1, herbs: {},
      effect: "Terreno difícil em chamas por 1 min: Queimando (1d10 Fogo/turno até apagar com Ação).",
      bombinhaEffect: "Alvo único: 1d4 Fogo + condição Queimando." },
    { id: "bomba_riso", name: "Bomba de Riso", pricePo: 75, craftDC: 12, radiusM: 4.5, save: "CON", dmgDice: null, dmgType: null,
      recipe: "1 carga pólvora, recipiente, 1 Vermelho + 3 Amarelos", powderCharges: 1, herbs: { vermelho: 1, amarelo: 3 },
      effect: "Nuvem transparente 1 min: TR CON ou Desvantagem em ataques/testes (repete no fim do turno; sucesso dá imunidade).",
      bombinhaEffect: "Alvo único: TR CON ou Desvantagem em ataques/testes até o fim do próximo turno dele." },
    { id: "bomba_confusao", name: "Bomba de Confusão", pricePo: 100, craftDC: 15, radiusM: 6, save: "SAB", dmgDice: null, dmgType: null,
      recipe: "1 carga pólvora, recipiente, 2 Vermelhos + 1 Preto", powderCharges: 1, herbs: { vermelho: 2, preto: 1 },
      effect: "TR SAB ou sem Reações + rola 1d10 no início do turno (1: anda aleatório d8; 2–6: nada; 7–8: ataca CaC aleatório; 9–10: age normal).",
      bombinhaEffect: "Alvo único sofre os mesmos efeitos de Confusão (repete TR SAB no fim do turno)." },
    { id: "bomba_atordoante", name: "Bomba Atordoante", pricePo: 100, craftDC: 15, radiusM: 1.5, save: "CON", dmgDice: null, dmgType: null,
      recipe: "1 carga pólvora, recipiente, pó de Quartzo de Inércia, 1 Azul + 1 Vermelho", powderCharges: 1, herbs: { azul: 1, vermelho: 1 },
      effect: "TR CON ou fica Atordoado até o início do próximo turno dele.",
      bombinhaEffect: "Alvo único: TR CON ou Atordoado até o início do próximo turno dele." },
    { id: "santa_granada", name: "A Santa Granada de Mão", pricePo: 150, craftDC: 18, radiusM: 7.5, save: "SAB", dmgDice: "7d4", dmgType: "Radiante",
      recipe: "1 carga pólvora, recipiente, pó de prata, 1 Branco e 1 Símbolo Sagrado", powderCharges: 1, herbs: { branco: 1 },
      effect: "7d4 Radiante (TR SAB metade). Corruptores/Mortos-Vivos têm Desvantagem no TR e Vulnerabilidade! Celestiais são imunes.",
      bombinhaEffect: "Alvo único: 2d4 Radiante (mesmas regras vs Corruptores, Mortos-Vivos e Celestiais)." },
    { id: "bomba_corrosao", name: "Bomba de Corrosão", pricePo: 100, craftDC: 15, radiusM: 1.5, save: "DES", dmgDice: "4d6", dmgType: "Ácido",
      recipe: "1 carga pólvora, recipiente e lodo de Limo Cinzento", powderCharges: 1, herbs: {},
      effect: "TR DES ou todos equipamentos metálicos não mágicos sofrem −1 cumulativo (−5 destrói!). Criaturas de metal sofrem 4d6 Ácido.",
      bombinhaEffect: "Afeta apenas 1 objeto metálico não mágico (−1 de penalidade)." },
    { id: "bomba_necrotica", name: "Bomba Necrótica", pricePo: 75, craftDC: 18, radiusM: 6, save: "CON", dmgDice: "4d6", dmgType: "Necrótico",
      recipe: "1 carga pólvora, recipiente, pó de osso de Necromante, 1 Preto + 1 Roxo", powderCharges: 1, herbs: { preto: 1, roxo: 1 },
      effect: "TR CON ou 4d6 Necrótico + não pode recuperar PV até início do próximo turno (sucesso = metade e cura normal).",
      bombinhaEffect: "Alvo único: TR CON ou 2d6 Necrótico + bloqueio de cura por 1 turno (sucesso = metade)." },
    { id: "bomba_eletricidade", name: "Bomba de Eletricidade", pricePo: 75, craftDC: 15, radiusM: 6, save: "CON", dmgDice: "4d6", dmgType: "Elétrico",
      recipe: "1 carga pólvora, recipiente, pó de cobre e pó de Elementium Elétrico", powderCharges: 1, herbs: {},
      effect: "Atinge apenas quem veste/empunha metal: TR CON ou 4d6 Elétrico + sem Reações até início do próximo turno (sucesso = metade).",
      bombinhaEffect: "Alvo único com metal: TR CON ou 1d4 Elétrico + sem Reações (sucesso = metade)." }
  ];

  const BOMBS_BY_ID = {};
  BOMBS_DB.forEach((b) => { BOMBS_BY_ID[b.id] = b; });

  /* --------------------------------------------------------------------------
     3. ACESSO, CÁLCULO DE CD DE ARREMESSO & FABRICAÇÃO CSPRNG
     -------------------------------------------------------------------------- */
  function checkBombsAccess(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const reasons = [];
    if (!p || !p.character) return { ok: false, hasProf: false, hasPhys: false, reasons: ["Selecione um personagem."] };

    const hasProf = hub.hasToolProficiency(p, "suprimentos_alquimista") ||
      (hub.getClassLevel(p, "artifice") >= 1 && hub.hasToolProficiency(p, "ferramentas_funileiro"));
    const hasPhys = hub.hasPhysicalToolInInventory(p, "suprimentos_alquimista") ||
      (hub.getClassLevel(p, "artifice") >= 1 && hub.hasPhysicalToolInInventory(p, "ferramentas_funileiro"));

    if (!hasProf) reasons.push("Exige proficiência em Kit de Alquimista (ou Talento Mestre em Bombas / Artífice).");
    if (opts.checkInventory !== false && !hasPhys) reasons.push("Você precisa portar um Kit de Alquimista no Inventário (sem ele, a bomba explode!).");
    return { ok: reasons.length === 0, hasProf, hasPhys, requiredToolId: "suprimentos_alquimista", reasons };
  }

  function getBombThrowDC(profile) {
    const p = hub.getProfile(profile);
    const attrs = hub.getEffectiveAttrs(p);
    const bp = hub.getBP(p);
    const hasMaster = hub.hasFeatId(p, "mestre_em_bombas");
    // Base 8 + DES/INT + BP se Mestre em Bombas (ou proficiente em Alquimista)
    const bestMod = Math.max(hub.getMod(attrs.DES), hub.getMod(attrs.INT));
    return 8 + bestMod + (hasMaster ? bp : 0);
  }

  function rollBombCraft(bombId, intMod, bp, isProficient, hasAlchemistKit, profileOverride) {
    const bomb = BOMBS_BY_ID[bombId] || BOMBS_DB[0];
    if (profileOverride && !hub.isGmUnlocked()) {
      const check = hub.canCraftRecipe("bombas", bomb.id, profileOverride, { checkStock: false });
      if (!check.ok) {
        return { ok: false, bomb, d20: null, total: 0, success: false, exploded: false, reason: check.reasons.join(" • ") };
      }
    }
    if (!hasAlchemistKit) {
      return {
        ok: true, bomb, d20: 1, total: 1, success: false, exploded: true,
        reason: "Sem Kit de Alquimista = Falha Crítica automática! A bomba explode em suas mãos!"
      };
    }

    const d20 = hub.rollDie(20);
    const total = d20 + (Number(intMod) || 0) + (isProficient ? (Number(bp) || 2) : 0);
    const success = d20 === 20 || (d20 !== 1 && total >= bomb.craftDC);
    const exploded = !success && (!isProficient || d20 === 1);

    return {
      ok: true,
      bomb,
      d20,
      total,
      success,
      exploded,
      reason: success
        ? `💣 Sucesso (${total} vs CD ${bomb.craftDC})! ${bomb.name} fabricada.`
        : (exploded
          ? `💥 EXPLODIU NAS MÃOS! (d20=${d20}, total ${total} vs CD ${bomb.craftDC}) — componentes perdidos e você sofre os efeitos!`
          : `⚠️ Falha segura (${total} vs CD ${bomb.craftDC}) — sua proficiência evitou a explosão, mas os componentes foram perdidos.`)
    };
  }

  function executeCraftBomb(bombId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    const bomb = BOMBS_BY_ID[bombId];
    if (!p || !st || !bomb) return { ok: false, reason: "Bomba ou perfil inválido." };

    const chk = hub.canCraftRecipe("bombas", bomb.id, p, opts);
    if (!chk.ok && !hub.isGmUnlocked()) {
      return { ok: false, reason: chk.reasons.join(" • ") };
    }

    const isBombinha = Boolean(opts.isBombinha);
    const powder = BOMB_POWDERS.find((x) => x.id === opts.powderId) || BOMB_POWDERS[0];
    const craftPo = Math.max(1, Math.round((bomb.pricePo * (isBombinha ? 0.25 : 0.5)) * 100) / 100);

    if (!opts.freeCost) {
      const pay = st.spendMoney(craftPo, "po", { profile: p, reason: "bancada:bomba" });
      if (!pay.ok) return { ok: false, reason: pay.reason };
    }
    if (opts.consumeStock !== false && bomb.herbs && Object.keys(bomb.herbs).length) {
      const sp = hub.consumeHerbStock(p, bomb.herbs, opts);
      if (!sp.ok) {
        if (!opts.freeCost) st.addMoney(craftPo, "po", { profile: p, reason: "bancada:bomba-refund" });
        return { ok: false, reason: sp.reason };
      }
    }

    const attrs = hub.getEffectiveAttrs(p);
    const access = checkBombsAccess(p, opts);
    const res = rollBombCraft(
      bomb.id,
      hub.getMod(attrs.INT),
      hub.getBP(p),
      access.hasProf || hub.isGmUnlocked(),
      access.hasPhys || hub.isGmUnlocked(),
      null
    );

    let created = null;
    if (res.success) {
      const label = `${isBombinha ? "Bombinha: " : ""}${bomb.name}${powder.id !== "negra" ? ` (${powder.name})` : ""}`;
      created = st.addItemToInventory({
        name: label,
        category: "bomb",
        subType: isBombinha ? "bombinha" : "bomba",
        bombId: bomb.id,
        powderId: powder.id,
        qty: 1,
        weightKg: isBombinha ? 0.15 : 0.5,
        valuePo: isBombinha ? Math.round(bomb.pricePo * 0.5) : bomb.pricePo,
        containerId: "cont_cinto",
        desc: `${isBombinha ? bomb.bombinhaEffect : bomb.effect}${powder.id !== "negra" ? ` • ${powder.name}: ${powder.effect}` : ""}`
      }, p);
      st.save("bancada:bomba-criada");
    } else {
      st.save("bancada:bomba-falha");
    }

    return Object.assign({}, res, { costPo: craftPo, item: created, powder, isBombinha });
  }

  /* --------------------------------------------------------------------------
     4. REGISTRO NA CENTRAL DE BANCADAS & COMPATIBILIDADE `LIVRO_ALMA_SISTEMAS`
     -------------------------------------------------------------------------- */
  hub.registerRecipeDomain("bombas", {
    label: "Bombas & Pólvoras",
    catalog: BOMBS_DB,
    byId: BOMBS_BY_ID,
    starterDefaults: ["bomba_polvora", "bomba_fumaca"],
    benchKey: "bombas",
    computeAllowance(prof) {
      const access = checkBombsAccess(prof, { checkInventory: false });
      if (!access.ok) return { eligible: false, totalFreePicks: 0, nonDefaultKnown: 0, remainingFreePicks: 0, allKnownByClass: false };
      const attrs = hub.getEffectiveAttrs(prof);
      const milestones = [5, 9, 13, 17].filter((m) => hub.getTotalLevel(prof) >= m).length;
      const spec = (hub.getClassLevel(prof, "artifice") >= 1 || hub.hasFeatId(prof, "mestre_em_bombas")) ? 2 : 0;
      const total = Math.max(1, 1 + hub.getMod(attrs.INT)) + spec + milestones;
      const defaults = ["bomba_polvora", "bomba_fumaca"];
      const known = hub.getKnownRecipes("bombas", prof);
      const nonDef = known.filter((id) => !defaults.includes(id)).length;
      return { eligible: true, totalFreePicks: total, nonDefaultKnown: nonDef, remainingFreePicks: Math.max(0, total - nonDef), allKnownByClass: false };
    }
  });

  const BOMBAS_API = {
    name: "Bancada de Bombas & Alquimia",
    icon: "💣",
    order: 4,
    requiredToolIds: ["suprimentos_alquimista", "ferramentas_funileiro"],
    BOMB_POWDERS,
    BOMBS_DB,
    BOMBS_BY_ID,
    checkAccess: checkBombsAccess,
    getBombThrowDC,
    rollBombCraft,
    executeCraftBomb
  };

  hub.registerBench("bombas", BOMBAS_API);

  Object.assign(hub, {
    BOMB_POWDERS,
    BOMBS_DB,
    BOMBS_BY_ID,
    canAccessBombsBench: checkBombsAccess,
    getBombThrowDC,
    rollBombCraft
  });

  global.LIVRO_ALMA_BOMBAS = BOMBAS_API;
})(window);
