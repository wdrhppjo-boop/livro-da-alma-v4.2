/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 33: CLASSE — BRUXO (PHB 2024)
   Arquivo: data/classes/bruxo.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Motor de Magia de Pacto (recupera em Descanso Curto) + Arcana Mística (B5.2)
     - Magias Sempre Preparadas dos 4 Patronos da 5.5e
     - Recursos dinâmicos de Pacto e de Patrono (Astúcia Mágica, Passos da Fada,
       Luz Curativa, Sorte do Obscuro)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de bruxo.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "bruxo",
    name: "Bruxo",
    source: "PHB 2024",
    hitDie: 8,
    primaryAttrs: ["CAR", "CON"],
    saves: ["SAB", "CAR"],
    multiclassPrereq: { allOf: ["CAR"], min: 13 },
    casterType: "pact",
    spellAttr: "CAR",
    spellListId: "bruxo",
    spellcastingProfile: {
      mode: "pact",
      listId: "bruxo",
      attr: "CAR",
      swapOn: "level_up",
      pactRecovery: "short",
      ritualCasting: false,
      cantripsByLevel:    [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
      spellsLimitByLevel: [2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15],
      invocationsByLevel: [1,3,3,3,5,5,6,6,7,7,7,8,8,8,9,9,9,10,10,10]
    },
    hasInvocations: true,
    hasDomainSpells: true,
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Leves",
    weaponProf: "Simples",
    skillChoices: {
      count: 2,
      options: ["arcanismo", "enganacao", "historia", "intimidacao", "investigacao", "natureza", "religiao"],
      label: "Perícias de Bruxo (escolha 2)"
    },
    toolProfsFixed: [],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 100,
      goldWithEquip: 15,
      fixedItems: [
        { name: "Couro", armorId: "armadura_couro", category: "equip", qty: 1, weightKg: 5 },
        { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 },
        { name: "Orbe (Foco Arcano)", focusId: "foco_orbe", category: "equip", qty: 1, weightKg: 1.5 },
        { name: "Livro de Conhecimento Oculto", category: "quest", qty: 1, weightKg: 2.5 }
      ],
      choices: [
        {
          id: "bruxo_arma",
          label: "Arma Simples Inicial",
          options: [
            { id: "foice_curta", label: "Foice Curta", items: [{ name: "Foice Curta", weaponId: "foice_curta", category: "equip", qty: 1, weightKg: 1 }] },
            { id: "besta_leve",  label: "Besta Leve (20 virotes)", items: [{ name: "Besta Leve", weaponId: "besta_leve", category: "equip", qty: 1, weightKg: 2.5 }, { name: "Virotes", ammoTypeId: "virote", category: "ammo", qty: 20, weightKg: 0.05 }] },
            { id: "bordao",      label: "Bordão", items: [{ name: "Bordão", weaponId: "bordao", category: "equip", qty: 1, weightKg: 2 }] }
          ]
        },
        {
          id: "bruxo_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "estudioso", label: "Pacote de Erudito", items: [{ name: "Pacote de Erudito", category: "quest", qty: 1, weightKg: 11 }] },
            { id: "masmorra",  label: "Pacote de Masmorra", items: [{ name: "Pacote de Masmorra", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "bruxo_pact",
    panelConfig: {
      id: "bruxo_pact",
      title: "Magia de Pacto, Invocações Místicas & Arcana",
      icon: "👁️",
      resources: ["res_astucia_magica", "res_passos_fada", "res_luz_curativa", "res_sorte_obscuro"],
      subMechanics: ["pact_slots", "invocations", "mystic_arcanum"]
    },
    subclasses: [
      "Patrono Arquifada",
      "Patrono Celestial",
      "Patrono Corruptor",
      "Patrono Grande Antigo"
    ],
    subclassAlwaysPrepared: {
      "Patrono Arquifada":     { 3: ["Acalmar Emoções", "Fogo das Fadas", "Passo Nebuloso", "Força Fantasmagórica", "Sono"], 5: ["Piscar", "Ampliar Plantas"], 7: ["Dominar Besta", "Invisibilidade Maior"], 9: ["Dominar Pessoa", "Enganar"] },
      "Patrono Celestial":     { 3: ["Ajuda", "Curar Ferimentos", "Raio Guiador", "Restauração Menor", "Luz", "Chama Sagrada"], 5: ["Luz do Dia", "Revivificar"], 7: ["Guardião da Fé", "Muralha de Fogo"], 9: ["Restauração Maior", "Invocar Celestial"] },
      "Patrono Corruptor":     { 3: ["Mãos Flamejantes", "Comando", "Raio Ardente", "Sugestão"], 5: ["Bola de Fogo", "Nuvem Fétida"], 7: ["Escudo de Fogo", "Muralha de Fogo"], 9: ["Ânsia", "Praga de Insetos"] },
      "Patrono Grande Antigo": { 3: ["Detectar Pensamentos", "Sussurros Dissonantes", "Força Fantasmagórica", "Risada Histérica de Tasha"], 5: ["Clarividência", "Fome de Hadar"], 7: ["Confusão", "Invocar Aberração"], 9: ["Modificar Memória", "Telecinésia"] }
    },
    subclassDetails: {
      "Patrono Arquifada": [
        { lvl: 3,  name: "Passos da Fada", desc: "Passo Nebuloso grátis CAR vezes/Longo com efeito extra (PV Temp ou Provocar)." },
        { lvl: 6,  name: "Fuga Nebulosa", desc: "Reação ao sofrer dano: usa Passo Nebuloso e fica Invisível." },
        { lvl: 10, name: "Defesas Sedutoras", desc: "Imune a Enfeitiçado; Reação reduz dano e devolve Psíquico." },
        { lvl: 14, name: "Magia Encantadora", desc: "Ao conjurar Encantamento/Ilusão, ganha Passo Nebuloso grátis no mesmo turno." }
      ],
      "Patrono Celestial": [
        { lvl: 3,  name: "Luz Curativa", desc: "Reserva de (1 + nível) d6 de cura à distância (18 m) como Ação Bônus." },
        { lvl: 6,  name: "Alma Radiante", desc: "Resistência a Radiante; soma CAR em 1 rolagem de dano de Fogo ou Radiante/turno." },
        { lvl: 10, name: "Resiliência Celestial", desc: "Após Descanso Curto/Longo, você e até 5 aliados ganham PV Temporários." },
        { lvl: 14, name: "Vingança Ardente", desc: "Ao fazer Teste contra a Morte, levanta com ½ PV máximos causando 2d8+CAR Radiante em 9 m." }
      ],
      "Patrono Corruptor": [
        { lvl: 3,  name: "Bênção do Obscuro", desc: "Quando inimigo a 3 m cair a 0 PV, ganha CAR + nível de Bruxo em PV Temporários." },
        { lvl: 6,  name: "Sorte do Obscuro", desc: "CAR usos/Longo: soma +1d10 em teste de habilidade ou TR." },
        { lvl: 10, name: "Resiliência Demoníaca", desc: "Escolhe 1 Resistência a dano (exceto Energia) após cada Descanso Curto ou Longo." },
        { lvl: 14, name: "Arremessar no Inferno", desc: "1×/Longo (ou slot de Pacto): alvo atingido faz TR CAR ou some por 1 turno e sofre 8d10 Psíquico." }
      ],
      "Patrono Grande Antigo": [
        { lvl: 3,  name: "Mente Desperta & Magias Psíquicas", desc: "Telepatia 9 m; magias de Adivinhação/Encantamento sem V/S e podem mudar dano p/ Psíquico." },
        { lvl: 6,  name: "Visão Clarividente & Feitiço Místico", desc: "Impõe Desvantagem em TR do alvo amaldiçoado por Bruxaria." },
        { lvl: 10, name: "Maldição Eldritch & Escudo Mental", desc: "Resistência a Psíquico e devolve dano psíquico; imunidade a leitura mental." },
        { lvl: 14, name: "Criar Escravo", desc: "Ao conjurar Invocar Aberração, fortalece a criatura e concede PV Temporários." }
      ]
    },
    progression: [
      { lvl: 1,  name: "Invocações Místicas (1) & Magia de Pacto", desc: "1 Invocação (incl. Pacto da Lâmina/Tomo/Corrente); espaços recuperam no Descanso Curto." },
      { lvl: 2,  name: "Astúcia Mágica & +2 Invocações (3)", desc: "1×/Longo (1 min): recupera metade dos espaços de Pacto." },
      { lvl: 3,  name: "Subclasse de Bruxo (Patrono)", desc: "Escolhe seu Patrono e recebe Magias do Patrono sempre preparadas.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Invocações Místicas (5) • Pacto 3º Círculo", desc: "Desbloqueia Lâmina Sedenta, Destruição Mística e 2 espaços de 3º." },
      { lvl: 6,  name: "Característica de Subclasse (Nv. 6)", desc: "Novo poder do seu Patrono.", isSubclassMilestone: true },
      { lvl: 7,  name: "Invocações Místicas (6) • Pacto 4º Círculo", desc: "Espaços de Pacto sobem para 4º círculo." },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Contatar Patrono & Invocações (7)", desc: "Sempre prepara Contato Extraplanar (1×/Longo sem falha); Pacto sobe p/ 5º círculo." },
      { lvl: 10, name: "Característica de Subclasse (Nv. 10)", desc: "Defesa/poder maior do seu Patrono.", isSubclassMilestone: true },
      { lvl: 11, name: "Arcana Mística (6º Círculo) & 3º Slot de Pacto", desc: "Conjura 1 magia de 6º círculo 1×/Longo sem espaço." },
      { lvl: 12, name: "Incremento / Talento & Invocações (8)", desc: "+2 Atributos/Talento; libera Lâmina Devoradora.", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 13, name: "Arcana Mística (7º Círculo)", desc: "Conjura 1 magia de 7º círculo 1×/Longo." },
      { lvl: 14, name: "Característica de Subclasse (Nv. 14)", desc: "Ápice do seu Patrono.", isSubclassMilestone: true },
      { lvl: 15, name: "Arcana Mística (8º Círculo) & Invocações (9)", desc: "Conjura 1 magia de 8º círculo 1×/Longo." },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 17, name: "Arcana Mística (9º Círculo) & 4º Slot de Pacto", desc: "4 espaços de 5º círculo + 1 magia de 9º círculo 1×/Longo!" },
      { lvl: 18, name: "Invocações Místicas (10)", desc: "Atinge o máximo de 10 Invocações Místicas." },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Mestre Místico", desc: "Astúcia Mágica agora restaura TODOS os 4 espaços de Pacto gastos!" }
    ],

    buildResources(lvl, mods, bp, subclass) {
      const pools = [];
      if (lvl >= 2) {
        pools.push({ id: "res_astucia_magica", name: "Astúcia Mágica", max: 1, rest: "long" });
      }
      if (subclass === "Patrono Arquifada" && lvl >= 3) {
        pools.push({ id: "res_passos_fada", name: "Passos da Fada (Passo Nebuloso)", max: Math.max(1, mods.CAR || 0), rest: "long" });
      }
      if (subclass === "Patrono Celestial" && lvl >= 3) {
        pools.push({ id: "res_luz_curativa", name: "Luz Curativa (d6)", max: 1 + lvl, rest: "long" });
      }
      if (subclass === "Patrono Corruptor" && lvl >= 6) {
        pools.push({ id: "res_sorte_obscuro", name: "Sorte do Obscuro (+1d10)", max: Math.max(1, mods.CAR || 0), rest: "long" });
      }
      return pools;
    }
  });
})(window);
