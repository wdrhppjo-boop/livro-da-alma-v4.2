/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.6: ESPÉCIE — TABAXI (5e → 5.5e)
   Arquivo: data/especies/tabaxi.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de tabaxi.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "tabaxi",
    name: "Tabaxi",
    enName: "Tabaxi",
    source: "Multiverso (5.5e)",
    icon: "🐆",
    creatureType: "Humanoide",
    lifespan: "~100 anos",
    flavor: "Andarilhos felinos guiados por uma curiosidade insaciável por lendas, relíquias e horizontes inexplorados, célebres por arrancadas fulminantes.",
    summary: "Médio/Pequeno, Escalada 9 m, Agilidade Felina (×2 deslocamento), Garras de Gato (1d6 Cortante), Percepção, Furtividade e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    fixedSkills: ["percepcao", "furtividade"],
    mechanics: {
      climb: true,
      unarmedAttack: { name: "Garras de Gato", die: "1d6", damageType: "Cortante" }
    },
    traits: [
      {
        name: "Agilidade Felina",
        desc: "Seus reflexos e agilidade permitem surtos de velocidade: ao se mover em combate no seu turno, você pode DOBRAR seu deslocamento até o fim do turno. Após usar este traço, só poderá usá-lo novamente depois de se mover 0 metro em um de seus turnos."
      },
      {
        name: "Garras de Gato",
        desc: "Você possui deslocamento de escalada igual ao seu deslocamento de caminhada. Além disso, suas garras podem ser usadas em golpes desarmados, causando dano Cortante igual a 1d6 + seu modificador de Força."
      },
      {
        name: "Talento Felino",
        desc: "Você possui proficiência nas perícias Percepção e Furtividade."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "tabaxi_agilidade_felina",
        name: "Agilidade Felina (×2 Desl.)",
        max: 1,
        rest: "short",
        desc: "Dobra seu deslocamento no turno. Recarrega imediatamente após passar 1 turno inteiro sem se mover (0 m)."
      }
    ]
  });
})(window);
