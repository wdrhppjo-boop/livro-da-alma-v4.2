/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 7, ENTREGA 7.2: 45 PUZZLES & ENIGMAS (#001–#045)
   Arquivo: data/mestre/puzzles/lote-01-enigmas.js
   Dependência: data/mestre/puzzles/registro-puzzles.js (LIVRO_ALMA_PUZZLES)
   Conteúdo:
     - #001–#015: Charadas Verbais (15 enigmas)
     - #016–#030: Mecanismos & Alavancas (15 enigmas — 6 com Tabuleiro SVG)
     - #031–#045: Lógica & Runas (15 enigmas — 6 com Tabuleiro SVG)
   ============================================================================ */

(function (global) {
  "use strict";

  const reg = global.LIVRO_ALMA_PUZZLES;
  if (!reg || typeof reg.registerPuzzles !== "function") {
    console.error("LIVRO_ALMA_PUZZLES não encontrado. Carregue registro-puzzles.js antes de lote-01-enigmas.js.");
    return;
  }

  const PUZZLES_LOTE_01 = [
    /* ========================================================================
       1. CHARADAS VERBAIS (#001–#015)
       ======================================================================== */
    {
      num: 1, name: "A Boca de Pedra do Silêncio", type: "charada", difficulty: "facil",
      themes: ["cripta", "ruina_arcana", "piramide"],
      readAloud: "Uma face esculpida na porta selada abre os olhos pálidos e entoa: 'Eu não tenho boca, mas respondo a quem me chama. Não tenho corpo, mas corro pelos salões vazios. Morrerei no instante em que o vento cessar e as vozes calarem. O que sou?'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "A acústica desta sala faz cada passo reverberar longamente pelas paredes." },
        { skill: "Arcanismo", dcOffset: 1, text: "A porta não reage a gestos — apenas a uma palavra dita em voz alta." },
        { skill: "Intuição", dcOffset: 2, text: "A resposta está ligada ao som que retorna quando você grita em uma caverna." }
      ],
      solution: "Responder em voz alta: 'Eco' (ou 'O Eco'). A mandíbula de pedra sorri e desliza para o lado.",
      altSolution: "Conjurar magia Silêncio anula a trava acústica por 1 rodada (Ferramentas de Ladrão CD +3 destrava enquanto silenciada).",
      failConsequence: "A boca solta um grito sônico que sacode o corredor (TR CON; dano Trovejante e Surdo por 1 rodada).",
      failDmgType: "Trovejante", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Abre a porta principal da câmara sem alertar as criaturas da sala adiante."
    },
    {
      num: 2, name: "O Guardião Sem Sombra", type: "charada", difficulty: "facil",
      themes: ["cripta", "mansao", "fortaleza"],
      readAloud: "Gravado acima de um arco negro, lê-se em letras prateadas: 'Quanto mais você me alimenta, maior eu fico. Se me der água para beber, eu morro no mesmo instante. Diga meu nome ou ofereça-me à bacia.'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Há manchas de fuligem seca no fundo da bacia de bronze diante da porta." },
        { skill: "Investigação", dcOffset: 0, text: "O mecanismo pode ser ativado tanto pela palavra quanto por um elemento físico." },
        { skill: "História", dcOffset: 2, text: "É um dos quatro elementos clássicos, temido por bibliotecas e florestas secas." }
      ],
      solution: "Dizer 'Fogo' (ou 'Chama') ou acender uma chama na bacia de bronze diante da porta.",
      altSolution: "Lançar qualquer truque ou magia de Fogo diretamente na bacia.",
      failConsequence: "Jato de cinzas incandescentes sopra da bacia (TR DES; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Acende todas as arandelas do corredor seguinte e destranca o arco."
    },
    {
      num: 3, name: "O Devorador de Reis", type: "charada", difficulty: "medio",
      themes: ["piramide", "cripta", "ruina_arcana"],
      readAloud: "Uma ampulheta quebrada repousa sobre o altar. Ao tocar a porta dourada, uma voz seca sussurra: 'Eu derrubo montanhas, enferrujo espadas, apago impérios e dobro até o mais altivo dos dragões. Ninguém me vence em corrida, mas todos tentam me comprar. Quem sou eu?'",
      hints: [
        { skill: "Investigação", dcOffset: 0, text: "A ampulheta quebrada no altar não é decoração — é o símbolo direto da resposta." },
        { skill: "História", dcOffset: 1, text: "Os antigos faraós e reis erguiam tumbas justamente para tentar sobreviver a ele." },
        { skill: "Intuição", dcOffset: 2, text: "Relógios, calendários e rugas servem apenas para medir a passagem dele." }
      ],
      solution: "Responder: 'Tempo' (ou 'O Tempo'). A areia da ampulheta sobe sozinha e destrava o selo.",
      altSolution: "Dissipar Magia sobre o selo (CD +3) ou consertar a ampulheta com o truque Consertar.",
      failConsequence: "Onda de envelhecimento necrótico enrijece as juntas dos invasores (TR CON; dano Necrótico).",
      failDmgType: "Necrótico", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Revela o sarcófago verdadeiro e desativa a armadilha do piso."
    },
    {
      num: 4, name: "O Espelho do Mentiroso", type: "charada", difficulty: "medio",
      themes: ["mansao", "ruina_arcana", "fortaleza"],
      readAloud: "Duas máscaras teatrais — uma Sorridente de Ouro e uma Chorosa de Prata — guardam duas portas idênticas. A inscrição diz: 'Uma de nós sempre diz a verdade; a outra sempre mente. Faça apenas UMA pergunta a uma de nós para saber qual porta leva ao tesouro e qual leva ao abismo.'",
      hints: [
        { skill: "Intuição", dcOffset: 0, text: "Perguntar diretamente 'qual porta é segura?' não basta sem saber quem mente." },
        { skill: "Investigação", dcOffset: 1, text: "A pergunta precisa envolver o que a OUTRA máscara responderia." },
        { skill: "Arcanismo", dcOffset: 2, text: "Duas negações (verdade + mentira) sempre resultam em mentira — basta fazer o oposto da resposta." }
      ],
      solution: "Perguntar a qualquer máscara: 'Qual porta a outra máscara diria que é a segura?' e escolher a OUTRA porta.",
      altSolution: "Zona da Verdade revela quem mente; um familiar ou objeto arremessado testa o corredor.",
      failConsequence: "Abrir a porta errada aciona um alçapão de choque arcano (TR DES; dano Elétrico).",
      failDmgType: "Elétrico", failSave: "TR DES", maxAttempts: 1,
      rewardHook: "Garante passagem segura direto ao cofre sem cair no fosso."
    },
    {
      num: 5, name: "A Moeda que Não Pesa", type: "charada", difficulty: "facil",
      themes: ["esgoto", "fortaleza", "mansao"],
      readAloud: "A tranca da guilda dos ladrões exibe um buraco de fechadura vazio e um bilhete metálico: 'Sou guardado em segredo, mas se me contar a alguém, deixo de existir. Posso valer mais que ouro em uma corte e derrubar um barão sem derramar sangue. O que você deve sussurrar na fechadura?'",
      hints: [
        { skill: "Intuição", dcOffset: -1, text: "Ladrões e espiões negociam isso em tavernas escuras." },
        { skill: "Investigação", dcOffset: 1, text: "O texto diz literalmente que 'se contar a alguém, deixa de existir'." },
        { skill: "História", dcOffset: 2, text: "A palavra também é o oposto de algo público ou revelado." }
      ],
      solution: "Sussurrar a palavra 'Segredo' na fechadura (ou contar um segredo real do personagem).",
      altSolution: "Ferramentas de Ladrão (CD +3) abrem a tranca mecânica ignorando o encanto vocal.",
      failConsequence: "Agulha envenenada salta da placa metálica (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Destrava o cofre oculto da guilda com segurança."
    },
    {
      num: 6, name: "As Quatro Irmãs do Céu", type: "charada", difficulty: "medio",
      themes: ["selva", "templo_submerso", "ruina_arcana"],
      readAloud: "Quatro bustos de pedra olham para o centro da sala, cada um com uma placa em branco. Um verso no teto diz: 'A primeira traz flores e chuvas brandas; a segunda queima o solo com sol alto; a terceira pinta as folhas de cobre; a quarta veste a terra de branco e silêncio. Nomeie a irmã que falta ao mural.' (O mural mostra flores, sol e neve.)",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "As quatro irmãs representam o ciclo anual das estações." },
        { skill: "Percepção", dcOffset: 0, text: "Compare os quatro versos com os três desenhos visíveis no mural." },
        { skill: "Investigação", dcOffset: 1, text: "Folhas cor de cobre que caem das árvores pertencem à terceira estação." }
      ],
      solution: "Pronunciar 'Outono' diante da placa vazia (ou depositar uma folha seca sobre ela).",
      altSolution: "Magia Ilusão Menor projetando folhas secas sobre o pedestal ativa o selo.",
      failConsequence: "Rajada de ventos gelados corta o salão (TR CON; dano de Frio).",
      failDmgType: "Frio", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Abre a passagem coberta por raízes atrás do mural."
    },
    {
      num: 7, name: "O Mapa Sem Terras", type: "charada", difficulty: "facil",
      themes: ["fortaleza", "esgoto", "templo_submerso"],
      readAloud: "Sobre a mesa do cartógrafo, um baú trancado traz a legenda: 'Tenho cidades, mas nenhuma casa. Tenho montanhas, mas nenhuma pedra. Tenho mares e rios, mas nenhuma gota de água. Coloque-me sobre a tampa ou diga meu nome.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Você está na sala de um cartógrafo cercado por pergaminhos enrolados." },
        { skill: "Sobrevivência", dcOffset: 0, text: "Todo explorador e navegador leva um na mochila para não se perder." },
        { skill: "Intuição", dcOffset: 1, text: "O próprio título do enigma aponta para um desenho geográfico." }
      ],
      solution: "Dizer 'Mapa' (ou colocar um mapa/pergaminho desenhado sobre a tampa do baú).",
      altSolution: "Arrombar o cadeado (Ferramentas de Ladrão CD +2), mas dispara uma tinta cegante.",
      failConsequence: "Jato de tinta ácida espirra do fecho (TR DES; dano de Ácido).",
      failDmgType: "Ácido", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Destrava o baú preservando os pergaminhos intactos em seu interior."
    },
    {
      num: 8, name: "O Fardo que Fica Mais Leve", type: "charada", difficulty: "medio",
      themes: ["mina", "caverna", "esgoto"],
      readAloud: "Diante de uma galeria bloqueada por uma grade de ferro, um letreiro anão diz: 'Quanto mais você tira de mim, maior eu me torno. Nenhum anão me carrega nas costas, mas todos nós abrimos caminho por mim. O que sou?'",
      hints: [
        { skill: "Natureza", dcOffset: 0, text: "Pense no trabalho de escavação de mineiros com picaretas e pás." },
        { skill: "Investigação", dcOffset: 1, text: "Ao remover terra ou pedra de um lugar, o que cresce no lugar dela?" },
        { skill: "Intuição", dcOffset: 2, text: "Pode ser chamado também de cova, fosso ou túnel." }
      ],
      solution: "Responder 'Buraco' (aceite também 'Fosso', 'Cova' ou 'Túnel'). A grade recolhe-se para o teto.",
      altSolution: "Forçar a grade (Atletismo CD +4) ou derreter as correntes.",
      failConsequence: "Desmoronamento controlado de cascalho cai sobre a entrada (TR DES; dano de Concussão).",
      failDmgType: "Concussão", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre o atalho seguro dos antigos mineradores."
    },
    {
      num: 9, name: "A Dama de Mil Olhos", type: "charada", difficulty: "medio",
      themes: ["ruina_arcana", "piramide", "selva"],
      readAloud: "O teto abobadado brilha em azul escuro. Uma voz serena pergunta: 'Eu cubro o mundo sem tocar o chão. Quanto mais escura eu fico, mais meus mil olhos brilham. Fujo do sol, mas nunca temo a lua. Quem sou eu?'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Os 'mil olhos' são os pontos luminosos no céu após o crepúsculo." },
        { skill: "Arcanismo", dcOffset: 0, text: "Apagar todas as tochas da sala faz o mural do teto reluzir mais forte." },
        { skill: "Religião", dcOffset: 1, text: "É o período oposto ao dia." }
      ],
      solution: "Responder 'Noite' (ou 'A Noite') — ou apagar todas as fontes de luz da sala por 1 rodada.",
      altSolution: "Conjurar magia Escuridão sobre o centro da câmara ativa o mecanismo imediatamente.",
      failConsequence: "Clarão estelar cegante explode do domo (TR CON; dano Radiante).",
      failDmgType: "Radiante", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Revela a escada oculta sob o planetário."
    },
    {
      num: 10, name: "O Mensageiro Incolor", type: "charada", difficulty: "facil",
      themes: ["templo_submerso", "caverna", "selva"],
      readAloud: "Três fontes secas rodeiam um pilar entalhado com ondas: 'Eu não tenho cor, mas reflito o céu. Posso carregar navios gigantes ou escapar entre os dedos fechados. Sem mim, ferro enferruja menos, mas toda vida perece. Ofereça-me ou diga meu nome.'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "Qualquer cantil na mochila dos aventureiros carrega a resposta." },
        { skill: "Investigação", dcOffset: 0, text: "Há um pequeno canal de drenagem no topo do pilar aguardando um líquido." },
        { skill: "Religião", dcOffset: 1, text: "É o elemento da vida e dos oceanos." }
      ],
      solution: "Dizer 'Água' ou despejar água de um cantil na bacia do pilar.",
      altSolution: "Conjurar Criar ou Destruir Água ou qualquer magia aquática.",
      failConsequence: "Jato de vapor escaldante dispara das fontes (TR CON; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Abaixam-se as comportas inundadas liberando a câmara seca."
    },
    {
      num: 11, name: "A Sombra da Vela", type: "charada", difficulty: "medio",
      themes: ["mansao", "cripta", "fortaleza"],
      readAloud: "Na lareira fria há um candelabro de ferro e uma inscrição gótica: 'Alta quando sou jovem, baixa quando sou velha. Meu coração é um fio e minhas lágrimas endurecem quando esfriam. O que sou?'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Há pingos endurecidos de cera ao redor da base do candelabro." },
        { skill: "Percepção", dcOffset: 0, text: "O 'coração de fio' é um pavio." },
        { skill: "Intuição", dcOffset: 1, text: "Ela vai diminuindo de tamanho conforme queima durante a noite." }
      ],
      solution: "Responder 'Vela' (ou colocar e acender uma vela no candelabro vazio).",
      altSolution: "Girar o candelabro com força (Atletismo CD +3) força a trava secreta da lareira.",
      failConsequence: "Cera mágica fervente jorra da chaminé (TR DES; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "O fundo da lareira gira revelando uma passagem secreta."
    },
    {
      num: 12, name: "O Fio Invisível do Tempo", type: "charada", difficulty: "dificil",
      themes: ["ruina_arcana", "colmeia", "piramide"],
      readAloud: "Um obelisco flutuante pulsa com três luzes e questiona em telepatia: 'Sempre estou chegando, mas nunca chego de verdade. Você pode me temer ou planejar por mim, mas no instante em que me toca, eu mudo de nome. Quem sou eu?'",
      hints: [
        { skill: "Intuição", dcOffset: 0, text: "A resposta está ligada aos tempos verbais: passado, presente e..." },
        { skill: "Arcanismo", dcOffset: 1, text: "Quando o 'amanhã' finalmente chega, ele deixa de ser amanhã e vira 'hoje'." },
        { skill: "História", dcOffset: 2, text: "Oráculos e videntes afirmam enxergar através dele." }
      ],
      solution: "Responder 'Amanhã' ou 'Futuro' (ambas destravam o obelisco).",
      altSolution: "Conjurar Adivinhação, Augúrio ou Dissipar Magia (CD +4).",
      failConsequence: "Estilhaço psíquico ecoa na mente de todos na sala (TR INT; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR INT", maxAttempts: 3,
      rewardHook: "Estabiliza o portal ou revela o compartimento de relíquias."
    },
    {
      num: 13, name: "Os Dentes que Não Mordem", type: "charada", difficulty: "facil",
      themes: ["mansao", "fortaleza", "esgoto"],
      readAloud: "Um cofre ornamentado de marfim exibe o enigma: 'Tenho muitos dentes, mas nunca mordo ninguém. Sem mim, a nobreza desarruma-se antes do baile e a porta da corte permanece fechada. Diga meu nome ou insira minha irmã de metal.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "O primeiro verso descreve um objeto de penteadeira; o segundo faz trocadilho com a fechadura." },
        { skill: "Percepção", dcOffset: 0, text: "Um pente de prata comum repousa sobre a cômoda ao lado do cofre." },
        { skill: "Intuição", dcOffset: 1, text: "O que tem 'dentes' usados para pentear cabelos ou girar pinos?" }
      ],
      solution: "Responder 'Pente' (ou 'Chave') — inserir o pente de prata da cômoda no entalhe abre o cofre!",
      altSolution: "Ferramentas de Ladrão (CD +2) abrem o cofre sem usar o pente.",
      failConsequence: "Mola de navalhas dispara da tampa (TR DES; dano Cortante).",
      failDmgType: "Cortante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre o cofre nobre sem destruir os documentos internos."
    },
    {
      num: 14, name: "A Prisão de Vidro do Alquimista", type: "charada", difficulty: "dificil",
      themes: ["ruina_arcana", "vulcao", "colmeia"],
      readAloud: "Três frascos selados guardam a chave da porta: um contém fumaça, outro contém cinza e o terceiro parece vazio. A placa diz: 'Meus irmãos precisam de lenha para viver, mas eu nasço do vazio e morro quando tudo está cheio. Sem mim, nenhum fogo respira e nenhum herói dá dois passos. Qual frasco guarda o mais precioso?'",
      hints: [
        { skill: "Natureza", dcOffset: 0, text: "O frasco 'vazio' não está realmente vazio — ele está preenchido por algo invisível." },
        { skill: "Medicina", dcOffset: 1, text: "O que os pulmões e as chamas consomem o tempo inteiro?" },
        { skill: "Investigação", dcOffset: 2, text: "Escolha o terceiro frasco (o que parece vazio) e diga o nome do elemento invisível." }
      ],
      solution: "Escolher o terceiro frasco e responder 'Ar' (ou 'Vento' / 'Oxigênio').",
      altSolution: "Conjurar Lufada de Vento contra a fechadura aciona o selo pneumático.",
      failConsequence: "O frasco errado estoura liberando gás asfixiante (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 2,
      rewardHook: "Libera o selo de pressão da câmara alquímica."
    },
    {
      num: 15, name: "O Juramento do Rei Humilde", type: "charada", difficulty: "medio",
      themes: ["cripta", "fortaleza", "piramide"],
      readAloud: "Diante da porta do trono, uma coroa de ferro pende a três metros de altura e a placa adverte: 'Diante da morte, o mais alto dos reis torna-se igual ao mais simples camponês. Quem tentar entrar de cabeça erguida perderá a coroa. Como deve cruzar este limiar?'",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Há fendas estreitas na parede exatamente na altura do pescoço de um humano em pé." },
        { skill: "Religião", dcOffset: 0, text: "Humildade diante do altar significa curvar-se ou ajoelhar-se." },
        { skill: "Investigação", dcOffset: 1, text: "Atravessar agachado, ajoelhado ou rastejando evita completamente as lâminas ocultas." }
      ],
      solution: "Atravessar o vão curvado, de joelhos ou rastejando (Caído) — o selo cede sem disparar lâminas.",
      altSolution: "Usar Teleporte / Passo Nebuloso ou calçar as fendas das paredes (Ferramentas de Ladrão CD +3).",
      failConsequence: "Lâmina horizontal varre a altura do pescoço (TR DES; dano Cortante severo).",
      failDmgType: "Cortante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Acesso seguro à câmara do trono e +1 inspiração tática para o grupo."
    },

    /* ========================================================================
       2. MECANISMOS & ALAVANCAS (#016–#030) — 6 COM TABULEIRO INTERATIVO SVG
       ======================================================================== */
    {
      num: 16, name: "As Quatro Estátuas da Alvorada", type: "mecanismo", difficulty: "facil",
      themes: ["cripta", "fortaleza", "piramide"],
      readAloud: "Quatro estátuas articuladas perfilam-se diante da grade: o Sol, a Lua, a Espada e a Coruja. A placa diz: 'Primeiro desperta a luz que aquece o dia; depois o aço que guarda o reino; então a vigia silenciosa da noite; por fim o astro prateado que fecha o ciclo.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Cada frase do verso descreve exatamente uma das quatro estátuas na ordem correta." },
        { skill: "História", dcOffset: 0, text: "'Aço que guarda o reino' é a Espada; 'vigia silenciosa da noite' é a Coruja." },
        { skill: "Percepção", dcOffset: 1, text: "A sequência completa é: Sol → Espada → Coruja → Lua." }
      ],
      solution: "Acionar as estátuas na sequência exata: Sol → Espada → Coruja → Lua.",
      altSolution: "Destrancar a caixa de engrenagens atrás da 4ª estátua (Ferramentas de Ladrão CD +3).",
      failConsequence: "Dardos de bronze disparam dos olhos das estátuas (TR DES; dano Perfurante).",
      failDmgType: "Perfurante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Ergue a grade pesada revelando a câmara selada.",
      interactiveBoard: {
        kind: "alavancas_estatuas",
        mode: "sequence",
        caption: "Acione as 4 estátuas na ordem descrita no verso",
        items: [
          { icon: "☀️", label: "Sol" },
          { icon: "🌙", label: "Lua" },
          { icon: "⚔️", label: "Espada" },
          { icon: "🦉", label: "Coruja" }
        ],
        targetSequence: [0, 2, 3, 1]
      }
    },
    {
      num: 17, name: "A Balança das Almas & Elementos", type: "mecanismo", difficulty: "medio",
      themes: ["piramide", "cripta", "ruina_arcana"],
      readAloud: "Uma grande balança de latão bloqueia o sarcófago. Sobre a mesa diante dela há quatro pesos gravados: Pena (1), Cálice (2), Crânio (3) e Coroa (4). A inscrição ordena: 'Distribua TODOS os quatro símbolos entre os dois pratos até que o julgamento encontre equilíbrio perfeito.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Some o valor total dos quatro objetos: 1 + 2 + 3 + 4 = 10." },
        { skill: "Arcanismo", dcOffset: 0, text: "Para equilibrar usando todas as peças, cada prato precisa somar exatamente 5." },
        { skill: "Intuição", dcOffset: 1, text: "Coloque Pena (1) + Coroa (4) em um prato e Cálice (2) + Crânio (3) no outro." }
      ],
      solution: "Colocar Pena (1) + Coroa (4) de um lado (soma 5) e Cálice (2) + Crânio (3) do outro (soma 5).",
      altSolution: "Usar pedras ou moedas equivalentes para forçar o equilíbrio (Investigação CD +2), mas exige usar todos os 4 pesos originais para o selo mágico.",
      failConsequence: "O travessão solta uma descarga dourada de rejeição (TR SAB; dano Radiante).",
      failDmgType: "Radiante", failSave: "TR SAB", maxAttempts: 3,
      rewardHook: "Destrava o sarcófago central sem despertar os guardiões.",
      interactiveBoard: {
        kind: "balanca_elemental",
        caption: "Equilibre TODOS os 4 pesos (1+4 = 2+3) entre os pratos",
        requireAll: true,
        minPlaced: 4,
        weights: [
          { icon: "🪶", label: "Pena (1)",   mass: 1, startSide: "tray" },
          { icon: "🏆", label: "Cálice (2)", mass: 2, startSide: "tray" },
          { icon: "💀", label: "Crânio (3)", mass: 3, startSide: "tray" },
          { icon: "👑", label: "Coroa (4)",  mass: 4, startSide: "tray" }
        ]
      }
    },
    {
      num: 18, name: "O Painel das Comportas da Cisterna", type: "mecanismo", difficulty: "medio",
      themes: ["esgoto", "templo_submerso", "mina"],
      readAloud: "Quatro alavancas enferrujadas controlam a drenagem do túnel alagado: Norte, Sul, Leste e Oeste. Uma nota rabiscada na parede diz: 'Para secar o poço sem inundar a sala, mantenha abertas apenas as comportas por onde o sol nasce e o vento frio sopra do topo do mapa; feche as outras duas.'",
      hints: [
        { skill: "Sobrevivência", dcOffset: -1, text: "O sol nasce no Leste e o topo do mapa aponta para o Norte." },
        { skill: "Investigação", dcOffset: 0, text: "Alavanca 'Aberta' fica para cima; 'Fechada' fica para baixo." },
        { skill: "Percepção", dcOffset: 1, text: "Deixe Norte = Aberta, Leste = Aberta, Sul = Fechada e Oeste = Fechada." }
      ],
      solution: "Posicionar Norte e Leste em 'Aberta' (Cima) e manter Sul e Oeste em 'Fechada' (Baixo).",
      altSolution: "Nadar pelo túnel submerso (Atletismo CD +3) ou congelar a comporta com magia de Frio.",
      failConsequence: "Jorro pressurizado de água fétida varre o painel (TR FOR; dano de Concussão e empurra 3 m).",
      failDmgType: "Concussão", failSave: "TR FOR", maxAttempts: 3,
      rewardHook: "Drena o túnel revelando uma passagem seca e um baú no fundo.",
      interactiveBoard: {
        kind: "alavancas_estatuas",
        mode: "states",
        caption: "Ajuste as 4 comportas (Aberta / Fechada) conforme o bilhete",
        items: [
          { icon: "⬆️", label: "Norte", stateLabels: ["Fechada", "Aberta"], startState: 0, targetState: 1 },
          { icon: "⬇️", label: "Sul",   stateLabels: ["Fechada", "Aberta"], startState: 1, targetState: 0 },
          { icon: "➡️", label: "Leste", stateLabels: ["Fechada", "Aberta"], startState: 0, targetState: 1 },
          { icon: "⬅️", label: "Oeste", stateLabels: ["Fechada", "Aberta"], startState: 1, targetState: 0 }
        ]
      }
    },
    {
      num: 19, name: "A Balança do Mercador Ganancioso", type: "mecanismo", difficulty: "dificil",
      themes: ["fortaleza", "mina", "mansao"],
      readAloud: "O prato esquerdo da balança está chumbado com um Lingote Real de peso 7. Na mesa ao lado há quatro contrapesos: Cobre (2), Prata (3), Ouro (4) e Platina (6). O aviso diz: 'Pague o preço exato do rei usando o menor número possível de metais no prato direito — ou a forja cuspirá chamas.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "O lado esquerdo já começa valendo 7 fixo." },
        { skill: "História", dcOffset: 0, text: "Você não precisa usar todos os metais — basta atingir exatamente 7 no prato direito." },
        { skill: "Intuição", dcOffset: 1, text: "Prata (3) + Ouro (4) somam exatamente 7 no prato direito (ou 2+3+4=9 vs 7+2=9 se equilibrar ambos)." }
      ],
      solution: "Colocar Prata (3) + Ouro (4) no prato direito para igualar o peso 7 do Lingote Real.",
      altSolution: "Equilibrar colocando Cobre (2) na esquerda (total 9) e Prata (3) + Platina (6) na direita (total 9) também funciona!",
      failConsequence: "Bicas de óleo quente disparam sobre a mesa (TR DES; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre o cofre blindado do tesoureiro.",
      interactiveBoard: {
        kind: "balanca_elemental",
        caption: "Iguale o Lingote Real (7 fixo à esquerda) usando os metais",
        fixedLeftWeight: 7,
        fixedLeftLabel: "Lingote Real (7)",
        requireAll: false,
        minPlaced: 2,
        weights: [
          { icon: "🟤", label: "Cobre (2)",   mass: 2, startSide: "tray" },
          { icon: "⚪", label: "Prata (3)",   mass: 3, startSide: "tray" },
          { icon: "🟡", label: "Ouro (4)",    mass: 4, startSide: "tray" },
          { icon: "💎", label: "Platina (6)", mass: 6, startSide: "tray" }
        ]
      }
    },
    {
      num: 20, name: "As Lajes da Ponte Invisível", type: "mecanismo", difficulty: "medio",
      themes: ["cripta", "vulcao", "caverna"],
      readAloud: "Nove lajes quadradas (3×3) formam a soleira da ponte, cada uma gravada com um número de 1 a 9. O pilar adverte: 'Apenas o caminho diagonal da primeira pedra até a nona sustenta o peso dos vivos. Pise nas três pedras corretas para travar a ponte.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Observe a grade 3×3: a pedra 1 fica no canto superior esquerdo e a 9 no inferior direito." },
        { skill: "Percepção", dcOffset: 0, text: "A diagonal principal passa exatamente pela pedra central." },
        { skill: "Sobrevivência", dcOffset: 1, text: "Pressione apenas as lajes 1, 5 e 9." }
      ],
      solution: "Pressionar apenas as lajes 1, 5 e 9 (diagonal principal).",
      altSolution: "Atravessar voando, saltando com corda ou usando Passo Nebuloso.",
      failConsequence: "Lajes incorretas afundam disparando estacas curtas (TR DES; dano Perfurante).",
      failDmgType: "Perfurante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Trava a ponte permanentemente segura para toda a equipe.",
      interactiveBoard: {
        kind: "lajes_3x3",
        caption: "Pressione as 3 lajes da diagonal principal (1 → 5 → 9)",
        cells: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
        targetCells: [0, 4, 8]
      }
    },
    {
      num: 21, name: "O Tambor de Trava dos Mineiros", type: "mecanismo", difficulty: "medio",
      themes: ["mina", "fortaleza", "vulcao"],
      readAloud: "Um elevador de ferro está travado por quatro alavancas marcadas com símbolos de ferramentas: Picareta, Bigorna, Lanterna e Corrente. O manual rasgado na parede diz: 'Primeiro ilumina-se o poço; depois solta-se o elo; então golpeia-se a rocha; por último firma-se o aço.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Relacione cada ação do manual com a ferramenta correspondente." },
        { skill: "História", dcOffset: 0, text: "'Ilumina-se o poço' = Lanterna; 'solta-se o elo' = Corrente." },
        { skill: "Percepção", dcOffset: 1, text: "A ordem exata é: Lanterna → Corrente → Picareta → Bigorna." }
      ],
      solution: "Acionar na sequência: Lanterna → Corrente → Picareta → Bigorna.",
      altSolution: "Ferramentas de Funileiro (CD +3) na caixa de engrenagens liberam o freio manualmente.",
      failConsequence: "Jato de vapor escaldante dispara das válvulas (TR CON; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Destrava o elevador ligando os andares da mina sem risco de queda.",
      interactiveBoard: {
        kind: "alavancas_estatuas",
        mode: "sequence",
        caption: "Acione as 4 ferramentas na ordem do manual dos mineiros",
        items: [
          { icon: "⛏️", label: "Picareta" },
          { icon: "🔨", label: "Bigorna" },
          { icon: "🏮", label: "Lanterna" },
          { icon: "⛓️", label: "Corrente" }
        ],
        targetSequence: [2, 3, 0, 1]
      }
    },
    {
      num: 22, name: "A Porta dos Dois Pesos Sincronizados", type: "mecanismo", difficulty: "facil",
      themes: ["fortaleza", "mina", "cripta"],
      readAloud: "Duas placas de pedra distam seis metros uma da outra em lados opostos da antecâmara. Sempre que alguém pisa em uma delas, o portão ergue apenas metade e cai de volta com estrondo assim que o pé sai.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Ouvem-se dois cliques separados dentro da parede — um de cada lado." },
        { skill: "Investigação", dcOffset: 0, text: "Ambas as placas exigem pelo menos 40 kg simultâneos por 1 rodada inteira." },
        { skill: "Atletismo", dcOffset: 1, text: "Dois aventureiros pisando juntos (ou estátuas/caixas pesadas sobre as placas) travam o portão aberto." }
      ],
      solution: "Pressionar ambas as placas simultaneamente por 6 segundos (2 heróis ou 1 herói + objeto pesado ≥ 40 kg).",
      altSolution: "Calçar o portão quando estiver na metade com barra de ferro (Atletismo CD +2) e rastejar por baixo.",
      failConsequence: "O portão cai bruscamente sobre quem tentar cruzar sozinho (TR DES; dano de Concussão).",
      failDmgType: "Concussão", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Trava o portão de pedra no alto permanentemente."
    },
    {
      num: 23, name: "O Mecanismo da Chave Congelada", type: "mecanismo", difficulty: "facil",
      themes: ["caverna", "templo_submerso", "ruina_arcana"],
      readAloud: "A chave de latão está visível dentro de um bloco sólido de gelo azulado preso a uma corrente no centro da sala. O gelo é duro como aço quando golpeado por armas comuns.",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "O gelo não cede a impactos, mas gotículas escorrem quando uma tocha se aproxima." },
        { skill: "Arcanismo", dcOffset: 0, text: "Calor contínuo por 1 minuto ou 15 pontos de dano de Fogo derretem o bloco sem danificar a chave." },
        { skill: "Investigação", dcOffset: 1, text: "Golpear com força excessiva pode disparar estilhaços gelados pela câmara." }
      ],
      solution: "Derreter o gelo usando tochas, fogueira improvisada ou dano de Fogo (15 PV).",
      altSolution: "Usar Mãos Mágicas ou Arrombar (2º círculo) diretamente na porta ignorando a chave.",
      failConsequence: "Golpes físicos no bloco soltam estilhaços criogênicos (TR DES; dano de Frio).",
      failDmgType: "Frio", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Recupera a chave intacta para abrir a câmara lacrada."
    },
    {
      num: 24, name: "O Relógio de Bronze Parado", type: "mecanismo", difficulty: "medio",
      themes: ["mansao", "ruina_arcana", "fortaleza"],
      readAloud: "Um relógio de pêndulo gigantesco bloqueia a parede norte. Seus ponteiros estão soltos e uma pintura ao lado mostra um cavaleiro ajoelhado diante do sol exatamente no ponto mais alto do céu.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Na pintura, as sombras dos pilares são curtíssimas — é exatamente meio-dia." },
        { skill: "Investigação", dcOffset: 0, text: "Girar ambos os ponteiros para o número XII faz uma engrenagem interna engatar." },
        { skill: "História", dcOffset: 1, text: "Após alinhar XII:00, é preciso dar um leve empurrão no pêndulo de bronze." }
      ],
      solution: "Posicionar ambos os ponteiros em 12h00 (meio-dia) e soltar o pêndulo.",
      altSolution: "Ferramentas de Funileiro (CD +3) destravam o trinco atrás do mostrador.",
      failConsequence: "Badalada ensurdecedora sacode o salão (TR CON; dano Trovejante).",
      failDmgType: "Trovejante", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "O gabinete do relógio abre-se como porta secreta para o escritório oculto."
    },
    {
      num: 25, name: "O Tubo Pneumático de Areia", type: "mecanismo", difficulty: "medio",
      themes: ["piramide", "mina", "esgoto"],
      readAloud: "A porta de pedra não tem fechadura, apenas um grande funil de cobre na parede lateral e um monte de areia fina no canto. Dentro do funil, um marcador vermelho mostra a altura necessária, mas há um furo no fundo do tubo deixando a areia vazar.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "O vazamento no fundo do tubo é do tamanho de um polegar ou um pano dobrado." },
        { skill: "Investigação", dcOffset: 0, text: "Se vedar o furo inferior com cera, pano ou mão, o peso da areia atinge a marca em 2 rodadas." },
        { skill: "Sobrevivência", dcOffset: 1, text: "Água ou pedras pequenas também atingem o peso se o fundo estiver tampado." }
      ],
      solution: "Vedar o furo inferior do tubo e encher o funil com areia/água até a linha vermelha.",
      altSolution: "Conjurar Moldar Rochas ou usar telecinese para segurar o contrapeso interno.",
      failConsequence: "O pistão devolve um jato de areia pressurizada nos olhos (TR DES; dano Cortante e Visão Prejudicada).",
      failDmgType: "Cortante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Desliza a parede falsa revelando a tumba preservada."
    },
    {
      num: 26, name: "As Engrenagens Desencaixadas", type: "mecanismo", difficulty: "facil",
      themes: ["mina", "fortaleza", "esgoto"],
      readAloud: "Um volante de ferro gira em falso diante do portão. No piso empoeirado há três rodas dentadas de tamanhos diferentes (Pequena, Média e Grande) e três pinos vazios na caixa aberta da parede.",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "O pino central fica mais distante do volante — exige a roda Grande para alcançar os dentes." },
        { skill: "Percepção", dcOffset: 0, text: "Marcas de graxa antiga na parede desenham o contorno exato de cada círculo." },
        { skill: "Atletismo", dcOffset: 1, text: "Basta encaixar Grande no centro, Média à direita e Pequena junto ao volante e girar." }
      ],
      solution: "Encaixar as três engrenagens nos pinos correspondentes (Pequena → Grande → Média) e girar o volante.",
      altSolution: "Ferramentas de Ladrão / Funileiro (CD +2) acionam o trinco sem montar as rodas.",
      failConsequence: "A mola escapa arremessando uma roda dentada (TR DES; dano de Concussão).",
      failDmgType: "Concussão", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre o portão silenciosamente sem quebrar a corrente."
    },
    {
      num: 27, name: "O Órgão de Tubos da Cripta", type: "mecanismo", difficulty: "dificil",
      themes: ["cripta", "mansao", "templo_submerso"],
      readAloud: "Um órgão antigo possui apenas cinco teclas funcionais gravadas com aves: Corvo, Rouxinol, Falcão, Coruja e Cisne. Uma partitura manchada no púlpito mostra apenas 4 notas subindo da mais grave para a mais aguda, com a nota do Corvo riscada com um X vermelho.",
      hints: [
        { skill: "Atuação", dcOffset: -1, text: "Basta testar cada tecla levemente para ouvir o tom (do grave ao agudo) — evitando o Corvo." },
        { skill: "Investigação", dcOffset: 0, text: "A marca vermelha indica que tocar o Corvo dispara o alarme da cripta." },
        { skill: "Percepção", dcOffset: 1, text: "Os tubos metálicos atrás das teclas mostram a ordem pelo comprimento (tubo maior = mais grave)." }
      ],
      solution: "Tocar as 4 teclas restantes da mais grave (tubo maior) para a mais aguda (tubo menor), ignorando o Corvo.",
      altSolution: "Conjurar Silêncio impede o alarme e permite forçar a fechadura sob o teclado (Ladrão CD +3).",
      failConsequence: "Tocar o Corvo libera um acorde necrótico dissonante (TR CON; dano Trovejante).",
      failDmgType: "Trovejante", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "O altar desliza para o lado expondo o relicário."
    },
    {
      num: 28, name: "A Cadeia de Polias do Abismo", type: "mecanismo", difficulty: "medio",
      themes: ["caverna", "mina", "vulcao"],
      readAloud: "Uma plataforma suspensa por três correntes (Vermelha, Azul e Preta) flutua sobre um fosso de 12 metros. Puxar a corrente Vermelha inclina a plataforma para a esquerda; puxar a Azul inclina para a direita; a Preta trava o eixo.",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Puxar Vermelha e Azul ao mesmo tempo puxa a plataforma reta em direção ao grupo." },
        { skill: "Atletismo", dcOffset: 0, text: "Dois personagens puxando em sincronia trazem a plataforma em 1 rodada." },
        { skill: "Percepção", dcOffset: 1, text: "Depois que a plataforma encostar, puxar a corrente Preta impede que ela volte ao centro." }
      ],
      solution: "Puxar Vermelha e Azul juntas em sincronia e depois travar com a corrente Preta.",
      altSolution: "Usar corda com arpéu para laçar a plataforma ou voar sobre o abismo.",
      failConsequence: "Puxar uma só corrente derruba pedras soltas da ponte quebrada (TR DES; dano de Concussão).",
      failDmgType: "Concussão", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Garante travessia segura sobre o abismo para todo o grupo."
    },
    {
      num: 29, name: "O Espelho Giratório da Porta Solar", type: "mecanismo", difficulty: "medio",
      themes: ["piramide", "selva", "ruina_arcana"],
      readAloud: "Um facho de luz natural desce por uma fresta no teto atingindo o centro da sala, longe da lente dourada incrustada na porta leste. Três pedestais móveis com espelhos de bronze polido estão empoeirados nos cantos.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Os espelhos estão cobertos de poeira e teias — precisam ser limpos para refletir." },
        { skill: "Investigação", dcOffset: 0, text: "Bastam 2 espelhos posicionados em 45° para desviar o facho até a lente da porta." },
        { skill: "Arcanismo", dcOffset: 1, text: "Qualquer magia luminosa potente (como Luz do Dia) apontada direto na lente também funciona." }
      ],
      solution: "Limpar e alinhar 2 pedestais com espelhos para direcionar o raio de luz até a lente dourada da porta.",
      altSolution: "Conjurar Luz do Dia ou Raio Guiador diretamente na lente da porta.",
      failConsequence: "Direcionar o feixe para o cristal vermelho falso ao lado dispara calor (TR DES; dano Radiante).",
      failDmgType: "Radiante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Aquece o selo solar abrindo a câmara do tesouro."
    },
    {
      num: 30, name: "O Cofre da Garra de Ferro", type: "mecanismo", difficulty: "dificil",
      themes: ["fortaleza", "esgoto", "mansao"],
      readAloud: "O botão que destranca o cofre fica no fundo de um tubo estreito de ferro onde só cabe um braço. Gravado acima está o aviso: 'Quem aperta o fundo de mão fechada perde o pulso; só sai livre quem solta o que agarrou.'",
      hints: [
        { skill: "Investigação", dcOffset: 0, text: "Ao empurrar o botão interno com uma vara ou cabo de adaga, a guilhotina interna não prende nenhum braço." },
        { skill: "Percepção", dcOffset: 1, text: "Há uma gema falsa logo antes do botão — quem fecha o punho nela fica preso na trava de retorno." },
        { skill: "Ferramentas de Ladrão", dcOffset: 2, text: "Empurrar o pino com uma haste longa ou Mãos Mágicas ignora a armadilha de retorno." }
      ],
      solution: "Acionar o botão no fundo usando uma vara, bainha ou Mãos Mágicas (ou ignorar a gema falsa e sair de mão aberta).",
      altSolution: "Usar Mãos Mágicas a distância ou Arrombar (2º círculo).",
      failConsequence: "Trava dentada morde o antebraço de quem puxar a gema falsa (TR DES; dano Perfurante e Hemorragia).",
      failDmgType: "Perfurante", failSave: "TR DES", maxAttempts: 2,
      rewardHook: "Abre o cofre principal deixando a gema verdadeira acessível por dentro."
    },

    /* ========================================================================
       3. LÓGICA & RUNAS (#031–#045) — 6 COM TABULEIRO INTERATIVO SVG
       ======================================================================== */
    {
      num: 31, name: "Os Três Anéis do Eclipse", type: "logica", difficulty: "facil",
      themes: ["ruina_arcana", "piramide", "cripta"],
      readAloud: "Três anéis concêntricos de bronze giram na porta sob uma seta dourada. O verso rúnico declara: 'Quando o Sol exterior cobre a Lua intermédia e ambos coroam a Estrela do núcleo, o véu do eclipse se abre.'",
      hints: [
        { skill: "Arcanismo", dcOffset: -1, text: "Cada anel deve alinhar seu símbolo exato sob a seta dourada no topo." },
        { skill: "Investigação", dcOffset: 0, text: "Anel externo = Sol (☀); Anel do meio = Lua (☽); Anel interno = Estrela (★)." },
        { skill: "Percepção", dcOffset: 1, text: "Clique em cada anel até que ☀, ☽ e ★ fiquem alinhados verticalmente sob o ponteiro." }
      ],
      solution: "Alinhar sob a seta dourada: Anel Externo = ☀, Anel Médio = ☽, Anel Interno = ★.",
      altSolution: "Dissipar Magia (3º círculo+) dissolve o selo rúnico sem girar os anéis.",
      failConsequence: "Arco elétrico percorre os anéis de bronze (TR DES; dano Elétrico).",
      failDmgType: "Elétrico", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Abre a porta do observatório ou câmara secreta.",
      interactiveBoard: {
        kind: "aneis_runicos",
        rings: [
          { symbols: ["☀", "☽", "★", "❖"], startRot: 1, targetRot: 0 },
          { symbols: ["☀", "☽", "★", "❖"], startRot: 0, targetRot: 3 },
          { symbols: ["☀", "☽", "★", "❖"], startRot: 1, targetRot: 2 }
        ]
      }
    },
    {
      num: 32, name: "O Tabuleiro dos Cavaleiros Sem Cruzamento", type: "logica", difficulty: "medio",
      themes: ["fortaleza", "mansao", "ruina_arcana"],
      readAloud: "Nove ladrilhos de mármore exibem símbolos: três Coroas, três Espadas e três Crânios misturados. A placa do salão ordena: 'Pise apenas nas três Coroas sagradas para provar lealdade — jamais toque aço nem ossos.'",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Há exatamente três ladrilhos marcados com 👑 espalhados na grade 3×3." },
        { skill: "Investigação", dcOffset: 0, text: "Observe a primeira linha (canto direito), a segunda (centro) e a terceira (canto esquerdo)." },
        { skill: "História", dcOffset: 1, text: "Pressione apenas as posições 3, 5 e 7 (todas as 👑)." }
      ],
      solution: "Pressionar exclusivamente os 3 ladrilhos de Coroa (👑 — posições 3, 5 e 7).",
      altSolution: "Saltar sobre todo o tabuleiro com Atletismo ou Voo.",
      failConsequence: "Ladrilhos de Espada ou Crânio disparam energia necrótica (TR CON; dano Necrótico).",
      failDmgType: "Necrótico", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Libera o selo do salão nobre.",
      interactiveBoard: {
        kind: "lajes_3x3",
        caption: "Pise apenas nas 3 Coroas (👑), evitando Espadas e Crânios",
        cells: ["⚔️", "💀", "👑", "💀", "👑", "⚔️", "👑", "⚔️", "💀"],
        targetCells: [2, 4, 6]
      }
    },
    {
      num: 33, name: "O Selo Rúnico das Quatro Estações", type: "logica", difficulty: "medio",
      themes: ["selva", "ruina_arcana", "templo_submerso"],
      readAloud: "Três anéis de pedra verde giram em torno de uma semente de cristal. O entalhe druídico ensina: 'Da Água (💧) nasce a Folha (🌿) que busca o Fogo do Sol (🔥). Alinhe de fora para dentro a jornada da vida.'",
      hints: [
        { skill: "Natureza", dcOffset: -1, text: "O verso dá a ordem exata de fora para dentro: Água → Folha → Fogo." },
        { skill: "Arcanismo", dcOffset: 0, text: "Anel externo = 💧; Anel do meio = 🌿; Anel interno = 🔥." },
        { skill: "Percepção", dcOffset: 1, text: "A seta dourada no topo marca o alinhamento correto." }
      ],
      solution: "Alinhar sob a seta (de fora para dentro): 💧 → 🌿 → 🔥.",
      altSolution: "Conjurar Crescer Plantas ou Falar com Plantas convence as raízes da porta a recuar.",
      failConsequence: "Espinhos tóxicos brotam das juntas dos anéis (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Desabrocha o portal druídico oculto na vegetação.",
      interactiveBoard: {
        kind: "aneis_runicos",
        rings: [
          { symbols: ["🔥", "💧", "🌿", "🪨"], startRot: 0, targetRot: 3 },
          { symbols: ["🔥", "💧", "🌿", "🪨"], startRot: 1, targetRot: 2 },
          { symbols: ["🔥", "💧", "🌿", "🪨"], startRot: 2, targetRot: 0 }
        ]
      }
    },
    {
      num: 34, name: "A Matriz dos Números Primos", type: "logica", difficulty: "dificil",
      themes: ["ruina_arcana", "colmeia", "piramide"],
      readAloud: "Nove blocos numerados (2 a 10) brilham na porta do arquimago. A frase em élfico antigo afirma: 'Apenas os indivisíveis abrem o cofre da mente pura — pressione os quatro números que não aceitam divisores além de um e de si mesmos.'",
      hints: [
        { skill: "Arcanismo", dcOffset: -1, text: "'Indivisíveis' refere-se aos números primos presentes na grade." },
        { skill: "Investigação", dcOffset: 0, text: "Descarte todos os números pares maiores que 2 (4, 6, 8, 10) e também o 9 (3×3)." },
        { skill: "História", dcOffset: 1, text: "Os quatro números primos na grade são: 2, 3, 5 e 7." }
      ],
      solution: "Pressionar apenas os blocos 2, 3, 5 e 7.",
      altSolution: "Dissipar Magia (4º círculo+) ou Arrombar com custo de 1 pulso psíquico.",
      failConsequence: "Choque mental de sobrecarga lógica (TR INT; dano Psíquico).",
      failDmgType: "Psíquico", failSave: "TR INT", maxAttempts: 3,
      rewardHook: "Abre o arquivo proibido do arquimago.",
      interactiveBoard: {
        kind: "lajes_3x3",
        caption: "Pressione apenas os 4 números primos (indivisíveis)",
        cells: ["2", "4", "3", "6", "5", "8", "9", "7", "10"],
        targetCells: [0, 2, 4, 7]
      }
    },
    {
      num: 35, name: "O Código dos Quatro Sinetes da Guilda", type: "logica", difficulty: "medio",
      themes: ["esgoto", "fortaleza", "mansao"],
      readAloud: "Quatro sinetes giratórios (Corvo, Adaga, Moeda e Chave) guardam o esconderijo. A pista no livro-caixa diz: 'O Corvo está acima da Chave; a Moeda está virada para baixo; a Adaga está levantada pronta para o bote; e a Chave permanece escondida embaixo.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Cada sinete tem apenas duas posições: 'Baixo' ou 'Cima'." },
        { skill: "Intuição", dcOffset: 0, text: "Corvo = Cima; Adaga = Cima; Moeda = Baixo; Chave = Baixo." },
        { skill: "Percepção", dcOffset: 1, text: "Deixe apenas Corvo e Adaga levantados." }
      ],
      solution: "Posicionar Corvo = Cima, Adaga = Cima, Moeda = Baixo, Chave = Baixo.",
      altSolution: "Ferramentas de Ladrão (CD +3) abrem o compartimento lateral.",
      failConsequence: "Cápsula de gás cegante estoura na fechadura (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Destrava o cofre secreto dos contrabandistas.",
      interactiveBoard: {
        kind: "alavancas_estatuas",
        mode: "states",
        caption: "Ajuste os 4 sinetes (Baixo / Cima) conforme o livro-caixa",
        items: [
          { icon: "🐦‍⬛", label: "Corvo", stateLabels: ["Baixo", "Cima"], startState: 0, targetState: 1 },
          { icon: "🗡️", label: "Adaga", stateLabels: ["Baixo", "Cima"], startState: 0, targetState: 1 },
          { icon: "🪙", label: "Moeda", stateLabels: ["Baixo", "Cima"], startState: 1, targetState: 0 },
          { icon: "🗝️", label: "Chave", stateLabels: ["Baixo", "Cima"], startState: 1, targetState: 0 }
        ]
      }
    },
    {
      num: 36, name: "Os Anéis do Olho Aberrante", type: "logica", difficulty: "dificil",
      themes: ["colmeia", "ruina_arcana", "caverna"],
      readAloud: "Três anéis orgânicos de quitina pulsam na membrana da porta. Um eco telepático repete três imagens: 'No exterior, o Olho (👁) vigia; no meio, o Tentáculo (🌀) prende; no núcleo, o Cristal (💎) sonha.'",
      hints: [
        { skill: "Arcanismo", dcOffset: -1, text: "A ordem telepática corresponde aos anéis de fora para dentro." },
        { skill: "Intuição", dcOffset: 0, text: "Externo = 👁; Médio = 🌀; Interno = 💎 sob o ponteiro dourado." },
        { skill: "Investigação", dcOffset: 1, text: "Gire cada anel até alinhar 👁, 🌀 e 💎 em fila vertical." }
      ],
      solution: "Alinhar de fora para dentro sob o ponteiro: 👁 → 🌀 → 💎.",
      altSolution: "Causar 25 PV de dano Psíquico ou Ácido na membrana rasga a passagem (alerta a sala seguinte).",
      failConsequence: "A membrana cospe secreção ácida (TR DES; dano de Ácido).",
      failDmgType: "Ácido", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "A membrana se recolhe silenciosamente sem acordar a colmeia.",
      interactiveBoard: {
        kind: "aneis_runicos",
        rings: [
          { symbols: ["💎", "👁", "🌀", "☠"], startRot: 0, targetRot: 3 },
          { symbols: ["💎", "👁", "🌀", "☠"], startRot: 1, targetRot: 2 },
          { symbols: ["💎", "👁", "🌀", "☠"], startRot: 2, targetRot: 0 }
        ]
      }
    },
    {
      num: 37, name: "O Alfabeto Espelhado do Lich", type: "logica", difficulty: "medio",
      themes: ["cripta", "ruina_arcana", "mansao"],
      readAloud: "Na parede há uma frase aparentemente sem sentido: 'ZUL A EGAPA'. Sobre a mesa repousa um pequeno espelho de aço polido e duas tochas acesas.",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "As letras estão invertidas da direita para a esquerda." },
        { skill: "Percepção", dcOffset: 0, text: "Lendo de trás para frente (ou no espelho), forma-se uma instrução em Comum." },
        { skill: "Arcanismo", dcOffset: 1, text: "'ZUL A EGAPA' ao contrário lê-se 'APAGA A LUZ'." }
      ],
      solution: "Apagar todas as luzes da sala (as tochas da mesa e as do grupo) — a porta brilha em azul e abre.",
      altSolution: "Conjurar Escuridão mágica sobre a inscrição ativa o selo na hora.",
      failConsequence: "Tocar a porta com luz acesa dispara raio necrótico (TR CON; dano Necrótico).",
      failDmgType: "Necrótico", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Abre a passagem secreta sem despertar sombras."
    },
    {
      num: 38, name: "A Sequência das Estrelas Cadentes", type: "logica", difficulty: "medio",
      themes: ["piramide", "ruina_arcana", "templo_submerso"],
      readAloud: "Cinco gemas azuis embutidas na porta acendem em uma sequência repetitiva quando você se aproxima: 1 piscada, 2 piscadas, 3 piscadas, 5 piscadas... e a quinta gema espera ser pressionada um certo número de vezes.",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Observe a soma dos dois números anteriores: 1+2 = 3; 2+3 = 5..." },
        { skill: "Arcanismo", dcOffset: 0, text: "É uma progressão clássica onde cada termo é a soma dos dois anteriores (Fibonacci)." },
        { skill: "História", dcOffset: 1, text: "3 + 5 = 8. Pressione a quinta gema exatamente 8 vezes." }
      ],
      solution: "Pressionar a quinta gema exatamente 8 vezes (sequência 1, 2, 3, 5, 8).",
      altSolution: "Dissipar Magia (CD +3) neutraliza a trava matemática.",
      failConsequence: "Pulso arcano empurra todos para longe da porta (TR FOR; dano de Energia).",
      failDmgType: "Energia", failSave: "TR FOR", maxAttempts: 3,
      rewardHook: "Abre o cofre astronômico com o mapa estelar intacto."
    },
    {
      num: 39, name: "Os Três Baús das Etiquetas Trocadas", type: "logica", difficulty: "dificil",
      themes: ["fortaleza", "mansao", "esgoto"],
      readAloud: "Três baús fechados trazem placas metálicas: 'OURO', 'VENENO' e 'OURO E VENENO'. Um bilhete do antigo dono ri: 'TODAS as três etiquetas estão erradas! Você pode espiar apenas UMA moeda ou frasco por um furo de apenas UM baú antes de escolher qual abrir.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Comece espiando o baú rotulado 'OURO E VENENO' — como a placa está errada, ele só pode ter um único conteúdo!" },
        { skill: "Intuição", dcOffset: 0, text: "Se sair ouro de 'OURO E VENENO', esse é o baú só de OURO; logo 'VENENO' não pode ser veneno, sendo o misto." },
        { skill: "Arcanismo", dcOffset: 1, text: "Se sair veneno de 'OURO E VENENO', então o baú rotulado 'VENENO' é o verdadeiro baú só de OURO!" }
      ],
      solution: "Espiar o baú 'OURO E VENENO': se vier ouro, abra-o; se vier veneno, abra o baú rotulado 'VENENO' (que obrigatoriamente contém só ouro).",
      altSolution: "Detectar Veneno e Doença revela os frascos sem precisar resolver a dedução.",
      failConsequence: "Abrir um baú com veneno estoura nuvem tóxica (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 1,
      rewardHook: "Garante o baú de ouro limpo sem perder tesouro nem sofrer veneno."
    },
    {
      num: 40, name: "O Mosaico da Serpente Infinita", type: "logica", difficulty: "facil",
      themes: ["selva", "piramide", "templo_submerso"],
      readAloud: "Um mosaico circular no chão mostra uma serpente dourada dividida em quatro arcos móveis, mas sua cabeça e cauda estão separadas. A inscrição diz: 'Quando o fim tocar o começo, o ciclo se completará.'",
      hints: [
        { skill: "Religião", dcOffset: -1, text: "É o símbolo antigo do Ouroboros — a serpente que morde a própria cauda." },
        { skill: "Investigação", dcOffset: 0, text: "Os blocos giram com facilidade formando um círculo fechado contínuo." },
        { skill: "Percepção", dcOffset: 1, text: "Alinhe a boca da serpente exatamente sobre a ponta da cauda." }
      ],
      solution: "Girar os arcos do mosaico até a boca da serpente fechar sobre sua própria cauda.",
      altSolution: "Erguer a tampa central com pé de cabra (Atletismo CD +4).",
      failConsequence: "Dardos finos disparam das presas de pedra (TR DES; dano Perfurante).",
      failDmgType: "Perfurante", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "O centro do mosaico desce em escada espiral."
    },
    {
      num: 41, name: "A Runa que Falta no Pentagrama", type: "logica", difficulty: "medio",
      themes: ["ruina_arcana", "vulcao", "cripta"],
      readAloud: "Um pentagrama no piso exibe quatro símbolos nos vértices: Fogo, Água, Terra e Ar. O quinto vértice está vazio, com um pedaço de giz prateado ao lado e a nota: 'Quatro formam o corpo do mundo; o quinto une todos eles na centelha da vida.'",
      hints: [
        { skill: "Arcanismo", dcOffset: -1, text: "Os quatro elementos materiais já estão lá; falta o quinto elemento etéreo." },
        { skill: "Religião", dcOffset: 0, text: "O quinto elemento clássico é Espírito, Alma ou Éter (representado por uma estrela ou espiral)." },
        { skill: "Investigação", dcOffset: 1, text: "Desenhar uma estrela/coração ou pronunciar 'Espírito' / 'Alma' no vértice completa o selo." }
      ],
      solution: "Desenhar o símbolo do Espírito/Alma (ou colocar a mão viva sobre o vértice vazio dizendo 'Alma'/'Espírito').",
      altSolution: "Conjurar Dissipar Magia (3º círculo+) sobre o pentagrama.",
      failConsequence: "Chama elemental salta dos 4 vértices preenchidos (TR DES; dano de Fogo).",
      failDmgType: "Fogo", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Ativa o círculo de teleporte ou abre a câmara arcana."
    },
    {
      num: 42, name: "As Cinco Taças do Banquete Real", type: "logica", difficulty: "dificil",
      themes: ["mansao", "fortaleza", "cripta"],
      readAloud: "Cinco taças numeradas (1 a 5) contêm líquidos coloridos. A nota diz: 'Apenas UMA taça abre a porta; as outras envenenam. A taça certa NÃO está nas pontas; está à direita da taça Vermelha (2); e NÃO é a taça Azul (4). Qual taça deve ser derramada na bacia?'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Não está nas pontas elimina 1 e 5 — restam apenas 2, 3 e 4." },
        { skill: "Intuição", dcOffset: 0, text: "Está à direita da taça 2 (Vermelha), logo só pode ser 3 ou 4." },
        { skill: "Medicina", dcOffset: 1, text: "Como não é a taça 4 (Azul), a única resposta possível é a taça 3!" }
      ],
      solution: "Derramar (ou beber) exclusivamente a taça número 3.",
      altSolution: "Detectar Veneno e Doença identifica instantaneamente a única taça pura.",
      failConsequence: "Qualquer outra taça libera vapor tóxico (TR CON; dano de Veneno).",
      failDmgType: "Veneno", failSave: "TR CON", maxAttempts: 2,
      rewardHook: "Destrava a porta secreta atrás do salão de banquetes."
    },
    {
      num: 43, name: "O Caminho Sem Voltar Atrás", type: "logica", difficulty: "medio",
      themes: ["piramide", "ruina_arcana", "templo_submerso"],
      readAloud: "Um pedestal mostra seis runas ligadas por canais de ouro em forma de estrela. O desafio diz: 'Acenda todos os seis canais traçando o desenho com o dedo SEM tirar o dedo da pedra e SEM passar duas vezes pela mesma linha.'",
      hints: [
        { skill: "Investigação", dcOffset: -1, text: "Observe quantas linhas saem de cada ponto — comece sempre por um ponto com número ímpar de saídas." },
        { skill: "Arcanismo", dcOffset: 0, text: "Há apenas dois pontos com 3 linhas saindo (base esquerda e base direita)." },
        { skill: "Intuição", dcOffset: 1, text: "Comece na base esquerda, suba, feche o laço superior e termine na base direita." }
      ],
      solution: "Iniciar o traço em um dos dois vértices de grau ímpar (base esquerda ou direita) e concluir no outro sem repetir segmentos.",
      altSolution: "Teste de INT (Investigação CD +2) resolve o traçado euleriano em 1 rodada.",
      failConsequence: "As runas descarregam faísca no dedo (TR DES; dano Elétrico).",
      failDmgType: "Elétrico", failSave: "TR DES", maxAttempts: 3,
      rewardHook: "Ilumina toda a parede destravando o santuário."
    },
    {
      num: 44, name: "O Pacto dos Três Sábios", type: "logica", difficulty: "dificil",
      themes: ["cripta", "ruina_arcana", "mansao"],
      readAloud: "Três retratos falam ao mesmo tempo sobre a chave oculta em uma de três urnas (Bronze, Prata e Ouro). Bronze diz: 'A chave está aqui.' Prata diz: 'A chave não está aqui.' Ouro diz: 'A chave não está em Bronze.' Apenas UM retrato diz a verdade!",
      hints: [
        { skill: "Intuição", dcOffset: -1, text: "Teste cada hipótese e conte quantos retratos ficariam verdadeiros." },
        { skill: "Investigação", dcOffset: 0, text: "Se estivesse em Bronze, Bronze e Prata diriam a verdade (2 verdades — impossível). Se estivesse em Ouro, Prata e Ouro diriam a verdade (2 verdades — impossível)." },
        { skill: "História", dcOffset: 1, text: "Apenas se estiver em Prata haverá exatamente 1 verdade (a fala de Ouro)." }
      ],
      solution: "Abrir a urna de Prata (nela, apenas Ouro diz a verdade; Bronze e Prata mentem).",
      altSolution: "Detectar Magia ou Localizar Objeto aponta a chave na urna de Prata.",
      failConsequence: "Abrir a urna errada solta cinzas malditas (TR CON; dano Necrótico).",
      failDmgType: "Necrótico", failSave: "TR CON", maxAttempts: 1,
      rewardHook: "Recupera a chave mestra da ala superior."
    },
    {
      num: 45, name: "A Porta do Nome Esquecido", type: "logica", difficulty: "facil",
      themes: ["cripta", "fortaleza", "mansao"],
      readAloud: "Cinco blocos de letras formam o anagrama embaralhado 'A M A L' sobre a porta do mausoléu, ao lado de uma pintura de um espírito translúcido ascendendo ao céu.",
      hints: [
        { skill: "Percepção", dcOffset: -1, text: "Os blocos de pedra deslizam lateralmente nos trilhos." },
        { skill: "Religião", dcOffset: 0, text: "A pintura retrata exatamente a palavra que deve ser formada." },
        { skill: "Investigação", dcOffset: 1, text: "Reorganize as letras A-M-A-L para formar 'A L M A'." }
      ],
      solution: "Deslizar os blocos para formar a palavra 'ALMA' (aceite também 'LAMA' se o mestre quiser um caminho alternativo para os esgotos!).",
      altSolution: "Ferramentas de Ladrão (CD +2) soltam o pino lateral do trilho.",
      failConsequence: "Sopro fúnebre gélido sai das frestas (TR CON; dano de Frio).",
      failDmgType: "Frio", failSave: "TR CON", maxAttempts: 3,
      rewardHook: "Destrava o santuário ancestral do Livro da Alma."
    }
  ];

  reg.registerPuzzles(PUZZLES_LOTE_01, {
    packId: "puzzles_lote_01",
    label: "Lote 01 — 45 Puzzles: Charadas, Mecanismos & Lógica (#001–#045)",
    source: "Livro da Alma v7.0 (Puzzles 01)"
  });
})(window);
