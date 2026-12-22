/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 36: CLASSE — FEITICEIRO (PHB 2024)
   Arquivo: data/classes/feiticeiro.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de feiticeiro.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "feiticeiro",
    name: "Feiticeiro",
    source: "PHB 2024",
    hitDie: 6,
    primaryAttrs: ["CAR", "CON"],
    saves: ["CON", "CAR"],
    multiclassPrereq: { allOf: ["CAR"], min: 13 },
    casterType: "full",
    spellAttr: "CAR",
    spellListId: "feiticeiro",
    spellcastingProfile: {
      mode: "known",
      listId: "feiticeiro",
      attr: "CAR",
      swapOn: "level_up",
      ritualCasting: false,
      cantripsByLevel:    [4,4,4,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6],
      spellsLimitByLevel: [2,4,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
      metamagicByLevel:   [0,2,2,2,2,2,2,2,2,4,4,4,4,4,4,4,6,6,6,6]
    },
    hasSorceryPoints: true,
    hasDomainSpells: true,
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Nenhuma",
    weaponProf: "Simples",
    skillChoices: {
      count: 2,
      options: ["arcanismo", "enganacao", "intimidacao", "intuicao", "persuasao", "religiao"],
      label: "Perícias de Feiticeiro (escolha 2)"
    },
    toolProfsFixed: [],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 50,
      goldWithEquip: 28,
      fixedItems: [
        { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 },
        { name: "Cristal (Foco Arcano)", focusId: "foco_cristal", category: "equip", qty: 1, weightKg: 0.5 }
      ],
      choices: [
        {
          id: "feit_arma",
          label: "Arma Simples",
          options: [
            { id: "lanca",      label: "Lança", items: [{ name: "Lança", weaponId: "lanca", category: "equip", qty: 1, weightKg: 1.5 }] },
            { id: "besta_leve", label: "Besta Leve (20 virotes)", items: [{ name: "Besta Leve", weaponId: "besta_leve", category: "equip", qty: 1, weightKg: 2.5 }, { name: "Virotes", ammoTypeId: "virote", category: "ammo", qty: 20, weightKg: 0.05 }] }
          ]
        },
        {
          id: "feit_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "masmorra",   label: "Pacote de Masmorra",   items: [{ name: "Pacote de Masmorra", category: "quest", qty: 1, weightKg: 25 }] },
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "feiticeiro_meta",
    panelConfig: {
      id: "feiticeiro_meta",
      title: "Pontos de Feitiçaria, Feitiçaria Inata & Metamagias",
      icon: "🔥",
      resources: ["res_feiticaria", "res_feit_inata"],
      toggles: ["feiticaria_inata"],
      subMechanics: ["metamagic", "font_of_magic"]
    },
    subclasses: [
      "Feitiçaria Aberrante",
      "Feitiçaria Mecânica",
      "Feitiçaria Dracônica",
      "Feitiçaria de Magia Selvagem"
    ],
    subclassChoices: {
      "Feitiçaria Dracônica": [
        {
          lvl: 6,
          choiceKey: "feiticeiro_draconico_elem",
          title: "Afinidade Elemental Dracônica (Nv. 6)",
          desc: "Escolha o elemento do seu sangue dracônico (concede Resistência e soma CAR no dano desse elemento).",
          choiceCategory: "mandatory_irreversible",
          options: [
            { id: "acido",    name: "Ácido",    summary: "Dragão Negro ou Cobre." },
            { id: "frio",     name: "Frio",     summary: "Dragão Branco ou Prata." },
            { id: "fogo",     name: "Fogo",     summary: "Dragão Vermelho, Ouro ou Latão." },
            { id: "eletrico", name: "Elétrico", summary: "Dragão Azul ou Bronze." },
            { id: "veneno",   name: "Veneno",   summary: "Dragão Verde." }
          ]
        }
      ]
    },
    subclassAlwaysPrepared: {
      "Feitiçaria Aberrante": { 3: ["Braços de Hadar", "Sussurros Dissonantes", "Lasca Mental", "Acalmar Emoções", "Detectar Pensamentos"], 5: ["Fome de Hadar", "Enviar Mensagem"], 7: ["Tentáculos Negros de Evard", "Invocar Aberração"], 9: ["Ligação Telepática de Rary", "Telecinésia"] },
      "Feitiçaria Mecânica":  { 3: ["Alarme", "Proteção contra o Bem e o Mal", "Ajuda", "Restauração Menor"], 5: ["Dissipar Magia", "Proteção contra Energia"], 7: ["Movimentação Livre", "Invocar Constructo"], 9: ["Restauração Maior", "Muralha de Energia"] },
      "Feitiçaria Dracônica": { 3: ["Alterar-se", "Orbe Cromático", "Comando", "Sopro do Dragão"], 5: ["Medo", "Voo"], 7: ["Globo de Invulnerabilidade", "Escudo de Fogo"], 9: ["Invocar Dragão", "Lenda"] }
    },
    subclassDetails: {
      "Feitiçaria Aberrante": [
        { lvl: 3,  name: "Fala Telepática & Magias Psiônicas", desc: "Telepatia 9 m + 10 magias psiônicas sempre preparadas." },
        { lvl: 6,  name: "Feitiçaria Psiônica & Defesas Psíquicas", desc: "Lança magias da subclasse gastando Pontos de Feitiçaria (sem V/S!); Resistência a Psíquico." },
        { lvl: 14, name: "Revelação em Carne", desc: "Gasta 1+ PF p/ Voo, Ver o Invisível, Natação ou passar por frestas de 2,5 cm." },
        { lvl: 18, name: "Implosão Distorcida", desc: "Teleporte 36 m puxando inimigos em 9 m para 3d10 Energia." }
      ],
      "Feitiçaria Mecânica": [
        { lvl: 3,  name: "Restaurar Equilíbrio & Magias Mecânicas", desc: "Reação (BP/Longo) anula Vantagem ou Desvantagem a 18 m + 10 magias sempre preparadas." },
        { lvl: 6,  name: "Bastião da Lei", desc: "Gasta 1–5 PF para criar escudo de 1d8–5d8 de redução de dano." },
        { lvl: 14, name: "Transe da Ordem", desc: "Ação Bônus (1 min): inimigos não têm Vantagem e seus d20 têm piso mínimo 10!" },
        { lvl: 18, name: "Cavalgada Mecânica", desc: "Cubo 9 m cura até 100 PV, repara objetos e encerra magias de até 6º círculo." }
      ],
      "Feitiçaria Dracônica": [
        { lvl: 3,  name: "Resiliência Dracônica & Magias Dracônicas", desc: "+1 PV/nível e CA sem armadura = 10+DES+CAR." },
        { lvl: 6,  name: "Afinidade Elemental", desc: "Resistência ao seu elemento dracônico e soma CAR no dano desse elemento." },
        { lvl: 14, name: "Asas de Dragão", desc: "Ação Bônus: manifesta asas com Deslocamento de Voo 18 m (1h)." },
        { lvl: 18, name: "Companheiro Dragão", desc: "Conjura Invocar Dragão grátis 1×/Longo sem Concentração!" }
      ],
      "Feitiçaria de Magia Selvagem": [
        { lvl: 3,  name: "Surto de Magia Selvagem & Marés do Caos", desc: "Ganha Vantagem em qualquer d20 (recarrega ao ativar tabela d100 de Magia Selvagem)." },
        { lvl: 6,  name: "Dobrar a Sorte", desc: "Reação (1 PF): soma ou subtrai 1d4 em qualquer d20 a 9 m." },
        { lvl: 14, name: "Caos Controlado", desc: "Rola 2 vezes na tabela d100 de Magia Selvagem e escolhe qual acontece!" },
        { lvl: 18, name: "Caos Domado", desc: "1×/Longo escolhe deliberadamente um efeito da tabela de Magia Selvagem!" }
      ]
    },
    progression: [
      { lvl: 1,  name: "Conjuração & Feitiçaria Inata", desc: "Ação Bônus (2×/Longo, 1 min): +1 na CD de magias e Vantagem em ataques mágicos de Feiticeiro!" },
      { lvl: 2,  name: "Fonte de Magia & Metamagia (2)", desc: "Pontos de Feitiçaria (= nível; +1 c/ Nogueira) e 2 opções de Metamagia.", choiceCategory: "mandatory_irreversible" },
      { lvl: 3,  name: "Subclasse de Feiticeiro", desc: "Escolhe sua Origem Feiticeira.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Restauração Feiticeira", desc: "1×/Longo em Descanso Curto: recupera até ⌊nível/2⌋ Pontos de Feitiçaria." },
      { lvl: 6,  name: "Característica de Subclasse (Nv. 6)", desc: "Novo poder da sua linhagem.", isSubclassMilestone: true },
      { lvl: 7,  name: "Feitiçaria Encarnada", desc: "Gasta 2 PF para reativar Feitiçaria Inata e aplica até 2 Metamagias por magia enquanto ativa!" },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 10, name: "Metamagia (+2 opções — total 4)", desc: "Amplia seu repertório de Metamagia.", choiceCategory: "mandatory_irreversible" },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 14, name: "Característica de Subclasse (Nv. 14)", desc: "Poder maior da linhagem.", isSubclassMilestone: true },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 17, name: "Metamagia (+2 opções — total 6)", desc: "Domina 6 opções de Metamagia.", choiceCategory: "mandatory_irreversible" },
      { lvl: 18, name: "Característica de Subclasse (Nv. 18)", desc: "Ápice da sua linhagem.", isSubclassMilestone: true },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Apoteose Arcana", desc: "Enquanto Feitiçaria Inata estiver ativa, usa 1 Metamagia por turno de GRAÇA (0 PF)!" }
    ],

    buildResources(lvl, mods, bp, subclass, extraBonuses) {
      const ex = extraBonuses || {};
      const pools = [
        { id: "res_feit_inata", name: "Feitiçaria Inata", max: 2, rest: "long" }
      ];
      if (lvl >= 2) {
        pools.unshift({ id: "res_feiticaria", name: "Pontos de Feitiçaria", max: lvl + (Number(ex.bonusSorceryPoint) || 0), rest: "long" });
      }
      return pools;
    }
  });
})(window);
