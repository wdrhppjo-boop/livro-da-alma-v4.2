/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 15
   Arquivo: data/monstros/nd-15.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_15_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_adult_bronze_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Bronze Adulto",
      "en": "Adult Bronze Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "15",
      "crLair": "16",
      "ac": 18,
      "hp": 212,
      "hpFormula": "17d12 + 102",
      "initBonus": 10,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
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
        "Intuição": 7,
        "Percepção": 12,
        "Furtividade": 5
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 22",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Costa"
      ],
      "treasure": "Implementos",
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
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro Repulsor ou Conjuração para lançar Raio Guiador (2º círculo)."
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
          "dmg": "10d10",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 19, linha de 27 m por 1,5 m. Falha: 55 (10d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Sopro Repulsor",
          "save": "FOR CD 19",
          "desc": "TR FOR CD 19, cone de 9 m. Falha: empurrado até 18 m para longe e derrubado Caído."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 17, +10 ataque mágico), sem componentes materiais. À vontade: Detectar Magia, Raio Guiador (2º círculo), Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração), Falar com Animais, Taumaturgia. 1/dia cada: Detectar Pensamentos, Respirar na Água."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Luz Guiadora",
          "desc": "Usa Conjuração para lançar Raio Guiador (2º círculo)."
        },
        {
          "name": "Bote",
          "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
        },
        {
          "name": "Trovão",
          "save": "CON CD 17",
          "dmg": "3d6",
          "dmgType": "Trovejante",
          "desc": "TR CON CD 17, esfera de 6 m de raio centrada em ponto visível a até 27 m. Falha: 10 (3d6) Trovejante e Surdo até o fim do próximo turno dele."
        }
      ],
      "lair": "Correntes Flutuantes (a 1,5 km, criaturas sem natação ignoram custo extra ao nadar); Sol e Tempestades (no covil, lança Controlar o Clima a 1,5 km mesmo em ambiente fechado).",
      "lore": "Patronos de cidades costeiras que preservam invenções, resgatam tesouros submersos e aconselham gerações."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_adult_green_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Verde Adulto",
      "en": "Adult Green Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Leal e Mau",
      "cr": "15",
      "ac": 19,
      "hp": 207,
      "hpFormula": "18d12 + 90",
      "initBonus": 11,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 12,
        "CON": 21,
        "INT": 18,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "SAB": 7
      },
      "skills": {
        "Enganação": 9,
        "Percepção": 12,
        "Persuasão": 9,
        "Furtividade": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 22",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Floresta"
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
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Espinho Mental (3º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 15 (2d8 + 6) Cortante mais 7 (2d6) Veneno."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "16d6",
          "dmgType": "Veneno",
          "desc": "TR CON CD 18, cone de 18 m. Falha: 56 (16d6) Veneno (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 17), sem componentes materiais. À vontade: Detectar Magia, Espinho Mental (3º círculo). 1/dia: Missão."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Invasão Mental",
            "desc": "Usa Conjuração para lançar Espinho Mental (3º círculo)."
          },
          {
            "name": "Miasma Nocivo",
            "save": "CON CD 17",
            "dmg": "2d6",
            "dmgType": "Veneno",
            "desc": "TR CON CD 17, esfera de 6 m de raio a até 27 m. Falha: 7 (2d6) Veneno e -2 na CA até o fim do próximo turno dele (1/rodada)."
          },
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          }
        ]
      },
      "lair": {
        "desc": "Florestas ancestrais entrelaçadas (ND 16 / 15.000 XP no covil).",
        "regionEffects": [
          "Feras Espiãs: Feras Miúdas a até 1,5 km entendem Dracônico e comunicam-se telepaticamente com o dragão.",
          "Matagal Venenoso: plantas comuns a até 1,5 km envenenam o ar; terminar Descanso Longo exige TR CON CD 15 ou fica Envenenado por 1 hora."
        ]
      },
      "lore": "Conspiradores brilhantes que tecem redes de espiões e extorquem comunidades inteiras das profundezas das florestas."
    },
    {
      "id": "mm24_mummy_lord",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lorde Múmia",
      "en": "Mummy Lord",
      "size": "Médio ou Pequeno",
      "type": "Morto-Vivo",
      "tag": "Clérigo",
      "alignment": "Leal e Mau",
      "cr": "15",
      "ac": 17,
      "hp": 187,
      "hpFormula": "25d8 + 75",
      "initBonus": 10,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 17,
        "INT": 11,
        "SAB": 19,
        "CAR": 16
      },
      "saves": {
        "INT": 5,
        "SAB": 9
      },
      "skills": {
        "História": 5,
        "Percepção": 9,
        "Religião": 5
      },
      "vulnerabilities": [
        "Fogo"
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
      "senses": "Visão Verdadeira 18 m; Percepção passiva 19",
      "languages": "Comum mais três outros idiomas",
      "habitats": [
        "Deserto",
        "Pântano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Restauração Morta-Viva",
          "desc": "Se destruído com seu coração intacto, ganha novo corpo em 24 horas no covil com todos os PV. O coração é Miúdo, CA 17, 10 PV e Imune a todo dano exceto Fogo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Punho Apodrecedor ou Canalizar Energia Negativa e usa Olhar Terrível."
        },
        {
          "name": "Punho Apodrecedor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 15 (2d10 + 4) Concussão mais 10 (3d6) Necrótico, e o alvo fica amaldiçoado (sem cura, sem benefício de Descanso Longo, PV máximo cai em 10 [3d6] a cada 24h; morre e vira pó a 0 PV)."
        },
        {
          "name": "Canalizar Energia Negativa",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "18 m",
          "dmg": "6d6+4",
          "dmgType": "Necrótico",
          "desc": "Ataque à Distância: +9, alcance 18 m. Acerto: 25 (6d6 + 4) Necrótico."
        },
        {
          "name": "Olhar Terrível",
          "save": "SAB CD 17",
          "dmg": "6d6+4",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 17, criatura visível a até 18 m. Falha: 25 (6d6 + 4) Psíquico e Paralisado até o fim do próximo turno da múmia."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 17, +9 ataque mágico), sem componentes materiais. À vontade: Dissipar Magia, Taumaturgia. 1/dia cada: Animar Mortos, Doença Plena, Praga de Insetos (7º círculo)."
        }
      ],
      "reactions": [
        {
          "name": "Redemoinho de Areia",
          "desc": "Gatilho: atingido por jogada de ataque. Adiciona +2 à CA contra o ataque e teleporta-se até 18 m para espaço visível; criaturas à escolha a até 1,5 m do destino ficam Cegas até o fim do próximo turno da múmia."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Comando Terrível",
            "desc": "Lança Comando (2º círculo) usando Sabedoria (1/rodada)."
          },
          {
            "name": "Olhar",
            "desc": "Usa Olhar Terrível (1/rodada)."
          },
          {
            "name": "Golpe Necrótico",
            "desc": "Faz um ataque de Punho Apodrecedor ou Canalizar Energia Negativa."
          }
        ]
      },
      "lair": {
        "desc": "Ruínas de antigos templos e palácios (ND 16 / 15.000 XP no covil).",
        "regionEffects": [
          "Destino Amaldiçoado: lançar magia de Adivinhação a até 1,5 km exige TR CON CD 15 ou a magia falha sem efeito.",
          "Dreno de Almas: criaturas a até 1,5 km têm Desvantagem em TR contra a Morte."
        ]
      },
      "lore": "Sacerdotes soberanos imortais que removeram seus corações por pactos profanos e governam templos antigos."
    },
    {
      "id": "mm24_purple_worm",
      "source": "MM 2024",
      "priority": 1,
      "name": "Verme Púrpura",
      "en": "Purple Worm",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "15",
      "ac": 18,
      "hp": 247,
      "hpFormula": "15d20 + 90",
      "initBonus": 3,
      "speed": {
        "walk": 15,
        "burrow": 15
      },
      "attrs": {
        "FOR": 28,
        "DES": 7,
        "CON": 22,
        "INT": 1,
        "SAB": 8,
        "CAR": 4
      },
      "saves": {
        "CON": 11,
        "SAB": 4
      },
      "senses": "Percepção às Cegas 9 m, Sentido Sísmico 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escavador de Túneis",
          "desc": "Pode escavar rocha sólida com metade do deslocamento de escavação, deixando um túnel de 3 m de diâmetro."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um ataque de Ferrão Caudal."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "3d8+9",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 22 (3d8 + 9) Perfurante; se Grande ou menor, fica Agarrado (CD 19) e Contido até escapar."
        },
        {
          "name": "Ferrão Caudal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "2d6+9",
          "dmgType": "Perfurante",
          "extraDmg": "10d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 16 (2d6 + 9) Perfurante mais 35 (10d6) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Engolir",
          "save": "FOR CD 19",
          "desc": "TR FOR CD 19, uma criatura Grande ou menor Agarrada (máx. 3 engolidas). Falha: engolida (Cega, Contida, Cobertura Total, 17 [5d6] Ácido no início de cada turno do verme). Se sofrer 30+ dano em 1 turno de dentro, TR CON CD 21 ou regurgita todas a até 1,5 m (Caídas)."
        }
      ],
      "lore": "Colossos subterrâneos insaciáveis que rasgam desertos e rochas sólidas, engolindo presas inteiras."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_salamander_inferno_master",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mestre do Inferno Salamandra",
      "en": "Salamander Inferno Master",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "15",
      "ac": 18,
      "hp": 256,
      "hpFormula": "27d10 + 108",
      "initBonus": 8,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 16,
        "CON": 18,
        "INT": 14,
        "SAB": 10,
        "CAR": 20
      },
      "saves": {
        "DES": 8,
        "SAB": 5
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Primordial (Ignan)",
      "habitats": [
        "Planos (Plano Elemental do Fogo)",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Aura de Fogo",
          "desc": "Ao final de cada turno, cada criatura à escolha da salamandra em uma emanação de 3 m sofre 10 (3d6) Fogo."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Tridente Flamejante."
        },
        {
          "name": "Tridente Flamejante",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 12,
          "reach": "1,5 m",
          "range": "9/27 m",
          "dmg": "2d8+7",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Fogo",
          "desc": "Ataque Corpo a Corpo ou à Distância: +12, alcance 1,5 m ou distância 9/27 m. Acerto: 16 (2d8 + 7) Perfurante mais 14 (4d6) Fogo. Acerto ou Erro: retorna magicamente à mão após ataque à distância."
        },
        {
          "name": "Explosão Infernal (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "10d6",
          "dmgType": "Fogo",
          "desc": "TR DES CD 18, esfera de 9 m de raio a até 36 m. Falha: 35 (10d6) Fogo e entra em chamas (5 [1d10] Fogo no início de cada turno e ganha 1 nível de Exaustão sempre que sofrer esse dano). Sucesso: apenas metade do dano."
        }
      ],
      "bonusActions": [
        {
          "name": "Movimento Abrasador",
          "desc": "Move-se até seu deslocamento sem provocar ataques de oportunidade; durante o movimento, fogo preenche uma emanação de 1,5 m e causa 7 (2d6) Fogo (1/turno por criatura)."
        }
      ],
      "lore": "Anciões piromaníacos do Plano do Fogo que almejam erupções vulcânicas, portais ígneos e a incineração de artefatos."
    },
    {
      "id": "mm24_vampire_umbral_lord",
      "source": "MM 2024",
      "priority": 1,
      "name": "Senhor Umbral Vampiro",
      "en": "Vampire Umbral Lord",
      "size": "Médio ou Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "15",
      "ac": 16,
      "hp": 187,
      "hpFormula": "22d8 + 88",
      "initBonus": 14,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 12,
        "hover": true
      },
      "attrs": {
        "FOR": 20,
        "DES": 18,
        "CON": 18,
        "INT": 19,
        "SAB": 16,
        "CAR": 21
      },
      "saves": {
        "FOR": 10,
        "DES": 9,
        "SAB": 8,
        "CAR": 10
      },
      "skills": {
        "Arcanismo": 9,
        "Percepção": 13,
        "Furtividade": 9
      },
      "immunities": [
        "Frio",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 23",
      "languages": "Comum mais três outros idiomas",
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
          "name": "Fuga Sombria",
          "desc": "Ao cair a 0 PV fora do repouso, teleporta-se para o local de repouso (salvo em água corrente ou luz solar, quando é destruído); lá fica Paralisado por 1 hora e recupera 1 PV."
        },
        {
          "name": "Fraqueza Vampírica",
          "desc": "Proibição (sem convite); Água Corrente (20 Ácido); Estaca no Coração (Paralisado no repouso); Luz Solar (20 Radiante e Desvantagem em ataques e testes)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Golpe Tumular ou Raio Adoecente em qualquer combinação."
        },
        {
          "name": "Golpe Tumular",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 9 (1d8 + 5) Cortante mais 13 (3d8) Necrótico."
        },
        {
          "name": "Raio Adoecente",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "2d10+5",
          "dmgType": "Necrótico",
          "desc": "Ataque à Distância: +10, alcance 36 m. Acerto: 16 (2d10 + 5) Necrótico, e o alvo fica Envenenado até o início do próximo turno do vampiro."
        },
        {
          "name": "Fome de Hadar (Recarga 5–6)",
          "desc": "Lança Fome de Hadar (5º círculo) sem componentes usando Carisma (CD 18)."
        }
      ],
      "bonusActions": [
        {
          "name": "Dreno Sanguíneo",
          "save": "CON CD 18",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "TR CON CD 18, criatura não Constructo/Morto-Vivo visível a até 9 m. Falha: 14 (4d6) Necrótico; PV máximo do alvo reduz no mesmo valor e o vampiro recupera igual quantidade de PV."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Sedução",
            "desc": "Lança Comando sem componentes usando Carisma (CD 18) (1/rodada)."
          },
          {
            "name": "Golpe Umbral",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Golpe Tumular ou Raio Adoecente."
          }
        ]
      },
      "lair": {
        "desc": "Santuários de escuridão e magia proibida (ND 16 / 15.000 XP no covil).",
        "regionEffects": [
          "Filhos da Noite: do crepúsculo ao amanhecer, Bestas Médias ou menores a até 1,5 km ficam Enfeitiçadas.",
          "Sombras Ameaçadoras: Descanso Curto a até 1,5 km exige TR SAB CD 15 ou não confere benefício.",
          "Névoas: área a até 1,5 km fica levemente obscurecida por neblina persistente."
        ]
      },
      "lore": "Arcanos vampíricos que firmaram pactos com entidades das trevas em busca de magia proibida."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_green_abishai",
      "source": "MPMM",
      "priority": 2,
      "name": "Abishai Verde",
      "en": "Green Abishai",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "15",
      "ac": 18,
      "hp": 195,
      "hpFormula": "26d8 + 78",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 16,
        "INT": 17,
        "SAB": 12,
        "CAR": 19
      },
      "saves": {
        "INT": 8,
        "CAR": 9
      },
      "skills": {
        "Enganação": 9,
        "Intuição": 6,
        "Percepção": 6,
        "Persuasão": 9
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Dracônico, Infernal, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Implementos",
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
          "desc": "Faz dois ataques de Garra Ínfera, ou um de Garra Ínfera e usa Conjuração."
        },
        {
          "name": "Garra Ínfera",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Energia",
          "save": "CON CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d8 + 3) Energia; TR CON CD 16 ou 16 (3d10) Veneno e Envenenado por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 17, sem componentes materiais. À vontade: Alterar-se, Imagem Maior. 3/dia cada: Enfeitiçar Pessoa, Detectar Pensamentos, Medo. 1/dia cada: Confusão, Dominar Pessoa, Sugestão em Massa."
        }
      ],
      "lore": "Manipulador ardiloso e mestre de intrigas a serviço de Tiamat."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_skull_lord",
      "source": "MPMM",
      "priority": 2,
      "name": "Lorde Caveira",
      "en": "Skull Lord",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "Feiticeiro",
      "alignment": "Leal e Mau",
      "cr": "15",
      "ac": 18,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 17,
        "INT": 16,
        "SAB": 15,
        "CAR": 21
      },
      "skills": {
        "Atletismo": 7,
        "Furtividade": 8,
        "História": 8,
        "Percepção": 12
      },
      "resistances": [
        "Frio",
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Cego",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Surdo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 22",
      "languages": "Todos os idiomas que sabia em vida",
      "habitats": [
        "Deserto",
        "Pântano",
        "Subterrâneo",
        "Planar (Sombral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Evasão",
          "desc": "Em TR DES para metade do dano, não sofre dano em sucesso e apenas metade em falha."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Mestre do Túmulo",
          "desc": "Aliados mortos-vivos a até 9 m têm Vantagem em salvaguardas e recuperam 1d6 PV no início de cada turno."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cajado Ósseo ou Raio Mortal."
        },
        {
          "name": "Cajado Ósseo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "6d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 7 (1d8 + 3) Concussão mais 21 (6d6) Necrótico."
        },
        {
          "name": "Raio Mortal",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "18 m",
          "dmg": "5d8+5",
          "dmgType": "Necrótico",
          "desc": "Ataque Mágico à Distância: +10, alcance 18 m. Acerto: 27 (5d8 + 5) Necrótico."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18. À vontade: Mãos Mágicas, Mensagem. 2/dia cada: Medo, Porta Dimensional. 1/dia cada: Cone de Frio, Névoa Mortal."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar",
          "cost": 1,
          "desc": "Faz um ataque de Cajado Ósseo ou Raio Mortal."
        },
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move-se até seu deslocamento sem provocar ataques de oportunidade."
        },
        {
          "name": "Invocar Morto-Vivo (2 Ações)",
          "cost": 2,
          "desc": "Invoca até cinco Esqueletos ou Zumbis a até 9 m (máx. 5 ativos)."
        }
      ],
      "lore": "Abominação de três crânios formada pela fusão punitiva de generais traidores que comandam legiões de mortos-vivos no Sombral."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_nabassu",
      "source": "MPMM",
      "priority": 2,
      "name": "Nabassu",
      "en": "Nabassu",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "15",
      "ac": 18,
      "hp": 190,
      "hpFormula": "20d8 + 100",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 22,
        "DES": 14,
        "CON": 21,
        "INT": 14,
        "SAB": 15,
        "CAR": 17
      },
      "saves": {
        "FOR": 11,
        "DES": 7
      },
      "skills": {
        "Percepção": 7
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sombras Demoníacas",
          "desc": "Escurece raio de 3 m ao redor (luz não mágica não ilumina esta meia-luz)."
        },
        {
          "name": "Devorar Alma",
          "desc": "Comendo por 10 min a alma de criatura morta há até 1 h, ganha metade dos DV dela em d8 de PV e +1d6 de dano a cada 4 DV por 6 dias (vítima só revive com Desejo)."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Garra e usa Olhar Que Rouba Almas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "5d12+6",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 38 (5d12 + 6) Necrótico."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "4d10+6",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 28 (4d10 + 6) Energia."
        },
        {
          "name": "Olhar Que Rouba Almas",
          "save": "CAR CD 16",
          "dmg": "2d12",
          "dmgType": "Necrótico",
          "desc": "Criatura viva visível a até 9 m: TR CAR CD 16 ou 13 (2d12) Necrótico, reduz PV máx. igualmente e cura o nabassu em metade (Humanoide reduzido a 0 PV máx. vira Carniçal sob seu controle)."
        }
      ],
      "lore": "Demônio voraz evitado até por outros demônios que devora almas para crescer em poder e vitalidade."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_andrenjinyi",
      "source": "ToB",
      "priority": 4,
      "name": "Andrenjinyi",
      "en": "Andrenjinyi",
      "size": "Imenso",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro",
      "cr": "15",
      "ac": 18,
      "hp": 228,
      "hpFormula": "13d20 + 91",
      "initBonus": 3,
      "speed": {
        "walk": 18,
        "climb": 6,
        "burrow": 6,
        "swim": 18
      },
      "attrs": {
        "FOR": 30,
        "DES": 17,
        "CON": 25,
        "INT": 10,
        "SAB": 18,
        "CAR": 23
      },
      "saves": {
        "CON": 12,
        "SAB": 9,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 5,
        "Percepção": 9,
        "Religião": 5
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Psíquico"
      ],
      "senses": "Sentido Sísmico 36 m, Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Celestial, Comum, Gigante, Silvestre",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subaquático"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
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
          "desc": "Faz um ataque de Mordida e um de Constrição; se ambos acertarem o mesmo alvo, ele é Engolido de Uma Vez."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "6 m",
          "dmg": "4d12+10",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +15, alcance 6 m. Acerto: 36 (4d12 + 10) Perfurante."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "1,5 m",
          "dmg": "4d12+10",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +15, alcance 1,5 m. Acerto: 36 (4d12 + 10) Concussão, Agarrado (CD 20) e Contido (máx. 1)."
        },
        {
          "name": "Ponte Arco-Íris",
          "desc": "Teleporta-se entre fontes de água fresca a até 1,6 km criando um arco-íris por 1 min."
        },
        {
          "name": "Engolir de Uma Vez / Transmutação Gullet",
          "save": "SAB CD 19",
          "desc": "Alvo engolido (máx. 3 Médios ou 4 Pequenos; 20+ dano interno exige TR CON CD 18 para regurgitar) faz TR SAB CD 19 ao fim de cada turno ou sofre Polimorfia Total permanente."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19 (+11 ataque), apenas verbal. À vontade: Criar Água, Falar com Animais, Moldar Rochas. 3/dia cada: Controlar o Clima, Dissipar Magia, Reencarnar. 1/dia cada: Crescimento de Plantas, Comunhão com a Natureza, Contágio, De Carne para Pedra, Malogro."
        }
      ],
      "lore": "Serpente celestial iridescente de 18 metros, filha primordial da Serpente Arco-Íris, que abençoa ou castiga tribos inteiras."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_mordant_snare",
      "source": "ToB",
      "priority": 4,
      "name": "Cilada Mordente",
      "en": "Mordant Snare",
      "size": "Imenso",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "15",
      "ac": 18,
      "hp": 264,
      "hpFormula": "16d20 + 96",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "burrow": 6
      },
      "attrs": {
        "FOR": 23,
        "DES": 16,
        "CON": 22,
        "INT": 15,
        "SAB": 14,
        "CAR": 6
      },
      "skills": {
        "Enganação": 8
      },
      "resistances": [
        "Concussão não mágico"
      ],
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Sentido Sísmico 18 m, Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Primordial",
      "habitats": [
        "Deserto",
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Absorvem Energia Canalizada",
          "desc": "Na área de expulsar mortos-vivos, ganha 10 PV temporários por marionete afetada (máx. 60)."
        },
        {
          "name": "Enterrada",
          "desc": "Considerada Invisível até revelar sua presença."
        },
        {
          "name": "Marionetes Mordentes",
          "desc": "Controla até 4 cadáveres (como Zumbis) por tentáculo em 9 m; ferir uma com cortante/perfurante espirra 1d6 Ácido a 1,5 m; estourar marionetes causa 2d8 Ácido cada (TR DES CD 16 metade)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques em qualquer combinação de Tentáculo, Espinho ou Filamentos (máx. 1 Filamentos por alvo/turno)."
        },
        {
          "name": "Espinho",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "6/18 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Ácido",
          "desc": "Ataque à Distância: +8, alcance 6/18 m. Acerto: 12 (2d8 + 3) Perfurante mais 3 (1d6) Ácido."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d10+6",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 17 (2d10 + 6) Concussão mais 7 (2d6) Ácido."
        },
        {
          "name": "Filamentos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 22 (3d10 + 6) Concussão mais 10 (3d6) Ácido, Agarrado (CD 16) e Contido."
        }
      ],
      "lore": "Estrela-do-mar aberrante subterrânea colossal de 11 braços que esvazia cadáveres com ácido e os movimenta na superfície como marionetes."
    },
    {
      "id": "tob_ia_affrat",
      "source": "ToB",
      "priority": 4,
      "name": "Ia'Affrat",
      "en": "Ia'Affrat",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Enxame de Miúdos",
      "alignment": "Leal e Mau",
      "cr": "15",
      "ac": 17,
      "hp": 170,
      "hpFormula": "20d10 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 1.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 3,
        "DES": 21,
        "CON": 16,
        "INT": 20,
        "SAB": 18,
        "CAR": 23
      },
      "saves": {
        "DES": 10,
        "CON": 8,
        "SAB": 9,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 10,
        "Enganação": 11,
        "Intuição": 9,
        "Percepção": 9,
        "Persuasão": 11
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno",
        "Concussão",
        "Cortante",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Comum, Dracônico, Infernal, Primordial",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Fúria Elemental",
          "desc": "Ocupa o espaço de outras criaturas e passa por frestas de tamanho Miúdo."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Habitar",
          "desc": "Leva 1 min para entrar em criatura Pequena–Grande incapacitada/morta: reanima cadáver ou domina vivo (CD 19, 2d4 Necrótico/h curando Ia'Affrat; sofre metade do dano no hospedeiro; Restauração Maior expulsa)."
        },
        {
          "name": "Cobertura de Fumaça",
          "desc": "Raio de 1,5 m parcialmente obscurecido; criatura que respira e inicia turno ali faz TR CON CD 16 ou fica Atordoada até fim do turno."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "0 m",
          "dmg": "6d6",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Fogo + 4d6 Veneno",
          "save": "CON CD 16",
          "desc": "Ataque Corpo a Corpo: +10, alvo no espaço da fúria. Acerto: 21 (6d6) Perfurante + 14 (4d6) Fogo + 14 (4d6) Veneno (metade dos dados com ≤50% PV); TR CON CD 16 ou Envenenado 1 min."
        },
        {
          "name": "Salto da Fumaça",
          "desc": "Viaja instantaneamente para qualquer espaço visível que contenha fumaça."
        },
        {
          "name": "Redemoinho (Recarga 4–6)",
          "save": "FOR CD 18",
          "dmg": "8d6",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Fogo + 4d6 Veneno",
          "desc": "Criaturas no espaço de Ia'Affrat: TR FOR CD 18 ou 28 (8d6) Concussão + 14 (4d6) Fogo + 14 (4d6) Veneno, arremessadas 6 m e Caídas (sucesso sofre metade do Concussão sem arremesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19 (+11 ataque), sem componentes materiais. À vontade: Rajada de Veneno, Raio de Fogo. 3/dia cada: Invisibilidade, Mãos Flamejantes, Raio do Enfraquecimento, Raio Nauseante. 1/dia cada: Bola de Fogo, Contágio, Moléstia, Praga de Insetos, Rogar Maldição."
        }
      ],
      "lore": "O Insaciável — enxame ardente de milhares de vespas infernais fumegantes que serve como diplomata traiçoeiro de Arbeyach e possui corpos vivos ou mortos."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_star_drake",
      "source": "ToB",
      "priority": 4,
      "name": "Draco das Estrelas",
      "en": "Star Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "15",
      "ac": 19,
      "hp": 189,
      "hpFormula": "18d10 + 90",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "fly": 30
      },
      "attrs": {
        "FOR": 20,
        "DES": 17,
        "CON": 21,
        "INT": 16,
        "SAB": 24,
        "CAR": 20
      },
      "saves": {
        "DES": 8,
        "CON": 10,
        "INT": 8,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Arcanismo": 8,
        "História": 8,
        "Intuição": 12,
        "Percepção": 12,
        "Religião": 8
      },
      "immunities": [
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Anão, Celestial, Comum, Dracônico, Élfico, Infernal, Primordial",
      "habitats": [
        "Montanha",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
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
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Auréola de Estrelas",
          "desc": "Criatura que inicie turno a até 3 m vendo-o faz TR CON CD 18 ou fica Incapacitada (pode desviar o olhar tratando-o como Invisível)."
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
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 15 (3d6 + 5) Cortante."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "12d12",
          "dmgType": "Fogo ou Frio",
          "desc": "Cone de 12 m: TR DES CD 18 ou 78 (12d12) Fogo ou Frio (metade em sucesso)."
        },
        {
          "name": "Estrela Ardente (1/Dia)",
          "atkType": "Mágico à Distância",
          "atkBonus": 12,
          "range": "36 m",
          "dmg": "10d12",
          "dmgType": "Energia",
          "save": "CON CD 18",
          "desc": "Ataque Mágico à Distância: +12, alcance 36 m. Acerto: 65 (10d12) Energia; TR CON CD 18 ou permanentemente Cego."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 20, sem componentes materiais. À vontade: Fogo das Fadas, Raio Lunar. 3/dia: Transição Planar. 1/dia cada: Âncora Planar, Portal."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mordida",
          "cost": 1,
          "desc": "Faz um ataque de Mordida."
        },
        {
          "name": "Centelhas Pálidas",
          "cost": 1,
          "desc": "Conjura Fogo das Fadas ou Raio Lunar."
        },
        {
          "name": "Nova (2 Ações)",
          "cost": 2,
          "desc": "Criaturas visíveis a até 6 m (que não estejam desviando o olhar) fazem TR CON CD 18 ou ficam Cegas até o próximo turno."
        }
      ],
      "lore": "Draco viajante dos planos transformado em protetor estelar do Plano Material contra intromissões de celestiais e corruptores."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_star_spawn_of_cthulhu",
      "source": "ToB",
      "priority": 4,
      "name": "Prole Estelar de Cthulhu",
      "en": "Star-Spawn of Cthulhu",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "15",
      "ac": 17,
      "hp": 187,
      "hpFormula": "15d10 + 105",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 25,
        "DES": 15,
        "CON": 24,
        "INT": 30,
        "SAB": 18,
        "CAR": 23
      },
      "saves": {
        "FOR": 12,
        "CON": 12,
        "INT": 15,
        "SAB": 9
      },
      "skills": {
        "Arcanismo": 15,
        "Percepção": 14
      },
      "resistances": [
        "Concussão",
        "Cortante",
        "Perfurante"
      ],
      "immunities": [
        "Elétrico",
        "Frio",
        "Fogo",
        "Psíquico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 90 m; Percepção passiva 24",
      "languages": "Abissal, Comum, Dialeto do Vazio",
      "habitats": [
        "Subaquático",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Torre Psíquica / Viajante do Vazio",
          "desc": "Rebate ataques de dano Psíquico de volta ao atacante; sobrevive ao espaço interestelar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Desintegrador (se disponível), um ataque de Garras Esmagadoras e um de Pisão Dimensional."
        },
        {
          "name": "Garras Esmagadoras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "2d12+7",
          "dmgType": "Concussão",
          "extraDmg": "3d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 20 (2d12 + 7) Concussão mais 13 (3d8) Necrótico."
        },
        {
          "name": "Olhar Desintegrador (Recarga 5–6)",
          "atkType": "Mágico à Distância",
          "atkBonus": 15,
          "range": "18 m",
          "dmg": "5d12",
          "dmgType": "Necrótico",
          "save": "CON CD 20",
          "desc": "Acerto: 32 (5d12) Necrótico; TR CON CD 20 ou vira Forma Gasosa sofrendo +32 (5d12) Necrótico a cada falha no fim do turno (0 PV desintegra permanentemente)."
        },
        {
          "name": "Pisão Dimensional",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d20+7",
          "dmgType": "Concussão",
          "save": "DES CD 15",
          "desc": "Acerto: 28 (2d20 + 7) Concussão; TR DES CD 15 ou teleportado (como Porta Dimensional) para ponto escolhido pela prole."
        }
      ],
      "bonusActions": [
        {
          "name": "Movimento Interdimensional",
          "desc": "Conjura Passo Nebuloso (1/rodada)."
        }
      ],
      "lore": "Arauto octópode interestelar de Cthulhu com intelecto colossal capaz de desintegrar carne em vapor e refletir ataques psíquicos."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_slow_storm",
      "source": "ToB",
      "priority": 4,
      "name": "Tempestade Morosa",
      "en": "Slow Storm",
      "size": "Enorme",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "15",
      "ac": 19,
      "hp": 225,
      "hpFormula": "18d12 + 108",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 20,
        "DES": 19,
        "CON": 22,
        "INT": 11,
        "SAB": 16,
        "CAR": 11
      },
      "saves": {
        "DES": 9,
        "CON": 11
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Auran, Comum",
      "habitats": [
        "Montanha",
        "Planície",
        "Planar (Plano Elemental do Ar)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Tormenta",
          "desc": "Entrar ou iniciar turno em seu redemoinho causa 9 (2d8) Energia (1x/turno); projéteis à distância contra ela têm Desvantagem."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "4d12+5",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Perfurante",
          "desc": "Acerto: 31 (4d12 + 5) Concussão mais 9 (2d8) Perfurante."
        },
        {
          "name": "Choque Estático (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "12d8",
          "dmgType": "Elétrico",
          "desc": "Cone de 9 m: 54 (12d8) Elétrico + TR CON CD 18 ou perde 1d4 DES e sofre Dor nos Ossos (1d4 Necrótico por 1,5 m movido até recuperar DES; sucesso metade da perda de DES sem dor)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 16, sem componentes materiais. À vontade: Relâmpago. 3/dia: Corrente de Relâmpagos."
        }
      ],
      "lore": "Esfera espinhosa eletrostática cercada por ciclone de 4,5 m que drena a umidade das articulações causando dores atrozes a cada passo."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_commander_of_horn_and_gold",
      "source": "ToB2",
      "priority": 5,
      "name": "Comandante de Chifre e Ouro",
      "en": "Commander of Horn and Gold",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "15",
      "ac": 18,
      "hp": 153,
      "hpFormula": "18d8 + 72",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 14,
        "CON": 18,
        "INT": 16,
        "SAB": 17,
        "CAR": 16
      },
      "saves": {
        "DES": 7,
        "SAB": 8,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 11,
        "Percepção": 8,
        "Persuasão": 8,
        "Furtividade": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "immunities": [
        "Frio",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 18",
      "languages": "Comum, Dracônico, Goblin, Umbral",
      "habitats": [
        "Planar (Sombral)",
        "Montanha"
      ],
      "treasure": "Armamentos",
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
          "name": "Investida Avassaladora (1/Turno)",
          "desc": "Mover 6 m+ (a pé ou montado) e acertar corpo a corpo força TR FOR CD 19 ou Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo ou dois à distância."
        },
        {
          "name": "Lança de Aço Sombrio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Frio",
          "desc": "Acerto: 15 (2d8 + 6) Frio e -3 m deslocamento até fim do próx. turno."
        },
        {
          "name": "Dardo Presa-de-Draco",
          "atkType": "À Distância",
          "atkBonus": 11,
          "range": "18 m",
          "dmg": "2d6+6",
          "dmgType": "Necrótico",
          "desc": "Acerto: 13 (2d6 + 6) Necrótico e alvo não recupera PV até próx. turno do comandante."
        },
        {
          "name": "Deslize Sombrio",
          "desc": "Fora da luz solar direta, teleporta-se até 18 m para espaço visível."
        },
        {
          "name": "Convocar Draco (1/Dia)",
          "desc": "Invoca 1 Serpe ou Draco das Sombras Ancião aliado como montaria por 1 h."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "+5 na CA contra um ataque corpo a corpo visível."
        }
      ],
      "legendaryActions": [
        {
          "name": "Golpe",
          "cost": 1,
          "desc": "Faz um ataque corpo a corpo ou à distância."
        },
        {
          "name": "Arrancada Sombria (2 Ações)",
          "cost": 2,
          "desc": "Usa Deslize Sombrio e faz um ataque corpo a corpo com Vantagem."
        },
        {
          "name": "Um com a Sombra (3 Ações)",
          "cost": 3,
          "desc": "Até o próx. turno, ataques contra ele têm Desvantagem e ele tem Vantagem em TR DES."
        }
      ],
      "lairActions": [
        "Poder das Sombras (Iniciativa 20): desl. 24 m, cura 5 PV/acerto e Esconder-se como Ação Bônus até próx. iniciativa 20.",
        "Escuridão Mágica: esfera de 4,5 m a 18 m bloqueando Visão no Escuro e dissipando luz ≤2º círculo.",
        "Gritos de Dracos: inimigos a 30 m fazem TR SAB CD 15 ou Amedrontados até próx. iniciativa 20."
      ],
      "lore": "Kaedrin Asanegra, senhor feérico da Torre de Chifre e Ouro no Plano das Sombras que monta dracos sombrios e guarda minas de ouro sombrio (ND 16 no covil)."
    },
    {
      "id": "tob2_shadow_giant",
      "source": "ToB2",
      "priority": 5,
      "name": "Gigante das Sombras",
      "en": "Shadow Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "15",
      "ac": 17,
      "hp": 209,
      "hpFormula": "22d12 + 66",
      "initBonus": 7,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 25,
        "CON": 17,
        "INT": 12,
        "SAB": 13,
        "CAR": 21
      },
      "saves": {
        "SAB": 6
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Frio",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum, Élfico, Gigante, Umbral",
      "habitats": [
        "Planar (Sombral)",
        "Floresta",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Estrobo Negro / Cintilação / Visão Sombria",
          "desc": "Iniciar turno a 9 m exige TR SAB CD 18 (máx. 1 ataque, sem Ação Bônus/Reação) e TR CON CD 18 para manter concentração; enxerga em escuridão mágica."
        },
        {
          "name": "Vislumbre Umbral",
          "desc": "No fim de cada turno, 11+ no d20 faz sumir no Plano das Sombras retornando até 12 m no início do próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Garras Tenebrosas."
        },
        {
          "name": "Garras Tenebrosas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "extraDmg": "4d8 Necrótico",
          "desc": "Acerto: 14 (2d6 + 7) Cortante mais 18 (4d8) Necrótico."
        },
        {
          "name": "Sombra Gélida (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "15d6",
          "dmgType": "Frio",
          "desc": "Cone de 18 m: TR CON CD 18 ou 52 (15d6) Frio e Desvantagem em ataques e TR até fim do próx. turno (metade sem desvantagem)."
        }
      ],
      "lore": "Gigante élfico amaldiçoado pelos feéricos sombrios a oscilar eternamente entre o Plano Material e o Sombral."
    },
    {
      "id": "tob2_forest_emperor",
      "source": "ToB2",
      "priority": 5,
      "name": "Imperador da Floresta",
      "en": "Forest Emperor",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "15",
      "ac": 18,
      "hp": 161,
      "hpFormula": "14d12 + 70",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 23,
        "DES": 12,
        "CON": 21,
        "INT": 12,
        "SAB": 20,
        "CAR": 8
      },
      "saves": {
        "CON": 10,
        "SAB": 10
      },
      "skills": {
        "Natureza": 6,
        "Percepção": 10,
        "Furtividade": 6
      },
      "immunities": [
        "Ácido",
        "Frio",
        "Concussão não mágica"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 20",
      "languages": "Comum, Gigante",
      "habitats": [
        "Floresta",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Camuflagem Florestal / Chocalho",
          "desc": "Vantagem em Furtividade na floresta; em combate, iniciar turno a 18 m ouvindo sua cauda exige TR SAB CD 18 ou Amedrontado até próx. turno (passar 2x dá imunidade 24h)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras Ácidas e uma Cauda (acertar ambas as Garras no mesmo alvo exige TR CON CD 18 ou -7 [2d6] PV máx. curando o imperador igualmente)."
        },
        {
          "name": "Garra Ácida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "3d6+6",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Ácido",
          "desc": "Acerto: 16 (3d6 + 6) Cortante mais 7 (2d6) Ácido."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "2d10+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 17 (2d10 + 6) Concussão."
        },
        {
          "name": "Jato de Néctar Tóxico (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "12d6",
          "dmgType": "Ácido",
          "desc": "Cone de 18 m das órbitas floridas: TR DES CD 18 ou 42 (12d6) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Aberração alada de madeira e carne nascida quando uma cria de Yggdrasil devora o coração de um dragão adulto."
    },
    {
      "id": "tob2_mistress_of_midnight_teeth",
      "source": "ToB2",
      "priority": 5,
      "name": "Senhora dos Dentes da Meia-Noite",
      "en": "Mistress of Midnight Teeth",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "15",
      "ac": 16,
      "hp": 130,
      "hpFormula": "20d6 + 60",
      "initBonus": 6,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 22,
        "CON": 16,
        "INT": 17,
        "SAB": 18,
        "CAR": 20
      },
      "saves": {
        "FOR": 5,
        "SAB": 9,
        "CAR": 10
      },
      "skills": {
        "Enganação": 10,
        "Intuição": 9,
        "Percepção": 9,
        "Furtividade": 11
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "immunities": [
        "Veneno",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 19",
      "languages": "Comum, Goblin, Gnômico, Umbral",
      "habitats": [
        "Planar (Sombral)",
        "Urbano"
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
          "name": "Emboscadora",
          "desc": "Vantagem na 1ª rodada contra criaturas surpreendidas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida Rangente e uma Navalha Sedenta."
        },
        {
          "name": "Mordida Rangente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "3d6+6",
          "dmgType": "Necrótico",
          "desc": "Acerto: 16 (3d6 + 6) Necrótico e recupera PV iguais ao dano causado."
        },
        {
          "name": "Navalha Sedenta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "1d4+6",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "save": "CON CD 19",
          "desc": "Acerto: 8 (1d4 + 6) Cortante + 7 (2d6) Necrótico; ser vivo faz TR CON CD 19 ou sangra 3 (1d6) PV/turno (+1d6/acerto extra; Medicina CD 15 ou cura mágica estanca)."
        },
        {
          "name": "Animar Sombras",
          "save": "DES CD 18",
          "dmg": "4d8",
          "dmgType": "Frio",
          "desc": "Até 3 alvos a 18 m: TR DES CD 18 ou 18 (4d8) Frio e enfraquecidos 1 min (Desv. testes/TR/ataques de FOR; metade sem enfraquecer)."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou escuridão, realiza Esconder-se."
        }
      ],
      "legendaryActions": [
        {
          "name": "Talhar / Esquivar",
          "cost": 1,
          "desc": "Faz um ataque de Navalha Sedenta ou move seu deslocamento sem oportunidades."
        },
        {
          "name": "Aperto das Sombras (2 Ações)",
          "cost": 2,
          "desc": "Usa Animar Sombras."
        }
      ],
      "lairActions": [
        "Escudo de Reflexos (Iniciativa 20): ganha 30 PV temporários.",
        "Salto de Espelho: teleporta entre superfícies refletoras a até 30 m.",
        "Garras do Espelho: até 3 alvos a 36 m fazem TR FOR CD 15 ou ficam Agarrados (CD 15) e Contidos por reflexos.",
        "Esfera de Penumbra: raio 6 m a 36 m reduz luz plena para meia-luz e meia-luz para escuridão."
      ],
      "lore": "Phylomara Gladrienne, nobre gnoma feérica dos Barbeiros Azuis obcecada por segredos, espelhos e carne viva (ND 16 no covil)."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_timingila",
      "source": "ToB2",
      "priority": 5,
      "name": "Timingila",
      "en": "Timingila",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "Titã",
      "alignment": "Neutro e Mau",
      "cr": "15",
      "ac": 18,
      "hp": 232,
      "hpFormula": "15d20 + 75",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "swim": 18
      },
      "attrs": {
        "FOR": 28,
        "DES": 14,
        "CON": 21,
        "INT": 5,
        "SAB": 7,
        "CAR": 8
      },
      "saves": {
        "CON": 10,
        "SAB": 3
      },
      "skills": {
        "Percepção": 8,
        "Furtividade": 7
      },
      "immunities": [
        "Frio",
        "Trovão"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 18",
      "languages": "Entende Abissal, Celestial, Dracônico e Infernal, mas não fala",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Monstro de Cerco / Respiração Aquática",
          "desc": "Dobro de dano a objetos e estruturas; respira somente submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida, uma Caudada e duas Nadadeiras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "3d10+9",
          "dmgType": "Perfurante",
          "save": "DES CD 18",
          "desc": "Acerto: 25 (3d10 + 9) Perfurante; Grande ou menor faz TR DES CD 18 ou Engolido (Cego, Contido, 21 [6d6] Ácido/turno; 30+ dano interno exige TR CON CD 20 para não regurgitar)."
        },
        {
          "name": "Nadadeira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "1,5 m",
          "dmg": "2d6+9",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d6 + 9) Concussão."
        },
        {
          "name": "Caudada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "6 m",
          "dmg": "2d8+9",
          "dmgType": "Concussão",
          "save": "FOR CD 18",
          "desc": "Acerto: 18 (2d8 + 9) Concussão; TR FOR CD 18 ou empurrado 3 m e Caído."
        },
        {
          "name": "Salto Marinho",
          "desc": "Nada 18 m sem oportunidades e salta gerando onda de 36 m × 9 m × 9 m (arrasta veículos Imensos/menores 30 m com 50% de chance de emborcar)."
        },
        {
          "name": "Rugido Ressonante (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "10d8",
          "dmgType": "Trovão",
          "desc": "Cone de 27 m: TR CON CD 18 ou 45 (10d8) Trovão e Surdo 1 min (metade sem ensurdecer; ressoa dentro de veículos atingidos exigindo TR CON CD 18 ou metade do dano)."
        }
      ],
      "lore": "Titã oceânico híbrido de tubarão e enguia que exige tributos de navios, emborca frotas e devora baleias."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_yaojing",
      "source": "ToB2",
      "priority": 5,
      "name": "Yaojing",
      "en": "Yaojing",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "15",
      "ac": 15,
      "hp": 202,
      "hpFormula": "27d8 + 81",
      "initBonus": 5,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 21,
        "CON": 16,
        "INT": 16,
        "SAB": 18,
        "CAR": 21
      },
      "saves": {
        "DES": 10,
        "SAB": 9,
        "CAR": 10
      },
      "skills": {
        "Intuição": 9,
        "Percepção": 9
      },
      "resistances": [
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 19",
      "languages": "Todos, Telepatia 36 m (sob voto de silêncio)",
      "habitats": [
        "Montanha",
        "Floresta"
      ],
      "treasure": "Individual",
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
          "name": "Flagelo de Charlatães / Borrão de Movimento",
          "desc": "Sempre detecta mentiras com Vantagem em Intuição; mover 3 m+ no turno impõe Desvantagem a ataques contra si até próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Ruína do Blasfemo e faz três ataques."
        },
        {
          "name": "Punho Sagrado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "extraDmg": "3d8 Radiante",
          "desc": "Acerto: 14 (2d8 + 5) Concussão mais 13 (3d8) Radiante."
        },
        {
          "name": "Raio Sagrado",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "18 m",
          "dmg": "5d8",
          "dmgType": "Radiante",
          "desc": "Acerto: 22 (5d8) Radiante."
        },
        {
          "name": "Ruína do Blasfemo",
          "save": "SAB CD 18",
          "desc": "Alvo a 9 m: TR SAB CD 18 ou incapaz de conjurar ou manter concentração até o início do próx. turno do yaojing."
        },
        {
          "name": "Giro Radiante (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "5d8+5d8",
          "dmgType": "Radiante",
          "desc": "Raio 3 m: TR DES CD 18 ou 22 (5d8) Concussão + 22 (5d8) Radiante e empurrado 3 m (metade sem empurrar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 18, sem verbal/material. À vontade: Detectar o Bem e o Mal, Silêncio. 3/dia cada: Sinal de Esperança, Rogar Maldição. 1/dia cada: Proteção contra a Morte, Dissipar o Bem e o Mal."
        }
      ],
      "lore": "Místico celestial silencioso de feições raposas que percebe qualquer mentira e caça charlatães religiosos."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_animated_symphony",
      "source": "ToB3",
      "priority": 6,
      "name": "Sinfonia Animada",
      "en": "Animated Symphony",
      "size": "Imenso",
      "type": "Constructo",
      "tag": "Enxame de Constructos Pequenos",
      "alignment": "Neutro",
      "cr": "15",
      "ac": 15,
      "hp": 201,
      "hpFormula": "13d20 + 65",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 20,
        "INT": 10,
        "SAB": 8,
        "CAR": 22
      },
      "saves": {
        "DES": 7,
        "CON": 10,
        "SAB": 4,
        "CAR": 11
      },
      "skills": {
        "Atuação": 16
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado",
        "Cego",
        "Surdo",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 9",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano"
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
          "name": "Grande Composição / Enxame / Antimagia",
          "desc": "No espaço dela, alvos têm Desv. em concentração e não conjuram verbalmente; Vantagem contra Dissipar Magia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Arranjo Musical e faz duas Notas Martelo ou duas Cacofonias Pulsantes."
        },
        {
          "name": "Nota Martelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "8d8",
          "dmgType": "Concussão",
          "desc": "Alvo no enxame: 36 (8d8) Concussão (ou 18 [4d8] com ≤metade dos PV)."
        },
        {
          "name": "Cacofonia Pulsante",
          "atkType": "Mágico à Distância",
          "atkBonus": 11,
          "range": "18 m",
          "dmg": "4d10+2d12",
          "dmgType": "Trovão",
          "desc": "Acerto: 22 (4d10) Trovão + 13 (2d12) Psíquico (metade com ≤metade dos PV)."
        },
        {
          "name": "Arranjo Musical",
          "save": "CD 19",
          "desc": "Balé Acelerado (+3 m desl. e Esquivar bônus 1 min); Hino Angustiante (9 m, TR SAB CD 19 ou Amedrontado 1 min); Concerto dos Azarados (18 m, TR CAR CD 19 ou sem bônus proficiência em ataques/testes 1 min); ou Cânone dos Quatro Ventos (cone 27 m, TR FOR CD 19 ou empurrado 9 m e Caído)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move seu deslocamento sem oportunidades."
        },
        {
          "name": "Harmonizar / Floreio Orquestral (2 Ações)",
          "cost": 2,
          "desc": "Cura 20 PV e encerra 1 condição, ou raio 3 m faz TR CON CD 19 ou 10 (3d6) Trovão."
        },
        {
          "name": "Melodia Sincopada (3 Ações)",
          "cost": 3,
          "desc": "Teste de Atuação (CD = CD do conjurador + círculo) para copiar e conjurar uma magia lançada na última rodada."
        }
      ],
      "lairActions": [
        {
          "name": "Música de Apoio",
          "desc": "Invoca 2d4 Instrumentos Animados ou 1 Quarteto Animado a 36 m por 1 h."
        },
        {
          "name": "Toque de Trompa",
          "desc": "Ponto a 36 m, raio 1,5 m: TR CON CD 19 ou 21 (6d6) Trovão."
        },
        {
          "name": "Marcador de Tempo",
          "desc": "1 alvo a 36 m: aliado ganha +2 CA, Vant. TR DES e ataque bônus; inimigo faz TR SAB CD 19 ou -2 CA, Desv. TR DES e perde ação ou ação bônus."
        }
      ],
      "lore": "Orquestra inteira de instrumentos animados com ego coletivo de maestro lendário (ND 16 em seu teatro-covil)."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_royal_chimera",
      "source": "ToB3",
      "priority": 6,
      "name": "Quimera Real",
      "en": "Royal Chimera",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "15",
      "ac": 17,
      "hp": 189,
      "hpFormula": "18d12 + 72",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 18,
        "INT": 9,
        "SAB": 13,
        "CAR": 20
      },
      "skills": {
        "Arcanismo": 4,
        "Enganação": 10,
        "Intimidação": 10,
        "Intuição": 6,
        "Percepção": 6
      },
      "resistances": [
        "Energia",
        "Concussão/Perfurante/Cortante não mágicos"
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
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Colina"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Porte Régio",
          "desc": "Soma modificador de Carisma na CA (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida, uma Garras e um Chifres Místicos — ou duas Rajadas Arcanas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (3d6 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (3d6 + 5) Cortante."
        },
        {
          "name": "Chifres Místicos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d12+5",
          "dmgType": "Energia",
          "desc": "Acerto: 18 (2d12 + 5) Energia."
        },
        {
          "name": "Golpe de Serpente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Rajada Arcana",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "3d10+5",
          "dmgType": "Energia",
          "desc": "Acerto: 21 (3d10 + 5) Energia."
        },
        {
          "name": "Sopro Escaldante (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "10d8",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m: TR DES CD 17 ou 45 (10d8) Fogo e Cego até fim do próx. turno (metade sem cegar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18, só verbal. À vontade: Enfeitiçar Pessoa, Dissipar Magia, Mãos Mágicas. 3/dia cada: Rogar Maldição, Cativar, Velocidade. 1/dia: Dominar Pessoa."
        }
      ],
      "legendaryActions": [
        {
          "name": "Espreita Orgulhosa / Golpe de Serpente",
          "cost": 1,
          "desc": "Move 12 m (ou voa 12 m) sem oportunidades, ou faz um Golpe de Serpente."
        },
        {
          "name": "Conjurar / Rugido do Rei (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração, ou concede 11 (2d10) PV temp. e imunidade a Amedrontado por 1 min a si e aliados em 9 m."
        }
      ],
      "lore": "Quimera anciã ambiciosa de juba entrançada em ouro e cauda de serpente falante que governa súditos com magia e carisma tirânico."
    },
    {
      "id": "tob3_cosmic_symphony",
      "source": "ToB3",
      "priority": 6,
      "name": "Sinfonia Cósmica",
      "en": "Cosmic Symphony",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "15",
      "ac": 18,
      "hp": 200,
      "hpFormula": "16d10 + 112",
      "initBonus": 8,
      "speed": {
        "walk": 0,
        "fly": 18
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
      "skills": {
        "Percepção": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Radiante",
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
        "Atordoado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 20",
      "languages": "Entende todos, mas não fala",
      "habitats": [
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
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
          "name": "Invisível",
          "desc": "Permanentemente Invisível."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Música Universal e faz uma Onda Dissonante e uma Pancada (ou duas Ondas Dissonantes)."
        },
        {
          "name": "Onda Dissonante",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 10,
          "reach": "1,5 m",
          "range": "18/36 m",
          "dmg": "5d8+5",
          "dmgType": "Trovão",
          "save": "CON CD 18",
          "desc": "Acerto: 27 (5d8 + 5) Trovão; alvo e raio 3 m fazem TR CON CD 18 ou Surdos 1 turno."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "3d10+8",
          "dmgType": "Concussão",
          "extraDmg": "5d8 Trovão",
          "desc": "Acerto: 24 (3d10 + 8) Concussão mais 22 (5d8) Trovão."
        },
        {
          "name": "Música Universal",
          "save": "CON CD 18",
          "desc": "Alvos escolhidos em 36 m: TR CON CD 18 ou Incapacitados 1 min (falha por 5+: Atordoados 1 min; imune 24h após passar)."
        },
        {
          "name": "Crescendo Celestial (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "10d8",
          "dmgType": "Trovão",
          "desc": "Raio 9 m: TR CON CD 18 ou 45 (10d8) Trovão e Surdo 1 min (metade sem ensurdecer)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Voar",
          "cost": 1,
          "desc": "Voa 9 m sem oportunidades."
        },
        {
          "name": "Acorde Maior / Acorde Menor (2 Ações)",
          "cost": 2,
          "desc": "Cura 18 (4d8) PV; ou raio 3 m faz TR CON CD 18 ou 9 (2d8) Trovão."
        }
      ],
      "lore": "Anjo invisível de som puro e luz arco-íris que nasce quando um evento monumental rompe o ritmo predestinado do cosmos."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_hvalfiskr",
      "source": "ToB3",
      "priority": 6,
      "name": "Hvalfiskr",
      "en": "Hvalfiskr",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "Metamorfo",
      "alignment": "Leal e Neutro",
      "cr": "15",
      "ac": 16,
      "hp": 275,
      "hpFormula": "22d12 + 132",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "swim": 18
      },
      "attrs": {
        "FOR": 23,
        "DES": 17,
        "CON": 22,
        "INT": 10,
        "SAB": 14,
        "CAR": 18
      },
      "saves": {
        "DES": 8,
        "INT": 5,
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 11,
        "Percepção": 7,
        "Atuação": 9
      },
      "immunities": [
        "Frio",
        "Elétrico",
        "Trovão"
      ],
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 36 m (baleia), Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Aquan, Comum, Gigante",
      "habitats": [
        "Ártico",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Ecolocalização / Prender Respiração / Falar com Cetáceos",
          "desc": "Prende fôlego 1 h; comunica-se com baleias e golfinhos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro Mordidas ou Pancadas, ou três Âncoras Acorrentadas."
        },
        {
          "name": "Mordida (Baleia)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "5d6+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 23 (5d6 + 6) Perfurante."
        },
        {
          "name": "Âncora Acorrentada (Gigante/Híbrido)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 11,
          "reach": "4,5 m",
          "range": "9/18 m",
          "dmg": "5d8+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 28 (5d8 + 6) Concussão e prende alvo a 18 m (ação FOR CD 19 solta ou corrente CA 18, 50 PV, vuln. Trovão)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "4d8+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 24 (4d8 + 6) Concussão."
        },
        {
          "name": "Canção da Baleia (Recarga 5–6)",
          "save": "SAB CD 17",
          "dmg": "10d8",
          "dmgType": "Psíquico",
          "desc": "Inimigos em 18 m: TR SAB CD 17 ou 45 (10d8) Psíquico e Enfeitiçado 1 min (falha por 5+: loucura de curto prazo; metade sem enfeitiçar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma / Recolher Âncora",
          "desc": "Alterna entre Gigante do Gelo, Baleia Enorme ou Híbrido; ou puxa alvo enganchado 9 m (TR FOR CD 19)."
        }
      ],
      "lore": "Gigante metamorfo marinho metade gigante do gelo, metade baleia, que protege cetáceos e afunda baleeiros com sua âncora."
    },
    {
      "id": "tob3_malmbjorn",
      "source": "ToB3",
      "priority": 6,
      "name": "Malmbjorn",
      "en": "Malmbjorn",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "15",
      "ac": 18,
      "hp": 218,
      "hpFormula": "19d12 + 95",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "burrow": 3,
        "swim": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 20,
        "INT": 3,
        "SAB": 12,
        "CAR": 13
      },
      "saves": {
        "CON": 10,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6
      },
      "vulnerabilities": [
        "Ácido"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Ártico",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Sentido de Metal / Escavador",
          "desc": "Fareja metal ferroso em 30 m (1,5 km direção); escava rocha a 1,5 m deixando túnel de 4,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras de Adamante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "5d10+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 34 (5d10 + 7) Perfurante, Agarrado (CD 18) e Contido (máx. 1)."
        },
        {
          "name": "Garra de Adamante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "5d8+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 29 (5d8 + 7) Cortante (dobro de dano a objetos e estruturas)."
        },
        {
          "name": "Rajada Metálica (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "13d6",
          "dmgType": "Cortante",
          "desc": "Raio 6 m: TR DES CD 18 ou 45 (13d6) Cortante (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Comedor de Metal",
          "save": "FOR CD 18",
          "desc": "Engole objeto ferroso Médio/menor a 1,5 m (possuidor faz TR FOR CD 18, Desv. se agarrado; digere não mágico em 1 turno e mágico em 8 h)."
        }
      ],
      "reactions": [
        {
          "name": "Pele de Ferro",
          "desc": "Ao ser atingido por arma de metal, ganha +2 CA e imunidade a acertos críticos até fim do próx. turno."
        }
      ],
      "lore": "Urso colossal coberto de espinhos de metal com garras naturais de adamante que devora veios de minério e engole armaduras."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_snallygaster",
      "source": "ToB3",
      "priority": 6,
      "name": "Snallygaster",
      "en": "Snallygaster",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "15",
      "ac": 16,
      "hp": 207,
      "hpFormula": "18d12 + 90",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 21,
        "INT": 4,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "FOR": 12,
        "CON": 10,
        "SAB": 7
      },
      "immunities": [
        "Ácido",
        "Trovão"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 15 PV no início de seu turno se tiver ao menos 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Tentáculos Limosos e três Garras (2 acertos de Garras no mesmo alvo: TR FOR CD 18 ou +11 [2d10] Perf. e Caído)."
        },
        {
          "name": "Tentáculos Limosos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "3d8+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 20 (3d8 + 7) Concussão, Agarrado (CD 18), Contido e 18 (4d8) Ácido/turno (máx. 1)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d12+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 20 (2d12 + 7) Perfurante."
        },
        {
          "name": "Guincho (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "14d6",
          "dmgType": "Trovão",
          "desc": "Cone 18 m: TR CON CD 18 ou 49 (14d6) Trovão e Atordoado 1 min (metade sem atordoar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Voador Ágil",
          "desc": "Voando, realiza Correr ou Desengajar."
        }
      ],
      "reactions": [
        {
          "name": "Aparar Magia",
          "desc": "Passar em TR de magia ≤5º de alvo único anula-a (passar por 5+ reflete ao conjurador)."
        }
      ],
      "lore": "Híbrido aéreo polimórfico de ave, réptil e bico cheio de tentáculos ácidos capaz de refletir magias e regenerar rapidamente."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_queen_of_cats",
      "source": "CC",
      "priority": 7,
      "name": "Rainha dos Gatos",
      "en": "Queen of Cats",
      "size": "Grande",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Caótico e Bom",
      "cr": "15",
      "ac": 17,
      "hp": 204,
      "hpFormula": "24d10 + 72",
      "initBonus": 6,
      "speed": {
        "walk": 15,
        "climb": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 22,
        "CON": 17,
        "INT": 16,
        "SAB": 18,
        "CAR": 21
      },
      "saves": {
        "FOR": 7,
        "CON": 8,
        "SAB": 9
      },
      "skills": {
        "Acrobacia": 16,
        "Enganação": 10,
        "Percepção": 9,
        "Furtividade": 11
      },
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Incapacitado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 19",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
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
          "name": "Pacifismo Felino / Queda Segura / Rejuvenescimento / Metamorfo",
          "desc": "Gatos/homens-tigre não a atacam; imune a dano de queda; renasce em 1d6 dias num gato; alterna entre humana, gato Pequeno e forma real."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Golpes Lunares (humana), ou duas Garras/Golpes Lunares e uma Mordida (gata/forma real)."
        },
        {
          "name": "Mordida (Gata/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (2d8 + 6) Perfurante."
        },
        {
          "name": "Garra (Gata/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Radiante",
          "desc": "Acerto: 13 (2d6 + 6) Cortante + 9 (2d8) Radiante (Bote 6 m+: TR FOR CD 19 ou Caído)."
        },
        {
          "name": "Golpe Lunar",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "27 m",
          "dmg": "4d10",
          "dmgType": "Radiante",
          "save": "DES CD 18",
          "desc": "Acerto: 22 (4d10) Radiante; TR DES CD 18 ou brilha 1,5 m (sem invisibilidade/esconder, próx. ataque tem Vantagem)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 19, só verbais. À vontade: Dissipar Magia, Invisibilidade (pessoal). 3/dia cada: Contramágica, Passos sem Pegadas. 1/dia: Labirinto."
        }
      ],
      "legendaryActions": [
        {
          "name": "Salto / Patada",
          "cost": 1,
          "desc": "Move 15 m ignorando terreno difícil urbano/florestal; ou faz 1 Garra."
        },
        {
          "name": "Disparada Furtiva (2 Ações)",
          "cost": 2,
          "desc": "Move 15 m e pode Esconder-se."
        }
      ],
      "lairActions": [
        {
          "name": "Convocar Felinos",
          "desc": "Invoca 4 Tigres ou 8 Panteras por 1 h."
        },
        {
          "name": "Escuridão Felina",
          "desc": "Raio 6 m a 36 m de escuridão mágica (dissipa luz ≤4º círculo)."
        },
        {
          "name": "Feixe de Luar",
          "desc": "Cilindro 4,5×9 m a 36 m: criaturas dentro ficam vulneráveis a Radiante por 1 rodada."
        }
      ],
      "lore": "Khastiri, a Guardiã das Sombras e Arauto da Lua, que protege mortais contra horrores noturnos de seu palácio extradimensional Bubastal."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_herald_of_the_great_wyrm",
      "source": "CC",
      "priority": 7,
      "name": "Arauto da Grande Serpe",
      "en": "Herald of the Great Wyrm",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "15",
      "ac": 18,
      "hp": 180,
      "hpFormula": "19d10 + 76",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 18,
        "INT": 18,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "FOR": 9,
        "DES": 5,
        "CON": 9,
        "SAB": 6
      },
      "skills": {
        "Arcanismo": 9,
        "História": 9,
        "Percepção": 6,
        "Religião": 9
      },
      "vulnerabilities": [
        "Necrótico"
      ],
      "resistances": [
        "Elétrico"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Paralisado",
        "Exaustão",
        "Envenenado",
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 16",
      "languages": "Abissal, Comum, Celestial, Dracônico, Anão, Élfico, Gigante, Infernal",
      "habitats": [
        "Urbano",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (2/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Aura de Imobilidade",
          "desc": "Campo Antimagia em 18 m apenas contra viagens mágicas e teleportes (liga/desliga no início do turno)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras do Destino (acertar ambas Contém o alvo sofrendo 13 [2d12] Radiante/turno até FOR CD 17; máx. 2) ou duas Barreiras Espectrais."
        },
        {
          "name": "Garra do Destino",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Radiante",
          "desc": "Acerto: 15 (2d10 + 4) Cortante mais 9 (2d8) Radiante."
        },
        {
          "name": "Barreira Espectral",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "18 m",
          "dmg": "4d8",
          "dmgType": "Radiante",
          "save": "SAB CD 18",
          "desc": "Acerto: 18 (4d8) Radiante; TR SAB CD 18 ou Contido 1 min (ação FOR CD 17 rompe)."
        },
        {
          "name": "Arauto Oculto",
          "desc": "Polimorfa em draconato, humano ou kobold (mantém chave prateada e olhos luminosos)."
        }
      ],
      "bonusActions": [
        {
          "name": "Maestria de Portais / Movimento de Portal",
          "desc": "Abre trancas/Tranca Arcana silenciosamente ou abre/fecha portais; ou teleporta 9 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Garra do Destino / Detectar",
          "cost": 1,
          "desc": "Faz 1 Garra do Destino ou teste de Percepção."
        },
        {
          "name": "Poço Negro da Desconstrução (2 Ações)",
          "cost": 2,
          "desc": "Esfera 1,5 m a 36 m: em 9 m TR FOR CD 16 ou puxado 4,5 m; em 1,5 m TR CON CD 16 ou 27 (6d8) Necrótico e Atordoado."
        }
      ],
      "lore": "O Abridor de Caminhos e Arauto de Veles, capaz de destrancar portas e portais com um gesto e congelar viagens mágicas ao redor."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_pact_lich",
      "source": "CC",
      "priority": 7,
      "name": "Lich de Pacto",
      "en": "Pact Lich",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Qualquer Alinhamento Mau",
      "cr": "15",
      "ac": 17,
      "hp": 202,
      "hpFormula": "27d8 + 81",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 16,
        "INT": 16,
        "SAB": 14,
        "CAR": 20
      },
      "saves": {
        "DES": 8,
        "INT": 8
      },
      "skills": {
        "Enganação": 10,
        "Persuasão": 10
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 12",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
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
          "name": "Bênção do Patrono / Rejuvenescimento do Pacto",
          "desc": "Ganha 25 PV temp. ao zerar inimigo; renasce em 3d10 dias perto de diamante do covil se o patrono permitir."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Rajada Mística Aprimorada."
        },
        {
          "name": "Toque Enlouquecedor",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "save": "CAR CD 18",
          "desc": "Acerto: 10 (3d6) Necrótico; TR CAR CD 18 ou Cego, Surdo e Atordoado em alucinações 1 min."
        },
        {
          "name": "Rajada Mística Aprimorada",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "90 m",
          "dmg": "1d10+5",
          "dmgType": "Energia",
          "desc": "Acerto: 10 (1d10 + 5) Energia e empurra 3 m."
        },
        {
          "name": "Lançar Através do Inferno (1/Dia)",
          "save": "SAB CD 18",
          "dmg": "10d10",
          "dmgType": "Psíquico",
          "desc": "Alvo a 18 m: TR SAB CD 18 ou some Paralisado nos planos inferiores até fim do próx. turno, retornando com 55 (10d10) Psíquico (não-corruptores) + 2º TR SAB CD 18 ou Amedrontado 1 turno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18, +10 ataque, só verbais. À vontade: Toque Arrepiante, Detectar Magia, Levitar, Mãos Mágicas, Prestidigitação, Falar com os Mortos, Ataque Certeiro. 1/dia cada: Banimento, Rogar Maldição, Compulsão, Confusão, Conjurar Elemental, Dominar Monstro, Ataque Visual, Dedo da Morte, Voo, Repreensão Infernal (5d10), Imobilizar Monstro, Lentidão."
        }
      ],
      "bonusActions": [
        {
          "name": "Um com as Sombras",
          "desc": "Na meia-luz/escuridão fica Invisível até mover ou agir."
        }
      ],
      "legendaryActions": [
        {
          "name": "Magia à Vontade / Resiliência Corruptora",
          "cost": 1,
          "desc": "Conjura magia à vontade; ou escolhe resistência a 1 tipo de dano (ignorado por mágico/prata)."
        },
        {
          "name": "Toque Enlouquecedor (2 Ações)",
          "cost": 2,
          "desc": "Usa Toque Enlouquecedor."
        },
        {
          "name": "Mestre Místico (3 Ações; 1/Dia)",
          "cost": 3,
          "desc": "Recupera todas as magias gastas."
        }
      ],
      "lairActions": [
        {
          "name": "Troca Ilusória",
          "desc": "Criaturas em 9 m trocam de lugar aleatoriamente e parecem todas idênticas por 1 rodada."
        },
        {
          "name": "Ira do Patrono",
          "desc": "Alvo a 18 m: TR CON CD 18 ou 17 (5d6) Necrótico + 17 (5d6) Energia e Atordoado 1 rodada (metade sem atordoar)."
        },
        {
          "name": "Erguer Servos",
          "desc": "Anima até 5 cadáveres como Esqueletos ou Zumbis."
        }
      ],
      "lore": "Bruxo transformado em lich por seu patrono que precisa sacrificar almas perto de diamantes do tamanho de punhos toda semana."
    },
    {
      "id": "cc_greater_rakshasa",
      "source": "CC",
      "priority": 7,
      "name": "Rakshasa Maior",
      "en": "Greater Rakshasa",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "15",
      "ac": 18,
      "hp": 153,
      "hpFormula": "18d8 + 72",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 18,
        "INT": 15,
        "SAB": 16,
        "CAR": 20
      },
      "skills": {
        "Enganação": 10,
        "Intuição": 8
      },
      "vulnerabilities": [
        "Perfurante mágico empunhado por criaturas Boas"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Infernal",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Imunidade Mágica Limitada / Mestre de Marionetes",
          "desc": "Imune a magias ≤7º círculo (Vant. nas demais); Enfeitiçar Pessoa afeta até 5 alvos e Dominar Pessoa dura 8 h."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d6 + 2) Cortante e amaldiçoa (sem benefícios de descansos curtos/longos até Remover Maldição)."
        },
        {
          "name": "Visões Angustiantes (Recarga 5–6)",
          "save": "SAB CD 18",
          "dmg": "12d10",
          "dmgType": "Psíquico",
          "desc": "Raio 9 m a 18 m (não-rakshasas): TR SAB CD 18 ou 66 (12d10) Psíquico e Amedrontado 1 min (metade sem amedrontar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18, +10 ataque, sem materiais. À vontade: Detectar Pensamentos, Disfarçar-se, Mãos Mágicas, Ilusão Menor. 3/dia cada: Enfeitiçar Pessoa (até 5 alvos), Detectar Magia, Invisibilidade, Imagem Maior, Sugestão. 1/dia cada: Dominar Pessoa (8 h), Voo, Viagem Planar, Visão Verdadeira."
        }
      ],
      "legendaryActions": [
        {
          "name": "Ataque de Garra",
          "cost": 1,
          "desc": "Faz um ataque de Garra."
        },
        {
          "name": "Fuga Enganosa (2 Ações)",
          "cost": 2,
          "desc": "Fica Invisível deixando duplo ilusório no lugar e move seu deslocamento."
        },
        {
          "name": "Conjurar Magia (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma magia inata."
        }
      ],
      "lairActions": [
        {
          "name": "Vapor Adocicado",
          "desc": "Humanoides no covil: TR SAB CD 18 ou Desv. contra Encantamento 1 rodada."
        },
        {
          "name": "Padrão Psicodélico",
          "desc": "A 36 m: quem vir faz TR SAB CD 18 ou Incapacitado e desl. 0 por 1 rodada."
        },
        {
          "name": "Macacos Ardentes",
          "desc": "4 enxames ilusórios (estats Enxame de Ratos) em 18 m: iniciar no espaço sofre 3 (1d6) Fogo e TR SAB CD 18 ou Confusão 1 rodada."
        }
      ],
      "lore": "Casta superior de tigre branco infernal imune a magias até o 7º círculo que governa reinos das sombras de seu palácio opulento (ND 16 no covil)."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_whisperer_in_darkness",
      "source": "CC",
      "priority": 7,
      "name": "Sussurrador na Escuridão",
      "en": "Whisperer in Darkness",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "15",
      "ac": 17,
      "hp": 152,
      "hpFormula": "16d8 + 80",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 19,
        "CON": 21,
        "INT": 25,
        "SAB": 18,
        "CAR": 16
      },
      "saves": {
        "CON": 10,
        "SAB": 9,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 17,
        "Enganação": 13,
        "Medicina": 9,
        "Percepção": 9,
        "Furtividade": 9
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Psíquico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 19",
      "languages": "Todos, Telepatia 18 m",
      "habitats": [
        "Montanha",
        "Urbano",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Tecnologia Perturbadora / Viajante do Vazio",
          "desc": "Carrega artefatos mi-go (Identificação falha; 1 h + Arcanismo CD 19 revela); dispensa ar, comida e pressão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Aperto do Vazio."
        },
        {
          "name": "Aperto do Vazio",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "6d6",
          "dmgType": "Energia",
          "save": "CON CD 18",
          "desc": "Acerto: 21 (6d6) Energia; TR CON CD 18 ou Atordoado 1 min."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 20, sem materiais. À vontade: Alterar-se, Detectar Magia, Detectar Pensamentos, Disfarçar-se, Medo, Identificação, Invisibilidade (pessoal), Passo Nebuloso, Sono, Sugestão. 3/dia cada: Confusão, Porta Dimensional, Desintegrar, Sonho, Modificar Memória, Viagem Planar, Teleporte. 1/dia cada: Enfraquecer Intelecto, Chuva de Meteoros, Limpar a Mente, Encarnação Fantasmagórica."
        }
      ],
      "lore": "Máscara de Nyarlathotep infiltrada entre mortais com rosto e mãos de cera que negocia com mi-go e porta tecnologia alienígena."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_15_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
