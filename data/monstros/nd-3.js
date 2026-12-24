/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 3
   Arquivo: data/monstros/nd-3.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_3_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_basilisk",
      "source": "MM2024",
      "priority": 1,
      "name": "Basilisco",
      "en": "Basilisk",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 15,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 8,
        "CON": 15,
        "INT": 2,
        "SAB": 8,
        "CAR": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante mais 7 (2d6) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Olhar Petrificante (Recarga 4–6)",
          "save": "CON CD 12",
          "desc": "TR CON CD 12, cada criatura em um cone de 9 m (se o basilisco vir seu reflexo no cone, também deve fazer o TR). 1ª Falha: fica Contido e repete o TR ao final do próximo turno (encerra em sucesso). 2ª Falha: fica Petrificado em vez de Contido."
        }
      ],
      "lore": "Predadores reptilianos de oito patas cujo olhar transforma presas em pedra para devorá-las depois."
    },
    {
      "id": "mm24_displacer_beast",
      "source": "MM2024",
      "priority": 1,
      "name": "Besta Deslocadora",
      "en": "Displacer Beast",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 76,
      "hpFormula": "9d10 + 27",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 6,
        "SAB": 12,
        "CAR": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Silvestre, mas não fala",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Esquiva Sobrenatural",
          "desc": "Se submetida a efeito com TR para metade do dano, não sofre dano em sucesso e apenas metade em falha (salvo se Incapacitada)."
        },
        {
          "name": "Deslocamento",
          "desc": "Jogadas de ataque contra a besta têm Desvantagem devido à ilusão de sua posição (suprimida enquanto Incapacitada)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Dilacerar e um de Tentáculo."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (1d10 + 4) Cortante; se Grande ou menor, fica Caído."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 11 (2d6 + 4) Perfurante."
        }
      ],
      "lore": "Felinos predadores de seis patas com tentáculos farpados que distorcem a luz para parecer estar em outro lugar."
    },
    {
      "id": "mm24_bearded_devil",
      "source": "MM2024",
      "priority": 1,
      "name": "Diabo Barbado",
      "en": "Bearded Devil",
      "size": "Médio",
      "type": "Ínfero",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 15,
        "INT": 9,
        "SAB": 11,
        "CAR": 14
      },
      "saves": {
        "FOR": 5,
        "CON": 4,
        "CAR": 4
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
      "senses": "Visão no Escuro 36 m (não impedida por Escuridão mágica); Percepção passiva 10",
      "languages": "Infernal; telepatia 36 m",
      "habitats": [
        "Planos (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Barba e um ataque de Glaive Infernal."
        },
        {
          "name": "Barba",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante, e o alvo fica Envenenado até o início do próximo turno do diabo; enquanto Envenenado, não pode recuperar PV."
        },
        {
          "name": "Glaive Infernal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 8 (1d10 + 3) Cortante. Se a criatura não tiver uma ferida infernal, TR CON CD 12: em falha, recebe uma ferida infernal e perde 5 (1d10) PV no início de cada turno dela. Fecha após 1 minuto, cura mágica ou ação de Medicina CD 12."
        }
      ],
      "lore": "Soldados barbazus das legiões dos Nove Infernos, armados com glaives sangrentas e barbas venenosas."
    },
    {
      "id": "mm24_blue_dragon_wyrmling",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão Azul Filhote",
      "en": "Blue Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 17,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 4.5,
        "fly": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 15,
        "INT": 12,
        "SAB": 11,
        "CAR": 15
      },
      "saves": {
        "DES": 2,
        "SAB": 2
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 2
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Costa",
        "Deserto"
      ],
      "treasure": "Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Elétrico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Cortante mais 3 (1d6) Elétrico."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "6d6",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 12, linha de 9 m por 1,5 m. Falha: 21 (6d6) Elétrico (metade em sucesso)."
        }
      ],
      "lore": "Filhotes ambiciosos que aprendem a dominar seguidores e conspirar nos desertos."
    },
    {
      "id": "mm24_doppelganger",
      "source": "MM2024",
      "priority": 1,
      "name": "Duplicante",
      "en": "Doppelganger",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 14,
        "INT": 11,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Enganação": 6,
        "Intuição": 3
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum mais três outros idiomas",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada e usa Semblante Perturbador, se disponível."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6 (com Vantagem na primeira rodada de cada combate), alcance 1,5 m. Acerto: 11 (2d6 + 4) Concussão."
        },
        {
          "name": "Ler Pensamentos",
          "desc": "Lança Detectar Pensamentos sem componentes usando Carisma (CD 12)."
        },
        {
          "name": "Semblante Perturbador (Recarga 6)",
          "save": "SAB CD 12",
          "desc": "TR SAB CD 12, cada criatura em emanação de 4,5 m que possa ver o duplicante. Falha: Amedrontado; repete o TR ao final de cada turno (passa automaticamente após 1 minuto)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em qualquer Humanoide Médio ou Pequeno ou volta à forma verdadeira. Estatísticas iguais (exceto tamanho); equipamentos não mudam."
        }
      ],
      "lore": "Infiltradores metamorfos que leem mentes para assumir identidades quase perfeitas."
    },
    {
      "id": "mm24_swarm_of_crawling_claws",
      "source": "MM2024",
      "priority": 1,
      "name": "Enxame de Garras Rastejantes",
      "en": "Swarm of Crawling Claws",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "Enxame de Miúdos",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 49,
      "hpFormula": "11d8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 11,
        "INT": 5,
        "SAB": 10,
        "CAR": 4
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Incapacitado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 10",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e vice-versa e passar por aberturas para criaturas Miúdas. Não pode recuperar PV nem ganhar PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Enxame de Mãos Agarradoras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "4d8+2",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 20 (4d8 + 2) Necrótico, ou 11 (2d8 + 2) Necrótico se Sangrando. Se Médio ou menor, fica Caído."
        }
      ],
      "lore": "Multidões de mãos mortas-vivas erguidas de valas comuns ou por necromantes depravados."
    },
    {
      "id": "mm24_bugbear_stalker",
      "source": "MM2024",
      "priority": 1,
      "name": "Perseguidor Bugbear",
      "en": "Bugbear Stalker",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Goblinoide",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 15,
      "acNote": "Camisão de Malha",
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 14,
        "INT": 11,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "CON": 4,
        "SAB": 3
      },
      "skills": {
        "Furtividade": 6,
        "Sobrevivência": 3
      },
      "gear": "Camisão de Malha, Azagaias (6), Maça Estrela",
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Goblin",
      "habitats": [
        "Floresta",
        "Pradaria",
        "Planos (Agrestia das Fadas)",
        "Subterrâneo"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [
        {
          "name": "Abduzir",
          "desc": "Não gasta movimento extra para mover uma criatura que esteja agarrando."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Azagaia ou Maça Estrela."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "3 m",
          "range": "9/36 m",
          "dmg": "3d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 3 m ou distância 9/36 m. Acerto: 13 (3d6 + 3) Perfurante."
        },
        {
          "name": "Maça Estrela",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5 (com Vantagem se o alvo estiver Agarrado pelo bugbear), alcance 3 m. Acerto: 12 (2d8 + 3) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Agarrão Rápido",
          "save": "DES CD 13",
          "desc": "TR DES CD 13, criatura Média ou menor visível a até 3 m. Falha: fica Agarrada (CD 13 para escapar)."
        }
      ],
      "lore": "Predadores furtivos que sequestram e aterrorizam invasores nas florestas e no Subterrâneo."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_phase_spider",
      "source": "MM 2024",
      "priority": 1,
      "name": "Aranha Etérea",
      "en": "Phase Spider",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 45,
      "hpFormula": "7d10 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 12,
        "INT": 6,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Planos (Plano Etéreo)",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Visão Etérea",
          "desc": "Pode enxergar 18 m no Plano Etéreo estando no Plano Material e vice-versa."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Andarilho das Teias",
          "desc": "Ignora restrições de teias e conhece a posição de qualquer criatura em contato com a mesma teia."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Perfurante mais 9 (2d8) Veneno. Se reduzir a 0 PV, o alvo fica Estável, Envenenado e Paralisado por 1 hora."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto Etéreo",
          "desc": "Teleporta-se do Plano Material para o Plano Etéreo ou vice-versa."
        }
      ],
      "lore": "Aracnídeos mágicos do tamanho de cavalos que alternam entre o Plano Etéreo e o Plano Material para emboscar presas."
    },
    {
      "id": "mm24_hobgoblin_captain",
      "source": "MM 2024",
      "priority": 1,
      "name": "Capitão Hobgoblin",
      "en": "Hobgoblin Captain",
      "size": "Médio",
      "type": "Fada",
      "tag": "Goblinoide",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 17,
      "acNote": "Meia-Armadura",
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 14,
        "INT": 12,
        "SAB": 10,
        "CAR": 13
      },
      "gear": [
        "Espada Grande",
        "Meia-Armadura",
        "Arco Longo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Goblin",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Montanha",
        "Planos (Acheron)",
        "Subterrâneo"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [
        {
          "name": "Aura de Autoridade",
          "desc": "Enquanto em uma emanação de 3 m ao redor do hobgoblin (salvo se Incapacitado), o hobgoblin e seus aliados têm Vantagem em jogadas de ataque e testes de resistência."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Grande ou Arco Longo em qualquer combinação."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Cortante mais 3 (1d6) Veneno."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque à Distância: +4, alcance 45/180 m. Acerto: 6 (1d8 + 2) Perfurante mais 5 (2d4) Veneno."
        }
      ],
      "lore": "Estrategistas de campo que comandam bandos de guerra goblinoides com disciplina implacável."
    },
    {
      "id": "mm24_knight",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cavaleiro",
      "en": "Knight",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 18,
      "acNote": "Armadura de Placas",
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 14,
        "INT": 11,
        "SAB": 11,
        "CAR": 15
      },
      "saves": {
        "CON": 4,
        "SAB": 2
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "gear": [
        "Espada Grande",
        "Besta Pesada",
        "Armadura de Placas"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Grande ou Besta Pesada em qualquer combinação."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Radiante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante mais 4 (1d8) Radiante."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 2,
          "range": "30/120 m",
          "dmg": "2d10",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Radiante",
          "desc": "Ataque à Distância: +2, alcance 30/120 m. Acerto: 11 (2d10) Perfurante mais 4 (1d8) Radiante."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Gatilho: atingido por ataque corpo a corpo enquanto empunha uma arma. Adiciona +2 à CA contra aquele ataque."
        }
      ],
      "lore": "Guerreiros treinados para a guerra que lideram tropas ou servem ordens, reinos e religiões."
    },
    {
      "id": "mm24_hell_hound",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cão Infernal",
      "en": "Hell Hound",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 14,
        "INT": 6,
        "SAB": 13,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Infernal, mas não fala",
      "habitats": [
        "Montanha",
        "Planos (Planos Inferiores)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante mais 3 (1d6) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "5d6",
          "dmgType": "Fogo",
          "desc": "TR DES CD 12, cone de 4,5 m. Falha: 17 (5d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Cães de caça flamejantes dos Planos Inferiores que rastreiam almas fujonas e servem senhores tirânicos."
    },
    {
      "id": "mm24_gold_dragon_wyrmling",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Dourado Filhote",
      "en": "Gold Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "3",
      "ac": 17,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18,
        "swim": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 17,
        "INT": 14,
        "SAB": 11,
        "CAR": 16
      },
      "saves": {
        "DES": 4,
        "SAB": 2
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "4d10",
          "dmgType": "Fogo",
          "desc": "TR DES CD 13, cone de 4,5 m. Falha: 22 (4d10) Fogo (metade em sucesso)."
        },
        {
          "name": "Sopro Enfraquecedor",
          "save": "FOR CD 13",
          "desc": "TR FOR CD 13, cone de 4,5 m (alvos ainda não afetados). Falha: Desvantagem em Testes d20 baseados em Força e subtrai 2 (1d4) das jogadas de dano; repete TR ao fim de cada turno (encerra após 1 min)."
        }
      ],
      "lore": "Filhotes metálicos idealistas que partem pelo mundo para corrigir injustiças."
    },
    {
      "id": "mm24_swarm_of_lemures",
      "source": "MM 2024",
      "priority": 1,
      "name": "Enxame de Lêmures",
      "en": "Swarm of Lemures",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Enxame de Médios, Diabo",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": -2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 8,
        "CON": 14,
        "INT": 1,
        "SAB": 12,
        "CAR": 3
      },
      "resistances": [
        "Concussão",
        "Frio",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 36 m (não impedida por Escuridão mágica); Percepção passiva 11",
      "languages": "Entende Infernal, mas não fala",
      "habitats": [
        "Planos (Nove Infernos)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Restauração Infernal",
          "desc": "Se morrer nos Nove Infernos, revive com todos os PV em 1d10 dias, salvo se morto por criatura sob Bênção ou aspergido com Água Benta."
        },
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por aberturas para criaturas Pequenas. Não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Limo Vil."
        },
        {
          "name": "Limo Vil",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 11 (2d8 + 2) Veneno, ou 9 (2d6 + 2) Veneno se Sangrando."
        }
      ],
      "lore": "Multidão comprimida de lêmures que adota uma mente coletiva impulsionada por diabos superiores."
    },
    {
      "id": "mm24_goblin_hexer",
      "source": "MM 2024",
      "priority": 1,
      "name": "Feiticeiro Goblin",
      "en": "Goblin Hexer",
      "size": "Pequeno",
      "type": "Fada",
      "tag": "Goblinoide",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 13,
      "hp": 45,
      "hpFormula": "10d6 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 12,
        "INT": 16,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Prestidigitação": 5,
        "Furtividade": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Goblin",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Planos (Acheron, Agrestia das Fadas)",
        "Subterrâneo"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cajado de Azar. Pode substituir um deles por Conjuração."
        },
        {
          "name": "Cajado de Azar",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "2d8+3",
          "dmgType": "Psíquico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou distância 18 m. Acerto: 12 (2d8 + 3) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 13). À vontade: Ilusão Menor. 1/dia cada: Cegueira/Surdez, Fogo das Fadas, Área Escorregadia."
        }
      ],
      "reactions": [
        {
          "name": "Azarar",
          "save": "SAB CD 13",
          "desc": "Gatilho: uma criatura visível o acerta com uma jogada de ataque. TR SAB CD 13 do atacante. Falha: o ataque erra."
        }
      ],
      "lore": "Goblins teatrais vestidos como caricaturas de arquimagos que usam magia chamativa e maldições."
    },
    {
      "id": "mm24_grell",
      "source": "MM 2024",
      "priority": 1,
      "name": "Grell",
      "en": "Grell",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 55,
      "hpFormula": "10d8 + 10",
      "initBonus": 6,
      "speed": {
        "walk": 3,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 13,
        "INT": 12,
        "SAB": 11,
        "CAR": 9
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 6
      },
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Cego",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 14",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Abduzir",
          "desc": "Não gasta movimento extra para mover uma criatura que esteja agarrando."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Bico e um ataque de Tentáculos Paralisantes."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 11 (2d8 + 2) Perfurante."
        },
        {
          "name": "Tentáculos Paralisantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "save": "CON CD 11",
          "desc": "Ataque Corpo a Corpo: +4, alcance 3 m. Acerto: 7 (1d10 + 2) Perfurante; se Médio ou menor, fica Agarrado (CD 12) por dois de dez tentáculos e faz TR CON CD 11: em falha, fica Envenenado e Paralisado (repete TR ao fim de cada turno; passa em 1 min)."
        }
      ],
      "lore": "Predadores flutuantes com corpo em forma de cérebro e tentáculos venenosos que caçam no escuro."
    },
    {
      "id": "mm24_githyanki_warrior",
      "source": "MM 2024",
      "priority": 1,
      "name": "Guerreiro Githyanki",
      "en": "Githyanki Warrior",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Gith",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 17,
      "acNote": "Meia-Armadura",
      "hp": 49,
      "hpFormula": "9d8 + 9",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 12,
        "INT": 13,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "CON": 3,
        "INT": 3,
        "SAB": 3
      },
      "gear": [
        "Meia-Armadura"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Comum, Gith",
      "habitats": [
        "Planos (Plano Astral)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâmina Psiônica."
        },
        {
          "name": "Lâmina Psiônica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Cortante mais 7 (2d6) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, sem componentes. À vontade: Mãos Mágicas (invisível). 2/dia: Indetectabilidade (apenas pessoal)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Nebuloso (2/Dia)",
          "desc": "Lança Passo Nebuloso sem componentes usando Inteligência."
        }
      ],
      "lore": "Invasores do Plano Astral que combinam esgrima marcial e poderes psiônicos a serviço de Vlaakith."
    },
    {
      "id": "mm24_hook_horror",
      "source": "MM 2024",
      "priority": 1,
      "name": "Horror de Gancho",
      "en": "Hook Horror",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 15,
        "INT": 6,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "CON": 4
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Horror de Gancho",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Gancho."
        },
        {
          "name": "Gancho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 11 (2d6 + 4) Perfurante; se Grande ou menor, move o alvo 1,5 m na direção ou para longe do horror de gancho."
        }
      ],
      "lore": "Predadores do Subterrâneo que usam ecolocalização e enormes ganchos para escalar estalactites e capturar presas."
    },
    {
      "id": "mm24_manticore",
      "source": "MM 2024",
      "priority": 1,
      "name": "Manticora",
      "en": "Manticore",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 17,
        "INT": 7,
        "SAB": 12,
        "CAR": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Ártico",
        "Costa",
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar ou Espinho da Cauda em qualquer combinação."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Cortante."
        },
        {
          "name": "Espinho da Cauda",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "30/60 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 30/60 m. Acerto: 7 (1d8 + 3) Perfurante."
        }
      ],
      "lore": "Predadores alados de corpo leonino e cauda espinhosa que apreciam conversar com presas antes de devorá-las."
    },
    {
      "id": "mm24_green_hag",
      "source": "MM 2024",
      "priority": 1,
      "name": "Megera Verde",
      "en": "Green Hag",
      "size": "Médio",
      "type": "Fada",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 17,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 16,
        "INT": 13,
        "SAB": 14,
        "CAR": 14
      },
      "skills": {
        "Arcanismo": 5,
        "Enganação": 4,
        "Percepção": 4,
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Colina",
        "Pântano"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Magia de Coven",
          "desc": "A até 9 m de pelo menos duas megeras aliadas, pode lançar uma destas magias (1/Descanso Longo cada, sem materiais, INT CD 11): Augúrio, Convocar Familiar, Identificar, Localizar Objeto, Vidência ou Servo Invisível."
        },
        {
          "name": "Mimetismo",
          "desc": "Imita sons de animais e vozes humanoides; identificar a farsa exige Intuição CD 14."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Cortante mais 3 (1d6) Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 12, +4 ataque mágico), sem componentes materiais. À vontade: Luzes Dançantes, Disfarçar-se (dura 24h), Invisibilidade (apenas pessoal, não deixa rastros), Ilusão Menor, Raio Adoecente (3º círculo)."
        }
      ],
      "lore": "Bruxas feéricas cruéis que corrompem tudo que é belo e barganham segredos por preços terríveis."
    },
    {
      "id": "mm24_minotaur_of_baphomet",
      "source": "MM 2024",
      "priority": 1,
      "name": "Minotauro de Baphomet",
      "en": "Minotaur of Baphomet",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 16,
        "INT": 6,
        "SAB": 16,
        "CAR": 9
      },
      "skills": {
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Abissal",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Glaive Abissal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d12+4",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 10 (1d12 + 4) Cortante mais 10 (3d6) Necrótico."
        },
        {
          "name": "Chifrada (Recarga 5–6)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 18 (4d6 + 4) Perfurante. Se Grande ou menor e o minotauro se moveu 3 m ou mais em linha reta imediatamente antes, sofre 10 (3d6) Perfurante extra e fica Caído."
        }
      ],
      "lore": "Berserkers chifrudos que espreitam labirintos subterrâneos em devoção ao lorde demoníaco Baphomet."
    },
    {
      "id": "mm24_kuo_toa_monitor",
      "source": "MM 2024",
      "priority": 1,
      "name": "Monitor Kuo-Toa",
      "en": "Kuo-toa Monitor",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 14,
        "INT": 12,
        "SAB": 14,
        "CAR": 11
      },
      "skills": {
        "Percepção": 6,
        "Religião": 3
      },
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 9 m; Percepção passiva 16",
      "languages": "Subcomum",
      "habitats": [
        "Costa",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chicote de Osso."
        },
        {
          "name": "Chicote de Osso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Elétrico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 6 (1d6 + 3) Cortante mais 7 (2d6) Elétrico, e o alvo não pode fazer Ataques de Oportunidade até o início do próximo turno do kuo-toa."
        }
      ],
      "lore": "Supervisores kuo-toa que adestram chuuls e submetem inimigos com chicotes eletrizados."
    },
    {
      "id": "mm24_mummy",
      "source": "MM 2024",
      "priority": 1,
      "name": "Múmia",
      "en": "Mummy",
      "size": "Médio ou Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 11,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 8,
        "CON": 15,
        "INT": 6,
        "SAB": 12,
        "CAR": 12
      },
      "saves": {
        "SAB": 3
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Deserto",
        "Pântano"
      ],
      "treasure": "Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punho Apodrecedor e usa Olhar Terrível."
        },
        {
          "name": "Punho Apodrecedor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Concussão mais 10 (3d6) Necrótico, e o alvo fica amaldiçoado (não recupera PV, PV máximo não volta em Descanso Longo e cai em 10 [3d6] a cada 24h; morre e vira pó se cair a 0 PV)."
        },
        {
          "name": "Olhar Terrível",
          "save": "SAB CD 11",
          "desc": "TR SAB CD 11, criatura visível a até 18 m. Falha: Amedrontado até o fim do próximo turno da múmia. Sucesso: imune por 24 horas."
        }
      ],
      "lore": "Restos embalsamados de sacerdotes e nobres que despertam com maldições putrefatas quando suas tumbas são violadas."
    },
    {
      "id": "mm24_nightmare",
      "source": "MM 2024",
      "priority": 1,
      "name": "Pesadelo",
      "en": "Nightmare",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 18,
        "fly": 27,
        "hover": true
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 15
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Entende Abissal, Comum e Infernal, mas não fala",
      "habitats": [
        "Planos (Planos Inferiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Conferir Resistência a Fogo",
          "desc": "Pode conceder Resistência a dano de Fogo a um cavaleiro enquanto ele estiver montado no pesadelo."
        },
        {
          "name": "Iluminação",
          "desc": "Emite luz plena em raio de 3 m e meia-luz por mais 3 m."
        }
      ],
      "actions": [
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão mais 10 (3d6) Fogo."
        },
        {
          "name": "Passo Etéreo",
          "desc": "O pesadelo e até três criaturas voluntárias a até 1,5 m se teleportam do Plano Material para o Plano Etéreo ou vice-versa."
        }
      ],
      "lore": "Corcéis flamejantes dos Planos Inferiores capazes de galopar pelos céus e cruzar para o Plano Etéreo."
    },
    {
      "id": "mm24_quaggoth_thonot",
      "source": "MM 2024",
      "priority": 1,
      "name": "Quaggoth Thonot",
      "en": "Quaggoth Thonot",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 16,
        "INT": 6,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria Ensanguentada",
          "desc": "Enquanto Sangrando, tem Vantagem em jogadas de ataque."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d4 Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante mais 5 (2d4) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 12), sem componentes. À vontade: Mãos Mágicas (invisível), Ilusão Menor. 2/dia: Espinho Mental."
        }
      ],
      "reactions": [
        {
          "name": "Defesa Psiônica (3/Dia)",
          "desc": "Lança Queda Suave ou Escudo Arcano em resposta ao gatilho, sem componentes, usando Sabedoria."
        }
      ],
      "lore": "Quaggoths dotados de dons psiônicos que lideram e coagem bandos subterrâneos."
    },
    {
      "id": "mm24_owlbear",
      "source": "MM 2024",
      "priority": 1,
      "name": "Urso-Coruja",
      "en": "Owlbear",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 59,
      "hpFormula": "7d10 + 21",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 17,
        "INT": 3,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (2d8 + 5) Cortante."
        }
      ],
      "lore": "Predadores florestais ferozes nascidos de experimentos arcanos antigos, com visão aguçada de coruja e força de urso."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_scout_captain",
      "source": "MM 2024",
      "priority": 1,
      "name": "Capitão Batedor",
      "en": "Scout Captain",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 15,
      "acNote": "Couro Batido",
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 12,
        "INT": 14,
        "SAB": 15,
        "CAR": 11
      },
      "saves": {
        "DES": 5,
        "INT": 4
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 7,
        "Sobrevivência": 6
      },
      "gear": [
        "Arco Longo",
        "Espada Curta",
        "Armadura de Couro Batido"
      ],
      "senses": "Percepção passiva 16",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Curta ou Arco Longo em qualquer combinação."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante, mais 10 (3d6) Perfurante se teve Vantagem."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "45/180 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 45/180 m. Acerto: 7 (1d8 + 3) Perfurante, mais 10 (3d6) Perfurante se teve Vantagem."
        }
      ],
      "bonusActions": [
        {
          "name": "Mirar",
          "desc": "Tem Vantagem na próxima jogada de ataque que fizer durante o turno atual."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Sobrenatural",
          "desc": "Gatilho: atingido por jogada de ataque. Reduz pela metade (arredondado para baixo) o dano daquele ataque."
        }
      ],
      "lore": "Exploradores veteranos e atiradores de elite que lideram patrulhas ou vagam sozinhos pelos ermos por meses."
    },
    {
      "id": "mm24_wight",
      "source": "MM 2024",
      "priority": 1,
      "name": "Criatura Tumular",
      "en": "Wight",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 14,
      "acNote": "Couro Batido",
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 15
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "gear": [
        "Armadura de Couro Batido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Deserto",
        "Planos (Pendor das Sombras)",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Necrótica ou Arco Necrótico em qualquer combinação. Pode substituir um deles por Drenar Vida."
        },
        {
          "name": "Espada Necrótica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Cortante mais 4 (1d8) Necrótico."
        },
        {
          "name": "Arco Necrótico",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Necrótico",
          "desc": "Ataque à Distância: +4, alcance 45/180 m. Acerto: 6 (1d8 + 2) Perfurante mais 4 (1d8) Necrótico."
        },
        {
          "name": "Drenar Vida",
          "save": "CON CD 13",
          "dmg": "1d8+2",
          "dmgType": "Necrótico",
          "desc": "TR CON CD 13, criatura a até 1,5 m. Falha: 6 (1d8 + 2) Necrótico e PV máximo reduz no mesmo valor. Humanoide morto por este ataque ergue-se em 24h como Zumbi sob seu controle (máx. 12 zumbis)."
        }
      ],
      "lore": "Guerreiros mortos-vivos movidos por ambições sombrias que drenam vida e comandam legiões de zumbis."
    },
    {
      "id": "mm24_spectator",
      "source": "MM 2024",
      "priority": 1,
      "name": "Espectador",
      "en": "Spectator",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Observador",
      "alignment": "Leal e Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 14,
        "INT": 13,
        "SAB": 14,
        "CAR": 11
      },
      "skills": {
        "Percepção": 6
      },
      "conditionImmunities": [
        "Exaustão",
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Dialeto Obscuro, Subcomum; telepatia 36 m",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Raios Oculares duas vezes."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Raios Oculares",
          "desc": "Dispara 1 raio aleatório (1d4, sem repetir no mesmo turno) a até 27 m: (1) Confusão — TR SAB CD 12: 5 (2d4) Psíquico, sem Reações, não se move e ataca criatura aleatória; (2) Paralisia — TR CON CD 12: Paralisado (repete TR, máx. 1 min); (3) Medo — TR SAB CD 12: 5 (2d4) Psíquico e Amedrontado até o fim do próximo turno; (4) Ferimento — TR CON CD 12: 16 (3d10) Necrótico (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Reflexão Mágica",
          "save": "DES CD 12",
          "dmg": "3d6",
          "dmgType": "Energia",
          "desc": "Gatilho: passa em TR contra magia ou ataque mágico erra. TR DES CD 12, criatura visível a até 36 m: 10 (3d6) Energia."
        }
      ],
      "lore": "Parentes dos observadores conjurados por ritual para guardar um tesouro ou local por 101 anos."
    },
    {
      "id": "mm24_flaming_skeleton",
      "source": "MM 2024",
      "priority": 1,
      "name": "Esqueleto Flamejante",
      "en": "Flaming Skeleton",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 15,
        "INT": 10,
        "SAB": 15,
        "CAR": 8
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende Comum mais um outro idioma, mas não fala",
      "habitats": [
        "Planos (Pendor das Sombras)",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Explosão Mortal",
          "desc": "Explode ao morrer. TR DES CD 12, emanação de 3 m. Falha: 14 (4d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Iluminação",
          "desc": "Emite luz plena em 4,5 m de raio e meia-luz por mais 4,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cetro de Chamas ou Arremessar Chama em qualquer combinação."
        },
        {
          "name": "Cetro de Chamas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão mais 3 (1d6) Fogo."
        },
        {
          "name": "Arremessar Chama",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "1d10+2",
          "dmgType": "Fogo",
          "desc": "Ataque à Distância: +4, alcance 18 m. Acerto: 7 (1d10 + 2) Fogo."
        }
      ],
      "lore": "Esqueletos consumidos por fogo necromântico que comandam mortos-vivos menores e explodem ao cair."
    },
    {
      "id": "mm24_water_weird",
      "source": "MM 2024",
      "priority": 1,
      "name": "Estranho da Água",
      "en": "Water Weird",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 13,
      "hp": 65,
      "hpFormula": "10d10 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "swim": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 13,
        "INT": 11,
        "SAB": 10,
        "CAR": 10
      },
      "resistances": [
        "Fogo"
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
      "senses": "Percepção às Cegas 9 m; Percepção passiva 10",
      "languages": "Entende Primordial, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Invisível na Água",
          "desc": "Tem a condição Invisível enquanto totalmente submerso na água."
        },
        {
          "name": "Preso à Água",
          "desc": "Morre se deixar o corpo d'água ao qual está vinculado ou se essa água for destruída."
        }
      ],
      "actions": [
        {
          "name": "Surto",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "3d6+3",
          "dmgType": "Frio",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 13 (3d6 + 3) Frio; se Médio ou menor, fica Agarrado (CD 13 para escapar) e Contido até escapar."
        }
      ],
      "lore": "Espíritos aquáticos serpentinos que guardam fontes, lagos sagrados e reservatórios mágicos."
    },
    {
      "id": "mm24_vampire_familiar",
      "source": "MM 2024",
      "priority": 1,
      "name": "Familiar Vampírico",
      "en": "Vampire Familiar",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 15,
        "INT": 10,
        "SAB": 10,
        "CAR": 14
      },
      "saves": {
        "DES": 5,
        "SAB": 2
      },
      "skills": {
        "Percepção": 4,
        "Persuasão": 4,
        "Furtividade": 7
      },
      "resistances": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado (exceto pelo mestre vampiro)"
      ],
      "gear": [
        "Adagas (10)"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Conexão Vampírica",
          "desc": "No mesmo plano que seu mestre vampiro, o vampiro pode se comunicar telepaticamente e perceber através dos sentidos do familiar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Adaga Umbral."
        },
        {
          "name": "Adaga Umbral",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d4 Necrótico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou distância 6/18 m. Acerto: 5 (1d4 + 3) Perfurante mais 7 (3d4) Necrótico. Se reduzir a 0 PV, o alvo fica Estável, Envenenado e Paralisado por 1 hora."
        }
      ],
      "bonusActions": [
        {
          "name": "Agilidade Imortal",
          "desc": "Realiza a ação Disparada ou Desengajar."
        }
      ],
      "lore": "Mortais corrompidos que servem mestres vampiros incapacitando vítimas com lâminas umbrais."
    },
    {
      "id": "mm24_warrior_veteran",
      "source": "MM 2024",
      "priority": 1,
      "name": "Guerreiro Veterano",
      "en": "Warrior Veteran",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 17,
      "acNote": "Armadura de Talas",
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 14,
        "INT": 10,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 2
      },
      "gear": [
        "Espada Grande",
        "Besta Pesada",
        "Armadura de Talas"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Grande ou Besta Pesada."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "30/120 m",
          "dmg": "2d10+1",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +3, alcance 30/120 m. Acerto: 12 (2d10 + 1) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Gatilho: atingido por ataque corpo a corpo enquanto empunha uma arma. Adiciona +2 à CA contra aquele ataque."
        }
      ],
      "lore": "Combatentes calejados por diversas campanhas militares, capazes de enfrentar rivais e monstros experientes."
    },
    {
      "id": "mm24_werewolf",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lobisomem",
      "en": "Werewolf",
      "size": "Médio ou Pequeno",
      "type": "Monstruosidade",
      "tag": "Licantropo",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "walkAlt": "12 m (forma de lobo)"
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 14,
        "INT": 10,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "gear": [
        "Arco Longo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum (não fala em forma de lobo)",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Arranhão ou Arco Longo em qualquer combinação. Pode substituir um deles por Mordida."
        },
        {
          "name": "Mordida (Apenas Forma de Lobo ou Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Perfurante. Se Humanoide, TR CON CD 12 ou é amaldiçoado (a 0 PV, vira Lobisomem sob controle do Mestre com 10 PV; sucesso garante imunidade por 24h)."
        },
        {
          "name": "Arranhão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Arco Longo (Apenas Forma Humanoide ou Híbrida)",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 45/180 m. Acerto: 11 (2d8 + 2) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em híbrido lobo-humanoide Grande, lobo Médio (12 m) ou volta à forma humanoide verdadeira."
        }
      ],
      "lore": "Predadores amaldiçoados pela fúria lupina que caçam sob a lua cheia em florestas e colinas."
    },
    {
      "id": "mm24_winter_wolf",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lobo Invernal",
      "en": "Winter Wolf",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 14,
        "INT": 7,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 5
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Comum, Gigante",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante; se Grande ou menor, fica Caído."
        },
        {
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "CON CD 12",
          "dmg": "4d8",
          "dmgType": "Frio",
          "desc": "TR CON CD 12, cone de 4,5 m. Falha: 18 (4d8) Frio (metade em sucesso)."
        }
      ],
      "lore": "Lobos árticos do tamanho de cavalos dotados de fala e sopro congelante, frequentemente aliados a gigantes do gelo."
    },
    {
      "id": "mm24_yuan_ti_malison_type_1",
      "source": "MM 2024",
      "priority": 1,
      "name": "Malison Yuan-Ti (Tipo 1)",
      "en": "Yuan-ti Malison (Type 1)",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 14,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Abissal, Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida ou Raio Venenoso em qualquer combinação e pode usar Conjuração para lançar Sugestão, se disponível."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Raio Venenoso (Apenas Forma Yuan-Ti)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "2d8+3",
          "dmgType": "Veneno",
          "desc": "Ataque à Distância: +5, alcance 36 m. Acerto: 12 (2d8 + 3) Veneno."
        },
        {
          "name": "Conjuração (Apenas Forma Yuan-Ti)",
          "desc": "Sabedoria (CD 13), sem componentes materiais. À vontade: Amizade Animal (apenas serpentes). 2/dia: Sugestão."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em serpente Média (escalada 9 m, Furtividade +6) ou retorna à forma verdadeira."
        }
      ],
      "lore": "Yuan-ti de corpo humanoide e cabeça de serpente gigante venenosa."
    },
    {
      "id": "mm24_yuan_ti_malison_type_2",
      "source": "MM 2024",
      "priority": 1,
      "name": "Malison Yuan-Ti (Tipo 2)",
      "en": "Yuan-ti Malison (Type 2)",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 14,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Abissal, Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida e pode usar Conjuração para lançar Sugestão, se disponível."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 7 (1d8 + 3) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Conjuração (Apenas Forma Yuan-Ti)",
          "desc": "Sabedoria (CD 13), sem componentes materiais. À vontade: Amizade Animal (apenas serpentes). 2/dia: Sugestão."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em serpente Média (escalada 9 m, Furtividade +6) ou retorna à forma verdadeira."
        }
      ],
      "lore": "Yuan-ti de corpo humanoide cujos braços foram substituídos por serpentes venenosas."
    },
    {
      "id": "mm24_yuan_ti_malison_type_3",
      "source": "MM 2024",
      "priority": 1,
      "name": "Malison Yuan-Ti (Tipo 3)",
      "en": "Yuan-ti Malison (Type 3)",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 14,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Abissal, Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rajada Venenosa e pode usar Conjuração para lançar Sugestão, se disponível."
        },
        {
          "name": "Rajada Venenosa (Apenas Forma Yuan-Ti)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "2d8+3",
          "dmgType": "Veneno",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou distância 36 m. Acerto: 12 (2d8 + 3) Veneno."
        },
        {
          "name": "Constrição",
          "save": "FOR CD 13",
          "dmg": "4d8+3",
          "dmgType": "Concussão",
          "desc": "TR FOR CD 13, criatura Média ou menor a até 1,5 m. Falha: 21 (4d8 + 3) Concussão, Agarrada (CD 13 para escapar) e Contida até escapar."
        },
        {
          "name": "Conjuração (Apenas Forma Yuan-Ti)",
          "desc": "Sabedoria (CD 13), sem componentes materiais. À vontade: Amizade Animal (apenas serpentes). 2/dia: Sugestão."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em serpente Média (Furtividade +6) ou retorna à forma verdadeira."
        }
      ],
      "lore": "Yuan-ti com torso humanoide e parte inferior de serpente constritora gigante."
    },
    {
      "id": "mm24_yeti",
      "source": "MM 2024",
      "priority": 1,
      "name": "Yeti",
      "en": "Yeti",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 51,
      "hpFormula": "6d10 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 16,
        "INT": 8,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 5
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Yeti",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Medo do Fogo",
          "desc": "Se sofrer dano de Fogo, tem Desvantagem em jogadas de ataque e testes de atributo até o fim de seu próximo turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Pode usar Olhar Gélido e faz dois ataques de Garra ou Arremesso de Gelo em qualquer combinação."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Frio",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante mais 3 (1d6) Frio."
        },
        {
          "name": "Arremesso de Gelo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "9/36 m",
          "dmg": "1d4+4",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Frio",
          "desc": "Ataque à Distância: +6, alcance 9/36 m. Acerto: 6 (1d4 + 4) Concussão mais 2 (1d4) Frio."
        },
        {
          "name": "Olhar Gélido",
          "save": "CON CD 13",
          "dmg": "2d4",
          "dmgType": "Frio",
          "desc": "TR CON CD 13, criatura visível a até 9 m. Falha: 5 (2d4) Frio e Paralisada até o início do próximo turno do yeti (exceto se imune a Frio). Sucesso: imune ao Olhar Gélido de todos os yetis (exceto abomináveis) por 1 hora."
        }
      ],
      "lore": "Caçadores alpinos de pelo alvo e chifres que paralisam presas com seu olhar congelante."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_ankylosaurus",
      "source": "MM 2024",
      "priority": 1,
      "name": "Anquilossauro",
      "en": "Ankylosaurus",
      "size": "Enorme",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 15,
      "hp": 68,
      "hpFormula": "8d12 + 16",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 11,
        "CON": 15,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
      },
      "saves": {
        "FOR": 6
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cauda."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 9 (1d10 + 4) Concussão; se Enorme ou menor, fica Caído."
        }
      ],
      "lore": "Dinossauro herbívoro encouraçado dotado de uma pesada clava óssea na ponta da cauda."
    },
    {
      "id": "mm24_giant_scorpion",
      "source": "MM 2024",
      "priority": 1,
      "name": "Escorpião Gigante",
      "en": "Giant Scorpion",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 15,
      "hp": 52,
      "hpFormula": "7d10 + 14",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 15,
        "INT": 1,
        "SAB": 9,
        "CAR": 3
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pinça e um ataque de Ferrão."
        },
        {
          "name": "Pinça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão; se Grande ou menor, fica Agarrado (CD 13 para escapar) por uma de duas pinças."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d10 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante mais 11 (2d10) Veneno."
        }
      ],
      "lore": "Aracnídeo predador dos desertos que imobiliza presas com pinças antes de ferroá-las."
    },
    {
      "id": "mm24_killer_whale",
      "source": "MM 2024",
      "priority": 1,
      "name": "Orca",
      "en": "Killer Whale",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 12,
      "hp": 90,
      "hpFormula": "12d12 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "swim": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 13,
        "INT": 3,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "senses": "Percepção às Cegas 36 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender a Respiração",
          "desc": "Pode prender a respiração por 30 minutos."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "5d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 21 (5d6 + 4) Perfurante."
        }
      ],
      "lore": "Predador marinho inteligente dotado de ecolocalização que caça em grupos pelos oceanos."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_martial_arts_adept",
      "source": "MPMM",
      "priority": 2,
      "name": "Adepto de Artes Marciais",
      "en": "Martial Arts Adept",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "3",
      "ac": 16,
      "hp": 60,
      "hpFormula": "11d8 + 11",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 11,
        "DES": 17,
        "CON": 13,
        "INT": 11,
        "SAB": 16,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 5,
        "Furtividade": 5,
        "Intuição": 5
      },
      "senses": "Percepção passiva 13",
      "languages": "Um idioma qualquer (geralmente Comum)",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Defesa Sem Armadura",
          "desc": "Sem armadura nem escudo, a CA inclui o modificador de Sabedoria."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Ataques Desarmados ou cinco ataques de Dardo."
        },
        {
          "name": "Ataque Desarmado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Concussão. 1/turno pode Derrubar (TR DES CD 13 ou Caído) ou Empurrar 3 m (TR FOR CD 13)."
        },
        {
          "name": "Dardo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 6/18 m. Acerto: 5 (1d4 + 3) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Defletir Projétil",
          "desc": "Ao ser atingido por arma à distância, reduz o dano em 1d10 + 3; se reduzir a 0, pode apanhar o projétil com uma mão livre."
        }
      ],
      "lore": "Monge disciplinado treinado em combate desarmado, desvio de projéteis e controle corporal."
    },
    {
      "id": "mpmm_trapper",
      "source": "MPMM",
      "priority": 2,
      "name": "Aprisionador",
      "en": "Trapper",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 17,
        "INT": 2,
        "SAB": 13,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 2
      },
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel no início do combate tem Vantagem na iniciativa; Investigação CD 18 para distinguir de piso, parede ou teto."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Sufocar",
          "save": "DES CD 13",
          "dmg": "3d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Ácido",
          "desc": "Criatura Grande ou menor a até 3 m: TR DES CD 13 ou fica Agarrada (CD 13 para escapar), Contida, Cega e sem ar, sofrendo 13 (3d6 + 3) Concussão + 3 (1d6) Ácido no início de cada turno (máx. 1 presa)."
        }
      ],
      "lore": "Predador subterrâneo semelhante a uma arraia que mimetiza pisos, paredes e tetos para envolver e digerir presas."
    },
    {
      "id": "mpmm_archer",
      "source": "MPMM",
      "priority": 2,
      "name": "Arqueiro",
      "en": "Archer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "3",
      "ac": 16,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 16,
        "INT": 11,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 6,
        "Percepção": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Um idioma qualquer (geralmente Comum)",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Curta ou Arco Longo."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "45/180 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +6, alcance 45/180 m. Acerto: 8 (1d8 + 4) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Olho do Arqueiro (3/Dia)",
          "desc": "Logo após rolar ataque ou dano com arma à distância, adiciona 1d10 ao resultado."
        }
      ],
      "lore": "Atirador veterano de guarnições, caravanas ou companhias mercenárias."
    },
    {
      "id": "mpmm_redcap",
      "source": "MPMM",
      "priority": 2,
      "name": "Barrete Vermelho",
      "en": "Redcap",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 45,
      "hpFormula": "6d6 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 18,
        "INT": 10,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Colina",
        "Pântano",
        "Planar (Faéria)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Botas de Ferro",
          "desc": "Desvantagem em testes de Destreza (Furtividade)."
        },
        {
          "name": "Tamanho pela Força",
          "desc": "Conta como Médio para Agarrar e empunha armas pesadas sem Desvantagem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Foice Malévola."
        },
        {
          "name": "Foice Malévola",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (2d4 + 4) Cortante."
        },
        {
          "name": "Perseguição Férrea",
          "save": "DES CD 14",
          "dmg": "3d10+4",
          "dmgType": "Concussão",
          "desc": "Move-se até seu deslocamento rumo a criatura visível e chuta com botas de ferro: TR DES CD 14 ou 20 (3d10 + 4) Concussão e Caído."
        }
      ],
      "lore": "Feérico homicida nascido de derramamento de sangue, obrigado a encharcar seu barrete com sangue fresco a cada três dias."
    },
    {
      "id": "mpmm_deathlock_wight",
      "source": "MPMM",
      "priority": 2,
      "name": "Bruxo-Cadáver Inumano",
      "en": "Deathlock Wight",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "Bruxo",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 37,
      "hpFormula": "5d8 + 15",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 16,
        "INT": 12,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Arcanismo": 3,
        "Percepção": 4
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Os idiomas que sabia em vida",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em ataques e Percepção visual."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Drenar Vida ou Raio da Cova."
        },
        {
          "name": "Drenar Vida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Necrótico",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Necrótico; TR CON CD 13 ou reduz PV máx. igual ao dano (humanoide morto ergue-se em 24 h como zumbi sob seu controle; máx. 12)."
        },
        {
          "name": "Raio da Cova",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d8+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Mágico à Distância: +5, alcance 18 m. Acerto: 12 (2d8 + 3) Necrótico."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13. À vontade: Armadura Arcana (CA 15), Detectar Magia, Disfarçar-se. 1/dia cada: Imobilizar Pessoa, Medo."
        }
      ],
      "lore": "Bruxo punido por seu patrono, destituído de boa parte de sua magia e condenado à existência miserável de um inumano."
    },
    {
      "id": "mpmm_bulezau",
      "source": "MPMM",
      "priority": 2,
      "name": "Bulezau",
      "en": "Bulezau",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 52,
      "hpFormula": "7d8 + 21",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 17,
        "INT": 8,
        "SAB": 9,
        "CAR": 6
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
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 9",
      "languages": "Abissal, Telepatia 18 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Presença Podre",
          "desc": "Não-demônio que inicie turno a até 9 m faz TR CON CD 13 ou sofre 3 (1d6) Necrótico."
        },
        {
          "name": "Salto Parado",
          "desc": "Salto em distância 6 m e altura 3 m com ou sem impulso."
        },
        {
          "name": "Firmeza nos Pés",
          "desc": "Vantagem em TR FOR e DES contra ficar Caído."
        }
      ],
      "actions": [
        {
          "name": "Rabo Farpado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d12+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Necrótico",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 8 (1d12 + 2) Perfurante mais 4 (1d8) Necrótico; TR CON CD 13 ou contrai doença (Envenenado, repete TR a cada 24 h ou perde 1d8 PV máx.)."
        }
      ],
      "lore": "Infantaria demoníaca com cabeça de cabra coberta de doenças purulentas que personifica a violência cega do Abismo."
    },
    {
      "id": "mpmm_choldrith",
      "source": "MPMM",
      "priority": 2,
      "name": "Choldrith",
      "en": "Choldrith",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "Clérigo",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 12,
        "INT": 11,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 5,
        "Furtividade": 5,
        "Religião": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em TR contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em ataques e Percepção visual."
        },
        {
          "name": "Sentido e Andar na Teia",
          "desc": "Ignora restrições de teias e sabe a localização de qualquer criatura em contato com a mesma teia."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou 6/18 m. Acerto: 5 (1d4 + 3) Perfurante mais 10 (3d6) Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 12. À vontade: Orientação, Taumaturgia. 1/dia cada: Imobilizar Pessoa, Perdição."
        },
        {
          "name": "Teia (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/18 m",
          "desc": "Ataque à Distância: +5 contra criatura Grande ou menor. Acerto: Contida (ação FOR CD 11 ou destruir teia CA 10, 5 PV, Vuln. Fogo)."
        }
      ],
      "bonusActions": [
        {
          "name": "Adaga Espectral (Recarga DC/DL)",
          "desc": "Conjura adaga flutuante a até 18 m por 1 min: ataque mágico +4 a 1,5 m da adaga causando 6 (1d8 + 2) Energia (move 6 m e ataca com Ação Bônus)."
        }
      ],
      "lore": "Casta sacerdotal aracnídea devotada a Lolth que governa e lidera colônias de quitinas no Subterrâneo."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_derro_savant",
      "source": "MPMM",
      "priority": 2,
      "name": "Derro Sábio",
      "en": "Derro Savant",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "Feiticeiro",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 36,
      "hpFormula": "8d6 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 12,
        "INT": 11,
        "SAB": 5,
        "CAR": 14
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 7",
      "languages": "Anão, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Bastão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 1,
          "reach": "1,5 m",
          "dmg": "1d6-1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +1, alcance 1,5 m. Acerto: 2 (1d6 − 1) Concussão."
        },
        {
          "name": "Feixe Cromático",
          "save": "DES CD 12",
          "dmg": "6d6",
          "dmgType": "Radiante",
          "desc": "Linha de 18 m × 1,5 m: TR DES CD 12 ou 21 (6d6) Radiante (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12. À vontade: Mãos Mágicas, Mensagem, Prestidigitação Arcana. 1/dia cada: Escalada de Aranha, Invisibilidade, Sono."
        }
      ],
      "lore": "Líder feiticeiro de um bando derro que manipula fanatismo e feixes cromáticos para guiar sua horda."
    },
    {
      "id": "mpmm_swashbuckler",
      "source": "MPMM",
      "priority": 2,
      "name": "Duelista",
      "en": "Swashbuckler",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "3",
      "ac": 17,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 12,
        "INT": 14,
        "SAB": 11,
        "CAR": 15
      },
      "skills": {
        "Acrobacia": 8,
        "Atletismo": 5,
        "Persuasão": 6
      },
      "senses": "Percepção passiva 10",
      "languages": "Um idioma qualquer (geralmente Comum)",
      "habitats": [
        "Costa",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Defesa Suave",
          "desc": "Sem armadura leve/pesada além de couro nem escudo, inclui modificador de Carisma na CA."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Adaga e dois de Rapieira."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou 6/18 m. Acerto: 6 (1d4 + 4) Perfurante."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Pé Ligeiro",
          "desc": "Realiza a ação Disparada ou Desengajar."
        }
      ],
      "lore": "Espadachim audaz e teatral encontrado entre corsários, piratas e rufiões charmosos."
    },
    {
      "id": "mpmm_duergar_screamer",
      "source": "MPMM",
      "priority": 2,
      "name": "Duergar Gritador",
      "en": "Duergar Screamer",
      "size": "Médio",
      "type": "Constructo",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "3",
      "ac": 15,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 7,
        "CON": 12,
        "INT": 5,
        "SAB": 5,
        "CAR": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 7",
      "languages": "Entende Anão, mas não fala",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Furadeira e usa Grito Sônico."
        },
        {
          "name": "Furadeira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d12+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (1d12 + 4) Perfurante."
        },
        {
          "name": "Grito Sônico",
          "save": "FOR CD 11",
          "dmg": "2d6",
          "dmgType": "Trovão",
          "desc": "Cubo de 4,5 m: TR FOR CD 11 ou 7 (2d6) Trovão e fica Caído."
        }
      ],
      "reactions": [
        {
          "name": "Motor da Dor",
          "desc": "Ao ser acertado por criatura a 1,5 m, faz um ataque de Furadeira contra ela."
        }
      ],
      "lore": "Máquina de guerra e escavação fundida a um duergar que canaliza dor em energia sônica e brocas."
    },
    {
      "id": "mpmm_sword_wraith_warrior",
      "source": "MPMM",
      "priority": 2,
      "name": "Espectro da Espada Guerreiro",
      "en": "Sword Wraith Warrior",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 16,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 17,
        "INT": 6,
        "SAB": 9,
        "CAR": 10
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Inconsciente",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Os idiomas que sabia em vida",
      "habitats": [
        "Planície",
        "Pântano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "45/180 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +3, alcance 45/180 m. Acerto: 5 (1d8 + 1) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Fúria Marcial",
          "desc": "Faz um ataque de Machado de Batalha ou Arco Longo, mas ataques contra ele têm Vantagem até o início do próximo turno."
        }
      ],
      "lore": "Soldado morto-vivo caído em batalhas sem honra que ataca impiedosamente com fúria marcial."
    },
    {
      "id": "mpmm_deep_scion",
      "source": "MPMM",
      "priority": 2,
      "name": "Filho das Profundezas",
      "en": "Deep Scion",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 11,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 16,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "SAB": 3,
        "CAR": 4
      },
      "skills": {
        "Enganação": 6,
        "Furtividade": 3,
        "Intuição": 3,
        "Prestidigitação": 3
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Aquan, Comum, Gíria do Ladrão",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio (Forma Híbrida)",
          "desc": "Pode respirar ar e água na forma híbrida (deslocamento 6 m / natação 12 m)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Machado de Batalha, ou um de Mordida e dois de Garra (forma híbrida)."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Mordida (Forma Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) Perfurante."
        },
        {
          "name": "Garra (Forma Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Guincho Psíquico (Forma Híbrida; Recarga DC/DL)",
          "save": "SAB CD 13",
          "desc": "Criaturas a até 9 m: TR SAB CD 13 ou Atordoadas até o fim do próximo turno; na água, transmite telepaticamente as memórias das últimas 24 h ao seu mestre no mesmo corpo d'água."
        }
      ],
      "bonusActions": [
        {
          "name": "Alterar Forma",
          "desc": "Alterna entre forma humana (9 m) e forma híbrida píscea (6 m, natação 12 m)."
        }
      ],
      "lore": "Náufrago transformado por um kraken ou entidade abissal em espião metamorfo sem empatia."
    },
    {
      "id": "mpmm_giff",
      "source": "MPMM",
      "priority": 2,
      "name": "Giff",
      "en": "Giff",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "3",
      "ac": 16,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 17,
        "INT": 11,
        "SAB": 12,
        "CAR": 12
      },
      "senses": "Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Planar (Espaço Selvagem)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Conhecimento de Armas de Fogo",
          "desc": "Ignora a propriedade recarga de mosquetes e pistolas."
        },
        {
          "name": "Investida com Cabeçada",
          "desc": "Movendo-se 6 m+ em linha reta e terminando a 1,5 m de criatura Grande ou menor: TR FOR CD 14 ou 7 (2d6) Concussão e Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa, Mosquete ou Pistola."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Mosquete",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "12/36 m",
          "dmg": "1d12+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 12/36 m. Acerto: 8 (1d12 + 2) Perfurante."
        },
        {
          "name": "Pistola",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/27 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 9/27 m. Acerto: 7 (1d10 + 2) Perfurante."
        },
        {
          "name": "Granada de Fragmentação (1/Dia)",
          "save": "DES CD 15",
          "dmg": "5d6",
          "dmgType": "Perfurante",
          "desc": "Arremessa até 18 m, esfera de 6 m de raio: TR DES CD 15 ou 17 (5d6) Perfurante (metade em sucesso)."
        }
      ],
      "lore": "Mercenário militarista com cabeça de hipopótamo do Espaço Selvagem, apaixonado por mosquetes, pistolas e pólvora."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_dolphin_delighter",
      "source": "MPMM",
      "priority": 2,
      "name": "Golfinho Encantador",
      "en": "Dolphin Delighter",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "3",
      "ac": 14,
      "hp": 27,
      "hpFormula": "5d8 + 5",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "swim": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 13,
        "CON": 13,
        "INT": 11,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "SAB": 3,
        "CAR": 5
      },
      "skills": {
        "Atuação": 5,
        "Percepção": 3
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 13",
      "languages": "Aquan, Telepatia 36 m",
      "habitats": [
        "Costa",
        "Subaquático",
        "Planar (Faéria)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender a Respiração",
          "desc": "Pode prender a respiração por 20 minutos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada Deslumbrante."
        },
        {
          "name": "Pancada Deslumbrante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão mais 7 (2d6) Psíquico e Cego até o início do próximo turno do golfinho."
        }
      ],
      "bonusActions": [
        {
          "name": "Luz Encantadora (Recarga 5–6)",
          "desc": "Emana luz de 3 m: ele e aliados escolhidos na área ganham 11 (2d10) PV temporários."
        },
        {
          "name": "Salto Feérico",
          "desc": "Teleporta-se até 9 m para espaço desocupado visível, podendo levar 1 criatura a até 1,5 m consigo."
        }
      ],
      "lore": "Golfinho feérico luminoso dos mares da Faéria que canta telepaticamente e salta entre planos com aliados."
    },
    {
      "id": "mpmm_flail_snail",
      "source": "MPMM",
      "priority": 2,
      "name": "Lesma Mangual",
      "en": "Flail Snail",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 16,
      "hp": 52,
      "hpFormula": "5d10 + 25",
      "initBonus": -3,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 17,
        "DES": 5,
        "CON": 20,
        "INT": 3,
        "SAB": 10,
        "CAR": 5
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Concha Antimagia",
          "desc": "Vantagem em TR contra magias e ataques mágicos contra ela têm Desvantagem; quando passa em TR ou ataque mágico de 1º+ círculo erra, explode em 9 m (TR CON CD 15 ou 1d6 Energia por círculo, metade em sucesso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz cinco ataques de Tentáculo Mangual."
        },
        {
          "name": "Tentáculo Mangual",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 5 (1d4 + 3) Concussão."
        },
        {
          "name": "Concha Cintilante (Recarga DC/DL)",
          "save": "SAB CD 15",
          "desc": "Até o fim do próximo turno, emite luz plena 9 m (meia-luz +9 m) e ataques contra ela têm Desvantagem; criaturas na luz plena que a vejam fazem TR SAB CD 15 ou ficam Atordoadas até a luz apagar."
        },
        {
          "name": "Casco Defensivo",
          "desc": "Retrai-se no casco (+4 CA, Contida; emerge como Ação Bônus)."
        }
      ],
      "lore": "Elemental da terra cuja concha antimágica multicolorida vale 5.000 PO e pode ser forjada em escudos bloqueadores de magia."
    },
    {
      "id": "mpmm_leucrotta",
      "source": "MPMM",
      "priority": 2,
      "name": "Leucrota",
      "en": "Leucrotta",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 67,
      "hpFormula": "9d10 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 15,
        "INT": 9,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Enganação": 2,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Gnoll",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Mimetismo",
          "desc": "Imita sons de feras e vozes humanoides (Intuição CD 14 para discernir)."
        },
        {
          "name": "Fedor",
          "desc": "Criatura (exceto gnolls/leucrotas) que inicie turno a até 1,5 m faz TR CON CD 12 ou fica Envenenada até o início do próximo turno (imune 1 h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Cascos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante (em acerto crítico, rola os dados de dano 3x em vez de 2x)."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Coice Evasivo",
          "desc": "Realiza a ação Desengajar imediatamente após um ataque de Cascos."
        }
      ],
      "lore": "Quimera fétida e cruel nascida do icor de Yeenoghu que imita vozes de vítimas para atrair presas a emboscadas."
    },
    {
      "id": "mpmm_illusionist_wizard",
      "source": "MPMM",
      "priority": 2,
      "name": "Mago Ilusionista",
      "en": "Illusionist Wizard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "3",
      "ac": 12,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 13,
        "INT": 16,
        "SAB": 11,
        "CAR": 12
      },
      "saves": {
        "INT": 5,
        "SAB": 2
      },
      "skills": {
        "Arcanismo": 5,
        "História": 5
      },
      "senses": "Percepção passiva 10",
      "languages": "Quaisquer quatro idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Explosão Arcana."
        },
        {
          "name": "Explosão Arcana",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "2d10+3",
          "dmgType": "Psíquico",
          "desc": "Ataque Mágico Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou 36 m. Acerto: 14 (2d10 + 3) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 13. À vontade: Luzes Dançantes, Ilusão Menor, Mãos Mágicas. 2/dia cada: Armadura Arcana (CA 15), Disfarçar-se, Força Espectral, Imagem Maior, Invisibilidade, Montaria Fantasmagórica."
        }
      ],
      "bonusActions": [
        {
          "name": "Deslocação (Recarga 5–6)",
          "desc": "Por 1 min (ou até sofrer dano/incapacitado/desl. 0), projeta ilusão deslocada impondo Desvantagem em ataques contra si."
        }
      ],
      "lore": "Artista ou trapaceiro arcano que distorce luz, som e percepção para enganar inimigos."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_shadow_mastiff_alpha",
      "source": "MPMM",
      "priority": 2,
      "name": "Mastim das Sombras Alfa",
      "en": "Shadow Mastiff Alpha",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 6,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos sob meia-luz ou escuridão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina",
        "Pântano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Consciência Etérea",
          "desc": "Pode ver criaturas e objetos etéreos."
        },
        {
          "name": "Fraqueza à Luz Solar",
          "desc": "Sob luz solar plena, Desvantagem em jogadas de ataque, testes de atributo e salvaguardas."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "save": "FOR CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante; TR FOR CD 13 ou Caído."
        },
        {
          "name": "Uivo Aterrorizante (Recarga 6)",
          "save": "SAB CD 11",
          "desc": "Bestas e Humanoides a até 90 m: TR SAB CD 11 ou Amedrontados por 1 min (repete TR ao fim do turno; imune 24h após passar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Fundir-se às Sombras",
          "desc": "Em meia-luz ou escuridão, fica Invisível até atacar, entrar em luz plena, ficar Incapacitado ou encerrar com Ação Bônus."
        }
      ],
      "lore": "Líder astuto de uma matilha de mastins das sombras cujo uivo paralisa vítimas de terror."
    },
    {
      "id": "mpmm_merrenoloth",
      "source": "MPMM",
      "priority": 2,
      "name": "Merrenoloth",
      "en": "Merrenoloth",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Yugoloth",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 40,
      "hpFormula": "9d8",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 8,
        "DES": 17,
        "CON": 10,
        "INT": 17,
        "SAB": 14,
        "CAR": 11
      },
      "saves": {
        "DES": 5,
        "INT": 5
      },
      "skills": {
        "História": 5,
        "Natureza": 5,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Abissal, Infernal, Telepatia 18 m",
      "habitats": [
        "Costa",
        "Planar (Gehenna / Rio Estige)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Remo e usa Olhar do Medo."
        },
        {
          "name": "Remo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Fogo",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (2d4 + 3) Fogo."
        },
        {
          "name": "Olhar do Medo",
          "save": "SAB CD 13",
          "desc": "Criatura visível a até 18 m: TR SAB CD 13 ou Amedrontada por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 13, sem componentes materiais. À vontade: Detectar Magia, Dissipar Magia, Enfeitiçar Pessoa, Escuridão, Lufada de Vento. 3/dia: Controlar Água."
        }
      ],
      "bonusActions": [
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 18 m."
        }
      ],
      "lairActions": [
        "Impulsionar (Iniciativa 20, comandando navio): deslocamento da embarcação aumenta em 9 m até a próxima iniciativa 20.",
        "Reparar: a embarcação recupera 22 (4d10) PV.",
        "Vendaval: ar a até 18 m do navio vira terreno difícil; criaturas Médias ou menores voando fazem TR FOR CD 13 ou ficam Caídas."
      ],
      "lore": "Barqueiro yugoloth das águas do Rio Estige que torna qualquer navio que comande inafundável e infalível."
    },
    {
      "id": "mpmm_neogi",
      "source": "MPMM",
      "priority": 2,
      "name": "Neogi",
      "en": "Neogi",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 33,
      "hpFormula": "6d6 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 14,
        "INT": 13,
        "SAB": 12,
        "CAR": 15
      },
      "skills": {
        "Intimidação": 4,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dialeto Obscuro, Subcomum",
      "habitats": [
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Fortitude Mental",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado ou Amedrontado e imune a sono mágico."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante mais 14 (4d6) Veneno; TR CON CD 12 ou Envenenado por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (2d4 + 3) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Escravizar (Recarga DC/DL)",
          "save": "SAB CD 14",
          "desc": "Criatura visível a até 9 m: TR SAB CD 14 ou Enfeitiçada por 1 dia (obedece comandos, sem Reações, telepatia 1,5 km; repete TR ao sofrer dano)."
        }
      ],
      "lore": "Aberração de corpo aracnídeo e cabeça de enguia que viaja entre planos escravizando criaturas superiores."
    },
    {
      "id": "mpmm_vampiric_mist",
      "source": "MPMM",
      "priority": 2,
      "name": "Névoa Vampírica",
      "en": "Vampiric Mist",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 30,
      "hpFormula": "4d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 16,
        "INT": 6,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "SAB": 3
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Necrótico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Costa",
        "Floresta",
        "Planície",
        "Montanha",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sentido de Vida",
          "desc": "Sente a localização de criaturas vivas a até 18 m."
        },
        {
          "name": "Proibição",
          "desc": "Não pode entrar em residência sem convite de um ocupante."
        },
        {
          "name": "Forma Nebulosa",
          "desc": "Ocupa o espaço de outras criaturas e passa por qualquer fresta por onde passe ar."
        },
        {
          "name": "Hipersensibilidade à Luz Solar",
          "desc": "Sofre 10 Radiante no início do turno sob sol e tem Desvantagem em ataques e testes."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa dormir nem respirar."
        }
      ],
      "actions": [
        {
          "name": "Drenar Vida",
          "save": "CON CD 13",
          "dmg": "2d6+3",
          "dmgType": "Necrótico",
          "desc": "Criatura viva no seu espaço: TR CON CD 13 ou 10 (2d6 + 3) Necrótico, névoa recupera 10 PV e PV máx. do alvo são reduzidos igualmente até descanso longo."
        }
      ],
      "lore": "Resquício nebuloso sem mente de um vampiro que não conseguiu retornar ao túmulo e drena sangue pelos poros das vítimas."
    },
    {
      "id": "mpmm_ogre_chain_brute",
      "source": "MPMM",
      "priority": 2,
      "name": "Ogro Brutamontes de Corrente",
      "en": "Ogre Chain Brute",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 11,
      "hp": 59,
      "hpFormula": "7d10 + 21",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 8,
        "CON": 16,
        "INT": 5,
        "SAB": 7,
        "CAR": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum, Gigante",
      "habitats": [
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d4+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 9 (2d4 + 4) Concussão."
        },
        {
          "name": "Corrente Esmagadora (Recarga 6)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão; TR CON CD 14 ou Atordoado por 1 min (repete TR ao sofrer dano e ao fim do turno)."
        },
        {
          "name": "Arrastão de Corrente",
          "save": "DES CD 14",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Criaturas a até 3 m: TR DES CD 14 ou 8 (1d8 + 4) Concussão e Caído (metade em sucesso)."
        }
      ],
      "lore": "Ogro de guerra que gira uma pesada corrente com espinhos para varrer e atordoar formações inimigas."
    },
    {
      "id": "mpmm_cave_fisher",
      "source": "MPMM",
      "priority": 2,
      "name": "Pescador das Cavernas",
      "en": "Cave Fisher",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 16,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 14,
        "INT": 3,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 2
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sangue Inflamável",
          "desc": "Com metade ou menos dos PV, ganha Vulnerabilidade a dano de Fogo."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Retrair o Filamento",
          "save": "FOR CD 13",
          "desc": "Alvo Grande ou menor agarrado pelo Filamento Adesivo faz TR FOR CD 13 ou é puxado a até 1,5 m e sofre um ataque de Garra."
        }
      ],
      "bonusActions": [
        {
          "name": "Filamento Adesivo",
          "desc": "Estende fio pegajoso até 18 m (CA 15, 5 PV, imune Psíquico/Veneno): quem tocar fica Agarrado (CD 13 com Desvantagem)."
        }
      ],
      "lore": "Aracnídeo subterrâneo de sangue alcoólico inflamável que fisga presas de tetos de cavernas com filamentos adesivos."
    },
    {
      "id": "mpmm_slithering_tracker",
      "source": "MPMM",
      "priority": 2,
      "name": "Rastreador Rastejante",
      "en": "Slithering Tracker",
      "size": "Médio",
      "type": "Gosma",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 19,
        "CON": 15,
        "INT": 10,
        "SAB": 14,
        "CAR": 11
      },
      "skills": {
        "Furtividade": 8,
        "Sobrevivência": 6
      },
      "vulnerabilities": [
        "Frio",
        "Fogo"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Caído",
        "Cego",
        "Contido",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 12",
      "languages": "Entende os idiomas que sabia em vida, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa",
          "desc": "Vantagem na iniciativa se imóvel; Investigação CD 18 para discernir de uma poça comum."
        },
        {
          "name": "Forma Líquida",
          "desc": "Pode entrar e parar no espaço de inimigos e passar por espaços de 2,5 cm."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Concussão."
        },
        {
          "name": "Sanguessuga",
          "save": "DES CD 13",
          "dmg": "3d10",
          "dmgType": "Necrótico",
          "desc": "Alvo Grande ou menor visível a até 1,5 m: TR DES CD 13 ou Agarrado (CD 13), Contido, sufocando (se não respira água) e sofre 16 (3d10) Necrótico no início de cada turno (metade do dano sofrido pelo rastreador vai ao alvo agarrado; máx. 1)."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Aquática",
          "desc": "Debaixo d'água, realiza Esconder-se com Vantagem."
        }
      ],
      "lore": "Poça semilíquida vingativa criada por ritual sombrio que afoga e drena o sangue de seu alvo."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_arboreal_grappler",
      "source": "ToB",
      "priority": 4,
      "name": "Agarrador Arbóreo",
      "en": "Arboreal Grappler",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "climb": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 16,
        "INT": 6,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Acrobacia": 5,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Braquiação Arborícola",
          "desc": "Não provoca ataques de oportunidade ao sair do alcance escalando."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Tentáculo."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 10 (2d6 + 3) Concussão e Agarrado (CD 13), Contido (2 tentáculos; arrasta alvo Médio ou menor sem perder deslocamento)."
        }
      ],
      "lore": "Primata aberrante de braços tentaculares que caça elfos e viajantes das copas das florestas."
    },
    {
      "id": "tob_alseid_grovekeeper",
      "source": "ToB",
      "priority": 4,
      "name": "Alseíde Guardiã do Bosque",
      "en": "Alseid Grovekeeper",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 71,
      "hpFormula": "13d8 + 13",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 17,
        "CON": 12,
        "INT": 8,
        "SAB": 16,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 5,
        "Natureza": 3,
        "Percepção": 5,
        "Sobrevivência": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Druídico, Élfico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Amiga da Mata",
          "desc": "Em florestas, não deixa rastros e sempre sabe onde fica o norte."
        }
      ],
      "actions": [
        {
          "name": "Cajado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +3 (+5 com Bordão Místico), alcance 1,5 m. Acerto: 4 (1d6 + 1) ou 5 (1d8 + 1) Concussão, ou 7 (1d8 + 3) com Bordão Místico."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Conjuração (Druida 5º nível)",
          "desc": "Sabedoria, CD 13 (+5 ataque). Truques: Arte Druídica, Bordão Místico, Criar Chamas, Orientação. 1º (4): Amizade Animal, Curar Ferimentos, Fogo das Fadas. 2º (3): Esquentar Metal, Mensageiro Animal, Restauração Menor. 3º (2): Convocar Relâmpagos, Dissipar Magia."
        }
      ],
      "lore": "Druida alseíde que canaliza a ira ancestral de seu bosque contra invasores."
    },
    {
      "id": "tob_spire_walker",
      "source": "ToB",
      "priority": 4,
      "name": "Andarilho dos Pináculos",
      "en": "Spire Walker",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 16,
      "hp": 38,
      "hpFormula": "11d4 + 22",
      "initBonus": 4,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 3,
        "DES": 18,
        "CON": 14,
        "INT": 11,
        "SAB": 10,
        "CAR": 14
      },
      "saves": {
        "DES": 7
      },
      "resistances": [
        "Perfurante não mágico"
      ],
      "immunities": [
        "Elétrico",
        "Trovão"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Costa",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Corpo Energizado",
          "desc": "Acertá-lo corpo a corpo com arma metálica causa 5 (1d10) Elétrico ao atacante."
        },
        {
          "name": "Passo da Torre",
          "desc": "Usa 3 m de movimento para teleportar até 9 m para outro pináculo/mastro visível; Vantagem em Acrobacia e TR DES em torres estreitas."
        }
      ],
      "actions": [
        {
          "name": "Dardo Elétrico",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "6/18 m",
          "dmg": "2d8",
          "dmgType": "Elétrico",
          "save": "DES CD 14",
          "desc": "Ataque à Distância: +6, alcance 6/18 m. Acerto: 1 Perfurante + 9 (2d8) Elétrico (4 [1d8] mesmo em erro); criaturas a até 3 m do alvo fazem TR DES CD 14 ou sofrem 9 (2d8) Elétrico (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 12 (+4 ataque), sem componentes materiais. À vontade: Criar Centelhas (como Criar Chamas, dano Elétrico). 3/dia cada: Invisibilidade, Luzes Dançantes, Queda Suave. 1/dia cada: Fogo das Fadas, Onda Trovejante."
        }
      ],
      "lore": "Pequeno feérico tempestuoso apaixonado por cobre, âmbar e relâmpagos que dança sobre torres e mastros de navios."
    },
    {
      "id": "tob_amphiptere",
      "source": "ToB",
      "priority": 4,
      "name": "Anfíptero",
      "en": "Amphiptere",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 15,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "climb": 6,
        "swim": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 17,
        "INT": 2,
        "SAB": 15,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Percepção às Cegas 3 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        },
        {
          "name": "Fúria",
          "desc": "Até dois anfípteros podem ocupar o mesmo espaço, ganhando Vantagem em ataques corpo a corpo enquanto juntos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Ferrão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante mais 10 (3d6) Veneno; TR CON CD 13 ou Envenenado por 1 hora."
        }
      ],
      "lore": "Serpente alada de asas emplumadas e ferrão caudal venenoso que caça em bandos rápidos nas copas."
    },
    {
      "id": "tob_jba_fofi_spider",
      "source": "ToB",
      "priority": 4,
      "name": "Aranha J'ba Fofi",
      "en": "J'ba Fofi Spider",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 18,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 17,
        "CON": 15,
        "INT": 4,
        "SAB": 13,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 5
      },
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Teias Camufladas",
          "desc": "Percepção CD 15 para ver; quem tocar fica Contido (FOR CD 12 ou CA 10, 5 PV, Vuln. Fogo)."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Simbiose de Aranha",
          "desc": "Aranhas comuns não a atacam e ela comanda mentalmente um Enxame de Aranhas acompanhante."
        },
        {
          "name": "Sentido de Teia",
          "desc": "Sente qualquer criatura tocando a mesma teia."
        },
        {
          "name": "Passo da Teia",
          "desc": "Ignora restrições de movimento causadas por teias."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "extraDmg": "5d8 Veneno",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Perfurante mais 22 (5d8) Veneno (TR CON CD 12 metade; a 0 PV fica estável, Envenenado e Paralisado 1 h)."
        }
      ],
      "lore": "Tarântula gigante camuflada com folhas que comanda enxames de aranhas comuns na selva."
    },
    {
      "id": "tob_bagiennik",
      "source": "ToB",
      "priority": 4,
      "name": "Bagienique",
      "en": "Bagiennik",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 18,
        "CON": 16,
        "INT": 9,
        "SAB": 16,
        "CAR": 11
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 18 (4d6 + 4) Cortante."
        },
        {
          "name": "Jato Ácido",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "4,5 m",
          "dmg": "2d10+3",
          "dmgType": "Ácido",
          "save": "DES CD 13",
          "desc": "Ataque à Distância: +6, alcance 4,5 m. Acerto: 14 (2d10 + 3) Ácido e cobre quadrado de 1,5 m de óleo por 3 rodadas (TR DES CD 13 ou Caído)."
        },
        {
          "name": "Óleo Curativo",
          "desc": "Estabiliza moribundo, cura 2d4 + 2 PV ou age como Restauração Menor (alvo faz TR CON CD 13 ou sofre lentidão por 1 min)."
        }
      ],
      "lore": "Aberração pantanosa excêntrica e temperamental coberta de lama que ora cura enfermos, ora os ataca com óleo ácido."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_cactid",
      "source": "ToB",
      "priority": 4,
      "name": "Cactídeo",
      "en": "Cactid",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 76,
      "hpFormula": "8d10 + 32",
      "initBonus": -1,
      "speed": {
        "walk": 1.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 8,
        "CON": 18,
        "INT": 7,
        "SAB": 10,
        "CAR": 9
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Entende Silvestre, mas não fala",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Tentáculo e usa Enrolar."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "4,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 4,5 m. Acerto: 10 (2d6 + 3) Concussão mais 3 (1d6) Perfurante; se Médio ou menor, Agarrado (CD 13), Contido e no início do turno faz TR CON CD 13 ou reduz PV máx. em 3 (1d6) até descanso longo com água (2 tentáculos)."
        },
        {
          "name": "Enrolar",
          "desc": "Puxa cada criatura agarrada 1,5 m em direção ao cactídeo."
        }
      ],
      "reactions": [
        {
          "name": "Saraivada de Espinhos (1/Dia)",
          "save": "DES CD 14",
          "dmg": "6d6",
          "dmgType": "Perfurante",
          "desc": "Ao cair abaixo de 10 PV, dispara espinhos em 3 m: TR DES CD 14 ou 21 (6d6) Perfurante (metade em sucesso)."
        }
      ],
      "lore": "Cacto predador semissenciente do deserto que arrasta presas com raízes-tentáculo para sugar seus fluidos corporais."
    },
    {
      "id": "tob_darakhul_ghoul",
      "source": "ToB",
      "priority": 4,
      "name": "Carniçal Darakhul",
      "en": "Darakhul Ghoul",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 16,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 17,
        "CON": 14,
        "INT": 14,
        "SAB": 12,
        "CAR": 12
      },
      "skills": {
        "Enganação": 3,
        "Furtividade": 5
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Darakhul",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Disfarce de Mestre",
          "desc": "Vantagem em Enganação para se passar por vivo (suprime o Fedor)."
        },
        {
          "name": "Fedor",
          "desc": "Criatura viva que inicie turno a 1,5 m faz TR CON CD 12 ou fica Envenenada até próx. turno (imune 24h após passar)."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Proteção contra Expulsão",
          "desc": "Ele e qualquer outro carniçal a até 9 m têm Vantagem em TR contra expulsar mortos-vivos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz Mordida, Garras e Picareta de Guerra (com escudo, apenas Garras ou Picareta além da Mordida)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 11",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Perfurante; Humanoide faz TR CON CD 11 ou Febre Darakhul."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante; não-morto-vivo faz TR CON CD 12 ou Paralisado 1 min (2+ falhas em Humanoide transmitem Febre Darakhul)."
        },
        {
          "name": "Picareta de Guerra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante."
        }
      ],
      "lore": "Carniçal aristocrático inteligente do Império Subterrâneo capaz de se disfarçar como vivo e infiltrar cidades da superfície."
    },
    {
      "id": "tob_clockwork_huntsman",
      "source": "ToB",
      "priority": 4,
      "name": "Caçador Mecânico",
      "en": "Clockwork Huntsman",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 110,
      "hpFormula": "20d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 12,
        "INT": 4,
        "SAB": 10,
        "CAR": 1
      },
      "saves": {
        "FOR": 5,
        "DES": 4
      },
      "skills": {
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "immunities": [
        "Psíquico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende Comum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Cerne Explosivo",
          "desc": "Ao ser destruído, explode em 1,5 m: TR DES CD 13 ou 10 (3d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Cortante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão."
        },
        {
          "name": "Canhão de Rede",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "1,5/4,5 m",
          "desc": "Alvo Grande ou menor fica Contido por rede ligada a corda de 6 m (ação FOR CD 10 ou 5 Cortante liberta; 4 redes antes de recarregar)."
        }
      ],
      "lore": "Soldado autômato incansável pintado de preto fosco armado com canhão de rede peitoral para capturar fugitivos."
    },
    {
      "id": "tob_millitaur",
      "source": "ToB",
      "priority": 4,
      "name": "Centotauro",
      "en": "Millitaur",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 16,
        "INT": 8,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 4
      },
      "resistances": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Sentido Sísmico 9 m, Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Centotaurês, Comum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Machadinha."
        },
        {
          "name": "Machadinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante mais 2 (1d4) Veneno."
        }
      ],
      "lore": "Miríapode gigante territorial de centenas de patas armado com machadinhas untadas em saliva venenosa."
    },
    {
      "id": "tob_ravenfolk_warrior",
      "source": "ToB",
      "priority": 4,
      "name": "Corveano Guerreiro",
      "en": "Ravenfolk Warrior",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Kenku",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "DES": 5,
        "SAB": 3,
        "CAR": 2
      },
      "skills": {
        "Enganação": 2,
        "Furtividade": 5,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Comum, Dialeto da Pluma, Huggin",
      "habitats": [
        "Floresta",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Mimetismo",
          "desc": "Vantagem em Enganação que envolva mimetismo vocal."
        },
        {
          "name": "Armas Rúnicas",
          "desc": "Sua lança rúnica conta como arma mágica."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lança Rúnica Radiante ou Arco Longo, ou Asas Fantasmagóricas e uma Lança Rúnica."
        },
        {
          "name": "Asas Fantasmagóricas",
          "save": "DES CD 13",
          "desc": "Criaturas a até 1,5 m fazem TR DES CD 13 ou ficam Cegas até o início do próximo turno."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "45/180 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 45/180 m. Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Bicada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Lança Rúnica Radiante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "3 m",
          "dmg": "1d12+1",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Radiante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 3 m. Acerto: 7 (1d12 + 1) Perfurante mais 2 (1d4) Radiante (mágica)."
        }
      ],
      "reactions": [
        {
          "name": "Chamado de Odin",
          "desc": "Pode Desengajar após sofrer ataque que reduza seus PV a 10 ou menos."
        }
      ],
      "lore": "Combatente corveano juramentado armado com lança rúnica encantada pelas runas de Odin."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_flame_dragon_wyrmling",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão das Chamas Filhote",
      "en": "Flame Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 17,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 15,
        "INT": 13,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 4,
        "CON": 4,
        "SAB": 3,
        "CAR": 5
      },
      "skills": {
        "Enganação": 5,
        "Furtividade": 4,
        "Intuição": 3,
        "Percepção": 5,
        "Persuasão": 5
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Comum, Dracônico, Ignan",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d10+1",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 6 (1d10 + 1) Perfurante mais 3 (1d6) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "7d6",
          "dmgType": "Fogo",
          "desc": "Cone de 3 m: TR DES CD 12 ou 24 (7d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Filhote cruel e incendiário de dragão das chamas que adora provocar tragédias diretas."
    },
    {
      "id": "tob_bramble_dryad",
      "source": "ToB",
      "priority": 4,
      "name": "Dríade do Espinho Crepuscular",
      "en": "Bramble Dryad",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 17,
      "hp": 77,
      "hpFormula": "14d8 + 14",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 13,
        "INT": 14,
        "SAB": 15,
        "CAR": 24
      },
      "saves": {
        "CON": 3,
        "SAB": 4
      },
      "skills": {
        "Enganação": 9,
        "Furtividade": 7,
        "Lidar com Animais": 4,
        "Natureza": 6,
        "Percepção": 4,
        "Persuasão": 9
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Silvestre, Umbralês",
      "habitats": [
        "Floresta",
        "Planar (Sombral)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Falar com Feras e Plantas",
          "desc": "Comunica-se livremente com feras e plantas."
        },
        {
          "name": "Passo Arbóreo",
          "desc": "Usa 3 m de movimento para atravessar árvores mortas Grandes+ a até 18 m."
        },
        {
          "name": "Dependentes das Árvores",
          "desc": "Fica Envenenada a mais de 275 m de suas trepadeiras (perde 1d6 CON por dia)."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 6/18 m. Acerto: 7 (1d4 + 5) Perfurante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "45/180 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +7, alcance 45/180 m. Acerto: 9 (1d8 + 5) Perfurante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17, sem componentes materiais. À vontade: Arte Druídica, Luzes Dançantes. 3/dia cada: Emaranhar, Enfeitiçar Pessoa, Invisibilidade, Mísseis Mágicos. 1/dia cada: Bordão Místico, Contramagia, Dissipar Magia, Muralha de Espinhos, Névoa Obscurecente, Pele-Casca, Sugestão."
        }
      ],
      "lore": "Dríade de pele cor de ardósia vinculada a trepadeiras espinhosas em árvores mortas que anima guardiões vegetais."
    },
    {
      "id": "tob_mbielu",
      "source": "ToB",
      "priority": 4,
      "name": "Mbielu",
      "en": "Mbielu",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 15,
      "hp": 95,
      "hpFormula": "10d12 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 16,
        "INT": 2,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Pele Tóxica",
          "desc": "Tocar ou acertá-lo corpo a corpo exige TR CON CD 13 ou Envenenado por 1 min com Desvantagem em TR mentais (INT/SAB/CAR)."
        }
      ],
      "actions": [
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "3d10+4",
          "dmgType": "Concussão",
          "save": "FOR CD 14",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 20 (3d10 + 4) Concussão; TR FOR CD 14 ou Caído."
        }
      ],
      "reactions": [
        {
          "name": "Rolamento",
          "desc": "Se agarrado por criatura Grande, rola sobre ela escapando e causando 20 (3d10 + 4) Concussão."
        }
      ],
      "lore": "Dinossauro herbívoro aquático parente do estegossauro cujas placas dorsais abrigam algas alucinógenas tóxicas."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_stygian_fat_tailed_scorpion",
      "source": "ToB",
      "priority": 4,
      "name": "Escorpião Infernal de Cauda Larga",
      "en": "Stygian Fat-Tailed Scorpion",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 10,
      "hpFormula": "4d4",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 3,
        "DES": 16,
        "CON": 10,
        "INT": 1,
        "SAB": 10,
        "CAR": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e um de Ferroada."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 1 Concussão."
        },
        {
          "name": "Ferroada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "extraDmg": "6d6 Veneno",
          "save": "CON CD 10",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 1 Perfurante + TR CON CD 10 ou 21 (6d6) Veneno e Envenenado até descanso curto/longo (se já envenenado, +1 nível de exaustão; sucesso metade sem envenenar)."
        }
      ],
      "lore": "Pequeno escorpião negro temido até por leões, usado em armadilhas de fosso por seu veneno mortal valiosíssimo."
    },
    {
      "id": "tob_night_scorpion",
      "source": "ToB",
      "priority": 4,
      "name": "Escorpião da Noite",
      "en": "Night Scorpion",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 14,
        "INT": 1,
        "SAB": 9,
        "CAR": 3
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e um de Ferroada."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Concussão e Agarrado (CD 12; 2 garras)."
        },
        {
          "name": "Ferroada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (1d10 + 2) Perfurante; TR CON CD 12 ou 7 (2d6) Veneno e Cego por 1d3 h (metade sem cegar em sucesso; falha por 5+ também Paralisado; repete TR ao fim do turno)."
        }
      ],
      "lore": "Escorpião subterrâneo negro de 2,4 metros com faixa vermelha na cauda cujo veneno cega e paralisa."
    },
    {
      "id": "tob_far_darrig",
      "source": "ToB",
      "priority": 4,
      "name": "Far Darrigue",
      "en": "Far Darrig",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 104,
      "hpFormula": "16d6 + 48",
      "initBonus": 3,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 17,
        "INT": 11,
        "SAB": 15,
        "CAR": 17
      },
      "saves": {
        "DES": 5,
        "CON": 7,
        "CAR": 7
      },
      "skills": {
        "Lidar com Animais": 6,
        "Medicina": 6,
        "Natureza": 4,
        "Percepção": 6,
        "Sobrevivência": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planar (Faéria)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Glaive de Galhada."
        },
        {
          "name": "Glaive de Galhada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 ou 3 m",
          "dmg": "1d10+2",
          "dmgType": "Cortante",
          "save": "FOR CD 13",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 ou 3 m (mágica). Acerto: 7 (1d10 + 2) Cortante; TR FOR CD 13 ou fica Desarmado ou Caído."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13 (+5 ataque), sem componentes materiais. Constante: Arma Mágica (glaive), Falar com Animais. À vontade: Acalmar Emoções, Amizade Animal, Caminhar sobre as Águas, Curar Ferimentos, Detectar Veneno e Doença, Respirar na Água. 3/dia cada: Imobilizar Monstro (feras), Invocar Seres da Floresta, Passos Largos, Pele-Casca, Saltar. 1/dia cada: Comunhão com a Natureza, Indetectável, Movimentação Livre, Passo Arbóreo."
        }
      ],
      "bonusActions": [
        {
          "name": "Manobras da Glaive Encantada",
          "desc": "Ajusta o alcance da glaive entre 1,5 m e 3 m."
        }
      ],
      "lore": "Pequeno pastor feérico de faixa vermelha hostil a conjuradores humanos que empunha uma glaive encantada de galhada."
    },
    {
      "id": "tob_clockwork_beetle_swarm",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria de Besouros Mecânicos",
      "en": "Clockwork Beetle Swarm",
      "size": "Grande",
      "type": "Constructo",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 52,
      "hpFormula": "8d10 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 12,
        "INT": 4,
        "SAB": 12,
        "CAR": 7
      },
      "resistances": [
        "Concussão",
        "Cortante",
        "Perfurante"
      ],
      "immunities": [
        "Fogo",
        "Psíquico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Pode ocupar o mesmo espaço que outra criatura e passar por frestas minúsculas; não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "5d6",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, até 4 criaturas no espaço da fúria. Acerto: 17 (5d6) Perfurante mais 3 (1d6) Veneno."
        }
      ],
      "lore": "Nuvem zumbidora de quase mil besouros mecânicos livres de seus criadores."
    },
    {
      "id": "tob_prismatic_beetle_swarm",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria de Besouros Prismáticos",
      "en": "Swarm of Prismatic Beetles",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "burrow": 1.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 3,
        "DES": 16,
        "CON": 12,
        "INT": 1,
        "SAB": 13,
        "CAR": 2
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 3
      },
      "resistances": [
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
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 9 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Pode ocupar o mesmo espaço que outra criatura e passar por frestas minúsculas; não recupera PV nem ganha PV temporários."
        },
        {
          "name": "Carapaça Brilhante",
          "desc": "Em luz plena, quem olhar a até 9 m faz TR SAB CD 13 ou fica Cego até fim do próx. turno (falha por 5+ cai Inconsciente; Vantagem em meia-luz; pode desviar o olhar)."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "4d4",
          "dmgType": "Perfurante",
          "extraDmg": "4d4 Veneno",
          "save": "CON CD 11",
          "desc": "Ataque Corpo a Corpo: +5, alvo no espaço da fúria. Acerto: 10 (4d4) Perfurante (5 [2d4] com ≤50% PV) + 10 (4d4) Veneno e Eufórico por 1d4 rodadas (Desv. em salvaguardas; TR CON CD 11 metade sem euforia)."
        }
      ],
      "lore": "Enxame carnívoro de besouros multicoloridos das selvas que hipnotiza presas com reflexos de arco-íris."
    },
    {
      "id": "tob_sluagh_swarm",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria de Esluagues",
      "en": "Sluagh Swarm",
      "size": "Médio",
      "type": "Elemental",
      "tag": "Enxame de Miúdos",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 54,
      "hpFormula": "12d8",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 11,
        "INT": 6,
        "SAB": 13,
        "CAR": 13
      },
      "skills": {
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Frio",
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
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Pode ocupar o mesmo espaço que outra criatura e passar por frestas minúsculas; não recupera PV nem ganha PV temporários."
        },
        {
          "name": "Fraqueza pela Luz Solar",
          "desc": "Sob sol, Desvantagem em ataques, testes e salvaguardas."
        }
      ],
      "actions": [
        {
          "name": "Toque Necrótico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "8d6",
          "dmgType": "Frio",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alvo no espaço da fúria. Acerto: 28 (8d6) Frio (14 [4d6] com ≤50% PV); TR CON CD 13 ou incapaz de recuperar PV até passar no TR ao fim do turno (ou Restauração Maior)."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou sombras, realiza Esconder-se."
        }
      ],
      "lore": "Bando voador de pequenos seres pálidos sem pernas que sussurram terrores e congelam o sangue de suas vítimas."
    },
    {
      "id": "tob_thursir_giant",
      "source": "ToB",
      "priority": 4,
      "name": "Gigante Thursir",
      "en": "Thursir Giant",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 18,
        "INT": 13,
        "SAB": 15,
        "CAR": 11
      },
      "saves": {
        "CON": 6
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Anão, Comum, Gigante",
      "habitats": [
        "Ártico",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Estômago de Aço",
          "desc": "Vantagem contra qualquer efeito que imponha Envenenado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Martelo de Guerra."
        },
        {
          "name": "Martelo de Guerra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "12/49 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +6, alcance 12/49 m. Acerto: 15 (2d10 + 4) Concussão."
        },
        {
          "name": "Sangue Rúnico (3/Dia)",
          "desc": "Inscreve runas na arma por 1 h ou 3 golpes: +4 (1d8) Elétrico e bloqueia Reações do alvo até o próximo turno."
        }
      ],
      "lore": "Gigante ferreiro de barbas ruivas trançadas que forja máquinas de guerra sob montanhas congeladas e grava runas elétricas nos martelos."
    },
    {
      "id": "tob_gnoll_havoc_runner",
      "source": "ToB",
      "priority": 4,
      "name": "Gnoll Propagador do Caos",
      "en": "Gnoll Havoc Runner",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Gnoll",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 14,
        "INT": 8,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Gnoll",
      "habitats": [
        "Deserto",
        "Planície",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Ataques Massacrantes",
          "desc": "Se atacar duas criaturas no mesmo turno, a primeira sofre Desvantagem nos ataques até fim do próximo turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Machado de Batalha."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) ou 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Trote Relâmpago",
          "desc": "Realiza Correr ou Desengajar."
        }
      ],
      "lore": "Saqueador gnoll veloz que identifica instantaneamente os itens mais valiosos de caravanas em meio ao caos."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_goat_man",
      "source": "ToB",
      "priority": 4,
      "name": "Homem-Cabra",
      "en": "Goat-Man",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 14,
        "INT": 10,
        "SAB": 13,
        "CAR": 8
      },
      "saves": {
        "DES": 4
      },
      "skills": {
        "Acrobacia": 4,
        "Atletismo": 6,
        "Furtividade": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Comum, Gigante e Trolleano, mas não fala",
      "habitats": [
        "Floresta",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Cabeçada",
          "desc": "Movendo 3 m+ em linha reta e acertando Pancada, alvo faz TR FOR CD 14 ou fica Atordoado e Caído por 1 rodada (permite Mordida como Ação Bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Pancada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão."
        }
      ],
      "lore": "Humanoide amaldiçoado de cascos fendidos e chifres de carneiro que guarda cultos sombrios do Bode Negro."
    },
    {
      "id": "tob_imy_ut_ushabti",
      "source": "ToB",
      "priority": 4,
      "name": "Imy-Ut Ushabti",
      "en": "Imy-Ut Ushabti",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 15,
        "INT": 6,
        "SAB": 10,
        "CAR": 5
      },
      "saves": {
        "SAB": 2
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum (Nuriano Antigo)",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 5 PV no início do turno se tiver ao menos 1 PV."
        },
        {
          "name": "Bandagens Rasgadas",
          "desc": "Tocar ou causar Cortante/Perfurante a 1,5 m exige TR DES CD 12 ou besouros causam 3 (1d6) Perfurante/turno (ação DES CD 12 ou dano em área remove)."
        }
      ],
      "actions": [
        {
          "name": "Espada Grande Cerimonial",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante; TR CON CD 13 ou sofre 5 (2d4) Veneno no início de cada turno (repete TR ao fim do turno)."
        },
        {
          "name": "Vômito de Fúria (1/Dia)",
          "desc": "Rasga as ataduras libertando um Enxame de Escaravelhos (como Enxame de Insetos com Mordidas +3, 4d4 [ou 2d4] Perfurante + TR CON CD 13 ou 2d4 Veneno/turno)."
        }
      ],
      "lore": "Guardião funerário devotado cujo corpo enfaixado abriga uma colônia consciente de escaravelhos carnívoros."
    },
    {
      "id": "tob_jaculus",
      "source": "ToB",
      "priority": 4,
      "name": "Jáculo",
      "en": "Jaculus",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 18,
      "hp": 65,
      "hpFormula": "10d6 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "climb": 6,
        "fly": 3
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 17,
        "INT": 13,
        "SAB": 13,
        "CAR": 13
      },
      "saves": {
        "FOR": 4,
        "DES": 6,
        "CON": 5,
        "SAB": 3,
        "CAR": 3
      },
      "skills": {
        "Acrobacia": 6,
        "Furtividade": 6,
        "Percepção": 3
      },
      "resistances": [
        "Ácido",
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Cabeça de Lança",
          "desc": "Movendo 3 m+ em linha reta antes da Mandíbula causa +4 (1d8) Perfurante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mandíbula e um de Garras."
        },
        {
          "name": "Mandíbula",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d4 + 2) Perfurante (+4 [1d8] se moveu 3 m+ em linha reta)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 11 (2d6 + 2) Cortante."
        }
      ],
      "lore": "Pequeno dragão emplumado saltador (cobra-azagaia) que arma planos astutos em bando para roubar joias de mercadores."
    },
    {
      "id": "tob_monolith_footman",
      "source": "ToB",
      "priority": 4,
      "name": "Lacaio Monolítico",
      "en": "Monolith Footman",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 60,
      "hpFormula": "8d10 + 16",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 14,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Élfico, Umbralês",
      "habitats": [
        "Planar (Faéria / Sombral)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Destituição Flagrante",
          "desc": "Em corte/castelo feérico, acerto de espada força TR CAR CD 10 ou substitui alvo por dublê ilusório deixando o original Invisível e Paralisado."
        },
        {
          "name": "Construção Simples",
          "desc": "Destruído instantaneamente ao sofrer um acerto crítico."
        }
      ],
      "actions": [
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Frio ou Fogo",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante mais 9 (2d8) Frio ou Fogo."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Frio ou Fogo",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Concussão mais 9 (2d8) Frio ou Fogo."
        }
      ],
      "lore": "Armadura de desfile ornamentada que serve às cortes dos feéricos das sombras, mas se estilhaça com um único acerto crítico."
    },
    {
      "id": "tob_mindrot_thrall",
      "source": "ToB",
      "priority": 4,
      "name": "Lacaio da Mente Pútrida",
      "en": "Mindrot Thrall",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 17,
        "INT": 11,
        "SAB": 14,
        "CAR": 6
      },
      "saves": {
        "CON": 5
      },
      "resistances": [
        "Concussão e Perfurante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Sentido Sísmico 9 m; Percepção passiva 12",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura Fúngica",
          "desc": "Iniciar turno a até 1,5 m exige TR CON CD 13 ou infecção por Esporos de Mente Pútrida."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Cortante."
        },
        {
          "name": "Sopro Ácido (Recarga 4–6)",
          "save": "DES CD 13",
          "dmg": "8d8",
          "dmgType": "Ácido",
          "desc": "Cone de 4,5 m: TR DES CD 13 ou 36 (8d8) Ácido e infectado por Esporos de Mente Pútrida (metade sem infectar em sucesso; doença causa 2d8 Ácido reduzindo PV máx. por descanso longo e transforma mortos em novos lacaios)."
        }
      ],
      "lore": "Hospedeiro consciente mas paralisado dominado de dentro para fora por um fungo parasita extraplanar coberto de bolhas de esporos."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_mahoru",
      "source": "ToB",
      "priority": 4,
      "name": "Mahoru",
      "en": "Mahoru",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 15,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "swim": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 19,
        "CON": 14,
        "INT": 3,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Audição e Olfato Aguçados / Frenesi de Sangue",
          "desc": "Vantagem em Percepção (audição/olfato) e em ataques corpo a corpo contra criaturas feridas."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 20 (3d10 + 4) Cortante (crítico: TR FOR CD 14 ou amputa um membro)."
        },
        {
          "name": "Rugido",
          "save": "SAB CD 14",
          "desc": "Criaturas a até 9 m que ouçam: TR SAB CD 14 ou Amedrontadas até fim do próx. turno (falha por 5+ também Paralisadas; imune 24h após passar)."
        }
      ],
      "lore": "Predador ártico híbrido de orca e foca que quebra placas de gelo sob viajantes e dilacera membros com mandíbulas serrilhadas."
    },
    {
      "id": "tob_mirager",
      "source": "ToB",
      "priority": 4,
      "name": "Miraga",
      "en": "Mirager",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 14,
        "CAR": 20
      },
      "skills": {
        "Atuação": 9,
        "Enganação": 7,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão."
        },
        {
          "name": "Beijo Sedento",
          "dmg": "6d6",
          "dmgType": "Necrótico",
          "desc": "Acerta automaticamente alvo Enfeitiçado, Agarrado ou Incapacitado: 21 (6d6) Necrótico (Percepção CD 15 nota) e ganha efeito de Heroísmo por 1 min."
        },
        {
          "name": "Dança Cativante (Recarga Descanso Curto, Humanoide)",
          "save": "SAB CD 15",
          "desc": "Humanoides a até 6 m (Desv. no TR): TR SAB CD 15 ou Atordoados 1d4 rodadas e Enfeitiçados 1 min (imune 24h após passar)."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre forma de areia e humanoide belo Pequeno ou Médio."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. 3/dia: Enfeitiçar Pessoa. 1/dia cada: Sugestão, Terreno Alucinatório (criaturas a 36 m fazem TR SAB CD 15 ou ficam Cativadas pela miragem)."
        }
      ],
      "lore": "Feérico metamorfo feito de areia do deserto que atrai viajantes com miragens e danças para drenar todos os fluidos com seu beijo."
    },
    {
      "id": "tob_venomous_mummy",
      "source": "ToB",
      "priority": 4,
      "name": "Múmia Venenosa",
      "en": "Venomous Mummy",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 11,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 8,
        "CON": 15,
        "INT": 7,
        "SAB": 10,
        "CAR": 14
      },
      "saves": {
        "SAB": 2
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Todos os que conhecia em vida",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Veneno de Selket",
          "desc": "Contato físico direto impõe TR CON CD 12 ou maldição Veneno de Selket."
        },
        {
          "name": "Fumaça Tóxica",
          "desc": "Ao sofrer dano de Fogo, cria nuvem de 3 m por 1 rodada causando 14 (4d6) Veneno (TR CON CD 12 metade)."
        }
      ],
      "actions": [
        {
          "name": "Punho Venenoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Necrótico",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Concussão mais 10 (3d6) Necrótico; TR CON CD 12 ou maldição Veneno de Selket (3 [1d6] Veneno a cada 10 min até Remover Maldição)."
        }
      ],
      "lore": "Guardiã vingativa embebida em toxinas sagradas de Selket cujas ataduras liberam nuvem tóxica se incendiadas."
    },
    {
      "id": "tob_pombero",
      "source": "ToB",
      "priority": 4,
      "name": "Pombero",
      "en": "Pombero",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 16,
        "INT": 8,
        "SAB": 10,
        "CAR": 14
      },
      "skills": {
        "Atletismo": 5,
        "Furtividade": 5,
        "Prestidigitação": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Fala Feral / Membros Retorcidos",
          "desc": "Fala e imita qualquer fera; espreme-se por frestas de um pássaro Miúdo."
        },
        {
          "name": "Ataque Furtivo (1/Turno) / Passo Leve",
          "desc": "+7 (2d6) de dano com Vantagem ou aliado adjacente; Vantagem em Furtividade em florestas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Toque Enfeitiçador (se disponível) e faz dois ataques de Punho."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Concussão e Agarrado (CD 13)."
        },
        {
          "name": "Toque Enfeitiçador (Recarga 5–6)",
          "save": "SAB CD 12",
          "desc": "Criatura a 1,5 m: TR SAB CD 12 ou Enfeitiçada 10 min (termina com dano; máx. 1 alvo)."
        },
        {
          "name": "Invisibilidade",
          "desc": "Fica Invisível até atacar ou encerrar como Ação Bônus."
        }
      ],
      "lore": "Feérico furtivo de pés peludos e membros elásticos que rouba quinquilharias e pune quem mata pássaros ou derruba árvores."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_wolf_reaver_dwarf",
      "source": "ToB",
      "priority": 4,
      "name": "Anão Lobo Ceifador",
      "en": "Wolf Reaver Dwarf",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Caótico",
      "cr": "3",
      "ac": 16,
      "hp": 76,
      "hpFormula": "9d8 + 36",
      "initBonus": 1,
      "speed": {
        "walk": 11
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 19,
        "INT": 9,
        "SAB": 11,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 6,
        "Intimidação": 1
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Anão, Comum",
      "habitats": [
        "Ártico",
        "Montanha",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Sentido de Perigo / Resistência Anã / Imprudente",
          "desc": "Vantagem em TR DES visíveis e contra veneno; pode atacar corpo a corpo com Vantagem dando Vantagem contra si até o próximo turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo ou dois à distância."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d8 + 4) Cortante."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) ou 8 (1d8 + 4) Perfurante."
        }
      ],
      "lore": "Saqueador anão imprudente vestido em peles de lobo que luta em matilha buscando glória e espólios."
    },
    {
      "id": "tob_elvish_veteran_archer",
      "source": "ToB",
      "priority": 4,
      "name": "Elfa Arqueira Veterana",
      "en": "Elvish Veteran Archer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 77,
      "hpFormula": "14d8 + 14",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 12,
        "INT": 11,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Furtividade": 5,
        "Natureza": 2,
        "Percepção": 5,
        "Sobrevivência": 3
      },
      "senses": "Percepção passiva 15",
      "languages": "Comum, Élfico",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Ancestralidade Feérica / Sentidos Aguçados",
          "desc": "Vantagem em TR contra Enfeitiçado, imune a sono mágico; Vantagem em Percepção (audição/visão) e para rastrear feras."
        },
        {
          "name": "Viajante Furtiva / Ataque Surpresa",
          "desc": "Usa Furtividade em ritmo normal; +7 (2d6) de dano contra alvo surpreendido na 1ª rodada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo ou três ataques à distância."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante (mágica)."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "45/180 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante (mágico)."
        },
        {
          "name": "Saraivada (Recarga 6)",
          "desc": "Faz um ataque à distância contra cada inimigo a até 3 m de um ponto visível."
        }
      ],
      "lore": "Caçadora furtiva élfica capaz de disparar saraivadas mortais de flechas mágicas das copas das árvores."
    },
    {
      "id": "tob_bearfolk",
      "source": "ToB",
      "priority": 4,
      "name": "Urseano",
      "en": "Bearfolk",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Urseano",
      "alignment": "Caótico e Bom",
      "cr": "3",
      "ac": 14,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 16,
        "INT": 8,
        "SAB": 12,
        "CAR": 9
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Gigante",
      "habitats": [
        "Ártico",
        "Floresta",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Machado de Batalha, um de Martelo de Guerra e uma Mordida."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Martelo de Guerra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Concussão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi (1/Descanso)",
          "desc": "Por 1 min: resistência a Concussão/Cortante/Perfurante e Vantagem em ataques (ataques contra ele também têm Vantagem)."
        }
      ],
      "lore": "Guerreiro nortenho corpulento de cabeça ursina leal ao Rei Urso, jovial nas festividades e explosivo em batalha."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_apaxrusl",
      "source": "ToB2",
      "priority": 5,
      "name": "Apaxrusl",
      "en": "Apaxrusl",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 13,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 13,
        "CON": 16,
        "INT": 9,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 3
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 8",
      "languages": "Abissal e um idioma do criador",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Deslizar na Terra / Constructo Ínfero",
          "desc": "Escava terra/rocha natural sem perturbar; conta também como Corruptor para efeitos divinos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada (acertar ambos no mesmo alvo o deixa Cego por 1 min ou até ação para limpar os olhos)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d8 + 3) Concussão."
        },
        {
          "name": "Areias Ardentes (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "3d6",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Fogo",
          "desc": "Raio 3 m: TR CON CD 13 ou 10 (3d6) Cortante + 10 (3d6) Fogo (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Areias Movediças",
          "desc": "Ao sofrer dano, rola 1d12 e reduz o dano sofrido por esse valor."
        }
      ],
      "lore": "Cadáver fundido à areia do deserto e almas condenadas usado por necromantes e por Tarkun para comandar mortos-vivos."
    },
    {
      "id": "tob2_catscratch",
      "source": "ToB2",
      "priority": 5,
      "name": "Arranhadura-Felina",
      "en": "Catscratch",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 76,
      "hpFormula": "8d12 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 17,
        "INT": 3,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Nove Vidas (Recarga Descanso Curto) / Bote",
          "desc": "Ao cair a 0 PV fica com 9 PV; mover 6 m+ antes de acertar Garras exige TR FOR CD 14 ou Caído (permite Mordida como Ação Bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante; TR CON CD 13 ou Envenenado 1 h (felinos e humanoides felinos contraem Fuga da Arranhadura-Felina: 3 dias para virar novo monstro)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d4 + 4) Cortante."
        },
        {
          "name": "Vômito (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "3d6",
          "dmgType": "Veneno",
          "desc": "Cone de 4,5 m: TR CON CD 13 ou 10 (3d6) Veneno e felinos contraem a infecção (metade sem infectar em sucesso)."
        }
      ],
      "lore": "Gato infectado por bactéria do Vazio que incha instantaneamente em um gigante furioso quando irritado."
    },
    {
      "id": "tob2_bleakheart",
      "source": "ToB2",
      "priority": 5,
      "name": "Coração Sombrio",
      "en": "Bleakheart",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 16
      },
      "skills": {
        "Persuasão": 5,
        "Furtividade": 6
      },
      "resistances": [
        "Frio",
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Indiscernível nas Sombras / Fraqueza à Luz Solar",
          "desc": "Invisível em meia-luz ou escuridão; Desvantagem em ataques, testes e TR sob sol."
        }
      ],
      "actions": [
        {
          "name": "Toque Desolador",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "3d6",
          "dmgType": "Psíquico",
          "desc": "Acerto: 10 (3d6) Psíquico."
        },
        {
          "name": "Roubar Alegria (Recarga 5–6)",
          "save": "SAB CD 13",
          "desc": "Criaturas escolhidas a 6 m (Desv. se feridas por Toque Desolador no último min): TR SAB CD 13 ou perdem 1d4 CAR até descanso longo (0 CAR leva à morte e ergue novo Coração Sombrio em 1d4 h)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Detectar Pensamentos, Ilusão Menor. 3/dia: Disfarçar-se."
        }
      ],
      "bonusActions": [
        {
          "name": "Entrada Silenciosa (3/Dia)",
          "desc": "Destranca silenciosamente uma fechadura mundana a até 3 m."
        }
      ],
      "lore": "Espírito de artista fracassado que espreita tavernas e teatros em sombras turvas para roubar a alegria dos felizes."
    },
    {
      "id": "tob2_brimstone_locusthound",
      "source": "ToB2",
      "priority": 5,
      "name": "Cão-Gafanhoto de Enxofre",
      "en": "Brimstone Locusthound",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 17,
        "INT": 3,
        "SAB": 9,
        "CAR": 6
      },
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Colina",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura Fumacenta / Névoa de Fumaça",
          "desc": "Raio 3 m de fumaça: entrar/iniciar turno exige TR CON CD 13 ou Cego até fim do turno (imune 24h após passar); ataques à distância contra ele rolam 1d6 (4–5 Desv., 6 erra automaticamente)."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (1d8 + 4) Cortante."
        },
        {
          "name": "Cuspe Pegajoso",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "dmg": "2d6+2",
          "dmgType": "Ácido",
          "save": "DES CD 13",
          "desc": "Acerto: 9 (2d6 + 2) Ácido; TR DES CD 13 ou Contido até fim do próx. turno."
        }
      ],
      "lore": "Híbrido alado de lobo e gafanhoto envolto em fumaça sufocante que desvia projéteis e cega inimigos próximos."
    },
    {
      "id": "tob2_alpha_fish",
      "source": "ToB2",
      "priority": 5,
      "name": "Peixe Alfa",
      "en": "Alpha Fish",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 59,
      "hpFormula": "7d10 + 21",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "swim": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 16,
        "INT": 1,
        "SAB": 10,
        "CAR": 12
      },
      "skills": {
        "Intimidação": 5,
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Respiração Aquática / Agressivo Demais",
          "desc": "Respira só na água; falha automaticamente contra ilusões e ataca tudo que pareça ameaça."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Abrir Barbatanas e faz duas Cabeçadas."
        },
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão."
        },
        {
          "name": "Abrir Barbatanas",
          "save": "SAB CD 13",
          "desc": "Parece Enorme até o próx. turno; criaturas a 9 m que o vejam fazem TR SAB CD 13 ou Amedrontadas 1 min (imune 24h após passar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi Defensivo",
          "desc": "Com metade dos PV ou menos, faz uma Cabeçada extra."
        }
      ],
      "lore": "Peixe territorial do tamanho de um bote de escamas iridescentes muito cobiçadas como componentes de magia de ilusão e encantamento."
    },
    {
      "id": "tob2_bloodsapper",
      "source": "ToB2",
      "priority": 5,
      "name": "Sugar-Sangue",
      "en": "Bloodsapper",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 16,
        "INT": 5,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "CON": 5
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Faro de Sangue",
          "desc": "Fareja sangue a 72 m; Vantagem em Percepção/Sobrevivência para rastrear criaturas feridas."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Língua Drenante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "4,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante e gruda (drena 12 [2d8 + 3] PV/turno até drenar 25 PV; ação FOR CD 14 ou cortar língua [CA 12, 20 PV] solta)."
        },
        {
          "name": "Sopro Sanguinolento (Recarga: drenar 25 PV)",
          "save": "CON CD 13",
          "dmg": "4d6",
          "dmgType": "Ácido",
          "desc": "Cone de 4,5 m: TR CON CD 13 ou 14 (4d6) Ácido e Envenenado 1 min (metade sem envenenar em sucesso)."
        }
      ],
      "lore": "Aberração canina sem pelos com enorme bolsa na garganta e língua-espigão que fareja sangue a 72 m."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_chill_haunt",
      "source": "ToB2",
      "priority": 5,
      "name": "Assombração Gélida",
      "en": "Chill Haunt",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 14,
        "INT": 8,
        "SAB": 16,
        "CAR": 13
      },
      "skills": {
        "Acrobacia": 5
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Fogo",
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
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Ártico",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Criofobia / Absorção de Fogo",
          "desc": "Dano de Frio não fere mas exige TR SAB CD 13 ou Amedrontada 1 min (ignora imunidade); dano de Fogo a cura igualmente."
        }
      ],
      "actions": [
        {
          "name": "Toque Arrepiante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Frio",
          "extraDmg": "1d6 Necrótico",
          "save": "CON CD 12",
          "desc": "Acerto: 10 (2d6 + 3) Frio + 3 (1d6) Necrótico; TR CON CD 12 ou sofre 3 (1d6) Frio/turno até passar no TR ou sofrer dano de Fogo."
        }
      ],
      "lore": "Espírito de quem morreu congelado que absorve fogo como cura, teme frio e só descansa se acolhido diante de uma lareira com cobertores."
    },
    {
      "id": "tob2_crocotta",
      "source": "ToB2",
      "priority": 5,
      "name": "Crocotta",
      "en": "Crocotta",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 14,
        "INT": 8,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "resistances": [
        "Concussão/Perfurante/Cortante por armas de metal"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Comum",
      "habitats": [
        "Planície",
        "Deserto",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Mimetismo / Bote",
          "desc": "Imita vozes/sons (Intuição CD 13); mover 6 m+ antes de Garra força TR FOR CD 13 ou Caído (Mordida como Ação Bônus)."
        },
        {
          "name": "Olhar Paralisante",
          "desc": "Iniciar turno a 9 m olhando seus olhos exige TR CON CD 13 ou Paralisado até próx. turno (caninos são imunes; lobisomens têm Vantagem; pode desviar o olhar)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) Cortante."
        }
      ],
      "lore": "Hiena leonina de boca rasgada até as orelhas que imita vozes pedindo socorro e paralisa vítimas com olhos de gema oracular."
    },
    {
      "id": "tob2_imperial_dragon_wyrmling",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragão Imperial Filhote",
      "en": "Imperial Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 17,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "fly": 18,
        "swim": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 17,
        "INT": 14,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "DES": 3,
        "CON": 5,
        "SAB": 3,
        "CAR": 4
      },
      "skills": {
        "Intuição": 3,
        "Percepção": 5,
        "Furtividade": 3
      },
      "immunities": [
        "Elétrico",
        "Trovão"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Dracônico",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "4d10",
          "dmgType": "Elétrico",
          "desc": "Linha de 9 m × 1,5 m: TR DES CD 13 ou 22 (4d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata (1/Dia)",
          "desc": "Conjura Névoa Obscurecente (Carisma, sem componentes materiais)."
        }
      ],
      "lore": "Filhote serpentino voador de dragão imperial já capaz de respirar na água e lançar raios."
    },
    {
      "id": "tob2_corpse_worm",
      "source": "ToB2",
      "priority": 5,
      "name": "Verme Cadavérico",
      "en": "Corpse Worm",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 76,
      "hpFormula": "8d10 + 32",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 19,
        "INT": 1,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante, Agarrado (CD 13), Contido e TR CON CD 12 ou doença (Envenenado perdendo 5 [1d10] PV máx./dia até cura)."
        },
        {
          "name": "Engolir",
          "desc": "Morde alvo Médio ou menor agarrado engolindo-o (máx. 1): Cego, Contido, Cobertura Total, 10 (3d6) Ácido/turno (20+ dano interno exige TR CON CD 12 para não regurgitar)."
        }
      ],
      "reactions": [
        {
          "name": "Regurgitar (Recarga 5–6)",
          "save": "CON CD 14",
          "desc": "Ao sofrer ataque a 3 m, vomita no atacante (TR CON CD 14 ou Envenenado 1 min; se tiver alvo engolido faz TR CON CD 14 ou cospe-o causando 7 [2d6] Ácido em ambos)."
        }
      ],
      "lore": "Verme inchado de mandíbula dupla que devora carniça nas cavernas, ignora mortos-vivos e regurgita ácido quando ferido."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_cave_drake",
      "source": "ToB2",
      "priority": 5,
      "name": "Draco das Cavernas",
      "en": "Cave Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 13,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 18,
        "INT": 6,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4,
        "Sobrevivência": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 13",
      "languages": "Dracônico",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Emboscador / Camuflagem em Pedra",
          "desc": "Vantagem na 1ª rodada contra surpreendidos; Vantagem em Furtividade em terreno rochoso."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) Cortante."
        },
        {
          "name": "Cuspe Cegante (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9 m",
          "save": "CON CD 13",
          "desc": "Acerto: Envenenado por 1 min e TR CON CD 13 ou Cego enquanto envenenado."
        }
      ],
      "lore": "Predador subterrâneo solitário de escamas cor de pedra que usa tesouros brilhantes como isca e embosca presas do teto com veneno cegante."
    },
    {
      "id": "tob2_kelp_drake",
      "source": "ToB2",
      "priority": 5,
      "name": "Draco de Algas",
      "en": "Kelp Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "swim": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 16,
        "INT": 7,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 3,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Dracônico",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio Limitado",
          "desc": "Respira ar e água, mas precisa submergir a cada 6 h."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garra (acertar ambos no mesmo alvo permite Rolamento Mortal)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Rolamento Mortal (Na Água)",
          "save": "CON CD 13",
          "dmg": "2d6",
          "dmgType": "Cortante",
          "desc": "Alvo Médio ou menor na água a 1,5 m: TR CON CD 13 ou 7 (2d6) Cortante e Atordoado até fim do próx. turno (metade sem atordoar)."
        },
        {
          "name": "Bile Aprisionadora (Recarga 6)",
          "save": "DES CD 13",
          "dmg": "4d6",
          "dmgType": "Ácido",
          "desc": "Linha de 9 m × 1,5 m: TR DES CD 13 ou 14 (4d6) Ácido e Contido em algas 1 min (FOR CD 13 ou destruir [CA 10, 3 PV] liberta)."
        }
      ],
      "bonusActions": [
        {
          "name": "Agressivo",
          "desc": "Move seu deslocamento em direção a um inimigo visível."
        }
      ],
      "lore": "Draco marinho necrófago que segue o rastro de monstros oceânicos para saquear naufrágios e emboscar náufragos."
    },
    {
      "id": "tob2_fane_spirit",
      "source": "ToB2",
      "priority": 5,
      "name": "Espírito do Santuário",
      "en": "Fane Spirit",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Qualquer Leal",
      "cr": "3",
      "ac": 13,
      "hp": 52,
      "hpFormula": "7d8 + 21",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 16,
        "INT": 10,
        "SAB": 18,
        "CAR": 17
      },
      "saves": {
        "SAB": 6
      },
      "skills": {
        "Enganação": 5,
        "Religião": 4
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Necrótico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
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
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Véu dos Vivos",
          "desc": "De dia parece vivo (FOR 10, sem Incorpóreo/Toque do Esquecimento); ao pôr do sol ou sofrer dano revela forma morta-viva (testemunhas: TR SAB CD 13 ou Amedrontadas 1 turno)."
        }
      ],
      "actions": [
        {
          "name": "Toque do Esquecimento",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Psíquico",
          "save": "SAB CD 13",
          "desc": "Acerto: 12 (2d8 + 3) Psíquico; TR SAB CD 13 ou esquece os últimos 5 minutos (como Modificar Memória)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 14 (+6 ataque), sem componentes materiais. À vontade: Toque Necrótico, Poupar os Moribundos. 3/dia cada: Curar Ferimentos, Infligir Ferimentos, Escudo da Fé. 1/dia cada: Augúrio, Imobilizar Pessoa, Restauração Menor."
        }
      ],
      "lore": "Sacerdote caído defendendo um templo que parece vivo durante o dia e ignora sua própria morte até anoitecer ou sofrer dano."
    },
    {
      "id": "tob2_abbanith_giant",
      "source": "ToB2",
      "priority": 5,
      "name": "Gigante Abbanith",
      "en": "Abbanith Giant",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 13,
      "hp": 76,
      "hpFormula": "9d10 + 27",
      "initBonus": -1,
      "speed": {
        "walk": 12,
        "burrow": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 9,
        "CON": 17,
        "INT": 10,
        "SAB": 13,
        "CAR": 11
      },
      "saves": {
        "FOR": 7,
        "CON": 5
      },
      "senses": "Sentido Sísmico 36 m; Percepção passiva 11",
      "languages": "Gigante, Terran",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Um com a Terra / Monstro de Cerco",
          "desc": "Imune a surpresa por inimigos no chão; Vantagem contra constructos/elementais de pedra; dobro de dano a estruturas (triplo em terra/pedra)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra de Polegar."
        },
        {
          "name": "Garra de Polegar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Anular Terra (Recarga 6)",
          "desc": "Como Contramagia automática (qualquer círculo) contra magias de terra ou pedra a até 9 m."
        }
      ],
      "lore": "Gigante subterrâneo ancestral de garras negras nos polegares, aliado dos pechs e capaz de anular magias de terra e pedra."
    },
    {
      "id": "tob2_gaunt_one",
      "source": "ToB2",
      "priority": 5,
      "name": "O Esquelético",
      "en": "Gaunt One",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 15,
        "SAB": 12,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Subcomum, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição Aguçada",
          "desc": "Vantagem em testes de Percepção baseados na audição."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra (acertar ambos em Médio ou menor agarra, CD 14)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Extrair Coração",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "5d8",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Humanoide agarrado: TR CON CD 13 ou 22 (5d8) Perfurante (metade em sucesso; 0 PV arranca e devora o coração matando na hora)."
        }
      ],
      "lore": "Aldeão escravizado e deformado por experimentos arcanos que parece morto-vivo e usa língua tentacular para arrancar corações."
    },
    {
      "id": "tob2_fragrant_one",
      "source": "ToB2",
      "priority": 5,
      "name": "O Fragrante",
      "en": "Fragrant One",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 11,
      "hp": 45,
      "hpFormula": "13d6",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 7,
        "DES": 12,
        "CON": 10,
        "INT": 18,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "INT": 6,
        "SAB": 4,
        "CAR": 6
      },
      "skills": {
        "Enganação": 8,
        "Intuição": 4,
        "Percepção": 4,
        "Persuasão": 8
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Silvestre, Telepatia 18 m",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aura Fragrante / Força nos Números",
          "desc": "Raio 6 m: TR SAB CD 14 ou Enfeitiçado 1 min (3 falhas em 1 h = Enfeitiçado 1 dia obedecendo comandos; máx. 6); cada aliado enfeitiçado a 6 m dá +5 PV temp./min, +1 CA e +1d4 Psíquico nos ataques."
        }
      ],
      "actions": [
        {
          "name": "Antenas Frênicas",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Psíquico",
          "save": "SAB CD 14",
          "desc": "Acerto: 6 (1d4 + 4) Psíquico; TR SAB CD 14 ou Incapacitado até fim do próx. turno."
        }
      ],
      "reactions": [
        {
          "name": "Interpor Aliado",
          "desc": "Redireciona um ataque visível para um aliado enfeitiçado a até 1,5 m (que repete o TR da aura se sofrer dano)."
        }
      ],
      "lore": "Lesma feérica de rosto humano amigável que escraviza companhias com feromônios doces e fica blindada perto de aliados enfeitiçados."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_vine_golem",
      "source": "ToB2",
      "priority": 5,
      "name": "Golem de Vinhas",
      "en": "Vine Golem",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 17,
        "INT": 6,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 6
      },
      "vulnerabilities": [
        "Cortante"
      ],
      "resistances": [
        "Concussão/Perfurante não mágicos (exceto adamante)"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Floresta"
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
          "name": "Vinculado / Olhos do Criador / Camuflagem Vegetal",
          "desc": "Telepatia planar com o criador (que pode usar seus sentidos e conjurar magias originadas do golem); Vantagem em Furtividade em folhagem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Vinha Espinhosa."
        },
        {
          "name": "Vinha Espinhosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "4,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "save": "FOR CD 14",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante; TR FOR CD 14 ou puxado 3 m."
        },
        {
          "name": "Abraço Espinhoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Alvo Médio ou menor: 13 (2d8 + 4) Perfurante, Agarrado (CD 11) e Contido (máx. 1)."
        }
      ],
      "lore": "Constructo vegetal druídico ligado psiquicamente ao seu criador, permitindo que este veja, ouça e conjure magias através do golem entre planos."
    },
    {
      "id": "tob2_hodag",
      "source": "ToB2",
      "priority": 5,
      "name": "Hodag",
      "en": "Hodag",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 52,
      "hpFormula": "7d10 + 14",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 14,
        "INT": 3,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Crítico Aprimorado / Investida",
          "desc": "Crítico em 19–20; mover 3 m+ antes de Chifres causa +2d4 Perfurante e TR FOR CD 14 ou Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo (no máximo 1 Mordida e 1 Chifres)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante (crítico 19–20)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante (crítico 19–20)."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante (crítico 19–20)."
        },
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (2d4 + 4) Perfurante (+5 [2d4] e TR FOR CD 14 ou Caído após Investida de 3 m+)."
        },
        {
          "name": "Exibição Territorial (Recarga 6)",
          "save": "DES CD 14",
          "dmg": "4d6",
          "dmgType": "Trovão",
          "desc": "Raio 3 m: TR DES CD 14 ou 14 (4d6) Trovão (falha por 5+ também cai Caído; metade em sucesso)."
        }
      ],
      "lore": "Predador noturno indomável de pelagem verde, cara de sapo chifrudo e espinhos afiados que invade celeiros e fazendas."
    },
    {
      "id": "tob2_lazavik",
      "source": "ToB2",
      "priority": 5,
      "name": "Lazavik",
      "en": "Lazavik",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "3",
      "ac": 14,
      "hp": 36,
      "hpFormula": "8d4 + 16",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 15,
        "INT": 13,
        "SAB": 17,
        "CAR": 14
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 8,
        "Sobrevivência": 5
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Passo do Pântano / Prender Respiração / Falar com Feras",
          "desc": "Ignora terreno difícil pantanoso, areia movediça e espinhos naturais; prende fôlego 30 min; fala com bestas."
        }
      ],
      "actions": [
        {
          "name": "Chicote de Junco",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d4 + 4) Cortante."
        },
        {
          "name": "Clarão Ocular (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "3d6",
          "dmgType": "Radiante",
          "desc": "Cone de 4,5 m: TR DES CD 13 ou 10 (3d6) Radiante e Cego 1 min (metade sem cegar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Olho Brilhante",
          "desc": "Projeta luz plena em linha de 27 m × 1,5 m ou cone de 9 m concedendo Passo do Pântano a quem permanecer no caminho iluminado."
        }
      ],
      "lore": "Pequeno feérico barbudo ciclope dos pântanos cujo olho dourado ilumina caminhos seguros guiando perdidos para longe de fogos-fátuos."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_satarre_destroyer",
      "source": "ToB2",
      "priority": 5,
      "name": "Destruidor Satarre",
      "en": "Satarre Destroyer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Satarre",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 17,
        "INT": 10,
        "SAB": 10,
        "CAR": 13
      },
      "saves": {
        "FOR": 5,
        "CON": 5
      },
      "skills": {
        "Atletismo": 5,
        "História": 2,
        "Intimidação": 3,
        "Percepção": 2
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Planar (Planos Exteriores)",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Força e Armas do Vazio",
          "desc": "Vantagem em Percepção e contra Cego/Enfeitiçado/Surdo/Amedrontado/Atordoado/Inconsciente; armas mágicas com +1d8 Necrótico (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Machado Grande e uma Garra."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Necrótico",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante mais 4 (1d8) Necrótico."
        },
        {
          "name": "Machado Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d12+3",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Necrótico",
          "save": "FOR CD 13",
          "desc": "Acerto: 9 (1d12 + 3) Cortante + 4 (1d8) Necrótico; Médio ou menor faz TR FOR CD 13 ou Caído."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Necrótico",
          "desc": "Acerto: 6 (1d6 + 3) ou 7 (1d8 + 3) Perfurante mais 4 (1d8) Necrótico."
        }
      ],
      "bonusActions": [
        {
          "name": "Comandante Morto-Vivo",
          "desc": "Ordena a um morto-vivo aliado a 9 m fazer 1 ataque como Reação contra alvo que o destruidor atacou nesta rodada."
        }
      ],
      "lore": "Soldado de linha de frente reptiliano dos cultos do Vazio que comanda tropas mortas-vivas e empunha armas necróticas."
    },
    {
      "id": "tob2_radiant_spark_swarm",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame de Centelhas Radiantes",
      "en": "Radiant Spark Swarm",
      "size": "Médio",
      "type": "Elemental",
      "tag": "Enxame de Elementais Miúdos",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 16,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 8,
        "DES": 17,
        "CON": 12,
        "INT": 2,
        "SAB": 13,
        "CAR": 15
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Fogo",
        "Veneno",
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Planar (Planos Superiores / Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame / Atraído por Magia / Radiância Ardente / Iluminação",
          "desc": "Detecta itens mágicos a 18 m e cerca o mais raro; tocar/iniciar turno no espaço causa 2 (1d4) Radiante + 2 (1d4) Fogo; luz plena 3 m + meia-luz 3 m."
        }
      ],
      "actions": [
        {
          "name": "Centelhas Radiantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "2d8+2d8",
          "dmgType": "Radiante",
          "desc": "Alvo no enxame: 9 (2d8) Radiante + 9 (2d8) Fogo (ou 1d8 cada com ≤metade dos PV)."
        }
      ],
      "lore": "Nuvem brilhante nascida na fronteira entre o Plano do Fogo e os Planos Superiores que envolve e incinera portadores dos itens mágicos mais raros."
    },
    {
      "id": "tob2_swordbreaker_skeleton",
      "source": "ToB2",
      "priority": 5,
      "name": "Esqueleto Quebra-Espadas Veterano",
      "en": "Swordbreaker Skeleton",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 14,
        "INT": 6,
        "SAB": 8,
        "CAR": 5
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "resistances": [
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ossos Fossilizados",
          "desc": "Arma não mágica Perf./Cort. de metal ou madeira que o acerte sofre -1 cumulativo no dano (quebra em -5); munição mundana quebra após acertar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Longas (+ uma Espada Curta se empunhada)."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) ou 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "30/120 m",
          "dmg": "1d10+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d10 + 1) Perfurante."
        }
      ],
      "lore": "Esqueleto de ossos fossilizados (>100 anos; modelo aplicável a qualquer ser com esqueleto: CA 13+DES, vuln. Trovão, res. Perf./Cort., imune Veneno/Petrificado) que trinca armas não mágicas."
    },
    {
      "id": "tob2_shadow_boxer",
      "source": "ToB2",
      "priority": 5,
      "name": "Gato Sombrio",
      "en": "Shadow Boxer",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 13,
      "hp": 55,
      "hpFormula": "10d6 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 15,
        "INT": 12,
        "SAB": 17,
        "CAR": 17
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 5
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Silvestre",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Telepatia Felina / Bote",
          "desc": "Fala telepaticamente com gatos a 36 m; mover 6 m+ antes de Garra força TR FOR CD 13 ou Caído (Mordida bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Invisibilidade (Concentração)",
          "desc": "Fica Invisível até atacar ou perder concentração."
        }
      ],
      "bonusActions": [
        {
          "name": "Projetar Silhueta",
          "save": "SAB CD 13",
          "desc": "Projeta ou move (9 m) sombra de besta Média/menor a 18 m: quem inicia turno a 18 m vendo-a faz TR SAB CD 13 ou fica Incapacitado seguindo a sombra."
        }
      ],
      "lore": "Manifestação feérica da memória coletiva dos gatos urbanos que hipnotiza curiosos projetando silhuetas de sombra nas paredes."
    },
    {
      "id": "tob2_satarre_mystic",
      "source": "ToB2",
      "priority": 5,
      "name": "Místico Satarre",
      "en": "Satarre Mystic",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Satarre",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 16,
        "INT": 17,
        "SAB": 11,
        "CAR": 12
      },
      "saves": {
        "CON": 5
      },
      "skills": {
        "Arcanismo": 5,
        "Intimidação": 3,
        "Percepção": 2
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Planar (Planos Exteriores)",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Guardião de Segredos / Fortitude e Armas do Vazio",
          "desc": "Vantagem em Arcanismo planar; ao cair a 0 PV (salvo Radiante/crítico) TR CON CD 5+dano deixa com 1 PV; armas mágicas com +1d8 Necrótico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras do Vazio ou dois Raios do Vazio."
        },
        {
          "name": "Garra do Vazio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Necrótico",
          "save": "CON CD 13",
          "desc": "Acerto: 5 (1d6 + 2) Cortante + 4 (1d8) Necrótico; TR CON CD 13 ou -3 m deslocamento até fim do próx. turno."
        },
        {
          "name": "Raio do Vazio",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "15 m",
          "dmg": "2d8",
          "dmgType": "Necrótico",
          "desc": "Acerto: 9 (2d8) Necrótico."
        },
        {
          "name": "Desvelar (1/Dia)",
          "save": "SAB CD 13",
          "desc": "Até 3 alvos a 9 m: TR SAB CD 13 ou Amedrontados até fim do próx. turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Levitar / Comandante Planar",
          "desc": "Sobe/desce 3 m sem concentração, ou ordena a anjo/elemental/corruptor aliado a 9 m usar Reação para atacar quem o feriu na rodada anterior."
        }
      ],
      "reactions": [
        {
          "name": "Deflexão do Vazio",
          "desc": "Contra ataque mágico à distância visível, faz TR CON; se superar o ataque, anula a magia."
        }
      ],
      "lore": "Sábio reptiliano flutuante que estuda o fim da realidade, comanda extraplanares e desvia feitiços com o poder do Vazio."
    },
    {
      "id": "tob2_snake_with_a_hundred_mage_hands",
      "source": "ToB2",
      "priority": 5,
      "name": "Serpente das Cem Mãos Mágicas",
      "en": "Snake with a Hundred Mage Hands",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 67,
      "hpFormula": "15d6 + 15",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 12,
        "INT": 18,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Percepção": 2,
        "Prestidigitação": 8,
        "Furtividade": 8
      },
      "senses": "Percepção às Cegas 3 m; Percepção passiva 12",
      "languages": "Comum, Telepatia 18 m",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Cem Mãos Mágicas",
          "desc": "100 mãos espectrais imunes em 9 m (4,5 kg cada; até 3 juntas); Prestidigitação tem alcance 9 m e pode fazer 4 testes contra alvos distintos na mesma ação."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (2d4 + 4) Perfurante."
        },
        {
          "name": "Punhos Voadores (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "3d6",
          "dmgType": "Concussão",
          "desc": "Cone de 9 m: TR DES CD 14 ou 10 (3d6) Concussão e Caído (metade sem cair)."
        }
      ],
      "bonusActions": [
        {
          "name": "Ardil Perturbador",
          "save": "DES CD 14",
          "desc": "Alvo a 9 m faz TR DES CD 14 ou Desvantagem no próx. teste, ataque ou TR."
        }
      ],
      "lore": "Cobra cleptomaníaca e astuta originalmente encantada por guildas de ladrões, escoltada por cem mãos espectrais invisíveis ou visíveis."
    },
    {
      "id": "tob2_ssadar",
      "source": "ToB2",
      "priority": 5,
      "name": "Ssadar",
      "en": "Ssadar",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 16,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 15,
        "INT": 9,
        "SAB": 14,
        "CAR": 10
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Ignan",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Afinidade com o Fogo",
          "desc": "Ao ser alvo de dano de Fogo, não sofre dano e ganha Vantagem em ataques corpo a corpo até o fim do próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Espada Longa, ou usa Cuspir Fogo duas vezes."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante mais 7 (2d6) Fogo."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) ou 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Cuspir Fogo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "2d6",
          "dmgType": "Fogo",
          "desc": "Acerto: 7 (2d6) Fogo e incendeia por 2 (1d4) Fogo/turno até ação para apagar."
        }
      ],
      "lore": "Reptiliano construtor de pirâmides na selva cujas escamas douradas ficam vermelhas na sombra e cuja fúria se fortalece ao tocar fogo."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_pale_screamer",
      "source": "ToB2",
      "priority": 5,
      "name": "Gritador Pálido",
      "en": "Pale Screamer",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 52,
      "hpFormula": "7d8 + 21",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 17,
        "INT": 7,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 3
      },
      "resistances": [
        "Concussão",
        "Frio",
        "Energia"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 13",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Subterrâneo",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Tentáculos (acertar ambos no mesmo alvo exige TR CON CD 13 ou Paralisado 1 min)."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (2d4 + 3) Concussão."
        },
        {
          "name": "Grito das Profundezas (Recarga 6)",
          "save": "CON CD 14",
          "dmg": "3d6",
          "dmgType": "Trovão",
          "desc": "Cone de 9 m: TR CON CD 14 ou 10 (3d6) Trovão e Surdo até fim do próx. turno (metade sem ensurdecer)."
        }
      ],
      "lore": "Híbrido cirúrgico de humano e água-viva criado por aboletes que paralisa presas e as devora vivas."
    },
    {
      "id": "tob2_mineral_ooze",
      "source": "ToB2",
      "priority": 5,
      "name": "Limo Mineral",
      "en": "Mineral Ooze",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 9,
      "hp": 76,
      "hpFormula": "8d10 + 32",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 8,
        "CON": 18,
        "INT": 1,
        "SAB": 5,
        "CAR": 3
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 7",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Aparência Falsa",
          "desc": "Passa por 2,5 cm; imóvel parece poça oleosa ou rocha úmida."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Pseudópodes (acertar ambos em Médio/menor agarra [CD 12] e usa Envolver)."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Ácido",
          "desc": "Acerto: 6 (1d8 + 2) Concussão mais 3 (1d6) Ácido."
        },
        {
          "name": "Envolver",
          "save": "CON CD 14",
          "dmg": "2d6/turno",
          "dmgType": "Ácido",
          "desc": "Encapsula alvo Médio/menor agarrado (Cego, Contido, sem respirar, TR CON CD 14/turno ou 7 [2d6] Ácido; ação FOR CD 12 escapa ou puxa sofrendo 2d6 Ácido, com Desv. se mineralizado; máx. 1)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mineralizar",
          "desc": "Com vítima envolvida, endurece (desl. 1,5 m, resistência a Concussão/Perfurante/Cortante, Desv. para escapar) até a vítima morrer ou encerrar."
        }
      ],
      "lore": "Limo rico em silicatos que endurece a superfície em pedra sólida após aprisionar uma vítima para digeri-la em segurança."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_carrier_mosquito",
      "source": "ToB2",
      "priority": 5,
      "name": "Mosquito Carregador",
      "en": "Carrier Mosquito",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 15,
        "INT": 2,
        "SAB": 8,
        "CAR": 4
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Investida / Zumbido Perturbador",
          "desc": "Investida 6 m+ dá +1d10 Perfurante; voando, conjurar verbal a 9 m exige teste de conjuração CD 10 e concentração exige TR CON CD 10."
        }
      ],
      "actions": [
        {
          "name": "Probóscide Empaladora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante (+5 [1d10] após Investida 6 m+); Médio/menor fica Agarrado (CD 13), Contido e sofre acertos automáticos."
        }
      ],
      "lore": "Mosquito gigante montado por cueyatls em caçadas e torneios cujo zumbido atrapalha conjuração verbal em 9 m."
    },
    {
      "id": "tob2_woe_siphon",
      "source": "ToB2",
      "priority": 5,
      "name": "Sifão da Angústia",
      "en": "Woe Siphon",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 17,
        "CON": 16,
        "INT": 5,
        "SAB": 12,
        "CAR": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Detectar Senciência",
          "desc": "Sente a direção geral de criaturas com INT ≥5 a até 1,5 km."
        }
      ],
      "actions": [
        {
          "name": "Punho Sifonador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d4 Psíquico",
          "save": "CAR CD 13",
          "desc": "Acerto: 7 (1d6 + 4) Concussão + 5 (2d4) Psíquico; TR CAR CD 13 ou PV máx. reduzido pelo dano Psíquico curando o sifão igualmente (0 PV máx. mata)."
        },
        {
          "name": "Causar Desespero",
          "save": "CAR CD 13",
          "desc": "Alvo a 18 m: TR CAR CD 13 ou Desvantagem em testes e ataques por 1 min (imune 24h após passar)."
        },
        {
          "name": "Invisibilidade (Concentração)",
          "desc": "Fica Invisível até atacar ou perder concentração."
        }
      ],
      "lore": "Feérico disforme com um buraco vazado no peito que persegue grupos invisivelmente para se empanturrar de desespero e dor emocional."
    },
    {
      "id": "tob2_frost_mole",
      "source": "ToB2",
      "priority": 5,
      "name": "Toupeira Gélida",
      "en": "Frost Mole",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 71,
      "hpFormula": "11d6 + 33",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 16,
        "INT": 3,
        "SAB": 13,
        "CAR": 6
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 3,
        "Furtividade": 4
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Escavadora e Camuflagem na Neve / Fosso de Neve",
          "desc": "Escava neve/gelo e tem Vantagem em Furtividade na neve; mover 6 m+ abre fosso de 1,5×6 m sob o alvo (TR DES CD 13 ou cai Caído / Grandes ficam Contidos, permitindo Garra bônus)."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (2d4 + 3) Cortante."
        }
      ],
      "lore": "Escavadora ártica peluda que cava fossos de 6 m de profundidade diretamente sob presas e gado."
    },
    {
      "id": "tob2_viiret",
      "source": "ToB2",
      "priority": 5,
      "name": "Viiret",
      "en": "Viiret",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 6,
        "CON": 17,
        "INT": 1,
        "SAB": 12,
        "CAR": 5
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m (cego além disso); Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Devorador e Sentido de Doenças",
          "desc": "Imune a doenças, localiza doentes/envenenados em 18 m e tem Vantagem contra eles (regurgita saudáveis com Ação Bônus se farejar um doente)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques (no máximo uma Mordida)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "DES CD 13",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante; Médio ou menor faz TR DES CD 13 ou Engolido (Cego, Contido, 7 [2d6] Ácido/turno — ou 3 [1d6] Necrótico se doente/envenenado, ganhando TR diário com Vantagem/turno para curar-se; 10+ dano interno exige TR CON CD 13 para regurgitar; máx. 1)."
        },
        {
          "name": "Vinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (2d4 + 3) Concussão."
        }
      ],
      "lore": "Planta carnívora pantaneira que devora carne doente e é procurada por peregrinos adoentados na esperança arriscada de cura."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_brownie_beastrider",
      "source": "ToB3",
      "priority": 6,
      "name": "Brownie Montador de Feras",
      "en": "Brownie Beastrider",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "3",
      "ac": 15,
      "hp": 54,
      "hpFormula": "12d4 + 24",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 4,
        "DES": 20,
        "CON": 14,
        "INT": 10,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "CAR": 3
      },
      "skills": {
        "Natureza": 2,
        "Percepção": 4,
        "Furtividade": 7
      },
      "senses": "Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Guerreiro Montado / Falar com Feras",
          "desc": "Montaria imune a Enfeitiçado/Amedrontado; comunica-se com bestas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Lanças de Galho, ou uma Lança de Galho e 1 ataque corpo a corpo de sua montaria."
        },
        {
          "name": "Lança de Galho",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "2d4+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d4 + 5) Perfurante."
        },
        {
          "name": "Feras da Floresta (1/Dia)",
          "desc": "Convoca 2d4 Falcões/Corvos ou 1 Urso Negro/Lobo aliados por 1 h."
        },
        {
          "name": "Magia Doméstica / Invisibilidade",
          "desc": "Consertar e Prestidigitação Arcana à vontade; ou Invisibilidade (concentração)."
        }
      ],
      "lore": "Campeão da vanguarda dos brownies que cavalga animais florestais e aprecia cerveja e hidromel."
    },
    {
      "id": "tob3_swarm_of_clacker_beetles",
      "source": "ToB3",
      "priority": 6,
      "name": "Enxame de Besouros-Matraca",
      "en": "Swarm of Clacker Beetles",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 3,
        "DES": 13,
        "CON": 10,
        "INT": 1,
        "SAB": 7,
        "CAR": 1
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Trovão"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Estalar Constante / Enxame",
          "desc": "Iniciar turno no espaço causa 5 (1d10) Trovão automático; ocupa espaços e não recupera PV."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "0 m",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "desc": "Alvo no enxame: 14 (4d6) Perfurante (ou 7 [2d6] com ≤metade dos PV)."
        }
      ],
      "lore": "Colônia barulhenta de besouros-matraca operários que atordoa e devora invasores em túneis rochosos."
    },
    {
      "id": "tob3_beach_weird",
      "source": "ToB3",
      "priority": 6,
      "name": "Estranho da Praia",
      "en": "Beach Weird",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 65,
      "hpFormula": "10d10 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 13,
        "CON": 13,
        "INT": 13,
        "SAB": 14,
        "CAR": 10
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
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
      "senses": "Percepção às Cegas 9 m; Percepção passiva 12",
      "languages": "Aquan",
      "habitats": [
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Invisível na Água / Nadar na Areia / Preso à Poça",
          "desc": "Invisível submerso; escava areia a 6 m (sem atacar); morre a >30 m de sua poça de maré ou se secar 24 h."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "3d8+3",
          "dmgType": "Concussão",
          "save": "FOR CD 13",
          "desc": "Acerto: 16 (3d8 + 3) Concussão; TR FOR CD 13 ou empurrado 3 m."
        },
        {
          "name": "Criar Areia Movediça (3/Dia)",
          "save": "FOR CD 13",
          "desc": "Raio 3 m × 1,5 m fundo a 9 m: entrar/iniciar turno exige TR FOR CD 13 ou Agarrado e afunda 30 cm/turno (Pequeno 60 cm / Médio 90 cm fica Contido)."
        }
      ],
      "lore": "Guardião elemental serpentino de água, algas e areia vinculado a poças de maré costeiras que aprisiona invasores em areia movediça."
    },
    {
      "id": "tob3_blaspheming_hand",
      "source": "ToB3",
      "priority": 6,
      "name": "Mão Blasfema",
      "en": "Blaspheming Hand",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 17,
        "INT": 6,
        "SAB": 12,
        "CAR": 12
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Psíquico",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Entende Abissal e Infernal, mas não fala",
      "habitats": [
        "Pântano",
        "Floresta",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Firme",
          "desc": "Imune a Enfeitiçado/Amedrontado com aliado a 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Garra e usa Dedos Malignos."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante; se não usada como montaria, Médio/menor fica Agarrado (CD 14), Contido e zera desl. terrestre da mão."
        },
        {
          "name": "Dedos Malignos",
          "save": "CD 14",
          "desc": "1 alvo a 18 m: Acenar (TR FOR ou puxado 9 m + Garra bônus se a 1,5 m); Punir (TR CAR ou 10 [3d6] Fogo e sofre 7 [2d6] Fogo cada vez que atacar mão/cavaleiro 1 turno); Repelir (TR FOR ou 11 [2d10] Energia, empurrado 3 m e Caído); ou Desfiar (TR SAB ou marca que cura mão em metade do dano causado)."
        }
      ],
      "lore": "Mão decepada de gigante animada por bruxas e cultos com feitiços profanos que serve como montaria voadora."
    },
    {
      "id": "tob3_alpine_creeper",
      "source": "ToB3",
      "priority": 6,
      "name": "Rastejador Alpino",
      "en": "Alpine Creeper",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 5,
      "hp": 95,
      "hpFormula": "10d12 + 30",
      "initBonus": -5,
      "speed": {
        "walk": 4.5
      },
      "attrs": {
        "FOR": 3,
        "DES": 1,
        "CON": 17,
        "INT": 1,
        "SAB": 4,
        "CAR": 1
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Agarrado",
        "Caído"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 7",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Ártico"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aparência Falsa / Tapete Musgoso",
          "desc": "Imóvel parece líquen comum; entra no espaço de inimigos e passa por frestas de 30 cm."
        }
      ],
      "actions": [
        {
          "name": "Dissolução Suave",
          "save": "CON CD 13",
          "dmg": "3d6",
          "dmgType": "Ácido",
          "desc": "Criaturas no espaço: TR CON CD 13 ou 10 (3d6) Ácido (metade em sucesso; inconsciente faz TR SAB CD 13 para acordar)."
        },
        {
          "name": "Esporos Soníferos",
          "save": "CON CD 13",
          "desc": "Humanoides/Gigantes a 6 m: TR CON CD 13 ou Inconscientes 1 min (dano ou ação acorda)."
        },
        {
          "name": "Chamado da Limpeza (1/Dia)",
          "desc": "Feromônios convocam bestas locais aliadas de ND ≤1 (ex.: 1d3 Lobos Atrozes, Ursos, etc.) por 1 h."
        }
      ],
      "bonusActions": [
        {
          "name": "Estupor Letárgico",
          "desc": "Humanoide/Gigante inconsciente em seu espaço sofre +1 exaustão (máx. 1 se >metade dos PV) até descanso curto."
        }
      ],
      "lore": "Tapete de líquen carnívoro de alta montanha que adormece viajantes exaustos e convoca predadores com feromônios."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_duffel_crab",
      "source": "ToB3",
      "priority": 6,
      "name": "Caranguejo-Mochila",
      "en": "Duffel Crab",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 15,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 2,
        "SAB": 12,
        "CAR": 7
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Costa"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Bolsa Extradimensional / Aparência Falsa",
          "desc": "Recolhido na mochila parece uma mochila comum entreaberta; rasgar a bolsa ou matar o caranguejo despeja todo o conteúdo no chão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras, ou uma Garra e usa Coletar."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão, Agarrado (CD 13) e Contido (2 garras)."
        },
        {
          "name": "Coletar",
          "desc": "Enfia alvo agarrado na sua bolsa extradimensional (Cego, Contido, ar por 10/n min; ação FOR/DES CD 13 escapa)."
        }
      ],
      "lore": "Caranguejo-eremita agigantado que usa uma Mochila de Carga naufragada como concha (vira uma Mochila de Carga comum 24 h após morrer)."
    },
    {
      "id": "tob3_diomedian_horse",
      "source": "ToB3",
      "priority": 6,
      "name": "Cavalo de Diomedes",
      "en": "Diomedian Horse",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 57,
      "hpFormula": "6d10 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 18,
        "INT": 4,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Bote",
          "desc": "Mover 6 m+ antes de Garras força TR FOR CD 14 ou Caído (Mordida bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d4 + 5) Cortante (após mover 6 m+: TR FOR CD 14 ou Caído, Mordida bônus)."
        }
      ],
      "lore": "Equino carnívoro de presas e garras que caça em manada e aceita apenas um único cavaleiro durante toda a vida se domado jovem."
    },
    {
      "id": "tob3_daeodon",
      "source": "ToB3",
      "priority": 6,
      "name": "Daeodon",
      "en": "Daeodon",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 76,
      "hpFormula": "9d10 + 27",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 8,
        "CON": 16,
        "INT": 2,
        "SAB": 12,
        "CAR": 6
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Implacável / Investida Esmagadora",
          "desc": "1/descanso reduz queda a 0 PV por ≤15 dano para 1 PV; Investida 6 m+ amplia Mordida."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Pancada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante, Agarrado (CD 13) e Contido (após Investida 6 m+: TR FOR CD 13 ou Caído, Pancada bônus)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d4 + 5) Concussão."
        },
        {
          "name": "Chamado Feroz (1/Descanso)",
          "save": "SAB CD 13",
          "desc": "Inimigos em 18 m: TR SAB CD 13 ou largam o que seguram e fogem Amedrontados 1 min."
        }
      ],
      "lore": "Javali pré-histórico colossal ('porco infernal') carniceiro e implacável que derruba cercas para saquear estoques de comida."
    },
    {
      "id": "tob3_desert_slime",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo do Deserto",
      "en": "Desert Slime",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 8,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 6,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 1
      },
      "immunities": [
        "Ácido",
        "Fogo"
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
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Aparência Falsa / Limo Arenoso",
          "desc": "Passa por 2,5 cm; imóvel parece areia comum; ocupa espaços alheios (terreno difícil)."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Ácido",
          "desc": "Acerto: 7 (1d8 + 3) Concussão mais 10 (3d6) Ácido."
        },
        {
          "name": "Atolar",
          "save": "DES CD 13",
          "dmg": "3d6/turno",
          "dmgType": "Ácido",
          "desc": "Alvo no espaço: TR DES CD 13 ou Contido sofrendo 10 (3d6) Ácido/turno (falha por 5+ ou 2ª falha derruba Caído sufocando/mudo; ação FOR CD 13 puxa sofrendo 3d6 Ácido; máx. 1)."
        }
      ],
      "bonusActions": [
        {
          "name": "Areias Velozes (Recarga 4–6)",
          "desc": "Realiza a ação Correr."
        }
      ],
      "lore": "Limo arenoso infundido com vento elemental que se camufla como duna comum antes de engolir e sufocar viajantes."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_firecracker",
      "source": "ToB3",
      "priority": 6,
      "name": "Anão Pirotécnico",
      "en": "Firecracker",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 68,
      "hpFormula": "8d8 + 32",
      "initBonus": 0,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 18,
        "INT": 15,
        "SAB": 9,
        "CAR": 10
      },
      "saves": {
        "DES": 2,
        "CON": 6
      },
      "skills": {
        "Arcanismo": 4,
        "Intimidação": 2
      },
      "resistances": [
        "Fogo",
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Anão",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Pé Ligeiro Anão / Monstro de Cerco",
          "desc": "Ao sofrer Fogo ganha +3 m desl. 1 turno e pode re-rolar iniciativa; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Malhos Demolidores ou duas Rajadas de Fogo."
        },
        {
          "name": "Malho Demolidor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Fogo",
          "save": "FOR CD 13",
          "desc": "Acerto: 10 (2d6 + 3) Concussão + 3 (1d6) Fogo; TR FOR CD 13 ou empurrado 4,5 m e Caído."
        },
        {
          "name": "Rajada de Fogo",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "3d6+2",
          "dmgType": "Fogo",
          "desc": "Acerto: 12 (3d6 + 2) Fogo."
        },
        {
          "name": "Onda de Combustão (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "3d6+3d6",
          "dmgType": "Fogo",
          "desc": "Raio 6 m (incluindo a si mesmo): TR CON CD 13 (Vant. com cobertura) ou 10 (3d6) Fogo + 10 (3d6) Trovão (metade em sucesso)."
        }
      ],
      "lore": "Demolidor mercenário anão munido de malho explosivo a pistão que ganha velocidade e re-rola iniciativa ao sofrer dano de Fogo."
    },
    {
      "id": "tob3_erina_tussler",
      "source": "ToB3",
      "priority": 6,
      "name": "Brigão Erina",
      "en": "Erina Tussler",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Erina",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 66,
      "hpFormula": "12d6 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "burrow": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 14,
        "INT": 13,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Atletismo": 5,
        "Acrobacia": 5,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Silvestre",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Espinhos / Lutador Especialista / Robusto",
          "desc": "Tocar/acertar a 1,5 m ou agarrar causa 5 (2d4) Perf.; agarra até Grandes andando normal; Vantagem contra veneno e para escapar de agarrão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Espinhos Soqueiros (acertar ambos Agarra, CD 13) ou dois Arremessar Espinho."
        },
        {
          "name": "Espinhos Soqueiros",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante."
        },
        {
          "name": "Arremessar Espinho (24/Descanso)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante e finca dando Desv. em ataques com FOR até ação para remover."
        }
      ],
      "lore": "Povo-ouriço lutador de briga de rua que amarra espinhos nos pulsos para agarrar e perfurar inimigos muito maiores."
    },
    {
      "id": "tob3_mush_marcher",
      "source": "ToB3",
      "priority": 6,
      "name": "Cogumelo Marchador",
      "en": "Mush Marcher",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 13,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 3,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Percepção": 4
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 14",
      "languages": "Entende Comum + 1 idioma do criador (não fala)",
      "habitats": [
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição Aguçada / Ecolocalização Parcial",
          "desc": "Vantagem em Percepção auditiva; Percepção às Cegas cai para 3 m se Surdo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras de Esporos, ou um Arpão de Micélio e uma Garra de Esporos."
        },
        {
          "name": "Arpão de Micélio",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "4,5/9 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante e finca em Médio/menor (7 [2d6] Perf./turno, preso a 9 m; ação FOR CD 13 ou cortar fio CA 12/10 PV solta)."
        },
        {
          "name": "Garra de Esporos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante mais 9 (2d8) Veneno."
        },
        {
          "name": "Esporos Lentificantes (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "4d8",
          "dmgType": "Veneno",
          "desc": "Raio 6 m: TR CON CD 13 ou 18 (4d8) Veneno e Envenenado com desl. metade (metade sem envenenar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Puxar Arpão",
          "save": "FOR CD 13",
          "desc": "Recolhe arpão; criatura fisgada faz TR FOR CD 13 ou puxada 4,5 m."
        }
      ],
      "lore": "Cogumelo gigante trípode animado sob lua cheia como guarda fiel de druidas e alquimistas."
    },
    {
      "id": "tob3_bakery_drake",
      "source": "ToB3",
      "priority": 6,
      "name": "Draco Padeiro",
      "en": "Bakery Drake",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 82,
      "hpFormula": "11d6 + 44",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 18,
        "INT": 11,
        "SAB": 14,
        "CAR": 17
      },
      "saves": {
        "CAR": 5
      },
      "skills": {
        "Intuição": 4,
        "Persuasão": 5
      },
      "resistances": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Fraqueza ao Fogo",
          "desc": "Sofrer Fogo bloqueia Massa de Fermento no próx. turno (e falhar em TR mágico de Fogo o deixa Envenenado 1 turno)."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "4d6",
          "dmgType": "Concussão",
          "desc": "Sopro Purificador (cone 4,5 m purifica e realça comida/bebida 1 h) OU Massa de Fermento (cone 4,5 m: TR DES CD 14 ou 14 [4d6] Concussão e Contido 1 min, ação FOR CD 13 solta; metade e -3 m desl. em sucesso)."
        }
      ],
      "lore": "Draco cor de pão assado apaixonado por confeitaria que trabalha em padarias e estalagens (e ocasionalmente faz espionagem)."
    },
    {
      "id": "tob3_sand_dragon_wyrmling",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragão de Areia Filhote",
      "en": "Sand Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 18,
      "hp": 52,
      "hpFormula": "7d8 + 21",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 17,
        "INT": 11,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "DES": 3,
        "CON": 5,
        "SAB": 4,
        "CAR": 3
      },
      "skills": {
        "Natureza": 2,
        "Percepção": 6,
        "Furtividade": 3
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
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Camuflagem na Areia / Areia Cortante",
          "desc": "Vantagem em Furtividade na areia; 1º acerto corpo a corpo no alvo exige TR CON CD 13 ou Desv. ataques/testes até próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d10 + 3) Perfurante."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "2d10+2d10",
          "dmgType": "Fogo",
          "desc": "Rajada de Areia (cone 4,5 m: TR DES CD 13 ou 11 [2d10] Perf. + 11 [2d10] Fogo) OU Areia Cegante (cone 4,5 m: TR CON CD 13 ou Cego 1 min até ação)."
        }
      ],
      "lore": "Filhote de dragão de areia dotado de escamas abrasivas que já caça viajantes isolados em oásis."
    },
    {
      "id": "tob3_void_fungus",
      "source": "ToB3",
      "priority": 6,
      "name": "Fungo do Vazio",
      "en": "Void Fungus",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 14,
        "INT": 10,
        "SAB": 16,
        "CAR": 4
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4,
        "Sobrevivência": 5
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 15",
      "languages": "Entende Comum e Dialeto do Vazio (não fala), Telepatia 18 m",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Iluminação",
          "desc": "Imóvel parece fungo luminoso comum; emite meia-luz 3 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Micélios Venenosos ou duas Rajadas Psíquicas (acertar ambas as Rajadas no mesmo alvo: TR CAR CD 13 ou Enfeitiçado 1 min)."
        },
        {
          "name": "Micélio Venenoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante + 7 (2d6) Veneno; TR CON CD 13 ou Envenenado 1 turno."
        },
        {
          "name": "Rajada Psíquica",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d8+3",
          "dmgType": "Psíquico",
          "desc": "Acerto: 12 (2d8 + 3) Psíquico."
        },
        {
          "name": "Consumir Energia",
          "save": "CAR CD 13",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Alvo a 9 m: TR CAR CD 13 ou 18 (4d8) Psíquico (metade em sucesso) curando o fungo igualmente."
        }
      ],
      "lore": "Cogumelo lavanda fosforescente oriundo do Vazio que hipnotiza presas para alimentar colônias sedentas de sangue."
    },
    {
      "id": "tob3_barnyard_golem",
      "source": "ToB3",
      "priority": 6,
      "name": "Golem de Galinheiro",
      "en": "Barnyard Golem",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 9,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 8,
        "CON": 16,
        "INT": 1,
        "SAB": 10,
        "CAR": 4
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "immunities": [
        "Elétrico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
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
          "name": "Absorção Elétrica / Facilmente Distraído",
          "desc": "Dano Elétrico o cura; Desv. Percepção e criatura a 9 m usa Ação Bônus para forçar TR SAB CD 10 ou atraí-lo no próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e um Tapa de Asa."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Tapa de Asa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Concussão",
          "save": "FOR CD 13",
          "desc": "Acerto: 6 (1d4 + 4) Concussão; TR FOR CD 13 ou Caído."
        },
        {
          "name": "Expulsão de Quimo (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "4d6",
          "dmgType": "Veneno",
          "desc": "Cone 4,5 m: TR CON CD 13 ou 14 (4d6) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Golem de carne econômico costurado com dezenas de galinhas, patos, perus e gansos que pode ser distraído com Ação Bônus (e até cozinhado depois)."
    },
    {
      "id": "tob3_giant_mole_lizard",
      "source": "ToB3",
      "priority": 6,
      "name": "Lagarto-Toupeira Gigante",
      "en": "Giant Mole Lizard",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": -3,
      "speed": {
        "walk": 4.5,
        "burrow": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 5,
        "CON": 14,
        "INT": 1,
        "SAB": 8,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 8
      },
      "resistances": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Percepção às Cegas 3 m, Sentido Sísmico 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Besta de Carga",
          "desc": "Capacidade de carga de criatura Enorme."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras (pode trocar uma por Cauda Constritora)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Cauda Constritora",
          "save": "DES CD 12",
          "desc": "Grande/menor a 1,5 m: TR DES CD 12 ou Agarrado (CD 14), Contido e sufocando (máx. 1)."
        }
      ],
      "bonusActions": [
        {
          "name": "Empurrão em Massa",
          "save": "FOR CD 14",
          "desc": "Grandes/menores não agarrados em 3 m: TR FOR CD 14 ou empurrados 4,5 m e Caídos."
        }
      ],
      "lore": "Lagarto rosado sem patas traseiras usado como besta de carga em túneis e pântanos por derros, goblins e povo-lagarto."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_drake_rider",
      "source": "ToB3",
      "priority": 6,
      "name": "Cavaleiro de Draco Kobold",
      "en": "Drake Rider",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 71,
      "hpFormula": "13d6 + 26",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 15,
        "INT": 12,
        "SAB": 10,
        "CAR": 14
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Costa",
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Montaria Draco / Guerreiro Montado / Assento Seguro",
          "desc": "Controla draco Médio+ (monta por 1,5 m); montaria imune a Enfeitiçado/Amedrontado; imune a cair/desmontar montado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Lanças (e montaria draco faz 1 ataque de Mordida/Garra/Pancada/Cauda)."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) ou 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Táticas Treinadas (Recarga 4–6)",
          "save": "DES/FOR CD 13",
          "desc": "Montaria avança 9 m sem oportunidades: Tonel (voo: Lança com Vant. e 3× dados de dano); Saca-Rolhas (nado: TR DES CD 13 ou Incapacitado 1 turno); ou Avanço em Zigue-Zague (TR FOR CD 13 ou 10 [3d6] Concussão e Caído)."
        }
      ],
      "reactions": [
        {
          "name": "Equipamento à Prova de Falhas",
          "desc": "Se desmontado no ar, plana 18 m/rodada sem dano de queda; na água ganha natação 9 m por 1 min."
        }
      ],
      "lore": "Batedor de elite kobold unido por gerações à sua montaria draco com planador de emergência nas costas."
    },
    {
      "id": "tob3_gullkin_hunter",
      "source": "ToB3",
      "priority": 6,
      "name": "Caçador Povo-Gaivota",
      "en": "Gullkin Hunter",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Povo-Gaivota",
      "alignment": "Qualquer Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 15,
        "INT": 10,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Investigação": 2,
        "Natureza": 2,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Aquan, Comum",
      "habitats": [
        "Costa",
        "Planar (Plano Elemental da Água)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Prender Respiração",
          "desc": "Prende a respiração por 5 minutos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e uma Espada Curta, ou dois Arcos Curtos."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Sopro Tempestuoso (1/Descanso)",
          "save": "FOR CD 12",
          "desc": "Cone 4,5 m: TR FOR CD 12 ou empurrado 4,5 m."
        }
      ],
      "bonusActions": [
        {
          "name": "Marcar Presa (1/Descanso)",
          "desc": "Marca 1 alvo sofrendo +1d6 dano extra de seus ataques com arma."
        }
      ],
      "lore": "Batedor e caçador experiente do povo-gaivota que marca presas marítimas para golpes precisos."
    },
    {
      "id": "tob3_werecrocodile",
      "source": "ToB3",
      "priority": 6,
      "name": "Crocodilomem",
      "en": "Werecrocodile",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Humano, Metamorfo",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 11,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 13,
        "CON": 14,
        "INT": 10,
        "SAB": 11,
        "CAR": 14
      },
      "skills": {
        "Enganação": 4,
        "Intimidação": 4,
        "Percepção": 2
      },
      "immunities": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum (não fala em forma crocodilo)",
      "habitats": [
        "Pântano",
        "Urbano",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Prender Respiração (Crocodilo/Híbrido)",
          "desc": "Prende a respiração por 15 minutos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos (Humanoide/Híbrido)",
          "desc": "Faz duas Caudadas ou Khopeshes, ou uma Mordida e uma Caudada."
        },
        {
          "name": "Mordida (Crocodilo/Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Acerto: 7 (1d10 + 2) Perfurante, Agarrado (CD 12) e Contido; Humanoide faz TR CON CD 12 ou licantropia."
        },
        {
          "name": "Caudada (Crocodilo/Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Concussão",
          "save": "FOR CD 12",
          "desc": "Acerto: 7 (2d4 + 2) Concussão; TR FOR CD 12 ou Caído."
        },
        {
          "name": "Khopesh (Humanoide)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d8 + 2) ou 7 (1d10 + 2) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre humanoide Médio, híbrido Médio e crocodilo Grande."
        }
      ],
      "lore": "Licantropo ribeirinho musculoso de sorriso largo demais (CA 12 e desl. 6 m/nado 9 m em crocodilo/híbrido) frequentemente confundido com mercadores subek."
    },
    {
      "id": "tob3_haakjir",
      "source": "ToB3",
      "priority": 6,
      "name": "Haakjir",
      "en": "Haakjir",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "burrow": 4.5,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 15,
        "INT": 5,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5,
        "Sobrevivência": 2
      },
      "resistances": [
        "Ácido",
        "Perfurante",
        "Cortante"
      ],
      "senses": "Visão no Escuro 36 m, Sentido Sísmico 9 m; Percepção passiva 14",
      "languages": "Entende Subcomum, mas não fala",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Deslizar e Escalar na Terra / Camuflagem em Pedra",
          "desc": "Escala e atravessa rocha/terra sem perturbar; Vantagem em Furtividade em rochas."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (2d4 + 3) Cortante (ignora bônus de CA de armadura/escudo metálicos não mágicos ou CA natural de constructo de pedra/metal)."
        }
      ],
      "lore": "Tigre dente-de-sabre elemental da terra criado por gnomos das profundezas para patrulhar enclaves (variante selvagem Vektyr troca Táticas de Bando por Bote 6 m+, TR FOR CD 13 + Mordida bônus)."
    },
    {
      "id": "tob3_leashed_lesion",
      "source": "ToB3",
      "priority": 6,
      "name": "Lesão Encoleirada",
      "en": "Leashed Lesion",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 65,
      "hpFormula": "10d10 + 10",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 11,
        "CON": 12,
        "INT": 6,
        "SAB": 9,
        "CAR": 14
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 9",
      "languages": "Entende Dialeto do Vazio, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Necrótico",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante + 5 (2d4) Necrótico (cura a si e ao cavaleiro conectado igualmente)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Explosão Drenante (Recarga 5–6)",
          "save": "CON CD 12",
          "dmg": "3d8",
          "dmgType": "Necrótico",
          "desc": "Raio 6 m a 36 m: TR CON CD 12 ou 13 (3d8) Necrótico (metade em sucesso); ela e o cavaleiro conectado ganham 13 (3d8) PV temp."
        }
      ],
      "bonusActions": [
        {
          "name": "Vínculo Vital",
          "desc": "Conecta/solta cavaleiro na sela (Agarrado enquanto conectado; quem senta sem vínculo sofre 7 [2d6] Perf./turno curando a lesão)."
        }
      ],
      "lore": "Artrópode aberrante esmeralda com sela espinhosa nas costas usado por líderes de cultos do Vazio para drenar vida e curar o cavaleiro."
    },
    {
      "id": "tob3_ravening_minotaur",
      "source": "ToB3",
      "priority": 6,
      "name": "Minotauro Voraz",
      "en": "Ravening Minotaur",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 16,
        "INT": 6,
        "SAB": 16,
        "CAR": 9
      },
      "skills": {
        "Percepção": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Gigante, Minotauro",
      "habitats": [
        "Subterrâneo",
        "Colina"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Fome e Loucura Voraz / Imprudente / Memória Labiríntica",
          "desc": "Ação Bônus devora coração de quem zera (+5 PV máx. a cada 10); Desv. em INT e considera todos hostis (sem Ajudar); pode atacar com Vant. dando Vant. contra si."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante (ganha PV temp. iguais); TR CON CD 13 (Desv. minotauros) ou contrai a Voracidade."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante (após Investida 3 m+: +9 [2d8] e TR FOR CD 14 ou empurrado 3 m e Caído)."
        }
      ],
      "lore": "Minotauro enlouquecido pela praga contagiosa da Voracidade que devora corações de vítimas para aumentar seu vigor."
    },
    {
      "id": "tob3_sapper",
      "source": "ToB3",
      "priority": 6,
      "name": "Sapador Kobold",
      "en": "Sapper",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 66,
      "hpFormula": "12d6 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 3
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 15,
        "INT": 16,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Investigação": 5,
        "Percepção": 3,
        "Prestidigitação": 5,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Engenhoso / Evasão / Monstro de Cerco",
          "desc": "Vantagem com fechaduras/armadilhas; Evasão em TR DES; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Picaretas (pode trocar uma por Arremessar Explosivo)."
        },
        {
          "name": "Picareta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Arremessar Explosivo",
          "save": "DES CD 13",
          "dmg": "2d8",
          "dmgType": "Energia",
          "desc": "Alvo a 9 m: TR DES CD 13 ou 9 (2d8) Energia e Caído (metade sem cair)."
        },
        {
          "name": "Carga Explosiva (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "2d8+2d8",
          "dmgType": "Fogo",
          "desc": "Raio 4,5 m a 18 m (ou mina de proximidade a 1,5 m): TR DES CD 13 ou 9 (2d8) Fogo + 9 (2d8) Energia, empurrado 3 m e Caído (falha por 5+: Surdo 1 min; metade sem empurrar)."
        }
      ],
      "lore": "Engenheiro de combate kobold coberto de fuligem especialista em túneis, armadilhas e pólvora negra."
    },
    {
      "id": "tob3_grolar_bear",
      "source": "ToB3",
      "priority": 6,
      "name": "Urso Grolar",
      "en": "Grolar Bear",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "swim": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 16,
        "INT": 2,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garra (acertar ambas: TR FOR CD 13 ou +7 [2d6] Concussão e Caído)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d6 + 5) Cortante."
        }
      ],
      "lore": "Híbrido natural entre urso pardo e urso polar que escala árvores e nada em águas congelantes com igual facilidade."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_phoenixborn_sorcerer",
      "source": "ToB3",
      "priority": 6,
      "name": "Feiticeiro Nascido da Fênix",
      "en": "Phoenixborn Sorcerer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Nascido da Fênix",
      "alignment": "Qualquer Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 60,
      "hpFormula": "11d8 + 11",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 13,
        "INT": 10,
        "SAB": 10,
        "CAR": 17
      },
      "skills": {
        "Arcanismo": 2,
        "Percepção": 2,
        "Persuasão": 5
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum, Ignan",
      "habitats": [
        "Planar (Plano Elemental do Fogo)",
        "Montanha"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Penas Ígneas / Renascimento (1/Dia)",
          "desc": "Luz 3 m (+3 m meia-luz); ao cair a 0 PV explode em 3 m causando 7 (2d6) Fogo a cada criatura e cura o total causado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras ou dois Arremessar Chama (pode trocar um por Conjuração)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 6 (1d6 + 3) Cortante mais 3 (1d6) Fogo."
        },
        {
          "name": "Arremessar Chama",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d6+3",
          "dmgType": "Fogo",
          "desc": "Acerto: 10 (2d6 + 3) Fogo."
        },
        {
          "name": "Jato de Fogo (Recarga 6)",
          "save": "DES CD 13",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Linha 9×1,5 m: TR DES CD 13 ou 14 (4d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13. À vontade: Mãos Mágicas, Ilusão Menor, Luz, Prestidigitação Arcana. 2/dia cada: Enfeitiçar Pessoa, Chama Contínua, Armadura Arcana (CA 16). 1/dia: Dissipar Magia."
        }
      ],
      "lore": "Conjurador nascido da fênix capaz de lançar jatos ígneos e renascer numa explosão de chamas mais intensa."
    },
    {
      "id": "tob3_obeleric",
      "source": "ToB3",
      "priority": 6,
      "name": "Obeleric",
      "en": "Obeleric",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 4.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 16,
        "INT": 7,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "conditionImmunities": [
        "Petrificado",
        "Caído"
      ],
      "senses": "Sentido Sísmico 9 m; Percepção passiva 13",
      "languages": "Entende Comum e Dialeto do Vazio, mas não fala",
      "habitats": [
        "Montanha",
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Investida Ricochete",
          "desc": "Enrolado parece pedregulho comum; ganha res. a Conc./Perf./Cort. não mágicos nessa forma."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas de Tentáculo ou dois Cuspir Ácido."
        },
        {
          "name": "Pancada de Pedregulho (Forma Defensiva)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Concussão",
          "save": "FOR CD 13",
          "desc": "Acerto: 14 (2d10 + 3) Concussão; TR FOR CD 13 ou Caído (após Investida 4,5 m+: Desv. no TR e pode ricochetear 4,5 m em 2º alvo com Ação Bônus)."
        },
        {
          "name": "Pancada de Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Ácido",
          "desc": "Acerto: 8 (2d4 + 3) Concussão mais 3 (1d6) Ácido."
        },
        {
          "name": "Cuspir Ácido",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "dmg": "2d6+2",
          "dmgType": "Ácido",
          "desc": "Acerto: 9 (2d6 + 2) Ácido (+3 [1d6] Ácido no início do próx. turno do alvo)."
        }
      ],
      "bonusActions": [
        {
          "name": "Rolamento Defensivo",
          "desc": "Alterna entre bola de pedra (res. não mágica, só Pancada de Pedregulho) e forma de tentáculos."
        }
      ],
      "reactions": [
        {
          "name": "Refluxo (Forma Normal)",
          "save": "DES CD 13",
          "dmg": "1d6",
          "dmgType": "Ácido",
          "desc": "Ao sofrer Concussão, vomita ácido em 1 alvo a 1,5 m (TR DES CD 13 ou 3 [1d6] Ácido)."
        }
      ],
      "lore": "Massa sem ossos parecida com intestinos que se enrola em forma de pedregulho para hibernar séculos e ricochetear sobre presas."
    },
    {
      "id": "tob3_myrmidon_rakshasa",
      "source": "ToB3",
      "priority": 6,
      "name": "Rakshasa Mirmidão",
      "en": "Myrmidon Rakshasa",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 18,
      "hp": 51,
      "hpFormula": "6d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 18,
        "INT": 12,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 3,
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Perfurante de armas mágicas empunhadas por criaturas Boas"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Infernal",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Imunidade Mágica Limitada / Guerreiro Dedicado / Dupla de Tigres",
          "desc": "Imune a magias ≤1º (Vant. nas demais); Vant. contra Enfeitiçado/Amedrontado e em ataques com outro rakshasa a 1,5 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Cimitarras Bifurcadas ou dois Raios Arcanos."
        },
        {
          "name": "Cimitarra Bifurcada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d4 Energia",
          "desc": "Acerto: 7 (1d6 + 4) Cortante + 5 (2d4) Energia (ou desarma: TR FOR CD 12)."
        },
        {
          "name": "Raio Arcano",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "4d4+2",
          "dmgType": "Energia",
          "desc": "Acerto: 12 (4d4 + 2) Energia."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12, sem materiais. À vontade: Detectar Pensamentos, Disfarçar-se. 2/dia: Recuo Acelerado."
        }
      ],
      "reactions": [
        {
          "name": "Aparar Aliado",
          "desc": "Com escudo, impõe Desvantagem a ataque contra aliado a 1,5 m."
        }
      ],
      "lore": "Soldado de infantaria blindado dos rakshasas que luta em duplas coordenando golpes arcanos e desarmando adversários."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_frost_afflicted",
      "source": "ToB3",
      "priority": 6,
      "name": "Aflito pela Geada",
      "en": "Frost-Afflicted",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 13,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 14,
        "CON": 15,
        "INT": 12,
        "SAB": 17,
        "CAR": 10
      },
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Petrificado"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Qualquer um idioma (geralmente Comum)",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Frio Ardente / Natureza Gélida",
          "desc": "Seu dano de Frio ignora resistência a Frio (imunidade ainda aplica); precisa de metade de comida/água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Socos Gélidos ou dois Raios de Geada."
        },
        {
          "name": "Soco Gélido",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "extraDmg": "2d4 Frio",
          "desc": "Acerto: 4 (1d4 + 2) Concussão mais 5 (2d4) Frio."
        },
        {
          "name": "Raio de Geada",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d4+3",
          "dmgType": "Frio",
          "desc": "Acerto: 8 (2d4 + 3) Frio."
        }
      ],
      "reactions": [
        {
          "name": "Clarão Gélido",
          "save": "CON CD 13",
          "dmg": "2d4",
          "dmgType": "Frio",
          "desc": "Ao sofrer ataque com arma, raio 1,5 m faz TR CON CD 13 ou 5 (2d4) Frio (metade em sucesso)."
        }
      ],
      "lore": "Sobrevivente da tundra marcado por uma entidade desconhecida na neve que canaliza frio cortante capaz de ignorar resistências."
    },
    {
      "id": "tob3_wrackwraith",
      "source": "ToB3",
      "priority": 6,
      "name": "Aparição dos Sargaços",
      "en": "Wrackwraith",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 16,
        "INT": 10,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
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
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        }
      ],
      "actions": [
        {
          "name": "Toque Fantasmagórico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Necrótico",
          "desc": "Acerto: 7 (1d8 + 3) Necrótico."
        },
        {
          "name": "Pancada (Forma de Sargaço)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Necrótico",
          "desc": "Acerto: 10 (2d6 + 3) Concussão + 4 (1d8) Necrótico, Agarrado (CD 13), Contido e sem ar/fala (máx. 1)."
        },
        {
          "name": "Animar Sargaço",
          "desc": "Veste pilha de algas a 1,5 m (CA 18, perde voo e imunidade a Agarrado/Contido; 15+ dano num turno exige TR CON CD 13 ou ejeta)."
        },
        {
          "name": "Dilúvio (Forma de Sargaço)",
          "save": "CON CD 13",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Alvo agarrado: TR CON CD 13 ou 14 (4d6) Necrótico e engasgando com algas/água do mar (metade sem engasgar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto de Sargaço (Recarga 4–6)",
          "desc": "Teleporta até outra pilha de sargaços em 18 m e já a anima."
        }
      ],
      "lore": "Espírito vingativo de náufragos afogados que veste montes de algas na praia e salta de pilha em pilha atacando banhistas."
    },
    {
      "id": "tob3_wind_witch",
      "source": "ToB3",
      "priority": 6,
      "name": "Bruxa do Vento",
      "en": "Wind Witch",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 12,
        "INT": 6,
        "SAB": 11,
        "CAR": 8
      },
      "saves": {
        "DES": 5,
        "CON": 5
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 5
      },
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 12",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Planta Amaldiçoada / Inflamável / Forma Rolante",
          "desc": "A 0 PV sem Fogo regenera 5 PV/h levada pelo vento; Fogo incendeia-a (+3 [1d6] Fogo ao toque/golpe e nela própria); ocupa espaços inimigos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas, ou uma Pancada e usa Capturar."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Concussão + 4 (1d8) Perfurante (+3 [1d6] Fogo se em chamas)."
        },
        {
          "name": "Capturar",
          "save": "DES CD 13",
          "desc": "Envolve Médio/menor no espaço (TR DES CD 13 ou Contido; ações com movimento causam 5 [2d4] Perf., +7 [2d6] Fogo/turno se em chamas; ação FOR CD 13 puxa sofrendo 5 [2d4] Perf.; máx. 1)."
        }
      ],
      "reactions": [
        {
          "name": "Fuga Quicante",
          "desc": "Ao sofrer golpe corpo a corpo, solta capturado e voa 9 m sem oportunidades."
        }
      ],
      "lore": "Arbusto rolante amaldiçoado dos desertos que persegue viajantes por dias e continua atacando mesmo quando incendiado."
    },
    {
      "id": "tob3_void_constructor",
      "source": "ToB3",
      "priority": 6,
      "name": "Construtor do Vazio",
      "en": "Void Constructor",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 19,
      "hp": 43,
      "hpFormula": "5d8 + 20",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 18,
        "INT": 6,
        "SAB": 8,
        "CAR": 3
      },
      "immunities": [
        "Necrótico",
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
        "Surdo",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende Dialeto do Vazio, mas não fala",
      "habitats": [
        "Floresta",
        "Planície",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Agarrador Móvel / Aura Maculada",
          "desc": "Move velocidade total carregando agarrado; a até 1,5 km de seu círculo concluído, raio 3 m faz TR CAR CD 13 ou 2 (1d4) Necrótico/turno."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão."
        },
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "4d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (4d4 + 3) Concussão e Agarrado (CD 13; máx. 1)."
        }
      ],
      "lore": "Cefalópode metálico noturno que ergue círculos de pedra do Vazio e sequestra sacrifícios vivos para alimentar portais planares."
    },
    {
      "id": "tob3_vampire_blossom_swarm",
      "source": "ToB3",
      "priority": 6,
      "name": "Enxame de Flores Vampíricas",
      "en": "Vampire Blossom Swarm",
      "size": "Grande",
      "type": "Planta",
      "tag": "Enxame de Plantas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 82,
      "hpFormula": "11d10 + 22",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "fly": 3
      },
      "attrs": {
        "FOR": 3,
        "DES": 19,
        "CON": 14,
        "INT": 3,
        "SAB": 14,
        "CAR": 13
      },
      "saves": {
        "CAR": 3
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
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
        "Atordoado"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Frenesi de Sangue / Sentido de Sangue / Aparência Falsa",
          "desc": "Vantagem contra feridos; fareja vivos em 9 m (cego além); imóvel parece tapete de pétalas."
        }
      ],
      "actions": [
        {
          "name": "Cortes de Pétala",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "0 m",
          "dmg": "4d8",
          "dmgType": "Cortante",
          "save": "CON CD 13",
          "desc": "Alvo no enxame: 18 (4d8) Cortante (ou 9 [2d8] se ≤metade PV); TR CON CD 13 ou reduz PV máx. pelo dano (metade em sucesso)."
        }
      ],
      "lore": "Tapete de pétalas brancas navalhadas nascidas de derramamento de sangue em pomares que se tingem de vermelho e servem de reservatório para vampiros."
    },
    {
      "id": "tob3_swarm_of_swamp_slirghs",
      "source": "ToB3",
      "priority": 6,
      "name": "Enxame de Slirghs do Pântano",
      "en": "Swarm of Swamp Slirghs",
      "size": "Grande",
      "type": "Elemental",
      "tag": "Enxame de Elementais Miúdos",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 10,
      "hp": 66,
      "hpFormula": "12d10",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 11,
        "CON": 10,
        "INT": 7,
        "SAB": 15,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 2
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Veneno"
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 12",
      "languages": "Aquan, Terran",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Salto de Poça / Fedor / Enxame",
          "desc": "Gasta 3 m para teleportar 18 m entre corpos d'água; iniciar turno a 1,5 m exige TR CON CD 12 ou Envenenado 1 turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "desc": "Alvo no enxame: 14 (4d6) Perfurante + 9 (2d8) Veneno (metade se ≤metade PV)."
        },
        {
          "name": "Cuspir Lodo do Pântano",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "4d8",
          "dmgType": "Veneno",
          "desc": "Acerto: 18 (4d8) Veneno (ou 9 [2d8] se ≤metade PV)."
        },
        {
          "name": "Realocação Encharcada (Recarga 5–6)",
          "save": "FOR CD 13",
          "desc": "Usa Salto de Poça arrastando 1 alvo no enxame consigo (TR FOR CD 13 evita)."
        }
      ],
      "lore": "Massa brincalhona de enguias elementais de lama que salta entre poças e pode guiar viajantes em troca de guloseimas."
    },
    {
      "id": "tob3_talus_flow",
      "source": "ToB3",
      "priority": 6,
      "name": "Fluxo de Tálus",
      "en": "Talus Flow",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 3
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 16,
        "INT": 5,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 2
      },
      "vulnerabilities": [
        "Trovão"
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
      "senses": "Visão no Escuro 9 m, Sentido Sísmico 36 m; Percepção passiva 13",
      "languages": "Terran",
      "habitats": [
        "Montanha",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Deslizamento / Forma de Cascalho / Camuflagem",
          "desc": "Imóvel parece pedregulho; entrar no espaço após mover 4,5 m+ ou iniciar turno lá exige TR DES CD 13 ou Caído (+ Pancada bônus no deslizamento); passa por 7,5 cm."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas (acertar ambas em Médio/menor o Agarra [CD 13])."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão."
        },
        {
          "name": "Moer",
          "save": "DES CD 13",
          "dmg": "6d6",
          "dmgType": "Concussão",
          "desc": "Alvo no espaço ou agarrado: TR DES CD 13 ou 21 (6d6) Concussão (metade em sucesso), curando o elemental em metade se alvo vivo."
        }
      ],
      "lore": "Elemental da terra esfacelado em cascalho que se mantém coeso sugando sangue de vítimas esmagadas sob avalanches."
    },
    {
      "id": "tob3_smokeplume_zombie",
      "source": "ToB3",
      "priority": 6,
      "name": "Zumbi Pluma-de-Fumaça",
      "en": "Smokeplume Zombie",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 8,
        "CON": 16,
        "INT": 3,
        "SAB": 6,
        "CAR": 5
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão no Fogo / Morte Fumegante / Fortitude de Morto-Vivo",
          "desc": "Vê através de fogo/fumaça; ao morrer cria esfera 4,5 m de fumaça por 1 min (TR CON CD 14 ou 7 [2d6] Veneno/turno); TR CON CD 5+dano fica a 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Fogo",
          "desc": "Acerto: 11 (2d6 + 4) Concussão mais 9 (2d8) Fogo."
        },
        {
          "name": "Sopro de Fumaça (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "2d8+2d6",
          "dmgType": "Fogo",
          "desc": "Cone 4,5 m (fortemente obscurecido 1 turno): TR CON CD 15 ou 9 (2d8) Fogo + 7 (2d6) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Zumbi inchado de carne carbonizada com fogo infernal queimando nas entranhas que se desfaz em nuvem venenosa ao morrer."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_ahu_nixta",
      "source": "CC",
      "priority": 7,
      "name": "Ahu-Nixta",
      "en": "Ahu-Nixta",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 67,
      "hpFormula": "9d10 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 14,
        "INT": 19,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Percepção": 3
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
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Dialeto Obscuro, Dialeto do Vazio",
      "habitats": [
        "Planar (Plano Astral)",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Invólucro Mecânico",
          "desc": "A 0 PV a armadura quebra e o ser emerge (CA 12, 37 PV, FOR 9, desl. 6 m, sem ataques físicos, só magias e imun. Psíquico/Caído; entra/sai com Ação Bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo (pode trocar 2 por 1 magia à vontade)."
        },
        {
          "name": "Lâminas Giratórias",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (2d4 + 3) Cortante."
        },
        {
          "name": "Cetro Bifurcado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Haste Esmagadora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d10 + 3) Concussão."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 14, +6 ataque, sem materiais. À vontade: Medo, Raio de Fogo (2d10), Telecinese."
        }
      ],
      "lore": "Horror polposo estelar que pilota uma armadura mecânica voadora murmurando louvores a deuses sombrios."
    },
    {
      "id": "cc_kinnara",
      "source": "CC",
      "priority": 7,
      "name": "Anjo, Kinnara",
      "en": "Kinnara",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "3",
      "ac": 14,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 14,
        "INT": 13,
        "SAB": 16,
        "CAR": 19
      },
      "saves": {
        "SAB": 5,
        "CAR": 6
      },
      "skills": {
        "Intuição": 5,
        "Atuação": 8
      },
      "resistances": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Todos, Telepatia 18 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Floresta"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Armas Angélicas / Amantes Eternos",
          "desc": "+2d8 Radiante (incluso); nunca pode ser voltado contra seu par."
        }
      ],
      "actions": [
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Radiante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante mais 9 (2d8) Radiante (mágica)."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Radiante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante mais 9 (2d8) Radiante (mágico)."
        },
        {
          "name": "Refrão Discordante (Recarga 5–6)",
          "save": "SAB CD 14",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Não-celestiais em 18 m: TR SAB CD 14 ou 18 (4d8) Psíquico e Amedrontado 1 min (metade sem amedrontar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 14, sem materiais. À vontade: Detectar o Bem e Mal, Orientação, Luz, Estabilizar. 3/dia cada: Enfeitiçar Pessoa, Sono, Palavra Curativa. 1/dia cada: Acalmar Emoções, Cativar, Imobilizar Pessoa."
        }
      ],
      "reactions": [
        {
          "name": "Compartilhar a Dor",
          "desc": "Teleporta para 1,5 m do par atingido e divide o dano igualmente entre ambos."
        }
      ],
      "lore": "Anjo-cisne músico sempre encontrado em pares de amantes eternos dedicados às artes, sabedoria e proteção de templos."
    },
    {
      "id": "cc_bar_brawl",
      "source": "CC",
      "priority": 7,
      "name": "Briga de Taverna",
      "en": "Bar Brawl",
      "size": "Enorme",
      "type": "Humanoide",
      "tag": "Enxame de Humanoides Médios",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 12,
      "hp": 67,
      "hpFormula": "9d12 + 9",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 13,
        "INT": 11,
        "SAB": 10,
        "CAR": 9
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "resistances": [
        "Perfurante",
        "Cortante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Ocupa espaço inimigo e não recupera PV (exceto Coragem Líquida)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo ou dois Dardos."
        },
        {
          "name": "Banqueta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "0 m",
          "dmg": "4d6",
          "dmgType": "Concussão",
          "desc": "Alvo no enxame: 14 (4d6) Concussão (ou 7 [2d6] se ≤metade PV)."
        },
        {
          "name": "Garrafas Quebradas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "0 m",
          "dmg": "4d4",
          "dmgType": "Cortante",
          "desc": "Alvo no enxame: 10 (4d4) Cortante (ou 5 [2d4] se ≤metade PV)."
        },
        {
          "name": "Dardos",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "6/12 m",
          "dmg": "4d4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (4d4) Perfurante (ou 5 [2d4] se ≤metade PV)."
        }
      ],
      "bonusActions": [
        {
          "name": "Coragem Líquida (Recarga 5–6)",
          "desc": "Bebe álcool ganhando 7 (2d6) PV temporários por 1 min."
        }
      ],
      "lore": "Multidão enfurecida de frequentadores de taverna que vira mesas, quebra garrafas e bebe coragem líquida no meio da confusão."
    },
    {
      "id": "cc_pishacha",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Pishacha",
      "en": "Pishacha",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio, Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 60,
      "hpFormula": "11d8 + 11",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 10,
        "SAB": 16,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 2,
        "Percepção": 5
      },
      "vulnerabilities": [
        "Radiante"
      ],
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Darakhul, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Metamorfo",
          "desc": "Polimorfa em tigre ou lobo (mantém estatísticas exceto tamanho)."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Possessão Demoníaca (Recarga 6)",
          "save": "SAB CD 13",
          "desc": "Humanoide a 1,5 m faz TR SAB CD 13 ou possuído (Incapacitado/loucura curta por 3d6 rodadas a cada 1d4 h; loucura longa em descanso; arroz cozido em água benta ou Dissipar o Bem e Mal expulsa)."
        },
        {
          "name": "Invisibilidade",
          "desc": "Fica Invisível (concentração) até atacar."
        }
      ],
      "lore": "Demônio carniceiro de veias incandescentes nascido de almas gananciosas rejeitadas pela reencarnação que enlouquece vítimas por possessão."
    },
    {
      "id": "cc_plaresh",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Plaresh",
      "en": "Plaresh",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Enxame de Demônios Miúdos",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 30,
      "hpFormula": "4d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 2,
        "DES": 17,
        "CON": 16,
        "INT": 6,
        "SAB": 12,
        "CAR": 3
      },
      "resistances": [
        "Concussão",
        "Frio",
        "Fogo",
        "Elétrico",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Veneno"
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
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m (cego além disso), Sentido Sísmico 18 m; Percepção passiva 11",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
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
          "name": "Mandíbulas Trituradoras / Enxame",
          "desc": "Escava madeira/pedra/metal a metade do desl. (-5 CA e metade PV no material); ocupa espaços inimigos."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 13",
          "desc": "Alvo no enxame: 14 (4d6) Perfurante (ou 7 [2d6] ≤metade PV) + TR CON CD 13 ou 7 (2d6) Veneno (metade em sucesso) e -1 CA cumulativo em armadura não mágica (CA 10 destrói)."
        },
        {
          "name": "Infestar Cadáver (1/Descanso Longo)",
          "desc": "Destrói cadáver humanoide no espaço criando um novo Plaresh."
        }
      ],
      "lore": "Enxame de milhares de vermes demoníacos servos de Qorgeth que perfuram pedra e metal e se multiplicam em cadáveres."
    },
    {
      "id": "cc_giant_albino_bat",
      "source": "CC",
      "priority": 7,
      "name": "Morcego Albino Gigante",
      "en": "Giant Albino Bat",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 76,
      "hpFormula": "9d12 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 24
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 15,
        "INT": 7,
        "SAB": 13,
        "CAR": 6
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 11",
      "languages": "Abissal, entende Comum (não fala)",
      "habitats": [
        "Subterrâneo",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da audição."
        },
        {
          "name": "Ecolocalização",
          "desc": "Perde Percepção às Cegas se Surdo."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d4 + 4) Cortante, Agarrado (CD 13) e Contido (máx. 1 Grande/menor)."
        }
      ],
      "lore": "Morcego colossal de pelo branco-sujo e olhos rubros abençoado por Camazotz que comanda colônias inteiras de morcegos."
    },
    {
      "id": "cc_astral_snapper",
      "source": "CC",
      "priority": 7,
      "name": "Mordedor Astral",
      "en": "Astral Snapper",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 12,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 14,
        "INT": 12,
        "SAB": 16,
        "CAR": 8
      },
      "saves": {
        "CON": 4
      },
      "skills": {
        "Arcanismo": 4,
        "Enganação": 1,
        "Percepção": 5,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Planar (Plano Astral)",
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Devorar Astral",
          "desc": "A cada descanso longo o hospedeiro faz TR SAB CD 13: sucesso ejeta o mordedor (Atordoado 1 rodada); falha perde 1d4 CON (0 CON mata e o mordedor rasga o abdômen saindo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras (acertar ambas no mesmo alvo: TR SAB CD 13 ou entra na ferida pelo Plano Astral iniciando Devorar Astral)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d6 + 2) Cortante."
        }
      ],
      "lore": "Aberração pálida de dentes de tubarão que mergulha na ferida de sua presa rumo ao Plano Astral para devorar seus órgãos por dentro."
    },
    {
      "id": "cc_dark_eye",
      "source": "CC",
      "priority": 7,
      "name": "Olho Sombrio",
      "en": "Dark Eye",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Povo Sombrio",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 16,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 15,
        "INT": 9,
        "SAB": 13,
        "CAR": 16
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 13",
      "languages": "Comum, Umbral",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Devoção Sombria / Olhar das Sombras",
          "desc": "Vant. contra Enfeitiçado/Amedrontado; quem iniciar turno em 9 m olhando-o faz TR SAB CD 13 ou 7 (2d6) Psíquico e Incapacitado 1 turno (metade sem incapacitar; pode desviar olhar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Adaga."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Frio",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante mais 4 (1d8) Frio."
        }
      ],
      "lore": "Membro do povo sombrio cujo único olho é um poço de trevas que incapacita quem o encara."
    },
    {
      "id": "cc_bloody_bones",
      "source": "CC",
      "priority": 7,
      "name": "Ossos Sangrentos",
      "en": "Bloody Bones",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 55,
      "hpFormula": "10d8 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 12,
        "INT": 6,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Enganação": 4,
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Fala apenas por Imitação Horripilante",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura Horripilante / Imitação Horripilante",
          "desc": "Inimigo iniciando turno em 3 m faz TR SAB CD 13 ou Amedrontado 1 turno (imune 24h após passar); imita voz/trejeitos sem entender (Intuição CD 14 nota)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras (pode trocar uma por Olhar Sombrio)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (2d4 + 3) Cortante."
        },
        {
          "name": "Olhar Sombrio",
          "save": "SAB CD 13",
          "desc": "Alvo a 18 m: TR SAB CD 13 ou Desvantagem em ataques até fim do próx. turno."
        }
      ],
      "reactions": [
        {
          "name": "Sua Coroa Escorre Vermelho",
          "desc": "Ao sofrer ataque, cura 5 (1d10) PV e ganha res. ao tipo de dano até fim do próx. turno."
        }
      ],
      "lore": "Monstro de crânio esfolado que espreita sob escadas e pontes nutrindo-se de traições e imitando macabramente suas vítimas."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_dust_goblin_chieftain",
      "source": "CC",
      "priority": 7,
      "name": "Chefe Goblin da Poeira",
      "en": "Dust Goblin Chieftain",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Goblinoide",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 16,
      "hp": 44,
      "hpFormula": "8d6 + 16",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 15,
        "INT": 14,
        "SAB": 13,
        "CAR": 13
      },
      "saves": {
        "DES": 6,
        "INT": 4
      },
      "skills": {
        "Intimidação": 3,
        "Furtividade": 8,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Goblin + um idioma antigo",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Mente Alienígena / Ataque Furtivo / Retorcido",
          "desc": "Vant. contra Enfeitiçado/Amedrontado e lê pensamentos superficiais a 9 m; +10 (3d6) Furtivo; atacar escondido exige TR SAB CD 13 ou Amedrontado 1 turno."
        }
      ],
      "actions": [
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante + 4 (1d8) Veneno; TR CON CD 13 ou Envenenado 1 min."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "24/96 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante + 4 (1d8) Veneno; TR CON CD 13 ou Envenenado 1 min."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza Correr, Desengajar ou Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "+2 CA contra um ataque corpo a corpo empunhando arma."
        }
      ],
      "lore": "Líder mutante erudito em línguas esquecidas das terras desoladas capaz de ler pensamentos e aterrorizar presas de emboscada."
    },
    {
      "id": "cc_skull_drake",
      "source": "CC",
      "priority": 7,
      "name": "Draco Crânio",
      "en": "Skull Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "burrow": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 17,
        "CON": 16,
        "INT": 8,
        "SAB": 12,
        "CAR": 10
      },
      "saves": {
        "DES": 5,
        "SAB": 3
      },
      "skills": {
        "Intimidação": 2,
        "Percepção": 3,
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Veneno"
      ],
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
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
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante."
        },
        {
          "name": "Sopro Necrótico (Recarga 6)",
          "save": "CON CD 13",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Cone 4,5 m: TR CON CD 13 ou 14 (4d6) Necrótico (metade em sucesso; 0 PV mata instantaneamente)."
        }
      ],
      "lore": "Draco serpentino necrófago coberto de exoesqueleto ósseo que se camufla em pilhas de ossos e alia-se a necromantes."
    },
    {
      "id": "cc_peluda_drake",
      "source": "CC",
      "priority": 7,
      "name": "Draco Peluda",
      "en": "Peluda Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 16,
        "INT": 6,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "DES": 4,
        "CON": 5
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Floresta",
        "Subterrâneo",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Couro Espinhoso",
          "desc": "Tocar/acertar a 1,5 m exige TR DES CD 13 ou 4 (1d8) Perf. + 3 (1d6) Veneno (gasta 1 dos 24 espinhos)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d10 + 3) Perfurante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Espinho (24/Descanso)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/24 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Sopros (Recarga 5–6)",
          "save": "CON/DES CD 13",
          "dmg": "4d10",
          "dmgType": "Ácido",
          "desc": "Vapor (cone 4,5 m: TR CON CD 13 ou 22 [4d10] Fogo) OU Ácido (linha 4,5×1,5 m: TR DES CD 13 ou 22 [4d10] Ácido; metade em sucesso)."
        }
      ],
      "lore": "Draco áptero coberto de espinhos venenosos escavador de tocas termais frequentemente domado por elfos da selva."
    },
    {
      "id": "cc_bathhouse_drake",
      "source": "CC",
      "priority": 7,
      "name": "Draco de Casa de Banhos",
      "en": "Bathhouse Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "3",
      "ac": 16,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18,
        "swim": 18
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 17,
        "INT": 12,
        "SAB": 18,
        "CAR": 15
      },
      "skills": {
        "Medicina": 6,
        "Persuasão": 4,
        "Percepção": 6
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m, Visão Verdadeira 3 m; Percepção passiva 16",
      "languages": "Comum, Dracônico, Primordial",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Ensaboado",
          "desc": "Vantagem em testes e TR para escapar de agarrões."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras, ou dois Jatos Escaldantes."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Jato Escaldante",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "dmg": "2d6",
          "dmgType": "Fogo",
          "desc": "Acerto: 7 (2d6) Fogo."
        },
        {
          "name": "Explosão de Vapor (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Raio 6 m: TR CON CD 14 ou 14 (4d6) Fogo e Cego 1 min (metade sem cegar)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 14, +6 ataque, sem materiais. À vontade: Criar/Destruir Água, Passo Nebuloso, Prestidigitação. 3/dia cada: Controlar Água, Névoa Obscurecente, Forma Gasosa, Restauração Menor."
        }
      ],
      "lore": "Draco empreendedor e orgulhoso que constrói casas de banhos de mármore luxuosas servidas por kobolds."
    },
    {
      "id": "cc_dragonborn_edjet",
      "source": "CC",
      "priority": 7,
      "name": "Draconato Edjet",
      "en": "Dragonborn Edjet",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Draconato",
      "alignment": "Leal e Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 14,
        "INT": 10,
        "SAB": 13,
        "CAR": 13
      },
      "saves": {
        "FOR": 5,
        "CON": 4
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 4
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Planície",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Linha de Batalha / Vantagem Marcial",
          "desc": "Vant. contra Amedrontado perto de 2 aliados; +10 (3d6) 1×/turno com aliado a 1,5 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo ou à distância."
        },
        {
          "name": "Alabarda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante."
        },
        {
          "name": "Sopro de Fogo (1/Descanso)",
          "save": "DES CD 13",
          "dmg": "3d6",
          "dmgType": "Fogo",
          "desc": "Cone 4,5 m: TR DES CD 13 ou 10 (3d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Alabardeiro disciplinado da infantaria pesada de impérios dracônicos que luta em formação fechada."
    },
    {
      "id": "cc_wasteland_dragon_wyrmling",
      "source": "CC",
      "priority": 7,
      "name": "Dragão das Terras Desoladas Filhote",
      "en": "Wasteland Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 17,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "burrow": 4.5,
        "climb": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 17,
        "INT": 12,
        "SAB": 11,
        "CAR": 13
      },
      "saves": {
        "DES": 2,
        "CON": 5,
        "SAB": 2,
        "CAR": 3
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 2
      },
      "immunities": [
        "Energia"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante."
        },
        {
          "name": "Sopro de Energia Distorcida (Recarga 6)",
          "save": "DES CD 11",
          "dmg": "5d8",
          "dmgType": "Energia",
          "desc": "Linha 6×1,5 m: TR DES CD 11 ou 22 (5d8) Energia (metade em sucesso)."
        }
      ],
      "lore": "Filhote de escamas enferrujadas mutado por cataclismos arcanos que cospe energia pura e odeia conjuradores."
    },
    {
      "id": "cc_far_wanderer",
      "source": "CC",
      "priority": 7,
      "name": "Viajante Distante",
      "en": "Far Wanderer",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 88,
      "hpFormula": "16d8 + 16",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 12,
        "INT": 17,
        "SAB": 11,
        "CAR": 10
      },
      "saves": {
        "DES": 6
      },
      "skills": {
        "Arcanismo": 5,
        "Percepção": 2,
        "Furtividade": 6
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Planar (Plano Astral)",
        "Floresta"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Mercador",
          "desc": "Entende qualquer idioma falado/escrito e lê pensamentos superficiais a 9 m sem limite."
        }
      ],
      "actions": [
        {
          "name": "Lâmina de Poeira Estelar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Frio",
          "desc": "Acerto: 11 (2d8 + 2) Cortante mais 2 (1d4) Frio."
        },
        {
          "name": "Arco de Poeira Estelar",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "45/180 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Frio",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante mais 2 (1d4) Frio."
        },
        {
          "name": "Chamado a Yorama (1/Dia)",
          "save": "SAB CD 13",
          "dmg": "2d6",
          "dmgType": "Psíquico",
          "desc": "Alvo a 18 m: TR SAB CD 13 ou 7 (2d6) Psíquico e Atordoado 1 turno (metade sem atordoar), OU cura 14 (4d6) PV de aliado."
        }
      ],
      "bonusActions": [
        {
          "name": "Viajante",
          "desc": "Teleporta-se até 9 m num lampejo estelar."
        }
      ],
      "lore": "Comerciante estelar élfico de pele constelada da Corte das Estrelas Incontáveis que entende todo idioma e estuda discórdia."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_ghoulsteed",
      "source": "CC",
      "priority": 7,
      "name": "Corcel Carniçal",
      "en": "Ghoulsteed",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 16,
        "INT": 6,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Percepção": 2
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Darakhul",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Bote / Corrida (3/Dia) / Fortitude Morta-Viva",
          "desc": "Bote 6 m+; Correr extra como Ação Bônus; TR CON CD 5+dano evita 0 PV (salvo Radiante/crítico)."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante e ganha 5 (1d10) PV temporários (acumula até 10; Bote 6 m+: TR FOR CD 14 ou Caído, Mordida bônus)."
        }
      ],
      "lore": "Montaria quadrúpede inteligente criada de humanoides mortos por excesso necrótico que finge ser muda para espionar seus donos."
    },
    {
      "id": "cc_paper_golem_swarm",
      "source": "CC",
      "priority": 7,
      "name": "Enxame de Golens de Papel",
      "en": "Paper Golem Swarm",
      "size": "Médio",
      "type": "Constructo",
      "tag": "Enxame de Constructos Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 55,
      "hpFormula": "10d8 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 12,
        "INT": 3,
        "SAB": 7,
        "CAR": 3
      },
      "vulnerabilities": [
        "Fogo"
      ],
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
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 9 m; Percepção passiva 8",
      "languages": "Entende os idiomas do criador, mas não fala",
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
          "name": "Aparência Falsa / Enxame",
          "desc": "Imóvel parece pilha de papel; ocupa espaços e passa por frestas de papel."
        }
      ],
      "actions": [
        {
          "name": "Corte de Papel",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "4d6",
          "dmgType": "Cortante",
          "desc": "Alvo no enxame: 14 (4d6) Cortante (ou 7 [2d6] ≤metade PV; +Veneno se Mancha de Tinta)."
        },
        {
          "name": "Redemoinho (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "2d6",
          "dmgType": "Cortante",
          "desc": "Raio 1,5 m: TR DES CD 13 ou 7 (2d6) Cortante (metade em sucesso; aplica Mancha de Tinta)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mancha de Tinta (Recarga 4–6)",
          "desc": "Próx. Corte de Papel ou Redemoinho exige TR CON CD 13 ou +5 (2d4) Veneno."
        }
      ],
      "lore": "Resma inteira de páginas afiadas envenenadas girando num turbilhão cortante por bibliotecas arcanas."
    },
    {
      "id": "cc_gnoll_slaver",
      "source": "CC",
      "priority": 7,
      "name": "Escravagista Gnoll",
      "en": "Gnoll Slaver",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Gnoll",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 15,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 14,
        "INT": 12,
        "SAB": 11,
        "CAR": 12
      },
      "skills": {
        "Atletismo": 6,
        "Intimidação": 5,
        "Percepção": 2,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Gnoll",
      "habitats": [
        "Planície",
        "Deserto",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Ao reduzir criatura a 0 PV corpo a corpo, move metade do desl. e faz 1 Mordida como Ação Bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e dois Chicotes, ou três Arcos Longos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Chicote",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d4 + 4) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Ameaçar Cativos (Recarga 5–6)",
          "save": "SAB CD 15",
          "desc": "Até 3 cativos a 9 m: TR SAB CD 15 ou Desv. por 1 min em tudo que contrarie suas ordens."
        }
      ],
      "lore": "Capitão caçador de escravos gnoll armado com chicote, algemas e arco longo que patrulha fronteiras de sociedades escravagistas."
    },
    {
      "id": "cc_preta",
      "source": "CC",
      "priority": 7,
      "name": "Fantasma Faminto, Preta",
      "en": "Preta",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 15
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Floresta",
        "Planície",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Etérea",
          "desc": "Enxerga 18 m no Plano Etéreo a partir do Plano Material e vice-versa."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Sifão de Sangue e faz dois ataques de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d6 + 2) Cortante."
        },
        {
          "name": "Sifão de Sangue",
          "save": "CON CD 13",
          "dmg": "2d6",
          "dmgType": "Necrótico",
          "desc": "Alvo a 9 m: TR CON CD 13 ou 7 (2d6) Necrótico (cura o preta pela metade)."
        },
        {
          "name": "Forma Etérea / Ilusionista Oculto",
          "desc": "Alterna entre Material e Etéreo; ou fica Invisível sem rastros podendo criar 2 Ilusões Menores (concentração)."
        }
      ],
      "lore": "Espírito esquálido sedento por sangue que usa invisibilidade e ilusões sonoras para atrair viajantes noturnos."
    },
    {
      "id": "cc_gloomflower",
      "source": "CC",
      "priority": 7,
      "name": "Flor-do-Luto",
      "en": "Gloomflower",
      "size": "Miúdo",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 12,
      "hp": 44,
      "hpFormula": "8d4 + 24",
      "initBonus": -2,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 10,
        "DES": 6,
        "CON": 16,
        "INT": 1,
        "SAB": 6,
        "CAR": 18
      },
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 8",
      "languages": "Entende todos os idiomas em 36 m, Telepatia 36 m",
      "habitats": [
        "Planar (Plano das Sombras)",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Nublar / Grito Psíquico",
          "desc": "Ataques visuais contra ela têm Desvantagem; ao sofrer dano, raio 3 m faz TR SAB CD 14 ou 7 (2d6) Psíquico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Golpe Psíquico."
        },
        {
          "name": "Golpe Psíquico",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "36 m",
          "dmg": "3d6",
          "dmgType": "Psíquico",
          "desc": "Acerto: 10 (3d6) Psíquico."
        },
        {
          "name": "Visões Corruptoras (Recarga 5–6)",
          "save": "SAB CD 14",
          "dmg": "2d6",
          "dmgType": "Psíquico",
          "desc": "Alvos em 18 m: TR SAB CD 14 ou 7 (2d6) Psíquico/turno e ataca criatura a 1,5 m por 1 min (0 PV dá alucinações permanentes com Desv. testes até Remover Maldição; sucesso fica Incapacitado 1 turno)."
        }
      ],
      "lore": "Flor negra brilhante brotada na sombra de viajantes mortos ou enlouquecidos no Reino das Sombras que bombardeia mentes com pavor."
    },
    {
      "id": "cc_keg_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem Barril",
      "en": "Keg Golem",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 11,
      "hp": 52,
      "hpFormula": "7d8 + 21",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 16,
        "INT": 8,
        "SAB": 7,
        "CAR": 3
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Montanha",
        "Subterrâneo"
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
          "name": "Barril Vazio / Investida Rolante",
          "desc": "Armazena 20 galões (se esvaziar: desl. 0 e Desv. ataques até reabastecer); Investida 4,5 m+ derruba (TR DES CD 13)."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão (Investida Rolante 4,5 m+: TR DES CD 13 ou Caído, Pancada bônus)."
        },
        {
          "name": "Jato de Cerveja (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "2d8",
          "dmgType": "Veneno",
          "desc": "Linha 4,5×1,5 m (gasta 1 galão): TR CON CD 13 ou 9 (2d8) Veneno e Envenenado 1 min (metade sem envenenar)."
        }
      ],
      "lore": "Barril rúnico anão de 75 litros com rosto forjado em metal que serve cerveja em viagens e jorra jatos embriagantes em combate."
    },
    {
      "id": "cc_bronze_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem de Bronze",
      "en": "Bronze Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 66,
      "hpFormula": "7d10 + 28",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 6,
        "CON": 18,
        "INT": 1,
        "SAB": 10,
        "CAR": 1
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Fogo"
      ],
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo"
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
          "name": "Corpo Fervente",
          "desc": "Tocar ou golpear corpo a corpo a 1,5 m causa 5 (1d10) Fogo."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d8 + 3) Concussão e Agarrado (CD 13; máx. 1 Médio/menor)."
        },
        {
          "name": "Touro de Bronze",
          "desc": "Faz Pancada em agarrado; em acerto tranca na caldeira peitoral (Cego, Contido, cobertura total, 14 [4d6] Fogo/turno; Atletismo CD 13 abre)."
        }
      ],
      "lore": "Estátua oca de bronze equipada com caldeira arcana escaldante criada como protótipo dos golens a vapor para vigiar prisões."
    },
    {
      "id": "cc_wood_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem de Madeira",
      "en": "Wood Golem",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 14,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 15,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "vulnerabilities": [
        "Fogo"
      ],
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
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Floresta"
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d8 + 4) Concussão."
        }
      ],
      "lore": "O mais robusto dos golens menores, esculpido em madeira resistente e suscetível ao fogo."
    },
    {
      "id": "cc_ghost_boar",
      "source": "CC",
      "priority": 7,
      "name": "Javali Fantasma",
      "en": "Ghost Boar",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 13,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 16,
        "INT": 7,
        "SAB": 12,
        "CAR": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida / Passo Incorpóreo / Implacável (1/Descanso)",
          "desc": "Investida 6 m+; atravessa criaturas/objetos ao mover (5 [1d10] Energia se encerrar em objeto); dano ≤15 que o zeraria deixa em 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Presa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante (+10 [3d6] e TR FOR CD 14 ou Caído após Investida 6 m+)."
        }
      ],
      "reactions": [
        {
          "name": "Golpe de Presa",
          "desc": "Ao sofrer ataque corpo a corpo de alvo a 1,5 m, faz 1 ataque de Presa."
        }
      ],
      "lore": "Javali albino de experimento mágico fracassado que fica incorpóreo enquanto corre atravessando paredes e árvores."
    },
    {
      "id": "cc_swolbold",
      "source": "CC",
      "priority": 7,
      "name": "Kobold Bombado",
      "en": "Swolbold",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 11,
        "CON": 15,
        "INT": 6,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 6
      },
      "resistances": [
        "Concussão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Dracônico",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Ataque Saltador",
          "desc": "Após Correr e parar a 1,5 m de alvo, faz 1 Pancada com Desvantagem como Ação Bônus."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão, Agarrado (CD 14) e Contido (máx. 1 Grande/menor)."
        },
        {
          "name": "Esmagar",
          "save": "FOR CD 14",
          "dmg": "5d6+4",
          "dmgType": "Concussão",
          "desc": "Alvo agarrado faz TR FOR CD 14 ou 21 (5d6 + 4) Concussão (metade em sucesso)."
        }
      ],
      "lore": "Brutamontes musculoso da altura de um anão usado por tribos kobolds como aríete vivo e escudo de vanguarda."
    },
    {
      "id": "cc_korrigan",
      "source": "CC",
      "priority": 7,
      "name": "Korrigan",
      "en": "Korrigan",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 14,
      "hp": 66,
      "hpFormula": "12d6 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 14,
        "CAR": 17
      },
      "skills": {
        "Acrobacia": 5,
        "Atuação": 5
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Gnômico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência Ímpia",
          "desc": "Vantagem em TR contra magias e efeitos de clérigos ou paladinos."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Hálito Mortal (Recarga 4–6)",
          "save": "CON CD 14",
          "dmg": "6d6",
          "dmgType": "Veneno",
          "desc": "Alvo a 1,5 m: TR CON CD 14 ou 21 (6d6) Veneno (metade em sucesso)."
        },
        {
          "name": "Folia Encantadora (1/Dia à Noite)",
          "save": "SAB CD 13",
          "desc": "Humanoides em 18 m: TR SAB CD 13 (+1 por korrigan extra, máx. 19) ou Enfeitiçados e Incapacitados dançando 1 min (concentração)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13, sem materiais. 3/dia cada: Enfeitiçar Pessoa, Cativar, Riso Histérico, Passo Nebuloso. 1/dia: Adivinhação."
        }
      ],
      "reactions": [
        {
          "name": "Pegue-me Se Puder",
          "desc": "Quando criatura chega a 1,5 m, conjura Passo Nebuloso."
        }
      ],
      "lore": "Fada florestal profética de cabelos floridos que se torna bela à noite e envelhece de dia, atraindo mortais para danças exaustivas."
    },
    {
      "id": "cc_ghast_of_leng",
      "source": "CC",
      "priority": 7,
      "name": "Lívido de Leng",
      "en": "Ghast of Leng",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 127,
      "hpFormula": "17d10 + 34",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 17,
        "CON": 14,
        "INT": 4,
        "SAB": 9,
        "CAR": 6
      },
      "saves": {
        "CON": 4,
        "SAB": 1
      },
      "skills": {
        "Percepção": 1
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Dialeto do Vazio",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Frenesi de Sangue / Hipersensibilidade Solar",
          "desc": "Vantagem corpo a corpo contra feridos; sofre 20 Radiante ao iniciar turno sob sol (e Desv. em ataques/testes)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        }
      ],
      "lore": "Carnívoro subterrâneo sem nariz vindo do Planalto de Leng com cascos de lebre que caça em matilhas frenéticas e odeia luz solar."
    },
    {
      "id": "cc_snow_hag",
      "source": "CC",
      "priority": 7,
      "name": "Megera da Neve",
      "en": "Snow Hag",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 17,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 13,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Arcanismo": 3,
        "Enganação": 5,
        "Sobrevivência": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Gigante, Silvestre",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Caminhar no Gelo",
          "desc": "Ignora testes e terreno difícil de gelo e neve."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d8 + 3) Cortante."
        },
        {
          "name": "Abraço Gélido (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "6d6",
          "dmgType": "Frio",
          "desc": "Raio 4,5 m: TR CON CD 13 ou 21 (6d6) Frio e Contido em gelo 1 min (FOR CD 13 ou gelo CA 10, 5 PV, vuln. Fogo/Conc.; metade sem prender)."
        },
        {
          "name": "Aparência Ilusória / Conjuração",
          "desc": "Disfarce ilusório (Investigação CD 20); Carisma CD 13, +5 ataque (sem materiais): Ilusão Menor, Prestidigitação, Raio de Gelo (à vontade); 1/dia Enfeitiçar Pessoa, Névoa Obscurecente, Nevasca."
        }
      ],
      "lore": "Filha exilada da Rainha da Neve que semeia discórdia vendendo amuletos e dá à luz donzelas de gelo."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_purple_slime",
      "source": "CC",
      "priority": 7,
      "name": "Gosma Púrpura",
      "en": "Purple Slime",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 7,
      "hp": 76,
      "hpFormula": "8d10 + 32",
      "initBonus": -1,
      "speed": {
        "walk": 6,
        "climb": 3,
        "swim": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 8,
        "CON": 18,
        "INT": 2,
        "SAB": 6,
        "CAR": 1
      },
      "skills": {
        "Furtividade": 1
      },
      "immunities": [
        "Ácido",
        "Frio"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer."
        },
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Camuflagem Subaquática",
          "desc": "Vantagem em Furtividade submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espinho."
        },
        {
          "name": "Espinho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 6 (1d8 + 2) Perf. + 10 (3d6) Veneno; TR CON CD 14 ou -1d4 FOR até descanso (0 FOR mata)."
        }
      ],
      "lore": "Limo aquático iridescente que espreita em águas rasas e dispara espinhos ocos injetando enzimas necrosantes de músculos."
    },
    {
      "id": "cc_werehyena",
      "source": "CC",
      "priority": 7,
      "name": "Homem-Hiena",
      "en": "Werehyena",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Gnoll, Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 5
      },
      "senses": "Percepção passiva 12",
      "languages": "Gnoll (não fala em forma de hiena)",
      "habitats": [
        "Planície",
        "Deserto",
        "Colina"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos (Gnoll/Híbrida)",
          "desc": "Faz uma Mordida e uma Garras ou Cimitarra."
        },
        {
          "name": "Mordida (Hiena/Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante; Humanoide faz TR CON CD 12 ou licantropia demoníaca (não-gnoll morre na 1ª lua cheia virando gnoll demônio; só Remover Maldição + beber icor de demônio recém-morto cura)."
        },
        {
          "name": "Garras (Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (2d4 + 3) Cortante."
        },
        {
          "name": "Cimitarra (Gnoll/Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Metamorfo",
          "desc": "Alterna entre gnoll, híbrido e hiena (desl. 15 m)."
        }
      ],
      "lore": "Gnoll agraciado com possessão demoníaca licantrópica cuja mordida transforma não-gnolls em demônios na primeira lua cheia."
    },
    {
      "id": "cc_werebat",
      "source": "CC",
      "priority": 7,
      "name": "Homem-Morcego",
      "en": "Werebat",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Humano, Metamorfo",
      "alignment": "Leal e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 71,
      "hpFormula": "13d8 + 13",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 12,
        "INT": 10,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 13",
      "languages": "Comum (não fala em forma de morcego)",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Audição Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da audição."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Ecolocalização",
          "desc": "Perde Percepção às Cegas se Surdo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos (Humanoide/Híbrida)",
          "desc": "Faz duas Maças (humanoide), ou uma Mordida e uma Garras ou Maça (híbrida)."
        },
        {
          "name": "Mordida (Morcego/Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 7 (2d4 + 2) Perfurante; Humanoide faz TR CON CD 14 ou licantropia de homem-morcego."
        },
        {
          "name": "Garras (Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Maça (Humanoide/Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d6 + 2) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Metamorfo",
          "desc": "Alterna entre humanoide, híbrido e morcego Médio (voo 15 m)."
        }
      ],
      "lore": "Caçador noturno venerado em cultos de deuses morcego que comanda enxames de morcegos e voa silenciosamente (desl. 12 m, voo 15 m em morcego/híbrido)."
    },
    {
      "id": "cc_shadow_ooze",
      "source": "CC",
      "priority": 7,
      "name": "Limo das Sombras",
      "en": "Shadow Ooze",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 8,
      "hp": 76,
      "hpFormula": "9d8 + 36",
      "initBonus": -2,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 6,
        "CON": 18,
        "INT": 2,
        "SAB": 6,
        "CAR": 2
      },
      "skills": {
        "Furtividade": 2
      },
      "immunities": [
        "Ácido",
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
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Aura de Escuridão",
          "desc": "Devora toda luz natural e mágica em 9 m (fortemente obscurecido exceto para feéricos das sombras)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Pseudópode e usa Apagar."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico + 1d6 Ácido",
          "desc": "Acerto: 10 (2d6 + 3) Concussão + 7 (2d6) Necrótico + 3 (1d6) Ácido."
        },
        {
          "name": "Apagar",
          "desc": "Extingue ou dissipa uma fonte de luz natural ou mágica a 18 m."
        }
      ],
      "lore": "Globo de escuridão líquida usado por feéricos das sombras como guardião que devora luz ao redor (variante Congelante é imune a Frio e causa 5 [2d4] Frio em golpes metálicos)."
    },
    {
      "id": "cc_megapede",
      "source": "CC",
      "priority": 7,
      "name": "Megapede",
      "en": "Megapede",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 15,
        "INT": 2,
        "SAB": 7,
        "CAR": 3
      },
      "immunities": [
        "Ácido"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sentido de Metal",
          "desc": "Detecta direção e tipo de qualquer metal a até 180 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Ferrão e uma Mordida (ou Consumir Metal)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Ácido",
          "desc": "Acerto: 10 (2d6 + 3) Cortante + 3 (1d6) Ácido e Agarrado (CD 13; Vant. ataques contra agarrado, máx. 1 Grande/menor)."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 8 (1d10 + 3) Perf.; TR CON CD 13 ou Envenenado 1 min."
        },
        {
          "name": "Consumir Metal / Jato Ácido (Recarga 6)",
          "save": "FOR/DES CD 13",
          "dmg": "4d8",
          "dmgType": "Ácido",
          "desc": "Consome metal solto ou de agarrado (TR FOR CD 13; mágico tem Vant. e dura 1d4 h no estômago); ou linha 9×1,5 m (sem agarrar): TR DES CD 13 ou 18 (4d8) Ácido."
        }
      ],
      "lore": "Centopeia subterrânea de 4,5 metros devoradora de ouro e platina que invade minas forçando anões a usar armas de vidro."
    },
    {
      "id": "cc_orthrus",
      "source": "CC",
      "priority": 7,
      "name": "Ortros",
      "en": "Orthrus",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "3",
      "ac": 13,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 16,
        "INT": 8,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "SAB": 3
      },
      "skills": {
        "Percepção": 5,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Três Cabeças / Vigília",
          "desc": "Vant. em Percepção e contra Cego/Enfeitiçado/Surdo/Amedrontado/Atordoado/Inconsciente; uma cabeça sempre vigia no sono."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas Caninas (acertar ambas no mesmo alvo: TR FOR CD 12 ou Caído) e uma Mordida de Serpente."
        },
        {
          "name": "Mordida (Cabeça Canina)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Mordida (Cabeça de Serpente)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "save": "CON CD 12",
          "desc": "Acerto: 5 (1d4 + 3) Perf. + TR CON CD 12 ou 14 (4d6) Veneno e Envenenado 1 min (metade sem envenenar)."
        }
      ],
      "lore": "Cão de guarda de duas cabeças caninas e cauda de víbora criado por uma rainha feiticeira, célebre pela lealdade e mente única."
    },
    {
      "id": "cc_black_sun_priestess",
      "source": "CC",
      "priority": 7,
      "name": "Sacerdotisa Orc do Sol Negro",
      "en": "Black Sun Priestess",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Orc",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 9,
        "SAB": 16,
        "CAR": 14
      },
      "skills": {
        "Intuição": 6,
        "Intimidação": 6,
        "Religião": 1
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Orc",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Sensibilidade à Luz",
          "desc": "Sob luz plena, Desvantagem em jogadas de ataque e testes de Percepção baseados na visão."
        },
        {
          "name": "Visão do Sol Negro",
          "desc": "Vê em escuridão mágica."
        }
      ],
      "actions": [
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d8 + 3) Concussão."
        },
        {
          "name": "Conjuração",
          "desc": "Clériga 6º, Sabedoria CD 13, +5 ataque. Truques: Orientação, Consertar, Resistência, Chama Sagrada. 1º (4): Perdição, Comando, Curar Ferimentos, Detectar Magia. 2º (3): Augúrio, Arma Espiritual. 3º (3): Animar Mortos, Rogar Maldição, Guardiões Espirituais."
        }
      ],
      "bonusActions": [
        {
          "name": "Agressivo",
          "desc": "Move seu desl. em direção a um inimigo visível."
        }
      ],
      "lore": "Líder religiosa de rosto pintado de caveira que conduz incursões noturnas de orcs do Sol Negro em busca de corações vivos."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_thread_bound_constrictor_snake",
      "source": "CC",
      "priority": 7,
      "name": "Serpente Constritora Tecida",
      "en": "Thread-Bound Constrictor Snake",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "3",
      "ac": 12,
      "hp": 67,
      "hpFormula": "9d12 + 9",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 12,
        "INT": 1,
        "SAB": 10,
        "CAR": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Suscetibilidade Antimagia / Forma Mutável",
          "desc": "Incapacitada em Campo Antimagia (Dissipar Magia TR CON volta ao tecido 1 min); ocupa espaço hostil e passa por 2,5 cm."
        }
      ],
      "actions": [
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão, Agarrado (CD 16) e Contido (máx. 1)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante."
        }
      ],
      "lore": "Constructo tecido em tapetes e tapeçarias que salta do tecido quando ativado e regenera ao amanhecer se o pano permanecer intacto."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_fang_of_the_great_wolf",
      "source": "CC",
      "priority": 7,
      "name": "Presa do Grande Lobo",
      "en": "Fang of the Great Wolf",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "3",
      "ac": 14,
      "hp": 65,
      "hpFormula": "10d10 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 13,
        "INT": 9,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Intuição": 3,
        "Percepção": 5,
        "Religião": 1
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Goblin, Worg",
      "habitats": [
        "Floresta",
        "Planície",
        "Ártico"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (3d6 + 3) Perfurante, Agarrado (CD 13) e Contido (máx. 1 Médio/menor)."
        },
        {
          "name": "Poder do Grande Lobo (1/Descanso)",
          "desc": "Cresce 1 tamanho por 1 min (como Aumentar) e libera Engolir (Mordida em agarrado engole Médio/menor: Cego, Contido, 10 [3d6] Ácido/turno; ≥10 dano interno TR CON CD 11 regurgita)."
        }
      ],
      "lore": "Worg sacerdote iniciado no culto do Grande Lobo que coleciona braceletes de guerreiros, recusa cavaleiros e cresce para engolir presas."
    },
    /* === ENTREGA 34C (FINAL): Creature Codex Revised (Parte 5 — Bloco 3/3) === */
    {
      "id": "cc_war_chaplain",
      "source": "CC",
      "priority": 7,
      "name": "Capelão de Guerra",
      "en": "War Chaplain",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento Leal",
      "cr": "3",
      "ac": 16,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 14,
        "INT": 11,
        "SAB": 14,
        "CAR": 11
      },
      "saves": {
        "SAB": 4,
        "CAR": 2
      },
      "skills": {
        "Medicina": 4,
        "Religião": 2
      },
      "senses": "Percepção passiva 12",
      "languages": "Dois idiomas quaisquer",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d8 + 2) ou 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Cura do Deus da Guerra (Recarga 5–6)",
          "desc": "Aliado em combate corpo a corpo em 9 m recupera 10 (3d6) PV."
        },
        {
          "name": "Conjuração",
          "desc": "Clérigo 5º, Sabedoria CD 12, +4 ataque. Truques: Luz, Resistência, Chama Sagrada, Estabilizar. 1º (4): Bênção, Curar Ferimentos, Palavra Curativa, Proteção Bem/Mal. 2º (3): Restauração Menor, Arma Espiritual. 3º (2): Sinal de Esperança."
        }
      ],
      "bonusActions": [
        {
          "name": "Ordens Divinas",
          "desc": "Comanda 1 aliado em 9 m a fazer 1 ataque contra um alvo que o capelão atacou nesta rodada."
        }
      ],
      "lore": "Clérigo militar honrado que abençoa tropas antes da batalha, impõe disciplina e ampara feridos e viúvas após o combate."
    },
    {
      "id": "cc_xenabsorber",
      "source": "CC",
      "priority": 7,
      "name": "Xenabsorvedor",
      "en": "Xenabsorber",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "3",
      "ac": 15,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 15,
        "INT": 10,
        "SAB": 13,
        "CAR": 15
      },
      "skills": {
        "Enganação": 4,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Disfarce",
          "desc": "Vantagem em Enganação para se passar pelo tipo de criatura que imita com ≥1 traço copiado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d10 + 3) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Mimetismo de Traços",
          "desc": "Copia 1 traço físico, ataque ou reação não mágica de Besta/Humanoide ND ≤3 visto em 7 dias (máx. 5 traços, máx. 2 ataques; dano 8 [1d10+3], CD 13; sem Enxame/Metamorfo/Conjuração/veneno)."
        }
      ],
      "lore": "Impostor de cristal azul que copia até cinco traços físicos e ataques não mágicos de bestas e humanoides vistos na última semana."
    },
    {
      "id": "cc_mold_zombie",
      "source": "CC",
      "priority": 7,
      "name": "Zumbi de Mofo",
      "en": "Mold Zombie",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "3",
      "ac": 13,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 8,
        "CON": 16,
        "INT": 3,
        "SAB": 6,
        "CAR": 5
      },
      "saves": {
        "FOR": 5,
        "SAB": 0
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fortitude Morta-Viva",
          "desc": "Ao cair a 0 PV (salvo Radiante ou crítico), TR CON CD 5 + dano deixa em 1 PV."
        },
        {
          "name": "Morte de Esporos",
          "desc": "Ao morrer sem Fortitude explode em 1,5 m: TR CON CD 13 ou 9 (2d8) Necrótico e Varíola Iumenta."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 6 (1d6 + 3) Concussão mais 7 (2d6) Necrótico."
        },
        {
          "name": "Sopro da Peste (Recarga 6)",
          "save": "CON CD 13",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "desc": "Cone 4,5 m: TR CON CD 13 ou 10 (3d6) Necrótico e contrai Varíola Iumenta (em 1d4 dias: TR CON CD 13/descanso longo ou 7 [2d6] Necr. reduzindo PV máx.; 2 sucessos curam; morrer gera Zumbi de Mofo em 1d4 h)."
        }
      ],
      "lore": "Cadáver coberto de pústulas negras reanimado pelos esporos fúngicos da flor iumenta que explode ao morrer."
    }
  ];

  monApi.registerMonsters(ND_3_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
