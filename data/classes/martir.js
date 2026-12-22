/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 4, ENTREGA 44: CLASSE — MÁRTIR (GUIA DE XYLEFF)
   Arquivo: data/classes/martir.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Poço de Sofrimento (acumula ½ dano até 10×nível; zera no Descanso Longo)
     - 4 Fardos completos com Magias Sempre Preparadas (lista de Paladino)
     - Equipamentos físicos com IDs canônicos (`marreta`, `escudo_padrao`, etc.)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de martir.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "martir",
    name: "Mártir",
    source: "Guia Xyleff",
    hitDie: 12,
    primaryAttrs: ["CON", "CAR", "FOR"],
    saves: ["CON", "SAB"],
    multiclassPrereq: { allOf: ["CON", "CAR"], min: 13 },
    casterType: "half",
    spellAttr: "CAR",
    spellListId: "paladino",
    spellcastingProfile: {
      mode: "prepared",
      listId: "paladino",
      attr: "CAR",
      swapOn: "long_rest",
      ritualCasting: false,
      cantripsByLevel:    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      spellsLimitByLevel: [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15]
    },
    hasDomainSpells: true,
    weaponMasteriesAt: () => 2,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Todas as Armaduras, Escudos",
    weaponProf: "Simples, Marciais",
    skillChoices: {
      count: 2,
      options: ["atletismo", "intimidacao", "intuicao", "medicina", "persuasao", "religiao"],
      label: "Perícias de Mártir (escolha 2)"
    },
    toolProfsFixed: [],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 150,
      goldWithEquip: 10,
      fixedItems: [
        { name: "Cota de Malha", armorId: "cota_malha", category: "equip", qty: 1, weightKg: 27 },
        { name: "Relicário (Símbolo Sagrado)", focusId: "foco_relicario", category: "equip", qty: 1, weightKg: 1 }
      ],
      choices: [
        {
          id: "mart_arma_1",
          label: "Armamento Principal",
          options: [
            { id: "arma_escudo", label: "Espada Longa + Escudo Padrão", items: [{ name: "Espada Longa", weaponId: "espada_longa", category: "equip", qty: 1, weightKg: 2 }, { name: "Escudo Padrão", shieldId: "escudo_padrao", category: "equip", qty: 1, weightKg: 3 }] },
            { id: "mangual_esc", label: "Mangual + Escudo Padrão",      items: [{ name: "Mangual", weaponId: "mangual", category: "equip", qty: 1, weightKg: 1 }, { name: "Escudo Padrão", shieldId: "escudo_padrao", category: "equip", qty: 1, weightKg: 3 }] },
            { id: "marreta",     label: "Marreta (2 Mãos)",             items: [{ name: "Marreta", weaponId: "marreta", category: "equip", qty: 1, weightKg: 5 }] }
          ]
        },
        {
          id: "mart_sec",
          label: "Arma Secundária",
          options: [
            { id: "5_azagaias", label: "5 Azagaias", items: [{ name: "Azagaia", weaponId: "azagaia", category: "equip", qty: 5, weightKg: 1 }] },
            { id: "maca",       label: "1 Maça",     items: [{ name: "Maça", weaponId: "maca", category: "equip", qty: 1, weightKg: 2 }] }
          ]
        },
        {
          id: "mart_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "sacerdote",  label: "Pacote de Sacerdote",  items: [{ name: "Pacote de Sacerdote", category: "quest", qty: 1, weightKg: 14 }] },
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "martir_well",
    panelConfig: {
      id: "martir_well",
      title: "Poço de Sofrimento, Sacrifício Altruísta & Fardo",
      icon: "🩸",
      resources: ["res_poco_sofrimento", "res_sacrificio", "res_cd_martir"],
      subMechanics: ["suffering_well", "altruistic_sacrifice", "burden_powers"]
    },
    subclasses: [
      "Fardo da Misericórdia",
      "Fardo da Punição",
      "Fardo da Verdade",
      "Fardo da Liberdade"
    ],
    subclassAlwaysPrepared: {
      "Fardo da Misericórdia": { 1: ["Palavra Curativa", "Santuário"], 5: ["Cegueira/Surdez", "Vínculo Protetor"], 9: ["Palavra Curativa em Massa", "Sinal de Esperança"], 13: ["Guardião da Fé", "Pele de Pedra"], 17: ["Consagrar", "Restauração Maior"] },
      "Fardo da Punição":      { 1: ["Perdição", "Repreensão Infernal"], 5: ["Marca da Punição", "Imobilizar Pessoa"], 9: ["Medo", "Rogar Maldição"], 13: ["Assassino Fantasmagórico", "Confusão"], 17: ["Imobilizar Monstro", "Sonho"] },
      "Fardo da Verdade":      { 1: ["Alarme", "Detectar Magia"], 5: ["Raio Lunar", "Ver o Invisível"], 9: ["Contramagia", "Indetectável"], 13: ["Aura de Pureza", "Banimento"], 17: ["Imobilizar Monstro", "Vidência"] },
      "Fardo da Liberdade":    { 1: ["Área Escorregadia", "Recuo Acelerado"], 5: ["Passos sem Pegadas", "Patas de Aranha"], 9: ["Andar na Água", "Piscar"], 13: ["Movimentação Livre", "Porta Dimensional"], 17: ["Criar Passagem", "Despertar"] }
    },
    subclassDetails: {
      "Fardo da Misericórdia": [
        { lvl: 3,  name: "Aura da Compaixão", desc: "Potencializa curas do Poço de Sofrimento e protege aliados feridos." },
        { lvl: 7,  name: "Escudo Piedoso", desc: "Reduz dano recebido ao usar Sacrifício Altruísta e concede PV Temp ao protegido." },
        { lvl: 15, name: "Mártir da Graça", desc: "Curar aliado com Poço remove condições graves." },
        { lvl: 20, name: "Encarnação da Misericórdia", desc: "Banquete dos Heróis e cura massiva radiante." }
      ],
      "Fardo da Punição": [
        { lvl: 3,  name: "Aura da Retribuição", desc: "Inimigos que causam dano sofrem marca punitiva e dano extra do Poço." },
        { lvl: 7,  name: "Julgamento Implacável", desc: "Punição devolve dano Psíquico/Radiante em Reação." },
        { lvl: 15, name: "Flagelo Justo", desc: "Aumenta limite de gasto ofensivo do Poço de Sofrimento." },
        { lvl: 20, name: "Carrasco Divino", desc: "Transformação punitiva avassaladora." }
      ],
      "Fardo da Verdade": [
        { lvl: 3,  name: "Olhar Inquisitor", desc: "Vantagem em Intuição e detecção de ilusões/mentiras." },
        { lvl: 7,  name: "Quebrar Engano", desc: "Anula invisibilidade e disfarces ao atingir com poder do Poço." },
        { lvl: 15, name: "Julgamento Lúcido", desc: "Imunidade a Enfeitiçado e leitura de auras." },
        { lvl: 20, name: "Visão da Verdade Eterna", desc: "Visão da Verdade permanente e anulação de magias hostis." }
      ],
      "Fardo da Liberdade": [
        { lvl: 3,  name: "Passo Desacorrentado", desc: "Ignora terreno difícil e ajuda aliados a escapar de Agarrado/Impedido." },
        { lvl: 7,  name: "Aura da Emancipação", desc: "Aliados próximos têm Vantagem contra Paralisado/Impedido." },
        { lvl: 15, name: "Quebra-Grilhões", desc: "Sacrifício Altruísta também pode teletransportar ou libertar aliado." },
        { lvl: 20, name: "Arauto Livre", desc: "Movimentação Livre permanente e voo sagrado." }
      ]
    },
    progression: [
      { lvl: 1,  name: "Poço de Sofrimento & Conjuração", desc: "Converte ½ do dano sofrido em pontos (máx. 10×nível; zera no Desc. Longo) p/ curar ou +dano Radiante." },
      { lvl: 2,  name: "Sacrifício Altruísta", desc: "Reação (1+CAR/Curto): recebe o dano no lugar de aliado a até 18 m." },
      { lvl: 3,  name: "Fardo (Subclasse) & Canalizar Divindade (2)", desc: "Flagelação Arcana (gera slot sofrendo 1d10/círculo) e Flagelação Curativa.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Ataque Extra", desc: "2 ataques por ação Atacar." },
      { lvl: 6,  name: "Empatia Dolorosa", desc: "Ação Bônus: absorve doença, veneno, exaustão ou condição de um aliado para si." },
      { lvl: 7,  name: "Característica de Fardo (Nv. 7)", desc: "Novo poder do seu Fardo.", isSubclassMilestone: true },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 10, name: "Inspiração Vingativa", desc: "Quando você sofre dano, aliados que presenciam ganham +CAR no dano do próximo ataque." },
      { lvl: 11, name: "Adaptação Retaliatória & 3º Canalizar", desc: "Ao sofrer dano, ganha Resistência àquele tipo até o fim do seu próximo turno." },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 14, name: "Cadeia de Penitência", desc: "1×/Longo: devolve o dano sofrido como dano Psíquico a um inimigo visível." },
      { lvl: 15, name: "Característica de Fardo (Nv. 15)", desc: "Poder avançado do Fardo.", isSubclassMilestone: true },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 18, name: "O Mártir", desc: "Ação Bônus: sacrifica a própria vida para reviver aliado com PV cheios!" },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Apoteose do Fardo (Nv. 20)", desc: "Ápice absoluto do seu Fardo.", isSubclassMilestone: true }
    ],

    buildResources(lvl, mods) {
      const pools = [
        { id: "res_poco_sofrimento", name: "Poço de Sofrimento (Pontos)", max: lvl * 10, rest: "long_zero", isCounter: true }
      ];
      if (lvl >= 2) pools.push({ id: "res_sacrificio", name: "Sacrifício Altruísta", max: Math.max(1, 1 + (mods.CAR || 0)), rest: "short" });
      if (lvl >= 3) pools.push({ id: "res_cd_martir", name: "Canalizar Divindade (Mártir)", max: lvl >= 11 ? 3 : 2, rest: "long_plus1_short" });
      return pools;
    },

    onShortRest(profile) {
      const r = profile.character && profile.character.classResources && profile.character.classResources.res_cd_martir;
      if (r && r.spent > 0) r.spent = Math.max(0, r.spent - 1);
    },

    onLongRest(profile, entry) {
      const lvl = parseInt(entry && entry.level, 10) || 1;
      if (profile.character && profile.character.classState) {
        profile.character.classState.pocoSofrimentoAtual = 0;
      }
      if (profile.character && profile.character.classResources && profile.character.classResources.res_poco_sofrimento) {
        // Poço começa vazio (0 pontos acumulados = spent igual ao máximo)
        profile.character.classResources.res_poco_sofrimento.spent = lvl * 10;
      }
    }
  });
})(window);
