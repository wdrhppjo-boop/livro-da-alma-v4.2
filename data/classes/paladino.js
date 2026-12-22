/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 41: CLASSE — PALADINO (PHB 2024)
   Arquivo: data/classes/paladino.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de paladino.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "paladino",
    name: "Paladino",
    source: "PHB 2024",
    hitDie: 10,
    primaryAttrs: ["FOR", "CAR", "CON"],
    saves: ["SAB", "CAR"],
    multiclassPrereq: { allOf: ["FOR", "CAR"], min: 13 },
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
      spellsLimitByLevel: [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],
      alwaysPreparedByLevel: { 2: ["Destruição Divina"], 5: ["Encontrar Montaria"] }
    },
    hasDomainSpells: true,
    weaponMasteriesAt: () => 2,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Todas as Armaduras, Escudos",
    weaponProf: "Simples, Marciais",
    skillChoices: {
      count: 2,
      options: ["atletismo", "intimidacao", "intuicao", "medicina", "persuasao", "religiao"],
      label: "Perícias de Paladino (escolha 2)"
    },
    toolProfsFixed: [],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 150,
      goldWithEquip: 9,
      fixedItems: [
        { name: "Cota de Malha", armorId: "cota_malha", category: "equip", qty: 1, weightKg: 27 },
        { name: "Escudo Padrão", shieldId: "escudo_padrao", category: "equip", qty: 1, weightKg: 3 },
        { name: "Amuleto (Símbolo Sagrado)", focusId: "foco_amuleto", category: "equip", qty: 1, weightKg: 0.5 },
        { name: "Azagaia", weaponId: "azagaia", category: "equip", qty: 6, weightKg: 1 }
      ],
      choices: [
        {
          id: "pal_arma",
          label: "Arma Principal",
          options: [
            { id: "espada_longa",   label: "Espada Longa",                    items: [{ name: "Espada Longa", weaponId: "espada_longa", category: "equip", qty: 1, weightKg: 2 }] },
            { id: "martelo_guerra", label: "Martelo de Guerra",               items: [{ name: "Martelo de Guerra", weaponId: "martelo_guerra", category: "equip", qty: 1, weightKg: 2 }] },
            { id: "espada_grande",  label: "Espada Grande (dispensa Escudo)", items: [{ name: "Espada Grande", weaponId: "espada_grande", category: "equip", qty: 1, weightKg: 3 }] }
          ]
        },
        {
          id: "pal_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "sacerdote",  label: "Pacote de Sacerdote",  items: [{ name: "Pacote de Sacerdote", category: "quest", qty: 1, weightKg: 14 }] },
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "paladino_aura",
    panelConfig: {
      id: "paladino_aura",
      title: "Imposição das Mãos, Canalizar Divindade & Auras",
      icon: "🛡️",
      resources: ["res_maos", "res_cd_paladino", "res_destruicao_livre"],
      subMechanics: ["lay_on_hands", "paladin_aura", "oath_powers"]
    },
    subclasses: [
      "Juramento da Devoção",
      "Juramento da Glória",
      "Juramento dos Anciões",
      "Juramento da Vingança"
    ],
    subclassAlwaysPrepared: {
      "Juramento da Devoção": { 3: ["Proteção contra o Bem e o Mal", "Escudo da Fé"], 5: ["Ajuda", "Zona da Verdade"], 9: ["Sinal de Esperança", "Dissipar Magia"], 13: ["Movimentação Livre", "Guardião da Fé"], 17: ["Comunhão", "Coluna de Chamas"] },
      "Juramento da Glória":  { 3: ["Raio Guiador", "Heroísmo"], 5: ["Aprimorar Atributo", "Arma Mágica"], 9: ["Velocidade", "Proteção contra Energia"], 13: ["Compulsão", "Movimentação Livre"], 17: ["Conhecimento Lendário", "Passo Arbóreo"] },
      "Juramento dos Anciões":{ 3: ["Constrição", "Falar com Animais"], 5: ["Passo Nebuloso", "Raio Lunar"], 9: ["Ampliar Plantas", "Proteção contra Energia"], 13: ["Tempestade de Gelo", "Pele de Pedra"], 17: ["Comunhão com a Natureza", "Passo Arbóreo"] },
      "Juramento da Vingança":{ 3: ["Perdição", "Marca do Caçador"], 5: ["Imobilizar Pessoa", "Passo Nebuloso"], 9: ["Velocidade", "Proteção contra Energia"], 13: ["Banimento", "Porta Dimensional"], 17: ["Imobilizar Monstro", "Vidência"] }
    },
    subclassDetails: {
      "Juramento da Devoção": [
        { lvl: 3,  name: "Arma Sagrada", desc: "Canalizar Divindade (livre ao atacar, 10 min): soma CAR no ataque e pode causar Radiante." },
        { lvl: 7,  name: "Aura de Devoção", desc: "Você e aliados na Aura são imunes a Enfeitiçado." },
        { lvl: 15, name: "Destruição Protetora", desc: "Usar Destruição Divina concede Meia Cobertura (+2 CA) a você e aliados na Aura." },
        { lvl: 20, name: "Halo Sagrado", desc: "Bônus (10 min): Vantagem em TR vs Corruptores/Mortos-Vivos + 10+CAR Radiante/turno." }
      ],
      "Juramento da Glória": [
        { lvl: 3,  name: "Atleta Incomparável & Destruição Inspiradora", desc: "Vantagem em Atletismo/Acrobacia; após Destruição, distribui 2d8+nível PV Temp." },
        { lvl: 7,  name: "Aura de Prontidão", desc: "+3 m de deslocamento para você e aliados que iniciam o turno na Aura." },
        { lvl: 15, name: "Defesa Gloriosa", desc: "Reação (CAR/Longo): soma CAR na CA de aliado a 3 m e contra-ataca se errar." },
        { lvl: 20, name: "Lenda Viva", desc: "Bônus (10 min): Vantagem CAR, transforma erro em acerto 1×/turno e rerrola TR falho." }
      ],
      "Juramento dos Anciões": [
        { lvl: 3,  name: "Ira da Natureza", desc: "Canalizar Divindade: Emanação 4,5 m de vinhas (TR FOR ou Impedido)." },
        { lvl: 7,  name: "Aura de Proteção Antiga", desc: "Você e aliados na Aura ganham Resistência a Necrótico, Psíquico e Radiante." },
        { lvl: 15, name: "Sentinela Imortal", desc: "1×/Longo ao cair a 0 PV, volta com 3×nível PV!" },
        { lvl: 20, name: "Campeão Ancião", desc: "Bônus (1 min): regenera 10 PV/turno, lança magias como Bônus e impõe Desv. em TR." }
      ],
      "Juramento da Vingança": [
        { lvl: 3,  name: "Voto de Inimizade", desc: "Canalizar (livre ao atacar, 1 min): Vantagem em TODOS os ataques contra o alvo (transfere se morrer!)." },
        { lvl: 7,  name: "Vingador Implacável", desc: "Ao acertar Ataque de Oportunidade, zera desl. do inimigo e move metade do seu desl." },
        { lvl: 15, name: "Alma da Vingança", desc: "Reação: ataca o alvo do Voto de Inimizade sempre que ele atacar." },
        { lvl: 20, name: "Anjo Vingador", desc: "Bônus (10 min): Voo 18 m e Emanação de medo 9 m (ataques têm Vantagem nos amedrontados)." }
      ]
    },
    progression: [
      { lvl: 1,  name: "Imposição das Mãos, Conjuração & Maestria (2)", desc: "Reserva 5×nível PV (Ação Bônus); conjuração desde o Nv.1 na 5.5e!" },
      { lvl: 2,  name: "Estilo de Luta & Destruição do Paladino", desc: "Destruição Divina sempre preparada + 1 uso gratuito/Longo.", choiceCategory: "mandatory_irreversible" },
      { lvl: 3,  name: "Subclasse (Juramento) & Canalizar Divindade (2)", desc: "Escolhe seu Juramento + Sentido Divino.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Ataque Extra & Corcel Fiel", desc: "2 ataques; Encontrar Montaria sempre preparada (1×/Longo grátis)." },
      { lvl: 6,  name: "Aura de Proteção (3 m)", desc: "Você e aliados a 3 m somam mod. de CAR (mín. +1) em TODOS os TR!" },
      { lvl: 7,  name: "Característica de Subclasse (Nv. 7)", desc: "Aura ou poder do seu Juramento.", isSubclassMilestone: true },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Abjurar Inimigos", desc: "Canalizar Divindade: até CAR criaturas a 18 m fazem TR SAB ou ficam Amedrontadas." },
      { lvl: 10, name: "Aura de Coragem", desc: "Você e aliados na Aura são imunes a Amedrontado." },
      { lvl: 11, name: "Golpes Radiantes (+1d8) & 3º Canalizar", desc: "Todos os ataques CaC causam +1d8 Radiante passivo!" },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 14, name: "Toque Restaurador", desc: "Gasta 5 pts de Imposição das Mãos para remover Cego, Enfeitiçado, Surdo, Amedrontado, Paralisado ou Atordoado." },
      { lvl: 15, name: "Característica de Subclasse (Nv. 15)", desc: "Poder superior do Juramento.", isSubclassMilestone: true },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 18, name: "Expansão da Aura (9 m!)", desc: "O raio das suas Auras triplica de 3 m para 9 metros!" },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Característica de Subclasse (Nv. 20)", desc: "Transformação suprema do seu Juramento!", isSubclassMilestone: true }
    ],

    computeSpeedBonus(profile, ctx) {
      if (ctx.subclass === "Juramento da Glória" && ctx.classLevel >= 7) {
        return { bonus: 3, label: "Aura de Prontidão (Paladino)" };
      }
      return null;
    },

    buildResources(lvl) {
      const pools = [
        { id: "res_maos", name: "Imposição das Mãos (PV)", max: lvl * 5, rest: "long", isCounter: true }
      ];
      if (lvl >= 2) pools.push({ id: "res_destruicao_livre", name: "Destruição Divina (Grátis)", max: 1, rest: "long" });
      if (lvl >= 3) pools.push({ id: "res_cd_paladino", name: "Canalizar Divindade (Paladino)", max: lvl >= 11 ? 3 : 2, rest: "long_plus1_short" });
      return pools;
    },

    onShortRest(profile) {
      const r = profile.character && profile.character.classResources && profile.character.classResources.res_cd_paladino;
      if (r && r.spent > 0) r.spent = Math.max(0, r.spent - 1);
    }
  });
})(window);
