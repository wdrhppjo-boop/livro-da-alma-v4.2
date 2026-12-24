/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 28
   Arquivo: data/monstros/nd-28.js
   [NOVO ARQUIVO — PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_28_MONSTROS = [
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_alsikaya",
      "source": "ToB2",
      "priority": 5,
      "name": "Alsikaya, a Mãe Estridente dos Vulcões",
      "en": "Alsikaya, the Screeching Mother of Volcanoes",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "28",
      "ac": 22,
      "hp": 495,
      "hpFormula": "30d12 + 300",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "burrow": 12
      },
      "attrs": {
        "FOR": 28,
        "DES": 14,
        "CON": 30,
        "INT": 16,
        "SAB": 24,
        "CAR": 19
      },
      "saves": {
        "DES": 10,
        "INT": 11,
        "CAR": 12
      },
      "skills": {
        "Arcanismo": 11,
        "Intimidação": 12,
        "Intuição": 15
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Elétrico"
      ],
      "immunities": [
        "Fogo",
        "Veneno",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Surdo",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Sentido Sísmico 36 m, Visão Verdadeira 18 m; Percepção passiva 17",
      "languages": "Abissal, Comum, Ignan, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo / Planos Inferiores)",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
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
          "name": "Núcleo Derretido",
          "desc": "Seu dano de Fogo ignora resistência a Fogo (imunidade ainda funciona)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Guincho Sulfuroso (se disponível) e faz uma Mordida e duas Garras Pétreas (ou três Cuspes de Magma)."
        },
        {
          "name": "Garra Pétrea",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "3 m",
          "dmg": "3d10+9",
          "dmgType": "Concussão",
          "save": "CON CD 23",
          "desc": "Acerto: 25 (3d10 + 9) Concussão; TR CON CD 23 ou desl. metade até fim do próx. turno (crítico + falha: Petrificado)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "1,5 m",
          "dmg": "3d12+9",
          "dmgType": "Perfurante",
          "extraDmg": "6d6 Fogo",
          "desc": "Acerto: 28 (3d12 + 9) Perfurante mais 21 (6d6) Fogo."
        },
        {
          "name": "Cuspe de Magma",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "30/120 m",
          "dmg": "4d8+2",
          "dmgType": "Fogo",
          "save": "DES CD 23",
          "desc": "Acerto: 20 (4d8 + 2) Fogo; criaturas a 3 m fazem TR DES CD 23 ou 10 (3d6) Fogo."
        },
        {
          "name": "Guincho Sulfuroso (Recarga 5–6)",
          "save": "CON CD 23",
          "dmg": "6d6",
          "dmgType": "Ácido",
          "extraDmg": "6d6 Trovão",
          "desc": "Cone de 18 m: TR CON CD 23 ou 21 (6d6) Ácido + 21 (6d6) Trovão (metade em sucesso)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Cone de Cinzas",
          "cost": 1,
          "desc": "Estoura vulcão da pele em cone de 4,5 m: TR DES CD 23 ou 21 (6d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Mordida (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Mordida."
        },
        {
          "name": "Presença Enlouquecedora (3 Ações)",
          "cost": 3,
          "desc": "Alvo a 36 m faz TR SAB CD 20 ou sofre loucura de curto prazo (ou longo prazo se já aflito)."
        }
      ],
      "lairActions": [
        "Jato de Lava (Iniciativa 20): raio 3 m a 36 m, TR DES CD 20 ou 5d6 Concussão + 5d6 Fogo (empurra 4,5 m e Caído se no centro).",
        "Nuvem de Enxofre: esfera de 6 m a 36 m, TR CON CD 20 ou 28 (8d6) Veneno e Envenenado até fim do próx. turno (metade sem envenenar).",
        "Rosto Estridente na Pedra: raio 9 m, TR SAB CD 20 ou loucura de curto prazo."
      ],
      "lore": "Duquesa demoníaca temperamental cuja pele ferve com pequenos vulcões ativos, capaz de derreter até criaturas resistentes a fogo."
    },
    {
      "id": "tob2_degmadu",
      "source": "ToB2",
      "priority": 5,
      "name": "Degmadu",
      "en": "Degmadu",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "28",
      "ac": 19,
      "hp": 555,
      "hpFormula": "30d20 + 240",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "burrow": 18
      },
      "attrs": {
        "FOR": 30,
        "DES": 11,
        "CON": 27,
        "INT": 20,
        "SAB": 22,
        "CAR": 20
      },
      "saves": {
        "FOR": 18,
        "DES": 8,
        "CON": 16,
        "INT": 13,
        "SAB": 14
      },
      "immunities": [
        "Ácido",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Paralisado",
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m, Sentido Sísmico 36 m; Percepção passiva 16",
      "languages": "Entende Abissal, Celestial, Infernal e Primordial, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Deslizar na Terra / Monstro de Cerco",
          "desc": "Escava terra/rocha natural sem perturbar; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e quatro de Tentáculo."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 18,
          "reach": "9 m",
          "dmg": "4d6+10",
          "dmgType": "Concussão",
          "desc": "Acerto: 24 (4d6 + 10) Concussão, Agarrado (CD 19) e Contido (13 tentáculos)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 18,
          "reach": "1,5 m",
          "dmg": "4d10+10",
          "dmgType": "Perfurante",
          "desc": "Acerto: 32 (4d10 + 10) Perfurante; se Grande ou menor estiver agarrado, é Engolido (Cego, Contido, Cobertura Total, 49 [14d6] Ácido/turno; 50+ dano interno exige TR CON CD 26 para não regurgitar)."
        },
        {
          "name": "Ressonância",
          "save": "CON CD 24",
          "dmg": "10d6",
          "dmgType": "Trovão",
          "desc": "Raio 36 m: TR CON CD 24 ou 35 (10d6) Trovão e Surdo 1 min (metade sem surdez em sucesso)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Tentáculo",
          "cost": 1,
          "desc": "Faz um ataque de Tentáculo."
        },
        {
          "name": "Ressonância (2 Ações)",
          "cost": 2,
          "desc": "Usa Ressonância."
        },
        {
          "name": "Mar Sonoro (3 Ações)",
          "cost": 3,
          "desc": "Tremor em 18 m até fim do próx. turno: terreno difícil, TR DES CD 20 ou Caído, TR CON CD 20 ou perde concentração e dano de Terremoto em estruturas."
        }
      ],
      "lore": "O Pólipo Milenar — colosso subterrâneo cercado por centenas de olhos e treze tentáculos que desperta à superfície por três dias a cada milênio."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_28_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
