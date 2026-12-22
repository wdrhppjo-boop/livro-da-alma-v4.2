/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 56: MAGIAS DE 4º CÍRCULO (PHB 2024)
   Arquivo: data/magias/circulo-4.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo: 38 Magias de 4º Círculo oficiais 5.5e (incluindo Banimento,
             Escudo de Fogo, Fonte do Luar, Invisibilidade Maior, Metamorfose,
             Muralha de Fogo, Porta Dimensional, Proteção contra a Morte e
             invocações do 4º círculo).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerSpellPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue motor-magias.js antes de circulo-4.js.");
    return;
  }

  global.LIVRO_ALMA_MAGIAS.registerSpellPack("4º Círculo (5.5e)", [
    {
      n: "Assassino Fantasmagórico", en: "Phantasmal Killer", l: 4, s: "Ilusão", t: "1 Ação", r: "36 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "SAB", dmg: "4d10", dmgType: "Psíquico", cls: ["bardo", "mago"],
      desc: "Manifesta o pior pesadelo na mente de 1 criatura visível: TR de SAB (4d10 Psíquico + Amedrontado em falha; metade em sucesso). Em falha, sofre 4d10 Psíquico no fim de cada turno até passar no TR.",
      up: "+1d10 Psíquico por círculo acima do 4º."
    },
    {
      n: "Aura de Pureza", en: "Aura of Purity", l: 4, s: "Abjuração", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 10 min", c: "V",
      conc: true, cls: ["clerigo", "paladino"],
      desc: "Emanação de 9 m: você e aliados na aura ganham Resistência a Veneno e Vantagem em TR contra Cego, Enfeitiçado, Surdo, Amedrontado, Paralisado, Envenenado e Atordoado."
    },
    {
      n: "Aura de Vida", en: "Aura of Life", l: 4, s: "Abjuração", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 10 min", c: "V",
      conc: true, cls: ["clerigo", "paladino"],
      desc: "Emanação de 9 m: aliados ganham Resistência a dano Necrótico, PV Máximos não podem ser reduzidos e qualquer aliado que iniciar o turno na aura com 0 PV recupera automaticamente 1 PV!"
    },
    {
      n: "Banimento", en: "Banishment", l: 4, s: "Abjuração", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Um pentagrama", conc: true, save: "CAR", cls: ["clerigo", "feiticeiro", "mago", "paladino", "bruxo"],
      desc: "1 criatura visível faz TR de CAR ou é banida para um semiplano inofensivo (Incapacitada) pela duração. Se mantida pelo minuto inteiro, Aberrações, Celestiais, Elementais, Feéricos e Corruptores retornam ao seu plano natal.",
      up: "+1 criatura adicional por círculo acima do 4º."
    },
    {
      n: "Cão Fiel", en: "Mordenkainen's Faithful Hound", l: 4, s: "Conjuração", t: "1 Ação", r: "9 m", d: "8 horas", c: "V, S, M",
      mat: "Apito de prata, pedaço de osso e fio", save: "DES", dmg: "4d8", dmgType: "Energia", cls: ["mago", "artifice"],
      desc: "Sem Concentração! Invoca cão de guarda invisível (Visão Verdadeira 9 m) que late quando intrusos se aproximam a 9 m e morde inimigos a 1,5 m (TR DES ou 4d8 Energia por turno)."
    },
    {
      n: "Compulsão", en: "Compulsion", l: 4, s: "Encantamento", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "SAB", cls: ["bardo"],
      desc: "Criaturas escolhidas a 9 m fazem TR de SAB ou ficam compelidas a se mover na direção que você indicar como Ação Bônus em cada turno (evitando perigos óbvios)."
    },
    {
      n: "Confusão", en: "Confusion", l: 4, s: "Encantamento", t: "1 Ação", r: "27 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Três cascas de noz", conc: true, save: "SAB", cls: ["bardo", "druida", "feiticeiro", "mago"],
      desc: "Esfera de 3 m de raio: criaturas fazem TR de SAB ou ficam confusas (sem Reações; rolam 1d10 no início do turno: 1 anda aleatório, 2–6 nada faz, 7–8 ataca adjacente, 9–10 age normal; repete TR no fim do turno).",
      up: "+1,5 m de raio por círculo acima do 4º."
    },
    {
      n: "Conjurar Elementais Menores", en: "Conjure Minor Elementals", l: 4, s: "Conjuração", t: "1 Ação", r: "Pessoal (4,5 m)", d: "Conc., até 10 min", c: "V, S",
      conc: true, dmg: "2d8", dmgType: "Energia", cls: ["druida", "mago"],
      desc: "Reformulado 5.5e! Emanação de 4,5 m (Terreno Difícil p/ inimigos): todos os seus ataques que acertarem inimigos dentro da aura causam +2d8 extras de Ácido, Elétrico, Fogo ou Frio!",
      up: "+2d8 de dano extra por círculo acima do 4º!"
    },
    {
      n: "Conjurar Seres da Floresta", en: "Conjure Woodland Beings", l: 4, s: "Conjuração", t: "1 Ação", r: "Pessoal (3 m)", d: "Conc., até 10 min", c: "V, S",
      conc: true, save: "SAB", dmg: "5d8", dmgType: "Energia", cls: ["druida", "patrulheiro"],
      desc: "Reformulado 5.5e! Emanação de 3 m de espíritos silvestres: você pode usar Desengajar como Ação Bônus e, 1×/turno quando um inimigo entra ou termina o turno na aura, faz TR de SAB sofrendo 5d8 Energia (metade em sucesso).",
      up: "+1d8 Energia por círculo acima do 4º."
    },
    {
      n: "Controlar a Água", en: "Control Water", l: 4, s: "Transmutação", t: "1 Ação", r: "90 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Mistura de água e poeira", conc: true, save: "FOR", dmg: "2d8", dmgType: "Concussão", cls: ["clerigo", "druida", "mago"],
      desc: "Manipula água livre em cubo de até 30 m: Inundação (+6 m nível/onda que vira barcos), Separar Águas (corredor seco), Redirecionar Fluxo ou Redemoinho (TR FOR ou 2d8 Concussão e preso)."
    },
    {
      n: "Destruição Estonteante", en: "Staggering Smite", l: 4, s: "Encantamento", t: "1 Ação Bônus", r: "Pessoal", d: "Instantânea", c: "V",
      save: "SAB", dmg: "4d6", dmgType: "Psíquico", cls: ["paladino"],
      desc: "Reformulado 5.5e (sem Concentração)! Logo após acertar CaC/Desarmado: causa +4d6 Psíquico e força TR de SAB ou o alvo fica ATORDOADO até o final do seu próximo turno!",
      up: "+1d6 Psíquico por círculo acima do 4º."
    },
    {
      n: "Divinação", en: "Divination", l: 4, s: "Adivinhação", t: "1 Ação", r: "Pessoal", d: "Instantânea", c: "V, S, M",
      mat: "Incenso e oferenda de 25 po (consumidos)", rit: true, cls: ["clerigo", "druida", "mago"],
      desc: "Faz 1 pergunta objetiva sobre um objetivo, evento ou atividade que ocorrerá nos próximos 7 dias e recebe uma resposta verdadeira (pode ser enigmática ou simbólica)."
    },
    {
      n: "Dominar Besta", en: "Dominate Beast", l: 4, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "SAB", cls: ["druida", "feiticeiro", "patrulheiro"],
      desc: "1 Besta visível faz TR de SAB (Vantagem se em combate contra você) ou fica Enfeitiçada sob seu comando telepático (repete TR sempre que sofrer dano).",
      up: "5º: 10 min; 6º: 1 hora; 7º+: 8 horas."
    },
    {
      n: "Escudo de Fogo", en: "Fire Shield", l: 4, s: "Evocação", t: "1 Ação", r: "Pessoal", d: "10 min", c: "V, S, M",
      mat: "Um pouco de fósforo ou vaga-lume", dmg: "2d8", dmgType: "Fogo", cls: ["druida", "feiticeiro", "mago"],
      desc: "Sem Concentração! Escudo Quente (Resistência a Frio; devolve 2d8 Fogo) OU Escudo Frio (Resistência a Fogo; devolve 2d8 Frio) sempre que uma criatura a 1,5 m acertar você em CaC."
    },
    {
      n: "Esfera Resiliente de Otiluke", en: "Otiluke's Resilient Sphere", l: 4, s: "Abjuração", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Esfera de vidro", conc: true, save: "DES", cls: ["mago", "artifice"],
      desc: "Envolve 1 criatura ou objeto Grande ou menor em esfera de energia impenetrável (TR DES p/ involuntários). Nada físico ou mágico atravessa; alvo pode rolar a esfera em metade do deslocamento."
    },
    {
      n: "Esfera Vitriólica", en: "Vitriolic Sphere", l: 4, s: "Evocação", t: "1 Ação", r: "45 m", d: "Instantânea", c: "V, S, M",
      mat: "Gota de bile de lesma gigante", save: "DES", dmg: "10d4", dmgType: "Ácido", cls: ["feiticeiro", "mago"],
      desc: "Esfera ácida explode em raio de 6 m: TR de DES (em falha 10d4 Ácido + 5d4 Ácido no fim do próximo turno; em sucesso metade do inicial e sem dano contínuo).",
      up: "+2d4 Ácido inicial por círculo acima do 4º."
    },
    {
      n: "Fabricar", en: "Fabricate", l: 4, s: "Transmutação", t: "10 Minutos", r: "36 m", d: "Instantânea", c: "V, S",
      cls: ["mago", "artifice"],
      desc: "Converte matéria-prima (madeira, linho, pedra, metal) em produtos acabados de tamanho Grande ou menor (exige proficiência na Ferramenta de Artesão para itens de alta complexidade)."
    },
    {
      n: "Fonte do Luar", en: "Fount of Moonlight", l: 4, s: "Evocação", t: "1 Ação", r: "Pessoal", d: "Conc., até 10 min", c: "V, S",
      conc: true, save: "CON", dmg: "2d6", dmgType: "Radiante", cls: ["bardo", "druida"],
      desc: "Nova magia 5.5e! Luz prateada envolve você (Resistência a Radiante + 2d6 Radiante em todos os ataques CaC). Reação ao sofrer dano de inimigo a 18 m: TR de CON ou o atacante fica Cego até fim do próximo turno dele!"
    },
    {
      n: "Guardião da Fé", en: "Guardian of Faith", l: 4, s: "Conjuração", t: "1 Ação", r: "9 m", d: "8 horas", c: "V",
      save: "DES", dmg: "20", dmgType: "Radiante", cls: ["clerigo"],
      desc: "Sem Concentração! Guardião espectral Grande guarda um ponto por 8 horas: inimigos que se movam para 3 m dele (1×/turno) fazem TR de DES (20 Radiante ou metade). Desaparece após causar 60 de dano total."
    },
    {
      n: "Invisibilidade Maior", en: "Greater Invisibility", l: 4, s: "Ilusão", t: "1 Ação", r: "Toque", d: "Conc., até 1 min", c: "V, S",
      conc: true, cls: ["bardo", "feiticeiro", "mago"],
      desc: "1 criatura tocada fica Invisível pela duração inteira — a invisibilidade NÃO se quebra ao atacar, causar dano ou conjurar magias!"
    },
    {
      n: "Invocar Aberração", en: "Summon Aberration", l: 4, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Tentáculo em conserva e olho em frasco de platina (400 po)", conc: true, cls: ["bruxo", "mago"],
      desc: "Invoca Espírito Aberrante (Observador com raios à distância, Slaad regenerador ou Cria Estelar com aura psíquica) que escala com o espaço gasto.",
      up: "Escala PV, CA, dano e Multiataque (⌊círculo/2⌋) com o círculo."
    },
    {
      n: "Invocar Constructo", en: "Summon Construct", l: 4, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Cofre ornamentado de pedra e metal (400 po)", conc: true, cls: ["mago", "artifice"],
      desc: "Invoca Espírito Constructo (Argila, Metal aquecido ou Pedra letárgica) resistente e obediente, escalando PV, CA e Multiataque.",
      up: "Escala PV, CA, dano e Multiataque (⌊círculo/2⌋) com o círculo."
    },
    {
      n: "Invocar Elemental", en: "Summon Elemental", l: 4, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Ar, seixo, cinzas e água em frasco dourado (400 po)", conc: true, cls: ["druida", "mago", "patrulheiro"],
      desc: "Invoca Espírito Elemental (Ar voador, Terra escavador, Fogo flamejante ou Água nadador) obediente que age logo após seu turno.",
      up: "Escala PV, CA, dano e Multiataque (⌊círculo/2⌋) com o círculo."
    },
    {
      n: "Localizar Criatura", en: "Locate Creature", l: 4, s: "Adivinhação", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Pelo de cão de caça", conc: true, cls: ["bardo", "clerigo", "druida", "mago", "paladino", "patrulheiro"],
      desc: "Sente a direção de 1 criatura conhecida (ou da espécie mais próxima) a até 300 metros; bloqueada por água corrente de 3 m+ de largura."
    },
    {
      n: "Malogro", en: "Blight", l: 4, s: "Necromancia", t: "1 Ação", r: "9 m", d: "Instantânea", c: "V, S",
      save: "CON", dmg: "8d8", dmgType: "Necrótico", cls: ["bruxo", "druida", "feiticeiro", "mago"],
      desc: "Drena toda a umidade vital de 1 criatura: TR de CON (8d8 Necrótico em falha, metade em sucesso). Plantas têm Desvantagem no TR e sofrem o DANO MÁXIMO!",
      up: "+1d8 Necrótico por círculo acima do 4º."
    },
    {
      n: "Metamorfose", en: "Polymorph", l: 4, s: "Transmutação", t: "1 Ação", r: "18 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Um casulo de lagarta", conc: true, save: "SAB", cls: ["bardo", "druida", "feiticeiro", "mago"],
      desc: "Reformulado 5.5e! Transforma 1 criatura visível (TR SAB se involuntária) em qualquer Besta de ND ≤ nível/ND do alvo. Na 5.5e, os PV da Besta tornam-se PV Temporários e o efeito encerra quando eles acabarem."
    },
    {
      n: "Moldar Pedra", en: "Stone Shape", l: 4, s: "Transmutação", t: "1 Ação", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Argila macia", cls: ["clerigo", "druida", "mago", "artifice"],
      desc: "Esculpe 1 objeto ou seção de pedra (até cubo de 1,5 m) em qualquer formato desejado (porta, passagem, ponte, estátua ou selo)."
    },
    {
      n: "Movimentação Livre", en: "Freedom of Movement", l: 4, s: "Abjuração", t: "1 Ação", r: "Toque", d: "1 hora", c: "V, S, M",
      mat: "Tira de couro enrolada no braço", cls: ["bardo", "clerigo", "druida", "patrulheiro", "artifice"],
      desc: "Sem Concentração! Alvo ignora Terreno Difícil, não pode ter deslocamento reduzido nem ficar Paralisado/Impedido por magia, escapa de Agarrado/algemas gastando 1,5 m e luta normalmente debaixo d'água.",
      up: "+1 criatura adicional por círculo acima do 4º."
    },
    {
      n: "Muralha de Fogo", en: "Wall of Fire", l: 4, s: "Evocação", t: "1 Ação", r: "36 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Um pedaço de carvão", conc: true, save: "DES", dmg: "5d8", dmgType: "Fogo", cls: ["druida", "feiticeiro", "mago"],
      desc: "Parede flamejante opaca (18 m × 6 m OU anel de 6 m de diâmetro): TR de DES (5d8 Fogo ou metade) ao surgir e 5d8 Fogo a quem encerrar o turno no lado quente (3 m) ou atravessá-la.",
      up: "+1d8 Fogo por círculo acima do 4º."
    },
    {
      n: "Olho Arcano", en: "Arcane Eye", l: 4, s: "Adivinhação", t: "1 Ação", r: "9 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Um pouco de pelo de morcego", conc: true, cls: ["mago", "artifice"],
      desc: "Cria olho mágico invisível flutuante com Visão no Escuro 9 m que atravessa frestas de 2,5 cm e move até 9 m/turno por sua Ação sem limite de distância no mesmo plano."
    },
    {
      n: "Pele de Pedra", en: "Stoneskin", l: 4, s: "Transmutação", t: "1 Ação", r: "Toque", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Pó de diamante de 100 po (consumido)", conc: true, cls: ["druida", "feiticeiro", "mago", "patrulheiro", "artifice"],
      desc: "5.5e! A pele de 1 criatura voluntária endurece como rocha, concedendo Resistência a TODO dano Cortante, Perfurante e de Concussão (inclusive mágico!) por 1 hora."
    },
    {
      n: "Porta Dimensional", en: "Dimension Door", l: 4, s: "Conjuração", t: "1 Ação", r: "150 m", d: "Instantânea", c: "V",
      cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Teletransporta você (e até 1 criatura voluntária do seu tamanho ou menor a 1,5 m) instantaneamente para qualquer ponto a até 150 m que consiga visualizar ou descrever por direção e distância."
    },
    {
      n: "Proteção contra a Morte", en: "Death Ward", l: 4, s: "Abjuração", t: "1 Ação", r: "Toque", d: "8 horas", c: "V, S",
      cls: ["clerigo", "paladino"],
      desc: "Sem Concentração! Na primeira vez em 8 horas que o alvo cairia a 0 PV, fica com 1 PV no lugar (ou anula completamente um efeito de morte instantânea sem dano) e a magia encerra."
    },
    {
      n: "Santuário Particular de Mordenkainen", en: "Mordenkainen's Private Sanctum", l: 4, s: "Abjuração", t: "10 Minutos", r: "36 m", d: "24 horas", c: "V, S, M",
      mat: "Folha fina de chumbo, vidro opaco, algodão e crisólita em pó", cls: ["mago", "artifice"],
      desc: "Protege cubo de 30 m com barreiras configuráveis: à prova de som, visão bloqueada, imune a Adivinhação/sensores, bloqueia teleporte e viagem planar.",
      up: "+30 m de lado do cubo por círculo acima do 4º."
    },
    {
      n: "Tempestade de Gelo", en: "Ice Storm", l: 4, s: "Evocação", t: "1 Ação", r: "90 m", d: "Instantânea", c: "V, S, M",
      mat: "Pitada de poeira e gotas d'água", save: "DES", dmg: "2d8+4d6", dmgType: "Frio", cls: ["druida", "feiticeiro", "mago"],
      desc: "Granizo brutal em cilindro de 6 m de raio × 12 m: TR de DES (2d8 Concussão + 4d6 Frio em falha, metade em sucesso). A área vira Terreno Difícil até o fim do seu próximo turno.",
      up: "+1d8 Concussão por círculo acima do 4º."
    },
    {
      n: "Tentáculos Negros de Evard", en: "Evard's Black Tentacles", l: 4, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Tentáculo de polvo ou lula gigante", conc: true, save: "FOR", dmg: "3d6", dmgType: "Concussão", cls: ["mago"],
      desc: "Quadrado de 6 m de tentáculos contorcidos (Terreno Difícil): TR de FOR ou fica Impedido e sofre 3d6 Concussão (repete 3d6 no fim do turno enquanto preso)."
    },
    {
      n: "Terreno Alucinógeno", en: "Hallucinatory Terrain", l: 4, s: "Ilusão", t: "10 Minutos", r: "90 m", d: "24 horas", c: "V, S, M",
      mat: "Pedra, galho e planta verde", cls: ["bardo", "bruxo", "druida", "mago"],
      desc: "Transforma a aparência, sons e cheiros de um terreno natural em cubo de 45 m em outro tipo de terreno (ex.: pântano parecendo prado seguro ou ravina oculta)."
    },
    {
      n: "Vinha Agarradora", en: "Grasping Vine", l: 4, s: "Conjuração", t: "1 Ação Bônus", r: "18 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, atk: "corpo", dmg: "4d8", dmgType: "Concussão", cls: ["druida", "patrulheiro"],
      desc: "Reformulado 5.5e! Vinha chicoteia inimigo a 9 m dela (ataque mágico CaC): causa 4d8 Concussão, puxa até 9 m e agarra o alvo! Repetível como Ação Bônus.",
      up: "+1 criatura agarrável simultaneamente por círculo acima do 4º."
    }
  ]);
})(window);
