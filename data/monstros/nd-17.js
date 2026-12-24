/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 17
   Arquivo: data/monstros/nd-17.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_17_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_death_knight",
      "source": "MM2024",
      "priority": 1,
      "name": "Cavaleiro da Morte",
      "en": "Death Knight",
      "size": "Médio ou Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "17",
      "ac": 20,
      "hp": 199,
      "hpFormula": "21d8 + 105",
      "initBonus": 12,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 11,
        "CON": 20,
        "INT": 12,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "SAB": 9
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Abissal, Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Comandar Mortos-Vivos",
          "desc": "Mortos-vivos à escolha do cavaleiro (exceto ele) em uma emanação de 18 m têm Vantagem em jogadas de ataque e testes de resistência (salvo se Incapacitado)."
        },
        {
          "name": "Restauração Morta-Viva",
          "desc": "Se destruído antes de expiar seus pecados, ganha novo corpo em 1d10 dias com todos os PV em um local significativo para ele."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lâmina do Pavor."
        },
        {
          "name": "Lâmina do Pavor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante mais 13 (3d8) Necrótico."
        },
        {
          "name": "Orbe de Fogo Infernal (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "10d6",
          "dmgType": "Fogo",
          "extraDmg": "10d6 Necrótico",
          "desc": "TR DES CD 18, esfera de 6 m de raio a até 36 m. Falha: 35 (10d6) Fogo mais 35 (10d6) Necrótico (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 18), sem componentes materiais. À vontade: Comando, Montaria Fantasmagórica. 2/dia: Onda Destrutiva (Necrótico), Dissipar Magia."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Gatilho: atingido por ataque corpo a corpo enquanto empunha uma arma. Adiciona +6 à CA contra aquele ataque."
        }
      ],
      "legendaryUses": 3,
      "legendaryActions": [
        {
          "name": "Autoridade do Pavor",
          "desc": "Usa Conjuração para lançar Comando (1/rodada)."
        },
        {
          "name": "Palavra Nefasta",
          "save": "CON CD 18",
          "dmg": "5d6",
          "dmgType": "Necrótico",
          "desc": "TR CON CD 18, criatura visível a até 36 m. Falha: 17 (5d6) Necrótico e PV máximo reduzido pelo mesmo valor (1/rodada)."
        },
        {
          "name": "Estocada",
          "desc": "Move-se até metade de seu deslocamento e faz um ataque de Lâmina do Pavor."
        }
      ],
      "lore": "Senhores da guerra esqueléticos amaldiçoados pela tragédia e desonra que lideram legiões de mortos-vivos."
    },
    {
      "id": "mm24_dracolich",
      "source": "MM2024",
      "priority": 1,
      "name": "Dracolich",
      "en": "Dracolich",
      "size": "Enorme ou Colossal",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "17",
      "crLair": "18",
      "ac": 20,
      "hp": 225,
      "hpFormula": "18d12 + 108",
      "initBonus": 12,
      "speed": {
        "walk": 12,
        "burrow": 9,
        "fly": 24
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 23,
        "INT": 19,
        "SAB": 15,
        "CAR": 21
      },
      "saves": {
        "DES": 6,
        "SAB": 8
      },
      "skills": {
        "Percepção": 14,
        "Furtividade": 6
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 24",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Supressão de Vida",
          "desc": "Criaturas a até 18 m do dracolich não podem recuperar PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Gema da Alma",
          "desc": "Se destruído no mesmo plano de sua gema, ganha novo corpo em 1d20 dias a até 1,5 m dela com todos os PV. A gema é Miúda, CA 20, 50 PV, Imune a Necrótico/Veneno/Psíquico e regenera todos os PV ao fim de cada turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Raio Adoecente (2º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "2d10+7",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 18 (2d10 + 7) Cortante mais 4 (1d8) Necrótico."
        },
        {
          "name": "Sopro Necrótico (Recarga 5–6)",
          "save": "CON CD 20",
          "dmg": "8d12",
          "dmgType": "Necrótico",
          "desc": "TR CON CD 20, cone de 18 m. Falha: 52 (8d12) Necrótico (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 19, +11 ataque mágico), sem componentes materiais. À vontade: Detectar Magia, Raio Adoecente (2º círculo). 1/dia cada: Criar Mortos-Vivos (8º círculo), Dedo da Morte."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Bote",
          "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
        },
        {
          "name": "Raio Adoecente",
          "desc": "Lança Raio Adoecente (2º círculo) (1/rodada)."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 19",
          "dmg": "2d10",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 19, emanação de 9 m. Falha: 11 (2d10) Psíquico e Amedrontado até o fim do próximo turno dele (1/rodada)."
        }
      ],
      "lair": "Névoa Debilitante (a 1,5 km, Descanso Longo exige TR CON CD 15 ou 1 nível de Exaustão); Dreno de Almas (a 1,5 km, Desvantagem em TR contra a Morte).",
      "lore": "Dragões malignos que vincularam seus espíritos a gemas arcanas para desafiar a morte como terrores esqueléticos."
    },
    {
      "id": "mm24_dragon_turtle",
      "source": "MM2024",
      "priority": 1,
      "name": "Tartaruga-Dragão",
      "en": "Dragon Turtle",
      "size": "Colossal",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "17",
      "ac": 20,
      "hp": 356,
      "hpFormula": "23d20 + 115",
      "initBonus": 6,
      "speed": {
        "walk": 6,
        "swim": 15
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 20,
        "INT": 10,
        "SAB": 12,
        "CAR": 12
      },
      "saves": {
        "CON": 11,
        "SAB": 7
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Dracônico, Primordial (Aquan)",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mordida. Pode substituir um deles por um ataque de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "3d10+7",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 23 (3d10 + 7) Perfurante mais 7 (2d6) Fogo (estar submerso não concede Resistência a este dano de Fogo)."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "2d10+7",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 18 (2d10 + 7) Concussão; se Enorme ou menor, fica Caído."
        },
        {
          "name": "Sopro de Vapor (Recarga 5–6)",
          "save": "CON CD 19",
          "dmg": "16d6",
          "dmgType": "Fogo",
          "desc": "TR CON CD 19, cone de 18 m. Falha: 56 (16d6) Fogo (metade em sucesso; estar submerso não concede Resistência a este dano)."
        }
      ],
      "lore": "Colossos aquáticos com cascos do tamanho de ilhas que partem navios e guardam tesouros submersos."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_adult_gold_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Dourado Adulto",
      "en": "Adult Gold Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "17",
      "ac": 19,
      "hp": 243,
      "hpFormula": "18d12 + 126",
      "initBonus": 14,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 27,
        "DES": 14,
        "CON": 25,
        "INT": 16,
        "SAB": 15,
        "CAR": 24
      },
      "saves": {
        "DES": 8,
        "SAB": 8
      },
      "skills": {
        "Intuição": 8,
        "Percepção": 14,
        "Persuasão": 13,
        "Furtividade": 8
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 24",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Raio Guiador (2º círculo) ou por Sopro Enfraquecedor."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "2d8+8",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Fogo",
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 17 (2d8 + 8) Cortante mais 4 (1d8) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 21",
          "dmg": "12d10",
          "dmgType": "Fogo",
          "desc": "TR DES CD 21, cone de 18 m. Falha: 66 (12d10) Fogo (metade em sucesso)."
        },
        {
          "name": "Sopro Enfraquecedor",
          "save": "FOR CD 21",
          "desc": "TR FOR CD 21, cone de 18 m (alvos ainda não afetados). Falha: Desvantagem em Testes d20 de Força e subtrai 3 (1d6) das jogadas de dano; repete TR ao fim de cada turno (encerra após 1 min)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 21), sem componentes materiais. À vontade: Detectar Magia, Raio Guiador (2º círculo), Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração). 1/dia cada: Coluna de Chamas, Zona da Verdade."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Banir",
            "save": "CAR CD 21",
            "dmg": "3d6",
            "dmgType": "Energia",
            "desc": "TR CAR CD 21, criatura visível a até 36 m. Falha: 10 (3d6) Energia, Incapacitada e transportada a um semiplano inofensivo até o início do próximo turno do dragão (1/rodada)."
          },
          {
            "name": "Luz Guiadora",
            "desc": "Usa Conjuração para lançar Raio Guiador (2º círculo)."
          },
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          }
        ]
      },
      "lair": {
        "desc": "Locais de maravilha natural e mágica (ND 18 / 20.000 XP no covil).",
        "regionEffects": [
          "Mensageiro dos Sonhos: no covil, pode lançar Sonho sem componentes materiais com alcance de 9 km (Carisma).",
          "Névoa Profética: a até 1,5 km, névoa opalescente deixa a área levemente obscurecida e impede criaturas de serem surpreendidas."
        ]
      },
      "lore": "Guardiões majestosos do bem que atuam disfarçados entre mortais para patrocinar heróis e guiar o destino."
    },
    {
      "id": "mm24_adult_red_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Vermelho Adulto",
      "en": "Adult Red Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "17",
      "ac": 19,
      "hp": 256,
      "hpFormula": "19d12 + 133",
      "initBonus": 12,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 27,
        "DES": 10,
        "CON": 25,
        "INT": 16,
        "SAB": 13,
        "CAR": 23
      },
      "saves": {
        "DES": 6,
        "SAB": 7
      },
      "skills": {
        "Percepção": 13,
        "Furtividade": 6
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 23",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Raio Ardente."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "1d10+8",
          "dmgType": "Cortante",
          "extraDmg": "2d4 Fogo",
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 13 (1d10 + 8) Cortante mais 5 (2d4) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 21",
          "dmg": "17d6",
          "dmgType": "Fogo",
          "desc": "TR DES CD 21, cone de 18 m. Falha: 59 (17d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 20, +12 ataque mágico), sem componentes materiais. À vontade: Comando (2º círculo), Detectar Magia, Raio Ardente. 1/dia: Bola de Fogo."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Presença Comandante",
            "desc": "Usa Conjuração para lançar Comando (2º círculo) (1/rodada)."
          },
          {
            "name": "Raios Ígneos",
            "desc": "Usa Conjuração para lançar Raio Ardente (1/rodada)."
          },
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          }
        ]
      },
      "lair": {
        "desc": "Montanhas vulcânicas e ermos escaldantes (ND 18 / 20.000 XP no covil).",
        "regionEffects": [
          "Calor Abrasador: calor extremo a até 1,5 km; criaturas ou objetos em chamas sofrem 1d4 Fogo extra no início de cada turno.",
          "Névoa Fumegante: cinzas deixam 1,5 km levemente obscurecido; terminar Descanso Longo exige TR CON CD 15 ou fica Envenenado por 1 hora."
        ]
      },
      "lore": "Tiranos vulcânicos que reivindicam cidades inteiras como tributárias e reduzem reinos a cinzas quando provocados."
    },
    {
      "id": "mm24_goristro",
      "source": "MM 2024",
      "priority": 1,
      "name": "Goristro",
      "en": "Goristro",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "17",
      "ac": 19,
      "hp": 310,
      "hpFormula": "23d12 + 161",
      "initBonus": 6,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 25,
        "DES": 11,
        "CON": 25,
        "INT": 6,
        "SAB": 13,
        "CAR": 14
      },
      "saves": {
        "FOR": 13,
        "DES": 6,
        "CON": 13,
        "SAB": 7
      },
      "skills": {
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Abissal",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Restauração Demoníaca",
          "desc": "Se morrer fora do Abismo, dissolve-se em icor e ganha novo corpo instantaneamente no Abismo com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Chifrada Brutal e dois ataques de Pancada."
        },
        {
          "name": "Chifrada Brutal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "6d10+7",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 40 (6d10 + 7) Perfurante; se Enorme ou menor, empurrado até 6 m em linha reta para longe e fica Caído."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d10+7",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 29 (4d10 + 7) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Investida",
          "desc": "Move-se até metade de seu deslocamento em linha reta em direção a um inimigo visível."
        }
      ],
      "lore": "Demônios minotauros colossais criados por Baphomet, armas de cerco vivas contra fortalezas e cidades."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_sphinx_of_valor",
      "source": "MM 2024",
      "priority": 1,
      "name": "Esfinge do Valor",
      "en": "Sphinx of Valor",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "17",
      "ac": 17,
      "hp": 199,
      "hpFormula": "19d10 + 95",
      "initBonus": 12,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 22,
        "DES": 10,
        "CON": 20,
        "INT": 16,
        "SAB": 23,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "CON": 11,
        "INT": 9,
        "SAB": 12
      },
      "skills": {
        "Arcanismo": 9,
        "Percepção": 12,
        "Religião": 15
      },
      "resistances": [
        "Necrótico",
        "Radiante"
      ],
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Celestial, Comum",
      "habitats": [
        "Deserto",
        "Planos (Planos Superiores)"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Inescrutável",
          "desc": "Nenhuma magia pode observá-la remotamente ou ler seus pensamentos sem permissão; testes de Intuição contra ela têm Desvantagem."
        },
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra e usa Rugido."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "4d6+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 20 (4d6 + 6) Cortante."
        },
        {
          "name": "Rugido (3/Dia)",
          "desc": "Sequência progressiva em emanação de 150 m (reinicia em Descanso Longo): 1º Rugido — TR SAB CD 20: Amedrontado por 1 min; 2º Rugido — TR SAB CD 20: Paralisado (repete TR, máx. 1 min); 3º Rugido — TR CON CD 20: 44 (8d10) Trovejante e Caído (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 20), sem componentes materiais. À vontade: Detectar o Bem e o Mal, Taumaturgia. 1/dia cada: Detectar Magia, Dissipar Magia, Restauração Maior, Banquete dos Heróis, Zona da Verdade."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Espreita Arcana",
            "desc": "Teleporta-se até 9 m para espaço desocupado visível e faz um ataque de Garra."
          },
          {
            "name": "Peso dos Anos",
            "save": "CON CD 16",
            "desc": "TR CON CD 16, criatura visível a até 36 m. Falha: ganha 1 nível de Exaustão e aparenta 3d10 anos mais velha enquanto tiver Exaustão (1/rodada)."
          }
        ]
      },
      "lair": {
        "desc": "Santuários ocultos de artefatos e segredos cósmicos (ND 18 / 20.000 XP no covil).",
        "regionEffects": [
          "Visão Distante: no covil, pode lançar Clarividência sem componentes com alcance de 1,5 km.",
          "Infusão de Conhecimento: a até 1,5 km, a esfinge e aliados adicionam 1d6 a testes da ação Estudar."
        ]
      },
      "lore": "Guardiãs supremas de artefatos perigosos e segredos capazes de abalar o mundo."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_blue_abishai",
      "source": "MPMM",
      "priority": 2,
      "name": "Abishai Azul",
      "en": "Blue Abishai",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo, Mago",
      "alignment": "Leal e Mau",
      "cr": "17",
      "ac": 19,
      "hp": 202,
      "hpFormula": "27d8 + 81",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 17,
        "INT": 22,
        "SAB": 23,
        "CAR": 18
      },
      "saves": {
        "INT": 12,
        "SAB": 12
      },
      "skills": {
        "Arcanismo": 12
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Elétrico",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Dracônico, Infernal, Telepatia 36 m",
      "habitats": [
        "Costa",
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mordida ou Golpe Elétrico."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+2",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Elétrico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 13 (2d10 + 2) Perfurante mais 14 (4d6) Elétrico."
        },
        {
          "name": "Golpe Elétrico",
          "atkType": "Mágico à Distância",
          "atkBonus": 12,
          "range": "36 m",
          "dmg": "8d8",
          "dmgType": "Elétrico",
          "desc": "Ataque Mágico à Distância: +12, alcance 36 m. Acerto: 36 (8d8) Elétrico."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 20. À vontade: Disfarçar-se, Ilusão Menor, Mãos Mágicas. 2/dia cada: Enfeitiçar Pessoa, Dissipar Magia, Invisibilidade Maior, Muralha de Energia."
        }
      ],
      "bonusActions": [
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 9 m."
        }
      ],
      "lore": "Diabo dracônico erudito e arcano a serviço de Tiamat, caçador de relíquias e tomos perdidos."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_nagpa",
      "source": "MPMM",
      "priority": 2,
      "name": "Nagpa",
      "en": "Nagpa",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "Mago",
      "alignment": "Neutro e Mau",
      "cr": "17",
      "ac": 19,
      "hp": 203,
      "hpFormula": "37d8 + 37",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 15,
        "CON": 12,
        "INT": 23,
        "SAB": 18,
        "CAR": 21
      },
      "saves": {
        "INT": 12,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 12,
        "Enganação": 11,
        "História": 12,
        "Intuição": 10,
        "Percepção": 10
      },
      "senses": "Visão Verdadeira 36 m; Percepção passiva 20",
      "languages": "Comum e até cinco outros",
      "habitats": [
        "Costa",
        "Deserto",
        "Floresta",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cajado ou Raio Mortal; pode substituir um por Conjuração."
        },
        {
          "name": "Cajado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Concussão",
          "extraDmg": "7d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 9 (2d6 + 2) Concussão mais 24 (7d6) Necrótico."
        },
        {
          "name": "Raio Mortal",
          "atkType": "Mágico à Distância",
          "atkBonus": 12,
          "range": "36 m",
          "dmg": "7d6+6",
          "dmgType": "Necrótico",
          "desc": "Ataque Mágico à Distância: +12, alcance 36 m. Acerto: 30 (7d6 + 6) Necrótico."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 20. À vontade: Detectar Magia, Ilusão Menor, Mãos Mágicas, Mensagem. 2/dia cada: Bola de Fogo, Imobilizar Pessoa, Muralha de Fogo, Sugestão, Voo. 1/dia cada: Dominar Pessoa, Enfraquecer Intelecto, Forma Etérea."
        }
      ],
      "bonusActions": [
        {
          "name": "Corrupção",
          "save": "CAR CD 20",
          "desc": "Criatura visível a até 27 m (Desvantagem se alinhamento Mau): TR CAR CD 20 ou Enfeitiçada até o início do próximo turno do nagpa (imune 24h após passar)."
        },
        {
          "name": "Paralisia (Recarga 6)",
          "save": "SAB CD 20",
          "desc": "Criaturas vivas a até 9 m: TR SAB CD 20 ou Paralisadas por 1 min (repete TR ao fim do turno)."
        }
      ],
      "lore": "Mago amaldiçoado pela Rainha Corvo em forma de abutre decrépito que provoca o colapso de impérios para saquear segredos arcanos de suas ruínas."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_avatar_of_boreas",
      "source": "ToB",
      "priority": 4,
      "name": "Avatar de Bórea",
      "en": "Avatar of Boreas",
      "size": "Médio",
      "type": "Elemental",
      "tag": "Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "17",
      "ac": 20,
      "hp": 168,
      "hpFormula": "16d8 + 96",
      "initBonus": 6,
      "speed": {
        "walk": 15,
        "fly": 36
      },
      "attrs": {
        "FOR": 25,
        "DES": 22,
        "CON": 22,
        "INT": 18,
        "SAB": 19,
        "CAR": 21
      },
      "saves": {
        "DES": 12,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Enganação": 11,
        "Furtividade": 12,
        "Natureza": 10,
        "Percepção": 10
      },
      "resistances": [
        "Ácido"
      ],
      "immunities": [
        "Elétrico",
        "Frio",
        "Trovão",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m, Visão Verdadeira 36 m; Percepção passiva 20",
      "languages": "Anão, Comum, Gigante, Infernal",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Presença Arrepiante",
          "desc": "Congela tudo a 45 m (apaga fogueiras em 5 rodadas, congela água em 1 min e tenta Dissipar Magia +10 em proteções contra frio)."
        },
        {
          "name": "Liberdade do Vento",
          "desc": "Não pode ser contido por fechaduras, algemas ou cordas."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início do turno (bloqueado por Fogo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Lança de Gelo, quatro de Arco Longo do Vento Nortenho ou dois de Rajada de Redemoinhos."
        },
        {
          "name": "Lança de Gelo (Forma Humanoide)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "1d8+7",
          "dmgType": "Perfurante",
          "extraDmg": "5d6 Frio",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 11 (1d8 + 7) Perfurante mais 17 (5d6) Frio."
        },
        {
          "name": "Arco Longo do Vento Nortenho",
          "atkType": "À Distância",
          "atkBonus": 12,
          "range": "45/180 m",
          "dmg": "1d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Frio",
          "desc": "Ataque à Distância: +12, alcance 45/180 m. Acerto: 10 (1d8 + 6) Perfurante mais 9 (2d8) Frio."
        },
        {
          "name": "Rajada de Redemoinhos (Forma Eólica)",
          "atkType": "Mágico à Distância",
          "atkBonus": 11,
          "range": "15 m",
          "dmg": "5d12+5",
          "dmgType": "Cortante",
          "desc": "Ataque Mágico à Distância: +11, alcance 15 m. Acerto: 37 (5d12 + 5) Cortante."
        },
        {
          "name": "Forma Eólica",
          "desc": "Alterna entre corpo humanoide e forma de vento/névoa (usa Rajada de Redemoinhos e magias)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19, sem componentes materiais. À vontade: Criar Água, Detectar Magia, Falar com Animais, Invisibilidade, Muralha de Vento, Orientação, Polimorfia, Visão da Verdade. 3/dia cada: Controlar o Clima, Convocar Relâmpagos, Curar Ferimentos, Dissipar Magia, Restauração Menor, Tempestade Glacial. 1/dia cada: Corrente de Relâmpagos, Cura Completa, Dedo da Morte, Metamorfose, Muralha de Gelo, Palavra de Regresso, Terremoto."
        }
      ],
      "legendaryActions": [
        {
          "name": "Lança de Gelo",
          "cost": 1,
          "desc": "Faz um ataque de Lança de Gelo."
        },
        {
          "name": "Mirada do Vento Nortenho",
          "cost": 1,
          "desc": "Criatura visível a até 18 m faz TR CON CD 19 ou fica Petrificada até o início do próximo turno."
        },
        {
          "name": "Movimento de Redemoinho (2 Ações)",
          "cost": 2,
          "desc": "Apaga luzes em 6 m; criaturas a 6 m fazem TR DES CD 21 ou sofrem 14 (4d6) Frio; voa até metade do deslocamento."
        }
      ],
      "lore": "O arrogante e implacável Lorde do Vento Nortenho, que congela tudo ao redor e comanda nevascas, avalanches e gigantes do gelo."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_adult_wind_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão dos Ventos Adulto",
      "en": "Adult Wind Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "17",
      "ac": 19,
      "hp": 237,
      "hpFormula": "19d12 + 114",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 27
      },
      "attrs": {
        "FOR": 24,
        "DES": 19,
        "CON": 22,
        "INT": 16,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 10,
        "CON": 12,
        "SAB": 8,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 10,
        "Furtividade": 10,
        "Intimidação": 10,
        "Percepção": 14
      },
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Contido",
        "Enfeitiçado",
        "Exausto",
        "Paralisado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 24",
      "languages": "Comum, Dracônico, Primordial",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Visão na Neblina",
          "desc": "Enxerga normalmente através de névoas, brumas, nuvens e vendavais."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Incontrolável",
          "desc": "Ignora terreno difícil e penalidades subaquáticas; deslocamento não pode ser reduzido por magia; imune a Contido e escapa de contenções não mágicas gastando 1,5 m."
        },
        {
          "name": "Ventos Rodopiantes",
          "desc": "Ataques com armas à distância contra ele têm Desvantagem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Aterradora e faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "2d10+7",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 18 (2d10 + 7) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 14 (2d6 + 7) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "2d8+7",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 16 (2d8 + 7) Concussão."
        },
        {
          "name": "Sopro de Vendaval (Recarga 5–6)",
          "save": "FOR CD 20",
          "dmg": "5d10",
          "dmgType": "Concussão",
          "desc": "Cone de 18 m (apaga chamas): TR FOR CD 20 ou 27 (5d10) Concussão, empurrado 7,5 m e Caído (sucesso metade e Caído sem empurrar)."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 18",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 18 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 18, sem componentes materiais. À vontade: Queda Suave. 3/dia: Relâmpago."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Cauda",
          "cost": 1,
          "desc": "Faz teste de Percepção ou um ataque de Cauda."
        },
        {
          "name": "Ataque com a Asa (2 Ações)",
          "cost": 2,
          "desc": "Raio 3 m: TR DES CD 21 ou 14 (2d6 + 7) Concussão e Caído; voa até metade do deslocamento."
        }
      ],
      "lairActions": [
        "Tempestade de Poeira (Iniciativa 20): esfera de 6 m a até 36 m — TR CON CD 15 no início do turno ou Cego por 1 min (repete TR ao fim do turno).",
        "Estilhaços de Rocha e Gelo: cone de 4,5 m — TR DES CD 15 ou 18 (4d8) Concussão (metade em sucesso).",
        "Torrente de Vento: raio de 18 m no chão ou teto — TR FOR CD 15 ou Caído e Atordoado até o próximo turno."
      ],
      "lore": "Lorde alado dos picos mais altos cercado por ventos que desviam flechas e projéteis."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_koschei",
      "source": "ToB",
      "priority": 4,
      "name": "Koschei",
      "en": "Koschei",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "17",
      "ac": 18,
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 12,
        "CON": 17,
        "INT": 17,
        "SAB": 13,
        "CAR": 21
      },
      "saves": {
        "DES": 7,
        "SAB": 7,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 9,
        "Intuição": 7,
        "Percepção": 7
      },
      "resistances": [
        "Elétrico",
        "Frio"
      ],
      "immunities": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Abissal, Anão, Celestial, Comum, Infernal",
      "habitats": [
        "Ártico",
        "Floresta",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Alma Escondida",
          "desc": "Enquanto a agulha intacta guarda sua alma, ressurge no covil em 1d10 dias após morto; quem segurar o ovo pode dominá-lo com uma ação."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa e um de Drenar Vida."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "1d8+6",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 10 (1d8 + 6) ou 11 (1d10 + 6) Cortante mais 14 (4d6) Necrótico."
        },
        {
          "name": "Drenar Vida",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "4d6+6",
          "dmgType": "Necrótico",
          "save": "CON CD 19",
          "desc": "Ataque Mágico Corpo a Corpo: +11, alcance 1,5 m. Acerto: 20 (4d6 + 6) Necrótico; TR CON CD 19 ou reduz PV máx. igualmente até descanso longo e Koschei cura o mesmo valor."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19 (+11 ataque), sem componentes materiais. À vontade: Detectar Magia, Enviar Mensagem, Montaria Fantasmagórica, Raio Ardente. 3/dia cada: Escudo Arcano, Invisibilidade, Mísseis Mágicos. 2/dia cada: Animar Objetos, Cone de Frio, Padrão Hipnótico. 1/dia cada: Chuva de Meteoros, Desintegrar, Polimorfia Total."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar / Teleporte",
          "cost": 1,
          "desc": "Faz um ataque de Espada Longa ou teleporta-se até 12 m."
        },
        {
          "name": "Drenar (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Drenar Vida."
        }
      ],
      "lairActions": [
        "Redemoinho (Iniciativa 20): cilindro 3 m × 15 m a até 30 m — TR FOR CD 15 ou Contido e 18 (4d8) Concussão (ação FOR CD 15 escapa).",
        "Espíritos Atormentados: até três alvos no covil sofrem ataques +8 causando 10 (3d6) Necrótico.",
        "Fluxo Perturbado: não-corruptores mirando magias em Koschei fazem TR SAB CD 15 ou redirecionam para outro alvo até próxima iniciativa 20."
      ],
      "lore": "Rei imortal de aparência esquelética que ocultou sua alma dentro de uma agulha num ovo, dentro de um pato, num coelho, num baú enterrado."
    },
    {
      "id": "tob_elemental_locus",
      "source": "ToB",
      "priority": 4,
      "name": "Locus Elemental",
      "en": "Elemental Locus",
      "size": "Imenso",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "17",
      "ac": 16,
      "hp": 290,
      "hpFormula": "20d20 + 80",
      "initBonus": -5,
      "speed": {
        "walk": 1.5
      },
      "attrs": {
        "FOR": 28,
        "DES": 1,
        "CON": 18,
        "INT": 10,
        "SAB": 11,
        "CAR": 11
      },
      "saves": {
        "INT": 6,
        "SAB": 6,
        "CAR": 6
      },
      "skills": {
        "Natureza": 6,
        "Percepção": 6
      },
      "resistances": [
        "Concussão",
        "Cortante",
        "Perfurante"
      ],
      "immunities": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Fogo",
        "Trovão",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Sentido Sísmico 36 m, Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Primordial",
      "habitats": [
        "Deserto",
        "Montanha",
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Imortal / Monstro de Cerco",
          "desc": "Ao cair a 0 PV, entra em latência por 25 semanas antes de renascer com PV máx.; dobro de dano a estruturas."
        },
        {
          "name": "Imenso",
          "desc": "Ocupa 18 m × 18 m; mover-se sobre ele exige Atletismo CD 20 a cada 3 m ou fica Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "4,5 m",
          "dmg": "6d8+9",
          "dmgType": "Concussão",
          "save": "FOR CD 23",
          "desc": "Ataque Corpo a Corpo: +15, alcance 4,5 m. Acerto: 36 (6d8 + 9) Concussão; TR FOR CD 23 ou Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Crias Elementais",
          "desc": "Sacrifica 82 PV para gerar um Elemental do Ar, Terra, Fogo ou Água conforme o terreno."
        }
      ],
      "lore": "A própria paisagem viva (18 m × 18 m) que defende a natureza gerando elementais de seu corpo e despertando novamente após 25 semanas se derrotada."
    },
    {
      "id": "tob_queen_of_witches",
      "source": "ToB",
      "priority": 4,
      "name": "Rainha das Bruxas",
      "en": "Queen of Witches",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "17",
      "ac": 18,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 10,
        "CON": 19,
        "INT": 16,
        "SAB": 18,
        "CAR": 22
      },
      "saves": {
        "DES": 6,
        "SAB": 10,
        "CAR": 12
      },
      "skills": {
        "Arcanismo": 9,
        "Enganação": 12,
        "História": 9,
        "Intuição": 10,
        "Percepção": 10
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante (exceto ferro frio)"
      ],
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Cego",
        "Enfeitiçado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 19",
      "languages": "Celestial, Comum, Dracônico, Élfico, Silvestre, Umbralês",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Planar (Faéria)"
      ],
      "treasure": "Arcano",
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
          "name": "Absorver a Trama",
          "desc": "Ao anular ou dissipar uma magia, recupera 2× o círculo da magia em PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques, ou um ataque e conjura uma magia."
        },
        {
          "name": "Anel de Prata Lunar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Radiante",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m (mágico). Acerto: 15 (2d8 + 6) Concussão mais 10 (3d6) Radiante."
        },
        {
          "name": "Explosão",
          "atkType": "Mágico à Distância",
          "atkBonus": 12,
          "range": "36 m",
          "dmg": "1d10+6",
          "dmgType": "Energia",
          "save": "FOR CD 19",
          "desc": "Ataque Mágico à Distância: +12, alcance 36 m. Acerto: 11 (1d10 + 6) Energia; TR FOR CD 19 ou empurrado 3 m."
        },
        {
          "name": "Amuleto da Graça",
          "desc": "Concede cacho de cabelo dando Resistência à Magia ao portador (pode cancelar com Ação Bônus impondo Desv. contra magias por 24 h)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19 (+11 ataque), sem componentes materiais. À vontade: Danação, Fogo das Fadas, Imagem Silenciosa, Línguas, Passo Nebuloso. 3/dia cada: Círculo de Teleporte, Contramagia, Corrente de Relâmpagos, Dissipar Magia, Padrão Hipnótico. 2/dia cada: De Carne para Pedra, Enfraquecer Intelecto, Rogar Maldição, Sugestão em Massa. 1/dia cada: Palavra de Poder: Matar, Polimorfia Total, Sono (9º)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar / Teleporte",
          "cost": 1,
          "desc": "Faz um ataque ou teleporta-se até 12 m."
        },
        {
          "name": "Magia (2 Ações)",
          "cost": 2,
          "desc": "Conjura uma magia."
        }
      ],
      "lairActions": [
        "Jato de Luar (Iniciativa 20): raio 9 m a até 30 m — TR SAB CD 15 ou 13 (3d8) Radiante (metamorfos têm Desv. e voltam à forma natural).",
        "Muralha de Cristal: 18 m × 3 m × 1,5 m — TR DES CD 15 ou 14 (4d6) Radiante (seção 1,5 m: CA 15, 10 PV, Vuln. Trovão).",
        "Bloqueio da Trama: não-feéricos tentando conjurar fazem TR CON CD 15 ou perdem a magia até próxima iniciativa 20."
      ],
      "lore": "Nicnevin, a Tecelã da Lua — gigante dama feérica de cabelos acobreados, patrona suprema de bruxos e covens de megeras."
    },
    {
      "id": "tob_moonlit_king",
      "source": "ToB",
      "priority": 4,
      "name": "Rei Enluarado",
      "en": "Moonlit King",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "17",
      "ac": 17,
      "hp": 170,
      "hpFormula": "20d8 + 80",
      "initBonus": 5,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 20,
        "CON": 18,
        "INT": 20,
        "SAB": 18,
        "CAR": 20
      },
      "saves": {
        "CON": 10,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 11,
        "Percepção": 10
      },
      "resistances": [
        "Ácido",
        "Concussão/Perfurante/Cortante (exceto ferro frio)"
      ],
      "immunities": [
        "Fogo",
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 20",
      "languages": "Abissal, Celestial, Comum, Dracônico, Élfico, Infernal, Umbralês, Telepatia 30 m",
      "habitats": [
        "Planar (Sombral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cajado de Cristal ou Dardo da Lua."
        },
        {
          "name": "Cajado de Cristal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Radiante",
          "save": "CON CD 17",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 7 (1d8 + 3) Concussão mais 7 (2d6) Radiante (2+ acertos no mesmo turno: TR CON CD 17 ou Atordoado até fim do próx. turno)."
        },
        {
          "name": "Dardo da Lua",
          "atkType": "Mágico à Distância",
          "atkBonus": 11,
          "range": "45/180 m",
          "dmg": "4d10",
          "dmgType": "Radiante",
          "save": "CAR CD 19",
          "desc": "Ataque Mágico à Distância: +11, alcance 45/180 m. Acerto: 22 (4d10) Radiante (+4d10 e TR CAR CD 19 ou reverte metamorfos) e cria área de luar de 3 m."
        },
        {
          "name": "Sombras Amedrontadoras (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "10d6",
          "dmgType": "Necrótico",
          "desc": "Inimigos a até 18 m: TR DES CD 19 ou 35 (10d6) Necrótico e perde 1d4 FOR até descanso curto/longo (metade sem perda de FOR em sucesso)."
        },
        {
          "name": "Invocar Diabo (1/Dia)",
          "desc": "Invoca um Diabo Lunar a até 18 m por 10 minutos."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19 (+11 ataque), sem componentes materiais. À vontade: Chama Contínua, Detectar o Bem e o Mal, Invisibilidade (pessoal), Raio Lunar, Zona da Verdade. 3/dia cada: Dissipar Magia, Dissipar o Bem e o Mal, Malogro. 1/dia cada: Cura Completa, Semiplano."
        }
      ],
      "bonusActions": [
        {
          "name": "Controlar o Luar",
          "desc": "Move todas as áreas de luar a até 30 m em até 3 m."
        }
      ],
      "reactions": [
        {
          "name": "Deslizamento da Sombra",
          "desc": "Impõe Desvantagem a um ataque visível contra ele e sofre apenas metade do dano se acertar."
        }
      ],
      "legendaryActions": [
        {
          "name": "Cajado / Passo da Luz",
          "cost": 1,
          "desc": "Ataca com Cajado de Cristal ou teleporta até 30 m entre áreas de luar."
        },
        {
          "name": "Aura de Loucura (2 Ações)",
          "cost": 2,
          "desc": "Sob luar, não-corruptores a 9 m fazem TR CAR CD 19 ou ficam sob Confusão até seu próximo turno."
        }
      ],
      "lairActions": [
        "Raios de Luar (Iniciativa 20): cria quatro zonas de luar (raio 3 m) a até 30 m.",
        "Sussurros de Desespero: raio 9 m a até 30 m — não-corruptores fazem TR SAB CD 15 ou Amedrontados até próxima iniciativa 20.",
        "Demônios da Sombra: invoca 4 Demônios da Sombra a até 18 m por 1 rodada."
      ],
      "lore": "Ludomir Imbrium XVI, monarca exilado da Corte Invernal dos Feéricos das Sombras consumido pela loucura na Torre da Lua."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_urochar",
      "source": "ToB",
      "priority": 4,
      "name": "Urochar (Sentinela Estranguladora)",
      "en": "Urochar (Strangling Watcher)",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "17",
      "ac": 19,
      "hp": 256,
      "hpFormula": "19d12 + 133",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 24,
        "DES": 15,
        "CON": 24,
        "INT": 14,
        "SAB": 14,
        "CAR": 20
      },
      "saves": {
        "DES": 8,
        "CON": 13,
        "SAB": 8,
        "CAR": 11
      },
      "skills": {
        "Furtividade": 8,
        "Percepção": 8
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Trovão"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 18",
      "languages": "Entende Darakhul e Dialeto do Vazio",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Escalada de Aranha / Espremer-se",
          "desc": "Escala tetos sem teste; sem ossos, passa por passagens Pequenas sem penalidade."
        },
        {
          "name": "Espasmos da Morte",
          "desc": "Ao morrer, criaturas a 18 m fazem TR CAR CD 19 ou ficam Amedrontadas sofrendo 13 (2d12) Psíquico/turno (repete TR ao fim do turno)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Tentáculo."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "6 m",
          "dmg": "3d8+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 20 (3d8 + 7) Concussão, Agarrado (CD 17) e Contido (4 tentáculos)."
        },
        {
          "name": "Olhar Paralisante (Recarga 5–6)",
          "save": "SAB CD 19",
          "desc": "Alvo a até 18 m: TR SAB CD 19 ou Paralisado 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19, sem componentes materiais. À vontade: Queda Suave. 3/dia cada: Assassino Fantasmagórico, Mesclar-se às Rochas, Turvar. 1/dia cada: Invisibilidade Maior, Mau Olhado, Tentáculos Negros."
        }
      ],
      "legendaryActions": [
        {
          "name": "Ataque Esmagador / Tentáculo",
          "cost": 1,
          "desc": "Esmaga alvo agarrado (25 [4d8 + 7] Concussão) ou faz um ataque de Tentáculo."
        },
        {
          "name": "Salto Tentacular (2 Ações)",
          "cost": 2,
          "desc": "Move até 6 m junto a superfície sólida sem provocar reações levando agarrados."
        }
      ],
      "lore": "Sanguessuga subterrânea imortal de quatro tentáculos de 9 m e olho alaranjado que se alimenta do terror final de moribundos."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_adult_boreal_dragon",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragão Boreal Adulto",
      "en": "Adult Boreal Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "17",
      "ac": 19,
      "hp": 212,
      "hpFormula": "17d12 + 102",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 9
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 23,
        "INT": 15,
        "SAB": 17,
        "CAR": 16
      },
      "saves": {
        "DES": 6,
        "CON": 12,
        "SAB": 9,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 13,
        "Percepção": 15,
        "Furtividade": 6
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 23",
      "languages": "Dracônico, Gigante",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Aterradora e faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "2d10+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 19 (2d10 + 8) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "2d6+8",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (2d6 + 8) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "2d8+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 17 (2d8 + 8) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 17",
          "desc": "Criaturas a 36 m: TR SAB CD 17 ou Amedrontadas 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro de Brasas (Recarga 5–6)",
          "save": "DES CD 20",
          "dmg": "8d10",
          "dmgType": "Fogo",
          "desc": "Cone de 18 m: TR DES CD 20 ou 44 (8d10) Fogo (metade em sucesso)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Cauda",
          "cost": 1,
          "desc": "Faz teste de Percepção ou um ataque de Cauda."
        },
        {
          "name": "Ataque de Asas (2 Ações)",
          "cost": 2,
          "desc": "Raio 3 m: TR DES CD 20 ou 14 (2d6 + 7) Concussão e Caído; voa metade do desl."
        }
      ],
      "lore": "Dragão ártico truculento que despreza dragões brancos e prateados e respeita apenas força e bravura."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_sinstar",
      "source": "ToB3",
      "priority": 6,
      "name": "Sinstar",
      "en": "Sinstar",
      "size": "Miúdo",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "17",
      "ac": 17,
      "hp": 275,
      "hpFormula": "50d4 + 150",
      "initBonus": 2,
      "speed": {
        "walk": 1.5
      },
      "attrs": {
        "FOR": 5,
        "DES": 14,
        "CON": 17,
        "INT": 21,
        "SAB": 18,
        "CAR": 15
      },
      "saves": {
        "CON": 9,
        "INT": 11,
        "SAB": 10
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Sentido Sísmico 36 m, Percepção às Cegas 18 m (cego além disso); Percepção passiva 14",
      "languages": "Comum, Dialeto Obscuro, Telepatia 36 m",
      "habitats": [
        "Colina",
        "Montanha",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Defesa Espinhosa / Doença do Servo Estelar",
          "desc": "Tocar/acertar a 1,5 m causa 10 (3d6) Perf. + TR CON CD 19 ou Doença (-1d4 DES e -1d4 INT/descanso longo até Restauração Maior; 0 transforma em Servo Estelar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Sussurros Atraentes e faz três Espinhos ou três Chicotes Psíquicos."
        },
        {
          "name": "Espinhos",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "4d6+2",
          "dmgType": "Perfurante",
          "save": "CON CD 19",
          "desc": "Acerto: 16 (4d6 + 2) Perfurante; Humanoide faz TR CON CD 19 ou Doença do Servo Estelar."
        },
        {
          "name": "Chicote Psíquico",
          "atkType": "Mágico à Distância",
          "atkBonus": 11,
          "range": "36 m",
          "dmg": "3d8+5",
          "dmgType": "Psíquico",
          "desc": "Acerto: 18 (3d8 + 5) Psíquico."
        },
        {
          "name": "Sussurros Atraentes",
          "save": "SAB CD 19",
          "desc": "Humanoides em 36 m: TR SAB CD 19 ou Enfeitiçados/Incapacitados 1 min marchando para tocá-lo (imune 24h após passar)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Espinhos / Teleporte",
          "cost": 1,
          "desc": "Faz 1 ataque de Espinhos ou teleporta-se até 36 m."
        },
        {
          "name": "Detonar Servo (2 Ações)",
          "cost": 2,
          "desc": "Explode 1 Servo Estelar: raio 3 m faz TR DES CD 19 ou 10 (3d6) Concussão + 7 (2d6) Perfurante."
        }
      ],
      "lairActions": [
        {
          "name": "Fortalecer Servo",
          "desc": "Servo Estelar a 18 m cura 10 (3d6) PV e ganha Vantagem em ataques 1 rodada."
        },
        {
          "name": "Florescimento de Cactos",
          "desc": "Raio 6 m a 36 m vira terreno difícil (7 [2d6] Perf. a cada 1,5 m)."
        },
        {
          "name": "Nuvem Sufocante",
          "desc": "Até 3 alvos a 18 m: TR CON CD 19 (Desv. a 1,5 m de servo) ou Incapacitado 1 turno."
        }
      ],
      "lore": "Pequeno cacto alienígena estrelado de intelecto genial que converte humanoides em servos-cacto para assimilar continentes inteiros."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_barong",
      "source": "CC",
      "priority": 7,
      "name": "Barong",
      "en": "Barong",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "17",
      "ac": 20,
      "hp": 237,
      "hpFormula": "19d10 + 133",
      "initBonus": 5,
      "speed": {
        "walk": 18,
        "fly": 18
      },
      "attrs": {
        "FOR": 25,
        "DES": 20,
        "CON": 25,
        "INT": 18,
        "SAB": 23,
        "CAR": 22
      },
      "saves": {
        "CON": 13,
        "SAB": 12,
        "CAR": 12
      },
      "skills": {
        "Intuição": 12,
        "Percepção": 12,
        "Persuasão": 12
      },
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Aura de Proteção / Armas Divinas",
          "desc": "Aliados em 9 m ganham +6 em todas as salvaguardas; +4d8 Radiante (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "1d8+7",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Radiante",
          "desc": "Acerto: 11 (1d8 + 7) Perfurante mais 18 (4d8) Radiante (mágica)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "1d6+7",
          "dmgType": "Cortante",
          "extraDmg": "4d8 Radiante",
          "desc": "Acerto: 10 (1d6 + 7) Cortante mais 18 (4d8) Radiante (mágicas)."
        },
        {
          "name": "Convocar Espíritos (1/Dia)",
          "desc": "Invoca 2d4 Fantasmas Bons/Uraeus/Couatls, 1d4 Cães de Templo/Unicórnios/Aparições Boas ou 1 Buraq/Deva por 1 min."
        }
      ],
      "reactions": [
        {
          "name": "Proteção Divina",
          "desc": "Concede +5 na CA até início do próx. turno a si ou aliado atacado em 9 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Garra / Rugido Iluminador",
          "cost": 1,
          "desc": "Faz 1 ataque de Garras; ou aliados em 9 m repetem um TR contra condição."
        },
        {
          "name": "Comando Divino (2 Ações)",
          "cost": 2,
          "desc": "Um Celestial ou Morto-Vivo aliado em 9 m move seu desl. sem oportunidades e ataca como Reação."
        }
      ],
      "lore": "Rei dos espíritos em forma de grande leão branco de máscara rubra e armadura dourada, inimigo eterno de sua ex-amante demoníaca Rangda."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_adult_wasteland_dragon",
      "source": "CC",
      "priority": 7,
      "name": "Dragão das Terras Desoladas Adulto",
      "en": "Adult Wasteland Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "17",
      "ac": 18,
      "hp": 225,
      "hpFormula": "18d12 + 108",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "burrow": 9,
        "climb": 12,
        "fly": 21
      },
      "attrs": {
        "FOR": 26,
        "DES": 10,
        "CON": 21,
        "INT": 14,
        "SAB": 13,
        "CAR": 16
      },
      "saves": {
        "DES": 6,
        "CON": 11
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 6
      },
      "immunities": [
        "Energia"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Aterradora e faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "2d10+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 19 (2d10 + 8) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "1,5 m",
          "dmg": "2d6+8",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (2d6 + 8) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "4,5 m",
          "dmg": "2d8+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 17 (2d8 + 8) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 19",
          "desc": "Raio 36 m: TR SAB CD 19 ou Amedrontado 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro de Energia Distorcida (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "11d8",
          "dmgType": "Energia",
          "desc": "Linha 18×1,5 m: TR DES CD 19 ou 49 (11d8) Energia (metade em sucesso)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Ataque de Cauda",
          "cost": 1,
          "desc": "Faz teste de Percepção ou 1 ataque de Cauda."
        },
        {
          "name": "Ataque de Asas (2 Ações)",
          "cost": 2,
          "desc": "Raio 3 m: TR DES CD 18 ou 15 (2d6 + 8) Concussão e Caído, depois voa 10,5 m."
        }
      ],
      "lairActions": [
        {
          "name": "Reforço dos Ermos",
          "desc": "Convoca um encontro aleatório de criaturas abrigadas pelo dragão nas Terras Desoladas."
        },
        {
          "name": "Objeto Detonado",
          "desc": "Objeto a 36 m explode em raio 6 m: TR DES CD 14 ou 10 (3d6) Perfurante e Cego 1 min (ação limpa)."
        },
        {
          "name": "Eco Alienígena",
          "desc": "Raio 9 m: TR SAB CD 14 ou Incapacitado até fim do próx. turno."
        }
      ],
      "lore": "Tirano implacável das terras devastadas por magia que caça viajantes e usa artefatos antigos sem hipocrisia."
    },
    {
      "id": "cc_rangda",
      "source": "CC",
      "priority": 7,
      "name": "Rangda, Lorde Demônio das Bruxas",
      "en": "Rangda, Demon Lord of Witches",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "17",
      "ac": 19,
      "hp": 273,
      "hpFormula": "26d10 + 130",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 19,
        "CON": 20,
        "INT": 22,
        "SAB": 17,
        "CAR": 21
      },
      "saves": {
        "INT": 12,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 12,
        "Enganação": 11,
        "Intuição": 9,
        "Percepção": 9,
        "Furtividade": 10
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 18 m; Percepção passiva 19",
      "languages": "Abissal, Celestial, Comum, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)",
        "Pântano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e um Chicote de Língua."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "save": "CON CD 19",
          "desc": "Acerto: 14 (2d8 + 5) Cortante; Humanoide faz TR CON CD 19 ou contrai Febre do Riso (imune 24h após passar)."
        },
        {
          "name": "Chicote de Língua",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "save": "CON CD 19",
          "desc": "Acerto: 12 (2d6 + 5) Cortante; TR CON CD 19 ou -1d4 FOR até descanso longo (0 mata)."
        },
        {
          "name": "Balanço Hipnótico (Recarga 5–6)",
          "save": "CAR CD 19",
          "desc": "Alvos em 9 m que a vejam: TR CAR CD 19 ou Atordoado 1 turno."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta para espaço visível ou entre plano natal e Plano Material."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 19, +11 ataque, sem materiais. À vontade: Enfeitiçar Pessoa, Compreender Idiomas, Rajada Mística (4d10), Voo, Mãos Mágicas, Zombaria Viciosa (4d4). 3/dia: Rogar Maldição (8h), Malogro, Contramágica, Imagem Maior, Mísseis Mágicos (7), Remover Maldição, Idiomas. 1/dia: Enfrentamento Mental, Viagem Planar, Polimorfose Verdadeira."
        }
      ],
      "legendaryActions": [
        {
          "name": "Garra / Teleporte",
          "cost": 1,
          "desc": "Faz 1 Garra ou usa Teleporte."
        },
        {
          "name": "Magia / Balanço Hipnótico (2 Ações)",
          "cost": 2,
          "desc": "Conjura uma magia ou usa Balanço Hipnótico."
        }
      ],
      "lairActions": [
        {
          "name": "Raízes Agarradoras",
          "desc": "Alvo visível: TR DES CD 15 ou Agarrado (CD 15) por 1 rodada."
        },
        {
          "name": "Pântano Borbulhante",
          "desc": "Raio 6 m vira terreno difícil por 1 min."
        },
        {
          "name": "Ar Tremulante",
          "desc": "Até 3 alvos visíveis: TR CON CD 15 ou Desv. em ataques por 1 rodada."
        }
      ],
      "lore": "A Rainha Demônio das Bruxas, outrora amante mortal de Barong, cercada de megeras num pântano abissal onde devora sacrifícios."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_17_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
