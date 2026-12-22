/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 59: MAGIAS DE 7º CÍRCULO (PHB 2024)
   Arquivo: data/magias/circulo-7.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo: 22 Magias de 7º Círculo oficiais 5.5e (incluindo Conjurar
             Celestial 5.5e, Dedo da Morte, Jaula de Energia 5.5e, Mansão
             Magnífica, Palavra de Poder Fortificar, Rajada Prismática,
             Regeneração, Ressurreição, Simulacro, Teletransporte e Viagem Planar).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerSpellPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue motor-magias.js antes de circulo-7.js.");
    return;
  }

  global.LIVRO_ALMA_MAGIAS.registerSpellPack("7º Círculo (5.5e)", [
    {
      n: "Bola de Fogo Controlável", en: "Delayed Blast Fireball", l: 7, s: "Evocação", t: "1 Ação", r: "45 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Bolinha de guano de morcego e enxofre", conc: true, save: "DES", dmg: "12d6", dmgType: "Fogo", cls: ["feiticeiro", "mago"],
      desc: "Cria uma conta incandescente que acumula +1d6 de dano a cada turno mantida (base 12d6 até 22d6!). Ao encerrar ou tocar, explode em 6 m de raio (TR DES metade).",
      up: "+1d6 de dano base por círculo acima do 7º."
    },
    {
      n: "Conjurar Celestial", en: "Conjure Celestial", l: 7, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 10 min", c: "V, S",
      conc: true, save: "DES", dmg: "6d12", dmgType: "Radiante", heal: "4d12", cls: ["clerigo"],
      desc: "Reformulado 5.5e! Pilar celeste (3 m de raio × 12 m; move até 9 m/turno): cura 4d12 + mod em aliados que entrem/terminem o turno lá OU força TR de DES (6d12 Radiante ou metade) em inimigos!",
      up: "+1d12 de cura e +1d12 Radiante por círculo acima do 7º."
    },
    {
      n: "Coroa de Estrelas", en: "Crown of Stars", l: 7, s: "Evocação", t: "1 Ação", r: "Pessoal", d: "1 hora", c: "V, S",
      atk: "distancia", dmg: "4d12", dmgType: "Radiante", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Sem Concentração! Sete motes estelares orbitam sua cabeça (Luz Plena 9 m): como Ação Bônus, dispara 1 mote até 36 m (ataque mágico à distância: 4d12 Radiante).",
      up: "+2 motes estelares adicionais por círculo acima do 7º."
    },
    {
      n: "Dedo da Morte", en: "Finger of Death", l: 7, s: "Necromancia", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      save: "CON", dmg: "7d8+30", dmgType: "Necrótico", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Energia negativa percorre 1 criatura visível: TR de CON (7d8 + 30 Necrótico em falha, metade em sucesso). Um Humanoide morto por esta magia ergue-se no próximo turno como Zumbi permanentemente sob seu comando!"
    },
    {
      n: "Espada de Mordenkainen", en: "Mordenkainen's Sword", l: 7, s: "Evocação", t: "1 Ação", r: "27 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Miniatura de espada de platina de 250+ po", conc: true, atk: "corpo", dmg: "4d12", dmgType: "Energia", cls: ["bardo", "mago"],
      desc: "Reformulado 5.5e! Invoca espada espectral flutuante que ataca no turno da conjuração (4d12 + seu mod de conjuração em Energia) e pode mover até 9 m e atacar novamente como Ação Bônus."
    },
    {
      n: "Forma Etérea", en: "Etherealness", l: 7, s: "Conjuração", t: "1 Ação", r: "Pessoal", d: "8 horas", c: "V, S",
      cls: ["bardo", "bruxo", "clerigo", "feiticeiro", "mago"],
      desc: "Sem Concentração! Você atravessa para a Fronteira Etérea por 8 horas: move-se livremente em qualquer direção através de paredes sólidas, invisível e intangível para criaturas no Plano Material.",
      up: "+3 criaturas voluntárias (incl. você) por círculo acima do 7º."
    },
    {
      n: "Inverter a Gravidade", en: "Reverse Gravity", l: 7, s: "Transmutação", t: "1 Ação", r: "30 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Ímã e limalha de ferro", conc: true, save: "DES", cls: ["druida", "feiticeiro", "mago"],
      desc: "Inverte a gravidade em cilindro de 15 m de raio × 30 m de altura: criaturas e objetos não presos caem para cima (TR DES p/ agarrar algo fixo), batem no teto ou flutuam no topo e despencam quando a magia termina."
    },
    {
      n: "Isolamento", en: "Sequester", l: 7, s: "Transmutação", t: "1 Ação", r: "Toque", d: "Até ser dissipada", c: "V, S, M",
      mat: "Pó de diamante, esmeralda, rubi e safira de 5.000 po (consumido)", cls: ["mago"],
      desc: "Torna 1 criatura voluntária ou objeto Invisível, imune a Adivinhação e em animação suspensa (sem envelhecer) até a condição de despertar definida ocorrer."
    },
    {
      n: "Jaula de Energia", en: "Forcecage", l: 7, s: "Evocação", t: "1 Ação", r: "30 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Pó de rubi de 1.500 po (consumido)", conc: true, save: "CAR", cls: ["bardo", "bruxo", "mago"],
      desc: "Reformulado 5.5e (Concentração + consome componente)! Cria cela com barras (cubo 6 m) ou caixa fechada sólida (cubo 3 m) de energia indestrutível; teleporte para fora exige sucesso em TR de CAR."
    },
    {
      n: "Mansão Magnífica de Mordenkainen", en: "Mordenkainen's Magnificent Mansion", l: 7, s: "Conjuração", t: "1 Minuto", r: "90 m", d: "24 horas", c: "V, S, M",
      mat: "Portal de marfim, mármore polido e colher de prata (15 po total)", cls: ["bardo", "mago"],
      desc: "Abre portal invisível para mansão extradimensional segura com 50 cubos de 3 m, 100 servos invisíveis e banquete para até 100 pessoas (ideal para Descanso Longo inviolável)."
    },
    {
      n: "Miragem Arcana", en: "Mirage Arcane", l: 7, s: "Ilusão", t: "10 Minutos", r: "Visão", d: "10 dias", c: "V, S",
      cls: ["bardo", "druida", "mago"],
      desc: "Altera a aparência, sons, cheiros e até a textura tátil de um terreno em quadrado de 1,5 km por 10 dias (cria pontes, lagos ou florestas que se sentem reais; Visão Verdadeira vê o terreno original)."
    },
    {
      n: "Palavra de Poder Fortificar", en: "Power Word Fortify", l: 7, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V",
      cls: ["bardo", "clerigo"],
      desc: "Nova magia 5.5e! Fortalece até 6 criaturas visíveis a 18 m distribuindo um total de 120 Pontos de Vida Temporários entre elas como você escolher (sem Concentração!)."
    },
    {
      n: "Palavra Divina", en: "Divine Word", l: 7, s: "Evocação", t: "1 Ação Bônus", r: "9 m", d: "Instantânea", c: "V",
      save: "CAR", cls: ["clerigo"],
      desc: "Palavra sagrada em Ação Bônus (TR de CAR): efeitos conforme PV atuais do inimigo — ≤50 Surdo 1 min; ≤40 Surdo+Cego 10 min; ≤30 Surdo+Cego+Atordoado 1h; ≤20 MORRE INSTANTANEAMENTE! Extraplanares são banidos por 24h."
    },
    {
      n: "Projetar Imagem", en: "Project Image", l: 7, s: "Ilusão", t: "1 Ação", r: "800 km", d: "Conc., até 1 dia", c: "V, S, M",
      mat: "Pequena réplica sua de 5+ po", conc: true, cls: ["bardo", "mago"],
      desc: "Cria cópia ilusória intangível sua em qualquer lugar já visto a até 800 km, permitindo ver, ouvir e falar através dela com total segurança."
    },
    {
      n: "Rajada Prismática", en: "Prismatic Spray", l: 7, s: "Evocação", t: "1 Ação", r: "Pessoal (18 m)", d: "Instantânea", c: "V, S",
      save: "DES", dmg: "10d6", dmgType: "Energia", cls: ["bardo", "feiticeiro", "mago"],
      desc: "Cone de 18 m de 8 raios multicoloridos: cada inimigo rola 1d8 — 1 Fogo, 2 Ácido, 3 Elétrico, 4 Veneno, 5 Frio (10d6 TR DES metade), 6 Impedido→Petrificado, 7 Cego→Banido, 8 atingido por DOIS raios!"
    },
    {
      n: "Regeneração", en: "Regenerate", l: 7, s: "Transmutação", t: "1 Minuto", r: "Toque", d: "1 hora", c: "V, S, M",
      mat: "Roda de oração", heal: "4d8+15", cls: ["bardo", "clerigo", "druida"],
      desc: "Sem Concentração! Alvo tocado recupera imediatamente 4d8 + 15 PV e regenera +1 PV no início de TODOS os seus turnos por 1 hora (600 PV totais!); membros decepados crescem novamente em 2 minutos!"
    },
    {
      n: "Ressurreição", en: "Resurrection", l: 7, s: "Necromancia", t: "1 Hora", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Diamante de 1.000 po (consumido)", cls: ["bardo", "clerigo"],
      desc: "Retorna à vida 1 criatura morta há até 100 anos (exceto velhice) com TODOS os PV máximos, restaurando membros perdidos e curando venenos/doenças (penalidade temporária −4 em d20)."
    },
    {
      n: "Símbolo", en: "Symbol", l: 7, s: "Abjuração", t: "1 Minuto", r: "Toque", d: "Até ser dissipada ou ativado", c: "V, S, M",
      mat: "Mercúrio, fósforo e pó de diamante/opala de 1.000 po (consumidos)", save: "CON", dmg: "10d10", dmgType: "Necrótico", cls: ["bardo", "clerigo", "druida", "mago"],
      desc: "Inscreve glifo poderoso em superfície ou objeto (esfera 18 m ao disparar): Morte (10d10 Necrótico), Discórdia, Medo, Desesperança, Insanidade, Dor, Sono ou Atordoamento."
    },
    {
      n: "Simulacro", en: "Simulacrum", l: 7, s: "Ilusão", t: "12 Horas", r: "Toque", d: "Até ser dissipada", c: "V, S, M",
      mat: "Neve/gelo em tamanho real, mecha do alvo e pó de rubi de 1.500 po (consumido)", cls: ["mago"],
      desc: "Cria duplicata ilusória viva de uma Besta ou Humanoide com metade dos PV Máximos do original, obediente aos seus comandos (na 5.5e: não pode conjurar Simulacro nem recuperar slots gastos)."
    },
    {
      n: "Teletransporte", en: "Teleport", l: 7, s: "Conjuração", t: "1 Ação", r: "3 m", d: "Instantânea", c: "V",
      cls: ["bardo", "feiticeiro", "mago"],
      desc: "Teletransporta você e até 8 criaturas voluntárias (ou 1 objeto de cubo 3 m) para qualquer destino no mesmo plano. Precisão garantida com Círculo Permanente ou Objeto Associado (caso contrário, rola d100)."
    },
    {
      n: "Tempestade de Fogo", en: "Fire Storm", l: 7, s: "Evocação", t: "1 Ação", r: "45 m", d: "Instantânea", c: "V, S",
      save: "DES", dmg: "7d10", dmgType: "Fogo", cls: ["clerigo", "druida", "feiticeiro"],
      desc: "Tempestade escaldante composta por até dez cubos conectados de 3 m de lado: criaturas na área fazem TR de DES, sofrendo 7d10 Fogo em falha ou metade em sucesso (pode poupar vegetação)."
    },
    {
      n: "Viagem Planar", en: "Plane Shift", l: 7, s: "Conjuração", t: "1 Ação", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Diapasão metálico afinado ao plano destino (250+ po)", atk: "corpo", save: "CAR", cls: ["bruxo", "clerigo", "druida", "feiticeiro", "mago"],
      desc: "Transporta você e até 8 criaturas voluntárias de mãos dadas para outro Plano de Existência OU, em ataque mágico CaC + falha no TR de CAR, bane 1 criatura hostil para outro plano!"
    }
  ]);
})(window);
