/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 57: MAGIAS DE 5º CÍRCULO (PHB 2024)
   Arquivo: data/magias/circulo-5.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo: 42 Magias de 5º Círculo oficiais 5.5e (incluindo Coluna de Chamas,
             Cone de Frio, Curar Ferimentos em Massa 5d8, Destruição Banidora,
             Imobilizar Monstro, Muralha de Energia, Restauração Maior, Reviver
             os Mortos, Invocar Celestial/Dragão e Estática Sináptica).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerSpellPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue motor-magias.js antes de circulo-5.js.");
    return;
  }

  global.LIVRO_ALMA_MAGIAS.registerSpellPack("5º Círculo (5.5e)", [
    {
      n: "Aljava Veloz", en: "Swift Quiver", l: 5, s: "Transmutação", t: "1 Ação Bônus", r: "Pessoal", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Aljava com ao menos 1 munição (1+ po)", conc: true, cls: ["patrulheiro"],
      desc: "Reformulado 5.5e! Sua aljava produz munição infinita e, no turno em que conjura e como Ação Bônus nos turnos seguintes, você realiza 2 ataques com arma à distância usando essa munição!"
    },
    {
      n: "Animar Objetos", en: "Animate Objects", l: 5, s: "Transmutação", t: "1 Ação", r: "36 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, dmg: "1d8", dmgType: "Energia", cls: ["bardo", "feiticeiro", "mago", "artifice"],
      desc: "Reformulado 5.5e! Anima até seu modificador de conjuração em objetos não mágicos (Médio/Pequeno=1, Grande=2, Enorme=3) com blocos padronizados que atacam via Ação Bônus.",
      up: "Aumenta o dano de cada objeto animado em +1d4/+1d6/+1d12 por círculo acima do 5º."
    },
    {
      n: "Ânsia", en: "Geas", l: 5, s: "Encantamento", t: "1 Minuto", r: "18 m", d: "30 dias", c: "V",
      save: "SAB", dmg: "5d10", dmgType: "Psíquico", cls: ["bardo", "clerigo", "druida", "mago", "paladino"],
      desc: "Comanda magicamente 1 criatura (Missão/Geas): em falha no TR de SAB, fica Enfeitiçada por 30 dias e sofre 5d10 Psíquico (1×/dia) sempre que agir diretamente contra suas instruções.",
      up: "7º–8º: 1 ano; 9º: até ser dissipada."
    },
    {
      n: "Círculo de Poder", en: "Circle of Power", l: 5, s: "Abjuração", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 10 min", c: "V",
      conc: true, cls: ["clerigo", "paladino", "mago"],
      desc: "Emanação de 9 m: você e aliados têm Vantagem em TR contra magias e efeitos mágicos — e, ao passar em um TR que daria metade do dano, sofrem 0 DE DANO!"
    },
    {
      n: "Círculo de Teletransporte", en: "Teleportation Circle", l: 5, s: "Conjuração", t: "1 Minuto", r: "3 m", d: "1 rodada", c: "V, M",
      mat: "Gizes raros e tintas com gemas (50 po, consumidos)", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Traça círculo brilhante de 3 m ligando-o instantaneamente a um círculo permanente cuja sequência de sigilos você conheça no mesmo plano. Repetir todo dia por 1 ano cria círculo permanente."
    },
    {
      n: "Coluna de Chamas", en: "Flame Strike", l: 5, s: "Evocação", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S, M",
      mat: "Uma pitada de enxofre", save: "DES", dmg: "5d6+5d6", dmgType: "Fogo", cls: ["clerigo"],
      desc: "Reformulado 5.5e (10d6)! Pilar vertical divino (3 m de raio × 12 m): TR de DES (5d6 Fogo + 5d6 Radiante em falha, metade em sucesso).",
      up: "+1d6 Fogo e +1d6 Radiante por círculo acima do 5º."
    },
    {
      n: "Comunhão", en: "Commune", l: 5, s: "Adivinhação", t: "1 Minuto", r: "Pessoal", d: "1 min", c: "V, S, M",
      mat: "Incenso e frasco de água benta ou profana", rit: true, cls: ["clerigo"],
      desc: "Contata uma divindade ou representante divino e faz até 3 perguntas respondíveis com 'Sim', 'Não' ou 'Incerto'."
    },
    {
      n: "Comunhão com a Natureza", en: "Commune with Nature", l: 5, s: "Adivinhação", t: "1 Minuto", r: "Pessoal", d: "Instantânea", c: "V, S",
      rit: true, cls: ["druida", "patrulheiro"],
      desc: "Funde-se à terra e obtém 3 fatos sobre o território num raio de 4,5 km (90 m em subterrâneo): assentamentos, fontes d'água, portais, criaturas poderosas ou influências planares."
    },
    {
      n: "Cone de Frio", en: "Cone of Cold", l: 5, s: "Evocação", t: "1 Ação", r: "Pessoal (18 m)", d: "Instantânea", c: "V, S, M",
      mat: "Pequeno cone de cristal ou vidro", save: "CON", dmg: "8d8", dmgType: "Frio", cls: ["druida", "feiticeiro", "mago"],
      desc: "Cone congelante de 18 metros: criaturas fazem TR de CON, sofrendo 8d8 Frio em falha ou metade em sucesso (vítimas mortas viram estátuas congeladas).",
      up: "+1d8 Frio por círculo acima do 5º."
    },
    {
      n: "Conhecimento Lendário", en: "Legend Lore", l: 5, s: "Adivinhação", t: "10 Minutos", r: "Pessoal", d: "Instantânea", c: "V, S, M",
      mat: "Incenso (250 po, consumido) e 4 tiras de marfim (50 po cada)", cls: ["bardo", "clerigo", "mago"],
      desc: "Invoca visões e relatos concisos sobre uma pessoa, lugar ou objeto de importância lendária (também conhecido como Lenda)."
    },
    {
      n: "Conjurar Elemental", en: "Conjure Elemental", l: 5, s: "Conjuração", t: "1 Ação", r: "18 m", d: "Conc., até 10 min", c: "V, S",
      conc: true, save: "DES", dmg: "8d8", dmgType: "Energia", cls: ["druida", "mago"],
      desc: "Reformulado 5.5e! Invoca espírito elemental Grande em um ponto (Ar=Elétrico, Terra=Trovejante, Fogo=Fogo, Água=Frio): agarra inimigo a 1,5 m (TR DES ou 8d8 + Impedido, repetindo 4d8 por turno!).",
      up: "+1d8 de dano inicial e contínuo por círculo acima do 5º."
    },
    {
      n: "Conjurar Saraivada de Aço", en: "Conjure Volley", l: 5, s: "Conjuração", t: "1 Ação", r: "45 m", d: "Instantânea", c: "V, S, M",
      mat: "Uma munição ou arma de arremesso", save: "DES", dmg: "8d8", dmgType: "Energia", cls: ["patrulheiro"],
      desc: "Dispara projétil ao céu que chove em cilindro de 12 m de raio × 6 m: criaturas escolhidas fazem TR de DES, sofrendo 8d8 de dano de Energia (metade em sucesso)."
    },
    {
      n: "Consagrar", en: "Hallow", l: 5, s: "Abjuração", t: "24 Horas", r: "Toque", d: "Até ser dissipada", c: "V, S, M",
      mat: "Ervas, óleos e incensos de 1.000 po (consumidos)", cls: ["clerigo"],
      desc: "Santifica ou profana raio de 18 m permanentemente: impede entrada de Celestiais/Elementais/Feéricos/Corruptores/Mortos-Vivos e aplica 1 bênção/maldição de área (Coragem, Silêncio, Proteção, Vulnerabilidade, etc.)."
    },
    {
      n: "Contato Extraplanar", en: "Contact Other Plane", l: 5, s: "Adivinhação", t: "1 Minuto", r: "Pessoal", d: "1 min", c: "V",
      rit: true, save: "INT", dmg: "6d6", dmgType: "Psíquico", cls: ["bruxo", "mago"],
      desc: "Faz TR de INT CD 15 (falha = 6d6 Psíquico e Incapacitado até Descanso Longo). Em sucesso, faz até 5 perguntas a uma entidade extraplanar respondidas em 1 palavra."
    },
    {
      n: "Criar Passagem", en: "Passwall", l: 5, s: "Transmutação", t: "1 Ação", r: "9 m", d: "1 hora", c: "V, S, M",
      mat: "Pitada de sementes de gergelim", cls: ["mago"],
      desc: "Abre uma passagem retangular (1,5 m largura × 2,4 m altura × até 6 m de profundidade) através de paredes de madeira, gesso ou pedra sem causar colapso estrutural."
    },
    {
      n: "Curar Ferimentos em Massa", en: "Mass Cure Wounds", l: 5, s: "Abjuração", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      heal: "5d8", cls: ["bardo", "clerigo", "druida"],
      desc: "Reformulado 5.5e (5d8)! Onda de energia curativa em esfera de 9 m de raio restaura 5d8 + seu modificador de conjuração em PV para até 6 criaturas escolhidas.",
      up: "+1d8 de cura por círculo acima do 5º."
    },
    {
      n: "Despertar", en: "Awaken", l: 5, s: "Transmutação", t: "8 Horas", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Ágata de 1.000 po (consumida)", cls: ["bardo", "druida"],
      desc: "Concede Inteligência 10 e fala em 1 idioma a uma Besta ou Planta Enorme ou menor (INT ≤ 3); ela fica Enfeitiçada por você por 30 dias."
    },
    {
      n: "Despistar", en: "Mislead", l: 5, s: "Ilusão", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 hora", c: "S",
      conc: true, cls: ["bardo", "bruxo", "mago"],
      desc: "Você fica Invisível e cria uma cópia ilusória idêntica no seu lugar (também conhecida como Enganar). Pode mover a ilusão, falar por ela e alternar seus sentidos para ela."
    },
    {
      n: "Destruição Banidora", en: "Banishing Smite", l: 5, s: "Conjuração", t: "1 Ação Bônus", r: "Pessoal", d: "Conc., até 1 min", c: "V",
      conc: true, save: "CAR", dmg: "5d10", dmgType: "Energia", cls: ["paladino"],
      desc: "5.5e! Logo após acertar com arma CaC/Desarmado: causa +5d10 Energia! Se o alvo ficar com 50 PV ou menos, faz TR de CAR ou é banido para outro plano pela duração."
    },
    {
      n: "Dissipar o Bem e o Mal", en: "Dispel Evil and Good", l: 5, s: "Abjuração", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Água benta ou pó de prata e ferro", conc: true, save: "CAR", cls: ["clerigo", "paladino"],
      desc: "Celestiais, Elementais, Feéricos, Corruptores e Mortos-Vivos têm Desvantagem contra você. Pode encerrar a magia para quebrar Encanto/Possessão ou banir um extraplanar tocado (TR CAR)."
    },
    {
      n: "Dominar Pessoa", en: "Dominate Person", l: 5, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "SAB", cls: ["bardo", "feiticeiro", "mago"],
      desc: "1 Humanoide visível faz TR de SAB (Vantagem se em combate contra você) ou fica Enfeitiçado sob seu controle telepático total (repete TR ao sofrer dano).",
      up: "6º: 10 min; 7º: 1 hora; 8º+: 8 horas."
    },
    {
      n: "Enganar", en: "Mislead (Alias)", l: 5, s: "Ilusão", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 hora", c: "S",
      conc: true, cls: ["bardo", "bruxo", "mago"],
      desc: "Variante nominal de Despistar: fica Invisível enquanto projeta uma duplicata ilusória perfeitamente controlável."
    },
    {
      n: "Estática Sináptica", en: "Synaptic Static", l: 5, s: "Encantamento", t: "1 Ação", r: "36 m", d: "Instantânea", c: "V, S",
      save: "INT", dmg: "8d6", dmgType: "Psíquico", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Sem Concentração! Explosão psíquica em esfera de 6 m: criaturas (INT 3+) fazem TR de INT (8d6 Psíquico em falha, metade em sucesso). Em falha, subtraem 1d6 de ataques, testes e TR de Concentração por 1 min (repete TR no fim do turno)!"
    },
    {
      n: "Golpe de Vento de Aço", en: "Steel Wind Strike", l: 5, s: "Conjuração", t: "1 Ação", r: "9 m", d: "Instantânea", c: "S, M",
      mat: "Uma arma corpo a corpo (≥ 1 pp)", atk: "corpo", dmg: "6d10", dmgType: "Energia", cls: ["mago", "patrulheiro"],
      desc: "Some como um relâmpago realizando ataques mágicos corpo a corpo independentes contra até 5 criaturas visíveis a até 9 m (6d10 Energia em cada acerto!) e reaparece adjacente a uma delas."
    },
    {
      n: "Imobilizar Monstro", en: "Hold Monster", l: 5, s: "Encantamento", t: "1 Ação", r: "27 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Pequeno pedaço reto de ferro", conc: true, save: "SAB", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Qualquer criatura visível a 27 m faz TR de SAB ou fica PARALISADA (repete TR no fim de cada turno dela; acertos a 1,5 m são Críticos automáticos!).",
      up: "+1 criatura adicional por círculo acima do 5º."
    },
    {
      n: "Invocar Celestial", en: "Summon Celestial", l: 5, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Relicário dourado de 500+ po", conc: true, cls: ["clerigo", "paladino"],
      desc: "Invoca Espírito Celestial (Vingador arqueiro radiante OU Defensor com maça que concede PV Temp) com Voo 12 m e Toque Curativo (2d8+círculo).",
      up: "Escala PV, CA, dano e Multiataque (⌊círculo/2⌋) com o círculo."
    },
    {
      n: "Invocar Dragão", en: "Summon Dragon", l: 5, s: "Conjuração", t: "1 Ação", r: "18 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Objeto com imagem de dragão gravada (500+ po)", conc: true, cls: ["mago"],
      desc: "5.5e! Invoca Espírito Dracônico Grande (Cromático, Metálico ou Gema) com Voo 18 m, Sopro Elemental (cone 9 m, 2d6) e Resistência Compartilhada para você!",
      up: "Escala PV, CA, dano e Multiataque (⌊círculo/2⌋) com o círculo."
    },
    {
      n: "Lenda", en: "Legend Lore (Alias)", l: 5, s: "Adivinhação", t: "10 Minutos", r: "Pessoal", d: "Instantânea", c: "V, S, M",
      mat: "Incenso (250 po, consumido) e 4 tiras de marfim (50 po cada)", cls: ["bardo", "clerigo", "mago"],
      desc: "Variante nominal de Conhecimento Lendário: revela segredos e histórias esquecidas sobre uma figura, local ou relíquia lendária."
    },
    {
      n: "Ligação Telepática de Rary", en: "Rary's Telepathic Bond", l: 5, s: "Adivinhação", t: "1 Ação", r: "9 m", d: "1 hora", c: "V, S, M",
      mat: "Dois pedaços de casca de ovo", rit: true, cls: ["bardo", "mago"],
      desc: "Conecta mentalmente até 8 criaturas voluntárias (INT 3+): comunicam-se telepaticamente sem limite de distância no mesmo plano e sem depender de idioma comum."
    },
    {
      n: "Mão de Bigby", en: "Bigby's Hand", l: 5, s: "Evocação", t: "1 Ação", r: "36 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Casca de ovo e luva de pele de cobra", conc: true, atk: "corpo", dmg: "5d8", dmgType: "Energia", cls: ["feiticeiro", "mago", "artifice"],
      desc: "Mão Grande de energia (CA 20, PV = seus PV Máximos, FOR 26). Ação Bônus ordena: Punho Cerrado (5d8 Energia), Mão Poderosa (empurra), Mão Agarradora (agarra e esmaga 4d6+mod) ou Mão Interposta (Meia Cobertura).",
      up: "+2d8 Punho Cerrado e +2d6 Mão Agarradora por círculo acima do 5º."
    },
    {
      n: "Modificar Memória", en: "Modify Memory", l: 5, s: "Encantamento", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "SAB", cls: ["bardo", "mago"],
      desc: "1 criatura faz TR de SAB ou fica Enfeitiçada e Incapacitada enquanto você apaga, restaura ou reescreve até 10 minutos de memórias das últimas 24 horas.",
      up: "6º: até 7 dias; 7º: 30 dias; 8º: 1 ano; 9º: qualquer época da vida."
    },
    {
      n: "Muralha de Energia", en: "Wall of Force", l: 5, s: "Evocação", t: "1 Ação", r: "36 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Pitada de pó de uma gema transparente", conc: true, cls: ["mago"],
      desc: "Barreira invisível indestrutível (domo/esfera de 3 m de raio OU 10 painéis de 3×3 m). Nada físico atravessa, estende-se ao Plano Etéreo e é imune a Dissipar Magia (só Desintegrar a destrói)."
    },
    {
      n: "Muralha de Pedra", en: "Wall of Stone", l: 5, s: "Evocação", t: "1 Ação", r: "36 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Pequeno bloco de granito", conc: true, cls: ["druida", "feiticeiro", "mago", "artifice"],
      desc: "Cria até 10 painéis de pedra maciça (CA 15, 30 PV por polegada de espessura) em qualquer formato apoiado. Mantendo Concentração por 10 min inteiros, a muralha torna-se PERMANENTE!"
    },
    {
      n: "Névoa Mortal", en: "Cloudkill", l: 5, s: "Conjuração", t: "1 Ação", r: "36 m", d: "Conc., até 10 min", c: "V, S",
      conc: true, save: "CON", dmg: "5d8", dmgType: "Veneno", cls: ["feiticeiro", "mago"],
      desc: "Esfera de 6 m de raio de gás verde-amarelado (Fortemente Obscurecida; afasta-se 3 m de você no início de cada turno): TR de CON ou 5d8 Veneno (metade em sucesso).",
      up: "+1d8 Veneno por círculo acima do 5º."
    },
    {
      n: "Onda Destrutiva", en: "Destructive Wave", l: 5, s: "Evocação", t: "1 Ação", r: "Pessoal (9 m)", d: "Instantânea", c: "V",
      save: "CON", dmg: "5d6+5d6", dmgType: "Trovejante", cls: ["paladino"],
      desc: "Golpeia o chão liberando onda de 9 m apenas contra inimigos escolhidos: TR de CON ou 5d6 Trovejante + 5d6 Radiante/Necrótico e caem Caídos (metade e sem cair em sucesso)."
    },
    {
      n: "Passo Arbóreo", en: "Tree Stride", l: 5, s: "Conjuração", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 min", c: "V, S",
      conc: true, cls: ["druida", "patrulheiro"],
      desc: "1× por turno, gasta 1,5 m para entrar em uma árvore viva e sair instantaneamente por outra árvore da mesma espécie a até 150 metros."
    },
    {
      n: "Praga de Insetos", en: "Insect Plague", l: 5, s: "Conjuração", t: "1 Ação", r: "90 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Um grão de açúcar, alguns grãos de milho e mancha de gordura", conc: true, save: "CON", dmg: "4d10", dmgType: "Perfurante", cls: ["clerigo", "druida", "feiticeiro"],
      desc: "Esfera de 6 m de raio de gafanhotos vorazes (Levemente Obscurecida + Terreno Difícil): TR de CON (4d10 Perfurante em falha, metade em sucesso) ao surgir, entrar ou encerrar o turno lá.",
      up: "+1d10 Perfurante por círculo acima do 5º."
    },
    {
      n: "Reencarnação", en: "Reincarnate", l: 5, s: "Necromancia", t: "1 Hora", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Óleos e unguentos raros de 1.000 po (consumidos)", cls: ["druida"],
      desc: "Retorna à vida 1 Humanoide morto há até 10 dias em um corpo adulto totalmente novo sorteado dentre as espécies jogáveis, preservando memórias e classe."
    },
    {
      n: "Restauração Maior", en: "Greater Restoration", l: 5, s: "Abjuração", t: "1 Ação", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Pó de diamante de 100 po (consumido)", cls: ["bardo", "clerigo", "druida", "paladino", "patrulheiro", "artifice"],
      desc: "Remove 1 efeito severo de uma criatura tocada: 1 nível de Exaustão, Enfeitiçado ou Petrificado, 1 Maldição (incl. sintonização amaldiçoada), redução de Atributo ou redução de PV Máximos."
    },
    {
      n: "Reviver os Mortos", en: "Raise Dead", l: 5, s: "Necromancia", t: "1 Hora", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Diamante de 500 po (consumido)", cls: ["bardo", "clerigo", "paladino"],
      desc: "Traz de volta à vida 1 criatura morta há até 10 dias com 1 PV, fechando feridas mortais e removendo venenos/doenças (sofre penalidade temporária −4 em d20 que reduz em 1 a cada Descanso Longo)."
    },
    {
      n: "Sonho", en: "Dream", l: 5, s: "Ilusão", t: "1 Minuto", r: "Especial", d: "8 horas", c: "V, S, M",
      mat: "Areia, tinta e pena de ave adormecida", save: "SAB", dmg: "3d6", dmgType: "Psíquico", cls: ["bardo", "bruxo", "mago"],
      desc: "Entra no sonho de 1 criatura adormecida no mesmo plano para conversar ou enviar pesadelo aterrorizante (TR SAB: 3d6 Psíquico e impede os benefícios do Descanso Longo!)."
    },
    {
      n: "Telecinésia", en: "Telekinesis", l: 5, s: "Transmutação", t: "1 Ação", r: "18 m", d: "Conc., até 10 min", c: "V, S",
      conc: true, save: "FOR", cls: ["feiticeiro", "mago"],
      desc: "Move criaturas Enormes ou menores (TR FOR ou Impedida e erguida até 9 m no ar!) ou objetos de até 450 kg a até 9 m/turno com sua mente."
    },
    {
      n: "Vidência", en: "Scrying", l: 5, s: "Adivinhação", t: "10 Minutos", r: "Pessoal", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Foco de 1.000+ po (bola de cristal, espelho de prata ou fonte)", conc: true, save: "SAB", cls: ["bardo", "bruxo", "clerigo", "druida", "mago"],
      desc: "Cria sensor invisível perto de 1 criatura ou local conhecido no mesmo plano (TR SAB modificado por familiaridade/pertence/mecha de cabelo) permitindo ver e ouvir por 10 min."
    },
    {
      n: "Vínculo Planar", en: "Planar Binding", l: 5, s: "Abjuração", t: "1 Hora", r: "18 m", d: "24 horas", c: "V, S, M",
      mat: "Jóia de 1.000 po (consumida)", save: "CAR", cls: ["bardo", "clerigo", "druida", "mago", "bruxo"],
      desc: "Vincula 1 Celestial, Elemental, Feérico ou Corruptor (TR de CAR) obrigando-o a servi-lo por 24 horas (duração sobe para 10 dias / 30 dias / 180 dias / 1 ano em círculos 6º/7º/8º/9º)."
    }
  ]);
})(window);
