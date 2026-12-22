/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 35: CLASSE — DRUIDA (PHB 2024)
   Arquivo: data/classes/druida.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de druida.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "druida",
    name: "Druida",
    source: "PHB 2024",
    hitDie: 8,
    primaryAttrs: ["SAB", "CON"],
    saves: ["INT", "SAB"],
    multiclassPrereq: { allOf: ["SAB"], min: 13 },
    casterType: "full",
    spellAttr: "SAB",
    spellListId: "druida",
    spellcastingProfile: {
      mode: "prepared",
      listId: "druida",
      attr: "SAB",
      swapOn: "long_rest",
      ritualCasting: true,
      cantripsByLevel:    [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
      spellsLimitByLevel: [4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
      extraCantripIfChoice: { choiceKey: "druida_ordem", choiceVal: "magico", add: 1 }
    },
    hasDomainSpells: true,
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Leves, Escudos (+Médias via Guardião)",
    weaponProf: "Simples (+Marciais via Guardião)",
    skillChoices: {
      count: 2,
      options: ["adestrar_animais", "arcanismo", "intuicao", "medicina", "natureza", "percepcao", "religiao", "sobrevivencia"],
      label: "Perícias de Druida (escolha 2)"
    },
    toolProfsFixed: ["kit_herbalismo"],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 50,
      goldWithEquip: 9,
      fixedItems: [
        { name: "Couro", armorId: "armadura_couro", category: "equip", qty: 1, weightKg: 5 },
        { name: "Escudo Padrão", shieldId: "escudo_padrao", category: "equip", qty: 1, weightKg: 3 },
        { name: "Kit de Herbalismo", toolId: "kit_herbalismo", category: "tool", qty: 1, weightKg: 1.5 },
        { name: "Cajado de Madeira (Druídico)", focusId: "foco_cajado_madeira", category: "equip", qty: 1, weightKg: 2 }
      ],
      choices: [
        {
          id: "druida_arma",
          label: "Arma Auxiliar",
          options: [
            { id: "foice_curta", label: "Foice Curta", items: [{ name: "Foice Curta", weaponId: "foice_curta", category: "equip", qty: 1, weightKg: 1 }] },
            { id: "cimitarra",   label: "Cimitarra",   items: [{ name: "Cimitarra", weaponId: "cimitarra", category: "equip", qty: 1, weightKg: 1 }] }
          ]
        },
        {
          id: "druida_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] },
            { id: "estudioso",  label: "Pacote de Erudito",    items: [{ name: "Pacote de Erudito", category: "quest", qty: 1, weightKg: 11 }] }
          ]
        }
      ]
    },
    panelType: "druida_wildshape",
    panelConfig: {
      id: "druida_wildshape",
      title: "Forma Selvagem, Ordem Primal & Círculo",
      icon: "🌿",
      resources: ["res_forma_selv", "res_pressagio_cosmico", "res_passo_luar"],
      subMechanics: ["wild_shape", "primal_order", "circle_powers"]
    },
    subclasses: [
      "Círculo da Terra",
      "Círculo da Lua",
      "Círculo do Mar",
      "Círculo das Estrelas"
    ],
    subclassChoices: {
      "Círculo da Terra": [
        {
          lvl: 3,
          choiceKey: "druida_terra_terreno",
          title: "Terreno do Círculo da Terra (Nv. 3)",
          desc: "Escolha o terreno ativo (trocável após cada Descanso Longo na 5.5e).",
          choiceCategory: "mandatory_reversible",
          options: [
            { id: "arido",     name: "Árido",     summary: "Fogo e deserto (Mãos Flamejantes, Nublar, Bola de Fogo, Escudo de Fogo, Muralha de Pedra)." },
            { id: "polar",     name: "Polar",     summary: "Gelo e tundra (Névoa Obscurecente, Imobilizar Pessoa, Nevasca, Tempestade de Gelo, Cone de Frio)." },
            { id: "temperado", name: "Temperado", summary: "Bosques e vales (Sono, Passo Nebuloso, Relâmpago, Movimentação Livre, Passo Arbóreo)." },
            { id: "tropical",  name: "Tropical",  summary: "Selva e veneno (Raio Adoecente, Teia, Nuvem Fétida, Metamorfose, Praga de Insetos)." }
          ]
        }
      ]
    },
    subclassAlwaysPrepared: {
      "Círculo da Lua":      { 3: ["Curar Ferimentos", "Raio Lunar", "Brilho Estelar"], 5: ["Conjurar Animais"], 7: ["Fonte do Luar"], 9: ["Curar Ferimentos em Massa"] },
      "Círculo do Mar":      { 3: ["Névoa Obscurecente", "Lufada de Vento", "Raio de Gelo", "Despedaçar", "Onda Trovejante"], 5: ["Relâmpago", "Respirar na Água"], 7: ["Controlar a Água", "Tempestade de Gelo"], 9: ["Conjurar Elemental", "Imobilizar Monstro"] },
      "Círculo das Estrelas":{ 3: ["Orientação", "Raio Guiador"] }
    },
    subclassDetails: {
      "Círculo da Terra": [
        { lvl: 3,  name: "Ajuda da Terra & Magias do Terreno", desc: "Gasta Forma Selvagem p/ 2d6 Necrótico em 3 m + 2d6 cura; troca terreno (Árido/Polar/Temperado/Tropical) todo Desc. Longo." },
        { lvl: 6,  name: "Recuperação Natural", desc: "1×/Longo: lança 1 magia do círculo grátis + recupera slots em Descanso Curto." },
        { lvl: 10, name: "Guardião da Natureza", desc: "Imune a Envenenado e ganha Resistência elemental do terreno escolhido." },
        { lvl: 14, name: "Santuário da Natureza", desc: "Gasta Forma Selvagem: cubo 4,5 m de vinhas dando Meia Cobertura e Resistência a aliados." }
      ],
      "Círculo da Lua": [
        { lvl: 3,  name: "Formas do Círculo (ND 1→6)", desc: "Forma Selvagem até ND ⌊nível/3⌋ (mín. 1), CA mín. 13+SAB, 3×nível PV Temp e conjura magias do Círculo transformado!" },
        { lvl: 6,  name: "Formas Aprimoradas", desc: "Ataques em Forma Selvagem podem causar Radiante; soma SAB em TR de CON." },
        { lvl: 10, name: "Passo do Luar", desc: "Ação Bônus: teleporte 9 m com Vantagem no próximo ataque (SAB/Longo)." },
        { lvl: 14, name: "Forma Lunar", desc: "+2d10 Radiante 1×/turno em Forma Selvagem e leva 1 aliado no Passo do Luar." }
      ],
      "Círculo do Mar": [
        { lvl: 3,  name: "Ira do Mar", desc: "Ação Bônus (Forma Selvagem, 10 min): Emanação 1,5 m causa SAB×d6 Frio + empurra 4,5 m." },
        { lvl: 6,  name: "Afinidade Aquática", desc: "Emanação sobe p/ 3 m e ganha deslocamento de Natação." },
        { lvl: 10, name: "Nascido da Tempestade", desc: "Deslocamento de Voo enquanto Ira do Mar ativa + Resistência a Frio/Elétrico/Trovejante." },
        { lvl: 14, name: "Dádiva Oceânica", desc: "Pode manifestar Ira do Mar ao redor de um aliado (ou 2 simultâneas)!" }
      ],
      "Círculo das Estrelas": [
        { lvl: 3,  name: "Mapa Estelar & Forma Estrelada", desc: "Orientação/Raio Guiador grátis; Forma Selvagem ativa Arqueiro (1d8+SAB), Cálice (+1d8+SAB cura) ou Dragão (mín. 10 em Conc.)." },
        { lvl: 6,  name: "Presságio Cósmico", desc: "Rola 1d6 após Desc. Longo: Par (+1d6) ou Ímpar (−1d6) como Reação (BP/Longo)." },
        { lvl: 10, name: "Constelações Cintilantes", desc: "Arqueiro/Cálice sobem p/ 2d8; Dragão dá Voo 6 m; troca constelação todo turno!" },
        { lvl: 14, name: "Cheio de Estrelas", desc: "Em Forma Estrelada, ganha Resistência a Cortante, Perfurante e Concussão." }
      ]
    },
    progression: [
      {
        lvl: 1,
        name: "Druídico, Conjuração & Ordem Primal",
        desc: "Prepara magias de Druida (SAB) e escolhe sua Ordem Primal.",
        choiceKey: "druida_ordem",
        choiceCategory: "mandatory_irreversible",
        choices: [
          { id: "guardiao", name: "Guardião", summary: "Ganha proficiência em Armaduras Médias e Armas Marciais." },
          { id: "magico",   name: "Mágico",   summary: "+1 Truque extra e soma SAB em Arcanismo e Natureza." }
        ]
      },
      { lvl: 2,  name: "Forma Selvagem (ND ¼) & Companheiro Selvagem", desc: "Ação Bônus (2 usos; +1 Curto): vira Besta (4 formas conhecidas) ou conjura Convocar Familiar." },
      { lvl: 3,  name: "Subclasse de Druida (Círculo)", desc: "Escolhe seu Círculo Druídico.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento / Talento • Forma Selvagem ND ½", desc: "6 formas conhecidas; libera natação em Forma Selvagem.", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Ressurgimento Selvagem", desc: "1×/turno converte 1 espaço em Forma Selvagem (ou 1×/Longo converte Forma Selvagem em slot 1º)." },
      { lvl: 6,  name: "Característica de Subclasse (Nv. 6) • 3 Formas", desc: "Novo poder do seu Círculo.", isSubclassMilestone: true },
      {
        lvl: 7,
        name: "Fúria Elemental",
        desc: "Escolha permanente de poder primal:",
        choiceKey: "druida_furia",
        choiceCategory: "mandatory_irreversible",
        choices: [
          { id: "golpe_primal", name: "Golpe Primal",       summary: "1×/turno em ataque com arma ou Forma Selvagem: +1d8 Ácido/Frio/Fogo/Elétrico (+2d8 Nv.15)." },
          { id: "conj_potente", name: "Conjuração Potente", summary: "Soma SAB no dano de truques e +90 m de alcance no Nv.15." }
        ]
      },
      { lvl: 8,  name: "Incremento / Talento • Forma Selvagem ND 1 + Voo", desc: "8 formas conhecidas; libera voo em Forma Selvagem.", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 10, name: "Característica de Subclasse (Nv. 10)", desc: "Poder avançado do Círculo.", isSubclassMilestone: true },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 14, name: "Característica de Subclasse (Nv. 14)", desc: "Ápice do seu Círculo.", isSubclassMilestone: true },
      { lvl: 15, name: "Fúria Elemental Aprimorada", desc: "Golpe Primal sobe para +2d8 ou truques ganham alcance estendido." },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 18, name: "Magias Bestiais", desc: "Conjura magias normalmente enquanto estiver em Forma Selvagem!" },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Arquidruida", desc: "Formas Selvagens ilimitadas, converte usos em slots e envelhece 10× mais devagar!" }
    ],

    buildResources(lvl, mods, bp, subclass) {
      const pools = [];
      if (lvl >= 2) {
        pools.push({ id: "res_forma_selv", name: "Forma Selvagem", max: lvl >= 17 ? 4 : lvl >= 6 ? 3 : 2, rest: "long_plus1_short" });
      }
      if (subclass === "Círculo das Estrelas" && lvl >= 6) {
        pools.push({ id: "res_pressagio_cosmico", name: "Presságio Cósmico", max: bp, rest: "long" });
      }
      if (subclass === "Círculo da Lua" && lvl >= 10) {
        pools.push({ id: "res_passo_luar", name: "Passo do Luar", max: Math.max(1, mods.SAB || 0), rest: "long" });
      }
      return pools;
    },

    onShortRest(profile) {
      const r = profile.character && profile.character.classResources && profile.character.classResources.res_forma_selv;
      if (r && r.spent > 0) r.spent = Math.max(0, r.spent - 1);
    }
  });
})(window);
