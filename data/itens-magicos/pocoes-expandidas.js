/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 1, ENTREGA 1.1: CATÁLOGO EXPANDIDO DE 90 POÇÕES,
   BÁLSAMOS MÉDICOS, ELIXIRES & ÓLEOS (COM PRODUÇÃO ZERO-SPOILER NAS BANCADAS)
   Arquivo: data/itens-magicos/pocoes-expandidas.js
   Exportação Global: window.LIVRO_ALMA_POCOES
   Integrações Automáticas:
     - data/itens-magicos/registro-itens-magicos.js (Priority 2: Campanha)
     - data/bancadas/registro-bancadas.js (Domínio "pocoes" Zero-Spoiler)
   Regras Aplicadas (Q6-A, Q7-B, Q8-B, Q9-A, Q10-B, Q11-A):
     - 90 itens distintos (sem sobrepor as 9 poções base do DMG 2024)
     - 100% com `unidentifiedName` + `surfaceDesc` (Zero-Spoiler obrigatório)
     - Linha médica completa cobrindo todas as 11 Condições Humanoides
     - 13 Elixires individuais de Resistência (1 para cada tipo de dano)
     - Produção dividida entre `herbalismo` (curas, bálsamos, antídotos) e
       `artifice` (elixires mágicos, resistências, óleos de arma/armadura)
     - Comuns/Incomuns produzíveis; Raras selecionadas via Estudo ou QR;
       Muito Raras e Lendárias exclusivas de Loot & Lojas do Mestre
   ============================================================================ */

