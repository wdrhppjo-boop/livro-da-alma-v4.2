/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 42: CLASSE — PATRULHEIRO (PHB 2024)
   Arquivo: data/classes/patrulheiro.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Hook `computeSpeedBonus` (+3 m Errante no Nv. 6+ sem Pesada — B3.2)
     - Escolhas estruturais do Caçador (Presa do Caçador Nv. 3 e Táticas Nv. 7 — B4.3)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de patrulheiro.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "patrulheiro",
    name: "Patrulheiro",
    source: "PHB 2024",
    hitDie: 10,
    primaryAttrs: ["DES", "SAB", "CON"],
    saves: ["FOR", "DES"],
    multiclassPrereq: { allOf: ["DES", "SAB"], min: 13 },
    casterType: "half",
    spellAttr: "SAB",
    spellListId: "patrulheiro",
    spellcastingProfile: {
      mode: "prepared",
      listId: "patrulheiro",
      attr: "SAB",
      swapOn: "long_rest",
      ritualCasting: false,
      cantripsByLevel:    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      spellsLimitByLevel: [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],
      alwaysPreparedByLevel: { 1: ["Marca do Caçador"] }
    },
    weaponMasteriesAt: () => 2,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Leves, Médias, Escudos",
    weaponProf: "Simples, Marciais",
    skillChoices: {
      count: 3,
      options: ["adestrar_animais", "atletismo", "furtividade", "intuicao", "investigacao", "natureza", "percepcao", "sobrevivencia"],
      label: "Perícias de Patrulheiro (escolha 3)"
    },
    toolProfsFixed: [],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 150,
      goldWithEquip: 7,
      fixedItems: [
        { name: "Arco Longo", weaponId: "arco_longo", category: "equip", qty: 1, weightKg: 1 },
        { name: "Flechas", ammoTypeId: "flecha", category: "ammo", qty: 20, weightKg: 0.05 },
        { name: "Ramo de Visco (Druídico)", focusId: "foco_ramo_visco", category: "equip", qty: 1, weightKg: 0 },
        { name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }
      ],
      choices: [
        {
          id: "patr_armadura",
          label: "Armadura Inicial",
          options: [
            { id: "couro_batido", label: "Couro Batido (Leve)", items: [{ name: "Couro Batido", armorId: "couro_batido", category: "equip", qty: 1, weightKg: 6 }] },
            { id: "brunea",       label: "Brunea (Média)",       items: [{ name: "Brunea", armorId: "brunea", category: "equip", qty: 1, weightKg: 22 }] }
          ]
        },
        {
          id: "patr_arma",
          label: "Armas Corpo a Corpo",
          options: [
            { id: "cimitarra_curta",  label: "Cimitarra + Espada Curta", items: [{ name: "Cimitarra", weaponId: "cimitarra", category: "equip", qty: 1, weightKg: 1 }, { name: "Espada Curta", weaponId: "espada_curta", category: "equip", qty: 1, weightKg: 1 }] },
            { id: "2_espadas_curtas", label: "2 Espadas Curtas",         items: [{ name: "Espada Curta", weaponId: "espada_curta", category: "equip", qty: 2, weightKg: 1 }] }
          ]
        }
      ]
    },
    panelType: "patrulheiro_mark",
    panelConfig: {
      id: "patrulheiro_mark",
      title: "Marca do Caçador, Incansável & Arquétipo",
      icon: "🏹",
      resources: ["res_marca", "res_incansavel", "res_veu_nat"],
      toggles: ["marca_cacador_ativa"],
      subMechanics: ["hunters_mark", "ranger_archetype"]
    },
    subclasses: [
      "Senhor das Feras",
      "Andarilho Feérico",
      "Perseguidor Sombrio",
      "Caçador"
    ],
    subclassChoices: {
      "Caçador": [
        {
          lvl: 3,
          choiceKey: "patrulheiro_cacador_presa",
          title: "Presa do Caçador (Nv. 3)",
          desc: "Escolha a técnica ofensiva ativa (trocável após Descanso Curto ou Longo na 5.5e).",
          choiceCategory: "mandatory_reversible",
          options: [
            { id: "colosso", name: "Matador de Colossos", summary: "1×/turno causa +1d8 de dano extra em criatura abaixo dos PV Máximos." },
            { id: "horda",   name: "Destruidor de Hordas", summary: "1×/turno faz 1 ataque extra contra outro inimigo adjacente ao alvo original." }
          ]
        },
        {
          lvl: 7,
          choiceKey: "patrulheiro_cacador_tatica",
          title: "Táticas Defensivas (Nv. 7)",
          desc: "Escolha a postura defensiva ativa (trocável após Descanso Curto ou Longo).",
          choiceCategory: "mandatory_reversible",
          options: [
            { id: "escapar",     name: "Escapar da Horda",   summary: "Ataques de Oportunidade contra você têm Desvantagem." },
            { id: "multiataque", name: "Defesa Multiataque", summary: "Após sofrer 1 acerto de uma criatura, ganha +4 na CA contra os demais ataques dela no turno." }
          ]
        }
      ]
    },
    subclassDetails: {
      "Senhor das Feras": [
        { lvl: 3,  name: "Companheiro Primal (Terra/Mar/Céu)", desc: "Besta aliada que age no seu turno (Ação Bônus ou substitui 1 ataque seu)." },
        { lvl: 7,  name: "Treinamento Excepcional", desc: "Besta usa Disparada/Desengajar/Esquivar/Ajudar Bônus e causa dano de Energia." },
        { lvl: 11, name: "Fúria Bestial", desc: "Besta realiza 2 ataques por comando e soma dano da Marca do Caçador!" },
        { lvl: 15, name: "Compartilhar Magias", desc: "Magias lançadas em você também afetam sua Besta a até 9 m." }
      ],
      "Andarilho Feérico": [
        { lvl: 3,  name: "Golpes Terríveis & Glamour Sobrenatural", desc: "+1d4 (+1d6 Nv.11) Psíquico 1×/turno por alvo; soma SAB em testes de Carisma!" },
        { lvl: 7,  name: "Reviravolta Sedutora", desc: "Vantagem vs Medo/Encanto; Reação redireciona medo/encanto p/ outro alvo." },
        { lvl: 11, name: "Reforços Feéricos", desc: "Conjura Invocar Feérico 1×/Longo grátis (pode lançar sem Concentração por 1 min)." },
        { lvl: 15, name: "Andarilho das Brumas", desc: "Passo Nebuloso grátis SAB/Longo levando 1 aliado adjacente!" }
      ],
      "Perseguidor Sombrio": [
        { lvl: 3,  name: "Emboscador Sombrio & Visão Umbral", desc: "+SAB na Iniciativa; +2d6 Psíquico (SAB/Longo); Invisível para Visão no Escuro!" },
        { lvl: 7,  name: "Mente de Ferro", desc: "Proficiência em TR de Sabedoria (ou INT/CAR)." },
        { lvl: 11, name: "Fúria do Perseguidor", desc: "Dano sobe p/ 2d8 e pode atacar 2º alvo adjacente ou Amedrontar em área." },
        { lvl: 15, name: "Esquiva Sombria", desc: "Reação impõe Desvantagem a ataque contra você e teleporta 9 m!" }
      ],
      "Caçador": [
        { lvl: 3,  name: "Conhecimento do Caçador & Presa do Caçador", desc: "Marca do Caçador revela imunidades/resistências/vulnerabilidades; Colosso (+1d8) ou Horda (+1 ataque)." },
        { lvl: 7,  name: "Táticas Defensivas", desc: "Escapar da Horda (AdO têm Desv.) ou Defesa Multiataque (+4 CA após 1º acerto)." },
        { lvl: 11, name: "Presa Superior", desc: "Dano da Marca do Caçador salta para 2º inimigo a até 9 m!" },
        { lvl: 15, name: "Defesa Superior do Caçador", desc: "Reação reduz dano sofrido à metade e dá Resistência até fim do turno." }
      ]
    },
    progression: [
      { lvl: 1,  name: "Conjuração, Inimigo Favorito & Maestria (2)", desc: "Marca do Caçador sempre preparada com 2→6 usos gratuitos/Longo." },
      { lvl: 2,  name: "Explorador Hábil & Estilo de Luta", desc: "Especialização em 1 perícia + 2 idiomas adicionais.", choiceCategory: "mandatory_irreversible" },
      { lvl: 3,  name: "Subclasse de Patrulheiro", desc: "Escolhe seu arquétipo.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Ataque Extra", desc: "2 ataques por ação Atacar." },
      { lvl: 6,  name: "Errante", desc: "+3 m de deslocamento + deslocamento de Escalada e Natação igual ao de caminhada." },
      { lvl: 7,  name: "Característica de Subclasse (Nv. 7)", desc: "Novo poder do seu arquétipo.", isSubclassMilestone: true },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Especialização (+2 Perícias)", desc: "Mais 2 perícias ganham Especialização.", choiceCategory: "mandatory_irreversible" },
      { lvl: 10, name: "Incansável", desc: "Ação Bônus (SAB/Longo): 1d8+SAB PV Temp; Descanso Curto remove 1 nível de Exaustão!" },
      { lvl: 11, name: "Característica de Subclasse (Nv. 11)", desc: "Poder avançado do arquétipo.", isSubclassMilestone: true },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 13, name: "Caçador Implacável", desc: "Dano nunca quebra sua Concentração na Marca do Caçador!" },
      { lvl: 14, name: "Véu da Natureza", desc: "Ação Bônus (SAB/Longo): fica Invisível até o fim do seu próximo turno." },
      { lvl: 15, name: "Característica de Subclasse (Nv. 15)", desc: "Ápice do seu arquétipo.", isSubclassMilestone: true },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 17, name: "Caçador Preciso", desc: "Vantagem em TODAS as jogadas de ataque contra o alvo da sua Marca do Caçador!" },
      { lvl: 18, name: "Sentidos Ferais", desc: "Percepção às Cegas permanente de 9 metros." },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Matador de Inimigos", desc: "Dado de dano da Marca do Caçador sobe de 1d6 para 1d10!" }
    ],

    computeSpeedBonus(profile, ctx) {
      if (ctx.classLevel >= 6 && ctx.armorCategory !== "Pesada") {
        return { bonus: 3, label: "Errante (Patrulheiro)" };
      }
      return null;
    },

    buildResources(lvl, mods) {
      const pools = [
        { id: "res_marca", name: "Marca do Caçador (Grátis)", max: lvl >= 17 ? 6 : lvl >= 13 ? 5 : lvl >= 9 ? 4 : lvl >= 5 ? 3 : 2, rest: "long" }
      ];
      if (lvl >= 10) pools.push({ id: "res_incansavel", name: "Incansável (PV Temp)", max: Math.max(1, mods.SAB || 0), rest: "long" });
      if (lvl >= 14) pools.push({ id: "res_veu_nat", name: "Véu da Natureza", max: Math.max(1, mods.SAB || 0), rest: "long" });
      return pools;
    }
  });
})(window);
