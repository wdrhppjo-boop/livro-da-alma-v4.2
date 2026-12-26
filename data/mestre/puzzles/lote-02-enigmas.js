/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 7, ENTREGA 7.3: 45 PUZZLES & ENIGMAS (#046–#090)
   Arquivo: data/mestre/puzzles/lote-02-enigmas.js
   Dependência: data/mestre/puzzles/registro-puzzles.js (LIVRO_ALMA_PUZZLES)
   Conteúdo:
     - #046–#060: Elementais & Alquímicos (15 enigmas — 4 com Tabuleiro SVG)
     - #061–#075: Ilusão & Espelhos (15 enigmas — 4 com Tabuleiro SVG)
     - #076–#090: Temáticos de Biomas & Alto Patamar (15 enigmas — 4 com Tabuleiro SVG)
   ============================================================================ */

(function (global) {
  "use strict";

  const reg = global.LIVRO_ALMA_PUZZLES;
  if (!reg || typeof reg.registerPuzzles !== "function") {
    console.error("LIVRO_ALMA_PUZZLES não encontrado. Carregue registro-puzzles.js antes de lote-02-enigmas.js.");
    return;
  }

  const PUZZLES_LOTE_02 = [
    /* ========================================================================
       4. ELEMENTAL & ALQUÍMICO (#046–#060) — 4 COM TABULEIRO INTERATIVO SVG
       ======================================================================== */
    {
      num: 46, name: "A Forja dos Quatro Cadinhos", type: "elemental", difficulty: "facil",
      themes: ["vulcao", "mina", "fortaleza"],
      readAloud: "Quatro bacias metálicas alinham-se diante do portão de basalto: Brasa, Gelo, Relâmpago e Terra. A placa anã instrui: 'Primeiro acende-se a fornalha; depois derrete-se o minério na rocha; então desperta-se a faísca no aço; por último tempera-se a lâmina no frio.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "A ordem descreve as quatro etapas reais de uma forja elemental." },
        { skill: "Natureza", dcOffset: 0, text: "'Fornalha' = Brasa; 'rocha' = Terra; 'faísca' = Relâmpago; 'frio' = Gelo." },
        { skill: "Arcanismo", dcOffset: 1, text: "Acione na sequência exata: Brasa → Terra → Relâmpago → Gelo." }
      ],
      solution: "Acionar (ou canalizar energia nos) cadinhos na sequência: Brasa → Terra → Relâmpago → Gelo.",
      altSolution: "Aplicar qualquer dano elemental na ordem correta sobre o portão (ou Dissipar Magia CD +3).",
      failConsequence: "Explosão de vapor incandescente sai dos cadinhos (TR DES; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Resfria as travas de basalto abrindo o acesso à forja antiga.",
      interactiveBoard: {
        kind: "alavancas_estatuas",
        mode: "sequence",
        caption: "Ative os 4 cadinhos elementais na ordem da forja anã",
        items: [
          { icon: "🔥", label: "Brasa" },
          { icon: "❄️", label: "Gelo" },
          { icon: "⚡", label: "Relâmpago" },
          { icon: "🪨", label: "Terra" }
        ],
        targetSequence: [0, 3, 2, 1]
      }
    },
    {
      num: 47, name: "A Balança dos Frascos Alquímicos", type: "elemental", difficulty: "medio",
      themes: ["ruina_arcana", "esgoto", "vulcao"],
      readAloud: "Uma balança de cristal segura no prato direito um Frasco de Mercúrio Negro de massa 8. Na bancada há quatro reagentes: Éter (1), Enxofre (3), Sal-Gema (5) e Vitriol (6). O rótulo adverte: 'Iguale o Mercúrio Negro usando reagentes no prato esquerdo — se sobrar peso, o vitriol derrama.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "O prato direito já começa com peso fixo 8." },
        { skill: "Arcanismo", dcOffset: 0, text: "Busque dois reagentes cuja soma dê exatamente 8 (ou equilibre ambos os lados)." },
        { skill: "Natureza", dcOffset: 1, text: "Enxofre (3) + Sal-Gema (5) no prato esquerdo somam exatamente 8!" }
      ],
      solution: "Colocar Enxofre (3) + Sal-Gema (5) no prato esquerdo (soma 8 = Mercúrio Negro 8).",
      altSolution: "Também funciona equilibrar Éter (1) na direita (total 9) com Enxofre (3) + Vitriol (6) na esquerda (total 9).",
      failConsequence: "Um frasco racha borrifando ácido pela bancada (TR DES; dano de Ácido).",
      failDmgType: "Ácido", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Destrava a vitrine alquímica preservando as poções intactas.",
      interactiveBoard: {
        kind: "balanca_elemental",
        caption: "Iguale o Mercúrio Negro (8 fixo à direita) com os reagentes",
        fixedRightWeight: 8,
        fixedRightLabel: "Mercúrio (8)",
        requireAll: false,
        minPlaced: 2,
        weights: [
          { icon: "💨", label: "Éter (1)",     mass: 1, startSide: "tray" },
          { icon: "🟡", label: "Enxofre (3)",  mass: 3, startSide: "tray" },
          { icon: "🧂", label: "Sal-Gema (5)", mass: 5, startSide: "tray" },
          { icon: "🧪", label: "Vitriol (6)",  mass: 6, startSide: "tray" }
        ]
      }
    },
    {
      num: 48, name: "O Círculo da Transmutação Elemental", type: "elemental", difficulty: "medio",
      themes: ["ruina_arcana", "templo_submerso", "vulcao"],
      readAloud: "Três anéis de obsidiana giram sob o ponteiro dourado na porta do laboratório. A fórmula gravada ordena: 'O Raio (⚡) do céu cai sobre a Água (💧) do mar, que esfria o Fogo (🔥) das profundezas. Alinhe de fora para dentro.'",
      hints: [
        { skill: "Arcanismo", dcOffset: -1, text: "A ordem de fora para dentro segue a frase: Raio → Água → Fogo." },
        { skill: "Investigação", dcOffset: 0, text: "Anel externo = ⚡; Anel médio = 💧; Anel interno = 🔥." },
        { skill: "Percepção", dcOffset: 1, text: "Gire os anéis até alinhar ⚡, 💧 e 🔥 exatamente sob a seta dourada." }
      ],
      solution: "Alinhar sob a seta (de fora para dentro): ⚡ → 💧 → 🔥.",
      altSolution: "Conjurar Absorver Elementos ou Dissipar Magia (CD +3) descarrega o selo.",
      failConsequence: "Descarga elemental mista salta dos anéis (TR DES; dano Elétrico).",
      failDmgType: "Elétrico", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre a câmara de destilação arcana sem quebrar os alambiques.",
      interactiveBoard: {
        kind: "aneis_runicos",
        rings: [
          { symbols: ["🔥", "⚡", "💧", "🌪️"], startRot: 0, targetRot: 3 },
          { symbols: ["🔥", "⚡", "💧", "🌪️"], startRot: 1, targetRot: 2 },
          { symbols: ["🔥", "⚡", "💧", "🌪️"], startRot: 2, targetRot: 0 }
        ]
      }
    },
    {
      num: 49, name: "As Lajes da Neutralização Ácida", type: "elemental", difficulty: "dificil",
      themes: ["esgoto", "colmeia", "caverna"],
      readAloud: "Nove lajes químicas (3×3) borbulham diante do cofre: cinco têm símbolos de Ácido/Veneno e quatro têm símbolos de Cal/Água Pura (💧 e 🧂). O aviso diz: 'Pressione apenas as quatro substâncias que lavam e neutralizam a corrosão.'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Água pura (💧) e Sal/Cal (🧂) neutralizam ácidos; evite crânios e gotas verdes." },
        { skill: "Investigação", dcOffset: 0, text: "Há exatamente duas 💧 e dois 🧂 formando um losango nas bordas da grade." },
        { skill: "Percepção", dcOffset: 1, text: "Pressione apenas as posições 2, 4, 6 e 8 (os quatro meios das bordas)." }
      ],
      solution: "Pressionar apenas os 4 ladrilhos neutralizantes (💧 e 🧂 — posições 2, 4, 6 e 8).",
      altSolution: "Purificar Alimentos & Bebidas ou Criar Água sobre o piso neutraliza o ácido por 1 minuto.",
      failConsequence: "Jato de gás corrosivo sobe pelas fendas (TR CON; dano de Ácido).",
      failDmgType: "Ácido", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Escoa o ácido do corredor seguinte liberando passagem limpa.",
      interactiveBoard: {
        kind: "lajes_3x3",
        caption: "Pressione apenas os 4 neutralizantes (💧 e 🧂), evitando toxinas",
        cells: ["☠️", "💧", "🧪", "🧂", "☠️", "🧂", "🧪", "💧", "☠️"],
        targetCells: [1, 3, 5, 7]
      }
    },
    {
      num: 50, name: "O Braseiro da Chama Azul", type: "elemental", difficulty: "facil",
      themes: ["cripta", "ruina_arcana", "vulcao"],
      readAloud: "Um braseiro vazio exibe um cristal azulado e três potes ao lado: Sal de Cobre (verde), Enxofre (amarelo) e Pó de Cobalto (azul). A parede diz: 'A chama comum não desperta o guardião — alimente o fogo com a cor do céu noturno.'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Sais minerais mudam a cor do fogo; o cobalto/sal azulado tinge chamas de azul profundo." },
        { skill: "Investigação", dcOffset: 0, text: "É preciso acender fogo no braseiro E jogar o Pó de Cobalto nele." },
        { skill: "Arcanismo", dcOffset: 1, text: "Qualquer chama mágica azulada (como Chama Contínua ou Fogo das Fadas azul) também serve." }
      ],
      solution: "Acender o braseiro e polvilhar o Pó de Cobalto (gerando chama azul).",
      altSolution: "Conjurar Prestidigitação para tingir uma chama de azul ou Fogo das Fadas.",
      failConsequence: "Pote errado gera explosão de fumaça sufocante (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Desperta os glifos azuis que destrancam o santuário."
    },
    {
      num: 51, name: "Os Dois Jarros de Cinco e Três Litros", type: "elemental", difficulty: "medio",
      themes: ["templo_submerso", "piramide", "esgoto"],
      readAloud: "Uma fonte jorra água limpa ao lado de uma balança que exige EXATAMENTE 4 litros de água. Há apenas dois jarros sem marcação: um de 5 litros e outro de 3 litros.",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Encha o jarro de 5 L e despeje no de 3 L: sobram exatamente 2 litros no jarro grande!" },
        { skill: "Intuição", dcOffset: 0, text: "Esvazie o de 3 L, passe os 2 L restantes para ele e encha novamente o de 5 L." },
        { skill: "Arcanismo", dcOffset: 1, text: "Complete o jarro de 3 L (que já tinha 2 L) usando 1 L do jarro de 5 L — restam exatos 4 L no jarro de 5 L!" }
      ],
      solution: "Encher 5 L → passar p/ 3 L (sobram 2 L) → esvaziar 3 L → pôr os 2 L no de 3 L → encher 5 L → completar o de 3 L (gasta 1 L) → colocar os 4 L exatos na balança.",
      altSolution: "Teste de INT (Investigação CD +2) ou congelar blocos medidos com Moldar Água.",
      failConsequence: "Peso errado faz a fonte jorrar jato gélido (TR DES; dano de Frio).",
      failDmgType: "Frio", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre a comporta central revelando a passagem submersa."
    },
    {
      num: 52, name: "O Fio de Cobre da Tempestade", type: "elemental", difficulty: "facil",
      themes: ["ruina_arcana", "mina", "fortaleza"],
      readAloud: "Dois postes de ferro faiscam a 3 metros um do outro diante de uma porta magnética, mas o circuito no chão está partido por uma fenda seca de 1,5 m. Uma corrente solta e um balde d'água estão num canto.",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Metal ou água salgada conduzem eletricidade de um poste ao outro." },
        { skill: "Investigação", dcOffset: 0, text: "Estender a corrente metálica (ou arma metálica descartável) ligando os dois contatos fecha o circuito." },
        { skill: "Arcanismo", dcOffset: 1, text: "Lançar um truque elétrico (Toque Chocante / Raio) diretamente no poste apagado energiza a trava." }
      ],
      solution: "Fechar a ponte condutora com a corrente (usando luva/madeira para não levar choque) ou canalizar dano Elétrico no segundo poste.",
      altSolution: "Qualquer magia de dano Elétrico aplicada diretamente na fechadura magnética.",
      failConsequence: "Tocar a corrente com as mãos nuas durante a ligação dá choque (TR CON; dano Elétrico).",
      failDmgType: "Elétrico", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Desmagnetiza a porta pesada de aço."
    },
    {
      num: 53, name: "A Mistura das Três Cores Primárias", type: "elemental", difficulty: "facil",
      themes: ["ruina_arcana", "mansao", "selva"],
      readAloud: "Três fontes despejam líquidos luminosos — Vermelho, Azul e Amarelo — em bacias móveis. A estátua de uma dríade segura uma esmeralda verde rachada e pede: 'Devolva-me a cor da floresta viva.'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Misturar dois dos três líquidos primários cria a cor da esmeralda." },
        { skill: "Investigação", dcOffset: 0, text: "Azul + Amarelo resulta em Verde brilhante." },
        { skill: "Percepção", dcOffset: 1, text: "Despeje uma dose de Azul e uma de Amarelo juntas na taça da estátua." }
      ],
      solution: "Misturar os líquidos Azul e Amarelo para formar Verde e verter na taça da estátua.",
      altSolution: "Colocar uma gema verde real ou ramo verde de herbalismo esmagado na taça.",
      failConsequence: "Mistura incorreta (ex.: Vermelho + Amarelo) explode em labareda (TR DES; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "A estátua desliza revelando o jardim secreto ou cofre."
    },
    {
      num: 54, name: "O Altar da Ferrugem & do Ouro", type: "elemental", difficulty: "medio",
      themes: ["mina", "esgoto", "templo_submerso"],
      readAloud: "Uma bacia cheia de água ácida borbulhante contém um pino no fundo. A placa diz: 'O ferro se desfaz, a madeira apodrece, mas o metal dos reis atravessa o ácido sem perder o brilho. Deposite uma oferenda incorruptível.'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Ouro (ou platina/vidro) não sofre corrosão em ácidos comuns." },
        { skill: "Investigação", dcOffset: 0, text: "Basta deixar cair uma moeda de ouro (1 po) ou usar uma haste de ouro/vidro para pressionar o pino." },
        { skill: "Percepção", dcOffset: 1, text: "Há restos corroídos de adagas de ferro no fundo — não use metal comum nem a mão nua." }
      ],
      solution: "Depositar 1 peça de ouro (ou pressionar o fundo com haste de vidro/ouro/mágica).",
      altSolution: "Usar Mãos Mágicas ou neutralizar o ácido com bicarbonato/água abundante.",
      failConsequence: "Enfiar a mão ou arma comum queima e desgasta o equipamento (TR CON; dano de Ácido).",
      failDmgType: "Ácido", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Drena a bacia revelando uma chave intocada no fundo."
    },
    {
      num: 55, name: "A Câmara da Condensação", type: "elemental", difficulty: "medio",
      themes: ["vulcao", "caverna", "templo_submerso"],
      readAloud: "Vapor escaldante preenche o teto abobadado de bronze enquanto o reservatório de água que abre a porta permanece seco no chão. O aviso diz: 'O que sobe quente deve descer frio para encher o cálice.'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Resfriar o teto de bronze faz todo o vapor condensar em chuva rápida." },
        { skill: "Arcanismo", dcOffset: 0, text: "Um truque ou magia de Frio (como Raio de Gelo) contra o domo enche o reservatório em 1 rodada." },
        { skill: "Sobrevivência", dcOffset: 1, text: "Abrir a fresta de ventilação gelada na parede norte também resfria o teto em 2 minutos." }
      ],
      solution: "Aplicar dano de Frio no teto de bronze (ou abrir o duto de ar frio lateral) para condensar o vapor.",
      altSolution: "Encher o reservatório diretamente com Criar Água ou vários cantis.",
      failConsequence: "Usar Fogo na sala superaquece o vapor (TR CON; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Enche o contrapeso hidráulico erguendo o portão principal."
    },
    {
      num: 56, name: "Os Incensários das Quatro Toxinas", type: "elemental", difficulty: "dificil",
      themes: ["selva", "colmeia", "esgoto"],
      readAloud: "Quatro incensários exalam fumaças de aromas distintos: Amêndoas Amargas (letal), Hortelã (refrescante), Enxofre (asfixiante) e Alho-Podre (arsênico). Apenas UM incensário deve permanecer aceso para purificar o ar e destrancar a sala.",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Amêndoas amargas (cianeto), enxofre e alho-podre são sinais clássicos de venenos." },
        { skill: "Medicina", dcOffset: 0, text: "Hortelã é a única erva medicinal inofensiva entre os quatro aromas." },
        { skill: "Investigação", dcOffset: 1, text: "Apague os outros três com panos molhados/areia e deixe apenas o de Hortelã queimando." }
      ],
      solution: "Apagar Amêndoas Amargas, Enxofre e Alho-Podre, mantendo aceso apenas o incensário de Hortelã.",
      altSolution: "Conjurar Lufada de Vento ou Proteção contra Veneno e arrombar a saída (Ladrão CD +3).",
      failConsequence: "Apagar o incensário de Hortelã fecha a ventilação acumulando toxinas (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 2,
      rewardHook: "Purifica o corredor seguinte e rende 1d2 Ramos Verdes intactos."
    },
    {
      num: 57, name: "O Cristal Ressonante de Quartzo", type: "elemental", difficulty: "medio",
      themes: ["caverna", "mina", "ruina_arcana"],
      readAloud: "Um bloco transparente de quartzo bloqueia a passagem. Golpes de espada ricocheteiam sem deixar risco, mas quando alguém bate uma caneca de metal perto dele, o cristal vibra e racha levemente.",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "O cristal tem ressonância acústica — é vulnerável a vibração sonora intensa." },
        { skill: "Arcanismo", dcOffset: 0, text: "Qualquer dano Trovejante (como Onda Trovejante ou Despedaçar) estilhaça o bloqueio instantaneamente." },
        { skill: "Atuação", dcOffset: 1, text: "Tocar um instrumento alto ou bater dois escudos em harmonia no ponto trincado quebra o cristal em 2 rodadas." }
      ],
      solution: "Causar dano Trovejante ou criar vibração sonora sustentada (Atuação / instrumento / percussão metálica) na trinca.",
      altSolution: "Escavar ao redor do cristal com picaretas (leva 30 minutos e gera barulho de encontro errante).",
      failConsequence: "Golpes físicos pesados ricocheteiam estilhaços cortantes (TR DES; dano Cortante).",
      failDmgType: "Cortante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre a passagem e deixa 1d4 fragmentos de cristal negociáveis (25 po cada)."
    },
    {
      num: 58, name: "A Ponte de Cinzas & Magma", type: "elemental", difficulty: "dificil",
      themes: ["vulcao", "caverna", "mina"],
      readAloud: "Um fosso raso de lava separa o grupo da porta. Três válvulas na parede trazem símbolos: Pedra, Água e Óleo. A placa diz: 'O óleo alimenta a fúria; a pedra afunda sem caminho; a água sobre a brasa constrói a ponte negra.'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Água sobre lava forma instantaneamente uma crosta sólida de obsidiana/basalto transitável." },
        { skill: "Investigação", dcOffset: 0, text: "Girar apenas a válvula da Água solidifica uma passarela por 1 minuto." },
        { skill: "Sobrevivência", dcOffset: 1, text: "Jamais abra o Óleo — ele transforma a câmara em inferno de chamas." }
      ],
      solution: "Abrir apenas a válvula da Água (cria ponte sólida de basalto sobre a lava por 10 rodadas).",
      altSolution: "Conjurar Cone de Frio, Muralha de Gelo ou Voo para cruzar o fosso.",
      failConsequence: "Abrir Óleo ou Pedra gera respingos de magma incandescente (TR DES; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR DES", maxAttempts: 2,
      rewardHook: "Cria travessia firme e revela um veio de obsidiana nas bordas."
    },
    {
      num: 59, name: "O Vaso da Planta Sedenta", type: "elemental", difficulty: "facil",
      themes: ["selva", "mansao", "ruina_arcana"],
      readAloud: "Uma grande videira seca abraça a porta travando-a completamente. Cortá-la apenas faz brotar espinhos mais grossos, mas suas raízes descansam sobre um reservatório seco entalhado com um sol e uma nuvem.",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "A planta não é hostil — ela está em dormência por falta de água e luz." },
        { skill: "Sobrevivência", dcOffset: 0, text: "Regar as raízes com água de um cantil e aproximar luz (tocha ou truque Luz) desperta a videira." },
        { skill: "Arcanismo", dcOffset: 1, text: "Quando hidratada e iluminada, a videira floresce e recolhe seus galhos gentilmente." }
      ],
      solution: "Despejar água nas raízes e iluminar a planta com luz clara (sem queimá-la).",
      altSolution: "Falar com Plantas ou queimar toda a videira (dispara nuvem de esporos tóxicos).",
      failConsequence: "Cortar ou queimar a videira libera espinhos venenosos (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "A planta floresce, abre a porta e oferece 1 Ramo Verde + 1 Ramo Amarelo."
    },
    {
      num: 60, name: "O Prisma da Decomposição Solar", type: "elemental", difficulty: "dificil",
      themes: ["ruina_arcana", "piramide", "templo_submerso"],
      readAloud: "Um raio de luz branca atravessa um prisma de cristal dividindo-se em sete cores no chão. Quatro cristais receptores na parede brilham em Vermelho, Verde, Azul e Violeta, mas um muro baixo bloqueia o feixe Azul e o Violeta.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "O muro baixo tem roldanas laterais — pode ser deslizado para baixo ou para o lado." },
        { skill: "Investigação", dcOffset: 0, text: "Todos os quatro cristais receptores precisam receber sua cor exata ao mesmo tempo." },
        { skill: "Arcanismo", dcOffset: 1, text: "Girar ligeiramente o prisma central alinha todas as cores de uma só vez após abaixar o muro." }
      ],
      solution: "Abaixar o anteparo móvel e girar o prisma até iluminar Vermelho, Verde, Azul e Violeta simultaneamente.",
      altSolution: "Conjurar Espiral de Cores / Luz do Dia combinada com Dissipar Magia (CD +4).",
      failConsequence: "Feixe desalinhado sobrecarrega o prisma causando clarão abrasador (TR DES; dano Radiante).",
      failDmgType: "Radiante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Destrava o cofre prismático do arquimago."
    },

    /* ========================================================================
       5. ILUSÃO & ESPELHOS (#061–#075) — 4 COM TABULEIRO INTERATIVO SVG
       ======================================================================== */
    {
      num: 61, name: "O Salão das Quatro Máscaras Invertidas", type: "ilusao", difficulty: "medio",
      themes: ["mansao", "ruina_arcana", "cripta"],
      readAloud: "Um grande espelho ocupa toda a parede norte, refletindo quatro alavancas na sala oposta — mas no reflexo mágico elas aparecem diferentes das reais! A inscrição sussurra: 'A verdade mora no reflexo. Iguale o mundo real ao que o espelho mostra: 1ª e 4ª Erguidas, 2ª e 3ª Abaixadas.'",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Basta copiar exatamente o estado descrito no espelho nas quatro alavancas reais." },
        { skill: "Investigação", dcOffset: 0, text: "1ª (Ouro) = Erguida; 2ª (Prata) = Baixa; 3ª (Bronze) = Baixa; 4ª (Ferro) = Erguida." },
        { skill: "Arcanismo", dcOffset: 1, text: "Quando o real iguala o reflexo, a superfície do espelho se transforma em passagem aberta." }
      ],
      solution: "Posicionar Ouro = Erguida, Prata = Baixa, Bronze = Baixa e Ferro = Erguida.",
      altSolution: "Quebrar o espelho revela a porta atrás dele, mas libera um estilhaço psíquico.",
      failConsequence: "O reflexo distorcido ataca a mente do grupo (TR SAB; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR SAB", maxAttempts: 3,
      rewardHook: "O espelho se abre como portal sólido sem quebrar.",
      interactiveBoard: {
        kind: "alavancas_estatuas",
        mode: "states",
        caption: "Espelhe o reflexo: 1ª e 4ª Erguidas; 2ª e 3ª Baixas",
        items: [
          { icon: "🟡", label: "1ª Ouro",   stateLabels: ["Baixa", "Erguida"], startState: 0, targetState: 1 },
          { icon: "⚪", label: "2ª Prata",  stateLabels: ["Baixa", "Erguida"], startState: 1, targetState: 0 },
          { icon: "🟤", label: "3ª Bronze", stateLabels: ["Baixa", "Erguida"], startState: 1, targetState: 0 },
          { icon: "⚫", label: "4ª Ferro",  stateLabels: ["Baixa", "Erguida"], startState: 0, targetState: 1 }
        ]
      }
    },
    {
      num: 62, name: "A Grade dos Olhos Ilusórios", type: "ilusao", difficulty: "medio",
      themes: ["mansao", "colmeia", "ruina_arcana"],
      readAloud: "Nove painéis ilusórios (3×3) mostram olhos abertos (👁️) e olhos fechados (➖). A voz do ilusionista provoca: 'Não pise onde sou vigiado — atravesse apenas pelos três olhos fechados que formam uma linha horizontal segura.'",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Procure uma linha horizontal completa onde aparecem apenas símbolos fechados (➖)." },
        { skill: "Investigação", dcOffset: 0, text: "A primeira e a terceira linhas têm olhos abertos — apenas a linha do meio está toda fechada." },
        { skill: "Intuição", dcOffset: 1, text: "Pressione apenas os três painéis da linha central (4, 5 e 6)." }
      ],
      solution: "Pressionar exclusivamente os 3 painéis fechados da linha do meio (posições 4, 5 e 6).",
      altSolution: "Ver o Invisível ou Visão Verdadeira revela o chão sólido sob a linha do meio.",
      failConsequence: "Um olho aberto dispara raio ofuscante (TR SAB; dano Psíquico e Visão Prejudicada).",
      failDmgType: "Psíquico", failSave: "TR SAB", maxAttempts: 3,
      rewardHook: "Dissipa toda a parede ilusória à frente.",
      interactiveBoard: {
        kind: "lajes_3x3",
        caption: "Pressione apenas a linha horizontal dos olhos fechados (➖)",
        cells: ["👁️", "➖", "👁️", "➖", "➖", "➖", "👁️", "👁️", "➖"],
        targetCells: [3, 4, 5]
      }
    },
    {
      num: 63, name: "Os Anéis do Sonho & da Vigília", type: "ilusao", difficulty: "dificil",
      themes: ["mansao", "ruina_arcana", "colmeia"],
      readAloud: "Três anéis translúcidos giram no espelho da entrada. Uma canção infantil sussurra: 'Por fora dorme a Lua (🌙); no meio vela o Olho (👁); no fundo brilha a Chave (🗝) que acorda o sonhador.'",
      hints: [
        { skill: "Arcanismo", dcOffset: -1, text: "Alinhe de fora para dentro sob a seta dourada: Lua → Olho → Chave." },
        { skill: "Intuição", dcOffset: 0, text: "Anel externo = 🌙; Anel médio = 👁; Anel interno = 🗝." },
        { skill: "Investigação", dcOffset: 1, text: "Clique em cada anel até que 🌙, 👁 e 🗝 formem uma coluna sob o ponteiro." }
      ],
      solution: "Alinhar sob a seta dourada (de fora para dentro): 🌙 → 👁 → 🗝.",
      altSolution: "Conjurar Dissipar Magia (4º círculo+) desfaz o véu onírico.",
      failConsequence: "Pesadelo súbito envolve quem girou os anéis (TR SAB; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR SAB", maxAttempts: 3,
      rewardHook: "Dissipa a névoa ilusória da mansão revelando o salão real.",
      interactiveBoard: {
        kind: "aneis_runicos",
        rings: [
          { symbols: ["🗝", "🌙", "👁", "🎭"], startRot: 0, targetRot: 3 },
          { symbols: ["🗝", "🌙", "👁", "🎭"], startRot: 1, targetRot: 2 },
          { symbols: ["🗝", "🌙", "👁", "🎭"], startRot: 2, targetRot: 0 }
        ]
      }
    },
    {
      num: 64, name: "A Balança das Ilusões Leves", type: "ilusao", difficulty: "dificil",
      themes: ["mansao", "ruina_arcana", "piramide"],
      readAloud: "Sobre a mesa há quatro objetos aparentemente idênticos em tamanho: Pena de Chumbo (5), Pedra Oca (1), Cubo Ilusório (0), Esfera de Ferro (4) e Chave de Prata (2). O aviso diz: 'Nem tudo pesa o que parece — descubra o peso real testando na balança e equilibre ambos os pratos com TODAS as peças exceto o Cubo Ilusório (ou inclua-o sem quebrar o equilíbrio).'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "A Pena de Chumbo pesa muito (5) enquanto a Pedra Oca pesa quase nada (1) e o Cubo Ilusório não pesa nada (0)!" },
        { skill: "Arcanismo", dcOffset: 0, text: "A soma dos pesos reais é 5 + 1 + 0 + 4 + 2 = 12. Cada lado precisa somar exatamente 6." },
        { skill: "Percepção", dcOffset: 1, text: "Coloque Pena (5) + Pedra Oca (1) de um lado (6) e Esfera (4) + Chave (2) do outro (6) — o Cubo (0) vai em qualquer lado!" }
      ],
      solution: "Colocar Pena de Chumbo (5) + Pedra Oca (1) em um prato (soma 6) e Esfera (4) + Chave (2) no outro (soma 6); o Cubo Ilusório (0) não altera o equilíbrio.",
      altSolution: "Detectar Magia mostra de imediato qual objeto é pura ilusão sem massa.",
      failConsequence: "Ilusão de serpentes salta da balança (TR INT; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR INT", maxAttempts: 3,
      rewardHook: "Revela o compartimento oculto sob a balança.",
      interactiveBoard: {
        kind: "balanca_elemental",
        caption: "Descubra os pesos enganosos e equilibre 6 de cada lado",
        requireAll: true,
        minPlaced: 5,
        weights: [
          { icon: "🪶", label: "Pena (5)",   mass: 5, startSide: "tray" },
          { icon: "🪨", label: "Pedra (1)",  mass: 1, startSide: "tray" },
          { icon: "🧊", label: "Cubo (0)",   mass: 0, startSide: "tray" },
          { icon: "⚫", label: "Esfera (4)", mass: 4, startSide: "tray" },
          { icon: "🗝️", label: "Chave (2)",  mass: 2, startSide: "tray" }
        ]
      }
    },
    {
      num: 65, name: "A Parede que Só Existe Quando Olham", type: "ilusao", difficulty: "facil",
      themes: ["ruina_arcana", "mansao", "colmeia"],
      readAloud: "Um corredor termina em um muro de tijolos pintado com a frase: 'Os olhos enganam os medrosos; feche-os e dê um passo de fé.' Tocar o muro de olhos abertos parece sólido como pedra.",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "O muro é um encantamento psíquico que endurece apenas enquanto você o observa." },
        { skill: "Arcanismo", dcOffset: 0, text: "Se caminhar de olhos fechados (ou de costas sem olhar), você atravessa sem resistência." },
        { skill: "Intuição", dcOffset: 1, text: "A frase é literal: feche os olhos e atravesse andando." }
      ],
      solution: "Atravessar o muro de olhos fechados, vendado ou andando de costas.",
      altSolution: "Dissipar Magia ou Visão Verdadeira desfaz a ilusão para todos.",
      failConsequence: "Investir correndo de olhos abertos bate de frente na barreira psíquica (TR FOR; dano de Energia).",
      failDmgType: "Energia", failSave: "TR FOR", maxAttempts: 3,
      rewardHook: "Acesso instantâneo ao santuário escondido."
    },
    {
      num: 66, name: "O Fosso Pintado com Precisão", type: "ilusao", difficulty: "facil",
      themes: ["esgoto", "fortaleza", "mansao"],
      readAloud: "Um abismo aparentemente sem fundo com estacas no fundo corta a sala inteira, deixando apenas duas bordas estreitas de 15 cm nas paredes laterais repletas de furos de dardos.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "As bordas laterais têm armadilhas de dardos óbvias — e não há corrente de ar subindo do 'abismo'." },
        { skill: "Investigação", dcOffset: 0, text: "Jogar uma moeda ou pedra no 'fosso' faz som seco de pedra a 10 cm do chão!" },
        { skill: "Arcanismo", dcOffset: 1, text: "O centro da sala é piso firme coberto por uma ilusão; as bordas é que são a armadilha!" }
      ],
      solution: "Testar o 'fosso' com um objeto e caminhar tranquilamente pelo centro da sala.",
      altSolution: "Atravessar pelas bordas desarmando os dardos (Ferramentas de Ladrão CD +3).",
      failConsequence: "Tentar equilibrar-se nas bordas dispara dardos das paredes (TR DES; dano Perfurante).",
      failDmgType: "Perfurante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Poupa tempo e recursos sem disparar a armadilha lateral."
    },
    {
      num: 67, name: "A Estátua que Copia Seus Gestos", type: "ilusao", difficulty: "medio",
      themes: ["mansao", "ruina_arcana", "cripta"],
      readAloud: "Um cavaleiro espectral bloqueia o arco imitando perfeitamente cada movimento de quem se aproxima — se você ergue a espada, ele ergue; se dá um passo à frente, ele avança bloqueando exatamente a passagem.",
      hints: [
        { skill: "Intuição", dcOffset: -1, text: "Ele imita absolutamente tudo que você faz, como um espelho vivo." },
        { skill: "Investigação", dcOffset: 0, text: "Se você caminhar para o lado esquerdo da sala e depois correr para a direita, ele deixa o arco livre?" },
        { skill: "Atuação", dcOffset: 1, text: "Basta dar um passo para trás abrindo os braços ou curvar-se/sair da linha da porta — um segundo aliado passa enquanto ele copia o primeiro!" }
      ],
      solution: "Um personagem fica diante dele movendo-se lateralmente ou recuando enquanto os outros cruzam, OU abaixar todas as armas e acenar em paz faz o espectro recolher-se.",
      altSolution: "Conjurar Invisibilidade ou Escuridão faz o espectro perder a referência visual.",
      failConsequence: "Atacar o espectro devolve exatamente o golpe em eco mágico (TR SAB; dano de Energia).",
      failDmgType: "Energia", failSave: "TR SAB", maxAttempts: 3,
      rewardHook: "Libera o corredor sem gastar recursos de combate."
    },
    {
      num: 68, name: "As Sete Portas do Corredor Infinito", type: "ilusao", difficulty: "medio",
      themes: ["mansao", "ruina_arcana", "colmeia"],
      readAloud: "Sempre que o grupo sai pela porta do fundo, volta magicamente pela porta da entrada da mesma sala! Em cada volta, um pequeno detalhe no quadro da parede muda: 1 vela acesa, depois 2, depois 3...",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Observe o quadro da parede — apenas um dos quadros não tem moldura de madeira, sendo uma porta disfarçada." },
        { skill: "Investigação", dcOffset: 0, text: "A porta da frente e a de trás formam um laço; a saída real está atrás da parede/quadro ou saindo de costas pela entrada." },
        { skill: "Arcanismo", dcOffset: 1, text: "Sair pela porta de ENTRADA andando de costas (ou abrir o quadro da parede leste) quebra o loop espacial." }
      ],
      solution: "Atravessar o quadro ilusório na parede leste (ou retornar pela porta de entrada de costas).",
      altSolution: "Dissipar Magia (3º círculo+) na moldura da porta encerra o laço.",
      failConsequence: "Após 3 voltas sem perceber, vertigem dimensional causa enjoo (TR CON; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Escapa do labirinto espacial direto para a antecâmara secreta."
    },
    {
      num: 69, name: "O Cálice Invisível do Banquete", type: "ilusao", difficulty: "facil",
      themes: ["mansao", "cripta", "fortaleza"],
      readAloud: "Uma longa mesa posta parece abarrotada de frutas douradas e taças de vinho, mas tudo desaparece ao toque como fumaça. No centro, uma única taça projeta uma sombra real na toalha — embora a taça pareça vazia.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Os pratos falsos não projetam sombra sob a luz das tochas — apenas a taça central projeta." },
        { skill: "Investigação", dcOffset: 0, text: "A chave está submersa dentro da taça real, oculta por uma ilusão de água transparente." },
        { skill: "Arcanismo", dcOffset: 1, text: "Basta enfiar a mão (ou virar) a única taça que projeta sombra real." }
      ],
      solution: "Ignorar o banquete ilusório e virar a única taça que projeta sombra real — a chave cai na mesa.",
      altSolution: "Detectar Magia ou Ver o Invisível revela a chave instantaneamente.",
      failConsequence: "Tentar comer a comida ilusória causa náusea psíquica (TR SAB; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR SAB", maxAttempts: 3,
      rewardHook: "Obtém a chave da adega ou galeria superior."
    },
    {
      num: 70, name: "O Sussurro dos Dois Espelhos", type: "ilusao", difficulty: "dificil",
      themes: ["mansao", "ruina_arcana", "templo_submerso"],
      readAloud: "Dois espelhos altos estão frente a frente criando um túnel infinito de reflexos. No fundo do reflexo, uma porta dourada aparece entreaberta, mas na sala real há apenas parede lisa.",
      hints: [
        { skill: "Arcanismo", dcOffset: -1, text: "A porta existe no 'terceiro reflexo' — cobrir um dos espelhos colapsa o túnel no ponto desejado." },
        { skill: "Investigação", dcOffset: 0, text: "Se um personagem entrar entre os espelhos segurando uma luz e girar um deles 45° para a parede lisa, a porta se materializa na parede!" },
        { skill: "Percepção", dcOffset: 1, text: "Os pés do espelho esquerdo estão sobre trilhos giratórios no piso." }
      ],
      solution: "Girar o espelho esquerdo sobre os trilhos até projetar o reflexo da porta dourada sobre a parede lisa.",
      altSolution: "Conjurar Porta Dimensional ou Passo Nebuloso observando o reflexo.",
      failConsequence: "Sombra refletida golpeia quem tocar o vidro de mãos vazias (TR SAB; dano Necrótico).",
      failDmgType: "Necrótico", failSave: "TR SAB", maxAttempts: 3,
      rewardHook: "Materializa a porta secreta para a sala espelhada."
    },
    {
      num: 71, name: "A Sombra que Não Pertence a Ninguém", type: "ilusao", difficulty: "medio",
      themes: ["cripta", "mansao", "colmeia"],
      readAloud: "A luz do braseiro central projeta a sombra de cada aventureiro nas paredes — mas há UMA sombra extra parada apontando para o teto, que some sempre que alguém aponta uma tocha direto para ela.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Ela aponta para um ladrilho solto ou gancho escondido no alto da parede oposta." },
        { skill: "Investigação", dcOffset: 0, text: "A sombra extra só fica visível na penumbra — basta manter a luz baixa e seguir o dedo dela." },
        { skill: "Arcanismo", dcOffset: 1, text: "Acionar a alavanca camuflada no ponto exato indicado pela sombra destrava a saída." }
      ],
      solution: "Abaixar as tochas para ver a sombra extra e puxar o gancho oculto exatamente onde ela aponta.",
      altSolution: "Busca minuciosa em toda a parede (Investigação CD +4) encontra o gancho sem a sombra.",
      failConsequence: "Iluminar a sala com luz mágica intensa enfurece a sombra (TR CON; dano Necrótico).",
      failDmgType: "Necrótico", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Revela o alçapão ou compartimento secreto do teto."
    },
    {
      num: 72, name: "O Retrato dos Olhos que Seguem", type: "ilusao", difficulty: "facil",
      themes: ["mansao", "fortaleza", "cripta"],
      readAloud: "Cinco retratos de antigos lordes revestem a galeria. Quatro deles parecem acompanhar o grupo com o olhar enquanto vocês caminham, mas o terceiro quadro mantém o olhar fixo no canto inferior esquerdo da sala.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Apenas o terceiro retrato não segue vocês — ele olha fixamente para um ponto no rodapé." },
        { skill: "Investigação", dcOffset: 0, text: "Há uma pedra falsa solta exatamente onde o olhar dele pousa." },
        { skill: "História", dcOffset: 1, text: "Pressionar a pedra no rodapé (ou girar a moldura do 3º quadro) destrava a parede." }
      ],
      solution: "Examinar o ponto exato para onde o 3º retrato olha e pressionar o botão oculto no rodapé.",
      altSolution: "Remover todos os quadros da parede (dispara poeira sonífera nos outros 4).",
      failConsequence: "Mexer nos retratos que seguem dispara agulha de alarme (TR DES; dano Perfurante).",
      failDmgType: "Perfurante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre a passagem secreta da galeria nobre."
    },
    {
      num: 73, name: "A Porta Pintada de Realidade", type: "ilusao", difficulty: "medio",
      themes: ["ruina_arcana", "esgoto", "mansao"],
      readAloud: "Na parede há uma porta esplêndida com maçaneta dourada... mas ela é apenas uma pintura plana sem relevo. Ao lado há uma lata seca de tinta mágica e um pincel com brilho violeta.",
      hints: [
        { skill: "Arcanismo", dcOffset: -1, text: "O pincel ainda tem pigmento ilusório ativo — o que falta na porta pintada?" },
        { skill: "Percepção", dcOffset: 0, text: "A porta tem maçaneta, dobradiças e moldura, mas falta o buraco da fechadura (ou uma chave pintada)." },
        { skill: "Investigação", dcOffset: 1, text: "Usar o pincel para pintar uma fechadura ou pintar a porta 'aberta' transforma a tinta em abertura real!" }
      ],
      solution: "Usar o pincel mágico para desenhar a porta aberta (ou desenhar uma fechadura/passagem na parede).",
      altSolution: "Dissipar Magia dissolve a pintura revelando uma fresta estreita atrás dela.",
      failConsequence: "Pintar armas ou monstros no muro faz sombras atacarem o pintor (TR SAB; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR SAB", maxAttempts: 3,
      rewardHook: "Cria uma passagem temporária de 10 minutos através da parede sólida."
    },
    {
      num: 74, name: "O Coro dos Ecos Falsos", type: "ilusao", difficulty: "dificil",
      themes: ["caverna", "templo_submerso", "colmeia"],
      readAloud: "Três túneis idênticos se abrem diante do grupo. Ao gritar, o túnel da esquerda devolve um eco de risadas, o do meio devolve exatamente a sua voz com 1 segundo de atraso e o da direita não devolve som algum.",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Um túnel real e profundo devolve eco fiel; risadas são ilusão sonora; silêncio total indica água/lama bloqueando ou campo mágico." },
        { skill: "Percepção", dcOffset: 0, text: "Uma brisa leve e fresca sopra apenas pelo túnel do meio." },
        { skill: "Sobrevivência", dcOffset: 1, text: "Siga pelo túnel do meio — os outros dois são ilusões levando a armadilhas." }
      ],
      solution: "Escolher o túnel do meio (o único com eco natural real e corrente de ar).",
      altSolution: "Enviar um familiar ou rolar uma pedra acesa em cada túnel para testar.",
      failConsequence: "Entrar no túnel das risadas ou do silêncio dispara onda sônica/psíquica (TR SAB; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR SAB", maxAttempts: 1,
      rewardHook: "Leva direto à câmara principal evitando duas emboscadas."
    },
    {
      num: 75, name: "O Relógio de Areia Reversa", type: "ilusao", difficulty: "medio",
      themes: ["piramide", "ruina_arcana", "cripta"],
      readAloud: "Assim que o grupo entra, a porta fecha e uma ampulheta gigante começa a esvaziar em 30 segundos enquanto o teto parece descer lentamente. Um botão vermelho brilhante no centro diz: 'APERTE PARA REINICIAR O TEMPO.'",
      hints: [
        { skill: "Intuição", dcOffset: -1, text: "Sempre que alguém aperta o botão vermelho, a ampulheta volta ao topo — mas a porta continua fechada!" },
        { skill: "Percepção", dcOffset: 0, text: "O 'teto descendo' não solta poeira nem faz ruído real nas paredes — é uma ilusão de pânico!" },
        { skill: "Investigação", dcOffset: 1, text: "NÃO aperte o botão! Basta esperar a areia chegar ao zero sem pânico para a porta abrir sozinha." }
      ],
      solution: "Não pressionar o botão vermelho e deixar a contagem da ampulheta terminar em zero — a ilusão se desfaz e a porta destranca.",
      altSolution: "Quebrar a ampulheta ou conjurar Dissipar Magia (CD +3).",
      failConsequence: "Cada vez que o botão vermelho é apertado em pânico, solta um choque leve (TR DES; dano Elétrico).",
      failDmgType: "Elétrico", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre a porta intacta e recompensa a calma do grupo."
    },

    /* ========================================================================
       6. TEMÁTICOS DE BIOMAS & ALTO PATAMAR (#076–#090) — 4 COM TABULEIRO SVG
       ======================================================================== */
    {
      num: 76, name: "O Zodíaco Submerso de Tritão", type: "logica", difficulty: "medio",
      themes: ["templo_submerso", "caverna"],
      readAloud: "Três anéis de madrepérola giram diante do cofre oceânico. O salmo marinho recita: 'No topo das ondas salta o Tridente (🔱); nas águas médias desliza a Concha (🐚); no abismo profundo dorme a Pérola (⚪).'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Alinhe da superfície (anel externo) até o abismo (anel interno)." },
        { skill: "Religião", dcOffset: 0, text: "Externo = 🔱; Médio = 🐚; Interno = ⚪." },
        { skill: "Percepção", dcOffset: 1, text: "Coloque 🔱, 🐚 e ⚪ alinhados verticalmente sob o ponteiro dourado." }
      ],
      solution: "Alinhar de fora para dentro sob a seta dourada: 🔱 → 🐚 → ⚪.",
      altSolution: "Controlar Água ou Força (Atletismo CD +4) força a escotilha de coral.",
      failConsequence: "Descarga bioelétrica percorre a água da sala (TR CON; dano Elétrico).",
      failDmgType: "Elétrico", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Abre a câmara seca de tesouros do templo submerso.",
      interactiveBoard: {
        kind: "aneis_runicos",
        rings: [
          { symbols: ["🔱", "🐚", "⚪", "🐙"], startRot: 2, targetRot: 0 },
          { symbols: ["🔱", "🐚", "⚪", "🐙"], startRot: 0, targetRot: 3 },
          { symbols: ["🔱", "🐚", "⚪", "🐙"], startRot: 1, targetRot: 2 }
        ]
      }
    },
    {
      num: 77, name: "As Quatro Estátuas da Pirâmide Solar", type: "mecanismo", difficulty: "medio",
      themes: ["piramide", "cripta"],
      readAloud: "Quatro deuses de pedra (Escaravelho, Íbis, Chacal e Falcão) guardam a câmara do faraó. O hieróglifo explica o ciclo da vida no deserto: 'Primeiro nasce o Escaravelho da aurora; depois voa o Falcão do sol alto; então escreve a Íbis da sabedoria; por fim guia o Chacal das tumbas.'",
      hints: [
        { skill: "História", dcOffset: -1, text: "O texto fornece a sequência exata da manhã até a noite." },
        { skill: "Religião", dcOffset: 0, text: "Ordem: Escaravelho → Falcão → Íbis → Chacal." },
        { skill: "Investigação", dcOffset: 1, text: "Acione as estátuas nessa ordem sem repetir nenhuma." }
      ],
      solution: "Acionar as estátuas na sequência: Escaravelho → Falcão → Íbis → Chacal.",
      altSolution: "Desativar o pino atrás do Chacal (Ferramentas de Ladrão CD +3).",
      failConsequence: "Jato de areia escaldante e besouros sai da parede (TR DES; dano Perfurante).",
      failDmgType: "Perfurante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre a porta dourada da câmara funerária.",
      interactiveBoard: {
        kind: "alavancas_estatuas",
        mode: "sequence",
        caption: "Acione os 4 guardiões do deserto na ordem do hieróglifo",
        items: [
          { icon: "🪲", label: "Escaravelho" },
          { icon: "🦩", label: "Íbis" },
          { icon: "🐺", label: "Chacal" },
          { icon: "🦅", label: "Falcão" }
        ],
        targetSequence: [0, 3, 1, 2]
      }
    },
    {
      num: 78, name: "O Jardim das Nove Flores Venenosas", type: "elemental", difficulty: "medio",
      themes: ["selva", "caverna"],
      readAloud: "Nove blocos florais (3×3) fecham a ruína tomada pela mata. A placa druídica diz: 'Apenas os quatro cantos do jardim guardam flores de cura (🌼); tudo o que cresce no meio ou nas bordas guarda espinhos mortais.'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Os 'quatro cantos' da grade 3×3 são exatamente os blocos marcados com 🌼." },
        { skill: "Percepção", dcOffset: 0, text: "Ignore o centro e as laterais — pressione apenas os 4 cantos." },
        { skill: "Sobrevivência", dcOffset: 1, text: "Pressione as posições 1, 3, 7 e 9." }
      ],
      solution: "Pressionar exclusivamente os 4 cantos da grade (posições 1, 3, 7 e 9).",
      altSolution: "Fogo em área queima as raízes (mas destrói os ramos colhíveis da sala).",
      failConsequence: "Esporos paralisantes estouram do centro (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Abre a ruína e revela 2 Ramos Amarelos frescos.",
      interactiveBoard: {
        kind: "lajes_3x3",
        caption: "Pressione apenas os 4 cantos seguros (🌼) do jardim",
        cells: ["🌼", "🌵", "🌼", "🍄", "🌺", "🍄", "🌼", "🌵", "🌼"],
        targetCells: [0, 2, 6, 8]
      }
    },
    {
      num: 79, name: "A Balança do Dragão Vulcânico", type: "mecanismo", difficulty: "dificil",
      themes: ["vulcao", "fortaleza", "mina"],
      readAloud: "Duas garras de ferro sustentam uma balança colossal diante do tesouro do vulcão. O prato esquerdo tem um Ovo de Obsidiana fixo (peso 6) e o direito tem um Crânio de Ferro fixo (peso 3). Na mesa há três gemas: Rubi (1), Topázio (2) e Diamante (4). Equilibre a balança usando TODAS as três gemas!",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Soma total dos pesos (fixos + gemas): 6 + 3 + 1 + 2 + 4 = 16. Cada prato precisa chegar a 8!" },
        { skill: "Arcanismo", dcOffset: 0, text: "O prato esquerdo (já tem 6) precisa receber exatamente +2 para chegar a 8." },
        { skill: "Intuição", dcOffset: 1, text: "Coloque Topázio (2) no prato esquerdo (6+2=8) e Rubi (1) + Diamante (4) no prato direito (3+1+4=8)!" }
      ],
      solution: "Colocar Topázio (2) no prato esquerdo (total 8) e Rubi (1) + Diamante (4) no prato direito (total 8).",
      altSolution: "Forçar o portão (Atletismo CD +5) ou derreter as correntes (dispara lava).",
      failConsequence: "Bocas de dragão nas paredes sopram chamas (TR DES; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Destrava o cofre vulcânico deixando as 3 gemas livres para saque!",
      interactiveBoard: {
        kind: "balanca_elemental",
        caption: "Use TODAS as 3 gemas para deixar ambos os pratos com peso 8",
        fixedLeftWeight: 6,
        fixedLeftLabel: "Ovo Obsid. (6)",
        fixedRightWeight: 3,
        fixedRightLabel: "Crânio (3)",
        requireAll: true,
        minPlaced: 3,
        weights: [
          { icon: "🔴", label: "Rubi (1)",     mass: 1, startSide: "tray" },
          { icon: "🟠", label: "Topázio (2)",  mass: 2, startSide: "tray" },
          { icon: "💎", label: "Diamante (4)", mass: 4, startSide: "tray" }
        ]
      }
    },
    {
      num: 80, name: "O Sino da Capela Afogada", type: "mecanismo", difficulty: "facil",
      themes: ["templo_submerso", "cripta"],
      readAloud: "Um grande sino de bronze está preso sob uma bolsa de ar no teto da sala inundada. Um texto nas paredes diz: 'O mar guarda os segredos em silêncio — faça o sino soar sob as ondas para chamar a maré baixa.'",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "O badalo está travado por algas grossas; a corda antiga apodreceu." },
        { skill: "Atletismo", dcOffset: 0, text: "Basta nadar até a bolsa de ar, cortar as algas e bater no sino com uma arma de concussão." },
        { skill: "Natureza", dcOffset: 1, text: "A vibração sob a água ativa os pinos acústicos das comportas." }
      ],
      solution: "Cortar as algas e golpear o sino de bronze dentro da bolsa de ar.",
      altSolution: "Conjurar Onda Trovejante ou Despedaçar perto do sino.",
      failConsequence: "Puxar as algas erradas libera um jato de tinta cegante de moluscos (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Baixa o nível da água em todo o andar facilitando a exploração."
    },
    {
      num: 81, name: "A Membrana Telepática da Colmeia", type: "charada", difficulty: "medio",
      themes: ["colmeia", "ruina_arcana"],
      readAloud: "Um esfíncter orgânico pulsa na parede e invade a mente de todos com uma pergunta coletiva: 'Um único grito não nos acorda; uma única espada não nos dobra. Só abrimos passagem para quem pensa em uníssono. Enviem-me uma única palavra pensada por TODOS ao mesmo tempo.'",
      hints: [
        { skill: "Intuição", dcOffset: -1, text: "Os jogadores na mesa precisam combinar exatamente a mesma palavra antes de tocar a membrana." },
        { skill: "Arcanismo", dcOffset: 0, text: "Qualquer palavra serve — o segredo é todos tocarem a membrana pensando na MESMA palavra simultaneamente!" },
        { skill: "Medicina", dcOffset: 1, text: "A colmeia exige sincronia mental, não uma senha específica." }
      ],
      solution: "Todos os personagens tocam a membrana simultaneamente pensando/dizendo a mesma palavra combinada.",
      altSolution: "Telepatia ou Elo Telepático de Rary garante sucesso automático.",
      failConsequence: "Pensamentos divergentes causam choque sináptico (TR INT; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR INT", maxAttempts: 3,
      rewardHook: "A membrana se abre sem alertar os guardiões aberrantes."
    },
    {
      num: 82, name: "O Tabuleiro dos Caixões da Família", type: "logica", difficulty: "medio",
      themes: ["mansao", "cripta"],
      readAloud: "Quatro lápides na cripta da família mostram apenas as datas de morte apagadas, mas a árvore genealógica na parede diz: 'O Patriarca repousa antes do Filho; a Dama repousa ao lado do Patriarca; o Traidor jamais toca o Patriarca.' Apenas a lápide do Patriarca abre a passagem.",
      hints: [
        { skill: "História", dcOffset: -1, text: "Use a posição das 4 lápides em fila (1, 2, 3, 4) para eliminar posições impossíveis." },
        { skill: "Investigação", dcOffset: 0, text: "Há uma rosa seca gravada na lápide da Dama (posição 2) e uma espada quebrada na do Traidor (posição 4)." },
        { skill: "Percepção", dcOffset: 1, text: "A única lápide vizinha da Dama (2) e longe do Traidor (4) é a lápide 1 — o Patriarca!" }
      ],
      solution: "Empurrar a tampa da 1ª lápide (o Patriarca).",
      altSolution: "Falar com os Mortos em qualquer ossada revela a resposta imediata.",
      failConsequence: "Abrir a lápide do Traidor libera névoa fúnebre (TR CON; dano Necrótico).",
      failDmgType: "Necrótico", failSave: "TR CON", maxAttempts: 2,
      rewardHook: "Expõe a escada secreta sob o túmulo do Patriarca."
    },
    {
      num: 83, name: "Os Trilhos da Chave de Desvio", type: "mecanismo", difficulty: "facil",
      themes: ["mina", "fortaleza"],
      readAloud: "Um vagonete carregado de dinamite molhada está parado no topo de uma rampa apontada para uma parede de escombros — mas duas chaves de desvio no meio do trilho estão viradas para o abismo lateral.",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Basta descer, virar as duas chaves de desvio para a linha reta e depois empurrar o vagonete." },
        { skill: "Atletismo", dcOffset: 0, text: "Um vagonete pesado em alta velocidade derruba a parede de escombros sem precisar de pólvora!" },
        { skill: "Percepção", dcOffset: 1, text: "A segunda chave de desvio está emperrada por uma pedra — retire-a antes de puxar a alavanca." }
      ],
      solution: "Remover a pedra da 2ª chave, alinhar ambas para o trilho reto e empurrar o vagonete contra os escombros.",
      altSolution: "Escavar manualmente os escombros (40 minutos e chance de encontro errante).",
      failConsequence: "Soltar o vagonete sem alinhar faz ele descarrilar lançando estilhaços (TR DES; dano de Concussão).",
      failDmgType: "Concussão", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre a galeria soterrada revelando um veio intacto."
    },
    {
      num: 84, name: "O Altar do Sacrifício Simbólico", type: "charada", difficulty: "medio",
      themes: ["selva", "piramide", "vulcao"],
      readAloud: "Um altar manchado de ocre vermelho ostenta uma tigela vazia e o aviso: 'A porta exige um pouco de vida, um pouco de riqueza e um pouco de memória. Quem tentar oferecer vidas inteiras será devorado.'",
      hints: [
        { skill: "Religião", dcOffset: -1, text: "Trata-se de uma oferenda simbólica, não um sacrifício letal." },
        { skill: "Intuição", dcOffset: 0, text: "'Vida' = 1 gota de sangue (1 PV) ou uma folha verde; 'Riqueza' = 1 moeda; 'Memória' = contar uma lembrança em voz alta." },
        { skill: "História", dcOffset: 1, text: "Deposite os três pequenos gestos na tigela juntos para destravar o templo." }
      ],
      solution: "Depositar 1 gota de sangue (ou folha viva) + 1 moeda qualquer + narrar uma memória pessoal diante do altar.",
      altSolution: "Dissipar Magia (4º círculo+) anula o selo ritualístico.",
      failConsequence: "Tentar enganar o altar com objetos quebrados dispara fúria necrótica (TR CON; dano Necrótico).",
      failDmgType: "Necrótico", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Destrava o santuário e concede +1d4 PV temporários a quem fez a oferenda sincera."
    },
    {
      num: 85, name: "O Duto dos Ratos Mensageiros", type: "mecanismo", difficulty: "facil",
      themes: ["esgoto", "fortaleza"],
      readAloud: "A tranca da grade fica do lado de dentro, a 4 metros de alcance, mas um pequeno duto de drenagem de 20 cm liga as duas salas. A alavanca interna está amarrada a um pedaço de queijo velho — e um pequeno rato observa vocês do outro lado.",
      hints: [
        { skill: "Adestrar Animais", dcOffset: -1, text: "O rato ou um familiar/mão mágica passa facilmente pelo duto de 20 cm." },
        { skill: "Investigação", dcOffset: 0, text: "Jogar ração amarrada num barbante pelo duto ou usar um familiar puxa a alavanca interna." },
        { skill: "Sobrevivência", dcOffset: 1, text: "Qualquer personagem Miúdo, Forma Selvagem ou Mãos Mágicas alcança a trava." }
      ],
      solution: "Usar um familiar, Forma Selvagem, Mãos Mágicas ou atrair o rato com comida (Adestrar Animais) para puxar a alavanca.",
      altSolution: "Arrombar a grade pesada (Atletismo CD +4 ou Arrombar).",
      failConsequence: "Enfiar uma espada longa às cegas aciona um fio de sino alertando a guarda próxima (TR DES; dano Perfurante de estrepe).",
      failDmgType: "Perfurante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre o esconderijo silenciosamente sem alertar os bandidos."
    },
    {
      num: 86, name: "As Chamas que Queimam ao Contrário", type: "elemental", difficulty: "dificil",
      themes: ["vulcao", "ruina_arcana"],
      readAloud: "Quatro tochas na parede queimam para BAIXO com fogo violeta frio. O portal de magma ao centro pulsa sempre que alguém tenta apagar as tochas com água — mas encolhe quando alguém sopra gelo ou fecha a corrente de ar.",
      hints: [
        { skill: "Arcanismo", dcOffset: -1, text: "Chamas planares invertidas reagem ao oposto do normal: água as alimenta; fogo comum as extingue!" },
        { skill: "Natureza", dcOffset: 0, text: "Aproximar uma chama normal (tocha comum ou truque de Fogo) de cada tocha violeta cancela as duas!" },
        { skill: "Investigação", dcOffset: 1, text: "Apague as quatro tochas violetas usando fogo comum." }
      ],
      solution: "Tocar as quatro tochas violetas com fogo comum (tochas ou magia de Fogo) para anulá-las.",
      altSolution: "Dissipar Magia (4º círculo+) desfaz a cortina de magma.",
      failConsequence: "Jogar água faz a chama violeta explodir em frio extremo (TR CON; dano de Frio).",
      failDmgType: "Frio", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Abre o portal da cidadela vulcânica sem sofrer queimaduras."
    },
    {
      num: 87, name: "O Piano Fantasma da Mansão", type: "ilusao", difficulty: "medio",
      themes: ["mansao", "cripta"],
      readAloud: "Um cravo antigo toca sozinho uma melodia melancólica, mas trava sempre na mesma nota faltante e recomeça do início. Uma tecla de marfim quebrada está caída sob a poltrona ao lado.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Há um espaço vazio no teclado exatamente onde a música interrompe." },
        { skill: "Investigação", dcOffset: 0, text: "Encaixar a tecla de marfim sob a poltrona (ou usar Consertar) permite que a melodia termine." },
        { skill: "Atuação", dcOffset: 1, text: "Você também pode cantar ou assoviar a nota final em sincronia para completar a música!" }
      ],
      solution: "Recolocar a tecla de marfim caída sob a poltrona (ou cantar a nota final em sincronia com Atuação).",
      altSolution: "Destruir o cravo libera o espírito (inicia combate ou pulso necrótico) mas revela o compartimento interno.",
      failConsequence: "Tocar notas aleatórias irrita a aparição musical (TR SAB; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR SAB", maxAttempts: 3,
      rewardHook: "A música termina em paz e uma gaveta oculta no cravo se abre com a chave do sótão."
    },
    {
      num: 88, name: "A Esfinge do Peso do Coração", type: "charada", difficulty: "dificil",
      themes: ["piramide", "templo_submerso", "cripta"],
      readAloud: "Uma esfinge de pedra impede a entrada da câmara final e declara: 'Tenho leito mas nunca durmo; tenho boca mas nunca falo; corro dia e noite mas nunca caminho. Quem sou eu?'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "'Leito' e 'boca' (foz) são termos geográficos de um curso d'água." },
        { skill: "História", dcOffset: 0, text: "Os impérios do deserto nasceram sempre às margens dele." },
        { skill: "Intuição", dcOffset: 1, text: "Ele 'corre' das montanhas até o mar sem ter pernas." }
      ],
      solution: "Responder em voz alta: 'Rio' (ou 'Um Rio'). A esfinge inclina a cabeça e desliza para o lado.",
      altSolution: "Oferecer água pura em um cálice de ouro também agrada a esfinge (Persuasão CD +3).",
      failConsequence: "Os olhos da esfinge disparam feixe solar abrasador (TR DES; dano Radiante).",
      failDmgType: "Radiante", failSave: "TR DES", maxAttempts: 2,
      rewardHook: "Concede passagem honrosa até o tesouro do faraó."
    },
    {
      num: 89, name: "O Nexo de Cristais da Colmeia", type: "logica", difficulty: "dificil",
      themes: ["colmeia", "ruina_arcana"],
      readAloud: "Cinco cristais flutuantes pulsam em círculo: quando você toca um cristal, ele E os dois vizinhos invertem entre Acesos e Apagados. Atualmente 3 estão apagados e 2 acesos. Todos precisam ficar acesos para abrir o portal.",
      hints: [
        { skill: "Arcanismo", dcOffset: -1, text: "Tocar um cristal afeta um bloco de 3 cristais consecutivos." },
        { skill: "Investigação", dcOffset: 0, text: "Se exatamente 3 cristais consecutivos estiverem apagados, basta tocar o cristal DO MEIO desses três!" },
        { skill: "Intuição", dcOffset: 1, text: "Teste de INT (Investigação CD +1) revela a sequência mínima de 2 toques para acender os 5." }
      ],
      solution: "Tocar o cristal central do trio apagado (ou 2 toques planejados: primeiro isolar 3 apagados juntos, depois tocar o do meio).",
      altSolution: "Dissipar Magia (4º círculo+) sobrecarrega o nexo abrindo o portal por 2 rodadas.",
      failConsequence: "Após tentativas excessivas, o nexo dispara pulso gravitacional (TR FOR; dano de Energia).",
      failDmgType: "Energia", failSave: "TR FOR", maxAttempts: 4,
      rewardHook: "Ativa o portal principal da colmeia."
    },
    {
      num: 90, name: "O Selo Supremo das Quatro Provas", type: "logica", difficulty: "dificil",
      themes: ["cripta", "fortaleza", "ruina_arcana", "vulcao", "piramide"],
      readAloud: "A porta final da masmorra ostenta quatro nichos vazios com gravuras: uma Lâmina (Coragem), uma Moeda (Generosidade), um Livro (Sabedoria) e um Escudo (Proteção). A voz ancestral proclama: 'Mostrem que um grupo completo chegou até aqui — cada nicho exige um objeto real ou gesto verdadeiro correspondente.'",
      hints: [
        { skill: "Religião", dcOffset: -1, text: "Os objetos não serão destruídos — apenas precisam ser encostados/depositados nos nichos ao mesmo tempo." },
        { skill: "Investigação", dcOffset: 0, text: "Encostar uma arma, uma moeda, um livro/pergaminho e um escudo (ou armadura) nos 4 nichos juntos ativa o selo." },
        { skill: "Intuição", dcOffset: 1, text: "Todos os quatro nichos devem ser preenchidos simultaneamente na mesma rodada." }
      ],
      solution: "Posicionar/encostar simultaneamente uma arma (Lâmina), uma moeda (Riqueza), um livro/pergaminho (Sabedoria) e um escudo/armadura (Proteção) nos 4 nichos.",
      altSolution: "Magias equivalentes canalizadas nos nichos (ex.: Escudo Arcano, Arma Espiritual) também contam!",
      failConsequence: "Preencher apenas um nicho isolado repele o grupo com força arcana (TR CON; dano de Energia).",
      failDmgType: "Energia", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Abre solenemente a Câmara Principal do Chefe e concede +1d6 PV temporários ao grupo!"
    }
  ];

  reg.registerPuzzles(PUZZLES_LOTE_02, {
    packId: "puzzles_lote_02",
    label: "Lote 02 — 45 Puzzles: Elementais, Ilusões & Biomas (#046–#090)",
    source: "Livro da Alma v7.0 (Puzzles 02)"
  });
})(window);
