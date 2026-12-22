/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 4, ENTREGA 45: CLASSE — XAMÃ (GUIA DE XYLEFF)
   Arquivo: data/classes/xama.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Ícone seguro `🍃` compatível com Windows 10 (Fix B0.2)
     - As 5 escolhas oficiais de Equipamento Inicial com Instrumentos, Foco
       Totem e Ferramentas físicos reais (Fix B2.5)
     - Magia de Pacto (SAB, lista de Druida) + Conjurações Herbáceas (B5.2)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de xama.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "xama",
    name: "Xamã",
    source: "Guia Xyleff",
    hitDie: 8,
    primaryAttrs: ["SAB", "CON"],
    saves: ["SAB", "CAR"],
    multiclassPrereq: { allOf: ["SAB"], min: 13 },
    casterType: "pact",
    spellAttr: "SAB",
    spellListId: "druida",
    spellcastingProfile: {
      mode: "pact",
      listId: "druida",
      attr: "SAB",
      swapOn: "level_up",
      pactRecovery: "short",
      ritualCasting: true,
      cantripsByLevel:    [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
      spellsLimitByLevel: [2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15],
      invocationsByLevel: [1,2,2,2,3,3,4,4,5,5,5,6,6,6,7,7,7,8,8,8]
    },
    hasInvocations: true,
    hasDomainSpells: true,
    hasHerbalismBonus: true,
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Leves, Médias, Escudos (sem metal, exceto StarMetal)",
    weaponProf: "Clavas, Adagas, Dardos, Azagaias, Maças, Bordões, Cimitarras, Foices, Fundas, Lanças",
    toolProf: "Kit de Herbalismo, 1 Instrumento Musical, 1 Ferramenta de Artesão",
    skillChoices: {
      count: 2,
      options: ["adestrar_animais", "arcanismo", "intuicao", "medicina", "natureza", "percepcao", "religiao", "sobrevivencia"],
      label: "Perícias de Xamã (escolha 2)"
    },
    toolProfsFixed: ["kit_herbalismo"],
    toolProfsChoice: [
      { id: "xama_inst", count: 1, category: "Instrumento", label: "Xamã: 1 Instrumento Musical à escolha" },
      { id: "xama_art",  count: 1, category: "Artesão",     label: "Xamã: 1 Ferramenta de Artesão à escolha" }
    ],
    startingEquipment: {
      wealthOptionPo: 100,
      goldWithEquip: 10,
      fixedItems: [
        { name: "Couro", armorId: "armadura_couro", category: "equip", qty: 1, weightKg: 5 },
        { name: "Kit de Herbalismo", toolId: "kit_herbalismo", category: "tool", qty: 1, weightKg: 1.5 }
      ],
      choices: [
        {
          id: "xama_c1_escudo_arma",
          label: "Escolha 1 — Escudo ou Arma Simples",
          options: [
            { id: "escudo_madeira", label: "Escudo Padrão (Madeira)", items: [{ name: "Escudo Padrão (Madeira)", shieldId: "escudo_padrao", materialId: "carvalho", category: "equip", qty: 1, weightKg: 3 }] },
            { id: "lanca",          label: "Lança",                   items: [{ name: "Lança", weaponId: "lanca", category: "equip", qty: 1, weightKg: 1.5 }] },
            { id: "maca",           label: "Maça",                    items: [{ name: "Maça", weaponId: "maca", category: "equip", qty: 1, weightKg: 2 }] },
            { id: "azagaia_3",      label: "3 Azagaias",              items: [{ name: "Azagaia", weaponId: "azagaia", category: "equip", qty: 3, weightKg: 1 }] }
          ]
        },
        {
          id: "xama_c2_cac",
          label: "Escolha 2 — Arma de Lâmina ou Ritual",
          options: [
            { id: "cimitarra",   label: "Cimitarra",   items: [{ name: "Cimitarra", weaponId: "cimitarra", category: "equip", qty: 1, weightKg: 1 }] },
            { id: "foice_curta", label: "Foice Curta", items: [{ name: "Foice Curta", weaponId: "foice_curta", category: "equip", qty: 1, weightKg: 1 }] },
            { id: "bordao",      label: "Bordão",      items: [{ name: "Bordão", weaponId: "bordao", category: "equip", qty: 1, weightKg: 2 }] },
            { id: "adagas_2",    label: "2 Adagas",    items: [{ name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }] }
          ]
        },
        {
          id: "xama_c3_foco",
          label: "Escolha 3 — Foco Espiritual ou Bolsa",
          options: [
            { id: "foco_totem", label: "Totem (Druídico)",     items: [{ name: "Totem (Druídico)", focusId: "foco_totem", category: "equip", qty: 1, weightKg: 0 }] },
            { id: "bolsa_comp", label: "Bolsa de Componentes", items: [{ name: "Bolsa de Componentes", category: "quest", qty: 1, weightKg: 1 }] }
          ]
        },
        {
          id: "xama_c4_ferr_inst",
          label: "Escolha 4 — Instrumento Ritual ou Ferramenta",
          options: [
            { id: "tambor_xama", label: "Tambor (Instrumento • 75 po)",      items: [{ name: "Tambor", instrumentId: "inst_tambor", category: "tool", subType: "instrument", qty: 1, weightKg: 1.5, valuePo: 75 }] },
            { id: "flauta_xama", label: "Flauta de Pã (Instrumento • 75 po)",items: [{ name: "Flauta de Pã", instrumentId: "inst_flauta_pa", category: "tool", subType: "instrument", qty: 1, weightKg: 1, valuePo: 75 }] },
            { id: "entalhador",  label: "Ferramentas de Entalhador",         items: [{ name: "Ferramentas de Entalhador", toolId: "ferramentas_entalhador", category: "tool", qty: 1, weightKg: 2.5 }] }
          ]
        },
        {
          id: "xama_c5_pacote",
          label: "Escolha 5 — Pacote de Jornada",
          options: [
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] },
            { id: "sacerdote",  label: "Pacote de Sacerdote",  items: [{ name: "Pacote de Sacerdote", category: "quest", qty: 1, weightKg: 14 }] },
            { id: "estudioso",  label: "Pacote de Erudito",    items: [{ name: "Pacote de Erudito", category: "quest", qty: 1, weightKg: 11 }] }
          ]
        }
      ]
    },
    panelType: "xama_spirits",
    panelConfig: {
      id: "xama_spirits",
      title: "Sexto Sentido, Conjurações Herbáceas, Tarô & Orixás",
      icon: "🍃",
      resources: ["res_sexto_sentido", "res_descanse_paz"],
      subMechanics: ["pact_slots", "shaman_herbs", "tarot_deck", "orixa_possession", "voodoo_doll"]
    },
    subclasses: [
      "Apostador Sombrio",
      "Bestial",
      "Vodu",
      "Caminho dos Orixás"
    ],
    subclassAlwaysPrepared: {
      "Apostador Sombrio":  { 1: ["Imagem Silenciosa", "Identificação"], 3: ["Aura Mágica de Nystul", "Detectar Pensamentos"], 5: ["Dificultar Detecção", "Imagem Maior"], 7: ["Invisibilidade Maior", "Olho Arcano"], 9: ["Despistar", "Conhecimento Lendário"] },
      "Bestial":            { 1: ["Recuo Acelerado", "Passos Longos"], 3: ["Alterar-se", "Patas de Aranha"], 5: ["Voo", "Montaria Fantasmagórica"], 7: ["Cão Fiel", "Metamorfose"], 9: ["Despertar", "Praga de Insetos"] },
      "Vodu":               { 1: ["Bruxaria", "Comando"], 3: ["Cegueira/Surdez", "Boca Encantada"], 5: ["Animar Mortos", "Toque Vampírico"], 7: ["Metamorfose", "Confusão"], 9: ["Animar Objetos", "Modificar Memória"] },
      "Caminho dos Orixás": { 1: ["Enfeitiçar Pessoa", "Santuário"], 3: ["Vínculo Protetor", "Alterar-se"], 5: ["Sinal de Esperança", "Pequena Cabana de Leomund"], 7: ["Santuário Particular de Mordenkainen", "Porta Dimensional"], 9: ["Círculo de Teletransporte", "Despertar"] }
    },
    subclassDetails: {
      "Apostador Sombrio": [
        { lvl: 3,  name: "Tarô & Baralho do Destino", desc: "Lê cartas de Tarô (22 Arcanos) para alterar rolagens e previsões." },
        { lvl: 6,  name: "Mão do Apostador", desc: "Manipula sorte e rolagens críticas com riscos." },
        { lvl: 10, name: "Trapaça Espiritual", desc: "Força rerrolagens inimigas com espíritos trapaceiros." },
        { lvl: 14, name: "Grande Arcano", desc: "Canaliza poder pleno das cartas de Tarô em combate." }
      ],
      "Bestial": [
        { lvl: 3,  name: "Formas Animais (1d6→1d12)", desc: "Canaliza traços e transformações bestiais (incl. Bestas do MM)." },
        { lvl: 6,  name: "Instinto da Matilha", desc: "Bônus de caça, sentidos aguçados e golpes selvagens." },
        { lvl: 10, name: "Fera Ancestral", desc: "Transformações superiores (voo/natação e vigor bestial)." },
        { lvl: 14, name: "Avatar Bestial", desc: "Forma espiritual predadora máxima." }
      ],
      "Vodu": [
        { lvl: 3,  name: "Boneco Vodu", desc: "Vincula fio de cabelo/sangue do alvo para transferir dano e maldições à distância." },
        { lvl: 6,  name: "Sussurros da Maldição", desc: "Aplica penalidades e controle através do boneco." },
        { lvl: 10, name: "Pacto dos Mortos", desc: "Ergue e comanda espíritos/mortos-vivos vinculados." },
        { lvl: 14, name: "Mestre Vodu", desc: "Maldição suprema com controle prolongado." }
      ],
      "Caminho dos Orixás": [
        { lvl: 3,  name: "Assentamento Público & Proteção", desc: "Cria altares espirituais (teste 1d4/dia no ⏳ Tempo) que abençoam o grupo." },
        { lvl: 6,  name: "Guia dos Ancestrais", desc: "Canaliza bênçãos protetoras e cura espiritual." },
        { lvl: 10, name: "Possessão Orixá (1d6)", desc: "Incorpora 1 dos 6 Orixás por 1d4 horas (resistência total, imunidade elemental, Visão Verdadeira, +10 dano ou revive)." },
        { lvl: 14, name: "Bênção Suprema dos Orixás", desc: "Escolhe deliberadamente o Orixá incorporado!" }
      ]
    },
    progression: [
      { lvl: 1,  name: "Sexto Sentido, Magia de Pacto & Invocações Ancestrais", desc: "1+SAB+BP usos/Curto; espaços de Pacto (SAB) + lista de Druida." },
      { lvl: 2,  name: "Conjurações Herbáceas", desc: "Colhe 4 ramos/forrageio, fabrica em 1 min e prepara SAB Conjurações Herbáceas (1×/dia sem slot)." },
      { lvl: 3,  name: "Guia Espiritual (Subclasse)", desc: "Escolhe seu caminho espiritual.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Descanse em Paz", desc: "2×SAB usos/Curto: toque destrói mortos-vivos de ND baixo e expulsa possessões." },
      { lvl: 6,  name: "Guardião dos Caídos & Poder de Subclasse", desc: "Aliados a 9 m têm Vantagem em TR contra a Morte (mesmo após você morrer, até 28 dias).", isSubclassMilestone: true },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 10, name: "Ecos do Passado & Poder de Subclasse", desc: "Ao cair a 0 PV ou morrer, entra em Forma Etérea mantendo Sexto Sentido.", isSubclassMilestone: true },
      { lvl: 11, name: "Conhecimento Ancestral (6º Círculo)", desc: "Conjura 1 magia de 6º círculo 1×/Longo." },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 13, name: "Conhecimento Ancestral (7º Círculo)", desc: "Conjura 1 magia de 7º círculo 1×/Longo." },
      { lvl: 14, name: "Poder Superior de Subclasse (Nv. 14)", desc: "Ápice do seu Guia Espiritual.", isSubclassMilestone: true },
      { lvl: 15, name: "Conhecimento Ancestral (8º Círculo)", desc: "Conjura 1 magia de 8º círculo 1×/Longo." },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 17, name: "Conhecimento Ancestral (9º Círculo)", desc: "Conjura 1 magia de 9º círculo 1×/Longo." },
      { lvl: 18, name: "Projeção Astral dos Ecos", desc: "Ecos do Passado evolui para Projeção Astral!" },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Visão do Oráculo", desc: "Gasta 1 Sexto Sentido (livre) para Visão da Verdade até o fim da rodada!" }
    ],

    buildResources(lvl, mods, bp) {
      const pools = [
        { id: "res_sexto_sentido", name: "Sexto Sentido", max: Math.max(1, 1 + (mods.SAB || 0) + bp), rest: "short" }
      ];
      if (lvl >= 5) {
        pools.push({ id: "res_descanse_paz", name: "Descanse em Paz", max: Math.max(1, (mods.SAB || 1) * 2), rest: "short" });
      }
      return pools;
    }
  });
})(window);
