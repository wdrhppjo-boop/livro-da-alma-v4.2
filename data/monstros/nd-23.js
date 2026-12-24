/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 23
   Arquivo: data/monstros/nd-23.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_23_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_ancient_blue_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão Azul Ancião",
      "en": "Ancient Blue Dragon",
      "size": "Colossal",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Leal e Mau",
      "cr": "23",
      "crLair": "24",
      "ac": 22,
      "hp": 481,
      "hpFormula": "26d20 + 208",
      "initBonus": 14,
      "speed": {
        "walk": 12,
        "burrow": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 29,
        "DES": 10,
        "CON": 27,
        "INT": 18,
        "SAB": 17,
        "CAR": 25
      },
      "saves": {
        "DES": 7,
        "SAB": 10
      },
      "skills": {
        "Percepção": 17,
        "Furtividade": 7
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 27",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Costa",
        "Deserto"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Despedaçar (3º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d8+9",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Elétrico",
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 18 (2d8 + 9) Cortante mais 11 (2d10) Elétrico."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 23",
          "dmg": "16d10",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 23, linha de 36 m por 3 m. Falha: 88 (16d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 22), sem componentes materiais. À vontade: Detectar Magia, Invisibilidade, Mãos Mágicas, Despedaçar (3º círculo). 1/dia cada: Vidência, Remeter."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Voo Oculto",
          "desc": "Lança Invisibilidade em si mesmo e voa até metade do deslocamento de voo (1/rodada)."
        },
        {
          "name": "Estrondo Sônico",
          "desc": "Lança Despedaçar (3º círculo) (1/rodada)."
        },
        {
          "name": "Golpe de Cauda",
          "desc": "Faz um ataque de Dilacerar."
        }
      ],
      "lair": "Dolinas (ao terminar Descanso Longo a 1,5 km, 1 em 1d20 abre dolina de 2d4×3 m, TR DES CD 15); Tempestades Rancorosas (redemoinhos e trovoadas a 1,5 km deixam área levemente obscurecida).",
      "lore": "Imperadores dracônicos que almejam subjugar continentes, reinos extraplanares ou forças da própria realidade."
    },
    {
      "id": "mm24_empyrean",
      "source": "MM2024",
      "priority": 1,
      "name": "Empíreo",
      "en": "Empyrean",
      "size": "Enorme",
      "type": "Celestial ou Ínfero",
      "tag": "Titã",
      "alignment": "Neutro",
      "cr": "23",
      "ac": 22,
      "hp": 346,
      "hpFormula": "21d12 + 210",
      "initBonus": 19,
      "speed": {
        "walk": 15,
        "fly": 15,
        "hover": true,
        "swim": 15
      },
      "attrs": {
        "FOR": 30,
        "DES": 21,
        "CON": 30,
        "INT": 21,
        "SAB": 22,
        "CAR": 27
      },
      "saves": {
        "FOR": 17,
        "SAB": 13
      },
      "skills": {
        "Intuição": 13,
        "Percepção": 13
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Necrótico",
        "Radiante"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 23",
      "languages": "Todos",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência Lendária (4/Dia)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Arma Sagrada ou Raio Divino em qualquer combinação."
        },
        {
          "name": "Arma Sagrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "3 m",
          "dmg": "6d6+10",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +17, alcance 3 m. Acerto: 31 (6d6 + 10) Energia, e o alvo fica Atordoado até o início do próximo turno do empíreo (pode escolher não ficar Atordoado sofrendo 21 Energia extra que ignora Resistência e Imunidade)."
        },
        {
          "name": "Raio Divino",
          "atkType": "À Distância",
          "atkBonus": 15,
          "range": "180 m",
          "dmg": "6d8+8",
          "dmgType": "Necrótico ou Radiante",
          "desc": "Ataque à Distância: +15, alcance 180 m. Acerto: 35 (6d8 + 8) Necrótico ou Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 23), sem componentes materiais. À vontade: Acalmar Emoções, Restauração Maior, Passos sem Pegadas, Respirar na Água. 1/dia cada: Comunhão, Dissipar o Bem e o Mal, Viagem Planar."
        }
      ],
      "legendaryUses": 3,
      "legendaryActions": [
        {
          "name": "Fortalecer",
          "desc": "Ganha 10 PV temporários, e o empíreo e cada aliado a até 9 m têm Vantagem em Testes d20 até o fim do próximo turno do empíreo (1/rodada)."
        },
        {
          "name": "Onda de Choque de Glória",
          "save": "CON CD 23",
          "dmg": "6d8",
          "dmgType": "Energia",
          "desc": "TR CON CD 23, emanação de 9 m. Falha: 27 (6d8) Energia e fica Caído. Sucesso: apenas metade do dano (1/rodada)."
        },
        {
          "name": "Punir",
          "desc": "Faz um ataque de Raio Divino."
        }
      ],
      "lore": "Filhos e herdeiros de divindades dotados de poder semidivino e livre-arbítrio."
    },
    {
      "id": "mm24_blob_of_annihilation",
      "source": "MM2024",
      "priority": 1,
      "name": "Massa da Aniquilação",
      "en": "Blob of Annihilation",
      "size": "Colossal",
      "type": "Limo",
      "tag": "Titã",
      "alignment": "Neutro e Mau",
      "cr": "23",
      "ac": 18,
      "hp": 448,
      "hpFormula": "23d20 + 207",
      "initBonus": 16,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 27,
        "DES": 14,
        "CON": 28,
        "INT": 10,
        "SAB": 16,
        "CAR": 10
      },
      "saves": {
        "DES": 9,
        "CON": 16
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Ácido",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Implosão Astral",
          "desc": "Ao cair a 0 PV, implode e ejeta criaturas e objetos engolfados no Mar Astral, deixando limo em um raio de 180 m. Em 1d20 anos, reconstitui-se em um mundo aleatório do Plano Material."
        },
        {
          "name": "Resistência Lendária (4/Dia)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pseudópode e usa Engolfar. Pode substituir um ataque por Glóbulo Aprisionador."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "9 m",
          "dmg": "3d10+8",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +15, alcance 9 m. Acerto: 24 (3d10 + 8) Energia."
        },
        {
          "name": "Engolfar",
          "save": "FOR CD 23",
          "desc": "Move-se até seu deslocamento atravessando espaços de criaturas/objetos Enormes ou menores. TR FOR CD 23 na primeira entrada. Falha: engolfado (Cobertura Total, move-se com a massa, Contido, sufocando, 21 [6d6] Energia no início de cada turno dele; repete TR ao fim de cada turno; 0 PV vira cinza ejetada no Mar Astral; objetos não mágicos destruídos em 1 min). Sucesso: escapa para espaço desocupado adjacente."
        },
        {
          "name": "Glóbulo Aprisionador",
          "save": "DES CD 23",
          "dmg": "3d6+8",
          "dmgType": "Ácido",
          "desc": "Arremessa limo em uma criatura Grande ou menor visível a até 180 m. TR DES CD 23. Falha: 18 (3d6 + 8) Ácido, rolada 18 m em direção à massa e Contida até o fim do próximo turno dela. Sucesso: apenas metade do dano."
        }
      ],
      "legendaryUses": 3,
      "legendaryActions": [
        {
          "name": "Decadência",
          "desc": "Causa 14 (4d6) Necrótico a cada criatura engolfada (1/rodada)."
        },
        {
          "name": "Glóbulo Agarrador",
          "desc": "Usa Glóbulo Aprisionador (1/rodada)."
        },
        {
          "name": "Gosma Chicoteante",
          "desc": "Faz um ataque de Pseudópode."
        }
      ],
      "lore": "Coagulação titânica de entropia cósmica fundida aos restos de deuses mortos que devora vilas e florestas inteiras."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_kraken",
      "source": "MM 2024",
      "priority": 1,
      "name": "Kraken",
      "en": "Kraken",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "Titã",
      "alignment": "Caótico e Mau",
      "cr": "23",
      "ac": 18,
      "hp": 481,
      "hpFormula": "26d20 + 208",
      "initBonus": 14,
      "speed": {
        "walk": 9,
        "swim": 36
      },
      "attrs": {
        "FOR": 30,
        "DES": 11,
        "CON": 26,
        "INT": 22,
        "SAB": 18,
        "CAR": 20
      },
      "saves": {
        "FOR": 17,
        "DES": 7,
        "CON": 15,
        "SAB": 11
      },
      "skills": {
        "História": 13,
        "Percepção": 11
      },
      "immunities": [
        "Frio",
        "Elétrico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Contido"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 21",
      "languages": "Entende Abissal, Celestial, Infernal e Primordial, mas não fala; telepatia 36 m",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Tentáculo e usa Arremessar, Raio Fulminante ou Engolir."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "9 m",
          "dmg": "4d6+10",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +17, alcance 9 m. Acerto: 24 (4d6 + 10) Concussão; fica Agarrado (CD 20 para escapar) por um de dez tentáculos e Contido até escapar."
        },
        {
          "name": "Arremessar",
          "save": "DES CD 25",
          "dmg": "4d8",
          "dmgType": "Concussão",
          "desc": "Arremessa uma criatura Grande ou menor Agarrada a até 18 m (no chão/superfície). TR DES CD 25 para o arremessado e criaturas no destino. Falha: 18 (4d8) Concussão e fica Caído. Sucesso: apenas metade do dano."
        },
        {
          "name": "Raio Fulminante",
          "save": "DES CD 23",
          "dmg": "6d10",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 23, criatura visível a até 36 m. Falha: 33 (6d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Engolir",
          "save": "DES CD 25",
          "dmg": "3d8+10",
          "dmgType": "Perfurante",
          "desc": "TR DES CD 25, criatura Agarrada (máx. 4 engolidas). Falha: 23 (3d8 + 10) Perfurante; se Grande ou menor, engolida (Contida, Cobertura Total, 24 [7d6] Ácido no início de cada turno dela). Se sofrer 50+ dano em 1 turno de dentro, TR CON CD 25 ou regurgita todos a até 3 m (Caídos)."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Raio da Tempestade",
            "desc": "Usa Raio Fulminante."
          },
          {
            "name": "Tinta Tóxica",
            "save": "CON CD 23",
            "desc": "TR CON CD 23, emanação de 4,5 m enquanto submerso. Falha: Cego e Envenenado até o fim do próximo turno do kraken; o kraken move-se até seu deslocamento (1/rodada)."
          }
        ]
      },
      "lair": {
        "desc": "Templos submersos e abismos oceânicos (ND 24 / 62.000 XP no covil).",
        "regionEffects": [
          "Tirano Oceânico: todas as Bestas a até 1,5 km ficam Enfeitiçadas pelo kraken.",
          "Mar e Tempestades: no covil, pode lançar Controlar o Clima sem componentes (Inteligência)."
        ]
      },
      "lore": "Leviatãs titânicos criados pelos deuses em guerras primordiais que afundam armadas e governam os abismos marinhos."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_ancient_silver_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Prateado Ancião",
      "en": "Ancient Silver Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "23",
      "ac": 22,
      "hp": 468,
      "hpFormula": "24d20 + 216",
      "initBonus": 14,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 30,
        "DES": 10,
        "CON": 29,
        "INT": 18,
        "SAB": 15,
        "CAR": 26
      },
      "saves": {
        "DES": 7,
        "SAB": 9
      },
      "skills": {
        "História": 11,
        "Percepção": 16,
        "Furtividade": 7
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 26",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Urbano"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro Paralisante ou por Conjuração para lançar Faca de Gelo (2º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "4,5 m",
          "dmg": "2d8+10",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Frio",
          "desc": "Ataque Corpo a Corpo: +17, alcance 4,5 m. Acerto: 19 (2d8 + 10) Cortante mais 9 (2d8) Frio."
        },
        {
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "CON CD 24",
          "dmg": "15d8",
          "dmgType": "Frio",
          "desc": "TR CON CD 24, cone de 27 m. Falha: 67 (15d8) Frio (metade em sucesso)."
        },
        {
          "name": "Sopro Paralisante",
          "save": "CON CD 24",
          "desc": "TR CON CD 24, cone de 27 m. 1ª Falha: Incapacitado até o fim do próximo turno (repete TR). 2ª Falha: Paralisado (repete TR ao fim de cada turno; encerra em 1 min)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 23, +15 ataque mágico), sem componentes materiais. À vontade: Detectar Magia, Imobilizar Monstro, Faca de Gelo (2º círculo), Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração). 1/dia cada: Controlar o Clima, Tempestade de Gelo (7º círculo), Teleporte, Zona da Verdade."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Calafrio",
            "desc": "Usa Conjuração para lançar Imobilizar Monstro (1/rodada)."
          },
          {
            "name": "Vendaval Gélido",
            "save": "DES CD 23",
            "dmg": "4d6",
            "dmgType": "Frio",
            "desc": "TR DES CD 23, linha de 18 m por 3 m. Falha: 14 (4d6) Frio e empurrado até 9 m em linha reta para longe (metade em sucesso) (1/rodada)."
          },
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          }
        ]
      },
      "lair": {
        "desc": "Picos montanhosos e ilhas de nuvens esculpidas (ND 24 / 62.000 XP no covil).",
        "regionEffects": [
          "Rajadas Suaves: criaturas caindo a até 1,5 km descem a 18 m por rodada sem sofrer dano de queda.",
          "Sol e Tempestades: no covil, pode lançar Controlar o Clima sem componentes materiais (Carisma)."
        ]
      },
      "lore": "Veneráveis campeões prateados que forjam alianças planares e amizades que atravessam gerações."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_baphomet",
      "source": "MPMM",
      "priority": 2,
      "name": "Baphomet",
      "en": "Baphomet",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "23",
      "ac": 22,
      "hp": 319,
      "hpFormula": "22d12 + 176",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 30,
        "DES": 14,
        "CON": 26,
        "INT": 18,
        "SAB": 24,
        "CAR": 16
      },
      "saves": {
        "DES": 9,
        "CON": 15,
        "SAB": 14
      },
      "skills": {
        "Intimidação": 17,
        "Percepção": 14
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 24",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Memória Labiríntica",
          "desc": "Relembra perfeitamente qualquer caminho percorrido e é imune à magia Labirinto."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Chifres e um de Dilaceradora de Corações, e usa Presença Aterradora."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "3 m",
          "dmg": "2d8+10",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +17, alcance 3 m. Acerto: 19 (2d8 + 10) Perfurante."
        },
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "3 m",
          "dmg": "2d6+10",
          "dmgType": "Perfurante",
          "save": "FOR CD 25",
          "desc": "Ataque Corpo a Corpo: +17, alcance 3 m. Acerto: 17 (2d6 + 10) Perfurante; se moveu 3 m+ em linha reta antes, +16 (3d10) Perfurante e TR FOR CD 25 ou empurrado 3 m e Caído."
        },
        {
          "name": "Dilaceradora de Corações",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "4,5 m",
          "dmg": "2d10+10",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +17, alcance 4,5 m. Acerto: 21 (2d10 + 10) Energia."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 18",
          "desc": "Criaturas à escolha a até 36 m: TR SAB CD 18 ou Amedrontadas por 1 min (repete TR ao fim do turno com Desvantagem se vir Baphomet; imune 24h após passar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18, sem componentes materiais. 3/dia cada: Dissipar Magia, Dominar Fera, Labirinto, Muralha de Pedra. 1/dia: Teleportar."
        }
      ],
      "legendaryActions": [
        {
          "name": "Dilaceradora de Corações",
          "cost": 1,
          "desc": "Faz um ataque de Dilaceradora de Corações."
        },
        {
          "name": "Carga (2 Ações)",
          "cost": 2,
          "desc": "Move-se até seu deslocamento sem provocar ataques de oportunidade e faz um ataque de Chifres."
        }
      ],
      "lairActions": [
        "Inverter a Gravidade (Iniciativa 20): inverte a gravidade em uma sala de até 30 m até a próxima iniciativa 20 (Baphomet pode ignorar).",
        "Sala Ilusória: conjura Miragem Arcana (CAR) em uma sala de até 30 m até a próxima iniciativa 20.",
        "Selar o Caminho: preenche uma porta/abertura desocupada com pedra sólida por 1 min."
      ],
      "lore": "O Rei Chifrudo e Príncipe das Feras, lorde demônio do Labirinto Eterno e patrono dos minotauros."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_fraz_urbluu",
      "source": "MPMM",
      "priority": 2,
      "name": "Fraz-Urb'luu",
      "en": "Fraz-Urb'luu",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "23",
      "ac": 18,
      "hp": 337,
      "hpFormula": "27d10 + 189",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 29,
        "DES": 12,
        "CON": 25,
        "INT": 26,
        "SAB": 24,
        "CAR": 26
      },
      "saves": {
        "DES": 8,
        "CON": 14,
        "INT": 15,
        "SAB": 14
      },
      "skills": {
        "Enganação": 15,
        "Furtividade": 8,
        "Percepção": 14
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 24",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Indetectável",
          "desc": "Imune a adivinhação, sensores de vidência e habilidades que detectam demônios ou corruptores."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Punho, e usa Terror Fantasmagórico."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "3d6+9",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 19 (3d6 + 9) Energia."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "3d8+9",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 22 (3d8 + 9) Energia."
        },
        {
          "name": "Terror Fantasmagórico",
          "save": "SAB CD 23",
          "dmg": "3d10",
          "dmgType": "Psíquico",
          "desc": "Criatura visível a até 36 m: TR SAB CD 23 ou 16 (3d10) Psíquico e Amedrontada até o fim de seu próximo turno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 23, sem componentes materiais. À vontade: Alterar-se (Médio), Detectar Magia, Dissipar Magia, Força Espectral. 3/dia cada: Despistar, Ilusão Programada, Similaridade. 1/dia cada: Modificar Memória, Projetar Imagem."
        }
      ],
      "legendaryActions": [
        {
          "name": "Cauda",
          "cost": 1,
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 20 (2d10 + 9) Energia; se Grande ou menor, fica Agarrado (CD 24) e Contido (máx. 1)."
        },
        {
          "name": "Terror (2 Ações)",
          "cost": 2,
          "desc": "Usa Terror Fantasmagórico."
        }
      ],
      "lairActions": [
        "Angústia Psíquica (Iniciativa 20): criaturas visíveis no covil fazem TR SAB CD 23 ou sofrem 33 (6d10) Psíquico.",
        "Conjurar Paredes e Portas: transforma 5 portas do covil em paredes e cria 5 novas portas.",
        "Simulacro: cria instantaneamente um Simulacro obediente de um humanoide no covil até a próxima iniciativa 20."
      ],
      "lore": "O Príncipe da Enganação e Lorde Demônio das Ilusões, manipulador supremo que disfarça seus cultos como ordens beneficentes (ND 24 no covil)."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_juiblex",
      "source": "MPMM",
      "priority": 2,
      "name": "Juiblex",
      "en": "Juiblex",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "23",
      "ac": 18,
      "hp": 350,
      "hpFormula": "28d12 + 168",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 23,
        "INT": 20,
        "SAB": 20,
        "CAR": 16
      },
      "saves": {
        "DES": 7,
        "CON": 13,
        "SAB": 12
      },
      "skills": {
        "Percepção": 12
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Ácido",
        "Concussão",
        "Cortante",
        "Perfurante",
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Amedrontado",
        "Atordoado",
        "Caído",
        "Cego",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado",
        "Surdo"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Nocivo",
          "desc": "Não-lodo que inicie turno a até 3 m faz TR CON CD 21 ou fica Envenenado até o início do próximo turno."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 20 PV no início do turno (bloqueado se sofrer Fogo ou Radiante)."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Açoite Ácido."
        },
        {
          "name": "Açoite Ácido",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 14,
          "reach": "3 m",
          "range": "18/36 m",
          "dmg": "4d6+7",
          "dmgType": "Ácido",
          "desc": "Ataque Corpo a Corpo ou à Distância: +14, alcance 3 m ou 18/36 m. Acerto: 21 (4d6 + 7) Ácido (criatura morta é puxada e dissolvida em 1 min)."
        },
        {
          "name": "Ejetar Lodo (Recarga 5–6)",
          "save": "DES CD 21",
          "dmg": "10d10",
          "dmgType": "Ácido",
          "desc": "Criatura visível a até 18 m: TR DES CD 21 ou 55 (10d10) Ácido e armaduras/armas metálicas sofrem -1 cumulativo permanente (destruídas em -5)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 20, sem componentes. À vontade: Detectar Magia. 3/dia cada: Contágio, Forma Gasosa."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar",
          "cost": 1,
          "desc": "Faz um ataque de Açoite Ácido."
        },
        {
          "name": "Toque Corruptor (2 Ações)",
          "cost": 2,
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 21 (4d6 + 7) Veneno e coberto de gosma (Envenenado e envenena não-lodos a até 3 m até limpar com ação)."
        }
      ],
      "lairActions": [
        "Lodo Escorregadio (Iniciativa 20): quadrado de 3 m no covil (1 h), TR DES CD 21 ou cai e escorrega 3 m (queimável: 4d10 Fogo).",
        "Lodo Pegajoso: quadrado de 3 m no covil (1 h), TR FOR CD 21 ou Contido (ação FOR CD 21 para sair; queimável: 4d10 Fogo).",
        "Lodo Verde: cria Lodo Verde no teto do covil por 1 h."
      ],
      "lore": "O Lorde sem Rosto e Fome Gosmenta, lorde demônio do lodo que existe apenas para dissolver e consumir toda a matéria viva (ND 24 no covil)."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_elder_tempest",
      "source": "MPMM",
      "priority": 2,
      "name": "Tempestade Anciã",
      "en": "Elder Tempest",
      "size": "Imenso",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "23",
      "ac": 19,
      "hp": 264,
      "hpFormula": "16d20 + 96",
      "initBonus": 9,
      "speed": {
        "walk": 0,
        "fly": 36
      },
      "attrs": {
        "FOR": 23,
        "DES": 28,
        "CON": 23,
        "INT": 2,
        "SAB": 21,
        "CAR": 18
      },
      "saves": {
        "SAB": 12,
        "CAR": 11
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
        "Trovão",
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Atordoado",
        "Caído",
        "Contido",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Costa",
        "Planície",
        "Colina",
        "Montanha",
        "Planar (Plano Elemental do Ar)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Ar",
          "desc": "Pode parar no espaço de inimigos e passar por espaços de 2,5 cm."
        },
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Temporal Vivo",
          "desc": "Sempre cercada por tempestade de (1d6+4)×1,5 km (parcialmente obscurecido, apaga chamas, Desv. em ataques à distância e Percepção auditiva)."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada Trovejante."
        },
        {
          "name": "Pancada Trovejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "6 m",
          "dmg": "4d6+9",
          "dmgType": "Trovão",
          "desc": "Ataque Corpo a Corpo: +16, alcance 6 m. Acerto: 23 (4d6 + 9) Trovão."
        },
        {
          "name": "Tempestade de Relâmpagos (Recarga 6)",
          "save": "DES CD 21",
          "dmg": "6d8",
          "dmgType": "Elétrico",
          "desc": "Criaturas a até 36 m: TR DES CD 21 ou 27 (6d8) Elétrico (metade em sucesso; falhando por 5+, Atordoada até fim do próximo turno)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move-se até seu deslocamento."
        },
        {
          "name": "Trovoada (2 Ações)",
          "cost": 2,
          "desc": "Relâmpago num ponto do solo sob o temporal (raio 1,5 m): TR DES CD 21 ou 16 (3d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Vendaval Bradante (3 Ações)",
          "cost": 3,
          "desc": "Linha de 90 m × 6 m: objetos sofrem 22 (4d10) Trovão; criaturas fazem TR DES CD 21 ou sofrem 22 (4d10) Trovão e são arremessadas 18 m (1d6 por 3 m em colisão)."
        }
      ],
      "lore": "Serpente elemental anciã de nuvens, vendaval e relâmpagos que carrega um temporal vivo de vários quilômetros de diâmetro."
    },
    {
      "id": "mpmm_zuggtmoy",
      "source": "MPMM",
      "priority": 2,
      "name": "Zuggtmoy",
      "en": "Zuggtmoy",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "23",
      "ac": 18,
      "hp": 304,
      "hpFormula": "32d10 + 128",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 15,
        "CON": 18,
        "INT": 20,
        "SAB": 19,
        "CAR": 24
      },
      "saves": {
        "DES": 9,
        "CON": 11,
        "SAB": 11
      },
      "skills": {
        "Percepção": 11
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 21",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Pseudópode."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Energia",
          "extraDmg": "2d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 15 (2d8 + 6) Energia mais 9 (2d8) Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 22, sem componentes materiais. À vontade: Detectar Magia, Localizar Animais ou Plantas. 3/dia cada: Crescimento de Plantas, Dissipar Magia, Emaranhar. 1/dia cada: Forma Etérea, Teleporte."
        }
      ],
      "bonusActions": [
        {
          "name": "Esporos de Infestação (3/Dia)",
          "save": "CON CD 19",
          "desc": "Esfera de 6 m (1 min): TR CON CD 19 ou infectado com Esporos de Zuggtmoy (repete a cada 24 h; 3 falhas matam e reanimam como Servo Esporo; imune 24h após passar)."
        },
        {
          "name": "Esporos de Controle Mental (Recarga 5–6)",
          "save": "SAB CD 19",
          "desc": "Esfera de 6 m (1 min): Humanoides e Bestas fazem TR SAB CD 19 ou ficam Enfeitiçados por 24 h (imune 24h após passar)."
        }
      ],
      "reactions": [
        {
          "name": "Servo Protetor",
          "desc": "Ao ser atingida por um ataque, faz uma criatura Enfeitiçada por ela a até 3 m receber o ataque em seu lugar."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar",
          "cost": 1,
          "desc": "Faz um ataque de Pseudópode."
        },
        {
          "name": "Exercer Vontade",
          "cost": 1,
          "desc": "Criatura Enfeitiçada visível usa Reação para mover-se e fazer um ataque com arma à escolha de Zuggtmoy."
        }
      ],
      "lairActions": [
        "Incitar Plantas (Iniciativa 20): até 4 Plantas aliadas visíveis usam Reação para mover e atacar.",
        "Invocar Fungo: cria 4 Esporos de Gás ou Fungos Violetas no covil por 1 h.",
        "Liberar Esporos: usa Esporos de Infestação ou Controle Mental centrado num fungo no covil."
      ],
      "lore": "A Rainha Demônio dos Fungos e Senhora da Decadência que domina mentes com esporos e transforma vivos em servos fúngicos."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_qorgeth",
      "source": "ToB",
      "priority": 4,
      "name": "Qorgeth, Lorde Demônio dos Vermes Devoradores",
      "en": "Qorgeth, Demon Lord of the Devouring Worm",
      "size": "Imenso",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "23",
      "ac": 21,
      "hp": 370,
      "hpFormula": "20d20 + 160",
      "initBonus": -2,
      "speed": {
        "walk": 15,
        "climb": 9,
        "burrow": 15
      },
      "attrs": {
        "FOR": 29,
        "DES": 6,
        "CON": 26,
        "INT": 9,
        "SAB": 19,
        "CAR": 18
      },
      "saves": {
        "DES": 5,
        "CON": 15,
        "SAB": 11,
        "CAR": 11
      },
      "skills": {
        "Percepção": 11
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Cego",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 36 m, Sentido Sísmico 36 m; Percepção passiva 21",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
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
          "name": "Escavador de Túneis",
          "desc": "Escava rocha sólida em velocidade normal deixando túnel de 4,5 m de diâmetro."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, dois de Esmagamento e um de Ferrão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d12+9",
          "dmgType": "Perfurante",
          "save": "DES CD 24",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 22 (2d12 + 9) Perfurante; Grande ou menor faz TR DES CD 24 ou Engolido (Cego, Contido, 16 [3d10] Necrótico/turno; sem limite de alvos; 50+ dano interno exige TR CON CD 20 para não regurgitar)."
        },
        {
          "name": "Esmagamento",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d10+9",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 20 (2d10 + 9) Concussão, Agarrado e Contido (CD 19; máx. 2 alvos)."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "4d6+9",
          "dmgType": "Perfurante",
          "extraDmg": "6d10 Veneno",
          "save": "CON CD 23",
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 23 (4d6 + 9) Perfurante mais 33 (6d10) Veneno e Envenenado 1 h (TR CON CD 23 metade sem envenenar; falha por 10+ também Paralisado)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19, sem componentes materiais ou somáticos. À vontade: Detectar Magia, Tentáculos Negros. 3/dia cada: Dissipar Magia, Medo, Praga de Insetos (vermes). 1/dia cada: Teleporte, Terremoto."
        }
      ],
      "legendaryActions": [
        {
          "name": "Guincho",
          "cost": 1,
          "desc": "Cone de 18 m: TR SAB CD 19 ou Amedrontado 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Rolamento Mortal (2 Ações)",
          "cost": 2,
          "desc": "Move metade do deslocamento e usa Esmagamento (dobro de dano automático em estruturas)."
        },
        {
          "name": "Devorar (3 Ações)",
          "cost": 3,
          "desc": "Faz um ataque de Mordida."
        }
      ],
      "lairActions": [
        "Labirinto Distorcido (Iniciativa 20): não-demônios tentando mover-se fazem TR CAR CD 15 ou andam metade do desloc. em direção aleatória.",
        "Desabamento: raio 6 m — TR DES CD 15 ou 18 (4d8) Concussão e Contido até fim do próx. turno.",
        "Emaranhado de Vermes: até três alvos a 18 m sofrem ataque +7 causando 14 (4d6) Perfurante."
      ],
      "lore": "O Príncipe Contorcente e Bocarra Pálida — verme abissal colossal cheio de vermes com rostos humanos que devora toda matéria viva."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_hriggala",
      "source": "ToB2",
      "priority": 5,
      "name": "Hriggala, Mandíbulas do Deus Insaciável",
      "en": "Hriggala, Jaws of the Unsated God",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "23",
      "ac": 19,
      "hp": 350,
      "hpFormula": "28d12 + 168",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 19,
        "CON": 23,
        "INT": 14,
        "SAB": 20,
        "CAR": 22
      },
      "saves": {
        "DES": 11,
        "CON": 13,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Atletismo": 14,
        "Intuição": 12,
        "Intimidação": 13,
        "Percepção": 12,
        "Furtividade": 11
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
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
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Tentáculo."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "4d10+7",
          "dmgType": "Concussão",
          "save": "CON CD 18",
          "desc": "Acerto: 31 (4d10 + 7) Concussão; TR CON CD 18 ou reduz PV máx. igualmente até descanso longo (0 PV máx. apaga qualquer vestígio físico)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 21 (+13 ataque), sem componentes materiais. À vontade: Confusão, Detectar Magia, Dissipar Magia. 3/dia cada: Tentáculos Negros, Malogro, Contágio, Criar Mortos-Vivos, Telecinese, Teleporte. 1/dia: Invisibilidade Maior."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move seu deslocamento sem provocar ataques de oportunidade."
        },
        {
          "name": "Fome Insaciável (2 Ações)",
          "cost": 2,
          "desc": "Alvo a 36 m faz TR SAB CD 20 ou é compelido a morder e devorar a criatura mais próxima (2d6+FOR Perfurante + 1d6 Necrótico em falha TR CON CD 14)."
        },
        {
          "name": "Conjurar Magia (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma de suas magias inatas."
        }
      ],
      "lore": "Lorde demônio da fome abissal e arauto do Deus Insaciável que incita canibalismo frenético e apaga vítimas da existência."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_iilarijil",
      "source": "ToB3",
      "priority": 6,
      "name": "Iilari'jil, o Fogo da Esperança Esquecida",
      "en": "Iilari'jil, the Fire of Forgotten Hope",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "23",
      "ac": 23,
      "hp": 333,
      "hpFormula": "29d10 + 174",
      "initBonus": 8,
      "speed": {
        "walk": 0,
        "fly": 45
      },
      "attrs": {
        "FOR": 26,
        "DES": 26,
        "CON": 23,
        "INT": 23,
        "SAB": 30,
        "CAR": 23
      },
      "saves": {
        "FOR": 15,
        "DES": 15,
        "CON": 13,
        "SAB": 17
      },
      "skills": {
        "História": 13,
        "Intuição": 17,
        "Intimidação": 13,
        "Percepção": 17,
        "Religião": 13
      },
      "resistances": [
        "Fogo",
        "Necrótico",
        "Veneno"
      ],
      "immunities": [
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Caído",
        "Inconsciente"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 27",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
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
          "name": "Percepção Divina / Monstro de Cerco",
          "desc": "Reconhece mentiras; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Punhos Radiantes ou três Rajadas Radiantes."
        },
        {
          "name": "Punhos Radiantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "3 m",
          "dmg": "5d6+8",
          "dmgType": "Concussão",
          "extraDmg": "6d8 Radiante",
          "desc": "Acerto: 25 (5d6 + 8) Concussão mais 27 (6d8) Radiante."
        },
        {
          "name": "Rajada Radiante",
          "atkType": "Mágico à Distância",
          "atkBonus": 13,
          "range": "45 m",
          "dmg": "5d8+6",
          "dmgType": "Radiante",
          "extraDmg": "4d6 Fogo",
          "desc": "Acerto: 28 (5d8 + 6) Radiante mais 14 (4d6) Fogo."
        },
        {
          "name": "Virar a Maré (Recarga 6)",
          "save": "DES CD 21",
          "dmg": "16d6",
          "dmgType": "Radiante",
          "desc": "Raio 6 m a 36 m: inimigos fazem TR DES CD 21 ou 56 (16d6) Radiante (metade em sucesso); aliados na área curam 28 (8d6) PV."
        },
        {
          "name": "Incitar à Ação (5/Dia)",
          "desc": "Até 4 aliados a 18 m somam 1d6 em 1 rolagem por turno durante 1 min."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 21, sem componentes materiais. À vontade: Comando, Orientação, Heroísmo, Ataque Certeiro. 3/dia cada: Velocidade, Viagem Planar."
        }
      ],
      "legendaryActions": [
        {
          "name": "Voar",
          "cost": 1,
          "desc": "Voa 22,5 m sem oportunidades."
        },
        {
          "name": "Conjurar / Escudo Celestial / Punhos Radiantes (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração, dá +4 CA a um alvo a 9 m até próx. turno, ou faz 1 Punhos Radiantes."
        },
        {
          "name": "Restaurar Vigor / Reviver (3 Ações)",
          "cost": 3,
          "desc": "Encerra condições em aliados a 4,5 m, ou revive morto há ≤1 min a 9 m com 10 (3d6) PV."
        }
      ],
      "lairActions": [
        {
          "name": "Terreno Adverso",
          "desc": "Raio 9 m a 36 m vira terreno difícil para inimigos."
        },
        {
          "name": "Explosão Cegante",
          "desc": "Inimigos em raio 6 m a 27 m: TR CON CD 21 ou Cegos 1 min."
        },
        {
          "name": "Bênção Luminosa",
          "desc": "Luz solar em 18 m (+18 m meia-luz), dissipa escuridão ≤6º círculo e torna armas aliadas mágicas por 1 rodada."
        }
      ],
      "lore": "Esfera solar de dezenas de braços de todas as espécies que surge subitamente em batalhas perdidas para romper cercos injustos."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_ancient_wasteland_dragon",
      "source": "CC",
      "priority": 7,
      "name": "Dragão das Terras Desoladas Ancião",
      "en": "Ancient Wasteland Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "23",
      "ac": 22,
      "hp": 333,
      "hpFormula": "18d20 + 144",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "burrow": 9,
        "climb": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 28,
        "DES": 10,
        "CON": 26,
        "INT": 16,
        "SAB": 15,
        "CAR": 19
      },
      "saves": {
        "DES": 7,
        "CON": 15,
        "SAB": 9,
        "CAR": 11
      },
      "skills": {
        "Percepção": 9,
        "Furtividade": 7
      },
      "immunities": [
        "Energia"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 19",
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
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d10+9",
          "dmgType": "Perfurante",
          "desc": "Acerto: 20 (2d10 + 9) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d6+9",
          "dmgType": "Cortante",
          "desc": "Acerto: 16 (2d6 + 9) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d8+9",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (2d8 + 9) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 20",
          "desc": "Raio 36 m: TR SAB CD 20 ou Amedrontado 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro de Energia Distorcida (Recarga 5–6)",
          "save": "DES CD 20",
          "dmg": "20d8",
          "dmgType": "Energia",
          "desc": "Linha 27×1,5 m: TR DES CD 20 ou 90 (20d8) Energia (metade em sucesso)."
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
          "desc": "Raio 4,5 m: TR DES CD 20 ou 16 (2d6 + 9) Concussão e Caído, depois voa 12 m."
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
      "lore": "Ancião ancestral dos ermos mágicos cuja fúria contra arcanistas se expressa num feixe de energia capaz de pulverizar legiões."
    },
    /* === ADENDO FINAL ToB3: Ancient Sand Dragon === */
    {
      "id": "tob3_ancient_sand_dragon",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragão de Areia Ancião",
      "en": "Ancient Sand Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "23",
      "ac": 21,
      "hp": 507,
      "hpFormula": "26d20 + 234",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "burrow": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 27,
        "DES": 12,
        "CON": 29,
        "INT": 16,
        "SAB": 20,
        "CAR": 18
      },
      "saves": {
        "DES": 9,
        "CON": 17,
        "SAB": 13,
        "CAR": 12
      },
      "skills": {
        "Natureza": 11,
        "Percepção": 21,
        "Furtividade": 9
      },
      "resistances": [
        "Perfurante"
      ],
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 31",
      "languages": "Comum, Dracônico, Terran",
      "habitats": [
        "Deserto",
        "Costa"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Camuflagem na Areia",
          "desc": "Vantagem em testes de Destreza (Furtividade) para se esconder em terreno arenoso."
        },
        {
          "name": "Natureza Arenosa",
          "desc": "Infundido com poder elemental, precisa apenas da metade da quantidade de ar, comida e água que um dragão comum do seu tamanho."
        },
        {
          "name": "Areia Urticante",
          "desc": "Na primeira vez em que acerta um alvo com um ataque de arma corpo a corpo, o alvo deve passar em TR CON CD 25 ou sofrer Desvantagem em jogadas de ataque e testes de habilidade até o fim do seu próximo turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa sua Presença Aterradora e depois faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d10+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 19 (2d10 + 8) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d6+8",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (2d6 + 8) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "6 m",
          "dmg": "2d8+8",
          "dmgType": "Cortante",
          "desc": "Acerto: 17 (2d8 + 8) Cortante."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 20",
          "desc": "Criaturas escolhidas em 36 m cientes dele: TR SAB CD 20 ou Amedrontadas por 1 min (repete no fim do turno; imune 24 h após passar)."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES/CON CD 25",
          "dmg": "8d10+8d10",
          "dmgType": "Perfurante",
          "desc": "Cone 27 m, escolhe: Rajada de Areia (TR DES CD 25 ou 44 [8d10] Perfurante + 44 [8d10] Fogo, metade em sucesso; falhar por 5+ causa 1 nível de Exaustão por desidratação) ou Areia Cegante (TR CON CD 25 ou Cego por 1 min; ação limpa os olhos)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar",
          "cost": 1,
          "desc": "Faz um teste de Sabedoria (Percepção)."
        },
        {
          "name": "Ataque de Cauda",
          "cost": 1,
          "desc": "Faz um ataque de Cauda."
        },
        {
          "name": "Ataque de Asas (2 Ações)",
          "cost": 2,
          "desc": "Raio 4,5 m: TR DES CD 24 ou 15 (2d6 + 8) Concussão e Caído; depois pode voar até metade do seu deslocamento de voo (12 m)."
        }
      ],
      "lairActions": [
        {
          "name": "Criar Dolina",
          "desc": "Sob 1 alvo visível em 36 m: TR DES CD 15 ou Caído e enterrado (sem escavação fica Contido, sem respirar e sem levantar; ação FOR CD 15 desenterra a 1,5 m Caído)."
        },
        {
          "name": "Evaporar Líquido",
          "desc": "Evapora até 3,8 L em recipiente visível em 36 m (mágico não carregado: TR CON CD 15 +2/raridade acima de comum; carregado: portador faz TR DES CD 15)."
        },
        {
          "name": "Muralha de Areia",
          "desc": "Em superfície sólida a 36 m (até 18 m × 3 m × 1,5 m, bloqueia visão, 1 min; cada 3 m tem CA 10, 20 PV, imune a Necrótico/Veneno/Psíquico/Radiante; quem estiver no espaço faz TR DES CD 15 ou é empurrado 1,5 m)."
        }
      ],
      "lore": "Soberano solitário e rabugento dos desertos envolto em areia rodopiante que esculpe torres espirais e réplicas de cidades destruídas em seu covil e guarda ruínas de impérios soterrados."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_23_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
