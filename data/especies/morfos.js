/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.5: ESPÉCIE — MORFOS (5e → 5.5e)
   Arquivo: data/especies/morfos.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de morfos.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "morfos",
    name: "Morfos",
    enName: "Shifter",
    source: "Multiverso (5.5e)",
    icon: "🐺",
    creatureType: "Humanoide",
    lifespan: "~100 anos",
    flavor: "Humanoides de linhagem licantropa capazes de despertar temporariamente seus traços ferais em combate para ampliar resistência, garras, velocidade ou instintos.",
    summary: "Visão no Escuro 18 m, Instinto Bestial (1 perícia), Morfismo (2×BP PV Temp, BP/Longo) com 4 Linhagens Ferais.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    subraceLabel: "Linhagem de Morfismo",
    skillChoice: {
      count: 1,
      options: ["acrobacia", "atletismo", "intimidacao", "sobrevivencia"],
      label: "Instinto Bestial (Morfos): escolha 1 Perícia"
    },
    subraces: [
      {
        id: "pele_de_fera",
        name: "Pele de Fera",
        summary: "Ao morfar, ganha +1d6 PV Temporários adicionais e +1 na CA enquanto morfado.",
        desc: "Quando você realiza o Morfismo, ganha 1d6 Pontos de Vida Temporários adicionais. Enquanto estiver morfado, você recebe +1 na sua Classe de Armadura."
      },
      {
        id: "dente_longo",
        name: "Dente Longo",
        summary: "Ao morfar e como Ação Bônus nos turnos seguintes, realiza ataque de Presas (1d6 + FOR Perfurante).",
        desc: "Quando realiza o Morfismo e como Ação Bônus em seus turnos subsequentes enquanto morfado, você pode realizar um golpe desarmado com suas presas alongadas causando 1d6 + seu modificador de Força de dano Perfurante.",
        mechanics: {
          unarmedAttack: { name: "Presas (Morfado)", die: "1d6", damageType: "Perfurante" }
        }
      },
      {
        id: "passo_agil",
        name: "Passo Ágil",
        summary: "+3 m de deslocamento enquanto morfado e Reação para recuar 3 m sem provocar AdO.",
        desc: "Enquanto estiver morfado, seu deslocamento aumenta em 3 metros. Além disso, você pode mover-se até 3 metros como Reação quando uma criatura termina o turno dela a até 1,5 metro de você, sem provocar Ataques de Oportunidade."
      },
      {
        id: "caca_selvagem",
        name: "Caça Selvagem",
        summary: "Vantagem em testes de Sabedoria enquanto morfado e inimigos a 9 m não têm Vantagem contra você.",
        desc: "Enquanto estiver morfado, você tem Vantagem em testes de Sabedoria e nenhuma criatura a até 9 metros de você pode realizar jogadas de ataque com Vantagem contra você, a menos que você esteja Incapacitado."
      }
    ],
    traits: [
      {
        name: "Instinto Bestial",
        desc: "Você recebe proficiência em 1 perícia à sua escolha entre Acrobacia, Atletismo, Intimidação ou Sobrevivência."
      },
      {
        name: "Morfismo",
        desc: "Como uma Ação Bônus, você assume uma aparência mais bestial por 1 minuto, até morrer ou até encerrar com uma Ação Bônus. Ao morfar, ganha Pontos de Vida Temporários iguais a 2 × seu Bônus de Proficiência e ativa o benefício da sua Linhagem (BP usos por Descanso Longo)."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "morfos_morfismo",
        name: "Morfismo",
        max: "BP",
        rest: "long",
        desc: "Ação Bônus (1 min): ganha 2×BP PV Temporários e ativa o poder da sua Linhagem."
      }
    ]
  });
})(window);