(function (global) {
  "use strict";

  const GROUPS = {
    condicoes:   { id: "condicoes",   label: "Bálsamos & 11 Condições", icon: "🩺", benchDefault: "herbalismo" },
    cura:        { id: "cura",        label: "Cura & Vitalidade",       icon: "❤️", benchDefault: "herbalismo" },
    resistencia: { id: "resistencia", label: "Resistências & Defesa",   icon: "🛡️", benchDefault: "artifice" },
    mobilidade:  { id: "mobilidade",  label: "Mobilidade & Exploração", icon: "🦅", benchDefault: "artifice" },
    sentidos:    { id: "sentidos",    label: "Sentidos & Mente",        icon: "👁️", benchDefault: "herbalismo" },
    combate:     { id: "combate",     label: "Combate & Óleos de Arma", icon: "⚔️", benchDefault: "artifice" }
  };

  function p(cfg) {
    const isCraftable = Boolean(cfg.craftable);
    return {
      id: cfg.id,
      name: cfg.name,
      enName: cfg.enName || "",
      group: cfg.group || "cura",
      rarity: cfg.rarity || "Comum",
      itemType: cfg.itemType || "Poção",
      themes: Array.isArray(cfg.themes) ? cfg.themes.slice() : ["implements", "relics"],
      source: cfg.source || (cfg.itemType === "Bálsamo" ? "Campanha (Bálsamos)" : "Campanha (Poções)"),
      priority: 2,
      packId: "pocoes_expandidas_v7",
      attunement: false,
      valuePo: Number(cfg.valuePo) || 50,
      priceFixed: true,
      weightKg: Number(cfg.weightKg) || 0.25,
      isConsumable: true,
      unidentifiedName: cfg.unidentifiedName,
      surfaceDesc: cfg.surfaceDesc,
      effect: cfg.effect,
      effectKey: cfg.effectKey || "",
      treatsConditions: Array.isArray(cfg.treatsConditions) ? cfg.treatsConditions.slice() : [],
      // Metadados de Produção nas Bancadas (Zero-Spoiler — Q8-B, Q9-A, Q10-B)
      craftable: isCraftable,
      benchId: isCraftable ? (cfg.benchId || GROUPS[cfg.group || "cura"].benchDefault) : null,
      requiresFormulaScroll: Boolean(cfg.requiresFormulaScroll || (isCraftable && cfg.rarity === "Raro")),
      craftDC: isCraftable ? (Number(cfg.craftDC) || 12) : null,
      craftTime: isCraftable ? (cfg.craftTime || "1 hora") : "",
      craftMinutes: isCraftable ? (Number(cfg.craftMinutes) || 60) : 0,
      craftCostPo: isCraftable ? (Number(cfg.craftCostPo) || Math.max(5, Math.round((Number(cfg.valuePo) || 50) * 0.35))) : null,
      ingredients: isCraftable ? Object.assign({}, cfg.ingredients || {}) : null,
      specialIngredient: isCraftable ? (cfg.specialIngredient || "") : ""
    };
  }

  /* --------------------------------------------------------------------------
     CATÁLOGO DE 90 POÇÕES, BÁLSAMOS, ELIXIRES & ÓLEOS (PARTE 1: #01 a #45)
     -------------------------------------------------------------------------- */
  const POTIONS_LIST = [
    /* ========================================================================
       GRUPO 1 — BÁLSAMOS & ANTÍDOTOS DAS 11 CONDIÇÕES HUMANOIDES (15 ITENS)
       ======================================================================== */
    p({
      id: "poc_balsamo_coagulante",
      name: "Bálsamo Coagulante",
      enName: "Coagulant Balm",
      group: "condicoes",
      rarity: "Comum",
      itemType: "Bálsamo",
      valuePo: 35,
      unidentifiedName: "Pote de Pomada Rubro-Escura",
      surfaceDesc: "Pomada espessa com cheiro forte de cravo e resinas adstringentes.",
      effect: "Ação Bônus: aplicado em um ferimento, encerra imediatamente a condição Hemorragia e recupera 1d6 Pontos de Vida.",
      treatsConditions: ["hemorragia"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 10,
      ingredients: { vermelho: 1, verde: 1 }
    }),
    p({
      id: "poc_unguento_cinza_fria",
      name: "Unguento de Cinza Fria",
      enName: "Cold-Ash Salve",
      group: "condicoes",
      rarity: "Comum",
      itemType: "Bálsamo",
      valuePo: 35,
      unidentifiedName: "Pote de Pasta Cinza Gelada",
      surfaceDesc: "Creme acinzentado muito frio ao toque que cheira a hortelã e argila molhada.",
      effect: "Ação Bônus: apaga imediatamente a condição Queimando, alivia queimaduras (cura 1d4 PV) e concede Resistência a Fogo até o fim do seu próximo turno.",
      treatsConditions: ["queimando"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 10,
      ingredients: { azul: 1, laranja: 1 }
    }),
    p({
      id: "poc_sal_secante",
      name: "Sal Secante Alquímico",
      enName: "Alchemical Drying Salt",
      group: "condicoes",
      rarity: "Comum",
      itemType: "Bálsamo",
      valuePo: 25,
      unidentifiedName: "Sache de Cristais Brancos Porosos",
      surfaceDesc: "Pó cristalino que absorve instantaneamente qualquer gota de umidade ao redor.",
      effect: "Ação Bônus: espalhado sobre o corpo, remove imediatamente a condição Ensopado, seca vestes e protege contra umidade por 10 minutos.",
      treatsConditions: ["ensopado"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 10,
      craftTime: "15 min",
      craftMinutes: 15,
      craftCostPo: 8,
      ingredients: { amarelo: 1, roxo: 1 }
    }),
    p({
      id: "poc_pasta_ignifuga",
      name: "Pasta Ignífuga de Argila",
      enName: "Fireproof Clay Paste",
      group: "condicoes",
      rarity: "Comum",
      itemType: "Bálsamo",
      valuePo: 30,
      unidentifiedName: "Pote de Argila Ocre Úmida",
      surfaceDesc: "Massa mineral leve e inodora que não esquenta nem próxima a chamas.",
      effect: "Ação Bônus: neutraliza e remove a condição Inflamável imediatamente e concede Vantagem em TR de Destreza contra efeitos de fogo por 10 minutos.",
      treatsConditions: ["inflamavel"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 10,
      ingredients: { laranja: 1, roxo: 1 }
    }),
    p({
      id: "poc_tala_alquimica",
      name: "Cataplasma de Tala Alquímica",
      enName: "Alchemical Splint Poultice",
      group: "condicoes",
      rarity: "Incomum",
      itemType: "Bálsamo",
      valuePo: 140,
      unidentifiedName: "Envoltório de Gaze Resinoso",
      surfaceDesc: "Bandagem embebida em resina âmbar que endurece no formato exato de ossos e juntas.",
      effect: "1 minuto de aplicação: estabiliza um Membro Inutilizado, suprimindo as penalidades por 1 hora e removendo totalmente a condição ao concluir 1 Descanso Curto.",
      treatsConditions: ["membro_inut"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 45,
      ingredients: { vermelho: 1, verde: 2, amarelo: 1 }
    }),
    p({
      id: "poc_elixir_sutura_interna",
      name: "Elixir de Sutura Interna",
      enName: "Internal Suture Elixir",
      group: "condicoes",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 160,
      unidentifiedName: "Frasco de Líquido Dourado Viscoso",
      surfaceDesc: "Fluido quente e denso com sabor amargo que irradia calor pelo peito ao ser engolido.",
      effect: "Ação Bônus: encerra imediatamente a condição Ferimento Interno, recupera 2d6 + 2 PV e remove a penalidade de dor em testes de Concentração.",
      treatsConditions: ["ferimento_int"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 55,
      ingredients: { branco: 1, vermelho: 1, verde: 1 }
    }),
    p({
      id: "poc_balsamo_tendoes",
      name: "Bálsamo de Tendões Ágeis",
      enName: "Nimble-Sinew Balm",
      group: "condicoes",
      rarity: "Comum",
      itemType: "Bálsamo",
      valuePo: 40,
      unidentifiedName: "Pote de Óleo Verde-Esmeralda",
      surfaceDesc: "Unguento refrescante com aroma de eucalipto que relaxa músculos tensos na hora.",
      effect: "Ação Bônus: remove imediatamente a condição Manco e concede +1,5 m de deslocamento por 10 minutos.",
      treatsConditions: ["manco"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 12,
      ingredients: { verde: 2, amarelo: 1 }
    }),
    p({
      id: "poc_xarope_voz_clara",
      name: "Xarope de Voz Clara",
      enName: "Clear-Voice Syrup",
      group: "condicoes",
      rarity: "Comum",
      itemType: "Poção",
      valuePo: 35,
      unidentifiedName: "Frasco de Mel Dourado Aromático",
      surfaceDesc: "Xarope adocicado com notas de gengibre, mel silvestre e pétalas azuis.",
      effect: "Ação Bônus: encerra imediatamente a condição Mudo (permitindo falar e conjurar componentes Verbais) e dá +2 em Atuação e Persuasão por 10 minutos.",
      treatsConditions: ["mudo"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 10,
      ingredients: { laranja: 1, amarelo: 1 }
    }),
    p({
      id: "poc_colirio_lucido",
      name: "Colírio Lúcido",
      enName: "Lucid Eyedrops",
      group: "condicoes",
      rarity: "Comum",
      itemType: "Bálsamo",
      valuePo: 40,
      unidentifiedName: "Conta-Gotas de Líquido Azul Claro",
      surfaceDesc: "Frasco pequeno com conta-gotas contendo líquido límpido e levemente cintilante.",
      effect: "Ação Bônus: remove imediatamente a condição Visão Prejudicada (e Cegueira causada por fumaça, ácido ou clarões) e dá +2 em Percepção visual por 10 minutos.",
      treatsConditions: ["visao_prej"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 12,
      ingredients: { azul: 1, roxo: 1 }
    }),
    p({
      id: "poc_tonico_guarda_firme",
      name: "Tônico de Guarda Firme",
      enName: "Steadfast Guard Tonic",
      group: "condicoes",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 130,
      unidentifiedName: "Frasco de Líquido Metálico Turvo",
      surfaceDesc: "Bebida encorpada de cor acobreada que deixa um sabor mineral na língua.",
      effect: "Ação Bônus: remove imediatamente a condição Vulnerável (suprimindo inclusive o gatilho da Regra dos 50% até o fim do seu próximo turno) e concede 1d8 + 2 PV Temporários.",
      treatsConditions: ["vulneravel"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 40,
      ingredients: { vermelho: 1, azul: 1, amarelo: 1 }
    }),
    p({
      id: "poc_sais_despertar",
      name: "Sais Aromáticos do Despertar",
      enName: "Smelling Salts of Awakening",
      group: "condicoes",
      rarity: "Comum",
      itemType: "Bálsamo",
      valuePo: 30,
      unidentifiedName: "Ampola de Cristais Amarelados",
      surfaceDesc: "Pequeno frasco rolhado cujo odor penetrante faz os olhos lacrimejarem de imediato.",
      effect: "Ação Bônus: inalado por você ou aliado adjacente, encerra imediatamente Abalado / Tonto e desperta criaturas Inconscientes por sono ou sedativos.",
      treatsConditions: ["atordoado_leve"],
      craftable: true,
      benchId: "herbalismo",
      craftDC: 10,
      craftTime: "20 min",
      craftMinutes: 20,
      craftCostPo: 8,
      ingredients: { amarelo: 2 }
    }),
    p({
      id: "poc_panaceia_cirurgica",
      name: "Panaceia Cirúrgica Completa",
      enName: "Complete Surgical Panacea",
      group: "condicoes",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 650,
      unidentifiedName: "Frasco Triplo de Líquido Branco-Rubro",
      surfaceDesc: "Elixir opalescente guardado em vidro espesso que pulsa com calor suave.",
      effect: "Ação Bônus: cura 4d6 + 4 PV e encerra simultaneamente até 3 das 11 Condições Humanoides ativas no alvo (incluindo Membro Inutilizado e Ferimento Interno).",
      treatsConditions: ["hemorragia", "queimando", "ensopado", "inflamavel", "membro_inut", "ferimento_int", "manco", "mudo", "visao_prej", "vulneravel", "atordoado_leve"],
      craftable: true,
      benchId: "herbalismo",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "4 horas",
      craftMinutes: 240,
      craftCostPo: 220,
      ingredients: { branco: 2, vermelho: 1, azul: 1, verde: 1 }
    }),
    p({
      id: "poc_soro_antitoxico_sup",
      name: "Soro Antitóxico Superior",
      enName: "Superior Antitoxin Serum",
      group: "condicoes",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 150,
      unidentifiedName: "Ampola de Líquido Verde Translúcido",
      surfaceDesc: "Fluido esmeralda cristalino sem odor que neutraliza venenos ao menor contato.",
      effect: "Ação Bônus: encerra imediatamente a condição Envenenado (incluindo venenos de dano contínuo) e concede Resistência a Veneno + Vantagem em TR contra venenos por 1 hora.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 50,
      ingredients: { roxo: 2, verde: 2, azul: 1 }
    }),
    p({
      id: "poc_infusao_medula",
      name: "Infusão de Medula Restauradora",
      enName: "Restorative Marrow Infusion",
      group: "condicoes",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 180,
      unidentifiedName: "Frasco de Caldo Rubro-Âmbar",
      surfaceDesc: "Infusão morna e nutritiva de aroma terroso que revitaliza corpos exaustos.",
      effect: "Ação: remove imediatamente 1 nível de Exaustão (5.5e) e restaura 1d8 PV. Uma criatura só pode se beneficiar desta infusão 1 vez a cada 24 horas.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 15,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 60,
      ingredients: { branco: 1, amarelo: 2, verde: 1 }
    }),
    p({
      id: "poc_essencia_estabilizacao",
      name: "Essência de Estabilização Imediata",
      enName: "Essence of Immediate Stabilization",
      group: "condicoes",
      rarity: "Comum",
      itemType: "Poção",
      valuePo: 45,
      unidentifiedName: "Frasco Pequeno de Líquido Rosado",
      surfaceDesc: "Pequena ampola de dose única que brilha brevemente quando destampada.",
      effect: "Ação Bônus: administrada em uma criatura a 0 PV, estabiliza-a automaticamente, zera suas falhas em Testes contra a Morte e restaura 1 PV imediatamente.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 15,
      ingredients: { amarelo: 1, laranja: 1, verde: 1 }
    }),

    /* ========================================================================
       GRUPO 2 — CURAS ESPECIALIZADAS & VITALIDADE (12 ITENS)
       ======================================================================== */
    p({
      id: "poc_nevoa_curativa",
      name: "Frasco de Névoa Curativa",
      enName: "Healing Mist Flask",
      group: "cura",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 140,
      unidentifiedName: "Frasco Esférico de Vapor Carmesim",
      surfaceDesc: "Recipiente frágil cheio de líquido vermelho gasoso sob leve pressão.",
      effect: "Ação: arremesse até 6 m. Ao quebrar, libera névoa curativa em raio de 1,5 m; todas as criaturas vivas na área recuperam 2d4 + 2 PV.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 45,
      ingredients: { vermelho: 1, laranja: 1, roxo: 1 }
    }),
    p({
      id: "poc_tonico_regeneracao_lenta",
      name: "Tônico de Regeneração Lenta",
      enName: "Slow Regeneration Tonic",
      group: "cura",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 190,
      unidentifiedName: "Frasco de Líquido Verde-Claro Pulsante",
      surfaceDesc: "Líquido vegetal espesso no qual bolhas minúsculas sobem em ritmo cardíaco.",
      effect: "Ação Bônus: por 1 minuto (10 rodadas), você recupera 1d4 PV no início de cada um dos seus turnos, desde que tenha pelo menos 1 PV.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 14,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 65,
      ingredients: { verde: 2, vermelho: 1, amarelo: 1 }
    }),
    p({
      id: "poc_nectar_vigor_temp",
      name: "Néctar de Vigor Férreo",
      enName: "Iron-Vigor Nectar",
      group: "cura",
      rarity: "Comum",
      itemType: "Poção",
      valuePo: 50,
      unidentifiedName: "Frasco de Néctar Âmbar Espesso",
      surfaceDesc: "Bebida adocicada de brilho alaranjado que aquece os braços e o peito.",
      effect: "Ação Bônus: concede 2d6 + 2 Pontos de Vida Temporários que duram por 1 hora.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 15,
      ingredients: { amarelo: 2, laranja: 1 }
    }),
    p({
      id: "poc_elixir_sangue_troll",
      name: "Elixir de Sangue de Troll",
      enName: "Trollblood Elixir",
      group: "cura",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 750,
      unidentifiedName: "Frasco de Fluido Verde-Oliva Viscoso",
      surfaceDesc: "Líquido borbulhante de odor terroso intenso que se reconecta quando separado.",
      effect: "Ação Bônus: por 1 minuto, você regenera 5 PV no início de cada turno (mesmo a 0 PV, voltando consciente). Se sofrer dano de Fogo ou Ácido, a regeneração falha no turno seguinte.",
      craftable: true,
      benchId: "herbalismo",
      requiresFormulaScroll: true,
      craftDC: 17,
      craftTime: "4 horas",
      craftMinutes: 240,
      craftCostPo: 250,
      ingredients: { preto: 1, verde: 2, vermelho: 2 },
      specialIngredient: "Amostra de Sangue de Troll"
    }),
    p({
      id: "poc_calice_renascimento",
      name: "Elixir da Última Centelha",
      enName: "Last-Spark Elixir",
      group: "cura",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 800,
      unidentifiedName: "Ampola Dourada com Fagulha Interna",
      surfaceDesc: "Uma pequena chama dourada parece girar silenciosamente dentro de um líquido claro.",
      effect: "Ação Bônus: por 1 hora, na primeira vez em que você cair a 0 PV sem morrer instantaneamente, você cai para 1 PV em vez disso e ganha 3d6 PV Temporários.",
      craftable: true,
      benchId: "herbalismo",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "4 horas",
      craftMinutes: 240,
      craftCostPo: 280,
      ingredients: { branco: 2, vermelho: 1, amarelo: 2 }
    }),
    p({
      id: "poc_balsamo_descanso_rapido",
      name: "Bálsamo de Descanso Acelerado",
      enName: "Quick-Rest Balm",
      group: "cura",
      rarity: "Incomum",
      itemType: "Bálsamo",
      valuePo: 110,
      unidentifiedName: "Pote de Creme Lavanda Perfumado",
      surfaceDesc: "Pasta aromática de lavanda e ervas doces que induz relaxamento profundo.",
      effect: "Aplicado no início de um Descanso Curto: os primeiros 2 Dados de Vida que você gastar nesse descanso recuperam o valor MÁXIMO possível em vez de rolar.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 35,
      ingredients: { azul: 1, laranja: 2, verde: 1 }
    }),
    p({
      id: "poc_soro_adrenalina",
      name: "Soro de Adrenalina Pura",
      enName: "Pure Adrenaline Serum",
      group: "cura",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 150,
      unidentifiedName: "Ampola de Líquido Escarlate Vibrante",
      surfaceDesc: "Fluido vermelho vivo que parece vibrar levemente contra as paredes do vidro.",
      effect: "Ação Bônus: por 10 minutos, você ignora todas as penalidades de níveis de Exaustão, ganha +2 em Iniciativa e +3 m de deslocamento. Ao terminar, sofre 1d6 de dano não-letal (fadiga).",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 50,
      ingredients: { vermelho: 2, amarelo: 1 }
    }),
    p({
      id: "poc_elixir_longevidade",
      name: "Poção da Longevidade",
      enName: "Potion of Longevity",
      group: "cura",
      rarity: "Muito Raro",
      itemType: "Poção",
      valuePo: 12000,
      unidentifiedName: "Frasco de Cristal com Pétalas Suspensas",
      surfaceDesc: "Líquido âmbar cristalino contendo cauda de escorpião, presa de víbora e pó de esmeralda.",
      effect: "Ação Bônus: reduz sua idade física em 1d6 + 6 anos (mínimo 13 anos). Cada uso subsequente na vida tem 10% cumulativo de envelhecer em vez de rejuvenescer.",
      craftable: false
    }),
    p({
      id: "poc_cura_primordial",
      name: "Poção de Cura Primordial",
      enName: "Potion of Primordial Healing",
      group: "cura",
      rarity: "Lendário",
      itemType: "Poção",
      valuePo: 45000,
      unidentifiedName: "Cálice Selado de Luz Líquida",
      surfaceDesc: "Líquido dourado-rubro que emite Luz Plena de 3 m e aroma de flores após a chuva.",
      effect: "Ação Bônus: restaura 100% dos seus Pontos de Vida Máximos, remove todas as Condições (padrão e as 11 Humanoides), doenças, venenos e até 3 níveis de Exaustão.",
      treatsConditions: ["hemorragia", "queimando", "ensopado", "inflamavel", "membro_inut", "ferimento_int", "manco", "mudo", "visao_prej", "vulneravel", "atordoado_leve"],
      craftable: false
    }),
    p({
      id: "poc_lagrima_fenix",
      name: "Lágrima de Fênix Engarrafada",
      enName: "Bottled Phoenix Tear",
      group: "cura",
      rarity: "Lendário",
      itemType: "Elixir",
      valuePo: 55000,
      unidentifiedName: "Ampola de Ouro com Gota Incandescente",
      surfaceDesc: "Uma única gota flamejante suspensa em óleo transparente, quente como brasa viva.",
      effect: "Ação: derramada sobre uma criatura morta há até 1 minuto (não morta por velhice), traz a criatura de volta à vida com metade dos PV Máximos enquanto uma onda de chamas causa 4d6 de dano de Fogo a inimigos a 3 m (TR DES CD 17 metade).",
      craftable: false
    }),
    p({
      id: "poc_elixir_alma_intacta",
      name: "Elixir da Alma Intacta",
      enName: "Elixir of the Intact Soul",
      group: "cura",
      rarity: "Muito Raro",
      itemType: "Elixir",
      valuePo: 9000,
      unidentifiedName: "Frasco Prateado com Névoa Azul",
      surfaceDesc: "Fluido prateado sereno que reflete o rosto de quem olha sem qualquer distorção.",
      effect: "Ação: restaura completamente reduções de PV Máximo, drenagens de atributo, Petrificação, Enfeitiçado e maldições menores (como Restauração Maior), além de recuperar 4d8 PV.",
      craftable: false
    }),
    p({
      id: "poc_vinho_druida_anciao",
      name: "Vinho do Druida Ancião",
      enName: "Elder Druid's Wine",
      group: "cura",
      rarity: "Raro",
      itemType: "Poção",
      valuePo: 600,
      unidentifiedName: "Garrafa de Madeira Selada com Cera Verde",
      surfaceDesc: "Vinho perfumado de bagas silvestres que nunca azeda e brilha levemente ao luar.",
      effect: "Ação Bônus: recupera 6d4 + 6 PV, cura todas as doenças e venenos não-mágicos e alimenta o consumidor como um banquete completo por 24 horas.",
      craftable: true,
      benchId: "herbalismo",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "4 horas",
      craftMinutes: 240,
      craftCostPo: 200,
      ingredients: { branco: 1, verde: 3, roxo: 2 }
    }),

    /* ========================================================================
       GRUPO 3 — OS 13 ELIXIRES DE RESISTÊNCIA & 5 DEFENSIVOS (18 ITENS)
       ======================================================================== */
    p({
      id: "poc_res_fogo",
      name: "Elixir de Resistência ao Fogo",
      enName: "Elixir of Fire Resistance",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 150,
      unidentifiedName: "Frasco de Líquido Alaranjado Fumegante",
      surfaceDesc: "Líquido alaranjado morno com minúsculas faíscas douradas no fundo.",
      effect: "Ação Bônus: concede Resistência a dano de Fogo por 1 hora e proteção contra calor extremo ambiental.",
      craftable: true,
      benchId: "artifice",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 50,
      ingredients: { vermelho: 1, laranja: 2 }
    }),
    p({
      id: "poc_res_frio",
      name: "Elixir de Resistência ao Frio",
      enName: "Elixir of Cold Resistance",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 150,
      unidentifiedName: "Frasco de Líquido Azul-Gelo",
      surfaceDesc: "O vidro deste frasco fica perpetuamente coberto por uma fina camada de condensação fria.",
      effect: "Ação Bônus: concede Resistência a dano de Frio por 1 hora e proteção contra frio extremo ambiental.",
      craftable: true,
      benchId: "artifice",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 50,
      ingredients: { azul: 1, verde: 2 }
    }),
    p({
      id: "poc_res_eletrico",
      name: "Elixir de Resistência Elétrica",
      enName: "Elixir of Lightning Resistance",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 150,
      unidentifiedName: "Frasco de Líquido Ciano Estático",
      surfaceDesc: "Aproximar o dedo do vidro produz pequenos estalos inofensivos de eletricidade estática.",
      effect: "Ação Bônus: concede Resistência a dano Elétrico por 1 hora.",
      craftable: true,
      benchId: "artifice",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 50,
      ingredients: { azul: 1, amarelo: 2 }
    }),
    p({
      id: "poc_res_acido",
      name: "Elixir de Resistência ao Ácido",
      enName: "Elixir of Acid Resistance",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 150,
      unidentifiedName: "Frasco de Líquido Verde-Limão",
      surfaceDesc: "Fluido cítrico espesso de aroma acre que forma uma película protetora no vidro.",
      effect: "Ação Bônus: concede Resistência a dano de Ácido por 1 hora e impede corrosão de vestes por respingos.",
      craftable: true,
      benchId: "artifice",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 50,
      ingredients: { verde: 2, roxo: 1 }
    }),
    p({
      id: "poc_res_veneno",
      name: "Elixir de Resistência a Veneno",
      enName: "Elixir of Poison Resistance",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 150,
      unidentifiedName: "Frasco de Líquido Púrpura Límpido",
      surfaceDesc: "Líquido violeta escuro com sabor herbal intenso que limpa o paladar.",
      effect: "Ação Bônus: concede Resistência a dano de Veneno por 1 hora.",
      craftable: true,
      benchId: "artifice",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 50,
      ingredients: { roxo: 2, verde: 1 }
    }),
    p({
      id: "poc_res_trovejante",
      name: "Elixir de Resistência Trovejante",
      enName: "Elixir of Thunder Resistance",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 150,
      unidentifiedName: "Frasco de Líquido Prateado Silencioso",
      surfaceDesc: "Líquido denso cor de nuvem que não faz barulho algum mesmo quando sacudido com força.",
      effect: "Ação Bônus: concede Resistência a dano Trovejante e imunidade à condição Surdo por 1 hora.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 55,
      ingredients: { azul: 1, roxo: 1, amarelo: 1 }
    }),
    p({
      id: "poc_res_necrotico",
      name: "Elixir de Resistência Necrótica",
      enName: "Elixir of Necrotic Resistance",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 180,
      unidentifiedName: "Frasco de Líquido Negro com Brilho Branco",
      surfaceDesc: "Fluido escuro atravessado por filamentos luminosos que se movem lentamente.",
      effect: "Ação Bônus: concede Resistência a dano Necrótico por 1 hora e impede redução do PV Máximo enquanto durar.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 60,
      ingredients: { branco: 1, roxo: 1 }
    }),
    p({
      id: "poc_res_radiante",
      name: "Elixir de Resistência Radiante",
      enName: "Elixir of Radiant Resistance",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 180,
      unidentifiedName: "Frasco de Líquido Âmbar Espelhado",
      surfaceDesc: "Líquido opaco que absorve luz solar direta sem se aquecer.",
      effect: "Ação Bônus: concede Resistência a dano Radiante e Vantagem contra efeitos de cegueira luminosa por 1 hora.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 60,
      ingredients: { preto: 1, amarelo: 1 }
    }),
    p({
      id: "poc_res_psiquico",
      name: "Elixir de Resistência Psíquica",
      enName: "Elixir of Psychic Resistance",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 180,
      unidentifiedName: "Frasco de Líquido Índigo Turvo",
      surfaceDesc: "Fluido azul-violeta que causa uma sensação imediata de silêncio mental ao ser cheirado.",
      effect: "Ação Bônus: concede Resistência a dano Psíquico por 1 hora.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 60,
      ingredients: { azul: 2, roxo: 1 }
    }),
    p({
      id: "poc_res_energia",
      name: "Elixir de Resistência à Energia (Força)",
      enName: "Elixir of Force Resistance",
      group: "resistencia",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 450,
      unidentifiedName: "Frasco de Fluido Violeta Cristalino",
      surfaceDesc: "Líquido pesado que distorce a imagem de qualquer objeto visto através do vidro.",
      effect: "Ação Bônus: concede Resistência a dano de Energia (Força) por 1 hora.",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "3 horas",
      craftMinutes: 180,
      craftCostPo: 160,
      ingredients: { branco: 1, preto: 1, azul: 1 }
    }),
    p({
      id: "poc_res_cortante",
      name: "Elixir de Pele de Escama (Cortante)",
      enName: "Elixir of Slashing Resistance",
      group: "resistencia",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 420,
      unidentifiedName: "Frasco de Líquido Cinza-Ferro",
      surfaceDesc: "Emulsão espessa com pó mineral brilhante que deixa a pele firme e seca.",
      effect: "Ação Bônus: endurece a epiderme concedendo Resistência a dano Cortante por 10 minutos.",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "3 horas",
      craftMinutes: 180,
      craftCostPo: 150,
      ingredients: { preto: 1, vermelho: 1, verde: 1 }
    }),
    p({
      id: "poc_res_perfurante",
      name: "Elixir de Fibra Densa (Perfurante)",
      enName: "Elixir of Piercing Resistance",
      group: "resistencia",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 420,
      unidentifiedName: "Frasco de Resina Marrom Brilhante",
      surfaceDesc: "Líquido viscoso cor de casca de ferro que endurece ligeiramente ao contato com o ar.",
      effect: "Ação Bônus: reforça tecidos subcutâneos concedendo Resistência a dano Perfurante por 10 minutos.",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "3 horas",
      craftMinutes: 180,
      craftCostPo: 150,
      ingredients: { preto: 1, laranja: 2, verde: 1 }
    }),
    p({
      id: "poc_res_concussao",
      name: "Elixir de Ossos de Granito (Concussão)",
      enName: "Elixir of Bludgeoning Resistance",
      group: "resistencia",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 420,
      unidentifiedName: "Frasco de Líquido Calcário Pesado",
      surfaceDesc: "Frasco surpreendentemente pesado contendo líquido acinzentado com sedimento fino.",
      effect: "Ação Bônus: amortece impactos concedendo Resistência a dano de Concussão por 10 minutos.",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "3 horas",
      craftMinutes: 180,
      craftCostPo: 150,
      ingredients: { preto: 1, amarelo: 2, vermelho: 1 }
    }),
    p({
      id: "poc_elixir_pele_aco",
      name: "Elixir de Pele de Aço",
      enName: "Steel-Skin Elixir",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 180,
      unidentifiedName: "Frasco de Mercúrio Prateado Denso",
      surfaceDesc: "Líquido metálico reflexivo que parece frio e elástico ao girar no frasco.",
      effect: "Ação Bônus: por 10 minutos (sem Concentração), concede +2 de bônus na Classe de Armadura (CA).",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 65,
      ingredients: { vermelho: 1, azul: 1, roxo: 1 }
    }),
    p({
      id: "poc_escudo_arcano",
      name: "Poção do Escudo Arcano",
      enName: "Potion of Arcane Shielding",
      group: "resistencia",
      rarity: "Comum",
      itemType: "Poção",
      valuePo: 55,
      unidentifiedName: "Frasco de Líquido Azul Translúcido",
      surfaceDesc: "Bebida azulada efervescente com pequenas runas brilhantes que somem ao abrir.",
      effect: "Ação Bônus: por 10 minutos, você pode gastar sua Reação 1 única vez ao ser atingido por um ataque para ganhar +4 na CA até o início do seu próximo turno (podendo fazer o golpe errar).",
      craftable: true,
      benchId: "artifice",
      craftDC: 12,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 18,
      ingredients: { azul: 1, amarelo: 1 }
    }),
    p({
      id: "poc_mente_fechada",
      name: "Elixir da Mente Fechada",
      enName: "Closed-Mind Elixir",
      group: "resistencia",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 160,
      unidentifiedName: "Frasco de Líquido Prata-Violeta",
      surfaceDesc: "Líquido claro de aroma mentolado que traz foco imediato.",
      effect: "Ação Bônus: por 1 hora, você tem Vantagem em Testes de Resistência contra ficar Amedrontado ou Enfeitiçado e contra leitura de pensamentos.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 55,
      ingredients: { branco: 1, azul: 1 }
    }),
    p({
      id: "poc_invulnerabilidade",
      name: "Poção de Invulnerabilidade",
      enName: "Potion of Invulnerability",
      group: "resistencia",
      rarity: "Raro",
      itemType: "Poção",
      valuePo: 1800,
      unidentifiedName: "Frasco de Líquido Metálico Xaroposo",
      surfaceDesc: "Líquido espesso semelhante a ferro derretido, mas perfeitamente frio ao toque.",
      effect: "Ação Bônus: você recebe Resistência a TODOS os tipos de dano por 1 minuto!",
      craftable: false
    }),
    p({
      id: "poc_reflexo_magico",
      name: "Elixir de Proteção Arcana Maior",
      enName: "Greater Spellguard Elixir",
      group: "resistencia",
      rarity: "Muito Raro",
      itemType: "Elixir",
      valuePo: 8500,
      unidentifiedName: "Ampola Espelhada com Núcleo Dourado",
      surfaceDesc: "Fluido dourado prismático que refrata a luz ambiente em arcos perfeitos.",
      effect: "Ação Bônus: por 10 minutos, você tem Vantagem em todos os Testes de Resistência contra magias e outros efeitos mágicos, além de Resistência a dano causado por magias.",
      craftable: false
    }),

    /* === FIM DA PARTE 1/2 (45 ITENS) — COLE A PARTE 2/2 LOGO ABAIXO === */
    /* ========================================================================
       GRUPO 4 — MOBILIDADE & EXPLORAÇÃO (15 ITENS: #46 a #60)
       ======================================================================== */
    p({
      id: "poc_passos_pluma",
      name: "Poção de Queda Suave",
      enName: "Potion of Feather Fall",
      group: "mobilidade",
      rarity: "Comum",
      itemType: "Poção",
      valuePo: 40,
      unidentifiedName: "Frasco de Líquido Branco Levíssimo",
      surfaceDesc: "Fluido espumoso quase sem peso que flutua suavemente ao ser inclinado.",
      effect: "Ação Bônus (ou Reação ao cair, se já estiver na mão): por 1 minuto, você desce a 18 m/rodada e não sofre dano de queda, pousando de pé.",
      craftable: true,
      benchId: "artifice",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 12,
      ingredients: { amarelo: 1, azul: 1 }
    }),
    p({
      id: "poc_respiracao_aquatica",
      name: "Poção de Respiração Aquática",
      enName: "Potion of Water Breathing",
      group: "mobilidade",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 150,
      unidentifiedName: "Frasco de Água Verde-Mar Borbulhante",
      surfaceDesc: "Líquido azul-esverdeado turvo com aroma de maresia e pequenas bolhas constantes.",
      effect: "Ação Bônus: permite respirar normalmente debaixo d'água por 1 hora.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 50,
      ingredients: { azul: 2, verde: 1 }
    }),
    p({
      id: "poc_passos_ventos",
      name: "Poção de Passos Velozes",
      enName: "Potion of Swift Stride",
      group: "mobilidade",
      rarity: "Comum",
      itemType: "Poção",
      valuePo: 50,
      unidentifiedName: "Frasco de Líquido Turquesa Agitado",
      surfaceDesc: "Fluido azulado leve que gira em pequenos redemoinhos dentro da garrafa.",
      effect: "Ação Bônus: seu deslocamento de caminhada aumenta em +3 m por 1 hora.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 15,
      ingredients: { amarelo: 2, verde: 1 }
    }),
    p({
      id: "poc_caminhar_aguas",
      name: "Poção de Caminhar sobre as Águas",
      enName: "Potion of Water Walking",
      group: "mobilidade",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 160,
      unidentifiedName: "Frasco de Líquido Prata-Azulado",
      surfaceDesc: "Líquido límpido cuja superfície nunca molha as paredes internas do vidro.",
      effect: "Ação Bônus: por 1 hora, você pode caminhar sobre qualquer superfície líquida (água, lama, neve fofa ou óleo) como se fosse terreno firme.",
      craftable: true,
      benchId: "artifice",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 55,
      ingredients: { azul: 1, amarelo: 1, laranja: 1 }
    }),
    p({
      id: "poc_salto_felino",
      name: "Poção do Salto Felino",
      enName: "Potion of Feline Leaping",
      group: "mobilidade",
      rarity: "Comum",
      itemType: "Poção",
      valuePo: 45,
      unidentifiedName: "Frasco de Líquido Dourado Elástico",
      surfaceDesc: "Xarope cor de âmbar claro com aroma adocicado de erva-de-gato e mel.",
      effect: "Ação Bônus: por 10 minutos, você pode gastar 3 m de movimento para saltar até 9 m em qualquer direção (como a magia Salto 5.5e) e ganha Vantagem em Acrobacia para amortecer quedas.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 15,
      ingredients: { laranja: 1, amarelo: 1, verde: 1 }
    }),
    p({
      id: "poc_oleo_escorregadio",
      name: "Óleo Escorregadio",
      enName: "Oil of Slipperiness",
      group: "mobilidade",
      rarity: "Incomum",
      itemType: "Óleo",
      valuePo: 220,
      unidentifiedName: "Frasco de Óleo Negro Brilhante",
      surfaceDesc: "Unguento escuro com partículas minúsculas que escorre com velocidade impossível.",
      effect: "10 min para aplicar no corpo (dura 8h): concede os efeitos de Movimentação Livre. Alternativamente (Ação), derramado no chão cobre 3×3 m com o efeito de Área Escorregadia por 8 horas.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 75,
      ingredients: { preto: 1, verde: 1, laranja: 1 }
    }),
    p({
      id: "poc_patas_aranha",
      name: "Poção de Patas de Aranha",
      enName: "Potion of Spider Climb",
      group: "mobilidade",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 180,
      unidentifiedName: "Frasco de Líquido Escuro com Fios",
      surfaceDesc: "Fluido negro viscoso atravessado por filamentos prateados que grudam no vidro.",
      effect: "Ação Bônus: por 1 hora, você pode escalar superfícies verticais e tetos de cabeça para baixo deixando as mãos livres, com deslocamento de escalada igual ao de caminhada.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 60,
      ingredients: { preto: 1, roxo: 1, verde: 1 }
    }),
    p({
      id: "poc_diminuicao",
      name: "Poção de Diminuição",
      enName: "Potion of Diminution",
      group: "mobilidade",
      rarity: "Raro",
      itemType: "Poção",
      valuePo: 550,
      unidentifiedName: "Frasco de Líquido Vermelho que Encolhe",
      surfaceDesc: "Gotículas rubras se condensam em uma esfera minúscula no centro do frasco e depois se espalham.",
      effect: "Ação Bônus: aplica o efeito Reduzir da magia Aumentar/Reduzir por 1d4 horas (sem Concentração): tamanho diminui 1 categoria, −1d4 dano com armas, Desvantagem em FOR e +2 em Furtividade.",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "3 horas",
      craftMinutes: 180,
      craftCostPo: 190,
      ingredients: { azul: 2, roxo: 2, branco: 1 }
    }),
    p({
      id: "poc_crescimento",
      name: "Poção de Crescimento",
      enName: "Potion of Growth",
      group: "mobilidade",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 240,
      unidentifiedName: "Frasco de Líquido Rubro em Expansão",
      surfaceDesc: "Fluido avermelhado que parece ocupar quase todo o espaço do frasco sob pressão.",
      effect: "Ação Bônus: aplica o efeito Aumentar da magia Aumentar/Reduzir por 1d4 horas (sem Concentração): tamanho sobe 1 categoria, Vantagem em testes/TR de FOR e +1d4 de dano em ataques com arma.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 85,
      ingredients: { vermelho: 2, laranja: 1, amarelo: 1 }
    }),
    p({
      id: "poc_forma_gasosa",
      name: "Poção de Forma Gasosa",
      enName: "Potion of Gaseous Form",
      group: "mobilidade",
      rarity: "Raro",
      itemType: "Poção",
      valuePo: 650,
      unidentifiedName: "Frasco Cheio de Névoa Espessa",
      surfaceDesc: "Garrafa selada contendo fumaça cinzenta densa que gira em espiral ao ser tocada.",
      effect: "Ação Bônus: concede os efeitos da magia Forma Gasosa por 1 hora (sem Concentração) — você vira nuvem com Voo 3 m, passa por frestas minúsculas e pode encerrar a forma como Ação Bônus.",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "4 horas",
      craftMinutes: 240,
      craftCostPo: 220,
      ingredients: { branco: 1, azul: 2, roxo: 1 }
    }),
    p({
      id: "poc_oleo_eteriedade",
      name: "Óleo da Eteriedade",
      enName: "Oil of Etherealness",
      group: "mobilidade",
      rarity: "Raro",
      itemType: "Óleo",
      valuePo: 1400,
      unidentifiedName: "Frasco de Óleo Cinzento Translúcido",
      surfaceDesc: "Óleo levemente luminoso que parece atravessar a própria sombra do frasco.",
      effect: "10 minutos para aplicar na pele e equipamento: transfere o alvo para o Plano Etéreo (como a magia Forma Etérea) por 1 hora, atravessando paredes e objetos sólidos.",
      craftable: false
    }),
    p({
      id: "poc_passo_nevoa",
      name: "Elixir do Passo Nebuloso",
      enName: "Misty-Step Elixir",
      group: "mobilidade",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 200,
      unidentifiedName: "Ampola de Líquido Prateado Fumegante",
      surfaceDesc: "Fluido claro que exala uma bruma prateada inodora no instante em que a rolha é solta.",
      effect: "Ação Bônus: você bebe o elixir e se teleporta imediatamente até 9 m para um espaço desocupado que possa ver (sem provocar Ataques de Oportunidade).",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 70,
      ingredients: { branco: 1, azul: 1 }
    }),
    p({
      id: "poc_natacao_tritao",
      name: "Elixir de Natação do Tritão",
      enName: "Triton's Swim Elixir",
      group: "mobilidade",
      rarity: "Comum",
      itemType: "Elixir",
      valuePo: 55,
      unidentifiedName: "Frasco de Líquido Azul-Turquesa Salgado",
      surfaceDesc: "Bebida azul clara salobra com reflexos escamosos que brilham à luz.",
      effect: "Ação Bônus: concede Deslocamento de Natação de 12 m e Vantagem em Atletismo para nadar em correntezas por 1 hora.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 18,
      ingredients: { azul: 1, verde: 1 }
    }),
    p({
      id: "poc_escavacao_toupeira",
      name: "Elixir de Escavação Subterrânea",
      enName: "Burrower's Elixir",
      group: "mobilidade",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 620,
      unidentifiedName: "Frasco de Lama Dourada Espessa",
      surfaceDesc: "Pasta terrosa de brilho metálico com cheiro de solo recém-revirado.",
      effect: "Ação Bônus: por 10 minutos, suas mãos e pés se adaptam ao subsolo, concedendo Deslocamento de Escavação de 4,5 m através de terra, areia ou cascalho (não pedra sólida).",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "3 horas",
      craftMinutes: 180,
      craftCostPo: 210,
      ingredients: { preto: 1, amarelo: 2, laranja: 2 }
    }),
    p({
      id: "poc_marcha_incansavel",
      name: "Infusão da Marcha Incansável",
      enName: "Tireless March Infusion",
      group: "mobilidade",
      rarity: "Comum",
      itemType: "Poção",
      valuePo: 40,
      unidentifiedName: "Cantil Pequeno de Chá Âmbar",
      surfaceDesc: "Infusão herbal escura com aroma de canela, raízes tostadas e gengibre.",
      effect: "Ação: por 8 horas, você pode marchar em Ritmo Rápido sem sofrer penalidade na Percepção Passiva e tem Vantagem em TR de CON contra marcha forçada.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 12,
      ingredients: { laranja: 1, verde: 1, amarelo: 1 }
    }),

    /* ========================================================================
       GRUPO 5 — SENTIDOS, FURTIVIDADE & MENTE (15 ITENS: #61 a #75)
       ======================================================================== */
    p({
      id: "poc_visao_noturna",
      name: "Poção de Visão no Escuro",
      enName: "Potion of Darkvision",
      group: "sentidos",
      rarity: "Comum",
      itemType: "Poção",
      valuePo: 50,
      unidentifiedName: "Frasco de Líquido Negro-Violeta",
      surfaceDesc: "Fluido escuro que parece brilhar suavemente quando levado para a sombra.",
      effect: "Ação Bônus: concede Visão no Escuro de 18 m por 8 horas (ou aumenta sua Visão no Escuro existente em +9 m).",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 12,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 18,
      ingredients: { roxo: 2, azul: 1 }
    }),
    p({
      id: "poc_olhos_aguia",
      name: "Elixir de Olhos de Águia",
      enName: "Eagle-Eye Elixir",
      group: "sentidos",
      rarity: "Comum",
      itemType: "Elixir",
      valuePo: 45,
      unidentifiedName: "Frasco de Líquido Dourado Cristalino",
      surfaceDesc: "Líquido amarelo vivo tão claro que funciona como uma lente de aumento.",
      effect: "Ação Bônus: por 1 hora, você tem Vantagem em testes de Sabedoria (Percepção) baseados na visão e enxerga detalhes a até 1,5 km em terreno aberto.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 15,
      ingredients: { amarelo: 2, laranja: 1 }
    }),
    p({
      id: "poc_leitura_mentes",
      name: "Poção de Leitura de Pensamentos",
      enName: "Potion of Mind Reading",
      group: "sentidos",
      rarity: "Raro",
      itemType: "Poção",
      valuePo: 600,
      unidentifiedName: "Frasco de Líquido Violeta Ondulante",
      surfaceDesc: "Fluido denso roxo que forma uma nuvem ovalada brilhante quando sacudido.",
      effect: "Ação Bônus: concede os efeitos da magia Detectar Pensamentos (CD 14) por 10 minutos sem exigir Concentração.",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "3 horas",
      craftMinutes: 180,
      craftCostPo: 200,
      ingredients: { branco: 1, roxo: 2, azul: 1 }
    }),
    p({
      id: "poc_invisibilidade",
      name: "Poção de Invisibilidade",
      enName: "Potion of Invisibility",
      group: "sentidos",
      rarity: "Muito Raro",
      itemType: "Poção",
      valuePo: 6500,
      unidentifiedName: "Frasco Aparentemente Vazio",
      surfaceDesc: "O recipiente parece vazio, mas tem o peso e o som de um líquido escondido no interior.",
      effect: "Ação Bônus: você e tudo que veste ou carrega ficam Invisíveis por 1 hora (o efeito termina mais cedo se você atacar ou conjurar uma magia).",
      craftable: false
    }),
    p({
      id: "poc_sombra_silenciosa",
      name: "Elixir da Sombra Silenciosa",
      enName: "Silent-Shadow Elixir",
      group: "sentidos",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 160,
      unidentifiedName: "Frasco de Tinta Cinza Fosca",
      surfaceDesc: "Líquido escuro sem reflexo que abafa o som de tudo ao redor do recipiente.",
      effect: "Ação Bônus: por 1 hora, seus passos não fazem barulho, você ganha +5 em Destreza (Furtividade) e não deixa rastros não-mágicos.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 55,
      ingredients: { preto: 1, roxo: 1, verde: 1 }
    }),
    p({
      id: "poc_visao_verdadeira",
      name: "Elixir da Visão Verdadeira",
      enName: "Elixir of Truesight",
      group: "sentidos",
      rarity: "Muito Raro",
      itemType: "Elixir",
      valuePo: 9500,
      unidentifiedName: "Ampola de Cristal Puro com Íris Dourada",
      surfaceDesc: "Líquido perfeitamente incolor contendo um halo dourado que acompanha seu olhar.",
      effect: "Ação Bônus: concede Visão Verdadeira de 18 m por 1 hora (enxerga na escuridão mágica, vê criaturas invisíveis, desfaz ilusões visuais, revela metamorfos e enxerga o Plano Etéreo).",
      craftable: false
    }),
    p({
      id: "poc_amizade_animal",
      name: "Poção de Amizade Animal",
      enName: "Potion of Animal Friendship",
      group: "sentidos",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 130,
      unidentifiedName: "Frasco de Líquido Turvo com Sementes",
      surfaceDesc: "Líquido marrom-esverdeado cheio de sementes minúsculas e cheiro de mato úmido.",
      effect: "Ação Bônus: por 1 hora, você pode conjurar Amizade Animal (CD 14) à vontade como Ação sem gastar espaços de magia.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 45,
      ingredients: { verde: 2, laranja: 1, amarelo: 1 }
    }),
    p({
      id: "poc_clarividencia",
      name: "Elixir de Clarividência",
      enName: "Elixir of Clairvoyance",
      group: "sentidos",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 650,
      unidentifiedName: "Frasco de Líquido Azul-Celeste Espelhado",
      surfaceDesc: "Líquido translúcido que reflete breves imagens de lugares distantes.",
      effect: "Ação: concede os efeitos da magia Clarividência por 10 minutos sem exigir Concentração nem componente material caro.",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "4 horas",
      craftMinutes: 240,
      craftCostPo: 220,
      ingredients: { branco: 1, azul: 2, amarelo: 1 }
    }),
    p({
      id: "poc_foco_arcano",
      name: "Tônico de Foco Arcano",
      enName: "Arcane Focus Tonic",
      group: "sentidos",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 170,
      unidentifiedName: "Frasco de Fluido Safira Cintilante",
      surfaceDesc: "Bebida gelada com leve formigamento na língua que clareia pensamentos em segundos.",
      effect: "Ação Bônus: por 1 hora, você tem Vantagem em Testes de Resistência de Constituição para manter Concentração em magias.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 55,
      ingredients: { azul: 2, branco: 1 }
    }),
    p({
      id: "poc_deteccao_magia",
      name: "Elixir de Detecção Arcana",
      enName: "Elixir of Arcane Detection",
      group: "sentidos",
      rarity: "Comum",
      itemType: "Elixir",
      valuePo: 45,
      unidentifiedName: "Frasco de Líquido Lilás Luminescente",
      surfaceDesc: "Fluido lilás translúcido que brilha mais intensamente perto de runas e amuletos.",
      effect: "Ação Bônus: concede os efeitos de Detectar Magia por 10 minutos sem exigir Concentração.",
      craftable: true,
      benchId: "artifice",
      craftDC: 11,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 15,
      ingredients: { roxo: 1, azul: 1 }
    }),
    p({
      id: "poc_ver_invisivel",
      name: "Colírio de Ver o Invisível",
      enName: "Eyedrops of See Invisibility",
      group: "sentidos",
      rarity: "Incomum",
      itemType: "Elixir",
      valuePo: 190,
      unidentifiedName: "Conta-Gotas de Cristal Prateado",
      surfaceDesc: "Pequeno frasco com fluido transparente e partículas prateadas suspensas.",
      effect: "Ação Bônus: pingado nos olhos, concede os efeitos de Ver o Invisível por 1 hora (enxerga criaturas/objetos invisíveis e o Plano Etéreo).",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 65,
      ingredients: { branco: 1, roxo: 1, amarelo: 1 }
    }),
    p({
      id: "poc_persuasao_mel",
      name: "Néctar da Língua de Prata",
      enName: "Silver-Tongue Nectar",
      group: "sentidos",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 150,
      unidentifiedName: "Frasco de Licor Rosado Perfumado",
      surfaceDesc: "Bebida doce de brilho perolado com aroma de jasmim, mel e especiarias nobres.",
      effect: "Ação Bônus: por 1 hora, você tem Vantagem em testes de Carisma (Persuasão e Enganação) ao interagir com Humanoides não-hostis.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 50,
      ingredients: { laranja: 2, branco: 1 }
    }),
    p({
      id: "poc_sentido_sismico",
      name: "Elixir de Sentido Sísmico",
      enName: "Tremorsense Elixir",
      group: "sentidos",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 580,
      unidentifiedName: "Frasco de Líquido Ocre Vibrante",
      surfaceDesc: "A superfície do líquido desenha anéis concêntricos a cada passo dado nas proximidades.",
      effect: "Ação Bônus: por 10 minutos, você ganha Sentido Sísmico de 18 m, detectando automaticamente a posição exata de qualquer criatura em contato com o mesmo solo ou parede.",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "3 horas",
      craftMinutes: 180,
      craftCostPo: 195,
      ingredients: { preto: 1, amarelo: 2, roxo: 1 }
    }),
    p({
      id: "poc_sonho_lucido",
      name: "Infusão do Sonho Lúcido",
      enName: "Lucid Dream Infusion",
      group: "sentidos",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 140,
      unidentifiedName: "Frasco de Chá Azul-Marinho Aromático",
      surfaceDesc: "Infusão de camomila lunar e folhas azuladas que acalma imediatamente os batimentos.",
      effect: "Bebida antes de dormir: você permanece consciente dos arredores (sem penalidade de sono na Percepção Passiva), fica imune à magia Sonho/pesadelos e conclui seu Descanso Longo em 6 horas.",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 13,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 45,
      ingredients: { azul: 2, laranja: 1 }
    }),
    p({
      id: "poc_memoria_eidetica",
      name: "Tônico de Memória Perfeita",
      enName: "Eidetic Memory Tonic",
      group: "sentidos",
      rarity: "Comum",
      itemType: "Poção",
      valuePo: 50,
      unidentifiedName: "Frasco de Líquido Violeta Claro",
      surfaceDesc: "Chá suave com sabor cítrico que desperta lembranças esquecidas.",
      effect: "Ação Bônus: por 1 hora, você lembra com precisão absoluta tudo o que viu ou leu nos últimos 7 dias e ganha Vantagem em testes de Inteligência (História, Investigação e Arcanismo).",
      craftable: true,
      benchId: "herbalismo",
      craftDC: 12,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 15,
      ingredients: { roxo: 1, amarelo: 1, verde: 1 }
    }),

    /* ========================================================================
       GRUPO 6 — COMBATE, FORÇA & ÓLEOS DE ARMA/ARMADURA (15 ITENS: #76 a #90)
       ======================================================================== */
    p({
      id: "poc_heroismo",
      name: "Poção de Heroísmo",
      enName: "Potion of Heroism",
      group: "combate",
      rarity: "Raro",
      itemType: "Poção",
      valuePo: 550,
      unidentifiedName: "Frasco de Líquido Azul-Dourado Efervescente",
      surfaceDesc: "Bebida azul brilhante cheia de bolhas douradas que cheira a brisa da manhã.",
      effect: "Ação Bônus: por 1 hora, você recebe 10 PV Temporários e fica sob os efeitos da magia Bênção (+1d4 em jogadas de ataque e Testes de Resistência) sem exigir Concentração!",
      craftable: true,
      benchId: "herbalismo",
      requiresFormulaScroll: true,
      craftDC: 16,
      craftTime: "4 horas",
      craftMinutes: 240,
      craftCostPo: 190,
      ingredients: { branco: 1, vermelho: 2, amarelo: 2 }
    }),
    p({
      id: "poc_sopro_fogo",
      name: "Poção de Sopro de Fogo",
      enName: "Potion of Fire Breath",
      group: "combate",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 200,
      unidentifiedName: "Frasco de Líquido Laranja Incandescente",
      surfaceDesc: "Fluido quente que emite estalos leves e cheira intensamente a pimenta e enxofre.",
      effect: "Ação Bônus: por 1 hora (até 3 usos), você pode usar uma Ação Bônus para exalar fogo em 1 alvo a até 9 m: TR DES CD 13 ou 4d6 de dano de Fogo (metade em sucesso).",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 70,
      ingredients: { vermelho: 2, laranja: 2 }
    }),
    p({
      id: "poc_forca_colina",
      name: "Poção de Força de Gigante da Colina",
      enName: "Potion of Hill Giant Strength",
      group: "combate",
      rarity: "Incomum",
      itemType: "Poção",
      valuePo: 260,
      unidentifiedName: "Frasco de Líquido Castanho Denso",
      surfaceDesc: "Fluido turvo e pesado contendo lascas de pedra-pomes suspensas.",
      effect: "Ação Bônus: seu valor de Força torna-se 21 (+5) por 1 hora (sem efeito se sua Força já for 21 ou superior).",
      craftable: true,
      benchId: "artifice",
      craftDC: 15,
      craftTime: "2 horas",
      craftMinutes: 120,
      craftCostPo: 90,
      ingredients: { vermelho: 2, amarelo: 2, verde: 1 }
    }),
    p({
      id: "poc_forca_gelo_pedra",
      name: "Poção de Força de Gigante do Gelo / Pedra",
      enName: "Potion of Frost/Stone Giant Strength",
      group: "combate",
      rarity: "Raro",
      itemType: "Poção",
      valuePo: 900,
      unidentifiedName: "Frasco de Líquido Branco-Cinza Granulado",
      surfaceDesc: "Bebida gélida com cristais minerais flutuando em suspensão.",
      effect: "Ação Bônus: seu valor de Força torna-se 23 (+6) por 1 hora (sem efeito se sua Força já for 23+).",
      craftable: false
    }),
    p({
      id: "poc_forca_fogo",
      name: "Poção de Força de Gigante do Fogo",
      enName: "Potion of Fire Giant Strength",
      group: "combate",
      rarity: "Raro",
      itemType: "Poção",
      valuePo: 1600,
      unidentifiedName: "Frasco de Líquido Rubro-Metálico Quente",
      surfaceDesc: "Fluido quente cor de brasa com pequenos flocos metálicos incandescentes.",
      effect: "Ação Bônus: seu valor de Força torna-se 25 (+7) por 1 hora (sem efeito se sua Força já for 25+).",
      craftable: false
    }),
    p({
      id: "poc_forca_nuvens",
      name: "Poção de Força de Gigante das Nuvens",
      enName: "Potion of Cloud Giant Strength",
      group: "combate",
      rarity: "Muito Raro",
      itemType: "Poção",
      valuePo: 11000,
      unidentifiedName: "Frasco de Líquido Prata-Celeste",
      surfaceDesc: "Fluido translúcido percorrido por nuvens prateadas em movimento constante.",
      effect: "Ação Bônus: seu valor de Força torna-se 27 (+8) por 1 hora (sem efeito se sua Força já for 27+).",
      craftable: false
    }),
    p({
      id: "poc_forca_tempestade",
      name: "Poção de Força de Gigante da Tempestade",
      enName: "Potion of Storm Giant Strength",
      group: "combate",
      rarity: "Lendário",
      itemType: "Poção",
      valuePo: 42000,
      unidentifiedName: "Frasco de Líquido Azul-Tempestade com Raios",
      surfaceDesc: "Minúsculos arcos elétricos cruzam um líquido azul-profundo que faz o vidro tremer.",
      effect: "Ação Bônus: seu valor de Força torna-se 29 (+9) por 1 hora (sem efeito se sua Força já for 29+).",
      craftable: false
    }),
    p({
      id: "poc_oleo_afiacao",
      name: "Óleo de Afiação",
      enName: "Oil of Sharpness",
      group: "combate",
      rarity: "Muito Raro",
      itemType: "Óleo",
      valuePo: 8000,
      unidentifiedName: "Frasco de Óleo Claro com Pó Prateado",
      surfaceDesc: "Óleo gelatinoso transparente cheio de minúsculos fragmentos espelhados.",
      effect: "1 minuto para aplicar em 1 arma Cortante/Perfurante ou até 5 munições: por 1 hora, torna-se arma mágica com bônus de +3 em ataque e dano!",
      craftable: false
    }),
    p({
      id: "poc_oleo_chamas",
      name: "Óleo de Lâmina Flamejante",
      enName: "Flaming-Blade Oil",
      group: "combate",
      rarity: "Incomum",
      itemType: "Óleo",
      valuePo: 180,
      unidentifiedName: "Frasco de Óleo Rubro Espesso",
      surfaceDesc: "Óleo alaranjado escuro que solta pequenas centelhas quando entra em contato com metal.",
      effect: "Ação Bônus: cobre 1 arma ou até 5 munições por 10 minutos. Acertos causam +1d6 de dano de Fogo adicional e iluminam 6 m.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 60,
      ingredients: { vermelho: 2, laranja: 1 }
    }),
    p({
      id: "poc_oleo_geada",
      name: "Óleo de Gume Gélido",
      enName: "Frost-Edge Oil",
      group: "combate",
      rarity: "Incomum",
      itemType: "Óleo",
      valuePo: 180,
      unidentifiedName: "Frasco de Óleo Azul Cristalizado",
      surfaceDesc: "Óleo azul pálido muito gelado que deixa rastros de geada sobre o aço.",
      effect: "Ação Bônus: cobre 1 arma ou até 5 munições por 10 minutos. Acertos causam +1d6 de dano de Frio adicional e reduzem o deslocamento do alvo em −3 m até o início do próximo turno.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 60,
      ingredients: { azul: 2, verde: 1 }
    }),
    p({
      id: "poc_oleo_trovao",
      name: "Óleo de Estalo Elétrico",
      enName: "Spark-Coil Oil",
      group: "combate",
      rarity: "Incomum",
      itemType: "Óleo",
      valuePo: 180,
      unidentifiedName: "Frasco de Óleo Amarelo-Ciano",
      surfaceDesc: "Fluido dourado-azulado que arrepia os pelos do braço quando segurado.",
      effect: "Ação Bônus: cobre 1 arma ou até 5 munições por 10 minutos. Acertos causam +1d6 de dano Elétrico adicional e impedem o alvo de usar Reações até o início do próximo turno.",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 60,
      ingredients: { azul: 1, amarelo: 2 }
    }),
    p({
      id: "poc_oleo_prata_liquida",
      name: "Óleo de Prata Líquida",
      enName: "Liquid Silver Oil",
      group: "combate",
      rarity: "Comum",
      itemType: "Óleo",
      valuePo: 60,
      unidentifiedName: "Frasco de Óleo Prateado Opaco",
      surfaceDesc: "Óleo espesso de brilho lunar que adere perfeitamente a qualquer lâmina.",
      effect: "Ação Bônus: reveste 1 arma ou até 10 munições por 1 hora como Arma Prateada (2024: supera resistências a armas comuns e causa +1 dado extra em Críticos contra Metamorfos).",
      craftable: true,
      benchId: "artifice",
      craftDC: 12,
      craftTime: "30 min",
      craftMinutes: 30,
      craftCostPo: 20,
      ingredients: { branco: 1, amarelo: 1 }
    }),
    p({
      id: "poc_oleo_tempera_dureza",
      name: "Óleo de Têmpera Alquímica",
      enName: "Alchemical Tempering Oil",
      group: "combate",
      rarity: "Incomum",
      itemType: "Óleo",
      valuePo: 160,
      unidentifiedName: "Frasco de Óleo Metálico Dourado",
      surfaceDesc: "Óleo pesado com cheiro de forja quente que fecha microfissuras em metal e madeira.",
      effect: "1 minuto de aplicação em 1 arma, armadura ou escudo: remove imediatamente até 2 pontos de Desgaste (−1/−2) e eleva o Dado de Dureza do equipamento em 1 degrau por 24 horas!",
      craftable: true,
      benchId: "artifice",
      craftDC: 14,
      craftTime: "1 hora",
      craftMinutes: 60,
      craftCostPo: 55,
      ingredients: { preto: 1, laranja: 1, amarelo: 1 }
    }),
    p({
      id: "poc_elixir_precisao_brutal",
      name: "Elixir da Precisão Brutal",
      enName: "Elixir of Brutal Precision",
      group: "combate",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 700,
      unidentifiedName: "Ampola de Líquido Carmesim-Negro",
      surfaceDesc: "Fluido denso com brilho metálico que acelera os reflexos visuais ao extremo.",
      effect: "Ação Bônus: por 1 minuto, suas jogadas de ataque com arma conseguem Acerto Crítico em 19 ou 20 no d20 (disparando Críticos Brutais) e você pode rolar duas vezes na tabela d100 de Crítico Brutal escolhendo o resultado preferido!",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 17,
      craftTime: "4 horas",
      craftMinutes: 240,
      craftCostPo: 240,
      ingredients: { preto: 1, vermelho: 2, branco: 1 }
    }),
    p({
      id: "poc_elixir_potencia_magica",
      name: "Elixir de Potência Arcana",
      enName: "Elixir of Arcane Potency",
      group: "combate",
      rarity: "Raro",
      itemType: "Elixir",
      valuePo: 850,
      unidentifiedName: "Frasco de Fluido Violeta com Estrelas",
      surfaceDesc: "Líquido roxo translúcido repleto de pontos cintilantes que giram em órbita.",
      effect: "Ação Bônus: por 10 minutos, você recebe +1 na CD de Resistência das suas magias e +1 nas jogadas de ataque mágico, além de recuperar imediatamente 1 Espaço de Magia gasto de até 2º círculo.",
      craftable: true,
      benchId: "artifice",
      requiresFormulaScroll: true,
      craftDC: 17,
      craftTime: "4 horas",
      craftMinutes: 240,
      craftCostPo: 280,
      ingredients: { branco: 2, azul: 2, roxo: 1 }
    })
  ];

  /* --------------------------------------------------------------------------
     INDEXAÇÃO & MOTOR DE PRODUÇÃO ZERO-SPOILER PARA BANCADAS (Q8-B / Q10-B)
     -------------------------------------------------------------------------- */
  const BY_ID = {};
  const CRAFTABLE_LIST = [];
  const CRAFTABLE_BY_ID = {};

  POTIONS_LIST.forEach((item) => {
    BY_ID[item.id] = item;
    if (item.craftable) {
      CRAFTABLE_LIST.push(item);
      CRAFTABLE_BY_ID[item.id] = item;
    }
  });

  function getHub()   { return global.LIVRO_ALMA_BANCADAS || null; }
  function getStore() { return global.LIVRO_ALMA_STORE || null; }
  function getEcon()  { return global.LIVRO_ALMA_ECONOMY || null; }

  function getById(id) { return BY_ID[id] || null; }

  function getByBench(benchId) {
    if (!benchId || benchId === "all") return CRAFTABLE_LIST.slice();
    return CRAFTABLE_LIST.filter((x) => x.benchId === benchId);
  }

  function checkBenchAccessForPotion(benchId, profile, options) {
    const hub = getHub();
    const opts = options || {};
    const p = hub ? hub.getProfile(profile) : (getStore() && getStore().getActiveProfile());
    if (!p || !p.character) return { ok: false, reasons: ["Selecione um personagem."] };
    if (hub && hub.isGmUnlocked()) return { ok: true, hasProf: true, hasPhys: true, reasons: [] };

    if (benchId === "herbalismo") {
      const herbApi = global.LIVRO_ALMA_HERBALISMO;
      if (herbApi && typeof herbApi.checkAccess === "function") return herbApi.checkAccess(p, opts);
      const hasProf = hub.hasToolProficiency(p, "kit_herbalismo");
      const hasPhys = hub.hasPhysicalToolInInventory(p, "kit_herbalismo");
      const reasons = [];
      if (!hasProf) reasons.push("Exige proficiência em Kit de Herbalismo.");
      if (opts.checkInventory !== false && !hasPhys) reasons.push("Exige Kit de Herbalismo no Inventário.");
      return { ok: reasons.length === 0, hasProf, hasPhys, reasons };
    }

    // Bancada de Artífice / Alquimia
    const artLvl = hub ? hub.getClassLevel(p, "artifice") : 0;
    const hasAlqProf = hub ? hub.hasToolProficiency(p, "suprimentos_alquimista") : false;
    const hasFunProf = hub ? hub.hasToolProficiency(p, "ferramentas_funileiro") : false;
    const hasProf = artLvl >= 1 || hasAlqProf || hasFunProf;

    const hasAlqPhys = hub ? hub.hasPhysicalToolInInventory(p, "suprimentos_alquimista") : false;
    const hasFunPhys = hub ? hub.hasPhysicalToolInInventory(p, "ferramentas_funileiro") : false;
    const hasPhys = hasAlqPhys || hasFunPhys;

    const reasons = [];
    if (!hasProf) reasons.push("Exige Artífice ou proficiência em Suprimentos de Alquimista / Funileiro.");
    if (opts.checkInventory !== false && !hasPhys) reasons.push("Porte Suprimentos de Alquimista ou Ferramentas de Funileiro no Inventário.");
    return { ok: reasons.length === 0, hasProf, hasPhys, reasons };
  }

  function getKnownPotionRecipes(profile) {
    const hub = getHub();
    if (!hub) return [];
    return hub.getKnownRecipes("pocoes", profile);
  }

  function knowsPotionRecipe(potionId, profile) {
    return getKnownPotionRecipes(profile).includes(potionId);
  }

  function getPotionAllowance(profile) {
    const hub = getHub();
    const p = hub ? hub.getProfile(profile) : null;
    if (!p || !p.character) {
      return { eligible: false, totalFreePicks: 0, nonDefaultKnown: 0, remainingFreePicks: 0 };
    }
    const canHerb = checkBenchAccessForPotion("herbalismo", p, { checkInventory: false }).hasProf;
    const canArt = checkBenchAccessForPotion("artifice", p, { checkInventory: false }).hasProf;
    if (!canHerb && !canArt) {
      return { eligible: false, totalFreePicks: 0, nonDefaultKnown: 0, remainingFreePicks: 0 };
    }
    const attrs = hub.getEffectiveAttrs(p);
    const bestMod = Math.max(hub.getMod(attrs.INT), hub.getMod(attrs.SAB));
    const isSpec = hub.isCurandeiro(p) || hub.getClassLevel(p, "artifice") >= 1;
    const starterPicks = Math.max(2, 2 + bestMod) + (isSpec ? 2 : 0);
    const milestones = [5, 9, 13, 17].filter((m) => hub.getTotalLevel(p) >= m).length * 2;
    const known = getKnownPotionRecipes(p);
    const totalFreePicks = starterPicks + milestones;
    return {
      eligible: true,
      totalFreePicks,
      nonDefaultKnown: known.length,
      remainingFreePicks: Math.max(0, totalFreePicks - known.length)
    };
  }

  function learnPotionRecipe(potionId, sourceLabel, profile) {
    const hub = getHub();
    const item = CRAFTABLE_BY_ID[potionId];
    if (!hub || !item) return { ok: false, reason: "Fórmula de poção não é produzível." };
    return hub.learnRecipe("pocoes", item.id, sourceLabel || "Fórmula de Poção", profile);
  }

  function canCraftPotion(potionId, profile, options) {
    const opts = options || {};
    const hub = getHub();
    const st = getStore();
    const econ = getEcon();
    const p = hub ? hub.getProfile(profile) : (st && st.getActiveProfile());
    const item = CRAFTABLE_BY_ID[potionId];
    if (!p || !item) return { ok: false, reasons: ["Poção não produzível em bancada."], item: null };

    const reasons = [];
    const gm = hub && hub.isGmUnlocked();

    if (!gm) {
      const access = checkBenchAccessForPotion(item.benchId, p, opts);
      if (!access.ok) reasons.push(...access.reasons);
      if (!opts.ignoreKnownCheck && !knowsPotionRecipe(item.id, p)) {
        reasons.push(item.requiresFormulaScroll
          ? "Fórmula Rara desconhecida (estude com amostra ou leia Pergaminho QR do Mestre)."
          : "Você ainda não conhece esta fórmula.");
      }
    }

    if (opts.consumeStock !== false && hub && item.ingredients && Object.keys(item.ingredients).length) {
      const hChk = hub.checkHerbStockForRecipe(p.inventory && p.inventory.herbs, item.ingredients, p, opts);
      if (!hChk.ok) reasons.push(`Faltam Ramos: ${hChk.missing.join(", ")}`);
    }

    const goldCost = Number(item.craftCostPo) || 0;
    if (opts.consumeGold !== false && goldCost > 0 && !gm) {
      const copperHave = econ && typeof econ.getTotalCopper === "function"
        ? econ.getTotalCopper(p.inventory && p.inventory.currencies)
        : (st ? st.getTotalCopper(p.inventory && p.inventory.currencies) : 0);
      if (copperHave < Math.round(goldCost * 100)) {
        reasons.push(`Faltam reagentes (${goldCost} po)`);
      }
    }

    return { ok: reasons.length === 0, reasons, item };
  }

  function getPotionCraftBonus(benchId, profile) {
    const hub = getHub();
    const p = hub ? hub.getProfile(profile) : null;
    if (!hub || !p) return { attr: "INT", bonus: 0 };
    const attrs = hub.getEffectiveAttrs(p);
    const bp = hub.getBP(p);
    const attr = benchId === "artifice"
      ? "INT"
      : ((Number(attrs.SAB) || 10) >= (Number(attrs.INT) || 10) ? "SAB" : "INT");
    const hasProf = checkBenchAccessForPotion(benchId, p, { checkInventory: false }).hasProf;
    return { attr, bonus: hub.getMod(attrs[attr]) + (hasProf ? bp : 0) };
  }

  function brewPotionRecipe(potionId, profile, options) {
    const opts = options || {};
    const hub = getHub();
    const st = getStore();
    const econ = getEcon();
    const p = hub ? hub.getProfile(profile) : (st && st.getActiveProfile());
    const chk = canCraftPotion(potionId, p, opts);
    if (!chk.ok || !st) {
      return { ok: false, success: false, reason: (chk.reasons || ["Preparo indisponível."]).join(" • ") };
    }

    const item = chk.item;
    const gm = hub && hub.isGmUnlocked();
    const bonusInfo = getPotionCraftBonus(item.benchId, p);
    const d20 = hub ? hub.rollDie(20) : (st.rollDie ? st.rollDie(20) : Math.floor(Math.random() * 20) + 1);
    const isCrit = d20 === 20;
    const isFumble = d20 === 1;
    const total = d20 + bonusInfo.bonus;
    const success = gm || isCrit || (!isFumble && total >= item.craftDC);

    if (opts.consumeStock !== false && hub && item.ingredients && Object.keys(item.ingredients).length) {
      hub.consumeHerbStock(p, item.ingredients, opts);
    }
    const goldCost = Number(item.craftCostPo) || 0;
    if (opts.consumeGold !== false && goldCost > 0 && !gm) {
      if (econ && typeof econ.spendMoney === "function") {
        econ.spendMoney(goldCost, "po", { profile: p, reason: "bancada:potion-reagents", label: `Reagentes: ${item.name}` });
      } else {
        st.spendMoney(goldCost, "po", { profile: p, reason: "bancada:potion-reagents" });
      }
    }

    let qty = 0;
    let created = null;
    if (success) {
      qty = isCrit ? 2 : 1;
      const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS;
      const payload = reg && typeof reg.toInventoryPayload === "function"
        ? reg.toInventoryPayload(item, { qty })
        : {
            name: item.name,
            magicItemId: item.id,
            rarity: item.rarity,
            category: "consumable",
            subType: "potion",
            qty,
            weightKg: item.weightKg,
            valuePo: item.valuePo,
            desc: `[${item.rarity} • ${item.itemType}] ${item.effect}`
          };
      payload.containerId = "cont_mochila";
      created = st.addItemToInventory(payload, p);
    }

    if (opts.advanceTime && item.craftMinutes > 0 && global.LIVRO_ALMA_TIME && typeof global.LIVRO_ALMA_TIME.advanceMinutes === "function") {
      global.LIVRO_ALMA_TIME.advanceMinutes(item.craftMinutes, { reason: "bancada:potion-brew" });
    }

    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.recordExternalRoll === "function") {
      global.LIVRO_ALMA_DICE.recordExternalRoll({
        label: `Preparo: ${item.name}`,
        source: item.benchId === "artifice" ? "Bancada Artífice" : "Bancada Herbalismo",
        expression: `1d20+${bonusInfo.bonus}`,
        total,
        breakdown: `[${d20}] +${bonusInfo.bonus} vs CD ${item.craftDC} → ${isCrit ? "20 NAT (2 doses!)" : (success ? "Sucesso (1 dose)" : "Falha")}`,
        isCrit,
        isFumble
      });
    }

    st.save("bancada:potion-brew");
    const summary = isCrit
      ? `🌟 20 NATURAL! Rendimento dobrado: 2× ${item.name} adicionadas à mochila!`
      : (success
        ? `🧪 Preparo concluído (${d20}+${bonusInfo.bonus}=${total} vs CD ${item.craftDC}): 1× ${item.name} guardada na mochila!`
        : `⚠️ Preparo falhou (${d20}+${bonusInfo.bonus}=${total} vs CD ${item.craftDC}) — reagentes consumidos.`);

    return { ok: true, success, isCrit, isFumble, d20, total, craftDC: item.craftDC, qty, item, created, summary };
  }

  function rollStudyPotion(potionId, profile, options) {
    const opts = options || {};
    const hub = getHub();
    const st = getStore();
    const p = hub ? hub.getProfile(profile) : (st && st.getActiveProfile());
    const item = CRAFTABLE_BY_ID[potionId];
    if (!p || !item) return { ok: false, reason: "Poção não produzível." };

    const access = checkBenchAccessForPotion(item.benchId, p, opts);
    if (!access.ok && !(hub && hub.isGmUnlocked())) return { ok: false, reason: access.reasons.join(" • ") };
    if (knowsPotionRecipe(item.id, p)) return { ok: false, reason: `Você já conhece a fórmula de ${item.name}.` };

    if (item.requiresFormulaScroll && !opts.ignoreSample && !(hub && hub.isGmUnlocked())) {
      const items = (p.inventory && Array.isArray(p.inventory.items)) ? p.inventory.items : [];
      const sample = items.find((it) => it && (it.magicItemId === item.id || (hub && hub.norm(it.name) === hub.norm(item.name))) && (Number(it.qty) || 0) > 0);
      if (!sample) {
        return { ok: false, reason: `Fórmula Rara: exige 1 amostra de ${item.name} na mochila para engenharia reversa ou um Pergaminho QR do Mestre.` };
      }
      sample.qty -= 1;
      p.inventory.items = items.filter((x) => x && (Number(x.qty) || 0) > 0);
    }

    const bonusInfo = getPotionCraftBonus(item.benchId, p);
    const d20 = hub ? hub.rollDie(20) : Math.floor(Math.random() * 20) + 1;
    const total = d20 + bonusInfo.bonus;
    const success = d20 === 20 || (d20 !== 1 && total >= item.craftDC);

    if (success) learnPotionRecipe(item.id, "Estudo na Bancada", p);
    else if (st) st.save("bancada:potion-study-failed");

    if (global.LIVRO_ALMA_TIME && typeof global.LIVRO_ALMA_TIME.advanceHours === "function") {
      global.LIVRO_ALMA_TIME.advanceHours(1, { reason: "bancada:potion-study" });
    }

    return {
      ok: true,
      success,
      d20,
      total,
      craftDC: item.craftDC,
      item,
      summary: success
        ? `📖 Estudo concluído (${total} vs CD ${item.craftDC})! Fórmula de ${item.name} aprendida!`
        : `📖 Estudo sem sucesso (${total} vs CD ${item.craftDC}) — tente novamente após outra hora de estudo.`
    };
  }

  function buildFormulaQrPayload(potionId, note) {
    const item = CRAFTABLE_BY_ID[potionId];
    if (!item) return null;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    const ingTxt = herbApi && typeof herbApi.formatIngredientsText === "function"
      ? herbApi.formatIngredientsText(item.ingredients)
      : Object.keys(item.ingredients || {}).map((k) => `${item.ingredients[k]}× ${k}`).join(" + ");
    return {
      kind: "receita_pocao",
      potionId: item.id,
      title: `Fórmula Alquímica: ${item.name}`,
      author: "Mestre / Boticário",
      body: `Bancada: ${item.benchId === "artifice" ? "Artífice/Alquimia" : "Herbalismo"} • CD ${item.craftDC} • Ramos: ${ingTxt} + ${item.craftCostPo || 0} po. ${item.effect}${note ? ` — ${note}` : ""}`,
      addQuest: false
    };
  }

  function applyFormulaQrPayload(payload, profile) {
    if (!payload || payload.kind !== "receita_pocao" || !payload.potionId) {
      return { ok: false, reason: "Pacote QR de fórmula de poção inválido." };
    }
    return learnPotionRecipe(payload.potionId, payload.author ? `Pergaminho QR (${payload.author})` : "Pergaminho QR", profile);
  }

  /* --------------------------------------------------------------------------
     REGISTRO AUTOMÁTICO NO MOTOR DE ITENS MÁGICOS & NA CENTRAL DE BANCADAS
     -------------------------------------------------------------------------- */
  const regItems = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (regItems && typeof regItems.registerMagicItems === "function") {
    regItems.registerMagicItems(POTIONS_LIST, {
      packId: "pocoes_expandidas_v7",
      label: "Poções, Bálsamos, Elixires & Óleos (90)",
      source: "Campanha (Poções)",
      priority: 2
    });
  }

  const hub = getHub();
  if (hub && typeof hub.registerRecipeDomain === "function") {
    hub.registerRecipeDomain("pocoes", {
      label: "Poções, Bálsamos & Elixires",
      catalog: CRAFTABLE_LIST,
      byId: CRAFTABLE_BY_ID,
      starterDefaults: [], // Q10-B: 100% Zero-Spoiler até aprender/estudar/QR
      benchKey: "herbalismo",
      computeAllowance: getPotionAllowance,
      validateLearn(recipe, prof) {
        if (!recipe || !recipe.craftable) return { ok: false, reason: "Item não produzível em bancada." };
        if (recipe.requiresFormulaScroll && !hub.isGmUnlocked()) {
          return { ok: false, reason: "Fórmula Rara: exige estudo com amostra física ou Pergaminho QR do Mestre." };
        }
        return { ok: true };
      }
    });
  }

  const API = {
    VERSION: "7.0.0",
    GROUPS,
    LIST: POTIONS_LIST,
    BY_ID,
    CRAFTABLE_LIST,
    CRAFTABLE_BY_ID,
    COUNTS: {
      total: POTIONS_LIST.length,
      craftable: CRAFTABLE_LIST.length,
      herbalismo: CRAFTABLE_LIST.filter((x) => x.benchId === "herbalismo").length,
      artifice: CRAFTABLE_LIST.filter((x) => x.benchId === "artifice").length,
      lootOnly: POTIONS_LIST.length - CRAFTABLE_LIST.length
    },
    getById,
    getByBench,
    checkBenchAccessForPotion,
    getKnownPotionRecipes,
    knowsPotionRecipe,
    getPotionAllowance,
    learnPotionRecipe,
    canCraftPotion,
    getPotionCraftBonus,
    brewPotionRecipe,
    rollStudyPotion,
    buildFormulaQrPayload,
    applyFormulaQrPayload
  };

  global.LIVRO_ALMA_POCOES = API;
})(window);
