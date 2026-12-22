/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 58: MAGIAS DE 6º CÍRCULO (PHB 2024)
   Arquivo: data/magias/circulo-6.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo: 30 Magias de 6º Círculo oficiais 5.5e (incluindo Banquete dos
             Heróis, Caldeirão Borbulhante de Tasha, Corrente de Relâmpagos,
             Cura Completa, Desintegrar, Encontrar o Caminho, Globo de
             Invulnerabilidade, Invocar Corruptor, Raio Solar e Visão da Verdade).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerSpellPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue motor-magias.js antes de circulo-6.js.");
    return;
  }

  global.LIVRO_ALMA_MAGIAS.registerSpellPack("6º Círculo (5.5e)", [
    {
      n: "Aliado Planar", en: "Planar Ally", l: 6, s: "Conjuração", t: "10 Minutos", r: "18 m", d: "Instantânea", c: "V, S",
      cls: ["clerigo"],
      desc: "Suplica a uma entidade extraplanar que envie um Celestial, Elemental ou Corruptor ao seu auxílio (o serviço exige negociação de pagamento em moedas, tarefas ou sacrifícios)."
    },
    {
      n: "Banquete dos Heróis", en: "Heroes' Feast", l: 6, s: "Conjuração", t: "10 Minutos", r: "9 m", d: "Instantânea", c: "V, S, M",
      mat: "Cálice cravejado de gemas de 1.000 po (consumido)", cls: ["bardo", "clerigo", "druida"],
      desc: "Cria banquete magnífico para até 12 criaturas (leva 1 hora para comer): por 24 horas ganham Resistência a Veneno, imunidade a Envenenado e Amedrontado, +2d10 nos PV Máximos (e atuais) e Vantagem em TR de SAB."
    },
    {
      n: "Barreira de Lâminas", en: "Blade Barrier", l: 6, s: "Evocação", t: "1 Ação", r: "27 m", d: "Conc., até 10 min", c: "V, S",
      conc: true, save: "DES", dmg: "6d10", dmgType: "Energia", cls: ["clerigo"],
      desc: "Parede giratória de lâminas mágicas (30 m × 6 m OU anel de 18 m de diâmetro; Três-Quartos de Cobertura e Terreno Difícil): TR de DES ou 6d10 Energia (metade em sucesso) ao surgir, entrar ou encerrar o turno lá."
    },
    {
      n: "Caldeirão Borbulhante de Tasha", en: "Tasha's Bubbling Cauldron", l: 6, s: "Conjuração", t: "1 Ação", r: "1,5 m", d: "10 min", c: "V, S, M",
      mat: "Colher dourada de 500+ po", cls: ["bruxo", "mago"],
      desc: "Nova magia 5.5e! Invoca um caldeirão de ferro (imóvel) cheio de uma poção Comum ou Incomum escolhida (ex.: Cura Maior, Voo, Invisibilidade, Resistência): produz até seu modificador de conjuração (mín. 1) frascos reais que duram até você reconjurar!"
    },
    {
      n: "Carne para Pedra", en: "Flesh to Stone", l: 6, s: "Transmutação", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Pitada de cal, água e terra", conc: true, save: "CON", cls: ["bruxo", "druida", "feiticeiro", "mago"],
      desc: "1 criatura visível faz TR de CON ou fica Impedida enquanto endurece em rocha (3 falhas = Petrificada permanentemente; 3 sucessos encerram o efeito)."
    },
    {
      n: "Círculo da Morte", en: "Circle of Death", l: 6, s: "Necromancia", t: "1 Ação", r: "45 m", d: "Instantânea", c: "V, S, M",
      mat: "Pó de pérola negra de 500+ po", save: "CON", dmg: "8d8", dmgType: "Necrótico", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Reformulado 5.5e (8d8)! Esfera massiva de 18 m de raio de energia negativa: criaturas na área fazem TR de CON, sofrendo 8d8 Necrótico em falha ou metade em sucesso.",
      up: "+2d8 Necrótico por círculo acima do 6º."
    },
    {
      n: "Contingência", en: "Contingency", l: 6, s: "Abjuração", t: "10 Minutos", r: "Pessoal", d: "10 dias", c: "V, S, M",
      mat: "Estátua sua em marfim com gemas de 1.500+ po", cls: ["mago"],
      desc: "Armazena em si mesmo 1 magia de até 5º círculo (de 1 Ação e capaz de alvejar você) associada a um gatilho específico: quando a condição ocorrer, a magia dispara automaticamente sem gastar ação!"
    },
    {
      n: "Corrente de Relâmpagos", en: "Chain Lightning", l: 6, s: "Evocação", t: "1 Ação", r: "45 m", d: "Instantânea", c: "V, S, M",
      mat: "Três pinos de prata", save: "DES", dmg: "10d8", dmgType: "Elétrico", cls: ["feiticeiro", "mago"],
      desc: "Raio maciço atinge 1 alvo principal a 45 m e salta para até 3 alvos secundários a até 9 m dele: cada alvo faz TR de DES, sofrendo 10d8 Elétrico em falha ou metade em sucesso.",
      up: "+1 alvo secundário adicional por círculo acima do 6º."
    },
    {
      n: "Criar Mortos-Vivos", en: "Create Undead", l: 6, s: "Necromancia", t: "1 Minuto", r: "3 m", d: "Instantânea", c: "V, S, M",
      mat: "Pote de argila com terra de túmulo e ônix negro (150 po por corpo)", cls: ["bruxo", "clerigo", "mago"],
      desc: "Só à noite: transforma até 3 cadáveres humanoides em Carniçais sob seu comando por 24 horas (Ação Bônus comanda mentalmente).",
      up: "7º: 4 Carniçais; 8º: 5 Carniçais ou 2 Lívidos/Inumanos; 9º: 6 Carniçais, 3 Lívidos/Inumanos ou 2 Múmias."
    },
    {
      n: "Cura Completa", en: "Heal", l: 6, s: "Abjuração", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      heal: "70", cls: ["clerigo", "druida"],
      desc: "Onda de energia positiva restaura instantaneamente 70 Pontos de Vida em 1 criatura visível a 18 m e encerra as condições Cego, Surdo e Envenenado.",
      up: "+10 PV adicionais por círculo acima do 6º."
    },
    {
      n: "Dança Irresistível de Otto", en: "Otto's Irresistible Dance", l: 6, s: "Encantamento", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V",
      conc: true, save: "SAB", cls: ["bardo", "mago"],
      desc: "1 criatura faz TR de SAB (mesmo passando, dança até fim do próximo turno!). Em falha, fica Enfeitiçada, deslocamento 0, Desvantagem em ataques e TR DES, e ataques contra ela têm Vantagem."
    },
    {
      n: "Desintegrar", en: "Disintegrate", l: 6, s: "Transmutação", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S, M",
      mat: "Ímã e pitada de poeira", save: "DES", dmg: "10d6+40", dmgType: "Energia", cls: ["feiticeiro", "mago"],
      desc: "Feixe verde fino: TR de DES ou sofre 10d6 + 40 de dano de Energia (0 em sucesso). Se reduzir o alvo a 0 PV, transforma corpo e equipamentos mundanos em pó cinzento! Destrói automaticamente Muralha de Energia.",
      up: "+3d6 Energia por círculo acima do 6º."
    },
    {
      n: "Doença Plena", en: "Harm", l: 6, s: "Necromancia", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      save: "CON", dmg: "14d6", dmgType: "Necrótico", cls: ["clerigo"],
      desc: "Desencadeia enfermidade virulenta em 1 criatura visível: TR de CON (14d6 Necrótico em falha e reduz PV Máximos no mesmo valor por 1 hora; metade em sucesso). Não pode reduzir PV abaixo de 1."
    },
    {
      n: "Encontrar o Caminho", en: "Find the Path", l: 6, s: "Adivinhação", t: "1 Minuto", r: "Pessoal", d: "Conc., até 1 dia", c: "V, S, M",
      mat: "Objetos de adivinhação de 100+ po e um objeto do local destino", conc: true, cls: ["bardo", "clerigo", "druida"],
      desc: "Revela a rota física mais curta e direta até um local fixo familiar no mesmo plano, indicando distância e escolhendo sempre a direção certa em encruzilhadas."
    },
    {
      n: "Esfera Congelante de Otiluke", en: "Otiluke's Freezing Sphere", l: 6, s: "Evocação", t: "1 Ação", r: "90 m", d: "Instantânea", c: "V, S, M",
      mat: "Esfera miniatura de cristal", save: "CON", dmg: "10d6", dmgType: "Frio", cls: ["feiticeiro", "mago"],
      desc: "Explode em esfera de 18 m de raio: TR de CON (10d6 Frio em falha, metade em sucesso; congela água prendendo nadadores). Pode guardar a esfera por 1 min para arremessar depois.",
      up: "+1d6 Frio por círculo acima do 6º."
    },
    {
      n: "Globo de Invulnerabilidade", en: "Globe of Invulnerability", l: 6, s: "Abjuração", t: "1 Ação", r: "Pessoal (3 m)", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Uma conta de vidro ou cristal", conc: true, cls: ["feiticeiro", "mago"],
      desc: "Barreira imóvel de 3 m de raio ao seu redor: QUALQUER magia de 5º círculo ou inferior lançada de fora não tem efeito algum dentro do globo (mesmo em upcast!).",
      up: "Bloqueia magias de +1 círculo superior por círculo acima do 6º."
    },
    {
      n: "Invocar Corruptor", en: "Summon Fiend", l: 6, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Frasco de sangue em rubi de 600+ po", conc: true, cls: ["bruxo", "mago"],
      desc: "Invoca Espírito Corruptor Grande (Demônio explosivo, Diabo voador com raios de fogo ou Yugoloth teleportador) com Resistência mágica e Multiataque (⌊círculo/2⌋).",
      up: "Escala PV, CA, dano e Multiataque com o círculo gasto."
    },
    {
      n: "Mover Terra", en: "Move Earth", l: 6, s: "Transmutação", t: "1 Ação", r: "36 m", d: "Conc., até 2 horas", c: "V, S, M",
      mat: "Pequena pá de ferro e saco com argila, marga e areia", conc: true, cls: ["druida", "feiticeiro", "mago"],
      desc: "Esculpe terreno natural de terra, areia ou argila em quadrado de até 12 m (a cada 10 min): ergue colinas, cava trincheiras, aplana terrenos ou derruba estruturas leves."
    },
    {
      n: "Muralha de Espinhos", en: "Wall of Thorns", l: 6, s: "Conjuração", t: "1 Ação", r: "36 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Um punhado de espinhos", conc: true, save: "DES", dmg: "7d8", dmgType: "Perfurante", cls: ["druida"],
      desc: "Parede densa de espinhos (18 m × 3 m × 1,5 m OU círculo de 6 m): TR DES ou 7d8 Perfurante (metade em sucesso); atravessar custa 4× o movimento e causa 7d8 Cortante (TR DES metade).",
      up: "+1d8 em ambos os danos por círculo acima do 6º."
    },
    {
      n: "Muralha de Gelo", en: "Wall of Ice", l: 6, s: "Evocação", t: "1 Ação", r: "36 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Um pequeno pedaço de quartzo", conc: true, save: "DES", dmg: "10d6", dmgType: "Frio", cls: ["mago"],
      desc: "Cria domo de 3 m ou 10 painéis de gelo sólido (CA 12, 30 PV cada, vulnerável a Fogo): TR de DES (10d6 Frio ou metade) ao surgir. Quebrar um painel deixa névoa congelante (TR CON ou 5d6 Frio).",
      up: "+2d6 no surgimento e +1d6 na névoa por círculo acima do 6º."
    },
    {
      n: "Olhar Penetrante", en: "Eyebite", l: 6, s: "Necromancia", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "SAB", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Ao conjurar e com Ação a cada turno, encara 1 criatura a 18 m (TR SAB): Adormecido (Inconsciente), Em Pânico (Amedrontado fugindo) ou Adoecido (Envenenado)."
    },
    {
      n: "Palavra de Recordação", en: "Word of Recall", l: 6, s: "Conjuração", t: "1 Ação", r: "1,5 m", d: "Instantânea", c: "V",
      cls: ["clerigo"],
      desc: "Teletransporta você e até 5 criaturas voluntárias a 1,5 m instantaneamente para um santuário previamente designado de sua divindade no mesmo plano."
    },
    {
      n: "Passos no Vento", en: "Wind Walk", l: 6, s: "Transmutação", t: "1 Minuto", r: "9 m", d: "8 horas", c: "V, S, M",
      mat: "Uma vela", cls: ["druida"],
      desc: "Você e até 10 criaturas voluntárias tornam-se nuvens gasosas com Deslocamento de Voo de 90 METROS (e Resistência a dano não mágico) para viagens continentais rápidas (leva 1 min para voltar à forma física)."
    },
    {
      n: "Portal Arcano", en: "Arcane Gate", l: 6, s: "Conjuração", t: "1 Ação", r: "150 m", d: "Conc., até 10 min", c: "V, S",
      conc: true, cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Abre dois portais circulares interligados de 3 m de diâmetro a até 150 m de distância entre si; qualquer criatura ou projétil que entra por um sai instantaneamente pelo outro."
    },
    {
      n: "Proibição", en: "Forbiddance", l: 6, s: "Abjuração", t: "10 Minutos", r: "Toque", d: "1 dia", c: "V, S, M",
      mat: "Água benta, incenso raro e pó de rubi (1.000 po; consumido se tornar permanente)", rit: true, dmg: "5d10", dmgType: "Radiante", cls: ["clerigo"],
      desc: "Protege até 3.700 m² contra teleporte e viagem planar e causa 5d10 Radiante/Necrótico por turno a tipos escolhidos (Celestiais, Elementais, Feéricos, Corruptores ou Mortos-Vivos). 30 dias seguidos torna permanente."
    },
    {
      n: "Raio Solar", en: "Sunbeam", l: 6, s: "Evocação", t: "1 Ação", r: "Pessoal (18 m)", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Uma lupa", conc: true, save: "CON", dmg: "6d8", dmgType: "Radiante", cls: ["clerigo", "druida", "feiticeiro", "mago"],
      desc: "Linha de 18 m × 1,5 m de luz solar intensa (repetível com Ação a cada turno!): TR de CON ou sofre 6d8 Radiante e fica Cego (metade em sucesso; Mortos-Vivos e Limos têm Desvantagem). Emite Luz Solar em 9 m."
    },
    {
      n: "Recipiente Arcano", en: "Magic Jar", l: 6, s: "Necromancia", t: "1 Minuto", r: "Pessoal", d: "Até ser dissipada", c: "V, S, M",
      mat: "Gema, cristal ou relicário de 500+ po", save: "CAR", cls: ["mago"],
      desc: "Transfere sua alma para um recipiente mágico permitindo tentar possuir qualquer Humanoide a até 30 m (TR de CAR), assumindo o corpo e características físicas dele."
    },
    {
      n: "Sugestão em Massa", en: "Mass Suggestion", l: 6, s: "Encantamento", t: "1 Ação", r: "18 m", d: "24 horas", c: "V, M",
      mat: "Gota de mel", save: "SAB", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Sem Concentração! Até 12 criaturas a 18 m fazem TR de SAB ou ficam Enfeitiçadas cumprindo uma sugestão realizável de até 25 palavras por até 24 horas.",
      up: "7º: 10 dias; 8º: 30 dias; 9º: 366 dias."
    },
    {
      n: "Transporte via Plantas", en: "Transport via Plants", l: 6, s: "Conjuração", t: "1 Ação", r: "3 m", d: "1 rodada", c: "V, S",
      cls: ["druida"],
      desc: "Cria portal mágico ligando uma planta Grande ou maior a 3 m a qualquer outra planta Grande que você já tenha visto ou tocado no mesmo plano (todo o grupo pode atravessar no mesmo turno)."
    },
    {
      n: "Visão da Verdade", en: "True Seeing", l: 6, s: "Adivinhação", t: "1 Ação", r: "Toque", d: "1 hora", c: "V, S, M",
      mat: "Pó de cogumelo, açafrão e gordura de 25 po (consumido)", cls: ["bardo", "bruxo", "clerigo", "feiticeiro", "mago"],
      desc: "Sem Concentração! A criatura tocada recebe Visão Verdadeira de 36 metros por 1 hora (enxerga na escuridão mágica, vê invisíveis, atravessa ilusões, vê forma real de metamorfos e enxerga o Plano Etéreo)."
    }
  ]);
})(window);
