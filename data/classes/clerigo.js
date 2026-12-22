/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 34: CLASSE — CLÉRIGO (PHB 2024)
   Arquivo: data/classes/clerigo.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Escolhas estruturais seladas (Ordem Divina Nv. 1 e Golpes Abençoados Nv. 7)
     - Magias Sempre Preparadas dos 4 Domínios Divinos + Truque extra Taumaturgo
     - Recursos dinâmicos (Canalizar Divindade +1 Curto, Clarão Protetor, Sacerdote)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de clerigo.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "clerigo",
    name: "Clérigo",
    source: "PHB 2024",
    hitDie: 8,
    primaryAttrs: ["SAB", "CON"],
    saves: ["SAB", "CAR"],
    multiclassPrereq: { allOf: ["SAB"], min: 13 },
    casterType: "full",
    spellAttr: "SAB",
    spellListId: "clerigo",
    spellcastingProfile: {
      mode: "prepared",
      listId: "clerigo",
      attr: "SAB",
      swapOn: "long_rest",
      ritualCasting: true,
      cantripsByLevel:    [3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5],
      spellsLimitByLevel: [4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
      extraCantripIfChoice: { choiceKey: "clerigo_ordem", choiceVal: "taumaturgo", add: 1 }
    },
    hasDomainSpells: true,
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Leves, Médias, Escudos (+Pesadas via Protetor)",
    weaponProf: "Simples (+Marciais via Protetor)",
    skillChoices: {
      count: 2,
      options: ["historia", "intuicao", "medicina", "persuasao", "religiao"],
      label: "Perícias de Clérigo (escolha 2)"
    },
    toolProfsFixed: [],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 110,
      goldWithEquip: 7,
      fixedItems: [
        { name: "Escudo Padrão", shieldId: "escudo_padrao", category: "equip", qty: 1, weightKg: 3 },
        { name: "Amuleto (Símbolo Sagrado)", focusId: "foco_amuleto", category: "equip", qty: 1, weightKg: 0.5 }
      ],
      choices: [
        {
          id: "cler_armadura",
          label: "Armadura Inicial",
          options: [
            { id: "camisao",    label: "Camisão de Malha (Média)", items: [{ name: "Camisão de Malha", armorId: "camisao_malha", category: "equip", qty: 1, weightKg: 10 }] },
            { id: "cota_malha", label: "Cota de Malha (Pesada — se Protetor)", items: [{ name: "Cota de Malha", armorId: "cota_malha", category: "equip", qty: 1, weightKg: 27 }] },
            { id: "couro",      label: "Couro (Leve)", items: [{ name: "Couro", armorId: "armadura_couro", category: "equip", qty: 1, weightKg: 5 }] }
          ]
        },
        {
          id: "cler_arma",
          label: "Arma Principal",
          options: [
            { id: "maca",           label: "Maça", items: [{ name: "Maça", weaponId: "maca", category: "equip", qty: 1, weightKg: 2 }] },
            { id: "martelo_guerra", label: "Martelo de Guerra (se Protetor)", items: [{ name: "Martelo de Guerra", weaponId: "martelo_guerra", category: "equip", qty: 1, weightKg: 2 }] }
          ]
        },
        {
          id: "cler_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "sacerdote",  label: "Pacote de Sacerdote",  items: [{ name: "Pacote de Sacerdote", category: "quest", qty: 1, weightKg: 14 }] },
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "clerigo_divine",
    panelConfig: {
      id: "clerigo_divine",
      title: "Canalizar Divindade, Ordem & Domínio",
      icon: "☀️",
      resources: ["res_cd_clerigo", "res_intervencao_divina", "res_clarao_protetor", "res_sacerdote_guerra"],
      subMechanics: ["divine_order", "channel_divinity", "domain_powers"]
    },
    subclasses: [
      "Domínio da Vida",
      "Domínio da Luz",
      "Domínio da Enganação",
      "Domínio da Guerra"
    ],
    subclassAlwaysPrepared: {
      "Domínio da Vida":      { 3: ["Bênção", "Curar Ferimentos", "Ajuda", "Restauração Menor"], 5: ["Palavra Curativa em Massa", "Revivificar"], 7: ["Aura de Vida", "Proteção contra a Morte"], 9: ["Curar Ferimentos em Massa", "Restauração Maior"] },
      "Domínio da Luz":       { 3: ["Mãos Flamejantes", "Fogo das Fadas", "Raio Ardente", "Ver o Invisível"], 5: ["Luz do Dia", "Bola de Fogo"], 7: ["Olho Arcano", "Muralha de Fogo"], 9: ["Coluna de Chamas", "Vidência"] },
      "Domínio da Enganação": { 3: ["Enfeitiçar Pessoa", "Disfarçar-se", "Invisibilidade", "Passos sem Pegadas"], 5: ["Padrão Hipnótico", "Dificultar Detecção"], 7: ["Confusão", "Porta Dimensional"], 9: ["Dominar Pessoa", "Modificar Memória"] },
      "Domínio da Guerra":    { 3: ["Raio Guiador", "Escudo da Fé", "Arma Mágica", "Arma Espiritual"], 5: ["Manto do Cruzado", "Espíritos Guardiões"], 7: ["Escudo de Fogo", "Movimentação Livre"], 9: ["Coluna de Chamas", "Imobilizar Monstro"] }
    },
    subclassDetails: {
      "Domínio da Vida": [
        { lvl: 3,  name: "Discípulo da Vida & Preservar a Vida", desc: "Magias de cura restauram +2 + círculo; Canalizar Divindade cura 5× nível dividido em 9 m." },
        { lvl: 6,  name: "Curandeiro Abençoado", desc: "Curar outro aliado também cura você em 2 + círculo." },
        { lvl: 17, name: "Cura Suprema", desc: "Todos os dados de magias de cura rolam no valor MÁXIMO!" }
      ],
      "Domínio da Luz": [
        { lvl: 3,  name: "Clarão Protetor & Esplendor do Amanhecer", desc: "Reação impõe Desvantagem a ataque a 9 m; Canalizar causa 2d10+nível Radiante em 9 m." },
        { lvl: 6,  name: "Clarão Aprimorado", desc: "Recupera Clarão em Curto e concede 2d6+SAB PV Temp ao alvo protegido." },
        { lvl: 17, name: "Coroa de Luz", desc: "Ação (1 min): Luz Solar 18 m impõe Desvantagem em TR contra Fogo e Radiante." }
      ],
      "Domínio da Enganação": [
        { lvl: 3,  name: "Bênção do Trapaceiro & Invocar Duplicata", desc: "Vantagem em Furtividade; Ação Bônus cria duplicata ilusória p/ conjurar e dar Vantagem." },
        { lvl: 6,  name: "Transposição da Enganação", desc: "Troca de lugar instantaneamente com sua Duplicata ao movê-la." },
        { lvl: 17, name: "Duplicata Aprimorada", desc: "Você e aliados têm Vantagem perto da Duplicata; ao acabar, cura 1d8/nível." }
      ],
      "Domínio da Guerra": [
        { lvl: 3,  name: "Sacerdote de Guerra & Golpe Guiado", desc: "Ação Bônus: ataque extra (SAB/Curto); Canalizar soma +10 em jogada de ataque (sua ou aliado)." },
        { lvl: 6,  name: "Bênção do Deus da Guerra", desc: "Gasta Canalizar Divindade para conjurar Escudo da Fé ou Arma Espiritual SEM Concentração!" },
        { lvl: 17, name: "Avatar da Batalha", desc: "Resistência permanente a dano Cortante, Perfurante e de Concussão." }
      ]
    },
    progression: [
      {
        lvl: 1,
        name: "Conjuração & Ordem Divina",
        desc: "Prepara magias de Clérigo (SAB) e escolhe sua Ordem Divina.",
        choiceKey: "clerigo_ordem",
        choiceCategory: "mandatory_irreversible",
        choices: [
          { id: "protetor",   name: "Protetor",   summary: "Ganha proficiência em Armaduras Pesadas e Armas Marciais." },
          { id: "taumaturgo", name: "Taumaturgo", summary: "+1 Truque extra e soma SAB em Arcanismo e Religião." }
        ]
      },
      { lvl: 2,  name: "Canalizar Divindade (2 usos)", desc: "Centelha Divina (1d8+SAB cura ou dano Radiante/Necrótico) e Expulsar Mortos-Vivos." },
      { lvl: 3,  name: "Subclasse de Clérigo (Domínio)", desc: "Escolhe seu Domínio Divino com Magias Sempre Preparadas.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Queimar Mortos-Vivos", desc: "Mortos-vivos expulsos também sofrem SAB×d8 Radiante (sem quebrar o medo)." },
      { lvl: 6,  name: "Característica de Subclasse (Nv. 6) • 3 Canalizar", desc: "Novo poder de Domínio.", isSubclassMilestone: true },
      {
        lvl: 7,
        name: "Golpes Abençoados",
        desc: "Escolha permanente de amplificação divina:",
        choiceKey: "clerigo_golpe",
        choiceCategory: "mandatory_irreversible",
        choices: [
          { id: "golpe_divino", name: "Golpe Divino",       summary: "1×/turno ao acertar com arma: +1d8 Radiante ou Necrótico (+2d8 no Nv.14)." },
          { id: "conj_potente", name: "Conjuração Potente", summary: "Soma mod. de SAB no dano dos truques de Clérigo (+2×SAB PV Temp no Nv.14)." }
        ]
      },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 10, name: "Intervenção Divina", desc: "1×/Longo: conjura qualquer magia de Clérigo de até 5º círculo sem gastar espaço nem componentes caros!" },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 14, name: "Golpes Abençoados Aprimorados", desc: "Golpe Divino sobe p/ 2d8 ou Conjuração Potente concede 2×SAB PV Temporários." },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 17, name: "Característica de Subclasse (Nv. 17)", desc: "Ápice do seu Domínio Divino.", isSubclassMilestone: true },
      { lvl: 18, name: "Canalizar Divindade (4 usos)", desc: "Centelha Divina sobe para 4d8 + SAB." },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Intervenção Divina Maior", desc: "Intervenção Divina passa a incluir a magia Desejo (recarga 2d4 Descansos Longos)!" }
    ],

    buildResources(lvl, mods, bp, subclass) {
      const pools = [];
      if (lvl >= 2) {
        pools.push({ id: "res_cd_clerigo", name: "Canalizar Divindade (Clérigo)", max: lvl >= 18 ? 4 : lvl >= 6 ? 3 : 2, rest: "long_plus1_short" });
      }
      if (lvl >= 10) {
        pools.push({ id: "res_intervencao_divina", name: "Intervenção Divina", max: 1, rest: "long" });
      }
      if (subclass === "Domínio da Luz" && lvl >= 3) {
        pools.push({ id: "res_clarao_protetor", name: "Clarão Protetor", max: Math.max(1, mods.SAB || 0), rest: lvl >= 6 ? "short" : "long" });
      }
      if (subclass === "Domínio da Guerra" && lvl >= 3) {
        pools.push({ id: "res_sacerdote_guerra", name: "Sacerdote de Guerra", max: Math.max(1, mods.SAB || 0), rest: "short" });
      }
      return pools;
    },

    onShortRest(profile) {
      const r = profile.character && profile.character.classResources && profile.character.classResources.res_cd_clerigo;
      if (r && r.spent > 0) r.spent = Math.max(0, r.spent - 1);
    }
  });
})(window);
