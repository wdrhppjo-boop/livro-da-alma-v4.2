/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 13
   Arquivo: data/monstros/nd-13.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_13_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_adult_brass_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Latão Adulto",
      "en": "Adult Brass Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Caótico e Bom",
      "cr": "13",
      "crLair": "14",
      "ac": 18,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": 10,
      "speed": {
        "walk": 12,
        "burrow": 9,
        "fly": 24
      },
      "attrs": {
        "FOR": 23,
        "DES": 10,
        "CON": 21,
        "INT": 14,
        "SAB": 13,
        "CAR": 17
      },
      "saves": {
        "DES": 5,
        "SAB": 6
      },
      "skills": {
        "História": 7,
        "Percepção": 11,
        "Persuasão": 8,
        "Furtividade": 5
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro do Sono ou por Conjuração para lançar Raio Ardente."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d10+6",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Fogo",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 17 (2d10 + 6) Cortante mais 4 (1d8) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "10d8",
          "dmgType": "Fogo",
          "desc": "TR DES CD 18, linha de 18 m por 1,5 m. Falha: 45 (10d8) Fogo (metade em sucesso)."
        },
        {
          "name": "Sopro do Sono",
          "save": "CON CD 18",
          "desc": "TR CON CD 18, cone de 18 m. Falha: Incapacitado até o fim do próximo turno, quando repete o TR. 2ª Falha: Inconsciente por 10 minutos (termina com dano ou ação para acordar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 16), sem componentes materiais. À vontade: Detectar Magia, Ilusão Menor, Raio Ardente, Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração), Falar com Animais. 1/dia cada: Detectar Pensamentos, Controlar o Clima."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Luz Ardente",
          "desc": "Usa Conjuração para lançar Raio Ardente."
        },
        {
          "name": "Bote",
          "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
        },
        {
          "name": "Areias Escaldantes",
          "save": "DES CD 16",
          "dmg": "6d8",
          "dmgType": "Fogo",
          "desc": "TR DES CD 16, criatura visível a até 36 m. Falha: 27 (6d8) Fogo e deslocamento reduzido à metade até o fim do próximo turno dela (1/rodada)."
        }
      ],
      "lair": "Miragens (no covil, lança Imagem Maior a até 1,5 km sem precisar ver o local); Água Refrescante (água a 1,5 km dá 2d4 PV temporários e alerta o dragão).",
      "lore": "Guardiões de conhecimento e redes de contatos que combatem mentiras e compartilham sabedoria."
    },
    {
      "id": "mm24_beholder",
      "source": "MM2024",
      "priority": 1,
      "name": "Observador",
      "en": "Beholder",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "13",
      "crLair": "14",
      "ac": 18,
      "hp": 190,
      "hpFormula": "20d10 + 80",
      "initBonus": 12,
      "speed": {
        "walk": 1.5,
        "fly": 12,
        "hover": true
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 18,
        "INT": 17,
        "SAB": 15,
        "CAR": 17
      },
      "saves": {
        "CON": 9,
        "SAB": 7
      },
      "skills": {
        "Percepção": 12
      },
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 22",
      "languages": "Dialeto Obscuro, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "O observador usa Raios Oculares três vezes."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 13 (3d6 + 3) Perfurante."
        },
        {
          "name": "Raios Oculares",
          "desc": "Dispara aleatoriamente 1 raio (1d10, rerrole repetidos no turno) contra alvo visível a até 36 m (CD 16): 1-Enfeitiçar (SAB, 13 [3d8] Psíquico + Enfeitiçado 1h); 2-Paralisante (CON, Paralisado 1 min, repete fim do turno); 3-Medo (SAB, 14 [4d6] Psíquico + Amedrontado 1 turno); 4-Lentidão (CON, 18 [4d8] Necrótico + ½ desloc., sem Reação, ação ou ação bônus 1 turno); 5-Enervação (CON, 13 [3d8] Veneno + Envenenado e sem cura 1 turno); 6-Telecinético (FOR, move 9 m + Contido 1 turno); 7-Sono (SAB, Inconsciente 1 min); 8-Petrificação (CON, 1ª falha Contido, 2ª falha Petrificado); 9-Desintegração (DES, 36 [8d8] Energia; 0 PV vira pó); 10-Morte (DES, 55 [10d10] Necrótico; 0 PV morre)."
        }
      ],
      "bonusActions": [
        {
          "name": "Cone Antimagia",
          "desc": "O olho central emite uma onda antimagia em cone de 45 m até o início do próximo turno do observador (como Campo Antimagia; afeta também os próprios Raios Oculares)."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Abocanhar",
          "desc": "Faz dois ataques de Mordida."
        },
        {
          "name": "Olhar Fixo",
          "desc": "Usa Raios Oculares uma vez."
        }
      ],
      "lair": "Escopofobia (Descanso Curto a 1,5 km exige TR SAB CD 13 ou não tem efeito); Terreno Distorcido (rolar 1 em um Teste d20 a 1,5 km derruba Caído).",
      "lore": "Tiranos oculares paranoicos e megalomaníacos que dominam o Subterrâneo com seu olho antimagia e dez raios letais."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_nalfeshnee",
      "source": "MM 2024",
      "priority": 1,
      "name": "Nalfeshnee",
      "en": "Nalfeshnee",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 18,
      "hp": 184,
      "hpFormula": "16d10 + 96",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "fly": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 22,
        "INT": 19,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "CON": 11,
        "INT": 9,
        "SAB": 6,
        "CAR": 7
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
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 11",
      "languages": "Abissal; telepatia 36 m",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Restauração Demoníaca",
          "desc": "Se morrer fora do Abismo, dissolve-se em icor e ganha novo corpo instantaneamente no Abismo com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Energia",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 16 (2d10 + 5) Cortante mais 11 (2d10) Energia."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se até 36 m para um espaço desocupado que possa ver."
        }
      ],
      "bonusActions": [
        {
          "name": "Nimbo de Horror (Recarga 5–6)",
          "save": "SAB CD 15",
          "dmg": "8d6",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 15, emanação de 4,5 m. Falha: 28 (8d6) Psíquico e Amedrontado por 1 min (termina ao sofrer dano ou terminar turno fora da linha de visão). Sucesso: imune por 24 horas."
        }
      ],
      "reactions": [
        {
          "name": "Perseguição",
          "desc": "Gatilho: outra criatura visível termina seu movimento a até 36 m. Usa Teleporte para um espaço a até 3 m da criatura."
        }
      ],
      "lore": "Demônios grotescos e ambiciosos que aterrorizam subordinados com visões do Abismo e almejam tornar-se lordes demoníacos."
    },
    {
      "id": "mm24_rakshasa",
      "source": "MM 2024",
      "priority": 1,
      "name": "Rakshasa",
      "en": "Rakshasa",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "13",
      "ac": 17,
      "hp": 221,
      "hpFormula": "26d8 + 104",
      "initBonus": 8,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 17,
        "CON": 18,
        "INT": 13,
        "SAB": 16,
        "CAR": 20
      },
      "skills": {
        "Enganação": 10,
        "Intuição": 8,
        "Percepção": 8
      },
      "vulnerabilities": [
        "Perfurante de armas empunhadas por criaturas sob efeito da magia Bênção"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 18",
      "languages": "Comum, Infernal",
      "habitats": [
        "Planos (Nove Infernos)",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia Maior",
          "desc": "Passa automaticamente em TR contra magias e efeitos mágicos, e jogadas de ataque de magias erram automaticamente. Sem sua permissão, nenhuma magia pode observá-lo remotamente ou detectar seus pensamentos, tipo ou alinhamento."
        },
        {
          "name": "Restauração Infernal",
          "desc": "Se morrer fora dos Nove Infernos, vira icor e ganha novo corpo instantaneamente nos Nove Infernos com todos os PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Toque Amaldiçoado."
        },
        {
          "name": "Toque Amaldiçoado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "3d12 Necrótico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante mais 19 (3d12) Necrótico, e o alvo fica amaldiçoado (não ganha benefícios de Descansos Curtos ou Longos)."
        },
        {
          "name": "Comando Funesto (Recarga 5–6)",
          "save": "SAB CD 18",
          "dmg": "8d6",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 18, cada inimigo em emanação de 9 m. Falha: 28 (8d6) Psíquico e fica Amedrontado e Incapacitado até o início do próximo turno do rakshasa."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 18), sem componentes materiais. À vontade: Detectar Magia, Detectar Pensamentos, Disfarçar-se, Mãos Mágicas, Ilusão Menor. 1/dia cada: Voo, Invisibilidade, Imagem Maior, Viagem Planar."
        }
      ],
      "lore": "Corruptores manipuladores de mãos invertidas, quase invulneráveis à magia, que se infiltram na alta sociedade."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_adult_white_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Branco Adulto",
      "en": "Adult White Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 18,
      "hp": 200,
      "hpFormula": "16d12 + 96",
      "initBonus": 10,
      "speed": {
        "walk": 12,
        "burrow": 9,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 10,
        "CON": 22,
        "INT": 8,
        "SAB": 12,
        "CAR": 12
      },
      "saves": {
        "DES": 5,
        "SAB": 6
      },
      "skills": {
        "Percepção": 11,
        "Furtividade": 5
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Caminhar no Gelo",
          "desc": "Move-se e escala superfícies geladas sem testes; terreno difícil de gelo ou neve não custa movimento extra."
        },
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Frio",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 13 (2d6 + 6) Cortante mais 4 (1d8) Frio."
        },
        {
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "CON CD 19",
          "dmg": "12d8",
          "dmgType": "Frio",
          "desc": "TR CON CD 19, cone de 18 m. Falha: 54 (12d8) Frio (metade em sucesso)."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Explosão Congelante",
            "save": "CON CD 14",
            "dmg": "2d6",
            "dmgType": "Frio",
            "desc": "TR CON CD 14, esfera de 9 m de raio a até 36 m. Falha: 7 (2d6) Frio e deslocamento cai a 0 até o fim do próximo turno dele (1/rodada)."
          },
          {
            "name": "Presença Aterradora",
            "desc": "Lança Medo sem componentes materiais usando Carisma (CD 14) (1/rodada)."
          },
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          }
        ]
      },
      "lair": {
        "desc": "Cavernas de gelo e pedra no extremo ártico (ND 14 / 11.500 XP no covil).",
        "regionEffects": [
          "Frio Glacial: frio extremo e água congelante em até 1,5 km.",
          "Penumbra Glacial: neblina gelada deixa 1,5 km levemente obscurecido; terminar Descanso Longo exige TR CON CD 15 ou perde 3 m de deslocamento por 1 hora."
        ]
      },
      "lore": "Predadores supremos das extensões árticas que enterram seus troféus sob camadas de gelo."
    },
    {
      "id": "mm24_shadow_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão das Sombras",
      "en": "Shadow Dragon",
      "size": "Enorme ou Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 16,
      "hp": 189,
      "hpFormula": "18d12 + 72",
      "initBonus": 14,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 21,
        "DES": 19,
        "CON": 18,
        "INT": 14,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "DES": 9,
        "SAB": 6
      },
      "skills": {
        "Percepção": 11,
        "Furtividade": 14
      },
      "resistances": [
        "Em meia-luz ou escuridão: todo dano exceto Energia, Psíquico e Radiante"
      ],
      "immunities": [
        "Necrótico"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Planos (Pendor das Sombras)",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Sombra Viva",
          "desc": "Em meia-luz ou escuridão, tem Resistência a qualquer dano que não seja Energia, Psíquico ou Radiante."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 12 (2d6 + 5) Cortante mais 3 (1d6) Necrótico."
        },
        {
          "name": "Sopro das Sombras (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "10d6",
          "dmgType": "Necrótico",
          "desc": "TR DES CD 17, cone de 18 m. Falha: 35 (10d6) Necrótico (metade em sucesso). Humanoide reduzido a 0 PV morre e ergue-se como Sombra sob controle do dragão, agindo logo após ele."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Sombria",
          "desc": "Em meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          },
          {
            "name": "Véu das Sombras",
            "dmg": "3d6",
            "dmgType": "Necrótico",
            "desc": "Usa Furtividade Sombria e uma criatura à escolha visível a até 3 m sofre 10 (3d6) Necrótico (1/rodada)."
          }
        ]
      },
      "lair": {
        "desc": "Ruínas amaldiçoadas, Subterrâneo e Pendor das Sombras (ND 14 / 11.500 XP no covil).",
        "regionEffects": [
          "Sufusão de Energia Negativa: a até 1,5 km, qualquer cura mágica de PV reduz o total curado em 1d10.",
          "Sombras Sufocantes: a até 1,5 km, efeitos de luz plena criam meia-luz e criaturas têm Vantagem em Furtividade."
        ]
      },
      "lore": "Dragões maculados pela escuridão que assombram ruínas sem luz e acumulam tesouros mórbidos."
    },
    {
      "id": "mm24_storm_giant",
      "source": "MM 2024",
      "priority": 1,
      "name": "Gigante da Tempestade",
      "en": "Storm Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "13",
      "ac": 16,
      "hp": 230,
      "hpFormula": "20d12 + 100",
      "initBonus": 7,
      "speed": {
        "walk": 15,
        "fly": 7.5,
        "hover": true,
        "swim": 15
      },
      "attrs": {
        "FOR": 29,
        "DES": 14,
        "CON": 20,
        "INT": 16,
        "SAB": 20,
        "CAR": 18
      },
      "saves": {
        "FOR": 14,
        "CON": 10,
        "SAB": 10,
        "CAR": 9
      },
      "skills": {
        "Arcanismo": 8,
        "Atletismo": 14,
        "História": 8,
        "Percepção": 10
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Elétrico",
        "Trovejante"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 9 m; Percepção passiva 20",
      "languages": "Comum, Gigante",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada da Tempestade ou Raio Trovejante em qualquer combinação."
        },
        {
          "name": "Espada da Tempestade",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "4d6+9",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Elétrico",
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 23 (4d6 + 9) Cortante mais 13 (3d8) Elétrico."
        },
        {
          "name": "Raio Trovejante",
          "atkType": "À Distância",
          "atkBonus": 14,
          "range": "150 m",
          "dmg": "2d12+9",
          "dmgType": "Elétrico",
          "desc": "Ataque à Distância: +14, alcance 150 m. Acerto: 22 (2d12 + 9) Elétrico, e o alvo fica Cego e Surdo até o início do próximo turno do gigante."
        },
        {
          "name": "Tempestade de Relâmpagos (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "10d10",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 18, cilindro de 3 m de raio e 12 m de altura a até 150 m. Falha: 55 (10d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 18), sem componentes materiais. À vontade: Detectar Magia, Luz. 1/dia: Controlar o Clima."
        }
      ],
      "lore": "Os mais altos e sábios gigantes, senhores de castelos nas nuvens e palácios abissais que leem presságios e dominam tempestades."
    },
    {
      "id": "mm24_ultroloth",
      "source": "MM 2024",
      "priority": 1,
      "name": "Ultroloth",
      "en": "Ultroloth",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Yugoloth",
      "alignment": "Neutro e Mau",
      "cr": "13",
      "ac": 19,
      "hp": 221,
      "hpFormula": "26d8 + 104",
      "initBonus": 8,
      "speed": {
        "walk": 9,
        "fly": 18,
        "hover": true
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 18,
        "INT": 19,
        "SAB": 15,
        "CAR": 18
      },
      "skills": {
        "Enganação": 9,
        "Percepção": 7,
        "Furtividade": 8
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 17",
      "languages": "Abissal, Infernal; telepatia 36 m",
      "habitats": [
        "Planos (Planos Inferiores)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Restauração Infernal",
          "desc": "Se morrer fora de Gehenna, dissolve-se em icor e ganha novo corpo instantaneamente em Gehenna com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Hipnótico e faz dois ataques de Chicote Mercurial."
        },
        {
          "name": "Chicote Mercurial",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "6d6+4",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 25 (6d6 + 4) Energia, e o ultroloth pode teleportar o alvo até 3 m para espaço desocupado visível no chão."
        },
        {
          "name": "Olhar Hipnótico",
          "save": "SAB CD 17",
          "dmg": "3d6",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 17, cone de 9 m. Falha: 10 (3d6) Psíquico e Atordoado até o início do próximo turno do ultroloth. Sucesso: imune por 24 horas."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 17), sem componentes materiais. À vontade: Alterar-se, Clarividência, Detectar Magia. 1/dia cada: Porta Dimensional, Bola de Fogo (5º círculo), Muralha de Fogo."
        }
      ],
      "bonusActions": [
        {
          "name": "Astúcia Infernal (Recarga 4–6)",
          "desc": "Lança Dissipar Magia, Invisibilidade (pessoal), Passo Nebuloso ou Sugestão sem componentes materiais usando Inteligência."
        }
      ],
      "lore": "Senhores manipuladores dos yugoloths que orquestram conspirações planares e vendem exércitos mercenários."
    },
    {
      "id": "mm24_vampire",
      "source": "MM 2024",
      "priority": 1,
      "name": "Vampiro",
      "en": "Vampire",
      "size": "Médio ou Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "13",
      "ac": 16,
      "hp": 195,
      "hpFormula": "23d8 + 92",
      "initBonus": 14,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 18,
        "CON": 18,
        "INT": 17,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 9,
        "CON": 9,
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 9
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Fuga Nebulosa",
          "desc": "Ao cair a 0 PV fora do local de repouso, vira névoa (ou é destruído se não puder). Precisa alcançar o local de repouso em 2 horas; lá fica Paralisado até recuperar 1 PV após 1 hora."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Fraqueza Vampírica",
          "desc": "Proibição (sem convite); Água Corrente (20 Ácido); Estaca no Coração (Paralisado se perfurado Incapacitado no repouso); Luz Solar (20 Radiante e Desvantagem em ataques e testes)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos (Apenas Forma de Vampiro)",
          "desc": "Faz dois ataques de Golpe Tumular e usa Mordida."
        },
        {
          "name": "Golpe Tumular (Apenas Forma de Vampiro)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 8 (1d8 + 4) Concussão mais 7 (2d6) Necrótico; se Grande ou menor, fica Agarrado (CD 14) por uma de duas mãos."
        },
        {
          "name": "Mordida (Forma de Morcego ou Vampiro)",
          "save": "CON CD 17",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Necrótico",
          "desc": "TR CON CD 17, criatura a até 1,5 m voluntária, Agarrada, Incapacitada ou Contida. Falha: 6 (1d4 + 4) Perfurante mais 13 (3d8) Necrótico; PV máximo reduz pelo Necrótico e o vampiro recupera a mesma quantidade. Humanoide morto e sepultado ergue-se como Cria Vampírica no pôr do sol seguinte."
        }
      ],
      "bonusActions": [
        {
          "name": "Encantar (Recarga 5–6)",
          "desc": "Lança Enfeitiçar Pessoa (CAR CD 17, sem componentes) por 24 horas; o alvo aceita a Mordida voluntariamente (dano não quebra a magia) e não percebe ter sido encantado."
        },
        {
          "name": "Mudar de Forma",
          "desc": "Fora de luz solar ou água corrente, transforma-se em morcego Miúdo (1,5 m, voo 9 m) ou nuvem de névoa Média (1,5 m, voo 6 m [pairar], Resistência a todo dano exceto luz solar), ou retorna à forma de vampiro."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Sedução",
            "desc": "Lança Comando sem componentes usando Carisma (CD 17) (1/rodada)."
          },
          {
            "name": "Golpe Imortal",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Golpe Tumular."
          }
        ]
      },
      "lair": {
        "desc": "Criptas ocultas, castelos e mansões sombrias (ND 14 / 11.500 XP no covil).",
        "regionEffects": [
          "Filhos da Noite: do crepúsculo ao amanhecer, Bestas Médias ou menores a até 1,5 km ficam Enfeitiçadas pelo vampiro.",
          "Sombras Ameaçadoras: terminar Descanso Curto a até 1,5 km exige TR SAB CD 15 ou não ganha benefício.",
          "Névoas: área a até 1,5 km fica levemente obscurecida por neblina persistente (vampiro e escolhidos imunes)."
        ]
      },
      "lore": "Senhores imortais da noite que manipulam sociedades por gerações e dominam mentes mortais."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_devourer",
      "source": "MPMM",
      "priority": 2,
      "name": "Devorador",
      "en": "Devourer",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 16,
      "hp": 189,
      "hpFormula": "18d10 + 90",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 20,
        "INT": 13,
        "SAB": 10,
        "CAR": 16
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra e pode usar Encarcerar Alma ou Dilacerar Alma (se disponível)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "6d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante mais 21 (6d6) Necrótico."
        },
        {
          "name": "Encarcerar Alma",
          "desc": "Humanoide vivo visível a até 9 m com 0 PV é teleportado para sua caixa torácica (Contido, Desvantagem em TR contra morte; máx. 1). Se morrer lá dentro, devorador recupera 25 PV, recarrega Dilacerar Alma e o regurgita no próximo turno (Ação Bônus) como Zumbi (≤2 DV), Carniçal (3–5 DV) ou Inumano (6+ DV)."
        },
        {
          "name": "Dilacerar Alma (Recarga 6)",
          "save": "CON CD 18",
          "dmg": "8d10",
          "dmgType": "Necrótico",
          "desc": "Raio de 6 m centrado em si: TR CON CD 18 ou 44 (8d10) Necrótico (metade em sucesso)."
        }
      ],
      "lore": "Demônio transformado por Orcus em um morto-vivo esquelético de caixa torácica oca que aprisiona almas e gera hordas de mortos-vivos."
    },
    {
      "id": "mpmm_drow_arachnomancer",
      "source": "MPMM",
      "priority": 2,
      "name": "Drow Aracnomante",
      "en": "Drow Arachnomancer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 15,
      "hp": 162,
      "hpFormula": "25d8 + 50",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 17,
        "CON": 14,
        "INT": 19,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "CON": 7,
        "INT": 9,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 9,
        "Furtividade": 8,
        "Natureza": 9,
        "Percepção": 7
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Élfico, Subcomum, pode falar com aranhas",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Andar na Teia",
          "desc": "Ignora restrições de movimento causadas por teias."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mordida, Toque Venenoso ou Teia; pode substituir um por Conjuração."
        },
        {
          "name": "Mordida (Forma de Aranha)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante; TR CON CD 15 ou 31 (7d8) Veneno (metade em sucesso; caindo a 0 PV fica estável, Envenenado e Paralisado por 1 h)."
        },
        {
          "name": "Toque Venenoso (Forma Humanoide)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "10d6",
          "dmgType": "Veneno",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 35 (10d6) Veneno."
        },
        {
          "name": "Teia (Forma de Aranha; Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9/18 m",
          "desc": "Ataque à Distância: +8. Acerto: Contido (ação FOR CD 15 ou destruir teia CA 10, 5 PV, Vuln. Fogo)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 17, sem componentes materiais. À vontade: Luzes Dançantes, Mãos Mágicas. 1/dia cada: Escuridão, Dissipar Magia, Fogo das Fadas, Forma Etérea, Invisibilidade, Praga de Insetos, Voo."
        }
      ],
      "bonusActions": [
        {
          "name": "Alterar Forma (Recarga DC/DL)",
          "desc": "Transforma-se por até 1 h em aranha Grande (mantém estatísticas, fala e conjuração; equipamento se funde)."
        }
      ],
      "lore": "Conjurador drow devotado a Lolth que canaliza magia dos Poços das Teias Demoníacas e se transforma em aranha gigante."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_the_angry",
      "source": "MPMM",
      "priority": 2,
      "name": "Jurado da Angústia Raivoso",
      "en": "The Angry",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "13",
      "ac": 18,
      "hp": 255,
      "hpFormula": "30d8 + 120",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 19,
        "INT": 8,
        "SAB": 13,
        "CAR": 6
      },
      "skills": {
        "Percepção": 11
      },
      "resistances": [
        "Concussão/Perfurante/Cortante sob meia-luz ou escuridão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 21",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Duas Cabeças",
          "desc": "Vantagem em TR contra Amedrontado, Atordoado, Cego, Enfeitiçado, Surdo ou Inconsciente."
        },
        {
          "name": "Raiva Crescente",
          "desc": "Ao sofrer dano de outra criatura, ganha Vantagem em ataques e +19 (3d12) Psíquico no 1º Gancho do próximo turno; se ninguém o feriu desde seu último turno, ataca com Desvantagem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Gancho."
        },
        {
          "name": "Gancho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d12+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 16 (2d12 + 3) Perfurante."
        }
      ],
      "lore": "Monstro bicéfalo nascido da fúria do Sombral que se fortalece quando atacado e enfraquece se ignorado."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_narzugon",
      "source": "MPMM",
      "priority": 2,
      "name": "Narzugon",
      "en": "Narzugon",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "13",
      "ac": 20,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 17,
        "INT": 16,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "DES": 5,
        "CON": 8,
        "CAR": 9
      },
      "skills": {
        "Percepção": 12
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 22",
      "languages": "Comum, Infernal, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Arreio Infernal",
          "desc": "Usa esporas mágicas para convocar seu companheiro Pesadelo com uma ação."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lança do Fogo Infernal e usa Comando Infernal ou Comando Aterrorizante."
        },
        {
          "name": "Lança do Fogo Infernal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "1d12+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d10 Fogo",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 11 (1d12 + 5) Perfurante mais 16 (3d10) Fogo (criatura mortal morta renasce como Lêmure em Avernus em 1d4 h)."
        },
        {
          "name": "Comando Infernal",
          "desc": "Aliados a até 18 m ficam imunes a Enfeitiçado e Amedrontado até o fim do próximo turno."
        },
        {
          "name": "Comando Aterrorizante",
          "save": "CAR CD 17",
          "desc": "Não-corruptores a até 18 m: TR CAR CD 17 ou Amedrontados por 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Cura (1/Dia)",
          "desc": "O narzugon ou uma criatura tocada recupera 100 PV."
        }
      ],
      "lore": "Paladino corrompido transformado em cavaleiro infernal que monta um Pesadelo e ceifa almas com sua lança de fogo infernal."
    },
    {
      "id": "mpmm_neothelid",
      "source": "MPMM",
      "priority": 2,
      "name": "Neotelídeo",
      "en": "Neothelid",
      "size": "Imenso",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 16,
      "hp": 232,
      "hpFormula": "15d20 + 75",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 27,
        "DES": 7,
        "CON": 21,
        "INT": 3,
        "SAB": 16,
        "CAR": 12
      },
      "saves": {
        "INT": 1,
        "SAB": 8,
        "CAR": 6
      },
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sentido de Criatura",
          "desc": "Sente distância, direção e valor de INT de criaturas com INT 4+ em 1,5 km."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "3d8+8",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Psíquico",
          "save": "FOR CD 18",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 21 (3d8 + 8) Concussão mais 11 (2d10) Psíquico; alvo Grande ou menor faz TR FOR CD 18 ou é Engolido (Cego, Contido, Cobertura Total, 21 [6d6] Ácido no início do turno; 30+ dano interno força TR CON CD 18 para regurgitar)."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "10d6",
          "dmgType": "Ácido",
          "desc": "Cone de 18 m: TR DES CD 18 ou 35 (10d6) Ácido (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata (Psiônico)",
          "desc": "Sabedoria, CD 16, sem componentes. À vontade: Levitação. 1/dia cada: Confusão, Enfraquecer Intelecto, Telecinese."
        }
      ],
      "lore": "Verme aberrante colossal nascido de um girino ilitíde canibal sobrevivente após o colapso de uma colônia de devoradores de mentes."
    },
    {
      "id": "mpmm_star_spawn_seer",
      "source": "MPMM",
      "priority": 2,
      "name": "Prole Estelar Vidente",
      "en": "Star Spawn Seer",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "13",
      "ac": 17,
      "hp": 153,
      "hpFormula": "18d8 + 72",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 18,
        "INT": 22,
        "SAB": 19,
        "CAR": 16
      },
      "saves": {
        "DES": 6,
        "INT": 11,
        "SAB": 9,
        "CAR": 8
      },
      "skills": {
        "Percepção": 9
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Comum, Dialeto Obscuro, Subcomum",
      "habitats": [
        "Montanha",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Movimento Fora de Fase",
          "desc": "Atravessa criaturas e objetos sem provocar ataques de oportunidade, causando 5 (1d10) Psíquico por criatura atravessada (1/turno); sofre 5 (1d10) Energia se terminar turno em objeto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cajado Cometa ou Orbe Psíquico."
        },
        {
          "name": "Cajado Cometa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "1d8+6",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Psíquico",
          "save": "CON CD 19",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 10 (1d8 + 6) Concussão mais 18 (4d8) Psíquico; TR CON CD 19 ou Incapacitado até o fim do próximo turno."
        },
        {
          "name": "Orbe Psíquico",
          "atkType": "Mágico à Distância",
          "atkBonus": 11,
          "range": "36 m",
          "dmg": "5d10",
          "dmgType": "Psíquico",
          "desc": "Ataque Mágico à Distância: +11, alcance 36 m. Acerto: 27 (5d10) Psíquico."
        },
        {
          "name": "Colapsar Distância (Recarga 6)",
          "save": "SAB CD 19",
          "dmg": "6d12",
          "dmgType": "Psíquico",
          "desc": "Criatura visível a até 9 m: TR SAB CD 19 ou é teleportada até 18 m e todas as criaturas a até 3 m do ponto original sofrem 39 (6d12) Psíquico (em sucesso, alvo sofre 19 [3d12] Psíquico sem teleporte)."
        }
      ],
      "reactions": [
        {
          "name": "Dobrar Espacial",
          "desc": "Se um ataque fosse atingi-la, troca de lugar com outra Prole Estelar visível a até 18 m, que recebe o ataque."
        }
      ],
      "lore": "Sacerdote alienígena líder de cultos dos Males Antigos que dobra o espaço e atravessa matéria sólida."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_dire_troll",
      "source": "MPMM",
      "priority": 2,
      "name": "Troll Atroz",
      "en": "Dire Troll",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 15,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 15,
        "CON": 21,
        "INT": 9,
        "SAB": 11,
        "CAR": 5
      },
      "saves": {
        "SAB": 5,
        "CAR": 2
      },
      "skills": {
        "Percepção": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 20",
      "languages": "Gigante",
      "habitats": [
        "Ártico",
        "Floresta",
        "Colina",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início do turno (5 PV se sofreu Ácido/Fogo); só morre se atingido a 0 PV por ataque que cause 10+ Ácido ou Fogo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e quatro de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "1d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Veneno",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 10 (1d8 + 6) Perfurante mais 5 (1d10) Veneno."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d6+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 16 (3d6 + 6) Cortante."
        },
        {
          "name": "Redemoinho de Garras (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "8d10",
          "dmgType": "Cortante",
          "desc": "Criaturas a até 3 m: TR DES CD 19 ou 44 (8d10) Cortante (metade em sucesso)."
        }
      ],
      "lore": "Colosso canibal que cresceu a proporções monstruosas enxertando braços, olhos e carne de outros trolls no próprio corpo."
    },
    {
      "id": "mpmm_wastrilith",
      "source": "MPMM",
      "priority": 2,
      "name": "Wastrilith",
      "en": "Wastrilith",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 18,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "swim": 24
      },
      "attrs": {
        "FOR": 19,
        "DES": 18,
        "CON": 21,
        "INT": 19,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "FOR": 9,
        "CON": 10
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Costa",
        "Pântano",
        "Subterrâneo",
        "Subaquático",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Corromper Água",
          "desc": "Polui toda água exposta a até 9 m: nadar ou beber exige TR CON CD 18 ou 14 (4d6) Veneno e Envenenado 1 min (falha posterior causa 18 [4d8] Veneno e Envenenado até descanso longo; demônios ganham 2d10 PV temp.)."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, dois de Garra e usa Jorro Agarrador."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "4d12+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 30 (4d12 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "4d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 18 (4d6 + 4) Cortante."
        },
        {
          "name": "Jorro Agarrador",
          "save": "FOR CD 17",
          "dmg": "4d8+4",
          "dmgType": "Ácido",
          "desc": "Criatura visível a até 18 m: TR FOR CD 17 (Desv. se submersa) ou 22 (4d8 + 4) Ácido e puxada até 18 m (metade sem puxar em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Correnteza",
          "desc": "Submerso, transforma toda água a até 18 m em terreno difícil até o início do próximo turno."
        }
      ],
      "lore": "Demônio aquático tirânico que polui qualquer corpo d'água ao redor com toxinas corruptoras do Abismo."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_spinosaurus",
      "source": "ToB",
      "priority": 4,
      "name": "Espinossauro",
      "en": "Spinosaurus",
      "size": "Imenso",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "13",
      "ac": 15,
      "hp": 231,
      "hpFormula": "14d20 + 84",
      "initBonus": -1,
      "speed": {
        "walk": 18,
        "swim": 12
      },
      "attrs": {
        "FOR": 27,
        "DES": 9,
        "CON": 22,
        "INT": 2,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Adestrado",
          "desc": "Nunca ataca humanoides reptilianos voluntariamente (Desvantagem se forçado); comporta até 12 montadores Médios ou 4 Grandes."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "4d12+8",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 34 (4d12 + 8) Perfurante; se Grande ou menor, Agarrado (CD 18) e Contido (máx. 1)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d6+8",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 22 (4d6 + 8) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "6 m",
          "dmg": "3d8+8",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +13, alcance 6 m. Acerto: 21 (3d8 + 8) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 18",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 18 ou Amedrontadas por 1 min (repete TR ao fim do turno; imune 24h após passar)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover-se",
          "cost": 1,
          "desc": "Move até metade de seu deslocamento."
        },
        {
          "name": "Rugido",
          "cost": 1,
          "desc": "Usa Presença Aterradora."
        },
        {
          "name": "Ataque com a Cauda (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Cauda."
        }
      ],
      "lore": "Sáurio anfíbio colossal de 22 metros (Rei do Rio) adestrado por povos reptantes como montaria de guerra para até 12 soldados Médios."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_stuhac",
      "source": "ToB",
      "priority": 4,
      "name": "Esturraco",
      "en": "Stuhac",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "13",
      "ac": 18,
      "hp": 190,
      "hpFormula": "20d8 + 100",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 18,
        "CON": 20,
        "INT": 12,
        "SAB": 16,
        "CAR": 15
      },
      "saves": {
        "FOR": 11,
        "DES": 9,
        "CON": 10,
        "CAR": 7
      },
      "skills": {
        "Enganação": 12
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Concussão e Perfurante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Infernal, Telepatia 30 m",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Passo da Montanha",
          "desc": "Ignora terreno difícil montanhoso e rochoso."
        },
        {
          "name": "Salto Poderoso",
          "desc": "Salta 3x mais longe (20 m horizontal ou 8 m vertical com impulso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e um de Mordida, ou duas Garras e um Coxeio."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "4d6+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 20 (4d6 + 6) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "5d8+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 29 (5d8 + 6) Cortante."
        },
        {
          "name": "Coxeio",
          "save": "CON CD 16",
          "dmg": "3d8",
          "dmgType": "Energia",
          "desc": "Criatura a até 30 m: TR CON CD 16 ou 13 (3d8) Energia (só curável magicamente) e deslocamento não mágico reduzido em 6 m."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre sua forma verdadeira e a de um idoso humanoide."
        }
      ],
      "lore": "Corruptor das montanhas que se disfarça de ermitão frágil para arrancar telecineticamente os tendões de viajantes e trançá-los em suas vestes."
    },
    {
      "id": "tob_steam_golem",
      "source": "ToB",
      "priority": 4,
      "name": "Golem a Vapor",
      "en": "Steam Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "13",
      "ac": 18,
      "hp": 171,
      "hpFormula": "18d10 + 72",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 26,
        "DES": 12,
        "CON": 18,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "immunities": [
        "Fogo",
        "Psíquico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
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
          "name": "Fraqueza na Caldeira",
          "desc": "Imerso ou encharcado com 75+ L de água (ou Elemental da Água): TR CON CD 20 ou sofre Lentidão por 1d3 rodadas e fica Paralisado até reacender."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Machado de Braço ou um de Machado Longo."
        },
        {
          "name": "Machado de Braço",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "4d6+8",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 22 (4d6 + 8) Cortante."
        },
        {
          "name": "Machado Longo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "5d12+8",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 40 (5d12 + 8) Cortante."
        },
        {
          "name": "Vapor Destruidor (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "7d10",
          "dmgType": "Fogo",
          "desc": "Raio 1,5 m ao redor ou cubo adjacente de 6 m: TR CON CD 17 ou 38 (7d10) Fogo (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Machado Longo Estendido",
          "desc": "Estende ou retrai um braço em formato de machado longo."
        }
      ],
      "reactions": [
        {
          "name": "Assovio",
          "save": "CON CD 17",
          "desc": "Quando inimigo a até 9 m tenta conjurar magia, apita: TR CON CD 17 ou a ação é gasta e a magia falha (sem gastar espaço)."
        }
      ],
      "lore": "Máquina de guerra hidráulica de 3 metros movida a caldeira a carvão equipada com machados retráteis e válvulas apitantes anticonjuração."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_haugbui",
      "source": "ToB",
      "priority": 4,
      "name": "Haugbui",
      "en": "Haugbui",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "13",
      "ac": 18,
      "hp": 136,
      "hpFormula": "16d8 + 64",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 17,
        "CON": 18,
        "INT": 15,
        "SAB": 20,
        "CAR": 16
      },
      "saves": {
        "DES": 8,
        "CON": 9,
        "SAB": 10
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7,
        "Intimidação": 8,
        "Percepção": 10,
        "Religião": 12
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Necrótico"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 20",
      "languages": "Todos os que conhecia em vida, Telepatia 36 m",
      "habitats": [
        "Ártico",
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Resistência à Expulsão",
          "desc": "Vantagem em salvaguardas contra qualquer efeito que expulse mortos-vivos."
        },
        {
          "name": "Vidência Sepulcral (1/Dia)",
          "desc": "Cria olho invisível por até 12 h num raio de 8 km pelo qual enxerga, ouve e conjura magias inatas (Percepção CD 18 detecta)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras Psíquicas."
        },
        {
          "name": "Garras Psíquicas",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "12 m",
          "dmg": "6d8+5",
          "dmgType": "Psíquico",
          "desc": "Ataque Mágico à Distância: +10, alcance 12 m. Acerto: 32 (6d8 + 5) Psíquico."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 18, sem componentes materiais. Constante: Detectar Pensamentos, Invisibilidade, Mãos Mágicas, Vidência. À vontade: Acudir os Moribundos, Arte Druídica, Luzes Dançantes, Reparar. 7/dia cada: Criar ou Destruir Água, Névoa Obscurecente, Perdição, Purificar Alimentos e Bebidas. 5/dia cada: Cegueira/Surdez, Despedaçar, Localizar Objeto, Lufada de Vento, Raio Lunar. 3/dia cada: Crescimento de Plantas, Dissipar Magia, Remover Maldição, Rogar Maldição, Telecinese. 1/dia cada: Contágio, Malogro, Sonho. 1/semana cada: Consagrar, Missão."
        }
      ],
      "lore": "Espírito ancestral de túmulo que vigia fazendas vizinhas por vidência sepulcral de até 8 km em troca de oferendas."
    },
    {
      "id": "tob_masked_wight",
      "source": "ToB",
      "priority": 4,
      "name": "Inumano Mascarado",
      "en": "Masked Wight",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "13",
      "ac": 19,
      "hp": 207,
      "hpFormula": "18d8 + 126",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 18,
        "CON": 24,
        "INT": 15,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "FOR": 11,
        "DES": 9,
        "CON": 12,
        "INT": 7,
        "SAB": 8,
        "CAR": 9
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Enfeitiçado",
        "Envenenado",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m, Visão Verdadeira 9 m; Percepção passiva 13",
      "languages": "Abissal, Comum, Gigante",
      "habitats": [
        "Subterrâneo",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ideia Fixa",
          "desc": "Vantagem em ataques contra o corruptor-alvo e seus seguidores/empregados."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Khopesh do Esquecimento e um de Manopla Espigada Debilitante."
        },
        {
          "name": "Khopesh do Esquecimento",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "3d8+6",
          "dmgType": "Cortante",
          "save": "SAB CD 17",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 19 (3d8 + 6) Cortante; TR SAB CD 17 ou um objeto querido fora de vista desaparece da existência."
        },
        {
          "name": "Manopla Espigada Debilitante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d12+6",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Necrótico",
          "save": "SAB CD 17",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 19 (2d12 + 6) Concussão mais 11 (2d10) Necrótico; TR SAB CD 17 ou +1 nível de exaustão até descanso longo."
        },
        {
          "name": "Lamúria dos Esquecidos (Recarga 6)",
          "save": "CAR CD 17",
          "dmg": "10d12",
          "dmgType": "Trovão",
          "desc": "Raio de 9 m: TR CAR CD 17 ou 65 (10d12) Trovão e permanentemente Surdo (metade e Surdo 1d4 h em sucesso); quem morrer por isso é apagado da história e da memória universal (só Desejo/divino restaura)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17, sem componentes materiais. À vontade: Alterar-se. 1/dia cada: Aumentar/Reduzir, Contramagia, Dissipar Magia, Escalada Aracnídea, Línguas. 1/semana: Portal."
        }
      ],
      "lore": "Cavaleiro morto-vivo de máscara de marfim forjado nas margens do Estige para apagar deuses, segredos e testemunhas da história."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_vampire_warlock",
      "source": "ToB",
      "priority": 4,
      "name": "Vampiro Bruxo",
      "en": "Vampire Warlock",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "Metamorfo",
      "alignment": "Leal e Mau",
      "cr": "13",
      "ac": 16,
      "hp": 144,
      "hpFormula": "17d8 + 68",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 18,
        "CON": 18,
        "INT": 17,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 9,
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 9,
        "Percepção": 7
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia) / Regeneração",
          "desc": "Passa automaticamente 3x/dia; recupera 20 PV/turno (bloqueado por sol ou água benta)."
        },
        {
          "name": "Pacto Sanguíneo / Metamorfo / Escalada de Aranha",
          "desc": "Ignora Proibição e Água Corrente; sofre só 10 Radiante sob sol direto; assume forma de morcego/névoa; escala tetos sem teste."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos (Forma de Vampiro)",
          "desc": "Faz dois ataques (no máximo uma Mordida)."
        },
        {
          "name": "Golpe Desarmado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d8 + 4) Concussão (ou agarra, CD 18; +2d6 Veneno com Braços Ensanguentados)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Contra voluntário/agarrado/incapacitado: 7 (1d6 + 4) Perfurante + 10 (3d6) Necrótico reduzindo PV máx. e curando (+2d6 Veneno com Braços Ensanguentados)."
        },
        {
          "name": "Braços Ensanguentados",
          "desc": "Sofre 20 Veneno; por 1 min sua CA sobe para 20 e Golpe Desarmado/Mordida causam +7 (2d6) Veneno."
        },
        {
          "name": "Chamado Sanguíneo",
          "save": "CON CD 17",
          "dmg": "6d6+4",
          "dmgType": "Necrótico",
          "desc": "Humanoide ferido a até 18 m: TR CON CD 17 ou 25 (6d6 + 4) Necrótico reduzindo PV máx. até descanso longo (vampiro cura metade)."
        },
        {
          "name": "Fantoche de Sangue",
          "save": "SAB CD 17",
          "desc": "Humanoide a 9 m: TR SAB CD 17 ou Dominar Pessoa por 24 h sem concentração (repete TR ao sofrer dano)."
        },
        {
          "name": "Filhos do Inferno (1/Dia)",
          "desc": "Convoca 2d4 Diabretes ou 1 Sombra (chegam em 1d4 rodadas, duram 1 h)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17, sem componentes materiais. À vontade: Dominar Pessoa, Escuridão, Invisibilidade, Passo Nebuloso. 1/dia cada: Braços de Hadar, Detectar Pensamentos, Disfarçar-se, Imobilizar Monstro, Sussurros Dissonantes."
        }
      ],
      "legendaryActions": [
        {
          "name": "Passo Nebuloso / Golpe Desarmado",
          "cost": 1,
          "desc": "Usa Passo Nebuloso ou faz um Golpe Desarmado."
        },
        {
          "name": "Chamado Sanguíneo (2 Ações)",
          "cost": 2,
          "desc": "Usa Chamado Sanguíneo."
        }
      ],
      "lore": "Vampiro pactuado com poderes imundos que venceu fraquezas clássicas e suga o sangue de inimigos feridos pelo ar."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_bonespitter",
      "source": "ToB2",
      "priority": 5,
      "name": "Cuspidor de Ossos",
      "en": "Bonespitter",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "13",
      "ac": 17,
      "hp": 217,
      "hpFormula": "14d20 + 70",
      "initBonus": -2,
      "speed": {
        "walk": 15,
        "burrow": 9
      },
      "attrs": {
        "FOR": 26,
        "DES": 7,
        "CON": 21,
        "INT": 3,
        "SAB": 10,
        "CAR": 5
      },
      "saves": {
        "CON": 10
      },
      "senses": "Percepção às Cegas 9 m, Sentido Sísmico 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Corpo Ósseo",
          "desc": "Entrar ou iniciar turno a 1,5 m exige TR DES CD 18 ou 16 (3d10) Perfurante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Espigão Ósseo."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "3d8+8",
          "dmgType": "Perfurante",
          "save": "DES CD 18",
          "desc": "Acerto: 21 (3d8 + 8) Perfurante; Grande ou menor faz TR DES CD 18 ou Engolido (Cego, Contido, Cobertura Total, 17 [5d6] Ácido/turno; 30+ dano interno exige TR CON CD 20 para não regurgitar)."
        },
        {
          "name": "Espigão Ósseo",
          "atkType": "À Distância",
          "atkBonus": 13,
          "range": "9/36 m",
          "dmg": "3d6+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 18 (3d6 + 8) Perfurante; Grande ou menor fica Caído e Contido preso ao solo (ação FOR CD 18 ou quebrar espigão [CA 12, 15 PV, Vuln. Concussão] solta)."
        },
        {
          "name": "Rajada de Estilhaços (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "10d6",
          "dmgType": "Perfurante",
          "desc": "Cone de 18 m: TR DES CD 18 ou 35 (10d6) Perfurante e (Grande ou menor) Caído e Contido preso ao solo (metade sem prender em sucesso)."
        }
      ],
      "lore": "Verme imenso das planícies cujo ácido dissolve a carne e projeta os ossos das vítimas como espigões pela pele e boca."
    },
    {
      "id": "tob2_carnivorous_ship",
      "source": "ToB2",
      "priority": 5,
      "name": "Navio Carnívoro",
      "en": "Carnivorous Ship",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "Metamorfo",
      "alignment": "Neutro",
      "cr": "13",
      "ac": 17,
      "hp": 186,
      "hpFormula": "12d20 + 60",
      "initBonus": -2,
      "speed": {
        "walk": 3,
        "swim": 18
      },
      "attrs": {
        "FOR": 23,
        "DES": 6,
        "CON": 20,
        "INT": 7,
        "SAB": 10,
        "CAR": 14
      },
      "skills": {
        "Enganação": 12,
        "Percepção": 5
      },
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Drones",
          "desc": "Produz até 12 drones de carne (estatísticas de Zumbi, imunes a Caído a bordo) telepaticamente ligados ao amanhecer."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d10+6",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Ácido",
          "desc": "Acerto: 22 (3d10 + 6) Perfurante mais 18 (4d8) Ácido."
        },
        {
          "name": "Cuspir Balas de Canhão",
          "save": "DES CD 18",
          "dmg": "4d8",
          "dmgType": "Cortante",
          "desc": "Até 3 pontos a 30 m (raio 1,5 m): TR DES CD 18 ou 18 (4d8) Cortante (metade em sucesso)."
        },
        {
          "name": "Investida Marítima",
          "dmg": "10d10",
          "dmgType": "Concussão",
          "desc": "Move até 120 m em linha reta atravessando objetos Enormes ou menores sem provocar oportunidades, causando 55 (10d10) Concussão (piloto de navio: teste Ferramentas de Navegador CD 15 metade)."
        },
        {
          "name": "Metamorfo",
          "desc": "Transforma-se em galeão Imenso ou volta à forma amorfa."
        }
      ],
      "lore": "Primo colossal dos mímicos que imita galeões inteiros tripulados por 12 drones de carne (zumbis) para devorar embarcações."
    },
    {
      "id": "tob2_queen_of_scorpions",
      "source": "ToB2",
      "priority": 5,
      "name": "Rainha dos Escorpiões",
      "en": "Queen of Scorpions",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Leal e Mau",
      "cr": "13",
      "ac": 17,
      "hp": 142,
      "hpFormula": "15d8 + 75",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "climb": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 15,
        "CON": 20,
        "INT": 18,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "CON": 9,
        "SAB": 7,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 8,
        "Enganação": 8,
        "Percepção": 7,
        "Persuasão": 8,
        "Furtividade": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Incapacitado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 36 m; Percepção passiva 17",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Resistência Lendária (3/Dia) / Rejuvenescimento",
          "desc": "Passa automaticamente 3x/dia; se morta, reencarna em outro escorpião no Plano Material em 1d6 dias."
        },
        {
          "name": "Passivismo Aracnídeo / Escalada de Aranha",
          "desc": "Aranhas e escorpiões não a atacam voluntariamente e falam com ela; escala tetos sem teste."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Humana: 2 Cimitarras. Escorpião: 2 Garras + 1 Ferrão. Real: 1 Ferrão + 2 Cimitarras."
        },
        {
          "name": "Garra (Escorpião)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (2d8 + 6) Concussão e Agarrado (CD 17; 2 garras)."
        },
        {
          "name": "Cimitarra (Humana ou Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d6+6",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 9 (1d6 + 6) Cortante + 3 (1d6) Veneno (mágica)."
        },
        {
          "name": "Ferrão (Escorpião ou Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "1d10+6",
          "dmgType": "Perfurante",
          "extraDmg": "6d6 Veneno",
          "save": "CON CD 17",
          "desc": "Acerto: 11 (1d10 + 6) Perfurante + 21 (6d6) Veneno (TR CON CD 17 metade)."
        },
        {
          "name": "Bile Ácida (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "10d8",
          "dmgType": "Ácido",
          "desc": "Linha de 18 m × 1,5 m: TR DES CD 17 ou 45 (10d8) Ácido e Envenenado 1 min (metade sem envenenar em sucesso)."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre Escorpião Gigante Enorme, mulher humana bela ou sua forma verdadeira humanoide com cauda de escorpião."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16 (+8 ataque), sem componentes materiais. À vontade: Invisibilidade (pessoal), Passo sem Rastro, Rajada de Veneno. 3/dia cada: Inseto Gigante (escorpiões/aranhas), Raio do Enfraquecimento. 1/dia cada: Forma Etérea, Mau Olhado, Movimentação Livre."
        }
      ],
      "legendaryActions": [
        {
          "name": "Magia à Vontade / Escavar",
          "cost": 1,
          "desc": "Conjura magia à vontade ou move seu deslocamento de escavação sem provocar oportunidades."
        },
        {
          "name": "Cimitarra (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Cimitarra."
        }
      ],
      "lore": "Senhora animal exilada (Chelamma) mestra dos venenos que supre guildas de assassinos de seu templo nos cânions do deserto."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_clockwork_archon",
      "source": "ToB2",
      "priority": 5,
      "name": "Arconte Mecânico",
      "en": "Clockwork Archon",
      "size": "Imenso",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "13",
      "ac": 18,
      "hp": 201,
      "hpFormula": "13d20 + 65",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 24,
        "DES": 9,
        "CON": 20,
        "INT": 7,
        "SAB": 10,
        "CAR": 10
      },
      "saves": {
        "CON": 9
      },
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Transporte Blindado / Monstro de Cerco",
          "desc": "Carrega até 6 Médios ou 8 Pequenos com Cobertura Total no torso (escotilhas abrem com Ação Bônus); dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Arma Transformável."
        },
        {
          "name": "Arma Transformável",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "4d10+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 29 (4d10 + 7) Concussão ou Cortante (alterna entre martelo e espada como Ação Bônus)."
        },
        {
          "name": "Fogo dos Céus (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "13d8",
          "dmgType": "Radiante",
          "desc": "Linha de 27 m × 3 m: TR DES CD 17 ou 58 (13d8) Radiante (metade em sucesso)."
        }
      ],
      "lore": "Colosso mecânico alado de igrejas guerreiras que transporta até 6 soldados no peito blindado e dispara raios radiantes de cerco."
    },
    {
      "id": "tob2_tricenatorus",
      "source": "ToB2",
      "priority": 5,
      "name": "Tricenatorus",
      "en": "Tricenatorus",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "13",
      "ac": 15,
      "hp": 184,
      "hpFormula": "16d12 + 80",
      "initBonus": 0,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 26,
        "DES": 10,
        "CON": 20,
        "INT": 2,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "CON": 9,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Frenesi de Sangue / Implacável (Recarga Descanso Curto) / Monstro de Cerco",
          "desc": "Vantagem corpo a corpo contra feridos; se dano ≤40 o zerar fica com 1 PV; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Chifrada (não pode chifrar alvo mordido), ou dispara dois Espigões de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "4d12+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 34 (4d12 + 8) Perfurante; Médio ou menor fica Agarrado (CD 18) e Contido."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "4d8+8",
          "dmgType": "Perfurante",
          "save": "FOR CD 18",
          "desc": "Acerto: 26 (4d8 + 8) Perfurante; TR FOR CD 18 ou Caído."
        },
        {
          "name": "Espigão de Cauda (24 cargas/dia)",
          "atkType": "À Distância",
          "atkBonus": 12,
          "range": "45/90 m",
          "dmg": "4d8+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 26 (4d8 + 8) Perfurante."
        }
      ],
      "lore": "Híbrido transmutado furioso de tiranossauro e tricerátopo coberto de chifres e 24 espigões arremessáveis na cauda."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_helashruu",
      "source": "ToB2",
      "priority": 5,
      "name": "Helashruu",
      "en": "Helashruu",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 18,
      "hp": 184,
      "hpFormula": "16d12 + 80",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 15
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 20,
        "INT": 14,
        "SAB": 17,
        "CAR": 20
      },
      "saves": {
        "DES": 7,
        "SAB": 8
      },
      "skills": {
        "Percepção": 13
      },
      "vulnerabilities": [
        "Concussão",
        "Trovão"
      ],
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Perfurante",
        "Psíquico"
      ],
      "immunities": [
        "Cortante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Paralisado",
        "Petrificado",
        "Caído"
      ],
      "senses": "Visão Verdadeira 27 m; Percepção passiva 23",
      "languages": "Dialeto do Vazio, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Exteriores)",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Aprisionar Vida (se disponível) e faz quatro ataques de Chicote de Estilhaços."
        },
        {
          "name": "Chicote de Estilhaços",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "3d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (3d6 + 5) Cortante."
        },
        {
          "name": "Refletir Energia (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "10d6",
          "dmgType": "Variável",
          "desc": "Cone de 18 m: TR DES CD 18 ou 35 (10d6) do último tipo de dano sofrido no último minuto (ou Energia; metade em sucesso)."
        },
        {
          "name": "Aprisionar Vida (Recarga 6)",
          "save": "SAB CD 18",
          "desc": "Alvo a 9 m que o veja: TR SAB CD 18 ou preso no espelho (Cego, Contido, Cobertura Total, 21 [6d6] Energia/turno; 30+ Concussão/Trovão em 1 turno exige TR CON CD 15 para não soltar; máx. 1)."
        },
        {
          "name": "Teleporte / Salto Dimensional (3/Dia) / Portal (1/Dia)",
          "desc": "Teleporta 36 m; Viagem Planar pessoal 3/dia; conjura Portal 1/dia."
        }
      ],
      "lore": "Espelho flutuante monstruoso cercado de tentáculos e olhos nascido de um espelho aprisionador estilhaçado por um deus do caos."
    },
    {
      "id": "tob2_incarnate_gloom",
      "source": "ToB2",
      "priority": 5,
      "name": "Melancolia Encarnada",
      "en": "Incarnate Gloom",
      "size": "Imenso",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "13",
      "ac": 16,
      "hp": 184,
      "hpFormula": "16d20 + 16",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 4,
        "DES": 19,
        "CON": 13,
        "INT": 12,
        "SAB": 15,
        "CAR": 20
      },
      "saves": {
        "SAB": 7
      },
      "skills": {
        "Intimidação": 10,
        "Furtividade": 9
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 12",
      "languages": "Comum, Telepatia 36 m",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Escuridão Aprofundada / Vulnerabilidade à Calma",
          "desc": "Escuridão mágica de 9 m bloqueando Visão no Escuro e dissipando luz ≤3º (Dissipar Magia CD 16 suprime 1 min); Acalmar Emoções causa 11 (2d10) Psíquico/turno enquanto concentrada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Toque Desesperador."
        },
        {
          "name": "Toque Desesperador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "4d6+5",
          "dmgType": "Psíquico",
          "desc": "Acerto: 19 (4d6 + 5) Psíquico."
        },
        {
          "name": "Engolfar em Sombra",
          "save": "DES CD 18",
          "dmg": "4d8",
          "dmgType": "Necrótico",
          "desc": "Move sobre Enormes ou menores: TR DES CD 18 ou 18 (4d8) Necrótico, +1 exaustão e engolfado (Cego, Contido, Cobertura Total, 4d8 Necrótico/turno; ação SAB CD 18 escapa)."
        }
      ],
      "lore": "Nuvem colossal de desespero nascida de mortes coletivas sem esperança que apaga luzes mágicas e alia-se a fogos-fátuos."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_pustulent_shambler",
      "source": "ToB2",
      "priority": 5,
      "name": "Errante Pustulento",
      "en": "Pustulent Shambler",
      "size": "Imenso",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "13",
      "ac": 10,
      "hp": 232,
      "hpFormula": "15d20 + 75",
      "initBonus": -3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 5,
        "CON": 20,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "resistances": [
        "Concussão"
      ],
      "immunities": [
        "Ácido",
        "Fogo",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Corrosivo a Ossos / Fedor",
          "desc": "Passa por 2,5 cm; seres de ossos expostos a 1,5 m sofrem 5 (1d10) Ácido (armas de osso tomam -1 cumulativo); iniciar turno a 3 m exige TR CON CD 18 ou Envenenado 1 turno (imune 24h após passar)."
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
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Ácido",
          "save": "CON CD 18",
          "desc": "Acerto: 15 (2d10 + 4) Concussão + 11 (2d10) Ácido; TR CON CD 18 ou Podridão Óssea (descanso longo: TR CON CD 18 ou -1d4 FOR, -1d4 DES e -1,5 m desl.; 0 FOR/DES mata; 2 sucessos ou Restauração Menor cura)."
        },
        {
          "name": "Absorver Carne",
          "desc": "Devora cadáver a 1,5 m (1x/corpo) curando 1d8 PV por categoria de tamanho (se tiver ossos intactos perde Amorfo por 1 min)."
        }
      ],
      "lore": "Montanha de carne putrefata que dissolve ossos, rastreia vítimas de podridão óssea a até 1,5 km e mantém despensas de cadáveres para se curar."
    },
    {
      "id": "tob2_salamander_monarch",
      "source": "ToB2",
      "priority": 5,
      "name": "Monarca Salamandra",
      "en": "Salamander Monarch",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "13",
      "ac": 17,
      "hp": 161,
      "hpFormula": "17d10 + 68",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 18,
        "CON": 18,
        "INT": 15,
        "SAB": 14,
        "CAR": 18
      },
      "saves": {
        "CON": 9,
        "SAB": 7
      },
      "skills": {
        "Arcanismo": 7,
        "Intimidação": 9
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 12",
      "languages": "Abissal, Ignan, Infernal",
      "habitats": [
        "Montanha",
        "Planar (Plano Elemental do Fogo)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Corpo Aquecido / Soberano Inspirador",
          "desc": "Tocar/acertar corpo a corpo a 1,5 m causa 14 (4d6) Fogo; salamandras a 9 m que o vejam têm Vantagem em ataques corpo a corpo e TR."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Tridente e um de Cauda."
        },
        {
          "name": "Tridente",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 14 (2d8 + 5) ou 16 (2d10 + 5) Perfurante mais 7 (2d6) Fogo."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 12 (2d6 + 5) Concussão + 7 (2d6) Fogo, Agarrado (CD 18), Contido e acertos automáticos de Cauda."
        },
        {
          "name": "Crista Imoladora (Recarga 6)",
          "save": "DES CD 17",
          "dmg": "8d6",
          "dmgType": "Fogo",
          "desc": "Raio 9 m: TR DES CD 17 ou 28 (8d6) Fogo e incendeia por 7 (2d6) Fogo/turno até ação para apagar (metade sem incendiar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17, sem componentes materiais. 3/dia cada: Esfera Flamejante, Esquentar Metal. 1/dia: Conjurar Elemental (fogo)."
        }
      ],
      "lore": "Soberano dourado de crista flamejante esmeralda ou azul que inspira devoção fanática nas salamandras do Plano do Fogo."
    },
    {
      "id": "tob2_psychic_vampire",
      "source": "ToB2",
      "priority": 5,
      "name": "Vampiro Psíquico",
      "en": "Psychic Vampire",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "13",
      "ac": 17,
      "hp": 144,
      "hpFormula": "17d8 + 68",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 18,
        "CON": 18,
        "INT": 23,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 9,
        "SAB": 7,
        "CAR": 9
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Psíquico"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Regeneração / Fraquezas Vampíricas",
          "desc": "Regenera 20 PV/turno fora de sol/água corrente (Radiante ou água benta interrompe); Proibição, 20 Ácido em água corrente, Estaca no Coração e 20 Radiante sob sol."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Aprisionar Mente e faz dois ataques (máx. um Assalto Psíquico)."
        },
        {
          "name": "Golpe Desarmado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d8 + 4) Concussão ou Agarra (CD 18)."
        },
        {
          "name": "Assalto Psíquico",
          "save": "INT CD 17",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Alvo a 9 m: TR INT CD 17 ou 18 (4d8) Psíquico (cura o vampiro igualmente) + Perda de Memória 1d4 até Restauração Maior (1 Desv. perícia/ferramenta; 2 vê 1 aliado como hostil; 3 Desv. 1º ataque/turno; 4 1º ataque contra ele tem Vantagem; morto e enterrado vira Cria Vampírica)."
        },
        {
          "name": "Aprisionar Mente",
          "save": "SAB CD 17",
          "desc": "Humanoide a 9 m que o veja: TR SAB CD 17 ou Incapacitado com desl. 0 por 1 min (aliado pode sacudir com ação para repetir TR)."
        },
        {
          "name": "Guardiões do Conhecimento (1/Dia)",
          "desc": "Invoca 2d4 Enxames de Corvos ou 1d4 Corvos Gigantes (Abutre Gigante) por 1 h."
        }
      ],
      "bonusActions": [
        {
          "name": "Levitar",
          "desc": "Sobe ou desce 6 m sem concentração e permanece suspenso."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover / Golpe Desarmado",
          "cost": 1,
          "desc": "Move seu deslocamento (metade se levitando) sem oportunidades ou faz um Golpe Desarmado."
        },
        {
          "name": "Pulso Psíquico (3 Ações)",
          "cost": 3,
          "desc": "Raio 6 m: TR INT CD 17 ou Atordoado até fim do próx. turno."
        }
      ],
      "lore": "Variante cerebral do vampiro que se alimenta de memórias em vez de sangue, emprega Repositórios em grandes bibliotecas e levita à vontade."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_bone_colossus",
      "source": "ToB2",
      "priority": 5,
      "name": "Colosso de Ossos",
      "en": "Bone Colossus",
      "size": "Imenso",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 16,
      "hp": 181,
      "hpFormula": "11d20 + 66",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 11,
        "CON": 22,
        "INT": 14,
        "SAB": 16,
        "CAR": 16
      },
      "saves": {
        "CON": 11,
        "SAB": 8
      },
      "skills": {
        "Intimidação": 13,
        "Percepção": 8
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Comum, Darakhul",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Mente Coletiva / Monstro de Cerco / Resistência à Expulsão",
          "desc": "Imune a surpresa (≤metade dos PV reduz INT a 1); dobro de dano a estruturas; Vantagem contra expulsão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques."
        },
        {
          "name": "Pancada Trovejante (Colosso)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "4d10+7",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Trovão",
          "save": "FOR CD 18",
          "desc": "Acerto: 29 (4d10 + 7) Concussão + 10 (3d6) Trovão; TR FOR CD 18 ou Caído."
        },
        {
          "name": "Dentes Navalha (Enxame)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "0 m",
          "dmg": "6d6",
          "dmgType": "Perfurante",
          "desc": "Alvo no enxame: 21 (6d6) Perfurante (ou 10 [3d6] com ≤metade dos PV)."
        },
        {
          "name": "Forma de Enxame",
          "desc": "Divide-se em 4 enxames de póstumos (1/4 PV cada, passam por 30 cm) ou remonta-se quando adjacentes."
        }
      ],
      "lore": "Necrotecnologia de cerco composta por milhares de póstumos esqueléticos em mente coletiva a serviço das legiões darakhul."
    },
    {
      "id": "tob2_noth_norren",
      "source": "ToB2",
      "priority": 5,
      "name": "Noth-Norren",
      "en": "Noth-Norren",
      "size": "Imenso",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 14,
      "hp": 203,
      "hpFormula": "14d20 + 56",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 27
      },
      "attrs": {
        "FOR": 21,
        "DES": 18,
        "CON": 18,
        "INT": 8,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "DES": 8,
        "CON": 8
      },
      "resistances": [
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno",
        "Trovão"
      ],
      "conditionImmunities": [
        "Surdo",
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Auran",
      "habitats": [
        "Planície",
        "Planar (Plano Elemental do Ar)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Turbulência Aérea",
          "desc": "Criaturas voando a 18 m precisam pousar no fim do turno ou caem; ataques à distância contra ele têm Desvantagem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas ou dois Arremessar Detritos."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "4d10+5",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Acerto: 27 (4d10 + 5) Concussão; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Arremessar Detritos",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "18/54 m",
          "dmg": "4d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 22 (4d8 + 4) Concussão."
        },
        {
          "name": "Arremessar Vítima",
          "desc": "Lança Grande ou menor preso no vórtice até 18 m (Caído, 1d6 Concussão/3 m em impacto; atingir outro alvo: TR DES CD 16 ou mesmo dano e Caído)."
        },
        {
          "name": "Vórtice (Recarga 5–6)",
          "save": "FOR CD 16",
          "dmg": "6d6/turno",
          "dmgType": "Cortante",
          "desc": "Raio 1,5 m: TR FOR CD 16 ou sugado para dentro (Cego, Contido, 21 [6d6] Cortante/turno; 30+ dano interno exige TR CON CD 18 para não soltar todos)."
        }
      ],
      "lore": "Tornado invertido forrado de milhares de dentes serrilhados frequentemente invocado por pólipos voadores."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_shrouded_angel",
      "source": "ToB3",
      "priority": 6,
      "name": "Anjo Amortalhado",
      "en": "Shrouded Angel",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "13",
      "ac": 18,
      "hp": 161,
      "hpFormula": "17d8 + 85",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 20,
        "CON": 20,
        "INT": 16,
        "SAB": 22,
        "CAR": 10
      },
      "saves": {
        "FOR": 9,
        "DES": 10,
        "SAB": 11,
        "CAR": 5
      },
      "skills": {
        "Intuição": 11,
        "Percepção": 11,
        "Furtividade": 10
      },
      "resistances": [
        "Veneno",
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Veneno Angélico / Evasão / Percepção Divina",
          "desc": "Armas mágicas com veneno radiante que afeta até resistentes/imunes (que têm Vant. no TR); Evasão em TR DES; percebe mentiras."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Lâminas do Justiceiro ou três Rajadas do Justiceiro."
        },
        {
          "name": "Lâmina do Justiceiro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Veneno",
          "save": "CON CD 17",
          "desc": "Acerto: 14 (2d8 + 5) Cortante + 14 (4d6) Veneno; TR CON CD 17 ou Envenenado até Restauração Menor."
        },
        {
          "name": "Rajada do Justiceiro",
          "atkType": "Mágico à Distância",
          "atkBonus": 11,
          "range": "36 m",
          "dmg": "4d8+6",
          "dmgType": "Radiante",
          "desc": "Acerto: 24 (4d8 + 6) Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 19, sem componentes materiais. À vontade: Perdição, Bênção, Localizar Criatura. 3/dia cada: Invisibilidade (pessoal), Palavra Curativa (5º círculo), Indetectável."
        }
      ],
      "reactions": [
        {
          "name": "Julgamento do Carrasco",
          "save": "CON CD 17",
          "desc": "Quando alvo envenenado por ele inicia turno, exige arrependimento (se recusar: TR CON CD 17 ou cai a 0 PV, sucesso sofre 22 [5d8] Radiante; se aceitar, age sob Comando; recarrega após causar dano de Veneno)."
        }
      ],
      "lore": "Carrasco celestial encapuzado que caça criminosos que escaparam da justiça mortal, oferecendo uma última chance de arrependimento."
    },
    {
      "id": "tob3_siege_archon",
      "source": "ToB3",
      "priority": 6,
      "name": "Arconte de Cerco",
      "en": "Siege Archon",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "13",
      "ac": 18,
      "hp": 187,
      "hpFormula": "15d12 + 90",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 22,
        "DES": 14,
        "CON": 22,
        "INT": 10,
        "SAB": 20,
        "CAR": 17
      },
      "saves": {
        "FOR": 11,
        "CON": 11,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 10
      },
      "resistances": [
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 20",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Aparência Falsa / Monstro de Cerco / Investida",
          "desc": "Imóvel parece estátua; dobro de dano a estruturas; Investida 6 m+ amplia Malho de Tromba."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Malhos de Tromba ou quatro Rajadas de Trombeteio."
        },
        {
          "name": "Malho de Tromba",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "4d6+6",
          "dmgType": "Concussão",
          "extraDmg": "5d8 Energia",
          "desc": "Acerto: 20 (4d6 + 6) Concussão + 22 (5d8) Energia (após Investida 6 m+: TR FOR CD 19 ou empurrado 3 m e Caído, Pisotear bônus)."
        },
        {
          "name": "Pisotear",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "desc": "Alvo Caído: 22 (3d10 + 6) Concussão."
        },
        {
          "name": "Rajada de Trombeteio",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "4d6+5",
          "dmgType": "Trovão",
          "desc": "Acerto: 19 (4d6 + 5) Trovão."
        },
        {
          "name": "Terremoto Dilacerante (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "14d6",
          "dmgType": "Energia",
          "desc": "No solo em 6 m: TR DES CD 19 ou 49 (14d6) Energia (metade em sucesso); estruturas também sofrem dano dobrado e desabam a 0 PV."
        }
      ],
      "lore": "Elefante celestial blindado com asas de aço e martelo na tromba capaz de derrubar portões infernais em menos de um minuto."
    },
    {
      "id": "tob3_kalkydra",
      "source": "ToB3",
      "priority": 6,
      "name": "Kalkydra",
      "en": "Kalkydra",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "13",
      "ac": 18,
      "hp": 189,
      "hpFormula": "14d12 + 98",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 9,
        "fly": 27
      },
      "attrs": {
        "FOR": 22,
        "DES": 14,
        "CON": 24,
        "INT": 17,
        "SAB": 21,
        "CAR": 23
      },
      "saves": {
        "CON": 12,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Intuição": 10,
        "Percepção": 10
      },
      "resistances": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 20",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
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
          "desc": "Faz duas Mordidas ou dois Raios Solares (pode trocar um por Constrição)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Radiante",
          "desc": "Acerto: 15 (2d8 + 6) Perfurante mais 18 (4d8) Radiante."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d10+6",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Radiante",
          "desc": "Acerto: 17 (2d10 + 6) Concussão + 18 (4d8) Radiante, Agarrado (CD 18) e Contido."
        },
        {
          "name": "Raio Solar",
          "atkType": "Mágico à Distância",
          "atkBonus": 11,
          "range": "36 m",
          "dmg": "4d8+6",
          "dmgType": "Radiante",
          "extraDmg": "2d8 Fogo",
          "desc": "Acerto: 24 (4d8 + 6) Radiante mais 9 (2d8) Fogo."
        },
        {
          "name": "Canção do Amanhecer (1/Dia)",
          "desc": "Enche raio de 36 m com luz solar por 1 min."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 19, sem componentes materiais. À vontade: Detectar o Bem e o Mal, Luz. 3/dia cada: Luz do Dia, Dissipar o Bem e o Mal. 1/dia cada: Comunhão, Restauração Maior."
        }
      ],
      "reactions": [
        {
          "name": "Nimbus Solar",
          "desc": "Ao ser atingido, o atacante (e quem o atingir a 1,5 m até próx. turno) sofre 9 (2d8) Fogo + 9 (2d8) Radiante; emite luz plena 9 m."
        }
      ],
      "lore": "Serpente celestial de escamas de cobre e doze asas peroladas emissária de divindades solares (variante Caída troca Luz do Dia por Escuridão e cria escuridão mágica em 36 m)."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_chaos_raptor",
      "source": "ToB3",
      "priority": 6,
      "name": "Ave de Rapina do Caos",
      "en": "Chaos Raptor",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "13",
      "ac": 18,
      "hp": 248,
      "hpFormula": "16d20 + 80",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "burrow": 24,
        "fly": 36
      },
      "attrs": {
        "FOR": 28,
        "DES": 10,
        "CON": 20,
        "INT": 5,
        "SAB": 10,
        "CAR": 10
      },
      "saves": {
        "DES": 5,
        "CON": 10,
        "SAB": 5,
        "CAR": 5
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Sentido Sísmico 18 m; Percepção passiva 15",
      "languages": "Entende Comum e Terran, mas não fala",
      "habitats": [
        "Montanha",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da visão."
        },
        {
          "name": "Aura de Caos / Deslizar na Terra / Regeneração",
          "desc": "Criaturas (INT ≥4) em 9 m fazem TR CAR CD 18 ou perdem reações e rolam 1d8 (1–4 nada, 5–6 move aleatório, 7–8 ataca aleatório); atravessa terra/pedra sem perturbar; regenera 20 PV/turno meio submersa em rocha (Trovão interrompe)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e uma Garras."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "4d8+9",
          "dmgType": "Perfurante",
          "desc": "Acerto: 27 (4d8 + 9) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "1,5 m",
          "dmg": "4d6+9",
          "dmgType": "Cortante",
          "desc": "Acerto: 23 (4d6 + 9) Cortante, Agarrado (CD 18) e Contido."
        }
      ],
      "lore": "Parente colossal da roca que atravessa montanhas de pedra sólida, regenera-se na rocha e espalha confusão sobre vilarejos inteiros."
    },
    {
      "id": "tob3_devilflame_juggler",
      "source": "ToB3",
      "priority": 6,
      "name": "Malabarista Chama-Diabólica",
      "en": "Devilflame Juggler",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "13",
      "ac": 18,
      "hp": 178,
      "hpFormula": "17d10 + 85",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 21,
        "CON": 20,
        "INT": 13,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "INT": 6,
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Acrobacia": 10,
        "Atuação": 9,
        "Prestidigitação": 10
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Infernal, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)",
        "Planar (Fogo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Visão Diabólica / Movimento Vertiginoso / Salto",
          "desc": "Vê em escuridão mágica; mover 4,5 m+ exige TR CON CD 18 de quem o vê ou Envenenado 1 turno; salta 9 m/4,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Toques Hábeis ou Esferas Chama-Diabólica (2 acertos no mesmo alvo: TR SAB CD 18 ou Amedrontado 1 turno)."
        },
        {
          "name": "Toque Hábil",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Fogo",
          "desc": "Acerto: 15 (3d6 + 5) Cortante + 9 (2d8) Fogo — ou rouba 1 item solto ≤7 kg."
        },
        {
          "name": "Esfera Chama-Diabólica",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "36 m",
          "dmg": "4d8+4",
          "dmgType": "Fogo",
          "desc": "Acerto: 22 (4d8 + 4) Fogo."
        },
        {
          "name": "Floreio Ígneo (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "10d8",
          "dmgType": "Fogo",
          "desc": "Alvo a 27 m (TR DES CD 18 ou 45 [10d8] Fogo) e quica em até 4 alvos a 9 m dele (TR DES CD 18 ou 22 [5d8] Fogo, metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto Ágil",
          "desc": "Realiza Correr ou Desengajar."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Sobrenatural",
          "desc": "Reduz à metade o dano de um ataque de atacante visível."
        }
      ],
      "lore": "Bardo insolente condenado no Inferno a um corpo com rosto risonho no torso e seis mãos que salta eternamente malabareando fogo infernal."
    },
    {
      "id": "tob3_infernal_tutor",
      "source": "ToB3",
      "priority": 6,
      "name": "Tutor Infernal",
      "en": "Infernal Tutor",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "13",
      "ac": 17,
      "hp": 182,
      "hpFormula": "28d8 + 56",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 15,
        "INT": 18,
        "SAB": 20,
        "CAR": 21
      },
      "saves": {
        "CON": 7,
        "INT": 9,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Enganação": 10,
        "História": 9,
        "Intuição": 10,
        "Persuasão": 10,
        "Religião": 9
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Montanha",
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Visão Diabólica / Enfraquecer Resolução",
          "desc": "Vê em escuridão mágica; Vantagem em Enganação/Persuasão contra humanoides (1 min de conversa dá Desv. contra Doutrinação e encantamentos)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Garras ou Bastões do Tutor (pode trocar um por Conjuração)."
        },
        {
          "name": "Garra (Forma Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Psíquico",
          "desc": "Acerto: 12 (2d8 + 3) Cortante mais 14 (4d6) Psíquico."
        },
        {
          "name": "Bastão do Tutor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Psíquico",
          "desc": "Acerto: 10 (2d6 + 3) Concussão + 14 (4d6) Psíquico (ou troca o Psíquico por Incapacitado 1 turno)."
        },
        {
          "name": "Doutrinação Corruptora (Recarga 5–6)",
          "save": "CAR CD 18",
          "dmg": "13d6",
          "dmgType": "Psíquico",
          "desc": "Raio 9 m: TR CAR CD 18 ou 45 (13d6) Psíquico e Enfeitiçado 1 min (falha por 5+: Enfeitiçado 1 dia; metade sem enfeitiçar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18, sem materiais. À vontade: Perdição, Acalmar Emoções, Comando, Detectar Pensamentos, Sugestão. 3/dia cada: Rogar Maldição, Compulsão, Cativar. 1/dia cada: Missão, Modificar Memória."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre humanoide Pequeno/Médio e sua forma diabólica."
        }
      ],
      "reactions": [
        {
          "name": "Força de Caráter",
          "save": "SAB CD 18",
          "desc": "Ao passar em qualquer TR, a fonte a 18 m faz TR SAB CD 18 ou 14 (4d6) Psíquico e Desv. no próx. TR contra suas magias."
        }
      ],
      "lore": "Mestre diabólico secular fortalecido pelas almas de gerações de alunos que disseminaram suas doutrinas tirânicas."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_countess_of_garlands",
      "source": "ToB3",
      "priority": 6,
      "name": "Condessa das Guirlandas",
      "en": "Countess of Garlands",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "13",
      "ac": 16,
      "hp": 169,
      "hpFormula": "26d8 + 52",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 15,
        "INT": 18,
        "SAB": 18,
        "CAR": 21
      },
      "saves": {
        "DES": 8,
        "CON": 7,
        "INT": 9,
        "SAB": 9
      },
      "skills": {
        "Arcanismo": 9,
        "Enganação": 10,
        "Intuição": 9,
        "Natureza": 9,
        "Persuasão": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Silvestre, Umbral",
      "habitats": [
        "Floresta",
        "Planar (Agrestia das Fadas)"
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
          "name": "Falar com Plantas / Passo Florestal",
          "desc": "Comunica-se com plantas e atravessa vegetação/espinhos sem penalidade ou dano."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Flores da Perdição e faz duas Lâminas de Poda ou Buquês Explosivos (pode trocar um por Conjuração)."
        },
        {
          "name": "Lâmina de Poda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante mais 7 (2d6) Perfurante (mágico)."
        },
        {
          "name": "Buquê Explosivo",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "2d6+5",
          "dmgType": "Energia",
          "save": "FOR CD 18",
          "desc": "Acerto: 12 (2d6 + 5) Energia; TR FOR CD 18 ou Caído."
        },
        {
          "name": "Flores da Perdição",
          "save": "DES CD 20",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "desc": "Alvo a 9 m: TR DES CD 20 ou 14 (4d6) Perfurante e Contido 1 min (14 [4d6] Veneno/turno)."
        },
        {
          "name": "Pétalas Mesquinhas (Recarga 5–6)",
          "save": "SAB CD 18",
          "desc": "Raio 18 m (imunes a Envenenado ignoram): TR SAB CD 18 ou Enfeitiçado 1 turno atacando/xingando a criatura mais próxima exceto a condessa."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18, sem materiais. À vontade: Emaranhar, Prestidigitação Arcana. 3/dia cada: Cativar, Ampliar Plantas, Crescer Espinhos. 1/dia cada: Regeneração, Sugestão em Massa, Muralha de Espinhos."
        }
      ],
      "reactions": [
        {
          "name": "Aparar com Guirlanda",
          "desc": "+4 CA contra um ataque à distância visível."
        }
      ],
      "legendaryActions": [
        {
          "name": "Para o Matagal / Alma da Festa",
          "cost": 1,
          "desc": "Teleporta 18 m para terreno difícil, ou faz 1 Buquê Explosivo (sem Desv. a 1,5 m)."
        },
        {
          "name": "Conjurar Magia (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração."
        }
      ],
      "lairActions": [
        {
          "name": "Guirlandas Agarradoras",
          "desc": "Até 2 alvos a 4,5 m de parede: TR FOR CD 18 ou Agarrados (CD 18)."
        },
        {
          "name": "Convocar Plantas",
          "desc": "Invoca 12 Arbustos Despertos ou 1 Planta ND ≤5 por 1 h."
        },
        {
          "name": "Explosão de Espinhos",
          "desc": "Raio 3 m a 36 m: TR DES CD 18 ou 14 (4d6) Perfurante."
        }
      ],
      "lore": "Lizbet Anthur, Senhora Feérica dos jardins, festas e floriografia que governa o Castelo Malva-Rosa (ND 15 em seu covil)."
    },
    {
      "id": "tob3_equitox",
      "source": "ToB3",
      "priority": 6,
      "name": "Equitox",
      "en": "Equitox",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 15,
      "hp": 178,
      "hpFormula": "17d10 + 85",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 20,
        "INT": 14,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "DES": 6,
        "INT": 7,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 10,
        "Enganação": 7,
        "Percepção": 6,
        "Religião": 7
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m, Visão Verdadeira 9 m; Percepção passiva 16",
      "languages": "Abissal, Celestial, Comum, Infernal",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aura Pestilenta / Febre do Pulmão Seco",
          "desc": "Início do turno em 9 m: TR CON CD 18 ou Desv. próx. ataque/teste; 1 min na aura ou beber água dali infecta com Febre (-1d4 FOR/descanso longo, 0 mata)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Chifradas (acertar ambas: TR CON CD 18 ou Febre do Pulmão Seco)."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d12+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Acerto: 18 (2d12 + 5) Perfurante mais 10 (3d6) Necrótico."
        },
        {
          "name": "Onda de Evaporação (Recarga 6)",
          "save": "CON CD 18",
          "dmg": "5d8+5d8",
          "dmgType": "Fogo",
          "desc": "Cone 18 m (seres vivos): TR CON CD 18 ou 22 (5d8) Fogo + 22 (5d8) Necrótico (metade em sucesso) e evapora toda água exposta."
        }
      ],
      "legendaryActions": [
        {
          "name": "Teleporte",
          "cost": 1,
          "desc": "Teleporta-se até 18 m."
        },
        {
          "name": "Chifrada / Olhar Ressecante (2 Ações)",
          "cost": 2,
          "desc": "Faz 1 Chifrada; ou alvo a 18 m faz TR SAB CD 18 ou Atordoado de sede 1 turno."
        }
      ],
      "lore": "Arauto profético da seca com corpo de garanhão branco e cabeça de gnu sarnento que seca poços e espalha sede mortal."
    },
    {
      "id": "tob3_gigantura",
      "source": "ToB3",
      "priority": 6,
      "name": "Gigantura",
      "en": "Gigantura",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "13",
      "ac": 16,
      "hp": 248,
      "hpFormula": "16d20 + 80",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "swim": 18
      },
      "attrs": {
        "FOR": 22,
        "DES": 16,
        "CON": 20,
        "INT": 6,
        "SAB": 16,
        "CAR": 4
      },
      "saves": {
        "CON": 10,
        "SAB": 8,
        "CAR": 2
      },
      "skills": {
        "Percepção": 8,
        "Furtividade": 8
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Atordoado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Entende Aquan e Dialeto Obscuro, mas não fala",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olhos Telescópicos / Respiração Aquática",
          "desc": "Vantagem em Percepção visual e vê em escuridão mágica, mas Desv. contra Cego; respira apenas submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Horripilante e faz uma Mordida e duas Caudadas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d12+6",
          "dmgType": "Perfurante",
          "save": "DES CD 18",
          "desc": "Acerto: 25 (3d12 + 6) Perfurante; Enorme/menor faz TR DES CD 18 ou Engolido (Cego, Contido, 21 [6d6] Ácido/turno; cabe até 2 Enormes/4 Grandes/6 Médios; 30+ dano interno: TR CON CD 20 ou regurgita)."
        },
        {
          "name": "Caudada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "2d10+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 17 (2d10 + 6) Concussão."
        },
        {
          "name": "Olhar Horripilante",
          "save": "CON CD 18",
          "desc": "Alvo a 18 m que o veja: TR CON CD 18 ou Atordoado 1 turno (imune 24h após passar)."
        }
      ],
      "lore": "Peixe abissal colossal de olhos telescópicos e estômago expansível capaz de engolir baleias e aboletes inteiros."
    },
    {
      "id": "tob3_malaabit",
      "source": "ToB3",
      "priority": 6,
      "name": "Malaabit",
      "en": "Malaabit",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "13",
      "ac": 18,
      "hp": 178,
      "hpFormula": "17d10 + 85",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 27
      },
      "attrs": {
        "FOR": 21,
        "DES": 13,
        "CON": 21,
        "INT": 18,
        "SAB": 22,
        "CAR": 21
      },
      "saves": {
        "CON": 10,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "História": 9,
        "Intuição": 11,
        "Percepção": 11,
        "Persuasão": 10
      },
      "vulnerabilities": [
        "Psíquico de criaturas Boas"
      ],
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Abissal, Celestial, Comum, Infernal",
      "habitats": [
        "Montanha",
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Três Cabeças / Precognição Reativa / Voz Inextinguível",
          "desc": "Vantagem em Percepção e contra Surdo/Atordoado/Inconsciente; +2 reações extras/rodada para suas reações; voz nunca pode ser silenciada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Pancadas (2 acertos no mesmo alvo: TR FOR CD 18 ou Caído) ou três Rajadas Psíquicas."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "4d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 23 (4d8 + 5) Concussão."
        },
        {
          "name": "Rajada Psíquica",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "5d6+5",
          "dmgType": "Psíquico",
          "desc": "Acerto: 22 (5d6 + 5) Psíquico."
        },
        {
          "name": "Apólogo Alegórico (Recarga 5–6)",
          "save": "CAR CD 18",
          "dmg": "10d6",
          "dmgType": "Psíquico",
          "desc": "Raio 6 m: Fortuna Oracular (+10 [3d6] PV temp. e Vantagem próx. rolagem) OU Pecados do Passado (TR CAR CD 18 ou 35 [10d6] Psíquico e Desv. em ataques/testes/TR 1 turno)."
        },
        {
          "name": "Viajar pelos Planos (1/Dia)",
          "desc": "Viagem Planar apenas em si mesmo."
        }
      ],
      "reactions": [
        {
          "name": "Defesa Presciente / Visão Tática",
          "desc": "Converte um crítico contra si em acerto normal; ou re-rola um ataque que tenha errado."
        }
      ],
      "legendaryActions": [
        {
          "name": "Predizer Favor / Mover / Pronunciar Ruína",
          "cost": 1,
          "desc": "Alvo a 9 m soma 1d6 ao próx. ataque/TR; ou move desl. sem oportunidades; ou alvo a 9 m faz TR CAR CD 18 ou subtrai 1d6 do próx. ataque/TR."
        }
      ],
      "lairActions": [
        {
          "name": "Surto Cativante",
          "desc": "Seres vivos em 18 m: TR SAB CD 18 ou Enfeitiçados 1 rodada."
        },
        {
          "name": "Angústia Psíquica",
          "desc": "Raio 4,5 m a 36 m: TR CAR CD 18 ou 10 (3d6) Psíquico."
        },
        {
          "name": "Vendaval Psíquico",
          "desc": "Conjuradores concentrados em 9 m: TR INT CD 18 ou perdem concentração."
        }
      ],
      "lore": "Lorde corruptor tricéfalo (carneiro/passado, touro/presente, humano/futuro) que vende profecias verdadeiras em troca de assassinatos cirúrgicos (ND 14 no covil)."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_life_broker",
      "source": "ToB3",
      "priority": 6,
      "name": "Corretor de Vidas",
      "en": "Life Broker",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "13",
      "ac": 16,
      "hp": 190,
      "hpFormula": "20d8 + 100",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 20,
        "INT": 19,
        "SAB": 15,
        "CAR": 20
      },
      "saves": {
        "CON": 10,
        "SAB": 7,
        "CAR": 10
      },
      "skills": {
        "Arcanismo": 9,
        "Enganação": 10,
        "Percepção": 7,
        "Persuasão": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Urbano",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Extrair Essência Vital / Leitura Vital",
          "desc": "Em 10 min engarrafa tempo de vida cedido voluntariamente (zerar mata exigindo Desejo); em 1 min lê expectativa exata de vida a 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Florete."
        },
        {
          "name": "Florete",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Necrótico",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante mais 18 (4d8) Necrótico (mágico)."
        },
        {
          "name": "Banquete Vital (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "8d8",
          "dmgType": "Necrótico",
          "desc": "Inimigos vivos em 9 m: TR CON CD 18 ou 36 (8d8) Necrótico (metade em sucesso); ganha PV temp. = maior dano e Vantagem em ataques 1 turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Pés Ligeiros",
          "desc": "Realiza Correr, Desengajar ou Esquivar."
        }
      ],
      "lore": "Feérico elegante que lê o tempo exato restante na vida dos mortais e compra ou vende anos de expectativa de vida em frascos de cristal."
    },
    {
      "id": "tob3_nariphon",
      "source": "ToB3",
      "priority": 6,
      "name": "Nariphon",
      "en": "Nariphon",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "13",
      "ac": 10,
      "hp": 195,
      "hpFormula": "17d12 + 85",
      "initBonus": -3,
      "speed": {
        "walk": 4.5
      },
      "attrs": {
        "FOR": 24,
        "DES": 5,
        "CON": 21,
        "INT": 8,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 12,
        "Percepção": 7
      },
      "immunities": [
        "Concussão",
        "Perfurante",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado",
        "Caído"
      ],
      "senses": "Sentido Sísmico 36 m; Percepção passiva 17",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aparência Falsa / Clone Vegetal",
          "desc": "Imóvel parece árvore comum; controla até 6 clones vegetais e pode alternar sentidos com eles como Ação Bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro Raízes ou quatro Espinhos."
        },
        {
          "name": "Raízes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "2d10+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (2d10 + 7) Concussão, Agarrado (CD 18), Contido e 3 (1d6) Veneno/turno (4 raízes)."
        },
        {
          "name": "Espinhos",
          "atkType": "À Distância",
          "atkBonus": 12,
          "range": "9/36 m",
          "dmg": "3d6+7",
          "dmgType": "Perfurante",
          "save": "SAB CD 18",
          "desc": "Acerto: 17 (3d6 + 7) Perfurante; TR SAB CD 18 ou o espinho brota no chão como Clone Vegetal do alvo (como Árvore Desperta com tamanho/desl./sentidos do alvo; máx. 6)."
        }
      ],
      "bonusActions": [
        {
          "name": "Enterrar",
          "desc": "Enterra alvo agarrado sob a terra (Caído, Contido, sem ar; ação FOR CD 18 liberta)."
        }
      ],
      "lore": "Conífera carnívora colossal cuja seiva destila veneno mortal até para dragões imunes e cujos espinhos brotam clones vegetais das presas para trazer carne."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_nautiloid",
      "source": "ToB3",
      "priority": 6,
      "name": "Nautiloide",
      "en": "Nautiloid",
      "size": "Imenso",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "13",
      "ac": 18,
      "hp": 216,
      "hpFormula": "16d20 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "swim": 27
      },
      "attrs": {
        "FOR": 21,
        "DES": 15,
        "CON": 16,
        "INT": 7,
        "SAB": 12,
        "CAR": 6
      },
      "saves": {
        "CON": 8
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 90 m; Percepção passiva 16",
      "languages": "Entende Primordial (não fala), Telepatia limitada (interior da concha)",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Concha Encantada",
          "desc": "Domo de ar/água controlável (18×9×24 m, até 50 passageiros) com cobertura total externa e entrada só com permissão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Bicos e um Tentáculos."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "desc": "Acerto: 21 (3d10 + 5) Perfurante mais 9 (2d8) Veneno."
        },
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "9 m",
          "dmg": "2d12+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (2d12 + 5) Concussão, Agarrado (CD 18) e Contido (acertos automáticos; máx. 1)."
        },
        {
          "name": "Propulsão a Jato (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "10d8",
          "dmgType": "Energia",
          "desc": "Dispara 27 m para trás em linha 3 m: alvos em 4,5 m da origem e na linha fazem TR CON CD 18 ou 45 (10d8) Energia, empurrados 6 m e Caídos (metade sem cair)."
        }
      ],
      "reactions": [
        {
          "name": "Recolher-se",
          "desc": "+5 na CA até início do próx. turno ao ser alvo de um ataque."
        }
      ],
      "lore": "Molusco elemental abissal colossal cuja concha de mármore e ouro abriga um palácio mágico climatizado capaz de acomodar até 50 passageiros."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_tigebra",
      "source": "ToB3",
      "priority": 6,
      "name": "Tigebra",
      "en": "Tigebra",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 18,
      "hp": 190,
      "hpFormula": "20d10 + 80",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 18,
        "INT": 5,
        "SAB": 15,
        "CAR": 5
      },
      "saves": {
        "DES": 6,
        "CON": 9,
        "SAB": 7
      },
      "skills": {
        "Percepção": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m; Percepção passiva 17",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Veneno Potente / Fúria Final",
          "desc": "Ignora resistência a Veneno (imunidade vira resistência); a 0 PV a cabeça se destaca (Médio, 30 PV, 1 Mordida/turno) lutando por 1d4 rodadas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "4d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "save": "CON CD 17",
          "desc": "Acerto: 27 (4d10 + 5) Perfurante + 10 (3d6) Veneno; TR CON CD 17 ou Envenenado 1 min com desl. metade."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "4d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 23 (4d8 + 5) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Olhar Hipnótico",
          "save": "SAB CD 17",
          "desc": "Alvo a 18 m que a veja: TR SAB CD 17 ou Paralisado 1 turno (imune 24h após passar)."
        }
      ],
      "lore": "Abominação furiosa de tigre, lagarto-monitor e cabeça de naja cujo veneno fura resistências e cujo pescoço de serpente continua lutando após a morte."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_bat_king",
      "source": "CC",
      "priority": 7,
      "name": "Rei dos Morcegos",
      "en": "Bat King",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Neutro",
      "cr": "13",
      "ac": 17,
      "hp": 157,
      "hpFormula": "21d6 + 84",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 20,
        "CON": 19,
        "INT": 17,
        "SAB": 19,
        "CAR": 16
      },
      "saves": {
        "DES": 10,
        "CON": 9,
        "INT": 8,
        "CAR": 8
      },
      "skills": {
        "Acrobacia": 15,
        "Arcanismo": 14,
        "Enganação": 8,
        "História": 14,
        "Natureza": 14,
        "Percepção": 8,
        "Furtividade": 15,
        "Sobrevivência": 8
      },
      "resistances": [
        "Elétrico"
      ],
      "immunities": [
        "Veneno",
        "Psíquico",
        "Trovão"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Incapacitado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 18",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Audição Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da audição."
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
          "name": "Pacifismo Quiróptero / Rejuvenescimento / Metamorfo",
          "desc": "Morcegos/homens-morcego não o atacam; renasce em 1d6 dias num morcego; alterna entre humano, híbrido e morcego."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos (Humanoide/Híbrido)",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Mordida Sanguínea (Morcego/Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "5d6+5",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 22 (5d6 + 5) Perfurante; Humanoide faz TR CON CD 14 ou licantropia de homem-morcego."
        },
        {
          "name": "Maça do Oblívio (Humanoide/Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "4d4+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (4d4 + 5) Concussão."
        },
        {
          "name": "Guincho (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "6d10",
          "dmgType": "Trovão",
          "desc": "Cone 6 m: TR CON CD 18 ou 33 (6d10) Trovão (2× objetos/estruturas) e Surdo 1 min (metade sem ensurdecer)."
        },
        {
          "name": "Convocar Morcegos (2/Dia)",
          "desc": "Chama 2d4 Enxames de Morcegos (ou 1 Homem-Morcego em cidade) por 1 h."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem materiais. À vontade: Passos sem Pegadas, Despedaçar, Onda Trovejante. 3/dia cada: Escuridão, Vidência. 2/dia cada: Forma Etérea, Movimentação Livre. 1/dia cada: Projeção Astral, Teleporte."
        }
      ],
      "legendaryActions": [
        {
          "name": "Magia à Vontade / Detectar / Voo",
          "cost": 1,
          "desc": "Conjura magia à vontade; faz teste de Percepção; ou voa 15 m sem oportunidades (Morcego/Híbrido)."
        }
      ],
      "lore": "Paragão imortal de todos os morcegos e inimigo jurado do lorde demônio Camazotz que reencarna em 1d6 dias em outro morcego se morto."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_chittr_k_k",
      "source": "CC",
      "priority": 7,
      "name": "Chittr'k'k, Lorde Demônio dos Ratos",
      "en": "Chittr'k'k, Demon Lord of Rats",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "13",
      "ac": 16,
      "hp": 172,
      "hpFormula": "23d8 + 69",
      "initBonus": 6,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 22,
        "CON": 17,
        "INT": 21,
        "SAB": 20,
        "CAR": 10
      },
      "saves": {
        "DES": 11,
        "CON": 8,
        "INT": 10
      },
      "skills": {
        "Intuição": 10,
        "Percepção": 10,
        "Furtividade": 11
      },
      "resistances": [
        "Frio",
        "Elétrico"
      ],
      "immunities": [
        "Fogo",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 18 m; Percepção passiva 20",
      "languages": "Abissal, Comum, Dialeto do Vazio, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Dançarino do Fogo",
          "desc": "Sofrer Fogo ou Necrótico concede Movimentação Livre por 1 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas da Alma ou três Chamas Necróticas."
        },
        {
          "name": "Mordida da Alma",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 15 (2d8 + 6) Perfurante mais 7 (2d6) Necrótico."
        },
        {
          "name": "Chama Necrótica",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "3d8",
          "dmgType": "Necrótico",
          "desc": "Acerto: 13 (3d8) Necrótico."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Rápida",
          "desc": "Teleporta-se até 18 m."
        }
      ],
      "reactions": [
        {
          "name": "Devorar Alma",
          "save": "CON CD 18",
          "desc": "Quando ele ou um Rattok em 36 m reduz alguém a 0 PV, ganha 19 (3d12) PV temp. e alvo faz TR CON CD 18 ou sofre 2 falhas em TR de morte."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mordida da Alma / Tropeço",
          "cost": 1,
          "desc": "Faz 1 Mordida da Alma; ou rato derruba alvo a 18 m (TR DES CD 15 ou larga itens e cai Caído)."
        },
        {
          "name": "Sopro de Praga (2 Ações)",
          "cost": 2,
          "desc": "Fumaça em 3 m (imunes ratos/rattoks/demônios do vento): iniciar turno faz TR CON CD 15 ou 16 (3d10) Necrótico e Envenenado (metade sem envenenar)."
        }
      ],
      "lairActions": [
        {
          "name": "Nuvem de Imundície",
          "desc": "Raio 18 m: TR CON CD 15 ou Envenenado 1 rodada."
        },
        {
          "name": "Bolas de Ratos",
          "desc": "Até 3 alvos a 36 m (+11): 10 (3d6) Concussão e Desv. concentração 1 rodada."
        },
        {
          "name": "Rattoks Fantasmas",
          "desc": "Raio 6 m a 36 m (terreno difícil): TR DES CD 18 ou 39 (6d12) Necrótico (metade em sucesso)."
        }
      ],
      "lore": "Lorde demônio rato-humanoide fumando cachimbos de almas mortais (que conjuram Névoa Obscurecente, Névoa Mortal, Nuvem de Adagas e Nuvem Incendiária 1/dia) e comandando espiões de olhos vermelhos."
    },
    {
      "id": "cc_storm_lord",
      "source": "CC",
      "priority": 7,
      "name": "Senhor da Tempestade",
      "en": "Storm Lord",
      "size": "Enorme",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "13",
      "ac": 17,
      "hp": 171,
      "hpFormula": "18d12 + 54",
      "initBonus": 4,
      "speed": {
        "walk": 15,
        "fly": 15,
        "swim": 27
      },
      "attrs": {
        "FOR": 20,
        "DES": 18,
        "CON": 16,
        "INT": 12,
        "SAB": 14,
        "CAR": 18
      },
      "saves": {
        "FOR": 10,
        "CON": 8,
        "SAB": 7
      },
      "skills": {
        "Atletismo": 10,
        "Natureza": 6,
        "Percepção": 7
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Trovão"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Aquan",
      "habitats": [
        "Planar (Plano Elemental da Água)",
        "Subaquático",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Tempestade",
          "desc": "Raio 36 m: Desv. ataques à distância e Percepção, apaga chamas/névoa, voadores precisam pousar; iniciar turno em 9 m faz TR FOR CD 16 ou empurrado 4,5 m (aproximar custa dobro)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas ou dois Relâmpagos."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "7d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 29 (7d6 + 5) Concussão."
        },
        {
          "name": "Relâmpago",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "18 m",
          "dmg": "7d8",
          "dmgType": "Elétrico",
          "desc": "Acerto: 31 (7d8) Elétrico."
        },
        {
          "name": "Trovão Estrondoso (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "12d8",
          "dmgType": "Trovão",
          "desc": "Raio 9 m: TR CON CD 17 ou 54 (12d8) Trovão e Surdo permanente até Restauração Menor (metade sem ensurdecer)."
        }
      ],
      "lore": "Rei marinho elemental de espuma e nuvens negras cercado por um furacão de 36 metros que derruba voadores e repele invasores."
    },
    {
      "id": "cc_devil_shark",
      "source": "CC",
      "priority": 7,
      "name": "Tubarão-Demônio",
      "en": "Devil Shark",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "13",
      "ac": 16,
      "hp": 198,
      "hpFormula": "12d20 + 72",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "swim": 18
      },
      "attrs": {
        "FOR": 24,
        "DES": 14,
        "CON": 22,
        "INT": 14,
        "SAB": 20,
        "CAR": 14
      },
      "saves": {
        "DES": 7,
        "CON": 11,
        "SAB": 10
      },
      "skills": {
        "Intimidação": 7,
        "Religião": 7,
        "Percepção": 10,
        "Furtividade": 7,
        "Sobrevivência": 10
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 20",
      "languages": "Aquan, Dialeto Obscuro, Telepatia 36 m",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Frenesi de Sangue / Telepatia de Tubarões / Respiração Aquática",
          "desc": "Vantagem contra feridos; comanda tubarões em 36 m; respira só submerso."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "4d10+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 29 (4d10 + 7) Perfurante e Agarrado (CD 18)."
        },
        {
          "name": "Engolir",
          "desc": "Faz Mordida em Grande/menor agarrado; em acerto Engole (até 2 Grandes, 4 Médios ou 6 Pequenos; 21 [6d6] Ácido/turno; 30+ dano interno: TR CON CD 18 ou regurgita todos)."
        },
        {
          "name": "Sopro Congelante (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "12d8",
          "dmgType": "Frio",
          "desc": "Cone 18 m de água gelada: TR CON CD 18 ou 54 (12d8) Frio e empurrado 6 m (metade sem empurrar)."
        }
      ],
      "lore": "Tubarão colossal inteligente e cruel adorado por sahuagins que comanda tubarões telepaticamente e cospe água congelante."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_13_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
