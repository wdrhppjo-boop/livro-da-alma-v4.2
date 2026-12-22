/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 54: MAGIAS DE 2º CÍRCULO (PHB 2024)
   Arquivo: data/magias/circulo-2.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo: 50 Magias de 2º Círculo oficiais 5.5e + listas das 19 classes
             (Servo Homúnculo do Artífice já registrado no motor-magias.js).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerSpellPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue motor-magias.js antes de circulo-2.js.");
    return;
  }

  global.LIVRO_ALMA_MAGIAS.registerSpellPack("2º Círculo (5.5e)", [
    {
      n: "Acalmar Emoções", en: "Calm Emotions", l: 2, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "CAR", cls: ["bardo", "clerigo"],
      desc: "Humanoides em esfera de 6 m de raio fazem TR de CAR: em falha, você suprime as condições Amedrontado e Enfeitiçado neles OU os torna Indiferentes a criaturas escolhidas."
    },
    {
      n: "Ajuda", en: "Aid", l: 2, s: "Abjuração", t: "1 Ação", r: "9 m", d: "8 horas", c: "V, S, M",
      mat: "Uma tira de pano branco", cls: ["bardo", "clerigo", "druida", "paladino", "patrulheiro", "artifice"],
      desc: "Até 3 criaturas a 9 m aumentam seus PV Máximos e PV Atuais em +5 por 8 horas.",
      up: "+5 PV Máximos e Atuais por círculo acima do 2º."
    },
    {
      n: "Alterar-se", en: "Alter Self", l: 2, s: "Transmutação", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 hora", c: "V, S",
      conc: true, cls: ["feiticeiro", "mago", "artifice"],
      desc: "Adaptação Aquática (respira na água + natação), Mudar Aparência (forma física diferente) ou Armas Naturais (garras/presas 1d6 usando seu atributo de conjuração!)."
    },
    {
      n: "Aprimorar Atributo", en: "Enhance Ability", l: 2, s: "Transmutação", t: "1 Ação", r: "Toque", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Pelo ou pena de uma besta", conc: true, cls: ["bardo", "clerigo", "druida", "feiticeiro", "mago", "patrulheiro", "artifice"],
      desc: "Escolhe 1 dos 6 Atributos: o alvo tocado ganha Vantagem em todos os testes de habilidade com aquele atributo pela duração.",
      up: "+1 criatura adicional por círculo acima do 2º."
    },
    {
      n: "Arma Espiritual", en: "Spiritual Weapon", l: 2, s: "Evocação", t: "1 Ação Bônus", r: "18 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, atk: "corpo", dmg: "1d8", dmgType: "Energia", cls: ["clerigo"],
      desc: "Reformulado 5.5e! Invoca arma espectral flutuante que ataca no turno da conjuração (1d8 + mod Energia). Ação Bônus move até 6 m e ataca novamente.",
      up: "+1d8 Energia por círculo acima do 2º!"
    },
    {
      n: "Arma Mágica", en: "Magic Weapon", l: 2, s: "Transmutação", t: "1 Ação Bônus", r: "Toque", d: "1 hora", c: "V, S",
      cls: ["mago", "paladino", "patrulheiro", "feiticeiro", "artifice"],
      desc: "5.5e (sem Concentração!): toca 1 arma não mágica; ela se torna mágica com +1 nas jogadas de ataque e dano por 1 hora.",
      up: "3º–5º: bônus +2; 6º+: bônus +3."
    },
    {
      n: "Arrombar", en: "Knock", l: 2, s: "Transmutação", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V",
      cls: ["bardo", "feiticeiro", "mago"],
      desc: "Destranca 1 porta, baú, algema ou cadeado (ou suprime Tranca Arcana por 10 min), produzindo um estrondo audível a 90 metros."
    },
    {
      n: "Aumentar/Reduzir", en: "Enlarge/Reduce", l: 2, s: "Transmutação", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Uma pitada de pó de ferro", conc: true, save: "CON", cls: ["bardo", "druida", "feiticeiro", "mago", "artifice"],
      desc: "Aumenta 1 tamanho (+1d4 dano em ataques, Vantagem FOR) OU reduz 1 tamanho (−1d4 dano, Desvantagem FOR). Alvos involuntários fazem TR de CON."
    },
    {
      n: "Aura Mágica de Nystul", en: "Nystul's Magic Aura", l: 2, s: "Ilusão", t: "1 Ação", r: "Toque", d: "24 horas", c: "V, S, M",
      mat: "Um pequeno quadrado de seda", cls: ["mago"],
      desc: "Mascara ou altera a aura mágica de um objeto ou o tipo aparente de criatura para magias de adivinhação e detecção (permanente se lançada 30 dias seguidos)."
    },
    {
      n: "Boca Encantada", en: "Magic Mouth", l: 2, s: "Ilusão", t: "1 Minuto", r: "9 m", d: "Até ser dissipada", c: "V, S, M",
      mat: "Pó de jade de 10 po (consumido)", rit: true, cls: ["bardo", "mago", "artifice"],
      desc: "Implanta uma mensagem falada de até 25 palavras em um objeto, disparada quando um gatilho visual ou sonoro definido ocorrer a até 9 m."
    },
    {
      n: "Calor Metálico", en: "Heat Metal", l: 2, s: "Transmutação", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Pedaço de ferro e uma chama", conc: true, save: "CON", dmg: "2d8", dmgType: "Fogo", cls: ["bardo", "druida", "artifice"],
      desc: "Aquece 1 objeto de metal manufaturado ao rubro: quem o segura/veste sofre 2d8 Fogo e faz TR de CON ou larga o item (se não puder largar, tem Desvantagem em ataques e testes). Ação Bônus repete o dano.",
      up: "+1d8 Fogo por círculo acima do 2º."
    },
    {
      n: "Cegueira/Surdez", en: "Blindness/Deafness", l: 2, s: "Transmutação", t: "1 Ação", r: "36 m", d: "1 min", c: "V",
      save: "CON", cls: ["bardo", "clerigo", "feiticeiro", "mago"],
      desc: "Sem Concentração! 1 criatura a até 36 m faz TR de CON ou fica Cega ou Surda por 1 minuto (repete TR no fim de cada turno dela).",
      up: "+1 criatura adicional por círculo acima do 2º."
    },
    {
      n: "Crescer Espinhos", en: "Spike Growth", l: 2, s: "Transmutação", t: "1 Ação", r: "45 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Sete espinhos afiados", conc: true, dmg: "2d4", dmgType: "Perfurante", cls: ["druida", "patrulheiro"],
      desc: "Solo em raio de 6 m vira Terreno Difícil camuflado: cada 1,5 m movido dentro da área causa 2d4 Perfurante automaticamente!"
    },
    {
      n: "Despedaçar", en: "Shatter", l: 2, s: "Evocação", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S, M",
      mat: "Uma lasca de mica", save: "CON", dmg: "3d8", dmgType: "Trovejante", cls: ["bardo", "feiticeiro", "mago"],
      desc: "Explosão sonora em esfera de 3 m de raio: criaturas fazem TR de CON (Constructos têm Desvantagem), sofrendo 3d8 Trovejante em falha ou metade em sucesso.",
      up: "+1d8 Trovejante por círculo acima do 2º."
    },
    {
      n: "Destruição Reluzente", en: "Shining Smite", l: 2, s: "Transmutação", t: "1 Ação Bônus", r: "Pessoal", d: "Conc., até 1 min", c: "V",
      conc: true, dmg: "2d6", dmgType: "Radiante", cls: ["paladino"],
      desc: "5.5e! Logo após acertar em CaC/Desarmado: causa +2d6 Radiante, o alvo emite luz (1,5 m), não pode ficar Invisível e TODAS as jogadas de ataque contra ele têm Vantagem!",
      up: "+1d6 Radiante por círculo acima do 2º."
    },
    {
      n: "Detectar Pensamentos", en: "Detect Thoughts", l: 2, s: "Adivinhação", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Uma peça de cobre", conc: true, save: "SAB", cls: ["bardo", "feiticeiro", "mago"],
      desc: "Lê pensamentos superficiais de criaturas a 9 m (ou sente mentes pensantes atrás de barreiras). Pode sondar mais fundo (TR de SAB para resistir e perceber a intrusão)."
    },
    {
      n: "Encontrar Montaria", en: "Find Steed", l: 2, s: "Conjuração", t: "1 Ação", r: "9 m", d: "Instantânea", c: "V, S",
      cls: ["paladino"],
      desc: "Reformulado 5.5e (1 Ação)! Invoca um Corcel Sobrenatural (Celestial, Feérico ou Corruptor) com estatísticas escaláveis pelo círculo, telepatia 1,5 km e poder especial (Cura, Teleporte ou Medo).",
      up: "CA, PV (5 + 10×círculo), dano e voo (4º+ círculo) escalam com o espaço gasto."
    },
    {
      n: "Escuridão", en: "Darkness", l: 2, s: "Evocação", t: "1 Ação", r: "18 m", d: "Conc., até 10 min", c: "V, M",
      mat: "Pelo de morcego e carvão", conc: true, cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Esfera de 4,5 m de escuridão mágica densa (bloqueia Visão no Escuro comum e dissipa luzes mágicas de até 2º círculo)."
    },
    {
      n: "Esfera Flamejante", en: "Flaming Sphere", l: 2, s: "Conjuração", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Esfera de cera e enxofre", conc: true, save: "DES", dmg: "2d6", dmgType: "Fogo", cls: ["druida", "feiticeiro", "mago"],
      desc: "Esfera de fogo de 1,5 m: criaturas que encerram o turno a 1,5 m fazem TR de DES (2d6 Fogo ou metade). Ação Bônus move até 9 m e atropela inimigos.",
      up: "+1d6 Fogo por círculo acima do 2º."
    },
    {
      n: "Espinho Mental", en: "Mind Spike", l: 2, s: "Adivinhação", t: "1 Ação", r: "36 m", d: "Conc., até 1 hora", c: "S",
      conc: true, save: "SAB", dmg: "3d8", dmgType: "Psíquico", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Espinho psíquico em 1 criatura visível: TR de SAB (3d8 Psíquico em falha, metade em sucesso). Em falha, você sempre sabe a localização dela e ela não pode se esconder de você.",
      up: "+1d8 Psíquico por círculo acima do 2º."
    },
    {
      n: "Flecha Ácida de Melf", en: "Melf's Acid Arrow", l: 2, s: "Evocação", t: "1 Ação", r: "27 m", d: "Instantânea", c: "V, S, M",
      mat: "Folha de ruibarbo em pó", atk: "distancia", dmg: "4d4", dmgType: "Ácido", cls: ["mago"],
      desc: "Dispara flecha verde ácida: 4d4 Ácido no acerto + 2d4 Ácido no final do próximo turno do alvo (metade do inicial se errar).",
      up: "+1d4 inicial e +1d4 no turno seguinte por círculo acima do 2º."
    },
    {
      n: "Força Fantasmagórica", en: "Phantasmal Force", l: 2, s: "Ilusão", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Um pouco de lã", conc: true, save: "INT", dmg: "2d8", dmgType: "Psíquico", cls: ["bardo", "feiticeiro", "mago"],
      desc: "Cria uma ilusão crível apenas na mente de 1 criatura (TR de INT). A vítima racionaliza a ilusão e pode sofrer 2d8 Psíquico/turno caso a ilusão a ataque."
    },
    {
      n: "Imobilizar Pessoa", en: "Hold Person", l: 2, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Um pequeno pedaço reto de ferro", conc: true, save: "SAB", cls: ["bardo", "bruxo", "clerigo", "druida", "feiticeiro", "mago"],
      desc: "1 Humanoide visível a 18 m faz TR de SAB ou fica PARALISADO (repete TR no fim de cada turno dele; acertos a 1,5 m são Críticos!).",
      up: "+1 Humanoide adicional por círculo acima do 2º."
    },
    {
      n: "Invisibilidade", en: "Invisibility", l: 2, s: "Ilusão", t: "1 Ação", r: "Toque", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Cílio envolto em goma-arábica", conc: true, cls: ["bardo", "bruxo", "feiticeiro", "mago", "artifice"],
      desc: "1 criatura tocada fica Invisível junto com tudo que veste/carrega. Termina imediatamente se o alvo realizar um ataque, causar dano ou conjurar uma magia.",
      up: "+1 criatura adicional por círculo acima do 2º."
    },
    {
      n: "Invocar Besta", en: "Summon Beast", l: 2, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Pena, tufo de pelo e cauda de peixe em bolota dourada (200 po)", conc: true, cls: ["druida", "patrulheiro"],
      desc: "Invoca um Espírito Bestial (Ar, Terra ou Água) obediente que age logo após seu turno, escalando PV, CA e número de ataques (⌊círculo/2⌋) conforme o espaço gasto.",
      up: "Escala atributos, PV (+5/círculo), dano e Multiataque em círculos pares."
    },
    {
      n: "Levitação", en: "Levitate", l: 2, s: "Transmutação", t: "1 Ação", r: "18 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Pequeno laço de couro ou fio dourado", conc: true, save: "CON", cls: ["feiticeiro", "mago", "artifice"],
      desc: "Ergue 1 criatura ou objeto (até 225 kg) a até 6 m do chão (TR de CON p/ involuntários), movendo verticalmente até 6 m por turno."
    },
    {
      n: "Localizar Objeto", en: "Locate Object", l: 2, s: "Adivinhação", t: "1 Ação", r: "Pessoal", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Galho bifurcado", conc: true, cls: ["bardo", "clerigo", "druida", "mago", "paladino", "patrulheiro"],
      desc: "Sente a direção exata de um objeto familiar específico (ou o mais próximo de um tipo) em até 300 metros, bloqueado apenas por chumbo."
    },
    {
      n: "Lufada de Vento", en: "Gust of Wind", l: 2, s: "Evocação", t: "1 Ação", r: "Pessoal (18 m)", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Uma semente de leguminosa", conc: true, save: "FOR", cls: ["druida", "feiticeiro", "mago", "patrulheiro"],
      desc: "Linha de 18 m × 3 m de vendaval: criaturas fazem TR de FOR ou são empurradas 4,5 m; avançar contra o vento custa o dobro do movimento; dissipa névoas e gases."
    },
    {
      n: "Marca da Punição", en: "Branding Smite", l: 2, s: "Evocação", t: "1 Ação Bônus", r: "Pessoal", d: "Conc., até 1 min", c: "V",
      conc: true, dmg: "2d6", dmgType: "Radiante", cls: ["paladino"],
      desc: "Logo após acertar com arma, causa +2d6 Radiante e marca o alvo com brilho astral (1,5 m de Penumbra), impedindo que fique Invisível pela duração.",
      up: "+1d6 Radiante por círculo acima do 2º."
    },
    {
      n: "Nublar", en: "Blur", l: 2, s: "Ilusão", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 min", c: "V",
      conc: true, cls: ["feiticeiro", "mago", "artifice"],
      desc: "Seu corpo se torna borrado e deslocado: qualquer criatura que dependa de visão (sem Percepção às Cegas ou Visão Verdadeira) tem Desvantagem em jogadas de ataque contra você."
    },
    {
      n: "Nuvem de Adagas", en: "Cloud of Daggers", l: 2, s: "Conjuração", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Uma lasca de vidro", conc: true, dmg: "4d4", dmgType: "Cortante", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Cubo de 1,5 m de lâminas giratórias (sem TR!): 4d4 Cortante ao entrar ou encerrar o turno lá. 5.5e: ação Magia move o cubo em até 9 m!",
      up: "+2d4 Cortante por círculo acima do 2º."
    },
    {
      n: "Oração Curativa", en: "Prayer of Healing", l: 2, s: "Abjuração", t: "10 Minutos", r: "9 m", d: "Instantânea", c: "V",
      heal: "2d8", cls: ["clerigo", "paladino"],
      desc: "Reformulado 5.5e! Até 5 criaturas a 9 m ganham os benefícios de um DESCANSO CURTO e ainda recuperam 2d8 PV extras (1× por Descanso Longo por alvo)!",
      up: "+1d8 PV extras por círculo acima do 2º."
    },
    {
      n: "Passo Nebuloso", en: "Misty Step", l: 2, s: "Conjuração", t: "1 Ação Bônus", r: "Pessoal", d: "Instantânea", c: "V",
      cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Brevemente envolto em bruma prateada, você se teletransporta até 9 metros para um espaço desocupado que possa ver."
    },
    {
      n: "Passos sem Pegadas", en: "Pass without Trace", l: 2, s: "Abjuração", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Cinzas de folha de visco", conc: true, cls: ["druida", "patrulheiro"],
      desc: "Véu de sombras e silêncio em 9 m ao seu redor: você e criaturas escolhidas ganham +10 em Furtividade e não deixam rastros não mágicos."
    },
    {
      n: "Patas de Aranha", en: "Spider Climb", l: 2, s: "Transmutação", t: "1 Ação", r: "Toque", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Gota de betume e uma aranha", conc: true, cls: ["bruxo", "feiticeiro", "mago", "artifice"],
      desc: "1 criatura tocada ganha Deslocamento de Escalada igual ao de caminhada e anda por paredes verticais e tetos com as mãos livres.",
      up: "+1 criatura adicional por círculo acima do 2º."
    },
    {
      n: "Pele de Árvore", en: "Barkskin", l: 2, s: "Transmutação", t: "1 Ação Bônus", r: "Toque", d: "1 hora", c: "V, S, M",
      mat: "Um punhado de casca de carvalho", cls: ["druida", "patrulheiro"],
      desc: "Reformulado 5.5e (Ação Bônus e SEM Concentração!): a CA do alvo tocado não pode ser inferior a 17 por 1 hora!"
    },
    {
      n: "Raio Ardente", en: "Scorching Ray", l: 2, s: "Evocação", t: "1 Ação", r: "36 m", d: "Instantânea", c: "V, S",
      atk: "distancia", dmg: "2d6", dmgType: "Fogo", cls: ["feiticeiro", "mago"],
      desc: "Cria 3 raios de fogo independentes (ataque mágico à distância cada; 2d6 Fogo por raio) contra um ou vários alvos a até 36 m.",
      up: "+1 raio adicional (2d6 Fogo) por círculo acima do 2º."
    },
    {
      n: "Raio do Enfraquecimento", en: "Ray of Enfeeblement", l: 2, s: "Necromancia", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "CON", cls: ["bruxo", "mago"],
      desc: "Reformulado 5.5e! Feixe negro força TR de CON: em falha, alvo tem Desvantagem em testes/ataques de FOR e causa apenas METADE do dano com armas (repete TR no fim do turno)."
    },
    {
      n: "Raio Lunar", en: "Moonbeam", l: 2, s: "Evocação", t: "1 Ação", r: "36 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Folha de planta lunar", conc: true, save: "CON", dmg: "2d10", dmgType: "Radiante", cls: ["druida"],
      desc: "Cilindro de luz prateada (1,5 m raio × 12 m): criaturas fazem TR de CON (metamorfos têm Desvantagem e revertem à forma real), sofrendo 2d10 Radiante ou metade. Ação move até 18 m.",
      up: "+1d10 Radiante por círculo acima do 2º."
    },
    {
      n: "Reflexos", en: "Mirror Image", l: 2, s: "Ilusão", t: "1 Ação", r: "Pessoal", d: "1 min", c: "V, S",
      cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Sem Concentração! Cria 3 duplicatas ilusórias ao seu redor. Na 5.5e, sempre que um ataque ACERTAR você, role 1d6 para cada duplicata: 3+ redireciona o golpe e destrói 1 duplicata!"
    },
    {
      n: "Restauração Menor", en: "Lesser Restoration", l: 2, s: "Abjuração", t: "1 Ação Bônus", r: "Toque", d: "Instantânea", c: "V, S",
      cls: ["bardo", "clerigo", "druida", "paladino", "patrulheiro", "artifice"],
      desc: "Reformulado 5.5e (Ação Bônus)! Toca 1 criatura para encerrar imediatamente Cego, Envenenado, Paralisado ou Surdo."
    },
    {
      n: "Silêncio", en: "Silence", l: 2, s: "Ilusão", t: "1 Ação", r: "36 m", d: "Conc., até 10 min", c: "V, S",
      conc: true, rit: true, cls: ["bardo", "clerigo", "patrulheiro"],
      desc: "Esfera de 6 m de raio de silêncio absoluto: criaturas dentro ficam Surdas, imunes a dano Trovejante e NÃO podem conjurar magias com componente Verbal (V)."
    },
    {
      n: "Sopro do Dragão", en: "Dragon's Breath", l: 2, s: "Transmutação", t: "1 Ação Bônus", r: "Toque", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Uma pimenta picante", conc: true, save: "DES", dmg: "3d6", dmgType: "Fogo", cls: ["feiticeiro", "mago"],
      desc: "Concede a 1 criatura voluntária (até seu Familiar!) a ação de soprar um cone de 4,5 m de Ácido, Elétrico, Fogo, Frio ou Veneno (TR DES: 3d6 em falha, metade em sucesso).",
      up: "+1d6 de dano por círculo acima do 2º."
    },
    {
      n: "Sugestão", en: "Suggestion", l: 2, s: "Encantamento", t: "1 Ação", r: "9 m", d: "Conc., até 8 horas", c: "V, M",
      mat: "Gota de mel", conc: true, save: "SAB", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Propõe uma ação realizável em até 25 palavras (que não cause dano óbvio ao alvo): em falha no TR de SAB, o alvo fica Enfeitiçado e cumpre a sugestão pela duração."
    },
    {
      n: "Teia", en: "Web", l: 2, s: "Conjuração", t: "1 Ação", r: "18 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Um pouco de teia de aranha", conc: true, save: "DES", cls: ["feiticeiro", "mago", "artifice"],
      desc: "Cubo de 6 m de teias pegajosas (Terreno Difícil e levemente obscurecido): criaturas fazem TR de DES ou ficam Impedidas. Inflamável (2d4 Fogo ao queimar)."
    },
    {
      n: "Tranca Arcana", en: "Arcane Lock", l: 2, s: "Abjuração", t: "1 Ação", r: "Toque", d: "Até ser dissipada", c: "V, S, M",
      mat: "Pó de ouro de 25 po (consumido)", cls: ["mago", "artifice"],
      desc: "Sela magicamente 1 porta, janela, baú ou portão (+10 na CD para arrombar ou abrir com Ferramentas de Ladrão); você define quem pode abrir normalmente ou uma senha."
    },
    {
      n: "Ver o Invisível", en: "See Invisibility", l: 2, s: "Adivinhação", t: "1 Ação", r: "Pessoal", d: "1 hora", c: "V, S, M",
      mat: "Pitada de talco", cls: ["bardo", "feiticeiro", "mago", "artifice"],
      desc: "Sem Concentração! Você enxerga criaturas e objetos Invisíveis normalmente e vê dentro do Plano Etéreo por 1 hora."
    },
    {
      n: "Vínculo Protetor", en: "Warding Bond", l: 2, s: "Abjuração", t: "1 Ação", r: "Toque", d: "1 hora", c: "V, S, M",
      mat: "Par de anéis de platina (50 po cada)", cls: ["clerigo", "paladino"],
      desc: "Sem Concentração! Enquanto ficar a até 18 m do aliado tocado, ele ganha +1 na CA, +1 em todos os TR e Resistência a TODOS os danos — mas você sofre o mesmo dano que ele receber."
    },
    {
      n: "Zona da Verdade", en: "Zone of Truth", l: 2, s: "Encantamento", t: "1 Ação", r: "18 m", d: "10 min", c: "V, S",
      save: "CAR", cls: ["bardo", "clerigo", "paladino"],
      desc: "Esfera de 4,5 m de raio: criaturas na área fazem TR de CAR; em falha não conseguem proferir mentiras deliberadas (você sabe quem passou ou falhou no TR)."
    },
    {
      n: "Passo nas Sombras (Lâmina Sombria)", en: "Shadow Blade", l: 2, s: "Ilusão", t: "1 Ação Bônus", r: "Pessoal", d: "Conc., até 1 min", c: "V, S",
      conc: true, dmg: "2d8", dmgType: "Psíquico", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Tece uma espada de sombras (Acuidade, Leve, Arremesso 6/18) que causa 2d8 Psíquico e concede Vantagem nos ataques contra alvos em Penumbra ou Escuridão.",
      up: "3º–4º: 3d8; 5º–6º: 4d8; 7º+: 5d8 Psíquico."
    }
  ]);
})(window);
