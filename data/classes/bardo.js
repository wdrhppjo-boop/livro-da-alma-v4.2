/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 32: CLASSE — BARDO (PHB 2024)
   Arquivo: data/classes/bardo.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Correção completa de acesso/seleção da classe Bardo (Fix B2.2)
     - Instrumentos Musicais físicos reais no kit inicial (`instrumentId` — B2.5)
     - Hook `computeACBonus` para Graça Deslumbrante (Colégio da Dança — B3.1)
     - Motor próprio de conjuração Conhecida + Segredos Mágicos no Nv. 10 (B5.1/B5.2)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de bardo.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "bardo",
    name: "Bardo",
    source: "PHB 2024",
    hitDie: 8,
    primaryAttrs: ["CAR", "DES"],
    saves: ["DES", "CAR"],
    multiclassPrereq: { allOf: ["CAR"], min: 13 },
    casterType: "full",
    spellAttr: "CAR",
    spellListId: "bardo",
    spellcastingProfile: {
      mode: "known",
      listId: "bardo",
      attr: "CAR",
      swapOn: "level_up",
      ritualCasting: true,
      cantripsByLevel:    [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
      spellsLimitByLevel: [4,5,6,7,9,10,11,12,14,15,16,16,17,18,19,21,22,22,22,22],
      magicalSecretsFromLevel: 10
    },
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Leves",
    weaponProf: "Simples",
    skillChoices: {
      count: 3,
      options: "any",
      label: "Perícias de Bardo (escolha 3 quaisquer)"
    },
    toolProfsFixed: [],
    toolProfsChoice: {
      count: 3,
      category: "Instrumento",
      label: "Proficiência em 3 Instrumentos Musicais"
    },
    startingEquipment: {
      wealthOptionPo: 90,
      goldWithEquip: 19,
      fixedItems: [
        { name: "Couro", armorId: "armadura_couro", category: "equip", qty: 1, weightKg: 5 },
        { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }
      ],
      choices: [
        {
          id: "bardo_inst",
          label: "Instrumento Musical Inicial (Físico no Inventário)",
          options: [
            { id: "alaude", label: "Alaúde (75 po)", items: [{ name: "Alaúde", instrumentId: "inst_alaude", category: "tool", subType: "instrument", qty: 1, weightKg: 1, valuePo: 75 }] },
            { id: "lira",   label: "Lira (75 po)",   items: [{ name: "Lira", instrumentId: "inst_lira", category: "tool", subType: "instrument", qty: 1, weightKg: 1, valuePo: 75 }] },
            { id: "flauta", label: "Flauta (75 po)", items: [{ name: "Flauta", instrumentId: "inst_flauta", category: "tool", subType: "instrument", qty: 1, weightKg: 0.5, valuePo: 75 }] },
            { id: "viola",  label: "Viola (75 po)",  items: [{ name: "Viola", instrumentId: "inst_viola", category: "tool", subType: "instrument", qty: 1, weightKg: 0.5, valuePo: 75 }] }
          ]
        },
        {
          id: "bardo_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "artista",   label: "Pacote de Artista",   items: [{ name: "Pacote de Artista", category: "quest", qty: 1, weightKg: 19 }] },
            { id: "diplomata", label: "Pacote de Diplomata", items: [{ name: "Pacote de Diplomata", category: "quest", qty: 1, weightKg: 18 }] }
          ]
        }
      ]
    },
    panelType: "bardo_insp",
    panelConfig: {
      id: "bardo_insp",
      title: "Inspiração Bárdica & Colégio",
      icon: "🎵",
      resources: ["res_insp_bard"],
      dieScaling: { 1: "1d6", 5: "1d8", 10: "1d10", 15: "1d12" },
      subMechanics: ["bardic_die", "college_powers"]
    },
    subclasses: [
      "Colégio da Dança",
      "Colégio do Glamour",
      "Colégio do Conhecimento",
      "Colégio da Bravura"
    ],
    subclassAlwaysPrepared: {
      "Colégio do Glamour": { 3: ["Enfeitiçar Pessoa", "Reflexos"] }
    },
    subclassDetails: {
      "Colégio da Dança": [
        { lvl: 3,  name: "Graça Deslumbrante", desc: "CA sem armadura = 10+DES+CAR; golpe desarmado usa DES e dado de Inspiração." },
        { lvl: 6,  name: "Movimento Inspirador & Passo Conjunto", desc: "Reação (gasta Inspiração) move metade do desl. com aliado; soma Inspiração na Iniciativa do grupo." },
        { lvl: 14, name: "Evasão Liderada", desc: "Você e aliados a 1,5 m ganham Evasão (0 dano em sucesso TR DES)." }
      ],
      "Colégio do Glamour": [
        { lvl: 3,  name: "Magia Feérica & Manto de Inspiração", desc: "Sempre prepara Enfeitiçar Pessoa/Reflexos; Bônus concede 2×dado PV Temp e movimento livre a aliados." },
        { lvl: 6,  name: "Manto de Majestade", desc: "1×/Longo (ou slot 3º+): conjura Comando como Ação Bônus por 1 min." },
        { lvl: 14, name: "Majestade Inquebrável", desc: "Ação Bônus (1×/Curto, 1 min): atacantes fazem TR CAR ou erram e perdem o golpe." }
      ],
      "Colégio do Conhecimento": [
        { lvl: 3,  name: "Perícias Extras & Palavras Cortantes", desc: "+3 perícias; Reação subtrai dado de Inspiração de ataque/teste/dano inimigo." },
        { lvl: 6,  name: "Descobertas Mágicas", desc: "Aprende 2 magias extras de Clérigo, Druida ou Mago." },
        { lvl: 14, name: "Perícia Inigualável", desc: "Ao falhar em teste de perícia ou ataque, soma dado de Inspiração (só gasta se passar!)." }
      ],
      "Colégio da Bravura": [
        { lvl: 3,  name: "Inspiração de Combate & Treino Marcial", desc: "Proficiência em Armaduras Médias, Escudos e Armas Marciais; aliado soma Inspiração no dano ou CA." },
        { lvl: 6,  name: "Ataque Extra (com Truque)", desc: "2 ataques por ação Atacar, podendo substituir 1 deles por 1 Truque!" },
        { lvl: 14, name: "Magia de Batalha", desc: "Após conjurar magia com Ação, faz 1 ataque com arma como Ação Bônus." }
      ]
    },
    progression: [
      { lvl: 1,  name: "Inspiração Bárdica (d6) & Conjuração", desc: "CAR usos (Ação Bônus); lista de Bardo (CAR)." },
      { lvl: 2,  name: "Especialização & Versatilidade", desc: "Especialização em 2 perícias; +½ BP em perícias sem proficiência.", choiceCategory: "mandatory_irreversible" },
      { lvl: 3,  name: "Subclasse de Bardo (Colégio)", desc: "Escolhe seu Colégio Bárdico.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Fonte de Inspiração (d8)", desc: "Dado vira d8; recupera em Descanso Curto ou gastando 1 espaço de magia." },
      { lvl: 6,  name: "Característica de Subclasse (Nv. 6)", desc: "Novo poder do seu Colégio.", isSubclassMilestone: true },
      { lvl: 7,  name: "Contra-Encanto", desc: "Reação: concede Vantagem a você/aliado a 9 m que falhou em TR contra Amedrontado/Enfeitiçado." },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Especialização (+2 Perícias)", desc: "Mais 2 perícias ganham Especialização (2× BP).", choiceCategory: "mandatory_irreversible" },
      { lvl: 10, name: "Segredos Mágicos (d10)", desc: "Dado vira d10; pode escolher magias das listas de Clérigo, Druida e Mago!" },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 14, name: "Característica de Subclasse (Nv. 14)", desc: "Ápice do seu Colégio Bárdico.", isSubclassMilestone: true },
      { lvl: 15, name: "Inspiração Superior (d12)", desc: "Dado vira d12; se rolar Iniciativa sem usos, ganha 2 usos imediatamente." },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 18, name: "Palavras Superiores", desc: "Sempre prepara Palavra de Poder Curar e Palavra de Poder Matar (afetam 2º alvo a 3 m!)." },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Palavras de Criação", desc: "Ápice bárdico — domínio absoluto da magia vocal e Palavras de Poder." }
    ],

    computeACBonus(profile, ctx) {
      if (ctx.subclass === "Colégio da Dança" && ctx.classLevel >= 3 && !ctx.wearingRealArmor && !ctx.hasShield) {
        const carMod = ctx.mods ? (Number(ctx.mods.CAR) || 0) : 0;
        if (carMod > 0) return { bonus: carMod, label: "Graça Deslumbrante (CAR)" };
      }
      return null;
    },

    buildResources(lvl, mods) {
      return [
        {
          id: "res_insp_bard",
          name: `Inspiração Bárdica (${lvl >= 15 ? "d12" : lvl >= 10 ? "d10" : lvl >= 5 ? "d8" : "d6"})`,
          max: Math.max(1, mods.CAR || 0),
          rest: lvl >= 5 ? "short" : "long"
        }
      ];
    },

    onShortRest(profile, entry) {
      const lvl = parseInt(entry && entry.level, 10) || 1;
      if (lvl >= 5 && profile.character && profile.character.classResources && profile.character.classResources.res_insp_bard) {
        profile.character.classResources.res_insp_bard.spent = 0;
      }
    }
  });
})(window);
