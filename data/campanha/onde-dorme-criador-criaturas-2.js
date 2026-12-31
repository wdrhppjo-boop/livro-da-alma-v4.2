/* ============================================================================
   LIVRO DA ALMA v8.15.0 — CAMPANHA: ONDE DORME O CRIADOR (CRIATURAS 2/4)
   Arquivo: data/campanha/onde-dorme-criador-criaturas-2.js
   Fonte: "Campanha: Onde dorme o Criador"
   Escopo: Interlúdio II (9) + Capítulo 3 (16) = 25 criaturas.
   ============================================================================ */
(function (global) {
  "use strict";
  const M = global.LIVRO_ALMA_MONSTROS;
  if (!M || typeof M.registerCampaignMonsters !== "function") return;

  const SRC = "Campanha: Onde dorme o Criador";
  const c = (o) => Object.assign({ source: SRC, isCampaign: true, speed: "9 m", languages: "Comum" }, o);

  M.registerCampaignMonsters([
    /* --- INTERLÚDIO II — SOMBRAS DO OCIDENTE (9) --- */
    c({
      id: "odc_devorador_intelecto_invasao", name: "Devorador de Intelecto [Invasão]", size: "Miúdo", type: "Aberração", alignment: "Leal e Mau",
      cr: "2", xp: 450, ac: 12, hp: 28, hpFormula: "8d4+8", speed: "12 m", initBonus: 2,
      attrs: { FOR: 6, DES: 14, CON: 13, INT: 12, SAB: 11, CAR: 10 }, resistances: ["Físico não-mágico"],
      senses: "Percepção às Cegas 18 m", languages: "Telepatia 18 m", habitats: ["Subterrâneo", "Masmorra", "Urbano"], chapter: "Interlúdio II — Sombras do Ocidente",
      actions: [
        { name: "Garras", atkBonus: 4, reach: "1,5 m", dmg: "7 (2d4+2)", dmgType: "cortante", desc: "+4, 2d4+2 cortante + Devorar Intelecto." },
        { name: "Devorar Intelecto", desc: "3 m, TR INT CD 12 ou 2d10 psíquico; se 3d6 ≥ INT do alvo, cai a INT 0 e fica Atordoado." }
      ]
    }),
    c({
      id: "odc_guarda_lunariano_dominado", name: "Guarda Lunariano Dominado", size: "Médio", type: "Humanoide", alignment: "Neutro",
      cr: "3", xp: 700, ac: 17, hp: 65, hpFormula: "10d8+20", initBonus: 2,
      attrs: { FOR: 16, DES: 14, CON: 14, INT: 10, SAB: 12, CAR: 10 }, senses: "Percepção passiva 11", habitats: ["Urbano", "Deserto"], chapter: "Interlúdio II — Sombras do Ocidente",
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Lança Sagrada." },
        { name: "Lança Sagrada", atkBonus: 6, reach: "1,5 m", dmg: "8 (1d8+4) perf. + 3 (1d6) psíq.", dmgType: "perfurante/psíquico", desc: "+6, 1d8+4 perfurante + 1d6 psíquico." }
      ]
    }),
    c({
      id: "odc_cacador_dunas_sem_nome", name: "Caçador das Dunas [Sem-Nome]", size: "Médio", type: "Humanoide", alignment: "Neutro e Mau",
      cr: "5", xp: 1800, ac: 15, hp: 82, hpFormula: "11d8+33", speed: "12 m", initBonus: 4,
      attrs: { FOR: 12, DES: 18, CON: 16, INT: 12, SAB: 14, CAR: 10 }, senses: "Percepção passiva 12", habitats: ["Deserto"], chapter: "Interlúdio II — Sombras do Ocidente",
      traits: [{ name: "Ação Ardilosa", desc: "Bônus: Disparada, Desengajar ou Esconder." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Cimitarra/Arco." },
        { name: "Cimitarra / Arco", atkBonus: 7, reach: "1,5 m ou 30/120 m", dmg: "8 (1d8+4) + 3 (1d6) veneno", dmgType: "cortante/perfurante/veneno", desc: "+7, 1d8+4 + 1d6 veneno." }
      ]
    }),
    c({
      id: "odc_verme_cao_rasurado", name: "Verme-Cão Rasurado", size: "Grande", type: "Monstruosidade", tag: "Fera Rasurada", alignment: "Sem Alinhamento",
      cr: "6", xp: 2300, ac: 15, hp: 114, hpFormula: "12d10+48", speed: "12 m, Escavação 9 m", initBonus: 2,
      attrs: { FOR: 18, DES: 14, CON: 18, INT: 4, SAB: 12, CAR: 5 }, resistances: ["Necrótico"], senses: "Sentido Sísmico 18 m", languages: "—",
      habitats: ["Deserto", "Subterrâneo"], chapter: "Interlúdio II — Sombras do Ocidente",
      traits: [
        { name: "Margem Estendida", desc: "+3 m alcance nas mordidas." },
        { name: "Tinta Instável", desc: "Ao morrer, explode causando 3d8 necrótico." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Mordidas." },
        { name: "Mordida", atkBonus: 7, reach: "3 m", dmg: "13 (2d8+4) perf. + 3 (1d6) necr.", dmgType: "perfurante/necrótico", desc: "+7, 3 m, 2d8+4 perfurante + 1d6 necrótico; TR FOR CD 15 ou Caído." }
      ],
      extraction: { skill: "Natureza", altSkill: "Sobrevivência", dc: 15, minutes: 10, drops: [{ id: "odc_mat_quitina_termica", name: "Quitina Térmica", qty: 2, weightKg: 0.5, valuePo: 130, desc: "Herbalismo/Xamã e proteção térmica Grau 3." }] }
    }),
    c({
      id: "odc_golem_latao_rasurado", name: "Golem de Latão Rasurado", size: "Grande", type: "Construto", tag: "Fera Rasurada", alignment: "Sem Alinhamento",
      cr: "7", xp: 2900, ac: 17, hp: 136, hpFormula: "16d10+48", initBonus: 0,
      attrs: { FOR: 20, DES: 10, CON: 16, INT: 4, SAB: 10, CAR: 4 }, immunities: ["Veneno", "Psíquico"], conditionImmunities: ["Exaustão", "Envenenado"],
      senses: "Visão no Escuro 18 m", languages: "—", habitats: ["Urbano", "Masmorra", "Deserto"], chapter: "Interlúdio II — Sombras do Ocidente",
      traits: [{ name: "Tinta Instável", desc: "Ao morrer, explode em tinta necrótica." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Punho de Vapor." },
        { name: "Punho de Vapor", atkBonus: 8, reach: "3 m", dmg: "16 (2d10+5) cont. + 3 (1d6) necr.", dmgType: "contundente/necrótico", desc: "+8, 3 m, 2d10+5 contundente + 1d6 necrótico." },
        { name: "Jato Escaldante (Recarga 5–6)", desc: "Cone 4,5 m, TR CON CD 15 ou 28 (8d6) fogo/necrótico." }
      ],
      extraction: { skill: "Artífice", altSkill: "Arcanismo", dc: 15, minutes: 10, drops: [{ id: "odc_mat_engrenagem_magitec", name: "Engrenagem Magitec", qty: 2, weightKg: 4, valuePo: 150, desc: "Artífice e Detonação Grau 3." }] }
    }),
    c({
      id: "odc_engenheiro_ladrao_escribas", name: "Engenheiro-Ladrão dos Escribas", size: "Médio", type: "Humanoide", alignment: "Neutro e Mau",
      cr: "8", xp: 3900, ac: 17, hp: 127, hpFormula: "15d8+60", initBonus: 5,
      attrs: { FOR: 12, DES: 16, CON: 18, INT: 18, SAB: 12, CAR: 12 }, saves: { CON: 7, INT: 7 }, senses: "Percepção passiva 11", habitats: ["Urbano", "Masmorra"], chapter: "Interlúdio II — Sombras do Ocidente",
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Carabina de Éter." },
        { name: "Carabina de Éter", atkBonus: 7, reach: "24/72 m", dmg: "15 (2d10+4)", dmgType: "energia", desc: "+7, 24/72 m, 2d10+4 energia." },
        { name: "Granada Disruptora (Recarga 5–6)", desc: "Raio 3 m, TR DES CD 15 ou 27 (6d8) energia e sem Reações." }
      ],
      bonusActions: [{ name: "Reparo Rápido", desc: "Cura 18 PV de um Golem em 9 m." }]
    }),
    c({
      id: "odc_rastreador_chefe_orin", name: "Rastreador-Chefe de Orin", size: "Médio", type: "Humanoide", alignment: "Neutro e Mau",
      cr: "9", xp: 5000, ac: 17, hp: 142, hpFormula: "19d8+57", speed: "12 m", initBonus: 8,
      attrs: { FOR: 14, DES: 20, CON: 16, INT: 12, SAB: 16, CAR: 10 }, saves: { DES: 9, SAB: 7 }, senses: "Percepção passiva 13", habitats: ["Deserto", "Floresta"], chapter: "Interlúdio II — Sombras do Ocidente",
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Arco Longo Pálido." },
        { name: "Arco Longo Pálido", atkBonus: 9, reach: "45/180 m", dmg: "9 (1d8+5) perf. + 7 (2d6) necr.", dmgType: "perfurante/necrótico", desc: "+9, 45/180 m, 1d8+5 perfurante + 2d6 necrótico, ignora meia cobertura." },
        { name: "Flecha de Pó (Recarga 5–6)", desc: "Raio 4,5 m, TR CON CD 16 ou 28 (8d6) necrótico e Cego 1 turno." }
      ],
      bonusActions: [{ name: "Passo da Duna", desc: "Desengaja e move 6 m sem deixar pegadas." }]
    }),
    c({
      id: "odc_tecelao_mentes_parasitado", name: "Tecelão de Mentes [Parasitado]", size: "Médio", type: "Humanoide", tag: "Aberração Oculta", alignment: "Leal e Mau",
      cr: "10", xp: 5900, ac: 16, hp: 150, hpFormula: "20d8+60", initBonus: 6,
      attrs: { FOR: 10, DES: 14, CON: 16, INT: 18, SAB: 16, CAR: 16 }, saves: { INT: 8, SAB: 7, CAR: 7 }, resistances: ["Psíquico"],
      senses: "Visão no Escuro 18 m, Telepatia 36 m", languages: "Comum, Subterrâneo", habitats: ["Urbano", "Subterrâneo"], chapter: "Interlúdio II — Sombras do Ocidente",
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Lança Mental." },
        { name: "Lança Mental", atkBonus: 8, reach: "24 m", dmg: "18 (3d8+5)", dmgType: "psíquico", desc: "+8, 24 m, 18 (3d8+5) psíquico; TR INT CD 16 ou sem Reação." },
        { name: "Onda de Esquecimento (Recarga 5–6)", desc: "Cone 9 m, TR INT CD 16 ou 31 (7d8) psíquico e Atordoado." }
      ],
      spellcasting: { attr: "INT", dc: 16, atk: 8, perDay: { "2": ["Dominar Pessoa", "Passo Nebuloso", "Invisibilidade"], "1": ["Contramágica"] } },
      extraction: { skill: "Arcanismo", altSkill: "Medicina", dc: 16, minutes: 10, drops: [{ id: "odc_mat_icor_psiquico", name: "Icor Psíquico", qty: 3, weightKg: 0.25, valuePo: 150, desc: "Antídotos psíquicos/Chumbo e Venenos Grau 3." }] }
    }),
    c({
      id: "odc_dragao_basalto_adulto_rasurado", name: "Dragão de Basalto Adulto Rasurado [Contido]", size: "Enorme", type: "Dragão", tag: "Fera Rasurada", alignment: "Caótico e Mau",
      cr: "12", xp: 8400, ac: 18, hp: 218, hpFormula: "19d12+95", speed: "12 m, Voo 18 m (preso a 9 m)", initBonus: 5,
      attrs: { FOR: 22, DES: 12, CON: 20, INT: 14, SAB: 14, CAR: 16 }, saves: { DES: 5, CON: 9, SAB: 6 }, immunities: ["Ácido", "Necrótico"],
      senses: "Percepção às Cegas 18 m, Visão no Escuro 36 m", languages: "Comum, Dracônico", habitats: ["Montanha", "Deserto"], chapter: "Interlúdio II — Sombras do Ocidente", isLegendary: true,
      traits: [
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." },
        { name: "Tinta Instável", desc: "Ao morrer, explode em tinta necrótica." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "1 Mordida + 2 Garras." },
        { name: "Mordida", atkBonus: 10, reach: "4,5 m", dmg: "17 (2d10+6) perf. + 7 (2d6) necr.", dmgType: "perfurante/necrótico", desc: "+10, 4,5 m, 2d10+6 perfurante + 2d6 necrótico." },
        { name: "Garras", atkBonus: 10, reach: "3 m", dmg: "13 (2d6+6)", dmgType: "cortante", desc: "+10, 3 m, 2d6+6 cortante." },
        { name: "Sopro de Cinza Rasurada (Recarga 5–6)", desc: "Cone 12 m, TR CON CD 17 ou 49 (11d8) necrótico/ácido + Desvantagem em ataques 1 turno." }
      ],
      extraction: { skill: "Natureza", altSkill: "Arcanismo", dc: 16, minutes: 10, drops: [{ id: "odc_mat_escama_basalto_runico", name: "Escama de Basalto Rúnico", qty: 4, weightKg: 6, valuePo: 250, desc: "Melhorias de armadura/arma Grau 3." }] }
    }),

    /* --- CAPÍTULO 3 — A FENDA DAS MENTES E O OÁSIS PERDIDO (16) --- */
    c({
      id: "odc_escravo_psiquico_blindado", name: "Escravo Psíquico Blindado", size: "Médio", type: "Humanoide", tag: "Veterano Dominado", alignment: "Neutro",
      cr: "5", xp: 1800, ac: 18, acNote: "Placas Rúnicas", hp: 97, hpFormula: "13d8+39", initBonus: 2,
      attrs: { FOR: 18, DES: 12, CON: 16, INT: 10, SAB: 12, CAR: 10 }, saves: { FOR: 7, CON: 6 }, resistances: ["Psíquico"], conditionImmunities: ["Amedrontado", "Enfeitiçado"],
      senses: "Percepção passiva 11", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 3 — A Fenda das Mentes (Ep. 9)",
      traits: [{ name: "Vínculo Mental", desc: "Enquanto um Illithid estiver a até 36 m, ganha +2 em jogadas de ataque e não pode ser libertado sem Proteção contra o Bem e Mal, Restauração Maior ou derrubar o controlador." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Lança-Alabarda do Pacto." },
        { name: "Lança-Alabarda do Pacto", atkBonus: 7, reach: "3 m", dmg: "10 (1d10+4) cort. + 7 (2d6) psíq.", dmgType: "cortante/psíquico", desc: "+7 (+9 com Vínculo), alcance 3 m, 10 (1d10+4) cortante + 7 (2d6) psíquico." }
      ],
      reactions: [{ name: "Guarda-Corpo Psíquico", desc: "Quando um Illithid a 1,5 m é alvo de ataque, o Escravo absorve o golpe no lugar dele." }]
    }),
    c({
      id: "odc_sentinela_pacto_dominado", name: "Sentinela do Pacto Dominado", size: "Médio", type: "Humanoide", tag: "Guarda de Elite da Bastilha", alignment: "Neutro",
      cr: "6", xp: 2300, ac: 18, acNote: "Armadura Magitec de Mitril", hp: 112, hpFormula: "15d8+45", initBonus: 5,
      attrs: { FOR: 18, DES: 14, CON: 16, INT: 12, SAB: 14, CAR: 12 }, saves: { FOR: 7, CON: 6, SAB: 5 }, resistances: ["Energia", "Psíquico"], conditionImmunities: ["Amedrontado", "Enfeitiçado"],
      senses: "Percepção passiva 12", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 3 — A Fenda das Mentes (Ep. 9)",
      traits: [
        { name: "Tiro Disciplinado", desc: "Sem penalidade em disparos com cobertura parcial." },
        { name: "Mente Refém", desc: "Nocautear com dano não-letal ou lançar Dissipar o Bem e o Mal liberta o guarda com 1 PV sem matá-lo." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Espada-Baioneta de Mitril ou 2 Rifle Magitec do Pacto." },
        { name: "Espada-Baioneta de Mitril", atkBonus: 7, reach: "1,5 m", dmg: "9 (1d10+4) cort. + 7 (2d6) energia", dmgType: "cortante/energia", desc: "+7, 1,5 m, 9 (1d10+4) cortante + 7 (2d6) energia." },
        { name: "Rifle Magitec do Pacto", atkBonus: 5, reach: "24/72 m", dmg: "11 (2d8+2) energia + 3 (1d6) psíq.", dmgType: "energia/psíquico", desc: "+5, 24/72 m, 11 (2d8+2) energia + 3 (1d6) psíquico." },
        { name: "Pulso de Contenção (Recarga 5–6)", desc: "Cone 4,5 m, TR CON CD 14 ou 18 (4d8) trovejante/energia e empurrado 3 m." }
      ]
    }),
    c({
      id: "odc_devorador_mentes_infiltrador", name: "Devorador de Mentes Infiltrador", size: "Médio", type: "Aberração", tag: "Illithid", alignment: "Leal e Mau",
      cr: "8", xp: 3900, ac: 16, acNote: "Couraça Psíquica", hp: 117, hpFormula: "18d8+36", speed: "9 m, Voo 9 m (pairar)", initBonus: 6,
      attrs: { FOR: 11, DES: 16, CON: 14, INT: 19, SAB: 17, CAR: 17 }, saves: { INT: 7, SAB: 6, CAR: 6 }, resistances: ["Psíquico"],
      senses: "Visão no Escuro 36 m, Telepatia 36 m", languages: "Subterrâneo, Telepatia 36 m", habitats: ["Subterrâneo", "Masmorra", "Urbano"], chapter: "Cap. 3 — A Fenda das Mentes (Ep. 9)",
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      actions: [
        { name: "Tentáculos", atkBonus: 7, reach: "1,5 m", dmg: "18 (3d8+4)", dmgType: "psíquico", desc: "+7, 1,5 m, 18 (3d8+4) psíquico; alvo Médio ou menor fica Agarrado (CD 15) e TR INT CD 15 ou Atordoado até escapar." },
        { name: "Extrair Cérebro", atkBonus: 7, reach: "1,5 m", dmg: "45 (8d10)", dmgType: "perfurante", desc: "+7, alvo incapacitado e agarrado: 45 (8d10) perfurante; mata instantaneamente se zerar PV." },
        { name: "Explosão Mental (Recarga 5–6)", desc: "Cone 18 m, TR INT CD 15 ou 22 (4d8+4) psíquico e Atordoado 1 min, repete TR no fim do turno." }
      ],
      spellcasting: { attr: "INT", dc: 15, atk: 7, atWill: ["Detectar Pensamentos", "Levitação"], perDay: { "2": ["Invisibilidade Maior", "Passo Nebuloso"], "1": ["Dominar Pessoa"] } },
      bonusActions: [{ name: "Deslize Astral", desc: "Teleporta 6 m para espaço desocupado sem provocar AdO." }],
      extraction: { skill: "Arcanismo", altSkill: "Medicina", dc: 16, minutes: 10, drops: [{ id: "odc_mat_glandula_psiquica_illithid", name: "Glândula Psíquica Illithid", qty: 2, weightKg: 0.25, valuePo: 180, desc: "Poções de Resistência Psíquica ou melhoria Grau 3 (+1d6 psíquico)." }] }
    }),
    c({
      id: "odc_ulitharid_fenda", name: "CHEFE (Ep. 9): Ulitharid da Fenda", size: "Grande", type: "Aberração", tag: "Devorador de Mentes Nobre da Fenda Cósmica", alignment: "Leal e Mau",
      cr: "12", xp: 8400, ac: 17, acNote: "Manto Psíquico", hp: 212, hpFormula: "25d10+75 (178 PV p/ 4–5 PJs)", speed: "9 m, Voo 9 m (pairar)", initBonus: 7,
      attrs: { FOR: 14, DES: 16, CON: 16, INT: 22, SAB: 19, CAR: 20 }, saves: { INT: 10, SAB: 8, CAR: 9 },
      skills: { Arcanismo: 10, Enganação: 9, Furtividade: 7, Intuição: 8, Percepção: 8 },
      resistances: ["Psíquico", "Energia"], conditionImmunities: ["Amedrontado", "Enfeitiçado"],
      senses: "Visão Verdadeira 18 m, Telepatia 3 km", languages: "Subterrâneo, Qualicomum, Telepatia 3 km", habitats: ["Subterrâneo", "Masmorra"], chapter: "Cap. 3 — A Fenda das Mentes (Ep. 9)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Percepção de Criaturas", desc: "Sente criaturas com INT 4+ em 3 km." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "3/Dia (2/Dia p/ 4–5 PJs)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Tentáculos Longos ou Raio da Fenda, podendo substituir 1 por magia inata." },
        { name: "Tentáculos Longos", atkBonus: 10, reach: "3 m", dmg: "24 (4d8+6)", dmgType: "psíquico", desc: "+10, 3 m, 24 (4d8+6) psíquico; alvo Grande ou menor fica Agarrado (CD 18) e TR INT CD 18 ou Atordoado até o fim do próximo turno." },
        { name: "Raio da Fenda", atkBonus: 10, reach: "36 m", dmg: "24 (4d8+6)", dmgType: "psíquico/energia", desc: "+10, 36 m, 24 (4d8+6) psíquico/energia; TR INT CD 18 ou Desvantagem em TRs mentais até o fim do próximo turno." },
        { name: "Extrair Cérebro", atkBonus: 10, reach: "1,5 m", dmg: "55 (10d10)", dmgType: "perfurante", desc: "+10, alvo incapacitado e agarrado: 55 (10d10) perfurante; mata instantaneamente se zerar PV." },
        { name: "Explosão Mental da Fenda (Recarga 5–6)", desc: "Cone 18 m, TR INT CD 18 ou 33 (6d8+6) psíquico e Atordoado 1 min, repete TR no fim do turno (metade sem condição)." }
      ],
      spellcasting: { attr: "INT", dc: 18, atk: 10, atWill: ["Detectar Pensamentos", "Levitação"], perDay: { "2": ["Dissipar Magia", "Invisibilidade Maior", "Confusão", "Muralha de Energia"], "1": ["Dominar Monstro", "Telecinese", "Mudança Planar (apenas si mesmo)"] } },
      bonusActions: [{ name: "Sussurro da Fenda", desc: "Ordena até 2 criaturas dominadas ou Devoradores de Intelecto em 18 m que movam metade e façam 1 ataque por Reação." }],
      reactions: [{ name: "Escudo Telecinético", desc: "+4 CA contra 1 ataque visível ou Desvantagem em 1 ataque à distância; se errar, atacante faz TR INT CD 18 ou 11 (2d10) psíquico." }],
      legendary: {
        count: 3, desc: "3/rodada (2 p/ 4–5 PJs).",
        actions: [
          { name: "Flutuação Astral", cost: 1, desc: "Move metade voando sem AdO." },
          { name: "Chicote Mental", cost: 1, desc: "1 Raio da Fenda." },
          { name: "Fissura de Memória", cost: 2, desc: "Ponto em 18 m, raio 4,5 m: TR INT CD 18 ou 18 (4d8) psíquico e perde Concentração e Reação até o fim do próximo turno." }
        ]
      },
      extraction: {
        skill: "Arcanismo", altSkill: "Medicina", dc: 17, minutes: 10,
        drops: [
          { id: "odc_mat_glandula_psiquica_ulitharid", name: "Glândula Psíquica de Ulitharid", qty: 3, weightKg: 0.25, valuePo: 240, desc: "Poções de Resistência Psíquica ou melhoria Grau 3." },
          { id: "odc_mat_fragmento_barreira_zunistra", name: "Fragmento de Barreira de Zunistra", qty: 1, weightKg: 0.5, valuePo: 400, desc: "Catalisador raro Grau 3–4 para escudos contra extraplanares." }
        ],
        loot: [{ id: "odc_magic_bastao_psiquico_fenda", name: "Bastão Psíquico da Fenda", qty: 1, magicItemId: "odc_magic_bastao_psiquico_fenda", desc: "Relíquia evolutiva Grau 3." }]
      }
    }),
    c({
      id: "odc_escriba_areia", name: "Escriba de Areia", size: "Médio", type: "Humanoide", tag: "Conjurador", alignment: "Leal e Mau",
      cr: "7", xp: 2900, ac: 16, hp: 110, hpFormula: "17d8+34", initBonus: 6,
      attrs: { FOR: 10, DES: 14, CON: 14, INT: 18, SAB: 14, CAR: 14 }, saves: { INT: 7, SAB: 5 }, resistances: ["Fogo", "Necrótico"],
      senses: "Percepção passiva 12", languages: "Comum, Escrita Nyrmniana", habitats: ["Deserto"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 10)",
      traits: [{ name: "Passo sobre Dunas", desc: "Ignora terreno difícil de areia/poeira e enxerga em tempestades de areia." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Vórtice de Sílix e Tinta." },
        { name: "Vórtice de Sílix e Tinta", atkBonus: 7, reach: "27 m", dmg: "18 (3d8+4)", dmgType: "cortante/necrótico", desc: "+7, 27 m, 18 (3d8+4) cortante/necrótico + Desvantagem no próximo ataque." },
        { name: "Muralha de Areia Negra (Recarga 5–6)", desc: "9×3×1,5 m, 2 rodadas sem conc., 18 (4d8) cort./necrótico (TR CON CD 15 metade)." }
      ],
      spellcasting: { attr: "INT", dc: 15, atk: 7, perDay: { "2": ["Cegueira/Surdez", "Dissipar Magia", "Passo Nebuloso"], "1": ["Contramágica", "Imobilizar Pessoa (4º nv.)"] } },
      bonusActions: [{ name: "Emendar Carapaça", desc: "Cura 18 (3d8+4) PV de uma Fera Rasurada em 18 m e remove 1 condição não-mágica." }],
      extraction: { skill: "Arcanismo", dc: 15, minutes: 10, drops: [{ id: "odc_mat_areia_nanquim", name: "Areia de Nanquim", qty: 2, weightKg: 0.5, valuePo: 120, desc: "Reagente de Detonação Grau 3." }] }
    }),
    c({
      id: "odc_sabotador_dunas", name: "Sabotador das Dunas", size: "Médio", type: "Humanoide", tag: "Batedor de Orin", alignment: "Neutro e Mau",
      cr: "7", xp: 2900, ac: 17, hp: 117, hpFormula: "18d8+36", speed: "12 m", initBonus: 8,
      attrs: { FOR: 12, DES: 20, CON: 14, INT: 12, SAB: 16, CAR: 10 }, saves: { DES: 8, SAB: 6 }, resistances: ["Fogo", "Veneno"],
      senses: "Percepção passiva 13", habitats: ["Deserto"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 10)",
      traits: [
        { name: "Emboscada Silente", desc: "Vantagem na 1ª rodada contra quem não agiu + 4d6 necrótico extra no 1º acerto." },
        { name: "Ação Ardilosa", desc: "Bônus: Disparada, Desengajar ou Esconder." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Lâminas Curvas ou 3 Arco Composto Pálido." },
        { name: "Lâminas Curvas", atkBonus: 8, reach: "1,5 m", dmg: "8 (1d6+5) cort. + 7 (2d6) veneno", dmgType: "cortante/veneno", desc: "+8, 1,5 m, 8 (1d6+5) cortante + 7 (2d6) veneno." },
        { name: "Arco Composto Pálido", atkBonus: 8, reach: "30/120 m", dmg: "9 (1d8+5) perf. + 7 (2d6) necr.", dmgType: "perfurante/necrótico", desc: "+8, 30/120 m, 9 (1d8+5) perfurante + 7 (2d6) necrótico." },
        { name: "Poço de Areia Negra (Recarga 5–6)", desc: "Raio 3 m em 18 m, 2 rodadas, TR FOR CD 15 ou 18 (4d8) necrótico, Impedido e Cego até Atletismo CD 15." }
      ],
      extraction: { skill: "Sobrevivência", altSkill: "Artífice", dc: 15, minutes: 10, drops: [{ id: "odc_bomb_poeira_negra", name: "Bomba de Poeira Negra", qty: 1, weightKg: 0.5, valuePo: 150, desc: "Consumível de Detonação: areia movediça 2 rodadas." }] }
    }),
    c({
      id: "odc_escorpiao_colosso_rasurado", name: "CHEFE (Ep. 10): Escorpião-Colosso Rasurado", size: "Imenso", type: "Monstruosidade", tag: "Fera Rasurada do Deserto", alignment: "Sem Alinhamento",
      cr: "13", xp: 10000, ac: 18, hp: 262, hpFormula: "21d12+126 (215 PV p/ 4–5 PJs)", speed: "12 m, Escavação 9 m", initBonus: 6,
      attrs: { FOR: 24, DES: 13, CON: 22, INT: 4, SAB: 13, CAR: 6 }, saves: { FOR: 12, CON: 11, SAB: 6 },
      resistances: ["Fogo", "Necrótico", "Contundente e Perfurante não-mágicos"], immunities: ["Veneno"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Caído"], senses: "Sentido Sísmico 36 m", languages: "—",
      habitats: ["Deserto"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 10)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Margem Estendida", desc: "+3 m alcance; Pinça derruba em TR FOR CD 18." },
        { name: "Sangue de Tinta", desc: "Crítico ou falha por 5+ no Ferrão impõe 1 nível de Exaustão (2024)." },
        { name: "Tinta Instável (Morte)", desc: "Raio 4,5 m, TR DES CD 17 ou 4d8 necrótico e Cego 1 turno." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Pinça Rasurada + 1 Ferrão de Tinta Venenosa." },
        { name: "Pinça Rasurada", atkBonus: 12, reach: "6 m", dmg: "18 (2d10+7) cont. + 7 (2d6) necr.", dmgType: "contundente/necrótico", desc: "+12, 6 m, 18 (2d10+7) contundente + 7 (2d6) necrótico, Agarrado/Impedido CD 18 (máx. 2)." },
        { name: "Ferrão de Tinta Venenosa", atkBonus: 12, reach: "7,5 m", dmg: "16 (2d8+7) perf. + 27 (6d8) veneno/necr.", dmgType: "perfurante/veneno", desc: "+12, 7,5 m, 16 (2d8+7) perfurante, TR CON CD 18 ou 27 (6d8) veneno/necrótico e Envenenado 1 min." },
        { name: "Impacto Sísmico (Recarga 5–6)", desc: "Cone 12 m, TR DES CD 18 ou 36 (8d8) contundente/necrótico, empurra 4,5 m e Caído + dispara Tremores." }
      ],
      bonusActions: [{ name: "Mergulho nas Dunas (Recarga 4–6)", desc: "Escava 9 m sem AdO; emersão em 3 m força TR DES CD 17 ou Caído." }],
      reactions: [{ name: "Carapaça de Nanquim", desc: "Reduz dano em 15 (2d8+6) e espirra 2d6 necrótico a 3 m." }],
      legendary: {
        count: 3, desc: "3 ações lendárias/rodada.",
        actions: [
          { name: "Arrastar na Areia", cost: 1, desc: "Move metade do deslocamento arrastando agarrados." },
          { name: "Golpe de Pinça", cost: 1, desc: "1 ataque de Pinça Rasurada." },
          { name: "Chicote da Cauda", cost: 2, desc: "Ferrão ou esmagar agarrados (TR FOR CD 18 ou 4d8 contundente e Incapacitado)." }
        ]
      },
      extraction: {
        skill: "Arcanismo", altSkill: "Natureza", dc: 16, minutes: 10,
        drops: [
          { id: "odc_mat_quitina_rasurada_colosso", name: "Quitina Rasurada de Colosso", qty: 3, weightKg: 6, valuePo: 250, desc: "Armadura/escudo Grau 3 (resistência a veneno ou necrótico)." },
          { id: "odc_mat_glandula_tinta_venenosa", name: "Glândula de Tinta Venenosa", qty: 2, weightKg: 0.5, valuePo: 180, desc: "Venenos/Alquimia Grau 3." }
        ]
      }
    }),
    c({
      id: "odc_cacador_palido_sombra_orin", name: "Caçador Pálido [Sombra de Orin]", size: "Médio", type: "Humanoide", tag: "Atirador de Elite dos Algozes", alignment: "Neutro e Mau",
      cr: "8", xp: 3900, ac: 17, acNote: "Couro Pálido Rúnico", hp: 127, hpFormula: "17d8+51", speed: "12 m", initBonus: 8,
      attrs: { FOR: 12, DES: 20, CON: 16, INT: 13, SAB: 16, CAR: 11 }, saves: { DES: 8, SAB: 6 }, skills: { Furtividade: 11, Percepção: 6, Sobrevivência: 6 },
      resistances: ["Necrótico", "Veneno"], senses: "Visão no Escuro 24 m", habitats: ["Deserto", "Floresta"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 11)",
      traits: [
        { name: "Passo Sem Pegadas", desc: "Ignora terreno difícil e não pode ser rastreado por meios não-mágicos." },
        { name: "Tiro Marcado (1/Turno)", desc: "+10 (3d6) necrótico contra alvo que já sofreu dano nesta rodada ou Marcado por Orin." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Arco Recurvo de Osso ou 3 Espada Curta Serrilhada." },
        { name: "Arco Recurvo de Osso", atkBonus: 8, reach: "45/180 m", dmg: "9 (1d8+5) perf. + 7 (2d6) necr.", dmgType: "perfurante/necrótico", desc: "+8, 45/180 m, 9 (1d8+5) perfurante + 7 (2d6) necrótico, ignora meia cobertura." },
        { name: "Espada Curta Serrilhada", atkBonus: 8, reach: "1,5 m", dmg: "8 (1d6+5) perf. + 7 (2d6) necr.", dmgType: "perfurante/necrótico", desc: "+8, 1,5 m, 8 (1d6+5) perfurante + 7 (2d6) necrótico." },
        { name: "Flecha Silenciadora (Recarga 5–6)", atkBonus: 8, reach: "45 m", dmg: "18 (3d8+5)", dmgType: "perfurante/necrótico", desc: "+8, 45 m, 18 (3d8+5) perfurante/necrótico e esfera de Silêncio 3 m até o início do próximo turno do Caçador." }
      ],
      bonusActions: [{ name: "Fusão na Poeira", desc: "Usa Esconder ou Desengajar e move 3 m." }],
      extraction: { skill: "Sobrevivência", altSkill: "Medicina", dc: 16, minutes: 10, drops: [{ id: "odc_mat_medula_cacador_palido", name: "Medula de Caçador Pálido", qty: 1, weightKg: 0.25, valuePo: 200, desc: "Melhorias Grau 3–4 de furtividade/dano necrótico." }] }
    }),
    c({
      id: "odc_mastim_fantasma_tinta", name: "Mastim-Fantasma de Tinta", size: "Grande", type: "Monstruosidade", tag: "Companheiro Rasurado de Orin", alignment: "Neutro e Mau",
      cr: "10", xp: 5900, ac: 16, acNote: "Fumaça de Nanquim", hp: 178, hpFormula: "17d10+85", speed: "15 m", initBonus: 8,
      attrs: { FOR: 20, DES: 18, CON: 20, INT: 6, SAB: 16, CAR: 8 }, saves: { DES: 8, CON: 9, SAB: 7 }, skills: { Furtividade: 12, Percepção: 11 },
      resistances: ["Necrótico", "Psíquico", "Físico não-mágico"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Agarrado", "Impedido"],
      senses: "Percepção às Cegas 18 m, Visão no Escuro 36 m", languages: "—", habitats: ["Deserto", "Floresta"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 11)",
      traits: [
        { name: "Sem Traço (Edição de Rasura)", desc: "Imune a Adivinhação, Resistência a AdO e, ao acertar, apaga a Reação do alvo até o próximo turno." },
        { name: "Passo Incorpóreo", desc: "Move-se através de criaturas e obstáculos como terreno difícil." },
        { name: "Tinta Instável (Morte)", desc: "Raio 3 m, TR DES CD 16 ou 3d8 necrótico e Cego 1 turno." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Mordida Espectral." },
        { name: "Mordida Espectral", atkBonus: 9, reach: "3 m", dmg: "16 (2d10+5) perf. + 14 (4d6) necr.", dmgType: "perfurante/necrótico", desc: "+9, 3 m, 16 (2d10+5) perfurante + 14 (4d6) necrótico; TR FOR CD 17 ou Caído e Impedido (Atletismo CD 17)." },
        { name: "Uivo da Caçada Sem Som (Recarga 5–6)", desc: "Esfera 9 m: TR SAB CD 16 ou 27 (6d8) psíquico, Amedrontado 1 min e alvo marcado concede Vantagem a Orin." }
      ],
      bonusActions: [{ name: "Salto de Sombra", desc: "Teleporta-se 12 m entre sombras ou manchas de tinta sem provocar AdO." }],
      extraction: { skill: "Arcanismo", altSkill: "Natureza", dc: 16, minutes: 10, drops: [{ id: "odc_mat_fio_sombra_cacada", name: "Fio de Sombra da Caçada", qty: 2, weightKg: 0.25, valuePo: 220, desc: "Melhorias Grau 3–4 de furtividade/dano necrótico e Xamã." }] }
    }),
    c({
      id: "odc_besta_raiz_rasurada", name: "Besta-Raiz Rasurada", size: "Imenso", type: "Planta", tag: "Guardiã Corrompida do Oásis", alignment: "Sem Alinhamento",
      cr: "11", xp: 7200, ac: 17, acNote: "Casca Petrificada e Tinta", hp: 212, hpFormula: "17d12+102", speed: "9 m, Escavação 6 m", initBonus: 1,
      attrs: { FOR: 23, DES: 10, CON: 22, INT: 5, SAB: 14, CAR: 6 }, saves: { FOR: 10, CON: 10 },
      resistances: ["Contundente", "Perfurante", "Necrótico"], immunities: ["Veneno"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Caído"],
      senses: "Sentido Sísmico 24 m", languages: "—", habitats: ["Floresta", "Deserto"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 11)",
      traits: [
        { name: "Margem Estendida (Edição de Rasura)", desc: "+3 m alcance em chicotes e derruba em TR FOR CD 18." },
        { name: "Tinta Instável (Morte)", desc: "Raio 4,5 m, TR DES CD 17 ou 4d8 necrótico e Cego 1 turno." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Chicote de Raiz Negra." },
        { name: "Chicote de Raiz Negra", atkBonus: 10, reach: "6 m", dmg: "17 (2d10+6) cont. + 7 (2d6) necr.", dmgType: "contundente/necrótico", desc: "+10, 6 m, 17 (2d10+6) contundente + 7 (2d6) necrótico; 2 acertos no mesmo alvo = Agarrado e Impedido (CD 18)." },
        { name: "Erupção de Espinhos e Seiva (Recarga 5–6)", desc: "Raio 6 m: TR DES CD 18 ou 36 (8d8) perfurante/necrótico, metade em sucesso, terreno difícil por 2 rodadas; sobe Medidor de Tremores em +1." }
      ],
      reactions: [{ name: "Inversão Breve (Recarga 5–6)", desc: "Ao sofrer dano de uma fonte, reduz metade e converte a outra metade em PV Temp. de tinta endurecida." }],
      extraction: { skill: "Natureza", altSkill: "Herbalismo", dc: 16, minutes: 10, drops: [{ id: "odc_mat_seiva_corrompida_raiz", name: "Seiva Corrompida de Raiz", qty: 2, weightKg: 0.5, valuePo: 200, desc: "Poções de Regeneração ou venenos Grau 3." }] }
    }),
    c({
      id: "odc_orin_cacador_palido", name: "CHEFE (Ep. 11): Orin, o Caçador Pálido", size: "Médio", type: "Humanoide", tag: "Humano / 3º dos Quatro Algozes do Selo", alignment: "Neutro e Mau",
      cr: "14", xp: 11500, ac: 19, acNote: "Couro de Osso & Esquiva Predatória", hp: 255, hpFormula: "30d8+120 (212 PV p/ 4–5 PJs)", speed: "12 m, Escalada 12 m", initBonus: 11,
      attrs: { FOR: 14, DES: 22, CON: 18, INT: 15, SAB: 20, CAR: 14 }, saves: { DES: 11, CON: 9, SAB: 10 },
      skills: { Acrobacia: 11, Furtividade: 16, Natureza: 7, Percepção: 15, Sobrevivência: 15 },
      resistances: ["Fogo", "Necrótico", "Veneno", "Físico não-mágico"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado"],
      senses: "Visão Verdadeira 18 m, Visão no Escuro 36 m", habitats: ["Deserto", "Floresta"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 11)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Caçador Sem Pegadas", desc: "Não deixa rastro, ignora terreno difícil, Vantagem em Furtividade em penumbra/folhagem/areia e não revela posição ao errar disparo oculto." },
        { name: "Olho do Algoz", desc: "Ignora meia e três-quartos de cobertura, sem Desvantagem em alcance longo e crítico em 19–20 contra alvos com Marca da Presa." },
        { name: "Resistência Lendária (3/Dia)", desc: "3/Dia (2/Dia p/ 4–5 PJs)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 ataques com Arco Longo da Caçada Pálida ou Facão de Osso e Nanquim, podendo substituir 1 por Flecha Sísmica." },
        { name: "Arco Longo da Caçada Pálida", atkBonus: 11, reach: "45/180 m", dmg: "11 (1d8+6) perf. + 14 (4d6) necr.", dmgType: "perfurante/necrótico", desc: "+11, 45/180 m, 11 (1d8+6) perfurante + 14 (4d6) necrótico; TR CON CD 18 ou deslocamento pela metade até o fim do próximo turno." },
        { name: "Facão de Osso e Nanquim", atkBonus: 11, reach: "1,5 m", dmg: "10 (1d6+6) cort. + 14 (4d6) necr.", dmgType: "cortante/necrótico", desc: "+11, 1,5 m, 10 (1d6+6) cortante + 14 (4d6) necrótico, desliza 3 m sem AdO." },
        { name: "Chuva de Osso e Tinta (Recarga 5–6)", desc: "Cilindro 6 m de raio em 36 m: TR DES CD 19 ou 45 (10d8) perfurante/necrótico e Impedido (Atletismo CD 18); sobe Medidor de Tremores em +1." }
      ],
      bonusActions: [
        { name: "Marca da Presa", desc: "Marca 1 criatura visível em 36 m por 1 min: ataques de Orin e do Mastim-Fantasma causam +7 (2d6) necrótico e ignoram Invisibilidade." },
        { name: "Vulto de Poeira (Recarga 4–6)", desc: "Teleporta até 12 m para sombra/cobertura, ficando Invisível até atacar ou início do próximo turno." }
      ],
      reactions: [{ name: "Contra-Disparo Predatório", desc: "Quando criatura visível em 36 m conjura magia ou ataca à distância contra Orin, dispara 1 flecha de Arco Longo da Caçada Pálida (Desvantagem em Concentração ou TR CON CD 17)." }],
      legendary: {
        count: 3, desc: "3/rodada (2 p/ 4–5 PJs).",
        actions: [
          { name: "Passos do Vento Pálido", cost: 1, desc: "Move metade e usa Esconder sem AdO." },
          { name: "Flecha Rápida", cost: 1, desc: "1 Arco Longo da Caçada Pálida." },
          { name: "Tiro no Ponto Fraco", cost: 2, desc: "Contra alvo marcado, 1 ataque com Vantagem que inflige 1 nível de Exaustão (2024) em falha de TR CON CD 18; contra o Cristal Selvagem, sobe Tremores em +2." }
        ]
      },
      extraction: {
        skill: "Natureza", altSkill: "Arcanismo", dc: 17, minutes: 10,
        drops: [
          { id: "odc_mat_medula_cacador_palido", name: "Medula de Caçador Pálido", qty: 3, weightKg: 0.25, valuePo: 200, desc: "Melhorias Grau 3–4 de furtividade/dano necrótico." },
          { id: "odc_mat_semente_cristal_selvagem", name: "Semente de Cristal Selvagem", qty: 1, weightKg: 0.5, valuePo: 500, desc: "Concedida por Kaelen no desfecho; catalisador do Ritual da Separação." }
        ],
        loot: [
          { id: "odc_magic_arco_longo_cacada_palida", name: "Arco Longo da Caçada Pálida", qty: 1, magicItemId: "odc_magic_arco_longo_cacada_palida", desc: "Relíquia evolutiva Grau 3–4." },
          { id: "odc_magic_manto_areia_sem_pegadas", name: "Manto de Areia Sem Pegadas", qty: 1, magicItemId: "odc_magic_manto_areia_sem_pegadas", desc: "Manto Grau 3 de Orin." }
        ]
      }
    }),
    c({
      id: "odc_sentinela_tinta_escarlate", name: "Sentinela de Tinta Escarlate", size: "Médio", type: "Construto", tag: "Fragmento de Reescrita", alignment: "Caótico e Mau",
      cr: "7", xp: 2900, ac: 16, acNote: "Crosta Escarlate", hp: 120, hpFormula: "16d8+48", speed: "12 m", initBonus: 6,
      attrs: { FOR: 16, DES: 18, CON: 16, INT: 6, SAB: 12, CAR: 8 }, saves: { DES: 7, CON: 6 },
      resistances: ["Necrótico", "Psíquico", "Físico não-mágico"], immunities: ["Veneno"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão"],
      senses: "Visão no Escuro 18 m", languages: "—", habitats: ["Urbano", "Masmorra", "Costa"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 12)",
      traits: [{ name: "Respingo Invertido", desc: "Ao cair a 0 PV, explode em 3 m: TR DES CD 15 ou 18 (4d8) necrótico e toda cura mágica recebida até o próximo turno é reduzida à metade." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Punho de Tinta Endurecida." },
        { name: "Punho de Tinta Endurecida", atkBonus: 7, reach: "3 m", dmg: "11 (2d6+4) cont. + 10 (3d6) necr.", dmgType: "contundente/necrótico", desc: "+7, 3 m, 11 (2d6+4) contundente + 10 (3d6) necrótico." },
        { name: "Pulso Contrário (Recarga 5–6)", desc: "Raio 4,5 m: TR CON CD 15 ou 22 (5d8) necrótico e 1 magia benéfica ≤ 3º círculo é encerrada." }
      ],
      extraction: { skill: "Arcanismo", dc: 15, minutes: 10, drops: [{ id: "odc_mat_essencia_reescrita_escarlate", name: "Essência de Reescrita Escarlate", qty: 1, weightKg: 0.25, valuePo: 250, desc: "Melhorias Grau 4 de absorção/inversão." }] }
    }),
    c({
      id: "odc_sombra_reescrita", name: "Sombra de Reescrita", size: "Médio", type: "Aberração", tag: "Reflexo de Nanquim Escarlate", alignment: "Caótico e Mau",
      cr: "8", xp: 3900, ac: 17, acNote: "Silhueta Instável", hp: 135, hpFormula: "18d8+54", speed: "12 m, Voo 12 m (pairar)", initBonus: 8,
      attrs: { FOR: 12, DES: 20, CON: 16, INT: 14, SAB: 14, CAR: 16 }, saves: { DES: 8, INT: 5, CAR: 6 },
      resistances: ["Necrótico", "Psíquico", "Energia", "Físico não-mágico"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Agarrado", "Impedido", "Caído"],
      senses: "Visão no Escuro 24 m", habitats: ["Urbano", "Masmorra", "Costa"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 12)",
      traits: [{ name: "Deslocamento Rasurado", desc: "Move-se através de criaturas e objetos sólidos como terreno difícil." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Lâmina de Rubrica." },
        { name: "Lâmina de Rubrica", atkBonus: 8, reach: "3 m", dmg: "14 (2d8+5)", dmgType: "necrótico/psíquico", desc: "+8, 3 m, 14 (2d8+5) necrótico/psíquico e alvo perde Reação até o próximo turno." },
        { name: "Inverter Sorte (Recarga 5–6)", desc: "Até 2 alvos em 18 m fazem TR CAR CD 16 ou sofrem Desvantagem em todas as jogadas de d20 até o fim do próximo turno." }
      ],
      reactions: [{ name: "Reflexo da Dor (Recarga 5–6)", desc: "Ao sofrer dano de ataque em 18 m, reduz pela metade e transfere metade como dano psíquico ao atacante (TR INT CD 16 metade)." }],
      extraction: { skill: "Arcanismo", dc: 16, minutes: 10, drops: [{ id: "odc_mat_essencia_reescrita_escarlate", name: "Essência de Reescrita Escarlate", qty: 2, weightKg: 0.25, valuePo: 250, desc: "Melhorias Grau 4 de absorção/inversão." }] }
    }),
    c({
      id: "odc_punho_serpente", name: "Punho da Serpente [Guarda-Costas de La Señora]", size: "Médio", type: "Humanoide", tag: "Lutador de Elite do Submundo", alignment: "Neutro",
      cr: "9", xp: 5000, ac: 18, acNote: "Defesa Sem Armadura", hp: 153, hpFormula: "18d8+72", speed: "12 m", initBonus: 9,
      attrs: { FOR: 16, DES: 20, CON: 18, INT: 12, SAB: 16, CAR: 12 }, saves: { FOR: 7, DES: 9, CON: 8 },
      skills: { Acrobacia: 9, Atletismo: 7, Intuição: 7, Percepção: 7 }, resistances: ["Veneno", "Contundente"],
      senses: "Percepção passiva 17", habitats: ["Urbano", "Costa"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 12)",
      traits: [{ name: "Luta de Mãos Vazias", desc: "Golpes desarmados são mágicos e causam dano de energia/contundente." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Golpes Desarmados da Serpente." },
        { name: "Golpe Desarmado da Serpente", atkBonus: 9, reach: "1,5 m", dmg: "12 (2d6+5) cont. + 7 (2d6) veneno", dmgType: "contundente/veneno", desc: "+9, 1,5 m, 12 (2d6+5) contundente + 7 (2d6) veneno; TR FOR CD 17 ou empurrado 3 m ou Caído." },
        { name: "Chave de Imobilização (Recarga 5–6)", atkBonus: 9, reach: "1,5 m", dmg: "18 (3d8+5)", dmgType: "contundente", desc: "+9, 1,5 m, 18 (3d8+5) contundente, Agarrado e Incapacitado (Atletismo/Acrobacia CD 17)." }
      ],
      bonusActions: [{ name: "Passo Fluido", desc: "Desengajar ou Disparada e realiza 1 golpe desarmado extra." }],
      reactions: [{ name: "Interceptação Marcial", desc: "Ao ver um aliado a 1,5 m sofrer ataque, reduz o dano em 1d10+9." }]
    }),
    c({
      id: "odc_helena_corvus_la_senora", name: "CHEFE (Ep. 12 — Caminho A): Helena Corvus, \"La Señora\"", size: "Médio", type: "Humanoide", tag: "Humana / 2ª Encarnação Mais Forte — Verbo Reescrever — Lutadora de Mãos Vazias", alignment: "Neutro",
      cr: "15", xp: 13000, ac: 20, acNote: "Defesa Sem Armadura — DES + SAB + Maestria Marcial", hp: 275, hpFormula: "29d8+145 (228 PV p/ 4–5 PJs)", speed: "15 m", initBonus: 10,
      attrs: { FOR: 18, DES: 20, CON: 20, INT: 16, SAB: 20, CAR: 18 }, saves: { FOR: 9, DES: 10, CON: 10, SAB: 10 },
      skills: { Acrobacia: 10, Atletismo: 9, Enganação: 9, Intimidação: 9, Intuição: 10, Percepção: 10 },
      resistances: ["Necrótico", "Psíquico", "Veneno", "Físico não-mágico"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado"],
      senses: "Visão Verdadeira 18 m", habitats: ["Urbano", "Costa"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 12)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Lutadora de Mãos Vazias", desc: "Não usa armas; golpes desarmados mágicos, ignoram resistência contundente e crítico 19–20." },
        { name: "Evasão", desc: "Sem dano em sucesso de TR DES para metade; metade em falha." },
        { name: "Vontade Indomável", desc: "Vantagem em TRs contra controle mental." },
        { name: "Resistência Lendária (3/Dia)", desc: "3/Dia (2/Dia p/ 4–5 PJs)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "4 Punho Escarlate (pode substituir 1 por Arremesso Quebra-Postura ou 2 por Onda de Impacto Escarlate)." },
        { name: "Punho Escarlate (Golpe Desarmado)", atkBonus: 11, reach: "1,5 m", dmg: "15 (2d8+6) cont./energ. + 7 (2d6) psíq./necr.", dmgType: "contundente/energia", desc: "+11, 1,5 m, 15 (2d8+6) contundente/energia + 7 (2d6) psíquico/necrótico; 1/turno TR CON CD 18 ou Atordoado até o início do próximo turno de Helena." },
        { name: "Arremesso Quebra-Postura", desc: "Alvo em 1,5 m: TR FOR ou DES CD 19 ou 22 (4d8+4) contundente, arremessado 6 m e Caído." },
        { name: "Onda de Impacto Escarlate (Recarga 5–6)", desc: "Raio 6 m: TR CON CD 19 ou 45 (10d8) energia/trovejante, empurrado 4,5 m e perde Concentração." }
      ],
      bonusActions: [
        { name: "Postura da Inversão — Verbo Reescrever", desc: "Alterna Estado Normal / Estado Reescrito: no Estado Reescrito, dano sofrido cura Helena até 40 PV/rodada (excedente normal) e curas aplicadas nela causam dano radiante/necrótico equivalente sem resistência; desfaz se Incapacitada ou Atordoada." },
        { name: "Rajada de Passos", desc: "Se não trocou de postura, usa Desengajar/Disparada e move 6 m sem AdO." }
      ],
      reactions: [
        { name: "Reescrever Destino (3/Dia)", desc: "Em criatura visível em 12 m, impõe rerrolagem com Desvantagem e -1d6 em d20 bem-sucedido, ou transforma falha de aliado em sucesso." },
        { name: "Contra-Golpe de Lutadora", desc: "Quando um ataque corpo a corpo contra ela erra, desfere 1 Punho Escarlate." }
      ],
      legendary: {
        count: 3, desc: "3/rodada (2 p/ 4–5 PJs).",
        actions: [
          { name: "Avanço Marcial", cost: 1, desc: "Move metade sem AdO." },
          { name: "Soco Relâmpago", cost: 1, desc: "1 Punho Escarlate." },
          { name: "Reescrever Ferida", cost: 2, desc: "Transfere 1 condição ativa para inimigo em 9 m (TR SAB CD 19 nega) ou dispara Arremesso Quebra-Postura adjacente." }
        ]
      },
      extraction: {
        skill: "Arcanismo", dc: 17, minutes: 10,
        drops: [{ id: "odc_mat_essencia_reescrita_escarlate", name: "Essência de Reescrita Escarlate", qty: 3, weightKg: 0.25, valuePo: 250, desc: "Melhorias Grau 4 de absorção/inversão." }],
        loot: [{ id: "odc_magic_faixas_punho_inversao_escarlate", name: "Faixas de Punho da Inversão Escarlate", qty: 1, magicItemId: "odc_magic_faixas_punho_inversao_escarlate", desc: "Relíquia evolutiva Grau 4." }]
      }
    }),
    c({
      id: "odc_eco_reescrito_zaratrusta", name: "CHEFE (Ep. 12 — Caminho B): Eco Reescrito de Zaratrusta", size: "Grande", type: "Aberração", tag: "Fragmento Nyrmniano Puro — Verbo Reescrever", alignment: "Caótico e Mau",
      cr: "15", xp: 13000, ac: 18, acNote: "Armadura de Tinta e Runas Escarlates", hp: 285, hpFormula: "30d10+120 (235 PV p/ 4–5 PJs)", speed: "12 m, Voo 12 m (pairar)", initBonus: 9,
      attrs: { FOR: 16, DES: 20, CON: 18, INT: 20, SAB: 18, CAR: 22 }, saves: { CON: 9, INT: 10, SAB: 9, CAR: 11 },
      resistances: ["Fogo", "Frio", "Relâmpago", "Físico não-mágico"], immunities: ["Necrótico", "Psíquico", "Veneno"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Caído"], senses: "Visão Verdadeira 36 m", languages: "Todas",
      habitats: ["Urbano", "Masmorra", "Costa"], chapter: "Cap. 3 — O Oásis Perdido (Ep. 12)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Campo de Inversão Instável", desc: "Na Iniciativa 20, alterna entre Polaridade Normal e Invertida: sob Invertida, os primeiros 40 PV de dano na rodada o curam, e curas contra ele causam dano radiante igual sem resistência (Dissipar Magia CD 18 ou crítico psíquico suspende 1 rodada)." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "3/Dia (2/Dia p/ 4–5 PJs)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Chicote Escarlate ou Seta de Edição; pode substituir 2 por Parágrafo Invertido." },
        { name: "Chicote Escarlate", atkBonus: 11, reach: "4,5 m", dmg: "18 (3d8+5) energia + 10 (3d6) necr.", dmgType: "energia/necrótico", desc: "+11, 4,5 m, 18 (3d8+5) energia + 10 (3d6) necrótico; TR FOR CD 19 ou puxado 3 m e próxima cura pela metade." },
        { name: "Seta de Edição", atkBonus: 11, reach: "36 m", dmg: "24 (4d8+6)", dmgType: "psíquico/necrótico", desc: "+11, 36 m, 24 (4d8+6) psíquico/necrótico, ignora cobertura." },
        { name: "Parágrafo Invertido (Recarga 5–6)", desc: "Esfera 6 m em 24 m: TR SAB CD 19 ou 45 (10d8) psíquico/necrótico e curas no alvo causam metade em dano necrótico até o fim do próximo turno." }
      ],
      bonusActions: [{ name: "Reescrever Resistência (Recarga 4–6)", desc: "1 criatura em 18 m perde 1 resistência a dano até o fim do próximo turno do Eco e sofre +2d6 necrótico do próximo golpe." }],
      reactions: [{ name: "Edição Cruel (3/Dia)", desc: "Força 1 criatura em 18 m a rerrolar um sucesso em ataque ou TR com Desvantagem e -1d6." }],
      legendary: {
        count: 3, desc: "3/rodada (2 p/ 4–5 PJs).",
        actions: [
          { name: "Deslize Escarlate", cost: 1, desc: "Teleporta 9 m sem AdO." },
          { name: "Golpe de Edição", cost: 1, desc: "1 Seta de Edição." },
          { name: "Convocar Reflexo", cost: 2, desc: "Invoca 1 Sentinela de Tinta Escarlate com 60 PV a até 9 m (máx. 2 ativos)." }
        ]
      },
      extraction: {
        skill: "Arcanismo", dc: 17, minutes: 10,
        drops: [
          { id: "odc_mat_essencia_reescrita_escarlate", name: "Essência de Reescrita Escarlate", qty: 3, weightKg: 0.25, valuePo: 250, desc: "Melhorias Grau 4 de absorção/inversão." },
          { id: "odc_orb_essencia_magica", name: "Orbe de Essência Mágica", qty: 1, isOrb: true, orbTier: "padrao", orbCategory: "arcano", desc: "Catalisador central do Livro da Alma." }
        ]
      }
    })
  ]);
})(window);
