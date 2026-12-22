/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 15: ESPÉCIE — DRACONATO (PHB 2024)
   Arquivo: data/especies/draconato.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de draconato.js.");
    return;
  }

  function makeDragonAncestry(id, name, dmgType) {
    return {
      id,
      name: `${name} (${dmgType})`,
      damageType: dmgType,
      resistances: [dmgType],
      desc: `Ancestralidade Dracônica de ${name}: Resistência a dano de ${dmgType} e Arma de Sopro elemental de ${dmgType}.`
    };
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "draconato",
    name: "Draconato",
    enName: "Dragonborn",
    source: "PHB 2024",
    icon: "🐉",
    flavor: "Herdeiros do sangue dos dragões — sopram energia elemental em combate e despertam asas espectrais no 5º nível.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    subraceLabel: "Ancestralidade Dracônica",
    subraces: [
      makeDragonAncestry("azul",     "Azul",     "Elétrico"),
      makeDragonAncestry("branco",   "Branco",   "Frio"),
      makeDragonAncestry("bronze",   "Bronze",   "Elétrico"),
      makeDragonAncestry("cobre",    "Cobre",    "Ácido"),
      makeDragonAncestry("latao",    "Latão",    "Fogo"),
      makeDragonAncestry("negro",    "Negro",    "Ácido"),
      makeDragonAncestry("ouro",     "Ouro",     "Fogo"),
      makeDragonAncestry("prata",    "Prata",    "Frio"),
      makeDragonAncestry("verde",    "Verde",    "Veneno"),
      makeDragonAncestry("vermelho", "Vermelho", "Fogo")
    ],
    traits: [
      {
        name: "Resistência de Dano",
        desc: "Você tem Resistência ao tipo de dano associado à sua Ancestralidade Dracônica."
      },
      {
        name: "Arma de Sopro",
        desc: "Substitui 1 ataque da ação Atacar por um Cone de 4,5 m ou Linha de 9 m (TR DES CD 8 + CON + BP; 1d10 no Nv.1, 2d10 no Nv.5, 3d10 no Nv.11, 4d10 no Nv.17; metade em sucesso). Usos: BP por Descanso Longo."
      },
      {
        name: "Voo Dracônico (Nv. 5)",
        minLevel: 5,
        desc: "Ação Bônus (1×/Descanso Longo, 10 min): manifesta asas espectrais concedendo Deslocamento de Voo igual ao seu deslocamento de caminhada."
      }
    ],
    levelMilestones: [
      {
        id: "sp_draconato_voo_5",
        lvl: 5,
        kind: "info",
        title: "Voo Dracônico Desbloqueado (Nv. 5)",
        desc: "Ação Bônus (1×/Descanso Longo, 10 min): ganha Deslocamento de Voo igual ao seu deslocamento e Arma de Sopro sobe para 2d10.",
        category: "optional_reversible"
      }
    ],
    resources: [
      {
        id: "res_sp_sopro_draconico",
        name: "Arma de Sopro Dracônica",
        max: "BP",
        rest: "long",
        minLevel: 1,
        desc: "Substitui 1 ataque por sopro elemental em cone 4,5 m ou linha 9 m."
      },
      {
        id: "res_sp_voo_draconico",
        name: "Voo Dracônico",
        max: 1,
        rest: "long",
        minLevel: 5,
        desc: "Ação Bônus: 10 min de Deslocamento de Voo igual ao de caminhada."
      }
    ]
  });
})(window);
