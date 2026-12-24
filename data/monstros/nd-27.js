/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 27
   Arquivo: data/monstros/nd-27.js
   [NOVO ARQUIVO — PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_27_MONSTROS = [
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_mechuiti",
      "source": "ToB",
      "priority": 4,
      "name": "Mechuiti, Lorde Demônio dos Gorilas",
      "en": "Mechuiti, Demon Lord of Apes",
      "size": "Imenso",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "27",
      "ac": 19,
      "hp": 370,
      "hpFormula": "20d20 + 160",
      "initBonus": 4,
      "speed": {
        "walk": 18,
        "climb": 18
      },
      "attrs": {
        "FOR": 29,
        "DES": 19,
        "CON": 27,
        "INT": 18,
        "SAB": 18,
        "CAR": 22
      },
      "saves": {
        "FOR": 17,
        "DES": 12,
        "SAB": 12
      },
      "skills": {
        "Arcanismo": 12,
        "Intimidação": 14,
        "Intuição": 12,
        "Percepção": 12,
        "Religião": 12
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Ácido",
        "Elétrico",
        "Fogo",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Abissal, Celestial, Comum, Dracônico, Primordial, Telepatia 90 m",
      "habitats": [
        "Floresta",
        "Montanha",
        "Planar (Abismo)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (4/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Ícor Infectado",
          "desc": "Ao sofrer Cortante/Perfurante, espirra sangue em linha 3 m: 1º alvo faz TR CON CD 24 ou contrai Ícor de Mechuiti (Envenenado; -5 [2d4] PV máx./dia até passar no TR)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Aterradora e faz um ataque de Mordida ou dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "3 m",
          "dmg": "2d10+9",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Fogo",
          "desc": "Ataque Corpo a Corpo: +17, alcance 3 m. Acerto: 20 (2d10 + 9) Perfurante mais 5 (1d10) Fogo."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "6 m",
          "dmg": "2d10+9",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +17, alcance 6 m. Acerto: 20 (2d10 + 9) Cortante (crítico rola dados 3x em vez de 2x)."
        },
        {
          "name": "Sopro Imolador (Recarga 5–6)",
          "save": "DES CD 24",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "extraDmg": "6d6 Ácido",
          "desc": "Cone de 18 m: TR DES CD 24 ou 21 (6d6) Fogo + 21 (6d6) Ácido (metade em sucesso)."
        },
        {
          "name": "Coroa Imoladora",
          "save": "DES CD 24",
          "dmg": "3d6",
          "dmgType": "Fogo",
          "extraDmg": "3d6 Ácido",
          "desc": "Raio de 9 m: TR DES CD 24 ou 10 (3d6) Fogo + 10 (3d6) Ácido e pega fogo (3 [1d6] Fogo/turno até ação para apagar; metade sem queimar em sucesso)."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 24",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 24 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 22 (+14 ataque), sem componentes materiais. À vontade: Bola de Fogo, Dissipar Magia, Imobilizar Monstro, Muralha de Fogo. 3/dia cada: Palavra de Poder: Atordoar, Tempestade de Fogo. 1/dia cada: Chuva de Meteoros, Palavra de Poder: Matar."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover-se",
          "cost": 1,
          "desc": "Move metade de seu deslocamento."
        },
        {
          "name": "Queimar de Dentro para Fora",
          "cost": 1,
          "desc": "Alvo com Ícor de Mechuiti a 36 m faz TR CON CD 24 ou sofre 10 (3d6) Fogo + 10 (3d6) Ácido e pega fogo (1d6/turno)."
        },
        {
          "name": "Magia / Coroa Ardente (2 Ações)",
          "cost": 2,
          "desc": "Conjura uma magia ou usa Coroa Imoladora."
        }
      ],
      "lairActions": [
        "Fenda de Lava (Iniciativa 20): sob alvo visível a 36 m — TR DES CD 20 ou 28 (8d6) Fogo.",
        "Tremor Vulcânico: não-demônios em solo firme fazem TR DES CD 20 ou Caídos; solo vira terreno difícil até próxima iniciativa 20.",
        "Gases Vulcânicos: esfera de 6 m a até 36 m — iniciar turno exige TR CON CD 15 ou Envenenado e Incapacitado.",
        "Dor Intensificada: não-demônios a 36 m sofrendo dano fazem TR CON CD 15 ou ficam Atordoados até fim do próx. turno."
      ],
      "lore": "Lorde demônio mandril de 7,6 metros coroado de fogo ácido aprisionado sob o vulcão da Ilha da Caveira Sanguínea (ND 28 no covil)."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_27_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
