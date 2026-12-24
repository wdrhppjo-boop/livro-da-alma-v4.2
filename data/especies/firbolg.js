/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.3: ESPÉCIE — FIRBOLG (5e → 5.5e)
   Arquivo: data/especies/firbolg.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de firbolg.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "firbolg",
    name: "Firbolg",
    enName: "Firbolg",
    source: "Multiverso (5.5e)",
    icon: "🌲",
    creatureType: "Humanoide",
    lifespan: "até 500 anos",
    flavor: "Primos distantes dos gigantes ligados às florestas primordiais do multiverso, mestres da magia obscurecedora e da comunhão com fauna e flora.",
    summary: "Passo Oculto (Invisível BP/Longo), Detectar Magia, Disfarçar-se, Fala da Fera e da Folha e Porte Poderoso.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 2,
    powerfulBuild: true,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    mechanics: {
      powerfulBuild: true,
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Fala da Fera e da Folha",
        desc: "Você pode comunicar ideias de maneira limitada com feras, plantas e vegetação (elas compreendem suas palavras, embora você não as entenda de volta) e tem Vantagem em todos os testes de Carisma para influenciá-las."
      },
      {
        name: "Magia dos Firbolg",
        desc: "Você pode conjurar Detectar Magia e Disfarçar-se (podendo parecer até 1 metro mais baixo ou mais alto) 1× cada por Descanso Longo, ou usando quaisquer espaços de magia que tiver (atributo INT, SAB ou CAR)."
      },
      {
        name: "Passo Oculto",
        desc: "Como uma Ação Bônus, você fica magicamente Invisível até o começo do seu próximo turno, ou até atacar, causar dano ou forçar alguém a fazer uma salvaguarda. Usos iguais ao seu Bônus de Proficiência por Descanso Longo."
      },
      {
        name: "Porte Poderoso",
        desc: "Você é considerado como uma categoria de tamanho acima ao determinar sua capacidade de carga e o peso que pode empurrar, arrastar ou levantar."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 1, name: "Detectar Magia", freePerLong: 1 },
      { minLevel: 1, circle: 1, name: "Disfarçar-se", freePerLong: 1 }
    ],
    resources: [
      {
        id: "firbolg_passo_oculto",
        name: "Passo Oculto",
        max: "BP",
        rest: "long",
        desc: "Ação Bônus: fica Invisível até o início do próximo turno (ou até atacar/causar dano/forçar TR)."
      }
    ]
  });
})(window);
