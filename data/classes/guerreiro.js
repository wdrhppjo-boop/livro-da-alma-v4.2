/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 37: CLASSE — GUERREIRO (PHB 2024)
   Arquivo: data/classes/guerreiro.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de guerreiro.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "guerreiro",
    name: "Guerreiro",
    source: "PHB 2024",
    hitDie: 10,
    primaryAttrs: ["FOR", "DES", "CON"],
    saves: ["FOR", "CON"],
    multiclassPrereq: { anyOf: ["FOR", "DES"], min: 13 },
    casterType: "none",
    spellAttr: "INT",
    spellListId: "mago",
    spellcastingProfile: { mode: "none", thirdCasterSubclass: "Cavaleiro Arcano" },
    thirdCasterSubclasses: ["Cavaleiro Arcano"],
    weaponMasteriesAt: (lvl) => (lvl >= 16 ? 6 : lvl >= 10 ? 5 : lvl >= 4 ? 4 : 3),
    asiLevels: [4, 6, 8, 12, 14, 16, 19],
    armorProf: "Todas as Armaduras, Escudos",
    weaponProf: "Simples, Marciais",
    skillChoices: {
      count: 2,
      options: ["acrobacia", "adestrar_animais", "atletismo", "historia", "intimidacao", "intuicao", "percepcao", "persuasao", "sobrevivencia"],
      label: "Perícias de Guerreiro (escolha 2)"
    },
    toolProfsFixed: [],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 155,
      goldWithEquip: 4,
      fixedItems: [
        { name: "Pacote de Masmorra", category: "quest", qty: 1, weightKg: 25 }
      ],
      choices: [
        {
          id: "guer_kit",
          label: "Conjunto Marcial Inicial",
          options: [
            {
              id: "pesado_2maos",
              label: "Vanguarda Pesada: Cota de Malha + Espada Grande + Mangual + 8 Azagaias",
              items: [
                { name: "Cota de Malha", armorId: "cota_malha", category: "equip", qty: 1, weightKg: 27 },
                { name: "Espada Grande", weaponId: "espada_grande", category: "equip", qty: 1, weightKg: 3 },
                { name: "Mangual", weaponId: "mangual", category: "equip", qty: 1, weightKg: 1 },
                { name: "Azagaia", weaponId: "azagaia", category: "equip", qty: 8, weightKg: 1 }
              ]
            },
            {
              id: "escudo_espada",
              label: "Guardião: Cota de Malha + Espada Longa + Escudo Padrão + Besta Leve (20 virotes)",
              items: [
                { name: "Cota de Malha", armorId: "cota_malha", category: "equip", qty: 1, weightKg: 27 },
                { name: "Espada Longa", weaponId: "espada_longa", category: "equip", qty: 1, weightKg: 2 },
                { name: "Escudo Padrão", shieldId: "escudo_padrao", category: "equip", qty: 1, weightKg: 3 },
                { name: "Besta Leve", weaponId: "besta_leve", category: "equip", qty: 1, weightKg: 2.5 },
                { name: "Virotes", ammoTypeId: "virote", category: "ammo", qty: 20, weightKg: 0.05 }
              ]
            },
            {
              id: "agil_arco",
              label: "Atirador Ágil: Couro Batido + Cimitarra + Espada Curta + Arco Longo (20 flechas) + 7 PO extra",
              bonusGoldPo: 7,
              items: [
                { name: "Couro Batido", armorId: "couro_batido", category: "equip", qty: 1, weightKg: 6 },
                { name: "Cimitarra", weaponId: "cimitarra", category: "equip", qty: 1, weightKg: 1 },
                { name: "Espada Curta", weaponId: "espada_curta", category: "equip", qty: 1, weightKg: 1 },
                { name: "Arco Longo", weaponId: "arco_longo", category: "equip", qty: 1, weightKg: 1 },
                { name: "Flechas", ammoTypeId: "flecha", category: "ammo", qty: 20, weightKg: 0.05 }
              ]
            }
          ]
        }
      ]
    },
    panelType: "guerreiro_tactics",
    panelConfig: {
      id: "guerreiro_tactics",
      title: "Táticas Marciais, Manobras & Superioridade",
      icon: "⚔️",
      resources: ["res_folego", "res_surto", "res_indomavel", "res_sup_dice", "res_psi_dice"],
      subMechanics: ["fighting_style", "maneuvers", "psi_dice", "weapon_bond"]
    },
    subclasses: [
      "Mestre de Batalha",
      "Campeão",
      "Cavaleiro Arcano",
      "Guerreiro Psi"
    ],
    subclassDetails: {
      "Mestre de Batalha": [
        { lvl: 3,  name: "Superioridade em Combate (4d8 • 3 Manobras)", desc: "Executa Manobras táticas recuperadas em Descanso Curto." },
        { lvl: 7,  name: "Conhece o Inimigo & +2 Manobras (5d8)", desc: "Ação Bônus revela resistências, imunidades e vulnerabilidades do inimigo." },
        { lvl: 10, name: "Superioridade Aprimorada (d10 • 7 Manobras)", desc: "Dados sobem para d10." },
        { lvl: 15, name: "Implacável (6d10 • 9 Manobras)", desc: "1×/turno usa 1 Manobra com 1d8 grátis sem gastar Dado de Superioridade!" },
        { lvl: 18, name: "Superioridade Suprema (d12)", desc: "Todos os Dados de Superioridade viram d12." }
      ],
      "Campeão": [
        { lvl: 3,  name: "Crítico Aprimorado (19–20) & Atleta", desc: "Crítico em 19–20; Vantagem em Iniciativa e Atletismo; move ½ desl. em Crítico." },
        { lvl: 7,  name: "Estilo de Luta Adicional", desc: "Recebe um 2º Talento de Estilo de Luta." },
        { lvl: 10, name: "Guerreiro Heroico", desc: "No início do seu turno em combate, ganha Inspiração Heroica se não tiver!" },
        { lvl: 15, name: "Crítico Superior (18–20)", desc: "Margem de Crítico amplia para 18–20." },
        { lvl: 18, name: "Sobrevivente", desc: "Regenera 5 + CON PV todo turno quando Ensanguentado (≤50% PV) e Vantagem em TR Morte." }
      ],
      "Cavaleiro Arcano": [
        { lvl: 3,  name: "Conjuração (1/3 Mago) & Vínculo de Arma", desc: "Invoca arma vinculada com Bônus e não pode ser desarmado." },
        { lvl: 7,  name: "Magia de Guerra", desc: "Substitui 1 dos seus ataques da ação Atacar por 1 Truque de Mago!" },
        { lvl: 10, name: "Golpe Místico", desc: "Inimigo atingido tem Desvantagem no próximo TR contra sua magia." },
        { lvl: 15, name: "Carga Arcana", desc: "Teleporta até 9 m ao usar Surto de Ação." },
        { lvl: 18, name: "Magia de Guerra Aprimorada", desc: "Substitui 2 ataques por 1 magia de 1º ou 2º círculo de Mago!" }
      ],
      "Guerreiro Psi": [
        { lvl: 3,  name: "Poder Psiônico (d6)", desc: "Campo Protetor (reduz dano), Golpe Psiônico (+1d6+INT Energia) e Movimento Telecinético." },
        { lvl: 7,  name: "Adepto Telecinético (d8)", desc: "Salto Psiônico (Voo 2×desl.) e Empurrão Telecinético (derruba/empurra 3 m)." },
        { lvl: 10, name: "Mente Protegida (d10)", desc: "Resistência a Psíquico e encerra Enfeitiçado/Amedrontado no início do turno." },
        { lvl: 15, name: "Baluarte da Força", desc: "Meia Cobertura (+2 CA/TR DES) para até INT aliados por 1 min." },
        { lvl: 18, name: "Mestre Telecinético (d12)", desc: "Conjura Telecinésia com 1 ataque Bônus por turno." }
      ]
    },
    progression: [
      { lvl: 1,  name: "Estilo de Luta, Retomar Fôlego & Maestria (3)", desc: "Retomar Fôlego (2 usos, Bônus 1d10+nível); 3 Maestrias em Armas.", choiceCategory: "mandatory_irreversible" },
      { lvl: 2,  name: "Surto de Ação & Mente Tática", desc: "1 Ação extra (1×/Curto); gasta Retomar Fôlego para +1d10 em teste falho." },
      { lvl: 3,  name: "Subclasse de Guerreiro", desc: "Escolhe seu Arquétipo Marcial.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Ataque Extra (2) & Mudança Tática", desc: "2 ataques por ação; ao usar Retomar Fôlego, move ½ desl. sem AdO." },
      { lvl: 6,  name: "Incremento / Talento Extra de Guerreiro", desc: "Marco extra exclusivo de Guerreiro (Obrigatório)!", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 7,  name: "Característica de Subclasse (Nv. 7)", desc: "Novo poder do seu Arquétipo.", isSubclassMilestone: true },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Indomável (1) & Mestre Tático", desc: "Rerrola TR falho com +nível de Guerreiro; troca Maestria p/ Empurrar, Drenar ou Lentidão." },
      { lvl: 10, name: "Característica de Subclasse (Nv. 10)", desc: "Poder avançado do Arquétipo; 4 Retomar Fôlego.", isSubclassMilestone: true },
      { lvl: 11, name: "Dois Ataques Extras (3 Ataques!)", desc: "3 ataques por ação Atacar." },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 13, name: "Indomável (2) & Ataques Estudados", desc: "Se errar um ataque, ganha Vantagem no próximo ataque contra o mesmo alvo!" },
      { lvl: 14, name: "Incremento / Talento Extra de Guerreiro", desc: "2º marco extra exclusivo de Guerreiro (Obrigatório)!", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 15, name: "Característica de Subclasse (Nv. 15)", desc: "Poder superior do Arquétipo.", isSubclassMilestone: true },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 Atributos/Talento; 6 Maestrias em Armas.", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 17, name: "Surto de Ação (2) & Indomável (3)", desc: "2 usos de Surto de Ação por Descanso Curto (1/turno)." },
      { lvl: 18, name: "Característica de Subclasse (Nv. 18)", desc: "Ápice do seu Arquétipo Marcial.", isSubclassMilestone: true },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Três Ataques Extras (4 Ataques!)", desc: "Realiza 4 ataques completos em cada ação Atacar!" }
    ],

    buildResources(lvl, mods, bp, subclass) {
      const pools = [
        { id: "res_folego", name: "Retomar Fôlego", max: lvl >= 10 ? 4 : lvl >= 4 ? 3 : 2, rest: "long_plus1_short" }
      ];
      if (lvl >= 2) pools.push({ id: "res_surto", name: "Surto de Ação", max: lvl >= 17 ? 2 : 1, rest: "short" });
      if (lvl >= 9) pools.push({ id: "res_indomavel", name: "Indomável", max: lvl >= 17 ? 3 : lvl >= 13 ? 2 : 1, rest: "long" });
      if (subclass === "Mestre de Batalha" && lvl >= 3) {
        pools.push({ id: "res_sup_dice", name: "Dados de Superioridade", max: lvl >= 15 ? 6 : lvl >= 7 ? 5 : 4, rest: "short" });
      }
      if (subclass === "Guerreiro Psi" && lvl >= 3) {
        pools.push({ id: "res_psi_dice", name: "Dados de Energia Psiônica", max: bp * 2, rest: "long_plus1_short" });
      }
      return pools;
    },

    onShortRest(profile) {
      const res = profile.character && profile.character.classResources;
      if (!res) return;
      if (res.res_folego && res.res_folego.spent > 0) res.res_folego.spent = Math.max(0, res.res_folego.spent - 1);
      if (res.res_psi_dice && res.res_psi_dice.spent > 0) res.res_psi_dice.spent = Math.max(0, res.res_psi_dice.spent - 1);
    }
  });
})(window);
