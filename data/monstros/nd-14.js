/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 14
   Arquivo: data/monstros/nd-14.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_14_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_adult_black_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão Negro Adulto",
      "en": "Adult Black Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "14",
      "crLair": "15",
      "ac": 19,
      "hp": 195,
      "hpFormula": "17d12 + 85",
      "initBonus": 12,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 14,
        "CON": 21,
        "INT": 14,
        "SAB": 13,
        "CAR": 19
      },
      "saves": {
        "DES": 7,
        "SAB": 6
      },
      "skills": {
        "Percepção": 11,
        "Furtividade": 7
      },
      "immunities": [
        "Ácido"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 21",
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
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Flecha Ácida de Melf (3º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Ácido",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 13 (2d6 + 6) Cortante mais 4 (1d8) Ácido."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "12d8",
          "dmgType": "Ácido",
          "desc": "TR DES CD 18, linha de 18 m por 1,5 m. Falha: 54 (12d8) Ácido (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 17, +9 ataque mágico), sem componentes materiais. À vontade: Detectar Magia, Medo, Flecha Ácida de Melf (3º círculo). 1/dia cada: Falar com os Mortos, Esfera Vitriólica."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Nuvem de Insetos",
          "save": "DES CD 17",
          "dmg": "4d10",
          "dmgType": "Veneno",
          "desc": "TR DES CD 17, uma criatura visível a até 36 m. Falha: 22 (4d10) Veneno e Desvantagem em TR de Concentração até o fim do próximo turno dela (1/rodada)."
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
      "lore": "Tiranos da decadência que corrompem pântanos inteiros e acumulam relíquias de impérios arruinados."
    },
    {
      "id": "mm24_adult_copper_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Cobre Adulto",
      "en": "Adult Copper Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Caótico e Bom",
      "cr": "14",
      "crLair": "15",
      "ac": 18,
      "hp": 184,
      "hpFormula": "16d12 + 80",
      "initBonus": 11,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 24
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
        "Furtividade": 6
      },
      "immunities": [
        "Ácido"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 22",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Colina"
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
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro da Lentidão ou Conjuração para lançar Espinho Mental (4º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d10+6",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Ácido",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 17 (2d10 + 6) Cortante mais 4 (1d8) Ácido."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "12d8",
          "dmgType": "Ácido",
          "desc": "TR DES CD 18, linha de 18 m por 1,5 m. Falha: 54 (12d8) Ácido (metade em sucesso)."
        },
        {
          "name": "Sopro da Lentidão",
          "save": "CON CD 18",
          "desc": "TR CON CD 18, cone de 18 m. Falha: sem Reações, deslocamento pela metade e apenas ação OU ação bônus até o fim do próximo turno dele."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 17), sem componentes materiais. À vontade: Detectar Magia, Espinho Mental (4º círculo), Ilusão Menor, Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração). 1/dia cada: Restauração Maior, Imagem Maior."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Magia Risível",
          "save": "CAR CD 17",
          "dmg": "7d6",
          "dmgType": "Psíquico",
          "desc": "TR CAR CD 17, criatura visível a até 27 m. Falha: 24 (7d6) Psíquico e subtrai 1d6 de testes de atributo e ataques até o fim do próximo turno dela (1/rodada)."
        },
        {
          "name": "Choque Mental",
          "desc": "Usa Conjuração para lançar Espinho Mental (4º círculo) (1/rodada)."
        },
        {
          "name": "Bote",
          "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
        }
      ],
      "lair": "Bichinhos Tagarelas (Feras Miúdas a 9 km falam e entendem Dracônico); Crises de Riso (rolar 1 em Teste d20 a 1,5 km exige TR SAB CD 15 ou fica Incapacitado rindo até o fim do próximo turno).",
      "lore": "Anfitriões generosos e bem-humorados que conectam amigos e ajudam comunidades a se reconstruírem."
    },
    {
      "id": "mm24_death_tyrant",
      "source": "MM2024",
      "priority": 1,
      "name": "Tirano da Morte",
      "en": "Death Tyrant",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "Observador",
      "alignment": "Leal e Mau",
      "cr": "14",
      "crLair": "15",
      "ac": 19,
      "hp": 195,
      "hpFormula": "26d10 + 52",
      "initBonus": 12,
      "speed": {
        "walk": 1.5,
        "fly": 12,
        "hover": true
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 14,
        "INT": 19,
        "SAB": 15,
        "CAR": 19
      },
      "saves": {
        "CON": 7,
        "SAB": 7
      },
      "skills": {
        "Percepção": 12
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 22",
      "languages": "Dialeto Obscuro, Subcomum",
      "habitats": [
        "Subterrâneo"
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
          "desc": "Usa Raios Oculares três vezes."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Raios Oculares",
          "desc": "Dispara aleatoriamente 1 raio (1d10, rerrole repetidos no turno) contra alvo visível a até 36 m (CD 17): 1-Enfeitiçar (SAB, 13 [3d8] Psíquico + Enfeitiçado 1h); 2-Paralisante (CON, Paralisado 1 min); 3-Medo (SAB, 10 [3d6] Psíquico + Amedrontado 1 turno); 4-Lentidão (CON, 18 [4d8] Necrótico + ½ desloc., sem Reação, ação ou ação bônus); 5-Enervação (CON, 16 [3d10] Veneno + Envenenado sem cura 1 turno); 6-Telecinético (FOR, move 9 m + Contido 1 turno); 7-Sono (SAB, Inconsciente 1 min); 8-Petrificação (CON, 1ª falha Contido, 2ª falha Petrificado); 9-Desintegração (DES, 36 [8d8] Energia; 0 PV vira pó); 10-Morte (DES, 55 [10d10] Necrótico; 0 PV morre)."
        }
      ],
      "bonusActions": [
        {
          "name": "Cone de Energia Negativa",
          "desc": "Emite onda de energia negativa em cone de 45 m. Criaturas na área não podem recuperar PV até o início do próximo turno do tirano. Qualquer cadáver Humanoide intacto na área levanta-se instantaneamente como Zumbi sob controle do tirano."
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
      "lair": "Sufusão de Energia Negativa (a 1,5 km, curas mágicas perdem 1d10 PV recuperados); Escopofobia (Descanso Curto a 1,5 km exige TR SAB CD 15 ou não concede benefício).",
      "lore": "Crânio flutuante morto-vivo de um observador orbitado por dez singularidades mágicas e um olho que ergue zumbis."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_ice_devil",
      "source": "MM 2024",
      "priority": 1,
      "name": "Diabo do Gelo",
      "en": "Ice Devil",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "14",
      "ac": 18,
      "hp": 228,
      "hpFormula": "24d10 + 96",
      "initBonus": 7,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 18,
        "INT": 18,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "CON": 9,
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Intuição": 7,
        "Percepção": 7,
        "Persuasão": 9
      },
      "immunities": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (não impedida por Escuridão mágica), Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Infernal; telepatia 36 m",
      "habitats": [
        "Planos (Nove Infernos)"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Restauração Diabólica",
          "desc": "Se morrer fora dos Nove Infernos, desaparece em fumaça sulfurosa e ganha novo corpo instantaneamente nos Nove Infernos com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lança de Gelo. Pode substituir um deles por um ataque de Cauda."
        },
        {
          "name": "Lança de Gelo",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 10,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Frio",
          "desc": "Ataque Corpo a Corpo ou à Distância: +10, alcance 1,5 m ou distância 9/36 m. Acerto: 14 (2d8 + 5) Perfurante mais 10 (3d6) Frio. Até o fim do próximo turno dele, o alvo não pode usar Ação Bônus ou Reação, perde 3 m de deslocamento e só pode se mover OU realizar uma ação. Acerto ou Erro: retorna magicamente à mão após ataque à distância."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Frio",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 15 (3d6 + 5) Concussão mais 18 (4d8) Frio."
        },
        {
          "name": "Muralha de Gelo (Recarga 6)",
          "desc": "Lança Muralha de Gelo (8º círculo) sem componentes usando Inteligência (CD 17)."
        }
      ],
      "lore": "Estrategistas gelugons frios e calculistas de Cania que comandam exércitos infernais com lógica implacável."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_retriever",
      "source": "MPMM",
      "priority": 2,
      "name": "Buscador",
      "en": "Retriever",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "14",
      "ac": 19,
      "hp": 210,
      "hpFormula": "20d10 + 100",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 16,
        "CON": 20,
        "INT": 3,
        "SAB": 11,
        "CAR": 4
      },
      "saves": {
        "DES": 8,
        "CON": 10,
        "SAB": 5
      },
      "skills": {
        "Furtividade": 8,
        "Percepção": 5
      },
      "immunities": [
        "Necrótico",
        "Psíquico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamantina)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Abissal, Élfico e Subcomum, mas não fala",
      "habitats": [
        "Deserto",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Rastreador Implacável",
          "desc": "Sabe direção e distância da presa designada por seu mestre no mesmo plano, e a localização de seu mestre."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Perna Dianteira e usa Raio de Força ou Raio Paralisante (se disponível)."
        },
        {
          "name": "Perna Dianteira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 15 (2d8 + 6) Cortante."
        },
        {
          "name": "Raio de Força",
          "save": "DES CD 16",
          "dmg": "5d10",
          "dmgType": "Energia",
          "desc": "Criatura visível a até 18 m: TR DES CD 16 ou 27 (5d10) Energia (metade em sucesso)."
        },
        {
          "name": "Raio Paralisante (Recarga 5–6)",
          "save": "CON CD 18",
          "desc": "Criatura visível a até 18 m: TR CON CD 18 ou Paralisada por 1 min (repete TR ao fim do turno; pode carregar alvo Médio ou menor paralisado em velocidade total)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 13, sem componentes. 3/dia cada: Teia, Transição Planar (pessoal + até 1 criatura Incapacitada)."
        }
      ],
      "lore": "Autômato aracnídeo construído por devotos de Lolth para caçar, paralisar e capturar alvos vivos entre os planos."
    },
    {
      "id": "mpmm_cadaver_collector",
      "source": "MPMM",
      "priority": 2,
      "name": "Colecionador de Cadáveres",
      "en": "Cadaver Collector",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "14",
      "ac": 17,
      "hp": 189,
      "hpFormula": "18d10 + 90",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 20,
        "INT": 5,
        "SAB": 11,
        "CAR": 8
      },
      "immunities": [
        "Necrótico",
        "Veneno",
        "Psíquico",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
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
      "languages": "Entende todos os idiomas, mas não fala",
      "habitats": [
        "Planície",
        "Planar (Acheron)"
      ],
      "treasure": "Armamentos",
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
          "desc": "Faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "extraDmg": "3d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 18 (3d8 + 5) Concussão mais 16 (3d10) Necrótico."
        },
        {
          "name": "Sopro Paralisante (Recarga 5–6)",
          "save": "CON CD 18",
          "desc": "Cone de 9 m: TR CON CD 18 ou Paralisado por 1 min (repete TR ao fim do turno)."
        }
      ],
      "bonusActions": [
        {
          "name": "Invocar Espectros (Recarga DC/DL)",
          "desc": "Convoca 1d4 Espectros (sem Sensibilidade à Luz Solar) a até 4,5 m que agem logo após o colecionador até serem destruídos."
        }
      ],
      "lore": "Máquina de guerra de Acheron que empala corpos caídos em suas lâminas e convoca os espectros de suas vítimas."
    },
    {
      "id": "mpmm_elder_brain",
      "source": "MPMM",
      "priority": 2,
      "name": "Cérebro Ancião",
      "en": "Elder Brain",
      "size": "Grande",
      "type": "Aberração",
      "tag": "Devorador de Mentes",
      "alignment": "Leal e Mau",
      "cr": "14",
      "ac": 10,
      "hp": 210,
      "hpFormula": "20d10 + 100",
      "initBonus": 0,
      "speed": {
        "walk": 1.5,
        "swim": 3
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 20,
        "INT": 21,
        "SAB": 19,
        "CAR": 24
      },
      "saves": {
        "INT": 10,
        "SAB": 9,
        "CAR": 12
      },
      "skills": {
        "Arcanismo": 10,
        "Enganação": 12,
        "Intimidação": 12,
        "Intuição": 14,
        "Persuasão": 12
      },
      "senses": "Percepção às Cegas 36 m; Percepção passiva 14",
      "languages": "Entende Comum, Dialeto Obscuro e Subcomum, Telepatia 7,5 km",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Sentido de Criatura",
          "desc": "Detecta distância, direção e INT de todas as criaturas com INT 4+ em um raio de 7,5 km."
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
          "name": "Central Telepática",
          "desc": "Mantém conversas telepáticas simultâneas com até 10 criaturas e pode conectá-las entre si."
        }
      ],
      "actions": [
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "9 m",
          "dmg": "4d8+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 9 m. Acerto: 20 (4d8 + 2) Concussão; se Enorme ou menor, fica Agarrado (CD 15) e sofre 9 (1d8 + 5) Psíquico no início de cada turno (máx. 4 agarrados)."
        },
        {
          "name": "Rajada Mental (Recarga 5–6)",
          "save": "INT CD 18",
          "dmg": "5d10+5",
          "dmgType": "Psíquico",
          "desc": "Criaturas à escolha a até 18 m: TR INT CD 18 ou 32 (5d10 + 5) Psíquico e Atordoadas por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração Inata (Psiônico)",
          "desc": "Inteligência, CD 18, sem componentes. À vontade: Detectar Pensamentos, Levitação. 3/dia: Modificar Memória. 1/dia: Dominar Monstro, Transição Planar (pessoal)."
        }
      ],
      "bonusActions": [
        {
          "name": "Elo Psíquico",
          "desc": "Estabelece elo com criatura Incapacitada detectada por Sentido de Criatura (percebe tudo que ela sente; ação CAR CD 18 para romper sofrendo 3d6 Psíquico; máx. 10 elos)."
        },
        {
          "name": "Detectar Pensamentos",
          "desc": "Lê estado emocional e pensamentos principais de uma criatura com Elo Psíquico."
        }
      ],
      "legendaryActions": [
        {
          "name": "Quebrar Concentração",
          "cost": 1,
          "desc": "Quebra concentração de criatura com Elo Psíquico a até 36 m e causa 1d4 Psíquico por círculo da magia."
        },
        {
          "name": "Pulso Psíquico",
          "cost": 1,
          "desc": "Criatura com Elo Psíquico a até 36 m e inimigos a até 9 m dela sofrem 10 (3d6) Psíquico."
        },
        {
          "name": "Romper Elo Psíquico",
          "cost": 1,
          "desc": "Encerra elo com criatura a até 36 m, impondo Desvantagem em testes, ataques e salvaguardas até o fim do próximo turno dela."
        },
        {
          "name": "Tentáculo (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Tentáculo."
        }
      ],
      "lairActions": [
        "Âncora Psiônica (Iniciativa 20): criatura visível a até 36 m faz TR CAR CD 18 ou deslocamento cai a 0 e não pode teleportar (repete TR ao fim do turno).",
        "Inspiração Psíquica: aliado visível a até 36 m ganha Vantagem em um ataque, teste ou salvaguarda até o fim do próximo turno.",
        "Muralha Energética: conjura Muralha de Energia."
      ],
      "lore": "Mente-colmeia suprema de uma colônia ilitíde, imersa em sua piscina de salmoura psiônica."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_drow_inquisitor",
      "source": "MPMM",
      "priority": 2,
      "name": "Drow Inquisidora",
      "en": "Drow Inquisitor",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Clérigo, Elfo",
      "alignment": "Neutro e Mau",
      "cr": "14",
      "ac": 16,
      "hp": 149,
      "hpFormula": "23d8 + 46",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 15,
        "CON": 14,
        "INT": 16,
        "SAB": 21,
        "CAR": 20
      },
      "saves": {
        "CON": 7,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 7,
        "Intuição": 10,
        "Percepção": 10,
        "Religião": 8
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 20",
      "languages": "Élfico, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Discernir Mentira",
          "desc": "Percebe automaticamente quando alguém fala uma mentira em idioma conhecido."
        },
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
          "desc": "Faz três ataques de Lança Mortal."
        },
        {
          "name": "Lança Mortal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 8 (1d6 + 5) Perfurante mais 18 (4d8) Necrótico, reduzindo PV máx. igual ao dano necrótico até descanso longo (morre a 0 PV máx.)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18, sem componentes materiais. À vontade: Detectar Magia, Luzes Dançantes, Mensagem, Taumaturgia. 1/dia cada: Clarividência, Detectar Pensamentos, Dissipar Magia, Escuridão, Fogo das Fadas, Levitação (pessoal), Silêncio, Sugestão, Visão da Verdade."
        }
      ],
      "bonusActions": [
        {
          "name": "Adaga Espectral (Recarga DC/DL)",
          "desc": "Conjura adaga flutuante a até 18 m por 1 min: ataque mágico +10 a 1,5 m causando 9 (1d8 + 5) Energia (move 6 m e ataca com Ação Bônus)."
        }
      ],
      "lore": "Alta sacerdotisa de Lolth encarregada de caçar traidores, detectar mentiras e manter a ortodoxia com terror."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_fire_giant_dreadnought",
      "source": "MPMM",
      "priority": 2,
      "name": "Gigante de Fogo Encouraçado",
      "en": "Fire Giant Dreadnought",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "14",
      "ac": 21,
      "hp": 187,
      "hpFormula": "15d12 + 90",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 27,
        "DES": 9,
        "CON": 23,
        "INT": 8,
        "SAB": 10,
        "CAR": 11
      },
      "saves": {
        "DES": 4,
        "CON": 11,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 13,
        "Percepção": 5
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Gigante",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Dois Escudos",
          "desc": "Empunha dois escudos gigantes que concedem +3 na CA (já incluído)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Escudo Flamejante ou Rocha."
        },
        {
          "name": "Escudo Flamejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "4d6+8",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo + 2d6 Perfurante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 22 (4d6 + 8) Concussão mais 7 (2d6) Fogo mais 7 (2d6) Perfurante."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 13,
          "range": "60/240 m",
          "dmg": "4d10+8",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +13, alcance 60/240 m. Acerto: 30 (4d10 + 8) Concussão."
        },
        {
          "name": "Investida com Escudo (Recarga 5–6)",
          "save": "FOR CD 21",
          "dmg": "8d6+8",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Fogo",
          "desc": "Move-se até 9 m em linha reta atravessando criaturas menores que Enorme: TR FOR CD 21 ou 36 (8d6 + 8) Concussão + 14 (4d6) Fogo, empurradas 9 m e Caídas."
        }
      ],
      "lore": "Colosso de força bruta entre os gigantes de fogo que empunha dois escudos-arado com espigões e brasas incandescentes."
    },
    {
      "id": "mpmm_githyanki_supreme_commander",
      "source": "MPMM",
      "priority": 2,
      "name": "Githyanki Comandante Supremo",
      "en": "Githyanki Supreme Commander",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Gith",
      "alignment": "Qualquer Alinhamento",
      "cr": "14",
      "ac": 18,
      "hp": 187,
      "hpFormula": "22d8 + 88",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 18,
        "INT": 16,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "CON": 9,
        "INT": 8,
        "SAB": 8
      },
      "skills": {
        "Intimidação": 9,
        "Intuição": 8,
        "Percepção": 8
      },
      "senses": "Percepção passiva 18",
      "languages": "Gith",
      "habitats": [
        "Deserto",
        "Montanha",
        "Urbano",
        "Planar (Plano Astral)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Grande de Prata."
        },
        {
          "name": "Espada Grande de Prata",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "extraDmg": "5d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 14 (2d6 + 7) Cortante mais 17 (5d6) Psíquico (em crítico contra corpo astral, pode cortar o cordão de prata)."
        },
        {
          "name": "Conjuração Inata (Psiônico)",
          "desc": "Inteligência, CD 16, sem componentes. À vontade: Mãos Mágicas (invisível). 3/dia cada: Indetectável (pessoal), Levitação (pessoal). 1/dia cada: Mão de Bigby, Sugestão em Massa, Telecinese, Transição Planar."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Astral",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 9 m."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Ganha +5 na CA contra um ataque corpo a corpo visível enquanto empunha arma corpo a corpo."
        }
      ],
      "legendaryActions": [
        {
          "name": "Comandar Aliado",
          "cost": 1,
          "desc": "Aliado visível a até 9 m faz ataque corpo a corpo com Vantagem usando sua Reação."
        },
        {
          "name": "Ataque (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Espada Grande de Prata."
        }
      ],
      "lore": "General de elite das legiões astrais githyanki, frequentemente montado em dragões vermelhos."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_cambium",
      "source": "ToB",
      "priority": 4,
      "name": "Cambium",
      "en": "Cambium",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "14",
      "ac": 19,
      "hp": 264,
      "hpFormula": "23d10 + 138",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 16,
        "CON": 23,
        "INT": 17,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 8,
        "CON": 11,
        "INT": 8,
        "SAB": 8,
        "CAR": 9
      },
      "skills": {
        "Arcanismo": 8,
        "Enganação": 9,
        "Furtividade": 8,
        "Intuição": 8,
        "Medicina": 8,
        "Percepção": 8
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Comum, Dracônico, Infernal",
      "habitats": [
        "Urbano",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Levitação",
          "desc": "Pode mover-se como sob efeito da magia Levitação."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Dedos Espinhosos."
        },
        {
          "name": "Dedos Espinhosos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "save": "CON CD 19",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 21 (3d10 + 5) Perfurante; 1/turno alvo faz TR CON CD 19 ou sofre Avaria de Perícia (3/dia: -1d4 em 1 atributo até descanso longo) ou Humores Desequilibrados (3/dia: sem cura até descanso longo; Confusão 3d6 rod.; Incapacitado 1d4 rod. + lentidão 3d6 rod.; ou +1 exaustão por 3d6 rod.)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17 (+9 ataque), sem componentes materiais. À vontade: Acudir os Moribundos, Alterar-se, Detectar Pensamentos, Imobilizar Pessoa, Transição Planar. 3/dia cada: Cura Completa, Curar Ferimentos (4d8+3), Proteção contra Veneno, Raio Nauseante (4d8). 1/dia: Dedo da Morte."
        }
      ],
      "lore": "Corruptor de múltiplos braços com agulhas que se infiltra em cidades sob túnicas para extrair humores corporais e viciar mortais."
    },
    {
      "id": "tob_krake_spawn",
      "source": "ToB",
      "priority": 4,
      "name": "Cria de Krake",
      "en": "Krake Spawn",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "14",
      "ac": 16,
      "hp": 150,
      "hpFormula": "12d12 + 72",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 12,
        "CON": 22,
        "INT": 17,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "FOR": 11,
        "CON": 10,
        "INT": 7,
        "CAR": 8
      },
      "immunities": [
        "Frio",
        "Psíquico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dialeto do Vazio, Infernal, Primordial",
      "habitats": [
        "Ártico",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Recuo a Jato",
          "desc": "Debaixo d'água, usa Desengajar para recuar 42 m em linha reta."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz oito ataques de Tentáculo e um de Mordida (pode trocar 2 Tentáculos por 1 Constrição em alvo agarrado)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "1d10+7",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 12 (1d10 + 7) Cortante."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "1d6+7",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +11, alcance 4,5 m. Acerto: 10 (1d6 + 7) Necrótico (2 acertos no mesmo alvo o deixam Agarrado, CD 17)."
        },
        {
          "name": "Constrição",
          "dmg": "3d12+7",
          "dmgType": "Concussão",
          "desc": "Em alvo agarrado: 26 (3d12 + 7) Concussão e Contido (CD 17)."
        },
        {
          "name": "Vômito das Profundezas (1/Dia)",
          "save": "CON CD 18",
          "dmg": "1d6",
          "dmgType": "Ácido",
          "desc": "Cone de 4,5 m: 3 (1d6) Ácido e TR CON CD 18 ou Incapacitado até o fim do próximo turno."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Proteção contra Energia, Raio de Gelo. 1/dia cada: Muralha de Gelo, Tempestade Glacial."
        }
      ],
      "bonusActions": [
        {
          "name": "Nuvem de Tinta (Recarga 6)",
          "save": "CON CD 18",
          "dmg": "3d6",
          "dmgType": "Veneno",
          "desc": "Debaixo d'água, nuvem de escuridão de 9 m por 1 min: iniciar turno nela exige TR CON CD 18 ou 10 (3d6) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Híbrido inteligente e sádico de lula encouraçada e aranha de 12 metros que ergue fortalezas em icebergs."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_orobas_devil",
      "source": "ToB",
      "priority": 4,
      "name": "Diabo Orobás",
      "en": "Orobas Devil",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "14",
      "ac": 19,
      "hp": 261,
      "hpFormula": "14d10 + 126",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 26,
        "DES": 14,
        "CON": 28,
        "INT": 23,
        "SAB": 26,
        "CAR": 21
      },
      "saves": {
        "FOR": 13,
        "DES": 7,
        "CON": 14,
        "SAB": 13
      },
      "skills": {
        "Enganação": 10,
        "História": 11,
        "Intuição": 13,
        "Percepção": 13,
        "Persuasão": 10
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
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 27 m; Percepção passiva 23",
      "languages": "Celestial, Darakhul, Dialeto do Vazio, Dracônico, Gigante, Infernal, Subcomum, Telepatia 30 m",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Detectar o Bem e o Mal",
          "desc": "Sente extraplanares e locais sagrados/profanos a até 9 m."
        },
        {
          "name": "Prever (3/Dia)",
          "desc": "Escolhe ter Vantagem em qualquer ataque ou teste de perícia."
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
          "name": "Conselho de Sábio",
          "desc": "Vantagem em Enganação e Persuasão ao revelar resultados de adivinhações."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Garras, um de Mangual e um de Pisão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "3d6+8",
          "dmgType": "Perfurante",
          "save": "CON CD 18",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 18 (3d6 + 8) Perfurante; TR CON CD 18 ou Envenenado (não recupera PV e sofre 14 [4d6] Veneno no início de cada turno; repete TR ao fim do turno)."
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
          "name": "Mangual",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "2d8+8",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Ácido",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 17 (2d8 + 8) Concussão mais 18 (4d8) Ácido."
        },
        {
          "name": "Pisão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "2d6+8",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 15 (2d6 + 8) Concussão."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 18 (+10 ataque), sem componentes materiais. À vontade: Augúrio, Proteção contra o Bem e o Mal, Teleporte (pessoal + 23 kg). 5/dia cada: Bola de Fogo, Raio Ardente, Rogar Maldição. 3/dia cada: Campo Antimagia, Contato Extraplanar, Relâmpago, Muralha de Fogo, Porta Dimensional. 1/dia cada: Encontrar o Caminho, Mau Olhado, Sexto Sentido."
        }
      ],
      "lore": "Oráculo diabólico de cabeça equina e mente analítica (Lorde da Deturpação) que vende segredos do passado e do futuro com meias verdades."
    },
    {
      "id": "tob_adult_mithral_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão de Mitral Adulto",
      "en": "Adult Mithral Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "14",
      "ac": 18,
      "hp": 184,
      "hpFormula": "16d12 + 80",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 27,
        "DES": 18,
        "CON": 21,
        "INT": 20,
        "SAB": 21,
        "CAR": 20
      },
      "saves": {
        "DES": 9,
        "CON": 10,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 13,
        "História": 10,
        "Intuição": 10,
        "Percepção": 10,
        "Persuasão": 10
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
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 20",
      "languages": "Celestial, Comum, Dracônico, Primordial",
      "habitats": [
        "Montanha"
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
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "2d10+8",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 19 (2d10 + 8) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "2d6+8",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 15 (2d6 + 8) Cortante + hemorragia cumulativa de 4 PV/turno por 6 rodadas."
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
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "12d6",
          "dmgType": "Cortante",
          "desc": "Linha de 18 m × 1,5 m: TR DES CD 18 ou 42 (12d6) Cortante mágico + 8 PV/turno de hemorragia por 6 rodadas (metade em sucesso)."
        },
        {
          "name": "Conjuração (Mago 6º nível) + Inata",
          "desc": "Inteligência, CD 18 (+10 ataque), sem componentes materiais. Inata: Línguas (à vontade); Aprimorar Atributo, Dissipar Magia (5/dia). Preparadas: Truques (Bolha Ácida, Luz, Mãos Mágicas, Prestidigitação Arcana); 1º (4): Enfeitiçar Pessoa, Mísseis Mágicos, Retirada Acelerada, Servo Invisível; 2º (3): Imobilizar Pessoa, Turvar, Ver o Invisível; 3º (3): Celeridade, Proteção contra Energia, Relâmpago."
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
          "desc": "Raio 3 m: TR DES CD 21 ou 15 (2d6 + 8) Concussão e Caído; voa até metade do deslocamento."
        }
      ],
      "lore": "Mediador e estudioso dragão de mitral adulto que valoriza amizade, conhecimento e paz entre povos."
    },
    {
      "id": "tob_adult_void_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão do Vazio Adulto",
      "en": "Adult Void Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "14",
      "ac": 19,
      "hp": 229,
      "hpFormula": "17d12 + 119",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 25,
        "INT": 16,
        "SAB": 13,
        "CAR": 21
      },
      "saves": {
        "DES": 5,
        "CON": 12,
        "SAB": 6,
        "CAR": 10
      },
      "skills": {
        "Arcanismo": 13,
        "Furtividade": 5,
        "História": 13,
        "Percepção": 11,
        "Persuasão": 10
      },
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Comum, Dialeto do Vazio, Dracônico",
      "habitats": [
        "Montanha",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Frio do Vazio",
          "desc": "Todo dano de Frio causado ignora resistência a Frio (mas não imunidade)."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Habitantes do Vazio",
          "desc": "Não precisa respirar, comer, beber ou dormir; desliza pelos ventos solares entre as estrelas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Aura de Loucura e faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "2d10+7",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Frio",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 18 (2d10 + 7) Perfurante mais 7 (2d6) Frio."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Frio",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 14 (2d6 + 7) Cortante mais 3 (1d6) Frio."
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
          "name": "Aura de Loucura",
          "save": "SAB CD 18",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 18 ou Amedrontadas 1 min (falha por 5+ fica louca com Confusão; imune 24h após passar)."
        },
        {
          "name": "Armas de Sopro (Recarga 5–6)",
          "save": "DES CD 20",
          "desc": "Sopro de Gravidade (cubo 18 m: TR DES CD 20 ou Contido; sucesso metade desloc.) ou Sopro de Flama Estelar (cone 18 m: TR DES CD 20 ou 31 [9d6] Fogo + 31 [9d6] Radiante, metade em sucesso)."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se para qualquer espaço aberto a até 30 m."
        }
      ],
      "reactions": [
        {
          "name": "Torção do Vazio",
          "desc": "+5 na CA contra ataque à distância; fazendo-o errar, redireciona para outra criatura a até 9 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Cauda",
          "cost": 1,
          "desc": "Faz teste de Percepção ou um ataque de Cauda."
        },
        {
          "name": "Deslizamento do Vazio (2 Ações)",
          "cost": 2,
          "desc": "Raio 4,5 m: TR DES CD 18 ou 12 (2d6 + 5) Concussão e Caído; teleporta até 12 m."
        },
        {
          "name": "Esconderijo no Vazio (3 Ações)",
          "cost": 3,
          "desc": "Retira ou deposita um item diretamente no seu tesouro."
        }
      ],
      "lairActions": [
        "Gravidade Zero (Iniciativa 20): criaturas fora do Sopro de Gravidade flutuam 3 m, Contidas (metade do desloc. sem voo mágico) até próxima iniciativa 20.",
        "Esfera do Vazio: esfera de 6 m sem ar e escuridão total a até 36 m — 10 (3d6) Frio (TR CON CD 15 metade) ao surgir e ao fim de cada turno.",
        "Colisão Espacial: força duas criaturas visíveis a até 36 m ao mesmo espaço — TR FOR CD 15 ou 16 (3d10) Energia e Caídas (metade sem cair em sucesso)."
      ],
      "lore": "Andarilho das estrelas adulto acumulador de saberes proibidos capaz de dobrar a gravidade e desviar projéteis no espaço (ND 15 no covil)."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_smaragdine_golem",
      "source": "ToB",
      "priority": 4,
      "name": "Golem Esmeraldino",
      "en": "Smaragdine Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "14",
      "ac": 17,
      "hp": 231,
      "hpFormula": "22d10 + 110",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 11,
        "CON": 21,
        "INT": 3,
        "SAB": 11,
        "CAR": 1
      },
      "immunities": [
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
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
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
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "4d8+7",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 25 (4d8 + 7) Concussão."
        },
        {
          "name": "Liberação de Magia",
          "save": "DES CD 18",
          "dmg": "2d6/círculo",
          "dmgType": "Elétrico",
          "desc": "Explode magia absorvida em raio de 3 m/círculo: TR DES CD 18 ou 7 (2d6) Elétrico por círculo e Cego até o próximo turno (metade sem cegar em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Absorção de Magia",
          "desc": "Dissipa e absorve uma magia ativa a até 3 m (automática ≤3º círculo; teste +9 vs. CD 10+círculo se ≥4º; armazena máx. 1)."
        }
      ],
      "lore": "Estátua verde-esmeralda com cabeça de íbis forjada por iniciados ocultistas que absorve magias e as detona em raios cegantes."
    },
    {
      "id": "tob_gypsosphinx",
      "source": "ToB",
      "priority": 4,
      "name": "Necroesfinge",
      "en": "Gypsosphinx",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "14",
      "ac": 17,
      "hp": 171,
      "hpFormula": "18d10 + 72",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 21
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 18,
        "INT": 18,
        "SAB": 18,
        "CAR": 18
      },
      "skills": {
        "Arcanismo": 9,
        "História": 9,
        "Percepção": 9,
        "Religião": 9
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Psíquico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 27 m; Percepção passiva 19",
      "languages": "Abissal, Comum, Darakhul, Esfíngeo",
      "habitats": [
        "Deserto",
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Inescrutáveis",
          "desc": "Imune a leitura de mentes/emoções e adivinhação indesejada; Desvantagem em Intuição contra ela."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Visão Mística",
          "desc": "Enxerga a forma como criaturas morrerão."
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
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 21 (3d10 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "6d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 32 (6d8 + 5) Cortante (acertando ambas, faz Investida: teste DES CD 17 ou Caído e +14 [2d8 + 5] Cortante)."
        },
        {
          "name": "Conjuração (Mago 9º nível)",
          "desc": "Inteligência, CD 17 (+9 ataque), sem componentes materiais. Truques: Ilusão Menor, Mãos Mágicas, Rajada de Veneno, Reparar. 1º (4): Compreender Idiomas, Detectar Magia, Identificar. 2º (3): Escuridão, Localizar Objeto, Turvar. 3º (3): Dissipar Magia, Glifo de Proteção, Imagem Maior. 4º (3): Invisibilidade Maior, Malogro. 5º (1): Névoa Mortal."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mordida",
          "cost": 1,
          "desc": "Faz um ataque de Mordida."
        },
        {
          "name": "Teleporte (2 Ações)",
          "cost": 2,
          "desc": "Teleporta-se para espaço desocupado visível a até 36 m."
        },
        {
          "name": "Conjurar uma Magia (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma magia preparada."
        }
      ],
      "lore": "Esfinge necrófaga de asas negras e bico de abutre que guarda necrópoles desérticas e prevê a morte de suplicantes."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_isonade",
      "source": "ToB",
      "priority": 4,
      "name": "Isonadê",
      "en": "Isonade",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "14",
      "ac": 18,
      "hp": 222,
      "hpFormula": "12d20 + 96",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "swim": 30
      },
      "attrs": {
        "FOR": 30,
        "DES": 14,
        "CON": 26,
        "INT": 6,
        "SAB": 18,
        "CAR": 8
      },
      "saves": {
        "FOR": 14,
        "CON": 12,
        "SAB": 8
      },
      "skills": {
        "Atletismo": 14,
        "Percepção": 8
      },
      "immunities": [
        "Redução de atributo"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 18",
      "languages": "Entende Aquan e Élfico, mas não fala",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Imunidade Atmosférica / Respirar na Água",
          "desc": "Respira apenas água e suporta qualquer profundidade oceânica."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Cauda e um de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "4,5 m",
          "dmg": "5d12+10",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +14, alcance 4,5 m. Acerto: 42 (5d12 + 10) Perfurante e Agarrado (CD 20; se já agarrado, Engole: Cego, Contido, 36 [8d8] Ácido/turno; comporta 2 Grandes, 4 Médios ou 6 Pequenos; 40+ dano interno exige TR CON CD 20 para não regurgitar)."
        },
        {
          "name": "Golpe da Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "4,5 m",
          "dmg": "6d6+10",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +14, alcance 4,5 m. Acerto: 31 (6d6 + 10) Concussão."
        },
        {
          "name": "Ruptura",
          "save": "FOR CD 20",
          "dmg": "12d10+10",
          "dmgType": "Concussão",
          "desc": "Após mover 9 m em linha reta, salta 9 m e despenca: criaturas/barcos no espaço sofrem 76 (12d10 + 10) Concussão e afundam 3 m (TR FOR CD 20 metade sem afundar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 16, sem componentes materiais. À vontade: Mensageiro Animal. 3/dia cada: Controlar Água, Terremoto. 1/dia cada: Controlar o Clima, Tempestade de Vingança, Tsunami."
        }
      ],
      "lore": "Leviatã marinho colossal de 14 metros e cauda cheia de ganchos que devasta vilas costeiras com tsunamis e saltos esmagadores."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_zmei",
      "source": "ToB",
      "priority": 4,
      "name": "Zmei",
      "en": "Zmei",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "14",
      "ac": 18,
      "hp": 189,
      "hpFormula": "18d12 + 72",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 13,
        "CON": 19,
        "INT": 16,
        "SAB": 16,
        "CAR": 12
      },
      "saves": {
        "CON": 9,
        "SAB": 8,
        "CAR": 6
      },
      "skills": {
        "Percepção": 8
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 27 m; Percepção passiva 18",
      "languages": "Comum, Dracônico, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Pântano",
        "Costa"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Resistência Lendária (1/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Multicabeças / Regeneração / Geram Cabecilhotes",
          "desc": "3 cabeças (Vant. em TR contra Amedrontado/Atordoado/Cego/Enfeitiçado/Surdo com >1); 40+ dano em 1 turno decepa 1 cabeça (vira Zmei Cabecilhote em 2d6 rodadas salvo 500 g de sal); regenera 15 PV/turno (bloqueado por Ácido/Fogo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida por cabeça e um de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d12+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 19 (2d12 + 6) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d12+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 19 (2d12 + 6) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "6 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +11, alcance 6 m. Acerto: 15 (2d8 + 6) Concussão."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "3d10/cone",
          "dmgType": "Fogo",
          "desc": "Cospe até 3 cones de 18 m (1 por cabeça): 16 (3d10) Fogo por cone (somam se sobrepostos; TR DES CD 16 metade; pode poupar plantas)."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto do Lago",
          "desc": "Submerso em água calma, teleporta-se até outro corpo d'água semelhante a até 1,5 km."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mordida / Cauda (1 ação por cabeça)",
          "cost": 1,
          "desc": "Faz um ataque de Mordida ou de Cauda."
        },
        {
          "name": "Atropelada",
          "cost": 1,
          "desc": "Move metade do desl. atravessando inimigos: TR DES CD 14 ou 10 (1d8 + 6) Concussão e Caído."
        }
      ],
      "lore": "Dragão verde de três cabeças guardião de florestas ancestrais cujas cabeças decepadas crescem em Zmeis Cabecilhotes."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_butatsch",
      "source": "ToB2",
      "priority": 5,
      "name": "Butatsch",
      "en": "Butatsch",
      "size": "Imenso",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "14",
      "ac": 17,
      "hp": 248,
      "hpFormula": "16d20 + 80",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "swim": 15
      },
      "attrs": {
        "FOR": 23,
        "DES": 14,
        "CON": 21,
        "INT": 16,
        "SAB": 17,
        "CAR": 14
      },
      "saves": {
        "CON": 11,
        "SAB": 8
      },
      "skills": {
        "Percepção": 13
      },
      "resistances": [
        "Concussão"
      ],
      "immunities": [
        "Ácido",
        "Fogo"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Paralisado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 23",
      "languages": "Comum, Dialeto Obscuro",
      "habitats": [
        "Montanha",
        "Subaquático",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Milhares de Olhos",
          "desc": "Vantagem em Percepção visual e contra Cegueira; imune a Táticas de Bando e Ataque Furtivo por aliados."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Imolador e faz duas Pancadas (acertar ambas em Grande ou menor agarra [CD 17] e usa Ingerir)."
        },
        {
          "name": "Olhar Imolador",
          "save": "DES CD 18",
          "dmg": "3d6",
          "dmgType": "Fogo",
          "desc": "Até 3 alvos a 18 m: TR DES CD 18 ou 10 (3d6) Fogo e imolado (7 [2d6] Fogo/turno; água não apaga, exige ação para abafar; metade sem imolar em sucesso)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "1d8+6",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 10 (1d8 + 6) Concussão mais 7 (2d6) Fogo."
        },
        {
          "name": "Ingerir",
          "desc": "Engole Grande ou menor agarrado (máx. 4 Médios ou 2 Grandes): Cego, Contido, Cobertura Total, 17 (5d6) Ácido/turno (30+ dano interno exige TR CON CD 21 para não regurgitar)."
        }
      ],
      "lore": "Massa amorfa lacustre coberta por milhares de olhos em chamas que incinera e dissolve inimigos sob uma moralidade bizarra."
    },
    {
      "id": "tob2_uridimmu",
      "source": "ToB2",
      "priority": 5,
      "name": "Uridimmu",
      "en": "Uridimmu",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "14",
      "ac": 18,
      "hp": 150,
      "hpFormula": "12d10 + 84",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 27
      },
      "attrs": {
        "FOR": 22,
        "DES": 17,
        "CON": 24,
        "INT": 14,
        "SAB": 18,
        "CAR": 21
      },
      "saves": {
        "CON": 12,
        "SAB": 9,
        "CAR": 10
      },
      "skills": {
        "Intuição": 14,
        "Percepção": 9
      },
      "resistances": [
        "Fogo",
        "Elétrico",
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 27 m; Percepção passiva 19",
      "languages": "Todos, Telepatia 18 m",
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
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Aura Heroica",
          "desc": "Aliados a até 6 m são imunes a Enfeitiçado/Amedrontado e somam +1d4 a ataques e salvaguardas (falha em campo antimagia ou templo caótico)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Maça."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "3d8+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 19 (3d8 + 6) Perfurante."
        },
        {
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Fogo/Elétrico/Radiante",
          "desc": "Acerto: 13 (2d6 + 6) Concussão + 18 (4d8) Fogo, Elétrico ou Radiante à escolha (mágica)."
        },
        {
          "name": "Rugido Celestial (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "10d8",
          "dmgType": "Trovão",
          "desc": "Cone de 9 m (Corruptores têm Desv.): TR CON CD 18 ou 45 (10d8) Trovão (falha por 5+ também Amedrontado 1 min; metade em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 18, sem componentes materiais. À vontade: Detectar o Bem e o Mal, Luz, Proteção contra o Bem e o Mal. 3/dia cada: Dissipar Magia, Glifo de Vigilância, Relâmpago. 1/dia cada: Coluna de Chamas, Cura Completa, Muralha de Fogo."
        }
      ],
      "lore": "Guardião angelical de cabeça canina e juba leonina de origem demoníaca redimida que empunha maça de caos elemental."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_cherufe",
      "source": "ToB2",
      "priority": 5,
      "name": "Cherufe",
      "en": "Cherufe",
      "size": "Enorme",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "14",
      "ac": 19,
      "hp": 161,
      "hpFormula": "14d12 + 70",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "burrow": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 10,
        "CON": 21,
        "INT": 6,
        "SAB": 14,
        "CAR": 8
      },
      "saves": {
        "FOR": 11,
        "CON": 10
      },
      "skills": {
        "Percepção": 7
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
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 36 m; Percepção passiva 17",
      "languages": "Ignan, Terran",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Planar (Plano Elemental do Fogo)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Caminhante do Fogo / Chama Interna",
          "desc": "Dano de Fogo dobra seu desl. e dá Correr/Desengajar como Ação Bônus no próx. turno; tocar/acertar a 1,5 m causa 7 (2d6) Fogo (meia-luz 9 m)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Pancada ou arremessa duas Bolas de Magma."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "4d6+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 20 (4d6 + 6) Concussão."
        },
        {
          "name": "Bola de Magma",
          "atkType": "À Distância",
          "atkBonus": 11,
          "range": "18/72 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Fogo",
          "save": "DES CD 18",
          "desc": "Acerto: 22 (3d10 + 6) Concussão + 11 (2d10) Fogo; criaturas a 1,5 m fazem TR DES CD 18 ou 7 (2d6) Fogo."
        },
        {
          "name": "Fissura",
          "save": "DES CD 15",
          "desc": "Abre fenda a até 36 m (18 m × 3 m × 2d4×3 m fundo; máx. 1): TR DES CD 15 ou cai; derruba estruturas (como Terremoto)."
        },
        {
          "name": "Tremor (Recarga 6)",
          "save": "DES CD 18",
          "dmg": "10d8",
          "dmgType": "Concussão",
          "desc": "Raio 18 m no chão: TR DES CD 18 ou 45 (10d8) Concussão e Caído (metade sem cair em sucesso)."
        }
      ],
      "lore": "Arauto vulcânico de quatro braços e placas de obsidiana venerado por povos supersticiosos que exige sacrifícios vivos para conter erupções."
    },
    {
      "id": "tob2_baliri_demon",
      "source": "ToB2",
      "priority": 5,
      "name": "Demônio Baliri",
      "en": "Baliri Demon",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "14",
      "ac": 17,
      "hp": 190,
      "hpFormula": "20d8 + 100",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 16,
        "CON": 20,
        "INT": 13,
        "SAB": 17,
        "CAR": 14
      },
      "saves": {
        "FOR": 11,
        "DES": 8,
        "CON": 10,
        "SAB": 8
      },
      "skills": {
        "Percepção": 8,
        "Persuasão": 7,
        "Religião": 6,
        "Furtividade": 8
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 17",
      "languages": "Abissal, Comum, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Pinças."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Acerto: 17 (2d10 + 6) Perfurante mais 10 (3d6) Necrótico."
        },
        {
          "name": "Pinças",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (2d8 + 6) Cortante (crítico amputa braço [1–3] ou perna [4–6])."
        },
        {
          "name": "Zurro de Sangue (Recarga 6)",
          "save": "CON CD 18",
          "dmg": "8d8",
          "dmgType": "Necrótico",
          "desc": "Criaturas com órgãos internos a 6 m que ouçam: TR CON CD 18 ou 36 (8d8) Necrótico e Atordoadas até fim do próx. turno (metade sem atordoar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Zurros de Louvor",
          "desc": "Até 3 demônios a 9 m ganham Vantagem no próx. teste/ataque e imunidade a Zurro de Sangue."
        }
      ],
      "lore": "Demônio com cabeça de asno e pinças carmesins nascido de vítimas de abuso vingativas cujo zurro rompe órgãos internos."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_liminal_drake",
      "source": "ToB2",
      "priority": 5,
      "name": "Draco Liminar",
      "en": "Liminal Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "14",
      "ac": 17,
      "hp": 204,
      "hpFormula": "24d10 + 72",
      "initBonus": 7,
      "speed": {
        "walk": 0,
        "fly": 24
      },
      "attrs": {
        "FOR": 7,
        "DES": 24,
        "CON": 16,
        "INT": 15,
        "SAB": 18,
        "CAR": 17
      },
      "saves": {
        "CON": 8,
        "SAB": 9
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Elétrico",
        "Radiante",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio"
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Planar (Plano Astral)",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Luminância Nauseante / Habitante do Vazio",
          "desc": "Iniciar turno a 18 m olhando-o exige TR CON CD 16 ou Incapacitado até próx. turno (pode desviar o olhar); desliza em ventos solares no vácuo."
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
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Frio",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante mais 18 (4d8) Frio."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Frio",
          "desc": "Acerto: 10 (2d6 + 3) Cortante mais 9 (2d8) Frio."
        },
        {
          "name": "Sopro Estelar (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "4d8",
          "dmgType": "Fogo",
          "extraDmg": "4d8 Radiante",
          "desc": "Cone de 9 m: TR DES CD 17 ou 18 (4d8) Fogo + 18 (4d8) Radiante (metade em sucesso)."
        },
        {
          "name": "Dobrar Espaço",
          "desc": "Vira-se do avesso como Viagem Planar (apenas para si mesmo)."
        }
      ],
      "lore": "Fragmento sombrio-estelar nascido da morte de um dragão do vazio ancião cuja luz nauseante incapacita espectadores."
    },
    {
      "id": "tob2_cave_giant_shaman",
      "source": "ToB2",
      "priority": 5,
      "name": "Xamã Gigante das Cavernas",
      "en": "Cave Giant Shaman",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "14",
      "ac": 16,
      "hp": 207,
      "hpFormula": "18d12 + 90",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 27,
        "DES": 10,
        "CON": 20,
        "INT": 10,
        "SAB": 15,
        "CAR": 21
      },
      "saves": {
        "DES": 5,
        "CON": 10,
        "SAB": 7
      },
      "skills": {
        "Arcanismo": 5,
        "Atletismo": 13,
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum, Gigante",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Petrificação Solar",
          "desc": "Sob luz solar: 20 Radiante/turno, metade do desl. e Desv. ataques/testes (chegar a 0 PV no sol petrifica)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Clava e um de Presas."
        },
        {
          "name": "Clava",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "3d4+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (3d4 + 8) Concussão."
        },
        {
          "name": "Presas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d6+8",
          "dmgType": "Cortante",
          "save": "FOR CD 20",
          "desc": "Acerto: 22 (4d6 + 8) Cortante; Grande ou menor faz TR FOR CD 20 ou Caído."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 13,
          "range": "18/72 m",
          "dmg": "4d10+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 30 (4d10 + 8) Concussão."
        },
        {
          "name": "Conjuração (Mago 14º nível)",
          "desc": "Carisma, CD 18 (+10 ataque). Truques: Borrifada Ácida, Mãos Mágicas, Consertar, Prestidigitação Arcana, Toque Chocante. 1º (4): Mãos Flamejantes, Retirada Acelerada, Névoa Obscurecente, Escudo Arcano. 2º (3): Aumentar/Reduzir, Despedaçar, Patas de Aranha, Teia. 3º (3): Forma Gasosa, Celeridade, Relâmpago, Respirar na Água. 4º (3): Tempestade de Gelo, Metamorfose, Muralha de Fogo. 5º (2): Névoa Mortal, Praga de Insetos. 6º (1): Desintegrar. 7º (1): Inverter a Gravidade."
        }
      ],
      "lore": "Líder pragmático e arcano das tribos de gigantes das cavernas que estoca carne de conjuradores acreditando absorver seu poder."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_grimmlet_swarm",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame de Grimmlets",
      "en": "Grimmlet Swarm",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "Enxame de Monstruosidades Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "14",
      "ac": 15,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 19,
        "INT": 3,
        "SAB": 10,
        "CAR": 18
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
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 10",
      "languages": "Entende Dialeto do Vazio, mas não fala",
      "habitats": [
        "Deserto",
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame / Labirinto de Fios / Reproduzir / Voragem Enervante",
          "desc": "Sair/atravessar o enxame exige TR DES CD 15 ou 9 (2d8) Cortante; dano de magia cria novos grimmlets individuais = círculo; morrer explode em 6 m (TR DES CD 17 ou 21 [6d6] Psíquico e +1 exaustão)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Fios de Cristal."
        },
        {
          "name": "Fios de Cristal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "0 m",
          "dmg": "4d8",
          "dmgType": "Cortante",
          "extraDmg": "6d6 Psíquico",
          "save": "INT CD 17",
          "desc": "Alvo no enxame: 18 (4d8) Cortante (ou 9 [2d8] com ≤metade dos PV) + TR INT CD 17 ou 21 (6d6) Psíquico (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata (Psiônica)",
          "desc": "Carisma, CD 17 (+9 ataque), sem componentes. À vontade: Leque Cromático, Rajada Mística (3 feixes), Ilusão Menor. 3/dia cada: Padrão Hipnótico, Relâmpago, Imagem Maior. 1/dia: Terreno Alucinógeno."
        }
      ],
      "lore": "Nuvem cortante formada por dezesseis ou mais grimmlets clonados que explode em torvelinho de exaustão psíquica ao ser destruída."
    },
    {
      "id": "tob2_graknork",
      "source": "ToB2",
      "priority": 5,
      "name": "Graknork",
      "en": "Graknork",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "14",
      "ac": 20,
      "hp": 201,
      "hpFormula": "13d20 + 65",
      "initBonus": 4,
      "speed": {
        "walk": 15,
        "swim": 9
      },
      "attrs": {
        "FOR": 25,
        "DES": 18,
        "CON": 21,
        "INT": 5,
        "SAB": 13,
        "CAR": 7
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
      "senses": "Visão no Escuro 27 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em Percepção baseada na visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras (acertar ambas em Grande ou menor exige TR FOR CD 18 ou +9 [2d8] Cortante e Caído), ou usa Raio Ocular duas vezes."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "3d10+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 23 (3d10 + 7) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "3d8+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 20 (3d8 + 7) Cortante."
        },
        {
          "name": "Raio Ocular",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "9/36 m",
          "dmg": "5d6",
          "dmgType": "Frio",
          "desc": "Acerto: 17 (5d6) Frio."
        },
        {
          "name": "Olho Congelante (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "10d6",
          "dmgType": "Frio",
          "desc": "Linha de 36 m × 3 m: TR DES CD 18 ou 35 (10d6) Frio e Contido em gelo 1 min (TR DES/turno ou 10+ dano de Fogo liberta; metade sem conter)."
        }
      ],
      "lore": "Sáurio colossal de cabeça de tubarão e terceiro olho azul congelante que rivaliza com dragões brancos pela soberania da tundra."
    },
    {
      "id": "tob2_khodumodumo",
      "source": "ToB2",
      "priority": 5,
      "name": "Khodumodumo",
      "en": "Khodumodumo",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "14",
      "ac": 18,
      "hp": 186,
      "hpFormula": "12d20 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 23,
        "DES": 21,
        "CON": 20,
        "INT": 4,
        "SAB": 15,
        "CAR": 7
      },
      "saves": {
        "FOR": 11,
        "CON": 10
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 10
      },
      "resistances": [
        "Fogo",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 17",
      "languages": "Nenhum",
      "habitats": [
        "Colina",
        "Deserto",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Línguas Empaladoras",
          "desc": "Imóvel parece colina comum; até 6 línguas atacáveis (CA 20, 15 PV, ou FOR CD 18 para romper; regeneram em descanso longo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Língua, usa Recolher e faz uma Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "6d8+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 33 (6d8 + 6) Perfurante; se Grande ou menor estiver agarrado, é Engolido (Cego, Contido, Cobertura Total, 21 [6d6] Ácido/turno; 30+ dano interno exige TR CON CD 20 para não regurgitar)."
        },
        {
          "name": "Língua",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "15 m",
          "dmg": "1d4+6/turno",
          "dmgType": "Perfurante",
          "desc": "Acerto: Agarrado (CD 18), Contido e sofre 8 (1d4 + 6) Perfurante no início de cada turno."
        },
        {
          "name": "Recolher",
          "desc": "Puxa cada criatura agarrada até 7,5 m em direção ao monstro."
        }
      ],
      "lore": "Sapo cego colossal disfarçado de colina que empala e puxa presas com seis línguas pontiagudas — troféu cobiçado por gigantes do fogo."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_howler_of_the_hill",
      "source": "ToB3",
      "priority": 6,
      "name": "Uivador da Colina",
      "en": "Howler of the Hill",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "14",
      "ac": 18,
      "hp": 178,
      "hpFormula": "21d10 + 63",
      "initBonus": 6,
      "speed": {
        "walk": 15,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 22,
        "CON": 16,
        "INT": 17,
        "SAB": 18,
        "CAR": 18
      },
      "saves": {
        "INT": 8,
        "SAB": 9,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 8,
        "Intimidação": 9,
        "Percepção": 9,
        "Furtividade": 11
      },
      "resistances": [
        "Frio",
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 19",
      "languages": "Entende Abissal, Comum, Infernal e Dialeto do Vazio (não fala), Telepatia 36 m",
      "habitats": [
        "Colina",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Viajante do Vazio / Inescrutável",
          "desc": "Não precisa de ar/água/sono; imune a leitura mental/adivinhação (Desv. Intuição contra ele)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Uivo Crepuscular e faz três Garras ou três Raios Psíquicos."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Psíquico",
          "desc": "Acerto: 15 (2d8 + 6) Cortante mais 13 (3d8) Psíquico."
        },
        {
          "name": "Raio Psíquico",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "36 m",
          "dmg": "5d8+4",
          "dmgType": "Psíquico",
          "desc": "Acerto: 26 (5d8 + 4) Psíquico."
        },
        {
          "name": "Uivo Crepuscular",
          "save": "SAB CD 18",
          "desc": "Raio 36 m: TR SAB CD 18 (imune 24h após passar) — Luz Plena (Incapacitado 1 turno), Meia-Luz (Atordoado 1 turno) ou Escuridão (larga tudo e Paralisado de medo 1 min)."
        },
        {
          "name": "Caçador Extraplanar",
          "desc": "Viagem Planar apenas em si mesmo."
        }
      ],
      "lore": "Predador sem pelos híbrido de felino, roedor e rosto humanoide vindo do Vazio que caça invocadores arrogantes."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_shetani",
      "source": "ToB3",
      "priority": 6,
      "name": "Shetani",
      "en": "Shetani",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Metamorfo",
      "alignment": "Neutro e Mau",
      "cr": "14",
      "ac": 18,
      "hp": 190,
      "hpFormula": "20d8 + 100",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 17,
        "DES": 19,
        "CON": 20,
        "INT": 18,
        "SAB": 17,
        "CAR": 20
      },
      "saves": {
        "DES": 9,
        "SAB": 8,
        "CAR": 10
      },
      "skills": {
        "Enganação": 10,
        "História": 9,
        "Intuição": 8,
        "Percepção": 8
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Abissal, Comum, Infernal, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua Visão no Escuro."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Garras ou três Raios Necróticos (pode trocar um por Conjuração)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "4d8 Necrótico",
          "desc": "Acerto: 11 (2d6 + 4) Cortante mais 18 (4d8) Necrótico (mágica)."
        },
        {
          "name": "Raio Necrótico",
          "atkType": "Mágico à Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "5d8+5",
          "dmgType": "Necrótico",
          "desc": "Acerto: 27 (5d8 + 5) Necrótico."
        },
        {
          "name": "Sopro Dessecante (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "12d8",
          "dmgType": "Necrótico",
          "desc": "Vivos em 4,5 m: TR CON CD 18 ou 54 (12d8) Necrótico (falha por 5+: +1 exaustão; metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18, sem materiais. À vontade: Enfeitiçar Pessoa, Imagem Silenciosa. 3/dia cada: Imagem Maior, Sugestão. 1/dia cada: Miragem Arcana (ação), Ilusão Programada."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre Besta/Humanoide Grande ou menor e forma real."
        }
      ],
      "lore": "Ex-diabo banido sempre marcado por alguma assimetria corporal que conduz viajantes do deserto a armadilhas para comprar suas almas."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_azi_dahaka",
      "source": "CC",
      "priority": 7,
      "name": "Azi Dahaka",
      "en": "Azi Dahaka",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "14",
      "ac": 15,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 19,
        "INT": 14,
        "SAB": 13,
        "CAR": 17
      },
      "saves": {
        "DES": 7,
        "CON": 9,
        "SAB": 6,
        "CAR": 8
      },
      "skills": {
        "Percepção": 11,
        "Furtividade": 7
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Comum, Dracônico, Infernal",
      "habitats": [
        "Montanha",
        "Deserto"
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
          "name": "Múltiplas Cabeças Reativas / Sangue de Vermes",
          "desc": "Vant. contra Cego/Enfeitiçado/Surdo/Amedrontado/Atordoado/Inconsciente e +2 reações para oportunidades; golpe corpo a corpo a 1,5 m sofre 4 (1d8) Perf. + 4 (1d8) Veneno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Mordidas e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "1d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (1d10 + 5) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Sopro de Tempestade (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "4d10+4d8",
          "dmgType": "Elétrico",
          "desc": "Cone 18 m (apaga chamas): TR DES CD 18 ou 22 (4d10) Concussão + 18 (4d8) Elétrico, empurrado 7,5 m e Caído (metade e empurrado sem cair)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Controlar o Clima",
          "cost": 1,
          "desc": "Altera imediatamente o clima em 8 km (como Controlar o Clima)."
        },
        {
          "name": "Convocar Relâmpago (2 Ações)",
          "cost": 2,
          "desc": "Raio 1,5 m a 30 m: TR DES CD 20 ou 16 (3d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Ataque de Asas (2 Ações)",
          "cost": 2,
          "desc": "Raio 3 m: TR DES CD 20 ou 12 (2d6 + 5) Concussão e Caído, depois voa 12 m."
        }
      ],
      "lore": "Dragão demoníaco tricéfalo de escamas negras e douradas cujo sangue se transforma em ratos, serpentes e insetos peçonhentos."
    },
    {
      "id": "cc_queen_of_birds",
      "source": "CC",
      "priority": 7,
      "name": "Rainha das Aves",
      "en": "Queen of Birds",
      "size": "Grande",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Caótico e Neutro",
      "cr": "14",
      "ac": 17,
      "hp": 171,
      "hpFormula": "18d10 + 72",
      "initBonus": 6,
      "speed": {
        "walk": 12,
        "fly": 27
      },
      "attrs": {
        "FOR": 17,
        "DES": 22,
        "CON": 19,
        "INT": 18,
        "SAB": 22,
        "CAR": 21
      },
      "saves": {
        "FOR": 8,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 11,
        "Atletismo": 8,
        "História": 9,
        "Percepção": 11
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Elétrico",
        "Trovão"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Agarrado",
        "Incapacitado",
        "Contido",
        "Atordoado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 21",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Resistência Lendária (2/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Pacifismo Aviário / Rejuvenescimento / Metamorfo",
          "desc": "Aves/povo-corvo não a atacam; renasce em 1d6 dias numa ave; alterna entre águia Grande, elfa Média e forma real alada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques (águia/humanoide) ou uma Garras e duas Lanças da Tempestade (forma real)."
        },
        {
          "name": "Lança da Tempestade (Humanoide/Real)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 11,
          "reach": "1,5 m",
          "range": "30/90 m",
          "dmg": "2d6+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Elétrico",
          "desc": "Acerto: 13 (2d6 + 6) ou 15 (2d8 + 6) Perfurante + 9 (2d8) Elétrico/Trovão (retorna à mão)."
        },
        {
          "name": "Garras (Águia/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d4+6",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Elétrico",
          "desc": "Acerto: 11 (2d4 + 6) Cortante + 9 (2d8) Elétrico/Trovão, Agarrado (CD 18) e Contido (acertos automáticos; carrega Médio/menor)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18, +10 ataque, só verbais. À vontade: Dissipar Magia, Lufada de Vento, Arma Espiritual. 3/dia cada: Relâmpago em Cadeia, Contramágica. 1/dia: Controlar o Clima."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "+5 na CA contra um ataque corpo a corpo empunhando arma."
        }
      ],
      "legendaryActions": [
        {
          "name": "Planar / Lança da Tempestade",
          "cost": 1,
          "desc": "Voa 27 m (Águia/Real) ou faz 1 ataque de Lança da Tempestade."
        },
        {
          "name": "Morte em Rasante (2 Ações)",
          "cost": 2,
          "desc": "Faz 1 ataque de Garras e voa 13,5 m se acertar."
        }
      ],
      "lairActions": [
        {
          "name": "Convocar Bandos",
          "desc": "Invoca 4 Águias Gigantes ou 16 Falcões de Sangue por 1 h."
        },
        {
          "name": "Esfera de Pássaros Canoros",
          "desc": "Raio 6 m a 36 m: Surdos e TR CON CD 15 ou perdem concentração e ação afastando aves."
        },
        {
          "name": "Redemoinhos",
          "desc": "Cria dois cilindros 1,5×9 m a 36 m: TR FOR CD 15 ou Contido (ação FOR CD 15 liberta)."
        }
      ],
      "lore": "Vashnaya, a Veloz e Sábia, soberana orgulhosa dos céus que governa de um palácio no topo de uma agulha de pedra de 150 metros."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_three_headed_clockwork_dragon",
      "source": "CC",
      "priority": 7,
      "name": "Dragão Mecânico de Três Cabeças",
      "en": "Three-Headed Clockwork Dragon",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "14",
      "ac": 18,
      "hp": 275,
      "hpFormula": "22d12 + 132",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 23,
        "INT": 10,
        "SAB": 10,
        "CAR": 1
      },
      "saves": {
        "FOR": 12,
        "CON": 11
      },
      "skills": {
        "Atletismo": 12,
        "Percepção": 10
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 20",
      "languages": "Entende Comum, mas não fala",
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
          "name": "Vinculado (3 Tiaras) / Monstro de Cerco",
          "desc": "Operado por 3 portadores em 1,5 km (descontrola se abandonado); dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Jato de Óleo e faz três Mordidas e dois Punhos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "2d10+7",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 18 (2d10 + 7) Perfurante mais 3 (1d6) Fogo."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d6 + 7) Concussão."
        },
        {
          "name": "Jato de Óleo / Sopro de Fogo (Recarga 6)",
          "save": "DES CD 19",
          "dmg": "13d6",
          "dmgType": "Fogo",
          "desc": "Óleo em cone 9 m (TR DES CD 19 ou vuln. Fogo 1 turno); Sopro em 3 cones de 18 m (TR DES CD 19 [Desv. sobrepostos] ou 45 [13d6] Fogo)."
        },
        {
          "name": "Varredura de Cauda",
          "save": "DES CD 19",
          "dmg": "2d8+7",
          "dmgType": "Cortante",
          "desc": "Raio 4,5 m: TR DES CD 19 ou 16 (2d8 + 7) Cortante e Caído (metade sem cair)."
        }
      ],
      "lore": "Colosso bélico de seis metros com três cabeças lança-chamas capaz de decidir batalhas campais inteiras."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_14_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
