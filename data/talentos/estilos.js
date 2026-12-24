/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.9: ESTILOS DE LUTA (14)
   Arquivo: data/talentos/estilos.js
   Dependência: data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
   Conteúdo: 10 Estilos de Luta Oficiais (PHB 2024) + 4 Estilos do Guia /
             Regras Adicionais com mecânicas completas e detalhadas.
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_TALENTOS || typeof global.LIVRO_ALMA_TALENTOS.registerFeatPack !== "function") {
    console.error("LIVRO_ALMA_TALENTOS não encontrado. Carregue registro-talentos.js antes de estilos.js.");
    return;
  }

  global.LIVRO_ALMA_TALENTOS.registerFeatPack("Estilos de Luta (14)", [
    /* --- PHB 2024 (10) --- */
    {
      id: "estilo_arquearia", name: "Arquearia", enName: "Archery", category: "estilo", source: "PHB 2024",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_arquearia", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "+2 nas jogadas de ataque feitas com armas à distância.",
      benefits: ["Você recebe um bônus de +2 em todas as jogadas de ataque realizadas com armas à distância."],
      mechanical: { rangedAttackBonus: 2 }
    },
    {
      id: "estilo_luta_as_cegas", name: "Luta às Cegas", enName: "Blind Fighting", category: "estilo", source: "PHB 2024",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_luta_as_cegas", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "Ganha Percepção às Cegas com alcance de 3 metros.",
      benefits: ["Você adquire Percepção às Cegas de 3 metros (percebe criaturas invisíveis e luta na escuridão sem penalidade nesse raio)."]
    },
    {
      id: "estilo_defesa", name: "Defesa", enName: "Defense", category: "estilo", source: "PHB 2024",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_defesa", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "+1 na Classe de Armadura enquanto estiver vestindo armadura.",
      benefits: ["Enquanto estiver vestindo Armadura Leve, Média ou Pesada, recebe +1 na CA."],
      mechanical: { acIfArmored: 1 }
    },
    {
      id: "estilo_duelismo", name: "Duelismo", enName: "Dueling", category: "estilo", source: "PHB 2024",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_duelismo", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "+2 nas rolagens de dano com arma CaC empunhada em 1 mão (sem outra arma).",
      benefits: ["Empunhando uma arma corpo a corpo em uma mão e nenhuma outra arma (Escudo permitido!), soma +2 nas rolagens de dano com essa arma."],
      mechanical: { duelingDamageBonus: 2 }
    },
    {
      id: "estilo_armas_grandes", name: "Luta com Armas Grandes", enName: "Great Weapon Fighting", category: "estilo", source: "PHB 2024",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_armas_grandes", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "Resultados 1 ou 2 nos dados de dano de arma 2 Mãos/Versátil contam como 3.",
      benefits: ["Ao rolar dano de uma arma CaC empunhada com Duas Mãos (Duas Mãos ou Versátil), qualquer resultado 1 ou 2 nos dados é tratado como 3."]
    },
    {
      id: "estilo_interceptacao", name: "Interceptação", enName: "Interception", category: "estilo", source: "PHB 2024",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_interceptacao", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "Reação com Escudo ou arma: reduz o dano sofrido por um aliado a 1,5 m em 1d10 + BP.",
      benefits: ["Reação quando criatura visível acerta aliado a até 1,5 m de você: reduz o dano em 1d10 + seu BP (requer Escudo ou arma em mão)."]
    },
    {
      id: "estilo_protecao", name: "Proteção", enName: "Protection", category: "estilo", source: "PHB 2024",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_protecao", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "Reação com Escudo impõe Desvantagem a TODOS os ataques contra aliado a 1,5 m até seu próximo turno.",
      benefits: ["Empunhando um Escudo, use sua Reação quando um aliado a até 1,5 m for atacado: impõe Desvantagem àquele ataque e a todos os demais contra o aliado até o início do seu próximo turno (enquanto ficar a 1,5 m)."]
    },
    {
      id: "estilo_arremesso", name: "Luta com Armas de Arremesso", enName: "Thrown Weapon Fighting", category: "estilo", source: "PHB 2024",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_arremesso", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "+2 nas rolagens de dano à distância com armas que possuem a propriedade Arremesso.",
      benefits: ["Ao acertar um ataque à distância usando uma arma com propriedade Arremesso, soma +2 à rolagem de dano."],
      mechanical: { thrownDamageBonus: 2 }
    },
    {
      id: "estilo_duas_armas", name: "Luta com Duas Armas", enName: "Two-Weapon Fighting", category: "estilo", source: "PHB 2024",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_duas_armas", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "Soma seu modificador de atributo no dano do ataque extra da propriedade Leve / Ágil.",
      benefits: ["Quando realizar o ataque extra da propriedade Leve (ou Maestria Ágil), você soma normalmente seu modificador de atributo à rolagem de dano."]
    },
    {
      id: "estilo_desarmado", name: "Luta Desarmada", enName: "Unarmed Fighting", category: "estilo", source: "PHB 2024",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_desarmado", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "Ataque Desarmado vira 1d6 (1d8 com ambas mãos livres) + 1d4 Concussão em alvos agarrados.",
      benefits: [
        "Seus Ataques Desarmados causam 1d6 + FOR (ou 1d8 + FOR se não empunhar armas nem Escudo).",
        "No início de cada turno seu, causa 1d4 Concussão automático a 1 criatura que você esteja Agarrando."
      ],
      mechanical: { unarmedMinDie: "1d6" }
    },

    /* --- GUIA DA CAMPANHA / REGRAS ADICIONAIS (4) --- */
    {
      id: "estilo_flexiveis", name: "Luta com Armas Flexíveis", enName: "Flexible Weapon Fighting", category: "estilo", source: "Guia da Campanha",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_flexiveis", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "Ignora penalidades de cobertura leve/meia cobertura com armas Flexíveis e evita atingir aliados ao errar.",
      benefits: [
        "Ao atacar com armas de propriedade Flexível (chicotes, manguais, correntes, kusarigamas), você anula o risco de acertar aliados adjacentes em erros e ignora Meia Cobertura (+2 CA) de escudos inimigos.",
        "Recebe +1 na jogada de ataque ou manobra de desarme/agarrão com armas Flexíveis."
      ]
    },
    {
      id: "estilo_colossais", name: "Luta com Armas Colossais", enName: "Colossal Weapon Fighting", category: "estilo", source: "Guia da Campanha",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_colossais", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "Estabiliza armas Colossais, reduz penalidade contra alvos menores e eleva o piso dos dados de dano.",
      benefits: [
        "Ao empunhar armas da categoria Colossais, resultados 1 ou 2 nos dados de dano são tratados como 3.",
        "Ignora Desvantagem por peso/porte ao golpear criaturas Médias ou menores quando estiver firme no solo (sem ter se movido mais de metade do deslocamento)."
      ]
    },
    {
      id: "estilo_quebra_guarda", name: "Luta com Armas Quebra-Guarda", enName: "Guard-Breaker Fighting", category: "estilo", source: "Guia da Campanha",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_quebra_guarda", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "+2 de dano contra inimigos com Escudo/Armadura Pesada e melhora a ação Atrapalhar/Abrir Guarda.",
      benefits: [
        "Com armas que possuem a propriedade Quebra-Guarda, soma +2 de dano contra alvos empunhando Escudo ou vestindo Armadura Média/Pesada.",
        "Ao acertar um golpe Quebra-Guarda, reduz o bônus de Escudo do alvo em −1 até o início do seu próximo turno (1×/turno)."
      ]
    },
    {
      id: "estilo_emperradas", name: "Luta com Armas Emperradas", enName: "Jammed Weapon Handling", category: "estilo", source: "Guia da Campanha",
      prereqText: "Característica Estilo de Luta", prereq: { ruleId: "feat_estilo_emperradas", fightingStyleFeature: true },
      asiChoices: null, repeatable: false,
      summary: "Reduz em −1 a margem de Emperrado (mín. 1) e destrava a arma com Ação Bônus.",
      benefits: [
        "Reduz em 1 o valor mínimo de dado que dispara a propriedade Emperrado em armas de fogo e bestas mecânicas (mínimo 1 natural).",
        "Pode limpar e destravar uma arma emperrada usando sua Ação Bônus em vez de uma Ação inteira."
      ]
    }
  ]);
})(window);
