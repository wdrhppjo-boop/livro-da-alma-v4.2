/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 22
   Arquivo: data/monstros/nd-22.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_22_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_elemental_cataclysm",
      "source": "MM2024",
      "priority": 1,
      "name": "Cataclismo Elemental",
      "en": "Elemental Cataclysm",
      "size": "Colossal",
      "type": "Elemental",
      "tag": "Titã",
      "alignment": "Caótico e Neutro",
      "cr": "22",
      "ac": 20,
      "hp": 370,
      "hpFormula": "20d20 + 160",
      "initBonus": 18,
      "speed": {
        "walk": 18,
        "burrow": 18,
        "fly": 24,
        "hover": true,
        "swim": 24
      },
      "attrs": {
        "FOR": 26,
        "DES": 19,
        "CON": 27,
        "INT": 9,
        "SAB": 14,
        "CAR": 9
      },
      "saves": {
        "DES": 11,
        "CON": 15,
        "SAB": 9,
        "CAR": 6
      },
      "immunities": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Veneno",
        "Trovejante"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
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
      "senses": "Visão Verdadeira 45 m; Percepção passiva 12",
      "languages": "Primordial",
      "habitats": [
        "Planos (Caos Elemental)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Deslizar na Terra",
          "desc": "Pode escavar terra e pedra não mágicas e não trabalhadas sem perturbar o material."
        },
        {
          "name": "Resistência Lendária (4/Dia)",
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
          "desc": "Faz dois ataques de Rajada Elemental."
        },
        {
          "name": "Rajada Elemental",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 15,
          "reach": "9 m",
          "range": "45 m",
          "dmg": "5d6+8",
          "dmgType": "Elemental",
          "desc": "Ataque Corpo a Corpo ou à Distância: +15, alcance 9 m ou distância 45 m. Acerto: 25 (5d6 + 8) de Ácido, Frio, Fogo, Elétrico ou Trovejante."
        },
        {
          "name": "Evento Cataclísmico (Recarga 4–6)",
          "save": "CD 23",
          "desc": "Role 1d4: 1-Chamas Aderentes (TR DES CD 23, esfera 18 m a 45 m: 45 [13d6] Fogo e alvo pega fogo); 2-Ondas Congelantes (TR FOR CD 23, cone 27 m: 22 [5d8] Concussão + 22 [5d8] Frio, Caído, deslocamento 0 até fim do próximo turno); 3-Tempestade Furiosa (esfera 18 m a 45 m por 1 min: Cego, Surdo, sem magias verbais; TR DES CD 23 ou 18 [4d8] Elétrico + 18 [4d8] Trovejante); 4-Terra Devoradora (TR FOR CD 23, cubo 27 m a 45 m: 18 [4d8] Concussão + 18 [4d8] Ácido, Caído e soterrado [Contido, Cobertura Total, sufocando; Atletismo CD 18 para sair])."
        },
        {
          "name": "Controlar o Clima",
          "desc": "Lança Controlar o Clima sem componentes usando Constituição."
        }
      ],
      "legendaryUses": 3,
      "legendaryActions": [
        {
          "name": "Erupção",
          "desc": "Faz um ataque de Rajada Elemental."
        },
        {
          "name": "Movimento Retumbante",
          "save": "CON CD 23",
          "desc": "Move-se até seu deslocamento (terra, voo ou natação) sem provocar ataques de oportunidade; cada criatura a até 1,5 m faz TR CON CD 23 ou fica Caída (1/rodada)."
        }
      ],
      "lore": "Titãs do Caos Elemental que arrasam cidades e obras de metal, remodelando a geografia em seu rastro."
    },
    {
      "id": "mm24_ancient_bronze_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Bronze Ancião",
      "en": "Ancient Bronze Dragon",
      "size": "Colossal",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "22",
      "crLair": "23",
      "ac": 22,
      "hp": 444,
      "hpFormula": "24d20 + 192",
      "initBonus": 14,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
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
        "Intuição": 10,
        "Percepção": 17,
        "Furtividade": 7
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 27",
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
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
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
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d8+9",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Elétrico",
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 18 (2d8 + 9) Cortante mais 9 (2d8) Elétrico."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 23",
          "dmg": "15d10",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 23, linha de 36 m por 3 m. Falha: 82 (15d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Sopro Repulsor",
          "save": "FOR CD 23",
          "desc": "TR FOR CD 23, cone de 9 m. Falha: empurrado até 18 m para longe e derrubado Caído."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 22, +14 ataque mágico), sem componentes materiais. À vontade: Detectar Magia, Raio Guiador (2º círculo), Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração), Falar com Animais, Taumaturgia. 1/dia cada: Detectar Pensamentos, Controlar Água, Vidência, Respirar na Água."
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
          "save": "CON CD 22",
          "dmg": "3d8",
          "dmgType": "Trovejante",
          "desc": "TR CON CD 22, esfera de 6 m de raio centrada em ponto visível a até 36 m. Falha: 13 (3d8) Trovejante e Surdo até o fim do próximo turno dele."
        }
      ],
      "lair": "Correntes Flutuantes (a 1,5 km, criaturas sem natação ignoram custo extra ao nadar); Sol e Tempestades (no covil, lança Controlar o Clima a 1,5 km mesmo em ambiente fechado).",
      "lore": "Protetores milenares de continentes e mundos inteiros contra calamidades planares e dragões cromáticos."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_ancient_green_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Verde Ancião",
      "en": "Ancient Green Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Leal e Mau",
      "cr": "22",
      "ac": 21,
      "hp": 402,
      "hpFormula": "23d20 + 161",
      "initBonus": 15,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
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
        "Persuasão": 13,
        "Furtividade": 8
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 27",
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
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Espinho Mental (5º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "4,5 m",
          "dmg": "2d8+8",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +15, alcance 4,5 m. Acerto: 17 (2d8 + 8) Cortante mais 10 (3d6) Veneno."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6)",
          "save": "CON CD 22",
          "dmg": "22d6",
          "dmgType": "Veneno",
          "desc": "TR CON CD 22, cone de 27 m. Falha: 77 (22d6) Veneno (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 21), sem componentes materiais. À vontade: Detectar Magia, Espinho Mental (5º círculo). 1/dia cada: Missão, Modificar Memória."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Invasão Mental",
            "desc": "Usa Conjuração para lançar Espinho Mental (5º círculo)."
          },
          {
            "name": "Miasma Nocivo",
            "save": "CON CD 21",
            "dmg": "5d6",
            "dmgType": "Veneno",
            "desc": "TR CON CD 21, esfera de 9 m de raio a até 27 m. Falha: 17 (5d6) Veneno e -2 na CA até o fim do próximo turno dele (1/rodada)."
          },
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          }
        ]
      },
      "lair": {
        "desc": "Florestas ancestrais entrelaçadas (ND 23 / 50.000 XP no covil).",
        "regionEffects": [
          "Feras Espiãs: Feras Miúdas a até 1,5 km entendem Dracônico e comunicam-se telepaticamente com o dragão.",
          "Matagal Venenoso: plantas comuns a até 1,5 km envenenam o ar; terminar Descanso Longo exige TR CON CD 15 ou fica Envenenado por 1 hora."
        ]
      },
      "lore": "Mentes lendárias da intriga que semeiam desconfiança entre nações inteiras a partir de santuários ocultos."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_geryon",
      "source": "MPMM",
      "priority": 2,
      "name": "Geryon",
      "en": "Geryon",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "22",
      "ac": 19,
      "hp": 300,
      "hpFormula": "24d12 + 144",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 29,
        "DES": 17,
        "CON": 22,
        "INT": 19,
        "SAB": 16,
        "CAR": 23
      },
      "saves": {
        "DES": 10,
        "CON": 13,
        "SAB": 10,
        "CAR": 13
      },
      "skills": {
        "Enganação": 13,
        "Intimidação": 13,
        "Percepção": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 20",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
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
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 20 PV no início do turno (bloqueado se sofrer Radiante; só morre iniciando turno a 0 PV sem regenerar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garra e um de Ferrão."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "4d6+9",
          "dmgType": "Frio",
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 23 (4d6 + 9) Frio; se Grande ou menor, fica Agarrado (CD 24) e Contido (máx. 1; se já agarrado, +27 [6d8] Frio extra)."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "6 m",
          "dmg": "2d4+9",
          "dmgType": "Energia",
          "save": "CON CD 21",
          "desc": "Ataque Corpo a Corpo: +16, alcance 6 m. Acerto: 14 (2d4 + 9) Energia; TR CON CD 21 ou 13 (2d12) Veneno, Envenenado até descanso curto/longo e PV máx. reduzidos igual ao veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 21, sem componentes materiais. À vontade: Alterar-se (Médio), Detectar Magia, Invisibilidade (pessoal), Localizar Objeto, Muralha de Gelo, Sugestão, Tempestade Glacial. 1/dia: Banimento."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 36 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Olhar Infernal",
          "cost": 1,
          "desc": "Criatura visível a até 18 m faz TR SAB CD 23 ou fica Amedrontada até o fim de seu próximo turno."
        },
        {
          "name": "Teleporte",
          "cost": 1,
          "desc": "Usa Teleporte."
        },
        {
          "name": "Ferroada Veloz (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Ferrão."
        }
      ],
      "lairActions": [
        "Amarras Odiosas (Iniciativa 20): criatura visível a até 18 m faz TR SAB CD 21 ou fica Contida por 1 min (encerra causando dano a 1+ aliados).",
        "Banir: conjura Banimento.",
        "Explosão de Frio: cubo de 3 m no chão a até 36 m: TR CON CD 21 ou 28 (8d6) Frio."
      ],
      "lore": "Arquidiabo marcial e caçador feroz que disputa o domínio gelado de Estígia contra Levistus (ND 23 no covil)."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_zaratan",
      "source": "MPMM",
      "priority": 2,
      "name": "Zaratan",
      "en": "Zaratan",
      "size": "Imenso",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "22",
      "ac": 21,
      "hp": 307,
      "hpFormula": "15d20 + 150",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 30,
        "DES": 10,
        "CON": 30,
        "INT": 2,
        "SAB": 21,
        "CAR": 18
      },
      "saves": {
        "SAB": 12,
        "CAR": 11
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
        "Atordoado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Montanha",
        "Subterrâneo",
        "Planar (Plano Elemental da Terra)"
      ],
      "treasure": "Nenhum",
      "traits": [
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
          "desc": "Faz um ataque de Mordida e um de Pisada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "6 m",
          "dmg": "4d8+10",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +17, alcance 6 m. Acerto: 28 (4d8 + 10) Energia."
        },
        {
          "name": "Pisada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "6 m",
          "dmg": "3d10+10",
          "dmgType": "Trovão",
          "desc": "Ataque Corpo a Corpo: +17, alcance 6 m. Acerto: 26 (3d10 + 10) Trovão."
        },
        {
          "name": "Cuspir Rocha",
          "atkType": "À Distância",
          "atkBonus": 17,
          "range": "36/72 m",
          "dmg": "6d8+10",
          "dmgType": "Energia",
          "desc": "Ataque à Distância: +17, alcance 36/72 m. Acerto: 31 (6d8 + 10) Energia."
        },
        {
          "name": "Expelir Detritos (Recarga 5–6)",
          "save": "DES CD 25",
          "dmg": "6d10",
          "dmgType": "Concussão",
          "desc": "Cubo de 30 m: TR DES CD 25 ou 33 (6d10) Concussão (metade em sucesso; Caído se falhar por 5+)."
        }
      ],
      "bonusActions": [
        {
          "name": "Movimento Sísmico",
          "desc": "Após mover 3 m+ no chão, onda sísmica em raio de 36 m (terreno difícil 1 min, concentrações fazem TR CON CD 25, 100 Trovão em estruturas; desmoronamentos forçam TR DES CD 25 ou 5d6 Concussão, Caído e Contido)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Pisada",
          "cost": 1,
          "desc": "Faz um ataque de Pisada."
        },
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move-se até seu deslocamento."
        },
        {
          "name": "Cuspir (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Cuspir Rocha."
        },
        {
          "name": "Retrair / Revitalizar / Emergir (2 Ações)",
          "cost": 2,
          "desc": "Retrai na casca (Resistência a todo dano, Contido); depois pode Revitalizar (+52 [5d20] PV) e deve Emergir fazendo um Cuspir Rocha."
        }
      ],
      "lore": "Réptil elemental ancião colossal de rocha viva cujos passos derrubam fortalezas com terremotos e cuja casca é quase impenetrável."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_ancient_sea_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão dos Mares Ancião",
      "en": "Ancient Sea Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "22",
      "ac": 22,
      "hp": 481,
      "hpFormula": "26d20 + 208",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "swim": 24,
        "fly": 24
      },
      "attrs": {
        "FOR": 29,
        "DES": 10,
        "CON": 27,
        "INT": 19,
        "SAB": 17,
        "CAR": 21
      },
      "saves": {
        "DES": 7,
        "CON": 15,
        "SAB": 10,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 17
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 27",
      "languages": "Comum, Dracônico, Infernal, Primordial",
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
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d10+9",
          "dmgType": "Perfurante",
          "extraDmg": "2d10 Frio",
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 20 (2d10 + 9) Perfurante mais 11 (2d10) Frio."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d6+9",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 16 (2d6 + 9) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "6 m",
          "dmg": "2d8+9",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +16, alcance 6 m. Acerto: 18 (2d8 + 9) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 20",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 20 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Sopro de Maré (Recarga 5–6)",
          "save": "DES CD 23",
          "dmg": "8d10",
          "dmgType": "Concussão",
          "extraDmg": "8d10 Frio",
          "desc": "Cone de 27 m: TR DES CD 23 ou 44 (8d10) Concussão + 44 (8d10) Frio, empurrado 9 m e Caído (metade sem empurrar/cair em sucesso)."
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
          "desc": "Raio 4,5 m: TR DES CD 24 ou 16 (2d6 + 9) Concussão e Caído; voa ou nada até metade do deslocamento."
        }
      ],
      "lairActions": [
        "Vórtices (Iniciativa 20): quatro vórtices (1,5 m × 9 m) no covil — TR DES CD 15 ou Contido (ação FOR CD 15 liberta).",
        "Muralha de Corais: 9 m × 9 m × 30 cm a até 36 m — tocar causa 18 (4d8) Veneno (TR CON CD 15 metade; cada 3 m tem CA 5, 30 PV).",
        "Dobra Temporal: até quatro criaturas visíveis a até 36 m fazem TR SAB CD 15 ou sofrem Lentidão até próxima iniciativa 20."
      ],
      "lore": "Dragão oceânico colossal de cabeça de tubarão e corpo de enguia que destrói frotas e organiza naufrágios em memoriais submarinos."
    },
    {
      "id": "tob_ancient_wind_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão dos Ventos Ancião",
      "en": "Ancient Wind Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "22",
      "ac": 20,
      "hp": 425,
      "hpFormula": "23d20 + 184",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 36
      },
      "attrs": {
        "FOR": 28,
        "DES": 19,
        "CON": 26,
        "INT": 18,
        "SAB": 17,
        "CAR": 20
      },
      "saves": {
        "DES": 11,
        "CON": 15,
        "SAB": 10,
        "CAR": 12
      },
      "skills": {
        "Acrobacia": 11,
        "Arcanismo": 11,
        "Furtividade": 11,
        "Intimidação": 12,
        "Percepção": 17
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
        "Ataques com arma à distância (exceto cerco)"
      ],
      "conditionImmunities": [
        "Contido",
        "Enfeitiçado",
        "Exausto",
        "Paralisado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 27",
      "languages": "Anão, Comum, Dracônico, Élfico, Primordial",
      "habitats": [
        "Montanha",
        "Planar (Plano Elemental do Ar)"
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
          "desc": "Imune a ataques com armas de combate à distância (exceto armas de cerco)."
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
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d12+9",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 22 (2d12 + 9) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d8+9",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 18 (2d8 + 9) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "6 m",
          "dmg": "2d10+9",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +16, alcance 6 m. Acerto: 20 (2d10 + 9) Concussão."
        },
        {
          "name": "Sopro de Vendaval (Recarga 5–6)",
          "save": "FOR CD 23",
          "dmg": "10d10",
          "dmgType": "Concussão",
          "desc": "Cone de 27 m (apaga todas as chamas): TR FOR CD 23 ou 55 (10d10) Concussão, empurrado 15 m e Caído (sucesso sofre metade e fica Caído sem empurrar)."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 20",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 20 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 20, sem componentes materiais. À vontade: Queda Suave. 5/dia cada: Relâmpago, Tempestade Glacial."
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
          "desc": "Raio 3 m: TR DES CD 24 ou 20 (2d10 + 9) Concussão e Caído; voa até metade do deslocamento."
        }
      ],
      "lairActions": [
        "Tempestade de Poeira (Iniciativa 20): esfera de 6 m a até 36 m — TR CON CD 15 no início do turno ou Cego por 1 min (repete TR ao fim do turno).",
        "Estilhaços de Rocha e Gelo: cone de 4,5 m — TR DES CD 15 ou 18 (4d8) Concussão (metade em sucesso).",
        "Torrente de Vento: raio de 18 m no chão ou teto — TR FOR CD 15 ou Caído e Atordoado até o próximo turno."
      ],
      "lore": "Tirano arrogante dos céus cercado por vendavais impenetráveis que o tornam imune a projéteis comuns."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_jotun_giant",
      "source": "ToB",
      "priority": 4,
      "name": "Gigante Jotun",
      "en": "Jotun Giant",
      "size": "Imenso",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "22",
      "ac": 20,
      "hp": 407,
      "hpFormula": "22d20 + 176",
      "initBonus": -1,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 30,
        "DES": 8,
        "CON": 26,
        "INT": 18,
        "SAB": 20,
        "CAR": 14
      },
      "saves": {
        "CON": 14,
        "SAB": 11,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 10,
        "Furtividade": 5,
        "História": 10,
        "Natureza": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Comum, Gigante",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Imortalidade",
          "desc": "Não envelhece e é imune a redução de atributos ou PV máximos."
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
          "name": "Grande Demais para Perceber",
          "desc": "Vantagem em Furtividade quando imóvel."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava Grande e usa Presença Aterradora, ou arremessa um Pedregulho."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "9 m",
          "dmg": "10d8+10",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +16, alcance 9 m. Acerto: 55 (10d8 + 10) Concussão."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 12,
          "range": "27/72 m",
          "dmg": "6d12+10",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +12, alcance 27/72 m. Acerto: 49 (6d12 + 10) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 19",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 19 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 19, sem componentes materiais. À vontade: Falar com Animais, Metamorfose, Terremoto. 3/dia: Lufada de Vento, Rogar Maldição. 1/dia: Presságio."
        }
      ],
      "reactions": [
        {
          "name": "Apanhar Rocha",
          "desc": "TR DES CD 10 para agarrar rocha ou projétil similar sem sofrer dano."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar",
          "cost": 1,
          "desc": "Faz um teste de Percepção."
        },
        {
          "name": "Retorno Planar (2/Dia)",
          "cost": 1,
          "desc": "Retorna imediatamente ao plano de onde foi banido."
        },
        {
          "name": "Golpe Amplo",
          "cost": 1,
          "desc": "Semicírculo de 9 m: TR DES CD 19 ou 46 (8d8 + 10) Concussão (0 dano em sucesso)."
        }
      ],
      "lore": "Lorde colossal dos gigantes e inimigo imortal dos deuses que conspira para desencadear o Ragnarok."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_camazotz",
      "source": "ToB",
      "priority": 4,
      "name": "Camazotz, Lorde Demônio dos Morcegos e do Fogo",
      "en": "Camazotz, Demon Lord of Bats and Fire",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "22",
      "ac": 19,
      "hp": 537,
      "hpFormula": "43d10 + 301",
      "initBonus": 6,
      "speed": {
        "walk": 9,
        "climb": 9,
        "fly": 24
      },
      "attrs": {
        "FOR": 30,
        "DES": 22,
        "CON": 25,
        "INT": 12,
        "SAB": 22,
        "CAR": 25
      },
      "saves": {
        "DES": 13,
        "CON": 14,
        "SAB": 13,
        "CAR": 14
      },
      "skills": {
        "Acrobacia": 13,
        "Atletismo": 17,
        "Enganação": 14,
        "Intimidação": 14,
        "Intuição": 13,
        "Percepção": 13
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Ácido",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Trovão",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Enfeitiçado",
        "Envenenado",
        "Paralisado",
        "Petrificado",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 36 m, Visão no Escuro 12 m; Percepção passiva 23",
      "languages": "Abissal, Anão, Comum, Darakhul, Derro, Dialeto do Vazio, Dracônico, Nuriano, Primordial, Telepatia 90 m",
      "habitats": [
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
          "name": "Ecolocalização / Audição Aguçada",
          "desc": "Vantagem em Percepção auditiva; perde Percepção às Cegas se Surdo."
        },
        {
          "name": "Dom do Vampirismo",
          "desc": "Vítimas mortas por perda de FOR erguem-se como Vampiros sob seu controle em 1d4 dias (máx. 10)."
        },
        {
          "name": "Manto de Calor",
          "desc": "Acertá-lo corpo a corpo causa 7 (2d6) Fogo ao atacante."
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
          "atkBonus": 17,
          "reach": "1,5 m",
          "dmg": "8d6+10",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Fogo",
          "save": "CON CD 22",
          "desc": "Ataque Corpo a Corpo: +17, alcance 1,5 m. Acerto: 38 (8d6 + 10) Perfurante mais 7 (2d6) Fogo; TR CON CD 22 ou perde 1d4 FOR (morrendo em 0 FOR pode erguer-se como Vampiro)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "3 m",
          "dmg": "6d6+10",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Fogo",
          "save": "CON CD 22",
          "desc": "Ataque Corpo a Corpo: +17, alcance 3 m. Acerto: 31 (6d6 + 10) Cortante mais 7 (2d6) Fogo; TR CON CD 22 ou perde 1d4 FOR."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 22",
          "dmg": "10d10",
          "dmgType": "Fogo/Necrótico",
          "desc": "Cone de 9 m: TR DES CD 22 ou 55 (10d10) metade Fogo / metade Necrótico (metade em sucesso)."
        },
        {
          "name": "Invocar Morcegos / Demônio (1/Dia cada)",
          "desc": "Invoca 4d6 Morcegos Gigantes ou 2d6 Enxames de Morcegos; ou 2d4 Barlguras alados (voo 12 m) por 1 hora."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre humanoide alado e morcego gigante coberto de cinzas fumegantes."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 22 (+14 ataque), sem componentes materiais. À vontade: Detectar o Bem e o Mal, Dissipar o Bem e o Mal, Escuridão, Metamorfose, Telecinese, Teleporte, Transição Planar. 3/dia cada: Banimento, Celeridade, Símbolo. 1/dia: Terremoto."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar (2 ações máx./rodada)",
          "cost": 1,
          "desc": "Faz um teste de Percepção."
        },
        {
          "name": "Ataque com a Asa (2 Ações)",
          "cost": 2,
          "desc": "Apaga luzes mundanas e mágicas; criaturas a 3 m fazem TR DES CD 21 ou 14 (4d6) Fogo; voa até metade do deslocamento."
        }
      ],
      "lore": "Soberano cruel dos morcegos, vampiros e do fogo vulcânico roubado que drena a força das vítimas até transformá-las em seus servos vampíricos."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_halaath",
      "source": "ToB3",
      "priority": 6,
      "name": "Hala'ath, a Sentinela do Progresso",
      "en": "Hala'ath, the Sentinel of Progress",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "22",
      "ac": 19,
      "hp": 362,
      "hpFormula": "25d12 + 200",
      "initBonus": -3,
      "speed": {
        "walk": 0,
        "fly": 45
      },
      "attrs": {
        "FOR": 20,
        "DES": 5,
        "CON": 26,
        "INT": 24,
        "SAB": 18,
        "CAR": 20
      },
      "saves": {
        "CON": 15,
        "INT": 14,
        "SAB": 11,
        "CAR": 12
      },
      "skills": {
        "História": 14,
        "Percepção": 11,
        "Religião": 14
      },
      "resistances": [
        "Necrótico",
        "Veneno"
      ],
      "immunities": [
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Caído",
        "Inconsciente"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 21",
      "languages": "Todos, Telepatia 150 m",
      "habitats": [
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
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
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Assistência Divina / Espírito de Fortificação / Percepção Divina",
          "desc": "Aliados Bons em 36 m usam Ajudar como Ação Bônus; estruturas em 150 m ganham limiar de dano 10 (ou dobro); percebe mentiras."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Asas de Titânio ou três Raios da Lei."
        },
        {
          "name": "Asas de Titânio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "extraDmg": "6d8 Radiante",
          "desc": "Acerto: 14 (2d8 + 5) Cortante mais 27 (6d8) Radiante."
        },
        {
          "name": "Raio da Lei",
          "atkType": "Mágico à Distância",
          "atkBonus": 14,
          "range": "45 m",
          "dmg": "4d8+7",
          "dmgType": "Radiante",
          "extraDmg": "4d8 Trovão",
          "desc": "Acerto: 25 (4d8 + 7) Radiante mais 18 (4d8) Trovão."
        },
        {
          "name": "Explosão Justa (Recarga 5–6)",
          "save": "DES CD 23",
          "dmg": "8d8+8d8",
          "dmgType": "Radiante",
          "desc": "Raio 6 m a 45 m: TR DES CD 23 (Vant. Leais/Bons; imunes Leais e Bons) ou 36 (8d8) Radiante + 36 (8d8) Trovão (metade em sucesso)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover / Invocar Haladrons",
          "cost": 1,
          "desc": "Move metade do desl., ou invoca 2d4 Haladrons por 1 h (máx. 20)."
        },
        {
          "name": "Ataque (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Asas de Titânio ou Raio da Lei."
        },
        {
          "name": "Surto Glorioso (3 Ações)",
          "cost": 3,
          "desc": "Até 2 alvos a 18 m curam 20 (4d8 + 2) PV e ganham Vantagem na próx. rolagem."
        }
      ],
      "lairActions": [
        {
          "name": "Potencializar Criação",
          "desc": "Magias de conjuração na sala duram +1 h (com concentração)."
        },
        {
          "name": "Explosão de Engrenagens",
          "desc": "Raio 6 m a 18 m: TR DES CD 23 (Desv. Constructos) ou 22 (5d8) Cortante."
        },
        {
          "name": "Aprisionar",
          "desc": "Até 5 alvos a 36 m: TR FOR CD 20 ou Agarrados por algemas (ainda agarrados no fim do próx. turno teleportam para cela a 150 m)."
        }
      ],
      "lore": "Arcanjo obelisco de quartzo e engrenagens de titânio patrono de inventores e do avanço social que se opõe ferozmente a tiranias."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_abhaddanayla",
      "source": "ToB3",
      "priority": 6,
      "name": "Abhaddanayla, Senhor dos Rakshasas",
      "en": "Abhaddanayla, Lord of Rakshasas",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "22",
      "ac": 19,
      "hp": 229,
      "hpFormula": "27d8 + 108",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 18,
        "CON": 18,
        "INT": 21,
        "SAB": 19,
        "CAR": 23
      },
      "skills": {
        "Arcanismo": 12,
        "Enganação": 13,
        "Intuição": 11,
        "Persuasão": 13
      },
      "vulnerabilities": [
        "Perfurante de armas mágicas empunhadas por criaturas Boas"
      ],
      "immunities": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 14",
      "languages": "Comum, Infernal, Telepatia 36 m",
      "habitats": [
        "Montanha",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Imunidade Mágica Limitada / Mestre das Marionetes",
          "desc": "Imune a magias ≤8º círculo (Vantagem contra as demais); amplia Enfeitiçar/Dominar/Sugestão em Massa."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz seis Garras ou três Arcos Serpente (2 acertos de Arco no mesmo alvo conjuram Enxame de Serpentes aliado, máx. 4; pode trocar 1 ataque por Conjuração)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Psíquico",
          "desc": "Acerto: 10 (2d6 + 3) Cortante + 7 (2d6) Psíquico e maldição (sem benefícios de descanso curto/longo até Remover Maldição)."
        },
        {
          "name": "Arco Serpente",
          "atkType": "À Distância",
          "atkBonus": 11,
          "range": "45/180 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Veneno",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante mais 18 (4d8) Veneno."
        },
        {
          "name": "Nuvem de Macacos em Chamas (Recarga 5–6)",
          "save": "SAB CD 21",
          "dmg": "11d6+11d6",
          "dmgType": "Fogo",
          "desc": "Esfera 9 m a 18 m: TR SAB CD 21 ou 38 (11d6) Fogo + 38 (11d6) Psíquico e Amedrontado 1 min (metade sem amedrontar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 21, sem materiais. À vontade: Enfeitiçar Pessoa (até 7 alvos), Detectar Magia, Detectar Pensamentos, Mãos Mágicas, Ilusão Menor. 3/dia cada: Banimento, Voo, Invisibilidade, Imagem Maior, Sugestão. 1/dia cada: Dominar Pessoa (8 h), Missão (ação), Sugestão em Massa (30 dias), Viagem Planar, Visão da Verdade."
        }
      ],
      "bonusActions": [
        {
          "name": "Disfarce Enganoso",
          "desc": "Ilusão de Humanoide Pequeno/Médio (Investigação CD 21)."
        }
      ],
      "reactions": [
        {
          "name": "Macaco Sacrificial (3/Dia)",
          "desc": "Reduz à metade o dano de um ataque corpo a corpo que o atinja."
        }
      ],
      "legendaryActions": [
        {
          "name": "Ataque",
          "cost": 1,
          "desc": "Faz uma Garra ou Arco Serpente."
        },
        {
          "name": "Conjurar Magia / Fuga Enganosa (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração; ou fica Invisível deixando duplicata ilusória e move 9 m."
        }
      ],
      "lairActions": [
        {
          "name": "Vapor Desconcertante",
          "desc": "Humanoides no covil: TR SAB CD 21 ou Desv. contra encantamento por 1 rodada."
        },
        {
          "name": "Padrões Hipnóticos",
          "desc": "Não-rakshasas vendo ponto a 36 m: TR SAB CD 21 ou Incapacitados (desl. 0) 1 rodada."
        },
        {
          "name": "Névoa Sinistra",
          "desc": "Esfera 18 m a 36 m disfarça cada ocupante aleatoriamente como outro na névoa (Investigação CD 21)."
        }
      ],
      "lore": "O Marajá Rakshasa de cinco cabeças e seis braços reencarnado sete vezes que comanda os rakshasas do Palácio do Pico Celeste (ND 23 em seu covil)."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_belphegor",
      "source": "CC",
      "priority": 7,
      "name": "Belphegor, Inventor do Inferno",
      "en": "Belphegor, Hell's Inventor",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "22",
      "ac": 18,
      "hp": 414,
      "hpFormula": "36d12 + 180",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 20,
        "INT": 22,
        "SAB": 18,
        "CAR": 14
      },
      "saves": {
        "CON": 12,
        "INT": 13
      },
      "skills": {
        "Intuição": 11,
        "Percepção": 11,
        "Persuasão": 9
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Infernal, Telepatia 36 m",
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
          "name": "Construtor do Inferno / Senhor das Aberturas / Órbitas Ocas / Prime",
          "desc": "Cria 3 Golens de Carne ou Górgonas por descanso longo; raio 6 m faz TR CON CD 20 ou Cego/Envenenado/Incapacitado/Surdo (1d4) 1 turno; olhar seus olhos anula próx. descanso longo; Prime dá meia cobertura e Sobrevoo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mangual de Almas."
        },
        {
          "name": "Mangual de Almas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "5d10+5",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Fogo",
          "desc": "Acerto: 32 (5d10 + 5) Concussão + 14 (4d6) Fogo; presos na corrente fazem TR CON CD 20 ou 10 (3d6) Psíquico."
        },
        {
          "name": "Complexidade Infinita (1/Dia)",
          "save": "SAB CD 19",
          "desc": "Quem o vir: TR SAB CD 19 ou Atordoado 1d4 rodadas e obcecado por 7 dias em construir uma engenhoca inútil."
        }
      ],
      "reactions": [
        {
          "name": "Formar a Corrente",
          "save": "SAB CD 19",
          "desc": "Atacante atingido pelo Mangual no último minuto faz TR SAB CD 19 ou anula o golpe e vira elo Paralisado da corrente do mangual por 1 turno."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover / Mangual de Almas",
          "cost": 1,
          "desc": "Move metade do desl. ou faz 1 Mangual de Almas."
        },
        {
          "name": "Complexidade Infinita (2 Ações)",
          "cost": 2,
          "desc": "Usa Complexidade Infinita (se disponível)."
        }
      ],
      "lore": "Arquidiabo da engenhosidade estéril que paira em seu palanquim de ossos e engrenagens Prime, corrompendo gênios mortais com perfeccionismo inútil."
    },
    {
      "id": "cc_ancient_light_dragon",
      "source": "CC",
      "priority": 7,
      "name": "Dragão da Luz Ancião",
      "en": "Ancient Light Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "22",
      "ac": 22,
      "hp": 425,
      "hpFormula": "23d20 + 184",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 26,
        "DES": 10,
        "CON": 27,
        "INT": 18,
        "SAB": 20,
        "CAR": 19
      },
      "saves": {
        "DES": 7,
        "CON": 15,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 11,
        "Natureza": 11,
        "Percepção": 12,
        "Persuasão": 11,
        "Religião": 11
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
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 22",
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
          "desc": "Vê 18 m no Etéreo; luz 9 m (+9 m); viaja entre estrelas sem ar/comida/sono."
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
          "atkBonus": 15,
          "reach": "4,5 m",
          "dmg": "2d10+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 19 (2d10 + 8) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "3 m",
          "dmg": "2d6+8",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (2d6 + 8) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "6 m",
          "dmg": "2d8+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 17 (2d8 + 8) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 23",
          "desc": "Raio 36 m: TR SAB CD 23 ou Amedrontado 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro (Recarga 5–6)",
          "save": "DES CD 23",
          "dmg": "14d10",
          "dmgType": "Radiante",
          "desc": "Cone 27 m: Radiante (TR DES CD 23 ou 77 [14d10] Radiante) OU Clarão (TR CON CD 23 ou Cego; Morto-Vivo TR SAB CD 23 ou expulso 1 min, ND ≤3 destruído)."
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
          "desc": "Raio 3 m: TR DES CD 23 ou 15 (2d6 + 8) Concussão e Caído, depois voa 12 m."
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
      "lore": "Soberano solar imemorial cujo fulgor de nove metros afasta nuvens por quilômetros e aniquila horrores do Vazio."
    },
    {
      "id": "cc_typhon",
      "source": "CC",
      "priority": 7,
      "name": "Tifão, Pai dos Monstros",
      "en": "Typhon, Father of Monsters",
      "size": "Imenso",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "22",
      "ac": 21,
      "hp": 333,
      "hpFormula": "18d20 + 144",
      "initBonus": 2,
      "speed": {
        "walk": 15,
        "burrow": 15,
        "fly": 27
      },
      "attrs": {
        "FOR": 30,
        "DES": 14,
        "CON": 26,
        "INT": 17,
        "SAB": 22,
        "CAR": 19
      },
      "saves": {
        "DES": 9,
        "CON": 15,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 10,
        "Enganação": 11,
        "Intimidação": 11,
        "Percepção": 13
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
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 23",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)",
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
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas de Serpente e uma Cauda ou Toque Cativante."
        },
        {
          "name": "Mordidas de Serpente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "4,5 m",
          "dmg": "3d8+10",
          "dmgType": "Perfurante",
          "save": "CON CD 23",
          "desc": "Acerto: 23 (3d8 + 10) Perfurante; TR CON CD 23 ou Envenenado 1 min sofrendo 11 (2d10) Veneno/turno."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "6 m",
          "dmg": "3d10+10",
          "dmgType": "Concussão",
          "desc": "Acerto: 26 (3d10 + 10) Concussão, Agarrado (CD 20) e Contido (2 caudas, máx. 1 Grande/menor cada)."
        },
        {
          "name": "Toque Cativante",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "0",
          "dmgType": "Necrótico",
          "desc": "Amaldiçoa alvo (Desv. em TR SAB e todos os testes de habilidade até Remover Maldição)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 19, +11 ataque, sem materiais. À vontade: Detectar Magia, Imagem Maior. 3/dia cada: Dissipar Magia, Dominar Pessoa, Sugestão. 1/dia cada: Dominar Monstro, Missão, Polimorfose Verdadeira."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mordidas de Serpente / Cativar",
          "cost": 1,
          "desc": "Faz 1 Mordidas de Serpente ou 1 Toque Cativante."
        },
        {
          "name": "Ataque de Asas (2 Ações)",
          "cost": 2,
          "desc": "Raio 4,5 m: TR DES CD 25 ou 17 (2d6 + 10) Concussão e Caído, depois voa 13,5 m."
        }
      ],
      "lairActions": [
        {
          "name": "Gerar Monstro",
          "desc": "Cria 1 Aberração/Dragão/Monstruosidade/Limo ND ≤10 ou Demônio ND ≤5 por 1 h."
        },
        {
          "name": "Uivo de Tifão",
          "desc": "Inimigos em 90 m: TR SAB CD 15 ou Amedrontado 1 turno."
        },
        {
          "name": "Correntes de Pedra",
          "desc": "Até 2 alvos a 36 m: TR FOR CD 15 ou Contido (ação FOR CD 15 quebra)."
        }
      ],
      "lore": "O Pai dos Monstros e Mestre das Lâmias, acorrentado pelos céus sob uma montanha abissal de onde gera horrores e procura uma chave para sua fuga."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_22_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
