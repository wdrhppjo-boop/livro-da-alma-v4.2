/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.9: DÁDIVAS ÉPICAS (15 — Nv. 19+)
   Arquivo: data/talentos/epicas.js
   Dependência: data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
   Conteúdo: 12 Dádivas Épicas Oficiais (PHB 2024) + 3 Dádivas Épicas do Guia
             da Campanha com mecânicas completas (todas +1 Atributo, teto 30).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_TALENTOS || typeof global.LIVRO_ALMA_TALENTOS.registerFeatPack !== "function") {
    console.error("LIVRO_ALMA_TALENTOS não encontrado. Carregue registro-talentos.js antes de epicas.js.");
    return;
  }

  global.LIVRO_ALMA_TALENTOS.registerFeatPack("Dádivas Épicas (15)", [
    /* --- PHB 2024 (12) --- */
    {
      id: "dadiva_proeza_combate", name: "Dádiva da Proeza em Combate", enName: "Boon of Combat Prowess", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_proeza", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); 1×/turno transforma 1 ataque errado em ACERTO automático!",
      benefits: ["+1 em qualquer Atributo (teto 30).", "Mira Infalível (1×/turno): ao errar uma jogada de ataque, você pode escolher ACERTAR no lugar!"]
    },
    {
      id: "dadiva_viagem_dimensional", name: "Dádiva da Viagem Dimensional", enName: "Boon of Dimensional Travel", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_dimensional", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); logo após usar Atacar ou Magia, teleporta até 9 m livremente!",
      benefits: ["+1 em qualquer Atributo (teto 30).", "Passos Cintilantes: imediatamente após realizar a ação Atacar ou Magia, você pode se teletransportar até 9 metros para um espaço visível!"]
    },
    {
      id: "dadiva_resistencia_energia", name: "Dádiva da Resistência à Energia", enName: "Boon of Energy Resistance", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_energia", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); 2 Resistências (trocáveis no Descanso Longo) + Reação redireciona 2d12+CON!",
      benefits: [
        "+1 em qualquer Atributo (teto 30).",
        "Ganha Resistência a 2 tipos de dano (Ácido, Frio, Fogo, Elétrico, Necrótico, Veneno, Psíquico, Radiante ou Trovejante — trocáveis no Descanso Longo).",
        "Reação ao sofrer dano desses tipos: força TR DES em criatura a 18 m ou causa 2d12 + CON do mesmo tipo!"
      ]
    },
    {
      id: "dadiva_destino", name: "Dádiva do Destino", enName: "Boon of Fate", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_destino", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); soma ou subtrai 2d4 de qualquer d20 a 18 m (recarrega na Iniciativa ou Curto!).",
      benefits: ["+1 em qualquer Atributo (teto 30).", "Alterar Destino: quando você ou outra criatura a até 18 m passa ou falha em um d20, rola 2d4 e soma ou subtrai do resultado (1×/Iniciativa ou Descanso Curto)."]
    },
    {
      id: "dadiva_fortitude", name: "Dádiva da Fortitude", enName: "Boon of Fortitude", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_fortitude", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); +40 PV Máximos permanentes e +CON extra em toda cura (1×/turno).",
      benefits: [
        "+1 em qualquer Atributo (teto 30).",
        "Seus Pontos de Vida Máximos aumentam em +40 permanentemente!",
        "1×/turno, ao recuperar PV, soma seu mod. de CON (mín. +1) à cura."
      ],
      mechanical: { hpFlatBonus: 40 }
    },
    {
      id: "dadiva_ofensiva_irresistivel", name: "Dádiva da Ofensiva Irresistível", enName: "Boon of Irresistible Offense", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_ofensiva", minLevel: 19 },
      asiChoices: ["FOR", "DES"], asiCap: 30, repeatable: false,
      summary: "+1 FOR/DES (teto 30); ignora Resistência física e 20 natural causa +valor do Atributo em dano extra!",
      benefits: [
        "+1 em FOR ou DES (teto 30).",
        "Seu dano Cortante, Perfurante e de Concussão ignora Resistência.",
        "Golpe Esmagador: tirar 20 natural em ataque causa dano extra igual ao valor integral do atributo usado (ex.: +20!)."
      ]
    },
    {
      id: "dadiva_recuperacao", name: "Dádiva da Recuperação", enName: "Boon of Recovery", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_recuperacao", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); volta com ½ PV ao cair a 0 (1×/Longo) + reserva de 10d10 cura Bônus.",
      benefits: [
        "+1 em qualquer Atributo (teto 30).",
        "Último Fôlego (1×/Longo): ao cair a 0 PV, cai para metade dos PV Máximos no lugar!",
        "Recuperar Vitalidade: reserva de 10d10 (Descanso Longo) para curar como Ação Bônus."
      ],
      mechanical: { resourcePool: { id: "feat_dadiva_recuperacao", name: "Recuperar Vitalidade (d10)", max: 10, rest: "long" } }
    },
    {
      id: "dadiva_pericia", name: "Dádiva da Perícia", enName: "Boon of Skill", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_pericia", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); ganha Proficiência em TODAS as 18 Perícias e Especialização em 1!",
      benefits: ["+1 em qualquer Atributo (teto 30).", "Ganha Proficiência em TODAS as 18 Perícias da 5.5e e Especialização (2× BP) em 1 perícia à escolha."]
    },
    {
      id: "dadiva_velocidade", name: "Dádiva da Velocidade", enName: "Boon of Speed", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_velocidade", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); +9 metros de deslocamento e Ação Bônus usa Desengajar e escapa de Agarrado!",
      benefits: [
        "+1 em qualquer Atributo (teto 30).",
        "+9 metros de deslocamento permanente.",
        "Artista da Fuga (Ação Bônus): usa Desengajar e encerra automaticamente a condição Agarrado."
      ],
      mechanical: { speedBonusM: 9 }
    },
    {
      id: "dadiva_lembranca_magica", name: "Dádiva da Lembrança Mágica", enName: "Boon of Spell Recall", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+, Conjuração",
      prereq: { ruleId: "feat_dadiva_lembranca", minLevel: 19, spellcasting: true },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 INT/SAB/CAR (teto 30); ao conjurar magia de 1º–4º círculo, rola 1d4 — se bater o círculo, NÃO gasta o slot!",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 30).",
        "Conjuração Livre: ao gastar espaço de 1º a 4º círculo, role 1d4; se o resultado for igual ao círculo gasto, o espaço NÃO é consumido!"
      ]
    },
    {
      id: "dadiva_espirito_noite", name: "Dádiva do Espírito Noturno", enName: "Boon of the Night Spirit", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_noite", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); fica Invisível como Ação Bônus na penumbra/escuridão e resiste a quase tudo lá!",
      benefits: [
        "+1 em qualquer Atributo (teto 30).",
        "Fundir-se às Sombras: em Penumbra ou Escuridão, Ação Bônus fica Invisível (encerra se atacar/conjurar) e tem Resistência a TODOS os danos exceto Psíquico e Radiante!"
      ]
    },
    {
      id: "dadiva_visao_verdadeira", name: "Dádiva da Visão Verdadeira", enName: "Boon of Truesight", category: "epica", source: "PHB 2024",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_visao_verdadeira", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); ganha Visão Verdadeira permanente com alcance de 18 metros.",
      benefits: ["+1 em qualquer Atributo (teto 30).", "Visão Verdadeira permanente de 18 metros (enxerga invisíveis, ilusões, escuridão mágica, metamorfos e o Plano Etéreo)."]
    },

    /* --- GUIA DA CAMPANHA (3) --- */
    {
      id: "dadiva_arquetipo_duplo", name: "Arquétipo Duplo (Dádiva Épica)", enName: "Dual Archetype Boon", category: "epica", source: "Guia da Campanha",
      prereqText: "Nível 19+, possuir Subclasse",
      prereq: { ruleId: "feat_dadiva_arquetipo_duplo", minLevel: 19, requiresSubclass: true },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); libera a progressão completa (inclusive ápice!) de uma 2ª Subclasse da sua classe.",
      benefits: [
        "+1 em qualquer Atributo (teto 30).",
        "Soberania de Caminhos: desbloqueia integralmente todas as características restantes de uma segunda Subclasse da sua classe (mesmo sem Arquétipo Extra prévio), permitindo alternar e combinar ambos os arquétipos sem restrição."
      ]
    },
    {
      id: "dadiva_conjurador_mestre", name: "Conjurador Mestre (Dádiva Épica)", enName: "Master Spellcaster Boon", category: "epica", source: "Guia da Campanha",
      prereqText: "Nível 19+, Conjuração",
      prereq: { ruleId: "feat_dadiva_conjurador_mestre", minLevel: 19, spellcasting: true },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 INT/SAB/CAR (teto 30); +1 espaço extra de até 7º círculo/Longo e +2 na CD de 1 magia por Descanso Curto.",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 30).",
        "Reserva Arcana Épica (1×/Descanso Longo): recupera 1 espaço de magia gasto de até 7º círculo como Ação Bônus.",
        "Selo de Maestria (1×/Descanso Curto): ao conjurar uma magia, aumenta a CD dela em +2 ou ganha Vantagem na jogada de ataque mágico."
      ],
      mechanical: { resourcePool: { id: "feat_dadiva_conjurador_mestre", name: "Selo de Maestria (+2 CD)", max: 1, rest: "short" } }
    },
    {
      id: "dadiva_versatil", name: "Versátil (Dádiva Épica)", enName: "Versatile Boon", category: "epica", source: "Guia da Campanha",
      prereqText: "Nível 19+", prereq: { ruleId: "feat_dadiva_versatil", minLevel: 19 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 30, repeatable: false,
      summary: "+1 qualquer Atrib. (teto 30); escolhe 2 Talentos Gerais ou de Origem adicionais (que cumpra requisitos) trocáveis 1×/semana.",
      benefits: [
        "+1 em qualquer Atributo (teto 30).",
        "Domínio Multidisciplinar: adquire os benefícios de 1 Talento de Origem e 1 Talento Geral adicionais (atendendo aos pré-requisitos) e pode trocar 1 deles após um período de treino de 7 dias."
      ]
    }
  ]);
})(window);
