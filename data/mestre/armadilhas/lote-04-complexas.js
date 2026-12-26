/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 3, ENTREGA 3.3: 100 ARMADILHAS COMPLEXAS (#301–#400)
   Arquivo: data/mestre/armadilhas/lote-04-complexas.js
   Dependência: data/mestre/armadilhas/registro-armadilhas.js
   Conteúdo:
     - #301–#310: Câmaras de Esmagamento, Lâminas & Engrenagens (10)
     - #311–#320: Inundações, Incêndios & Colapsos Ambientais (10)
     - #321–#330: Laboratórios, Venenos & Alquimia Pressurizada (10)
     - #331–#340: Santuários, Criptas & Altares Profanos (10)
     - #341–#350: Torres Arcanas & Relógios Dimensionais (10)
     - #351–#400: Biomas Extremos, Fortalezas & Covis Planares (50 — Parte 2)
   ============================================================================ */

(function (global) {
  "use strict";

  const reg = global.LIVRO_ALMA_ARMADILHAS;
  if (!reg || typeof reg.registerTraps !== "function") {
    console.error("LIVRO_ALMA_ARMADILHAS não encontrado. Carregue registro-armadilhas.js antes de lote-04-complexas.js.");
    return;
  }

  function mkC(cfg) {
    return {
      num: cfg.num,
      id: `trap_${String(cfg.num).padStart(3, "0")}`,
      name: cfg.name,
      severity: cfg.severity,
      location: cfg.location,
      type: cfg.type,
      dmgType: cfg.dmgType,
      dieSides: cfg.dieSides || 10,
      mode: cfg.mode || "TR DES",
      trigger: cfg.trigger,
      detectSkill: cfg.detectSkill || "Percepção / Investigação",
      disarm: cfg.disarm || "Ferramentas de Ladrão",
      effect: cfg.effect,
      counter: cfg.counter,
      conditionId: cfg.conditionId || null,
      isComplex: true,
      initiative: cfg.initiative || 20,
      activeElements: cfg.active || [],
      dynamicElements: cfg.dynamic || [],
      constantElements: cfg.constant || [],
      countermeasures: cfg.countermeasures || []
    };
  }

  const TRAPS_LOTE_04 = [
    /* ========================================================================
       1. CÂMARAS DE ESMAGAMENTO, LÂMINAS & ENGRENAGENS (#301–#310)
       ======================================================================== */
    mkC({
      num: 301, name: "Corredor das Lâminas em Cadência", severity: "perigoso", location: "corredor", type: "mecanica",
      dmgType: "Cortante", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "hemorragia",
      trigger: "Cruzar o arco inicial de 12 m sem puxar a corrente de freio oculta.",
      detectSkill: "Percepção / Investigação", disarm: "Ferramentas de Ladrão (3 sucessos na caixa lateral)",
      effect: "Fendas rítmicas disparam serras horizontais em alturas alternadas ao longo do corredor.",
      counter: "Rastejar ou cronometrar o ritmo (Ação Preparada) concede Vantagem no TR.",
      active: ["Iniciativa 20: três lâminas varrem todo o corredor de 12 m (TR DES; falha: dano Cortante + Hemorragia; sucesso: metade)."],
      dynamic: ["A cada rodada ativa, a cadência acelera: +1 na CD (máx. +3) e +1 dado extra a partir da 3ª rodada."],
      constant: ["Terreno difícil por óleo espalhado nas fendas; qualquer criatura que termine o turno junto às paredes sofre Desvantagem no próximo TR."],
      countermeasures: ["3 sucessos em Ferramentas de Ladrão no painel ao fim do corredor desligam as molas.", "Quebrar 2 engrenagens (CA 15, 20 PV cada) reduz a velocidade pela metade."]
    }),

    mkC({
      num: 302, name: "Câmara das Paredes Convergentes", severity: "mortal", location: "sala", type: "mecanica",
      dmgType: "Concussão", dieSides: 12, mode: "TR FOR", initiative: 10, conditionId: "ferimento_int",
      trigger: "Remover o baú central ou cruzar a porta dupla, que sela com grades de aço.",
      detectSkill: "Investigação / Pedreiro", disarm: "Ferramentas de Ladrão ou Atletismo nas cunhas",
      effect: "As paredes leste e oeste avançam 1,5 m por rodada esmagando tudo na sala de 9×9 m.",
      counter: "Inserir vigas de aço/adamantina nas fendas do piso ganha +1 rodada extra.",
      active: ["Iniciativa 10: ambas as paredes avançam 1,5 m. Quando o espaço cai para 1,5 m (Rodada 3+), todos sofrem dano de Concussão + Ferimento Interno por rodada."],
      dynamic: ["Rodada 1: portas trancam (CD Arrombar = CD +2). Rodada 3: luzes se apagam pelo deslocamento do teto."],
      constant: ["O ruído ensurdecedor impõe Desvantagem em Percepção auditiva e comunicação verbal longa."],
      countermeasures: ["Destrancar a porta de saída (3 sucessos de Ladrão) ou encontrar o botão sob o pedestal central interrompe o recuo.", "Travar o eixo com barra de ferro pesada (FOR CD +2) pausa o avanço por 1 rodada."]
    }),

    mkC({
      num: 303, name: "Engrenagem Moedora do Relojoeiro", severity: "perigoso", location: "sala", type: "mecanica",
      dmgType: "Concussão", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "membro_inut",
      trigger: "Entrar na casa de máquinas despertando o volante principal desequilibrado.",
      detectSkill: "Investigação / Ferramentas de Funileiro", disarm: "Ferramentas de Funileiro ou Ladrão no regulador",
      effect: "O piso composto por discos dentados gira em sentidos opostos puxando criaturas para as juntas.",
      counter: "Calçar sapatos com ganchos ou voar acima dos discos evita o arrasto.",
      active: ["Iniciativa 20: os discos giram 3 m; quem não passar no TR DES cai entre dentes mecânicos (dano de Concussão + Membro Inutilizado)."],
      dynamic: ["Iniciativa 10: a direção da rotação inverte bruscamente, forçando TR DES para não cair Caído."],
      constant: ["Qualquer deslocamento contra o giro do disco custa o dobro de movimento."],
      countermeasures: ["Puxar as 2 alavancas de embreagem em cantos opostos para o piso.", "Atirar uma barra de ferro na engrenagem mestra (CA 16, 25 PV) trava o mecanismo."]
    }),

    mkC({
      num: 304, name: "Corredor dos Pilões Hidráulicos", severity: "perigoso", location: "corredor", type: "mecanica",
      dmgType: "Concussão", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "atordoado_leve",
      trigger: "Pisar na passarela acima do canal subterrâneo acionando a roda d'água.",
      detectSkill: "Percepção / Pedreiro", disarm: "Fechar a comporta lateral ou travar os pistões",
      effect: "Quatro blocos de granito caem em sequência do teto a cada rodada ao longo de 12 m.",
      counter: "Acompanhar o padrão 1-3-2-4 permite atravessar em 2 turnos sem sofrer golpes.",
      active: ["Iniciativa 20: os pilões ímpares descem (dano de Concussão + Abalado).", "Iniciativa 10: os pilões pares descem sobre os espaços alternados."],
      dynamic: ["A água jorrada pelos pistões deixa o chão escorregadio a partir da 2ª rodada (Desv. em Acrobacia)."],
      constant: ["Cada pilão caído funciona como cobertura total enquanto permanece abaixado por meio turno."],
      countermeasures: ["Fechar a roda da comporta na entrada (FOR ou Funileiro, 2 sucessos) cessa o ciclo.", "Quebrar o conduto de madeira lateral desvia a pressão da água."]
    }),

    mkC({
      num: 305, name: "Ponte das Guilhotinas Sincronizadas", severity: "mortal", location: "ponte_fosso", type: "mecanica",
      dmgType: "Cortante", dieSides: 12, mode: "Ataque", initiative: 20, conditionId: "hemorragia",
      trigger: "Qualquer criatura alcançar o 3º metro da ponte estreita de 15 m.",
      detectSkill: "Percepção / Investigação", disarm: "Cortar os cabos de retorno nas torres das extremidades",
      effect: "Pêndulos gigantes em arco cortam a ponte e ameaçam empurrar vítimas no abismo.",
      counter: "Usar Esquivar enquanto atravessa impõe Desvantagem aos ataques dos pêndulos.",
      active: ["Iniciativa 20: cada criatura na ponte sofre 1 ataque de lâmina pendular (dano Cortante + Hemorragia e empurra 1,5 m lateralmente)."],
      dynamic: ["Iniciativa 10: contrapesos liberam rajada de fumaça dos braseiros sob a ponte (visão leve obscurecida)."],
      constant: ["Largura de apenas 1,5 m: ser empurrado lateralmente exige TR DES para agarrar a borda ou cair 9 m."],
      countermeasures: ["2 sucessos com Ferramentas de Ladrão no cabrestante da margem inicial recolhem as lâminas.", "Destruir as roldanas no teto (CA 15, 18 PV cada) solta os pêndulos no fosso."]
    }),

    mkC({
      num: 306, name: "Sarcófago de Mola & Dardos Giratórios", severity: "perigoso", location: "sala", type: "mecanica",
      dmgType: "Perfurante", dieSides: 8, mode: "Ataque", initiative: 20, conditionId: "manco",
      trigger: "Deslizar a tampa de pedra sem alinhar o brasão da família na base.",
      detectSkill: "Investigação / História", disarm: "Travar a torre giratória central com Ferramentas de Ladrão",
      effect: "Uma coluna sobe do sarcófago disparando leques de virotes em 360° enquanto a porta tranca.",
      counter: "Abrigar-se atrás das 4 pilastras da câmara garante cobertura total contra a torre.",
      active: ["Iniciativa 20: a torre gira e ataca todas as criaturas fora de cobertura total (dano Perfurante + Manco em acerto)."],
      dynamic: ["A cada rodada a torre muda de altura, contornando cobertura parcial (meia cobertura não funciona a partir da Rodada 2)."],
      constant: ["A porta principal permanece travada por pino hidráulico enquanto a coluna estiver erguida."],
      countermeasures: ["3 sucessos de Ladrão na base da coluna abaixam e destrancam a sala.", "Destruir a torre de bronze (CA 17, 35 PV) encerra os disparos."]
    }),

    mkC({
      num: 307, name: "Escadaria Rolante de Espinhos", severity: "perigoso", location: "ponte_fosso", type: "mecanica",
      dmgType: "Perfurante", dieSides: 10, mode: "TR DES", initiative: 10, conditionId: "manco",
      trigger: "Subir metade da longa escadaria de pedra de 18 m.",
      detectSkill: "Percepção / Investigação", disarm: "Calçar a cremalheira lateral com ferro",
      effect: "Os degraus dobram-se virando esteira inclinada rumo a um fosso de lanças na base.",
      counter: "Lançar gancho com corda no patamar superior permite escalar sem tocar os degraus.",
      active: ["Iniciativa 10: toda criatura na rampa faz TR DES ou desliza 6 m para trás sofrendo dano Perfurante + Manco."],
      dynamic: ["Na Rodada 2, alçapão na base abre expondo estacas de aço (dano extra se chegar ao fim)."],
      constant: ["Subir a rampa exige sucesso em Atletismo (CD da armadilha) e conta como terreno difícil."],
      countermeasures: ["Puxar a alavanca no topo da escada trava os degraus em posição plana.", "Inserir 2 pítons de ferro na fenda lateral (Ação cada) trava a esteira."]
    }),

    mkC({
      num: 308, name: "Portão Triplo de Esmagamento", severity: "mortal", location: "porta", type: "mecanica",
      dmgType: "Perfurante", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "hemorragia",
      trigger: "Entrar na eclusa de 4,5×4,5 m entre o portão externo e o interno.",
      detectSkill: "Investigação / Percepção", disarm: "Desengatar o contrapeso pelas seteiras internas",
      effect: "Ambos os portões caem prendendo invasores enquanto o teto cravejado de pontas desce.",
      counter: "Manter metade do grupo fora do portão externo permite erguer o guincho de fora.",
      active: ["Iniciativa 20: o teto desce 1 m e dispara jatos de óleo fervente pelas frestas.", "Rodada 3+: o teto atinge os ocupantes causando dano Perfurante + Hemorragia por turno."],
      dynamic: ["A cada rodada o espaço vertical diminui: na Rodada 2 criaturas Médias ficam Caídas obrigatoriamente."],
      constant: ["Trabalhar agachado na Rodada 2+ impõe Desvantagem em ataques corpo a corpo pesados."],
      countermeasures: ["3 sucessos de Ladrão na fechadura interna abrem o portão de saída.", "Ação combinada de FOR (CD +2) sustenta o teto por 1 rodada inteira."]
    }),

    mkC({
      num: 309, name: "Jaula Giratória de Correntes", severity: "incomodo", location: "sala", type: "mecanica",
      dmgType: "Concussão", dieSides: 8, mode: "TR FOR", initiative: 10, conditionId: "atordoado_leve",
      trigger: "Tocar a chave pendurada no centro da plataforma circular suspensa.",
      detectSkill: "Percepção / Investigação", disarm: "Travar o eixo superior com corda ou Ladrão",
      effect: "Grades sobem ao redor da plataforma que gira em alta velocidade jogando vítimas contra as barras.",
      counter: "Segurar-se no poste central concede Vantagem no TR contra força centrífuga.",
      active: ["Iniciativa 10: a plataforma acelera; criaturas fora do centro fazem TR FOR ou batem nas grades (Concussão + Abalado)."],
      dynamic: ["Na Rodada 2+, o giro desorienta ataques à distância de dentro ou de fora (Desvantagem)."],
      constant: ["Mover-se rumo ao centro exige gastar 2 m de deslocamento para cada 1 m avançado."],
      countermeasures: ["2 sucessos de Funileiro/Ladrão no eixo central freiam a rotação e abrem as grades.", "Quebrar 1 painel da grade (CA 15, 22 PV) permite saltar fora."]
    }),

    mkC({
      num: 310, name: "Fornalha Automática da Forjaria", severity: "mortal", location: "sala", type: "mecanica",
      dmgType: "Fogo", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "queimando",
      trigger: "Abrir o cofre de lingotes sem desacoplar os foles gigantes das paredes.",
      detectSkill: "Investigação / Ferreiro", disarm: "Travar os dois foles gigantes nas extremidades da sala",
      effect: "Grelhas do piso abrem revelando brasas vivas enquanto foles sopram ondas de calor abrasador.",
      counter: "Subir sobre as bigornas e bancadas de pedra evita o dano direto das grelhas.",
      active: ["Iniciativa 20: os foles sopram labaredas por toda a sala (TR CON; falha: dano de Fogo + Queimando; sucesso: metade)."],
      dynamic: ["A cada rodada a temperatura sobe: +1 dado de Fogo extra a partir da 3ª rodada e ar rarefeito."],
      constant: ["Qualquer objeto inflamável exposto acende; armaduras metálicas esquentam causando Desvantagem em Concentração."],
      countermeasures: ["Cortar o couro dos 2 foles (CA 12, 15 PV cada) reduz o calor pela metade.", "Puxar a comporta de água de têmpera inunda a fornalha em 1 rodada (apaga o fogo, cria névoa densa)."]
    }),

    /* ========================================================================
       2. INUNDAÇÕES, INCÊNDIOS & COLAPSOS AMBIENTAIS (#311–#320)
       ======================================================================== */
    mkC({
      num: 311, name: "Cisterna de Inundação Rápida", severity: "perigoso", location: "cidade_esgoto", type: "ambiental",
      dmgType: "Concussão", dieSides: 8, mode: "TR FOR", initiative: 20, conditionId: "ensopado",
      trigger: "Arrombar a grade do cofre submerso rompendo o dique de pedra.",
      detectSkill: "Percepção / Pedreiro", disarm: "Abrir o ralo de drenagem no centro do piso",
      effect: "Água turva sobe 1 m por rodada na câmara selada de 4 m de altura enquanto correntes empurram o grupo.",
      counter: "Abrir o ralo central interrompe a subida da água imediatamente.",
      active: ["Iniciativa 20: a água sobe +1 m e gera onda de choque (TR FOR ou arrastado 3 m + Concussão e Ensopado)."],
      dynamic: ["Rodada 2: água na cintura (terreno difícil). Rodada 4: câmara totalmente submersa (regras de sufocamento!)."],
      constant: ["Todas as criaturas na sala permanecem Ensopadas; tochas não mágicas apagam na Rodada 2."],
      countermeasures: ["2 sucessos de Atletismo ou Ladrão na roda do ralo drenam a câmara.", "Quebrar o portão selado (CA 16, 40 PV) escoa a água pelo corredor."]
    }),

    mkC({
      num: 312, name: "Incêndio em Cadeia na Galeria de Piche", severity: "mortal", location: "caverna_mina", type: "ambiental",
      dmgType: "Fogo", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "inflamavel",
      trigger: "Chama aberta, faísca de aço ou disparo de arma de fogo no túnel betuminoso.",
      detectSkill: "Natureza / Percepção (odor forte de alcatrão)", disarm: "Abafar a frente de fogo com terra, água ou magia de Frio",
      effect: "Uma parede de chamas corre 6 m por rodada ao longo do túnel cheio de piche e vigas secas.",
      counter: "Dano de Frio ou Criar Água cria uma faixa corta-fogo de 3 m.",
      active: ["Iniciativa 20: a frente de chamas avança 6 m (TR DES; falha: dano de Fogo + Queimando + Inflamável)."],
      dynamic: ["Iniciativa 10: fumaça densa sobe do piche (TR CON CD da armadilha ou Visão Prejudicada + tosse)."],
      constant: ["Áreas já queimadas permanecem terreno perigoso em brasa (1d6 Fogo ao pisar)."],
      countermeasures: ["Conjurar magia de Frio/Água de 2º círculo+ ou derrubar o tanque de água dos mineiros apaga a frente.", "Correr em Disparada rumo à saída lateral escapa antes do fechamento."]
    }),

    mkC({
      num: 313, name: "Desabamento Progressivo do Salão", severity: "mortal", location: "caverna_mina", type: "ambiental",
      dmgType: "Concussão", dieSides: 12, mode: "TR DES", initiative: 10, conditionId: "ferimento_int",
      trigger: "Derrotar o guardião, detonar explosivo ou quebrar um dos 4 pilares trincados.",
      detectSkill: "Pedreiro / Percepção", disarm: "Escapar pela saída antes da Rodada 4 ou escorar o arco principal",
      effect: "O teto cede em setores sucessivos do fundo para a entrada enquanto pedregulhos chovem.",
      counter: "Usar Esquivar ao correr entre os pilares dá Vantagem contra os blocos menores.",
      active: ["Iniciativa 10: chuva de pedras em 3 áreas de 3×3 m aleatórias (TR DES; falha: dano de Concussão + Caído + Ferimento Interno)."],
      dynamic: ["Na Rodada 3, a metade traseira da caverna desaba totalmente; na Rodada 5, toda a sala é soterrada!"],
      constant: ["Cada área atingida vira terreno difícil permanente; poeira reduz a visibilidade a 6 m."],
      countermeasures: ["Magia Moldar Rochas ou Muralha de Pedra sustenta o arco da saída por +3 rodadas.", "Fuga coordenada (Disparada/Ajudar) tira o grupo antes do colapso final."]
    }),

    mkC({
      num: 314, name: "Fosso de Areia Viva em Funil", severity: "perigoso", location: "externo", type: "ambiental",
      dmgType: "Concussão", dieSides: 8, mode: "TR FOR", initiative: 10, conditionId: "manco",
      trigger: "Cruzar a depressão seca de 9×9 m camuflada sob dunas ou ruínas.",
      detectSkill: "Sobrevivência / Percepção", disarm: "Estender cordas e tábuas a partir da borda firme",
      effect: "O fundo cede em redemoinho seco puxando todos 1,5 m por rodada rumo ao centro sufocante.",
      counter: "Deitar-se distribuindo o peso concede Vantagem no TR contra afundar.",
      active: ["Iniciativa 10: todas as criaturas na área fazem TR FOR ou são puxadas 1,5 m ao centro e afundam +1 estágio (Manco → Impedido → Submerso com dano de esmagamento)."],
      dynamic: ["Qualquer criatura que corra ou lute pesadamente na areia sofre Desvantagem no próximo TR."],
      constant: ["Toda a área de 9×9 m é terreno difícil extremo."],
      countermeasures: ["Aliados na borda com corda puxam uma vítima 3 m por Ação (Vantagem em Atletismo).", "Transmutar Rocha ou Congelar a superfície (Frio) solidifica a areia por 2 rodadas."]
    }),

    mkC({
      num: 315, name: "Maré Relâmpago da Gruta Costeira", severity: "perigoso", location: "subaquatica_costa", type: "ambiental",
      dmgType: "Concussão", dieSides: 10, mode: "TR FOR", initiative: 20, conditionId: "ensopado",
      trigger: "Explorar a gruta baixa durante a virada da lua/maré.",
      detectSkill: "Natureza / Navegador", disarm: "Alcançar as prateleiras altas de rocha ou a saída superior",
      effect: "Ondas gigantes varrem o túnel a cada rodada batendo aventureiros contra cracas e rochedos.",
      counter: "Ancorar pítons e cordas na parede a 1,5 m de altura garante proteção contra o arrasto.",
      active: ["Iniciativa 20: onda violenta percorre toda a gruta (TR FOR; falha: dano de Concussão + Ensopado + empurrado 6 m contra as pedras)."],
      dynamic: ["Iniciativa 10: o refluxo puxa quem estiver Caído 3 m de volta para a entrada submersa."],
      constant: ["Piso limoso impõe Desvantagem em Acrobacia; qualquer fogo comum é extinto."],
      countermeasures: ["Escalar até o nicho superior (Atletismo, 2 sucessos) deixa o grupo acima da maré.", "Muralha de Energia ou Pedra na boca da gruta quebra a força das ondas."]
    }),

    mkC({
      num: 316, name: "Tempestade de Esporos Carnívoros", severity: "perigoso", location: "floresta_selva", type: "ambiental",
      dmgType: "Ácido", dieSides: 8, mode: "TR CON", initiative: 20, conditionId: "visao_prej",
      trigger: "Cortar um dos grandes fungos-bolha da clareira úmida.",
      detectSkill: "Natureza / Sobrevivência", disarm: "Queimar os 3 fungos-mãe ou dispersar com vento forte",
      effect: "Os fungos pulsam em uníssono enchendo a clareira de esporos corrosivos que devoram pele e tecido.",
      counter: "Tochas acesas em círculo reduzem o dano dos esporos pela metade ao redor do portador.",
      active: ["Iniciativa 20: onda de esporos em raio de 9 m (TR CON; falha: dano de Ácido + Visão Prejudicada)."],
      dynamic: ["Iniciativa 10: a nuvem adensa-se — a partir da Rodada 2, toda a clareira fica densamente obscurecida."],
      constant: ["Armaduras de couro/tecido expostas sofrem 1 Teste de Dureza ao fim da 2ª rodada."],
      countermeasures: ["Destruir os 3 fungos-mãe com Fogo (CA 10, 12 PV cada) encerra o ciclo.", "Lufada de Vento abre corredor limpo de 3 m por 1 rodada."]
    }),

    mkC({
      num: 317, name: "Fissura de Gelo Quebradiço em Cascata", severity: "perigoso", location: "subaquatica_costa", type: "ambiental",
      dmgType: "Frio", dieSides: 10, mode: "TR DES", initiative: 10, conditionId: "ensopado",
      trigger: "Combate ou corrida pesada sobre o lago congelado de 18 m.",
      detectSkill: "Sobrevivência / Percepção", disarm: "Atravessar distribuindo o peso ou congelar novamente as rachaduras",
      effect: "Rachaduras irradiam 3 m por rodada do ponto de impacto partindo o gelo em placas instáveis.",
      counter: "Magias de Frio restauram 1 placa rachada por turno.",
      active: ["Iniciativa 10: cada criatura sobre placa rachada faz TR DES ou cai na água gélida (dano de Frio + Ensopado + terreno difícil)."],
      dynamic: ["A cada rodada a área de gelo trincado dobra de raio."],
      constant: ["Piso congelado exige TR DES CD 10 ao usar Disparada ou cai Caído."],
      countermeasures: ["Caminhar em fila com corda ligada entre todos permite resgate imediato.", "Voo ou Passo Nebuloso cruza direto para a margem rochosa."]
    }),

    mkC({
      num: 318, name: "Avalanche de Escória & Fumaça de Vulcão", severity: "mortal", location: "planar_covil", type: "ambiental",
      dmgType: "Fogo", dieSides: 12, mode: "TR DES", initiative: 20, conditionId: "queimando",
      trigger: "Tremer o solo da caldeira ou acordar a criatura adormecida no lago de magma.",
      detectSkill: "Natureza / Percepção", disarm: "Alcançar a caverna elevada ou erguer barreira mágica",
      effect: "Bombas de lava caem do teto enquanto o magma sobe pelas bordas da plataforma.",
      counter: "Resistência a Fogo ou escudos grandes voltados para o alto ajudam na travessia.",
      active: ["Iniciativa 20: 4 bombas de magma caem em pontos de 1,5 m (TR DES; falha: dano de Fogo + Queimando).", "Iniciativa 10: o nível de lava sobe 30 cm encolhendo a margem segura em 1,5 m."],
      dynamic: ["Na Rodada 3+, o calor exige TR CON no fim do turno (ou ganha 1 nível de Exaustão se sem resistência a Fogo)."],
      constant: ["Cinzas incandescentes tornam todo o terreno além de 9 m levemente obscurecido."],
      countermeasures: ["Criar Água / Cone de Frio solidifica 4,5 m de crosta transitável por 2 rodadas.", "Ativar o mecanismo de ponte levadiça (2 sucessos) libera a fuga segura."]
    }),

    mkC({
      num: 319, name: "Enxame de Sanguessugas do Esgoto Alagado", severity: "incomodo", location: "cidade_esgoto", type: "ambiental",
      dmgType: "Perfurante", dieSides: 6, mode: "TR CON", initiative: 10, conditionId: "hemorragia",
      trigger: "Agitar a água parada da galeria baixa sem usar repelente ou tocha.",
      detectSkill: "Natureza / Percepção", disarm: "Jogar sal grosso, álcool ou fogo sobre a superfície",
      effect: "Centenas de parasitas sobem pelas pernas drenando sangue continuamente enquanto o grupo avança.",
      counter: "Usar sal marinho (Cervejeiro/Cozinha) ou uma tocha na água limpa o alvo em 1 Ação.",
      active: ["Iniciativa 10: todos com os pés na água fazem TR CON ou sofrem dano Perfurante + Hemorragia contínua."],
      dynamic: ["Na Rodada 2+, quem estiver com Hemorragia atrai o dobro de parasitas (Desvantagem no TR)."],
      constant: ["Água até os joelhos (terreno difícil e Ensopado)."],
      countermeasures: ["Subir nas tubulações laterais (Acrobacia/Atletismo) sai completamente do alcance.", "Despejar 1 frasco de óleo em chamas ou ácido limpa trecho de 6 m."]
    }),

    mkC({
      num: 320, name: "Vento Cortante de Desfiladeiro", severity: "perigoso", location: "externo", type: "ambiental",
      dmgType: "Cortante", dieSides: 8, mode: "TR FOR", initiative: 20, conditionId: "visao_prej",
      trigger: "Cruzar o estreito de pedra quando o funil eólico entra em ressonância.",
      detectSkill: "Sobrevivência / Natureza", disarm: "Avançar de abrigo em abrigo nos intervalos de calmaria",
      effect: "Rajadas cheias de areia afiada e cascalho açoitam a trilha estreita ameaçando derrubar viajantes.",
      counter: "Usar capa sobre o rosto e avançar nos 6 segundos de pausa entre rajadas.",
      active: ["Iniciativa 20: vendaval de areia varre o desfiladeiro (TR FOR; falha: dano Cortante + Visão Prejudicada + empurrado 3 m)."],
      dynamic: ["Iniciativa 10: a direção muda para redemoinho, apagando tochas e impondo Desvantagem em ataques à distância."],
      constant: ["Movimento contra o vento custa o dobro de deslocamento; audição limitada a 3 m."],
      countermeasures: ["Abrigar-se nos nichos da rocha (Ação de Movimento) concede sucesso automático naquela rodada.", "Muralha de Pedra ou Domo de Leomund cria refúgio seguro imediato."]
    }),

    /* ========================================================================
       3. LABORATÓRIOS, VENENOS & ALQUIMIA PRESSURIZADA (#321–#330)
       ======================================================================== */
    mkC({
      num: 321, name: "Câmara de Névoa Venenosa em 3 Estágios", severity: "mortal", location: "sala", type: "alquimica",
      dmgType: "Veneno", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "ferimento_int",
      trigger: "Abrir o baú falso no centro da sala travando a porta hermética.",
      detectSkill: "Investigação / Kit de Venenos", disarm: "Vedar os 4 bocais ou abrir o registro de exaustão",
      effect: "Um gás verde denso preenche a câmara do chão para o teto ficando mais letal a cada rodada.",
      counter: "Subir em mesas/pilares dá 1 rodada extra antes de o gás atingir a altura do rosto.",
      active: ["Iniciativa 20: gás sobe e causa dano de Veneno (TR CON; falha: dano total + Envenenado + Ferimento Interno)."],
      dynamic: ["Rodada 1: até a cintura. Rodada 2: sala cheia (+1 na CD). Rodada 3+: +2 dados extras de Veneno!"],
      constant: ["A visão além de 3 m fica densamente obscurecida a partir da Rodada 2."],
      countermeasures: ["Fechar os 2 registros de bronze atrás das estátuas (Kit de Venenos ou Ladrão).", "Lufada de Vento ou abrir a porta selada (3 sucessos) dissipa a névoa em 1 rodada."]
    }),

    mkC({
      num: 322, name: "Alambique Descontrolado de Ácido", severity: "perigoso", location: "torre_arcana", type: "alquimica",
      dmgType: "Ácido", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "visao_prej",
      trigger: "Quebrar qualquer frasco na mesa central ou falhar em destrancar o armário de reagentes.",
      detectSkill: "Kit de Alquimista / Investigação", disarm: "Aliviar a válvula de cobre ou neutralizar com sal/base",
      effect: "Tubos de vidro pressurizados estouram em sequência borrifando ácido quente pela sala.",
      counter: "Derrubar a bacia de pó de giz/cal sobre o alambique neutraliza o ácido em 1 turno.",
      active: ["Iniciativa 20: 2 tubos estouram em áreas de 3×3 m (TR DES; falha: dano de Ácido + Visão Prejudicada + 1 Teste de Dureza na armadura)."],
      dynamic: ["Na Rodada 3, o caldeirão central explode em esfera de 6 m se a pressão não for aliviada!"],
      constant: ["Poças ácidas no piso causam 1d6 de Ácido a quem terminar o turno sobre elas."],
      countermeasures: ["2 sucessos em Kit de Alquimista ou Funileiro na válvula principal desligam o alambique.", "Dano de Frio sobre o caldeirão atrasa a explosão em +2 rodadas."]
    }),

    mkC({
      num: 323, name: "Destilaria Clandestina em Ebulição", severity: "perigoso", location: "cidade_esgoto", type: "alquimica",
      dmgType: "Fogo", dieSides: 8, mode: "TR DES", initiative: 10, conditionId: "inflamavel",
      trigger: "Invadir a destilaria ilegal durante o combate derrubando os tonéis de aguardente pura.",
      detectSkill: "Suprimentos de Cervejeiro / Percepção", disarm: "Fechar a fornalha de cobre e drenar o álcool",
      effect: "Vapores de álcool 90% vazam pelo chão encontrando brasas esparsas a cada rodada.",
      counter: "Apagar todas as chamas e usar armas não metálicas (sem faíscas) evita novas ignições.",
      active: ["Iniciativa 10: vapor alcoólico envolve 6×6 m aplicando Inflamável; qualquer chama ativa explode 1 tonel (dano de Fogo)."],
      dynamic: ["A cada rodada sem fechar o registro, +1 tonel transborda ampliando a zona inflamável em 3 m."],
      constant: ["Cheiro fortíssimo exige TR CON CD 11 no início do turno ou sofre −1 em Percepção (embriaguez por vapor)."],
      countermeasures: ["Fechar a válvula de latão (Cervejeiro ou Ladrão, 2 sucessos) corta o vazamento.", "Criar Água dilui instantaneamente o álcool no piso."]
    }),

    mkC({
      num: 324, name: "Cofre de Esporos da Peste Silenciosa", severity: "perigoso", location: "bau", type: "alquimica",
      dmgType: "Veneno", dieSides: 8, mode: "TR CON", initiative: 20, conditionId: "mudo",
      trigger: "Forçar o cofre sem remover as três cápsulas seladas na tampa interna.",
      detectSkill: "Kit de Herbalismo / Kit de Venenos", disarm: "Queimar os esporos ou selar novamente a tampa",
      effect: "Esporos cinzentos pulsantes espalham-se pelo aposento atacando as cordas vocais dos invasores.",
      counter: "Qualquer chama em área (Mãos Flamejantes) incinera instantaneamente a nuvem.",
      active: ["Iniciativa 20: nuvem expande +3 m de raio; criaturas dentro fazem TR CON (dano de Veneno + condição Mudo por 1 min)."],
      dynamic: ["Na Rodada 2+, a nuvem também impede recuperação de PV não mágica enquanto estiver dentro dela."],
      constant: ["Conjuradores afetados não conseguem usar magias com componente Verbal (V)."],
      countermeasures: ["Fechar e travar a tampa do cofre (Ação + Atletismo) interrompe novos pulsos.", "Fogo em área ou Lufada de Vento limpa a sala imediatamente."]
    }),

    mkC({
      num: 325, name: "Caldeirão de Piche Fervente Automático", severity: "perigoso", location: "corredor", type: "alquimica",
      dmgType: "Fogo", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "manco",
      trigger: "Pisar no corredor de matadouro da fortaleza acionando as comportas do teto.",
      detectSkill: "Percepção / Investigação", disarm: "Travar a engrenagem das bicas na sala superior ou vedá-las",
      effect: "Bicas no teto despejam ondas sucessivas de piche quente que endurece prendendo as botas.",
      counter: "Ficar nas alcovas laterais das paredes escapa da faixa central das bicas.",
      active: ["Iniciativa 20: piche cai em linha de 9 m (TR DES; falha: dano de Fogo + Manco + Inflamável)."],
      dynamic: ["Na Rodada 2, o piche esfria parcialmente: quem já está Manco fica Impedido (FOR para soltar os pés)."],
      constant: ["Todo o corredor vira terreno difícil pegajoso."],
      countermeasures: ["Usar Óleo ou Álcool dissolve o piche endurecido concedendo Vantagem para escapar.", "Destruir as correntes de inclinação no teto (CA 14, 15 PV) trava as bicas."]
    }),

    mkC({
      num: 326, name: "Aspersor de Névoa Congelante Alquímica", severity: "perigoso", location: "sala", type: "alquimica",
      dmgType: "Frio", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "ensopado",
      trigger: "Mexer no cofre criogênico ou quebrar a serpentina azul na parede.",
      detectSkill: "Kit de Alquimista / Investigação", disarm: "Fechar a válvula de nitrogênio alquímico na parede oeste",
      effect: "Névoa gelada envolve a sala congelando umidade, equipamentos e membros expostos.",
      counter: "Fogueira mágica ou Bola de Fogo neutraliza a névoa por 2 rodadas.",
      active: ["Iniciativa 20: jato glacial preenche 6×6 m (TR CON; falha: dano de Frio + Ensopado + −3 m deslocamento)."],
      dynamic: ["Na Rodada 3+, criaturas ainda na sala fazem TR FOR ou ficam Impedidas pelo gelo nos pés."],
      constant: ["Piso espelhado de gelo exige TR DES ao usar Disparada."],
      countermeasures: ["2 sucessos com Ferramentas de Funileiro ou Kit de Alquimista na válvula encerram o vazamento.", "Quebrar o vidro da janela alta ventila o vapor pesado."]
    }),

    mkC({
      num: 327, name: "Tanque de Limo Corrosivo Suspenso", severity: "mortal", location: "sala", type: "alquimica",
      dmgType: "Ácido", dieSides: 12, mode: "TR DES", initiative: 10, conditionId: "membro_inut",
      trigger: "Puxar a alavanca falsa de abertura da grade soltando os tanques de vidro do teto.",
      detectSkill: "Percepção / Kit de Alquimista", disarm: "Drenar o tanque pelo sifão lateral antes de acionar a alavanca",
      effect: "Limo alquímico cai em ondas devorando metal, madeira e pele a cada rodada.",
      counter: "Armas de pedra, vidro ou mágicas não sofrem desgaste ao atingir o limo.",
      active: ["Iniciativa 10: poça de limo avança 3 m em direção à criatura mais próxima (TR DES; falha: dano de Ácido + Membro Inutilizado)."],
      dynamic: ["Cada golpe de arma metálica não mágica contra o limo causa −1 Desgaste imediato na arma."],
      constant: ["O chão coberto pelo limo causa dano de Ácido ao iniciar o turno sobre ele."],
      countermeasures: ["Dano de Fogo ou Radiante (30 PV acumulados) vaporiza o limo completamente.", "Abrir o dreno do piso (FOR ou Ladrão) escoa a massa ácida em 2 rodadas."]
    }),

    mkC({
      num: 328, name: "Fole de Pó Alucinógeno & Espelhos", severity: "perigoso", location: "corredor", type: "alquimica",
      dmgType: "Psíquico", dieSides: 8, mode: "TR SAB", initiative: 20, conditionId: "atordoado_leve",
      trigger: "Entrar na galeria dos espelhos acionando o fole sob o tapete.",
      detectSkill: "Kit de Herbalismo / Investigação", disarm: "Tapar os foles no rodapé e quebrar os espelhos deformantes",
      effect: "Pó violeta distorce a percepção fazendo os reflexos parecerem atacantes reais.",
      counter: "Fechar os olhos ou usar Visão Verdadeira concede imunidade às ilusões.",
      active: ["Iniciativa 20: nuvem violeta (TR SAB; falha: dano Psíquico + Abalado e confunde o aliado mais próximo com um inimigo por 1 turno)."],
      dynamic: ["Na Rodada 2+, o pó também provoca riso/pânico impondo Desvantagem em Concentração."],
      constant: ["Espelhos refletores impõem Desvantagem em ataques à distância na galeria."],
      countermeasures: ["Quebrar 3 espelhos grandes ou dispersar o pó com Lufada de Vento encerra a confusão.", "Restauração Menor limpa imediatamente o efeito mental."]
    }),

    mkC({
      num: 329, name: "Bateria de Frascos de Trovão", severity: "perigoso", location: "porta", type: "alquimica",
      dmgType: "Trovejante", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "mudo",
      trigger: "Arrombar a porta do arsenal detonando o primeiro frasco de fulminato em cadeia.",
      detectSkill: "Investigação / Kit de Alquimista", disarm: "Retirar o pino de ligação entre os suportes de cobre",
      effect: "Uma prateleira inclinada libera 1 frasco explosivo por rodada rolando pelo corredor.",
      counter: "Magia Silêncio anula completamente o dano de todos os frascos na área!",
      active: ["Iniciativa 20: novo frasco rola 6 m e explode (esfera de 3 m; TR CON; falha: dano Trovejante + Surdo + Mudo por 1 turno)."],
      dynamic: ["Na Rodada 3, dois frascos rolam juntos dobrando a área de efeito para esfera de 4,5 m."],
      constant: ["O estrondo contínuo alerta todos os inimigos a até 90 m."],
      countermeasures: ["Bloquear a calha inclinada com um escudo ou píton (Ação + DES/Ladrão) interrompe a queda.", "Derrubar a prateleira com ataque à distância detona tudo de uma vez longe do grupo."]
    }),

    mkC({
      num: 330, name: "Câmara de Nuvem Hemorrágica de Vidro", severity: "mortal", location: "torre_arcana", type: "alquimica",
      dmgType: "Cortante", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "hemorragia",
      trigger: "Romper o selo do laboratório proibido ativando as turbinas de pó de vidro.",
      detectSkill: "Investigação / Medicina", disarm: "Desligar as 2 turbinas de ar opostas",
      effect: "Um furacão interno de poeira de vidro e reagente anticoagulante corta pele e pulmões a cada respiração.",
      counter: "Esfera Resiliente, prender o fôlego e usar armadura fechada reduzem drasticamente o dano.",
      active: ["Iniciativa 20: redemoinho de vidro preenche toda a sala (TR CON; falha: dano Cortante + Hemorragia + Visão Prejudicada)."],
      dynamic: ["Na Rodada 2+, qualquer criatura já com Hemorragia sofre +1d6 de dano extra por rodada."],
      constant: ["Visão limitada a 3 m; testes de Concentração têm Desvantagem."],
      countermeasures: ["2 sucessos de Funileiro/Ladrão em cada turbina (ou destruir ambas, CA 15, 25 PV cada) param o ciclone.", "Criar Água em abundância derruba a poeira de vidro ao chão por 1 rodada."]
    }),

    /* ========================================================================
       4. SANTUÁRIOS, CRIPTAS & ALTARES PROFANOS (#331–#340)
       ======================================================================== */
    mkC({
      num: 331, name: "Caminho das Lâminas Sagradas", severity: "mortal", location: "corredor", type: "magica",
      dmgType: "Radiante", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "visao_prej",
      trigger: "Avançar pelo corredor de 18 m até o altar sem recitar a litania da ordem.",
      detectSkill: "Religião / Percepção", disarm: "Dissipar Magia nas runas da entrada ou recitar a litania",
      effect: "Lâminas de luz dourada varrem o piso enquanto estátuas emitem clarões que ofuscam invasores.",
      counter: "Pronunciar a prece gravada no mosaico do chão (Religião) desativa toda a sequência.",
      active: ["Iniciativa 20: lâminas de luz avançam pelo corredor (TR DES; falha: dano Radiante + Visão Prejudicada).", "Iniciativa 10: estátuas disparam raio contra quem estiver correndo (Disparada)."],
      dynamic: ["A cada rodada sem recitar a litania, o brilho aumenta (+1 na CD até +3)."],
      constant: ["Luz Plena intensa elimina qualquer Esconderijo ou Invisibilidade menor no corredor."],
      countermeasures: ["2 sucessos em Religião (recitar a prece correta) ou 3 sucessos em Dissipar/Arcanismo encerram o rito.", "Escuridão mágica de 3º círculo+ apaga as lâminas na área coberta."]
    }),

    mkC({
      num: 332, name: "Altar do Coração Necrótico", severity: "mortal", location: "altar", type: "magica",
      dmgType: "Necrótico", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "vulneravel",
      trigger: "Tocar a relíquia profana ou derramar sangue dentro da cripta principal.",
      detectSkill: "Religião / Arcanismo", disarm: "Consagrar o altar (Água Benta / Religião) ou destruir a gema",
      effect: "Ondas fúnebres pulsam do altar enfraquecendo os vivos e animando ossos soltos ao redor.",
      counter: "Água Benta derramada sobre o altar cancela o pulso da rodada seguinte.",
      active: ["Iniciativa 20: pulso em esfera de 9 m (TR CON; falha: dano Necrótico + Vulnerável até o fim do próximo turno)."],
      dynamic: ["Iniciativa 10: mãos esqueléticas brotam do piso tentando Agarrar 1d4 alvos (TR FOR ou deslocamento 0 m)."],
      constant: ["Qualquer cura recebida dentro de 9 m do altar é reduzida pela metade."],
      countermeasures: ["Destruir a gema negra do altar (CA 16, 35 PV, vulnerável a Radiante) encerra a armadilha.", "3 sucessos em Religião ou Dissipar Magia purificam o altar permanentemente."]
    }),

    mkC({
      num: 333, name: "Câmara dos Sussurros Condenados", severity: "perigoso", location: "sala", type: "magica",
      dmgType: "Psíquico", dieSides: 8, mode: "TR SAB", initiative: 10, conditionId: "mudo",
      trigger: "Entrar no ossuário selado perturbando as urnas funerárias.",
      detectSkill: "Religião / Percepção", disarm: "Reacender as 4 velas de descanso ou conjurar Silêncio",
      effect: "Lamentos espectrais ecoam dos crânios drenando a coragem e roubando a voz dos invasores.",
      counter: "Magia Silêncio cria uma zona completamente imune aos sussurros.",
      active: ["Iniciativa 10: coro fúnebre atinge toda a câmara (TR SAB; falha: dano Psíquico + Amedrontado ou Mudo por 1 turno)."],
      dynamic: ["A cada criatura que falhar no TR, o coro fortalece (+1d6 Psíquico na rodada seguinte)."],
      constant: ["Testes de Concentração dentro do ossuário têm Desvantagem."],
      countermeasures: ["Acender as 4 piras de incenso nos cantos apazigua os espíritos.", "Expulsar Mortos-Vivos ou Dissipar Magia reduz a CD em −4 e suspende 1 rodada."]
    }),

    mkC({
      num: 334, name: "Sarcófago de Areia Amaldiçoada", severity: "perigoso", location: "sala", type: "magica",
      dmgType: "Necrótico", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "visao_prej",
      trigger: "Abrir o túmulo real sem devolver o escaravelho de ouro à fenda da porta.",
      detectSkill: "Religião / Investigação", disarm: "Selar a fenda do sarcófago ou destruir o escaravelho falso",
      effect: "Tempestade de areia cinzenta e escaravelhos espectrais preenche a tumba secando a umidade do ar.",
      counter: "Cobrir o rosto e recolocar a tampa encerra o fluxo.",
      active: ["Iniciativa 20: redemoinho de areia maldita (TR CON; falha: dano Necrótico + Visão Prejudicada)."],
      dynamic: ["Iniciativa 10: a areia rouba água de cantis abertos e impõe +1 nível de Exaustão se falhar 2 vezes seguidas."],
      constant: ["A câmara inteira fica levemente obscurecida e terreno difícil."],
      countermeasures: ["Encaixar o medalhão real na porta (Ação) ou 3 sucessos em Religião/Arcanismo cessam a tempestade.", "Criar Água em 2º círculo+ acalma o redemoinho por 2 rodadas."]
    }),

    mkC({
      num: 335, name: "Órgão de Tubos Sônico da Catedral", severity: "perigoso", location: "altar", type: "magica",
      dmgType: "Trovejante", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "atordoado_leve",
      trigger: "Cruzar a nave profanada fazendo o órgão gigante tocar sozinho uma marcha fúnebre.",
      detectSkill: "Atuação / Percepção", disarm: "Tocar o acorde de resolução (Atuação) ou obstruir os tubos",
      effect: "Notas graves estremecem o chão derrubando estátuas e atordoando quem avança pelo corredor central.",
      counter: "Tampões de cera nos ouvidos garantem Vantagem no TR contra o som.",
      active: ["Iniciativa 20: onda grave varre a nave (TR CON; falha: dano Trovejante + Abalado + Caído)."],
      dynamic: ["Rodada 2+: os vitrais começam a estilhaçar adicionando 1d6 Cortante junto às paredes laterais."],
      constant: ["Comunicação verbal impossível; todos os testes de Furtividade falham automaticamente."],
      countermeasures: ["2 sucessos em Atuação (ou Instrumento Musical) no teclado encerram a melodia com paz.", "Destruir o fole principal atrás do órgão (CA 13, 30 PV) silencia os tubos."]
    }),

    mkC({
      num: 336, name: "Círculo de Punição do Falso Juramento", severity: "perigoso", location: "altar", type: "magica",
      dmgType: "Radiante", dieSides: 10, mode: "TR CAR", initiative: 10, conditionId: "mudo",
      trigger: "Entrar no tribunal antigo portando armas ou pronunciar uma falsidade.",
      detectSkill: "Religião / Arcanismo", disarm: "Depositar as armas no pedestal de entrada ou Dissipar Magia",
      effect: "Correntes de luz descem do teto julgando a cada rodada quem permanece armado no salão.",
      counter: "Embanhar todas as armas encerra imediatamente os ataques contra aquele personagem.",
      active: ["Iniciativa 10: raios dourados atingem todas as criaturas segurando armas (TR CAR; falha: dano Radiante + Mudo + larga a arma)."],
      dynamic: ["Quem mentir dentro do salão sofre dano dobrado na próxima Iniciativa 10."],
      constant: ["Todo o salão funciona sob efeito contínuo de Zona da Verdade."],
      countermeasures: ["Embanhar armas e responder com verdade desativa pacificamente o julgamento.", "Dissipar Magia (3º círculo+) em 2 das 4 balanças de ouro encerra o círculo."]
    }),

    mkC({
      num: 337, name: "Pira Eterna dos Penitentes", severity: "mortal", location: "altar", type: "magica",
      dmgType: "Fogo", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "queimando",
      trigger: "Profanar o relicário acendendo anéis de fogo concêntricos ao redor do altar.",
      detectSkill: "Religião / Arcanismo", disarm: "Apagar os 3 anéis com Água Benta, Frio ou Religião",
      effect: "Muralhas circulares de chamas douradas expandem-se e contraem-se queimando pecadores e invasores.",
      counter: "Saltar sobre o anel no momento da contração (Acrobacia) evita o dano.",
      active: ["Iniciativa 20: anel de fogo varre de fora para dentro (TR DES; falha: dano de Fogo + Radiante + Queimando)."],
      dynamic: ["Iniciativa 10: a pira central lança 2 bolas de brasa contra quem estiver conjurando magias."],
      constant: ["Fumaça quente impõe Desvantagem em ataques à distância através dos anéis."],
      countermeasures: ["Jogar 3 frascos de Água Benta ou magias de Frio na pira central apaga a armadilha.", "Dissipar Magia (4º círculo+) na chama central encerra o ciclo."]
    }),

    mkC({
      num: 338, name: "Fosso das Estátuas Choronas", severity: "perigoso", location: "sala", type: "magica",
      dmgType: "Ácido", dieSides: 8, mode: "TR CON", initiative: 10, conditionId: "ensopado",
      trigger: "Atravessar a galeria das seis estátuas veladas sem cobrir a cabeça.",
      detectSkill: "Religião / Percepção", disarm: "Vendar os olhos das estátuas ou Dissipar Magia",
      effect: "As estátuas choram lágrimas negras ácidas que inundam o piso e corroem armaduras.",
      counter: "Cobrir a cabeça com capuz ou manto reduz o risco de ser alvo direto.",
      active: ["Iniciativa 10: jatos de lágrimas ácidas caem sobre a galeria (TR CON; falha: dano de Ácido + Ensopado + 1 Teste de Dureza)."],
      dynamic: ["A partir da Rodada 2, o vapor ácido exige TR CON adicional para não ficar com Visão Prejudicada."],
      constant: ["Piso inundado por 10 cm de líquido ácido (1d4 Ácido ao cair Caído)."],
      countermeasures: ["Cobrir o rosto de 3 estátuas (Ação cada) interrompe o choro coletivo.", "Purificar Alimentos & Bebidas (ou Bênção) neutraliza as lágrimas por 2 rodadas."]
    }),

    mkC({
      num: 339, name: "Cripta de Gelo dos Reis Esquecidos", severity: "perigoso", location: "corredor", type: "magica",
      dmgType: "Frio", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "manco",
      trigger: "Abrir o portão da ala real sem portar uma tocha acesa no braseiro da entrada.",
      detectSkill: "Arcanismo / História", disarm: "Acender o braseiro da entrada ou quebrar a runa azul no arco",
      effect: "Geada sobrenatural avança pelas paredes congelando articulações e selando a saída com gelo espesso.",
      counter: "Manter fogo mágico ativo ao lado do grupo concede +2 no TR de CON.",
      active: ["Iniciativa 20: sopro ártico percorre o corredor (TR CON; falha: dano de Frio + Manco)."],
      dynamic: ["A cada rodada uma camada de gelo (+10 PV) cresce bloqueando a porta de volta."],
      constant: ["Todo o corredor vira gelo escorregadio (terreno difícil)."],
      countermeasures: ["Acender o braseiro da entrada (1 Ação com fogo) derrete toda a armadilha imediatamente.", "Dissipar Magia na runa azul acima do portão encerra o frio."]
    }),

    mkC({
      num: 340, name: "Pendão do Anjo Caído", severity: "mortal", location: "altar", type: "magica",
      dmgType: "Necrótico", dieSides: 12, mode: "TR SAB", initiative: 20, conditionId: "ferimento_int",
      trigger: "Arrancar a espada da estátua do anjo quebrado no centro da catedral.",
      detectSkill: "Religião / Arcanismo", disarm: "Devolver a espada ao punho ou destruir os 4 selos das asas",
      effect: "Penas negras metálicas giram em tornado ao redor da estátua rasgando carne e espírito.",
      counter: "Proteção contra o Bem e Mal concede Vantagem em todos os TRs desta armadilha.",
      active: ["Iniciativa 20: ciclone de penas negras (esfera de 9 m; TR SAB; falha: dano Necrótico + Cortante + Ferimento Interno)."],
      dynamic: ["Iniciativa 10: a estátua emite aura de desespero — aliados a 4,5 m não podem usar a ação Ajudar."],
      constant: ["Qualquer ataque à distância que cruze o tornado tem Desvantagem."],
      countermeasures: ["Recolocar a espada nas mãos da estátua cessa imediatamente o ciclone.", "Destruir os 4 selos nas penas de pedra (CA 16, 15 PV cada) dissipa a maldição."]
    }),

    /* ========================================================================
       5. TORRES ARCANAS & RELÓGIOS DIMENSIONAIS (#341–#350)
       ======================================================================== */
    mkC({
      num: 341, name: "Relógio Temporal do Arquimago", severity: "mortal", location: "torre_arcana", type: "magica",
      dmgType: "Energia", dieSides: 12, mode: "TR SAB", initiative: 20, conditionId: "atordoado_leve",
      trigger: "Entrar na sala do pêndulo gigante sem portar o amuleto de sincronia.",
      detectSkill: "Arcanismo / Investigação", disarm: "Alinhar os 3 ponteiros ao meio-dia ou Dissipar Magia",
      effect: "O tempo acelera e desacelera caoticamente a cada badalada drenando energia vital dos intrusos.",
      counter: "Permanecer no centro exato sob o eixo do pêndulo concede +2 nos TRs.",
      active: ["Iniciativa 20: badalada temporal (TR SAB; falha: dano de Energia + Abalado — só escolhe Ação OU Movimento)."],
      dynamic: ["Iniciativa 10: 1d2 criaturas aleatórias trocam instantaneamente de posição no salão!"],
      constant: ["Magias com duração de Concentração exigem teste no fim de cada rodada."],
      countermeasures: ["3 sucessos de Arcanismo ou Funileiro nos ponteiros param o relógio.", "Destruir o cristal do pêndulo (CA 17, 40 PV) encerra a distorção com 1 último pulso."]
    }),

    mkC({
      num: 342, name: "Labirinto de Espelhos Prismáticos", severity: "perigoso", location: "torre_arcana", type: "magica",
      dmgType: "Radiante", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "visao_prej",
      trigger: "Pisar no salão hexagonal ativando feixes coloridos que ricocheteiam entre 6 espelhos.",
      detectSkill: "Arcanismo / Percepção", disarm: "Girar 2 espelhos para fora do eixo ou conjurar Escuridão",
      effect: "Cada rodada um feixe prismático de cor aleatória (Fogo/Frio/Elétrico/Ácido/Radiante) cruza a sala.",
      counter: "Usar um espelho de bolso ou escudo polido (Reação + DES) pode desviar o feixe.",
      active: ["Iniciativa 20: feixe cruza 3 linhas da sala (TR DES; falha: dano do elemento sorteado + Visão Prejudicada)."],
      dynamic: ["A cada rodada +1 espelho acende adicionando uma nova linha de tiro no salão."],
      constant: ["Reflexos múltiplos impõem Desvantagem em Percepção para localizar inimigos ocultos."],
      countermeasures: ["Girar 2 espelhos (Ação + Atletismo/Investigação) ou quebrar o prisma central (CA 15, 25 PV) desliga tudo.", "Escuridão mágica absorve os feixes dentro do seu raio."]
    }),

    mkC({
      num: 343, name: "Bobina de Tempestade Arcana", severity: "mortal", location: "torre_arcana", type: "magica",
      dmgType: "Elétrico", dieSides: 12, mode: "TR DES", initiative: 20, conditionId: "vulneravel",
      trigger: "Subir no topo da torre durante tempestade ou tocar o condensador central.",
      detectSkill: "Arcanismo / Funileiro", disarm: "Baixar as 3 hastes para-raios de cobre",
      effect: "Arcos elétricos saltam entre pilares e armaduras metálicas carregando o ar de ozônio letal.",
      counter: "Largar armas metálicas ou ficar junto às colunas de madeira reduz a atração elétrica.",
      active: ["Iniciativa 20: relâmpago salta entre todas as criaturas com metal ou a 3 m dos pilares (TR DES; falha: dano Elétrico + Vulnerável)."],
      dynamic: ["Iniciativa 10: a carga acumula — na Rodada 3+, o raio também explode em esfera Trovejante de 3 m."],
      constant: ["Cabelos arrepiados e chiado alto impõem Desvantagem em Furtividade."],
      countermeasures: ["Baixar as 3 alavancas isoladas de borracha/madeira (1 Ação cada) aterra a bobina.", "Dissipar Magia (4º círculo+) suspende a bobina por 2 rodadas."]
    }),

    mkC({
      num: 344, name: "Sala da Gravidade Giratória", severity: "perigoso", location: "torre_arcana", type: "magica",
      dmgType: "Concussão", dieSides: 10, mode: "TR DES", initiative: 10, conditionId: "manco",
      trigger: "Cruzar o limiar da câmara cúbica de 9×9×9 m sem desativar a pedra-guia.",
      detectSkill: "Arcanismo / Investigação", disarm: "Destruir ou virar a bússola rúnica no centro",
      effect: "A direção de 'baixo' muda a cada rodada (teto, parede norte, parede sul) derrubando todos no cubo.",
      counter: "Botas de Escalada, cordas ancoradas ou Voo neutralizam completamente as quedas.",
      active: ["Iniciativa 10: a gravidade gira 90° ou 180° (TR DES para agarrar saliências; falha: queda de 6–9 m de Concussão + Manco)."],
      dynamic: ["Móveis e estantes soltas também caem junto, criando zonas de esmagamento aleatórias."],
      constant: ["Orientação espacial confusa impõe −2 em ataques à distância."],
      countermeasures: ["3 sucessos em Arcanismo na bússola central estabilizam o piso permanentemente.", "Dissipar Magia (3º círculo+) pausa a rotação por 2 rodadas."]
    }),

    mkC({
      num: 345, name: "Biblioteca Viva de Pergaminhos Explosivos", severity: "perigoso", location: "torre_arcana", type: "magica",
      dmgType: "Fogo", dieSides: 8, mode: "TR DES", initiative: 20, conditionId: "queimando",
      trigger: "Tentar roubar qualquer grimório proibido das estantes seladas.",
      detectSkill: "Arcanismo / Investigação", disarm: "Pronunciar a palavra de arquivo ou Dissipar Magia no púlpito",
      effect: "Pergaminhos soltam-se das prateleiras perseguindo invasores e detonando em runas flamejantes.",
      counter: "Devolver o grimório ao púlpito acalma instantaneamente toda a biblioteca.",
      active: ["Iniciativa 20: 1d4 pergaminhos mergulham sobre os invasores (TR DES; falha: dano de Fogo + Queimando)."],
      dynamic: ["Se qualquer criatura usar magia de Fogo na sala, estantes pegam fogo gerando fumaça densa na Rodada 2."],
      constant: ["Papéis voando em turbilhão tornam a sala levemente obscurecida."],
      countermeasures: ["Destruir o sinete de cera no púlpito central (CA 14, 20 PV) ou 2 sucessos em Arcanismo encerram o enxame.", "Lufada de Vento afasta os pergaminhos por 1 rodada inteira."]
    }),

    mkC({
      num: 346, name: "Ponte de Runas Desaparecendo", severity: "perigoso", location: "ponte_fosso", type: "magica",
      dmgType: "Energia", dieSides: 10, mode: "TR DES", initiative: 10, conditionId: "atordoado_leve",
      trigger: "Pisar no primeiro bloco luminoso suspenso sobre o poço arcano de 18 m.",
      detectSkill: "Arcanismo / Percepção", disarm: "Avançar seguindo a cor da runa guia no arco oposto",
      effect: "Os blocos flutuantes de energia piscam e somem em sequência exigindo avanço constante.",
      counter: "Observar o brilho da cor no portal de saída indica qual fileira permanece sólida.",
      active: ["Iniciativa 10: a fileira traseira de 3 m se dissolve em choque (quem ficar para trás cai sofrendo dano de Energia + Abalado)."],
      dynamic: ["Na Rodada 2+, blocos falsos ilusórios surgem para enganar quem usa Disparada sem olhar."],
      constant: ["Cada salto entre blocos exige pelo menos 3 m de deslocamento."],
      countermeasures: ["2 sucessos em Arcanismo estabilizam a ponte inteira por 1 minuto.", "Corda com arpéu ou Voo/Teleporte atravessa direto para o portal."]
    }),

    mkC({
      num: 347, name: "Cofre de Estase & Dreno Arcano", severity: "mortal", location: "bau", type: "magica",
      dmgType: "Energia", dieSides: 10, mode: "TR INT", initiative: 20, conditionId: "mudo",
      trigger: "Falhar ao destrancar o cofre do arquimago ou tocá-lo sem chave rúnica.",
      detectSkill: "Arcanismo / Investigação", disarm: "Desfazer os 3 anéis de contenção em ordem inversa",
      effect: "Uma redoma translúcida prende quem está a 4,5 m drenando energia mágica e silenciando conjuradores.",
      counter: "Personagens marciais dentro da redoma não perdem espaços de magia e podem atacar os anéis.",
      active: ["Iniciativa 20: pulso dentro da redoma (TR INT; falha: dano de Energia + condição Mudo; conjuradores perdem 1 espaço de 1º círculo ou sofrem +2d6 extra)."],
      dynamic: ["A redoma encolhe 1,5 m na Rodada 3 comprimindo quem estiver preso."],
      constant: ["Teleporte para fora da redoma exige sucesso em TR CAR."],
      countermeasures: ["Destruir 2 dos 3 cristais embutidos na tampa (CA 16, 20 PV cada) colapsa a redoma.", "3 sucessos em Ladrão/Arcanismo abrem o cofre e desligam o dreno."]
    }),

    mkC({
      num: 348, name: "Caldeirão de Golems de Vidro", severity: "perigoso", location: "torre_arcana", type: "magica",
      dmgType: "Cortante", dieSides: 10, mode: "Ataque", initiative: 20, conditionId: "hemorragia",
      trigger: "Quebrar o silêncio na oficina de forja de vidro animado.",
      detectSkill: "Arcanismo / Vidreiro", disarm: "Quebrar o forno central ou apagar a runa de animação",
      effect: "Lâminas e figuras semi-moldadas de vidro saltam do forno atacando e estilhaçando-se sobre intrusos.",
      counter: "Dano Trovejante causa dano dobrado contra os fragmentos de vidro.",
      active: ["Iniciativa 20: 2 figuras de vidro avançam e atacam (dano Cortante + Hemorragia em acerto)."],
      dynamic: ["Cada figura destruída espalha cacos num raio de 1,5 m (terreno difícil cortante)."],
      constant: ["O forno central regenera novas figuras enquanto sua chama azul permanecer acesa."],
      countermeasures: ["Apagar o forno com água/Frio ou destruir a runa da chaminé (CA 15, 25 PV) encerra a produção.", "Dissipar Magia desfaz todas as figuras ativas simultaneamente."]
    }),

    mkC({
      num: 349, name: "Espiral de Sombras Duplicadoras", severity: "perigoso", location: "torre_arcana", type: "magica",
      dmgType: "Necrótico", dieSides: 10, mode: "TR SAB", initiative: 10, conditionId: "vulneravel",
      trigger: "Caminhar sob o globo de luz fria no salão de ilusões.",
      detectSkill: "Arcanismo / Percepção", disarm: "Apagar o globo central ou iluminar totalmente com Luz do Dia",
      effect: "As sombras dos próprios personagens descolam do chão atacando seus donos a cada rodada.",
      counter: "Sem sombra (escuridão total ou luz omnidirecional mágica) a armadilha não consegue atacar.",
      active: ["Iniciativa 10: cada sombra ataca seu dono (TR SAB; falha: dano Necrótico + Vulnerável até fim do próximo turno)."],
      dynamic: ["Na Rodada 2+, cada sombra copia também a arma ou truque mais recente usado pelo dono."],
      constant: ["Permanecer a mais de 1,5 m de sua própria sombra exige deslocamento extra."],
      countermeasures: ["Destruir o globo de luz fria no teto (CA 14, 18 PV) elimina todas as sombras.", "Luz do Dia (3º círculo+) dissipa permanentemente a armadilha."]
    }),

    mkC({
      num: 350, name: "Núcleo de Desintegração em Cadeia", severity: "mortal", location: "torre_arcana", type: "magica",
      dmgType: "Energia", dieSides: 12, mode: "TR DES", initiative: 20, conditionId: "ferimento_int",
      trigger: "Desconectar o cristal-mestre da torre sem estabilizar os 4 condutores laterais.",
      detectSkill: "Arcanismo / Funileiro", disarm: "Reconectar o cristal ou aterrar os 4 condutores",
      effect: "Raios esmeralda varrem a câmara circular destruindo cobertura, equipamentos e carne a cada turno.",
      counter: "Cobertura de pedra maciça absorve 1 disparo antes de se desfazer em pó.",
      active: ["Iniciativa 20: 2 raios esmeralda varrem linhas de 12 m (TR DES; falha: dano severo de Energia + Ferimento Interno + 1 Teste de Dureza)."],
      dynamic: ["Rodada 2: raio gira 45°. Rodada 4: sobrecarga total em esfera de 9 m se não estabilizado!"],
      constant: ["O chão treme impondo Desvantagem em testes de Prestidigitação e ataques precisos."],
      countermeasures: ["4 sucessos combinados (Arcanismo/Funileiro/Ladrão) nos condutores estabilizam o núcleo.", "Recolocar o cristal-mestre no pedestal (Ação + Atletismo) desliga o alarme instantaneamente."]
    }),

    /* === FIM DA PARTE 1/2 (#301–#350) — COLE A PARTE 2/2 LOGO ABAIXO === */
    /* ========================================================================
       6. FLORESTA / SELVA & SUBAQUÁTICA / COSTA (#351–#362)
       ======================================================================== */
    mkC({
      num: 351, name: "Clareira das Vinhas Estranguladoras", severity: "perigoso", location: "floresta_selva", type: "ambiental",
      dmgType: "Perfurante", dieSides: 8, mode: "TR FOR", initiative: 20, conditionId: "hemorragia",
      trigger: "Pisar nas flores rubras que circundam a árvore-mãe da clareira de 12×12 m.",
      detectSkill: "Natureza / Sobrevivência", disarm: "Queimar ou cortar as 3 raízes-coração junto ao tronco",
      effect: "Cipós espinhosos emergem do solo em ondas, arrastando vítimas para o tronco central carnívoro.",
      counter: "Dano de Fogo contra os cipós liberta imediatamente quem estiver preso naquela área.",
      active: ["Iniciativa 20: cipós atacam todos na clareira (TR FOR; falha: Agarrado, puxado 3 m ao centro e sofre Perfurante + Hemorragia)."],
      dynamic: ["Iniciativa 10: a árvore-mãe esmaga criaturas já a 1,5 m do tronco (+1d8 de Concussão extra)."],
      constant: ["Toda a clareira vira terreno difícil coberto por espinhos."],
      countermeasures: ["Destruir as 3 raízes-coração (CA 13, 18 PV cada, vulneráveis a Fogo) murcha a clareira.", "Falar com Plantas ou Praga de Insetos distrai a árvore por 2 rodadas."]
    }),

    mkC({
      num: 352, name: "Trilha dos Totens de Zarabatana", severity: "perigoso", location: "floresta_selva", type: "alquimica",
      dmgType: "Veneno", dieSides: 8, mode: "Ataque", initiative: 20, conditionId: "manco",
      trigger: "Cruzar o desfiladeiro da selva sem carregar uma folha de palmeira branca à vista.",
      detectSkill: "Percepção / Sobrevivência", disarm: "Destruir os 4 foles ocultos nos troncos ou cortar as cordas de ligação",
      effect: "Oito totens entalhados disparam rajadas alternadas de dardos paralisantes ao longo de 15 m.",
      counter: "Mover-se de tronco em tronco usando cobertura total bloqueia a maioria dos tiros.",
      active: ["Iniciativa 20: totens do lado esquerdo disparam 1 ataque em cada alvo exposto (Veneno + Manco).", "Iniciativa 10: totens do lado direito disparam rajada cruzada."],
      dynamic: ["Na Rodada 2+, o veneno acumula: quem já estiver Manco tem Desvantagem em TR de CON."],
      constant: ["Névoa rasa de ervas esconde os furos de disparo a mais de 6 m."],
      countermeasures: ["Cortar os 2 cabos mestres sob as raízes (Ladrão ou Sobrevivência) desativa ambos os lados.", "Obstruir os furos com lama ou derrubar os totens (CA 13, 15 PV) silencia a trilha."]
    }),

    mkC({
      num: 353, name: "Pântano de Bolhas de Gás Fétido", severity: "perigoso", location: "floresta_selva", type: "ambiental",
      dmgType: "Veneno", dieSides: 10, mode: "TR CON", initiative: 10, conditionId: "atordoado_leve",
      trigger: "Atravessar o brejo borbulhante de 15 m agitando a lama com passos pesados ou combate.",
      detectSkill: "Natureza / Sobrevivência", disarm: "Seguir o caminho de raízes elevadas ou purificar o ar",
      effect: "Bolsões subterrâneos estouram em sequência liberando gás nauseante e inflamável.",
      counter: "Qualquer chama aberta detona as bolhas num raio de 4,5 m (2d6 Fogo extra, mas limpa o gás por 1 rodada).",
      active: ["Iniciativa 10: 3 bolhas gigantes estouram em áreas de 3×3 m (TR CON; falha: Veneno + Abalado + Envenenado por 1 turno)."],
      dynamic: ["A cada rodada de combate pesado no brejo, +1 bolha extra emerge sob os participantes."],
      constant: ["Lama até os joelhos (terreno difícil e aplica Ensopado)."],
      countermeasures: ["Lufada de Vento dispersa o gás por 2 rodadas.", "Teste de Sobrevivência (2 sucessos) mapeia as ilhotas firmes sem estourar bolhas."]
    }),

    mkC({
      num: 354, name: "Cachoeira das Pedras Rolantes", severity: "perigoso", location: "floresta_selva", type: "mecanica",
      dmgType: "Concussão", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "ensopado",
      trigger: "Subir a trilha escorregadia atrás da queda d'água acionando o dique de troncos no topo.",
      detectSkill: "Percepção / Natureza", disarm: "Escalar pela lateral seca ou travar o dique superior",
      effect: "Troncos e pedregulhos descem a rampa inundada varrendo quem escala a passagem estreita.",
      counter: "Encolher-se nas fendas atrás da cortina d'água concede Vantagem no TR.",
      active: ["Iniciativa 20: correnteza e troncos varrem toda a rampa (TR DES; falha: Concussão + Ensopado + empurrado 4,5 m abaixo)."],
      dynamic: ["Na Rodada 3, o dique rompe por completo dobrando a força do empurrão para 9 m."],
      constant: ["O estrondo da queda impõe condição Surdo para percepção de voz além de 3 m."],
      countermeasures: ["Ancorar cordas de escalada (Atletismo, 2 sucessos) impede qualquer queda.", "Destruir ou queimar a barreira superior de longe esvazia a armadilha antes da subida."]
    }),

    mkC({
      num: 355, name: "Canção das Flores Feéricas", severity: "incomodo", location: "floresta_selva", type: "magica",
      dmgType: "Psíquico", dieSides: 8, mode: "TR SAB", initiative: 10, conditionId: "mudo",
      trigger: "Colher uma flor prateada ou adormecer no jardim feérico abandonado.",
      detectSkill: "Arcanismo / Natureza", disarm: "Cobrir os ouvidos com cera ou tocar instrumento em contratempo",
      effect: "As pétalas vibram numa melodia hipnótica que rouba a fala e atrai viajantes para um fosso oculto.",
      counter: "Magia Silêncio ou tampões de cera concedem imunidade total à melodia.",
      active: ["Iniciativa 10: todos que ouvirem fazem TR SAB (falha: Psíquico + Mudo e caminha 3 m em direção ao fosso central)."],
      dynamic: ["Quem falhar duas rodadas seguidas fica Enfeitiçado pelas flores por 1 minuto."],
      constant: ["Pólen brilhante impõe Desvantagem em testes de Furtividade."],
      countermeasures: ["2 sucessos em Atuação (instrumento) ou Natureza acalmam o jardim.", "Cortar ou congelar o canteiro central (CA 10, 20 PV) silencia a canção."]
    }),

    mkC({
      num: 356, name: "Árvore-Ninho de Espinhos Explosivos", severity: "mortal", location: "floresta_selva", type: "ambiental",
      dmgType: "Perfurante", dieSides: 12, mode: "TR DES", initiative: 20, conditionId: "visao_prej",
      trigger: "Atingir a árvore colossal no centro da mata ou acender fogo sob seus galhos.",
      detectSkill: "Natureza / Percepção", disarm: "Afastar-se a mais de 12 m ou congelar o tronco",
      effect: "Vagens gigantes sob pressão estouram em sequência lançando milhares de espinhos farpados e resina.",
      counter: "Escudos grandes e cobertura sob rochas concedem Vantagem no TR.",
      active: ["Iniciativa 20: 2 vagens detonam em esferas de 6 m (TR DES; falha: Perfurante + Visão Prejudicada + Hemorragia)."],
      dynamic: ["Se a árvore sofrer dano de Fogo, 3 vagens explodem juntas na rodada seguinte!"],
      constant: ["O chão num raio de 12 m vira tapete de espinhos (1d4 Perfurante ao correr)."],
      countermeasures: ["Conjurar Frio sobre a copa reduz a pressão interna encerrando os disparos.", "Sair do raio de 12 m escapa completamente do alcance das vagens."]
    }),

    mkC({
      num: 357, name: "Câmara Submersa de Pressão & Comportas", severity: "mortal", location: "subaquatica_costa", type: "mecanica",
      dmgType: "Concussão", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "ferimento_int",
      trigger: "Entrar na eclusa do templo submerso acionando o ciclo de pressurização abissal.",
      detectSkill: "Investigação / Navegador", disarm: "Alinhar as 3 rodas de bronze nas paredes da eclusa",
      effect: "A água enche a sala sob altíssima pressão esmagando tímpanos e pulmões a cada rodada.",
      counter: "Magia Respirar na Água não anula a pressão, mas evita o sufocamento.",
      active: ["Iniciativa 20: onda de pressão hidráulica (TR CON; falha: Concussão + Ferimento Interno + perde 1 min de fôlego)."],
      dynamic: ["Rodada 2: a porta externa sela; Rodada 3+: CD aumenta em +2 pelo esmagamento profundo."],
      constant: ["Toda a sala está submersa (deslocamento normal reduzido pela metade sem natação)."],
      countermeasures: ["3 sucessos (Atletismo ou Ferramentas de Ladrão) nas rodas de equalização abrem a porta interna.", "Quebrar o visor de cristal reforçado (CA 17, 40 PV) alivia a pressão com um jato violento."]
    }),

    mkC({
      num: 358, name: "Recife de Enguias & Correnteza Elétrica", severity: "perigoso", location: "subaquatica_costa", type: "ambiental",
      dmgType: "Elétrico", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "atordoado_leve",
      trigger: "Nadar pelo cânion estreito de corais despertando a colônia de enguias-trovão.",
      detectSkill: "Natureza / Percepção", disarm: "Lançar iscas de carne para fora do canal ou isolar com magia",
      effect: "Descargas elétricas percorrem a água salgada em ondas rítmicas atordoando nadadores.",
      counter: "Ficar fora d'água sobre os rochedos altos interrompe a condução elétrica.",
      active: ["Iniciativa 20: pulso elétrico na água (TR CON — Desvantagem por estar Ensopado!; falha: Elétrico + Abalado)."],
      dynamic: ["Iniciativa 10: a correnteza puxa 4,5 m em direção aos corais afiados (1d6 Cortante)."],
      constant: ["Qualquer ataque com arma metálica sob a água atrai +1d6 Elétrico extra."],
      countermeasures: ["Arremessar 2 rações de carne na fenda lateral distrai a colônia por 3 rodadas.", "Controlar Água ou Barreira Elétrica neutraliza o canal."]
    }),

    mkC({
      num: 359, name: "Naufrágio Inclinante do Abismo", severity: "perigoso", location: "subaquatica_costa", type: "ambiental",
      dmgType: "Concussão", dieSides: 10, mode: "TR DES", initiative: 10, conditionId: "membro_inut",
      trigger: "Entrar no convés inferior do galeão equilibrado à beira de um precipício submarino.",
      detectSkill: "Navegador / Percepção", disarm: "Distribuir o peso do grupo e sair antes da Rodada 5",
      effect: "O casco range e inclina 15° por rodada fazendo canhões e barris deslizarem pelo convés.",
      counter: "Prender cordas no mastro principal impede de deslizar junto com os destroços.",
      active: ["Iniciativa 10: canhões e vigas rolam pelo convés (TR DES; falha: Concussão + Membro Inutilizado)."],
      dynamic: ["Na Rodada 4, o galeão escorrega para o abismo (todos ainda dentro precisam nadar 12 m para escapar)."],
      constant: ["Piso inclinado conta como terreno difícil; mover-se para cima custa o triplo."],
      countermeasures: ["Amarrar o casco a rochas firmes com correntes (2 sucessos de Atletismo) ganha +3 rodadas.", "Abrir buraco no teto de madeira (CA 13, 20 PV) cria saída vertical rápida."]
    }),

    mkC({
      num: 360, name: "Vórtice de Sereia & Conchas Navalha", severity: "perigoso", location: "subaquatica_costa", type: "magica",
      dmgType: "Cortante", dieSides: 10, mode: "TR FOR", initiative: 20, conditionId: "hemorragia",
      trigger: "Aproximar-se do altar de coral central sem devolver uma moeda ao mar.",
      detectSkill: "Arcanismo / Natureza", disarm: "Quebrar a concha gigante no centro do redemoinho",
      effect: "Um redemoinho mágico gira conchas quebradas como lâminas em espiral puxando vítimas para o fundo.",
      counter: "Atirar 1 moeda de prata ou ouro na concha central acalma o mar instantaneamente.",
      active: ["Iniciativa 20: vórtice gira (TR FOR; falha: puxado 3 m ao centro + Cortante + Hemorragia)."],
      dynamic: ["Na Rodada 2+, o raio do redemoinho cresce de 6 m para 9 m."],
      constant: ["Nadar contra a corrente exige teste de Atletismo bem-sucedido."],
      countermeasures: ["Destruir a concha rúnica central (CA 15, 28 PV) ou conjurar Dissipar Magia encerra o vórtice.", "Ofertar 1 moeda de prata/ouro desativa pacificamente a armadilha."]
    }),

    mkC({
      num: 361, name: "Jatos Geotermais em Grade Submarina", severity: "mortal", location: "subaquatica_costa", type: "ambiental",
      dmgType: "Fogo", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "visao_prej",
      trigger: "Cruzar o vale vulcânico submarino de 18 m sem observar o ritmo das bolhas.",
      detectSkill: "Natureza / Percepção", disarm: "Tampar as fendas menores com rochas ou nadar 6 m acima",
      effect: "Colunas de água fervente e enxofre entram em erupção alternada cozinhando quem atravessa baixo.",
      counter: "Nadar a mais de 6 m de altura acima do fundo reduz o dano à metade.",
      active: ["Iniciativa 20: 4 chaminés disparam colunas de 6 m de altura (TR CON; falha: Fogo ignorando proteção aquática + Visão Prejudicada)."],
      dynamic: ["Iniciativa 10: nuvem negra de minerais obscurece todo o vale (visão reduzida a 3 m)."],
      constant: ["Correntes térmicas sobem empurrando criaturas 3 m para cima no início do turno."],
      countermeasures: ["Empurrar pedregulhos sobre 2 chaminés (FOR) ou conjurar Cone de Frio cria passagem segura.", "Teste de Natureza (2 sucessos) prevê exatamente quais colunas não dispararão na rodada."]
    }),

    mkC({
      num: 362, name: "Cais dos Ganchos de Contrabandista", severity: "incomodo", location: "subaquatica_costa", type: "mecanica",
      dmgType: "Perfurante", dieSides: 8, mode: "Ataque", initiative: 10, conditionId: "hemorragia",
      trigger: "Subir no trapiche apodrecido à noite acionando as alavancas dos guindastes.",
      detectSkill: "Percepção / Investigação", disarm: "Travar os 2 guindastes de carga nas extremidades do cais",
      effect: "Correntes com ganchos de peixe balançam em arco sobre o trapiche tentando fisgar e jogar invasores no mar.",
      counter: "Rastejar por baixo das vigas do cais evita todos os ganchos suspensos.",
      active: ["Iniciativa 10: 2 ganchos atacam alvos no trapiche (acerto: Perfurante + Hemorragia + arrastado 3 m rumo à água)."],
      dynamic: ["Na Rodada 2, tábuas soltas abrem buracos aleatórios no piso do trapiche."],
      constant: ["Piso molhado de limo impõe Desvantagem em Acrobacia."],
      countermeasures: ["Cortar os cabos de retorno (CA 12, 10 PV) ou travar a catraca (Ladrão) para os guindastes.", "Queimar as amarras de corda derruba os braços de madeira no mar."]
    }),

    /* ========================================================================
       7. CAVERNA / MINA & CIDADE / ESGOTO (#363–#374)
       ======================================================================== */
    mkC({
      num: 363, name: "Trilhos da Mina em Fuga de Vagonetes", severity: "perigoso", location: "caverna_mina", type: "mecanica",
      dmgType: "Concussão", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "manco",
      trigger: "Entrar no túnel inclinado de 24 m rompendo o fio de alerta dos mineiros.",
      detectSkill: "Percepção / Investigação", disarm: "Acionar a chave de desvio dos trilhos na bifurcação",
      effect: "A cada rodada um novo vagonete carregado de pedras desce em alta velocidade por uma das duas vias.",
      counter: "Usar as alcovas de descanso a cada 6 m garante proteção total naquela rodada.",
      active: ["Iniciativa 20: 1 vagonete varre toda a extensão de uma via (TR DES; falha: Concussão + Caído + Manco + empurrado 6 m)."],
      dynamic: ["Na Rodada 3, o terceiro vagonete traz barris de pólvora com estopim aceso (explode em esfera de 4,5 m ao bater!)."],
      constant: ["Trocar de trilho custa 1,5 m extra de deslocamento."],
      countermeasures: ["Puxar a alavanca de desvio (Ação + Atletismo/Ladrão) manda os vagonetes para o poço morto.", "Inserir um pé de cabra nos trilhos descarrila o próximo vagonete criando cobertura."]
    }),

    mkC({
      num: 364, name: "Poço de Ventilação de Gás Carbônico", severity: "perigoso", location: "caverna_mina", type: "ambiental",
      dmgType: "Veneno", dieSides: 8, mode: "TR CON", initiative: 10, conditionId: "ferimento_int",
      trigger: "Descer ao nível inferior da mina após o fechamento acidental das comportas de ar.",
      detectSkill: "Natureza / Sobrevivência (chamas diminuem!)", disarm: "Reabrir o duto superior ou criar corrente de vento mágico",
      effect: "Gás invisível e sem cheiro substitui o oxigênio do fundo para cima asfixiando os exploradores.",
      counter: "Observar que tochas e lanternas enfraquecem alerta 1 rodada antes do sufocamento.",
      active: ["Iniciativa 10: todos na metade inferior fazem TR CON (falha: Veneno + Ferimento Interno + 1 nível de Exaustão se falhar 2×)."],
      dynamic: ["Tochas comuns apagam automaticamente na Rodada 2 deixando a caverna no escuro."],
      constant: ["Falar alto ou usar Disparada impõe Desvantagem no próximo TR por consumir mais oxigênio."],
      countermeasures: ["Lufada de Vento ou abrir a comporta de ar (2 sucessos de Funileiro/FOR) renova a galeria.", "Subir 4,5 m pela escada sai da camada densa de gás."]
    }),

    mkC({
      num: 365, name: "Câmara dos Cristais de Eco Estilhaçante", severity: "mortal", location: "caverna_mina", type: "magica",
      dmgType: "Trovejante", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "mudo",
      trigger: "Um grito, golpe de metal pesado ou magia sonora inicia ressonância em cadeia nos pilares de quartzo.",
      detectSkill: "Arcanismo / Percepção", disarm: "Conjurar Silêncio ou abafar 3 pilares com mantos/lama",
      effect: "Cada rodada os cristais vibram mais alto estilhaçando pontas afiadas e silenciando vozes.",
      counter: "Magia Silêncio interrompe completamente o ciclo enquanto durar.",
      active: ["Iniciativa 20: onda harmônica (TR CON; falha: Trovejante + Cortante + Mudo por 1 turno + quebra Concentração)."],
      dynamic: ["A cada rodada a CD aumenta +1 (máx. +3) e estalactites caem em 2 pontos aleatórios."],
      constant: ["Qualquer dano Trovejante causado dentro da câmara dobra a intensidade da próxima rodada!"],
      countermeasures: ["Envolver 3 pilares-chave com panos pesados ou lama (Ação cada) quebra a frequência.", "Sair da caverna fecha o ciclo após 1 rodada."]
    }),

    mkC({
      num: 366, name: "Elevador de Corda Sabotado no Abismo", severity: "perigoso", location: "caverna_mina", type: "mecanica",
      dmgType: "Concussão", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "atordoado_leve",
      trigger: "Acionar a descida do grande elevador de madeira cujo freio foi serrado.",
      detectSkill: "Investigação / Carpinteiro", disarm: "Frear o tambor lateral com barra de ferro ou cortar a carga extra",
      effect: "A plataforma despenca em trancos violentos enquanto engrenagens soltas chovem de cima.",
      counter: "Segurar as correntes de guia laterais reduz o risco de ser jogado fora da plataforma.",
      active: ["Iniciativa 20: tranco brusco + peças caindo (TR DES; falha: Concussão + Abalado; falha por 5+: cai Caído na borda)."],
      dynamic: ["Na Rodada 4, o elevador bate no fundo (6d6 Concussão extra) se o freio não for restaurado!"],
      constant: ["A plataforma balança impondo Desvantagem em ataques à distância."],
      countermeasures: ["3 sucessos em Ferramentas de Funileiro, Carpinteiro ou Atletismo no freio param a queda suavemente.", "Queda Suave sobre o grupo anula o impacto final no fundo."]
    }),

    mkC({
      num: 367, name: "Veio de Ácido & Escavação Instável", severity: "perigoso", location: "caverna_mina", type: "alquimica",
      dmgType: "Ácido", dieSides: 10, mode: "TR DES", initiative: 10, conditionId: "visao_prej",
      trigger: "Atingir a parede verdejante perfurando uma bolsa subterrânea de ácido natural.",
      detectSkill: "Natureza / Pedreiro", disarm: "Vedar a fissura com argila/pedra mágica ou recuar para o nível alto",
      effect: "Jatos de ácido jorram sob pressão preenchendo as valas do piso e derretendo as escoras de madeira.",
      counter: "Cal/cinzas ou Moldar Rochas sela a fissura principal em 1 turno.",
      active: ["Iniciativa 10: jato pressurizado varre cone de 6 m (TR DES; falha: Ácido + Visão Prejudicada + 1 Teste de Dureza)."],
      dynamic: ["Na Rodada 3, as escoras cedem causando um desabamento parcial (2d8 Concussão) se o jato não for vedado."],
      constant: ["Fumaça ácida irrita os olhos além de 6 m."],
      countermeasures: ["Tampar a fenda com pedra/escudo grande (2 sucessos de FOR ou Pedreiro) bloqueia o fluxo.", "Moldar Rochas fecha a parede instantaneamente."]
    }),

    mkC({
      num: 368, name: "Salão dos Cogumelos-Bomba", severity: "incomodo", location: "caverna_mina", type: "ambiental",
      dmgType: "Veneno", dieSides: 8, mode: "TR CON", initiative: 10, conditionId: "visao_prej",
      trigger: "Pisar em um cogumelo-pólvora provocando reação em cadeia luminosa pelos fungos vizinhos.",
      detectSkill: "Natureza / Percepção", disarm: "Congelar a linha de propagação ou pisar apenas em rocha nua",
      effect: "Os cogumelos inflam e estouram em onda por toda a caverna lançando esporos brilhantes e tóxicos.",
      counter: "Avançar saltando sobre pedras secas evita acionar novos focos.",
      active: ["Iniciativa 10: 3 cogumelos próximos detonam (esferas de 3 m; TR CON; falha: Veneno + Visão Prejudicada + brilha como Fogo das Fadas por 1 min)."],
      dynamic: ["Cada explosão acorda mais 2 cogumelos na rodada seguinte até a Rodada 4."],
      constant: ["Vítimas brilhando não podem se beneficiar de Furtividade ou Invisibilidade."],
      countermeasures: ["Dano de Frio em área murcha os cogumelos sem detoná-los.", "Fogo controlado a distância limpa o salão antes de o grupo entrar."]
    }),

    mkC({
      num: 369, name: "Beco da Emboscada de Telhados", severity: "perigoso", location: "cidade_esgoto", type: "mecanica",
      dmgType: "Concussão", dieSides: 8, mode: "TR DES", initiative: 20, conditionId: "manco",
      trigger: "Entrar no beco sem saída onde a saída traseira cai em grade e caixotes são soltos dos beirais.",
      detectSkill: "Percepção / Investigação", disarm: "Subir pelas escadas de serviço ou cortar as cordas nos postes",
      effect: "Redes, tonéis com pedras e óleo escorregadio chovem dos telhados bloqueando a retirada.",
      counter: "Entrar pelas janelas térreas das casas laterais escapa do corredor de fogo.",
      active: ["Iniciativa 20: barris e redes caem em 2 zonas de 3×3 m (TR DES; falha: Concussão + Manco + Impedido pela rede)."],
      dynamic: ["Iniciativa 10: calhas despejam óleo no chão (aplica Inflamável na Rodada 2)."],
      constant: ["Todo o beco fica abarrotado de destroços (terreno difícil)."],
      countermeasures: ["Arrombar 1 porta lateral (Ladrão/FOR) abre rota segura por dentro das casas.", "Cortar os 2 cabos de contrapeso nos postes encerra as quedas."]
    }),

    mkC({
      num: 370, name: "Galeria das Comportas de Esgoto", severity: "perigoso", location: "cidade_esgoto", type: "mecanica",
      dmgType: "Veneno", dieSides: 10, mode: "TR FOR", initiative: 20, conditionId: "ensopado",
      trigger: "Invadir o túnel da guilda de ladrões acionando a descarga simultânea de três canais.",
      detectSkill: "Percepção / Investigação", disarm: "Girar os 2 volantes de drenagem nas passarelas altas",
      effect: "Jorros de esgoto fétido varrem a galeria tentando derrubar invasores num poço de gradeamento.",
      counter: "Manter-se nas passarelas estreitas de tijolo (1 m de altura) reduz a força da água.",
      active: ["Iniciativa 20: enxurrada fétida percorre o canal (TR FOR; falha: Concussão + Veneno + Ensopado + empurrado 6 m rumo à grade)."],
      dynamic: ["Quem encostar na grade final sofre ataque de detritos cortantes (+1d6 Cortante) e risco de doença."],
      constant: ["O piso limoso exige Acrobacia para correr sem escorregar."],
      countermeasures: ["Girar 2 volantes enferrujados (FOR ou Ladrão) redireciona o fluxo para o rio.", "Subir nas escadas de ferro das paredes sai completamente da água."]
    }),

    mkC({
      num: 371, name: "Cofre do Banco de Gás & Grades Duplas", severity: "mortal", location: "cidade_esgoto", type: "alquimica",
      dmgType: "Veneno", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "atordoado_leve",
      trigger: "Tentar abrir o cofre principal sem girar o mostrador secreto na ordem bancária.",
      detectSkill: "Investigação / Ferramentas de Ladrão", disarm: "Destrancar a caixa de controle interna (3 sucessos)",
      effect: "Grades blindadas descem selando o hall enquanto gás sonífero e alarmes sonoros disparam.",
      counter: "Usar magia Silêncio bloqueia o sino de alarme dando tempo extra antes da guarda chegar.",
      active: ["Iniciativa 20: névoa azulada preenche o cofre (TR CON; falha: Veneno + Abalado; falha por 5+: cai Inconsciente por 1 min)."],
      dynamic: ["Rodada 4: a guarda urbana chega à antecâmara externa se o alarme não foi silenciado!"],
      constant: ["As grades bloqueiam saída física (mas permitem visão e magias de linha de visão)."],
      countermeasures: ["3 sucessos de Ferramentas de Ladrão no painel lateral erguem as grades e desligam o gás.", "Passo Nebuloso ou Porta Dimensional permite escapar da câmara selada."]
    }),

    mkC({
      num: 372, name: "Armazém de Pólvora & Lanternas Pendentes", severity: "mortal", location: "cidade_esgoto", type: "alquimica",
      dmgType: "Fogo", dieSides: 12, mode: "TR DES", initiative: 10, conditionId: "queimando",
      trigger: "Romper a corda de sustentação ao abrir a porta dos fundos derrubando lanternas acesas sobre trilhas de pólvora.",
      detectSkill: "Percepção / Investigação", disarm: "Pisar/varrer as trilhas de pólvora ou apagar as chamas rapidamente",
      effect: "Três rastilhos acendem simultaneamente correndo 4,5 m por rodada em direção a grandes barris.",
      counter: "Jogar água, areia ou um manto sobre um rastilho apaga aquela linha em 1 Ação.",
      active: ["Iniciativa 10: cada rastilho ainda aceso avança 4,5 m; ao atingir um barril, explode em esfera de 6 m (Fogo + Queimando + Inflamável)."],
      dynamic: ["Cada explosão derruba mais vigas em chamas bloqueando uma saída."],
      constant: ["Fumaça negra torna o armazém levemente obscurecido a partir da Rodada 2."],
      countermeasures: ["Apagar os 3 rastilhos (1 Ação cada) antes da Rodada 3 salva todo o armazém e o saque!", "Criar Água em área extingue todos os rastilhos ao mesmo tempo."]
    }),

    mkC({
      num: 373, name: "Torre do Sino Sabotada", severity: "perigoso", location: "cidade_esgoto", type: "mecanica",
      dmgType: "Trovejante", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "mudo",
      trigger: "Subir no campanário antigo acionando o mecanismo de badaladas contínuas e vigas soltas.",
      detectSkill: "Percepção / Carpinteiro", disarm: "Travar o badalo gigante com cordas ou cortar a engrenagem",
      effect: "O sino de 2 toneladas balança descontrolado ensurdecendo todos e derrubando pedaços do piso de madeira.",
      counter: "Abrigar-se na escada de pedra da parede lateral evita tanto o sino quanto o piso frágil.",
      active: ["Iniciativa 20: badalada ensurdecedora (TR CON; falha: Trovejante + Mudo + Surdo por 1 turno) e o sino varre a passarela central (Concussão)."],
      dynamic: ["Na Rodada 3, a viga central cede ameaçando derrubar o sino inteiro pelo fosso da torre!"],
      constant: ["Impossível ouvir ordens; testes de Concentração têm Desvantagem."],
      countermeasures: ["Amarrar o badalo (2 sucessos de Atletismo/Acrobacia) silencia o sino.", "Magia Silêncio neutraliza o dano Trovejante permitindo trabalhar com calma."]
    }),

    mkC({
      num: 374, name: "Duto de Vapor da Fundição Subterrânea", severity: "perigoso", location: "cidade_esgoto", type: "mecanica",
      dmgType: "Fogo", dieSides: 10, mode: "TR CON", initiative: 20, conditionId: "visao_prej",
      trigger: "Cruzar o túnel de serviço sob a forja real quando as caldeiras entram em ciclo de purga.",
      detectSkill: "Percepção / Funileiro", disarm: "Fechar os 3 registros vermelhos ao longo do túnel",
      effect: "Válvulas alternadas sopram jatos escaldantes de vapor branco reduzindo a visão a quase zero.",
      counter: "Usar roupas molhadas (Ensopado) concede Resistência ao dano de Fogo do vapor!",
      active: ["Iniciativa 20: válvulas liberam jatos em 3 seções do túnel (TR CON; falha: Fogo + Visão Prejudicada)."],
      dynamic: ["A partir da Rodada 2, todo o túnel fica densamente obscurecido pelo vapor (visão 1,5 m)."],
      constant: ["O silvo ensurdecedor impede testes de Percepção auditiva."],
      countermeasures: ["Fechar os 3 registros (Ação + FOR ou Funileiro cada) encerra a purga.", "Lufada de Vento limpa a visão por 1 rodada inteira."]
    }),

    /* ========================================================================
       8. FORTALEZAS, PORTÕES & ESTRADAS (#375–#386)
       ======================================================================== */
    mkC({
      num: 375, name: "Corredor de Matadouro da Fortaleza", severity: "mortal", location: "corredor", type: "mecanica",
      dmgType: "Perfurante", dieSides: 10, mode: "Ataque", initiative: 20, conditionId: "hemorragia",
      trigger: "Entrar no pátio interno de 12×6 m entre os dois portões levadiços.",
      detectSkill: "Percepção / Investigação", disarm: "Erguer o portão interno ou obstruir os mata-cães do teto",
      effect: "Seteiras e mata-cães automáticos disparam bestas de mola e óleo quente em turnos alternados.",
      counter: "Formação de tartaruga com escudos erguidos concede +3 CA e Vantagem contra óleo.",
      active: ["Iniciativa 20: salva de virotes das seteiras laterais (Ataque; acerto: Perfurante + Hemorragia).", "Iniciativa 10: óleo quente cai pelos mata-cães do centro (TR DES; falha: Fogo + Inflamável)."],
      dynamic: ["Na Rodada 2, uma segunda grade desce atrás do grupo se o cabrestante não foi calçado."],
      constant: ["Zero cobertura natural no centro do pátio."],
      countermeasures: ["Destrancar ou erguer o portão interno (3 sucessos de Ladrão/FOR) tira o grupo da zona de abate.", "Névoa Obscurecente ou Escuridão impõe Desvantagem a todas as seteiras."]
    }),

    mkC({
      num: 376, name: "Ponte Levadiça com Contrapeso Armado", severity: "perigoso", location: "ponte_fosso", type: "mecanica",
      dmgType: "Concussão", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "manco",
      trigger: "Avançar sobre a ponte levadiça cuja trava de segurança foi substituída por pino de pressão.",
      detectSkill: "Percepção / Pedreiro", disarm: "Cortar a corrente lateral ou travar a roda no portão",
      effect: "A ponte ergue-se bruscamente em ângulos crescentes jogando invasores no fosso cheio de estacas.",
      counter: "Cravar adagas/pítons nas tábuas concede Vantagem para não escorregar.",
      active: ["Iniciativa 20: a ponte sobe +30° (TR DES; falha: desliza 6 m de volta ao fosso sofrendo Concussão + Manco)."],
      dynamic: ["Na Rodada 2 a ponte chega a 60° (exige Atletismo para subir); na Rodada 3 fecha completamente!"],
      constant: ["Atacar enquanto escala a ponte inclinada impõe Desvantagem."],
      countermeasures: ["Quebrar 1 das duas correntes (CA 16, 25 PV) derruba a ponte de volta em posição horizontal.", "Passo Nebuloso ou Voo cruza diretamente para a guarita e destrava o mecanismo."]
    }),

    mkC({
      num: 377, name: "Salão do Trono com Pilares Giratórios", severity: "perigoso", location: "sala", type: "mecanica",
      dmgType: "Cortante", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "membro_inut",
      trigger: "Aproximar-se do estrado real sem o estandarte do lorde.",
      detectSkill: "Investigação / Percepção", disarm: "Inserir barras de ferro na base de 2 pilares ou apertar o botão do trono",
      effect: "Quatro pilares octogonais giram rápido estendendo alabardas retráteis que varrem todo o salão.",
      counter: "Deitar-se Caído ou subir no estrado elevado do trono escapa da altura das lâminas.",
      active: ["Iniciativa 20: os 4 pilares giram varrendo raio de 3 m ao redor de cada um (TR DES; falha: Cortante + Membro Inutilizado)."],
      dynamic: ["Iniciativa 10: dardos silenciosos disparam do espaldar do trono contra quem estiver no estrado."],
      constant: ["O som metálico abafa passos tornando difícil ouvir reforços chegando."],
      countermeasures: ["Pressionar o selo oculto no braço esquerdo do trono desativa instantaneamente todos os pilares.", "Travar 2 pilares com barras de ferro sobrecarrega e quebra a engrenagem central."]
    }),

    mkC({
      num: 378, name: "Armadilha de Caravana em Desfiladeiro", severity: "perigoso", location: "externo", type: "mecanica",
      dmgType: "Fogo", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "inflamavel",
      trigger: "A caravana cruzar a ponte de madeira sob a qual barris incendiários e troncos foram armados.",
      detectSkill: "Sobrevivência / Percepção", disarm: "Cortar os cabos de liberação nas duas encostas",
      effect: "Troncos bloqueiam frente e verso enquanto barris de óleo em chamas rolam pelas encostas.",
      counter: "Empurrar a carroça para formar barreira lateral protege cavalos e passageiros.",
      active: ["Iniciativa 20: 2 barris rolam pela encosta explodindo na estrada (TR DES; falha: Fogo + Inflamável + Queimando)."],
      dynamic: ["Na Rodada 2, fumaça densa cobre o desfiladeiro e animais de tração entram em pânico (Adestrar Animais)."],
      constant: ["Frente e retaguarda bloqueadas por troncos (terreno difícil de 3 m de altura)."],
      countermeasures: ["Destruir 1 tronco bloqueador (CA 13, 30 PV) ou usar Machado/Fogo abre rota de saída.", "Apagar os barris com Criar Água antes que alcancem a estrada neutraliza o incêndio."]
    }),

    mkC({
      num: 379, name: "Portão Blindado de Descarga de Arco", severity: "perigoso", location: "porta", type: "magica",
      dmgType: "Elétrico", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "atordoado_leve",
      trigger: "Bater ou usar força bruta contra o grande portão de bronze da cidadela arcana.",
      detectSkill: "Arcanismo / Investigação", disarm: "Desativar os 2 isoladores laterais ou recitar a senha da guarda",
      effect: "O portão carrega eletricidade crescente disparando arcos em cadeia contra atacantes e armas metálicas.",
      counter: "Usar aríete de madeira pura ou ataques à distância não metálicos evita a sobrecarga.",
      active: ["Iniciativa 20: arco voltaico salta até 4,5 m do portão (TR DES; falha: Elétrico + Abalado; Desv. em armadura metálica)."],
      dynamic: ["Cada golpe metálico contra o portão adiciona +1d8 Elétrico ao próximo disparo!"],
      constant: ["Qualquer criatura que toque o portão sofre 1d6 Elétrico automático."],
      countermeasures: ["Quebrar os 2 cristais isoladores acima das guaritas (CA 15, 18 PV cada) desliga a carga.", "Dissipar Magia (3º círculo+) descarrega o portão por 3 rodadas."]
    }),

    mkC({
      num: 380, name: "Masmorra da Areia Quente", severity: "perigoso", location: "sala", type: "mecanica",
      dmgType: "Fogo", dieSides: 8, mode: "TR CON", initiative: 10, conditionId: "visao_prej",
      trigger: "Retirar a chave da cela central abrindo comportas no teto cheias de areia escaldante do deserto.",
      detectSkill: "Investigação / Natureza", disarm: "Reencaixar a chave ou abrir o ralo oculto sob o tapete",
      effect: "Areia aquecida em fornalhas cai continuamente enterrando os ocupantes e queimando pele exposta.",
      counter: "Subir nas estátuas ou nos ombros de aliados mantém a cabeça acima do nível por mais rodadas.",
      active: ["Iniciativa 10: a areia sobe +60 cm na sala (TR CON; falha: Fogo + Visão Prejudicada pela poeira quente)."],
      dynamic: ["Rodada 2: areia nos joelhos (terreno difícil). Rodada 4: areia no peito (Impedido). Rodada 6: soterramento!"],
      constant: ["Armaduras metálicas aquecem impondo −1 em testes de CON."],
      countermeasures: ["Abrir a grade de escoamento no piso (2 sucessos de Investigação/FOR) drena a areia.", "Criar Água em abundância esfria e compacta a areia criando degraus firmes."]
    }),

    mkC({
      num: 381, name: "Corredor de Balistas de Parede Falsa", severity: "mortal", location: "corredor", type: "mecanica",
      dmgType: "Perfurante", dieSides: 12, mode: "Ataque", initiative: 20, conditionId: "ferimento_int",
      trigger: "Passar pelos painéis de madeira fina que ocultam duas balistas pesadas de carregamento automático.",
      detectSkill: "Percepção / Investigação", disarm: "Cortar as cordas de recarga ou usar cobertura de pedra",
      effect: "Lanças colossais atravessam todo o corredor de 24 m perfurando vários alvos em linha reta.",
      counter: "Afastar-se da linha central colando-se nos nichos das portas reduz drasticamente o risco.",
      active: ["Iniciativa 20: 1 balista dispara em linha de 24 m (Ataque contra todos na linha; acerto: Perfurante pesado + Ferimento Interno + empurrado 3 m)."],
      dynamic: ["Enquanto uma dispara, a outra recarrega com estalo audível (sinalizando qual faixa vai disparar a seguir!)."],
      constant: ["Lanças cravadas nas paredes criam obstáculos parciais."],
      countermeasures: ["Alcançar as câmaras laterais e travar as catracas (Ladrão/Funileiro) ou destruir os arcos (CA 15, 30 PV).", "Muralha de Pedra ou Névoa densa bloqueia a linha de tiro."]
    }),

    mkC({
      num: 382, name: "Campo de Minas Alquímicas de Estrada", severity: "perigoso", location: "externo", type: "alquimica",
      dmgType: "Fogo", dieSides: 10, mode: "TR DES", initiative: 10, conditionId: "manco",
      trigger: "Entrar na faixa de 18×9 m de terra remexida na aproximação de um forte sitiado.",
      detectSkill: "Percepção / Sobrevivência", disarm: "Escavar e remover os pinos (Ladrão) ou detonar com pedras à distância",
      effect: "Cargas enterradas com estilhaços detonam ao menor passo errado e podem disparar minas vizinhas.",
      counter: "Seguir exatamente nas pegadas de um batedor bem-sucedido evita novos testes.",
      active: ["Iniciativa 10: qualquer criatura que se moveu mais de 3 m sem sucesso em Percepção dispara 1 mina (esfera de 3 m; TR DES; falha: Fogo + Perfurante + Manco)."],
      dynamic: ["Se uma criatura falhar por 5+, a explosão detona 1 mina adjacente em cadeia!"],
      constant: ["Cada cratera formada vira terreno difícil e levanta nuvem de fumaça."],
      countermeasures: ["Atirar pedras ou usar servo invisível/familiar voador para limpar um corredor seguro.", "3 sucessos de Sobrevivência ou Ladrão marcam uma trilha livre de minas."]
    }),

    mkC({
      num: 383, name: "Torre de Guarda com Óleo & Flechas", severity: "perigoso", location: "porta", type: "mecanica",
      dmgType: "Fogo", dieSides: 8, mode: "TR DES", initiative: 20, conditionId: "queimando",
      trigger: "Aproximar-se a menos de 6 m da guarita automatizada sem exibir a bandeira de passagem.",
      detectSkill: "Percepção / Investigação", disarm: "Escalar pelo lado cego da torre ou derrubar a caixa de engrenagens",
      effect: "Bicas lançam óleo no acesso enquanto bestas com flechas incendiárias disparam da torre.",
      counter: "Aproximar-se pelo ângulo morto traseiro (Furtividade) chega à porta sem sofrer disparos.",
      active: ["Iniciativa 20: bicas espalham óleo a 6 m (Inflamável) e 2 virotes flamejantes atacam quem estiver na área (Fogo + Queimando)."],
      dynamic: ["Na Rodada 2+, toda a área diante da porta vira piso em chamas (1d6 Fogo por turno)."],
      constant: ["A luz das chamas elimina qualquer escuridão a 12 m."],
      countermeasures: ["Entrar pela porta térrea e puxar a trava mestra (2 sucessos de Ladrão) desarma a torre.", "Criar Água ou Nevasca apaga as flechas e o chão em chamas."]
    }),

    mkC({
      num: 384, name: "Escadaria da Fortaleza em Espiral Inundada", severity: "perigoso", location: "ponte_fosso", type: "mecanica",
      dmgType: "Frio", dieSides: 8, mode: "TR FOR", initiative: 10, conditionId: "ensopado",
      trigger: "Subir a escada em caracol acionando a abertura da caixa d'água no topo da torre.",
      detectSkill: "Percepção / Pedreiro", disarm: "Calçar a porta da caixa d'água ou usar cordas de escalada",
      effect: "Cachoeira gelada despenca pelos degraus estreitos lavando invasores de volta ao andar térreo.",
      counter: "Usar o pilar central como apoio firme (Atletismo) permite resistir à descida.",
      active: ["Iniciativa 10: correnteza desce pela espiral (TR FOR; falha: Concussão + Frio + Ensopado + arrastado 6 m escada abaixo)."],
      dynamic: ["Na Rodada 2, gelo alquímico misturado à água deixa os degraus congelados (terreno difícil)."],
      constant: ["Impossível usar Disparada subindo a escada."],
      countermeasures: ["Abrir as seteiras laterais (Ação) escoa metade da água reduzindo a CD em −3.", "Subir por fora da torre ou usar Voo evita completamente o poço da escada."]
    }),

    mkC({
      num: 385, name: "Pátio das Estacas Retráteis", severity: "perigoso", location: "sala", type: "mecanica",
      dmgType: "Perfurante", dieSides: 10, mode: "TR DES", initiative: 20, conditionId: "manco",
      trigger: "Entrar no pátio de treinamento onde as placas do solo sobem e descem em ondas.",
      detectSkill: "Percepção / Investigação", disarm: "Desativar o tambor de pedais sob o palanque do capitão",
      effect: "Fileiras de lanças sobem do chão em padrão de ondas varrendo o pátio de ponta a ponta.",
      counter: "Observar os furos no chão revela exatamente qual fileira subirá no turno seguinte (Investigação).",
      active: ["Iniciativa 20: duas fileiras de 3 m sobem com estalo (TR DES; falha: Perfurante + Manco + Hemorragia)."],
      dynamic: ["Na Rodada 3+, o ritmo alterna em xadrez reduzindo os espaços seguros."],
      constant: ["Pisar em uma lança ainda erguida causa 1d6 Perfurante automático."],
      countermeasures: ["Alcançar o palanque e puxar o freio (2 sucessos de Ladrão/FOR) recolhe todas as estacas.", "Levitar ou atravessar pelas muretas laterais evita o piso."]
    }),

    mkC({
      num: 386, name: "Cofre da Coroa de Lâminas & Fumaça", severity: "mortal", location: "bau", type: "mecanica",
      dmgType: "Cortante", dieSides: 12, mode: "TR DES", initiative: 20, conditionId: "visao_prej",
      trigger: "Abrir o cofre real sem girar as duas estátuas de grifos para o norte.",
      detectSkill: "Investigação / Percepção", disarm: "Girar os 2 grifos para o norte ou destrancar o painel oculto",
      effect: "Fumaça densa cega o salão enquanto anéis giratórios com navalhas sobem ao redor do cofre.",
      counter: "Visão às Cegas ou sentido sísmico ignora completamente a fumaça.",
      active: ["Iniciativa 20: anéis de lâminas varrem raio de 4,5 m do cofre (TR DES; falha: Cortante pesado + Hemorragia + Visão Prejudicada)."],
      dynamic: ["Iniciativa 10: a fumaça espessa se expande para 9 m (visão reduzida a 1,5 m)."],
      constant: ["Quem estiver a até 4,5 m do cofre não pode usar a ação Desengajar sem teste de Acrobacia."],
      countermeasures: ["Girar ambas as estátuas de grifos para o norte (1 Ação + FOR cada) desliga tudo instantaneamente.", "3 sucessos de Ferramentas de Ladrão na base do cofre recolhem os anéis."]
    }),

    /* ========================================================================
       9. COVIS PLANARES, DRAGÕES & ALTO PATAMAR (#387–#400)
       ======================================================================== */
    mkC({
      num: 387, name: "Covil do Dragão: Fendas de Magma Pulsante", severity: "mortal", location: "planar_covil", type: "ambiental",
      dmgType: "Fogo", dieSides: 12, mode: "TR DES", initiative: 20, conditionId: "queimando",
      trigger: "O rugido de combate ou invasão da câmara vulcânica desperta a pressão sob a crosta.",
      detectSkill: "Natureza / Percepção", disarm: "Resfriar as fendas com Frio intenso ou subir nas plataformas altas",
      effect: "Gêiseres de lava jorram pelas rachaduras do piso derretendo rocha e incendiando o ar.",
      counter: "Resistência a Fogo ou Voo acima de 6 m reduz drasticamente a ameaça.",
      active: ["Iniciativa 20: 3 rachaduras de 6 m irrompem em lava (TR DES; falha: Fogo massivo + Queimando + Inflamável)."],
      dynamic: ["A cada rodada a lava espalha-se +1,5 m criando rios incandescentes intransponíveis a pé."],
      constant: ["Calor extremo impõe Desvantagem em TR contra Fogo se estiver usando armadura metálica pesada."],
      countermeasures: ["Cone de Frio ou Muralha de Gelo solidifica 1 fenda por 3 rodadas.", "Destruir a válvula de pedra natural (FOR/Magia) desvia o magma para o fosso inferior."]
    }),

    mkC({
      num: 388, name: "Altar do Olho Aberrante", severity: "mortal", location: "planar_covil", type: "magica",
      dmgType: "Psíquico", dieSides: 12, mode: "TR INT", initiative: 20, conditionId: "atordoado_leve",
      trigger: "Entrar no salão de carne e cristal onde um olho gigante suspenso gira buscando mentes.",
      detectSkill: "Arcanismo / Percepção", disarm: "Cegar o olho com Escuridão ou quebrar os 3 nervos prismáticos",
      effect: "Um cone de energia antinatural varre a sala distorcendo pensamentos e anulando magias fracas.",
      counter: "Ficar atrás de pilares ou usar cobertura total impede que o olho foque no personagem.",
      active: ["Iniciativa 20: cone de 12 m gira 90° (TR INT; falha: Psíquico severo + Abalado + quebra Concentração)."],
      dynamic: ["Iniciativa 10: o olho pisca emitindo pulso que suprime itens mágicos comuns por 1 rodada."],
      constant: ["Telepatia hostil impede comunicação silenciosa ou planos telepáticos."],
      countermeasures: ["Destruir os 3 nervos prismáticos (CA 16, 25 PV cada) ou conjurar Escuridão sobre o olho encerra os disparos.", "3 sucessos em Arcanismo invertem o foco atordoando inimigos do covil."]
    }),

    mkC({
      num: 389, name: "Tempestade Ácida do Pântano Negro", severity: "mortal", location: "planar_covil", type: "ambiental",
      dmgType: "Ácido", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "ensopado",
      trigger: "Romper o selo do covil de dragão negro liberando nuvens corrosivas presas na abóbada.",
      detectSkill: "Natureza / Percepção", disarm: "Abrir as fendas de vento no teto ou proteger-se sob domo mágico",
      effect: "Chuva negra ácida cai por toda a câmara corroendo armaduras, pele e escudos sem parar.",
      counter: "Cobertura de pedra sob os arcos laterais bloqueia a chuva direta.",
      active: ["Iniciativa 20: chuva corrosiva em toda a sala (TR CON; falha: Ácido + Ensopado + 1 Teste de Dureza em armadura/escudo)."],
      dynamic: ["Na Rodada 3+, poças ácidas fundas exigem TR DES ao correr (ou sofre +2d6 Ácido)."],
      constant: ["Água comum da sala vira ácido fraco; armas não mágicas enferrujam rápido."],
      countermeasures: ["Controlar Clima, Lufada de Vento (3º círculo+) ou abrir as 2 comportas altas dissipa a nuvem.", "Escudo/Domo de Energia cria zona seca segura."]
    }),

    mkC({
      num: 390, name: "Prisão de Correntes do Inferno", severity: "mortal", location: "planar_covil", type: "magica",
      dmgType: "Cortante", dieSides: 12, mode: "TR DES", initiative: 20, conditionId: "membro_inut",
      trigger: "Cruzar o círculo de ferro infernal na ponte sobre o lago de enxofre.",
      detectSkill: "Religião / Arcanismo", disarm: "Quebrar os 4 grilhões-âncora cravados nos cantos",
      effect: "Correntes em brasa ganham vida chicoteando, cortando e acorrentando invasores ao piso.",
      counter: "Armas prateadas ou dano Radiante causam dano dobrado às correntes.",
      active: ["Iniciativa 20: correntes chicoteiam todos no círculo (TR DES; falha: Cortante + Fogo + Impedido + Membro Inutilizado)."],
      dynamic: ["Iniciativa 10: criaturas já Impedidas são puxadas 3 m para mais perto da borda do lago de enxofre."],
      constant: ["As correntes em brasa iluminam tudo em luz rubra e causam 1d6 Fogo ao tocá-las."],
      countermeasures: ["Destruir os 4 grilhões-âncora (CA 17, 22 PV cada) desfaz a magia infernal.", "Dissipar Magia (4º círculo+) ou Movimentação Livre liberta instantaneamente os presos."]
    }),

    mkC({
      num: 391, name: "Maelstrom Glacial do Pico Branco", severity: "mortal", location: "planar_covil", type: "ambiental",
      dmgType: "Frio", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "manco",
      trigger: "Invadir a câmara aberta do cume durante a nevasca encantada.",
      detectSkill: "Sobrevivência / Natureza", disarm: "Acender os 3 braseiros rúnicos antigos no anel interno",
      effect: "Furacão de gelo e estalactites congelam o sangue e reduzem a visibilidade a quase zero.",
      counter: "Ficar a até 3 m de um braseiro aceso concede Vantagem no TR e remove a penalidade de Manco.",
      active: ["Iniciativa 20: ventania ártica em toda a arena (TR CON; falha: Frio severo + Manco + Visão Prejudicada)."],
      dynamic: ["Na Rodada 3+, quem falhar no TR sofre também 1 nível de Exaustão pelo congelamento extremo."],
      constant: ["Visão máxima de 6 m; ataques à distância têm Desvantagem contra alvos além de 4,5 m."],
      countermeasures: ["Acender os 3 braseiros com Fogo cria um domo térmico que neutraliza a nevasca.", "Muralha de Fogo ou Controlar Clima acalma o furacão."]
    }),

    mkC({
      num: 392, name: "Círculo do Lich: Dreno de Almas", severity: "mortal", location: "planar_covil", type: "magica",
      dmgType: "Necrótico", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "vulneravel",
      trigger: "Entrar na sala da filactéria sem portar um amuleto de proteção contra morte.",
      detectSkill: "Arcanismo / Religião", disarm: "Quebrar os 4 crânios-condutores nos pilares da câmara",
      effect: "Filamentos violetas sugam a essência vital dos invasores fortalecendo o guardião morto-vivo.",
      counter: "Proteção contra a Morte concede imunidade total ao dreno desta armadilha.",
      active: ["Iniciativa 20: raios necróticos atingem todos os seres vivos (TR CON; falha: Necrótico severo + Vulnerável + redução temporária de PV máx. até Descanso Curto)."],
      dynamic: ["Cada 20 pontos de dano drenados regeneram 10 PV de um morto-vivo aliado na sala!"],
      constant: ["Magias de cura de 1º e 2º círculos exigem teste de atributo de conjuração para funcionar."],
      countermeasures: ["Destruir os 4 crânios-condutores (CA 16, 25 PV cada, vulneráveis a Radiante) colapsa o círculo.", "3 sucessos em Religião/Arcanismo ou Dissipar Magia (5º círculo+) encerram o dreno."]
    }),

    mkC({
      num: 393, name: "Labirinto de Portais Caóticos", severity: "perigoso", location: "planar_covil", type: "magica",
      dmgType: "Energia", dieSides: 10, mode: "TR CAR", initiative: 10, conditionId: "atordoado_leve",
      trigger: "Ativar o salão de seis espelhos planares sem travar o anel de bronze no piso.",
      detectSkill: "Arcanismo", disarm: "Alinhar as 3 runas cardinais no centro ou Dissipar Magia",
      effect: "Fendas planares abrem-se sob os pés espalhando o grupo pela sala e causando choque dimensional.",
      counter: "Segurar as mãos ou usar corda entre aliados permite que permaneçam juntos mesmo se teleportados.",
      active: ["Iniciativa 10: 2 fendas abrem sob criaturas aleatórias (TR CAR; falha: Energia + Abalado + teleportado 9 m para outro portal)."],
      dynamic: ["Na Rodada 2+, projéteis disparados cruzando o centro da sala mudam de direção aleatoriamente."],
      constant: ["Sensação de vertigem impõe −2 em testes de Percepção."],
      countermeasures: ["3 sucessos em Arcanismo no anel central fecham as fendas instáveis.", "Âncora Dimensional ou Proteção contra o Bem e Mal dá sucesso automático no TR."]
    }),

    mkC({
      num: 394, name: "Trono das Espadas Voadoras", severity: "mortal", location: "sala", type: "magica",
      dmgType: "Cortante", dieSides: 12, mode: "Ataque", initiative: 20, conditionId: "hemorragia",
      trigger: "Desafiar o trono vazio cercado por doze lâminas antigas flutuando em coroa.",
      detectSkill: "Arcanismo / Percepção", disarm: "Destruir o selo no assento do trono ou desarmar o controlador",
      effect: "As doze espadas mergulham em formações sincronizadas fatiando todos os invasores do salão.",
      counter: "Usar a ação Esquivar reduz drasticamente o número de acertos das lâminas.",
      active: ["Iniciativa 20: 4 espadas atacam alvos distintos (acerto: Cortante pesado + Hemorragia).", "Iniciativa 10: as espadas formam parede giratória ao redor do trono (dano a quem cruzar)."],
      dynamic: ["Se alguém destruir 1 espada, as restantes ganham +1 no acerto (fúria rúnica) até o selo cair."],
      constant: ["Qualquer criatura que conjure magia a 9 m do trono provoca 1 ataque de oportunidade de uma lâmina."],
      countermeasures: ["Destruir o selo no trono (CA 17, 35 PV) ou Dissipar Magia (5º círculo+) faz todas as espadas caírem inertes.", "Ajoelhar-se e embainhar armas encerra o ataque se a sala ainda não foi saqueada."]
    }),

    mkC({
      num: 395, name: "Esfera de Silêncio & Asfixia do Vazio", severity: "mortal", location: "planar_covil", type: "magica",
      dmgType: "Necrótico", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "mudo",
      trigger: "Quebrar o cristal negro no centro do observatório estelar criando um vácuo crescente.",
      detectSkill: "Arcanismo / Percepção", disarm: "Selar a fenda com magia de Energia/Luz ou reparar o cristal",
      effect: "O ar e o som são sugados para o centro num raio que cresce a cada rodada, sufocando e silenciando todos.",
      counter: "Sair da esfera antes que ela atinja as paredes (Rodada 4) salva o grupo.",
      active: ["Iniciativa 20: vácuo puxa todos 3 m ao centro (TR CON; falha: Necrótico + Mudo + Ferimento Interno)."],
      dynamic: ["Raio do vácuo cresce: Rodada 1 (4,5 m) → Rodada 2 (7,5 m) → Rodada 3 (10,5 m)!"],
      constant: ["Dentro da esfera há Silêncio absoluto e nenhuma chama não mágica acende."],
      countermeasures: ["3 sucessos de Arcanismo ou Dissipar Magia (5º círculo+) fecham o ponto de vácuo.", "Jogar um item mágico ou fonte de luz intensa no centro satura e desfaz a esfera."]
    }),

    mkC({
      num: 396, name: "Câmara de Relâmpagos do Dragão Azul", severity: "mortal", location: "planar_covil", type: "ambiental",
      dmgType: "Elétrico", dieSides: 12, mode: "TR DES", initiative: 20, conditionId: "visao_prej",
      trigger: "Pisar na areia vitrificada repleta de pilares de cobre natural no covil tempestuoso.",
      detectSkill: "Natureza / Arcanismo", disarm: "Quebrar 3 condutores de quartzo azul ou aterrar a areia",
      effect: "Relâmpagos correm entre os pilares em linhas cruzadas cegando e fritando quem estiver entre eles.",
      counter: "Observar quais pilares brilham no fim do turno indica exatamente qual linha vai disparar.",
      active: ["Iniciativa 20: 2 linhas de relâmpago de 18 m conectam pilares (TR DES; falha: Elétrico severo + Visão Prejudicada + Abalado)."],
      dynamic: ["Na Rodada 2+, areia derretida vira vidro cortante ao redor dos pilares atingidos."],
      constant: ["Armaduras metálicas impõem Desvantagem nos TRs contra os arcos."],
      countermeasures: ["Destruir 3 pilares condutores (CA 15, 25 PV cada) interrompe o circuito da sala.", "Proteção contra Energia (Elétrico) ou cobertura total atrás de dunas espessas protege o grupo."]
    }),

    mkC({
      num: 397, name: "Fonte de Veneno do Dragão Verde", severity: "mortal", location: "planar_covil", type: "alquimica",
      dmgType: "Veneno", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "ferimento_int",
      trigger: "Perturbar a água esmeralda no centro do bosque submerso ativando vapores clorídricos.",
      detectSkill: "Natureza / Kit de Venenos", disarm: "Purificar a fonte ou selar as 3 nascentes com pedra/gelo",
      effect: "Nuvem verde rasteira envolve o terreno dissolvendo pulmões e envenenando qualquer ferida aberta.",
      counter: "Subir nas árvores gigantes (6 m+ de altura) fica totalmente acima do gás pesado.",
      active: ["Iniciativa 20: nuvem tóxica avança 3 m (TR CON; falha: Veneno severo + Envenenado + Ferimento Interno)."],
      dynamic: ["Qualquer criatura já com Hemorragia sofre Desvantagem no TR contra o veneno!"],
      constant: ["Visão junto ao solo reduzida a 4,5 m."],
      countermeasures: ["Tampar as 3 nascentes (Moldar Rochas/Gelo) ou Purificar Alimentos (3º círculo+) neutraliza o gás.", "Lufada de Vento limpa um corredor de 9 m por 1 rodada."]
    }),

    mkC({
      num: 398, name: "Ponte do Julgamento Celestial", severity: "mortal", location: "ponte_fosso", type: "magica",
      dmgType: "Radiante", dieSides: 12, mode: "TR SAB", initiative: 20, conditionId: "vulneravel",
      trigger: "Cruzar a ponte de luz pura de 24 m sem responder às três perguntas gravadas nos arcos.",
      detectSkill: "Religião / Arcanismo", disarm: "Responder corretamente aos 3 arcos (Religião/Intuição/História)",
      effect: "Colunas solares descem sobre quem avança em silêncio ou responde falsamente, expondo fraquezas.",
      counter: "Responder com sinceridade a cada arco desliga os pilares daquele trecho.",
      active: ["Iniciativa 20: pilares de luz caem sobre quem não respondeu ao arco atual (TR SAB; falha: Radiante severo + Vulnerável + Visão Prejudicada)."],
      dynamic: ["Na Rodada 3+, a ponte estreita para 1,5 m exigindo equilíbrio preciso."],
      constant: ["Nenhuma ilusão ou invisibilidade funciona sobre a ponte."],
      countermeasures: ["3 respostas verdadeiras (1 por arco) tornam a travessia 100% pacífica e concedem 1d8 PV Temporários!", "Dissipar Magia (5º círculo+) desliga um arco específico."]
    }),

    mkC({
      num: 399, name: "Coração do Mecanismo Colossal", severity: "mortal", location: "sala", type: "mecanica",
      dmgType: "Concussão", dieSides: 12, mode: "TR DES", initiative: 20, conditionId: "membro_inut",
      trigger: "Entrar no núcleo da fortaleza-máquina enquanto pistões, vapor e engrenagens gigantes operam em fúria.",
      detectSkill: "Investigação / Ferramentas de Funileiro", disarm: "Remover os 3 fusíveis rúnicos no painel central",
      effect: "Três perigos sincronizados alternam entre esmagamento de pistões, vapor escaldante e descargas estáticas.",
      counter: "Acompanhar o som das válvulas permite prever qual setor dispara a seguir.",
      active: ["Iniciativa 20: pistões descem nas passarelas laterais (TR DES; falha: Concussão + Membro Inutilizado).", "Iniciativa 10: vapor e faíscas varrem o centro (TR CON; falha: Fogo + Elétrico + Visão Prejudicada)."],
      dynamic: ["A cada fusível removido, 1 dos efeitos para, mas o restante acelera (+1 na CD)."],
      constant: ["Barulho industrial extremo impede comunicação além de 3 m."],
      countermeasures: ["3 sucessos de Funileiro/Ladrão removendo os 3 fusíveis desligam todo o colosso.", "Destruir o regulador de vapor (CA 18, 50 PV) força uma parada de emergência."]
    }),

    mkC({
      num: 400, name: "Câmara do Eclipse Final", severity: "mortal", location: "planar_covil", type: "magica",
      dmgType: "Energia", dieSides: 12, mode: "TR CON", initiative: 20, conditionId: "vulneravel",
      trigger: "Romper o selo do cofre supremo despertando um sol negro em órbita sobre a arena.",
      detectSkill: "Arcanismo / Religião", disarm: "Alinhar os 4 obeliscos astrais simultaneamente ou destruir o núcleo",
      effect: "O sol negro alterna entre gravidade esmagadora, raios de energia pura e ondas de trevas absolutas.",
      counter: "Manter-se atrás dos 4 obeliscos de ônix bloqueia a linha de visão direta do sol negro.",
      active: ["Iniciativa 20: pulso do eclipse (TR CON; falha: Energia + Necrótico severos + Vulnerável + Ferimento Interno).", "Iniciativa 10: gravidade puxa todos 4,5 m em direção ao centro (TR FOR)."],
      dynamic: ["Na Rodada 4, o sol negro entra em colapso total (dano dobrado em toda a arena) se ao menos 2 obeliscos não forem alinhados!"],
      constant: ["Toda luz não mágica apaga; curas dentro de 6 m do centro são reduzidas pela metade."],
      countermeasures: ["Alinhar os 4 obeliscos (4 sucessos combinados de Arcanismo/Religião/FOR) sela o eclipse em paz.", "Destruir o núcleo do eclipse (CA 19, 60 PV, vulnerável a Radiante) dissipa a armadilha."]
    })
  ];

  reg.registerTraps(TRAPS_LOTE_04, {
    packId: "armadilhas_lote_04_complexas",
    label: "Lote 04 — 100 Armadilhas Complexas (#301–#400)",
    source: "Livro da Alma v7.0 (Complexas)"
  });
})(window);
