/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.9: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 09 (Jarro da Imunidade até Lira de Quebrar — 38 Itens)
   Arquivo: data/itens-magicos/trevas-lote-09.js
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
      packId: "trevas_lote_09",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.5
    }, cfg);
  }

  const TREVAS_LOTE_09 = [
    /* ===================== LETRA J — JARROS, JASPE, JOTHUN, JOZH, JUGGERNAUT & YARI ===================== */
    trv({
      id: "trv_jarro_imunidade",
      name: "Jarro da Imunidade (Rei Yusuki)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 2800,
      weightKg: 1.5,
      unidentifiedName: "Jarro de Cerâmica Pintada com Alça em Espinhos",
      surfaceDesc: "Concebido para o rei paranoico Yusuki de Nova Arcádia; exala aroma suave de vinho temperado.",
      effect: "Ação (1 minuto de preparo): despeje no jarro 1 copo de vinho, 1 gota de sangue de quem beberá e qualquer amostra de um veneno específico (mundano ou mágico). O líquido torna-se inofensivo com sabor de vinho e, ao ser bebido, concede àquela pessoa IMUNIDADE total ao veneno específico utilizado na mistura por 24 horas. Sem limite diário de usos (limitado apenas pela tolerância do consumidor ao vinho)."
    }),
    trv({
      id: "trv_jarro_nevoas",
      name: "Jarro das Névoas",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 2400,
      weightKg: 1.5,
      unidentifiedName: "Jarro Comum de Barro Frio ao Toque",
      surfaceDesc: "Recipiente rústico cuja tampa permanece perpetuamente úmida de condensação fria.",
      effect: "Ação (1× a cada 7 dias; uso recomendado em área aberta): ao destampar pronunciando a palavra de comando, libera uma bruma densa que se espalha continuamente por até 6 horas, chegando a cobrir 1 km² com Escuridão Pesada (visibilidade reduzida a 1,5 m). O dono pode interromper a emissão quando quiser; a névoa acumulada leva 24 horas para dissipar naturalmente (ou 1 hora sob ventos fortes)."
    }),
    trv({
      id: "trv_jarro_anubis",
      name: "Jarro de Anúbis (Vaso de Amduat)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 0,
      weightKg: 2.5,
      unidentifiedName: "Vaso Canópico de Prata com Cabeça de Chacal",
      surfaceDesc: "Relíquia funerária do guardião de Amduat cujo interior ressoa com ecos calmos de vozes distantes.",
      effect: "ARTEFATO EGÍPCIO. Ação (1×/noite): destampado diante de uma criatura viva a até 9 m, suga sua alma para dentro do vaso (TR de Carisma CD 20; criaturas adormecidas ou voluntárias falham automaticamente). O corpo entra em catalepsia (Inconsciente, sem precisar comer ou respirar e sem envelhecer) enquanto o dono pode conversar livremente com a alma aprisionada. Assim que a tampa for aberta com comando de libertação, a alma retorna ao corpo a qualquer distância no mesmo plano."
    }),
    trv({
      id: "trv_jarro_contencao",
      name: "Jarro de Contenção Imediata",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 350,
      weightKg: 0.5,
      unidentifiedName: "Jarro Metálico Liso Sempre Com Aspecto de Cheio",
      surfaceDesc: "Recipiente de metal discreto que pesa exatamente meio quilo não importa o quanto seja despejado nele.",
      effect: "Armazena até 10 litros (20 L em exemplares superiores) de um ÚNICO tipo de líquido (água, vinho, óleo, ácido, poção ou veneno), preservando intactas sua temperatura, frescor e propriedades mágicas indefinidamente e pesando sempre apenas 0,5 kg. Tentar despejar um segundo líquido diferente faz o novo líquido derramar para fora, protegendo o conteúdo original de contaminação."
    }),
    trv({
      id: "trv_jarro_evaporacao",
      name: "Jarro de Evaporação Imediata",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 300,
      weightKg: 0.5,
      unidentifiedName: "Jarro Metálico Frio com Gargalo Alargado",
      surfaceDesc: "Idêntico em aparência ao Jarro de Contenção Imediata, mas emite leve chiado ao ser inclinado.",
      effect: "Armazena até 10 litros de qualquer líquido perigoso (ácidos corrosivos, venenos letais, óleo inflamável ou lodo tóxico) com total segurança. No instante em que o dono inclina o jarro para despejar o conteúdo, o líquido evapora completamente em névoa inócua e inodora — destruindo de forma permanente e segura venenos, ácidos e poções indesejadas."
    }),
    trv({
      id: "trv_jaspe_solar",
      name: "Jaspe Solar de Manzonni",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 2600,
      weightKg: 1.5,
      unidentifiedName: "Pipa de Madeira Leve e Couro em Forma de Escudo",
      surfaceDesc: "Invenção do alquimista italiano Manzonni; flutua estavelmente no ar presa por uma corda fina.",
      effect: "Quando erguida ao vento e amarrada ao solo por sua corda (leva 10 min), repele todas as nuvens de chuva em um raio de 5 quilômetros (mesmo contra o vento), garantindo céu perfeitamente limpo e ensolarado por até 7 dias consecutivos (anula chuva natural e nevascas na área). EQUILÍBRIO CLIMÁTICO: ao recolhê-la, a região sofre obrigatoriamente 1 dia inteiro de chuva forte para cada dia mantido artificialmente seco."
    }),
    trv({
      id: "trv_jothunstangen",
      name: "JothunStangen (Lança de Asgard)",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 32000,
      weightKg: 2.5,
      magicBonus: 2,
      unidentifiedName: "Lança Nórdica de Aço Claro com Runas de Trovão",
      surfaceDesc: "Uma das doze lanças forjadas pelos anões de Asgard a pedido de Thor e guardadas pela Ordem Luft.",
      effect: "Lança mágica +2 (Versátil, Arremesso 6/18 m). Contra Gigantes de qualquer espécie, torna-se uma arma +3 e causa +2d8 de dano Perfurante/Trovejante adicional (subindo para +3d8 contra Gigantes do Gelo / Jotuns) e concede Vantagem em TR contra ser empurrado ou derrubado por criaturas Enormes ou maiores."
    }),
    trv({
      id: "trv_jozh_espada",
      name: "Jozh (Espada Navegadora)",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 400,
      weightKg: 1.4,
      magicBonus: 1,
      unidentifiedName: "Espada Naval de Guarda em Rosa-dos-Ventos",
      surfaceDesc: "Forjada para um navegador do século XV; sussurra avisos sobre ventos e correntes em vários idiomas.",
      effect: "Espada Longa mágica +1 Senciente (INT 16, SAB 12; fala Comum, Inglês, Português, Espanhol e Italiano). Concede proficiência (ou Vantagem) em Navegação Marítima e 1×/amanhecer prevê o clima exato das próximas 24 horas com precisão quase infalível (90%, decaindo 10% por dia adicional de previsão até 5 dias)."
    }),
    trv({
      id: "trv_juggernaut_barco",
      name: "Barco Juggernaut (Fogo Grego)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments"],
      valuePo: 36000,
      weightKg: 2500,
      unidentifiedName: "Galera Blindada com Proa em Boca de Dragão Metálica",
      surfaceDesc: "Embarcação de cerco inspirada nos combates de Constantinopla, equipada com bombas de pressão e mangueira de cobre.",
      effect: "Embarcação de guerra blindada (CA 18, 200 PV, Resistência a dano físico, Elétrico e Ácido; exige 4 a 6 tripulantes e comporta 16 soldados). LANÇA-CHAMAS DE PROA (Ação de 2 tripulantes): dispara um jato de óleo incendiário a até 18 m (esfera de 1,5 m de raio) causando 4d6 de dano de Fogo (TR DES CD 15 metade) e aplicando Queimando severo (2d6 de Fogo por turno durante 5 rodadas ou até gastar Ação para raspar/apagar o óleo)."
    }),
    trv({
      id: "trv_jumonji_yari_inari",
      name: "Jumonji Yari Sagrado de Inari",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      cursed: true,
      valuePo: 28000,
      weightKg: 2,
      magicBonus: 2,
      unidentifiedName: "Lança Oriental de Prata com Lâmina em Cruz",
      surfaceDesc: "Presente do Deus-Raposa Inari aos guerreiros celestiais; incrivelmente ágil e reluzente sob o luar.",
      effect: "Lança de Prata mágica +2 (propriedade Acuidade). Enquanto empunhada, aumenta sua Destreza em +2 (máx. 20) e permite conjurar Luz (à vontade) e Lufada de Vento (2×/amanhecer, CD 15). TABU DE INARI: sua lâmina JAMAIS pode derramar sangue de um devoto inocente ou compatriota protegido de Inari — caso ocorra, a lança desfaz-se em uma pilha de arroz e amaldiçoa o usuário (sofre −2 em todos os testes de perícia e 2d10 Veneno sempre que ingerir arroz até obter perdão divino)."
    }),

    /* ===================== LETRA K — KARANBLADE, KARINI, KARNAG, KATANAS, KATAR, KHOPESH & KWAN ===================== */
    trv({
      id: "trv_karanblade",
      name: "Karanblade (Espada do Fogo Eterno)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 0,
      weightKg: 1.8,
      magicBonus: 3,
      unidentifiedName: "Espada Longa com Doze Gemas Rubras em Círculo no Cabo",
      surfaceDesc: "Lâmina sem gravuras empunhada por Galtar Karan contra Balrog em Ark-a-nun; irradia calor ancestral intenso.",
      effect: "ARTEFATO Senciente (INT 17, SAB 17; telepatia com o dono, traduz Dracônico e línguas antigas). Espada Longa +3 (+3d6 Fogo extra vs Corruptores e aplica desmembramento/Crítico Brutal ampliado contra Demônios em 19–20). Concede Imunidade a Fogo e à visão/sufocamento por fumaça. Ação (recarrega a cada 1 minuto): dispara uma Bola de Fogo concentrada a até 30 m causando 6d6 de dano de Fogo (TR DES CD 18 metade)."
    }),
    trv({
      id: "trv_karini_machado",
      name: "Karini (Machado de Velasco)",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "implements"],
      valuePo: 24000,
      weightKg: 2.2,
      magicBonus: 3,
      unidentifiedName: "Machado de Batalha Revestido em Prata Imaculada",
      surfaceDesc: "Forjado no século XIV para o guerreiro Velasco; sua lâmina prateada parece inclinar-se levemente para o Norte.",
      effect: "Machado de Batalha mágico +3 (conta como Arma Prateada). Enquanto você o portar, sabe sempre com precisão absoluta onde fica o Norte verdadeiro, não pode se perder em montanhas, geleiras ou desertos por meios não-mágicos e tem Vantagem em testes de Sabedoria (Sobrevivência)."
    }),
    trv({
      id: "trv_karnag_adaga",
      name: "Karnag (Adaga das Sete Gemas de Kurak)",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 28000,
      weightKg: 0.6,
      magicBonus: 2,
      unidentifiedName: "Adaga +2 com Engaste Circular Vazio no Pomo",
      surfaceDesc: "Criada pelo mago Kurak Iapetus junto a sete gemas lapidadas sob medida que se prendem magicamente ao cabo.",
      effect: "Adaga mágica +2. Com 1 Ação, você pode trocar a gema encaixada no cabo (apenas 1 ativa por vez; inativas fora da adaga): Turmalina (Vantagem em TR contra magias), Rubi (Resistência a Fogo), Ágata (Ver o Invisível 9 m), Diamante (1×/dia cura 1d6+2 PV ao toque), Jade (detecta automaticamente ilusões em 9 m), Ônix (1×/dia Detectar Magia ao toque com aura negra) ou Quartzo (Queda Suave automática acima de 3 m)."
    }),
    trv({
      id: "trv_katana_sombras",
      name: "Katana das Sombras (Emma-Ho)",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3600,
      weightKg: 1.3,
      magicBonus: 1,
      unidentifiedName: "Katana de Lâmina Negra Fosca Sem Reflexo",
      surfaceDesc: "Forjada sob o patrocínio do deus subterrâneo Emma-Ho; parece dissolver o contorno do portador na penumbra.",
      effect: "Espada Longa/Katana mágica +1 (propriedade Acuidade). Enquanto você a mantiver desembainhada em áreas de Penumbra ou Escuridão, você, sua armadura e seus pertences mesclam-se às sombras: você ganha +5 e Vantagem em Destreza (Furtividade) e pode usar uma Ação Bônus para ficar Invisível enquanto permanecer imóvel na escuridão."
    }),
    trv({
      id: "trv_katana_saukas",
      name: "Katana de Saukas",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 140000,
      weightKg: 1.4,
      magicBonus: 3,
      unidentifiedName: "Katana Magistral com Seis Gemas no Cabo (Duas Azuis, Quatro Negras)",
      surfaceDesc: "Levou dez anos para ser forjada pelo sacerdote Lin-Feng para Valen Saukas; ferimentos do portador brilham em azul.",
      effect: "Espada Longa/Katana Lendária +3 (Acuidade) que concede +2 na CA enquanto empunhada. Enquanto a segurar em combate, você regenera 5 PV no início de cada turno (apenas de dano físico, se tiver ≥1 PV). ÚLTIMAS GEMAS DA VIDA (2 cargas não-recarregáveis): se você morrer enquanto sintonizado à katana, 1 gema azul torna-se negra e traz você de volta à vida no turno seguinte com metade dos seus PV Máximos."
    }),
    trv({
      id: "trv_katana_demoniaca",
      name: "Katana Caçadora de Demônios (Amaterasu)",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 3800,
      weightKg: 1.3,
      magicBonus: 2,
      unidentifiedName: "Katana Clara de Tsuba Dourada Solar",
      surfaceDesc: "Apesar do apelido popular 'Katana Demoníaca', foi forjada por sacerdotes de Amaterasu para exterminar demônios e Kappas.",
      effect: "Espada Longa/Katana mágica +2 (Acuidade). Sente automaticamente a presença de Corruptores e Mortos-Vivos em um raio de 9 metros (brilhando fracamente em azul). 3×/amanhecer (ao acertar um Corruptor): a lâmina incendeia em luz azulada causando +3d6 de dano Radiante adicional no golpe."
    }),
    trv({
      id: "trv_katana_general_suntzu",
      name: "Katana do General (Lâmina de Sun-Tzu)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 1.4,
      magicBonus: 3,
      unidentifiedName: "Espada Oriental Cerimonial com Inscrições de Estratégia",
      surfaceDesc: "Presenteada ao lendário general Sun-Tzu e desaparecida de sua urna funerária; diz-se que seu dono jamais perde uma batalha.",
      effect: "ARTEFATO ESTRATÉGICO. Espada Longa/Katana +3. Enquanto sintonizada: você recebe +5 na Iniciativa, não pode ser Surpreendido e tem Vantagem em testes de Inteligência ligados a tática e guerra. COMANDO INVENCÍVEL: aliados a até 18 m que ouçam suas ordens ganham +2 nas jogadas de ataque e Imunidade a Amedrontado; 1× por combate (Reação), você antevê o movimento inimigo e transforma um acerto Crítico ou jogada bem-sucedida inimiga contra um aliado visível em uma falha!"
    }),
    trv({
      id: "trv_katana_deathknights",
      name: "Katana dos DeathKnights",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: "Requer Sintonização por criatura Maligna ou guerreiro decaído",
      cursed: true,
      valuePo: 32000,
      weightKg: 1.5,
      magicBonus: 3,
      unidentifiedName: "Katana Sombria de Guarda Dentada em Ferro Infernal",
      surfaceDesc: "Empunhada pela elite dos Samurais caídos do Inferno que traíram o Bushido; quente e hostil a mãos honradas.",
      effect: "Espada Longa/Katana +3 (Acuidade). Seus acertos Críticos ocorrem em 19–20 no d20 e mutilam gravemente o alvo (aplicando Hemorragia + Membro Inutilizado e +2d8 Cortante extra). ARMADILHA CONTRA INFIÉIS: qualquer criatura Boa ou não-sintonizada que tente empunhá-la em combate faz a lâmina explodir em chamas profanas causando 4d6 de dano de Fogo + Necrótico ao invasor (TR DES CD 16 metade)."
    }),
    trv({
      id: "trv_katar_abdulla",
      name: "Katar de Abdulla (Caçador de Tigres)",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["armaments"],
      valuePo: 400,
      weightKg: 0.9,
      magicBonus: 1,
      unidentifiedName: "Adaga de Soco com Empunhadura Paralela de Braço",
      surfaceDesc: "Arma tradicional do Nepal criada pelo lendário Abdulla Al-Assif para enfrentar o salto de tigres ferozes.",
      effect: "Espada Curta/Adaga de soco mágica +1 (1d6+1 Perfurante, Acuidade, Leve; não pode ser desarmada facilmente enquanto encaixada no pulso). Contra felinos (Bestas ou Monstruosidades felinas), torna-se +3 e causa +2d6 de dano Perfurante adicional (contra Tigres, dobra todos os dados de dano da arma!)."
    }),
    trv({
      id: "trv_kopesh_sarracena",
      name: "Khopesh Sarracena das Cruzadas",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments"],
      valuePo: 3000,
      weightKg: 1.6,
      magicBonus: 2,
      unidentifiedName: "Espada Curva de Lâmina em Foice Ricamente Damasquinada",
      surfaceDesc: "Obra-prima de metalurgia do Oriente Médio cobiçada por colecionadores pela beleza de seus arabescos.",
      effect: "Espada Longa/Cimitarra mágica +2 (1d8+2 Cortante). Forjada para confrontos religiosos históricos: contra paladinos, clérigos ou guerreiros devotos de uma fé rival (definida pelo Mestre), causa +2d6 de dano Cortante adicional em todos os acertos."
    }),
    trv({
      id: "trv_arco_kwan",
      name: "Kwan (Arco de Kuan-Ti)",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 32000,
      weightKg: 1.2,
      magicBonus: 2,
      unidentifiedName: "Arco Oriental de Madeira Dourada com Símbolos de Tempestade",
      surfaceDesc: "Réplica abençoada entregue pelo deus chinês Kuan-Ti aos seus melhores protetores; faisca ao ser retesado.",
      effect: "Arco Longo mágico +2 que não precisa de flechas — ao puxar a corda, materializa e dispara um relâmpago elétrico causando 2d8 + 2 + DES de dano Elétrico. DISPARO INFALÍVEL (1×/turno, substituindo 1 ataque): dispara um relâmpago teleguiado que acerta automaticamente qualquer alvo visível a até 45 m causando 4d6 de dano Elétrico (TR DES CD 16 metade). O Artefato original em posse de Kuan-Ti dispara raios de 10d6!"
    }),

    /* ===================== LETRA L — LACRE, LAÇOS, LÂMPADAS & LAMPARINA ===================== */
    trv({
      id: "trv_lacre_magico",
      name: "Lacre Mágico (Bastão com 3 Selos)",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 50,
      weightKg: 0.1,
      isConsumable: true,
      unidentifiedName: "Bastão de Cera Vermelha Intensa com Sinete Rúnico",
      surfaceDesc: "Cera densa usada por diplomatas e sociedades secretas para proteger correspondências confidenciais.",
      effect: "Contém 3 aplicações (consumível). Ao derreter a cera sobre uma carta ou pergaminho nomeando 1 destinatário específico, o documento torna-se completamente impossível de abrir, rasgar, queimar ou espionar por qualquer outra pessoa que não o destinatário (na variante do século XIII, forçar o lacre não impede a abertura, mas apaga instantaneamente toda a tinta deixando o papel em branco)."
    }),
    trv({
      id: "trv_laco_verdade_diana",
      name: "Laço da Verdade (Relíquia de Diana)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "armaments"],
      attunement: true,
      valuePo: 0,
      weightKg: 1,
      unidentifiedName: "Corda Dourada Flexível que Irradia Calor Puro",
      surfaceDesc: "Lendário laço pertencente à rainha amazona Diana; indestrutível e imune a magias mortais.",
      effect: "ARTEFATO MITOLÓGICO (tradicionalmente empunhado por mulheres contra homens; ajustável pelo Mestre). Ação (alcance 6 m): realiza um ataque com proficiência (+PB+DES) ou força TR DES CD 19; em sucesso, a criatura fica Agarrada e Impedida (Atletismo CD 25 para romper; imune a Dissipar Magia mortal). Enquanto envolvida pelo laço, a vítima fica absolutamente incapaz de mentir e é compelida a responder verdadeiramente a até 3 perguntas diretas (TR SAB CD 20 apenas para tentar resistir 1 única vez)."
    }),
    trv({
      id: "trv_laco_pastor",
      name: "Laço do Pastor",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 100,
      weightKg: 1.2,
      unidentifiedName: "Corda de Cânhamo com Nó Corrediço Bem Trançado",
      surfaceDesc: "Laço rústico de vaqueiro que gira no ar com precisão espantosa diante de animais de criação.",
      effect: "5 cargas (recupera todas ao amanhecer): Ação, gastando 1 carga e arremessando o laço (alcance até 9 m) contra qualquer Besta de rebanho ou montaria comum (cavalo, boi, ovelha, cabra, mula, búfalo ou camelo), o laço acerta AUTOMATICAMENTE sem ferir o animal, prendendo-o com segurança e concedendo Vantagem em Sabedoria (Adestrar Animais) para acalmá-lo."
    }),
    trv({
      id: "trv_lampada_aladin",
      name: "Lâmpada de Aladin",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 1,
      unidentifiedName: "Lâmpada a Óleo Antiga de Ouro Pesado",
      surfaceDesc: "Prisão dimensional criada na Guerra de Suleiman onde ressoa a presença colossal de um dos líderes dos Djinns.",
      effect: "ARTEFATO LENDÁRIO. Ação: esfregar a lâmpada liberta um Djinn Nobre de poder descomunal (capaz de enfrentar exércitos ou conceder até 3 grandes desejos — como a magia Desejo — ou serviços de campanha a seu libertador). Ao concluir os 3 desejos ou após a morte do mestre, o Gênio reconquista sua liberdade absoluta e parte pelo mundo."
    }),
    trv({
      id: "trv_lampada_alhazred",
      name: "Lâmpada de Alhazred",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 1.5,
      unidentifiedName: "Lamparina Árabe de Bronze Escurecido com Inscrições Proibidas",
      surfaceDesc: "Construída pelo místico árabe autor do Necronomicon pouco antes de sua morte; sua chama projeta sombras estranhas.",
      effect: "ARTEFATO PROIBIDO. Preenchida com óleo e acesa (10 minutos de ritual): projeta sobre as paredes ao redor mapas detalhados e vivos revelando santuários submersos da Ordem de Dagon, tumbas ocultas e grandes demônios adormecidos (concede Vantagem absoluta em Arcanismo e Investigação oculta). 1× por lua nova: a luz da lâmpada rasga um portal dimensional para planos sombrios ou para o Reino Distante (quem olhar diretamente para o portal faz TR SAB CD 18 ou sofre 4d6 Psíquico e loucura breve)."
    }),
    trv({
      id: "trv_lampada_magica_genio",
      name: "Lâmpada Mágica (Prisão de Gênio)",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      valuePo: 100000,
      weightKg: 1,
      unidentifiedName: "Lâmpada de Ferro ou Latão Corroída por Maresia",
      surfaceDesc: "Uma das prisões de Suleiman lançadas ao mar; aquece ou vibra imprevisivelmente nas mãos de quem a encontra.",
      effect: "Contém um Djinn ou Efreeti aprisionado há séculos. Ação: esfregar ou destampar liberta o Gênio (atitude definida pelo Mestre: 50% grato/servil oferecendo 1 grande serviço ou 1d3 magias de até 7º círculo; 30% astuto exigindo barganha literal; 20% enlouquecido pela prisão e hostil). Atrai atenção imediata de caçadores arcanos e outros Gênios."
    }),
    trv({
      id: "trv_lamparina_luz_continua",
      name: "Lamparina de Luz Contínua",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 80,
      weightKg: 0.8,
      unidentifiedName: "Lamparina de Mineiro com Pedra Brilhante Interna",
      surfaceDesc: "Sem pavio, óleo nem chama; abriga uma pedra encantada que irradia luz quente e constante sem fumaça.",
      effect: "Emite Luz Plena em 12 metros de raio e Penumbra por mais 12 m continuamente por 10 a 20 anos, funcionando normalmente debaixo d'água, no vento ou em minas com gases inflamáveis sem risco de explosão. Suas abas metálicas podem ser fechadas (interação de objeto) para ocultar totalmente a luz."
    }),

    /* ===================== LANÇAS LENDÁRIAS, LENÇOL, LINHAS & LIRAS ===================== */
    trv({
      id: "trv_lanca_celestial",
      name: "Lança Celestial (Cidade de Prata)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por criatura Boa ou Celestial",
      valuePo: 120000,
      weightKg: 2,
      magicBonus: 3,
      unidentifiedName: "Lança de Prata Dourada com Emblema Alado",
      surfaceDesc: "Uma das 222 lanças forjadas para premiar os maiores Anjos Captares da Cidade de Prata.",
      effect: "Lança mágica +3 (2d6 + 3 + FOR Perfurante; causa +2d6 de dano Radiante extra contra Corruptores). Possui 6 cargas (recupera 1d6 ao amanhecer): gaste cargas (Ação) para conjurar Zona da Verdade (2), Ver o Invisível (2), detectar/rastrear o destino de um Teleporte recente em 9 m (2) ou disparar Luzes de Sinalização / Chamado de Socorro sentido por aliados bons a até 10 km (1)."
    }),
    trv({
      id: "trv_lanca_laviniah",
      name: "Lança de Laviniah (Lanças de Christos)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por criatura Boa",
      valuePo: 110000,
      weightKg: 2,
      magicBonus: 3,
      unidentifiedName: "Lança Ornamentada com Plumas Metálicas na Haste",
      surfaceDesc: "Uma das dezessete armas da ordem de caçadores fundada pela Anjo Captare Laviniah; canta ao vento.",
      effect: "Lança mágica +3 (2d6 + 3 Perfurante). 3×/amanhecer (Ação): comanda os ventos conjurando Lufada de Vento ou Muralha de Vento (CD 17). REDE DE COMANDO: permite enviar e receber mensagens telepáticas claras entre todos os portadores das outras Lanças de Laviniah em um raio de 10 km (podendo usar outras lanças no caminho como repetidoras para alcançar maiores distâncias)."
    }),
    trv({
      id: "trv_lanca_lugh",
      name: "Lança de Lugh (Toque do Olho de Balar)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 2.2,
      magicBonus: 3,
      unidentifiedName: "Lança Celta Ancestral com Ponta Ardente em Rubi Sombrio",
      surfaceDesc: "Impregnada com a essência letal do Olho de Balar durante a guerra contra os Fomorianos.",
      effect: "ARTEFATO CELTA. Lança mágica +3 (Arremesso 12/36 m; retorna imediatamente à mão após o lançamento). GOLPE DO OLHO DE BALAR (1×/amanhecer, ao acertar um ataque): descarrega o poder fulminante do olho — o alvo deve passar em um TR de Constituição CD 20 ou sofre 14d10 de dano Radiante + Necrótico (morrendo instantaneamente se cair a 0 PV; metade do dano em sucesso)."
    }),
    trv({
      id: "trv_lanca_odin_gungnir",
      name: "Lança de Odin (Gungnir)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 2.5,
      magicBonus: 3,
      unidentifiedName: "Lança de Metal Desconhecido Forjada em Vanaheim",
      surfaceDesc: "Relíquia suprema do rei de Asgard, gravada com runas que fazem nuvens de tempestade se reunirem no horizonte.",
      effect: "ARTEFATO SUPREMO. Lança +3 (Arremesso 36 m, retorna à mão). VOTO INFALÍVEL: quando arremessada contra um alvo visível, Gungnir NUNCA erra (acerto automático, ignorando cobertura e ilusões) e causa +3d8 Elétrico/Trovejante. Permite conjurar Controlar o Clima à vontade e 1×/amanhecer (Ação) invocar um Relâmpago Divino em esfera de 12 m a até 300 m causando 12d10 Elétrico + Trovejante (TR DES CD 21 metade; dano dobrado contra embarcações e estruturas)."
    }),
    trv({
      id: "trv_lanca_destino",
      name: "Lança do Destino",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["relics", "armaments"],
      attunement: true,
      valuePo: 0,
      weightKg: 2.2,
      magicBonus: 3,
      unidentifiedName: "Ponta de Lança Romana Antiga com Brilho Sagrado",
      surfaceDesc: "Relíquia histórica cobiçada por impérios e ordens secretas que desperta devoção absoluta em exércitos e multidões.",
      effect: "ARTEFATO HISTÓRICO. Lança +3 que causa +2d8 de dano Radiante e torna o portador imune a Amedrontado e Enfeitiçado. DESTINO DE IMPÉRIOS: todos os aliados em 30 m recebem +2 nas jogadas de ataque e nos Testes de Resistência. 1×/amanhecer (Ação): o portador ergue a lança e influencia toda uma multidão ou tropa a até 60 m (como Sugestão em Massa / inspiração avassaladora, CD 20), alterando o curso de batalhas ou assembleias."
    }),
    trv({
      id: "trv_lencol_protetor",
      name: "Lençol Protetor Astral",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      valuePo: 350,
      weightKg: 1,
      unidentifiedName: "Lençol de Linho Branco com Bordas Prateadas",
      surfaceDesc: "Tecido leve e fresco usado por viajantes espirituais para resguardar seus corpos durante projeções astrais.",
      effect: "Enquanto o corpo físico de uma criatura adormecida ou em transe (como Projeção Astral ou Absinto Astral) estiver completamente coberto por este lençol, nenhum Espírito, Fantasma, Espectro ou Morto-Vivo Incorpóreo pode se aproximar a menos de 4,5 metros do corpo, concedendo Imunidade total contra possessão e ataques espirituais durante todo o sono ou transe."
    }),
    trv({
      id: "trv_linha_ahab",
      name: "Linha de Ahab",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "armaments"],
      valuePo: 2200,
      weightKg: 1.5,
      unidentifiedName: "Carretel de Linha Náutica Reforçada de 30 Metros",
      surfaceDesc: "Encomendada pelo capitão Ahab para caçar leviatãs nos mares de Arcádia; parece uma linha comum de pesca.",
      effect: "Quando amarrada a um arpão ou anzol cravado em uma criatura aquática (mesmo Enorme ou Imensa), a linha absorve magicamente a tração oposta (equivalente a FOR 26): o monstro não consegue arrastar o pescador para fora do barco nem virar a embarcação a menos que vença Atletismo CD 24, concedendo ao portador Vantagem em testes de Força para rebocar e cansar feras marinhas."
    }),
    trv({
      id: "trv_linha_invisivel",
      name: "Linha Invisível de Armadilhas",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 250,
      weightKg: 0.1,
      unidentifiedName: "Carretel de Madeira Aparentemente Vazio",
      surfaceDesc: "Ao passar os dedos pela bobina, sente-se um fio finíssimo e surpreendentemente tenso invisível a olho nu.",
      effect: "Contém 18 metros de fio completamente Invisível (Sabedoria — Percepção ou Investigação CD 20 para detectar; visível com Ver o Invisível) e super-resistente (suporta até 200 kg; Atletismo CD 16 para romper). Ideal para montar fios de disparo de armadilhas, alarmes silenciosos, travas ou amarras furtivas."
    }),
    trv({
      id: "trv_lira_edificacao",
      name: "Lira de Edificação de Nikodemus",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 26000,
      weightKg: 1.5,
      unidentifiedName: "Lira Grega de Marfim com Cordas de Bronze Dourado",
      surfaceDesc: "Criada pelo feiticeiro Nikodemus tentando recriar a Harpa de Apolo; pequenas pedrinhas vibram ao som de suas notas.",
      effect: "Ação (1×/amanhecer, tocando continuamente por 1 minuto): faz brotar e moldar-se do solo um muro sólido e PERMANENTE de pedra com até 10 metros de comprimento, 5 metros de altura e 3 metros de espessura no traçado desejado (CA 17, 150 PV por seção de 3 m). Embora permanente, o muro pode ser dissolvido por Dissipar Magia (6º círculo+) ou Desintegrar."
    }),
    trv({
      id: "trv_lira_quebrar",
      name: "Lira de Quebrar",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 2800,
      weightKg: 1.5,
      unidentifiedName: "Lira Antiga de Madeira Rachada e Cordas Desafinadas",
      surfaceDesc: "Emite um guincho estridente insuportável ao menor toque — e suas cravelhas resistem a qualquer tentativa de afinação.",
      effect: "Ação (1×/amanhecer): ao tocar um acorde dissonante (audível a 100 metros, alertando guardas próximos), despedaça instantaneamente 1 objeto inorgânico rígido NÃO-MÁGICO de até 100 kg em um raio de 18 metros (portas reforçadas, grades, correntes, estátuas, baús ou armas mundanas não empunhadas; objetos excepcionalmente densos sofrem 10d8 Trovejante). REGRA CRÍTICA: se alguém conseguir afinar a lira, seus poderes mágicos são destruídos para sempre!"
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_09, {
      packId: "trevas_lote_09",
      label: "Trevas/Arkanum — Lote 09 (Jarros a Liras • 38 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_09 = TREVAS_LOTE_09;
})(window);
