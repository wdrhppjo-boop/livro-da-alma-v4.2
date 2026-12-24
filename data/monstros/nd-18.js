/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 18
   Arquivo: data/monstros/nd-18.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_18_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_demilich",
      "source": "MM2024",
      "priority": 1,
      "name": "Demilich",
      "en": "Demilich",
      "size": "Miúdo",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "18",
      "crLair": "19",
      "ac": 20,
      "hp": 180,
      "hpFormula": "72d4",
      "initBonus": 17,
      "speed": {
        "walk": 1.5,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 1,
        "DES": 20,
        "CON": 10,
        "INT": 20,
        "SAB": 17,
        "CAR": 20
      },
      "saves": {
        "DES": 11,
        "CON": 6,
        "INT": 11,
        "SAB": 9
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Necrótico",
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Atordoado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Restauração Morta-Viva",
          "desc": "Se destruído, reforma-se com todos os PV em 1d10 dias, salvo se Desejo for lançado sobre seus restos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Rajada Necrótica."
        },
        {
          "name": "Rajada Necrótica",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 11,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "7d6",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +11, alcance 1,5 m ou distância 36 m. Acerto: 24 (7d6) Necrótico."
        },
        {
          "name": "Uivo (Recarga 5–6)",
          "save": "CON CD 19",
          "dmg": "20d6",
          "dmgType": "Psíquico",
          "desc": "TR CON CD 19, emanação de 9 m. Falha: 70 (20d6) Psíquico. Falha ou Sucesso: Amedrontado até o início do próximo turno do demilich."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Dreno de Energia",
          "save": "CON CD 19",
          "desc": "TR CON CD 19, criatura visível a até 36 m. Falha: PV máximo reduz em 14 (4d6) (1/rodada)."
        },
        {
          "name": "Voo de Poeira Tumular",
          "save": "CON CD 19",
          "desc": "Voa até seu deslocamento de voo; cada criatura a até 1,5 m durante o trajeto faz TR CON CD 19 ou fica Cega até o fim do próximo turno dela (1/rodada)."
        },
        {
          "name": "Necrose",
          "desc": "Faz um ataque de Rajada Necrótica."
        }
      ],
      "lair": "Domínio Enervante (Descanso Longo a 1,5 km exige TR CON CD 20 ou reduz PV máximo em 1d4 até descansar fora); Barreira de Viagem (bloqueia teleporte e viagem planar no covil).",
      "lore": "Crânio cravejado de gemas contendo os remanescentes mortais e a consciência insana de um lich milenar."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_amnizu",
      "source": "MPMM",
      "priority": 2,
      "name": "Amnizu",
      "en": "Amnizu",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "18",
      "ac": 21,
      "hp": 202,
      "hpFormula": "27d8 + 81",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 11,
        "DES": 13,
        "CON": 16,
        "INT": 20,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "CON": 9,
        "SAB": 7,
        "CAR": 10
      },
      "skills": {
        "Percepção": 7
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum, Infernal, Telepatia 300 m",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Relíquias",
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
          "desc": "Usa Podridão Cegante ou Esquecimento (se disponível) e faz dois ataques de Chicote do Capataz."
        },
        {
          "name": "Chicote do Capataz",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "1d8+5",
          "dmgType": "Cortante",
          "extraDmg": "3d10 Energia",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 9 (1d8 + 5) Cortante mais 16 (3d10) Energia."
        },
        {
          "name": "Podridão Cegante",
          "save": "SAB CD 19",
          "dmg": "4d12",
          "dmgType": "Necrótico",
          "desc": "1 ou 2 criaturas visíveis a até 18 m: TR SAB CD 19 ou 26 (4d12) Necrótico e Cego até o início do próximo turno do amnizu."
        },
        {
          "name": "Esquecimento (Recarga 6)",
          "save": "INT CD 18",
          "dmg": "4d12",
          "dmgType": "Psíquico",
          "desc": "Criatura visível a até 18 m: TR INT CD 18 ou 26 (4d12) Psíquico e Atordoada por 1 min (repete TR ao fim do turno; se durar 1 min, esquece as últimas 5 horas)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 19, sem componentes materiais. À vontade: Comando. 3/dia: Dominar Monstro. 1/dia: Enfraquecer Intelecto."
        }
      ],
      "reactions": [
        {
          "name": "Encanto Instintivo",
          "desc": "Quando criatura a até 18 m o ataca havendo outro alvo ao alcance, atacante faz TR SAB CD 19 ou redireciona o ataque para a criatura mais próxima (imune 24h após passar)."
        }
      ],
      "lore": "Estrategista infernal de alta patente e guardião do Rio Estige que comanda legiões nos Nove Infernos."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_drow_favored_consort",
      "source": "MPMM",
      "priority": 2,
      "name": "Drow Consorte Predileto",
      "en": "Drow Favored Consort",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo, Mago",
      "alignment": "Qualquer Alinhamento",
      "cr": "18",
      "ac": 15,
      "hp": 240,
      "hpFormula": "32d8 + 96",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 20,
        "CON": 16,
        "INT": 18,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 11,
        "CON": 9,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 11,
        "Atletismo": 8,
        "Furtividade": 11,
        "Percepção": 8
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Élfico, Subcomum",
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
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cimitarra ou Erupção Arcana; pode substituir um por Conjuração."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Cortante",
          "extraDmg": "6d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 8 (1d6 + 5) Cortante mais 27 (6d8) Veneno."
        },
        {
          "name": "Erupção Arcana",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "8d8",
          "dmgType": "Energia",
          "desc": "Ataque Mágico à Distância: +10, alcance 36 m. Acerto: 36 (8d8) Energia; se Grande ou menor, pode empurrar até 3 m."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 18, sem componentes materiais. À vontade: Armadura Arcana (CA 18), Luzes Dançantes, Mãos Mágicas, Mensagem. 3/dia cada: Bola de Fogo, Invisibilidade, Porta Dimensional. 1/dia cada: Escuridão, Fogo das Fadas, Levitação (pessoal)."
        }
      ],
      "reactions": [
        {
          "name": "Escudo Protetor (3/Dia)",
          "desc": "Quando ele ou aliado a até 3 m é atingido, concede +5 na CA até o início do próximo turno do drow."
        }
      ],
      "lore": "Protetor, conselheiro e poderoso arcano escolhido por uma matriarca drow ou líder de enclave subterrâneo."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_sibriex",
      "source": "MPMM",
      "priority": 2,
      "name": "Sibriex",
      "en": "Sibriex",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "18",
      "ac": 19,
      "hp": 150,
      "hpFormula": "12d12 + 72",
      "initBonus": -4,
      "speed": {
        "walk": 0,
        "fly": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 3,
        "CON": 23,
        "INT": 25,
        "SAB": 24,
        "CAR": 25
      },
      "saves": {
        "INT": 13,
        "CAR": 13
      },
      "skills": {
        "Arcanismo": 13,
        "História": 13,
        "Percepção": 13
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 23",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Contaminação",
          "desc": "Aura de 9 m de terreno difícil que murcha plantas: iniciar turno na aura exige TR CON CD 20 ou 14 (4d6) Veneno (imune 24h após passar)."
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
          "desc": "Faz três ataques de Corrente e usa Esguichar Bile."
        },
        {
          "name": "Corrente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "2d12+7",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 20 (2d12 + 7) Energia."
        },
        {
          "name": "Distorcer Criatura",
          "save": "CON CD 20",
          "desc": "Até três criaturas visíveis a até 36 m: TR CON CD 20 (sucesso dá imunidade) ou Envenenadas e +1 nível de exaustão (repete TR no início de cada turno: falha soma exaustão até morrer no 6º nível virando Manes sob seu controle; 3 sucessos encerram)."
        },
        {
          "name": "Esguichar Bile",
          "save": "DES CD 20",
          "dmg": "9d6",
          "dmgType": "Ácido",
          "desc": "Criatura visível a até 36 m: TR DES CD 20 ou 31 (9d6) Ácido."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 21, sem componentes materiais. À vontade: Comando, Dissipar Magia, Imobilizar Monstro. 1/dia: Enfraquecer Intelecto."
        }
      ],
      "legendaryActions": [
        {
          "name": "Conjurar uma Magia",
          "cost": 1,
          "desc": "Usa Conjuração."
        },
        {
          "name": "Borrifar Bile",
          "cost": 1,
          "desc": "Usa Esguichar Bile."
        },
        {
          "name": "Distorcer (2 Ações)",
          "cost": 2,
          "desc": "Usa Distorcer Criatura."
        }
      ],
      "lore": "Demônio ancião flutuante tão velho quanto o Abismo que molda carne viva, corrompe a terra com bile e guarda conhecimentos proibidos."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_ancient_mithral_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão de Mitral Ancião",
      "en": "Ancient Mithral Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "18",
      "ac": 20,
      "hp": 297,
      "hpFormula": "17d20 + 119",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 29,
        "DES": 16,
        "CON": 25,
        "INT": 24,
        "SAB": 25,
        "CAR": 24
      },
      "saves": {
        "DES": 9,
        "CON": 13,
        "INT": 13,
        "SAB": 13,
        "CAR": 13
      },
      "skills": {
        "Atletismo": 15,
        "História": 13,
        "Intuição": 13,
        "Intimidação": 13,
        "Percepção": 13,
        "Persuasão": 13
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Trovão"
      ],
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 23",
      "languages": "Celestial, Comum, Dracônico, Primordial",
      "habitats": [
        "Montanha",
        "Planar (Plano Astral)"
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
          "desc": "Usa Presença Aterradora e faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "4,5 m",
          "dmg": "2d12+9",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +15, alcance 4,5 m. Acerto: 22 (2d12 + 9) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "3 m",
          "dmg": "2d8+9",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +15, alcance 3 m. Acerto: 18 (2d8 + 9) Cortante + hemorragia cumulativa de 5 PV/turno por 6 rodadas (cura mágica encerra)."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 15,
          "reach": "6 m",
          "dmg": "2d10+9",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +15, alcance 6 m. Acerto: 20 (2d10 + 9) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 21",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 21 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 21",
          "dmg": "17d6",
          "dmgType": "Cortante",
          "desc": "Linha de 18 m × 1,5 m de estilhaços metálicos: TR DES CD 21 ou 59 (17d6) Cortante mágico + 10 PV/turno de hemorragia por 6 rodadas (metade em sucesso; pode deixar zona de 2d8 Cortante/1,5 m como Crescer Espinhos)."
        },
        {
          "name": "Conjuração (Mago 15º nível) + Inata",
          "desc": "Inteligência, CD 21 (+13 ataque), sem componentes materiais. Inata: Línguas (à vontade); Aprimorar Atributo, Contramagia, Dissipar Magia (5/dia). Preparadas: Truques (Bolha Ácida, Ilusão Menor, Luz, Mãos Mágicas, Prestidigitação Arcana); 1º (4): Enfeitiçar Pessoa, Mísseis Mágicos, Retirada Acelerada, Servo Invisível; 2º (3): Imobilizar Pessoa, Turvar, Ver o Invisível; 3º (3): Celeridade, Proteção contra Energia, Relâmpago; 4º (3): Muralha de Fogo, Pele-Rocha, Porta Dimensional; 5º (2): Círculo de Teleporte, Polimorfia; 6º (1): Proteger Fortaleza; 7º (1): Cárcere de Energia; 8º (1): Campo Antimagia."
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
          "desc": "Raio 3 m: TR DES CD 23 ou 18 (2d8 + 9) Concussão e Caído; voa até metade do deslocamento."
        }
      ],
      "lore": "Dragão esguio de escamas branco-prateadas, lendário arquimago e diplomata neutro que cospe estilhaços cortantes de mitral."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_lord_of_the_hunt",
      "source": "ToB",
      "priority": 4,
      "name": "Lorde das Caçadas",
      "en": "Lord of the Hunt",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "18",
      "ac": 18,
      "hp": 229,
      "hpFormula": "27d8 + 108",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 18,
        "CON": 19,
        "INT": 14,
        "SAB": 18,
        "CAR": 15
      },
      "saves": {
        "FOR": 11,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 11,
        "Percepção": 10,
        "Sobrevivência": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante (exceto ferro frio)"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 20",
      "languages": "Comum, Dracônico, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planar (Faéria / Sombral)"
      ],
      "treasure": "Armamentos",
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
          "name": "Cavaleiro Experiente",
          "desc": "Ataques contra sua montaria atingem o Lorde; ela usa as salvaguardas dele e evita todo dano em sucesso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo ou três à distância."
        },
        {
          "name": "Lança do Caçador",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 11,
          "reach": "1,5 m",
          "range": "18/36 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "FOR CD 19",
          "desc": "Ataque: +11, alcance 1,5 m ou 18/36 m. Acerto: 12 (2d6 + 5) ou 14 (2d8 + 5) Perfurante mais 7 (2d6) Veneno; TR FOR CD 19 ou Caído (reinvoca na mão com Ação Bônus)."
        },
        {
          "name": "Imenso Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "45/180 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque à Distância: +10, alcance 45/180 m. Acerto: 13 (2d8 + 4) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Arte Druídica, Marca do Predador, Montaria Fantasmagórica. 3/dia cada: Comunhão com a Natureza, Invocar Saraivada. 1/dia: Invocar Feérico."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "+6 na CA contra ataques que o atingiriam enquanto empunha arma corpo a corpo."
        }
      ],
      "legendaryActions": [
        {
          "name": "Golpe / Passo Obstinado",
          "cost": 1,
          "desc": "Ataca com Lança ou Arco, ou move-se (ou sua montaria) metade do deslocamento."
        },
        {
          "name": "Chamado do Caçador (2 Ações)",
          "cost": 2,
          "desc": "Alvo visível a 18 m que ouça a corneta faz TR CAR CD 16 ou fica Enfeitiçado por 8 h unindo-se à Caçada contra antigos aliados."
        }
      ],
      "lairActions": [
        "Heras Venenosas (Iniciativa 20): raio 6 m no acampamento — TR DES CD 15 ou Contido e 13 (3d8) Veneno (ação FOR CD 15 liberta).",
        "Grito de Guerra: alvo visível a 36 m faz TR SAB CD 15 ou fica Amedrontado 1 min.",
        "Marca da Caça: marca alvo visível a 36 m, concedendo Vantagem ao Lorde contra ele até próxima iniciativa 20."
      ],
      "lore": "Enigmático mestre de galhadas da Caçada Selvagem que arrebata mortais e feéricos com sua corneta dourada."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_angel_of_judgment",
      "source": "ToB2",
      "priority": 5,
      "name": "Anjo do Julgamento",
      "en": "Angel of Judgment",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro",
      "cr": "18",
      "ac": 19,
      "hp": 229,
      "hpFormula": "17d12 + 119",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 36
      },
      "attrs": {
        "FOR": 23,
        "DES": 18,
        "CON": 25,
        "INT": 22,
        "SAB": 24,
        "CAR": 20
      },
      "saves": {
        "INT": 12,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "História": 12,
        "Investigação": 12,
        "Percepção": 13,
        "Religião": 12
      },
      "resistances": [
        "Necrótico",
        "Veneno",
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 23",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Exteriores)"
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
        },
        {
          "name": "Consciência Divina / Olhar da Penitência",
          "desc": "Sabe quando ouve mentiras; iniciar turno a 9 m olhando seus olhos exige TR SAB CD 18 ou Atordoado até próx. turno (sucesso ainda fica Contido; pode desviar o olhar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Machado Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "3d12+6",
          "dmgType": "Cortante",
          "extraDmg": "6d8 Energia",
          "desc": "Acerto: 25 (3d12 + 6) Cortante mais 27 (6d8) Energia (mágico)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19, sem componentes materiais. À vontade: Detectar o Bem e o Mal, Detectar Magia, Detectar Pensamentos, Invisibilidade (pessoal). 3/dia cada: Acalmar Emoções, Dissipar o Bem e o Mal, Falar com os Mortos. 1/dia cada: Palavra Divina, Aura Sagrada, Reviver os Mortos."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Face",
          "desc": "Alterna entre Face do Caos (conta como Corruptor; Vant. contra Celestiais e Diabos) ou Face da Lei (Vant. contra Demônios, Feéricos e Mortos-Vivos)."
        }
      ],
      "lore": "Árbitro cósmico de duas faces que impõe equilíbrio entre Lei e Caos e paralisa culpados com seu olhar de penitência."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_lava_keeper",
      "source": "ToB2",
      "priority": 5,
      "name": "Guardião da Lava",
      "en": "Lava Keeper",
      "size": "Enorme",
      "type": "Elemental",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "18",
      "ac": 18,
      "hp": 276,
      "hpFormula": "24d12 + 120",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "burrow": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 21,
        "INT": 10,
        "SAB": 18,
        "CAR": 12
      },
      "saves": {
        "CON": 11,
        "SAB": 10
      },
      "skills": {
        "História": 12,
        "Percepção": 10
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 36 m; Percepção passiva 20",
      "languages": "Ignan, Terran",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Planar (Plano Elemental do Fogo)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Gotejar Lava",
          "desc": "Iniciar turno a 1,5 m exige TR DES CD 19 ou 7 (2d6) Fogo (metade em sucesso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Pancada ou usa Arremessar Lava duas vezes."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d8+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 25 (4d8 + 7) Concussão."
        },
        {
          "name": "Arremessar Lava",
          "atkType": "À Distância",
          "atkBonus": 13,
          "range": "18/72 m",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "save": "DES CD 19",
          "desc": "Acerto: 21 (6d6) Fogo; TR DES CD 19 ou +10 (3d6) Fogo no início do próx. turno."
        },
        {
          "name": "Fumarola (Recarga 5–6)",
          "save": "CON CD 19",
          "dmg": "6d6",
          "dmgType": "Concussão",
          "extraDmg": "6d6 Fogo",
          "desc": "Raio 18 m: TR CON CD 19 ou 21 (6d6) Concussão + 21 (6d6) Fogo e Envenenado 1 min (metade sem envenenar); fumaça fortemente obscurecida de 6 m até fim do próx. turno."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 17, sem componentes materiais. À vontade: Mover Terra, Moldar Rochas. 3/dia cada: Muralha de Fogo, Muralha de Pedra. 1/dia cada: Conjurar Elemental (terra/fogo), Terremoto, Tempestade de Fogo."
        }
      ],
      "lore": "Elemental vulcânico nobre de quatro braços que canaliza fluxos de lava para fertilizar terras e caça cherufes corrompidos."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_queen_of_mammoths",
      "source": "ToB3",
      "priority": 6,
      "name": "Rainha dos Mamutes",
      "en": "Queen of Mammoths",
      "size": "Enorme",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Caótico e Bom",
      "cr": "18",
      "ac": 20,
      "hp": 250,
      "hpFormula": "20d12 + 120",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 22,
        "INT": 15,
        "SAB": 18,
        "CAR": 19
      },
      "saves": {
        "DES": 6,
        "SAB": 10
      },
      "skills": {
        "Atletismo": 13,
        "Intuição": 10,
        "Intimidação": 10,
        "Percepção": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 20",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Ártico",
        "Planície"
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
          "name": "Passivismo e Rejuvenescimento Elefantino",
          "desc": "Elefantes/mamutes não a atacam voluntariamente e falam com ela; se morrer reencarna em outro elefantino em 1d6 dias."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Machados de Batalha, duas Chifradas, ou uma Chifrada e um Pisotear (pode trocar um por Tromba ou Pancada de Tromba)."
        },
        {
          "name": "Machado de Batalha (Humanoide/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "3d8+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 20 (3d8 + 7) ou 23 (3d10 + 7) Cortante."
        },
        {
          "name": "Chifrada (Elefantino/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "6d8+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 34 (6d8 + 7) Perfurante (após Investida 6 m+: TR FOR CD 20 ou Caído, Pisotear bônus)."
        },
        {
          "name": "Pisotear (Elefantino/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "5d10+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 34 (5d10 + 7) Concussão."
        },
        {
          "name": "Tromba / Pancada de Tromba",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "desc": "Tromba agarra Grande ou menor (CD 19, Contido); Pancada esmaga no chão (TR CON CD 20 ou 27 [5d10] Concussão) ou arremessa 18 m (1d6/3 m, alvo atingido TR DES CD 19)."
        },
        {
          "name": "Varredura de Presas (Recarga 5–6)",
          "save": "DES CD 20",
          "dmg": "10d6",
          "dmgType": "Concussão",
          "desc": "Cubo 4,5 m: TR DES CD 20 ou 35 (10d6) Concussão e empurrado 4,5 m (metade sem empurrar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre Olifante Imenso, Mamute Enorme, humana Média e forma real Enorme com cabeça de elefante."
        }
      ],
      "reactions": [
        {
          "name": "Aparar Arma",
          "desc": "Reduz dano de arma corpo a corpo em 1d10 + 17; se zerar, pode desarmar (Atletismo contestado) e jogar a arma a 18 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Couro Regenerativo / Tromba",
          "cost": 1,
          "desc": "Cura 15 PV (1x/2 rodadas) ou faz uma Tromba."
        },
        {
          "name": "Debandada Empurradora (2 Ações)",
          "cost": 2,
          "desc": "Linha de 24 m × 4,5 m sem oportunidades: TR DES CD 20 ou 14 (4d6) Concussão, empurrado 4,5 m e Caído."
        },
        {
          "name": "Trombeteio da Rainha (3 Ações)",
          "cost": 3,
          "desc": "Até 3 alvos a 90 m: aliados ganham Vantagem na próx. rolagem; inimigos fazem TR SAB CD 20 ou Amedrontados 1 turno."
        }
      ],
      "lore": "Senhora Animal Ladgerda de presas douradas protetora de mamutes e elefantes que reencarna em outro elefantino em 1d6 dias se morrer."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_kogukhpak",
      "source": "ToB3",
      "priority": 6,
      "name": "Kogukhpak",
      "en": "Kogukhpak",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "18",
      "ac": 17,
      "hp": 262,
      "hpFormula": "21d12 + 126",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 30,
        "DES": 11,
        "CON": 23,
        "INT": 8,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "FOR": 16,
        "CON": 12,
        "SAB": 9,
        "CAR": 11
      },
      "resistances": [
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 13",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Ártico",
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Hipersensibilidade Solar / Salto Parado",
          "desc": "Sofre 20 Radiante/turno e Desv. em ataques/testes sob sol; salta 9 m distância / 4,5 m altura."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Chifradas, ou três Cuspir Fogo."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "1,5 m",
          "dmg": "2d8+10",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Fogo",
          "desc": "Acerto: 19 (2d8 + 10) Concussão + 9 (2d8) Fogo, Agarrado (CD 18), Contido e acertos automáticos de Mordida."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "5d10+10",
          "dmgType": "Perfurante",
          "desc": "Acerto: 37 (5d10 + 10) Perfurante."
        },
        {
          "name": "Cuspir Fogo",
          "atkType": "Mágico à Distância",
          "atkBonus": 11,
          "range": "36 m",
          "dmg": "6d8+5",
          "dmgType": "Fogo",
          "desc": "Acerto: 32 (6d8 + 5) Fogo."
        },
        {
          "name": "Salto Devastador (Recarga 6)",
          "save": "FOR CD 20",
          "dmg": "16d8",
          "dmgType": "Concussão",
          "desc": "Salta 9 m: criaturas no espaço e a 1,5 m fazem TR FOR CD 20 ou 72 (16d8) Concussão e Caído (metade sem cair)."
        },
        {
          "name": "Sopro de Fogo (Recarga 6)",
          "save": "DES CD 20",
          "dmg": "20d6",
          "dmgType": "Fogo",
          "desc": "Cone de 27 m: TR DES CD 20 ou 70 (20d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Sapo demoníaco albino colossal com presas de mamute e fornalha no ventre que caça sob noites polares fugindo do sol."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_adult_sand_dragon",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragão de Areia Adulto",
      "en": "Adult Sand Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "18",
      "ac": 20,
      "hp": 270,
      "hpFormula": "20d12 + 140",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "burrow": 9,
        "fly": 24
      },
      "attrs": {
        "FOR": 24,
        "DES": 12,
        "CON": 25,
        "INT": 14,
        "SAB": 18,
        "CAR": 16
      },
      "saves": {
        "DES": 7,
        "CON": 13,
        "SAB": 10,
        "CAR": 9
      },
      "skills": {
        "Natureza": 8,
        "Percepção": 16,
        "Furtividade": 7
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
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 26",
      "languages": "Comum, Dracônico, Terran",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Camuflagem na Areia / Natureza Arenosa / Areia Cortante",
          "desc": "Vantagem em Furtividade na areia; 1º acerto corpo a corpo no alvo exige TR CON CD 21 ou Desv. em ataques/testes até próx. turno."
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
          "dmg": "2d10+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 18 (2d10 + 7) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d6 + 7) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "2d8+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 16 (2d8 + 7) Cortante."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 17",
          "desc": "Raio 36 m: TR SAB CD 17 ou Amedrontado 1 min (imune 24h após passar)."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 21",
          "dmg": "5d10+5d10",
          "dmgType": "Fogo",
          "desc": "Rajada de Areia (cone 18 m: TR DES CD 21 ou 27 [5d10] Perf. + 27 [5d10] Fogo; falha por 5+: +1 exaustão) OU Areia Cegante (cone 18 m: TR CON CD 21 ou Cego 1 min até ação para limpar olhos)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Ataque de Cauda",
          "cost": 1,
          "desc": "Teste de Percepção ou faz um ataque de Cauda."
        },
        {
          "name": "Ataque com Asas (2 Ações)",
          "cost": 2,
          "desc": "Raio 4,5 m: TR DES CD 21 ou 14 (2d6 + 7) Concussão e Caído; depois voa 12 m."
        }
      ],
      "lore": "Dragão do deserto infundido com poder elemental da terra cuja pele abrasiva ofusca inimigos a cada golpe."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_war_machine_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem Máquina de Guerra",
      "en": "War Machine Golem",
      "size": "Imenso",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "18",
      "ac": 18,
      "hp": 248,
      "hpFormula": "16d20 + 80",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 26,
        "DES": 8,
        "CON": 21,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "immunities": [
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Anão, mas não fala",
      "habitats": [
        "Montanha",
        "Planície",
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
          "name": "Monstro de Cerco",
          "desc": "Causa dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas e uma Catapulta."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "4d6+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 22 (4d6 + 8) Concussão."
        },
        {
          "name": "Catapulta",
          "save": "DES CD 19",
          "dmg": "3d10",
          "dmgType": "Concussão",
          "desc": "Raio 3 m a 36 m: TR DES CD 19 ou 16 (3d10) Concussão e Caído (metade sem cair)."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 19",
          "dmg": "10d6",
          "dmgType": "Fogo",
          "desc": "Cone 18 m: TR DES CD 19 ou 35 (10d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Colosso de ferro de doze metros coroado por uma catapulta e animado por espíritos ancestrais anões para esmagar fortalezas."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_18_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
