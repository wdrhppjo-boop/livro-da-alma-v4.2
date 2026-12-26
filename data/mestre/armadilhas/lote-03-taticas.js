/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 3, ENTREGA 3.2: 100 ARMADILHAS TÁTICAS (#201–#300)
   Arquivo: data/mestre/armadilhas/lote-03-taticas.js
   Dependência: data/mestre/armadilhas/registro-armadilhas.js
   Conteúdo:
     - #201–#213: Corredores & Passagens Táticas (13 armadilhas)
     - #214–#225: Portas, Fechaduras & Selos (12 armadilhas)
     - #226–#237: Baús, Cofres & Relicários (12 armadilhas)
     - #238–#250: Salas & Câmaras Táticas (13 armadilhas)
     - #251–#263: Pontes, Fossos & Escadas (13 armadilhas — Parte 2)
     - #264–#275: Altares, Estátuas & Pedestais (12 armadilhas — Parte 2)
     - #276–#288: Estradas, Acampamentos & Externo (13 armadilhas — Parte 2)
     - #289–#300: Alquimia Bélica & Alto Patamar (12 armadilhas — Parte 2)
   ============================================================================ */

(function (global) {
  "use strict";

  const reg = global.LIVRO_ALMA_ARMADILHAS;
  if (!reg || typeof reg.registerTraps !== "function") {
    console.error("LIVRO_ALMA_ARMADILHAS não encontrado. Carregue registro-armadilhas.js antes de lote-03-taticas.js.");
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

  const TRAPS_LOTE_03 = [
    /* ========================================================================
       1. CORREDORES & PASSAGENS TÁTICAS (#201–#213)
       ======================================================================== */
    mk(201, "Grelha de Óleo & Faísca", "perigoso", "corredor", "alquimica", "Fogo", 8, "TR DES",
      "Pisar na terceira laje perfurada do corredor sem desativar a alavanca da arandela.",
      "Investigação / Percepção", "Calçar a laje com pítons ou encharcar a grelha com água abundante.",
      "Esguicha óleo inflamável por baixo e acende faísca (linha de 6 m): dano de Fogo e aplica Inflamável.",
      "Saltar sobre a grelha ou lançar água limpa antes de atravessar neutraliza o gatilho.", "inflamavel"),

    mk(202, "Besta Dupla em Fogo Cruzado", "perigoso", "corredor", "mecanica", "Perfurante", 10, "Ataque",
      "Romper o fio escuro esticado a 30 cm do piso entre duas seteiras ocultas.",
      "Percepção", "Cortar o fio lentamente mantendo tensão com gancho (Ferramentas de Ladrão).",
      "Dois virotes pesados cruzam o corredor simultaneamente: dano Perfurante alto e aplica Hemorragia em acerto.",
      "Rastejar abaixo da linha de tiro (Caído) impõe Desvantagem ao ataque das bestas.", "hemorragia"),

    mk(203, "Piso Retrátil de Areia Movediça", "incomodo", "corredor", "mecanica", "Concussão", 6, "TR DES",
      "Cruzar o trecho central do corredor onde o rejunte é mais claro.",
      "Investigação / Pedreiro", "Ancorar tábuas compridas sobre as paredes laterais ou travar o eixo sob a parede.",
      "O piso desliza despejando areia densa até os joelhos (área de 3×3 m): terreno difícil e aplica Manco.",
      "Um aliado fora da área puxando com corda concede Vantagem para escapar.", "manco"),

    mk(204, "Correntes de Pêndulo na Altura dos Joelhos", "incomodo", "corredor", "mecanica", "Concussão", 8, "TR DES",
      "Passar sob o arco de ferro sem notar o contrapeso oculto no teto.",
      "Percepção / Investigação", "Engatar um gancho na corrente superior ou travar a roldana com cunha.",
      "Correntes com bolas de ferro varrem a linha inferior de 4,5 m: dano de Concussão, derruba Caído e aplica Manco.",
      "Saltar no momento do disparo (Acrobacia) concede Vantagem no Teste de Resistência.", "manco"),

    mk(205, "Jato Alquímico de Vitríolo Lateral", "perigoso", "corredor", "alquimica", "Ácido", 10, "TR DES",
      "Pisar na laje ligeiramente afundada diante das gárgulas de latão.",
      "Investigação / Kit de Alquimista", "Vedar a boca das gárgulas com cera ou argila espessa.",
      "Pulveriza névoa ácida em faixa de 4,5 m: dano de Ácido e força 1 Teste de Dureza em armadura ou escudo metálico.",
      "Escudo de madeira ou capa encerada garante Vantagem no TR contra os respingos.", null),

    mk(206, "Runa de Trovão no Teto Abobadado", "perigoso", "corredor", "magica", "Trovejante", 10, "TR CON",
      "Pronunciar qualquer palavra em voz normal ou correr de armadura pesada sob a abóbada.",
      "Arcanismo / Percepção", "Dissipar Magia ou abafar o som com magia Silêncio.",
      "Estrondo amplificado pela acústica do corredor (9 m): dano Trovejante, ensurdece por 1 min e aplica Abalado.",
      "Mover-se furtivamente em silêncio atravessa toda a abóbada sem disparo.", "atordoado_leve"),

    mk(207, "Bocal de Pó de Cegueira Cúprico", "incomodo", "corredor", "alquimica", "Ácido", 6, "TR CON",
      "Atravessar o arco estreito acionando o fole escondido no rodapé.",
      "Percepção / Investigação", "Cortar a mangueira de couro do fole pela fresta da parede.",
      "Sopro fino de poeira metálica na altura dos olhos (cone de 3 m): dano de Ácido e aplica Visão Prejudicada.",
      "Cobrir os olhos ou usar elmo com visor fechado concede sucesso automático.", "visao_prej"),

    mk(208, "Grade Guilhotina com Trava de Fuga", "mortal", "corredor", "mecanica", "Cortante", 12, "TR DES",
      "A segunda criatura do grupo cruzar o meio do corredor (divide a formação!).",
      "Investigação / Percepção", "Calçar as fendas verticais do teto com barras de ferro antes de avançar.",
      "Grade afiada despenca dividindo o corredor: dano Cortante pesado, aplica Hemorragia e bloqueia a passagem.",
      "Ergue-se com FOR (Atletismo) CD igual à armadilha ou acionando o cabrestante do lado oposto.", "hemorragia"),

    mk(209, "Laje Magnética de Desarme", "incomodo", "corredor", "magica", "Elétrico", 8, "TR FOR",
      "Caminhar sobre a faixa de magnetita negra portando armas ou armaduras ferrosas.",
      "Arcanismo / Investigação", "Dissipar Magia ou cobrir a laje com cobertores e madeira espessa.",
      "Puxa armas metálicas para o chão causando descarga estática: dano Elétrico e solta arma metálica em falha.",
      "Armas de madeira, prata pura, osso ou mágicas (+1 ou superior) ignoram o puxão.", null),

    mk(210, "Névoa Amordaçante de Cinza-Branca", "perigoso", "corredor", "alquimica", "Veneno", 8, "TR CON",
      "Acionar o fio oculto em corredor usado para emboscar conjuradores.",
      "Percepção / Kit de Venenos", "Desengatar o pino da cápsula de vidro presa à viga superior.",
      "Preenche cubo de 6 m com poeira sufocante: dano de Veneno e aplica condição Mudo por 1 minuto.",
      "Lufada de Vento dispersa a nuvem em 1 rodada; água limpa alivia a garganta.", "mudo"),

    mk(211, "Espinhos de Parede Retráteis", "perigoso", "corredor", "mecanica", "Perfurante", 10, "TR DES",
      "Pisar em duas lajes marcadas com símbolos solares em sequência incorreta.",
      "Investigação / Percepção", "Travar a caixa de engrenagens atrás do tijolo solto na parede norte.",
      "Estacas de aço saltam de ambas as paredes num trecho de 4,5 m: dano Perfurante e aplica Ferimento Interno.",
      "Pisar apenas nas lajes sem marcação (ou voar) atravessa sem acionar.", "ferimento_int"),

    mk(212, "Sifão de Água Congelante", "perigoso", "corredor", "magica", "Frio", 10, "TR CON",
      "Entrar no corredor em declive acionando a comporta rúnica de gelo.",
      "Arcanismo / Investigação", "Fechar o registro lateral com Ferramentas de Ferreiro ou Dissipar Magia.",
      "Enxurrada gélida inunda 9 m de passagem: dano de Frio, terreno difícil escorregadio e aplica Ensopado.",
      "Fogo constante derrete o piso impedindo quedas na rodada seguinte.", "ensopado"),

    mk(213, "Corredor de Reflexo Desintegrador", "mortal", "corredor", "magica", "Energia", 12, "TR DES",
      "Cruzar a linha de gemas rubras sem apagar todas as fontes de luz.",
      "Arcanismo / Percepção", "Dissipar Magia ou quebrar um dos dois prismas embutidos nas extremidades.",
      "Feixe de energia ricocheteia por 12 m de corredor: dano severo de Energia e aplica Vulnerável por 1 rodada.",
      "Atravessar no escuro total (usando Visão no Escuro) impede o disparo dos prismas.", "vulneravel"),

    /* ========================================================================
       2. PORTAS, FECHADURAS & SELOS (#214–#225)
       ======================================================================== */
    mk(214, "Maçaneta de Ferro em Brasa Rúnica", "incomodo", "porta", "magica", "Fogo", 8, "TR CON",
      "Segurar a alça metálica da porta com a mão nua sem pronunciar a senha.",
      "Arcanismo / Percepção (calor sutil)", "Dissipar Magia ou envolver a maçaneta com pano molhado/luvas grossas.",
      "Aquece ao rubro instantaneamente: dano de Fogo e aplica Membro Inutilizado (mão) por 1 minuto em falha.",
      "Abrir a porta com gancho de madeira ou Mãos Mágicas evita qualquer queimadura.", "membro_inut"),

    mk(215, "Agulha de Tranca com Pó Necrótico", "perigoso", "porta", "alquimica", "Necrótico", 10, "TR CON",
      "Inserir gazua ou chave falsa na fechadura sem aliviar o falso tambor superior.",
      "Investigação / Ferramentas de Ladrão", "Pressionar o pino superior com agulha fina antes de girar a fechadura.",
      "Mola dispara agulha oca no polegar: dano Necrótico e aplica Ferimento Interno (cura reduzida pela metade por 1 min).",
      "Luvas de couro reforçado ou magia Arrombar (2º círculo) evitam contato físico.", "ferimento_int"),

    mk(216, "Feixe de Martelo sobre o Batente", "perigoso", "porta", "mecanica", "Concussão", 10, "Ataque",
      "Empurrar a porta pesada além de 30 graus sem soltar a corrente oculta no topo.",
      "Percepção / Investigação", "Abrir apenas uma fresta e cortar a corda de sustentação no teto.",
      "Um malho de ferro pendulado desce sobre quem está na soleira: dano de Concussão, derruba Caído e aplica Abalado.",
      "Abrir a porta pelo lado lateral com uma vara de 3 m deixa o martelo bater no vazio.", "atordoado_leve"),

    mk(217, "Selo de Ácido na Dobradiça", "incomodo", "porta", "alquimica", "Ácido", 8, "TR DES",
      "Forçar as dobradiças com pé de cabra ou abrir a porta bruscamente.",
      "Investigação / Kit de Alquimista", "Remover o tubo de vidro encaixado acima da dobradiça superior.",
      "Estoura o frasco sobre o batente (cone de 1,5 m): dano de Ácido e força 1 Teste de Dureza na arma/ferramenta usada.",
      "Abrir a porta devagar após detectar o tubo permite recolher o ácido intacto.", null),

    mk(218, "Lâmina de Soleira Escondida", "perigoso", "porta", "mecanica", "Cortante", 10, "TR DES",
      "Dar o primeiro passo através do vão da porta sem olhar para o batente inferior.",
      "Percepção / Investigação", "Inserir cunha de madeira na fenda da soleira para impedir a saída da lâmina.",
      "Uma foice rasa salta da soleira na altura do tornozelo: dano Cortante, Hemorragia e aplica Manco.",
      "Saltar o primeiro metro após o batente evita o mecanismo por completo.", "manco"),

    mk(219, "Glifo de Repulsão Trovejante", "perigoso", "porta", "magica", "Trovejante", 10, "TR FOR",
      "Tocar a porta entalhada com brasão nobre sem usar o anel de sinete.",
      "Arcanismo / Investigação", "Dissipar Magia ou raspar o sigilo central com adaga de prata à distância.",
      "Onda de choque em cone de 4,5 m: dano Trovejante, empurra 4,5 m para trás e derruba Caído.",
      "Empurrar a porta com uma vara longa mantém o grupo fora do cone inicial.", null),

    mk(220, "Tranca Falsa de Descarga Voltaica", "perigoso", "porta", "magica", "Elétrico", 10, "TR CON",
      "Inserir ferramentas metálicas na fechadura falsa (a tranca real fica oculta no entalhe).",
      "Investigação / Arcanismo", "Usar gazuas de osso/madeira ou desativar o capacitor rúnico no batente.",
      "Choque intenso percorre o braço do ladino: dano Elétrico, larga as ferramentas e aplica Abalado.",
      "Encontrar a alavanca oculta no entalhe abre a porta sem tocar na fechadura falsa.", "atordoado_leve"),

    mk(221, "Câmara de Fumaça Cegante na Entrada", "incomodo", "porta", "alquimica", "Veneno", 6, "TR CON",
      "Abrir a porta dupla sem puxar a corda de ventilação ao lado.",
      "Percepção / Investigação", "Bloquear o pino de liberação no batente superior com um cravo.",
      "Duas granadas alquímicas estouram na soleira (raio de 4,5 m): dano leve de Veneno e aplica Visão Prejudicada.",
      "Afastar-se 4,5 m e abrir a porta com corda deixa a fumaça dissipar com segurança.", "visao_prej"),

    mk(222, "Porta Mimética de Mola de Ferro", "perigoso", "porta", "mecanica", "Perfurante", 10, "Ataque",
      "Apoiar a mão na porta falsa pintada na parede de pedra.",
      "Investigação / Percepção", "Testar a porta com o cabo de uma arma ou desarmar o trinco na moldura.",
      "A folha se abre para fora com estacas internas em mola: dano Perfurante e aplica Hemorragia.",
      "Bater com a ponta de uma lança à distância desarma o impacto sem ferimentos.", "hemorragia"),

    mk(223, "Selo de Silêncio & Asfixia na Fechadura", "perigoso", "porta", "magica", "Necrótico", 8, "TR CON",
      "Falhar por 5+ em um teste de Ferramentas de Ladrão para abrir a porta.",
      "Arcanismo / Investigação", "Dissipar Magia ou abrir com a chave legítima encontrada na masmorra.",
      "Vapor cinzento envolve o rosto do invasor: dano Necrótico e aplica condição Mudo por 10 minutos.",
      "Passar no teste de destrancar sem margem de falha grave nunca dispara o selo.", "mudo"),

    mk(224, "Alçapão de Soleira Ensopada", "incomodo", "porta", "mecanica", "Frio", 8, "TR DES",
      "Parar diante da porta trancada por mais de 1 rodada enquanto tenta arrombá-la.",
      "Investigação / Percepção", "Travar a placa de pressão diante da porta com dois pítons de ferro.",
      "Um balde interno vira água gelada pelo vão superior: dano de Frio, aplica Ensopado e apaga tochas.",
      "Ficar posicionado lateralmente junto à parede ao destrancar evita o banho.", "ensopado"),

    mk(225, "Portal de Lâminas Espirais", "mortal", "porta", "mecanica", "Cortante", 12, "TR DES",
      "Passar pelo arco da porta blindada sem girar o volante de bronze até o fim.",
      "Investigação / Ferramentas de Funileiro", "Travar as quatro fendas do arco com barras de aço.",
      "Quatro lâminas em íris fecham-se no vão da porta: dano Cortante brutal e risco de Membro Inutilizado.",
      "Girar o volante completamente até ouvir o segundo clique trava a íris aberta.", "membro_inut"),

    /* ========================================================================
       3. BAÚS, COFRES & RELICÁRIOS (#226–#237)
       ======================================================================== */
    mk(226, "Ampola de Fogo Alquímico sob a Tampa", "perigoso", "bau", "alquimica", "Fogo", 10, "TR DES",
      "Levantar a tampa do baú sem soltar o gancho de cobre na dobradiça esquerda.",
      "Investigação / Percepção", "Enfiar fio de arame na fresta traseira para segurar a ampola.",
      "A ampola cai sobre o conteúdo inflamável (esfera de 3 m): dano de Fogo e aplica Queimando.",
      "Abrir o baú submerso em água ou com Mãos Mágicas a 9 m evita o dano.", "queimando"),

    mk(227, "Gás Paralisante de Fundo Falso", "perigoso", "bau", "alquimica", "Veneno", 8, "TR CON",
      "Levantar o fundo falso do baú sem pressionar a cabeça do prego no canto direito.",
      "Investigação / Kit de Venenos", "Desparafusar a válvula de bronze sob a base externa do baú.",
      "Libera jato pressurizado em cone de 3 m: dano de Veneno e aplica Membro Inutilizado (braços) por 1 minuto.",
      "Prender a respiração e abrir pelo lado traseiro concede Vantagem no TR.", "membro_inut"),

    mk(228, "Dardo de Mola na Fechadura do Cofre", "incomodo", "bau", "mecanica", "Perfurante", 8, "Ataque",
      "Girar a chave ou gazua sem puxar o puxador lateral primeiro.",
      "Investigação / Percepção", "Tampar o orifício acima da fechadura com cera endurecida ou chumbo.",
      "Dardo fino dispara direto no rosto do ladino: dano Perfurante e aplica Visão Prejudicada em acerto.",
      "Ficar deslocado para a lateral ao girar as gazuas evita a linha de tiro.", "visao_prej"),

    mk(229, "Selo de Maldição da Ganância", "perigoso", "bau", "magica", "Necrótico", 10, "TR SAB",
      "Pegar a primeira moeda de ouro do baú sem antes tocar o símbolo de balança na tampa.",
      "Arcanismo / Religião", "Dissipar Magia ou despejar as moedas num saco sem tocá-las diretamente.",
      "Energia sombria sobe pelo braço: dano Necrótico e aplica Vulnerável até o fim do próximo turno.",
      "Usar luvas de couro ou despejar o baú virando-o de ponta-cabeça evita o toque direto.", "vulneravel"),

    mk(230, "Fosso-Engodo sob Baú Pesado", "perigoso", "bau", "mecanica", "Concussão", 10, "TR DES",
      "Ajoelhar-se diante do baú chumbado no chão acionando a placa frontal.",
      "Investigação / Percepção", "Examinar o chão ao redor do baú e travar as bordas com pítons.",
      "O piso sob o ladrão abre-se 6 m para baixo enquanto o baú permanece preso: dano de Concussão e Manco.",
      "Aproximar-se pelo lado traseiro do baú não pisa na placa frontal.", "manco"),

    mk(231, "Nuvem de Pó Ácido em Relicário", "perigoso", "bau", "alquimica", "Ácido", 8, "TR CON",
      "Quebrar o lacre de vidro do relicário sem neutralizá-lo com água ou vinagre.",
      "Investigação / Kit de Alquimista", "Perfurar a membrana lateral e injetar água antes de abrir a tampa.",
      "Espalha pó cáustico em esfera de 3 m: dano de Ácido, Visão Prejudicada e exige 1 Teste de Dureza em itens expostos.",
      "Abrir em local ventilado usando Mãos Mágicas evita exposição.", "visao_prej"),

    mk(232, "Trava de Guilhotina para Dedos", "incomodo", "bau", "mecanica", "Cortante", 8, "TR DES",
      "Enfiar a mão pelo encaixe interno do baú sem travar a tampa aberta.",
      "Investigação", "Inserir uma barra de ferro ou punhal resistente entre a tampa e o aro.",
      "A tampa com borda navalhada fecha-se por mola: dano Cortante e aplica Hemorragia.",
      "Calçar a tampa com objeto metálico antes de recolher o tesouro anula a mola.", "hemorragia"),

    mk(233, "Runa de Grito Psíquico do Cofre", "perigoso", "bau", "magica", "Psíquico", 10, "TR INT",
      "Abrir o cofre sem pronunciar o lema da casa mercante proprietária.",
      "Arcanismo / História", "Dissipar Magia ou raspar o sigilo interno com espelho e pinça.",
      "Grito mental em esfera de 6 m: dano Psíquico, quebra Concentração e aplica Abalado (perde Reação).",
      "Mente em Branco ou Proteção contra Energia concede Vantagem no TR.", "atordoado_leve"),

    mk(234, "Espuma Expansiva de Resina Quente", "incomodo", "bau", "alquimica", "Fogo", 6, "TR DES",
      "Destrancar o compartimento secreto sem abrir o respiro traseiro.",
      "Kit de Alquimista / Investigação", "Abrir o pequeno furo de latão na parte de trás para escoar a pressão.",
      "Espuma grudenta envolve mãos e pés (3 m): dano leve de Fogo, Impedido por 1 turno e aplica Inflamável.",
      "Álcool (Cervejeiro) ou óleo dissolve rapidamente a resina endurecida.", "inflamavel"),

    mk(235, "Choque Arcano em Corrente de Ouro", "perigoso", "bau", "magica", "Elétrico", 10, "TR DES",
      "Ergue-se o colar ou coroa central desligando o contato metálico do fundo.",
      "Arcanismo / Investigação", "Substituir o peso da joia por uma barra de cobre mantendo o circuito fechado.",
      "Relâmpago salta do baú para todos a 3 m: dano Elétrico e aplica Mudo por 1 rodada pelo espasmo.",
      "Puxar a peça com laço de corda seca (isolante) evita condução elétrica.", "mudo"),

    mk(236, "Baú de Descompressão Glacial", "mortal", "bau", "magica", "Frio", 12, "TR CON",
      "Abrir o cofre de ferro azul sem aquecer a tranca com chama por 1 rodada.",
      "Arcanismo / Natureza", "Aquecer a fechadura com tocha ou Dissipar Magia antes de destrancar.",
      "Onda de congelamento instantâneo em esfera de 4,5 m: dano pesado de Frio, aplica Ensopado/geada e Ferimento Interno.",
      "Resistência a Frio ou Proteção contra Elementos reduz drasticamente o impacto.", "ferimento_int"),

    mk(237, "Selo de Cinzas do Tesouro Falso", "mortal", "bau", "magica", "Fogo", 12, "TR DES",
      "Retirar o pergaminho ou gema principal sem desativar os quatro cantos rúnicos.",
      "Arcanismo / Investigação", "Dissipar Magia (4º círculo+) ou apagar as 4 runas em sentido horário.",
      "Incinerador mágico em esfera de 6 m (destrói papéis não mágicos): dano massivo de Fogo e aplica Queimando.",
      "Retirar o tesouro com Mãos Mágicas a 9 m preserva o grupo fora da explosão.", "queimando"),

    /* ========================================================================
       4. SALAS & CÂMARAS TÁTICAS (#238–#250)
       ======================================================================== */
    mk(238, "Lustre de Ferro Sabotado", "perigoso", "sala", "mecanica", "Concussão", 10, "TR DES",
      "Puxar a corda errada junto à lareira ou atingir a corrente principal no combate.",
      "Percepção / Investigação", "Amarrar a corrente extra no pilar ou evitar o centro de 3×3 m sob o lustre.",
      "O lustre despenca com velas acesas: dano de Concussão + Fogo, derruba Caído e aplica Queimando.",
      "O próprio grupo pode disparar o lustre de longe sobre inimigos no centro da sala!", "queimando"),

    mk(239, "Candelabros de Espelhos Focais", "perigoso", "sala", "magica", "Radiante", 10, "TR DES",
      "Acender fogo ou magia luminosa no centro da câmara octogonal.",
      "Arcanismo / Percepção", "Desalinhar qualquer um dos oito espelhos nas paredes laterais.",
      "A luz converge em feixe concentrado (linha de 9 m): dano Radiante e aplica Visão Prejudicada.",
      "Cobrir um espelho com um manto interrompe toda a convergência.", "visao_prej"),

    mk(240, "Piso Xadrez de Lâminas Ocultas", "perigoso", "sala", "mecanica", "Cortante", 10, "TR DES",
      "Pisar em qualquer casa negra do tabuleiro de mármore da sala.",
      "Investigação / Percepção", "Testar o piso com objeto pesado ou caminhar apenas pelas casas brancas.",
      "Lâminas rasas disparam das juntas do piso: dano Cortante, Hemorragia e aplica Manco.",
      "Atravessar saltando de casa branca em casa branca evita qualquer teste.", "hemorragia"),

    mk(241, "Tapeçaria Encharcada de Pó Sonífero", "incomodo", "sala", "alquimica", "Veneno", 6, "TR CON",
      "Arrancar ou sacudir a grande tapeçaria escondendo a passagem secreta.",
      "Percepção / Kit de Herbalismo", "Umedecer o tecido com água antes de levantá-lo devagar.",
      "Nuvem dourada de 4,5 m: dano leve de Veneno e aplica Abalado (em falha por 5+, dorme por 1 minuto).",
      "Levantar apenas a barra inferior devagar não agita o pó armazenado no topo.", "atordoado_leve"),

    mk(242, "Braseiros de Fumaça Asfixiante", "perigoso", "sala", "alquimica", "Veneno", 8, "TR CON",
      "Fechar a porta da sala sem apagar os quatro braseiros aromáticos.",
      "Medicina / Kit de Alquimista", "Jogar areia ou água nos braseiros antes de permanecer na câmara.",
      "Gás doce sem cheiro acumula-se rapidamente: dano de Veneno e aplica Ferimento Interno (falta de ar).",
      "Manter a porta calçada aberta ventila o gás anulando o acúmulo.", "ferimento_int"),

    mk(243, "Estátuas Sentinelas de Lança Mecânica", "perigoso", "sala", "mecanica", "Perfurante", 10, "Ataque",
      "Cruzar a linha entre as duas armaduras decorativas sem inclinar a cabeça.",
      "Percepção / Investigação", "Calçar os braços articulados das armaduras por trás dos pedestais.",
      "Ambas as alabardas descem em arco sincronizado: dano Perfurante e aplica Membro Inutilizado em crítico ou falha severa.",
      "Derrubar as armaduras à distância desativa as molas de base.", "membro_inut"),

    mk(244, "Fonte Ilusória de Ácido Transparente", "perigoso", "sala", "alquimica", "Ácido", 10, "TR CON",
      "Beber, lavar o rosto ou mergulhar armas na bacia de 'água cristalina'.",
      "Natureza / Kit de Alquimista", "Mergulhar um pedaço de pano ou moeda (borbulha em 2 segundos).",
      "Queimadura química imediata: dano de Ácido, aplica Mudo (se ingerido) ou Teste de Dureza em itens mergulhados.",
      "Detectar Veneno e Doença revela instantaneamente a natureza cáustica.", "mudo"),

    mk(245, "Cúpula Acústica de Desorientação", "incomodo", "sala", "magica", "Trovejante", 8, "TR SAB",
      "Conjurar magia com componente Verbal sob o domo central da sala.",
      "Arcanismo / Percepção", "Afastar-se do centro para as bordas junto às paredes ou usar Silêncio.",
      "A própria voz do conjurador retorna amplificada em eco distorcido: dano Trovejante, quebra Concentração e aplica Abalado.",
      "Conjurar sob as arcadas laterais (fora do foco da cúpula) evita o eco.", "atordoado_leve"),

    mk(246, "Tapete Deslizante de Óleo & Estrepes", "incomodo", "sala", "mecanica", "Perfurante", 8, "TR DES",
      "Correr sobre o tapete longo do salão de banquetes.",
      "Percepção", "Enrolar o tapete pelas pontas ou caminhar sobre o piso de pedra lateral.",
      "O tapete desliza sobre graxa arremessando o alvo contra estrepes ocultos: dano Perfurante, Caído e aplica Manco.",
      "Mover-se a metade do deslocamento permite cruzar com firmeza.", "manco"),

    mk(247, "Chuva de Estilhaços de Vitral", "perigoso", "sala", "magica", "Cortante", 10, "TR DES",
      "Tocar o cálice ou relicário no centro da capela rompendo o equilíbrio sonoro.",
      "Percepção / Arcanismo", "Dissipar Magia ou colocar peso equivalente antes de erguer o objeto.",
      "Os vitrais estilhaçam-se para dentro (esfera de 6 m): dano Cortante, aplica Hemorragia e Visão Prejudicada.",
      "Abrigarse atrás dos bancos de pedra ou escudos concede Vantagem no TR.", "hemorragia"),

    mk(248, "Selo de Inversão de Cura", "mortal", "sala", "magica", "Necrótico", 10, "TR CON",
      "Lançar qualquer magia de cura ou beber poção dentro do círculo runado da sala.",
      "Religião / Arcanismo", "Dissipar Magia ou quebrar o cristal negro encravado no teto.",
      "A magia de cura falha e reverte em onda sombria (raio de 4,5 m): dano Necrótico e aplica Vulnerável.",
      "Recuar para fora do círculo antes de curar aliados evita completamente a armadilha.", "vulneravel"),

    mk(249, "Bobina de Névoa Condutora", "mortal", "sala", "alquimica", "Elétrico", 12, "TR DES",
      "Pisar no centro do salão úmido acionando o jato de salmoura + centelha.",
      "Investigação / Funileiro", "Cortar o cabo de cobre no rodapé antes de acionar a placa central.",
      "Encharca a área de 6×6 m (Ensopado) seguido de descarga elétrica massiva (alvos Ensopados têm Desvantagem!).",
      "Levitar ou ficar sobre móveis de madeira secos anula a condução elétrica.", "ensopado"),

    mk(250, "Câmara de Pressão de Gás Ígneo", "mortal", "sala", "alquimica", "Fogo", 12, "TR DES",
      "Destravar o cofre central sem abrir as duas janelas/respiros superiores.",
      "Investigação / Kit de Alquimista", "Abrir ambos os respiros superiores antes de mexer no cofre.",
      "Gás inflamável inunda a câmara (6×6 m) e detona em chama azul: dano massivo de Fogo, aplica Inflamável e Queimando.",
      "Proteção contra Fogo ou abrir um caminho de ventilação reduz o dano pela metade.", "queimando"),

    /* === FIM DA PARTE 1/2 (#201–#250) — COLE A PARTE 2/2 LOGO ABAIXO === */
    /* ========================================================================
       5. PONTES, FOSSOS & ESCADAS (#251–#263)
       ======================================================================== */
    mk(251, "Escada Basculante de Lâminas", "perigoso", "ponte_fosso", "mecanica", "Cortante", 10, "TR DES",
      "Pisar no quinto degrau sem manter peso simultâneo no primeiro.",
      "Percepção / Investigação", "Calçar os pinos laterais dos degraus com pítons de ferro.",
      "Os degraus viram rampa metálica expondo serras ocultas: dano Cortante, desliza até a base e aplica Hemorragia.",
      "Subir encostado nos corrimãos laterais ou usando corda ancorada no topo evita o deslizamento.", "hemorragia"),

    mk(252, "Pranchas Podres com Contrapeso", "incomodo", "ponte_fosso", "mecanica", "Concussão", 8, "TR DES",
      "Caminhar no centro da ponte suspensa carregando mais de 80 kg.",
      "Percepção / Carpinteiro", "Pisar exclusivamente sobre as cordas e vigas laterais de sustentação.",
      "Duas tábuas soltam-se de propósito derrubando a vítima 4,5 m abaixo: dano de Concussão e aplica Manco.",
      "Atravessar um de cada vez preso a uma corda guia impede a queda.", "manco"),

    mk(253, "Fosso Oculto de Água & Gelo", "perigoso", "ponte_fosso", "alquimica", "Frio", 8, "TR DES",
      "Pisar na ilusão ou placa frágil sobre o poço de 4,5 m cheio de salmoura gelada.",
      "Investigação / Percepção", "Contornar pelas bordas de 30 cm junto à parede ou atravessar com prancha.",
      "Queda em água quase congelada: dano de Frio, aplica Ensopado e paredes lisas impõem Desvantagem em Atletismo para escalar.",
      "Uma corda com gancho lançada por um aliado permite sair em 1 turno.", "ensopado"),

    mk(254, "Ponte de Cordas com Nó Falso", "perigoso", "ponte_fosso", "mecanica", "Concussão", 10, "TR DES",
      "Chegar à metade da ponte pênsil esticando o nó sabotado na estaca oposta.",
      "Percepção / Sobrevivência", "Reforçar a amarração principal antes de cruzar ou lançar arpéu do outro lado.",
      "Um lado da ponte se solta batendo o grupo contra o paredão de pedra: dano de Concussão e aplica Abalado.",
      "Atravessar com corda de segurança ligada à margem de origem reduz o impacto pela metade.", "atordoado_leve"),

    mk(255, "Corrimão Untado de Resina Ácida", "incomodo", "ponte_fosso", "alquimica", "Ácido", 6, "TR CON",
      "Segurar o corrimão de ferro ao descer a escada íngreme e escura.",
      "Investigação / Percepção (brilho viscoso)", "Limpar o corrimão com pano e água ou descer usando luvas grossas.",
      "Queimadura imediata nas palmas: dano de Ácido e aplica Membro Inutilizado (mão) por 1 minuto em falha.",
      "Luvas de couro ou não apoiar a mão nua evita qualquer contato.", "membro_inut"),

    mk(256, "Pilar de Vento na Ponte Estreita", "perigoso", "ponte_fosso", "magica", "Trovejante", 8, "TR FOR",
      "Atingir o meio da ponte de pedra de 1,5 m de largura sem peso mágico/âncora.",
      "Arcanismo / Percepção", "Dissipar Magia ou obstruir as duas fendas rúnicas laterais no arco.",
      "Rajada lateral violenta (linha de 9 m): dano Trovejante e empurra 3 m para fora da ponte em falha.",
      "Rastejar Caído sobre a ponte concede Vantagem no TR contra ser empurrado.", null),

    mk(257, "Fosso Duplo (Alçapão + Falsa Borda)", "perigoso", "ponte_fosso", "mecanica", "Perfurante", 10, "TR DES",
      "Saltar sobre o primeiro alçapão óbvio aterrissando exatamente na segunda tampa camuflada.",
      "Investigação", "Testar o ponto de aterrissagem com uma pedra pesada antes de saltar.",
      "Cai 6 m sobre lanças curtas: dano Perfurante alto e aplica Ferimento Interno.",
      "Usar escada longa deitada sobre os dois trechos cruza ambos com segurança.", "ferimento_int"),

    mk(258, "Degraus de Óleo Fervente", "perigoso", "ponte_fosso", "alquimica", "Fogo", 10, "TR DES",
      "Subir a escadaria até o patamar superior acionando o caldeirão oculto na ameia.",
      "Percepção / Investigação", "Travar a corrente no patamar inferior ou subir escalando a parede lateral.",
      "Torrente quente escorre 9 m escada abaixo: dano de Fogo, aplica Inflamável e terreno difícil escorregadio.",
      "Escudo erguido acima do corpo concede Vantagem no Teste de Resistência.", "inflamavel"),

    mk(259, "Sinos de Fosso com Dardos Cegantes", "incomodo", "ponte_fosso", "mecanica", "Perfurante", 8, "Ataque",
      "Descer ou escalar o fosso tocando os fios de cobre cruzados no vão.",
      "Percepção", "Descer lentamente desviando dos fios ou cortá-los um a um com adaga.",
      "Mecanismo no topo dispara dardos de pó de giz/aço para baixo: dano Perfurante e aplica Visão Prejudicada.",
      "Manter um escudo acima da cabeça enquanto desce concede +2 CA.", "visao_prej"),

    mk(260, "Ponte Retrátil de Engrenagem Rápida", "perigoso", "ponte_fosso", "mecanica", "Concussão", 10, "TR DES",
      "Atravessar a ponte de pedra sem girar a trava de bronze junto à coluna esquerda.",
      "Investigação / Pedreiro", "Inserir duas barras de ferro nos trilhos da ponte antes de pisar nela.",
      "A ponte recolhe-se para dentro da parede em 2 segundos: queda de 6 m causando Concussão e aplicando Manco.",
      "Correr em Disparada com deslocamento ≥ 12 m alcança a margem oposta antes da retração.", "manco"),

    mk(261, "Nevoeiro Silencioso do Abismo", "perigoso", "ponte_fosso", "magica", "Necrótico", 8, "TR CON",
      "Cruzar a passarela envolta em bruma cinzenta sem lanterna de chama mágica.",
      "Arcanismo / Religião", "Dispersar a névoa com Lufada de Vento ou Luz do Dia.",
      "Fumaça gelada envolve o rosto: dano Necrótico, aplica condição Mudo e Visão Prejudicada por 1 minuto.",
      "Prender a respiração e cruzar preso por corda ao guia concede Vantagem no TR.", "mudo"),

    mk(262, "Cabo de Aço Eletrificado na Passarela", "perigoso", "ponte_fosso", "magica", "Elétrico", 10, "TR DES",
      "Tocar os cabos metálicos da ponte pênsil enquanto caminha sob névoa úmida.",
      "Arcanismo / Percepção (faíscas azuis)", "Dissipar Magia ou envolver os cabos com couro/corda seca ao segurar.",
      "Descarga percorre todo o vão de 9 m: dano Elétrico (alvos Ensopados têm Desvantagem!) e aplica Abalado.",
      "Usar botas de borracha/couro seco sem tocar os cabos laterais evita o choque.", "atordoado_leve"),

    mk(263, "Ponte Ilusória sobre Abismo Profundo", "mortal", "ponte_fosso", "magica", "Energia", 12, "TR INT",
      "Confiar na ponte de mármore reluzente sem testá-la com um objeto físico.",
      "Investigação / Arcanismo", "Jogar uma pedra (atravessa a ilusão) e revelar os apoios estreitos invisíveis logo ao lado.",
      "A ilusão dissolve-se no terceiro passo: queda de 9 m agravada por pulso de Energia e aplica Vulnerável.",
      "Ver o Invisível, Queda Suave ou corda ancorada neutralizam a letalidade.", "vulneravel"),

    /* ========================================================================
       6. ALTARES, ESTÁTUAS & PEDESTAIS (#264–#275)
       ======================================================================== */
    mk(264, "Pedestal de Troca de Peso Falso", "perigoso", "altar", "mecanica", "Perfurante", 10, "TR DES",
      "Substituir o ídolo por um saco de areia (o gatilho é um pino de rotação, não o peso!).",
      "Investigação", "Deslizar uma lâmina fina sob a base e girar o pino 90° antes de erguer o objeto.",
      "Dispara lanças curtas do teto ao redor do pedestal (3×3 m): dano Perfurante e aplica Hemorragia.",
      "Erguer o objeto usando Mãos Mágicas a 9 m evita a área de disparo.", "hemorragia"),

    mk(265, "Olhos de Rubi Incandescentes", "perigoso", "altar", "magica", "Fogo", 10, "TR DES",
      "Tentar arrancar as gemas dos olhos da estátua sem cobrir seu rosto primeiro.",
      "Arcanismo / Percepção", "Dissipar Magia ou deslizar um pano grosso sobre os olhos antes de soltar os engastes.",
      "Dois feixes flamejantes varrem cone de 6 m diante da estátua: dano de Fogo e aplica Queimando.",
      "Trabalhar por trás da cabeça da estátua mantém o ladino fora do cone frontal.", "queimando"),

    mk(266, "Incensário de Fumaça Devocional Tóxica", "incomodo", "altar", "alquimica", "Veneno", 8, "TR CON",
      "Aproximar-se do altar portando armas sacadas sem depositar uma moeda no prato.",
      "Religião / Percepção", "Entrar com armas embainhadas ou tampar os respiradouros do incensário.",
      "Nuvem perfumada e tóxica em esfera de 4,5 m: dano de Veneno e aplica condição Mudo por 1 minuto.",
      "Depositar 1 pc ou 1 pp no prato de oferendas desativa a armadilha educadamente.", "mudo"),

    mk(267, "Pia Batismal de Congelamento", "perigoso", "altar", "magica", "Frio", 10, "TR CON",
      "Tocar a água prateada ou tentar pescar o anel no fundo da bacia.",
      "Arcanismo / Religião", "Dissipar Magia ou pescar o item usando tenaz de madeira/gancho.",
      "A água congela instantaneamente ao redor do braço: dano de Frio, aplica Ensopado e Membro Inutilizado (braço).",
      "Dano de Fogo contra o gelo (10 PV) liberta o braço em 1 turno.", "membro_inut"),

    mk(268, "Estátua de Abraço Esmagador", "perigoso", "altar", "mecanica", "Concussão", 10, "TR FOR",
      "Ajoelhar-se ou retirar o colar do pescoço da estátua articulada.",
      "Investigação / Percepção", "Inserir cunhas de ferro nas axilas articuladas da estátua.",
      "Os braços de pedra fecham-se prendendo a vítima (Agarrado/Impedido): dano de Concussão e Ferimento Interno.",
      "Usar vara com gancho para retirar o colar a 3 m evita o alcance dos braços.", "ferimento_int"),

    mk(269, "Chama Sagrada de Julgamento", "perigoso", "altar", "magica", "Radiante", 10, "TR SAB",
      "Mentir, roubar oferendas ou pisar no altar sem reverência.",
      "Religião / Arcanismo", "Dissipar Magia ou apagar a vela votiva central antes de tocar o altar.",
      "Coluna de luz dourada (cilindro de 3 m): dano Radiante e aplica Visão Prejudicada por 1 minuto.",
      "Sair do círculo de ladrilhos do altar impede novos disparos.", "visao_prej"),

    mk(270, "Cálice de Sangue & Ácido", "incomodo", "altar", "alquimica", "Ácido", 8, "TR DES",
      "Inclinar o cálice chumbado no altar para ver o que há no fundo.",
      "Investigação / Kit de Alquimista", "Usar espelho pequeno sobre a borda sem virar o cálice.",
      "Um mecanismo sob a taça borrifa ácido no rosto (1,5 m): dano de Ácido e aplica Visão Prejudicada.",
      "Usar um pano para absorver o líquido antes de mexer no fundo revela o segredo sem risco.", "visao_prej"),

    mk(271, "Selo de Punição do Blasfemo", "perigoso", "altar", "magica", "Psíquico", 10, "TR SAB",
      "Derrubar ou danificar o símbolo sagrado entalhado na frente do altar.",
      "Religião / Arcanismo", "Dissipar Magia ou recitar a prece gravada em Celestial/Comum na base.",
      "Onda de culpa esmagadora (esfera de 6 m): dano Psíquico, cai Caído de joelhos e aplica Abalado.",
      "Afastar-se atrás de cobertura total ou usar Proteção contra o Bem e Mal dá Vantagem no TR.", "atordoado_leve"),

    mk(272, "Bacia de Óleo Consagrado Inflamável", "perigoso", "altar", "alquimica", "Fogo", 8, "TR DES",
      "Puxar o manto do altar derrubando os reservatórios ocultos sob o tampo.",
      "Investigação / Percepção", "Levantar a barra do manto com cuidado e travar os suportes de cobre.",
      "Encharca área de 4,5×4,5 m com óleo aromático: aplica Inflamável e acende chamas em contato com qualquer vela.",
      "Apagar todas as velas do santuário antes de revistar o altar impede a ignição.", "inflamavel"),

    mk(273, "Relicário de Toque Necrótico", "mortal", "altar", "magica", "Necrótico", 10, "TR CON",
      "Abrir o sarcófago menor sobre o altar sem antes colocar os braços da efígie em cruz.",
      "Religião / Investigação", "Posicionar corretamente a efígie ou conjurar Dissipar Magia.",
      "Pulso mórbido em esfera de 4,5 m: dano Necrótico severo e aplica Vulnerável até o fim do próximo turno.",
      "Restauração Menor ou Aura de Proteção de Paladino ajuda a resistir ao pulso.", "vulneravel"),

    mk(274, "Trono de Relâmpago do Ídolo", "mortal", "altar", "magica", "Elétrico", 12, "TR DES",
      "Remover a coroa de bronze da cabeça da estátua sentada.",
      "Arcanismo / Investigação", "Aterrar o cetro da estátua no chão com fio de cobre antes de tocar a coroa.",
      "Descarga em cadeia salta até 3 alvos num raio de 6 m: dano Elétrico alto e aplica Abalado.",
      "Usar Mãos Mágicas ou gancho de madeira seca evita conduzir a descarga inicial.", "atordoado_leve"),

    mk(275, "Altar de Implosão Sônica", "mortal", "altar", "magica", "Trovejante", 12, "TR CON",
      "Quebrar o cristal ressonante no centro do altar para extrair sua essência.",
      "Arcanismo / Percepção", "Conjurar Silêncio sobre o altar antes de retirar ou quebrar o cristal.",
      "Detonação sônica em esfera de 9 m: dano Trovejante massivo, aplica Mudo e Ferimento Interno.",
      "Magia Silêncio anula completamente o dano Trovejante da armadilha!", "ferimento_int"),

    /* ========================================================================
       7. ESTRADAS, ACAMPAMENTOS & EXTERNO (#276–#288)
       ======================================================================== */
    mk(276, "Corda Esticada contra Cavaleiros", "incomodo", "externo", "mecanica", "Concussão", 8, "TR DES",
      "Galopar ou correr pela estrada estreita entre dois arbustos cerrados.",
      "Percepção / Sobrevivência", "Cortar a corda esticada à altura do peito (1,5 m) antes de passar.",
      "Derruba o cavaleiro da montaria com força: dano de Concussão, Caído e aplica Abalado.",
      "Cavalgar em passo lento ou enviar um batedor a pé revela a emboscada facilmente.", "atordoado_leve"),

    mk(277, "Fogueira Sabotada com Pólvora Oculta", "perigoso", "externo", "alquimica", "Fogo", 10, "TR DES",
      "Acender a pilha de lenha 'pronta' deixada em um acampamento abandonado.",
      "Sobrevivência / Investigação", "Revirar as cinzas e pedras antes de acender, removendo o saco de pólvora enterrado.",
      "A fogueira explode 1 rodada após acesa (esfera de 4,5 m): dano de Fogo, aplica Queimando e Visão Prejudicada.",
      "Sempre montar fogueira própria em terreno limpo evita o ardil.", "queimando"),

    mk(278, "Estrepes & Vidro em Vau de Riacho", "incomodo", "externo", "mecanica", "Perfurante", 6, "TR DES",
      "Cruzar o trecho raso do riacho a pé ou montado sem verificar o leito.",
      "Percepção / Sobrevivência", "Sondar o fundo com lança ou atravessar 10 m rio acima.",
      "Perfura botas e cascos na água turva: dano Perfurante, aplica Ensopado e Manco.",
      "Mover-se a metade do deslocamento permite escolher onde pisar com segurança.", "manco"),

    mk(279, "Carroça-Isca com Barris de Óleo", "perigoso", "externo", "alquimica", "Fogo", 10, "TR DES",
      "Abrir a lona da carroça tombada na estrada soltando a trava dos barris.",
      "Investigação / Percepção (cheiro de piche)", "Cortar a lona por cima com cuidado sem puxar a corda traseira.",
      "Barris rolam quebrando-se sobre a estrada (6 m) junto a mecha de sílex: aplica Inflamável e causa dano de Fogo.",
      "Observar marcas de botas recentes ao redor da carroça denuncia a emboscada.", "inflamavel"),

    mk(280, "Fosso de Caça de Estrada", "perigoso", "externo", "mecanica", "Perfurante", 10, "TR DES",
      "Atravessar o desvio improvisado na estrada de terra coberto por galhos e areia.",
      "Sobrevivência / Percepção", "Notar a terra recém-revolvida e contornar pelo mato lateral.",
      "Queda de 3 m sobre paus afiados: dano Perfurante, aplica Hemorragia e prende a roda de carroças.",
      "Um batedor testando o solo com cajado revela a borda oca de imediato.", "hemorragia"),

    mk(281, "Colmeia Arremessada por Contrapeso", "incomodo", "externo", "ambiental", "Veneno", 6, "TR CON",
      "Pisar no fio atravessado na entrada de uma clareira ou ruína de beira de estrada.",
      "Percepção / Natureza", "Soltar o peso de pedra amarrado ao galho sem balançar a colmeia.",
      "Colmeia cai estourando (esfera de 4,5 m): enxame furioso causa Veneno e aplica Visão Prejudicada por inchaço.",
      "Mergulhar em água ou acender tocha com folhas verdes dispersa as abelhas.", "visao_prej"),

    mk(282, "Avalanche Provocada em Desfiladeiro", "mortal", "externo", "ambiental", "Concussão", 12, "TR DES",
      "Atravessar o fundo do cânion quando o fio de vigia libera as rochas equilibradas no topo.",
      "Percepção / Sobrevivência", "Enviar escalador pela crista superior ou atravessar em silêncio rente ao paredão.",
      "Chuva de pedregulhos cobre 9×9 m: dano massivo de Concussão, terreno difícil e aplica Ferimento Interno.",
      "Abrigar-se em saliências do paredão concede Vantagem no Teste de Resistência.", "ferimento_int"),

    mk(283, "Cantil Envenenado em Cadáver Falso", "perigoso", "externo", "alquimica", "Veneno", 8, "TR CON",
      "Beber água ou vinho do cantil aparentemente intocado deixado na beira da estrada.",
      "Medicina / Kit de Venenos", "Testar o líquido com Kit de Venenos ou magia Purificar Alimentos.",
      "Toxina de ingestão rápida: dano de Veneno, aplica Envenenado por 1 hora e condição Mudo por 10 min.",
      "Desconfiar de suprimentos abertos em zona de bandidos evita o envenenamento.", "mudo"),

    mk(284, "Armadilha de Laço com Tronco Rebote", "perigoso", "externo", "mecanica", "Concussão", 10, "TR DES",
      "Mexer na mochila ou escudo brilhante pendurado num arbusto à margem da trilha.",
      "Percepção / Sobrevivência", "Cortar o pino de gatilho na base do arbusto antes de puxar a isca.",
      "Um galho tenso dispara com impacto lateral: dano de Concussão, empurra 3 m e aplica Membro Inutilizado (braço).",
      "Puxar a mochila com corda a 6 m aciona o tronco no vazio.", "membro_inut"),

    mk(285, "Mina Terrestre de Pólvora & Pregos", "perigoso", "externo", "alquimica", "Perfurante", 10, "TR DES",
      "Pisar na placa de ferro enterrada no acesso principal do acampamento inimigo.",
      "Percepção / Ferramentas de Ladrão", "Escavar delicadamente a borda e retirar a espoleta de fricção.",
      "Detonação de estilhaços (esfera de 4,5 m): dano Perfurante + Fogo, aplica Hemorragia e alerta todo o acampamento.",
      "Jogar uma pedra pesada à distância detona a mina com segurança.", "hemorragia"),

    mk(286, "Rede de Caçador de Recompensas", "incomodo", "externo", "mecanica", "Concussão", 6, "TR DES",
      "Entrar no celeiro ou cabana abandonada acionando o gatilho sob a porta.",
      "Percepção / Investigação", "Cortar as cordas suspensas nas vigas superiores usando arco ou escalada.",
      "Rede pesada com sinos cai sobre 4,5×4,5 m: alvo fica Impedido e derrubado Caído (alarme audível a 60 m).",
      "Armas Cortantes cortam a rede (CA 11, 12 PV) rapidamente.", null),

    mk(287, "Ponte de Tronco Serrada por Baixo", "perigoso", "externo", "mecanica", "Concussão", 8, "TR DES",
      "Cruzar o tronco deitado sobre o córrego rochoso sem inspecionar a face inferior.",
      "Sobrevivência / Percepção", "Ver a serragem fresca e atravessar vadeando o córrego ou com corda.",
      "O tronco parte-se ao meio jogando a vítima sobre pedras e água: dano de Concussão e aplica Ensopado.",
      "Atravessar engatinhando leve ou testar com peso evita a surpresa.", "ensopado"),

    mk(288, "Totem de Raio em Colina Exposta", "mortal", "externo", "magica", "Elétrico", 12, "TR DES",
      "Aproximar-se a 6 m da estaca de cobre cravada no cume durante tempo nublado.",
      "Arcanismo / Natureza", "Derrubar a estaca de longe com ataque à distância ou contornar pela encosta baixa.",
      "Atrai relâmpago atmosférico concentrado (cilindro de 4,5 m): dano Elétrico severo e aplica Vulnerável por 1 turno.",
      "Retirar armaduras metálicas ou contornar a 9 m de distância evita a descarga.", "vulneravel"),

    /* ========================================================================
       8. ALQUIMIA BÉLICA & ALTO PATAMAR (#289–#300)
       ======================================================================== */
    mk(289, "Aspersor de Névoa Vitriólica", "mortal", "corredor", "alquimica", "Ácido", 12, "TR CON",
      "Entrar no cofre principal sem girar a válvula de drenagem da antecâmara.",
      "Investigação / Kit de Alquimista", "Vedar os quatro aspersores do teto ou fechar a válvula mestre na parede externa.",
      "Nuvem densa de ácido vaporizado (cubo de 6 m): dano pesado de Ácido, aplica Visão Prejudicada e −1 Desgaste em armaduras.",
      "Proteção contra Ácido ou Lufada de Vento reduz drasticamente a duração.", "visao_prej"),

    mk(290, "Glifo de Ruptura Sanguínea", "mortal", "sala", "magica", "Necrótico", 12, "TR CON",
      "Pisar no círculo rúnico carmesim durante combate contra o senhor da masmorra.",
      "Arcanismo / Medicina", "Dissipar Magia (4º círculo+) ou cobrir a runa com sal/terra consagrada.",
      "Faz vasos romperem-se sob a pele (esfera de 4,5 m): dano Necrótico severo e aplica Hemorragia + Ferimento Interno.",
      "Qualquer magia de cura de 2º círculo+ encerra ambos os efeitos simultaneamente.", "hemorragia"),

    mk(291, "Mina de Fogo-Grego Aderente", "mortal", "porta", "alquimica", "Fogo", 12, "TR DES",
      "Destruir ou arrombar a porta reforçada com força bruta em vez de usar a chave.",
      "Investigação / Kit de Alquimista", "Desmontar o invólucro de cerâmica embutido na chapa metálica da porta.",
      "Espalha gel incendiário à prova d'água (cone de 6 m): dano massivo de Fogo, aplica Inflamável e Queimando (não apaga com água!).",
      "Sufocar as chamas com areia, terra ou cobertor grosso encerra o Queimando.", "queimando"),

    mk(292, "Câmara de Nulificação de Voz & Som", "perigoso", "torre_arcana", "magica", "Trovejante", 10, "TR CON",
      "Conjurar qualquer magia de 3º círculo ou superior dentro da sala de guarda.",
      "Arcanismo", "Dissipar Magia ou quebrar o diapasão de cristal suspenso no teto.",
      "O som implode sobre o conjurador: dano Trovejante, quebra Concentração e aplica condição Mudo por 1 minuto.",
      "Magias sem componente Verbal ou Metamagia Sutil ignoram o gatilho.", "mudo"),

    mk(293, "Bateria de Bestas de Repetição (6 Virotes)", "mortal", "corredor", "mecanica", "Perfurante", 12, "Ataque",
      "Cruzar o salão central sem apresentar o salvo-conduto na fenda da coluna.",
      "Percepção / Ferramentas de Funileiro", "Travar a caixa de mola lateral com Ferramentas de Ladrão ou destruir o visor.",
      "Dispara rajada contínua em linha de 15 m: dano Perfurante pesado e aplica Membro Inutilizado em acerto alto.",
      "Cobertura total atrás dos pilares laterais bloqueia completamente a linha de fogo.", "membro_inut"),

    mk(294, "Vórtice de Gelo Líquido Alquímico", "mortal", "bau", "alquimica", "Frio", 12, "TR CON",
      "Abrir o cofre de aço branco sem aquecer os dois pinos laterais simultaneamente.",
      "Kit de Alquimista / Investigação", "Aquece os pinos com tocha ou despressuriza a cápsula traseira.",
      "Libera líquido criogênico em esfera de 4,5 m: dano severo de Frio, aplica Ensopado, Manco e congela fechaduras.",
      "Resistência a Frio ou Fogo contínuo impede o congelamento dos pés.", "manco"),

    mk(295, "Prisão de Estase Relâmpago", "mortal", "sala", "magica", "Elétrico", 12, "TR DES",
      "Atravessar o centro da câmara do tesouro sem desligar os dois postes de latão.",
      "Arcanismo / Investigação", "Dissipar Magia ou quebrar os isoladores de vidro na base de um dos postes.",
      "Cria gaiola de arcos elétricos (3×3 m): dano Elétrico brutal, Impedido por 1 turno e aplica Abalado.",
      "Teleporte ou arma de alcance que quebre o isolador desfaz a gaiola.", "atordoado_leve"),

    mk(296, "Pó de Fragilidade Estrutural", "perigoso", "cidade_esgoto", "alquimica", "Ácido", 10, "TR DES",
      "Pisar na fole oculta na entrada do arsenal inimigo.",
      "Investigação / Kit de Alquimista", "Bloquear os bocais no teto ou atravessar sem tocar o centro do piso.",
      "Nuvem cinza-metálica (esfera de 4,5 m): dano de Ácido e força 2 Testes de Dureza imediatos em armas/armaduras não mágicas.",
      "Equipamentos mágicos e materiais de Tier A/S têm Vantagem no Teste de Dureza.", null),

    mk(297, "Esfera de Implosão Gravitacional", "mortal", "planar_covil", "magica", "Energia", 12, "TR FOR",
      "Tocar o artefato flutuante sem neutralizar o anel de prata ao seu redor.",
      "Arcanismo", "Dissipar Magia (5º círculo+) ou deslizar três cunhas de prata sobre o anel.",
      "Puxa todas as criaturas a 6 m para o centro com choque esmagador: dano de Energia, Caído e Ferimento Interno.",
      "Movimentação Livre ou Teleporte como reação escapa do colapso.", "ferimento_int"),

    mk(298, "Chuva de Dardos de Veneno Paralítico", "mortal", "ponte_fosso", "alquimica", "Veneno", 12, "TR CON",
      "Atingir o meio da ponte cerimonial acionando as estátuas das balaustradas.",
      "Percepção / Kit de Venenos", "Desativar o pedal sob a sétima pedra ou proteger-se com Muralha de Vento.",
      "Nuvem de agulhas tóxicas (faixa de 6×3 m): dano de Veneno severo, Envenenado e aplica Membro Inutilizado.",
      "Muralha de Vento ou cobertura total com escudos de torre concede sucesso automático.", "membro_inut"),

    mk(299, "Lente Solar de Purgação", "mortal", "altar", "magica", "Radiante", 12, "TR DES",
      "Entrar no santuário sem portar o medalhão do sol ou conjurar Escuridão.",
      "Arcanismo / Religião", "Cobrir a lente no teto ou projetar Escuridão mágica sobre o feixe.",
      "Coluna incandescente (cilindro de 3 m): dano Radiante extremo, aplica Visão Prejudicada e Queimando.",
      "Espelho de prata polida pode refletir parte do feixe reduzindo o dano à metade.", "queimando"),

    mk(300, "Selo Cataclísmico do Cofre Imperial", "mortal", "bau", "magica", "Energia", 12, "TR CON",
      "Tentar abrir o cofre lendário sem as três chaves de sinete na ordem correta.",
      "Arcanismo / Investigação", "Dissipar Magia (5º círculo+) combinado com Ferramentas de Ladrão no tambor triplo.",
      "Explosão arcana em esfera de 9 m: dano extremo de Energia, empurra 6 m, derruba Caído e aplica Vulnerável.",
      "Esfera Resiliente ou cobertura atrás de parede de pedra espessa protege o grupo fora do cofre.", "vulneravel")
  ];

  reg.registerTraps(TRAPS_LOTE_03, {
    packId: "armadilhas_lote_03_taticas",
    label: "Lote 03 — 100 Armadilhas Táticas (#201–#300)",
    source: "Livro da Alma v7.0 (Táticas)"
  });
})(window);
