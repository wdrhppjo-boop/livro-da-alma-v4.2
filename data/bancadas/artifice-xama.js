/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 74: BANCADA 6 — ARTÍFICE & XAMÃ
   Arquivo: data/bancadas/artifice-xama.js
   Dependência: data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
   Conteúdo:
     - Artífice 5.5e: 31 Itens de Funileiro, 55 Planos de Replicação (incluindo
       Mochila de Carga 450 kg) e 6 Elixires Experimentais (Alquimista)
     - Xamã (Guia Xyleff): 30 Conjurações Herbáceas (Nv. 1–11), 22 Arcanos do
       Tarô (Apostador Sombrio) e 6 Possessões dos Orixás (d6)
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_BANCADAS;
  if (!hub || typeof hub.registerBench !== "function") {
    console.error("LIVRO_ALMA_BANCADAS não encontrado. Carregue registro-bancadas.js antes de artifice-xama.js.");
    return;
  }

  /* --------------------------------------------------------------------------
     1. XAMÃ — 30 CONJURAÇÕES HERBÁCEAS, 22 ARCANOS DO TARÔ & 6 ORIXÁS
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
     2. ARTÍFICE 5.5e — FUNILEIRO (31), PLANOS (55 — MOCHILA 450 KG) & ELIXIRES
     -------------------------------------------------------------------------- */
  const ARTIFICER_TINKER_ITEMS = [
    "Esferas de Metal", "Cesta", "Saco de Dormir", "Sino", "Cobertor", "Roldana e Moitão",
    "Garrafa de Vidro", "Balde", "Estrepes", "Vela", "Pé de Cabra", "Frasco",
    "Gancho de Escalada", "Armadilha de Caça", "Jarra", "Lâmpada", "Algemas", "Rede",
    "Óleo", "Papel", "Pergaminho", "Vara", "Bolsa", "Corda", "Saco", "Pá",
    "Pinos de Ferro", "Barbante", "Caixa de Fogo", "Tocha", "Ampola"
  ];

  const ARTIFICER_PLANS = [
    // Nv. 2+
    { id: "plan_jarra_alquimia",     minLvl: 2,  minLevel: 2,  name: "Jarra de Alquimia", attune: false },
    { id: "plan_mochila_carga",      minLvl: 2,  minLevel: 2,  name: "Mochila de Carga (450 kg — Dobro da Mesa)", baseName: "Mochila de Carga", capacityKg: 450, attune: false },
    { id: "plan_chapeu_resp",        minLvl: 2,  minLevel: 2,  name: "Chapéu de Respiração Aquática", attune: false },
    { id: "plan_item_comum",         minLvl: 2,  minLevel: 2,  name: "Item Mágico Comum (não Poção/Pergaminho)", attune: false },
    { id: "plan_oculos_noite",       minLvl: 2,  minLevel: 2,  name: "Óculos da Noite", attune: false },
    { id: "plan_ferramenta_mult",    minLvl: 2,  minLevel: 2,  name: "Ferramenta Múltipla", attune: true },
    { id: "plan_tiro_repetidor",     minLvl: 2,  minLevel: 2,  name: "Tiro Repetidor (+1, munição infinita)", attune: true },
    { id: "plan_arma_retornavel",    minLvl: 2,  minLevel: 2,  name: "Arma Retornável (+1)", attune: false },
    { id: "plan_corda_escalada",     minLvl: 2,  minLevel: 2,  name: "Corda de Escalada", attune: false },
    { id: "plan_pedras_envio",       minLvl: 2,  minLevel: 2,  name: "Pedras de Envio", attune: false },
    { id: "plan_escudo_1",           minLvl: 2,  minLevel: 2,  name: "Escudo, +1", attune: false },
    { id: "plan_varinha_detect",     minLvl: 2,  minLevel: 2,  name: "Varinha de Detecção de Magia", attune: false },
    { id: "plan_varinha_segredos",   minLvl: 2,  minLevel: 2,  name: "Varinha de Segredos", attune: false },
    { id: "plan_varinha_guerra_1",   minLvl: 2,  minLevel: 2,  name: "Varinha do Mago de Guerra, +1", attune: true },
    { id: "plan_arma_1",             minLvl: 2,  minLevel: 2,  name: "Arma, +1", attune: false },
    { id: "plan_faixas_1",           minLvl: 2,  minLevel: 2,  name: "Faixas de Poder Desarmado, +1", attune: false },
    // Nv. 6+
    { id: "plan_armadura_1",         minLvl: 6,  minLevel: 6,  name: "Armadura, +1", attune: false },
    { id: "plan_botas_elficas",      minLvl: 6,  minLevel: 6,  name: "Botas Élficas", attune: false },
    { id: "plan_botas_sinuoso",      minLvl: 6,  minLevel: 6,  name: "Botas do Caminho Sinuoso", attune: true },
    { id: "plan_manto_elfico",       minLvl: 6,  minLevel: 6,  name: "Manto Élfico", attune: true },
    { id: "plan_manto_manta",        minLvl: 6,  minLevel: 6,  name: "Manto da Raia Manta", attune: true },
    { id: "plan_arma_ofuscante",     minLvl: 6,  minLevel: 6,  name: "Arma Ofuscante (+1, 4 cargas Cegar)", attune: true },
    { id: "plan_olhos_encant",       minLvl: 6,  minLevel: 6,  name: "Olhos do Encantamento", attune: true },
    { id: "plan_olhos_visao",        minLvl: 6,  minLevel: 6,  name: "Olhos da Visão Minuciosa", attune: false },
    { id: "plan_luvas_ladinagem",    minLvl: 6,  minLevel: 6,  name: "Luvas de Ladinagem", attune: false },
    { id: "plan_elmo_vigilancia",    minLvl: 6,  minLevel: 6,  name: "Elmo da Vigilância (Vant. Iniciativa)", attune: false },
    { id: "plan_lanterna_rev",       minLvl: 6,  minLevel: 6,  name: "Lanterna da Revelação", attune: false },
    { id: "plan_afiador_mental",     minLvl: 6,  minLevel: 6,  name: "Afiador Mental (4 cargas Concentração)", attune: true },
    { id: "plan_colar_adaptacao",    minLvl: 6,  minLevel: 6,  name: "Colar de Adaptação", attune: true },
    { id: "plan_flautas_assomb",     minLvl: 6,  minLevel: 6,  name: "Flautas da Assombração", attune: false },
    { id: "plan_escudo_repulsao",    minLvl: 6,  minLevel: 6,  name: "Escudo de Repulsão (+1, 4 cargas empurrar)", attune: false },
    { id: "plan_anel_natacao",       minLvl: 6,  minLevel: 6,  name: "Anel de Natação", attune: false },
    { id: "plan_anel_agua",          minLvl: 6,  minLevel: 6,  name: "Anel de Caminhar sobre a Água", attune: false },
    { id: "plan_escudo_sentinela",   minLvl: 6,  minLevel: 6,  name: "Escudo Sentinela", attune: false },
    { id: "plan_anel_recarregador",  minLvl: 6,  minLevel: 6,  name: "Anel Recarregador de Magia (até 3º)", attune: true },
    { id: "plan_varinha_misseis",    minLvl: 6,  minLevel: 6,  name: "Varinha de Mísseis Mágicos", attune: false },
    { id: "plan_varinha_teia",       minLvl: 6,  minLevel: 6,  name: "Varinha de Teia", attune: true },
    { id: "plan_arma_alerta",        minLvl: 6,  minLevel: 6,  name: "Arma de Alerta", attune: true },
    // Nv. 10+
    { id: "plan_armadura_res",       minLvl: 10, minLevel: 10, name: "Armadura de Resistência", attune: true },
    { id: "plan_adaga_veneno",       minLvl: 10, minLevel: 10, name: "Adaga de Veneno", attune: false },
    { id: "plan_cota_elfica",        minLvl: 10, minLevel: 10, name: "Cota de Malha Élfica", attune: false },
    { id: "plan_anel_queda",         minLvl: 10, minLevel: 10, name: "Anel de Queda Suave", attune: true },
    { id: "plan_anel_salto",         minLvl: 10, minLevel: 10, name: "Anel de Salto", attune: true },
    { id: "plan_anel_mental",        minLvl: 10, minLevel: 10, name: "Anel de Proteção Mental", attune: true },
    { id: "plan_escudo_2",           minLvl: 10, minLevel: 10, name: "Escudo, +2", attune: false },
    { id: "plan_maravilhoso_inc",    minLvl: 10, minLevel: 10, name: "Item Maravilhoso Incomum", attune: true },
    { id: "plan_varinha_guerra_2",   minLvl: 10, minLevel: 10, name: "Varinha do Mago de Guerra, +2", attune: true },
    { id: "plan_arma_2",             minLvl: 10, minLevel: 10, name: "Arma, +2", attune: false },
    { id: "plan_faixas_2",           minLvl: 10, minLevel: 10, name: "Faixas de Poder Desarmado, +2", attune: false },
    // Nv. 14+
    { id: "plan_armadura_2",         minLvl: 14, minLevel: 14, name: "Armadura, +2", attune: false },
    { id: "plan_escudo_flechas",     minLvl: 14, minLevel: 14, name: "Escudo Apanhador de Flechas", attune: true },
    { id: "plan_lingua_flamejante",  minLvl: 14, minLevel: 14, name: "Língua Flamejante", attune: true },
    { id: "plan_maravilhoso_raro",   minLvl: 14, minLevel: 14, name: "Item Maravilhoso Raro", attune: true },
    { id: "plan_anel_acao_livre",    minLvl: 14, minLevel: 14, name: "Anel de Ação Livre", attune: true },
    { id: "plan_anel_protecao",      minLvl: 14, minLevel: 14, name: "Anel de Proteção", attune: true },
    { id: "plan_anel_ariete",        minLvl: 14, minLevel: 14, name: "Anel do Aríete", attune: true }
  ];

  const PLANS_BY_ID = {};
  ARTIFICER_PLANS.forEach((p) => { PLANS_BY_ID[p.id] = p; });

  const ALCHEMIST_ELIXIRS = [
    { d6: 1, name: "Cura",        effect: "Recupera 2d8 + INT PV (3d8 Nv.9, 4d8 Nv.15)." },
    { d6: 2, name: "Agilidade",   effect: "+3 m deslocamento por 1h (+4,5 m Nv.9, +6 m Nv.15)." },
    { d6: 3, name: "Resiliência", effect: "+1 na CA por 10 min (1h Nv.9, 8h Nv.15)." },
    { d6: 4, name: "Ousadia",     effect: "+1d4 em jogadas de ataque e TR por 1 min (10 min Nv.9, 1h Nv.15)." },
    { d6: 5, name: "Voo",         effect: "Deslocamento de Voo 3 m por 10 min (6 m Nv.9, 9 m Nv.15)." },
    { d6: 6, name: "Escolha",     effect: "Você escolhe qualquer um dos 5 efeitos acima!" }
  ];

  /* --------------------------------------------------------------------------
     3. VALIDADORES DE ACESSO, LIMITES & ROLADORES CSPRNG
     -------------------------------------------------------------------------- */
  function checkArtificerAccess(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const reasons = [];
    if (!p || !p.character) return { ok: false, hasProf: false, hasPhys: false, artLvl: 0, reasons: ["Selecione um personagem."] };
    const artLvl = hub.getClassLevel(p, "artifice");
    const hasPhys = hub.hasPhysicalToolInInventory(p, "ferramentas_funileiro");
    if (artLvl < 1) reasons.push("Exclusivo da classe Artífice.");
    if (opts.checkInventory !== false && !hasPhys) reasons.push("Você precisa portar Ferramentas de Funileiro no Inventário.");
    return { ok: reasons.length === 0, hasProf: artLvl >= 1, hasPhys, artLvl, requiredToolId: "ferramentas_funileiro", reasons };
  }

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

  function checkCombinedAccess(profile, options) {
    const a = checkArtificerAccess(profile, options);
    const x = checkShamanHerbsAccess(profile, options);
    if (a.ok) return Object.assign({}, a, { xamaLvl: x.xamaLvl });
    if (x.ok) return Object.assign({}, x, { artLvl: a.artLvl });
    return {
      ok: false,
      hasProf: a.hasProf || x.hasProf,
      hasPhys: a.hasPhys || x.hasPhys,
      artLvl: a.artLvl,
      xamaLvl: x.xamaLvl,
      reasons: a.artLvl >= 1 ? a.reasons : (x.xamaLvl >= 1 ? x.reasons : ["Exclusivo das classes Artífice (Nv. 1+) ou Xamã (Nv. 2+)."])
    };
  }

  function getArtificerPlansLimit(profile) {
    const artLvl = hub.getClassLevel(profile, "artifice");
    if (artLvl < 2) return { knownMax: 0, activeMax: 0 };
    if (artLvl >= 18) return { knownMax: 8, activeMax: 6 };
    if (artLvl >= 14) return { knownMax: 7, activeMax: 5 };
    if (artLvl >= 10) return { knownMax: 6, activeMax: 4 };
    if (artLvl >= 6)  return { knownMax: 5, activeMax: 3 };
    return { knownMax: 4, activeMax: 2 };
  }

  function getEligibleArtificerPlans(profile, options) {
    const opts = options || {};
    const artLvl = hub.getClassLevel(profile, "artifice");
    if (opts.includeLocked || hub.isGmUnlocked()) return ARTIFICER_PLANS.slice();
    if (artLvl < 2) return [];
    return ARTIFICER_PLANS.filter((pl) => artLvl >= (Number(pl.minLvl) || 2));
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

  function rollExperimentalElixir() {
    const d6 = hub.rollDie(6);
    return ALCHEMIST_ELIXIRS.find((e) => e.d6 === d6) || ALCHEMIST_ELIXIRS[0];
  }

  function rollTarotCard() {
    const idx = hub.rollDie(22) - 1;
    return TAROT_CARDS[idx] || TAROT_CARDS[0];
  }

  function rollOrixaPossession() {
    const d6 = hub.rollDie(6);
    const hours = hub.rollDie(4);
    const orixa = ORIXA_POSSESSIONS.find((o) => o.d6 === d6) || ORIXA_POSSESSIONS[0];
    return Object.assign({ hours }, orixa);
  }

  /* --------------------------------------------------------------------------
     4. REGISTRO NA CENTRAL DE BANCADAS & COMPATIBILIDADE `LIVRO_ALMA_SISTEMAS`
     -------------------------------------------------------------------------- */
  hub.registerRecipeDomain("artifice", {
    label: "Planos do Artífice",
    catalog: ARTIFICER_PLANS,
    byId: PLANS_BY_ID,
    starterDefaults: [],
    benchKey: "artifice",
    computeAllowance(prof) {
      const lim = getArtificerPlansLimit(prof);
      const known = hub.getKnownRecipes("artifice", prof);
      return {
        eligible: lim.knownMax > 0,
        totalFreePicks: lim.knownMax,
        activeMax: lim.activeMax,
        nonDefaultKnown: known.length,
        remainingFreePicks: Math.max(0, lim.knownMax - known.length),
        allKnownByClass: false
      };
    },
    validateLearn(recipe, prof) {
      const artLvl = hub.getClassLevel(prof, "artifice");
      if (artLvl < (Number(recipe.minLvl) || 2)) {
        return { ok: false, reason: `Este Plano exige Artífice Nv. ${recipe.minLvl}+.` };
      }
      const lim = getArtificerPlansLimit(prof);
      const cur = hub.getKnownRecipes("artifice", prof);
      if (!cur.includes(recipe.id) && cur.length >= lim.knownMax) {
        return { ok: false, reason: `Limite de Planos Conhecidos atingido (${lim.knownMax}).` };
      }
      return { ok: true };
    }
  });

  const ARTIFICE_XAMA_API = {
    name: "Bancada de Artífice & Xamã",
    icon: "⚙️",
    order: 6,
    requiredToolIds: ["ferramentas_funileiro", "kit_herbalismo"],
    SHAMAN_HERB_CASTS,
    TAROT_CARDS,
    ORIXA_POSSESSIONS,
    ARTIFICER_TINKER_ITEMS,
    ARTIFICER_PLANS,
    PLANS_BY_ID,
    ALCHEMIST_ELIXIRS,
    checkAccess: checkCombinedAccess,
    checkArtificerAccess,
    checkShamanHerbsAccess,
    getArtificerPlansLimit,
    getEligibleArtificerPlans,
    getEligibleShamanCasts,
    prepareShamanHerbCast,
    rollExperimentalElixir,
    rollTarotCard,
    rollOrixaPossession
  };

  hub.registerBench("artifice", ARTIFICE_XAMA_API);

  Object.assign(hub, {
    SHAMAN_HERB_CASTS,
    TAROT_CARDS,
    ORIXA_POSSESSIONS,
    ARTIFICER_TINKER_ITEMS,
    ARTIFICER_PLANS,
    PLANS_BY_ID,
    ALCHEMIST_ELIXIRS,
    canAccessArtificerBench: checkArtificerAccess,
    canAccessShamanHerbsBench: checkShamanHerbsAccess,
    getArtificerPlansLimit,
    getEligibleArtificerPlans,
    getEligibleShamanCasts,
    rollExperimentalElixir,
    rollTarotCard,
    rollOrixaPossession
  });

  global.LIVRO_ALMA_ARTIFICE_XAMA = ARTIFICE_XAMA_API;
})(window);
