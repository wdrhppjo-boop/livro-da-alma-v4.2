/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 78: 68 MATERIAIS, FORJA & ZERO-SPOILER
   Arquivo: data/oficina/materiais.js
   Dependências opcionais (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/codex/regras-maestrias.js (GRIMORIO_REGRAS, GRIMORIO_RNG)
   Conteúdo completo (68 Materiais):
     - 18 Metais (Tier D a S)
     - 15 Vegetais (Tier D a S)
     - 22 Geológicos (Tier D a S)
     - 13 Orgânicos (Tier C a S, incluindo Artrópode Treinado escalável)
     - Motor de Junção (até 4 materiais — Tier SS / Tier SA)
     - Extrator de Combate/Armadura (`getCombatModifiersForItem`)
     - Filtro Zero-Spoiler sincronizado com `relics.byItemId` e desbloqueio
       (`unlockMaterialForProfile`) + Orçamento da Oficina NPC v3.0
   ============================================================================ */

(function (global) {
  "use strict";

  const HARDNESS_RANK = { d4: 1, d6: 2, d8: 3, d10: 4, d12: 5, d20: 6, d100: 7, "∞": 8 };
  const TIER_RANK     = { D: 1, C: 2, B: 3, A: 4, S: 5 };
  const ENCHANT_RANK  = { incomum: 1, raro: 2, muito_raro: 3, lendario: 4 };

  const FAMILY_TOOL_MAP = {
    "Metal":     { family: "Metal",     toolIds: ["ferramentas_ferreiro"],                         label: "Ferramentas de Ferreiro",                  attr: "FOR" },
    "Vegetal":   { family: "Vegetal",   toolIds: ["ferramentas_carpinteiro", "ferramentas_entalhador"], label: "Ferramentas de Carpinteiro ou Entalhador", attr: "DES" },
    "Geológico": { family: "Geológico", toolIds: ["ferramentas_joalheiro"],                        label: "Ferramentas de Joalheiro",                 attr: "INT" },
    "Orgânico":  { family: "Orgânico",  toolIds: ["ferramentas_coureiro"],                         label: "Ferramentas de Coureiro",                  attr: "DES" }
  };

  const PLAYER_FORGE_TIERS   = ["D", "C"];
  const FORGE_BASE_DC        = { D: 12, C: 15, B: 18, A: 22, S: 26 };
  const CRAFT_HOURS_BY_TIER  = { D: 24, C: 24, B: 48, A: 96, S: 192 };

  const NPC_TIER_RULES = {
    D: { minArtisanPde: 1, orbTier: "comum",      orbsCost: 1, label: "Tier D (Inferior)" },
    C: { minArtisanPde: 1, orbTier: "comum",      orbsCost: 1, label: "Tier C (Comum)" },
    B: { minArtisanPde: 2, orbTier: "incomum",    orbsCost: 2, label: "Tier B (Veterano)" },
    A: { minArtisanPde: 4, orbTier: "raro",       orbsCost: 3, label: "Tier A (Mestre)" },
    S: { minArtisanPde: 6, orbTier: "muito_raro", orbsCost: 5, label: "Tier S (Lendário)" }
  };

  /* --------------------------------------------------------------------------
     CATÁLOGO COMPLETO DOS 68 MATERIAIS (18 + 15 + 22 + 13)
     -------------------------------------------------------------------------- */
  const MATERIALS_LIST = [
    /* ======================== 1. METAIS (18) ======================== */
    {
      id: "cobre", name: "Cobre", family: "Metal", tier: "D", costMult: 2, hardness: "d4", bonus: -1, weightMult: 1, isLiving: false,
      palette: { base: "#c86d42", light: "#eb9a6c", dark: "#7a3b1e", glow: "#f3b38b" },
      shortDesc: "Bom contra eletricidade.",
      description: "Metal avermelhado e maleável com forte afinidade elétrica. Suave demais para armas de combate, mas imune ao desgaste causado por raios.",
      flags: { immuneWearTypes: ["Elétrico"] },
      effects: [{ scope: "Geral", text: "Qualquer item feito de cobre não perde durabilidade por motivos de eletricidade." }]
    },
    {
      id: "ouro", name: "Ouro", family: "Metal", tier: "D", costMult: 100, hardness: "d4", bonus: -2, weightMult: 2, isLiving: false,
      palette: { base: "#e0b33b", light: "#ffe680", dark: "#8c6512", glow: "#fff0a6" },
      shortDesc: "Suave, resistente à corrosão e muito pesado.",
      description: "Metal precioso de brilho inigualável. Embora suave e inadequado para combate, resiste à corrosão por gerações.",
      flags: { immuneWearEnv: ["umidade", "corrosao"] },
      effects: [{ scope: "Geral", text: "Não perde durabilidade por umidade ou corrosão. Itens de ouro pesam o dobro do peso padrão." }]
    },
    {
      id: "bronze", name: "Bronze", family: "Metal", tier: "C", costMult: 1, hardness: "d4", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#a9763c", light: "#d6a468", dark: "#63411b", glow: "#e3b882" },
      shortDesc: "Resistente à corrosão.",
      description: "Liga clássica de cobre e estanho, fácil de moldar e naturalmente resistente à ferrugem e maresia.",
      flags: { immuneWearEnv: ["umidade", "corrosao"] },
      effects: [{ scope: "Geral", text: "Itens de bronze não perdem durabilidade por motivos de umidade ou corrosão." }]
    },
    {
      id: "ferro", name: "Ferro", family: "Metal", tier: "C", costMult: 1, hardness: "d6", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#7e858c", light: "#aeb5bc", dark: "#464b52", glow: "#c7ced4" },
      shortDesc: "Material básico, acessível e confiável.",
      description: "O pilar da metalurgia comum. Acessível, simples de trabalhar e sólido para armas e armaduras iniciais.",
      flags: {},
      effects: [{ scope: "Geral", text: "Material padrão de referência para equipamentos metálicos." }]
    },
    {
      id: "prata", name: "Prata", family: "Metal", tier: "C", costMult: 2, hardness: "d6", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#cfd8df", light: "#f4f8fb", dark: "#7a8691", glow: "#ffffff" },
      shortDesc: "Eficaz contra licantropos, corruptores e mortos-vivos.",
      description: "Metal precioso e condutor. Muitas criaturas sobrenaturais vulneráveis à prata têm suas resistências superadas por este metal.",
      flags: { silvered: true, immuneWearTypes: ["Elétrico"] },
      effects: [
        { scope: "Armas", text: "Supera resistências e imunidades a armas não mágicas de monstros suscetíveis à prata." },
        { scope: "Geral", text: "Armas corpo a corpo e munições de prata não perdem durabilidade por eletricidade." }
      ]
    },
    {
      id: "dlarun", name: "Dlarun", family: "Metal", tier: "C", costMult: 30, hardness: "d4", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#7bc6d9", light: "#c9f2fc", dark: "#346e82", glow: "#a8ecff" },
      shortDesc: "Metal gélido (+1 dano de Frio).",
      description: "Metal exótico que reage ao frio extremo como outros metais reagem ao calor, sendo forjado em temperaturas glaciais.",
      flags: { bonusElementalFlat: { amount: 1, type: "Frio" }, armorResistTypes: ["Frio"], wearDisadvantage: ["Fogo"] },
      effects: [
        { scope: "Armas", text: "Armas corpo a corpo, arremesso ou munições recebem +1 de dano de Frio." },
        { scope: "Armaduras", text: "Concede resistência a Frio e vantagem contra exaustão por frio extremo." },
        { scope: "Escudos", text: "Maestria adicional Aparar (apenas contra ataques à distância ou em área de Frio)." },
        { scope: "Geral", text: "Desvantagem em testes de durabilidade causados por calor ou dano de Fogo." }
      ]
    },
    {
      id: "ferro_febril", name: "Ferro Febril", family: "Metal", tier: "C", costMult: 30, hardness: "d4", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#c74b2b", light: "#ff8c59", dark: "#6e1f0e", glow: "#ff6a2b" },
      shortDesc: "Metal vulcânico (+1 dano de Fogo).",
      description: "Metal vulcânico que absorve energia térmica e se solidifica no frio, irradiando calor latente em combate.",
      flags: { bonusElementalFlat: { amount: 1, type: "Fogo" }, armorResistTypes: ["Fogo"], wearDisadvantage: ["Frio"] },
      effects: [
        { scope: "Armas", text: "Armas corpo a corpo, arremesso ou munições recebem +1 de dano de Fogo." },
        { scope: "Armaduras", text: "Concede resistência a Fogo e vantagem contra exaustão por ambientes quentes." },
        { scope: "Escudos", text: "Maestria adicional Aparar (apenas contra ataques à distância ou em área de Fogo)." },
        { scope: "Geral", text: "Desvantagem em testes de durabilidade causados por frio ou dano de Frio." }
      ]
    },
    {
      id: "aco", name: "Aço", family: "Metal", tier: "B", costMult: 30, hardness: "d8", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#9ba6b2", light: "#dbe4ed", dark: "#535d68", glow: "#eef4fa" },
      shortDesc: "Excelente custo-benefício (+1, d8).",
      description: "Liga de ferro e carbono de alta resistência e flexibilidade, padrão de ouro dos guerreiros veteranos.",
      flags: {},
      effects: [{ scope: "Geral", text: "Qualidade Tier B (+1 no modificador, dureza d8)." }]
    },
    {
      id: "prata_alquimica", name: "Prata Alquímica", family: "Metal", tier: "B", costMult: 35, hardness: "d6", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#dce7f2", light: "#ffffff", dark: "#8192a3", glow: "#b8e6ff" },
      shortDesc: "Versão aprimorada da prata (+1 dano extra em vulneráveis).",
      description: "Prata refinada por processos alquímicos avançados, com brilho intenso e letalidade ampliada contra criaturas sobrenaturais.",
      flags: { silvered: true, silverExtraDmg: 1 },
      effects: [{ scope: "Armas", text: "Monstros afetados por prata são afetados por este material e sofrem +1 de dano extra." }]
    },
    {
      id: "aco_verde_baatoriano", name: "Aço Verde Baatoriano", family: "Metal", tier: "B", costMult: 35, hardness: "d8", bonus: 1, weightMult: 0.5, isLiving: false,
      palette: { base: "#3e7d55", light: "#77c48f", dark: "#1d452c", glow: "#58e887" },
      shortDesc: "Metade do peso; +2 dano e supera resistências de Corruptores.",
      description: "Metal exótico oriundo dos Nove Infernos de Baator. Tão resistente quanto o aço, porém com metade do peso e letal contra corruptores.",
      flags: { fiendBane: 2, armorAcBonusVs: { type: "Corruptor", amount: 1 }, lightWeight: true },
      effects: [
        { scope: "Armas", text: "Supera resistências e imunidades de Corruptores e causa +2 de dano extra contra eles." },
        { scope: "Armaduras", text: "Armaduras médias, pesadas e escudos concedem +1 na CA contra Corruptores." },
        { scope: "Geral", text: "Pesa metade do peso de um item equivalente de aço comum." }
      ]
    },
    {
      id: "virestal", name: "Virestal", family: "Metal", tier: "B", costMult: 55, hardness: "d10", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#5e8f6b", light: "#9fd1ac", dark: "#2e4f37", glow: "#7cff9b" },
      shortDesc: "Superfície porosa que dobra a duração de óleos e venenos.",
      description: "Metal esverdeado de veias subterrâneas cuja estrutura microscópica porosa retém venenos e óleos na lâmina pelo dobro do tempo.",
      flags: { doublePoisonDuration: true },
      effects: [{ scope: "Armas", text: "Óleos e venenos aplicados permanecem ativos pelo dobro do tempo normal." }]
    },
    {
      id: "aco_damasco", name: "Aço Damasco", family: "Metal", tier: "A", costMult: 150, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#7e8e9e", light: "#d6e2ed", dark: "#38434f", glow: "#b3cde0" },
      shortDesc: "Padrões ondulados de elite (+2, d20).",
      description: "Forjado pela fusão dobrada de diferentes aços, resultando em padrões ondulados inconfundíveis e retenção de fio superior.",
      flags: {},
      effects: [{ scope: "Geral", text: "Qualidade Tier A (+2 no modificador, dureza d20)." }]
    },
    {
      id: "mithral", name: "Mithral", family: "Metal", tier: "A", costMult: 175, hardness: "d20", bonus: 2, weightMult: 0.5, isLiving: false,
      palette: { base: "#c8dff0", light: "#ffffff", dark: "#69859e", glow: "#9ee2ff" },
      shortDesc: "Metade do peso, sem req. FOR e golpe poderoso −5/+10 (1×/rodada).",
      description: "Metal lendário de brilho lunar prateado que une extrema leveza a uma resistência impressionante.",
      flags: { noStrReq: true, noStealthDis: true, canSleepInArmor: true, powerAttack: true, lightWeight: true },
      effects: [
        { scope: "Armas", text: "Remove requerimento de Força. Uma vez por rodada, pode aplicar −5 no ataque para ganhar +10 no dano." },
        { scope: "Armaduras", text: "Remove requerimento de Força e desvantagem em Furtividade; permite dormir de armadura sem penalidade." },
        { scope: "Geral", text: "Peso Leve: pesa metade do peso padrão (arredondado para baixo; não acumula com outro material leve)." }
      ]
    },
    {
      id: "starmetal", name: "StarMetal", family: "Metal", tier: "S", costMult: 400, hardness: "d100", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#7b84a8", light: "#dbe3ff", dark: "#383e59", glow: "#a8c0ff" },
      shortDesc: "Metal meteórico; suporta encantamentos até Lendário.",
      description: "Extraído de meteoritos, cintila como um céu estrelado. É o único metal capaz de sustentar encantamentos de raridade Muito Rara e Lendária.",
      flags: { enchantMaxRarity: "lendario", ignoreNonMagic: true },
      effects: [{ scope: "Geral", text: "Encantabilidade: suporta criação de itens mágicos Raros, Muito Raros e Lendários. Supera resistências/imunidades não mágicas (Tier S)." }]
    },
    {
      id: "adamante", name: "Adamante", family: "Metal", tier: "S", costMult: 500, hardness: "∞", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#475866", light: "#9ec2db", dark: "#1d262e", glow: "#6ef0ff" },
      shortDesc: "Indestrutível (∞), dobro de dano em estruturas, +2 vs Constructos.",
      description: "O ápice absoluto da metalurgia. Imutável, eterno e indestrutível até mesmo diante da magia Desejo.",
      flags: { indestructible: true, doubleStructureDmg: true, constructBane: 2, critDamageHalved: true, ignoreNonMagic: true },
      effects: [
        { scope: "Armas", text: "Supera resistências e imunidades. Dano dobrado contra estruturas e +2 de dano contra Constructos." },
        { scope: "Armaduras", text: "Acertos críticos contra você causam metade do dano; você não pode ser teleportado contra a vontade." },
        { scope: "Escudos", text: "Maestria adicional Defletir contra energia, +BP em TR de área de energia e imunidade a Mísseis Mágicos." },
        { scope: "Geral", text: "Imune a qualquer desgaste ou alteração (Dureza ∞), mesmo pela magia Desejo." }
      ]
    },
    {
      id: "aco_negro", name: "Aço Negro", family: "Metal", tier: "S", costMult: 500, hardness: "d100", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#2f2740", light: "#876bb8", dark: "#120d1a", glow: "#b785ff" },
      shortDesc: "Absorve Fogo/Frio/Elétrico/Ácido (+2 dano e conversão elemental por 8h).",
      description: "Metal místico de brilho prateado e reflexos púrpuras que absorve danos elementais, escurecendo como o céu noturno ao dominar os quatro elementos.",
      flags: { elementalAbsorb: true, ignoreNonMagic: true, immuneWearTypes: ["Fogo", "Frio", "Elétrico", "Ácido"], immuneWearEnv: ["umidade"] },
      effects: [
        { scope: "Armas", text: "Ao sofrer ou canalizar dano elemental (Fogo, Frio, Elétrico ou Ácido), ganha +2 de dano daquele elemento por 8h (substitui o anterior) e pode converter todo o dano físico no elemento." },
        { scope: "Armaduras", text: "Ao receber dano elemental, adquire resistência àquele elemento por 8h (acumula até os 4 elementos)." },
        { scope: "Escudos", text: "Ao sofrer dano elemental, ganha Aparar contra ataques à distância/área daquele elemento por 8h." },
        { scope: "Geral", text: "Não perde durabilidade por fogo, frio, eletricidade, ácido ou umidade." }
      ]
    },
    {
      id: "ebano", name: "Ébano", family: "Metal", tier: "S", costMult: 500, hardness: "d100", bonus: 3, weightMult: 0.5, isLiving: false,
      palette: { base: "#222126", light: "#5c5766", dark: "#09080a", glow: "#9b87c4" },
      shortDesc: "Maestria adicional Crítico (cumulativa), metade do peso e anticorrosivo.",
      description: "Metal negro como a noite sem estrelas que absorve a luz ao redor e amplifica letalmente a precisão crítica de seu portador.",
      flags: { extraMastery: "Crítico", critRangeBonus: 1, canSleepInArmor: true, lightWeight: true, ignoreNonMagic: true, immuneWearEnv: ["umidade", "corrosao"] },
      effects: [
        { scope: "Armas", text: "Concede a Maestria adicional Crítico (19–20, cumulativa até 16–20)." },
        { scope: "Armaduras", text: "Armaduras e escudos: 3×/dia ao sofrer dano, role 1d12 e subtraia do dano. Permite dormir sem penalidade." },
        { scope: "Geral", text: "Não perde durabilidade por umidade ou corrosão. Peso Leve: metade do peso padrão." }
      ]
    },
    {
      id: "elementium", name: "Elementium", family: "Metal", tier: "S", costMult: 500, hardness: "d100", bonus: 3, weightMult: 1, isLiving: true,
      palette: { base: "#b8442a", light: "#ffd078", dark: "#471414", glow: "#ff8c38" },
      shortDesc: "Material Vivo elemental (+1d4 Fogo/Frio/Elétrico/Ácido + conversão).",
      description: "Fusão rara de metal vivo com um espírito elemental. Pulsa com a cor do elemento vinculado e reage às emoções do portador.",
      flags: { elementalChoiceDice: "1d4", canConvertElemental: true, ignoreNonMagic: true },
      effects: [
        { scope: "Material Vivo", text: "Consciente e vinculado ao dono; move-se 1,5 m/rodada até ele se separado. Causa 1d10 de dano/turno em criaturas não autorizadas que tentarem empunhá-lo." },
        { scope: "Armas", text: "Escolha Fogo, Frio, Elétrico ou Ácido: causa +1d4 de dano do elemento escolhido e permite converter o dano físico nesse elemento." },
        { scope: "Armaduras", text: "Armaduras médias e pesadas conferem imunidade ao elemento escolhido." },
        { scope: "Escudos", text: "Ganha Defletir contra o elemento escolhido e +BP em TR contra efeitos em área daquele elemento." },
        { scope: "Geral", text: "Imune a desgaste do elemento escolhido; repara totalmente após 1 minuto absorvendo ou canalizando esse elemento." }
      ]
    },

    /* ======================== 2. VEGETAIS (15) ======================== */
    {
      id: "madeira_podre", name: "Madeira Podre", family: "Vegetal", tier: "D", costMult: 1, hardness: "d4", bonus: -1, weightMult: 1, isLiving: false,
      palette: { base: "#5e4c3a", light: "#87725c", dark: "#302418", glow: "#9c8770" },
      shortDesc: "Madeira deteriorada por falta de cuidados (−1).",
      description: "Resultado da negligência e exposição à umidade sem tratamento com óleo de linhaça fervido.",
      flags: {},
      effects: [{ scope: "Geral", text: "Qualidade inferior Tier D (−1 no modificador, dureza d4)." }]
    },
    {
      id: "carvalho", name: "Carvalho", family: "Vegetal", tier: "C", costMult: 1, hardness: "d6", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#8b5e34", light: "#bd8b5b", dark: "#4f3217", glow: "#cfa070" },
      shortDesc: "Madeira comum e robusta.",
      description: "Madeira tradicional e resistente usada em cabos, arcos, bordões e hastes por todo o continente.",
      flags: {},
      effects: [{ scope: "Geral", text: "Material vegetal padrão de referência (Tier C, dureza d6)." }]
    },
    {
      id: "bronzewood", name: "BronzeWood", family: "Vegetal", tier: "C", costMult: 5, hardness: "d4", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#8f6938", light: "#c79a5e", dark: "#4d3618", glow: "#d9b073" },
      shortDesc: "Resistente à umidade; +3 m de alcance normal em armas de munição.",
      description: "Madeira excepcionalmente dura que substitui o metal em armaduras e armas, mais leve que ligas ferrosas.",
      flags: { immuneWearEnv: ["umidade"], normalRangeShiftMeters: 3 },
      effects: [
        { scope: "Armas Munição", text: "3 metros do alcance longo da arma passam a contar como distância normal." },
        { scope: "Armaduras", text: "Armaduras e escudos não sofrem penalidade em Furtividade em florestas." },
        { scope: "Geral", text: "Não perde durabilidade por motivos de umidade." }
      ]
    },
    {
      id: "freixo", name: "Freixo", family: "Vegetal", tier: "B", costMult: 30, hardness: "d8", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#b08b5c", light: "#dec094", dark: "#694d2c", glow: "#edd4ad" },
      shortDesc: "Madeira leve e resistente (+1, d8).",
      description: "Valorizada pela combinação equilibrada de elasticidade, leveza e resistência em lanças, arcos e hastes.",
      flags: {},
      effects: [{ scope: "Geral", text: "Qualidade Tier B (+1 no modificador, dureza d8)." }]
    },
    {
      id: "madeira_da_alma", name: "Madeira da Alma", family: "Vegetal", tier: "B", costMult: 45, hardness: "d6", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#4d6d8c", light: "#9ec4e8", dark: "#23364a", glow: "#80d4ff" },
      shortDesc: "Atrai e aprisiona almas que morram a até 4,5 m.",
      description: "Madeira azulada com veios prateados pulsantes, colhida em bosques onde a fronteira espiritual é tênue.",
      flags: { soulTrapRadius: 4.5 },
      effects: [{ scope: "Geral", text: "Funciona como prisão para almas de criaturas que morrerem a até 4,5 metros, facilitando ou impedindo ressurreições enquanto retidas." }]
    },
    {
      id: "fungo_viventis", name: "Fungo Viventis", family: "Vegetal", tier: "B", costMult: 60, hardness: "d6", bonus: 1, weightMult: 1, isLiving: true,
      palette: { base: "#8c6980", light: "#cfa9c2", dark: "#4a3342", glow: "#e6b3d6" },
      shortDesc: "Fungo vivo regenerável (+1 durabilidade/dia e gera 2d6 munições/dia).",
      description: "Cogumelo fibroso de cavernas úmidas que mantém permanentemente o formato moldado e se reconstitui à luz solar.",
      flags: { regenDurabilityPerDay: 1, freeAmmoDaily: "2d6" },
      effects: [
        { scope: "Armas Munição", text: "Não precisa de munição para 2d6 ataques à distância por dia (a própria arma produz a munição)." },
        { scope: "Geral", text: "Recupera +1 de durabilidade por dia naturalmente. Se destruído, regenera em 2d4 dias (exceto contra efeitos que matam fungos)." }
      ]
    },
    {
      id: "starwood", name: "StarWood", family: "Vegetal", tier: "B", costMult: 65, hardness: "d8", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#6f5d85", light: "#bda9d9", dark: "#362b45", glow: "#d2b8ff" },
      shortDesc: "Madeira infundida com lascas meteóricas; suporta encantamento Raro.",
      description: "Junção artesanal de madeira nobre e fragmentos de StarMetal capaz de sustentar encantamentos de raridade Rara.",
      flags: { enchantMaxRarity: "raro" },
      effects: [{ scope: "Geral", text: "Encantabilidade: permite criação de itens mágicos de raridade Rara." }]
    },
    {
      id: "teixo", name: "Teixo", family: "Vegetal", tier: "A", costMult: 150, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#9e4f34", light: "#d98464", dark: "#572414", glow: "#eba183" },
      shortDesc: "Elasticidade e resistência excepcionais (+2, d20).",
      description: "Madeira avermelhada célebre entre mestres arqueiros e lanceiros por sua resistência à tração impecável.",
      flags: {},
      effects: [{ scope: "Geral", text: "Qualidade Tier A (+2 no modificador, dureza d20)." }]
    },
    {
      id: "iron_wood", name: "Iron-Wood", family: "Vegetal", tier: "A", costMult: 200, hardness: "d20", bonus: 2, weightMult: 2, isLiving: false,
      palette: { base: "#5e534b", light: "#9c8f86", dark: "#2b241f", glow: "#b5a69b" },
      shortDesc: "Pesa o dobro, torna-se Pesada (+2 req. FOR) e amplia empurrões em +1,5 m.",
      description: "Madeira densa tão dura quanto ferro, mas que ainda flutua na água. Imprime impacto esmagador a golpes e projéteis.",
      flags: { addsHeavy: true, strReqDelta: 2, pushBonusMeters: 1.5, readyActionBonusDice: "1d4" },
      effects: [
        { scope: "Armas", text: "Efeitos de empurrão contra outras criaturas aumentam em +1,5 m (também vale para escudos e munições)." },
        { scope: "Armas Munição", text: "Causa +1d4 de dano extra em ataques realizados com a ação Preparar." },
        { scope: "Armaduras", text: "Reduz empurrões sofridos em 1,5 m (acumula com escudo). Requerimentos de Força sobem em +2." },
        { scope: "Geral", text: "Pesa o dobro do normal, recebe a propriedade Pesada se não tiver e aumenta qualquer requerimento de Força em +2." }
      ]
    },
    {
      id: "nogueira", name: "Nogueira", family: "Vegetal", tier: "A", costMult: 170, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#4d3324", light: "#855e47", dark: "#24150d", glow: "#a87e65" },
      shortDesc: "+1 Ponto de Feitiçaria (sintonizado); sem desvantagem na distância longa.",
      description: "Madeira nobre de tom chocolate profundo associada à canalização arcana e estabilidade de mira.",
      flags: { bonusSorceryPoint: 1, noLongRangeDis: true },
      effects: [
        { scope: "Armas Munição", text: "Você não tem desvantagem ao atacar alvos na distância longa." },
        { scope: "Geral", text: "Se possuir pelo menos 1 Ponto de Feitiçaria, ganha +1 Ponto de Feitiçaria extra ao sintonizar." }
      ]
    },
    {
      id: "bordo", name: "Bordo", family: "Vegetal", tier: "A", costMult: 170, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#d4a66a", light: "#fae0b6", dark: "#876031", glow: "#ffebc7" },
      shortDesc: "+1 Ponto de Ki (sintonizado); +3 m alcances e sem desvantagem a 1,5 m.",
      description: "Madeira dourada tocada por energia vital, celebrada por monges e atiradores ágeis.",
      flags: { bonusKiPoint: 1, rangeBonusMeters: 3, noCloseRangedDis: true },
      effects: [
        { scope: "Armas Munição", text: "Distância normal e longa aumentam em +3 metros; você não tem desvantagem ao atacar criaturas a 1,5 m." },
        { scope: "Geral", text: "Se possuir pelo menos 1 Ponto de Ki/Foco, ganha +1 ponto extra ao sintonizar." }
      ]
    },
    {
      id: "samambaia_metamorfica", name: "Samambaia Metamórfica", family: "Vegetal", tier: "A", costMult: 185, hardness: "d20", bonus: 2, weightMult: 1, isLiving: true,
      palette: { base: "#3a8c52", light: "#7be098", dark: "#194726", glow: "#63ff92" },
      shortDesc: "Planta viva que alterna entre 2 formas de item (Ação Bônus) e se oculta.",
      description: "Folha druídica lendária que se molda com rigidez de aço ou flexibilidade de corda pela vontade de seu portador.",
      flags: { morphForms: 2, awakensOnCritCraft: "samambaia_primordial" },
      effects: [
        { scope: "Material Vivo", text: "Planta viva; alimenta-se de 1 hora de luz do sol por dia." },
        { scope: "Geral", text: "Escolha 2 formas de item ao sintonizar e alterne com Ação Bônus mantendo +2. Ação livre 1×/rodada oculta-se nas roupas. Despertar: crítico (20) na forja a transforma em Samambaia Primordial." }
      ]
    },
    {
      id: "yggdrasil", name: "Yggdrasil", family: "Vegetal", tier: "S", costMult: 500, hardness: "∞", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#b89658", light: "#fff1c7", dark: "#5e461d", glow: "#96ffea" },
      shortDesc: "Indestrutível (∞), ataca alvos invisíveis sem desvantagem, +1 SAB ou INT.",
      description: "Galho raríssimo da Árvore do Mundo que conecta todos os planos de existência.",
      flags: { indestructible: true, ignoresUnseenDis: true, ignoreNonMagic: true },
      effects: [
        { scope: "Armas", text: "Ataques contra criaturas que você não pode ver não têm desvantagem (alcança até entre planos)." },
        { scope: "Focos", text: "Dobra a distância de magias de teletransporte e concede vantagem em testes para evitar erro." },
        { scope: "Geral", text: "Indestrutível (∞), imune até a Desejo. Sintonizado, escolha SAB ou INT: +1 em qualquer teste de habilidade ou TR desse atributo." }
      ]
    },
    {
      id: "samambaia_primordial", name: "Samambaia Primordial", family: "Vegetal", tier: "S", costMult: 500, hardness: "d100", bonus: 3, weightMult: 1, isLiving: true,
      palette: { base: "#5e4db3", light: "#a89cf7", dark: "#2b205e", glow: "#63ffd6" },
      shortDesc: "Planta consciente: até 10 formas (+3), +2d4 em teste/TR (1×/dia), +1 durab./dia.",
      description: "Evolução iridescente em tons de violeta e azul da Samambaia Metamórfica, ligada às forças primordiais.",
      flags: { morphForms: 10, regenDurabilityPerDay: 1, ignoreNonMagic: true },
      effects: [
        { scope: "Material Vivo", text: "Não precisa se alimentar; percebe o ambiente e toma decisões, mas não fala." },
        { scope: "Geral", text: "Ajuda da Samambaia (1×/dia, sintonizado): +2d4 em teste de habilidade ou TR a 1,5 m. Até 10 formas alternáveis com Ação Bônus (+3), modo furtivo livre e recupera +1 durabilidade/dia." }
      ]
    },
    {
      id: "hera_lunar", name: "Hera Lunar", family: "Vegetal", tier: "S", costMult: 500, hardness: "d100", bonus: 3, weightMult: 1, isLiving: true,
      palette: { base: "#2f7d6e", light: "#8be8d5", dark: "#123d35", glow: "#c2f7ff" },
      shortDesc: "Planta lunar: gera 1d4 vagens/dia e efeitos conforme a fase da lua.",
      description: "Planta élfica noturna que cresce de um acessório durante o sono, adaptando seus esporos e espinhos às fases da lua.",
      flags: { lunarPods: true, ignoreNonMagic: true },
      effects: [
        { scope: "Material Vivo", text: "Alimenta-se da luz da lua; nunca morre de fome e 1h de luar recupera +1 durabilidade." },
        { scope: "Geral", text: "Gera 1d4 vagens/dia (máx. 10). No Descanso Longo escolhe efeitos pela lua (Nova: 2; Cresc/Ming: 4; Cheia: todos): Escudo de Espinhos (1), Luminescência (1), Chicote de Hera (1), Hera Venenosa (2), Esporos Explosivos (2) e Feromônios (+1 CAR, grátis)." }
      ]
    },

    /* ======================== 3. GEOLÓGICOS (22) ======================== */
    {
      id: "pedra_gritante", name: "Pedra Gritante", family: "Geológico", tier: "D", costMult: 5, hardness: "d6", bonus: -1, weightMult: 1, isLiving: false,
      palette: { base: "#8a8178", light: "#bfb6ac", dark: "#4d4741", glow: "#ded7ce" },
      shortDesc: "Produz ruído estridente ou trovão em críticos e disparos (−1).",
      description: "Criação halfling perfurada meticulosamente para emitir gritos e estrondos quando lançada ou golpeada com força.",
      flags: { shriekSound: true },
      effects: [{ scope: "Geral", text: "Emite som alto como trovão ou grito (sempre em acertos críticos com armas ou sempre que uma munição é disparada)." }]
    },
    {
      id: "pedra", name: "Pedra", family: "Geológico", tier: "C", costMult: 1, hardness: "d6", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#87827b", light: "#bab5ad", dark: "#4a4641", glow: "#d4cfc7" },
      shortDesc: "Robusta, comum e acessível.",
      description: "Rocha comum esculpida em martelos, clavas ou lâminas rústicas resistentes.",
      flags: {},
      effects: [{ scope: "Geral", text: "Material geológico padrão de referência (Tier C, dureza d6)." }]
    },
    {
      id: "silex_cinetico_adormecido", name: "Sílex Cinético Adormecido", family: "Geológico", tier: "C", costMult: 50, hardness: "d8", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#686c75", light: "#9da2ad", dark: "#32353b", glow: "#ffae42" },
      shortDesc: "Em acertos críticos desperta temporariamente em Sílex Acordado (+3).",
      description: "Forma inerte de um mineral cinético lendário. Fissuras rígidas despertam brevemente sob impactos extremos.",
      flags: { critAwakenKinetic: true, immuneWearTypes: ["Concussão"] },
      effects: [
        { scope: "Armas", text: "Ao acertar um crítico com arma CaC ou arremesso, desperta em Sílex Cinético Acordado (+3 e todos os efeitos) até o fim do seu turno." },
        { scope: "Armaduras", text: "Ao sofrer um crítico, desperta em Sílex Cinético Acordado (+3) até o fim do seu próximo turno." },
        { scope: "Focos", text: "Crítico em magia ou falha crítica inimiga desperta o foco por 2 rodadas." },
        { scope: "Geral", text: "Não perde durabilidade por dano de Concussão." }
      ]
    },
    {
      id: "obsidiana", name: "Obsidiana", family: "Geológico", tier: "C", costMult: 40, hardness: "d4", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#242129", light: "#5c546b", dark: "#0a090d", glow: "#b36bff" },
      shortDesc: "Quebradiça (d4), mas adiciona Maestria Sangramento em corte/perfuração.",
      description: "Vidro vulcânico negro capaz de formar fios cirúrgicos absurdamente afiados, porém frágeis sob impacto.",
      flags: { extraMasteryOnEdge: "Sangramento", ammoAlwaysBreaks: true },
      effects: [
        { scope: "Armas", text: "Qualquer arma de dano Cortante ou Perfurante (e munições) recebe a Maestria adicional Sangramento." },
        { scope: "Munições", text: "Munições de obsidiana sempre quebram após o ataque." }
      ]
    },
    {
      id: "pedra_ana", name: "Pedra Anã", family: "Geológico", tier: "B", costMult: 30, hardness: "d8", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#b5aca0", light: "#e6dfd5", dark: "#6b6359", glow: "#f2ece4" },
      shortDesc: "Textura de mármore e resistência anã (+1, d8).",
      description: "Pedra tratada por mestres anões até adquirir aparência de mármore polido e solidez superior.",
      flags: {},
      effects: [{ scope: "Geral", text: "Qualidade Tier B (+1 no modificador, dureza d8)." }]
    },
    {
      id: "sal_cristalizado", name: "Sal Cristalizado", family: "Geológico", tier: "B", costMult: 35, hardness: "d8", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#e3e8eb", light: "#ffffff", dark: "#9ba6ad", glow: "#f0f9ff" },
      shortDesc: "Supera resistências e causa +2 dano extra em Mortos-Vivos.",
      description: "Placas translúcidas e duríssimas formadas em cavernas áridas, temidas por criaturas necromânticas.",
      flags: { undeadBane: 2, armorAcBonusVs: { type: "Morto-Vivo", amount: 1 } },
      effects: [
        { scope: "Armas", text: "Supera resistências e imunidades de Mortos-Vivos e causa +2 de dano extra contra eles." },
        { scope: "Armaduras", text: "Armaduras médias, pesadas e escudos concedem +1 na CA contra Mortos-Vivos." }
      ]
    },
    {
      id: "skip_rock", name: "Skip Rock", family: "Geológico", tier: "B", costMult: 30, hardness: "d6", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#8b948e", light: "#c2ccc5", dark: "#49524c", glow: "#d7e3db" },
      shortDesc: "Munições de concussão ganham a Maestria adicional Trespassar.",
      description: "Pedras polidas de equilíbrio perfeito criadas por halflings para ricochetear de um inimigo para outro.",
      flags: { extraMasteryBludgeonAmmo: "Trespassar" },
      effects: [{ scope: "Munições", text: "Munições com dano de Concussão recebem a Maestria adicional Trespassar." }]
    },
    {
      id: "pedra_cegante", name: "Pedra Cegante", family: "Geológico", tier: "B", costMult: 30, hardness: "d6", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#7c5ca8", light: "#c9adff", dark: "#3e295c", glow: "#d29eff" },
      shortDesc: "Munição anula Visão no Escuro em 6 m (TR CON CD 16, 10 min).",
      description: "Pedras tratadas alquimicamente por anões que explodem em clarão violeta ao impacto, perturbando a visão subterrânea.",
      flags: { blindDarkvisionDC: 16 },
      effects: [{ scope: "Munições", text: "Ao atingir superfície sólida, criaturas com Visão no Escuro a até 6 m fazem TR CON CD 16 ou perdem Visão no Escuro por 10 minutos." }]
    },
    {
      id: "gelo_eterno", name: "Gelo Eterno", family: "Geológico", tier: "B", costMult: 75, hardness: "d10", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#57b8e8", light: "#ccf2ff", dark: "#1f5f82", glow: "#9be8ff" },
      shortDesc: "Converte dano da arma em Frio (+1 Frio em armas de Munição); nunca derrete.",
      description: "Gelo planar translúcido e azulado que jamais derrete, mesmo no interior de forjas vulcânicas.",
      flags: { dmgTypeOverride: "Frio", rangedWeaponBonusElemental: { amount: 1, type: "Frio" } },
      effects: [
        { scope: "Armas", text: "Armas corpo a corpo, arremesso ou munições causam dano de Frio em vez do tipo normal." },
        { scope: "Armas Munição", text: "Ataques com esta arma causam +1 de dano de Frio." },
        { scope: "Focos", text: "Resultados 1 em dados de dano de Frio de magias contam como 2." },
        { scope: "Armaduras", text: "Vantagem para resistir à exaustão em ambientes quentes." },
        { scope: "Escudos", text: "Reação quando criatura a 1,5 m erra um ataque: causa dano de Frio igual ao seu BP." },
        { scope: "Geral", text: "Sempre gelado e nunca derrete em nenhum ambiente." }
      ]
    },
    {
      id: "brasa_eterna", name: "Brasa Eterna", family: "Geológico", tier: "B", costMult: 75, hardness: "d10", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#d6451e", light: "#ffaa5c", dark: "#691908", glow: "#ff6624" },
      shortDesc: "Converte dano da arma em Fogo (+1 Fogo em armas de Munição); nunca apaga.",
      description: "Carvão planar em combustão perpétua extraído de forjas ancestrais de fogo.",
      flags: { dmgTypeOverride: "Fogo", rangedWeaponBonusElemental: { amount: 1, type: "Fogo" } },
      effects: [
        { scope: "Armas", text: "Armas corpo a corpo, arremesso ou munições causam dano de Fogo em vez do tipo normal." },
        { scope: "Armas Munição", text: "Ataques com esta arma causam +1 de dano de Fogo." },
        { scope: "Focos", text: "Resultados 1 em dados de dano de Fogo de magias contam como 2." },
        { scope: "Armaduras", text: "Vantagem para resistir à exaustão em ambientes frios." },
        { scope: "Escudos", text: "Reação quando criatura a 1,5 m erra um ataque: causa dano de Fogo igual ao seu BP." },
        { scope: "Geral", text: "Sempre incandescente e nunca apaga ou esfria." }
      ]
    },
    {
      id: "cristal_estigio", name: "Cristal Estígio", family: "Geológico", tier: "A", costMult: 150, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#4d78a6", light: "#a8d2ff", dark: "#1e3754", glow: "#80c2ff" },
      shortDesc: "Cristal raro de cavernas profundas (+2, d20).",
      description: "Formação cristalina extremamente dura e cintilante, muito requisitada por nobres e guerreiros de elite.",
      flags: {},
      effects: [{ scope: "Geral", text: "Qualidade Tier A (+2 no modificador, dureza d20)." }]
    },
    {
      id: "argila_elukiana", name: "Argila Elukiana", family: "Geológico", tier: "A", costMult: 175, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#5e858c", light: "#a3ccd4", dark: "#2b454a", glow: "#7ee8fa" },
      shortDesc: "Sem desvantagem em combate submerso; natação e resgate aquático.",
      description: "Pedra do mar moldada como argila e curada por 3 dias até endurecer com afinidade ao Plano Elemental da Água.",
      flags: { noUnderwaterDis: true, armorSwimSpeed: true },
      effects: [
        { scope: "Armas", text: "Sem desvantagem para ataques feitos submersos em água (mais indicada para perfuração e concussão)." },
        { scope: "Armaduras", text: "Concede deslocamento de natação igual ao de caminhada; com 0 PV debaixo d'água, faz você emergir 9 m (armadura ou escudo)." }
      ]
    },
    {
      id: "pedra_ana_refinada", name: "Pedra Anã Refinada", family: "Geológico", tier: "A", costMult: 200, hardness: "d20", bonus: 2, weightMult: 2, isLiving: false,
      palette: { base: "#9e9384", light: "#d9cfc1", dark: "#524a40", glow: "#ebe3d8" },
      shortDesc: "Golpe −5/+10 (1×/rodada), empurrão +1,5 m; pesa o dobro e ganha Pesada.",
      description: "Versão ultradensa da Pedra Anã que sacrifica leveza em troca de impacto esmagador.",
      flags: { powerAttack: true, pushBonusMeters: 1.5, addsHeavy: true, strReqDelta: 2 },
      effects: [
        { scope: "Armas", text: "1×/rodada pode aplicar −5 no ataque para +10 no dano. Efeitos de empurrão aumentam em +1,5 m." },
        { scope: "Armaduras", text: "Reduz empurrões sofridos em 1,5 m (acumula com escudo); requerimento de Força sobe +2." },
        { scope: "Geral", text: "Pesa o dobro, recebe a propriedade Pesada se não tiver e aumenta requerimento de Força em +2." }
      ]
    },
    {
      id: "glass_steel", name: "Glass Steel", family: "Geológico", tier: "A", costMult: 200, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#b4d6de", light: "#f2fdff", dark: "#607d85", glow: "#d6faff" },
      shortDesc: "Translúcido: Vantagem no 1º ataque em penumbra e fácil de esconder.",
      description: "Cristal mais resistente que o aço que se torna quase invisível em penumbra.",
      flags: { dimLightFirstAdv: true, invisibleProjectile: true, stealthHideAdv: true },
      effects: [
        { scope: "Armas", text: "Vantagem no primeiro ataque do combate se o portador estiver em penumbra." },
        { scope: "Munições", text: "Munições e arremesso não deixam rastro visual; habilidades que exigem ver o ataque não podem evitá-lo." },
        { scope: "Armaduras", text: "Criaturas têm desvantagem no 1º ataque contra você se você estiver em penumbra." },
        { scope: "Geral", text: "Vantagem em testes para esconder o item." }
      ]
    },
    {
      id: "deep_crystal", name: "Deep Crystal", family: "Geológico", tier: "A", costMult: 400, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#7a42a8", light: "#c58ff2", dark: "#3b1959", glow: "#d79eff" },
      shortDesc: "+2 dano Psíquico (+3 após dano psíquico/meditação); guarda memórias de 24h.",
      description: "Cristal das profundezas esculpido por corte mental que ressoa com energia psiônica.",
      flags: { bonusElementalFlat: { amount: 2, type: "Psíquico" }, psychicChargeBonus: 3, armorResistTypes: ["Psíquico"] },
      effects: [
        { scope: "Armas", text: "+2 de dano Psíquico (sobe para +3 por 1 min ao sofrer dano psíquico mágico ou meditar 10 min no item)." },
        { scope: "Armaduras", text: "Resistência a dano Psíquico e vantagem em TR contra controle ou leitura mental." },
        { scope: "Escudos", text: "Maestria adicional Aparar contra ataques à distância ou em área de dano Psíquico." },
        { scope: "Focos", text: "Ao lançar magia psíquica, acumula +1 de dano psíquico (máx. +3) por 1 hora." },
        { scope: "Geral", text: "Armazena memórias de curto prazo (24h) e dano psíquico absorvido (liberado se alguém ler a mente do item)." }
      ]
    },
    {
      id: "fragmento_igneo_vorthal", name: "Fragmento Ígneo de Vorthal", family: "Geológico", tier: "A", costMult: 170, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#9e3b24", light: "#f28144", dark: "#47150a", glow: "#ff5d26" },
      shortDesc: "Concussão explode em 1,5 m (½ dano como Fogo); explode se quebrar.",
      description: "Versão instável e menor do Piroclasto, com veios incandescentes que liberam pequenas detonações térmicas no impacto.",
      flags: { splashFireRadius: 1.5 },
      effects: [
        { scope: "Armas", text: "Se causar dano de Concussão, criaturas em 1,5 m ao redor do alvo sofrem dano de Fogo igual à metade do dano." },
        { scope: "Armas Munição", text: "Outras criaturas a 1,5 m de você sofrem dano de Fogo igual à metade do dano do disparo." },
        { scope: "Armaduras", text: "Armaduras e escudos: ao sofrer ataque CaC, você e o atacante sofrem 1d4 de Fogo." },
        { scope: "Focos", text: "Magias de dano em área aumentam o raio em +1,5 m." },
        { scope: "Geral", text: "Ao quebrar, explode causando 1d4 de Fogo por kg do item em 3 m." }
      ]
    },
    {
      id: "starstone", name: "StarStone", family: "Geológico", tier: "A", costMult: 120, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#4d64a8", light: "#a8c0ff", dark: "#1f2a4f", glow: "#8aaeff" },
      shortDesc: "Pedra estelar; suporta encantamentos Raros e Muito Raros.",
      description: "Amálgama raro de gemas preciosas e fragmentos de StarMetal capaz de sustentar magias Muito Raras.",
      flags: { enchantMaxRarity: "muito_raro" },
      effects: [{ scope: "Geral", text: "Encantabilidade: permite criar itens mágicos de raridade Rara ou Muito Rara." }]
    },
    {
      id: "pedra_lunar", name: "Pedra Lunar", family: "Geológico", tier: "S", costMult: 500, hardness: "d20", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#cbd3de", light: "#ffffff", dark: "#727b87", glow: "#e6f2ff" },
      shortDesc: "Crítico reverte metamorfos; brilha no escuro; pó tóxico se desgastar.",
      description: "Mineral cinza pálido de brilho lunar que desfaz transformações mágicas e amplifica teleportes.",
      flags: { antiShapeshifter: true, ignoreNonMagic: true },
      effects: [
        { scope: "Armas", text: "Crítico reverte criaturas polimorfas/metamorfos à forma original. Pode gastar 1 ataque tocando sem dano: TR CON CD (10 + rolagem pura do dado da arma) ou reverte." },
        { scope: "Munições", text: "Aumenta o alcance da munição conforme tabela da mesa." },
        { scope: "Armaduras", text: "Armaduras e focos ampliam distância de teleporte e dão vantagem no d100 da magia Teletransporte." },
        { scope: "Geral", text: "Ao perder durabilidade (exceto munições), libera pó que causa 3d6 de Veneno em 1,5 m (não afeta o portador)." }
      ]
    },
    {
      id: "deep_crystal_alpha", name: "Deep Crystal Alpha", family: "Geológico", tier: "S", costMult: 500, hardness: "d20", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#571e8a", light: "#b56eff", dark: "#22093b", glow: "#d88aff" },
      shortDesc: "+2 Psíquico (+5 após dano psíquico ou meditação de amnésia).",
      description: "Cristal psíquico abissal de cor roxa profunda capaz de absorver décadas de memórias vivas.",
      flags: { bonusElementalFlat: { amount: 2, type: "Psíquico" }, psychicChargeBonus: 5, armorImmuneTypes: ["Psíquico"], ignoreNonMagic: true },
      effects: [
        { scope: "Armas", text: "+2 de dano Psíquico (sobe para +5 por 10 min ao sofrer dano psíquico mágico ou meditar 10 min esquecendo as últimas 24h)." },
        { scope: "Armaduras", text: "Imunidade a Psíquico e sucesso automático vs controle/leitura mental (desvantagem para lembrar)." },
        { scope: "Escudos", text: "Maestria adicional Defletir contra Psíquico e +BP em TR de área Psíquica." },
        { scope: "Focos", text: "Ao lançar magia psíquica, acumula +2 de dano psíquico (máx. +6) por 1 hora." },
        { scope: "Geral", text: "Absorve memórias continuamente (10 anos/cm³), induzindo amnésia gradual; ler sua mente causa 1d10 psíquico/ano." }
      ]
    },
    {
      id: "piroclasto_vorthal", name: "Piroclasto de Vorthal", family: "Geológico", tier: "S", costMult: 500, hardness: "d100", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#6e1a0d", light: "#ff6e2b", dark: "#290703", glow: "#ff4800" },
      shortDesc: "Concussão explode em 3 m (½ dano como Fogo) sem se destruir.",
      description: "Rocha vulcânica de autorressonância que detona energia térmica a cada impacto e se recompõe instantaneamente.",
      flags: { splashFireRadius: 3, ignoreNonMagic: true },
      effects: [
        { scope: "Armas", text: "Se causar dano de Concussão, criaturas em 3 m ao redor do alvo sofrem dano de Fogo igual à metade do dano." },
        { scope: "Armas Munição", text: "Outras criaturas a 3 m de você sofrem dano de Fogo igual à metade do dano do disparo." },
        { scope: "Armaduras", text: "Armaduras e escudos: ao sofrer ataque CaC, você e o atacante sofrem 1d6 de Fogo." },
        { scope: "Focos", text: "A área de magias de dano em área aumenta em +50%." },
        { scope: "Geral", text: "Ao quebrar, explode causando 1d6 de Fogo por kg do material em 6 m." }
      ]
    },
    {
      id: "quartzo_inercia", name: "Quartzo de Inércia", family: "Geológico", tier: "S", costMult: 500, hardness: "d100", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#8ca6c2", light: "#e3f2ff", dark: "#3f5266", glow: "#80e5ff" },
      shortDesc: "Armazena ½ do dano para explodir como Energia no próximo turno; +1 dado em Colossal.",
      description: "Cristal temporal de camadas deslizantes capaz de suspender, retardar e redirecionar energia cinética.",
      flags: { inertiaSplit: true, colossalExtraDie: true, ignoreNonMagic: true, immuneWearTypes: ["Concussão"] },
      effects: [
        { scope: "Armas", text: "Ao acertar, pode optar por causar ½ do dano agora e armazenar a outra metade para explodir automaticamente como dano de Energia no início do seu próximo turno." },
        { scope: "Armas Munição", text: "Em Ataque Concentrado ou arma Colossal, adicione +1 dado extra de dano da arma." },
        { scope: "Armaduras", text: "Pode atrasar metade do dano sofrido para o fim do próximo turno. Escudos: reação empurra 3 m quando erram ataque CaC." },
        { scope: "Focos", text: "Conjurar Escudo Arcano contra magia recupera 1 espaço de magia de 1º nível." },
        { scope: "Geral", text: "Não sofre desgaste por impactos físicos comuns nem por dano de Concussão." }
      ]
    },
    {
      id: "silex_cinetico_acordado", name: "Sílex Cinético Acordado", family: "Geológico", tier: "S", costMult: 500, hardness: "d100", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#785a3a", light: "#ffcf70", dark: "#332211", glow: "#ffa21f" },
      shortDesc: "3 acertos consecutivos = próximo ataque dobra dados de dano da arma!",
      description: "Mineral semi-vivo cujas microfraturas vibram e acumulam energia cinética a cada golpe certeiro.",
      flags: { kineticCharge: true, ignoreNonMagic: true, immuneWearTypes: ["Concussão"] },
      effects: [
        { scope: "Armas", text: "Cada acerto consecutivo gera 1 carga (máx. 3). Com 3 cargas, o próximo ataque causa o dobro dos dados de dano da arma e zera as cargas. Errar ou passar um turno sem causar dano zera as cargas." },
        { scope: "Armas Munição", text: "Após 5 rodadas realizando ao menos 1 ataque por rodada, o próximo ataque dobra os dados de dano da arma." },
        { scope: "Armaduras", text: "Sofrer 10+ de dano gera 1 carga (máx. 5); Ação Bônus libera explosão de 1d6 Concussão/carga em 3 m." },
        { scope: "Focos", text: "3 magias (não truques) com dano acumulam cargas para elevar a próxima magia em +1 nível." },
        { scope: "Geral", text: "Sem causar/sofrer um crítico em 24h, adormece para Sílex Cinético Adormecido (Tier C). Não perde durabilidade por Concussão." }
      ]
    },

    /* ======================== 4. ORGÂNICOS (13) ======================== */
    {
      id: "couro_escamas_c", name: "Couro e Escamas (ND 0–5)", family: "Orgânico", tier: "C", costMult: 1, hardness: "d6", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#8a5a3c", light: "#bf8865", dark: "#4a2c1a", glow: "#d4a07d" },
      shortDesc: "Peles e escamas de criaturas ND 0–5.",
      description: "Couros flexíveis de feras e répteis comuns, amplamente utilizados em empunhaduras, fundas e armaduras iniciais.",
      flags: {},
      effects: [{ scope: "Geral", text: "Material orgânico padrão de criaturas ND 0–5 (Tier C, dureza d6)." }]
    },
    {
      id: "coral_morto", name: "Coral Morto", family: "Orgânico", tier: "C", costMult: 1, hardness: "d4", bonus: 0, weightMult: 1, isLiving: false,
      palette: { base: "#d4c3b4", light: "#f5ebe1", dark: "#877668", glow: "#fff5eb" },
      shortDesc: "Sem desvantagem para ataques submersos (quebradiço, d4).",
      description: "Estrutura calcária retirada de recifes antigos, fácil de moldar em regiões costeiras sem exigir submersão diária.",
      flags: { noUnderwaterDis: true },
      effects: [{ scope: "Armas", text: "Não tem desvantagem para ataques feitos submersos em água." }]
    },
    {
      id: "ossos_c", name: "Ossos (ND 0–5)", family: "Orgânico", tier: "C", costMult: 1, hardness: "d6", bonus: 0, weightMult: 0.5, isLiving: false,
      palette: { base: "#ded5c3", light: "#fffaf0", dark: "#968c78", glow: "#fffdf5" },
      shortDesc: "Peso Leve (metade do peso padrão).",
      description: "Ossos leves e práticos de criaturas de baixo desafio, ideais para lanças, adagas e dardos.",
      flags: { lightWeight: true },
      effects: [{ scope: "Geral", text: "Peso Leve: itens de ossos pesam metade do peso (arredondado para baixo; não acumula com outro material leve)." }]
    },
    {
      id: "artropode_treinado", name: "Artrópode Treinado", family: "Orgânico", tier: "C", costMult: 50, hardness: "d10", bonus: 0, weightMult: 1, isLiving: true,
      palette: { base: "#5e3326", light: "#a85c42", dark: "#2b130c", glow: "#db7a53" },
      shortDesc: "Companheiro vivo que evolui com seu nível (+0 até +3 / d100 no Nv. 13+).",
      description: "Artrópode gigante treinado com vínculo exclusivo que alterna entre forma de criatura (ND ≤ 1/4) e forma de arma ou escudo.",
      flags: { arthropodScaling: true },
      effects: [
        { scope: "Material Vivo", text: "Cresce junto ao dono: Nv.1 (+0, d10), Nv.5+ (+1, d12), Nv.9+ (+2, d20), Nv.13+ (+3, d100). Precisa de 1 kg de alimento a cada 3 dias ou perde 1 durabilidade." },
        { scope: "Geral", text: "Alterna entre Artrópode (ficha ND ≤ 1/4) e item com Ação Bônus do próprio Artrópode. Lealdade exclusiva ao dono." }
      ]
    },
    {
      id: "couro_escamas_b", name: "Couro e Escamas (ND 6–11)", family: "Orgânico", tier: "B", costMult: 30, hardness: "d8", bonus: 1, weightMult: 1, isLiving: false,
      palette: { base: "#994233", light: "#d67763", dark: "#521d14", glow: "#f09581" },
      shortDesc: "Peles de monstros intermediários (+1, d8; resistência em armaduras).",
      description: "Couro e escamas resistentes de criaturas como mantícoras, grifos e wyverns.",
      flags: {},
      effects: [{ scope: "Armaduras", text: "Escolha 1 dano não físico ao qual a criatura era imune: a armadura concede resistência a esse dano." }]
    },
    {
      id: "ossos_b", name: "Ossos (ND 6–11)", family: "Orgânico", tier: "B", costMult: 30, hardness: "d6", bonus: 1, weightMult: 0.5, isLiving: false,
      palette: { base: "#d6cbb6", light: "#faf3e3", dark: "#877d69", glow: "#fff9eb" },
      shortDesc: "Metade do peso; ignora res. do mesmo tipo; sem desvantagem a 1,5 m.",
      description: "Ossos densos de monstros como quimeras e grifos que retêm parte da essência da fera.",
      flags: { lightWeight: true, noCloseRangedDis: true, sameTypeBane: true },
      effects: [
        { scope: "Armas", text: "Ignora resistências e imunidades a armas não mágicas de criaturas do mesmo tipo usado na criação." },
        { scope: "Armas Munição", text: "Você não tem desvantagem ao atacar criaturas a 1,5 m." },
        { scope: "Focos", text: "+1 de dano necrótico em magias necróticas." },
        { scope: "Geral", text: "Peso Leve (metade). Vantagem contra Amedrontado de criaturas do mesmo tipo; imune a desgaste pelos danos que a criatura resistia/era imune." }
      ]
    },
    {
      id: "quitina", name: "Quitina", family: "Orgânico", tier: "B", costMult: 45, hardness: "d8", bonus: 1, weightMult: 0.5, isLiving: false,
      palette: { base: "#475e42", light: "#83a67b", dark: "#202e1d", glow: "#a3cc99" },
      shortDesc: "Metade do peso; dobra duração de óleos e venenos.",
      description: "Exoesqueleto leve e durável de artrópodes gigantes, excelente alternativa natural ao metal.",
      flags: { lightWeight: true, doublePoisonDuration: true },
      effects: [
        { scope: "Armas", text: "Óleos e venenos aplicados permanecem pelo dobro do tempo." },
        { scope: "Geral", text: "Peso Leve: pesa metade do peso padrão (não acumula com outro material leve)." }
      ]
    },
    {
      id: "coral", name: "Coral", family: "Orgânico", tier: "B", costMult: 30, hardness: "d6", bonus: 1, weightMult: 1, isLiving: true,
      palette: { base: "#d65e68", light: "#ffa8b0", dark: "#78262e", glow: "#ffc2c8" },
      shortDesc: "Coral vivo (+1): sem desvantagem nem peso debaixo d'água.",
      description: "Cultivado por guerreiros marítimos como tritões e sereias, tornando-se leve e ágil sob as ondas.",
      flags: { noUnderwaterDis: true, weightlessUnderwater: true, armorSwimSpeed: true },
      effects: [
        { scope: "Material Vivo", text: "Precisa ficar submerso em água por 1 hora/dia ou morre e se torna Coral Morto." },
        { scope: "Armas", text: "Sem desvantagem para ataques feitos submersos em água." },
        { scope: "Armaduras", text: "Concede deslocamento de natação igual ao de caminhada." },
        { scope: "Geral", text: "Sem peso enquanto estiver submerso em água." }
      ]
    },
    {
      id: "couro_escamas_a", name: "Couro e Escamas (ND 12–17)", family: "Orgânico", tier: "A", costMult: 150, hardness: "d20", bonus: 2, weightMult: 1, isLiving: false,
      palette: { base: "#8a2924", light: "#db5a53", dark: "#450f0d", glow: "#ff7f78" },
      shortDesc: "Escamas de dragões jovens/behirs (+2, d20; vant. contra medo).",
      description: "Peles cobiçadas de monstros poderosos capazes de suportar chamas e relâmpagos.",
      flags: {},
      effects: [
        { scope: "Armaduras", text: "Concede resistência a 1 dano não físico ao qual a criatura era imune." },
        { scope: "Geral", text: "Sintonizado, concede vantagem em testes contra ser Amedrontado por criaturas do mesmo tipo." }
      ]
    },
    {
      id: "ossos_a", name: "Ossos (ND 12–17)", family: "Orgânico", tier: "A", costMult: 150, hardness: "d20", bonus: 2, weightMult: 0.5, isLiving: false,
      palette: { base: "#cfc3ab", light: "#faf0dc", dark: "#756a56", glow: "#ffefc7" },
      shortDesc: "Metade do peso (+2, d20); sem desv. 1,5 m; +2 necrótico em focos.",
      description: "Ossos de dragões jovens e gigantes anciões impregnados de vigor sobrenatural.",
      flags: { lightWeight: true, noCloseRangedDis: true, sameTypeBane: true },
      effects: [
        { scope: "Armas", text: "Ignora resistências/imunidades não mágicas de criaturas do mesmo tipo." },
        { scope: "Armas Munição", text: "Sem desvantagem para atacar criaturas a 1,5 m." },
        { scope: "Armaduras", text: "Escolha 2 danos de resistência/imunidade da criatura: subtraia 2 sempre que sofrer esses danos." },
        { scope: "Focos", text: "+2 de dano necrótico em magias necróticas." },
        { scope: "Geral", text: "Peso Leve (metade). Vantagem contra Amedrontado do mesmo tipo; imune a desgaste pelos danos da criatura." }
      ]
    },
    {
      id: "couro_escamas_s", name: "Couro e Escamas (ND 18+)", family: "Orgânico", tier: "S", costMult: 500, hardness: "d100", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#6e1419", light: "#c93840", dark: "#2e0508", glow: "#ff525c" },
      shortDesc: "Escamas de dragões anciões/titãs (+3, d100); reduz −3 dano físico em armaduras.",
      description: "Couro e escamas de entidades colossais cuja simples presença impõe reverência absoluta.",
      flags: { ignoreNonMagic: true, armorPhysicalDR: 3 },
      effects: [
        { scope: "Armaduras", text: "Resistência a 1 dano de imunidade da criatura e reduz todo dano Cortante, Perfurante e Concussão sofrido em 3." },
        { scope: "Geral", text: "Sintonizado, vantagem contra ser Amedrontado por criaturas do mesmo tipo." }
      ]
    },
    {
      id: "ossos_s", name: "Ossos (ND 18+)", family: "Orgânico", tier: "S", costMult: 500, hardness: "d100", bonus: 3, weightMult: 0.5, isLiving: false,
      palette: { base: "#ebe1cc", light: "#ffffff", dark: "#8c8068", glow: "#fff3cc" },
      shortDesc: "Ossos de criaturas lendárias (+3, d100), metade do peso e poder titânico.",
      description: "O ápice dos ossos orgânicos, extraídos de dragões anciões ou entidades primordiais.",
      flags: { lightWeight: true, noCloseRangedDis: true, sameTypeBane: true, ignoreNonMagic: true },
      effects: [
        { scope: "Armas", text: "Supera resistências/imunidades não mágicas (Tier S e mesmo tipo)." },
        { scope: "Armas Munição", text: "Sem desvantagem para atacar criaturas a 1,5 m." },
        { scope: "Armaduras", text: "Escolha 3 danos de resistência/imunidade da criatura: subtraia 3 sempre que sofrer esses danos." },
        { scope: "Focos", text: "+3 de dano necrótico em magias necróticas." },
        { scope: "Geral", text: "Peso Leve (metade). Vantagem contra Amedrontado do mesmo tipo; imune a desgaste pelos danos da criatura." }
      ]
    },
    {
      id: "ossos_tarrasque", name: "Ossos de Tarrasque", family: "Orgânico", tier: "S", costMult: 500, hardness: "∞", bonus: 3, weightMult: 1, isLiving: false,
      palette: { base: "#7a523c", light: "#cfa286", dark: "#361e12", glow: "#ffb478" },
      shortDesc: "Indestrutível (∞), dobro de dano em estruturas, reflexão mágica (armadura).",
      description: "Ossos quase míticos extraídos do próprio Tarrasque — inquebráveis até diante da magia Desejo.",
      flags: { indestructible: true, doubleStructureDmg: true, ignoreNonMagic: true },
      effects: [
        { scope: "Armas", text: "Ignora resistências e imunidades a armas não mágicas e causa o dobro de dano em estruturas." },
        { scope: "Armaduras", text: "Armaduras/Escudos (1×/dia): contra Mísseis Mágicos, magia de linha ou ataque mágico à distância, role 1d6 — 1–5 anula e 6 reflete de volta ao conjurador!" },
        { scope: "Focos", text: "Reação 1×/dia: conjura Escudo Arcano sem gastar espaço nem componentes." },
        { scope: "Geral", text: "Imune à Presença Aterradora de Tarrasques. Indestrutível (∞), inalterável mesmo pela magia Desejo." }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     INDEXAÇÃO & ENRIQUECIMENTO DE METADADOS POR FERRAMENTA
     -------------------------------------------------------------------------- */
  const BY_ID = {};
  MATERIALS_LIST.forEach((m) => {
    const toolMeta = FAMILY_TOOL_MAP[m.family] || FAMILY_TOOL_MAP["Metal"];
    m.requiredToolIds = toolMeta.toolIds.slice();
    m.requiredToolLabel = toolMeta.label;
    m.forgeAttr = toolMeta.attr;
    m.playerForgeable = PLAYER_FORGE_TIERS.includes(m.tier);
    m.baseForgeDC = FORGE_BASE_DC[m.tier] || 15;
    m.craftHours = CRAFT_HOURS_BY_TIER[m.tier] || 24;
    m.npcRule = NPC_TIER_RULES[m.tier] || NPC_TIER_RULES.C;
    BY_ID[m.id] = m;
  });

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") return global.LIVRO_ALMA_STORE.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function getById(id)        { return BY_ID[id] || BY_ID["ferro"]; }
  function getByFamily(fam)   { return MATERIALS_LIST.filter((m) => m.family === fam); }
  function getByTier(tier)    { return MATERIALS_LIST.filter((m) => m.tier === tier); }

  function getRequiredToolsForMaterial(matOrId) {
    const m = typeof matOrId === "string" ? getById(matOrId) : matOrId;
    return FAMILY_TOOL_MAP[(m && m.family) || "Metal"] || FAMILY_TOOL_MAP["Metal"];
  }

  function getEffectiveMaterialStats(mat, heroLevel) {
    const lvl = Math.max(1, Number(heroLevel) || 1);
    if (mat && mat.id === "artropode_treinado") {
      if (lvl >= 13) return { bonus: 3, hardness: "d100", tier: "S" };
      if (lvl >= 9)  return { bonus: 2, hardness: "d20",  tier: "A" };
      if (lvl >= 5)  return { bonus: 1, hardness: "d12",  tier: "B" };
      return { bonus: 0, hardness: "d10", tier: "C" };
    }
    return { bonus: mat.bonus, hardness: mat.hardness, tier: mat.tier };
  }

  /* --------------------------------------------------------------------------
     VISIBILIDADE ZERO-SPOILER, DESBLOQUEIO & FORJA DO JOGADOR (v4.2)
     -------------------------------------------------------------------------- */
  function collectOwnedMaterialIds(profile) {
    const owned = new Set();
    if (!profile) return owned;
    const scanMats = (arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((id) => { if (id && BY_ID[id]) owned.add(id); });
    };

    if (profile.character && Array.isArray(profile.character.unlockedMaterialIds)) {
      scanMats(profile.character.unlockedMaterialIds);
    }
    if (profile.relics) {
      if (profile.relics.active) scanMats(profile.relics.active.materials);
      if (profile.relics.byItemId && typeof profile.relics.byItemId === "object") {
        Object.keys(profile.relics.byItemId).forEach((k) => {
          const rec = profile.relics.byItemId[k];
          if (rec) scanMats(rec.materials);
        });
      }
      (profile.relics.vault || []).forEach((r) => r && scanMats(r.materials));
    }
    if (profile.inventory && Array.isArray(profile.inventory.items)) {
      profile.inventory.items.forEach((it) => {
        if (!it) return;
        scanMats(it.materials);
        if (it.materialId && BY_ID[it.materialId]) owned.add(it.materialId);
      });
    }
    return owned;
  }

  function unlockMaterialForProfile(matId, profile) {
    const st = global.LIVRO_ALMA_STORE;
    const p = profile || (st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null);
    if (!p || !p.character || !BY_ID[matId]) return false;
    if (!Array.isArray(p.character.unlockedMaterialIds)) p.character.unlockedMaterialIds = [];
    if (!p.character.unlockedMaterialIds.includes(matId)) {
      p.character.unlockedMaterialIds.push(matId);
      if (st) st.save("material:unlocked");
      return true;
    }
    return false;
  }

  function hasToolProficiencyForFamily(profile, family) {
    if (!profile || !profile.character) return false;
    const req = FAMILY_TOOL_MAP[family];
    if (!req) return false;
    const hub = global.LIVRO_ALMA_BANCADAS;
    if (hub && typeof hub.hasToolProficiency === "function") {
      return req.toolIds.some((tid) => hub.hasToolProficiency(profile, tid));
    }
    const tools = [].concat(profile.character.toolProfs || [], profile.character.proficientTools || []);
    return req.toolIds.some((tid) => tools.some((t) => norm(typeof t === "string" ? t : (t && t.id)) === tid));
  }

  function hasPhysicalToolForFamily(profile, family) {
    if (!profile || !profile.inventory || !Array.isArray(profile.inventory.items)) return false;
    const req = FAMILY_TOOL_MAP[family];
    if (!req) return false;
    const hub = global.LIVRO_ALMA_BANCADAS;
    if (hub && typeof hub.hasPhysicalToolInInventory === "function") {
      return req.toolIds.some((tid) => hub.hasPhysicalToolInInventory(profile, tid));
    }
    const orig = global.LIVRO_ALMA_ORIGENS || global.LIVRO_ALMA_CLASSES;
    return profile.inventory.items.some((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      if (it.toolId && req.toolIds.includes(it.toolId)) return true;
      const itemName = norm(it.name);
      return req.toolIds.some((tid) => {
        const def = orig && typeof orig.getToolById === "function" ? orig.getToolById(tid) : null;
        return def && itemName.includes(norm(def.name));
      });
    });
  }

  function getForgeSuccessDC(matOrId, profile) {
    const mat = typeof matOrId === "string" ? getById(matOrId) : matOrId;
    const tier = (mat && mat.tier) || "C";
    const baseDC = FORGE_BASE_DC[tier] || 15;
    const classes = (profile && profile.character && Array.isArray(profile.character.classes)) ? profile.character.classes : [];
    const isArtifice = classes.some((c) => c && c.classId === "artifice" && (Number(c.level) || 0) >= 1);
    const totalLvl = classes.reduce((a, c) => a + Math.max(0, parseInt(c && c.level, 10) || 0), 0) || 1;
    const bp = Math.ceil(Math.max(1, Math.min(20, totalLvl)) / 4) + 1;
    const reduction = isArtifice ? bp : 0;
    const finalDC = Math.max(5, baseDC - reduction);

    return {
      baseDC, bp, isArtifice, artificeReduction: reduction, finalDC, requiresTest: true,
      summary: isArtifice
        ? `CD ${finalDC} (base ${baseDC} − BP ${bp} de Artífice) — teste obrigatório.`
        : `CD ${finalDC} — teste obrigatório (jogadores possuem 0 níveis de Forjador).`
    };
  }

  function canPlayerForgeMaterial(matOrId, profile, options) {
    const opts = options || {};
    const mat = typeof matOrId === "string" ? getById(matOrId) : matOrId;
    if (!mat) return { ok: false, reasons: ["Material inválido."], dcInfo: null };
    const reasons = [];
    const req = getRequiredToolsForMaterial(mat);

    if (!PLAYER_FORGE_TIERS.includes(mat.tier)) {
      reasons.push(`Materiais Tier ${mat.tier} não podem ser forjados na Bancada do jogador (somente na Oficina NPC).`);
    }
    if (!profile || !profile.character) {
      reasons.push("Selecione um personagem primeiro.");
      return { ok: false, reasons, requiredTool: req, dcInfo: null };
    }
    if (!hasToolProficiencyForFamily(profile, mat.family)) {
      reasons.push(`Exige proficiência em ${req.label} para trabalhar ${mat.family}.`);
    }
    if (opts.checkInventory !== false && !hasPhysicalToolForFamily(profile, mat.family)) {
      reasons.push(`Você precisa ter ${req.label} no Inventário.`);
    }

    return { ok: reasons.length === 0, reasons, requiredTool: req, dcInfo: getForgeSuccessDC(mat, profile), requiresTest: true };
  }

  function rollPlayerMaterialForge(matOrId, profile, options) {
    const opts = options || {};
    const mat = typeof matOrId === "string" ? getById(matOrId) : matOrId;
    const check = canPlayerForgeMaterial(mat, profile, opts);
    if (!check.ok) return { ok: false, success: false, reasons: check.reasons, summary: check.reasons.join(" • ") };

    const prereq = global.LIVRO_ALMA_PREREQ;
    const eff = (prereq && typeof prereq.getEffectiveAttributes === "function")
      ? prereq.getEffectiveAttributes(profile)
      : { finals: (profile.character && profile.character.baseAttrs) || { FOR: 10, DES: 10, INT: 10 } };
    const finals = eff.finals || {};
    const attrKey = opts.attrOverride || check.requiredTool.attr || "FOR";
    const attrMod = Math.floor(((Number(finals[attrKey]) || 10) - 10) / 2);
    const bp = check.dcInfo.bp;
    const bonus = attrMod + bp;
    const d20 = rollDie(20);
    const total = d20 + bonus;
    const isCrit = d20 === 20;
    const isFumble = d20 === 1;
    const success = isCrit || (!isFumble && total >= check.dcInfo.finalDC);

    return {
      ok: true, success, isCrit, isFumble, d20, attrKey, attrMod, bp, bonus, total,
      dc: check.dcInfo.finalDC, baseDC: check.dcInfo.baseDC, artificeReduction: check.dcInfo.artificeReduction, material: mat,
      summary: isCrit
        ? `🌟 20 NATURAL na Forja (${total} vs CD ${check.dcInfo.finalDC})! ${mat.name} moldado com perfeição!`
        : (success
          ? `🔨 Sucesso na Forja (${d20}+${bonus}=${total} vs CD ${check.dcInfo.finalDC})! ${mat.name} forjado com êxito.`
          : (isFumble
            ? `💥 1 NATURAL na Forja! O trabalho com ${mat.name} falhou criticamente e o material foi arruinado.`
            : `⚠️ Falha no Teste de Êxito (${d20}+${bonus}=${total} vs CD ${check.dcInfo.finalDC}).`))
    };
  }

  function isMaterialVisibleToPlayer(matOrId, profile, options) {
    const opts = options || {};
    const mat = typeof matOrId === "string" ? getById(matOrId) : matOrId;
    if (!mat) return false;
    const store = global.LIVRO_ALMA_STORE;
    const gmUnlocked = opts.gmUnlocked !== undefined
      ? Boolean(opts.gmUnlocked)
      : Boolean(store && typeof store.isGmUnlocked === "function" && store.isGmUnlocked());
    if (gmUnlocked) return true;
    if (!profile || !profile.character) return false;

    const contextMode = opts.context || "codex";
    if (contextMode === "npc_workshop") {
      return (TIER_RANK[mat.tier] || 5) <= (TIER_RANK[opts.maxTier || "C"] || 2);
    }
    if (contextMode === "player_bench") {
      return PLAYER_FORGE_TIERS.includes(mat.tier) && hasToolProficiencyForFamily(profile, mat.family);
    }

    const owned = opts.ownedSet || collectOwnedMaterialIds(profile);
    if (owned.has(mat.id)) return true;
    return PLAYER_FORGE_TIERS.includes(mat.tier) && hasToolProficiencyForFamily(profile, mat.family);
  }

  function getAccessibleMaterialsForPlayer(profile, options) {
    const opts = Object.assign({}, options || {});
    if (!opts.ownedSet && profile) opts.ownedSet = collectOwnedMaterialIds(profile);
    const visible = [];
    const locked = [];
    MATERIALS_LIST.forEach((m) => (isMaterialVisibleToPlayer(m, profile, opts) ? visible : locked).push(m));
    return { visible, locked, hiddenCount: locked.length };
  }

  /* --------------------------------------------------------------------------
     JUNÇÃO DE MATERIAIS (TIER SS / TIER SA) & CONSOLIDAÇÃO DE ATRIBUTOS
     -------------------------------------------------------------------------- */
  function validateMaterialJoin(currentIds, nextId) {
    const ids = Array.isArray(currentIds) ? currentIds.filter(Boolean) : [];
    const nextMat = BY_ID[nextId];
    if (!nextMat) return { ok: false, reason: "Material não encontrado." };
    if (ids.includes(nextId)) return { ok: false, reason: "Este material já está fundido no equipamento." };
    if (ids.length >= 4) return { ok: false, reason: "Limite máximo de 4 materiais mecânicos atingido." };

    const nextList = ids.concat([nextId]).map((id) => BY_ID[id]).filter(Boolean);
    const sCount = nextList.filter((m) => m.tier === "S").length;
    if (sCount > 2) return { ok: false, reason: "Um equipamento suporta no máximo 2 materiais Tier S (formando Tier SS)." };
    if (sCount === 2) {
      return {
        ok: true, comboType: "Tier SS",
        warning: nextList.length > 2
          ? "Equipamento Tier SS: o 3º e 4º materiais aplicam apenas propriedades marcadas como 'Geral' ou 'Material Vivo'."
          : "Junção de 2 materiais Tier S forma um Equipamento Tier SS!"
      };
    }
    if (nextList.length >= 2) return { ok: true, comboType: sCount === 1 ? "Tier SA" : "Combinado", warning: null };
    return { ok: true, comboType: "Simples", warning: null };
  }

  function resolveJoinedMaterials(materialIds, options) {
    const opts = options || {};
    const heroLevel = Number(opts.heroLevel) || 4;
    const isMasterwork = Boolean(opts.isMasterwork);
    const isHaste = Boolean(opts.isHaste);
    const weaponDmgTypes = Array.isArray(opts.weaponDmgTypes) ? opts.weaponDmgTypes : ["Cortante"];
    const hasLightProp = Boolean(opts.hasLightProp);
    const hasHeavyProp = Boolean(opts.hasHeavyProp);

    const rawIds = Array.isArray(materialIds) && materialIds.length > 0 ? materialIds.slice(0, 4) : ["ferro"];
    const mats = rawIds.map((id) => getById(id));

    const sMats = mats.filter((m) => m.tier === "S");
    const isTierSS = sMats.length >= 2;
    const isTierSA = !isTierSS && mats.length >= 2 && sMats.length === 1;
    const comboTier = isTierSS ? "Tier SS" : isTierSA ? "Tier SA" : mats.length > 1 ? "Combinado" : "Simples";

    let maxBonus = -99, bestHardness = "d4", bestTier = "D", totalCostMult = 0, totalCraftHours = 0;
    let hasLightWeight = false, hasDoubleWeight = false, isLiving = false, ignoresNonMagic = false;
    let bestEnchantRarity = "incomum";

    const extraMasteries = new Set();
    const activeEffects = [];
    const mergedFlags = {
      powerAttack: false, noStrReq: false, noStealthDis: false, canSleepInArmor: false, critDamageHalved: false,
      critRangeBonus: 0, addsHeavy: false, strReqDelta: 0, pushBonusMeters: 0, doubleStructureDmg: false,
      indestructible: false, silvered: false, silverExtraDmg: 0, fiendBane: 0, undeadBane: 0, constructBane: 0,
      doublePoisonDuration: false, noUnderwaterDis: false, armorSwimSpeed: false, armorPhysicalDR: 0,
      armorResistTypes: [], armorImmuneTypes: [], armorAcBonusVs: [], dimLightFirstAdv: false, noLongRangeDis: false,
      noCloseRangedDis: false, rangeBonusMeters: 0, normalRangeShiftMeters: 0, ignoresUnseenDis: false,
      elementalAbsorb: false, elementalChoiceDice: null, canConvertElemental: false, dmgTypeOverride: null,
      bonusElementalFlat: [], rangedWeaponBonusElemental: [], splashFireRadius: 0, inertiaSplit: false,
      colossalExtraDie: false, kineticCharge: false, critAwakenKinetic: false, antiShapeshifter: false,
      lunarPods: false, psychicChargeBonus: 0, bonusSorceryPoint: 0, bonusKiPoint: 0,
      immuneWearTypes: [], immuneWearEnv: [], wearDisadvantage: []
    };

    const craftTable = (global.GRIMORIO_REGRAS && global.GRIMORIO_REGRAS.CRAFT_TIME_TABLE) || CRAFT_HOURS_BY_TIER;

    mats.forEach((m) => {
      const eff = getEffectiveMaterialStats(m, heroLevel);
      if (eff.bonus > maxBonus) maxBonus = eff.bonus;
      if ((HARDNESS_RANK[eff.hardness] || 0) > (HARDNESS_RANK[bestHardness] || 0)) bestHardness = eff.hardness;
      if ((TIER_RANK[eff.tier] || 0) > (TIER_RANK[bestTier] || 0)) bestTier = eff.tier;

      totalCostMult += m.costMult;
      let hours = craftTable[m.tier] || 24;
      if (hasLightProp) hours = Math.max(8, hours - 8);
      if (hasHeavyProp) hours += 8;
      totalCraftHours += hours;

      if (m.isLiving) isLiving = true;
      if (eff.tier === "S" || (m.flags && m.flags.ignoreNonMagic)) ignoresNonMagic = true;

      const restrictedBySS = isTierSS && m.tier !== "S";
      (m.effects || []).forEach((ef) => {
        if (!restrictedBySS || ef.scope === "Geral" || ef.scope === "Material Vivo") {
          activeEffects.push({ materialId: m.id, materialName: m.name, scope: ef.scope, text: ef.text });
        }
      });

      const fl = m.flags || {};
      if (fl.enchantMaxRarity && (ENCHANT_RANK[fl.enchantMaxRarity] || 1) > (ENCHANT_RANK[bestEnchantRarity] || 1)) bestEnchantRarity = fl.enchantMaxRarity;
      if (fl.indestructible || eff.hardness === "∞") mergedFlags.indestructible = true;
      if (fl.immuneWearTypes) mergedFlags.immuneWearTypes.push(...fl.immuneWearTypes);
      if (fl.immuneWearEnv) mergedFlags.immuneWearEnv.push(...fl.immuneWearEnv);
      if (fl.wearDisadvantage) mergedFlags.wearDisadvantage.push(...fl.wearDisadvantage);
      if (fl.lunarPods) mergedFlags.lunarPods = true;
      if (fl.bonusSorceryPoint) mergedFlags.bonusSorceryPoint += fl.bonusSorceryPoint;
      if (fl.bonusKiPoint) mergedFlags.bonusKiPoint += fl.bonusKiPoint;

      if (!restrictedBySS) {
        if (m.weightMult < 1 || fl.lightWeight) hasLightWeight = true;
        if (m.weightMult > 1) hasDoubleWeight = true;
        if (fl.extraMastery) extraMasteries.add(fl.extraMastery);
        if (fl.extraMasteryOnEdge && weaponDmgTypes.some((t) => /cortante|perfurante/i.test(t))) extraMasteries.add(fl.extraMasteryOnEdge);
        if (fl.powerAttack) mergedFlags.powerAttack = true;
        if (fl.noStrReq) mergedFlags.noStrReq = true;
        if (fl.noStealthDis) mergedFlags.noStealthDis = true;
        if (fl.canSleepInArmor) mergedFlags.canSleepInArmor = true;
        if (fl.critDamageHalved) mergedFlags.critDamageHalved = true;
        if (fl.critRangeBonus) mergedFlags.critRangeBonus += fl.critRangeBonus;
        if (fl.addsHeavy) mergedFlags.addsHeavy = true;
        if (fl.strReqDelta) mergedFlags.strReqDelta += fl.strReqDelta;
        if (fl.pushBonusMeters) mergedFlags.pushBonusMeters += fl.pushBonusMeters;
        if (fl.doubleStructureDmg) mergedFlags.doubleStructureDmg = true;
        if (fl.silvered) mergedFlags.silvered = true;
        if (fl.silverExtraDmg) mergedFlags.silverExtraDmg = Math.max(mergedFlags.silverExtraDmg, fl.silverExtraDmg);
        if (fl.fiendBane) mergedFlags.fiendBane = Math.max(mergedFlags.fiendBane, fl.fiendBane);
        if (fl.undeadBane) mergedFlags.undeadBane = Math.max(mergedFlags.undeadBane, fl.undeadBane);
        if (fl.constructBane) mergedFlags.constructBane = Math.max(mergedFlags.constructBane, fl.constructBane);
        if (fl.doublePoisonDuration) mergedFlags.doublePoisonDuration = true;
        if (fl.noUnderwaterDis) mergedFlags.noUnderwaterDis = true;
        if (fl.armorSwimSpeed) mergedFlags.armorSwimSpeed = true;
        if (fl.armorPhysicalDR) mergedFlags.armorPhysicalDR = Math.max(mergedFlags.armorPhysicalDR, fl.armorPhysicalDR);
        if (Array.isArray(fl.armorResistTypes)) mergedFlags.armorResistTypes.push(...fl.armorResistTypes);
        if (Array.isArray(fl.armorImmuneTypes)) mergedFlags.armorImmuneTypes.push(...fl.armorImmuneTypes);
        if (fl.armorAcBonusVs) mergedFlags.armorAcBonusVs.push(fl.armorAcBonusVs);
        if (fl.dimLightFirstAdv) mergedFlags.dimLightFirstAdv = true;
        if (fl.noLongRangeDis) mergedFlags.noLongRangeDis = true;
        if (fl.noCloseRangedDis) mergedFlags.noCloseRangedDis = true;
        if (fl.rangeBonusMeters) mergedFlags.rangeBonusMeters += fl.rangeBonusMeters;
        if (fl.normalRangeShiftMeters) mergedFlags.normalRangeShiftMeters += fl.normalRangeShiftMeters;
        if (fl.ignoresUnseenDis) mergedFlags.ignoresUnseenDis = true;
        if (fl.elementalAbsorb) mergedFlags.elementalAbsorb = true;
        if (fl.elementalChoiceDice) mergedFlags.elementalChoiceDice = fl.elementalChoiceDice;
        if (fl.canConvertElemental) mergedFlags.canConvertElemental = true;
        if (fl.dmgTypeOverride) mergedFlags.dmgTypeOverride = fl.dmgTypeOverride;
        if (fl.bonusElementalFlat) mergedFlags.bonusElementalFlat.push(fl.bonusElementalFlat);
        if (fl.rangedWeaponBonusElemental) mergedFlags.rangedWeaponBonusElemental.push(fl.rangedWeaponBonusElemental);
        if (fl.splashFireRadius) mergedFlags.splashFireRadius = Math.max(mergedFlags.splashFireRadius, fl.splashFireRadius);
        if (fl.inertiaSplit) mergedFlags.inertiaSplit = true;
        if (fl.colossalExtraDie) mergedFlags.colossalExtraDie = true;
        if (fl.kineticCharge) mergedFlags.kineticCharge = true;
        if (fl.critAwakenKinetic) mergedFlags.critAwakenKinetic = true;
        if (fl.antiShapeshifter) mergedFlags.antiShapeshifter = true;
        if (fl.psychicChargeBonus) mergedFlags.psychicChargeBonus = Math.max(mergedFlags.psychicChargeBonus, fl.psychicChargeBonus);
      }
    });

    let finalBonus = maxBonus;
    if (isMasterwork) finalBonus = Math.min(3, finalBonus + 1);
    if (isHaste) finalBonus = Math.max(-5, finalBonus - 1);

    let weightMult = 1;
    if (hasLightWeight && !hasDoubleWeight) weightMult = 0.5;
    else if (hasDoubleWeight && !hasLightWeight) weightMult = 2;

    return {
      materials: mats, primary: mats[0], comboTier,
      tierLabel: isTierSS ? "SS" : isTierSA ? "SA" : bestTier, highestTier: bestTier,
      bonus: finalBonus, baseMaterialBonus: maxBonus, hardness: bestHardness,
      totalCostMult, totalCraftHours, weightMult, isLiving, ignoresNonMagic, bestEnchantRarity,
      extraMasteries: Array.from(extraMasteries), activeEffects, flags: mergedFlags
    };
  }

  function getCombatModifiersForItem(materialIds, options) {
    const opts = options || {};
    const resolved = resolveJoinedMaterials(materialIds, opts);
    const fl = resolved.flags;
    const extraDamageDice = [];
    if (fl.elementalChoiceDice) {
      extraDamageDice.push({ dice: fl.elementalChoiceDice, type: opts.elementiumType || "Fogo", source: "Elementium" });
    }
    const flatElemental = fl.bonusElementalFlat.slice();
    if (opts.isRangedAmmo && fl.rangedWeaponBonusElemental.length) flatElemental.push(...fl.rangedWeaponBonusElemental);

    const weaponNotes = [];
    if (fl.powerAttack) weaponNotes.push("Golpe Poderoso (−5 atk / +10 dano, 1×/rodada)");
    if (fl.silvered) weaponNotes.push(`Prateado${fl.silverExtraDmg ? ` (+${fl.silverExtraDmg} vs vulneráveis)` : ""}`);
    if (fl.fiendBane) weaponNotes.push(`+${fl.fiendBane} vs Corruptores`);
    if (fl.undeadBane) weaponNotes.push(`+${fl.undeadBane} vs Mortos-Vivos`);
    if (fl.constructBane) weaponNotes.push(`+${fl.constructBane} vs Constructos`);
    if (fl.doublePoisonDuration) weaponNotes.push("Venenos/Óleos duram 2×");
    if (fl.splashFireRadius) weaponNotes.push(`Explosão ígnea ${fl.splashFireRadius} m (Concussão)`);
    if (fl.inertiaSplit) weaponNotes.push("Inércia (½ dano atrasado como Energia)");
    if (fl.kineticCharge) weaponNotes.push("Cinético (3 acertos = 2× dados)");
    if (resolved.ignoresNonMagic) weaponNotes.push("Supera resistência não mágica");

    return {
      resolved,
      weapon: {
        attackBonus: resolved.bonus, damageBonus: resolved.bonus, dmgTypeOverride: fl.dmgTypeOverride || null,
        extraDamageDice, flatElemental, critRangeBonus: fl.critRangeBonus || 0, extraMasteries: resolved.extraMasteries,
        ignoresNonMagic: resolved.ignoresNonMagic, noStrReq: fl.noStrReq, addsHeavy: fl.addsHeavy,
        strReqDelta: fl.strReqDelta, weightMult: resolved.weightMult, notes: weaponNotes
      },
      armor: {
        acBonus: resolved.bonus, noStrReq: fl.noStrReq, strReqDelta: fl.strReqDelta, noStealthDis: fl.noStealthDis,
        canSleepInArmor: fl.canSleepInArmor, critDamageHalved: fl.critDamageHalved, swimSpeed: fl.armorSwimSpeed,
        physicalDR: fl.armorPhysicalDR, resistTypes: Array.from(new Set(fl.armorResistTypes)),
        immuneTypes: Array.from(new Set(fl.armorImmuneTypes)), acBonusVs: fl.armorAcBonusVs.slice(),
        weightMult: resolved.weightMult
      }
    };
  }

  function getNpcWorkshopQuote(materialIds, options) {
    const opts = options || {};
    const baseItemCostPo = Math.max(1, Number(opts.baseItemCostPo) || 15);
    const artisanPde = Math.max(1, Number(opts.artisanPde) || 1);
    const isMasterwork = Boolean(opts.isMasterwork);
    const resolved = resolveJoinedMaterials(materialIds, opts);
    const tierRule = NPC_TIER_RULES[resolved.highestTier] || NPC_TIER_RULES.C;
    const minPdeNeeded = resolved.comboTier === "Tier SS" ? 8 : (resolved.comboTier === "Tier SA" ? 7 : tierRule.minArtisanPde);
    const pdeMet = artisanPde >= minPdeNeeded;
    const materialCostPo = Math.round(baseItemCostPo * Math.max(1, resolved.totalCostMult));
    const masterworkFeePo = isMasterwork ? Math.max(150, Math.round(materialCostPo * 0.5)) : 0;
    const laborFeePo = Math.round(resolved.totalCraftHours * 1.5 * Math.max(1, minPdeNeeded * 0.5));
    const totalOrbs = Math.max(1, resolved.materials.reduce((acc, m) => acc + ((NPC_TIER_RULES[m.tier] || NPC_TIER_RULES.C).orbsCost), 0) + (isMasterwork ? 1 : 0));
    const speedFactor = artisanPde > minPdeNeeded ? Math.max(0.5, 1 - (artisanPde - minPdeNeeded) * 0.1) : Math.max(1, minPdeNeeded / artisanPde);
    const finalHours = Math.max(8, Math.round(resolved.totalCraftHours * speedFactor));

    return {
      resolved, artisanHasForgerLevel: true, pdeMet, artisanPde, minPdeNeeded,
      materialCostPo, masterworkFeePo, laborFeePo, totalGoldPo: materialCostPo + masterworkFeePo + laborFeePo,
      orbTier: tierRule.orbTier, totalOrbs, craftHours: finalHours, craftDays: Math.max(1, Math.ceil(finalHours / 8)),
      reason: pdeMet
        ? `Artesão qualificado (PDE ${artisanPde} ≥ ${minPdeNeeded}) — 1 nível de Forjador garante sucesso sem risco de perda.`
        : `Requer Artesão NPC com PDE ${minPdeNeeded}+ para trabalhar ${resolved.tierLabel} (atual: PDE ${artisanPde}).`
    };
  }

  function rollHardnessDie(hardnessStr) {
    if (hardnessStr === "∞") return { immune: true, die: "∞", roll: null, result: "indestructible" };
    const sides = parseInt(String(hardnessStr).replace(/\D/g, ""), 10) || 6;
    const roll = rollDie(sides);
    return { immune: false, die: `d${sides}`, sides, roll, failedLow: roll <= 3 };
  }

  global.GRIMORIO_MATERIAIS = {
    LIST: MATERIALS_LIST,
    BY_ID,
    HARDNESS_RANK,
    TIER_RANK,
    ENCHANT_RANK,
    FAMILY_TOOL_MAP,
    PLAYER_FORGE_TIERS,
    FORGE_BASE_DC,
    CRAFT_HOURS_BY_TIER,
    NPC_TIER_RULES,
    getById,
    getByFamily,
    getByTier,
    getRequiredToolsForMaterial,
    getEffectiveMaterialStats,
    collectOwnedMaterialIds,
    unlockMaterialForProfile,
    hasToolProficiencyForFamily,
    hasPhysicalToolForFamily,
    canPlayerForgeMaterial,
    getForgeSuccessDC,
    rollPlayerMaterialForge,
    isMaterialVisibleToPlayer,
    getAccessibleMaterialsForPlayer,
    validateMaterialJoin,
    resolveJoinedMaterials,
    getCombatModifiersForItem,
    getNpcWorkshopQuote,
    rollHardnessDie
  };
})(window);
