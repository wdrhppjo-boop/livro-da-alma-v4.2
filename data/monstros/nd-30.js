/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 30
   Arquivo: data/monstros/nd-30.js
   [NOVO ARQUIVO — PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_30_MONSTROS = [
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_tarrasque",
      "source": "MM 2024",
      "priority": 1,
      "name": "Tarrasque",
      "en": "Tarrasque",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "Titã",
      "alignment": "Sem Alinhamento",
      "cr": "30",
      "ac": 25,
      "hp": 697,
      "hpFormula": "34d20 + 340",
      "initBonus": 18,
      "speed": {
        "walk": 18,
        "burrow": 12,
        "climb": 18
      },
      "attrs": {
        "FOR": 30,
        "DES": 11,
        "CON": 30,
        "INT": 3,
        "SAB": 11,
        "CAR": 11
      },
      "saves": {
        "DES": 9,
        "INT": 5,
        "SAB": 9,
        "CAR": 9
      },
      "skills": {
        "Percepção": 9
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 19",
      "languages": "Nenhum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência Lendária (6/Dia)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Carapaça Reflexiva",
          "desc": "Se alvo de Mísseis Mágicos ou de magia que exija jogada de ataque à distância, rola 1d6: em 1–5 não é afetado; em 6 não é afetado e reflete a magia contra o conjurador."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e três ataques de Garra ou Cauda em qualquer combinação."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 19,
          "reach": "4,5 m",
          "dmg": "4d12+10",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +19, alcance 4,5 m. Acerto: 36 (4d12 + 10) Perfurante; fica Agarrado (CD 20 para escapar), Contido e incapaz de se teleportar até escapar."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 19,
          "reach": "4,5 m",
          "dmg": "4d8+10",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +19, alcance 4,5 m. Acerto: 28 (4d8 + 10) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 19,
          "reach": "9 m",
          "dmg": "3d8+10",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +19, alcance 9 m. Acerto: 23 (3d8 + 10) Concussão; se Enorme ou menor, fica Caído."
        },
        {
          "name": "Rugido Trovejante (Recarga 5–6)",
          "save": "CON CD 27",
          "dmg": "12d12",
          "dmgType": "Trovejante",
          "desc": "TR CON CD 27, cone de 45 m (criaturas e objetos não vestidos/carregados). Falha: 78 (12d12) Trovejante, Surdo e Amedrontado até o fim do próximo turno dele. Sucesso: apenas metade do dano."
        }
      ],
      "bonusActions": [
        {
          "name": "Engolir",
          "save": "FOR CD 27",
          "desc": "TR FOR CD 27, uma criatura Grande ou menor Agarrada (máx. 6 engolidas). Falha: engolida (Cega, Contida, não pode teleportar, Cobertura Total, sofre 56 [16d6] Ácido no início de cada turno do tarrasque). Se sofrer 60+ dano em 1 turno de dentro, TR CON CD 20 ou regurgita todas a até 3 m (Caídas)."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada.",
        "actions": [
          {
            "name": "Investida Brutal",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Garra ou Cauda."
          },
          {
            "name": "Movimento Abala-Mundos",
            "desc": "Move-se até seu deslocamento; ao final, cria onda de choque em emanação de 18 m que quebra Concentração e derruba (Caído) criaturas Médias ou menores (1/rodada)."
          }
        ]
      },
      "lore": "A forma viva da calamidade: um titã primordial de mais de vinte metros que desperta a cada poucas eras para arrasar civilizações."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_godslayer",
      "source": "ToB3",
      "priority": 6,
      "name": "Matador de Deuses",
      "en": "Godslayer",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "30",
      "ac": 24,
      "hp": 580,
      "hpFormula": "40d12 + 320",
      "initBonus": 2,
      "speed": {
        "walk": 15,
        "fly": 18,
        "swim": 18
      },
      "attrs": {
        "FOR": 30,
        "DES": 14,
        "CON": 27,
        "INT": 16,
        "SAB": 30,
        "CAR": 15
      },
      "saves": {
        "CON": 17,
        "INT": 12,
        "SAB": 19,
        "CAR": 11
      },
      "skills": {
        "Intuição": 19,
        "Percepção": 19,
        "Sobrevivência": 19
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão"
      ],
      "immunities": [
        "Necrótico",
        "Veneno",
        "Psíquico",
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 29",
      "languages": "Entende todos, mas não fala",
      "habitats": [
        "Planar (Planos Exteriores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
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
          "name": "Matador Divino / Sentido Divino / Inescrutável / Monstro de Cerco",
          "desc": "Ignora resistência (e reduz imunidade a resistência) de Celestiais/Corruptores/avatares/deuses e absorve sua essência a 0 PV impedindo ressurreição; detecta-os em 36 m (1,5 km direção) até nos Planos Etéreo/Sombras; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Léxico Arcano e faz três Glaives de Energia ou Discos Rúnicos."
        },
        {
          "name": "Glaive de Energia",
          "atkType": "Corpo a Corpo",
          "atkBonus": 19,
          "reach": "4,5 m",
          "dmg": "7d10+10",
          "dmgType": "Energia",
          "desc": "Acerto: 48 (7d10 + 10) Energia."
        },
        {
          "name": "Disco Rúnico",
          "atkType": "Mágico à Distância",
          "atkBonus": 19,
          "range": "24/96 m",
          "dmg": "7d8+10",
          "dmgType": "Energia",
          "save": "SAB CD 25",
          "desc": "Acerto: 41 (7d8 + 10) Energia; TR SAB CD 25 ou magias/efeitos mágicos suprimidos e sem conjurar por 1 min."
        },
        {
          "name": "Léxico Arcano",
          "save": "CD 25",
          "desc": "Até 3 alvos distintos em 27 m (1 glifo cada): Morte (TR SAB ou +11 [2d10] Energia por Glaive); Desespero (TR CAR ou Desv. ataques/testes 1 min); Dor (TR CON ou Incapacitado 1 turno); Invocação (TR SAB ou teleportado a 4,5 m); Retributivo (TR DES ou 9 [2d8] Energia cada vez que acertar arma); ou Estupefaciente (TR CON ou Cego e Surdo 1 turno)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo de Caça",
          "desc": "Teleporta 36 m (inclusive entre planos Etéreo/Sombras) adjacente a alvo do Sentido Divino com Vantagem no próx. ataque."
        }
      ],
      "reactions": [
        {
          "name": "Aparar Magia",
          "desc": "Ao passar em TR de magia ≤8º de alvo único, anula-a (passar por 5+ reflete a magia ao conjurador)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Palavra Arcana / Ataque / Mover",
          "cost": 1,
          "desc": "Aplica 1 glifo do Léxico Arcano, faz 1 ataque, ou move seu desl. sem oportunidades."
        },
        {
          "name": "Reparo Rejuvenescedor (2 Ações)",
          "cost": 2,
          "desc": "Recupera 65 (10d12) PV."
        }
      ],
      "lore": "Colosso de adamante e mithral gravado a diamante com a essência de um celestial abatido — arma definitiva criada para aniquilar deuses e absorver sua divindade."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_30_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
