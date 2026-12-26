/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.7: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 07 (Espelho dos Planos até Fogo Negro — 46 Itens)
   Arquivo: data/itens-magicos/trevas-lote-07.js
   Dependência: data/itens-magicos/registro-itens-magicos.js
   Padrão de Conversão D&D 5.5e (Priority 3 — Zero Duplicatas vs DMG/Poções):
     - Fusão de lore original (Trevas/Arkanum) + mecânicas limpas de D&D 5.5e
     - 100% com `unidentifiedName` e `surfaceDesc` (Zero-Spoiler obrigatório)
     - Raridades e preços calibrados à economia oficial do Livro da Alma
   ============================================================================ */

(function (global) {
  "use strict";

  function trv(cfg) {
    return Object.assign({
      source: "Trevas/Arkanum",
      priority: 3,
      packId: "trevas_lote_07",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.5
    }, cfg);
  }

  const TREVAS_LOTE_07 = [
    /* ===================== ESPELHOS (PARTE 2), ESPINHO, MACACOS & EXCALIBUR ===================== */
    trv({
      id: "trv_espelho_planos",
      name: "Espelho dos Planos (Rede Continental)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      valuePo: 28000,
      weightKg: 15,
      unidentifiedName: "Espelho Alto de Moldura Rúnica Sem Par Visível",
      surfaceDesc: "Espelho de corpo inteiro gravado com coordenadas geográficas em prata; sua superfície ondula ao som de palavras antigas.",
      effect: "Forjado em grupos de 2 a 6 espelhos vinculados no mesmo continente (quase sempre encontrado isolado, exigindo descobrir onde estão os pares). Ação (1×/amanhecer): ao pronunciar a palavra de comando de um espelho-irmão, a superfície vira um portal de 1 rodada permitindo que 1 criatura atravesse em segurança e saia diretamente pelo espelho conectado."
    }),
    trv({
      id: "trv_espelho_duplicador",
      name: "Espelho Duplicador",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 2800,
      weightKg: 8,
      unidentifiedName: "Espelho Oval de Moldura Dupla de Bronze",
      surfaceDesc: "Espelho espesso cujo reflexo parece saltar levemente para fora da moldura quando iluminado de frente.",
      effect: "Ação (1× a cada 7 dias): posicione um objeto mundano de até 5 kg diante do espelho e recite o comando — a imagem materializa-se e é expelida como uma cópia física permanente. RESTRIÇÕES: não copia propriedades mágicas nem reproduz moedas, gemas ou joias de alto valor com fidelidade (qualquer comprador nota imperfeições na cópia com Sabedoria — Percepção CD 10)."
    }),
    trv({
      id: "trv_espelho_portal",
      name: "Espelho Portal de Fuga",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 24000,
      weightKg: 18,
      unidentifiedName: "Espelho Real de Corpo Inteiro com Selos de Viagem",
      surfaceDesc: "Baseado no lendário espelho de fuga presenteado a um rei sitiado; reflete um cenário distinto por uma fração de segundo.",
      effect: "Instalado em um aposento e sintonizado a 1 destino seguro fixo no mesmo continente (até 10 km de distância). Ação (1×/amanhecer): postando-se sozinho diante do espelho e proferindo a senha, abre-se um portal de 1 rodada diretamente para o refúgio pré-estabelecido, fechando-se logo após a passagem sem deixar rastro mágico."
    }),
    trv({
      id: "trv_espelhos_tudo_veem",
      name: "Espelhos que Tudo Veem (Par)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 3200,
      weightKg: 2,
      unidentifiedName: "Par de Espelhos Idênticos de Moldura Combinando",
      surfaceDesc: "Dois espelhos de bolso ou parede encantados em conjunto que exibem cenas diferentes do local onde estão.",
      effect: "Sempre que ativados (contínuos ou sob comando verbal na variante discreta), cada espelho exibe em tempo real exatamente o que o espelho-irmão está refletindo — funcionando como vigilância visual à distância sem limite em terra firme (o vínculo é interrompido se separados por mais de 1 km de água ou por planos diferentes)."
    }),
    trv({
      id: "trv_espinho_sono",
      name: "Espinho do Sono (Conjunto com 3)",
      rarity: "Raro",
      itemType: "Munição",
      themes: ["implements", "armaments"],
      valuePo: 1200,
      weightKg: 0.15,
      isConsumable: true,
      unidentifiedName: "Três Virotes ou Dardos Negros de Ponta Fosca",
      surfaceDesc: "Munição delgada para besta ou zarabatana cujo gume exala leve perfume adocicado de papoula.",
      effect: "Munição mágica consumível (sem bônus de ataque). Ao atingir uma criatura viva, além do dano normal da arma, o alvo deve passar em um TR de Constituição CD 16 ou cai Inconsciente em sono profundo mágico por 1 hora — imune a ruídos ou sacudidas (apenas Dissipar Magia, Restauração Menor ou sofrer dano equivalente a metade dos PV atuais desperta a vítima antes do fim)."
    }),
    trv({
      id: "trv_estatueta_macacos",
      name: "Estatueta dos Três Macacos Sábios",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 3600,
      weightKg: 0.8,
      unidentifiedName: "Escultura de Três Macacos Cobrindo Olhos, Ouvidos e Boca",
      surfaceDesc: "Três macacos esculpidos lado a lado sobre uma base gravada com o lema antigo da prudência.",
      effect: "Ação (1×/amanhecer): toque um dos três macacos para liberar seu efeito em um raio de 9 metros centrado na estatueta por até 10 minutos (Concentração): (1) Olhos — cria Escuridão Mágica (o portador enxerga normalmente em tons de cinza dentro dela); (2) Ouvidos — dispara pulso sônico forçando cada criatura (exceto você) a passar em TR CON CD 15 ou ficar Surda por 1 minuto; (3) Boca — cria esfera da magia Silêncio."
    }),
    trv({
      id: "trv_excalibur",
      name: "Excalibur (Kaledfwich & Bainha de Avalon)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por criatura Leal e Boa em causa justa",
      valuePo: 0,
      weightKg: 2,
      magicBonus: 3,
      unidentifiedName: "Espada Longa Feérica em Bainha Dourada Imaculada",
      surfaceDesc: "Forjada em Arcádia pela Dama do Lago; irradia autoridade serena e brilho solar ao ser desembainhada.",
      effect: "ARTEFATO LENDÁRIO. Espada Longa +3 (+2 na CA) que causa +1d6 de dano Radiante (+2d6 contra criaturas sensíveis à luz solar/Trevas) e concede Vantagem em manobras de Desarmar. A BAINHA: enquanto Excalibur permanecer embainhada em sua cintura, você recebe Imunidade a dano Cortante, Perfurante e Concussão de armas (mágicas ou não; não protege contra elementos ou magias) e irradia Aura de Coragem em 9 m (aliados imunes a Amedrontado). CÓDIGO REAL: retorna à bainha se o inimigo se render e parte-se ao meio se empunhada em causa injusta."
    }),

    /* ===================== FACAS MÁGICAS (F) ===================== */
    trv({
      id: "trv_faca_agni",
      name: "Faca AGNI (Adaga de Sacrifício)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 120000,
      weightKg: 0.5,
      magicBonus: 2,
      unidentifiedName: "Adaga de Prata Ondulada com Cabo de Escamas de Dragão",
      surfaceDesc: "Uma das apenas sete adagas encantadas pelos sacerdotes Majora Barthalo da seita AGNI; vibra perto de vampiros.",
      effect: "Adaga mágica de prata +2 (+2d6 Radiante contra Vampiros, Corruptores e Avatares). ANIQUILAÇÃO DE ESSÊNCIA: se esta adaga desferir o golpe fatal (0 PV) contra um Vampiro, Demônio menor ou Avatar divino/infernal, sua essência vital é pulverizada — destruindo definitivamente vampiros/demônios menores e impedindo Avatares de reformarem seus corpos no Plano Material por 21 anos (7.777 dias). Os líderes da AGNI sempre sentem a localização das sete facas."
    }),
    trv({
      id: "trv_faca_conselheira",
      name: "Faca Conselheira",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 300,
      weightKg: 0.3,
      unidentifiedName: "Faca Ornamentada de Lâmina Extremamente Delgada",
      surfaceDesc: "Fina demais para combate contra armaduras, perfeitamente equilibrada no centro para girar sobre mesas ou pedras.",
      effect: "1×/amanhecer (Ação): o grupo senta-se em roda expondo uma tarefa, escolha ou missão difícil e gira a faca no centro. A ponta para apontando exatamente o integrante mais apto para conduzir a tarefa (a critério do Mestre), concedendo a essa pessoa Vantagem no primeiro teste decisivo ligado àquela missão nas próximas 24 horas. Variante Rara (Verdadeira Faca Conselheira): senciente telepática com sabedoria de conselheira."
    }),
    trv({
      id: "trv_faca_dalila",
      name: "Faca de Dalila",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 110000,
      weightKg: 0.5,
      magicBonus: 2,
      unidentifiedName: "Faca Simples de Aço com Marca Escura de Braseiro",
      surfaceDesc: "Impregnada com resquícios do poder divino de Sansão após traí-lo; afunda facilmente em pedra sólida como se fosse manteiga.",
      effect: "Adaga mágica +2 (Arremesso 6/18 m). Sua lâmina corta sem esforço através de pedra, madeira e metal não-mágico de até 20 cm de espessura (dano dobrado contra objetos e estruturas; ignora Resistência física). FORÇA DE SANSÃO: enquanto você estiver empunhando esta faca, seu valor de Força torna-se 20 (+5) para absolutamente qualquer ataque, teste de Atletismo ou esforço físico que realizar."
    }),
    trv({
      id: "trv_faca_passagens_secretas",
      name: "Faca de Encontrar Passagens Secretas",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["implements"],
      valuePo: 350,
      weightKg: 0.4,
      unidentifiedName: "Faca de Aço Polido com Ponta Magnética",
      surfaceDesc: "Sem bônus de combate, mas sua lâmina puxa discretamente em direção a juntas ocultas em paredes de pedra.",
      effect: "Adaga mágica (sem bônus de ataque/dano). Ação: dentro de masmorras ou edificações, ao deslizar a lâmina próxima às paredes ou pisos (alcance 1,5 m), a faca é atraída automaticamente para qualquer porta secreta, parede falsa ou fundo falso, contornando exatamente o formato e as dimensões da abertura (não revela qual alavanca ou gatilho abre a passagem)."
    }),
    trv({
      id: "trv_faca_inquisidor",
      name: "Faca do Inquisidor",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 3800,
      weightKg: 0.5,
      magicBonus: 1,
      unidentifiedName: "Adaga de Cristal Translúcido com Cabo de Carvalho Centenário",
      surfaceDesc: "Forjada pelas alas de combate da Inquisição para neutralizar conjuradores resistentes à prisão.",
      effect: "Adaga mágica +1. DRENO ARCANO: sempre que você acertar uma criatura conjuradora com esta adaga, a vítima sente um choque frio e deve passar em um TR de Constituição CD 15 ou perde imediatamente 1 Espaço de Magia disponível (do menor círculo até o 3º, que se dissipa no ar; em conjuradores inatos, perde 1 uso diário de magia). Exemplares raros forjados com pó de Hadjar drenam também habilidades de Celestiais."
    }),
    trv({
      id: "trv_faca_ranger",
      name: "Faca do Ranger",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["implements", "armaments"],
      valuePo: 400,
      weightKg: 0.4,
      magicBonus: 1,
      unidentifiedName: "Faca de Caça em Madeira Endurecida ou Aço Fosco",
      surfaceDesc: "Encantada com ervas silvestres; sua ponta parece inclinar-se levemente de volta para a entrada da mata.",
      effect: "Adaga/Faca mágica +1. Enquanto você a portar em florestas, selvas ou áreas selvagens, você sempre conhece exatamente a trilha de retorno ao ponto de início da jornada, não pode se perder por meios não-mágicos e tem Vantagem em testes de Sabedoria (Sobrevivência) para rastrear ou refazer caminhos."
    }),
    trv({
      id: "trv_facas_jinsu",
      name: "Faca Jin-Su",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments"],
      attunement: true,
      valuePo: 32000,
      weightKg: 0.4,
      magicBonus: 3,
      unidentifiedName: "Adaga Coreana Esguia de Acabamento Impecável",
      surfaceDesc: "Uma das doze lâminas forjadas no século XI por Jin-Sun-Tang para as filhas do general Uh-Kwen-Kwon.",
      effect: "Adaga mágica +3 (Acuidade, Leve, Arremesso 6/18 m). Seu fio extraordinário corta através de qualquer material NÃO-MÁGICO como se fosse papel: ignora Resistência a Cortante/Perfurante, causa dano máximo contra objetos mundanos (correntes, grades, cordas, escudos comuns) e concede +2 adicional nas jogadas de ataque contra oponentes vestindo armaduras não-mágicas."
    }),
    trv({
      id: "trv_faca_satanista",
      name: "Faca Satanista (Lâmina Anti-Celestial)",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      valuePo: 3200,
      weightKg: 0.5,
      magicBonus: 2,
      unidentifiedName: "Adaga de Aço Escurecido com Sulco Rubro",
      surfaceDesc: "Lâmina sombria e afiada que deixa cicatrizes ardentes sobre seres de luz pura.",
      effect: "Adaga mágica +2. Contra Celestiais e Anjos, causa +1d6 de dano Necrótico extra e seus ferimentos resistem à cura: qualquer dano infligido por esta faca em um Celestial não pode ser recuperado por regeneração natural nem magias de cura abaixo do 6º círculo por 72 horas (3 dias)."
    }),

    /* ===================== FEIJÕES, FERRADURAS, FERRAMENTAS & FERRUGEM ===================== */
    trv({
      id: "trv_feijoes_magicos",
      name: "Feijões Mágicos (Trio)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 12000,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Três Grãos de Feijão Grandes e Iridescentes",
      surfaceDesc: "Sempre encontrados em trio; pulsam discretamente quando tocados por terra úmida.",
      effect: "Ação (consumível ao plantar em solo fértil): plantar 1 grão gera um pé de feijão produtivo (dobro da colheita comum); plantar 2 gera uma lavoura inteira em 24h; plantar TODOS OS 3 JUNTOS faz brotar em 1 minuto um pé de feijão colossal que rasga as nuvens (dura 24 horas), servindo como escada/portal físico para Jotunheim (reino dos Gigantes) ou para um castelo abandonado ou habitado acima das nuvens."
    }),
    trv({
      id: "trv_ferraduras_velocidade",
      name: "Ferraduras da Velocidade (Jogo de 4)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 3200,
      weightKg: 4,
      unidentifiedName: "Quatro Ferraduras Leves de Ferro Escuro",
      surfaceDesc: "Forjadas em Ferro de Dite polido; ressoam como trovões suaves quando batem contra pedra.",
      effect: "Quando pregadas nas quatro patas de um cavalo ou montaria equina, DOBRAM seu deslocamento de caminhada e galope (Cavalo de Guerra passa de 18 m para 36 m!) por até 10 horas por dia. Após 10 horas de uso, desligam-se precisando de 12 horas de repouso para recarregar."
    }),
    trv({
      id: "trv_ferraduras_forca",
      name: "Ferraduras de Força (Jogo de 4)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "armaments"],
      valuePo: 400,
      weightKg: 5,
      unidentifiedName: "Quatro Ferraduras Pesadas de Bronze Reforçado",
      surfaceDesc: "Ferraduras grossas gravadas com runas de carga que firmam os cascos da montaria no solo.",
      effect: "Enquanto calçadas em uma montaria equina, aumentam a Força do animal em +4 (até o máximo de 24), dobram sua capacidade de carga e tração de carroças e concedem +2 nas jogadas de dano dos ataques de Cascos da montaria."
    }),
    trv({
      id: "trv_ferraduras_resistencia",
      name: "Ferraduras de Resistência (Jogo de 4)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 2400,
      weightKg: 4,
      unidentifiedName: "Quatro Ferraduras Lisas Sem Furos de Prego",
      surfaceDesc: "Ferraduras prateadas que se ajustam magneticamente aos cascos da montaria sem precisar de cravos.",
      effect: "Ação: encaixam-se automaticamente nos cascos de uma montaria (soltando-se com a palavra de comando). Permitem ao cavalo cavalgar em ritmo rápido por até 48 horas consecutivas sem precisar dormir, comer, beber ou sofrer qualquer nível de Exaustão. Após 48 horas de marcha contínua, precisam de 24 horas de descanso para recarregar."
    }),
    trv({
      id: "trv_ferraduras_zephyr",
      name: "Ferraduras do Zéfiro (Obra de Hefesto)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 20000,
      weightKg: 3.5,
      unidentifiedName: "Quatro Ferraduras Aladas de Bronze Celeste",
      surfaceDesc: "Modeladas sobre a obra de Hefesto para os corcéis de Ares e Atena; deixam pequenas faíscas no ar atrás dos cascos.",
      effect: "Quando calçadas em uma montaria equina, permitem ao animal galopar em velocidade plena sobre água corrente, lagos, neve fofa, pântanos, lama e areia movediça sem jamais afundar (ignorando todo terreno difícil natural) e deixando um leve rastro cintilante temporário atrás das patas."
    }),
    trv({
      id: "trv_ferramentas_magicas_gnomos",
      name: "Ferramentas Mágicas dos Gnomos",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      attunement: true,
      valuePo: 3000,
      weightKg: 0.5,
      unidentifiedName: "Estojo de Ferramentas Finas com Runas Gnômicas",
      surfaceDesc: "Conjunto compacto de gazuas, chaves e pinças de precisão extrema originalmente feitas para reparos delicados.",
      effect: "Funciona como Ferramentas de Ladrão e Ferramentas de Funileiro mágicas que concedem +2 nos testes para abrir fechaduras, desarmar armadilhas e consertar mecanismos, realizando o trabalho na metade do tempo normal. Além disso, abafam automaticamente todo ruído metálico em 1,5 m ao redor e vibram suavemente se houver inimigos se aproximando a até 9 m."
    }),
    trv({
      id: "trv_ferramentas_artifice_autonomas",
      name: "Ferramentas Autônomas do Artífice",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 2600,
      weightKg: 2,
      unidentifiedName: "Estojo de Ofício com Cabos Gravados em Espiral",
      surfaceDesc: "Criadas por magos aposentados que se tornaram artesãos; os cabos tremem ansiosos por continuar o serviço.",
      effect: "Vinculado a 1 conjunto de Ferramentas de Artesão (Ferreiro, Carpinteiro, Coureiro, Joalheiro, Cozinheiro, Alquimista, Costureiro ou Escriba). 1×/dia: após você trabalhar manualmente com estas ferramentas por até 8 horas, pode comandá-las a continuarem trabalhando sozinhas pelo mesmo período usando exatamente sua proficiência, bônus e estilo — dobrando na prática seu progresso diário em qualquer produção de bancada ou oficina."
    }),
    trv({
      id: "trv_ferrugem_magica",
      name: "Pó de Ferrugem Mágica",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 180,
      weightKg: 0.1,
      isConsumable: true,
      unidentifiedName: "Pequeno Frasco de Pó Avermelhado Áspero",
      surfaceDesc: "Aparenta ser um punhado comum de ferrugem raspada, guardado em recipiente de vidro ou madeira.",
      effect: "Ação (consumível): espalhado sobre qualquer objeto NÃO-MÁGICO de metal comum (ferro, aço, bronze, alumínio ou chumbo — até 10 kg, como fechaduras, grades, correntes, armas ou escudos), corrói e desfaz completamente o metal em ferrugem quebradiça em 1 minuto (em combate contra equipamento inimigo, aplica −1 de Desgaste por rodada até destruí-lo; não afeta ouro, prata nem platina)."
    }),
    trv({
      id: "trv_ferrugem_mistica",
      name: "Pó de Ferrugem Mística",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      valuePo: 12000,
      weightKg: 0.1,
      isConsumable: true,
      unidentifiedName: "Frasco de Pó Ferruginoso com Fagulhas Violetas",
      surfaceDesc: "Versão terrível e rara da Ferrugem Mágica cujo odor metálico faz armas encantadas próximas vibrarem em alerta.",
      effect: "Ação (consumível): aplicada sobre um Item Mágico metálico (não Artefato; se empunhado por inimigo, exige ataque corpo a corpo de toque e o portador faz TR de Carisma CD 17). Se falhar, a corrosão mística devora o metal e os encantamentos simultaneamente: o item perde 1 ponto de bônus (ou 1 carga/poder) por rodada até se desfazer em pó inútil ao fim de 1 minuto (Dissipar Magia de 5º+ interrompe o processo antes da destruição)."
    }),

    /* ===================== FIVELA & FLAUTAS ===================== */
    trv({
      id: "trv_fivela_italiana",
      name: "Fivela Italiana",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["armaments", "implements"],
      valuePo: 350,
      weightKg: 0.4,
      magicBonus: 1,
      unidentifiedName: "Fivela Elegante de Cinto com Gravações Quase Invisíveis",
      surfaceDesc: "Adapta-se a qualquer cinto de couro; apenas um exame atento (Investigação CD 17) nota pequenas runas de combate.",
      effect: "Um dos melhores disfarces para entrar armado em cortes ou banquetes. Ação Bônus: ao soltar o cinto, segurá-lo pela ponta oposta e proferir o comando, a fivela emite um brilho tênue no escuro e atua como um Mangual mágico +1 (1d8 + 1 + FOR/DES Concussão, propriedade Acuidade). Não concede bônus defensivo."
    }),
    trv({
      id: "trv_flauta_fadas",
      name: "Flauta das Fadas",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      attunement: true,
      valuePo: 2800,
      weightKg: 0.3,
      unidentifiedName: "Flauta de Madeira de Carvalho Esculpida com Folhas",
      surfaceDesc: "Feita de carvalho de Arcádia; suas notas agudas soam límpidas para mortais mas dolorosas para fadas hostis.",
      effect: "Funciona apenas no Plano Material. Ação (mantida com Concentração enquanto continuar tocando): cria uma aura sonora de 15 metros de raio que repele criaturas do tipo Fada com intenções hostis. Qualquer Fada hostil que tente entrar ou comece seu turno dentro do raio deve passar em um TR de Sabedoria CD 15 ou sofre 2d6 de dano Psíquico e fica impedida de se aproximar do flautista naquele turno."
    }),
    trv({
      id: "trv_flauta_serpentes",
      name: "Flauta das Serpentes",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 380,
      weightKg: 0.3,
      unidentifiedName: "Flauta Oriental de Boca Larga com Escamas Pintadas",
      surfaceDesc: "Desenvolvida nos Reinos Árabes; produz melodias sinuosas que hipnotizam répteis ao redor.",
      effect: "Ação (mantida gastando Ação Bônus a cada turno para continuar tocando): escolha 1 serpente (Besta de ND até 2) visível a até 24 metros. A cobra faz TR de Sabedoria CD 14 ou fica Enfeitiçada e sob seu controle completo (como Dominar Besta), podendo atacar, vigiar ou abrir caminho enquanto permanecer a até 24 m e a música continuar."
    }),
    trv({
      id: "trv_flauta_hammelin",
      name: "Flauta de Hammelin",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 0.4,
      unidentifiedName: "Flauta Antiga de Madeira Clara com Marcas de Dentes",
      surfaceDesc: "Instrumento lendário do Flautista de Hammelin; seu som viaja contra o vento com clareza sobrenatural.",
      effect: "ARTEFATO LENDÁRIO. Ação (1×/amanhecer, alcance de até 1 quilômetro enquanto o usuário continuar tocando): você escolhe comandar TODOS os ratos (incluindo Enxames de Ratos e Ratos Gigantes) OU todas as crianças pequenas (até 6 anos) nascidas no assentamento local. Alvos afetados fazem TR de Sabedoria CD 20; em falha, seguem a música em transe absoluto obedecendo qualquer ordem do flautista."
    }),
    trv({
      id: "trv_flauta_inacius",
      name: "Flauta de Inacius (Escola de Pyros)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      attunement: true,
      valuePo: 24000,
      weightKg: 0.4,
      unidentifiedName: "Flauta de Bronze Escurecido com Furos em Forma de Chama",
      surfaceDesc: "Obra-prima defensiva que rendeu ao mago Inacius o título de Ignem Praetor ad Balor na Escola de Pyros.",
      effect: "2 cargas (recupera todas ao amanhecer): Ação (Concentração por até 1 minuto), gastando 1 carga e tocando a flauta, você ergue uma muralha circular de chamas opacas ao seu redor (raio de 4,5 m, móvel ou fixa). A parede bloqueia linha de visão, causa 4d6 de dano de Fogo a qualquer inimigo que a atravesse (TR DES CD 16 metade) e protege quem está no interior — concedendo Vantagem em TR contra magias externas e reduzindo em 3d6 todo dano mágico disparado de fora para dentro!"
    }),
    trv({
      id: "trv_flauta_orpheus",
      name: "Flauta de Orpheus (As Nove Musas)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: "Requer Sintonização por Bardo ou criatura proficiente em Flauta",
      valuePo: 0,
      weightKg: 0.4,
      unidentifiedName: "Flauta Clássica Grega de Nove Furos Dourados",
      surfaceDesc: "Cada um dos nove furos é dedicado a uma das Musas; até árvores e feras inclinam-se em silêncio diante de suas notas.",
      effect: "ARTEFATO MITOLÓGICO. Enquanto tocada: (1) Acalma tempestades e ventos marinhos em 1,5 km; (2) 3×/amanhecer (Ação): conjura Acalmar Emoções em Massa (CD 20), Sono Místico (afeta 1 criatura ou guardião poderoso como Cérbero — TR SAB CD 20 ou adormece por 10 min) ou encerra temporariamente fome, sede e torturas de criaturas num raio de 18 m; (3) Concede Vantagem absoluta em Atuação e Persuasão até mesmo perante entidades do Submundo."
    }),
    trv({
      id: "trv_flauta_ossos",
      name: "Flauta de Ossos",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 26000,
      weightKg: 0.3,
      unidentifiedName: "Flauta Esculpida em Fêmur Humano com Runas Negras",
      surfaceDesc: "Instrumento profano que emite um lamento agudo capaz de fazer a terra de túmulos antigos tremer.",
      effect: "Ação (1× a cada 7 dias, tocada à noite em cemitérios ou campos de batalha): desperta 2d6 + 6 mortos-vivos (Esqueletos, Zumbis ou até 2 Carniçais) das covas próximas, que servem sob seu controle absoluto até o raiar do sol, quando desabam novamente em ossos. ESTIGMA: consta nas listas proibidas de ordens sagradas — Paladinos, Clérigos, Druidas e Bardos tentarão destruí-la imediatamente."
    }),

    /* ===================== FLECHAS MÁGICAS (F) ===================== */
    trv({
      id: "trv_flecha_antimagica",
      name: "Flecha Anti-Mágica",
      rarity: "Raro",
      itemType: "Munição",
      themes: ["armaments", "arcana"],
      valuePo: 1000,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Flecha de Ferro Frio com Ponta de Quartzo Fosco",
      surfaceDesc: "Munição pesada cuja ponta abafa pequenas centelhas arcanas quando segurada próxima a anéis mágicos.",
      effect: "Munição mágica consumível (+1 ataque). Quando disparada contra um efeito mágico contínuo (Muralha, Névoa, Glifo) ou contra uma criatura sob efeitos mágicos, além de causar dano normal na criatura, dispara automaticamente Dissipar Magia (5º círculo; teste de +5 para 6º+ círculo) anulando 1 magia ativa no alvo ou área."
    }),
    trv({
      id: "trv_flecha_afundar_navios",
      name: "Flecha de Afundar Navios",
      rarity: "Muito Raro",
      itemType: "Munição",
      themes: ["armaments"],
      valuePo: 12000,
      weightKg: 0.1,
      isConsumable: true,
      unidentifiedName: "Flecha Comum de Madeira Escura Pesada na Ponta",
      surfaceDesc: "Indistinguível de uma flecha comum até atingir tábuas navais, onde explode em fendas irreparáveis.",
      effect: "Munição única (consumida no disparo). Quando disparada contra o casco de qualquer embarcação não-artefato (até galeões e fragatas), abre magicamente uma brecha estrutural abaixo da linha d'água que nenhuma bomba ou reparo mundano consegue conter — fazendo o navio afundar inevitavelmente em 1d4 + 2 minutos (3d6 rodadas em combate naval)."
    }),
    trv({
      id: "trv_flecha_aniquilacao",
      name: "Flecha de Aniquilação (Pacote com 3)",
      rarity: "Muito Raro",
      itemType: "Munição",
      themes: ["armaments"],
      valuePo: 10000,
      weightKg: 0.15,
      isConsumable: true,
      unidentifiedName: "Três Flechas Gravadas com Nome de Criatura",
      surfaceDesc: "Munições de ponta negra e emplumagem rubra forjadas especificamente para abater uma única raça monstruosa.",
      effect: "Sintonizadas a 1 tipo específico de criatura (definido pelo Mestre: ex. Dragões, Vampiros, Demônios ou Gigantes). Munição mágica +2 (consumida após acerto): contra a criatura escolhida, causa +6d6 de dano Perfurante/Energia adicional e ignora todas as Resistências a dano físico e proteções mágicas redutoras de dano."
    }),
    trv({
      id: "trv_flecha_encantar",
      name: "Flecha de Encantar (Armazenadora)",
      rarity: "Incomum",
      itemType: "Munição",
      themes: ["arcana", "armaments"],
      valuePo: 200,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Flecha de Ponta Arredondada com Gema Encaixada",
      surfaceDesc: "Sem lâmina perfurante; sua ponta abriga um pequeno cristal oco pronto para receber energia mágica.",
      effect: "Um conjurador pode armazenar 1 magia de até 3º círculo (de alvo único ou área) na gema (gastando o espaço de magia). Quando disparada por qualquer arqueiro, não causa dano físico, mas se acertar o alvo ou ponto escolhido, a gema estilhaça-se liberando imediatamente a magia armazenada centrada no ponto de impacto (se errar, tanto a flecha quanto a magia são perdidas)."
    }),
    trv({
      id: "trv_flecha_gancho_fio",
      name: "Flecha de Gancho e Fio",
      rarity: "Comum",
      itemType: "Munição",
      themes: ["implements", "armaments"],
      valuePo: 50,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Flecha com Ponta em Arpéu e Fio de 1 Metro",
      surfaceDesc: "Munição utilitária muito usada por invasores de muralhas; traz um cordão fino amarrado à base da haste.",
      effect: "Antes de disparar (alcance até 36 m contra objeto inanimado sólido), amarre a ponta do fio a um ponto firme. Durante o voo, o fio se estica magicamente acompanhando a flecha; ao cravar o gancho no destino, o fio engrossa instantaneamente em uma corda resistente capaz de suportar até 250 kg (permitindo escalada ou tirolesa imediata; efeito de uso único)."
    }),
    trv({
      id: "trv_flecha_cupido",
      name: "Flecha do Cupido (Relíquia de Eros)",
      rarity: "Lendário",
      itemType: "Munição",
      themes: ["relics", "arcana"],
      valuePo: 50000,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Flecha Dourada com Ponta em Coração e Plumas Brancas",
      surfaceDesc: "Forjada pelo Querubim Eros e roubada por malfeitores; emite calor suave e leve perfume floral.",
      effect: "Munição única que não causa dano e ACERTA AUTOMATICAMENTE qualquer criatura viva dentro do seu campo de visão (ignora CA e cobertura parcial). A vítima faz TR de Sabedoria CD 20; se falhar, apaixona-se perdidamente (Enfeitiçada permanentemente) pela primeira pessoa compatível que olhar — encanto irreversível salvo por Desejo, Remover Maldição de 7º+ círculo ou intervenção divina."
    }),
    trv({
      id: "trv_flecha_mensageira",
      name: "Flecha Mensageira",
      rarity: "Incomum",
      itemType: "Munição",
      themes: ["implements"],
      valuePo: 150,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Flecha Leve com Pequeno Tubo de Prata na Haste",
      surfaceDesc: "Projetada para correios urgentes entre fortalezas sitiadas; vibra ao ouvir o nome de um destinatário.",
      effect: "Escreva uma mensagem breve (até 1 folha), nomeie uma criatura ou local conhecido em um raio de até 10 quilômetros e dispare a flecha para o alto. Ela voa magicamente desviando de obstáculos e aterrissa com precisão inofensiva aos pés do destinatário em minutos, materializando o pergaminho intacto amarrado à haste (consumida após a entrega)."
    }),
    trv({
      id: "trv_flecha_notavel",
      name: "Flecha Notável (Sinalizadora)",
      rarity: "Comum",
      itemType: "Munição",
      themes: ["implements"],
      valuePo: 40,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Flecha de Ponta Colorida Coberta de Pó Luminoso",
      surfaceDesc: "Munição leve usada por exércitos e exploradores para coordenar ataques ou pedir resgate a longas distâncias.",
      effect: "Ação (consumível): escolha uma cor e dispare para o céu. A flecha sobe até 2 km (ou até o teto de cavernas) e explode em uma labareda multicolorida brilhante que permanece acesa no ar por 1 minuto inteiro — visível a até 100 km de distância em terreno aberto — desintegrando-se em seguida."
    }),
    trv({
      id: "trv_flechas_hidra",
      name: "Flechas da Hidra (Aljava de Hércules — 6 Flechas)",
      rarity: "Artefato",
      itemType: "Munição",
      themes: ["armaments", "arcana"],
      valuePo: 0,
      weightKg: 0.4,
      isConsumable: true,
      unidentifiedName: "Seis Flechas Negras com Pontas Úmidas de Veneno Esverdeado",
      surfaceDesc: "Banhadas por Hércules no sangue da Hidra imortal e resgatadas por Ulisses para decidir a Guerra de Tróia.",
      effect: "ARTEFATO CONSUMÍVEL. Munição +3 que ignora Resistência a Veneno e causa +4d10 de dano de Veneno (TR CON CD 19 metade). Criaturas que falhem no TR ficam Envenenadas e sofrem Ferimento Interno incurável — nem mesmo curas médicas ou magias abaixo do 7º círculo conseguem restaurar os PV perdidos pela flecha ou encerrar o veneno (exigindo Restauração Maior de 7º+ ou Desejo)."
    }),
    trv({
      id: "trv_flechas_diana",
      name: "Flechas de Diana (Aljava com 12)",
      rarity: "Raro",
      itemType: "Munição",
      themes: ["armaments", "relics"],
      valuePo: 1800,
      weightKg: 0.6,
      isConsumable: true,
      unidentifiedName: "Doze Flechas de Prata Lunar com Emplumagem Branca",
      surfaceDesc: "Munições abençoadas pela deusa da caça que corrigem sua própria trajetória em pleno voo.",
      effect: "Munição mágica de uso único. Uma Flecha de Diana NUNCA erra um alvo visível dentro do alcance normal do arco (acerto automático; ignora CA e cobertura parcial). Você ainda rola 1d20 ao disparar: em um resultado de 16 a 20 no dado, o disparo conta como Acerto Crítico!"
    }),
    trv({
      id: "trv_flechas_potencia",
      name: "Flechas de Potência (Pacote com 6)",
      rarity: "Incomum",
      itemType: "Munição",
      themes: ["armaments"],
      valuePo: 200,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Seis Flechas Grossas de Ponta Maciça de Aço",
      surfaceDesc: "Munições pesadas que estalam com impacto cinético ao atingir escudos ou armaduras.",
      effect: "Munição mágica +1 (destruída após o impacto). Além do dano normal do arco, cada flecha libera +6 de dano fixo de Energia/Concussão que ignora Resistência a dano físico não-mágico e empurra criaturas Grandes ou menores 1,5 m para trás."
    }),

    /* ===================== FLOCOS DE NEVE & FOGOS MÁGICOS ===================== */
    trv({
      id: "trv_floco_neve_permanente",
      name: "Floco de Neve Permanente",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 60,
      weightKg: 0.01,
      unidentifiedName: "Cristal de Gelo do Tamanho de uma Azeitona",
      surfaceDesc: "Floco de neve simétrico e gélido que jamais derrete, mesmo sob o sol escaldante do deserto.",
      effect: "Nunca derrete por calor natural. Colocado dentro de qualquer jarra, cantil ou barril de bebida/alimento, resfria perfeitamente o líquido em 2 minutos sem derreter nem diluir. Segurá-lo diretamente com a pele nua por mais de 1 minuto causa 1d4 de dano de Frio (queimadura gelada)."
    }),
    trv({
      id: "trv_floco_congelante",
      name: "Floco Congelante",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 200,
      weightKg: 0.01,
      isConsumable: true,
      unidentifiedName: "Floco de Gelo Azul-Profundo Pulsante",
      surfaceDesc: "Versão mais potente do Floco Permanente que irradia névoa gélida ao ser retirado do estojo.",
      effect: "Ação (consumível): arremessado sobre qualquer porção de água doce (rio, lago, fosso ou tanque — derrete sem efeito em água salgada), congela em 1 rodada uma superfície de até 9×9 metros formando uma crosta sólida de gelo de 3 cm (suficiente para travessia de criaturas Médias; criaturas na água fazem TR DES CD 14 ou ficam Impedidas). O gelo dura 30 minutos antes de derreter lentamente."
    }),
    trv({
      id: "trv_fogo_vaihiha",
      name: "Fogo de Vaihiha (Fagulha de Ukka)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 1,
      unidentifiedName: "Jarro de Cobre Selado que Pulsa com Calor Primordial",
      surfaceDesc: "Contém a primeira fagulha divina de Ukka aprisionada pelo herói finlandês Vainamohen.",
      effect: "ARTEFATO MITOLÓGICO. Enquanto mantido fechado com você, concede Imunidade a dano de Fogo e Frio. AURA ÍGNEA (30 m): todas as magias de Fogo conjuradas no raio ganham +2 na CD, +2 em ataques mágicos e +2 dados extras de dano de Fogo. 1×/amanhecer (Ação): destampar o jarro libera uma Tempestade de Fogo (CD 19) antes de recolher a fagulha."
    }),
    trv({
      id: "trv_fogo_negro",
      name: "Braseiro de Fogo Negro",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 300,
      weightKg: 2,
      unidentifiedName: "Pequeno Braseiro de Ferro Fosco com Cinzas Negras",
      surfaceDesc: "Equipamento predileto de tropas de elite e exploradores do Abismo; irradia calor firme sem brilhar no escuro.",
      effect: "Ação: ao pronunciar a palavra de comando, acende chamas completamente negras que aquecem um raio de 4,5 metros (protegendo o acampamento contra Frio Extremo e permitindo cozinhar normalmente) SEM emitir absolutamente nenhuma luz visível nem fumaça — mantendo o acampamento oculto na escuridão noturna ou no subterrâneo."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_07, {
      packId: "trevas_lote_07",
      label: "Trevas/Arkanum — Lote 07 (Espelhos a Fogo Negro • 46 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_07 = TREVAS_LOTE_07;
})(window);
