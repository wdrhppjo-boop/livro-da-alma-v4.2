/* ============================================================================
   LIVRO DA ALMA v7.0 — ADENDO 1.5A: BANCADA DO XAMÃ (MÓDULO DEDICADO)
   Arquivo: data/bancadas/xama.js
   Exportação Global: window.LIVRO_ALMA_XAMA
   Retrocompatibilidade: mescla métodos em window.LIVRO_ALMA_ARTIFICE_XAMA
   Dependência: data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
   Conteúdo Integral (Xamã — Guia Xyleff):
     - 30 Conjurações Herbáceas (Nv. 1–11) com consumo real de Ramos
     - 22 Arcanos Maiores do Tarô (Apostador Sombrio) com log na Central 5.5e
     - 6 Possessões dos Orixás (1d6 • 1d4 horas) com log na Central 5.5e
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_BANCADAS;
  if (!hub || typeof hub.registerBench !== "function") {
    console.error("LIVRO_ALMA_BANCADAS não encontrado. Carregue registro-bancadas.js antes de xama.js.");
    return;
  }

  /* --------------------------------------------------------------------------
     1. 30 CONJURAÇÕES HERBÁCEAS, 22 ARCANOS DO TARÔ & 6 POSSESSÕES DOS ORIXÁS
     -------------------------------------------------------------------------- */
  const SHAMAN_HERB_CASTS = [
    { id: "sh_visao_magica",    name: "Visão Mágica (Detectar Magia)",        minLvl: 1,  reqClass: "xama", ingredients: { amarelo: 1, roxo: 1 } },
    { id: "sh_falar_animais",   name: "Falar com Animais",                    minLvl: 1,  reqClass: "xama", ingredients: { verde: 2 } },
    { id: "sh_purificar",       name: "Purificar Alimentos",                  minLvl: 1,  reqClass: "xama", ingredients: { laranja: 1, roxo: 1 } },
    { id: "sh_agilidade",       name: "Agilidade (Passos Longos)",            minLvl: 1,  reqClass: "xama", ingredients: { vermelho: 1 } },
    { id: "sh_recuo",           name: "Recuo Acelerado",                      minLvl: 1,  reqClass: "xama", ingredients: { vermelho: 1 } },
    { id: "sh_amizade_animal",  name: "Amizade Animal",                       minLvl: 1,  reqClass: "xama", ingredients: { amarelo: 2 } },
    { id: "sh_nevoa",           name: "Névoa Obscurecente",                   minLvl: 1,  reqClass: "xama", ingredients: { roxo: 2 } },
    { id: "sh_salto",           name: "Salto",                                minLvl: 1,  reqClass: "xama", ingredients: { vermelho: 1 } },
    { id: "sh_eliminar_veneno", name: "Proteção contra Veneno",               minLvl: 3,  reqClass: "xama", ingredients: { roxo: 1, vermelho: 1, branco: 1 } },
    { id: "sh_passos_pegadas",  name: "Passos sem Pegadas",                   minLvl: 3,  reqClass: "xama", ingredients: { azul: 1, laranja: 2 } },
    { id: "sh_pele_arvore",     name: "Pele de Árvore",                       minLvl: 3,  reqClass: "xama", ingredients: { roxo: 2, vermelho: 1 } },
    { id: "sh_rest_menor",      name: "Restauração Menor",                    minLvl: 3,  reqClass: "xama", ingredients: { amarelo: 2, azul: 1 } },
    { id: "sh_acalmar",         name: "Acalmar Emoções",                      minLvl: 3,  reqClass: "xama", ingredients: { verde: 5 } },
    { id: "sh_boca_encantada",  name: "Boca Encantada",                       minLvl: 3,  reqClass: "xama", ingredients: { vermelho: 1, verde: 2 } },
    { id: "sh_loc_animais",     name: "Localizar Animais ou Plantas",         minLvl: 3,  reqClass: "xama", ingredients: { diff3: 1 } },
    { id: "sh_repouso",         name: "Repouso Tranquilo",                    minLvl: 3,  reqClass: "xama", ingredients: { azul: 1, laranja: 1 } },
    { id: "sh_ver_invisivel",   name: "Ver o Invisível",                      minLvl: 3,  reqClass: "xama", ingredients: { laranja: 1, roxo: 1, azul: 1 } },
    { id: "sh_zona_verdade",    name: "Zona da Verdade",                      minLvl: 3,  reqClass: "xama", ingredients: { vermelho: 1, azul: 1 } },
    { id: "sh_prot_energia",    name: "Proteção contra Energia",              minLvl: 5,  reqClass: "xama", ingredients: { branco: 2, preto: 2 } },
    { id: "sh_dific_detec",     name: "Dificultar Detecção",                  minLvl: 5,  reqClass: "xama", ingredients: { branco: 2, vermelho: 2, azul: 2 } },
    { id: "sh_falar_mortos",    name: "Falar com os Mortos",                  minLvl: 5,  reqClass: "xama", ingredients: { preto: 2, vermelho: 2, azul: 2 } },
    { id: "sh_idiomas",         name: "Idiomas",                              minLvl: 5,  reqClass: "xama", ingredients: { vermelho: 3, azul: 3 } },
    { id: "sh_enviar_msg",      name: "Enviar Mensagem",                      minLvl: 5,  reqClass: "xama", ingredients: { laranja: 2, roxo: 2, verde: 2, amarelo: 2 } },
    { id: "sh_mov_livre",       name: "Movimentação Livre",                   minLvl: 7,  reqClass: "xama", ingredients: { laranja: 2, roxo: 2, verde: 2, amarelo: 2, vermelho: 2, azul: 2 } },
    { id: "sh_prot_morte",      name: "Proteção contra a Morte",              minLvl: 7,  reqClass: "xama", ingredients: { laranja: 1, roxo: 1, verde: 1, amarelo: 1, branco: 2, preto: 2 } },
    { id: "sh_terreno_aluc",    name: "Terreno Alucinógeno",                  minLvl: 7,  reqClass: "xama", ingredients: { vermelho: 2, azul: 2, branco: 2, preto: 2 } },
    { id: "sh_pele_pedra",      name: "Pele de Pedra",                        minLvl: 9,  reqClass: "xama", ingredients: { branco: 3, roxo: 2, azul: 2 } },
    { id: "sh_lig_telepatica",  name: "Ligação Telepática",                   minLvl: 9,  reqClass: "xama", ingredients: { amarelo: 2, verde: 2, laranja: 2, roxo: 2, vermelho: 2, azul: 2, branco: 2, preto: 2 } },
    { id: "sh_comunhao_nat",    name: "Comunhão com a Natureza",              minLvl: 9,  reqClass: "xama", ingredients: { amarelo: 2, verde: 2, laranja: 2, roxo: 2, vermelho: 2, azul: 2, branco: 2, preto: 2 } },
    { id: "sh_sonho",           name: "Sonho",                                minLvl: 11, reqClass: "xama", ingredients: { amarelo: 3, verde: 3, laranja: 3, roxo: 3, vermelho: 3, azul: 3, branco: 3, preto: 3 } }
  ];

  const TAROT_CARDS = [
    { n: 1,  name: "O Louco",             meaning: "Novos começos, inocência, aventura, potencial ilimitado." },
    { n: 2,  name: "O Mago",              meaning: "Habilidade, ação, poder, realização de mudanças." },
    { n: 3,  name: "A Suma Sacerdotisa",  meaning: "Sabedoria, mistério, intuição, conhecimentos ocultos." },
    { n: 4,  name: "A Imperatriz",        meaning: "Fertilidade, abundância, crescimento, energia criadora." },
    { n: 5,  name: "O Imperador",         meaning: "Autoridade, estrutura, controle, liderança firme." },
    { n: 6,  name: "O Hierofante",        meaning: "Tradição, conformidade, espiritualidade, normas sociais." },
    { n: 7,  name: "Os Amantes",          meaning: "União, escolha, harmonia, conexões profundas." },
    { n: 8,  name: "A Carruagem",         meaning: "Vontade, vitória, controle, superação de obstáculos." },
    { n: 9,  name: "A Justiça",           meaning: "Equilíbrio, justiça, verdade, consequências das ações." },
    { n: 10, name: "O Eremita",           meaning: "Solidão, introspecção, busca espiritual, conhecimento interior." },
    { n: 11, name: "A Roda da Fortuna",   meaning: "Sorte, mudança, ciclos, virada da sorte." },
    { n: 12, name: "A Força",             meaning: "Coragem, compaixão, influência, força interior." },
    { n: 13, name: "O Enforcado",         meaning: "Sacrifício, suspensão, nova perspectiva, renúncia." },
    { n: 14, name: "A Morte",             meaning: "Transformação, fim, renascimento, mudanças profundas." },
    { n: 15, name: "A Temperança",        meaning: "Moderação, equilíbrio, harmonia, paz interior." },
    { n: 16, name: "O Diabo",             meaning: "Tentação, escravidão, materialismo, advertência." },
    { n: 17, name: "A Torre",             meaning: "Destruição, revelação, mudança drástica, clareza." },
    { n: 18, name: "A Estrela",           meaning: "Esperança, inspiração, renovação, guia espiritual." },
    { n: 19, name: "A Lua",               meaning: "Ilusão, medo, intuição, confiança nos instintos." },
    { n: 20, name: "O Sol",               meaning: "Sucesso, celebração, alegria, reconhecimento." },
    { n: 21, name: "O Julgamento",        meaning: "Renascimento, julgamento, redenção, aprendizado." },
    { n: 22, name: "O Mundo",             meaning: "Conclusão, realização, totalidade, plenitude." }
  ];

  const ORIXA_POSSESSIONS = [
    { d6: 1, name: "Orixás Primordiais",                 effect: "Resistência a todos os tipos de dano (1d4 horas)." },
    { d6: 2, name: "Orixás Elementais",                  effect: "Imunidade a Fogo, Frio, Elétrico e Ácido (1d4 horas)." },
    { d6: 3, name: "Orixás da Sabedoria e Conhecimento", effect: "Ganha Visão Verdadeira (1d4 horas)." },
    { d6: 4, name: "Orixás da Emoção e Personalidade",   effect: "Imune a Amedrontado e Enfeitiçado (1d4 horas)." },
    { d6: 5, name: "Orixás da Natureza e Animais",       effect: "+10 de dano em todos os ataques (1d4 horas)." },
    { d6: 6, name: "Orixás da Vida e da Morte",          effect: "Se morrer durante o efeito (1d4 horas), revive após 1 semana." }
  ];

  /* --------------------------------------------------------------------------
     2. VALIDADORES DE ACESSO, PREPARO & ROLADORES CSPRNG
     -------------------------------------------------------------------------- */
  function checkShamanHerbsAccess(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const reasons = [];
    if (!p || !p.character) return { ok: false, hasProf: false, hasPhys: false, xamaLvl: 0, reasons: ["Selecione um personagem."] };
    const xamaLvl = hub.getClassLevel(p, "xama");
    const hasPhys = hub.hasPhysicalToolInInventory(p, "kit_herbalismo");
    if (xamaLvl < 2) reasons.push("Exclusivo da classe Xamã (Nv. 2+).");
    if (opts.checkInventory !== false && !hasPhys) reasons.push("Você precisa portar um Kit de Herbalismo no Inventário.");
    return { ok: reasons.length === 0, hasProf: xamaLvl >= 2, hasPhys, xamaLvl, requiredToolId: "kit_herbalismo", reasons };
  }

  function getEligibleShamanCasts(profile, options) {
    const opts = options || {};
    const xamaLvl = hub.getClassLevel(profile, "xama");
    if (opts.includeLocked || hub.isGmUnlocked()) return SHAMAN_HERB_CASTS.slice();
    if (xamaLvl < 2) return [];
    return SHAMAN_HERB_CASTS.filter((c) => xamaLvl >= (Number(c.minLvl) || 1));
  }

  function prepareShamanHerbCast(castId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    const cast = SHAMAN_HERB_CASTS.find((c) => c.id === castId);
    if (!p || !st || !cast) return { ok: false, reason: "Conjuração Herbácea inválida." };

    const access = checkShamanHerbsAccess(p, opts);
    if (!access.ok && !hub.isGmUnlocked()) return { ok: false, reason: access.reasons.join(" • ") };
    if (!hub.isGmUnlocked() && access.xamaLvl < cast.minLvl) {
      return { ok: false, reason: `Exige Xamã Nv. ${cast.minLvl}+.` };
    }

    if (opts.consumeStock !== false) {
      const sp = hub.consumeHerbStock(p, cast.ingredients, opts);
      if (!sp.ok) return { ok: false, reason: sp.reason };
    }

    const item = st.addItemToInventory({
      name: `Conjuração Herbácea: ${cast.name}`,
      category: "consumable",
      subType: "shaman_herb",
      qty: 1,
      weightKg: 0.1,
      valuePo: 10,
      containerId: "cont_cinto",
      desc: `[Xamã • 1× sem gastar espaço de magia] ${cast.name}.`
    }, p);

    st.save("bancada:xama-herb");
    return { ok: true, cast, item, summary: `🍃 Preparou Conjuração Herbácea: ${cast.name}!` };
  }

  function rollTarotCard() {
    const idx = hub.rollDie(22) - 1;
    const card = TAROT_CARDS[idx] || TAROT_CARDS[0];
    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.recordExternalRoll === "function") {
      global.LIVRO_ALMA_DICE.recordExternalRoll({
        label: `Tarô: #${card.n} ${card.name}`,
        source: "Bancada Xamã",
        expression: "1d22",
        total: card.n,
        breakdown: `${card.name} — ${card.meaning}`
      });
    }
    return card;
  }

  function rollOrixaPossession() {
    const d6 = hub.rollDie(6);
    const hours = hub.rollDie(4);
    const orixa = ORIXA_POSSESSIONS.find((o) => o.d6 === d6) || ORIXA_POSSESSIONS[0];
    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.recordExternalRoll === "function") {
      global.LIVRO_ALMA_DICE.recordExternalRoll({
        label: `Possessão: ${orixa.name}`,
        source: "Bancada Xamã",
        expression: "1d6 / 1d4h",
        total: d6,
        breakdown: `${orixa.name} (${hours}h) — ${orixa.effect}`
      });
    }
    return Object.assign({ hours }, orixa);
  }

  /* --------------------------------------------------------------------------
     3. REGISTRO NA CENTRAL DE BANCADAS & EXPORTAÇÕES RETROCOMPATÍVEIS
     -------------------------------------------------------------------------- */
  const XAMA_API = {
    VERSION: "7.0.0",
    name: "Bancada do Xamã",
    icon: "🍃",
    order: 9,
    requiredToolIds: ["kit_herbalismo"],
    SHAMAN_HERB_CASTS,
    TAROT_CARDS,
    ORIXA_POSSESSIONS,
    checkAccess: checkShamanHerbsAccess,
    checkShamanHerbsAccess,
    getEligibleShamanCasts,
    prepareShamanHerbCast,
    rollTarotCard,
    rollOrixaPossession
  };

  hub.registerBench("xama", XAMA_API);

  Object.assign(hub, {
    SHAMAN_HERB_CASTS,
    TAROT_CARDS,
    ORIXA_POSSESSIONS,
    canAccessShamanHerbsBench: checkShamanHerbsAccess,
    getEligibleShamanCasts,
    rollTarotCard,
    rollOrixaPossession
  });

  global.LIVRO_ALMA_XAMA = XAMA_API;
  global.LIVRO_ALMA_ARTIFICE_XAMA = Object.assign(global.LIVRO_ALMA_ARTIFICE_XAMA || {}, XAMA_API);
})(window);
