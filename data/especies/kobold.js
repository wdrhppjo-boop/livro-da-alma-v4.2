/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.5: ESPÉCIE — KOBOLD (5e → 5.5e)
   Arquivo: data/especies/kobold.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de kobold.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "kobold",
    name: "Kobold",
    enName: "Kobold",
    source: "Multiverso (5.5e)",
    icon: "🦎",
    creatureType: "Humanoide",
    lifespan: "~120 anos",
    flavor: "Pequenos seres reptilianos marcados por uma centelha dracônica ancestral, engenhosos em emboscadas e ferozmente leais ao seu bando.",
    summary: "Pequeno, Visão no Escuro 18 m, Grito Dracônico (Vantagem p/ aliados BP/Longo) e Legado Kobold (Astúcia, Desafio ou Feitiçaria).",
    size: "Pequeno",
    sizeOptions: ["Pequeno"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    subraceLabel: "Legado Kobold",
    mechanics: {
      castingAttrChoice: true
    },
    subraces: [
      {
        id: "astucia",
        name: "Astúcia",
        summary: "Ganha proficiência em 1 perícia técnica (Arcanismo, Investigação, Medicina, Prestidigitação ou Sobrevivência).",
        desc: "Você ganha proficiência em uma perícia à sua escolha entre Arcanismo, Investigação, Medicina, Prestidigitação ou Sobrevivência.",
        skillChoice: {
          count: 1,
          options: ["arcanismo", "investigacao", "medicina", "prestidigitacao", "sobrevivencia"],
          label: "Legado Kobold (Astúcia): escolha 1 Perícia"
        }
      },
      {
        id: "desafio",
        name: "Desafio",
        summary: "Vantagem em salvaguardas para evitar ou encerrar a condição Amedrontado.",
        desc: "Você tem Vantagem em salvaguardas para evitar ou encerrar a condição Amedrontado em si mesmo.",
        saveAdvantages: ["Amedrontado"]
      },
      {
        id: "feiticaria_draconica",
        name: "Feitiçaria Dracônica",
        summary: "Aprende 1 truque da lista de Feiticeiro (INT, SAB ou CAR) e desbloqueia o Grimório.",
        desc: "Você conhece 1 truque à sua escolha da lista de magias de Feiticeiro. Inteligência, Sabedoria ou Carisma é o atributo de conjuração para este truque (escolhido na criação).",
        innateSpells: [
          { minLevel: 1, circle: 0, name: "Truque de Feiticeiro (À Escolha)", freePerLong: 0 }
        ]
      }
    ],
    traits: [
      {
        name: "Grito Dracônico",
        desc: "Como uma Ação Bônus, você solta um brado intimidante contra inimigos a até 3 metros que possam ouvi-lo. Até o início do seu próximo turno, você e seus aliados têm Vantagem nas jogadas de ataque contra qualquer um desses inimigos (BP usos por Descanso Longo)."
      },
      {
        name: "Legado Kobold",
        desc: "A centelha dracônica manifesta-se como uma das três heranças: Astúcia, Desafio ou Feitiçaria Dracônica."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "kobold_grito_draconico",
        name: "Grito Dracônico",
        max: "BP",
        rest: "long",
        desc: "Ação Bônus: você e aliados ganham Vantagem nos ataques contra inimigos a até 3 m até seu próximo turno."
      }
    ]
  });
})(window);
