/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 16
   Arquivo: data/monstros/nd-16.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_16_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_adult_blue_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão Azul Adulto",
      "en": "Adult Blue Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Leal e Mau",
      "cr": "16",
      "crLair": "17",
      "ac": 19,
      "hp": 212,
      "hpFormula": "17d12 + 102",
      "initBonus": 10,
      "speed": {
        "walk": 12,
        "burrow": 9,
        "fly": 24
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 23,
        "INT": 16,
        "SAB": 15,
        "CAR": 20
      },
      "saves": {
        "DES": 5,
        "SAB": 7
      },
      "skills": {
        "Percepção": 12,
        "Furtividade": 5
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 22",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Costa",
        "Deserto"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Despedaçar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "2d8+7",
          "dmgType": "Cortante",
          "extraDmg": "1d10 Elétrico",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 16 (2d8 + 7) Cortante mais 5 (1d10) Elétrico."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "11d10",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 19, linha de 27 m por 1,5 m. Falha: 60 (11d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 18), sem componentes materiais. À vontade: Detectar Magia, Invisibilidade, Mãos Mágicas, Despedaçar. 1/dia cada: Vidência, Remeter."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Voo Oculto",
          "desc": "Usa Conjuração para lançar Invisibilidade em si mesmo e voa até metade de seu deslocamento de voo (1/rodada)."
        },
        {
          "name": "Estrondo Sônico",
          "desc": "Usa Conjuração para lançar Despedaçar (1/rodada)."
        },
        {
          "name": "Golpe de Cauda",
          "desc": "Faz um ataque de Dilacerar."
        }
      ],
      "lair": "Dolinas (ao terminar Descanso Longo a 1,5 km, 1 em 1d20 abre dolina de 2d4×3 m, TR DES CD 15); Tempestades Rancorosas (redemoinhos e trovoadas a 1,5 km deixam área levemente obscurecida).",
      "lore": "Soberanos tirânicos dos desertos que comandam pequenos impérios, redes criminosas e cultos submissos."
    },
    {
      "id": "mm24_gulthias_blight",
      "source": "MM2024",
      "priority": 1,
      "name": "Praga de Gulthias",
      "en": "Gulthias Blight",
      "size": "Colossal",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "16",
      "ac": 20,
      "hp": 264,
      "hpFormula": "16d20 + 96",
      "initBonus": 5,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 22,
        "INT": 10,
        "SAB": 18,
        "CAR": 12
      },
      "skills": {
        "Percepção": 9
      },
      "resistances": [
        "Fogo",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Surdo"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 19",
      "languages": "Comum, Druídico",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sementes Corruptas",
          "desc": "Ao terminar um Descanso Longo, expele 1d6 sementes a até 9 m. Após 24 h, tornam-se criaturas sob seu controle (1d8: 1–4 Galho Corrupto; 5–6 Espinho Corrupto; 7–8 Vinha Corrupta)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques (Pancada ou Saraivada de Espinhos) e usa Raiz Drenadora de Vida."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "4d8+7",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 25 (4d8 + 7) Concussão."
        },
        {
          "name": "Saraivada de Espinhos",
          "atkType": "À Distância",
          "atkBonus": 12,
          "range": "18/54 m",
          "dmg": "3d8+7",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +12, alcance 18/54 m. Acerto: 20 (3d8 + 7) Perfurante."
        },
        {
          "name": "Raiz Drenadora de Vida",
          "save": "CON CD 20",
          "dmg": "2d6+7",
          "dmgType": "Necrótico",
          "desc": "TR CON CD 20, criatura Enorme ou menor visível a até 9 m. Falha: 14 (2d6 + 7) Necrótico, Agarrada (CD 17) por uma de seis raízes e Contida; sofre 14 (4d6) Necrótico no início de cada turno dela. O PV máximo do alvo diminui pelo dano necrótico sofrido e a praga recupera esse valor em PV."
        }
      ],
      "lore": "Árvores ancestrais vampíricas nascidas da estaca cravada no coração do vampiro Gulthias, geradoras de pragas."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_githyanki_dracomancer",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dracomante Githyanki",
      "en": "Githyanki Dracomancer",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Gith",
      "alignment": "Leal e Mau",
      "cr": "16",
      "ac": 18,
      "hp": 255,
      "hpFormula": "30d8 + 120",
      "initBonus": 8,
      "speed": {
        "walk": 9,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 18,
        "INT": 20,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 8,
        "CON": 9,
        "INT": 10,
        "SAB": 8
      },
      "skills": {
        "Arcanismo": 10,
        "Percepção": 8
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 18",
      "languages": "Comum, Dracônico, Gith",
      "habitats": [
        "Planos (Plano Astral)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Golpe Dracônico."
        },
        {
          "name": "Golpe Dracônico",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 10,
          "reach": "3 m",
          "range": "36 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "5d6 Fogo",
          "desc": "Ataque Corpo a Corpo ou à Distância: +10, alcance 3 m ou distância 36 m. Acerto: 12 (2d6 + 5) Cortante mais 17 (5d6) Fogo, e o alvo fica Amedrontado até o início do próximo turno do githyanki."
        },
        {
          "name": "Sopro de Dragão Conjurado (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "6d8",
          "dmgType": "Fogo",
          "extraDmg": "6d8 Energia",
          "desc": "TR DES CD 18, cone de 27 m. Falha: 27 (6d8) Fogo mais 27 (6d8) Energia (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 18, +10 ataque mágico), sem componentes. À vontade: Mãos Mágicas (invisível). 2/dia cada: Indetectabilidade (pessoal), Viagem Planar, Idiomas."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Nebuloso (3/Dia)",
          "desc": "Lança Passo Nebuloso sem componentes usando Inteligência."
        }
      ],
      "lore": "Arcanos githyanki que mantêm o pacto ancestral com Tiamat e dragões vermelhos."
    },
    {
      "id": "mm24_iron_golem",
      "source": "MM 2024",
      "priority": 1,
      "name": "Golem de Ferro",
      "en": "Iron Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "16",
      "ac": 20,
      "hp": 252,
      "hpFormula": "24d10 + 120",
      "initBonus": 9,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 9,
        "CON": 20,
        "INT": 3,
        "SAB": 11,
        "CAR": 1
      },
      "immunities": [
        "Fogo",
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende Comum mais dois outros idiomas, mas não fala",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Absorção de Fogo",
          "desc": "Sempre que submetido a dano de Fogo, recupera PV iguais ao dano de Fogo causado."
        },
        {
          "name": "Forma Imutável",
          "desc": "Não pode mudar de forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Braço Laminado ou Raio Ígneo em qualquer combinação."
        },
        {
          "name": "Braço Laminado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "3d8+7",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 20 (3d8 + 7) Cortante mais 10 (3d6) Fogo."
        },
        {
          "name": "Raio Ígneo",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "8d8",
          "dmgType": "Fogo",
          "desc": "Ataque à Distância: +10, alcance 36 m. Acerto: 36 (8d8) Fogo."
        },
        {
          "name": "Sopro Venenoso (Recarga 6)",
          "save": "CON CD 18",
          "dmg": "10d10",
          "dmgType": "Veneno",
          "desc": "TR CON CD 18, cone de 18 m. Falha: 55 (10d10) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Colossos blindados de ferro com núcleo mágico que guardam cofres e relíquias por gerações."
    },
    {
      "id": "mm24_marilith",
      "source": "MM 2024",
      "priority": 1,
      "name": "Marilith",
      "en": "Marilith",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "16",
      "ac": 16,
      "hp": 220,
      "hpFormula": "21d10 + 105",
      "initBonus": 10,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 20,
        "CON": 20,
        "INT": 18,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "FOR": 9,
        "CON": 10,
        "SAB": 8,
        "CAR": 10
      },
      "skills": {
        "Percepção": 8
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 18",
      "languages": "Abissal; telepatia 36 m",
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
          "name": "Reativa",
          "desc": "Pode realizar uma Reação em todos os turnos de combate."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz seis ataques de Lâmina do Pacto e usa Constrição."
        },
        {
          "name": "Lâmina do Pacto",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d10+5",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 10 (1d10 + 5) Cortante mais 7 (2d6) Necrótico."
        },
        {
          "name": "Constrição",
          "save": "FOR CD 17",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "desc": "TR FOR CD 17, criatura Média ou menor visível a até 1,5 m. Falha: 15 (2d10 + 4) Concussão, Agarrada (CD 14 para escapar) e Contida até escapar."
        }
      ],
      "bonusActions": [
        {
          "name": "Teleporte (Recarga 5–6)",
          "desc": "Teleporta-se até 36 m para um espaço desocupado que possa ver."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Gatilho: atingida por ataque corpo a corpo enquanto empunha uma arma. Adiciona +5 à CA contra aquele ataque."
        }
      ],
      "lore": "Demônios serpentinos de seis braços que comandam exércitos abissais com seis lâminas letais."
    },
    {
      "id": "mm24_planetar",
      "source": "MM 2024",
      "priority": 1,
      "name": "Planetário",
      "en": "Planetar",
      "size": "Grande",
      "type": "Celestial",
      "tag": "Anjo",
      "alignment": "Leal e Bom",
      "cr": "16",
      "ac": 19,
      "hp": 262,
      "hpFormula": "21d10 + 147",
      "initBonus": 10,
      "speed": {
        "walk": 12,
        "fly": 36,
        "hover": true
      },
      "attrs": {
        "FOR": 24,
        "DES": 20,
        "CON": 24,
        "INT": 19,
        "SAB": 22,
        "CAR": 25
      },
      "saves": {
        "FOR": 12,
        "CON": 12,
        "SAB": 11,
        "CAR": 12
      },
      "skills": {
        "Percepção": 11
      },
      "resistances": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 21",
      "languages": "Todos; telepatia 36 m",
      "habitats": [
        "Planos (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Consciência Divina",
          "desc": "O planetário sabe automaticamente quando ouve uma mentira."
        },
        {
          "name": "Restauração Exaltada",
          "desc": "Se morrer fora do Monte Celestia, desaparece e ganha novo corpo instantaneamente no Monte Celestia com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada Radiante ou usa Explosão Sagrada duas vezes."
        },
        {
          "name": "Espada Radiante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "extraDmg": "4d8 Radiante",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 14 (2d6 + 7) Cortante mais 18 (4d8) Radiante."
        },
        {
          "name": "Explosão Sagrada",
          "save": "DES CD 20",
          "dmg": "7d6",
          "dmgType": "Radiante",
          "desc": "TR DES CD 20, cada inimigo em esfera de 6 m de raio a até 36 m. Falha: 24 (7d6) Radiante (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 20), sem componentes materiais. À vontade: Detectar o Bem e o Mal. 1/dia cada: Comunhão, Controlar o Clima, Dissipar o Bem e o Mal, Reviver os Mortos."
        }
      ],
      "bonusActions": [
        {
          "name": "Auxílio Divino (2/Dia)",
          "desc": "Lança Curar Ferimentos, Invisibilidade, Restauração Menor ou Remover Maldição usando Carisma."
        }
      ],
      "lore": "Guerreiros angélicos que executam a justiça de deuses bondosos e discernem qualquer mentira."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_adult_silver_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Prateado Adulto",
      "en": "Adult Silver Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "16",
      "ac": 19,
      "hp": 216,
      "hpFormula": "16d12 + 112",
      "initBonus": 10,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 27,
        "DES": 10,
        "CON": 25,
        "INT": 16,
        "SAB": 13,
        "CAR": 22
      },
      "saves": {
        "DES": 5,
        "SAB": 6
      },
      "skills": {
        "História": 8,
        "Percepção": 11,
        "Furtividade": 5
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Urbano"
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
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro Paralisante ou por Conjuração para lançar Faca de Gelo."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "2d8+8",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Frio",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 17 (2d8 + 8) Cortante mais 4 (1d8) Frio."
        },
        {
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "CON CD 20",
          "dmg": "12d8",
          "dmgType": "Frio",
          "desc": "TR CON CD 20, cone de 18 m. Falha: 54 (12d8) Frio (metade em sucesso)."
        },
        {
          "name": "Sopro Paralisante",
          "save": "CON CD 20",
          "desc": "TR CON CD 20, cone de 18 m. 1ª Falha: Incapacitado até o fim do próximo turno (repete TR). 2ª Falha: Paralisado (repete TR ao fim de cada turno; encerra em 1 min)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 19, +11 ataque mágico), sem componentes materiais. À vontade: Detectar Magia, Imobilizar Monstro, Faca de Gelo, Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração). 1/dia cada: Tempestade de Gelo (5º círculo), Zona da Verdade."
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
            "save": "DES CD 19",
            "dmg": "4d6",
            "dmgType": "Frio",
            "desc": "TR DES CD 19, linha de 18 m por 3 m. Falha: 14 (4d6) Frio e empurrado até 9 m em linha reta para longe (metade em sucesso) (1/rodada)."
          },
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          }
        ]
      },
      "lair": {
        "desc": "Picos montanhosos e ilhas de nuvens esculpidas (ND 17 / 18.000 XP no covil).",
        "regionEffects": [
          "Rajadas Suaves: criaturas caindo a até 1,5 km descem a 18 m por rodada sem sofrer dano de queda.",
          "Sol e Tempestades: no covil, pode lançar Controlar o Clima sem componentes materiais (Carisma)."
        ]
      },
      "lore": "Dragões sociais e altruístas que caminham disfarçados entre povos mortais apoiando artistas, eruditos e instituições cívicas."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_hellfire_engine",
      "source": "MPMM",
      "priority": 2,
      "name": "Engenho de Fogo Infernal",
      "en": "Hellfire Engine",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "16",
      "ac": 18,
      "hp": 216,
      "hpFormula": "16d12 + 112",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 24,
        "INT": 2,
        "SAB": 10,
        "CAR": 1
      },
      "saves": {
        "DES": 8,
        "SAB": 5,
        "CAR": 0
      },
      "resistances": [
        "Frio",
        "Psíquico",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Exaustão",
        "Envenenado",
        "Inconsciente",
        "Paralisado",
        "Surdo"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende Infernal, mas não fala",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Existência Imutável",
          "desc": "Imune a magias ou efeitos que alterem sua forma."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Passeio Triturador de Carne",
          "save": "DES CD 18",
          "dmg": "8d6",
          "dmgType": "Concussão",
          "desc": "Move-se até seu deslocamento em linha reta atravessando criaturas Grandes ou menores: TR DES CD 18 ou Caído e 28 (8d6) Concussão (se parar em cima, fica Contido; FOR CD 18 para sair)."
        },
        {
          "name": "Armas de Fogo Infernal",
          "desc": "Usa 1 opção (alvos mortos viram Lêmures em Avernus em 1d4 h): 1–2 Jato Derretedor de Ossos (cone 18 m, DES CD 20 ou 11 [2d10] Fogo + 18 [4d8] Ácido + dano contínuo 1d10 Fogo + 2d8 Ácido até limpar com ação); 3–4 Mangual Elétrico (+10, 4,5 m, 18 [3d8+5] Concussão + 22 [5d8] Elétrico, + até 3 criaturas a 9 m DES CD 20 ou 5d8 Elétrico); 5–6 Canhão Trovejante (ponto a 36 m, raio 9 m, DES CD 20 ou 27 [5d10] Concussão + 19 [3d12] Trovão)."
        }
      ],
      "lore": "Máquina de guerra semiautônoma dos Nove Infernos que tritura exércitos e condena mortais mortos a renascer como lêmures."
    },
    {
      "id": "mpmm_phoenix",
      "source": "MPMM",
      "priority": 2,
      "name": "Fênix",
      "en": "Phoenix",
      "size": "Imenso",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "16",
      "ac": 18,
      "hp": 175,
      "hpFormula": "10d20 + 70",
      "initBonus": 8,
      "speed": {
        "walk": 6,
        "fly": 36
      },
      "attrs": {
        "FOR": 19,
        "DES": 26,
        "CON": 25,
        "INT": 2,
        "SAB": 21,
        "CAR": 18
      },
      "saves": {
        "SAB": 10,
        "CAR": 9
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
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
        "Deserto",
        "Montanha",
        "Planar (Plano Elemental do Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Morte Ígnea e Renascimento",
          "desc": "Ao morrer, explode em 18 m (TR DES CD 20 ou 22 [4d10] Fogo, metade em sucesso) e deixa ovo de brasa indestrutível (21 [6d6] Fogo ao toque) do qual renasce em 1d6 dias."
        },
        {
          "name": "Forma de Fogo",
          "desc": "Passa por frestas de 2,5 cm; tocar, acertar corpo a corpo a 1,5 m ou ter seu espaço invadido pela fênix causa 5 (1d10) Fogo; incendeia inflamáveis."
        },
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        },
        {
          "name": "Iluminação",
          "desc": "Luz plena 18 m e meia-luz por mais 18 m."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Bico e um de Garras Flamejantes."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "2d6+8",
          "dmgType": "Fogo",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 15 (2d6 + 8) Fogo."
        },
        {
          "name": "Garras Flamejantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "2d8+8",
          "dmgType": "Fogo",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 17 (2d8 + 8) Fogo."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move-se até seu deslocamento."
        },
        {
          "name": "Bicar",
          "cost": 1,
          "desc": "Faz um ataque de Bico."
        },
        {
          "name": "Rasante (2 Ações)",
          "cost": 2,
          "desc": "Move-se até seu deslocamento e faz um ataque de Garras Flamejantes."
        }
      ],
      "lore": "Ave elemental anciã de puro fogo que reduz o mundo a cinzas e renasce de um ovo de brasa indestrutível."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_storm_giant_quintessent",
      "source": "MPMM",
      "priority": 2,
      "name": "Gigante da Tempestade Quintessencial",
      "en": "Storm Giant Quintessent",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "16",
      "ac": 12,
      "hp": 230,
      "hpFormula": "20d12 + 100",
      "initBonus": 2,
      "speed": {
        "walk": 15,
        "swim": 15,
        "fly": 15
      },
      "attrs": {
        "FOR": 29,
        "DES": 14,
        "CON": 20,
        "INT": 17,
        "SAB": 20,
        "CAR": 19
      },
      "saves": {
        "FOR": 14,
        "CON": 10,
        "SAB": 10,
        "CAR": 9
      },
      "skills": {
        "Arcanismo": 8,
        "História": 8,
        "Percepção": 10
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
        "Trovão"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 20",
      "languages": "Comum, Gigante",
      "habitats": [
        "Costa",
        "Deserto",
        "Montanha",
        "Subaquático"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Resistência Lendária (1/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Elétrica ou usa Azagaia de Vento duas vezes."
        },
        {
          "name": "Espada Elétrica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "4,5 m",
          "dmg": "9d6+9",
          "dmgType": "Elétrico",
          "desc": "Ataque Corpo a Corpo: +14, alcance 4,5 m. Acerto: 40 (9d6 + 9) Elétrico."
        },
        {
          "name": "Azagaia de Vento",
          "dmg": "3d6+9",
          "dmgType": "Energia",
          "desc": "Arremessa vento em criatura visível a até 180 m: acerta automaticamente causando 19 (3d6 + 9) Energia."
        }
      ],
      "legendaryActions": [
        {
          "name": "Lufada",
          "cost": 1,
          "desc": "Criatura a até 18 m faz TR FOR CD 18 ou é movida até 6 m na horizontal."
        },
        {
          "name": "Trovão (2 Ações)",
          "cost": 2,
          "desc": "Criatura visível a até 180 m faz TR DES CD 18 ou sofre 22 (4d10) Trovão (metade em sucesso)."
        },
        {
          "name": "Um com a Tempestade (3 Ações)",
          "cost": 3,
          "desc": "No covil, dispersa-se na tempestade (inatingível; só faz ações de covil) até reaparecer no início de um turno."
        }
      ],
      "lairActions": [
        "Estrondo Ensurdecedor (Iniciativa 20): raio 6 m no covil, TR CON CD 18 ou Surdo até fim do próximo turno.",
        "Névoa: esfera de 6 m de névoa/água turva totalmente obscurecida que não dispersa com vento.",
        "Vendaval: linha de 18 m × 6 m no covil, TR FOR CD 18 ou empurrado 4,5 m (dispersa gás e apaga chamas)."
      ],
      "lore": "Gigante da tempestade ancião que escapou da morte dissolvendo sua essência em uma tormenta viva e semiconsciente."
    },
    {
      "id": "mpmm_githzerai_anarch",
      "source": "MPMM",
      "priority": 2,
      "name": "Githzerai Anarquista",
      "en": "Githzerai Anarch",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Gith",
      "alignment": "Qualquer Alinhamento",
      "cr": "16",
      "ac": 20,
      "hp": 144,
      "hpFormula": "17d8 + 68",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 21,
        "CON": 18,
        "INT": 18,
        "SAB": 20,
        "CAR": 14
      },
      "saves": {
        "FOR": 8,
        "DES": 10,
        "INT": 9,
        "SAB": 10
      },
      "skills": {
        "Arcanismo": 9,
        "Intuição": 10,
        "Percepção": 10
      },
      "senses": "Percepção passiva 20",
      "languages": "Gith",
      "habitats": [
        "Planar (Limbo)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Defesa Psíquica",
          "desc": "Sem armadura nem escudo, a CA inclui o modificador de Sabedoria."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Ataques Desarmados."
        },
        {
          "name": "Ataque Desarmado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Psíquico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 9 (1d8 + 5) Concussão mais 18 (4d8) Psíquico."
        },
        {
          "name": "Conjuração Inata (Psiônico)",
          "desc": "Sabedoria, CD 18, sem componentes. À vontade: Mãos Mágicas (invisível). 3/dia cada: Telecinese, Ver o Invisível. 1/dia cada: Globo de Invulnerabilidade, Muralha de Energia, Transição Planar."
        }
      ],
      "legendaryActions": [
        {
          "name": "Golpear",
          "cost": 1,
          "desc": "Faz um Ataque Desarmado."
        },
        {
          "name": "Teleporte",
          "cost": 1,
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 9 m."
        },
        {
          "name": "Mudar Gravidade (3 Ações)",
          "cost": 3,
          "desc": "Conjura Inverter a Gravidade (SAB), orientando a queda em qualquer direção."
        }
      ],
      "lairActions": [
        "Criar Objeto (Iniciativa 20): conjura Criação (9º círculo) usando substância do Limbo.",
        "Mover Objeto: move objeto visível a até 45 m com teste de SAB com Vantagem (CD 5 a 25 conforme tamanho).",
        "Relâmpago Psiônico: conjura Relâmpago (5º círculo) podendo alterar dano para Frio, Fogo, Psíquico, Radiante ou Trovão."
      ],
      "lore": "Místico supremo githzerai que molda a matéria caótica do Limbo para sustentar cidadelas inteiras (ND 17 no covil)."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_steel_predator",
      "source": "MPMM",
      "priority": 2,
      "name": "Predador de Aço",
      "en": "Steel Predator",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "16",
      "ac": 20,
      "hp": 207,
      "hpFormula": "18d10 + 108",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 17,
        "CON": 22,
        "INT": 4,
        "SAB": 14,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 8,
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Necrótico",
        "Trovão"
      ],
      "immunities": [
        "Psíquico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Entende Modron e idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Planar (Sigil / Mecânos)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d10+7",
          "dmgType": "Elétrico",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 18 (2d10 + 7) Elétrico."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d8+7",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 16 (2d8 + 7) Energia."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, sem componentes. 3/dia cada: Porta Dimensional (pessoal), Transição Planar (pessoal)."
        },
        {
          "name": "Rugido Atordoante (Recarga 5–6)",
          "save": "CON CD 19",
          "dmg": "6d10",
          "dmgType": "Trovão",
          "desc": "Cone de 18 m: TR CON CD 19 ou 33 (6d10) Trovão, larga tudo e fica Atordoado por 1 min (metade em sucesso; repete TR ao fim do turno)."
        }
      ],
      "lore": "Máquina assassina implacável fabricada em Sigil que rastreia um alvo designado através de qualquer plano de existência."
    },
    {
      "id": "mpmm_star_spawn_larva_mage",
      "source": "MPMM",
      "priority": 2,
      "name": "Prole Estelar Maga Larva",
      "en": "Star Spawn Larva Mage",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "16",
      "ac": 16,
      "hp": 168,
      "hpFormula": "16d8 + 96",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 23,
        "INT": 18,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 6,
        "SAB": 6,
        "CAR": 8
      },
      "skills": {
        "Percepção": 6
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
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Retornar aos Vermes",
          "desc": "Ao cair a 0 PV, vira Enxame de Insetos; se o enxame sobreviver, reconstrói a maga em 24 h."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Pancada ou Raio Místico."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "save": "CON CD 19",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 7 (1d8 + 3) Concussão; TR CON CD 19 ou Envenenado até o fim do próximo turno."
        },
        {
          "name": "Raio Místico",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "18 m",
          "dmg": "3d10+3",
          "dmgType": "Energia",
          "desc": "Ataque Mágico à Distância: +8, alcance 18 m. Acerto: 19 (3d10 + 3) Energia."
        },
        {
          "name": "Praga de Vermes (Recarga 6)",
          "save": "DES CD 19",
          "dmg": "5d8",
          "dmgType": "Necrótico",
          "desc": "Não-proles estelares a até 3 m: TR DES CD 19 ou 22 (5d8) Necrótico, Cegas e Contidas (sofrem 22 [5d8] Necrótico no início de cada turno da maga; repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Ilusão Menor, Mãos Mágicas, Mensagem. 1/dia: Dominar Monstro."
        }
      ],
      "reactions": [
        {
          "name": "Alimentar-se dos Fracos",
          "desc": "Quando criatura a até 6 m falha em uma salvaguarda, ganha 10 PV temporários."
        }
      ],
      "legendaryActions": [
        {
          "name": "Pancada",
          "cost": 1,
          "desc": "Faz um ataque de Pancada."
        },
        {
          "name": "Raio Místico (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Raio Místico."
        },
        {
          "name": "Nutrir (3 Ações)",
          "cost": 3,
          "desc": "Cada criatura contida por Praga de Vermes sofre 13 (3d8) Necrótico e a maga ganha 6 PV temporários."
        }
      ],
      "lore": "Conjurador mortal fundido com um emissário larval dos Males Antigos que se desfaz em enxame de vermes ao morrer e se reconstrói em 24 horas."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_titivilus",
      "source": "MPMM",
      "priority": 2,
      "name": "Titivilus",
      "en": "Titivilus",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "16",
      "ac": 20,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 6,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 22,
        "CON": 17,
        "INT": 24,
        "SAB": 22,
        "CAR": 26
      },
      "saves": {
        "DES": 11,
        "CON": 8,
        "SAB": 11,
        "CAR": 13
      },
      "skills": {
        "Enganação": 13,
        "Intimidação": 13,
        "Intuição": 11,
        "Persuasão": 13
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
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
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
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início do turno (bloqueado se sofrer Frio ou Radiante)."
        },
        {
          "name": "Ventriloquismo",
          "desc": "Pode projetar sua voz de qualquer ponto a até 18 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Espada de Prata e usa Palavra Aterradora."
        },
        {
          "name": "Espada de Prata",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Energia",
          "extraDmg": "3d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Energia mais 16 (3d10) Necrótico (reduz PV máx. em metade do dano necrótico)."
        },
        {
          "name": "Distorcer Palavras",
          "save": "CAR CD 21",
          "desc": "Criatura visível a até 18 m: TR CAR CD 21 ou Enfeitiçada por 1 min (repete TR se sofrer dano de Titivilus; imune 24h após passar)."
        },
        {
          "name": "Palavra Aterradora",
          "save": "SAB CD 21",
          "desc": "Criatura visível a até 3 m: TR SAB CD 21 ou Amedrontada por 1 min, obrigada a usar Disparada para fugir (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 21, sem componentes materiais. À vontade: Alterar-se, Imagem Maior, Indetectável, Remeter, Sugestão. 3/dia cada: Despistar, Modificar Memória."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 36 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Orientação Corrupta",
          "cost": 1,
          "desc": "Usa Distorcer Palavras, ou força criatura Enfeitiçada a até 18 m (TR CAR CD 21) a deixar Titivilus controlar seu próximo turno."
        },
        {
          "name": "Teleporte",
          "cost": 1,
          "desc": "Usa Teleporte."
        },
        {
          "name": "Agressão (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Espada de Prata e usa Palavra Aterradora."
        }
      ],
      "lore": "O astuto conselheiro-chefe de Dispater em Dis, mestre supremo da retórica, mentira e manipulação infernal."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_adult_cave_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão das Cavernas Adulto",
      "en": "Adult Cave Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "16",
      "ac": 18,
      "hp": 243,
      "hpFormula": "18d12 + 126",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 12,
        "burrow": 12
      },
      "attrs": {
        "FOR": 26,
        "DES": 12,
        "CON": 24,
        "INT": 12,
        "SAB": 12,
        "CAR": 20
      },
      "saves": {
        "DES": 6,
        "CON": 12,
        "SAB": 6,
        "CAR": 10
      },
      "skills": {
        "Percepção": 10
      },
      "immunities": [
        "Ácido",
        "Trovão",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 20",
      "languages": "Anão, Comum, Darakhul, Dracônico, Goblin",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Deslizar na Terra",
          "desc": "Move-se livremente através de terra e pedra sólida (pode deixar túneis de 4,5 m × 3 m se quiser)."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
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
          "reach": "4,5 m",
          "dmg": "3d6+8",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 18 (3d6 + 8) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "2d6+8",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 15 (2d6 + 8) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "2d8+8",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 17 (2d8 + 8) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 18",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 18 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "16d6",
          "dmgType": "Veneno",
          "desc": "Cone de 18 m: TR CON CD 18 ou 56 (16d6) Veneno e Envenenado até descanso curto/longo (metade sem envenenar em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 18, sem componentes materiais. À vontade: Detectar Magia, Falar com os Mortos. 3/dia cada: Contramagia, Escuridão, Teia, Turvar. 1/dia cada: Dissipar Magia, Imobilizar Pessoa."
        }
      ],
      "bonusActions": [
        {
          "name": "Aura de Escuridão",
          "desc": "Ativa/desativa escuridão de 6 m ao redor que bloqueia até Visão no Escuro."
        }
      ],
      "reactions": [
        {
          "name": "Rufo de Espinhos",
          "save": "DES CD 18",
          "dmg": "3d6",
          "dmgType": "Perfurante",
          "desc": "Criatura tentando entrar adjacente faz TR DES CD 18 ou sofre 10 (3d6) Perfurante e não entra a 1,5 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Reajustar Rufo / Cauda",
          "cost": 1,
          "desc": "Faz Percepção, recarrega Rufo de Espinhos ou ataca com Cauda."
        },
        {
          "name": "Mordida Rápida (2 Ações)",
          "cost": 2,
          "desc": "Faz dois ataques de Mordida."
        }
      ],
      "lairActions": [
        "Desabamento (Iniciativa 20): teto desaba sobre alvo visível a 36 m — 10 (3d6) Concussão, Caído e Contido (TR DES CD 15 metade sem conter; ação FOR CD 15 liberta).",
        "Fenda: abre fenda de 3 m × 3 m — TR DES CD 15 ou cai 6 m sofrendo 7 (2d6) Concussão + 7 (3d4) Perfurante.",
        "Praga de Insetos: esfera de 6 m a até 27 m até próxima iniciativa 20 — 22 (4d10) Perfurante (TR CON CD 18 metade)."
      ],
      "lore": "Predador cego e espinhoso do topo da cadeia do Subterrâneo que desliza pela rocha sólida e envolve túneis em escuridão venenosa."
    },
    {
      "id": "tob_adult_flame_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão das Chamas Adulto",
      "en": "Adult Flame Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "16",
      "ac": 19,
      "hp": 212,
      "hpFormula": "17d12 + 102",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 23,
        "INT": 17,
        "SAB": 14,
        "CAR": 20
      },
      "saves": {
        "DES": 7,
        "CON": 11,
        "SAB": 7,
        "CAR": 10
      },
      "skills": {
        "Enganação": 10,
        "Furtividade": 7,
        "Intuição": 7,
        "Percepção": 12,
        "Persuasão": 10
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 22",
      "languages": "Comum, Dracônico, Gigante, Ignan, Infernal, Orc",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Fogo Encarnado",
          "desc": "Todo dano de Fogo causado ignora resistência a Fogo (mas não imunidade)."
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
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 15 (2d10 + 4) Perfurante mais 7 (2d6) Fogo."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 18",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 18 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "18d6",
          "dmgType": "Fogo",
          "desc": "Cone de 18 m: TR DES CD 19 ou 63 (18d6) Fogo (metade em sucesso; ignora resistência) + TR SAB CD 18 ou Frenesi por 1 min."
        },
        {
          "name": "Chamas Mutantes",
          "desc": "Polimorfa-se em qualquer criatura imune a Fogo de tamanho e ND não superiores aos seus."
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
          "desc": "Raio 4,5 m: TR DES CD 17 ou 11 (2d6 + 4) Concussão e Caído; voa até metade do deslocamento."
        }
      ],
      "lairActions": [
        "Nuvem de Fumaça (Iniciativa 20): esfera de 6 m a até 36 m — TR CON CD 15 ou Cego por 1 min (repete TR ao fim do turno).",
        "Erupção Vulcânica: ponto a até 36 m (raio 6 m) — TR DES CD 15 ou Caído e Contido (ação FOR CD 15 liberta).",
        "Muralha de Fogo: 18 m × 3 m × 1,5 m a até 36 m — TR DES CD 15 ou 21 (6d6) Fogo ao surgir, entrar ou terminar turno nela."
      ],
      "lore": "Dragão das chamas adulto que tece conspirações políticas e coleciona lembranças chamuscadas de campeões arruinados."
    },
    {
      "id": "tob_adult_sea_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão dos Mares Adulto",
      "en": "Adult Sea Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "16",
      "ac": 19,
      "hp": 225,
      "hpFormula": "18d12 + 108",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "swim": 18,
        "fly": 24
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 23,
        "INT": 17,
        "SAB": 15,
        "CAR": 19
      },
      "saves": {
        "DES": 5,
        "CON": 11,
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 12
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 22",
      "languages": "Comum, Dracônico",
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
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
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
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "2d10+7",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Frio",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 18 (2d10 + 7) Perfurante mais 5 (1d10) Frio."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 14 (2d6 + 7) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "2d8+7",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +12, alcance 4,5 m. Acerto: 16 (2d8 + 7) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 17",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 17 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Sopro de Maré (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "6d10",
          "dmgType": "Concussão",
          "extraDmg": "6d10 Frio",
          "desc": "Cone de 18 m: TR DES CD 19 ou 33 (6d10) Concussão + 33 (6d10) Frio, empurrado 9 m e Caído (metade em sucesso)."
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
          "desc": "Raio 4,5 m: TR DES CD 20 ou 14 (2d6 + 7) Concussão e Caído; voa ou nada até metade do deslocamento."
        }
      ],
      "lairActions": [
        "Vórtices (Iniciativa 20): quatro vórtices (1,5 m × 9 m) no covil — TR DES CD 15 ou Contido (ação FOR CD 15 liberta).",
        "Muralha de Corais: 9 m × 9 m × 30 cm a até 36 m — tocar causa 18 (4d8) Veneno (TR CON CD 15 metade; cada 3 m tem CA 5, 30 PV).",
        "Dobra Temporal: até quatro criaturas visíveis a até 36 m fazem TR SAB CD 15 ou sofrem Lentidão até próxima iniciativa 20."
      ],
      "lore": "Soberano caprichoso das rotas marítimas que afunda galeões para adornar recifes e altares submersos."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_snow_queen",
      "source": "ToB",
      "priority": 4,
      "name": "Rainha Nevada",
      "en": "Snow Queen",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "16",
      "ac": 17,
      "hp": 123,
      "hpFormula": "19d8 + 38",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 18,
        "CON": 14,
        "INT": 18,
        "SAB": 20,
        "CAR": 18
      },
      "saves": {
        "DES": 9,
        "CON": 7,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 9,
        "Percepção": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 20",
      "languages": "Comum, Élfico, Gigante, Silvestre",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Passo Invernal",
          "desc": "Ignora terreno difícil de gelo/neve e caminha em superfícies geladas verticais."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e/ou Grinalda de Gelo."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante mais 7 (2d6) Frio."
        },
        {
          "name": "Grinalda de Gelo",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "24/96 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Ataque à Distância: +9, alcance 24/96 m. Acerto: 13 (2d8 + 4) Cortante mais 7 (2d6) Frio e -3 m deslocamento até fim do próx. turno."
        },
        {
          "name": "Estalo Gélido (Recarga 5–6)",
          "save": "CON CD 17",
          "desc": "Criaturas a até 9 m (não imunes a Frio): TR CON CD 17 ou +1 nível de exaustão."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17 (+9 ataque), sem componentes materiais. À vontade: Mísseis Mágicos, Névoa Obscurecente, Raio de Gelo. 3/dia cada: Esfera Congelante, Esfriar Metal (como Esquentar Metal, dano Frio). 1/dia: Cone de Frio."
        }
      ],
      "reactions": [
        {
          "name": "Estilhaços de Gelo",
          "save": "DES CD 17",
          "dmg": "2d10",
          "dmgType": "Perfurante",
          "extraDmg": "2d10 Frio",
          "desc": "Ao ser atingida corpo a corpo, atacante faz TR DES CD 17 ou sofre 11 (2d10) Perfurante + 11 (2d10) Frio (0 em sucesso)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Grinalda de Gelo / Neve Cegante",
          "cost": 1,
          "desc": "Ataca com Grinalda ou alvo visível a 30 m faz TR CON CD 17 ou fica Cego até fim do próx. turno."
        },
        {
          "name": "Manto de Neve (2 Ações)",
          "cost": 2,
          "desc": "Raio 9 m a até 18 m vira terreno difícil até fim do próx. turno: TR FOR CD 17 ou Contido."
        }
      ],
      "lairActions": [
        "Muralha de Neve (Iniciativa 20): 18 m × 3 m × 1,5 m a até 36 m — TR DES CD 15 ou 18 (4d8) Frio ao surgir ou tocar (seção 3 m: CA 5, 15 PV, Vuln. Fogo).",
        "Vento Cortante: criaturas não imunes a Frio a até 18 m têm Desvantagem em TR contra Frio até próxima iniciativa 20.",
        "Brilho Ofuscante: ataques contra a Rainha e aliados no covil têm Desvantagem até próxima iniciativa 20."
      ],
      "lore": "Morrinn de Grokeheim, filha de Bórea e mãe das donzelas gélidas, soberana implacável dos reinos congelados e gigantes invernais."
    },
    {
      "id": "tob_river_king",
      "source": "ToB",
      "priority": 4,
      "name": "Rei do Rio",
      "en": "River King",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "16",
      "ac": 18,
      "hp": 152,
      "hpFormula": "16d8 + 80",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 17,
        "CON": 20,
        "INT": 14,
        "SAB": 13,
        "CAR": 17
      },
      "saves": {
        "DES": 8,
        "CON": 10,
        "SAB": 6
      },
      "skills": {
        "Furtividade": 8,
        "Intimidação": 8,
        "Natureza": 7,
        "Percepção": 6
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Trovão",
        "Concussão/Perfurante/Cortante (exceto ferro frio)"
      ],
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Elemental, Élfico, Gigante",
      "habitats": [
        "Floresta",
        "Costa",
        "Subaquático",
        "Planar (Faéria)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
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
          "desc": "Faz três ataques de Espada Longa e/ou Explosão Inundante."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Elétrico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 9 (1d8 + 5) ou 10 (1d10 + 5) Cortante mais 10 (3d6) Elétrico."
        },
        {
          "name": "Explosão Inundante",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "36 m",
          "dmg": "4d8",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Ataque Mágico à Distância: +8, alcance 36 m. Acerto: 18 (4d8) Concussão; TR FOR CD 16 ou Caído e empurrado até 18 m."
        },
        {
          "name": "Sorvedouro Agarrador (Recarga 5–6)",
          "save": "FOR CD 16",
          "dmg": "2d10",
          "dmgType": "Concussão",
          "desc": "Cilindro 3 m × 4,5 m a até 18 m por 1 min: TR FOR CD 16 ou 11 (2d10) Concussão (e ao fim de cada turno), Contido e sem respirar (ação FOR CD 16 escapa; nadadores têm Vantagem)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16 (+8 ataque), sem componentes materiais. À vontade: Criar ou Destruir Água, Respirar na Água, Toque Chocante. 3/dia cada: Controlar Água, Movimentação Livre. 1/dia: Corrente de Relâmpagos."
        }
      ],
      "reactions": [
        {
          "name": "Corrente Afiada",
          "desc": "Quando criatura ao alcance se levanta de Caída, faz ataque de Espada Longa com Vantagem."
        }
      ],
      "legendaryActions": [
        {
          "name": "Espada Longa / Fluxo",
          "cost": 1,
          "desc": "Ataca com Espada Longa ou move metade do deslocamento sem provocar oportunidades."
        },
        {
          "name": "Ondulação (2 Ações)",
          "cost": 2,
          "desc": "Todos os ataques contra ele têm Desvantagem até seu próximo turno."
        }
      ],
      "lairActions": [
        "Torrente (Iniciativa 20): linha de 18 m × 3 m — TR FOR CD 15 ou arrastado 6 m e 9 (2d8) Concussão.",
        "Afogamento Súbito: alvo visível a 18 m faz TR CON CD 15 ou começa a sufocar (repete TR ou aliado faz Medicina CD 15).",
        "Presença Autoritária: alvo visível a 36 m faz TR CAR CD 15 ou fica Enfeitiçado até próxima iniciativa 20."
      ],
      "lore": "Sua Majestade Ondulante, Ulorian — caprichoso soberano feérico da Corte Ondulante e dos elfos do rio."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_bathael",
      "source": "ToB2",
      "priority": 5,
      "name": "Bathael, o Senhor Exilado",
      "en": "Bathael, the Exiled Lord",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "16",
      "ac": 17,
      "hp": 199,
      "hpFormula": "19d12 + 76",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 27,
        "DES": 10,
        "CON": 19,
        "INT": 21,
        "SAB": 18,
        "CAR": 23
      },
      "saves": {
        "DES": 5,
        "CON": 9,
        "SAB": 9,
        "CAR": 11
      },
      "skills": {
        "Enganação": 11,
        "Percepção": 9
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 4,5 m; Percepção passiva 19",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Subterrâneo",
        "Planar (Abismo)"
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
          "name": "Borbulhar Blasfemo",
          "desc": "Não-corruptores iniciando turno a 4,5 m ouvindo-o fazem TR CAR CD 20 ou sofrem 7 (2d6) Psíquico e ficam Enfeitiçados 1 min (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Maldição Vil e faz um ataque de Corrente e um de Mordida."
        },
        {
          "name": "Corrente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "9 m",
          "dmg": "3d8+8",
          "dmgType": "Concussão",
          "save": "FOR CD 18",
          "desc": "Acerto: 21 (3d8 + 8) Concussão; TR FOR CD 18 ou puxado até 7,5 m."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "2d12+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 21 (2d12 + 8) Perfurante."
        },
        {
          "name": "Maldição Vil",
          "save": "CON/SAB CD 18",
          "desc": "Alvo a 36 m (não repete seguida; Remover Maldição encerra): Abrasadora (TR CON ou 22 [4d10] Ácido/turno, dissolve a 0 PV), Ensurdecedora (TR CON ou 45 [10d8] Trovão, Surdo e Desv. ataques 1 min) ou Enlouquecedora (TR SAB ou loucura de curto prazo 1 min)."
        }
      ],
      "lore": "Lorde demônio deposto com corpo inferior de larva e bocarra no ventre que conspira nos esgotos de grandes cidades."
    },
    {
      "id": "tob2_nephirron_devil",
      "source": "ToB2",
      "priority": 5,
      "name": "Diabo Nephirron",
      "en": "Nephirron Devil",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "16",
      "ac": 19,
      "hp": 225,
      "hpFormula": "18d12 + 108",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 27,
        "DES": 14,
        "CON": 23,
        "INT": 22,
        "SAB": 19,
        "CAR": 25
      },
      "saves": {
        "DES": 7,
        "CON": 11,
        "SAB": 9
      },
      "skills": {
        "Arcanismo": 11,
        "Enganação": 12,
        "Intuição": 9,
        "Intimidação": 12,
        "Percepção": 9,
        "Persuasão": 12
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
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 27 m; Percepção passiva 19",
      "languages": "Dracônico, Infernal, Telepatia 36 m",
      "habitats": [
        "Montanha",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Mestre Mentiroso",
          "desc": "Vantagem em Enganação ao contar mentiras."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d8+8",
          "dmgType": "Perfurante",
          "save": "CON CD 19",
          "desc": "Acerto: 26 (4d8 + 8) Perfurante; TR CON CD 19 (Dragões e draconatos têm Desv.) ou Inconsciente 1 min."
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
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 20, sem componentes materiais. À vontade: Detectar Pensamentos, Proteção contra o Bem e o Mal, Teleporte (pessoal + 68 kg). 3/dia cada: Coluna de Chamas, Vidência, Muralha de Gelo. 1/dia cada: Confusão, Sugestão em Massa, Alterar Forma (dragão ou humanoide)."
        }
      ],
      "reactions": [
        {
          "name": "Esculpir Sopro (Recarga 6)",
          "desc": "Abre um vácuo protetor contra magia de área ou arma de sopro, passando automaticamente no TR e sofrendo 0 dano."
        }
      ],
      "lore": "Nobre infernal de corpo dracônico e língua de serpente especializado em seduzir, corromper e escravizar dragões."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_nauthveli",
      "source": "ToB2",
      "priority": 5,
      "name": "Nauthveli",
      "en": "Illhveli, Nauthveli",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "16",
      "ac": 18,
      "hp": 280,
      "hpFormula": "16d20 + 112",
      "initBonus": 0,
      "speed": {
        "walk": 3,
        "swim": 18
      },
      "attrs": {
        "FOR": 30,
        "DES": 10,
        "CON": 25,
        "INT": 6,
        "SAB": 15,
        "CAR": 12
      },
      "saves": {
        "FOR": 15,
        "CON": 12,
        "SAB": 7
      },
      "skills": {
        "Atletismo": 15,
        "Percepção": 7
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Subaquático",
        "Ártico",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Terror dos Sete Mares / Monstro de Cerco / Prender Respiração",
          "desc": "Iniciar turno a 18 m exige TR SAB CD 18 (Desv. na água) ou Amedrontado 1 min (imune 24h após passar); dobro de dano a estruturas; prende fôlego 1 h."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "3 m",
          "dmg": "6d6+10",
          "dmgType": "Perfurante",
          "desc": "Acerto: 31 (6d6 + 10) Perfurante, Agarrado (CD 18) e Contido."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "6 m",
          "dmg": "4d8+10",
          "dmgType": "Concussão",
          "desc": "Acerto: 28 (4d8 + 10) Concussão."
        },
        {
          "name": "Engolir",
          "desc": "Morde alvo Grande ou menor agarrado engolindo-o: Cego, Contido, Cobertura Total, 28 (8d6) Ácido/turno (40+ dano interno exige TR CON CD 22 para não regurgitar)."
        },
        {
          "name": "Mugido Trovejante (Recarga 5–6)",
          "save": "DES CD 20",
          "dmg": "12d8",
          "dmgType": "Trovão",
          "desc": "Cone de 18 m: TR DES CD 20 ou 54 (12d8) Trovão, empurrado 4,5 m e Caído (metade sem empurrar)."
        }
      ],
      "lore": "Baleia maligna colossal com cabeça bovina de presas ferozes obcecada em devorar gado e navios tripulados por minotauros."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_vent_linnorm",
      "source": "ToB2",
      "priority": 5,
      "name": "Linnorm de Fenda",
      "en": "Vent Linnorm",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "16",
      "ac": 19,
      "hp": 247,
      "hpFormula": "15d20 + 90",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "swim": 24
      },
      "attrs": {
        "FOR": 25,
        "DES": 14,
        "CON": 23,
        "INT": 14,
        "SAB": 14,
        "CAR": 17
      },
      "saves": {
        "FOR": 12,
        "DES": 7,
        "CON": 11,
        "CAR": 8
      },
      "skills": {
        "Intimidação": 8,
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum, Dracônico",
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
          "name": "Faro de Sangue",
          "desc": "Fareja sangue na água a 8 km e tem Vantagem em Percepção/Sobrevivência para rastrear feridos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Aterradora e faz uma Mordida e duas Caudas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "2d10+7",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Necrótico",
          "desc": "Acerto: 18 (2d10 + 7) Perfurante mais 14 (4d6) Necrótico."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "6 m",
          "dmg": "2d8+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d8 + 7) Concussão; Grande ou menor fica Agarrado (CD 18) e Contido (máx. 2)."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 16",
          "desc": "Alvos a 36 m: TR SAB CD 16 ou Amedrontados 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro de Tinta (Recarga 5–6)",
          "save": "CON CD 19",
          "dmg": "15d6",
          "dmgType": "Necrótico",
          "desc": "Cone de 18 m: TR CON CD 19 ou 52 (15d6) Necrótico e Cego 1 min (metade sem cegar)."
        }
      ],
      "lore": "Dragão primordial serpentino de fossas hidrotermais oceânicas que caça krakens, dragões marinhos e detesta mortalmente aboletes."
    },
    {
      "id": "tob2_massive_malleable",
      "source": "ToB2",
      "priority": 5,
      "name": "Maleável Maciço",
      "en": "Massive Malleable",
      "size": "Imenso",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "16",
      "ac": 14,
      "hp": 248,
      "hpFormula": "16d20 + 80",
      "initBonus": -1,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 26,
        "DES": 8,
        "CON": 20,
        "INT": 21,
        "SAB": 17,
        "CAR": 10
      },
      "saves": {
        "INT": 10,
        "SAB": 8,
        "CAR": 5
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 13",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Mutabilidade Controlada / Absorção Psíquica",
          "desc": "Passa por 2,5 cm; metamorfose dura 1 turno; dano Psíquico o cura igualmente."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Gavinha de Carne."
        },
        {
          "name": "Gavinha de Carne",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "5d6+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 25 (5d6 + 8) Concussão e Agarrado (CD 18)."
        },
        {
          "name": "Dreno Psíquico",
          "save": "INT CD 18",
          "dmg": "16d8",
          "dmgType": "Psíquico",
          "desc": "Alvo agarrado: TR INT CD 18 ou 72 (16d8) Psíquico (metade em sucesso) reduzindo PV máx. igualmente (0 PV máx. vira Maleável Menor)."
        },
        {
          "name": "Separar Maleáveis",
          "desc": "Divide-se em 16 Menores, 4 Moderados ou 2 Maiores dividindo seus PV."
        }
      ],
      "bonusActions": [
        {
          "name": "Absorver Maleável",
          "desc": "Absorve 1 Maleável Menor, Moderado ou Maior a 1,5 m recuperando os PV dele."
        }
      ],
      "reactions": [
        {
          "name": "Separação Súbita",
          "desc": "Ao sofrer 30+ dano em 1 ataque, usa Separar Maleáveis repartindo o dano igualmente."
        }
      ],
      "lore": "Pesadelo titânico nascido da fusão de dezesseis maleáveis que ambiciona drenar toda mente do mundo."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_arcane_leviathan",
      "source": "ToB3",
      "priority": 6,
      "name": "Leviatã Arcano",
      "en": "Arcane Leviathan",
      "size": "Imenso",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "16",
      "ac": 17,
      "hp": 279,
      "hpFormula": "18d20 + 90",
      "initBonus": -3,
      "speed": {
        "walk": 3,
        "swim": 18
      },
      "attrs": {
        "FOR": 26,
        "DES": 5,
        "CON": 21,
        "INT": 5,
        "SAB": 17,
        "CAR": 8
      },
      "saves": {
        "FOR": 13,
        "CON": 10,
        "INT": 2,
        "SAB": 8,
        "CAR": 4
      },
      "resistances": [
        "Ácido",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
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
        "Cego",
        "Surdo"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 13",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Inexpugnável / Monstro de Cerco",
          "desc": "Evasão em TODAS as salvaguardas por metade do dano; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Pancada e duas Garras, ou quatro Relâmpagos."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "4d8+8",
          "dmgType": "Cortante",
          "desc": "Acerto: 26 (4d8 + 8) Cortante; Enorme ou menor fica Agarrado (CD 19; 2 garras)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "4d4+8",
          "dmgType": "Concussão",
          "save": "FOR CD 19",
          "desc": "Acerto: 18 (4d4 + 8) Concussão; TR FOR CD 19 ou Caído."
        },
        {
          "name": "Relâmpago",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "45/180 m",
          "dmg": "4d6+3",
          "dmgType": "Elétrico",
          "desc": "Acerto: 17 (4d6 + 3) Elétrico."
        },
        {
          "name": "Descarga de Pilone (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "10d8",
          "dmgType": "Elétrico",
          "desc": "Raio 9 m a 60 m: TR DES CD 19 ou 45 (10d8) Elétrico e Cego 1 turno (metade sem cegar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Barragem Arcana",
          "save": "CON CD 19",
          "dmg": "10d6",
          "dmgType": "Radiante",
          "desc": "Alvo a 36 m brilha e no fim do próx. turno dele faz TR CON CD 19 ou 35 (10d6) Radiante (metade em sucesso) dividido igualmente entre ele e todos a 3 m."
        }
      ],
      "lore": "Crustáceo mecânico colossal de cerâmica rúnica e pilares cristalinos construído por um império submarino extinto."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_adult_prismatic_dragon",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragão Prismático Adulto",
      "en": "Adult Prismatic Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "16",
      "ac": 18,
      "hp": 212,
      "hpFormula": "17d12 + 102",
      "initBonus": 0,
      "speed": {
        "walk": 15,
        "climb": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 10,
        "CON": 23,
        "INT": 18,
        "SAB": 15,
        "CAR": 17
      },
      "saves": {
        "DES": 5,
        "CON": 11,
        "SAB": 7,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 9,
        "Percepção": 12,
        "Furtividade": 5
      },
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 22",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Subterrâneo"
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
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (2d10 + 6) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d6 + 6) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (2d8 + 6) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 16",
          "desc": "Raio 36 m: TR SAB CD 16 ou Amedrontado 1 min (imune 24h após passar)."
        },
        {
          "name": "Armas de Sopro (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "10d8",
          "dmgType": "Radiante",
          "desc": "Feixe de Luz (linha 27×1,5 m: TR DES CD 19 ou 45 [10d8] Radiante) OU Rajada Arco-Íris (cone 18 m: TR DES CD 19 ou 36 [8d8] dividido entre ≥2 tipos elementais)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 17, sem materiais. À vontade: Enfeitiçar Pessoa, Leque Cromático, Luzes Dançantes. 3/dia: Rajada Prismática. 1/dia: Muralha Prismática."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Ataque de Cauda",
          "cost": 1,
          "desc": "Teste de Percepção ou faz um ataque de Cauda."
        },
        {
          "name": "Conjurar / Asas Cintilantes (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração; ou raio 6 m faz TR SAB CD 16 ou 11 (2d10) Radiante e Cego até próx. turno."
        }
      ],
      "lore": "Dragão prismático adulto orgulhoso de seus bosques subterrâneos de cristal e ciumento dos monólitos cristalinos."
    },
    {
      "id": "tob3_cave_sovereign",
      "source": "ToB3",
      "priority": 6,
      "name": "Soberano das Cavernas",
      "en": "Cave Sovereign",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "16",
      "ac": 18,
      "hp": 253,
      "hpFormula": "22d12 + 110",
      "initBonus": -1,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 25,
        "DES": 8,
        "CON": 20,
        "INT": 16,
        "SAB": 12,
        "CAR": 20
      },
      "saves": {
        "CON": 10,
        "INT": 8,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Veneno",
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m, Sentido Sísmico 18 m; Percepção passiva 16",
      "languages": "Entende todos (não fala), Telepatia 36 m",
      "habitats": [
        "Subterrâneo"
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
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Luzes Mortais / Inescrutável / Forma Sinuosa",
          "desc": "Iniciar turno a 9 m vendo-o exige TR SAB CD 18 ou Incapacitado com desl. 0 (falha por 5+: Atordoado; pode desviar olhar); imune a leitura mental/adivinhação; passa por aberturas Pequenas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida (ou Cauda) e duas Pancadas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "4d8+7",
          "dmgType": "Perfurante",
          "extraDmg": "2d10 Veneno",
          "desc": "Acerto: 25 (4d8 + 7) Perfurante mais 11 (2d10) Veneno."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "3d10+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 23 (3d10 + 7) Concussão."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "3d12+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 26 (3d12 + 7) Cortante; Grande ou menor fica Agarrado (CD 18) e Contido."
        },
        {
          "name": "Consumir Alma (Recarga 5–6)",
          "save": "SAB CD 18",
          "dmg": "10d10",
          "dmgType": "Psíquico",
          "desc": "Até 3 alvos a 18 m afetados por Luzes Mortais: TR SAB CD 18 (Desv. se Atordoado) ou 55 (10d10) Psíquico (metade em sucesso); cura metade do total causado e humanoides mortos erguem-se em 1d4 rodadas como Zumbis (máx. 30)."
        },
        {
          "name": "Conjuração (Psiônica)",
          "desc": "Carisma, CD 18, sem componentes. À vontade: Detectar Pensamentos, Mãos Mágicas (invisível). 3/dia cada: Porta Dimensional, Telecinese. 1/dia: Terreno Alucinógeno (ação)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover / Puxão Telecinético",
          "cost": 1,
          "desc": "Move seu desl. sem oportunidades, ou puxa alvo afetado por Luzes Mortais até 6 m."
        },
        {
          "name": "Conjurar Magia / Ataque de Cauda (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração ou faz uma Cauda."
        }
      ],
      "lairActions": [
        {
          "name": "Topografia Desorientadora",
          "desc": "Até 3 alvos a 18 m: TR SAB CD 18 ou tratam 36 m ao redor como terreno difícil por 1 rodada."
        },
        {
          "name": "Perturbar Luz",
          "desc": "Até 3 alvos a 18 m: TR SAB CD 18 ou luz reduzida em 1 nível (escuridão vira mágica) por 1 rodada."
        },
        {
          "name": "Paisagem Enlouquecedora",
          "desc": "Até 3 alvos a 18 m: TR SAB CD 18 ou loucura de curto prazo por 1d4 rodadas."
        }
      ],
      "lore": "Horror subterrâneo híbrido de enguia, aranha e crustáceo cujas antenas bioluminescentes arrancam almas deixando zumbis vazios."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_primordial_surge",
      "source": "ToB3",
      "priority": 6,
      "name": "Surto Primordial",
      "en": "Primordial Surge",
      "size": "Imenso",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "16",
      "ac": 19,
      "hp": 232,
      "hpFormula": "15d20 + 75",
      "initBonus": 6,
      "speed": {
        "walk": 12,
        "fly": 27
      },
      "attrs": {
        "FOR": 14,
        "DES": 22,
        "CON": 20,
        "INT": 5,
        "SAB": 14,
        "CAR": 6
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Inconsciente",
        "Agarrado",
        "Caído",
        "Contido"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 12",
      "languages": "Primordial",
      "habitats": [
        "Planar (Planos Elementais)",
        "Planície",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Primordial / Vida da Morte",
          "desc": "Passa por 2,5 cm/ocupa espaços (7 [2d6] elemental ao toque/entrada; iniciar dentro exige TR CON CD 18 ou Cego e Surdo); ao morrer floresce 15 m e revive mortos (<1 dia) com 4 (1d8) PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Golpe Elemental."
        },
        {
          "name": "Golpe Elemental",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 11,
          "reach": "4,5 m",
          "range": "18 m",
          "dmg": "4d10+6",
          "dmgType": "Elétrico",
          "desc": "Acerto: 28 (4d10 + 6) Ácido, Frio, Fogo, Elétrico ou Trovão (escolha)."
        },
        {
          "name": "Tempestade Primordial (Recarga 6)",
          "save": "DES CD 18",
          "dmg": "5d10+5d10",
          "dmgType": "Ácido",
          "desc": "Raio 9 m: Chuva Restauradora (vivos curam 27 [5d10] PV e plantas crescem) OU Chuva Ruinosa (TR DES CD 18 ou 27 [5d10] Ácido + 27 [5d10] Fogo e coberto sofrendo +5 [1d10] Ácido + 5 [1d10] Fogo/turno até ação)."
        }
      ],
      "lore": "Frente de tempestade cósmica nascida na alvorada dos planos que alterna chuvas de destruição ácida com explosões de vida (ressuscita mortos <1 dia em 15 m ao morrer)."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_ophanim",
      "source": "CC",
      "priority": 7,
      "name": "Anjo, Ophanim",
      "en": "Ophanim",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "16",
      "ac": 19,
      "hp": 212,
      "hpFormula": "17d10 + 119",
      "initBonus": 6,
      "speed": {
        "walk": 15,
        "fly": 36
      },
      "attrs": {
        "FOR": 24,
        "DES": 22,
        "CON": 25,
        "INT": 22,
        "SAB": 24,
        "CAR": 26
      },
      "saves": {
        "INT": 11,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Intuição": 12,
        "Percepção": 12
      },
      "resistances": [
        "Radiante"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Consciência Divina",
          "desc": "Sabe automaticamente se ouvir uma mentira."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Luz do Julgamento."
        },
        {
          "name": "Luz do Julgamento",
          "atkType": "Mágico à Distância",
          "atkBonus": 13,
          "range": "24/96 m",
          "dmg": "4d8",
          "dmgType": "Radiante",
          "desc": "Acerto: 18 (4d8) Radiante."
        },
        {
          "name": "Fogo Sagrado (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "18d6",
          "dmgType": "Radiante",
          "desc": "Raio 9 m: TR DES CD 19 ou 63 (18d6) Radiante (metade em sucesso; Humanoide reduzido a 0 PV vira cinzas)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 21, sem materiais. À vontade: Bênção, Detectar o Bem e Mal, Invisibilidade (pessoal), Vidência, Taumaturgia. 3/dia cada: Dissipar o Bem e Mal, Terremoto, Aura Sagrada. 1/dia cada: Comunhão, Proibição, Ressurreição Verdadeira."
        }
      ],
      "lore": "Par de rodas flamejantes concêntricas cobertas de olhos insones que personificam a justiça direta e inflexível dos deuses."
    },
    {
      "id": "cc_brother_ox",
      "source": "CC",
      "priority": 7,
      "name": "Irmão Boi",
      "en": "Brother Ox",
      "size": "Enorme",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Leal e Neutro",
      "cr": "16",
      "ac": 18,
      "hp": 200,
      "hpFormula": "16d12 + 96",
      "initBonus": 4,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 21,
        "DES": 18,
        "CON": 22,
        "INT": 17,
        "SAB": 24,
        "CAR": 19
      },
      "saves": {
        "FOR": 10,
        "DES": 9,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Acrobacia": 9,
        "Atletismo": 10,
        "História": 8,
        "Intuição": 12,
        "Percepção": 12
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência Lendária (2/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Pacifismo Bovino / Rejuvenescimento / Metamorfo",
          "desc": "Bovinos/homens-javali não o atacam; renasce em 1d6 dias num bovino; alterna entre boi Enorme, humano Médio e forma real."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo (em forma real: 1 Chifrada e 2 Golpes Desarmados)."
        },
        {
          "name": "Chifrada (Boi/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 21 (3d10 + 5) Perfurante (+11 [2d10] e TR FOR CD 18 ou Caído após Investida 6 m+)."
        },
        {
          "name": "Golpe Desarmado (Humanoide/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (3d8 + 5) Concussão."
        },
        {
          "name": "Ruptura de Ki (Recarga 6)",
          "save": "CON CD 19",
          "dmg": "10d10",
          "dmgType": "Necrótico",
          "desc": "Golpe Desarmado planta instabilidade por 2d8 dias; com outra ação força TR CON CD 19 ou reduz alvo a 0 PV (55 [10d10] Necrótico em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Defletir Projéteis",
          "desc": "Reduz dano à distância em 25 (1d10 + 20) e pode arremessá-lo de volta (+10, 9/18 m, 18 [3d8 + 5])."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover / Plenitude",
          "cost": 1,
          "desc": "Move 18 m sem oportunidades; ou cura 10 PV, doenças e reduções (1/2 rodadas)."
        },
        {
          "name": "Golpe Atordoante (2 Ações)",
          "cost": 2,
          "desc": "Golpe Desarmado: TR CON CD 19 ou Atordoado 1 turno."
        }
      ],
      "lairActions": [
        {
          "name": "Alterar Mosteiro",
          "desc": "Cria/remove até 3 blocos 1,5 m de pedra (CA 17, 30 PV; 3 [1d6] Concussão se empurrar)."
        },
        {
          "name": "Passo Invisível",
          "desc": "Fica Invisível para 1 alvo a 30 m por 1 rodada."
        },
        {
          "name": "Sino Espectral",
          "desc": "Cone 9 m: TR CON CD 15 ou 14 (4d6) Trovão e empurrado 4,5 m (metade sem empurrar)."
        }
      ],
      "lore": "Lorde animal monástico de quatro metros e meio que medita no topo da montanha mais alta do mundo dominando artes marciais e segredos antigos."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_infernal_knight",
      "source": "CC",
      "priority": 7,
      "name": "Cavaleiro Infernal",
      "en": "Infernal Knight",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "16",
      "ac": 18,
      "hp": 256,
      "hpFormula": "27d8 + 135",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 24,
        "DES": 14,
        "CON": 20,
        "INT": 17,
        "SAB": 21,
        "CAR": 20
      },
      "saves": {
        "DES": 7,
        "CON": 10,
        "SAB": 10
      },
      "skills": {
        "Atletismo": 12,
        "Intuição": 10,
        "Percepção": 10
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 20",
      "languages": "Infernal, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Rastreador Infalível / Regeneração",
          "desc": "Sabe direção/distância da presa no mesmo plano; regenera 10 PV/turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo ou dois Raios de Fogo Infernal (pode trocar um por Ceifar Alma)."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "extraDmg": "5d6 Necrótico",
          "save": "CON CD 18",
          "desc": "Acerto: 14 (2d6 + 7) Cortante + 17 (5d6) Necrótico; TR CON CD 18 ou Desv. em ataques e testes FOR/DES 1 turno."
        },
        {
          "name": "Raio de Fogo Infernal",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "3d6+5d6",
          "dmgType": "Fogo",
          "save": "CON CD 18",
          "desc": "Acerto: 10 (3d6) Fogo + 17 (5d6) Necrótico; TR CON CD 18 ou reduz PV máx. pelo Necrótico."
        },
        {
          "name": "Ceifar Alma (Recarga 5–6)",
          "save": "CON CD 18",
          "desc": "Alvo a 18 m com 0 PV (ou morto <1 min): TR CON CD 18 (morto falha automático) ou alma presa na espada (só Desejo ressuscita até Banimento na espada ou morte do cavaleiro; cura 30 PV e recarrega no próx. turno)."
        },
        {
          "name": "Fenda Planar (1/Dia)",
          "desc": "Abre portal para outro plano por 1 h (Dissipar Magia CD 18 fecha)."
        }
      ],
      "lore": "Executor incansável de contratos infernais cuja armadura vaza fogo do inferno e cuja espada aprisiona as almas dos devedores."
    },
    {
      "id": "cc_adult_light_dragon",
      "source": "CC",
      "priority": 7,
      "name": "Dragão da Luz Adulto",
      "en": "Adult Light Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "16",
      "ac": 17,
      "hp": 225,
      "hpFormula": "18d12 + 108",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 22,
        "DES": 10,
        "CON": 23,
        "INT": 16,
        "SAB": 18,
        "CAR": 17
      },
      "saves": {
        "DES": 5,
        "CON": 11,
        "SAB": 9,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 8,
        "Natureza": 8,
        "Percepção": 9,
        "Persuasão": 8,
        "Religião": 8
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Celestial, Dracônico",
      "habitats": [
        "Deserto",
        "Costa",
        "Planar (Plano Astral)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Visão Etérea / Iluminação / Viajante do Vazio",
          "desc": "Vê 18 m no Etéreo; luz 6 m (+6 m); viaja entre estrelas sem ar/comida/sono."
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
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (2d10 + 6) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d6 + 6) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (2d8 + 6) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 19",
          "desc": "Raio 36 m: TR SAB CD 19 ou Amedrontado 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "10d10",
          "dmgType": "Radiante",
          "desc": "Cone 18 m: Radiante (TR DES CD 19 ou 55 [10d10] Radiante) OU Clarão (TR CON CD 19 ou Cego; Morto-Vivo TR SAB CD 19 ou expulso 1 min, ND ≤2 destruído)."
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
          "desc": "Raio 3 m: TR DES CD 19 ou 13 (2d6 + 6) Concussão e Caído, depois voa 12 m."
        }
      ],
      "lairActions": [
        {
          "name": "Água Fervente",
          "desc": "Esfera de água raio 9 m ferve: TR DES CD 15 ou 21 (6d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Poeira Estelar",
          "desc": "Raio 18 m a 36 m: TR DES CD 15 ou delineado como Fogo das Fadas até próx. uso/morte."
        }
      ],
      "lore": "Dragão etéreo admirador da beleza cósmica e caçador jurado de dragões do vazio."
    },
    {
      "id": "cc_berchta",
      "source": "CC",
      "priority": 7,
      "name": "Senhora Feérica, Berchta",
      "en": "Berchta",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Leal e Neutro",
      "cr": "16",
      "ac": 16,
      "hp": 180,
      "hpFormula": "24d8 + 72",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 18,
        "swim": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 15,
        "CON": 17,
        "INT": 16,
        "SAB": 19,
        "CAR": 22
      },
      "saves": {
        "DES": 7,
        "CON": 8,
        "INT": 8,
        "SAB": 9
      },
      "skills": {
        "Arcanismo": 8,
        "História": 8,
        "Intuição": 9,
        "Percepção": 9
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 19",
      "languages": "Comum, Druídico, Élfico, Gnômico, Silvestre",
      "habitats": [
        "Floresta",
        "Montanha",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Tocada pelo Destino / Metamorfo",
          "desc": "Soma SAB na CA e +2d8 Energia (inclusos); alterna entre anciã (desl. 6 m), donzela (9 m) e cisne Pequeno (voo 18 m, nado 9 m)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques."
        },
        {
          "name": "Foice de Prata (Forma Humanoide)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Energia",
          "desc": "Acerto: 5 (1d6 + 2) Cortante mais 9 (2d8) Energia (mágica)."
        },
        {
          "name": "Fios do Destino",
          "atkType": "Mágico à Distância",
          "atkBonus": 11,
          "range": "36 m",
          "dmg": "3d8",
          "dmgType": "Energia",
          "desc": "Acerto: 13 (3d8) Energia e Contido por fios de prata 1 min (ação FOR CD 16 rompe; pulveriza objetos a 0 PV)."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se até 30 m."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 19, +11 ataque, sem materiais. À vontade: Detectar Magia, Detectar Pensamentos, Vidência, Teia. 3/dia cada: Dissipar Magia, Invisibilidade Maior. 1/dia cada: Missão, Conhecimento Lendário."
        }
      ],
      "reactions": [
        {
          "name": "Reviravolta do Destino",
          "save": "SAB CD 19",
          "desc": "Força atacante visível a passar em TR SAB CD 19 ou mudar de alvo/perder ataque."
        }
      ],
      "legendaryActions": [
        {
          "name": "Foice de Prata / Teleporte",
          "cost": 1,
          "desc": "Faz 1 Foice de Prata ou usa Teleporte."
        },
        {
          "name": "Desfiar Fios (2 Ações)",
          "cost": 2,
          "desc": "Faz 1 Fios do Destino que também aplica Dissipar Magia em acerto."
        }
      ],
      "lairActions": [
        {
          "name": "Cortar Fio do Destino",
          "desc": "Amaldiçoa 1 atributo de alvo a 18 m (Desv. em ataques e testes desse atributo)."
        },
        {
          "name": "Chamado do Bosque",
          "desc": "Invoca 4 Lobos Atrozes, 8 Lobos ou 8 Corujas Gigantes por 1 h."
        },
        {
          "name": "Raízes do Bétula",
          "desc": "Raio 6 m a 30 m vira terreno difícil: TR FOR CD 15 ou Contido (ação FOR CD 15 solta)."
        }
      ],
      "lore": "Avó do Bosque e Tecelã do Destino que protege mães, crianças e o ciclo natural da morte contra mortos-vivos."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_16_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
