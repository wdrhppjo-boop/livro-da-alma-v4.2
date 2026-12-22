/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 53: MAGIAS DE 1º CÍRCULO (PHB 2024)
   Arquivo: data/magias/circulo-1.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo: 54 Magias de 1º Círculo oficiais 5.5e (incluindo Destruição Divina,
             Curar Ferimentos 2d8, Palavra Curativa 2d4, Orbe Cromático, etc.).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerSpellPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue motor-magias.js antes de circulo-1.js.");
    return;
  }

  global.LIVRO_ALMA_MAGIAS.registerSpellPack("1º Círculo (5.5e)", [
    {
      n: "Absorver Elementos", en: "Absorb Elements", l: 1, s: "Abjuração", t: "1 Reação", r: "Pessoal", d: "1 rodada", c: "S",
      dmg: "1d6", dmgType: "Energia", cls: ["druida", "feiticeiro", "mago", "patrulheiro", "artifice"],
      desc: "Reação ao sofrer dano de Ácido, Elétrico, Fogo, Frio ou Trovejante: ganha Resistência àquele tipo até o início do próximo turno e seu próximo acerto CaC causa +1d6 daquele elemento.",
      up: "+1d6 de dano extra por círculo acima do 1º."
    },
    {
      n: "Alarme", en: "Alarm", l: 1, s: "Abjuração", t: "1 Minuto", r: "9 m", d: "8 horas", c: "V, S, M",
      mat: "Um sino pequeno e fio de prata", rit: true, cls: ["mago", "patrulheiro", "artifice"],
      desc: "Protege um cubo de 6 m contra intrusões. Alerta mental (1,5 km, acorda você) ou sonoro (sino audível a 18 m) quando criatura não autorizada entra na área."
    },
    {
      n: "Amizade Animal", en: "Animal Friendship", l: 1, s: "Encantamento", t: "1 Ação", r: "9 m", d: "24 horas", c: "V, S, M",
      mat: "Um pedaço de comida", save: "SAB", cls: ["bardo", "druida", "patrulheiro"],
      desc: "Convence 1 Besta visível a 9 m de suas boas intenções: em falha no TR de SAB, fica Enfeitiçada por 24 horas.",
      up: "+1 Besta adicional por círculo acima do 1º."
    },
    {
      n: "Área Escorregadia", en: "Grease", l: 1, s: "Conjuração", t: "1 Ação", r: "18 m", d: "1 min", c: "V, S, M",
      mat: "Um pouco de gordura ou manteiga", save: "DES", cls: ["feiticeiro", "mago", "artifice"],
      desc: "Cobre um quadrado de 3 m com graxa (Terreno Difícil). Criaturas na área ao conjurar, ao entrar ou ao encerrar o turno lá fazem TR de DES ou caem Caídas."
    },
    {
      n: "Armadura Arcana", en: "Mage Armor", l: 1, s: "Abjuração", t: "1 Ação", r: "Toque", d: "8 horas", c: "V, S, M",
      mat: "Um pedaço de couro curtido", cls: ["feiticeiro", "mago"],
      desc: "Toca 1 criatura voluntária sem armadura: a CA base dela passa a ser 13 + modificador de Destreza por 8 horas."
    },
    {
      n: "Armadura de Agathys", en: "Armor of Agathys", l: 1, s: "Abjuração", t: "1 Ação Bônus", r: "Pessoal", d: "1 hora", c: "V, S, M",
      mat: "Um caco de vidro azul", dmg: "5", dmgType: "Frio", cls: ["bruxo"],
      desc: "Reformulado 5.5e (Ação Bônus)! Recebe 5 PV Temporários; enquanto mantiver PV Temporários, quem acertar você em CaC sofre 5 de dano de Frio.",
      up: "+5 PV Temporários e +5 dano de Frio por círculo acima do 1º."
    },
    {
      n: "Bênção", en: "Bless", l: 1, s: "Encantamento", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Símbolo sagrado de 5+ po", conc: true, cls: ["clerigo", "paladino"],
      desc: "Abençoa até 3 criaturas a 9 m: sempre que um alvo fizer jogada de ataque ou Teste de Resistência, rola 1d4 e soma ao resultado.",
      up: "+1 criatura adicional por círculo acima do 1º."
    },
    {
      n: "Bom Fruto", en: "Goodberry", l: 1, s: "Conjuração", t: "1 Ação", r: "Pessoal", d: "24 horas", c: "V, S, M",
      mat: "Um ramo de visco", cls: ["druida", "patrulheiro"],
      desc: "Cria até 10 frutinhas mágicas em sua mão. Comer 1 frutinha (Ação Bônus) restaura 1 PV e fornece sustento alimentar para 1 dia inteiro."
    },
    {
      n: "Braços de Hadar", en: "Arms of Hadar", l: 1, s: "Conjuração", t: "1 Ação", r: "Pessoal (3 m)", d: "Instantânea", c: "V, S",
      save: "FOR", dmg: "2d6", dmgType: "Necrótico", cls: ["bruxo"],
      desc: "Tentáculos sombrios irrompem em Emanação de 3 m: criaturas na área fazem TR de FOR, sofrendo 2d6 Necrótico e perdendo Reações até o próximo turno em falha (metade em sucesso).",
      up: "+1d6 Necrótico por círculo acima do 1º."
    },
    {
      n: "Bruxaria", en: "Hex", l: 1, s: "Encantamento", t: "1 Ação Bônus", r: "27 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Olho petrificado de salamandra", conc: true, dmg: "1d6", dmgType: "Necrótico", cls: ["bruxo"],
      desc: "Amaldiçoa 1 criatura visível: sempre que acertar um ataque nela, causa +1d6 Necrótico e ela tem Desvantagem em testes de 1 atributo escolhido. Ação Bônus transfere se o alvo cair a 0 PV.",
      up: "2º+: até 8h; 5º+: até 24h."
    },
    {
      n: "Comando", en: "Command", l: 1, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V",
      save: "SAB", cls: ["bardo", "clerigo", "paladino"],
      desc: "Profere uma ordem de 1 palavra (Aproximar, Largar, Fugir, Cair ou Parar). Em falha no TR de SAB, o alvo obedece no próximo turno dele.",
      up: "+1 alvo adicional por círculo acima do 1º."
    },
    {
      n: "Compreender Idiomas", en: "Comprehend Languages", l: 1, s: "Adivinhação", t: "1 Ação", r: "Pessoal", d: "1 hora", c: "V, S, M",
      mat: "Pitada de fuligem e sal", rit: true, cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Você entende o significado literal de qualquer idioma falado que ouvir ou idioma escrito que tocar (1 min por página; não decifra cifras secretas)."
    },
    {
      n: "Constrição", en: "Entangle", l: 1, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "FOR", cls: ["druida", "patrulheiro"],
      desc: "Raízes e vinhas brotam em quadrado de 6 m (Terreno Difícil). Criaturas na área ao conjurar fazem TR de FOR ou ficam Impedidas (podem gastar Ação em teste de Atletismo/FOR para escapar)."
    },
    {
      n: "Convocar Familiar", en: "Find Familiar", l: 1, s: "Conjuração", t: "1 Hora", r: "3 m", d: "Instantânea", c: "V, S, M",
      mat: "10 po de carvão, incenso e ervas em braseiro (consumido)", rit: true, cls: ["mago"],
      desc: "Invoca um espírito (Celestial, Feérico ou Corruptor) na forma de animal ND 0 (Coruja, Gato, Corvo, Morcego, etc.) com telepatia a 30 m e capacidade de entregar magias de Toque."
    },
    {
      n: "Criar ou Destruir Água", en: "Create or Destroy Water", l: 1, s: "Transmutação", t: "1 Ação", r: "9 m", d: "Instantânea", c: "V, S, M",
      mat: "Uma mistura de água e areia", cls: ["clerigo", "druida"],
      desc: "Cria até 40 litros de água limpa (ou chuva em cubo de 9 m que apaga chamas) OU destrói até 40 litros de água / dissipa neblina em cubo de 9 m.",
      up: "+40 litros ou +1,5 m de cubo por círculo acima do 1º."
    },
    {
      n: "Curar Ferimentos", en: "Cure Wounds", l: 1, s: "Abjuração", t: "1 Ação", r: "Toque", d: "Instantânea", c: "V, S",
      heal: "2d8", cls: ["bardo", "clerigo", "druida", "paladino", "patrulheiro", "artifice"],
      desc: "Reformulado 5.5e (dobrado)! Toca 1 criatura para restaurar 2d8 + seu modificador de atributo de conjuração em Pontos de Vida.",
      up: "+2d8 de cura por círculo acima do 1º!"
    },
    {
      n: "Destruição Ardente", en: "Searing Smite", l: 1, s: "Evocação", t: "1 Ação Bônus", r: "Pessoal", d: "1 min", c: "V",
      save: "CON", dmg: "1d6", dmgType: "Fogo", cls: ["paladino"],
      desc: "5.5e (sem Concentração!): logo após acertar CaC/Desarmado, causa +1d6 Fogo e incendeia o alvo (1d6 Fogo no início de cada turno dele até passar em TR de CON).",
      up: "+1d6 inicial e +1d6 por turno para cada círculo acima do 1º."
    },
    {
      n: "Destruição Divina", en: "Divine Smite", l: 1, s: "Evocação", t: "1 Ação Bônus", r: "Pessoal", d: "Instantânea", c: "V",
      dmg: "2d8", dmgType: "Radiante", cls: ["paladino"],
      desc: "Magia assinatura do Paladino 5.5e! Lançada como Ação Bônus imediatamente após acertar com arma CaC ou Ataque Desarmado: causa +2d8 Radiante (+1d8 extra se o alvo for Corruptor ou Morto-Vivo).",
      up: "+1d8 Radiante por círculo acima do 1º."
    },
    {
      n: "Destruição Iracunda", en: "Wrathful Smite", l: 1, s: "Necromancia", t: "1 Ação Bônus", r: "Pessoal", d: "1 min", c: "V",
      save: "SAB", dmg: "1d6", dmgType: "Necrótico", cls: ["paladino"],
      desc: "5.5e (sem Concentração!): logo após acertar CaC/Desarmado, causa +1d6 Necrótico e força TR de SAB ou o alvo fica Amedrontado de você (repete TR no fim do turno dele).",
      up: "+1d6 Necrótico por círculo acima do 1º."
    },
    {
      n: "Destruição Trovejante", en: "Thunderous Smite", l: 1, s: "Evocação", t: "1 Ação Bônus", r: "Pessoal", d: "Instantânea", c: "V",
      save: "FOR", dmg: "2d6", dmgType: "Trovejante", cls: ["paladino"],
      desc: "Logo após acertar CaC/Desarmado, golpe estronda (audível a 90 m): causa +2d6 Trovejante e força TR de FOR ou empurra o alvo 3 m e derruba Caído.",
      up: "+1d6 Trovejante por círculo acima do 1º."
    },
    {
      n: "Detectar Magia", en: "Detect Magic", l: 1, s: "Adivinhação", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 10 min", c: "V, S",
      conc: true, rit: true, cls: ["bardo", "bruxo", "clerigo", "druida", "feiticeiro", "mago", "paladino", "patrulheiro", "artifice"],
      desc: "Sente a presença de magia a até 9 m. Com uma ação Magia, vê auras tênues em criaturas/objetos visíveis e identifica a Escola de Magia."
    },
    {
      n: "Detectar o Bem e o Mal", en: "Detect Evil and Good", l: 1, s: "Adivinhação", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 10 min", c: "V, S",
      conc: true, cls: ["clerigo", "paladino"],
      desc: "Detecta a localização de Aberrações, Celestiais, Elementais, Feéricos, Corruptores e Mortos-Vivos a até 9 m, além de locais consagrados ou profanados."
    },
    {
      n: "Detectar Veneno e Doença", en: "Detect Poison and Disease", l: 1, s: "Adivinhação", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Uma folha de teixo", conc: true, rit: true, cls: ["clerigo", "druida", "paladino", "patrulheiro"],
      desc: "Sente a presença e localização de venenos, criaturas venenosas e contágios mágicos a até 9 m, identificando o tipo de cada um."
    },
    {
      n: "Disco Flutuante de Tenser", en: "Tenser's Floating Disk", l: 1, s: "Conjuração", t: "1 Ação", r: "9 m", d: "1 hora", c: "V, S, M",
      mat: "Uma gota de mercúrio", rit: true, cls: ["mago"],
      desc: "Cria um disco horizontal de energia (90 cm de diâmetro, flutua a 90 cm do chão) que carrega até 225 kg e segue você a até 6 m."
    },
    {
      n: "Disfarçar-se", en: "Disguise Self", l: 1, s: "Ilusão", t: "1 Ação", r: "Pessoal", d: "1 hora", c: "V, S",
      cls: ["bardo", "feiticeiro", "mago", "artifice"],
      desc: "Altera ilusoriamente sua aparência, vestes e altura (±30 cm) por 1 hora. Inspeção física revela a ilusão; ação Estudar (Investigação vs sua CD) também a identifica."
    },
    {
      n: "Enfeitiçar Pessoa", en: "Charm Person", l: 1, s: "Encantamento", t: "1 Ação", r: "9 m", d: "1 hora", c: "V, S",
      save: "SAB", cls: ["bardo", "bruxo", "druida", "feiticeiro", "mago"],
      desc: "1 Humanoide visível faz TR de SAB (com Vantagem se você ou aliados estiverem lutando contra ele). Em falha, fica Enfeitiçado por 1 hora considerando você um conhecido amigável.",
      up: "+1 Humanoide adicional por círculo acima do 1º."
    },
    {
      n: "Escrita Ilusória", en: "Illusory Script", l: 1, s: "Ilusão", t: "1 Minuto", r: "Toque", d: "10 dias", c: "S, M",
      mat: "Tinta à base de chumbo (10 po, consumida)", rit: true, cls: ["bardo", "bruxo", "mago"],
      desc: "Escreve uma mensagem que só você e criaturas designadas conseguem ler; para os demais parece outro texto ou escrita indecifrável."
    },
    {
      n: "Escudo Arcano", en: "Shield", l: 1, s: "Abjuração", t: "1 Reação", r: "Pessoal", d: "1 rodada", c: "V, S",
      cls: ["feiticeiro", "mago"],
      desc: "Reação ao ser atingido por um ataque ou alvejado por Mísseis Mágicos: soma +5 na CA até o início do seu próximo turno (inclusive contra o ataque gatilho) e anula Mísseis Mágicos!"
    },
    {
      n: "Escudo da Fé", en: "Shield of Faith", l: 1, s: "Abjuração", t: "1 Ação Bônus", r: "18 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Um pergaminho com texto sagrado", conc: true, cls: ["clerigo", "paladino"],
      desc: "Um campo cintilante envolve 1 criatura à sua escolha a até 18 m, concedendo +2 na Classe de Armadura pela duração."
    },
    {
      n: "Faca de Gelo", en: "Ice Knife", l: 1, s: "Conjuração", t: "1 Ação", r: "18 m", d: "Instantânea", c: "S, M",
      mat: "Uma gota de água ou pedaço de gelo", atk: "distancia", save: "DES", dmg: "1d10", dmgType: "Perfurante", cls: ["druida", "feiticeiro", "mago"],
      desc: "Arremessa uma adaga de gelo (1d10 Perfurante em acerto). Acertando ou errando, explode em 1,5 m: alvo e adjacentes fazem TR de DES ou sofrem 2d6 de Frio.",
      up: "+1d6 de Frio na explosão por círculo acima do 1º."
    },
    {
      n: "Falar com Animais", en: "Speak with Animals", l: 1, s: "Adivinhação", t: "1 Ação", r: "Pessoal", d: "10 min", c: "V, S",
      rit: true, cls: ["bardo", "bruxo", "druida", "patrulheiro"],
      desc: "Você compreende e se comunica verbalmente com Bestas por 10 minutos, podendo obter informações sobre o ambiente e criaturas recentes."
    },
    {
      n: "Fogo das Fadas", en: "Faerie Fire", l: 1, s: "Evocação", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V",
      conc: true, save: "DES", cls: ["bardo", "druida", "artifice"],
      desc: "Objetos e criaturas em cubo de 6 m fazem TR de DES: em falha brilham com luz colorida (Penumbra 3 m), não podem ficar Invisíveis e TODAS as jogadas de ataque contra elas têm Vantagem!"
    },
    {
      n: "Golpe Constritor", en: "Ensnaring Strike", l: 1, s: "Conjuração", t: "1 Ação Bônus", r: "Pessoal", d: "Conc., até 1 min", c: "V",
      conc: true, save: "FOR", dmg: "1d6", dmgType: "Perfurante", cls: ["patrulheiro"],
      desc: "5.5e! Lançada logo após acertar com arma: vinhas espinhosas prendem o alvo (TR FOR; Grande+ tem Vantagem) deixando-o Impedido e causando 1d6 Perfurante no início de cada turno dele.",
      up: "+1d6 Perfurante por círculo acima do 1º."
    },
    {
      n: "Heroísmo", en: "Heroism", l: 1, s: "Encantamento", t: "1 Ação", r: "Toque", d: "Conc., até 1 min", c: "V, S",
      conc: true, cls: ["bardo", "paladino"],
      desc: "1 criatura voluntária fica imune à condição Amedrontado e ganha PV Temporários iguais ao seu modificador de conjuração no início de cada turno dela.",
      up: "+1 criatura adicional por círculo acima do 1º."
    },
    {
      n: "Identificação", en: "Identify", l: 1, s: "Adivinhação", t: "1 Minuto", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Uma pérola de 100+ po e pena de coruja", rit: true, cls: ["bardo", "mago", "artifice"],
      desc: "Toca um objeto mágico para descobrir todas as suas propriedades, cargas, sintonização e magias ativas (ou toca uma criatura para ver quais magias a afetam)."
    },
    {
      n: "Imagem Silenciosa", en: "Silent Image", l: 1, s: "Ilusão", t: "1 Ação", r: "18 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Um pouco de lã", conc: true, cls: ["bardo", "feiticeiro", "mago"],
      desc: "Cria uma imagem visual (sem som nem cheiro) de um objeto, criatura ou fenômeno de até cubo de 4,5 m, podendo animá-la e movê-la com sua Ação."
    },
    {
      n: "Infligir Ferimentos", en: "Inflict Wounds", l: 1, s: "Necromancia", t: "1 Ação", r: "Toque", d: "Instantânea", c: "V, S",
      save: "CON", dmg: "2d10", dmgType: "Necrótico", cls: ["clerigo"],
      desc: "Reformulado 5.5e! Criatura tocada faz TR de CON: sofre 2d10 Necrótico em falha ou metade em sucesso.",
      up: "+1d10 Necrótico por círculo acima do 1º."
    },
    {
      n: "Leque Cromático", en: "Color Spray", l: 1, s: "Ilusão", t: "1 Ação", r: "Pessoal (4,5 m)", d: "Instantânea", c: "V, S, M",
      mat: "Pitada de areia colorida", save: "CON", cls: ["bardo", "feiticeiro", "mago"],
      desc: "Reformulado 5.5e! Cone de 4,5 m de luzes ofuscantes: criaturas na área fazem TR de CON ou ficam Cegas até o final do seu próximo turno."
    },
    {
      n: "Mãos Flamejantes", en: "Burning Hands", l: 1, s: "Evocação", t: "1 Ação", r: "Pessoal (4,5 m)", d: "Instantânea", c: "V, S",
      save: "DES", dmg: "3d6", dmgType: "Fogo", cls: ["feiticeiro", "mago"],
      desc: "Cone de 4,5 m de chamas irrompe dos seus dedos: criaturas fazem TR de DES, sofrendo 3d6 Fogo em falha (metade em sucesso). Incendeia objetos inflamáveis.",
      up: "+1d6 Fogo por círculo acima do 1º."
    },
    {
      n: "Marca do Caçador", en: "Hunter's Mark", l: 1, s: "Adivinhação", t: "1 Ação Bônus", r: "27 m", d: "Conc., até 1 hora", c: "V",
      conc: true, dmg: "1d6", dmgType: "Energia", cls: ["patrulheiro"],
      desc: "Marca 1 criatura visível como sua presa: sempre que acertar um ataque com arma nela, causa +1d6 de dano de Energia e tem Vantagem em Percepção e Sobrevivência para rastreá-la. Ação Bônus move a marca se cair a 0 PV.",
      up: "3º–4º: até 8h; 5º+: até 24h."
    },
    {
      n: "Mísseis Mágicos", en: "Magic Missile", l: 1, s: "Evocação", t: "1 Ação", r: "36 m", d: "Instantânea", c: "V, S",
      dmg: "3d4+3", dmgType: "Energia", cls: ["feiticeiro", "mago"],
      desc: "Cria 3 dardos brilhantes de Energia que ACERTAM AUTOMATICAMENTE alvos visíveis à sua escolha (1d4+1 Energia cada, simultâneos).",
      up: "+1 dardo adicional (1d4+1) por círculo acima do 1º."
    },
    {
      n: "Névoa Obscurecente", en: "Fog Cloud", l: 1, s: "Conjuração", t: "1 Ação", r: "36 m", d: "Conc., até 1 hora", c: "V, S",
      conc: true, cls: ["druida", "feiticeiro", "mago", "patrulheiro"],
      desc: "Cria esfera de neblina densa de 6 m de raio (Área Fortemente Obscurecida).",
      up: "+6 m de raio por círculo acima do 1º."
    },
    {
      n: "Onda Trovejante", en: "Thunderwave", l: 1, s: "Evocação", t: "1 Ação", r: "Pessoal (4,5 m)", d: "Instantânea", c: "V, S",
      save: "CON", dmg: "2d8", dmgType: "Trovejante", cls: ["bardo", "druida", "feiticeiro", "mago"],
      desc: "Cubo de 4,5 m de força sonora (audível a 90 m): criaturas fazem TR de CON, sofrendo 2d8 Trovejante e sendo empurradas 3 m em falha (metade e sem empurrão em sucesso).",
      up: "+1d8 Trovejante por círculo acima do 1º."
    },
    {
      n: "Orbe Cromático", en: "Chromatic Orb", l: 1, s: "Evocação", t: "1 Ação", r: "27 m", d: "Instantânea", c: "V, S, M",
      mat: "Um diamante de 50+ po", atk: "distancia", dmg: "3d8", dmgType: "Energia", cls: ["feiticeiro", "mago"],
      desc: "Escolhe Ácido, Elétrico, Fogo, Frio, Trovejante ou Veneno: ataque mágico à distância causando 3d8. Regra 5.5e: se dois ou mais d8 rolarem o mesmo número, o orbe salta para outro alvo a até 9 m!",
      up: "+1d8 e +1 salto possível por círculo acima do 1º."
    },
    {
      n: "Palavra Curativa", en: "Healing Word", l: 1, s: "Abjuração", t: "1 Ação Bônus", r: "18 m", d: "Instantânea", c: "V",
      heal: "2d4", cls: ["bardo", "clerigo", "druida"],
      desc: "Reformulado 5.5e (dobrado)! 1 criatura visível a até 18 m recupera 2d4 + seu modificador de conjuração em Pontos de Vida.",
      up: "+2d4 de cura por círculo acima do 1º!"
    },
    {
      n: "Passos Longos", en: "Longstrider", l: 1, s: "Transmutação", t: "1 Ação", r: "Toque", d: "1 hora", c: "V, S, M",
      mat: "Uma pitada de terra", cls: ["bardo", "druida", "mago", "patrulheiro", "artifice"],
      desc: "Toca 1 criatura voluntária: o deslocamento dela aumenta em +3 metros por 1 hora (sem Concentração!).",
      up: "+1 criatura adicional por círculo acima do 1º."
    },
    {
      n: "Perdição", en: "Bane", l: 1, s: "Encantamento", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Uma gota de sangue", conc: true, save: "CAR", cls: ["bardo", "bruxo", "clerigo"],
      desc: "Até 3 criaturas a 9 m fazem TR de CAR: em falha, subtraem 1d4 de todas as jogadas de ataque e Testes de Resistência pela duração.",
      up: "+1 criatura adicional por círculo acima do 1º."
    },
    {
      n: "Proteção contra o Bem e o Mal", en: "Protection from Evil and Good", l: 1, s: "Abjuração", t: "1 Ação", r: "Toque", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Frasco de água benta de 25 po (consumido)", conc: true, cls: ["bruxo", "clerigo", "druida", "mago", "paladino"],
      desc: "Protege 1 criatura voluntária contra Aberrações, Celestiais, Elementais, Feéricos, Corruptores e Mortos-Vivos: ataques deles têm Desvantagem e o alvo não pode ser Amedrontado, Enfeitiçado nem possuído por eles."
    },
    {
      n: "Purificar Alimentos e Bebidas", en: "Purify Food and Drink", l: 1, s: "Transmutação", t: "1 Ação", r: "3 m", d: "Instantânea", c: "V, S",
      rit: true, cls: ["clerigo", "druida", "paladino", "artifice"],
      desc: "Remove todos os venenos, toxinas e podridão de alimentos e bebidas não mágicos em esfera de 1,5 m de raio."
    },
    {
      n: "Queda Suave", en: "Feather Fall", l: 1, s: "Transmutação", t: "1 Reação", r: "18 m", d: "1 min", c: "V, M",
      mat: "Uma pena pequena", cls: ["bardo", "feiticeiro", "mago", "artifice"],
      desc: "Reação quando você ou até 5 criaturas a 18 m estiverem caindo: a queda desacelera para 18 m/rodada e aterrissam de pé sofrendo 0 de dano de queda."
    },
    {
      n: "Raio Adoecente", en: "Ray of Sickness", l: 1, s: "Necromancia", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      atk: "distancia", dmg: "2d8", dmgType: "Veneno", cls: ["feiticeiro", "mago"],
      desc: "Reformulado 5.5e! Ataque mágico à distância: causa 2d8 de Veneno e o alvo fica Envenenado automaticamente até o fim do seu próximo turno!",
      up: "+1d8 de Veneno por círculo acima do 1º."
    },
    {
      n: "Raio de Bruxa", en: "Witch Bolt", l: 1, s: "Evocação", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Um galho atingido por raio", conc: true, atk: "distancia", dmg: "2d12", dmgType: "Elétrico", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Reformulado 5.5e! Raio azul (18 m): causa 2d12 Elétrico em acerto (metade mesmo errando no arco inicial!). Nos turnos seguintes, gaste Ação Bônus para causar 1d12 Elétrico automático.",
      up: "+1d12 no impacto inicial por círculo acima do 1º."
    },
    {
      n: "Raio Guiador", en: "Guiding Bolt", l: 1, s: "Evocação", t: "1 Ação", r: "36 m", d: "1 rodada", c: "V, S",
      atk: "distancia", dmg: "4d6", dmgType: "Radiante", cls: ["clerigo"],
      desc: "Feixe de luz mística (36 m): causa 4d6 Radiante e o alvo fica envolto em brilho — a próxima jogada de ataque feita contra ele antes do fim do seu próximo turno tem Vantagem!",
      up: "+1d6 Radiante por círculo acima do 1º."
    },
    {
      n: "Recuo Acelerado", en: "Expeditious Retreat", l: 1, s: "Transmutação", t: "1 Ação Bônus", r: "Pessoal", d: "Conc., até 10 min", c: "V, S",
      conc: true, cls: ["bruxo", "feiticeiro", "mago", "artifice"],
      desc: "Ao conjurar e como Ação Bônus em cada turno seu pela duração, você pode realizar a ação Disparada."
    },
    {
      n: "Repreensão Infernal", en: "Hellish Rebuke", l: 1, s: "Evocação", t: "1 Reação", r: "18 m", d: "Instantânea", c: "V, S",
      save: "DES", dmg: "2d10", dmgType: "Fogo", cls: ["bruxo"],
      desc: "Reação ao sofrer dano de uma criatura visível a até 18 m: chamas infernais a envolvem (TR de DES: 2d10 Fogo em falha, metade em sucesso).",
      up: "+1d10 Fogo por círculo acima do 1º."
    },
    {
      n: "Risada Histérica de Tasha", en: "Tasha's Hideous Laughter", l: 1, s: "Encantamento", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Torta pequena e uma pena", conc: true, save: "SAB", cls: ["bardo", "bruxo", "mago"],
      desc: "1 criatura visível a 9 m faz TR de SAB ou cai Caída e Incapacitada rindo descontroladamente (repete TR no fim do turno e com Vantagem sempre que sofrer dano).",
      up: "+1 alvo adicional por círculo acima do 1º."
    },
    {
      n: "Salto", en: "Jump", l: 1, s: "Transmutação", t: "1 Ação Bônus", r: "Toque", d: "1 min", c: "V, S, M",
      mat: "Perna traseira de gafanhoto", cls: ["druida", "feiticeiro", "mago", "patrulheiro", "artifice"],
      desc: "Reformulado 5.5e (Ação Bônus)! 1× por turno, a criatura tocada pode saltar até 9 metros gastando apenas 3 metros do seu deslocamento.",
      up: "+1 criatura adicional por círculo acima do 1º."
    },
    {
      n: "Santuário", en: "Sanctuary", l: 1, s: "Abjuração", t: "1 Ação Bônus", r: "9 m", d: "1 min", c: "V, S, M",
      mat: "Um pequeno espelho de prata", save: "SAB", cls: ["clerigo", "artifice"],
      desc: "Protege 1 criatura a 9 m: quem tentar atacá-la ou alvejá-la com magia prejudicial precisa passar em TR de SAB ou escolher outro alvo/perder o ataque. Encerra se o protegido atacar ou causar dano."
    },
    {
      n: "Saraivada de Espinhos", en: "Hail of Thorns", l: 1, s: "Conjuração", t: "1 Ação Bônus", r: "Pessoal", d: "Instantânea", c: "V",
      save: "DES", dmg: "1d10", dmgType: "Perfurante", cls: ["patrulheiro"],
      desc: "5.5e (sem Concentração!): logo após acertar um ataque à distância com arma, chuva de espinhos explode em 1,5 m ao redor do alvo (TR DES: 1d10 Perfurante em falha, metade em sucesso).",
      up: "+1d10 Perfurante por círculo acima do 1º."
    },
    {
      n: "Servo Invisível", en: "Unseen Servant", l: 1, s: "Conjuração", t: "1 Ação", r: "18 m", d: "1 hora", c: "V, S, M",
      mat: "Barbante e lasca de madeira", rit: true, cls: ["bardo", "bruxo", "mago"],
      desc: "Cria uma força invisível sem mente (CA 10, 1 PV, FOR 2) que executa tarefas simples (servir, limpar, abrir portas, carregar itens) por comando de Ação Bônus."
    },
    {
      n: "Sono", en: "Sleep", l: 1, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Pitada de areia fina ou pétalas de rosa", conc: true, save: "SAB", cls: ["bardo", "feiticeiro", "mago"],
      desc: "Reformulado 5.5e! Esfera de 1,5 m de raio: criaturas fazem TR de SAB ou ficam Incapacitadas; no fim do próximo turno repetem o TR ou caem Inconscientes até sofrer dano ou serem sacudidas."
    },
    {
      n: "Sussurros Dissonantes", en: "Dissonant Whispers", l: 1, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V",
      save: "SAB", dmg: "3d6", dmgType: "Psíquico", cls: ["bardo"],
      desc: "Melodia discordante na mente de 1 criatura: TR de SAB ou sofre 3d6 Psíquico e gasta sua Reação imediatamente para fugir de você com todo seu deslocamento (metade e sem fugir em sucesso).",
      up: "+1d6 Psíquico por círculo acima do 1º."
    },
    {
      n: "Vitalidade Falsa", en: "False Life", l: 1, s: "Necromancia", t: "1 Ação", r: "Pessoal", d: "Instantânea", c: "V, S, M",
      mat: "Uma gota de álcool", cls: ["feiticeiro", "mago", "artifice"],
      desc: "Reformulado 5.5e! Você se fortalece com energia necromântica ganhando 2d4 + 4 Pontos de Vida Temporários.",
      up: "+5 PV Temporários adicionais por círculo acima do 1º."
    }
  ]);
})(window);
