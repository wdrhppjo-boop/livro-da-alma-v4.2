/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 3, ENTREGA 3.1: 100 ARMADILHAS DE BIOMAS (#101–#200)
   Arquivo: data/mestre/armadilhas/lote-02-biomas.js
   Dependência: data/mestre/armadilhas/registro-armadilhas.js
   Conteúdo:
     - #101–#117: Floresta / Selva (17 armadilhas)
     - #118–#134: Caverna / Mina (17 armadilhas)
     - #135–#150: Subaquática / Costa (16 armadilhas)
     - #151–#167: Torre Arcana (17 armadilhas — Parte 2)
     - #168–#184: Cidade / Esgoto (17 armadilhas — Parte 2)
     - #185–#200: Planar / Covil (16 armadilhas — Parte 2)
   ============================================================================ */

(function (global) {
  "use strict";

  const reg = global.LIVRO_ALMA_ARMADILHAS;
  if (!reg || typeof reg.registerTraps !== "function") {
    console.error("LIVRO_ALMA_ARMADILHAS não encontrado. Carregue registro-armadilhas.js antes de lote-02-biomas.js.");
    return;
  }

  function mk(num, name, severity, location, type, dmgType, dieSides, mode, trigger, detectSkill, disarm, effect, counter, conditionId) {
    return {
      num,
      id: `trap_${String(num).padStart(3, "0")}`,
      name,
      severity,
      location,
      type,
      dmgType,
      dieSides,
      mode,
      trigger,
      detectSkill,
      disarm,
      effect,
      counter,
      conditionId: conditionId || null
    };
  }

  const TRAPS_LOTE_02 = [
    /* ========================================================================
       BIOMA 1 — FLORESTA / SELVA (#101–#117)
       ======================================================================== */
    mk(101, "Chicote de Cipó Espinhoso", "incomodo", "floresta_selva", "mecanica", "Cortante", 8, "Ataque",
      "Romper o fio de fibra vegetal camuflado entre raízes na trilha.",
      "Percepção / Sobrevivência", "Cortar o nó de tensão na árvore lateral (Ferramentas de Ladrão ou adaga).",
      "Um ramo curvado sob tensão chicoteia a altura do peito, causando dano Cortante e aplicando Hemorragia em acerto.",
      "Andar fora da trilha principal ou testar a vegetação à frente com um galho longo.", "hemorragia"),

    mk(102, "Fosso de Estacas de Bambu", "perigoso", "floresta_selva", "mecanica", "Perfurante", 10, "TR DES",
      "Pisar sobre a esteira de folhas secas cobrindo o buraco de 3×3 m.",
      "Percepção / Sobrevivência", "Remover a camada de folhas e assentar tábuas ou contornar pelas bordas firmes.",
      "A vítima cai 4,5 m sobre estacas endurecidas no fogo; falha causa dano Perfurante e aplica condição Manco.",
      "Observar a ausência de pegadas de animais sobre o centro da clareira.", "manco"),

    mk(103, "Ninho Suspenso de Vespas-Brasa", "incomodo", "floresta_selva", "ambiental", "Veneno", 6, "TR CON",
      "Atingir a corda ligada a um galho alto ou fazer barulho forte sob a copa.",
      "Percepção / Natureza", "Soltar o contrapeso devagar ou afugentar o enxame com fumaça densa.",
      "O ninho estoura no solo liberando enxame irritado (esfera de 4,5 m): dano de Veneno e aplica Abalado (perde Reação).",
      "Tochas com ervas úmidas criam fumaça que dá Vantagem no TR contra as picadas.", "atordoado_leve"),

    mk(104, "Esporos da Orquídea Cegante", "incomodo", "floresta_selva", "alquimica", "Veneno", 6, "TR CON",
      "Aproximar-se a menos de 1,5 m do broto carmesim vibrante.",
      "Natureza / Percepção", "Colher a cápsula com pano molhado (Kit de Herbalismo) sem agitar o caule.",
      "Jato de pólen cáustico em cone de 3 m: causa dano de Veneno e aplica Visão Prejudicada por 1 minuto.",
      "Lavar os olhos com água limpa encerra a Visão Prejudicada como Ação.", "visao_prej"),

    mk(105, "Laço de Pé para a Copa", "incomodo", "floresta_selva", "mecanica", "Concussão", 6, "TR DES",
      "Pisar dentro do círculo de corda escondido sob musgo fofo.",
      "Percepção / Sobrevivência", "Desarmar o pino de madeira enterrado junto à raiz principal.",
      "Iça a vítima 4,5 m de cabeça para baixo (Impedido) e a choca contra o tronco causando dano de Concussão.",
      "A corda tem CA 11 e 6 PV (imune a dano de Concussão); cortá-la faz o alvo cair 4,5 m.", null),

    mk(106, "Tronco Pêndulo de Caçadores", "perigoso", "floresta_selva", "mecanica", "Concussão", 10, "TR DES",
      "Pisar na tábua podre no meio de uma passagem estreita entre duas árvores.",
      "Percepção", "Calçar a alavanca de liberação no tronco superior com um píton.",
      "Um tronco cravado de tocos balança por uma linha de 6 m: dano de Concussão, empurra 3 m e derruba Caído.",
      "Deitar-se Caído como reação antes do impacto concede Vantagem no TR.", null),

    mk(107, "Seiva Resinoso-Inflamável", "perigoso", "floresta_selva", "alquimica", "Ácido", 8, "TR DES",
      "Pisar na bolsa de couro cheia de resina oculta na forquilha acima da trilha.",
      "Investigação / Natureza", "Furar a bolsa à distância com flecha para escoar o líquido no chão.",
      "Banha uma área de 3×3 m em seiva pegajosa: terreno difícil, dano leve de Ácido e aplica Inflamável por 10 min.",
      "Evitar tochas ou magias de Fogo até remover a resina com água e areia.", "inflamavel"),

    mk(108, "Dardos de Zarabatana em Totem", "perigoso", "floresta_selva", "alquimica", "Veneno", 8, "Ataque",
      "Tocar o ídolo de madeira ou ultrapassar a linha de pedras pintadas.",
      "Percepção / Investigação", "Tampar os quatro furos do totem com lama espessa ou desarmar o fole interno.",
      "Dispara rajada de dardos untados com curare: dano de Veneno e aplica Envenenado por 1 minuto.",
      "Escudos erguidos concedem +2 CA adicional contra os dardos do totem.", null),

    mk(109, "Raízes Estranguladoras Feéricas", "perigoso", "floresta_selva", "magica", "Concussão", 8, "TR FOR",
      "Pisar no anel de cogumelos prateados sem proferir saudação em Silvestre.",
      "Arcanismo / Natureza", "Dissipar Magia ou quebrar o cristal verde enterrado no centro do círculo.",
      "Raízes emergem num raio de 4,5 m prendendo as vítimas (Agarrado/Impedido) e esmagando-as no aperto.",
      "Dano de Fogo contra as raízes (CA 12, 15 PV) liberta imediatamente quem estiver preso.", null),

    mk(110, "Pântano Falso de Folhagem", "incomodo", "floresta_selva", "ambiental", "Ácido", 6, "TR FOR",
      "Caminhar sobre o tapete denso de samambaias cobrindo um brejo ácido.",
      "Sobrevivência / Natureza", "Sondar o terreno com vara e traçar caminho pelas raízes de cipreste.",
      "Afunda até a cintura: aplica Ensopado, terreno difícil extremo e dano de Ácido pela água estagnada.",
      "Um aliado com corda concede Vantagem no teste de Atletismo para sair.", "ensopado"),

    mk(111, "Armadilha de Urso Serrilhada", "perigoso", "floresta_selva", "mecanica", "Perfurante", 10, "TR DES",
      "Pisar nas mandíbulas metálicas cobertas por terra fofa e musgo.",
      "Percepção / Sobrevivência", "Acionar a mola com um galho grosso ou travar a língua central (Ladrão).",
      "Fecha-se na canela com estalo metálico: dano Perfurante, deslocamento 0 m e aplica Membro Inutilizado (perna).",
      "Abrir as mandíbulas exige Ação e teste de FOR (Atletismo) igual à CD da armadilha.", "membro_inut"),

    mk(112, "Névoa Silenciadora do Musgo-Cinza", "incomodo", "floresta_selva", "alquimica", "Veneno", 6, "TR CON",
      "Esmagar os bulbos cinzentos que cobrem troncos caídos.",
      "Natureza / Percepção", "Contornar os troncos ou queimar os bulbos à distância com fogo.",
      "Libera nuvem espessa de 4,5 m que irrita a garganta: dano de Veneno e aplica condição Mudo por 1 minuto.",
      "Beber água ou receber Restauração Menor encerra a condição Mudo imediatamente.", "mudo"),

    mk(113, "Chuva de Frutos Explosivos", "perigoso", "floresta_selva", "ambiental", "Fogo", 8, "TR DES",
      "Sacudir o tronco ou lançar magia sonora sob a copa da árvore-brasa.",
      "Natureza / Percepção", "Colher os frutos maduros com cuidado antes que se soltem sozinhos.",
      "Dezenas de vagens estouram ao tocar o chão (raio de 4,5 m): dano de Fogo e aplica Queimando.",
      "Cobertura sob galhos grossos ou escudos erguidos garante Vantagem no TR.", "queimando"),

    mk(114, "Rede de Espinhos Sanguessugas", "perigoso", "floresta_selva", "mecanica", "Perfurante", 8, "TR DES",
      "Pisar na clareira iscada com uma mochila abandonada no centro.",
      "Investigação / Sobrevivência", "Cortar os quatro cabos de sustentação amarrados nos troncos altos.",
      "Uma rede de cipós farpados cai sobre área de 4,5×4,5 m: Impedido, dano Perfurante e aplica Hemorragia.",
      "Cortar a rede (CA 12, 12 PV, vulnerável a Cortante) abre saída imediata.", "hemorragia"),

    mk(115, "Pólen Alucinógeno da Selva", "perigoso", "floresta_selva", "magica", "Psíquico", 8, "TR SAB",
      "Atravessar o túnel de flores lilases sem cobrir nariz e boca.",
      "Natureza / Arcanismo", "Dispersar o pólen com Lufada de Vento ou queimar as flores secas.",
      "Visões de predadores ilusórios: dano Psíquico e o alvo usa sua Reação para atacar a criatura mais próxima.",
      "Pano umedecido no rosto concede Vantagem no Teste de Resistência.", null),

    mk(116, "Desmoronamento de Barranco", "mortal", "floresta_selva", "ambiental", "Concussão", 10, "TR DES",
      "Cortar as raízes de sustentação ou caminhar pesado na borda da ravina.",
      "Sobrevivência / Percepção", "Prender cordas de segurança nas árvores a montante antes de atravessar.",
      "O talude cede arrastando pedras e troncos por 9 m: dano pesado de Concussão, Caído e Ferimento Interno.",
      "Estar preso por corda de escalada impede a queda e reduz o dano à metade.", "ferimento_int"),

    mk(117, "Ídolo Amaldiçoado do Caçador", "mortal", "floresta_selva", "magica", "Necrótico", 10, "TR CON",
      "Profanar o altar tribal ou arrancar as presas incrustadas no totem.",
      "Religião / Arcanismo", "Dissipar Magia ou oferecer 1 ramo verde/vermelho como tributo pacífico.",
      "Pulso sombrio em esfera de 6 m: dano Necrótico severo e aplica Vulnerável até o fim do próximo turno.",
      "Afastar-se atrás de cobertura total bloqueia a linha de efeito do ídolo.", "vulneravel"),

    /* ========================================================================
       BIOMA 2 — CAVERNA / MINA (#118–#134)
       ======================================================================== */
    mk(118, "Escora Sabotada de Galeria", "perigoso", "caverna_mina", "mecanica", "Concussão", 10, "TR DES",
      "Esbarrar na viga rachada ou disparar magia de concussão/trovão no túnel.",
      "Investigação / Ferramentas de Pedreiro", "Cunhar nova escora ou amarrar a viga com corda antes de passar.",
      "O teto desaba numa área de 3×3 m: dano de Concussão, terreno difícil e alvo preso (FOR para se soltar).",
      "Anões têm Vantagem automática para detectar rachaduras de alvenaria/rocha.", null),

    mk(119, "Bolso de Grisu (Gás de Mina)", "mortal", "caverna_mina", "alquimica", "Fogo", 10, "TR DES",
      "Entrar no túnel baixo portando chama aberta (tocha, vela ou magia de Fogo).",
      "Natureza / Percepção (cheiro de enxofre)", "Usar luz mágica fria (Luz/Deriva) ou ventilar o túnel antes de entrar.",
      "Detonação violenta em cubo de 6 m: dano massivo de Fogo, aplica Queimando e derruba Caído.",
      "Um canário ou familiar pequeno alerta do gás antes de qualquer faísca.", "queimando"),

    mk(120, "Vagonete Desgovernado nos Trilhos", "perigoso", "caverna_mina", "mecanica", "Concussão", 10, "TR DES",
      "Atravessar o cruzamento dos trilhos acionando o pino de trava na rampa.",
      "Percepção / Investigação", "Inserir um pé de cabra ou rocha nos trilhos a 6 m de distância.",
      "Um vagonete carregado de minério desce em linha de 18 m: dano de Concussão, empurra 4,5 m e aplica Manco.",
      "Salto para os nichos laterais do túnel garante sucesso automático no TR.", "manco"),

    mk(121, "Estalactites Ressonantes", "perigoso", "caverna_mina", "ambiental", "Perfurante", 10, "TR DES",
      "Gritar, soar chifre ou causar dano Trovejante na câmara cristalina.",
      "Percepção / Natureza", "Avançar em silêncio (Furtividade) ou derrubar as pontas soltas à distância.",
      "Lanças de calcário chovem numa área de 4,5×4,5 m: dano Perfurante e aplica Hemorragia.",
      "Escudos erguidos acima da cabeça concedem +2 no Teste de Resistência.", "hemorragia"),

    mk(122, "Poço Oculto de Mineração", "perigoso", "caverna_mina", "mecanica", "Concussão", 8, "TR DES",
      "Pisar sobre as tábuas apodrecidas cobrindo o poço vertical de 9 m.",
      "Investigação / Percepção", "Usar prancha nova ou corda ancorada nas vigas laterais.",
      "A madeira cede de súbito: dano de queda (Concussão) e risco de Membro Inutilizado em falha por 5+.",
      "Queda Suave ou kit de escalada neutraliza o impacto.", "membro_inut"),

    mk(123, "Fissura de Vapor Vulcânico", "perigoso", "caverna_mina", "ambiental", "Fogo", 8, "TR CON",
      "Pisar sobre a crosta fina quente que veda o duto geotérmico.",
      "Natureza / Percepção", "Desviar a pressão abrindo fenda lateral com picareta à distância.",
      "Coluna de vapor escaldante (cilindro de 3 m): dano de Fogo e aplica Visão Prejudicada pela névoa quente.",
      "Armaduras pesadas seladas reduzem o dano do vapor em 2 pontos.", "visao_prej"),

    mk(124, "Poeira de Quartzo Cortante", "incomodo", "caverna_mina", "ambiental", "Cortante", 6, "TR CON",
      "Correr ou bater picareta na parede pulverulenta sem proteção facial.",
      "Natureza / Investigação", "Umedecer o pó com água antes de atravessar a galeria.",
      "Nuvem de microcristais (cubo de 4,5 m): dano Cortante interno e aplica Ferimento Interno (tosse aguda).",
      "Cobrir boca e nariz com pano molhado concede Vantagem no TR.", "ferimento_int"),

    mk(125, "Barril de Pólvora com Estopim Fino", "mortal", "caverna_mina", "alquimica", "Fogo", 10, "TR DES",
      "Abrir a caixa de ferramentas dos mineiros acionando o sílex oculto.",
      "Investigação / Ferramentas de Funileiro", "Cortar o cordão do sílex ou encharcar o barril com 1 cantil de água.",
      "Explosão em esfera de 6 m: dano de Fogo, aplica Queimando e ensurdece todos por 1 rodada.",
      "Arremessar água ou conjurar Criar Água inutiliza a pólvora instantaneamente.", "queimando"),

    mk(126, "Lagoa de Ácido Sulfúrico", "perigoso", "caverna_mina", "ambiental", "Ácido", 8, "TR DES",
      "Escorregar na borda lisa de pedra molhada junto à poça verde-amarelada.",
      "Natureza / Percepção", "Espalhar areia ou cal sobre a borda e avançar preso por corda.",
      "Respingos ou queda parcial na poça: dano de Ácido, aplica Ensopado e exige 1 Teste de Dureza nas botas/armadura.",
      "Neutralizar com cinzas de fogueira ou água limpa reduz o efeito contínuo.", "ensopado"),

    mk(127, "Cabo de Elevador Rompido", "perigoso", "caverna_mina", "mecanica", "Concussão", 10, "TR DES",
      "Subir mais de 120 kg na plataforma suspensa sobre o abismo da mina.",
      "Investigação / Carpinteiro", "Reforçar o guincho com corda de seda extra e travar a catraca.",
      "O cabo estoura derrubando a gaiola 6 m abaixo: dano de Concussão e aplica Abalado pelo choque.",
      "Atravessar uma pessoa por vez evita acionar o limite de ruptura.", "atordoado_leve"),

    mk(128, "Cristais Zumbidores de Eco", "incomodo", "caverna_mina", "magica", "Trovejante", 8, "TR CON",
      "Bater metal contra metal ou lançar magia perto dos grandes geodos azuis.",
      "Arcanismo / Percepção", "Envolver os cristais com cobertores pesados para abafar a vibração.",
      "Onda harmônica em esfera de 6 m: dano Trovejante, quebra Concentração e aplica condição Mudo por 1 turno.",
      "Magia Silêncio neutraliza totalmente os cristais.", "mudo"),

    mk(129, "Gás Sonífero das Fendas Profundas", "perigoso", "caverna_mina", "alquimica", "Veneno", 6, "TR CON",
      "Descer na depressão do piso onde o gás incolor mais pesado se acumula.",
      "Natureza / Medicina", "Dispersar com vento mágico ou cruzar elevado usando escada/cordas.",
      "Causa dano de Veneno e quem falhar por 5+ cai Inconsciente por 1 minuto (acorda ao sofrer dano).",
      "Elfos e criaturas imunes a sono mágico têm sucesso automático contra a inconsciência.", null),

    mk(130, "Armadilha de Lâmina em Nicho de Gema", "incomodo", "caverna_mina", "mecanica", "Cortante", 8, "TR DES",
      "Enfiar a mão na fenda brilhante para puxar o cristal solto.",
      "Investigação", "Usar pinça longa ou desarmar a guilhotina interna com Ferramentas de Ladrão.",
      "Lâmina oculta desce sobre o pulso: dano Cortante e aplica Hemorragia severa.",
      "Puxar a gema com um gancho de ferro ou Mãos Mágicas evita qualquer risco.", "hemorragia"),

    mk(131, "Enxurrada de Galeria Inundada", "perigoso", "caverna_mina", "ambiental", "Concussão", 8, "TR FOR",
      "Quebrar o tampão de argila que contém o lençol freático lateral.",
      "Natureza / Pedreiro", "Perfurar um dreno baixo gradual em vez de abrir a parede inteira.",
      "Tromba d'água varre 12 m de corredor: dano de Concussão, arrasta 6 m, derruba Caído e aplica Ensopado.",
      "Pítons e cordas ancoradas na parede concedem Vantagem no TR de FOR.", "ensopado"),

    mk(132, "Veio de Minério Radio-Arcano", "mortal", "caverna_mina", "magica", "Radiante", 8, "TR CON",
      "Permanecer a até 3 m do filão pulsante sem proteção de chumbo ou magia.",
      "Arcanismo / Natureza", "Cobrir o veio com placa metálica ou pedra espessa usando magia à distância.",
      "Pulso abrasador de luz fria: dano Radiante e aplica Vulnerável até o fim do próximo turno.",
      "Cobertura total atrás de pilares interrompe completamente a radiação.", "vulneravel"),

    mk(133, "Tocaia de Estrepes de Ferro Anão", "incomodo", "caverna_mina", "mecanica", "Perfurante", 6, "TR DES",
      "Avançar em velocidade normal pela curva escura do túnel.",
      "Percepção", "Varrer os estrepes com escudo ou capa pesada.",
      "Cobre 3×3 m: dano Perfurante nos pés e aplica condição Manco até receber cura ou Medicina.",
      "Mover-se a metade do deslocamento permite atravessar sem precisar de TR.", "manco"),

    mk(134, "Esporos Negros da Mina Abandonada", "mortal", "caverna_mina", "alquimica", "Necrótico", 10, "TR CON",
      "Abrir o refeitório selado dos mineiros liberando mofo necrótico.",
      "Medicina / Natureza", "Purificar a área com fogo controlado antes de entrar na câmara.",
      "Nuvem de 6 m: dano Necrótico, aplica Envenenado e impede recuperação de PV por 1 minuto.",
      "Restauração Menor ou tochas lançadas de longe destroem os esporos.", null),

    /* ========================================================================
       BIOMA 3 — SUBAQUÁTICA / COSTA (#135–#150)
       ======================================================================== */
    mk(135, "Rede de Pesca com Anzóis Farpados", "incomodo", "subaquatica_costa", "mecanica", "Perfurante", 8, "TR DES",
      "Nadar ou caminhar pelo canal estreito entre recifes submersos.",
      "Percepção / Sobrevivência", "Cortar as boias de contrapeso com adaga antes de atravessar.",
      "Enreda o alvo (Impedido) puxando-o para o fundo com dano Perfurante e Hemorragia.",
      "Armas Cortantes subaquáticas (adaga/espada curta) cortam a rede (CA 11, 10 PV).", "hemorragia"),

    mk(136, "Recife de Coral Navalha", "perigoso", "subaquatica_costa", "ambiental", "Cortante", 8, "TR DES",
      "Ser empurrado pela rebentação ou nadar rápido entre as colunas de coral.",
      "Natureza / Percepção", "Traçar rota pela superfície calma ou vestir armadura de couro/placas.",
      "Lâminas calcárias rasgam pele e trajes: dano Cortante e aplica Hemorragia (atrai predadores marinhos!).",
      "Mover-se com cautela (metade da natação) evita o teste.", "hemorragia"),

    mk(137, "Anêmona Gigante Paralisante", "perigoso", "subaquatica_costa", "ambiental", "Veneno", 8, "TR CON",
      "Tocar o tapete colorido no fundo do cais submerso ou naufrágio.",
      "Natureza / Percepção", "Afastar os tentáculos com uma lança longa ou isca de carne.",
      "Descarga urticante em área de 3×3 m: dano de Veneno e aplica Membro Inutilizado (braço ou perna).",
      "Vinagre ou álcool (Cervejeiro) sobre a queimadura dá Vantagem para encerrar o efeito.", "membro_inut"),

    mk(138, "Redemoinho de Sifão Costeiro", "perigoso", "subaquatica_costa", "ambiental", "Concussão", 8, "TR FOR",
      "Nadar sobre a fenda submersa durante a mudança de maré.",
      "Natureza / Navegador", "Aguardar 10 minutos pela virada da maré ou prender corda na costa.",
      "Suga criaturas a até 6 m contra as rochas: dano de Concussão, Ensopado e perde 1 minuto de fôlego.",
      "Natação natural ou magia Movimentação Livre ignora a sucção.", "ensopado"),

    mk(139, "Mina Naval Alquímica (Bóia de Ferro)", "mortal", "subaquatica_costa", "alquimica", "Fogo", 10, "TR DES",
      "Encostar nos pinos de cobre da esfera ancorada logo abaixo da linha d'água.",
      "Percepção / Navegador", "Cortar a corrente abaixo da esfera sem tocar os pinos (Ladrão).",
      "Detona em esfera de 6 m (também debaixo d'água por alquimia grega): dano de Fogo/Trovejante e aplica Abalado.",
      "Disparar de longe com arco/besta detona a mina com segurança.", "atordoado_leve"),

    mk(140, "Bolsa de Tinta Cáustica de Lula", "incomodo", "subaquatica_costa", "alquimica", "Ácido", 6, "TR CON",
      "Abrir o baú de naufrágio rompendo a bexiga presa sob a tampa.",
      "Investigação", "Desencaixar a bexiga pela dobradiça traseira antes de levantar a tampa.",
      "Nuvem negra de 4,5 m de escuridão total na água: dano de Ácido e aplica Visão Prejudicada por 1 min.",
      "Sair da nuvem e enxaguar o rosto em água limpa remove a penalidade visual.", "visao_prej"),

    mk(141, "Arpão de Mola de Navio Naufragado", "perigoso", "subaquatica_costa", "mecanica", "Perfurante", 10, "Ataque",
      "Cruzar a porta da cabine do capitão acionando o cabo tenso no batente.",
      "Investigação / Percepção", "Desengatar a trava de bronze do lançador fixado na parede oposta.",
      "Dispara arpão com cabo de aço: dano Perfurante alto e puxa a vítima 3 m na direção do lançador (Agarrado).",
      "Entrar pela vigia lateral evita a linha de tiro da porta.", null),

    mk(142, "Onda Súbita de Rocha Escorregadia", "incomodo", "subaquatica_costa", "ambiental", "Concussão", 6, "TR FOR",
      "Caminhar na trilha costeira baixa durante maré alta.",
      "Natureza / Percepção", "Cronometrar o intervalo das ondas maiores e usar botas com ganchos.",
      "Impacto da onda contra o paredão: dano de Concussão, derruba Caído e aplica Ensopado.",
      "Agarrar-se às cracas ou corda guia concede Vantagem no TR.", "ensopado"),

    mk(143, "Fonte Hidrotermal Fervente", "perigoso", "subaquatica_costa", "ambiental", "Fogo", 10, "TR CON",
      "Nadar sobre a chaminé vulcânica submarina no momento da erupção.",
      "Natureza / Percepção", "Observar o ciclo de bolhas (erupção a cada 3 rodadas) e passar no intervalo.",
      "Jato de água fervente e minerais (cilindro de 6 m): dano de Fogo (ignora resistência aquática comum).",
      "Passar a mais de 4,5 m acima da chaminé evita a zona letal.", null),

    mk(144, "Enguias-Choque em Ânfora Quebrada", "perigoso", "subaquatica_costa", "ambiental", "Elétrico", 8, "TR CON",
      "Mexer nas ânforas acumuladas no fundo do porão alagado.",
      "Natureza / Percepção", "Empurrar as ânforas com um remo ou atrair as enguias com isca.",
      "Descarga elétrica na água (esfera de 4,5 m): dano Elétrico (alvos Ensopados têm Desvantagem!) e aplica Abalado.",
      "Resistência a Elétrico ou luvas isolantes de couro grosso reduzem o impacto.", "atordoado_leve"),

    mk(145, "Escotilha de Pressão Travada", "perigoso", "subaquatica_costa", "mecanica", "Concussão", 8, "TR FOR",
      "Entrar na câmara de ar do casco afundado sem calçar a escotilha pesada.",
      "Investigação", "Inserir cunha de ferro na dobradiça da escotilha.",
      "A tampa fecha com força esmagadora prendendo o grupo enquanto a água sobe rapidamente (risco de afogamento).",
      "Teste combinado de FOR ou Pé de Cabra abre a escotilha em 1 Ação.", null),

    mk(146, "Ostra-Lâmina Gigante", "perigoso", "subaquatica_costa", "ambiental", "Perfurante", 10, "TR DES",
      "Tentar arrancar a pérola cintilante de dentro da concha de 1,5 m.",
      "Natureza / Percepção", "Inserir uma barra de ferro resistente entre as valvas antes de tocar a pérola.",
      "A concha fecha-se com estrondo prendendo o braço: dano Perfurante e aplica Membro Inutilizado até abrir.",
      "Abrir a concha exige FOR (Atletismo) CD igual à armadilha ou quebrar a dobradiça.", "membro_inut"),

    mk(147, "Gelo Marinho Traiçoeiro", "incomodo", "subaquatica_costa", "ambiental", "Frio", 8, "TR DES",
      "Cruzar a placa fina de gelo costeiro carregando armadura pesada.",
      "Sobrevivência / Percepção", "Distribuir o peso deitando-se ou amarrando tábuas nos pés.",
      "O gelo parte mergulhando a vítima na água congelante: dano de Frio, aplica Ensopado e −3 m deslocamento.",
      "Estar ligado por corda a um aliado em terra firme permite resgate em 1 turno.", "ensopado"),

    mk(148, "Sino Submerso de Ressonância", "perigoso", "subaquatica_costa", "magica", "Trovejante", 10, "TR CON",
      "Tocar o sino de bronze do templo afundado ou bater nele ao nadar.",
      "Arcanismo / Percepção", "Envolver o badalo com algas ou corda antes de passar pelo arco.",
      "Onda de choque subaquática (raio de 9 m): dano Trovejante, aplica Ferimento Interno e ensurdece por 1 min.",
      "Tampar os ouvidos com cera reduz o dano pela metade.", "ferimento_int"),

    mk(149, "Algas Estranguladoras de Maré", "incomodo", "subaquatica_costa", "ambiental", "Concussão", 6, "TR FOR",
      "Nadar através do bosque denso de algas sem cortar passagem.",
      "Sobrevivência / Natureza", "Avançar devagar usando lâmina para aparar os fios à frente.",
      "Enrola-se em torno das pernas: deslocamento reduzido a 0 m (Agarrado) e aplica Manco ao escapar.",
      "Um corte bem-sucedido (CA 10, 8 PV) solta imediatamente a criatura.", "manco"),

    mk(150, "Âncora Amaldiçoada do Afogado", "mortal", "subaquatica_costa", "magica", "Necrótico", 10, "TR FOR",
      "Pegar o baú acorrentado à âncora fantasmagórica no convés submerso.",
      "Arcanismo / Religião", "Dissipar Magia ou quebrar o elo rúnico com arma mágica/prateada.",
      "Correntes espectrais prendem a vítima puxando-a para o abismo: dano Necrótico e aplica Vulnerável.",
      "Proteção contra o Bem e Mal ou Movimentação Livre impede a captura.", "vulneravel"),

    /* === FIM DA PARTE 1/2 (#101–#150) — COLE A PARTE 2/2 LOGO ABAIXO === */
    /* ========================================================================
       BIOMA 4 — TORRE ARCANA (#151–#167)
       ======================================================================== */
    mk(151, "Degrau Ilusório da Escada Espiral", "incomodo", "torre_arcana", "magica", "Concussão", 8, "TR DES",
      "Pisar no sétimo degrau da escada em caracol sem pronunciar o nome da torre.",
      "Investigação / Arcanismo", "Dissipar Magia ou jogar areia/farinha para revelar o vão vazio.",
      "O degrau se desfaz em ilusão lançando a vítima dois lances abaixo: dano de Concussão e aplica Manco.",
      "Saltar o sétimo degrau ou andar rente ao corrimão metálico evita a queda.", "manco"),

    mk(152, "Grimório Acorrentado de Glifo Ígneo", "perigoso", "torre_arcana", "magica", "Fogo", 10, "TR DES",
      "Abrir o tomo sem antes girar o fecho de prata no sentido anti-horário.",
      "Arcanismo / Investigação", "Dissipar Magia ou neutralizar o selo com Ferramentas de Ladrão e carvão.",
      "Explosão controlada em esfera de 3 m preservando o livro: dano de Fogo e aplica Queimando.",
      "Abrir o livro com Mãos Mágicas a 9 m evita qualquer dano ao leitor.", "queimando"),

    mk(153, "Espelho de Reflexo Psíquico", "perigoso", "torre_arcana", "magica", "Psíquico", 8, "TR SAB",
      "Olhar diretamente para o espelho oval no corredor dos aprendizes.",
      "Arcanismo / Percepção", "Cobrir o espelho com um manto grosso ou quebrar a moldura rúnica.",
      "O reflexo grita silenciosamente na mente do alvo: dano Psíquico e aplica Abalado (perde Reação).",
      "Avançar olhando para o chão (desvantagem visual temporária) evita o gatilho.", "atordoado_leve"),

    mk(154, "Bobina de Éter Voltaico", "perigoso", "torre_arcana", "magica", "Elétrico", 10, "TR DES",
      "Aproximar-se a menos de 3 m do pilar de cobre portando arma ou armadura metálica.",
      "Arcanismo / Investigação", "Desconectar o cristal aterrador na base do pilar (Funileiro ou Arcanismo).",
      "Arco elétrico salta entre alvos metálicos (raio de 4,5 m): dano Elétrico (Desv. em armadura metálica).",
      "Arremessar uma haste de ferro no centro da sala descarrega a bobina por 1 minuto.", null),

    mk(155, "Selo de Mudez da Biblioteca", "incomodo", "torre_arcana", "magica", "Trovejante", 6, "TR CON",
      "Falar acima de um sussurro ou conjurar magia com componente Verbal no salão.",
      "Arcanismo / Percepção", "Dissipar Magia ou remover a placa de bronze 'SILÊNCIO' sob a mesa central.",
      "Pulso sônico localizado na garganta do infrator: dano Trovejante e aplica condição Mudo por 1 minuto.",
      "Comunicar-se por gestos ou telepatia atravessa a biblioteca sem disparar o selo.", "mudo"),

    mk(156, "Alambique Pressurizado de Ácido", "perigoso", "torre_arcana", "alquimica", "Ácido", 8, "TR DES",
      "Abrir a porta do laboratório sem aliviar a trava de pressão no batente.",
      "Investigação / Kit de Alquimista", "Girar a válvula de latão superior liberando o vapor inofensivo antes de entrar.",
      "O balão de vidro estoura sobre a entrada (cone de 4,5 m): dano de Ácido e aplica Visão Prejudicada.",
      "Um escudo erguido ou capa encerada garante Vantagem no Teste de Resistência.", "visao_prej"),

    mk(157, "Piso de Gravidade Invertida", "perigoso", "torre_arcana", "magica", "Concussão", 10, "TR DES",
      "Pisar no mosaico estelar no centro do observatório.",
      "Arcanismo / Investigação", "Dissipar Magia ou deslizar um objeto pesado para consumir a carga única.",
      "Arremessa criaturas na área de 3×3 m contra o teto de 9 m e as solta: dano de Concussão e Caído.",
      "Botas de Escalada, corda ancorada ou Queda Suave anulam o impacto.", null),

    mk(158, "Prateleira Animada de Tomos Cortantes", "incomodo", "torre_arcana", "magica", "Cortante", 8, "Ataque",
      "Retirar qualquer livro sem portar o broche de bibliotecário.",
      "Arcanismo / Percepção", "Dissipar Magia ou recitar o catálogo de índice gravado na escrivaninha.",
      "Livros com cantoneiras afiadas voam em enxame: dano Cortante e aplica Hemorragia.",
      "Sair da sala ou usar Escudo Arcano reduz drasticamente a salva.", "hemorragia"),

    mk(159, "Cristal de Estase Criogênica", "perigoso", "torre_arcana", "magica", "Frio", 10, "TR CON",
      "Quebrar o feixe azulado que cruza o arco da câmara de reagentes.",
      "Arcanismo / Percepção", "Refletir o feixe com um espelho pequeno ou cobrir o emissor com argila.",
      "Rajada glacial em cubo de 4,5 m: dano de Frio, deslocamento reduzido pela metade e aplica Ensopado/geada.",
      "Dano de Fogo no próprio turno derrete o gelo e remove a lentidão.", "ensopado"),

    mk(160, "Círculo de Dreno de Essência", "mortal", "torre_arcana", "magica", "Necrótico", 10, "TR CON",
      "Entrar no pentagrama dourado carregando itens mágicos sintonizados.",
      "Arcanismo", "Riscar a linha externa com giz prateado ou conjurar Dissipar Magia.",
      "Suga vitalidade e magia (esfera de 4,5 m): dano Necrótico e aplica Vulnerável até o fim do próximo turno.",
      "Guardar itens mágicos numa caixa de chumbo ou atravessar sem tocar o solo evita o disparo.", "vulneravel"),

    mk(161, "Poeira Alquímica de Fósforo", "incomodo", "torre_arcana", "alquimica", "Fogo", 6, "TR DES",
      "Abrir a gaveta de componentes raros gerando atrito metálico.",
      "Investigação / Kit de Alquimista", "Umedecer as frestas da gaveta com óleo mineral ou água antes de puxar.",
      "Nuvem cintilante envolve o alvo (raio de 3 m): dano leve de Fogo e aplica condição Inflamável por 10 min.",
      "Afastar chamas e limpar o pó com pano úmido evita combustão futura.", "inflamavel"),

    mk(162, "Relógio Astral de Distorção", "mortal", "torre_arcana", "magica", "Energia", 10, "TR SAB",
      "Mexer nos ponteiros do astrolábio central sem travar o pêndulo.",
      "Arcanismo / Ferramentas de Funileiro", "Inserir pino de latão no eixo traseiro antes de girar os anéis.",
      "Pulso temporal em esfera de 6 m: dano de Energia, aplica Ferimento Interno e impede Reações por 1 minuto.",
      "Alvos sob Lentidão ou Movimentação Livre têm Vantagem no Teste de Resistência.", "ferimento_int"),

    mk(163, "Guarda-Roupa Dimensional Mímico", "perigoso", "torre_arcana", "magica", "Perfurante", 8, "Ataque",
      "Puxar a maçaneta de marfim do armário de mantos encantados.",
      "Investigação / Percepção", "Alimentar a fresta com uma moeda de prata ou desarmar o encantamento.",
      "As portas se fecham como presas sobre o braço do alvo: dano Perfurante e aplica Membro Inutilizado (braço).",
      "Usar vara de 3 m para abrir à distância revela a armadilha sem risco.", "membro_inut"),

    mk(164, "Lâmpada de Clarão Solar", "incomodo", "torre_arcana", "magica", "Radiante", 8, "TR CON",
      "Cruzar a porta do cofre arcano sem óculos escurecidos ou palavra-chave.",
      "Arcanismo / Percepção", "Cobrir o globo no teto com um saco opaco usando vara longa.",
      "Clarão ofuscante em esfera de 6 m: dano Radiante e aplica Visão Prejudicada por 1 minuto.",
      "Fechar os olhos ao abrir a porta concede sucesso automático contra o clarão.", "visao_prej"),

    mk(165, "Tapete de Teleporte para a Cela", "perigoso", "torre_arcana", "magica", "Energia", 8, "TR CAR",
      "Pisar no tapete persa estendido diante da escrivaninha do arquimago.",
      "Arcanismo / Investigação", "Enrolar o tapete pelas bordas sem pisar nos fios de prata centrais.",
      "Teleporta a vítima para uma gaiola de ferro no andar inferior causando dano de Energia pelo choque planar.",
      "Ancorar-se com corda fora da sala não impede o teleporte, mas revela o destino.", null),

    mk(166, "Frasco-Sentinela de Fumaça Tóxica", "perigoso", "torre_arcana", "alquimica", "Veneno", 8, "TR CON",
      "Tocar qualquer poção falsa na prateleira inferior sem retirar o selo de cera azul.",
      "Kit de Alquimista / Investigação", "Desrosquear o pino sob a base da prateleira antes de erguer o frasco.",
      "Três ampolas se partem preenchendo cubo de 4,5 m: dano de Veneno, Envenenado e visão obscurecida.",
      "Usar Detectar Veneno e Doença distingue imediatamente as ampolas falsas.", null),

    mk(167, "Pilar de Desintegração Seletiva", "mortal", "torre_arcana", "magica", "Energia", 12, "TR DES",
      "Tentar remover o cristal-coração do pedestal sem desativar os três anéis rúnicos.",
      "Arcanismo / Investigação", "Dissipar Magia em 4º círculo+ ou alinhar os 3 anéis na ordem Sol–Lua–Estrela.",
      "Feixe esmeralda em linha de 12 m: dano altíssimo de Energia; em falha, arma ou escudo não mágico sofre −1 Desgaste.",
      "Um espelho polido ou escudo refletor concede Vantagem no TR de DES.", null),

    /* ========================================================================
       BIOMA 5 — CIDADE / ESGOTO (#168–#184)
       ======================================================================== */
    mk(168, "Grade de Bueiro com Mola", "incomodo", "cidade_esgoto", "mecanica", "Concussão", 8, "TR DES",
      "Pisar na grade solta do beco ou corredor inundado.",
      "Percepção / Investigação", "Travar a dobradiça lateral com um píton ou contornar pela calçada.",
      "A grade gira sob o peso derrubando a vítima 3 m no canal de esgoto: dano de Concussão e aplica Ensopado.",
      "Um companheiro segurando corda impede a queda no canal.", "ensopado"),

    mk(169, "Besta Oculta na Janela do Contrabandista", "perigoso", "cidade_esgoto", "mecanica", "Perfurante", 10, "Ataque",
      "Forçar a porta traseira do depósito sem acionar o sino falso duas vezes.",
      "Investigação / Percepção", "Desengatar o fio preso ao trinco por baixo da fresta (Ferramentas de Ladrão).",
      "Virote pesado dispara da fresta superior: dano Perfurante e aplica Hemorragia em acerto.",
      "Abrir a porta agachado atrás de um escudo impõe Desvantagem ao ataque da besta.", "hemorragia"),

    mk(170, "Bolsão de Metano da Cisterna", "mortal", "cidade_esgoto", "alquimica", "Fogo", 10, "TR DES",
      "Levar tocha ou lançar chama na câmara fechada onde o esgoto fermenta.",
      "Natureza / Percepção (odor sufocante)", "Usar lanterna fechada com tela de cobre ou luz mágica sem calor.",
      "Ignição instantânea em esfera de 6 m: dano de Fogo, aplica Queimando e derruba Caído.",
      "Mergulhar na água do canal como reação concede Resistência ao dano de Fogo desta explosão.", "queimando"),

    mk(171, "Escada de Pedra Ensaboada", "incomodo", "cidade_esgoto", "alquimica", "Concussão", 6, "TR DES",
      "Descer correndo os degraus estreitos cobertos de sebo e limo.",
      "Percepção / Investigação", "Jogar areia, cinzas ou avançar devagar segurando na parede.",
      "Escorregão violento até a base da escada: dano de Concussão, Caído e aplica Manco até fim do próximo turno.",
      "Mover-se a metade do deslocamento garante sucesso automático.", "manco"),

    mk(172, "Fechadura de Agulha de Esgoto", "perigoso", "cidade_esgoto", "alquimica", "Veneno", 8, "TR CON",
      "Tentar destrancar o cofre da guilda de ladrões sem empurrar o pino lateral.",
      "Investigação / Ferramentas de Ladrão", "Bloquear o canal da agulha com cera antes de girar as gazuas.",
      "Agulha contaminada perfura o dedo: dano de Veneno, Envenenado e risco de febre (Ferimento Interno).",
      "Luvas de couro grosso reforçadas concedem +2 no TR de CON.", "ferimento_int"),

    mk(173, "Válvula de Óleo Fervente no Teto", "perigoso", "cidade_esgoto", "mecanica", "Fogo", 10, "TR DES",
      "Bater na porta blindada do esconderijo acionando o contrapeso do andar superior.",
      "Percepção / Investigação", "Entrar pela chaminé ou obstruir os canos sobre o arco da porta.",
      "Derrama óleo quente na entrada (3×3 m): dano de Fogo e aplica Inflamável por 10 minutos.",
      "Manter-se a mais de 1,5 m da soleira ao arrombar evita o jato principal.", "inflamavel"),

    mk(174, "Caco de Vidro & Arame no Muro", "incomodo", "cidade_esgoto", "mecanica", "Cortante", 6, "TR DES",
      "Escalar o muro dos fundos da mansão às pressas no escuro.",
      "Percepção", "Estender um cobertor dobrado ou couro grosso sobre o topo do muro.",
      "Rasga mãos e antebraços: dano Cortante e aplica Hemorragia leve.",
      "Luvas reforçadas ou escalada cautelosa (metade do deslocamento) anulam o dano.", "hemorragia"),

    mk(175, "Comporta de Enxurrada Urbana", "perigoso", "cidade_esgoto", "mecanica", "Concussão", 8, "TR FOR",
      "Romper o fio esticado na galeria principal do duto de drenagem.",
      "Percepção / Investigação", "Calçar a roda da comporta na parede lateral antes de avançar.",
      "Abre o reservatório varrendo 15 m de túnel: dano de Concussão, empurra 6 m e aplica Ensopado.",
      "Escalar para as passarelas laterais elevadas evita completamente a correnteza.", "ensopado"),

    mk(176, "Pote de Pimenta & Cal da Guilda", "incomodo", "cidade_esgoto", "alquimica", "Ácido", 6, "TR CON",
      "Abrir a porta do almoxarifado soltando o jarro equilibrado no batente.",
      "Percepção / Investigação", "Abrir uma fresta de 5 cm e aparar o jarro com cuidado.",
      "Estoura no rosto do invasor (cone de 3 m): dano leve de Ácido e aplica Visão Prejudicada por 1 minuto.",
      "Lavar os olhos com 1 cantil de água encerra o efeito como Ação.", "visao_prej"),

    mk(177, "Alçapão para o Tanque de Ratos", "perigoso", "cidade_esgoto", "mecanica", "Perfurante", 8, "TR DES",
      "Pisar no tapete gasto no centro da sala de reuniões clandestina.",
      "Investigação / Percepção", "Travar os ferrolhos ocultos sob o rodapé ou caminhar junto às paredes.",
      "Queda de 4,5 m em tanque cheio de roedores famintos e estacas: dano Perfurante e aplica Manco.",
      "Arremessar rações de comida distrai os ratos reduzindo o risco na subida.", "manco"),

    mk(178, "Sino de Alarme & Rede Ponderada", "incomodo", "cidade_esgoto", "mecanica", "Concussão", 6, "TR DES",
      "Cruzar o corredor do banco sem desativar o pedal sob a laje solta.",
      "Percepção / Investigação", "Cortar a corda do badalo no teto antes de atravessar o corredor.",
      "Sinos ecoam a 45 m alertando a guarda enquanto uma rede com pesos de chumbo prende a vítima (Impedido).",
      "Magia Silêncio impede o alarme mesmo se a rede cair.", null),

    mk(179, "Cano de Vapor de Caldeira Industrial", "perigoso", "cidade_esgoto", "mecanica", "Fogo", 8, "TR CON",
      "Girar a manivela errada (vermelha) na passagem subterrânea da forjaria.",
      "Investigação / Ferramentas de Funileiro", "Seguir o fluxo frio dos tubos e girar apenas a manivela azul.",
      "Jato de vapor em linha de 6 m: dano de Fogo, área densamente obscurecida e aplica Visão Prejudicada.",
      "Usar escudo como anteparo reduz o dano em 1d8.", "visao_prej"),

    mk(180, "Ratoeira Gigante de Esgoto", "perigoso", "cidade_esgoto", "mecanica", "Concussão", 10, "TR DES",
      "Tocar o saco de moedas falsas colocado sobre a prancha de madeira no túnel.",
      "Percepção / Investigação", "Atirar uma pedra pesada na prancha para desarmar a barra de ferro à distância.",
      "Barra pesada de aço bate com violência: dano de Concussão e aplica Membro Inutilizado (braço ou perna).",
      "Puxar o saco com gancho e corda a 3 m evita completamente o impacto.", "membro_inut"),

    mk(181, "Dreno de Ácido de Curtume", "perigoso", "cidade_esgoto", "alquimica", "Ácido", 10, "TR DES",
      "Atravessar o canal sob o distrito dos coureiros quando a comporta despeja tanino cáustico.",
      "Natureza / Percepção (chiado forte)", "Observar o relógio/intervalo de despejo ou cruzar por tábuas elevadas.",
      "Onda corrosiva no piso (linha de 9 m): dano de Ácido e força 1 Teste de Dureza nas botas/armaduras.",
      "Botas engraxadas ou levitação evitam contato direto com o dreno.", null),

    mk(182, "Fio de Navalha em Beco Estreito", "perigoso", "cidade_esgoto", "mecanica", "Cortante", 10, "TR DES",
      "Correr ou cavalgar pelo beco escuro usado como rota de fuga por assassinos.",
      "Percepção", "Cortar o cabo de aço esticado à altura do pescoço com alicate ou arma metálica.",
      "Corte profundo e silencioso: dano Cortante alto, aplica Hemorragia e condição Mudo por 1 rodada.",
      "Iluminação baixa (lanterna) revela o brilho metálico do fio concedendo Vantagem em Percepção.", "mudo"),

    mk(183, "Bomba de Gás de Boticário Clandestino", "mortal", "cidade_esgoto", "alquimica", "Veneno", 10, "TR CON",
      "Arrombar a porta do laboratório ilegal sem desengatar a corrente interna.",
      "Investigação / Kit de Venenos", "Passar gancho pela fresta e aliviar o gatilho da garrafa de vidro.",
      "Nuvem verde sufocante em cubo de 6 m: dano de Veneno, aplica Abalado e Envenenado por 1 minuto.",
      "Destruir a janela externa antes de abrir a porta dissipa metade do gás.", "atordoado_leve"),

    mk(184, "Armadilha de Telhado Desabante", "mortal", "cidade_esgoto", "mecanica", "Concussão", 10, "TR DES",
      "Correr sobre as telhas marcadas com giz branco no telhado da guilda.",
      "Percepção / Carpinteiro", "Caminhar apenas sobre as cumeeiras e vigas principais.",
      "O telhado cede arremessando a vítima 6 m para dentro de um depósito cheio de caixas quebradas: dano de Concussão e Ferimento Interno.",
      "Queda Suave ou Acrobacia (CD da armadilha) reduz o dano pela metade.", "ferimento_int"),

    /* ========================================================================
       BIOMA 6 — PLANAR / COVIL (#185–#200)
       ======================================================================== */
    mk(185, "Fenda de Fogo Abissal", "perigoso", "planar_covil", "magica", "Fogo", 10, "TR DES",
      "Pisar sobre as rachaduras incandescentes no piso de obsidiana.",
      "Arcanismo / Percepção", "Dissipar Magia ou neutralizar temporariamente com 10 litros de água benta/fria.",
      "Língua de fogo infernal (linha de 6 m): dano de Fogo que ignora resistência comum por 1 turno e aplica Queimando.",
      "Saltar ou voar acima de 1,5 m sobre as fendas evita o disparo.", "queimando"),

    mk(186, "Sussurro do Abismo Psíquico", "perigoso", "planar_covil", "magica", "Psíquico", 10, "TR INT",
      "Ler as inscrições flutuantes nas paredes do covil aberrante.",
      "Arcanismo / Religião", "Quebrar o olho cristalino encravado no teto ou usar Proteção contra o Bem e Mal.",
      "Mente invadida por geometria impossível: dano Psíquico e aplica Abalado (perde Reação).",
      "Desviar o olhar e fechar a mente (tampões de ouvido) concede Vantagem no TR.", "atordoado_leve"),

    mk(187, "Poça de Éter Corrosivo", "perigoso", "planar_covil", "ambiental", "Ácido", 10, "TR DES",
      "Atravessar o líquido prateado que parece espelho d'água comum.",
      "Arcanismo / Natureza", "Testar com uma moeda (ela derrete em segundos) e construir ponte de pedra/madeira.",
      "Derrete carne e metal ao contato: dano de Ácido, aplica Ensopado e causa −1 Desgaste em armadura não mágica.",
      "Itens mágicos e botas élficas/aladas evitam a corrosão.", "ensopado"),

    mk(188, "Obelisco de Drenagem Vital", "mortal", "planar_covil", "magica", "Necrótico", 10, "TR CON",
      "Aproximar-se a menos de 4,5 m do monólito negro sem portar símbolo profano.",
      "Religião / Arcanismo", "Dissipar Magia ou cobrir as quatro faces rúnicas com tecido consagrado.",
      "Raios negros atingem todos na área: dano Necrótico severo e aplica Vulnerável até o fim do próximo turno.",
      "Dano Radiante contra o obelisco (CA 15, 25 PV) desativa a armadilha imediatamente.", "vulneravel"),

    mk(189, "Vórtice de Vento Cortante Planar", "perigoso", "planar_covil", "ambiental", "Cortante", 10, "TR FOR",
      "Cruzar a ponte suspensa no plano do ar quando os sinos de cristal ressoam.",
      "Natureza / Percepção", "Ancorar-se com cordas nas colunas ou aguardar 1 rodada após o toque dos sinos.",
      "Rajada de lâminas de vento (cone de 9 m): dano Cortante, empurra 4,5 m e aplica Hemorragia.",
      "Deitar-se Caído na ponte concede Vantagem no TR contra ser empurrado.", "hemorragia"),

    mk(190, "Espinhos de Gelo Estígio", "perigoso", "planar_covil", "magica", "Frio", 10, "TR DES",
      "Pisar na camada de gelo negro que oculta a memória do rio Estige.",
      "Arcanismo / Religião", "Derreter a trilha com magia de Fogo antes de caminhar sobre o gelo.",
      "Estalagmites congelantes brotam do chão (3×3 m): dano de Frio e aplica Manco pela dormência extrema.",
      "Botas de Terras Invernais ou aura de calor anulam a penalidade de deslocamento.", "manco"),

    mk(191, "Arco de Silêncio do Vazio", "perigoso", "planar_covil", "magica", "Necrótico", 8, "TR CAR",
      "Atravessar o portal de ônix sem derramar 1 gota de sangue ou água no limiar.",
      "Arcanismo / Religião", "Dissipar Magia ou quebrar o sigilo oculto na pedra-chave do arco.",
      "Suga o som e o fôlego do viajante: dano Necrótico e aplica condição Mudo por 1 minuto.",
      "Restauração Menor ou sair a mais de 9 m do portal permite novo TR no fim do turno.", "mudo"),

    mk(192, "Nuvem de Cinzas Cegantes do Covil", "incomodo", "planar_covil", "ambiental", "Fogo", 8, "TR CON",
      "Perturbar os montes de cinza vulcânica ou tesouro do dragão.",
      "Percepção / Natureza", "Dispersar com Lufada de Vento antes de avançar sobre o monte.",
      "Brasas e fuligem preenchem esfera de 6 m: dano de Fogo e aplica Visão Prejudicada por 1 minuto.",
      "Visão às Cegas ou pano úmido nos olhos ignora a penalidade visual.", "visao_prej"),

    mk(193, "Corrente Astral Esmagadora", "perigoso", "planar_covil", "magica", "Energia", 10, "TR FOR",
      "Tocar o tesouro central sem neutralizar as quatro âncoras flutuantes.",
      "Arcanismo / Investigação", "Deslocar as âncoras para fora do alinhamento ou conjurar Dissipar Magia.",
      "Elos translúcidos prendem os membros da vítima: dano de Energia, Impedido e Membro Inutilizado.",
      "Teleporte curto (Passo Nebuloso) escapa instantaneamente das correntes.", "membro_inut"),

    mk(194, "Geiser de Icor Demoníaco", "mortal", "planar_covil", "alquimica", "Veneno", 10, "TR CON",
      "Romper a crosta pulsante perto das poças fumegantes do covil infernal.",
      "Natureza / Arcanismo", "Furar a bolha à distância com projétil e aguardar 2 rodadas a névoa baixar.",
      "Erupção tóxica em esfera de 4,5 m: dano de Veneno, aplica Envenenado e Ferimento Interno.",
      "Imunidade/Resistência a Veneno ou Purificar Alimentos reduz drasticamente o perigo.", "ferimento_int"),

    mk(195, "Prisma de Relâmpago Celestial", "perigoso", "planar_covil", "magica", "Radiante", 10, "TR DES",
      "Invadir o santuário planar sem apresentar sinal de paz ou magia divina.",
      "Religião / Arcanismo", "Girar os espelhos do pedestal para o teto ou conjurar Escuridão sobre o prisma.",
      "Feixe dourado em linha de 18 m: dano Radiante (dobra contra Mortos-Vivos e Corruptores).",
      "Escuridão mágica neutraliza a refração do prisma enquanto durar.", null),

    mk(196, "Piso de Gravidade Esmagadora", "mortal", "planar_covil", "magica", "Concussão", 12, "TR FOR",
      "Entrar no corredor de mármore roxo sem portar uma pedra de levitação.",
      "Arcanismo / Investigação", "Dissipar Magia ou destruir os dois selos gravitacionais laterais.",
      "Multiplica o peso em 5× na área de 4,5×4,5 m: dano de Concussão, derruba Caído e zera deslocamento.",
      "Voo mágico ou Movimentação Livre permite cruzar o corredor sem cair.", null),

    mk(197, "Orbe de Óleo Planar Inflamável", "perigoso", "planar_covil", "alquimica", "Fogo", 8, "TR DES",
      "Quebrar o cordão invisível na antecâmara do covil de dragão vermelho.",
      "Percepção / Arcanismo", "Desarmar o suporte de obsidiana no teto com Mãos Mágicas.",
      "Banha área de 4,5 m com óleo etéreo: dano leve de Fogo e aplica Inflamável (próximo Fogo causa +2d6 extra!).",
      "Lavar com água limpa ou dissipar o óleo antes do combate principal.", "inflamavel"),

    mk(198, "Espelho de Troca Dimensional", "mortal", "planar_covil", "magica", "Energia", 10, "TR CAR",
      "Passar diante do arco de mercúrio líquido sem cobrir o rosto.",
      "Arcanismo", "Estilhaçar o mercúrio com dano Trovejante à distância ou Dissipar Magia.",
      "Tenta puxar a vítima para um bolsão planar por 1 rodada causando dano de Energia e deixando-a Vulnerável ao voltar.",
      "Âncora Dimensional ou Proteção contra o Bem e Mal garante sucesso automático.", "vulneravel"),

    mk(199, "Tempestade Estática do Trono", "mortal", "planar_covil", "magica", "Elétrico", 12, "TR DES",
      "Sentar-se ou tocar o trono metálico no salão do senhor planar.",
      "Arcanismo / Percepção", "Descarregar o trono conectando-o ao solo com corrente de cobre.",
      "Descarga em esfera de 6 m: dano Elétrico massivo, aplica Abalado e quebra Concentração.",
      "Resistência a Elétrico ou cobertura atrás de pilares de pedra reduz o dano à metade.", "atordoado_leve"),

    mk(200, "Selo do Eclipse Total", "mortal", "planar_covil", "magica", "Necrótico", 12, "TR CON",
      "Romper o selo final da câmara do chefe sem apagar as duas piras laterais.",
      "Religião / Arcanismo", "Apagar ambas as piras simultaneamente antes de abrir o portão.",
      "Onda de trevas absolutas em esfera de 9 m: apaga luzes não mágicas, causa dano Necrótico severo e aplica Visão Prejudicada + Vulnerável.",
      "Luz do Dia (3º círculo+) dispersa a onda sombria e concede Vantagem no TR.", "vulneravel")
  ];

  reg.registerTraps(TRAPS_LOTE_02, {
    packId: "armadilhas_lote_02_biomas",
    label: "Lote 02 — 100 Armadilhas de Biomas (#101–#200)",
    source: "Livro da Alma v7.0 (Biomas)"
  });
})(window);
