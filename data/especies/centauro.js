/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.2: ESPÉCIE — CENTAURO (5e → 5.5e)
   Arquivo: data/especies/centauro.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de centauro.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "centauro",
    name: "Centauro",
    enName: "Centaur",
    source: "Multiverso (5.5e)",
    icon: "🐎",
    creatureType: "Feérico",
    lifespan: "~100 anos",
    flavor: "Seres feéricos de Faéria com torso élfico e corpo equino, em sintonia mística com o mundo natural e temidos por suas investidas.",
    summary: "Feérico, Deslocamento 12 m, Carga + Cascos 1d6, Porte Equino e 1 perícia natural.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 12,
    darkvision: 0,
    carryMultiplier: 2,
    powerfulBuild: true,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    skillChoice: {
      count: 1,
      options: ["adestrar_animais", "medicina", "natureza", "sobrevivencia"],
      label: "Afinidade com a Natureza (Centauro): escolha 1 Perícia"
    },
    mechanics: {
      powerfulBuild: true,
      unarmedAttack: { name: "Cascos", die: "1d6", damageType: "Concussão" }
    },
    traits: [
      {
        name: "Afinidade com a Natureza",
        desc: "Você ganha proficiência em 1 perícia à escolha entre Lidar com Animais, Medicina, Natureza ou Sobrevivência."
      },
      {
        name: "Carga",
        desc: "Se você se mover ao menos 9 metros em linha reta na direção de um alvo e atingi-lo com um ataque corpo a corpo com arma no mesmo turno, pode usar uma Ação Bônus para realizar um ataque extra com seus Cascos."
      },
      {
        name: "Cascos",
        desc: "Seus cascos realizam golpes desarmados causando 1d6 + seu modificador de Força de dano Contundente."
      },
      {
        name: "Porte Equino",
        desc: "Conta como uma categoria de tamanho acima para carga, empurrar, arrastar e levantar. Qualquer escalada que exija mãos e pés custa 1,2 m adicional para cada 0,3 m escalado."
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
