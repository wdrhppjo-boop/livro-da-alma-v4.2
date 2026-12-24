/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 21
   Arquivo: data/monstros/nd-21.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_21_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_arch_hag",
      "source": "MM2024",
      "priority": 1,
      "name": "Arquimegera",
      "en": "Arch-hag",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "21",
      "crLair": "22",
      "ac": 20,
      "hp": 333,
      "hpFormula": "29d10 + 174",
      "initBonus": 16,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 15,
        "CON": 23,
        "INT": 19,
        "SAB": 19,
        "CAR": 25
      },
      "saves": {
        "DES": 9,
        "SAB": 11
      },
      "skills": {
        "Enganação": 14,
        "Percepção": 11,
        "Persuasão": 21
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 21",
      "languages": "Todos",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Magia de Coven",
          "desc": "A até 9 m de pelo menos duas megeras aliadas, pode lançar uma das seguintes magias (1/Descanso Longo por magia, sem componentes materiais, INT CD 19): Augúrio, Convocar Familiar, Identificar, Localizar Objeto, Vidência ou Servo Invisível."
        },
        {
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Fuga Rancorosa",
          "desc": "Ao cair a 0 PV, só morre se estiver a até 9 m de seu anátema (fraqueza escolhida pelo Mestre). Caso contrário, cai para 1 PV e teleporta para um semiplano inofensivo por 2d6 dias, amaldiçoando cada criatura a até 18 m (Desvantagem em testes de atributo e TR, e a arquimegera sabe sua localização em todo o multiverso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra Espectral e usa Onda Crepitante."
        },
        {
          "name": "Garra Espectral",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 14,
          "reach": "3 m",
          "range": "18 m",
          "dmg": "3d6+7",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +14, alcance 3 m ou distância 18 m. Acerto: 17 (3d6 + 7) Energia; se Grande ou menor, fica Caído."
        },
        {
          "name": "Onda Crepitante",
          "save": "DES CD 22",
          "dmg": "5d12",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 22, cone de 18 m. Falha: 32 (5d12) Elétrico (metade em sucesso). Em falha ou sucesso: alvo fica amaldiçoado até o fim do próximo turno da arquimegera e não pode usar Reações."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 22), sem componentes materiais. À vontade: Detectar Pensamentos, Porta Dimensional, Dissipar Magia, Padrão Hipnótico. 2/dia cada: Sugestão em Massa, Modificar Memória, Viagem Planar."
        }
      ],
      "bonusActions": [
        {
          "name": "Golpe de Bruxa",
          "desc": "Cada criatura amaldiçoada pela arquimegera a até 18 m sofre 14 (4d6) Elétrico."
        }
      ],
      "reactions": [
        {
          "name": "Trava-Línguas",
          "desc": "Lança Contramágica em resposta ao gatilho usando Carisma. Se o alvo falhar no TR, fica amaldiçoado até o fim do próximo turno dele: não pode lançar magias com componente verbal e fala o oposto do que pretende dizer."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Golpe da Megera",
          "desc": "Realiza um ataque de Garra Espectral."
        },
        {
          "name": "Magia Maliciosa",
          "desc": "Usa Conjuração para lançar Porta Dimensional ou Padrão Hipnótico (1/rodada)."
        }
      ],
      "lair": "Lapsus Linguae (a 1,5 km, subtrai 1d10 de testes da ação Influenciar); Magia Intrometida (após Descanso Longo a 1,5 km, a próxima magia com espaço conjurada também lança Confusão centrada no conjurador).",
      "lore": "Megeras imortais e imprevisíveis que barganham segredos proibidos e alteram o destino conforme seus caprichos."
    },
    {
      "id": "mm24_ancient_black_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão Negro Ancião",
      "en": "Ancient Black Dragon",
      "size": "Colossal",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "21",
      "crLair": "22",
      "ac": 22,
      "hp": 367,
      "hpFormula": "21d20 + 147",
      "initBonus": 16,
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
        "CAR": 22
      },
      "saves": {
        "DES": 9,
        "SAB": 9
      },
      "skills": {
        "Percepção": 16,
        "Furtividade": 9
      },
      "immunities": [
        "Ácido"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 26",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Flecha Ácida de Melf (4º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "4,5 m",
          "dmg": "2d8+8",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Ácido",
          "desc": "Ataque Corpo a Corpo: +15, alcance 4,5 m. Acerto: 17 (2d8 + 8) Cortante mais 9 (2d8) Ácido."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 22",
          "dmg": "15d8",
          "dmgType": "Ácido",
          "desc": "TR DES CD 22, linha de 27 m por 3 m. Falha: 67 (15d8) Ácido (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 21, +13 ataque mágico), sem componentes materiais. À vontade: Detectar Magia, Medo, Flecha Ácida de Melf (4º círculo). 1/dia cada: Criar Mortos-Vivos, Falar com os Mortos, Esfera Vitriólica (5º círculo)."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Nuvem de Insetos",
          "save": "DES CD 21",
          "dmg": "6d10",
          "dmgType": "Veneno",
          "desc": "TR DES CD 21, criatura visível a até 36 m. Falha: 33 (6d10) Veneno e Desvantagem em TR de Concentração até o fim do próximo turno dela (1/rodada)."
        },
        {
          "name": "Presença Aterradora",
          "desc": "Usa Conjuração para lançar Medo (1/rodada)."
        },
        {
          "name": "Bote",
          "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
        }
      ],
      "lair": "Névoa Acre (1,5 km levemente obscurecido e viagem demora o dobro); Água Corrompida (a 1,5 km envenena por 1h, TR CON CD 15).",
      "lore": "Dragões ancestrais que tramam a destruição de reinos inteiros, erguendo hordas de mortos-vivos sobre terras mortas."
    },
    {
      "id": "mm24_ancient_copper_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Cobre Ancião",
      "en": "Ancient Copper Dragon",
      "size": "Colossal",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Caótico e Bom",
      "cr": "21",
      "crLair": "22",
      "ac": 21,
      "hp": 367,
      "hpFormula": "21d20 + 147",
      "initBonus": 15,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 27,
        "DES": 12,
        "CON": 25,
        "INT": 20,
        "SAB": 17,
        "CAR": 22
      },
      "saves": {
        "DES": 8,
        "SAB": 10
      },
      "skills": {
        "Enganação": 13,
        "Percepção": 17,
        "Furtividade": 8
      },
      "immunities": [
        "Ácido"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 27",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Colina"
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
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro da Lentidão ou Conjuração para lançar Espinho Mental (5º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "4,5 m",
          "dmg": "2d10+8",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Ácido",
          "desc": "Ataque Corpo a Corpo: +15, alcance 4,5 m. Acerto: 19 (2d10 + 8) Cortante mais 9 (2d8) Ácido."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 22",
          "dmg": "14d8",
          "dmgType": "Ácido",
          "desc": "TR DES CD 22, linha de 27 m por 3 m. Falha: 63 (14d8) Ácido (metade em sucesso)."
        },
        {
          "name": "Sopro da Lentidão",
          "save": "CON CD 22",
          "desc": "TR CON CD 22, cone de 27 m. Falha: sem Reações, deslocamento pela metade e apenas ação OU ação bônus até o fim do próximo turno dele."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 21), sem componentes materiais. À vontade: Detectar Magia, Espinho Mental (5º círculo), Ilusão Menor, Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração). 1/dia cada: Restauração Maior, Imagem Maior, Projetar Imagem."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Magia Risível",
          "save": "CAR CD 21",
          "dmg": "9d6",
          "dmgType": "Psíquico",
          "desc": "TR CAR CD 21, criatura visível a até 36 m. Falha: 31 (9d6) Psíquico e subtrai 1d8 de testes de atributo e ataques até o fim do próximo turno dela (1/rodada)."
        },
        {
          "name": "Choque Mental",
          "desc": "Usa Conjuração para lançar Espinho Mental (5º círculo) (1/rodada)."
        },
        {
          "name": "Bote",
          "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
        }
      ],
      "lair": "Bichinhos Tagarelas (Feras Miúdas a 9 km falam e entendem Dracônico); Crises de Riso (rolar 1 em Teste d20 a 1,5 km exige TR SAB CD 15 ou fica Incapacitado rindo até o fim do próximo turno).",
      "lore": "Anciões acolhedores cujos covis servem de santuários de aprendizado, riso e proteção para gerações."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_lich",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lich",
      "en": "Lich",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "Mago",
      "alignment": "Neutro e Mau",
      "cr": "21",
      "ac": 20,
      "hp": 315,
      "hpFormula": "42d8 + 126",
      "initBonus": 17,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 16,
        "INT": 21,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "DES": 10,
        "CON": 10,
        "INT": 12,
        "SAB": 9
      },
      "skills": {
        "Arcanismo": 19,
        "História": 12,
        "Intuição": 9,
        "Percepção": 9
      },
      "resistances": [
        "Frio",
        "Elétrico"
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
      "gear": [
        "Bolsa de Componentes"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 19",
      "languages": "Todos",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Jarro Espiritual",
          "desc": "Se destruído enquanto possuir seu jarro espiritual, reforma-se em 1d10 dias em um espaço desocupado no covil com todos os PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Rajada Sobrenatural ou Toque Paralisante em qualquer combinação."
        },
        {
          "name": "Rajada Sobrenatural",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 12,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "4d12+5",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +12, alcance 1,5 m ou distância 36 m. Acerto: 31 (4d12 + 5) Energia."
        },
        {
          "name": "Toque Paralisante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Frio",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 15 (3d6 + 5) Frio, e o alvo fica Paralisado até o início do próximo turno do lich."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 20). À vontade: Detectar Magia, Detectar Pensamentos, Dissipar Magia, Bola de Fogo (5º círculo), Invisibilidade, Relâmpago (5º círculo), Mãos Mágicas, Prestidigitação. 2/dia cada: Animar Mortos, Porta Dimensional, Viagem Planar. 1/dia cada: Corrente de Relâmpagos, Dedo da Morte, Palavra de Poder Matar, Vidência."
        }
      ],
      "reactions": [
        {
          "name": "Magia Protetora",
          "desc": "Lança Contramágica ou Escudo Arcano em resposta ao gatilho usando Inteligência."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Teleporte Mortal",
            "desc": "Teleporta-se até 18 m para espaço desocupado visível; cada criatura a até 3 m do espaço deixado sofre 11 (2d10) Necrótico."
          },
          {
            "name": "Romper Vida",
            "save": "CON CD 20",
            "dmg": "9d6",
            "dmgType": "Necrótico",
            "desc": "TR CON CD 20, cada criatura não Morta-Viva em emanação de 6 m. Falha: 31 (9d6) Necrótico (metade em sucesso) (1/rodada)."
          },
          {
            "name": "Olhar Aterrorizante",
            "desc": "Lança Medo usando Inteligência (1/rodada)."
          }
        ]
      },
      "lair": {
        "desc": "Bibliotecas arcanas e bastiões amaldiçoados (ND 22 / 41.000 XP no covil).",
        "regionEffects": [
          "Onividente: no covil, pode lançar Clarividência sem componentes (Inteligência).",
          "Sifão Inevitável: qualquer Humanoide que morra a até 1,5 km tem sua alma consumida pelo lich (só pode ser ressuscitado por Ressurreição Verdadeira ou Desejo)."
        ]
      },
      "lore": "Mestres imortais da magia e da necromancia que selaram suas almas em jarros espirituais para perseguir segredos proibidos."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_solar",
      "source": "MM 2024",
      "priority": 1,
      "name": "Solar",
      "en": "Solar",
      "size": "Grande",
      "type": "Celestial",
      "tag": "Anjo",
      "alignment": "Leal e Bom",
      "cr": "21",
      "ac": 21,
      "hp": 297,
      "hpFormula": "22d10 + 176",
      "initBonus": 20,
      "speed": {
        "walk": 15,
        "fly": 45,
        "hover": true
      },
      "attrs": {
        "FOR": 26,
        "DES": 22,
        "CON": 26,
        "INT": 25,
        "SAB": 25,
        "CAR": 30
      },
      "skills": {
        "Percepção": 14
      },
      "immunities": [
        "Veneno",
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 24",
      "languages": "Todos; telepatia 36 m",
      "habitats": [
        "Planos (Planos Superiores)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Consciência Divina",
          "desc": "O solar sabe automaticamente quando ouve uma mentira."
        },
        {
          "name": "Restauração Exaltada",
          "desc": "Se morrer fora do Monte Celestia, desaparece e ganha novo corpo instantaneamente no Monte Celestia com todos os PV."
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
          "desc": "Faz dois ataques de Espada Voadora. Pode substituir um deles por Arco Matador."
        },
        {
          "name": "Espada Voadora",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 15,
          "reach": "3 m",
          "range": "36 m",
          "dmg": "4d6+8",
          "dmgType": "Cortante",
          "extraDmg": "8d8 Radiante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +15, alcance 3 m ou distância 36 m. Acerto: 22 (4d6 + 8) Cortante mais 36 (8d8) Radiante. Acerto ou Erro: retorna magicamente à mão ou paira a 1,5 m após ataque à distância."
        },
        {
          "name": "Arco Matador",
          "save": "DES CD 21",
          "dmg": "4d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "8d8 Radiante",
          "desc": "TR DES CD 21, criatura visível a até 180 m. Falha: morre instantaneamente se tiver 100 PV ou menos; caso contrário, sofre 24 (4d8 + 6) Perfurante mais 36 (8d8) Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 25), sem componentes materiais. À vontade: Detectar o Bem e o Mal. 1/dia cada: Comunhão, Controlar o Clima, Dissipar o Bem e o Mal, Ressurreição."
        }
      ],
      "bonusActions": [
        {
          "name": "Auxílio Divino (3/Dia)",
          "desc": "Lança Curar Ferimentos (2º círculo), Restauração Menor ou Remover Maldição usando Carisma."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada.",
        "actions": [
          {
            "name": "Olhar Cegante",
            "save": "CON CD 25",
            "desc": "TR CON CD 25, criatura visível a até 36 m. Falha: Cega por 1 minuto (1/rodada)."
          },
          {
            "name": "Teleporte Radiante",
            "save": "DES CD 25",
            "dmg": "2d10",
            "dmgType": "Radiante",
            "desc": "Teleporta-se até 18 m para espaço visível. TR DES CD 25 em emanação de 3 m no destino: 11 (2d10) Radiante (metade em sucesso)."
          }
        ]
      },
      "lore": "A linha final de defesa angélica do multiverso, campeões supremos das forças do bem."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_astral_dreadnought",
      "source": "MPMM",
      "priority": 2,
      "name": "Encouraçado Astral",
      "en": "Astral Dreadnought",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "Titã",
      "alignment": "Sem Alinhamento",
      "cr": "21",
      "ac": 20,
      "hp": 297,
      "hpFormula": "17d20 + 119",
      "initBonus": -2,
      "speed": {
        "walk": 4.5,
        "fly": 24
      },
      "attrs": {
        "FOR": 28,
        "DES": 7,
        "CON": 25,
        "INT": 5,
        "SAB": 14,
        "CAR": 18
      },
      "saves": {
        "DES": 5,
        "SAB": 9
      },
      "skills": {
        "Percepção": 9
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Caído",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Nenhum",
      "habitats": [
        "Planar (Plano Astral)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Cone Antimagia",
          "desc": "Olho cria cone de 45 m como Campo Antimagia (direção escolhida no início de cada turno)."
        },
        {
          "name": "Entidade Astral",
          "desc": "Não pode deixar o Plano Astral nem ser banido dele."
        },
        {
          "name": "Masmorra Semiplanar",
          "desc": "Tudo engolido vai a um semiplano (caverna 300 m × 30 m; só sai com viagem planar ou morte do titã)."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Cortar o Cordão de Prata",
          "desc": "Em acerto crítico contra viajante de Projeção Astral, pode cortar o cordão de prata em vez de causar dano."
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
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "5d10+9",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 36 (5d10 + 9) Energia; se Enorme ou menor e reduzido a 0 PV ou Incapacitado, é engolido para a Masmorra Semiplanar."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "6 m",
          "dmg": "3d6+9",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +16, alcance 6 m. Acerto: 19 (3d6 + 9) Energia."
        }
      ],
      "legendaryActions": [
        {
          "name": "Garra",
          "cost": 1,
          "desc": "Faz um ataque de Garra."
        },
        {
          "name": "Visita à Masmorra (2 Ações)",
          "cost": 2,
          "desc": "Criatura Enorme ou menor visível a até 18 m faz TR CAR CD 19 ou é teleportada à Masmorra Semiplanar até o fim de seu próximo turno."
        },
        {
          "name": "Projeção Psíquica (3 Ações)",
          "cost": 3,
          "desc": "Criaturas a até 18 m fazem TR SAB CD 19 ou sofrem 26 (4d10 + 4) Psíquico (metade em sucesso)."
        }
      ],
      "lore": "Titã blindado do Mar Astral cujo olho projeta antimagia e cujo estômago abriga uma masmorra semiplanar indestrutível."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_hutijin",
      "source": "MPMM",
      "priority": 2,
      "name": "Hutijin",
      "en": "Hutijin",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "21",
      "ac": 19,
      "hp": 200,
      "hpFormula": "16d10 + 112",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 27,
        "DES": 15,
        "CON": 25,
        "INT": 23,
        "SAB": 19,
        "CAR": 25
      },
      "saves": {
        "DES": 9,
        "CON": 14,
        "SAB": 11
      },
      "skills": {
        "Intimidação": 14,
        "Percepção": 11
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 21",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Desespero Infernal",
          "desc": "Não-diabos a até 9 m fazem salvaguardas com Desvantagem."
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
          "desc": "Recupera 20 PV no início do turno (bloqueado se sofrer Radiante; só morre iniciando turno a 0 PV sem regenerar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Garra, um de Maça e um de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "1,5 m",
          "dmg": "2d6+8",
          "dmgType": "Fogo",
          "save": "CON CD 22",
          "desc": "Ataque Corpo a Corpo: +15, alcance 1,5 m. Acerto: 15 (2d6 + 8) Fogo; TR CON CD 22 ou Envenenado (não recupera PV e sofre 10 [3d6] Veneno no início de cada turno; repete TR ao fim do turno)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "3 m",
          "dmg": "2d8+8",
          "dmgType": "Frio",
          "desc": "Ataque Corpo a Corpo: +15, alcance 3 m. Acerto: 17 (2d8 + 8) Frio."
        },
        {
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "1,5 m",
          "dmg": "2d6+8",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +15, alcance 1,5 m. Acerto: 15 (2d6 + 8) Energia."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "3 m",
          "dmg": "2d10+8",
          "dmgType": "Trovão",
          "desc": "Ataque Corpo a Corpo: +15, alcance 3 m. Acerto: 19 (2d10 + 8) Trovão."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 22, sem componentes materiais. À vontade: Alterar-se (Médio), Detectar Magia, Imobilizar Monstro, Invisibilidade (pessoal), Muralha de Fogo, Relâmpago, Sugestão. 3/dia: Dissipar Magia."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 36 m."
        }
      ],
      "reactions": [
        {
          "name": "Voz Temível (Recarga 5–6)",
          "save": "SAB CD 22",
          "desc": "Ao sofrer dano, não-diabos a até 9 m fazem TR SAB CD 22 ou ficam Amedrontados por 1 min (repete TR ao fim do turno; imune 24h após passar)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar",
          "cost": 1,
          "desc": "Faz um ataque de Garra, Maça ou Cauda."
        },
        {
          "name": "Teleporte",
          "cost": 1,
          "desc": "Usa Teleporte."
        },
        {
          "name": "Tempestade de Relâmpagos (2 Ações)",
          "cost": 2,
          "desc": "Raio de 9 m: TR DES CD 22 ou 18 (4d8) Elétrico (metade em sucesso)."
        }
      ],
      "lore": "Duque infernal de Cânia e general leal de Mefistófeles que comanda duas companhias de diabos do fosso e odeia mortais."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_moloch",
      "source": "MPMM",
      "priority": 2,
      "name": "Moloch",
      "en": "Moloch",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "21",
      "ac": 19,
      "hp": 253,
      "hpFormula": "22d10 + 132",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 26,
        "DES": 19,
        "CON": 22,
        "INT": 21,
        "SAB": 18,
        "CAR": 23
      },
      "saves": {
        "DES": 11,
        "CON": 13,
        "SAB": 11,
        "CAR": 13
      },
      "skills": {
        "Enganação": 13,
        "Intimidação": 13,
        "Percepção": 11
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos / Sigil)"
      ],
      "treasure": "Qualquer",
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
          "desc": "Recupera 20 PV no início do turno (bloqueado se sofrer Radiante)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Garra e um de Chicote de Muitas Caudas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "1,5 m",
          "dmg": "4d8+8",
          "dmgType": "Fogo",
          "desc": "Ataque Corpo a Corpo: +15, alcance 1,5 m. Acerto: 26 (4d8 + 8) Fogo."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "3 m",
          "dmg": "2d8+8",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +15, alcance 3 m. Acerto: 17 (2d8 + 8) Energia."
        },
        {
          "name": "Chicote de Muitas Caudas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "9 m",
          "dmg": "2d4+8",
          "dmgType": "Elétrico",
          "extraDmg": "2d10 Trovão",
          "save": "FOR CD 24",
          "desc": "Ataque Corpo a Corpo: +15, alcance 9 m. Acerto: 13 (2d4 + 8) Elétrico mais 11 (2d10) Trovão; TR FOR CD 24 ou puxado até 9 m."
        },
        {
          "name": "Hálito do Desespero (Recarga 5–6)",
          "save": "SAB CD 21",
          "dmg": "5d10",
          "dmgType": "Psíquico",
          "desc": "Cubo de 9 m: TR SAB CD 21 ou 27 (5d10) Psíquico, larga o que segura e fica Amedrontado por 1 min (usa Disparada para fugir, ou fica Atordoado se encurralado; repete TR fora de linha de visão)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 21, sem componentes materiais. À vontade: Alterar-se (Médio), Confusão, Detectar Magia, Imagem Maior, Muralha de Fogo, Nuvem Fétida, Sugestão, Voo."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 36 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar",
          "cost": 1,
          "desc": "Faz um ataque de Mordida, Garra ou Chicote de Muitas Caudas."
        },
        {
          "name": "Teleporte",
          "cost": 1,
          "desc": "Usa Teleporte."
        },
        {
          "name": "Conjurar uma Magia (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração."
        }
      ],
      "lore": "Antigo arquidiabo de Malbolge exilado por Asmodeus que vagueia pelos planos tramando recuperar seu trono."
    },
    {
      "id": "mpmm_molydeus",
      "source": "MPMM",
      "priority": 2,
      "name": "Molydeus",
      "en": "Molydeus",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "21",
      "ac": 19,
      "hp": 216,
      "hpFormula": "16d12 + 112",
      "initBonus": 6,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 28,
        "DES": 22,
        "CON": 25,
        "INT": 21,
        "SAB": 24,
        "CAR": 24
      },
      "saves": {
        "FOR": 16,
        "CON": 14,
        "SAB": 14,
        "CAR": 14
      },
      "skills": {
        "Percepção": 21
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
        "Amedrontado",
        "Atordoado",
        "Cego",
        "Enfeitiçado",
        "Envenenado",
        "Surdo"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 31",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Armamentos",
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
          "desc": "Faz um ataque de Arma Demoníaca, um de Picada de Cobra e um de Mordida de Lobo."
        },
        {
          "name": "Arma Demoníaca",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "4d12+9",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 35 (4d12 + 9) Energia; num 20 natural, decapita o alvo (ou +27 [6d8] Energia contra imunes/lendários/Enormes+)."
        },
        {
          "name": "Picada de Cobra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d6+9",
          "dmgType": "Veneno",
          "save": "CON CD 22",
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 16 (2d6 + 9) Veneno; TR CON CD 22 ou PV máx. reduzidos igual ao dano até descanso longo (a 0 PV máx. vira Manes; só Desejo reverte)."
        },
        {
          "name": "Mordida de Lobo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "3d10+9",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 25 (3d10 + 9) Necrótico."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 22, sem componentes materiais. À vontade: Dissipar Magia, Polimorfar, Telecinese, Teleporte. 3/dia: Relâmpago."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar",
          "cost": 1,
          "desc": "Faz um ataque de Arma Demoníaca ou Picada de Cobra."
        },
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move-se sem provocar ataques de oportunidade."
        },
        {
          "name": "Conjurar uma Magia (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração."
        }
      ],
      "lore": "Executor bicéfalo de cabeça de lobo e serpente que fala e impõe a vontade direta de um lorde demônio no Abismo."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_arbeyach",
      "source": "ToB",
      "priority": 4,
      "name": "Arbeyach",
      "en": "Arbeyach",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "21",
      "ac": 17,
      "hp": 275,
      "hpFormula": "22d10 + 154",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "climb": 12,
        "burrow": 6,
        "fly": 24
      },
      "attrs": {
        "FOR": 22,
        "DES": 20,
        "CON": 25,
        "INT": 19,
        "SAB": 21,
        "CAR": 25
      },
      "saves": {
        "DES": 12,
        "CON": 14,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Enganação": 14,
        "Furtividade": 12,
        "Intuição": 12,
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
        "Atordoado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Celestial, Comum, Dracônico, Infernal, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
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
          "name": "Aura de Medo",
          "desc": "Inimigo que inicie turno a até 6 m faz TR SAB CD 22 ou fica Amedrontado até próx. turno (imune 24h após passar)."
        },
        {
          "name": "Aura de Virulência",
          "desc": "Criaturas a até 36 m perdem resistência/imunidade a Veneno e Envenenado e têm Desvantagem em TR contra veneno."
        },
        {
          "name": "Príncipe das Fúrias",
          "desc": "Comanda instantaneamente por feromônios todos os insetos e Crias de Arbeyach em 36 m (ou toda a colmeia)."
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
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "save": "CON CD 22",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 15 (2d8 + 6) Perfurante mais 9 (2d8) Veneno; TR CON CD 22 ou Decomposição de Arbeyach (Envenenado, sem cura, -13 [3d8] PV máx./dia, insetos atacam; morrendo vira Enxame de Insetos)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "1d8+6",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 10 (1d8 + 6) Cortante mais 9 (2d8) Veneno."
        },
        {
          "name": "Sopro de Insetos (Recarga 5–6)",
          "save": "DES CD 22",
          "dmg": "12d8",
          "dmgType": "Veneno",
          "desc": "Linha de 36 m × 3 m: TR DES CD 22 ou 54 (12d8) Veneno (metade em sucesso; falha exige TR CON CD 22 ou Decomposição de Arbeyach) e invoca um Enxame de Insetos por 2 min (máx. 5)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 22 (+14 ataque), sem componentes materiais. À vontade: Rajada de Veneno. 3/dia cada: Névoa Obscurecente, Nuvem Fétida. 1/dia cada: Contágio, Névoa Mortal, Praga de Insetos."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover-se",
          "cost": 1,
          "desc": "Move até metade de seu deslocamento."
        },
        {
          "name": "Veneno",
          "cost": 1,
          "desc": "Criatura a até 36 m faz TR CON CD 22 ou fica Envenenada (repete TR ao fim do turno)."
        },
        {
          "name": "Magia (2 Ações)",
          "cost": 2,
          "desc": "Conjura uma magia."
        }
      ],
      "lore": "O Príncipe das Fúrias e Grande Lorde das Colmeias, diabo rígido de 2,5 m nascido de moscas de Beelzebu e reverenciado pelos tôsculis."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_alquam",
      "source": "ToB",
      "priority": 4,
      "name": "Alquam, Lorde Demônio da Noite",
      "en": "Alquam, Demon Lord of Night",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "21",
      "ac": 20,
      "hp": 350,
      "hpFormula": "28d12 + 168",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "fly": 30
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 23,
        "INT": 16,
        "SAB": 20,
        "CAR": 16
      },
      "saves": {
        "DES": 11,
        "CON": 13,
        "SAB": 12
      },
      "skills": {
        "Enganação": 10,
        "Furtividade": 11,
        "Percepção": 12
      },
      "resistances": [
        "Elétrico",
        "Fogo"
      ],
      "immunities": [
        "Frio",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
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
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Sentidos Aguçados",
          "desc": "Vantagem em Percepção que dependa da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Asa e um de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "4d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 26 (4d10 + 4) Perfurante."
        },
        {
          "name": "Asa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "3d8+4",
          "dmgType": "Concussão",
          "save": "FOR CD 17",
          "desc": "Ataque Corpo a Corpo: +11, alcance 4,5 m. Acerto: 17 (3d8 + 4) Concussão; TR FOR CD 17 ou Caído."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 14 (3d6 + 4) Cortante, Agarrado e Contido (CD 17; máx. 1 no solo ou 2 voando)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 18, sem componentes materiais. À vontade: Escuridão, Silêncio. 3/dia cada: Invisibilidade, Medo, Teleporte. 1/dia: Círculo da Morte."
        }
      ],
      "bonusActions": [
        {
          "name": "Nascido da Escuridão",
          "desc": "Em meia-luz ou escuridão, realiza Esconder-se mesmo observado."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar / Mover-se",
          "cost": 1,
          "desc": "Faz um ataque ou voa metade do deslocamento sem provocar oportunidades."
        },
        {
          "name": "Mortalha (2 Ações)",
          "cost": 2,
          "desc": "Irradia escuridão mágica em raio de 9 m até seu próximo turno."
        }
      ],
      "lairActions": [
        "Apagar Luzes (Iniciativa 20): apaga/suprime todas as luzes no covil (artefatos viram meia-luz) até próxima iniciativa 20.",
        "Música Assombrosa: raio 15 m — TR SAB CD 15 ou Enfeitiçado, Incapacitado e desl. 0 até sofrer dano ou próxima iniciativa 20.",
        "Tentáculos Negros: até 3 alvos visíveis a 30 m fazem TR FOR CD 15 ou ficam Contidos até próxima iniciativa 20."
      ],
      "lore": "O Negrume Silencioso — lorde demônio coruja de 4,5 metros feito de sombra pura que comanda harpias-coruja e estrigídeas."
    },
    {
      "id": "tob_queen_of_night_and_magic",
      "source": "ToB",
      "priority": 4,
      "name": "Rainha da Noite e da Magia",
      "en": "Queen of Night and Magic",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "21",
      "ac": 15,
      "hp": 180,
      "hpFormula": "24d8 + 72",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 12,
        "DES": 20,
        "CON": 17,
        "INT": 20,
        "SAB": 18,
        "CAR": 26
      },
      "saves": {
        "CON": 10,
        "SAB": 11
      },
      "skills": {
        "Arcanismo": 12,
        "Enganação": 15,
        "Furtividade": 12,
        "Intimidação": 15,
        "Percepção": 11
      },
      "resistances": [
        "Elétrico",
        "Fogo"
      ],
      "immunities": [
        "Frio",
        "Concussão/Perfurante/Cortante (exceto ferro frio)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 21",
      "languages": "Celestial, Comum, Élfico, Silvestre, Umbralês, Telepatia 36 m",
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
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Nascida das Sombras",
          "desc": "Fora de luz plena, Vantagem em Furtividade e esconde-se mesmo observada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Rapieira ou Golpe Estelar."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Frio",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 9 (1d8 + 5) Perfurante mais 10 (3d6) Frio."
        },
        {
          "name": "Golpe Estelar",
          "atkType": "Mágico à Distância",
          "atkBonus": 15,
          "range": "36 m",
          "dmg": "2d8",
          "dmgType": "Fogo",
          "extraDmg": "2d8 Radiante",
          "desc": "Ataque Mágico à Distância: +15, alcance 36 m. Acerto: 9 (2d8) Fogo mais 9 (2d8) Radiante."
        },
        {
          "name": "Fenda de Sombras (Recarga 5–6)",
          "save": "CON CD 23",
          "dmg": "16d8",
          "dmgType": "Frio",
          "desc": "Esfera de 6 m a até 45 m: TR CON CD 23 ou 72 (16d8) Frio e Contido (repete TR ao fim do turno; metade sem conter em sucesso)."
        },
        {
          "name": "Teleporte / Desembaraçar",
          "desc": "Teleporta até 18 m; ou tenta dissipar todas as magias num alvo visível (teste CAR vs. CD 10 + círculo)."
        },
        {
          "name": "Conjuração (Feiticeiro 18º nível)",
          "desc": "Carisma, CD 23 (+15 ataque; CA 18 com Armadura Arcana). Truques: Luzes Dançantes, Mãos Mágicas, Prestidigitação Arcana, Proteção contra Lâminas, Raio de Gelo, Toque Necrótico. 1º (4): Armadura Arcana, Égide, Mísseis Mágicos. 2º (3): Escuridão, Reflexos. 3º (3): Medo, Piscar. 4º (3): Confusão, Invisibilidade Maior. 5º (3): Círculo de Teleporte, Cone de Frio. 6º (1): Círculo da Morte. 7º (1): Rajada Prismática, Transição Planar. 8º (1): Dominar Monstro. 9º (1): Chuva de Meteoros."
        }
      ],
      "reactions": [
        {
          "name": "Desgaste Súbito",
          "desc": "Quando alvo ou na área de uma magia, usa Desembaraçar imediatamente contra ela."
        }
      ],
      "legendaryActions": [
        {
          "name": "Truque / Redemoinho de Estrelas / Teleporte",
          "cost": 1,
          "desc": "Conjura truque, faz Golpe Estelar (sem Desv. a 1,5 m) ou teleporta 18 m."
        },
        {
          "name": "Magia (2 Ações)",
          "cost": 2,
          "desc": "Conjura uma magia."
        }
      ],
      "lairActions": [
        "Reino da Escuridão (Iniciativa 20): luz plena vira meia-luz e meia-luz apaga no covil.",
        "Muralha de Sombras: 18 m × 3 m × 1,5 m a até 36 m — TR DES CD 15 ou 18 (4d8) Necrótico (atravessar custa 4x desloc. e 4d8 Necrótico, TR CON CD 15 metade).",
        "Visões de Desespero: alvo a 18 m faz TR SAB CD 15 ou fica Atordoado até próxima iniciativa 20."
      ],
      "lore": "Sarastra Aestruum, a mais poderosa soberana dos nobres feéricos e senhora da Corte Estival dos Feéricos das Sombras."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_shadow_of_death",
      "source": "ToB2",
      "priority": 5,
      "name": "Sombra da Morte",
      "en": "Shadow of Death",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "21",
      "ac": 18,
      "hp": 250,
      "hpFormula": "20d10 + 140",
      "initBonus": 8,
      "speed": {
        "walk": 15,
        "fly": 36
      },
      "attrs": {
        "FOR": 7,
        "DES": 26,
        "CON": 24,
        "INT": 25,
        "SAB": 25,
        "CAR": 30
      },
      "saves": {
        "INT": 14,
        "SAB": 14,
        "CAR": 17
      },
      "skills": {
        "Percepção": 14
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Ácido",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 24",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Plano Astral)",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Mortalha Mortal / Destruidor da Vida / Estertores da Morte",
          "desc": "Iniciar turno a 4,5 m exige TR CON CD 22 ou 10 (3d6) Necrótico e atenua luz em 9 m; vítimas reduzidas a 0 PV só revivem por Desejo; ao morrer explode em 9 m (TR CON CD 22 ou 35 [10d6] Necrótico)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Visão do Fim e faz três ataques de Espada Curta."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "1,5 m",
          "dmg": "2d6+8",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "save": "CON CD 22",
          "desc": "Acerto: 15 (2d6 + 8) Perfurante + 10 (3d6) Necrótico (mágica); TR CON CD 22 ou PV máx. reduzido pelo dano Necrótico até descanso longo (0 PV máx. mata)."
        },
        {
          "name": "Visão do Fim",
          "save": "SAB CD 22",
          "desc": "Seres vivos a 18 m que a vejam: TR SAB CD 22 ou Amedrontados e Paralisados 1 min (imune 24h após passar)."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se até 36 m para espaço visível."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou escuridão, realiza Esconder-se."
        }
      ],
      "lore": "Anjo esquelético corrompido pelo Vazio cuja lâmina apaga vidas tão definitivamente que somente a magia Desejo pode trazê-las de volta."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_ancient_prismatic_dragon",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragão Prismático Ancião",
      "en": "Ancient Prismatic Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "21",
      "ac": 20,
      "hp": 407,
      "hpFormula": "22d20 + 176",
      "initBonus": 0,
      "speed": {
        "walk": 15,
        "climb": 12
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 27,
        "INT": 20,
        "SAB": 17,
        "CAR": 19
      },
      "saves": {
        "DES": 7,
        "CON": 15,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 12,
        "Percepção": 17,
        "Furtividade": 7
      },
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 27",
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
          "atkBonus": 14,
          "reach": "4,5 m",
          "dmg": "2d10+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 18 (2d10 + 7) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d6 + 7) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "6 m",
          "dmg": "2d8+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d8 + 7) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 19",
          "desc": "Raio 36 m: TR SAB CD 19 ou Amedrontado 1 min (imune 24h após passar)."
        },
        {
          "name": "Armas de Sopro (Recarga 5–6)",
          "save": "DES CD 23",
          "dmg": "20d8",
          "dmgType": "Radiante",
          "desc": "Feixe de Luz (linha 36×3 m: TR DES CD 23 ou 90 [20d8] Radiante) OU Rajada Arco-Íris (cone 27 m: TR DES CD 23 ou 72 [16d8] dividido entre ≥2 tipos entre Ácido, Frio, Fogo, Elétrico e Veneno)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 20, sem materiais. À vontade: Enfeitiçar Pessoa, Luzes Dançantes, Rajada Prismática. 1/dia: Muralha Prismática."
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
          "desc": "Usa Conjuração; ou raio 6 m faz TR SAB CD 19 ou 16 (3d10) Radiante e Cego até próx. turno."
        }
      ],
      "lairActions": [
        {
          "name": "Explosão Cristalina",
          "desc": "Raio 3 m a 36 m: TR DES CD 15 ou 21 (6d6) Perfurante e Caído; terreno difícil causa 2d6 Perf./1,5 m."
        },
        {
          "name": "Luzes Ofuscantes",
          "desc": "Raio 18 m a 36 m por 1 min: TR CAR CD 15 ou Desv. em ataques 1 turno."
        },
        {
          "name": "Luzes Emocionais",
          "desc": "Raio 9 m a 36 m: TR SAB CD 15 ou apático (Desv. ataques/testes), furioso (ataca aleatório) ou paranoico (sem aliados) 1 rodada."
        }
      ],
      "lore": "Dragão subterrâneo sem voo de asas de vitral que cultiva catedrais de cristal, aprecia hóspedes vivos e detesta dragões das cavernas."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_dread_examiner",
      "source": "ToB3",
      "priority": 6,
      "name": "Examinador Terrível",
      "en": "Dread Examiner",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "21",
      "ac": 19,
      "hp": 322,
      "hpFormula": "28d10 + 168",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 25,
        "INT": 25,
        "SAB": 23,
        "CAR": 22
      },
      "saves": {
        "CON": 13,
        "INT": 14,
        "SAB": 13,
        "CAR": 14
      },
      "skills": {
        "Arcanismo": 14,
        "Intimidação": 14,
        "Natureza": 14,
        "Percepção": 13,
        "Furtividade": 10
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 23",
      "languages": "Todos, Telepatia 36 m",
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
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Forma Extraplanar / Consciência Psíquica / Sentir Magia",
          "desc": "Imune a decepamento e alteração de forma, passa por 30 cm; localiza qualquer observador em 36 m após percebê-lo; sente magia em 36 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Golpes de Energia ou Rajadas de Energia (pode trocar um por Conjuração)."
        },
        {
          "name": "Golpe de Energia",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 14,
          "reach": "1,5 m",
          "dmg": "8d8+7",
          "dmgType": "Energia",
          "save": "FOR CD 20",
          "desc": "Acerto: 43 (8d8 + 7) Energia; TR FOR CD 20 ou empurrado 3 m."
        },
        {
          "name": "Rajada de Energia",
          "atkType": "Mágico à Distância",
          "atkBonus": 14,
          "range": "36 m",
          "dmg": "8d8+7",
          "dmgType": "Energia",
          "save": "FOR CD 20",
          "desc": "Acerto: 43 (8d8 + 7) Energia; TR FOR CD 20 ou Caído."
        },
        {
          "name": "Conjuração (Psiônica)",
          "desc": "Carisma, CD 22, sem componentes. À vontade: Dissipar Magia, Fabricar (ação), Telecinese. 3/dia cada: Animar Objetos, Muralha de Energia. 1/dia: Metamorfose Verdadeira."
        }
      ],
      "legendaryActions": [
        {
          "name": "Teleporte",
          "cost": 1,
          "desc": "Teleporta-se até 36 m."
        },
        {
          "name": "Reformar (2 Ações)",
          "cost": 2,
          "desc": "Reorganiza suas peças e recupera 36 (8d8) PV."
        },
        {
          "name": "Surto Psíquico (3 Ações)",
          "cost": 3,
          "desc": "Raio 6 m: TR SAB CD 20 ou 21 (6d6) Psíquico, sem reações e Desv. em ataques/testes 1 turno."
        }
      ],
      "lairActions": [
        {
          "name": "Animar Dispositivo",
          "desc": "Alvo a 3 m de aparelho a 36 m: TR DES CD 20 ou 14 (4d6) Concussão e Contido (FOR CD 20 solta)."
        },
        {
          "name": "Gás Psicodélico",
          "desc": "Raio 6 m a 36 m: TR CON CD 20 ou 11 (2d10) Veneno + 11 (2d10) Psíquico e Envenenado 1 turno."
        },
        {
          "name": "Cristal Estridente",
          "desc": "Raio 6 m de cristal a 36 m: TR CON CD 20 ou Cego e Surdo 1 turno."
        }
      ],
      "lore": "Entidade cósmica formada por objetos orbitantes emborrachados que abduz mortais para experimentos horrendos de fusão corporal."
    },
    {
      "id": "tob3_coral_queen",
      "source": "ToB3",
      "priority": 6,
      "name": "Rainha dos Corais",
      "en": "Coral Queen",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "21",
      "ac": 19,
      "hp": 263,
      "hpFormula": "31d8 + 124",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 20,
        "CON": 18,
        "INT": 16,
        "SAB": 14,
        "CAR": 24
      },
      "saves": {
        "DES": 12,
        "CON": 11,
        "SAB": 9
      },
      "skills": {
        "História": 10,
        "Natureza": 10,
        "Percepção": 9,
        "Sobrevivência": 9
      },
      "resistances": [
        "Frio",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 19",
      "languages": "Aquan, Comum, Élfico, Silvestre, Telepatia 36 m",
      "habitats": [
        "Subaquático",
        "Planar (Agrestia das Fadas)"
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
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Tridentes da Rainha (2 acertos no mesmo alvo: TR CON CD 20 ou Paralisado 1 min) ou três Rajadas de Água (pode trocar um por Conjuração)."
        },
        {
          "name": "Tridente da Rainha",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 12,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Veneno",
          "desc": "Acerto: 8 (1d6 + 5) ou 9 (1d8 + 5) Perfurante mais 18 (4d8) Veneno (mágico)."
        },
        {
          "name": "Rajada de Água",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 14,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "4d8+7",
          "dmgType": "Concussão",
          "save": "FOR CD 20",
          "desc": "Acerto: 25 (4d8 + 7) Concussão; TR FOR CD 20 ou empurrado 9 m e Caído."
        },
        {
          "name": "Explosão Escaldante (Recarga 5–6)",
          "save": "DES CD 20",
          "dmg": "20d6",
          "dmgType": "Fogo",
          "desc": "Raio 6 m a 36 m (ignora res. submersa): TR DES CD 20 ou 70 (20d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 22, sem materiais. À vontade: Movimentação Livre, Respirar na Água, Caminhar na Água. 3/dia cada: Controlar Água, Dissipar Magia. 1/dia cada: Despertar, Tempestade da Vingança."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Aquoso",
          "desc": "Teleporta-se até 9 m em nuvem de bolhas."
        }
      ],
      "legendaryActions": [
        {
          "name": "Rajada de Água",
          "cost": 1,
          "desc": "Faz um ataque de Rajada de Água."
        },
        {
          "name": "Conjurar Magia / Selar Guelras (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração; ou criatura aquática a 18 m faz TR CON CD 20 ou sufoca (sucesso: sem falar 1 turno)."
        }
      ],
      "lairActions": [
        {
          "name": "Água Revolta",
          "desc": "Esfera de areia de 9 m a 36 m fortemente obscurecida por 1 rodada."
        },
        {
          "name": "Coral Conjurado",
          "desc": "Muralha de 10 seções de 3×3 m (CA 10, 30 PV): TR DES CD 20 ou 18 (4d8) Perf. e empurrado 1,5 m."
        },
        {
          "name": "Convocar Auxílio",
          "desc": "Invoca 2d4 Polvos Gigantes, 2 Orcas ou 1 Peixe-Leão Atroz (ND combinado máx. 6) por 1 min."
        }
      ],
      "lore": "Sua Majestade Kirana, Senhora Feérica dos mares quentes e colecionadora obsessiva de raridades de naufrágios (ND 22 em seu Palácio da Anêmona)."
    },
    {
      "id": "tob3_rainforest_king",
      "source": "ToB3",
      "priority": 6,
      "name": "Rei da Selva",
      "en": "Rainforest King",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "21",
      "ac": 19,
      "hp": 266,
      "hpFormula": "28d8 + 140",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 18,
        "CON": 21,
        "INT": 15,
        "SAB": 23,
        "CAR": 19
      },
      "saves": {
        "DES": 11,
        "CON": 12,
        "SAB": 13
      },
      "skills": {
        "Natureza": 9,
        "Percepção": 13,
        "Sobrevivência": 13
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 23",
      "languages": "Comum, Élfico, Silvestre",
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
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Passo Arbóreo / Passo Florestal / Falar com Feras e Plantas",
          "desc": "Gasta 1,5 m para teleportar 150 m entre árvores Grandes+; ignora terreno/espinhos vegetais; fala com bestas e plantas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Flores da Perdição e faz três Lanças do Rei (pode trocar uma por Conjuração)."
        },
        {
          "name": "Lança do Rei",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 12,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "6d8 Veneno",
          "desc": "Acerto: 8 (1d6 + 5) ou 9 (1d8 + 5) Perfurante mais 27 (6d8) Veneno (retorna à mão imediatamente)."
        },
        {
          "name": "Flores da Perdição",
          "save": "DES CD 20",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "desc": "Alvo a 9 m: TR DES CD 20 ou 14 (4d6) Perfurante e Contido 1 min (14 [4d6] Veneno/turno)."
        },
        {
          "name": "Animar Árvores (1/Dia)",
          "desc": "Anima 2 árvores a 18 m (como Entes, INT/CAR 1, só Pancada) por 8 h."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 21, sem materiais. À vontade: Druidismo, Emaranhar. 3/dia cada: Dominar Besta, Ampliar Plantas. 1/dia: Muralha de Espinhos."
        }
      ],
      "reactions": [
        {
          "name": "Escudo de Folhas",
          "desc": "Reduz à metade o dano de um ataque contra si ou aliado visível."
        }
      ],
      "legendaryActions": [
        {
          "name": "Flores da Perdição / Passo Arbóreo",
          "cost": 1,
          "desc": "Usa Flores da Perdição, ou move 9 m sem oportunidades usando Passo Arbóreo."
        },
        {
          "name": "Conjurar Magia (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração."
        }
      ],
      "lairActions": [
        {
          "name": "Frutas Explosivas",
          "desc": "Até 3 alvos a 36 m (+11): 7 (2d6) Concussão + explosão 1,5 m (TR DES CD 20 ou 10 [3d6] Fogo)."
        },
        {
          "name": "Pólen Soporífero",
          "desc": "Raio 6 m a 36 m: TR CON CD 20 ou Inconsciente 10 min."
        },
        {
          "name": "Explosão Verdejante",
          "desc": "Raio 6 m a 36 m: TR DES CD 20 ou 18 (4d8) Veneno e Contido (FOR CD 20 solta)."
        }
      ],
      "lore": "Rei Kashama, Senhor Feérico protetor das selvas tropicais, azizas e brownies que arrasa assentamentos desmatadores (ND 22 em seu bosque de mognos)."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_primordial_matriarch",
      "source": "ToB3",
      "priority": 6,
      "name": "Matriarca Primordial",
      "en": "Primordial Matriarch",
      "size": "Imenso",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "21",
      "ac": 20,
      "hp": 313,
      "hpFormula": "19d20 + 114",
      "initBonus": 10,
      "speed": {
        "walk": 0,
        "fly": 36
      },
      "attrs": {
        "FOR": 18,
        "DES": 30,
        "CON": 23,
        "INT": 10,
        "SAB": 21,
        "CAR": 18
      },
      "saves": {
        "FOR": 11,
        "SAB": 12,
        "CAR": 11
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
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 15",
      "languages": "Primordial",
      "habitats": [
        "Montanha",
        "Planar (Planos Elementais)"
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
          "name": "Elementos Turbilhonantes / Aura Elemental / Monstro de Cerco",
          "desc": "Início do turno escolhe Ácido/Frio/Fogo/Elétrico/Trovão (ganha imunidade); raio 1,5 m e golpear a 3 m causam 10 (3d6) desse tipo e destrói arma não mágica; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Rajada Tempestuosa e faz dois Chicotes Elementais."
        },
        {
          "name": "Chicote Elemental",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "4,5 m",
          "dmg": "4d10+10",
          "dmgType": "Concussão",
          "extraDmg": "5d6 Fogo",
          "desc": "Acerto: 32 (4d10 + 10) Concussão + 17 (5d6) do elemento de Elementos Turbilhonantes (mágico)."
        },
        {
          "name": "Rajada Tempestuosa",
          "save": "DES CD 20",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "desc": "Cone 27 m: TR DES CD 20 ou 21 (6d6) do elemento atual + efeito: Ácido (+7 [2d6]/turno até ação); Frio (Contido 1 turno; sucesso -3 m); Fogo (+7 [2d6]/turno); Elétrico (Incapacitado 1 turno; sucesso sem reações); ou Trovão (Surdo 1 min; sucesso Surdo 1 turno)."
        },
        {
          "name": "Criar Elementais",
          "desc": "Cria até 3d6 Mephits, 2 Elementais (Ar/Terra/Fogo/Água/Gelo) ou 1 Elemental do Deslizamento (ND total controlado máx. 10) por 1 h."
        }
      ],
      "reactions": [
        {
          "name": "Adaptação Elemental",
          "desc": "Ao sofrer Ácido/Frio/Fogo/Elétrico/Trovão, muda Elementos Turbilhonantes para esse tipo ganhando imunidade inclusive ao golpe atual."
        }
      ],
      "legendaryActions": [
        {
          "name": "Trocar Elemento / Voar",
          "cost": 1,
          "desc": "Muda elemento ativo ou voa 18 m sem oportunidades."
        },
        {
          "name": "Criar Elementais (2 Ações)",
          "cost": 2,
          "desc": "Usa Criar Elementais."
        },
        {
          "name": "Retornar à Mãe (3 Ações)",
          "cost": 3,
          "desc": "Absorve 1 Elemental a 3 m ganhando 10×ND em PV temporários."
        }
      ],
      "lairActions": [
        {
          "name": "Consumir",
          "desc": "Dissolve solo a 9 m curando 21 (6d6) PV e criando raio 3 m de terreno difícil."
        },
        {
          "name": "Deslizamento",
          "desc": "Linha 18×3 m a 36 m: TR DES CD 20 ou 18 (4d8) Concussão e Caído."
        },
        {
          "name": "Tremor",
          "desc": "No solo em 18 m: TR DES CD 20 ou Caído e Incapacitado 1 turno."
        }
      ],
      "lore": "Tempestade viva devoradora de montanhas que dá à luz legiões de elementais quando o equilíbrio elemental de um plano é abalado."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_ankou_soul_herald",
      "source": "CC",
      "priority": 7,
      "name": "Ankou Arauto das Almas",
      "en": "Ankou Soul Herald",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "Celestial",
      "alignment": "Neutro",
      "cr": "21",
      "ac": 18,
      "hp": 407,
      "hpFormula": "22d20 + 176",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 27,
        "INT": 17,
        "SAB": 18,
        "CAR": 19
      },
      "saves": {
        "DES": 7,
        "CON": 15,
        "SAB": 11,
        "CAR": 11
      },
      "skills": {
        "Percepção": 18,
        "Persuasão": 11,
        "Furtividade": 7
      },
      "immunities": [
        "Frio",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 28",
      "languages": "Todos",
      "habitats": [
        "Planar (Submundo)",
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
          "name": "Aura Ruína da Necromancia / Apoteose da Morte",
          "desc": "Impede magias de Necromancia em 36 m; Mortos-Vivos iniciando em 9 m fazem TR CON CD 22 ou 21 (6d6) Radiante (metade em sucesso); conta como Dragão e Celestial."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Horripilante e faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "4,5 m",
          "dmg": "2d10+7",
          "dmgType": "Perfurante",
          "extraDmg": "2d10 Frio",
          "desc": "Acerto: 18 (2d10 + 7) Perfurante mais 11 (2d10) Frio."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d6 + 7) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "6 m",
          "dmg": "2d8+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d8 + 7) Concussão."
        },
        {
          "name": "Presença Horripilante",
          "save": "SAB CD 19",
          "desc": "Alvos em 36 m: TR SAB CD 19 ou desl. 0 por 1 min (falha por 5+: Paralisado 1 min; imune 24h após passar)."
        },
        {
          "name": "Sopro do Ceifador (Recarga 5–6)",
          "save": "DES CD 22",
          "dmg": "12d10",
          "dmgType": "Frio",
          "desc": "Linha 36×3 m: TR DES CD 22 ou 66 (12d10) Frio (metade em sucesso; Mortos-Vivos falham automático e sofrem Radiante)."
        },
        {
          "name": "Mudar Forma / Guia de Almas",
          "desc": "Polimorfa em Besta/Humanoide/Morto-Vivo ND ≤21; transporta até 8 criaturas (mesmo mortas/incorpóreas) entre planos."
        }
      ],
      "bonusActions": [
        {
          "name": "Manto de Sombras Fantasmagóricas",
          "desc": "Na meia-luz/escuridão fica Invisível, incorpóreo, resistente a elementais/não mágicos e imune a Agarrado/Paralisado/Petrificado/Caído/Contido."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Ataque de Cauda",
          "cost": 1,
          "desc": "Localiza vivos em 36 m ou mortos/Mortos-Vivos em 1,5 km; ou faz 1 Cauda."
        },
        {
          "name": "Envolver em Sombra (2 Ações)",
          "cost": 2,
          "desc": "Move metade do desl. atravessando inimigos (TR DES CD 22 ou 21 [6d6] Necrótico)."
        }
      ],
      "lairActions": [
        {
          "name": "Esqueletos de Sombra",
          "desc": "Anima 2d4 Esqueletos imunes à sua Aura."
        },
        {
          "name": "Arrancar Espírito",
          "desc": "Alvo a 36 m faz TR CAR CD 15 ou espírito é expulso a até 18 m (corpo Inconsciente; espírito voa 12 m até tocar o corpo)."
        },
        {
          "name": "Mãos Esqueléticas",
          "desc": "Raio 6 m a 36 m: TR FOR CD 15 ou 5 (1d10) Necrótico e Contido (ação FOR CD 15 solta)."
        }
      ],
      "lore": "O comandante supremo dos dragões esqueléticos ceifadores de almas a serviço dos deuses da morte, temido por necromantes e dragões vivos."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_mountain_giant",
      "source": "CC",
      "priority": 7,
      "name": "Gigante da Montanha",
      "en": "Mountain Giant",
      "size": "Imenso",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "21",
      "ac": 20,
      "hp": 313,
      "hpFormula": "19d20 + 114",
      "initBonus": 0,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 26,
        "DES": 10,
        "CON": 22,
        "INT": 14,
        "SAB": 20,
        "CAR": 10
      },
      "saves": {
        "CON": 13,
        "INT": 9,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 15,
        "Percepção": 12
      },
      "immunities": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Atordoado"
      ],
      "senses": "Sentido Sísmico 36 m; Percepção passiva 22",
      "languages": "Comum, Gigante, Terran",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Qualquer",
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
          "name": "Mestre da Montanha / Monstro de Cerco",
          "desc": "Molda pedra natural/trabalhada como Mover Terra sem limite; dano triplo a objetos e estruturas."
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
          "reach": "6 m",
          "dmg": "2d12+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 21 (2d12 + 8) Concussão."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 15,
          "range": "30/120 m",
          "dmg": "5d12+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 40 (5d12 + 8) Concussão."
        },
        {
          "name": "Chuva de Pedregulhos (Recarga 5–6)",
          "save": "DES CD 22",
          "dmg": "9d12",
          "dmgType": "Concussão",
          "desc": "Cone 18 m: TR DES CD 22 ou 58 (9d12) Concussão, Caído e Contido (ação Atletismo/Acrobacia CD 20 solta; metade sem prender)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Solo Agarrador",
          "cost": 1,
          "desc": "Até 3 alvos a 18 m: TR DES CD 21 ou Contido 1 turno."
        },
        {
          "name": "Rugido (2 Ações)",
          "cost": 2,
          "desc": "Raio 6 m: TR CON CD 21 ou 21 (6d6) Trovão e Caído (metade sem cair)."
        },
        {
          "name": "Gerar Elemental (3 Ações)",
          "cost": 3,
          "desc": "Cria 1 Elemental da Terra sob seu controle (máx. 5 ativos)."
        }
      ],
      "lairActions": [
        {
          "name": "Nuvem de Poeira e Cascalho",
          "desc": "Raio 6 m a 18 m vira terreno difícil: TR CON CD 18 ou Cego 1 turno."
        },
        {
          "name": "Atração da Montanha",
          "desc": "Voadores em 36 m caem ao solo sofrendo 3 (1d6) Energia por 3 m de queda e desl. 0 por 1 turno."
        }
      ],
      "lore": "Filho primordial de Aurgelmir grande como uma colina que molda montanhas inteiras, detesta mineradores anões e gera elementais da terra do próprio corpo."
    },
    {
      "id": "cc_gugalanna",
      "source": "CC",
      "priority": 7,
      "name": "Gugalanna",
      "en": "Gugalanna",
      "size": "Imenso",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "21",
      "ac": 18,
      "hp": 264,
      "hpFormula": "23d12 + 115",
      "initBonus": 3,
      "speed": {
        "walk": 18,
        "fly": 24
      },
      "attrs": {
        "FOR": 24,
        "DES": 16,
        "CON": 20,
        "INT": 10,
        "SAB": 20,
        "CAR": 18
      },
      "saves": {
        "DES": 10,
        "CON": 12,
        "SAB": 12
      },
      "skills": {
        "Atletismo": 14,
        "Intuição": 12,
        "Intimidação": 11
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Fogo",
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 15",
      "languages": "Entende todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Investida Atropeladora",
          "desc": "Investida 6 m+ com Chifres derruba (TR FOR CD 22) e libera Coice como Ação Bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifres e um Coice."
        },
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "1,5 m",
          "dmg": "5d10+7",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Fogo",
          "desc": "Acerto: 34 (5d10 + 7) Perfurante + 14 (4d6) Fogo (Investida 6 m+: TR FOR CD 22 ou Caído, Coice bônus)."
        },
        {
          "name": "Coice",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "1,5 m",
          "dmg": "2d10+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (2d10 + 7) Concussão."
        }
      ],
      "legendaryActions": [
        {
          "name": "Coice",
          "cost": 1,
          "desc": "Faz um ataque de Coice."
        },
        {
          "name": "Pisoteio Empinado (2 Ações)",
          "cost": 2,
          "desc": "Raio 3 m: TR FOR CD 22 ou 18 (2d10 + 7) Concussão e empurrado 6 m (metade sem empurrar), depois voa 12 m."
        },
        {
          "name": "Disco Solar Ardente (2 Ações; Recarga 5–6)",
          "cost": 2,
          "desc": "Raio 9 m: TR DES CD 18 ou 21 (6d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "O Grande Touro Negro dos Céus de asas brancas e disco solar flamejante entre os chifres que derruba templos de magia de sangue."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_avatar_of_shoth",
      "source": "CC",
      "priority": 7,
      "name": "Avatar de Shoth",
      "en": "Avatar of Shoth",
      "size": "Imenso",
      "type": "Aberração",
      "tag": "Shoth",
      "alignment": "Leal e Neutro",
      "cr": "21",
      "ac": 18,
      "hp": 341,
      "hpFormula": "22d20 + 110",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 9,
        "CON": 20,
        "INT": 18,
        "SAB": 20,
        "CAR": 22
      },
      "saves": {
        "CON": 12,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Intuição": 12,
        "Percepção": 12,
        "Persuasão": 13
      },
      "immunities": [
        "Ácido",
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m, Visão Verdadeira 18 m; Percepção passiva 22",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Plano Astral)",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer (incl. equipamento)."
        },
        {
          "name": "Aura Calmante",
          "desc": "Inimigos iniciando turno em 9 m fazem TR SAB CD 20 ou Desv. em ataques até fim do próx. turno (INT ≤3 falha auto)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Tentáculo Viscoso."
        },
        {
          "name": "Tentáculo Viscoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "4d12+5",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Ácido",
          "desc": "Acerto: 31 (4d12 + 5) Concussão mais 14 (4d6) Ácido."
        },
        {
          "name": "Fusão Lendária",
          "desc": "Qualquer shoth com menos da metade dos PV a 3 m pode fundir-se nele, somando os PV restantes sem limite."
        },
        {
          "name": "Onda Ácida (Recarga 5–6)",
          "save": "DES CD 20",
          "dmg": "15d8",
          "dmgType": "Ácido",
          "desc": "Raio 6 m: TR DES CD 20 ou 67 (15d8) Ácido e Caído (metade sem cair)."
        },
        {
          "name": "Consultar o Zom (1/Dia)",
          "save": "CON/CAR CD 20",
          "desc": "Raio 36 m: quem o vir faz TR CON CD 20 ou Cego 1 turno; escolhidos que falem idioma fazem TR CAR CD 20 ou Atordoados 1 turno."
        },
        {
          "name": "Conjuração (Psiônica)",
          "desc": "Carisma, CD 21, +13 ataque, sem componentes. À vontade: Espirro Ácido (4d6), Luz, Estabilizar, Ataque Certeiro. 3/dia cada: Bênção, Nublar, Comando, Escuridão, Cativar, Escudo Arcano. 2/dia cada: Contramágica, Dissipar Magia. 1/dia cada: Tentáculos Negros, Confusão."
        }
      ],
      "bonusActions": [
        {
          "name": "Absorvente",
          "desc": "Recria qualquer ação ou magia (mesmo com recarga/limite) de uma criatura que feriu no último minuto usando suas estatísticas."
        }
      ],
      "legendaryActions": [
        {
          "name": "Magia à Vontade / Tentáculo Viscoso",
          "cost": 1,
          "desc": "Conjura uma magia à vontade ou faz 1 ataque de Tentáculo Viscoso."
        },
        {
          "name": "Onda Ácida (2 Ações)",
          "cost": 2,
          "desc": "Usa Onda Ácida, se disponível."
        }
      ],
      "lairActions": [
        {
          "name": "Derreter-se no Limo",
          "desc": "Fica Invisível até fim do próx. turno e teleporta-se até 30 m."
        },
        {
          "name": "Pseudópodes do Piso",
          "desc": "Não-shoths iniciando turno em 18 m fazem TR FOR CD 15 ou Agarrados e Contidos (ação FOR CD 15 solta)."
        },
        {
          "name": "Chamado das Estrelas",
          "desc": "Criatura a 0 PV em 36 m recupera 1 PV, fica Enfeitiçada e Incapacitada e move-se até ele por 1 turno."
        }
      ],
      "lore": "Manifestação colossal de Shoth a bordo da nave interplanar Palácio Gotejante, conectada a dois droths e portando um zom central de leis cósmicas."
    },
    {
      "id": "cc_monkey_king",
      "source": "CC",
      "priority": 7,
      "name": "Rei Macaco",
      "en": "Monkey King",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro",
      "cr": "21",
      "ac": 21,
      "hp": 262,
      "hpFormula": "25d8 + 150",
      "initBonus": 7,
      "speed": {
        "walk": 18,
        "fly": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 24,
        "CON": 22,
        "INT": 16,
        "SAB": 21,
        "CAR": 17
      },
      "saves": {
        "DES": 14,
        "CON": 13,
        "SAB": 12
      },
      "skills": {
        "Acrobacia": 14,
        "Enganação": 10,
        "Intuição": 12,
        "Percepção": 12,
        "Furtividade": 14
      },
      "immunities": [
        "Necrótico",
        "Veneno",
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Celestial, Comum, Símio",
      "habitats": [
        "Floresta",
        "Montanha",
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
          "name": "Afinidade Símia",
          "desc": "Comunica-se com primatas e controla os de INT ≤8 em 36 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Cajados Dourados, ou dois Cajados Dourados e uma Cauda."
        },
        {
          "name": "Cajado Dourado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "2d10+7",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Radiante",
          "desc": "Acerto: 18 (2d10 + 7) Concussão mais 7 (2d6) Radiante."
        },
        {
          "name": "Raio Iluminado",
          "atkType": "Mágico à Distância",
          "atkBonus": 12,
          "range": "30 m",
          "dmg": "4d8",
          "dmgType": "Radiante",
          "save": "CAR CD 18",
          "desc": "Acerto: 18 (4d8) Radiante; TR CAR CD 18 ou Atordoado 1 turno."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "2d8+7",
          "dmgType": "Concussão",
          "save": "DES CD 22",
          "desc": "Acerto: 16 (2d8 + 7) Concussão; TR DES CD 22 ou Caído."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Ébria",
          "desc": "Ao ser atingido por arma, ganha resistência a Concussão, Perfurante e Cortante até fim do turno."
        }
      ],
      "legendaryActions": [
        {
          "name": "Grande Salto / Cajado Rápido",
          "cost": 1,
          "desc": "Move seu desl. sem oportunidades; ou faz 1 Cajado Dourado."
        },
        {
          "name": "Explosão Dourada (3 Ações)",
          "cost": 3,
          "desc": "Escolhidos em 3 m: TR CAR CD 18 ou 36 (8d8) Radiante (metade em sucesso)."
        }
      ],
      "lore": "Símio imortal transformado pelos Pêssegos da Imortalidade, protetor de todos os primatas e mestre marcial de paz e travessura."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_21_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
