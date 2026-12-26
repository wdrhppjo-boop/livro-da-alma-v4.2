/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.15: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 15 (Sino de Morcegos até Varinha de Esmeralda — 45 Itens)
   Arquivo: data/itens-magicos/trevas-lote-15.js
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
      packId: "trevas_lote_15",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.4
    }, cfg);
  }

  const TREVAS_LOTE_15 = [
    /* ===================== SINOS & SOLVENTES ===================== */
    trv({
      id: "trv_sino_morcegos",
      name: "Sino de Morcegos",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 400,
      weightKg: 0.3,
      unidentifiedName: "Sino de Metal Escuro com Pequenas Asas de Morcego no Topo",
      surfaceDesc: "Sino portátil cujo som agudo mal se ouve a ouvidos humanos, mas ecoa fundo em cavernas e becos escuros.",
      effect: "Ação (1×/noite ou 1×/amanhecer, exigindo uma área de Escuridão total a até 18 m de onde o bando possa emergir sem ser visto): ao tocar o sino, invoca 2 Enxames de Morcegos-Vampiros sob seu controle total por 1 minuto (Voo 9 m, CA 12, 22 PV cada, mordida +4 para 2d4 Perfurante). Os morcegos podem atacar intrusos ou vasculhar corredores escuros rapidamente antes de desaparecerem na sombra."
    }),
    trv({
      id: "trv_sino_outono",
      name: "Sino de Outono Druídico",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 100,
      weightKg: 0.25,
      unidentifiedName: "Sino de Bronze Entalhado com Folhas Caídas",
      surfaceDesc: "Sino leve de som melancólico usado em ritos druídicos de colheita.",
      effect: "Ação (1×/amanhecer; afeta cada árvore no máximo 1× por ano): ao badalar o sino, todas as árvores e arbustos frutíferos em um raio de 6 metros avançam instantaneamente para o auge do outono — suas folhas tornam-se rubras e caem suavemente, enquanto todos os frutos e sementes amadurecem na hora, prontos para colheita."
    }),
    trv({
      id: "trv_sino_destino",
      name: "Sino do Destino",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 100000,
      weightKg: 0.5,
      unidentifiedName: "Sino de Marfim e Prata Marcado por Arranhões Profundos",
      surfaceDesc: "Sino fúnebre cujas rachaduras parecem arranhadas por dedos desesperados; seu toque gela a espinha de todos.",
      effect: "Ação (1× a cada 7 dias): ao tocar o sino na presença de um grupo de criaturas vivas em um raio de 9 metros, o destino sela uma condenação implacável. Uma criatura na área — ESCOLHIDA ALEATORIAMENTE (INCLUINDO O PRÓPRIO PORTADOR!) — deve passar em um TR de Constituição CD 20 ou é amaldiçoada a sofrer um acidente fatal ou parada cardíaca inevitável nas próximas 24 horas (15d10 Necrótico/Energia; apenas Remover Maldição de 7º+ círculo ou Desejo pode anular a sentença)."
    }),
    trv({
      id: "trv_sino_ranger",
      name: "Sino do Ranger (Bênção Celta)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 350,
      weightKg: 0.2,
      unidentifiedName: "Sino de Bolso em Cobre Verde-Musgo com Símbolos Celtas",
      surfaceDesc: "Abençoado nas antigas aldeias celtas; seu timbre límpido desperta cheiro de terra molhada e brotos novos.",
      effect: "Ação (1×/amanhecer): todas as plantas e lavouras em um raio de 6 metros são purificadas de pragas, fungos e doenças, rendendo frutos saudáveis e colheita farta (não acelera o crescimento). Além disso, quando tocado junto a uma árvore queimada ou solo devastado por fogo, regenera a árvore completamente e restaura a fertilidade natural do terreno."
    }),
    trv({
      id: "trv_solvente_inorganico",
      name: "Solvente Inorgânico Alquímico",
      rarity: "Raro",
      itemType: "Óleo",
      themes: ["implements", "arcana"],
      valuePo: 1200,
      weightKg: 0.5,
      isConsumable: true,
      unidentifiedName: "Frasco de Madeira Selado Contendo Líquido Fumegante",
      surfaceDesc: "Armazenado obrigatoriamente em recipiente orgânico de madeira ou chifre, pois devora vidro, ferro e pedra.",
      effect: "Ação (consumível; totalmente inofensivo contra criaturas vivas, carne, madeira, couro ou tecido): derramado sobre matéria inorgânica NÃO-MÁGICA (pedra, ferro, aço, vidro, fechaduras, grades ou alvenaria), dissolve rapidamente até 10 litros de volume ao longo de 1 minuto (ideal para derreter trancas, cofres e abrir passagens em muros). Contra armaduras metálicas ou Constructos de pedra/metal, causa 2d6 de dano de Ácido por rodada durante 3 rodadas e aplica −1 de Desgaste por turno."
    }),
    trv({
      id: "trv_solvente_organico",
      name: "Solvente Orgânico Alquímico",
      rarity: "Raro",
      itemType: "Óleo",
      themes: ["armaments", "arcana"],
      valuePo: 1200,
      weightKg: 0.5,
      isConsumable: true,
      unidentifiedName: "Frasco de Vidro Escuro com Fluido Ácido Incolor",
      surfaceDesc: "Contido com segurança em vidro ou metal; dissolve instantaneamente qualquer fibra de pano, couro ou madeira que o toque.",
      effect: "Ação (consumível; arremesso até 6 m; totalmente inofensivo contra pedra, metal ou vidro): dissolve rapidamente portas de madeira, cordas, couros e tecidos. Quando atinge uma criatura viva ou Planta, causa 2d6 de dano de Ácido imediato (TR DES CD 15 metade) e mais 1d6 de Ácido no início de cada turno por 3 rodadas (até gastar Ação para lavar/raspar), corroendo armaduras de couro/orgânicas (−1 de Desgaste por turno)."
    }),

    /* ===================== TÁBUA, TAÇAS & TALISMÃS ===================== */
    trv({
      id: "trv_tabua_destinos",
      name: "Tábua dos Destinos (Tablete de Enlil)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 0,
      weightKg: 3,
      unidentifiedName: "Tábua Simples de Argila Acompanhada de Estilete Metálico Brilhante",
      surfaceDesc: "Artefato supremo babilônico pertencente a Enlil; se separados, o estilete sempre retorna ao lado da tábua no dia seguinte.",
      effect: "ARTEFATO DIVINO. Qualquer sentença, evento ou destino gravado nesta tábua a respeito de um mortal usando o estilete em Sumério antigo ou língua divina (ritual de 1 hora, 1× por mês lunar) torna-se realidade absoluta no mundo — funcionando como a magia Desejo sem risco de perda e só podendo ser anulado por intervenção direta de uma divindade maior. Atrai imediatamente a fúria de Enlil caso roubada."
    }),
    trv({
      id: "trv_taca_abencoada",
      name: "Taça Abençoada",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      valuePo: 400,
      weightKg: 0.6,
      unidentifiedName: "Cálice Cerimonial de Prata com Inscrições Litúrgicas",
      surfaceDesc: "Taça de altar que mantém qualquer água cristalina e levemente luminosa ao repousar por um dia inteiro.",
      effect: "Possui dois poderes sagrados: (1) Consagrar Água — qualquer água potável deixada na taça por 24 horas transforma-se automaticamente em 1 frasco de Água Benta (sem custo em pó de prata); (2) Bênção de Batalha (1×/amanhecer, ritual de 30 min conduzido por um Clérigo ou Paladino): até 10 aliados que bebam um gole da taça recebem +1 na CA e +1 nas jogadas de dano com armas por 1 hora."
    }),
    trv({
      id: "trv_taca_antidoto",
      name: "Taça de Antídoto",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 2400,
      weightKg: 0.5,
      unidentifiedName: "Taça de Prata Fina com Serpentes Entrelaçadas na Haste",
      surfaceDesc: "Cálice elegante que ferve brevemente sem calor quando vinho e toxinas entram em contato em seu interior.",
      effect: "1×/amanhecer (leva 1 minuto): despeje vinho comum na taça junto com uma amostra de qualquer veneno não-mágico (ou 1 gota de sangue de uma vítima já envenenada). O vinho transmuta-se em 1 dose portátil de Antídoto Específico que, ao ser bebida (Ação Bônus), encerra imediatamente aquele veneno, remove a condição Envenenado e impede dano contínuo futuro daquela toxina."
    }),
    trv({
      id: "trv_tacas_bathory",
      name: "Taça de Bathory",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 22000,
      weightKg: 0.6,
      unidentifiedName: "Taça de Prata Ricamente Ornamentada de 1596",
      surfaceDesc: "Uma das quatro taças confeccionadas pela Condessa Bathory para suas filhas adotivas; permanece sempre fria.",
      effect: "Ação (1×/noite): preenchida com sangue humano fresco (ao menos 5 PV de dano retirados de uma criatura viva) e bebida diretamente da taça, restaura 6d8 + 6 Pontos de Vida e remove até 2 Condições Humanoides do consumidor. SINERGIA PROFANA: se usada para beber sangue colhido do Poço de Bathory, restaura 100% dos PV e rejuvenesce o consumidor em 1 ano de idade aparente. Item amaldiçoado caçado pela Ordem do Dragão."
    }),
    trv({
      id: "trv_talisma_protecao_demonios",
      name: "Talismã de Ossos contra Demônios",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 3600,
      weightKg: 0.2,
      unidentifiedName: "Pingente Esculpido em Osso Negro com Símbolos de Repulsão",
      surfaceDesc: "Talhado a partir de ossos de um demônio de Arkanun; precisa ficar 24 horas junto ao pescoço para despertar.",
      effect: "Ativa após 24 horas contínuas de uso. Enquanto ativo, irradia uma aura de 3 metros contra Corruptores (Demônios e Diabos): qualquer Corruptor que tente tocar ou atacar você corpo a corpo deve passar em um TR de Sabedoria CD 16 ou perde o ataque e recua 3 metros. USO OFENSIVO (Ação, 2×/amanhecer): você avança erguendo o talismã para forçar todos os Corruptores em 6 m a recuarem para fora da área (TR SAB CD 16)."
    }),
    trv({
      id: "trv_talisma_resistencia_morte",
      name: "Talismã de Resistência a Magias de Morte",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      attunement: true,
      valuePo: 26000,
      weightKg: 0.15,
      unidentifiedName: "Talismã Britânico de Prata Escura Gravado com Foice Partida",
      surfaceDesc: "Amuleto protetor antigo que aquece bruscamente no instante em que um feitiço mortal visa o portador.",
      effect: "Enquanto sintonizado, concede Vantagem em TR contra efeitos de morte instantânea (como Dedo da Morte ou Palavra de Poder Matar) e Resistência a dano Necrótico. SALVAGUARDA FATAL (Reação, 1×/amanhecer): sempre que uma magia ofensiva causaria dano suficiente para reduzi-lo a 0 PV ou matá-lo, o talismã absorve automaticamente METADE do dano ANTES do Teste de Resistência (reduzindo o dano a 1/4 caso passe no TR!)."
    }),

    /* ===================== TAMBORES, TARNISH, AMATERASU & TESOURAS ===================== */
    trv({
      id: "trv_tambor_mensagem",
      name: "Tambor de Mensagem",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 350,
      weightKg: 3,
      unidentifiedName: "Tambor de Pele Curada com Aro de Bronze Ressonante",
      surfaceDesc: "Tambor militar de som grave cujo eco parece viajar rente ao solo muito além do alcance comum.",
      effect: "Quando tocado ao ar livre, suas batidas são audíveis com absoluta clareza em um raio de até 60 quilômetros (independente de chuva, vento ou tempestade), permitindo transmitir códigos militares, alertas de invasão ou sinais de reunião para qualquer aliado que conheça o código rítmico combinado."
    }),
    trv({
      id: "trv_tambor_panico",
      name: "Tambor de Pânico (e Tambor de Tropas)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3600,
      weightKg: 3.5,
      unidentifiedName: "Tambor de Guerra Coberto de Pele Negra e Pinturas de Crânios",
      surfaceDesc: "Cada batida pesada deste tambor faz o coração de quem ouve acelerar em pavor irracional.",
      effect: "Ação (mantida com Ação Bônus a cada turno enquanto continuar tocando): todas as criaturas a até 30 metros que ouçam o tambor (exceto você — ou você e até 5 aliados escolhidos na variante Tambor de Tropas) devem passar em um TR de Sabedoria CD 15 ao ouvir o toque pela primeira vez e novamente a cada 5 rodadas. Em falha, ficam Amedrontadas, obrigadas a fugir usando Disparar e incapazes de se aproximar do tambor enquanto você continuar tocando."
    }),
    trv({
      id: "trv_tambor_surdez",
      name: "Tambor de Surdez",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "implements"],
      valuePo: 400,
      weightKg: 2.5,
      unidentifiedName: "Tambor Metálico Compacto com Membrana Tensa",
      surfaceDesc: "Produz um estampido oco e desconcertante que preserva apenas quem está imediatamente ao seu lado.",
      effect: "Ação (3 cargas; recupera 1d3 ao amanhecer): ao bater no tambor gastando 1 carga, dispara uma onda de choque sonora entre 1,5 m e 18 metros ao redor (você e criaturas a até 1,5 m ficam imunes!). Todas as demais criaturas na área fazem TR de Constituição CD 14 ou ficam Surdas por 1 minuto (repetindo o TR no fim de cada turno; quem falhar por 5+ também sofre 1d6 Trovejante e perde Concentração)."
    }),
    trv({
      id: "trv_tambor_elefante",
      name: "Tambor do Elefante",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "armaments"],
      valuePo: 3400,
      weightKg: 4,
      unidentifiedName: "Tambor Grande de Madeira Exótica com Presas Entalhadas",
      surfaceDesc: "Tambor pesado cujo rufar contínuo lembra o trotar de uma manada de paquidermes.",
      effect: "Ação durante 2 turnos seguidos (1× a cada 30 dias): ao tocar ininterruptamente por 2 rodadas, conjura um Elefante de Guerra (Besta Enorme, ficha do Bestiário: CA 12, 76 PV, presas +8 para 3d8+6 e pisoteio) perfeitamente leal às suas ordens por até 24 horas (ou até cair a 0 PV), servindo como montaria de cerco, carga pesada ou combatente antes de desaparecer em névoa."
    }),
    trv({
      id: "trv_tambor_trovoes",
      name: "Tambor dos Trovões (Indígena)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 3200,
      weightKg: 2.5,
      unidentifiedName: "Tambor Cerimonial Pintado com Relâmpagos e Nuvens",
      surfaceDesc: "Tambor xamânico cujas peles retesam-se e vibram sozinhas quando chove forte.",
      effect: "Utilizável apenas sob chuva torrencial ou tempestade ao ar livre. Ao tocar o tambor em ritmo crescente por 3 rodadas consecutivas (Ação por turno — se interrompido, precisa recomeçar), no final da 3ª rodada um relâmpago colossal cai das nuvens sobre um ponto visível a até 60 m (esfera de 3 m de raio), causando 9d6 de dano Elétrico + Trovejante (TR DES ou CON CD 16 metade)."
    }),
    trv({
      id: "trv_tarnish",
      name: "Tarnish (Túnica Escocesa de Coragem)",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 3600,
      weightKg: 1.2,
      unidentifiedName: "Túnica ou Colete de Lã Montanhesa Bordada com Crina de Cavalo",
      surfaceDesc: "Tecida por magos escoceses com lã das Terras Altas e fios de crina; transmite firmeza serena ao peito.",
      effect: "Pode ser vestida sob armaduras leves ou como roupa cotidiana. Enquanto a veste, você torna-se completamente IMUNE à condição Amedrontado (inclusive por magias, dragões ou auras sobrenaturais) e reduz todo dano Cortante, Perfurante e Concussão sofrido em 2 pontos por golpe (até 3 pontos em exemplares superiores)."
    }),
    trv({
      id: "trv_armadura_amaterasu",
      name: "Tatehage Okegawa Go Mai Do de Amaterasu",
      rarity: "Artefato",
      itemType: "Armadura",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por criatura Boa ou descendente celestial",
      valuePo: 0,
      weightKg: 12,
      magicBonus: 3,
      unidentifiedName: "Armadura Samurai de Madeira Laqueada e Ouro com Dragão Solar",
      surfaceDesc: "Presente de Daikoku a Amaterasu exibindo um dragão segurando o ideograma rubro do Sol; não impõe peso nem ruído.",
      effect: "ARTEFATO ORIENTAL SUPREMO. Armadura Completa +3 (CA 21 base, sem requisito de Força e sem Desvantagem em Furtividade). Concede Imunidade a Fogo e Radiante, +2 na CD e ataques de magias de Fogo/Luz, e 10 cargas (recupera 1d6+4 ao amanhecer) para conjurar Luz do Dia (1), Bola de Fogo (3), Muralha de Fogo (4) ou Explosão Solar (6) com CD 19. Ação Bônus: irradia luz solar verdadeira em 30 m de raio."
    }),
    trv({
      id: "trv_tesoura_astral",
      name: "Tesoura Astral",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 0.3,
      unidentifiedName: "Tesoura Longa de Prata Pura com Lâminas Quase Translúcidas",
      surfaceDesc: "Uma das apenas três relíquias temidas por todos os viajantes astrais; corta o ar deixando faíscas prateadas.",
      effect: "ARTEFATO TEMIDO. Enxerga automaticamente Cordões de Prata de criaturas em projeção astral ou etérea a até 18 metros. Ação (ataque corpo a corpo contra CA 15 do cordão): ao fechar as lâminas sobre o Cordão de Prata de uma criatura em Projeção Astral ou viagem espiritual, corta o elo instantaneamente — matando a vítima sem direito a Teste de Resistência (apenas Desejo ou Ressurreição Verdadeira pode trazê-la de volta). Também pode cortar portais etéreos fechando-os."
    }),
    trv({
      id: "trv_tesoura_cortar_ferro",
      name: "Tesoura de Cortar Ferro",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 400,
      weightKg: 0.5,
      unidentifiedName: "Tesoura Comum de Alfaiate com Runas Azuladas em Uma Lâmina",
      surfaceDesc: "Aparenta ser uma tesoura doméstica vulgar até suas runas azuladas acenderem ao comando verbal.",
      effect: "3 cargas (recupera 1d3 ao amanhecer): Ação Bônus, gastando 1 carga para ativar por 1 minuto. Enquanto ativa, corta sem esforço qualquer material NÃO-MÁGICO — incluindo correntes de ferro, grades de prisão, cadeados comuns, chapas metálicas finas e armaduras mundanas (1 rodada para correntes/trancas; 3 rodadas para barras grossas; não corta itens mágicos)."
    }),
    trv({
      id: "trv_tocha_magica_cinthia",
      name: "Tocha Mágica de Cinthia Boer",
      rarity: "Comum",
      itemType: "Arma",
      themes: ["implements", "armaments"],
      valuePo: 90,
      weightKg: 1.2,
      unidentifiedName: "Estrutura de Tocha Forjada Inteiramente em Ferro Escuro",
      surfaceDesc: "Forjada pela feiticeira Cinthia Boer para seu irmão aventureiro; nunca precisa de óleo, piche ou pano.",
      effect: "Ação Bônus: acende ou apaga uma chama mágica avermelhada intensa (Luz Plena 12 m + Penumbra 12 m) que nunca consome combustível e não se apaga com vento comum. Em combate emergencial, funciona como Clava mágica causando 1d4 Concussão + 1d6 de dano de Fogo."
    }),
    trv({
      id: "trv_topazio_aquo",
      name: "Topázio Aquo",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 50,
      weightKg: 0.1,
      isConsumable: true,
      unidentifiedName: "Topázio Marrom-Translúcido com Bolha de Água no Núcleo",
      surfaceDesc: "Pedra semipreciosa morna ao toque cujo centro guarda uma minúscula gota brilhante em movimento.",
      effect: "Ação (consumível): esmagada com força no solo ou na mão, libera um jato contínuo de água doce e potável por 10 minutos (cerca de 400 litros — suficiente para abastecer uma pequena vila, encher um reservatório ou apagar incêndios comuns em 3 m). Esmagá-la junto ao corpo apaga instantaneamente a condição Queimando, mas deixa o usuário Ensopado."
    }),
    trv({
      id: "trv_trabalhador_joias",
      name: "Trabalhador Maravilhoso de Joias",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 24000,
      weightKg: 1,
      unidentifiedName: "Caixinha Cúbica Oca Ornamentada com Facetas de Diamante",
      surfaceDesc: "Cubo artesanal cujo interior brilha silenciosamente enquanto remodela gemas brutas em obras-primas.",
      effect: "Coloque 1 gema NÃO-MÁGICA (valor até 1.000 po) dentro da caixa fechada e aguarde exatamente 7 dias sem abrir nem sofrer Dissipar Magia. Ao final, role 1d10: em 2–10 (90%), a gema emerge lapidada com perfeição sobrenatural valendo 5× a 10× seu valor original (máx. +5.000 po de ganho por semana); em 1 (ou se aberta antes dos 7 dias), a gema se reduz a pó sem valor."
    }),
    trv({
      id: "trv_triturador_joias",
      name: "Triturador Maravilhoso de Joias",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      cursed: true,
      valuePo: 350,
      weightKg: 1,
      unidentifiedName: "Caixinha Cúbica Ornamentada Idêntica ao Trabalhador de Joias",
      surfaceDesc: "Criado por acidente em tentativas falhas de replicar o Trabalhador de Joias; odiado por mercadores e adorado por alquimistas.",
      effect: "Qualquer gema ou joia colocada em seu interior e fechada por 1 minuto é moída instantaneamente em um pó finíssimo semelhante a talco — pronto para uso como componente material de magias (pó de diamante, rubi ou safira sem perda de massa!). Contra gemas mágicas, o portador ou gema faz TR CAR CD 15 para resistir à pulverização."
    }),

    /* ===================== TROMBETA, TUBOS, TURMALINA, TURQUESA, TZIANNI, UNGUENTO & URNAS ===================== */
    trv({
      id: "trv_trombeta_heimdall",
      name: "Trombeta de Heimdall (Gjallarhorn)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 3,
      unidentifiedName: "Grande Trompa Curva de Ouro e Chifre com Runas da Bifrost",
      surfaceDesc: "Relíquia do guardião da Ponte Arco-Íris que liga Asgard ao mundo mortal; seu som atravessa os Nove Reinos.",
      effect: "ARTEFATO NÓRDICO. Ao soprar a trombeta (Ação, 1×/semana): (1) O brado ressoa por todo o plano e alcança Asgard/Planos Celestiais — alertando deuses, heróis nórdicos e Valquírias de ameaças apocalípticas; (2) Todos os inimigos em um Cone de 18 metros sofrem 8d8 de dano Trovejante (TR CON CD 20 metade), ficam Surdos por 10 min e caem Caídos; (3) Todos os aliados em 30 m curam 4d8 PV, removem Amedrontado e ganham Vantagem no próximo ataque."
    }),
    trv({
      id: "trv_tubo_diminuicao",
      name: "Tubo de Diminuição Animal",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 200,
      weightKg: 0.15,
      isConsumable: true,
      unidentifiedName: "Tubo de Ensaio Rolhado Contendo Um Pequeno Animal Adormecido",
      surfaceDesc: "Frasco de vidro simples onde uma miniatura imóvel de urso, cavalo, leão, lobo ou elefante repousa em estase.",
      effect: "Mantém 1 Besta mundana encolhida em animação suspensa indefinidamente (sem precisar de comida ou água). Ação (consumível; arremesso até 9 m): ao quebrar o tubo, o animal desperta e expande-se imediatamente para seu tamanho real adulto em 1 rodada (ex.: Urso Pardo, Leão, Tigre, Cavalo, Crocodilo ou Elefante — ficha do Bestiário). ATENÇÃO: o animal é comum e NÃO obedece magicamente a quem quebrou o tubo!"
    }),
    trv({
      id: "trv_turmalina_namtar",
      name: "Turmalina de Namtar",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: "Requer Sintonização por devoto das tradições babilônicas/mesopotâmicas",
      cursed: true,
      valuePo: 20000,
      weightKg: 0.15,
      unidentifiedName: "Turmalina em Moldura de Cobre Coberta de Escrita Cuneiforme",
      surfaceDesc: "Medalha abençoada pelo deus das pragas do submundo babilônico; fatal para profanadores de fora de sua fé.",
      effect: "Enquanto vestida por um devoto legítimo de Namtar (ou descendente das tradições babilônicas), concede IMUNIDADE ABSOLUTA a todas as doenças (naturais e mágicas) e Resistência a dano de Veneno e Necrótico. MALDIÇÃO DOS PROFANADORES: se qualquer pessoa fora dos critérios religiosos do deus tentar ativar a turmalina, ela contrai instantaneamente pragas devastadoras — sofrendo 10d10 de dano Necrótico (TR CON CD 19 metade) e doença terminal até receber Restauração Maior."
    }),
    trv({
      id: "trv_turquesa_salvadora",
      name: "Turquesa Salvadora (Pedra de Simulacro)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 1500,
      weightKg: 0.1,
      isConsumable: true,
      unidentifiedName: "Gema Turquesa Lisa Com Brilho Ilusório Interno",
      surfaceDesc: "Pedra de fuga emergencial que parece projetar um reflexo duplo da mão de quem a segura.",
      effect: "Ação ou Reação ao sofrer dano (consumível): ao esmagar a turquesa, você fica instantaneamente Invisível por até 1 hora (encerra se atacar ou conjurar) enquanto uma ilusão tridimensional perfeita sua (com som e movimento de combate) permanece no seu lugar lutando ou fingindo cair morta no próximo golpe recebido — enganando completamente perseguidores (Investigação CD 17) enquanto você foge em segurança!"
    }),
    trv({
      id: "trv_tzianni",
      name: "Tzianni (Espada de Hermod)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por criatura honesta em causa nobre",
      valuePo: 125000,
      weightKg: 1.8,
      magicBonus: 3,
      unidentifiedName: "Espada Longa Nórdica de Aço Prateado que Crepita Diante de Mentiras",
      surfaceDesc: "Lâmina do deus mensageiro Hermod, filho de Odin; rejeita mãos desonestas com descargas elétricas.",
      effect: "Espada Longa Lendária +3 (qualquer criatura Maligna que tente empunhá-la sofre 3d6 Elétrico por rodada). FORMA DE LANÇA SERRILHADA (Ação Bônus, quando enfrentando Gigantes/Jotuns ou Dragões Brancos): transforma-se em uma Lança Serrilhada +3 com Alcance 3 m que causa 2d6 + 3 + FOR Perfurante + 2d6 Elétrico extra contra essas criaturas!"
    }),
    trv({
      id: "trv_unguento_anubis",
      name: "Unguento de Anúbis (3 Doses)",
      rarity: "Muito Raro",
      itemType: "Óleo",
      themes: ["relics", "arcana"],
      valuePo: 8000,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Pote de Ouro em Forma de Cabeça de Chacal com Óleo Negro",
      surfaceDesc: "Óleo denso como petróleo criado para extrair a verdade absoluta de conspiradores contra os faraós.",
      effect: "Contém 3 doses (consumível). Ação (toque na pele exposta de uma criatura viva): o alvo deve passar em um TR de Sabedoria CD 19; se falhar, por 1 minuto fica absolutamente compelido a dizer apenas a verdade e a responder honestamente revelando um segredo guardado para cada pergunta direta feita pelo interrogador (funciona mesmo contra criaturas normalmente resistentes a Zona da Verdade)."
    }),
    trv({
      id: "trv_urna_michaelli",
      name: "Urna de Michaelli (Fortuna do Viajante)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      attunement: true,
      valuePo: 400,
      weightKg: 0.8,
      unidentifiedName: "Pequena Urna de Cerâmica Pintada com Portões de Cidade",
      surfaceDesc: "Criada pelo mago Michaelli; aquece suavemente sempre que o portador entra em um povoado novo.",
      effect: "Durante os primeiros 30 dias em que você permanecer em qualquer cidade ou vila nova onde nunca tenha usado a urna recentemente, você desfruta de sorte social notável: tem Vantagem em testes de Carisma (Persuasão) para conseguir hospedagem, trabalho, contatos ou novos aliados e paga 20% menos em estalagens comuns. Após 30 dias na mesma cidade, o encanto adormece até você mudar-se para outro assentamento."
    }),
    trv({
      id: "trv_urna_sabia_aurelius",
      name: "Urna Sábia de Aurélius",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 350,
      weightKg: 1.2,
      unidentifiedName: "Urna Fechada de Madeira Leve Cheia de Tabletes Tilintantes",
      surfaceDesc: "Abriga centenas de plaquinhas de madeira — jamais olhe para dentro dela, ou o encanto se desfaz para sempre.",
      effect: "Ação: pronuncie qualquer palavra, termo antigo ou nome em voz alta, enfie a mão sem olhar e retire 1 tablete de madeira. No tablete surgirá gravado o significado exato, etimologia, sinônimos e uso correto da palavra (em 1 idioma ou múltiplos idiomas na variante rara), concedendo Vantagem em testes de Inteligência (História, Arcanismo ou Investigação) ligados a tradução e etimologia. RESTRIÇÃO: olhar dentro da urna apaga permanentemente todos os tabletes."
    }),

    /* ===================== VARINHAS (V — PARTE 1: AQUA-MARINE A ESMERALDA) ===================== */
    trv({
      id: "trv_varinha_aquamarine",
      name: "Varinha de Água-Marinha (Foco Aquos)",
      rarity: "Raro",
      itemType: "Varinha",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3000,
      weightKg: 0.3,
      unidentifiedName: "Varinha Delicada Esculpida Inteiramente em Água-Marinha",
      surfaceDesc: "Haste azul-esverdeada translúcida de beleza frágil que precisa ser protegida contra quedas bruscas.",
      effect: "Funciona como Foco Arcano. Enquanto empunhada, todas as suas magias de Água ou Frio recebem +1 na CD de Resistência, +1 nas jogadas de ataque mágico e +1d4 de dano adicional (ou +1 círculo efetivo para efeitos utilitários de água). FRAGILIDADE: se você cair Caído por queda de 6+ m ou sofrer acerto Crítico em área, faça TR DES CD 12 ou a varinha racha (precisando de Consertar)."
    }),
    trv({
      id: "trv_varinha_aquamarine_menor",
      name: "Varinha de Água-Marinha (Efeitos Aquos)",
      rarity: "Comum",
      itemType: "Varinha",
      themes: ["arcana", "implements"],
      valuePo: 100,
      weightKg: 0.25,
      unidentifiedName: "Varinha Curta e Frágil de Cristal Azul-Marinho",
      surfaceDesc: "Versão mais simples da Varinha de Água-Marinha, com uma única runa aquática gravada na base.",
      effect: "Frágil contra quedas fortes. Contém 1 efeito menor de água escolhido pelo Mestre (Criar 10 L de Água, Identificar/Provar líquido à distância, Transformar água em vinho, Moldar Água, Criar superfície escorregadia, Respirar na Água por 10 min, Caminhar sobre a Água por 10 min ou Jato d'Água 1d6 Concussão). Utilizável 1×/amanhecer (Ação) sem gastar espaços de magia."
    }),
    trv({
      id: "trv_varinha_circe",
      name: "Varinha de Circe",
      rarity: "Artefato",
      itemType: "Varinha",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 0,
      weightKg: 0.4,
      unidentifiedName: "Varinha Grega Dourada Entalhada com Feras e Videiras",
      surfaceDesc: "Relíquia lendária da feiticeira da ilha de Eéia que transformou os tripulantes de Ulisses em animais.",
      effect: "ARTEFATO MITOLÓGICO. Possui 7 cargas (recupera 1d6+1 ao amanhecer). Ação (gastando 1 carga e tocando 1 criatura viva a até 1,5 m — ou qualquer criatura que tenha bebido vinho preparado pela portadora): o alvo faz um TR de Sabedoria CD 19 (com Desvantagem se estiver embriagado!) ou é transformado permanentemente em uma Besta de ND até 2 que reflita sua índole (porco, cervo, leão, cão — como Metamorfose Verdadeira, até ser revertido pela varinha ou Dissipar Magia 7º+). IMUNIDADE: ingerir uma folha de VISGO (mistletoe) torna o alvo imune à varinha por 24 horas!"
    }),
    trv({
      id: "trv_varinha_condao",
      name: "Varinha de Condão (Carvalho de Arcádia)",
      rarity: "Lendário",
      itemType: "Varinha",
      themes: ["arcana"],
      attunement: true,
      valuePo: 100000,
      weightKg: 0.4,
      unidentifiedName: "Varinha Esculpida em Madeira Dourada com Estrela na Ponta",
      surfaceDesc: "Talhada a partir de um único carvalho inteiro de Arcádia; arma tradicional das grandes Fadas-Madrinhas.",
      effect: "Contém 12 cargas (recarregáveis apenas nos Castelos das Fadas em Arcádia; na raríssima Grande Varinha de Condão com estrela de 5 pontas, funciona 3×/amanhecer indefinidamente). Ação (1 carga, alcance 18 m): transforma 1 criatura ou objeto visível em qualquer animal, vegetal ou objeto mineral de tamanho similar (TR de Sabedoria CD 17 se criatura involuntária) por 24 horas (pode desfazer antes gastando 1 carga)."
    }),
    trv({
      id: "trv_varinha_conjuracao",
      name: "Varinha de Conjuração de Objetos",
      rarity: "Raro",
      itemType: "Varinha",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 3600,
      weightKg: 0.35,
      unidentifiedName: "Varinha Negra Lisa com Riscos de Medição de Peso",
      surfaceDesc: "Haste de ébano fosco muito apreciada por viajantes pragmáticos por materializar suprimentos do nada.",
      effect: "Encontrada com 30 cargas (não recarregáveis; ou recupera 1d6/semana em variantes raras). Ação: gastando 1 carga para cada 1 kg de peso do objeto desejado, você conjura qualquer objeto mundano inanimado não-precioso (exceto ouro, prata, ferro frio ou chumbo — ex.: escada, barco pequeno, porta, carroça, corda ou tenda). Todos os objetos conjurados desaparecem em fumaça ao próximo amanhecer."
    }),
    trv({
      id: "trv_varinha_cristal",
      name: "Varinha de Cristal (Foco de Luz)",
      rarity: "Raro",
      itemType: "Varinha",
      themes: ["arcana", "relics"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3000,
      weightKg: 0.3,
      unidentifiedName: "Varinha Delicada de Cristal Puro Prismático",
      surfaceDesc: "Refrata qualquer raio de luz em pequenos arco-íris; requer cuidado extremo para não estilhaçar em quedas.",
      effect: "Funciona como Foco Arcano/Divino. Enquanto empunhada, todas as suas magias de Luz, Ilusão luminosa ou dano Radiante recebem +1 na CD de Resistência, +1 nas jogadas de ataque mágico e +1d4 de dano Radiante adicional. FRAGILIDADE: se sofrer queda de 6+ m ou impacto violento direto, faça TR DES CD 12 ou a varinha trinca até ser reparada com Consertar."
    }),
    trv({
      id: "trv_varinha_cristal_menor",
      name: "Varinha de Cristal (Efeitos de Luz)",
      rarity: "Comum",
      itemType: "Varinha",
      themes: ["arcana", "implements"],
      valuePo: 100,
      weightKg: 0.25,
      unidentifiedName: "Varinha Curta de Quartzo Transparente",
      surfaceDesc: "Versão modesta e frágil da Varinha de Cristal contendo uma única utilidade luminosa.",
      effect: "Frágil contra impactos diretos. Contém 1 efeito menor de luz escolhido pelo Mestre (Luz contínua de vela/facho colorido, Ilusão silenciosa de pequeno animal, Aura brilhante num objeto, Iluminar próprias pegadas, Ver o Invisível por 1 min ou Disfarçar-se por 10 min). Utilizável 1×/amanhecer (Ação) sem gastar espaços de magia."
    }),
    trv({
      id: "trv_varinha_descoberta_metais",
      name: "Varinha de Descoberta de Metais",
      rarity: "Incomum",
      itemType: "Varinha",
      themes: ["implements"],
      valuePo: 350,
      weightKg: 0.3,
      unidentifiedName: "Varinha Metálica Imantada Que Atrai Moedas e Pregos",
      surfaceDesc: "Muito valiosa entre garimpeiros e caçadores de tesouros; puxa suavemente na mão ao fechar os olhos.",
      effect: "Ação (à vontade): fechando os olhos e concentrando-se na varinha, sua ponta gira apontando com precisão para o maior volume de metal mais próximo em um raio de 30 metros (ouro, prata, ferro, cobre, chumbo ou níquel — atravessa pedra e terra, bloqueada por chumbo espesso), indicando o tipo de metal predominante."
    }),
    trv({
      id: "trv_varinha_deteccao_inimigos",
      name: "Varinha de Detecção de Inimigos",
      rarity: "Raro",
      itemType: "Varinha",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 2800,
      weightKg: 0.3,
      unidentifiedName: "Varinha Listrada em Verde e Negro",
      surfaceDesc: "Muito procurada por exploradores de tumbas; vibra em alerta silencioso na direção de emboscadas.",
      effect: "Contém 15 cargas (ou 7 cargas recuperando 1d6+1 ao amanhecer no padrão 5.5e). Ação: gastando 1 carga, você sente instantaneamente a direção e distância exata de todas as criaturas hostis a você em um raio de 18 metros (mesmo escondidas, atrás de portas comuns ou Invisíveis) durante 1 minuto (Concentração)."
    }),
    trv({
      id: "trv_varinha_deteccao_magia",
      name: "Varinha de Detecção de Magia",
      rarity: "Incomum",
      itemType: "Varinha",
      themes: ["arcana"],
      valuePo: 350,
      weightKg: 0.3,
      unidentifiedName: "Varinha Fina de Ferro Escuro Fosco",
      surfaceDesc: "Haste discreta que brilha com faíscas coloridas conforme a escola arcana do objeto tocado.",
      effect: "3 cargas (recupera 1d3 ao amanhecer): Ação, gastando 1 carga, você conjura Detectar Magia (alcance 9 m, 10 min) OU toca diretamente 1 objeto específico para revelar instantaneamente se ele é mágico e a qual escola/elemento de magia seu encantamento pertence."
    }),
    trv({
      id: "trv_varinha_esmeralda",
      name: "Varinha de Esmeralda (Foco da Terra)",
      rarity: "Raro",
      itemType: "Varinha",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3000,
      weightKg: 0.3,
      unidentifiedName: "Varinha de 20 cm Esculpida em Esmeralda Bruta",
      surfaceDesc: "Da grossura de um giz e surpreendentemente delicada, vibra em harmonia com cavernas e rochas.",
      effect: "Funciona como Foco Arcano/Druídico. Enquanto empunhada, todas as suas magias ligadas a Terra, Pedra, Metal ou Ácido recebem +1 na CD de Resistência, +1 nas jogadas de ataque mágico e +1d4 de dano adicional (dano dobrado contra estruturas). FRAGILIDADE: em quedas de 6+ m ou impacto violento, faça TR DES CD 12 ou a varinha racha até ser reparada."
    }),
    trv({
      id: "trv_varinha_esmeralda_menor",
      name: "Varinha de Esmeralda (Efeitos de Terra)",
      rarity: "Incomum",
      itemType: "Varinha",
      themes: ["arcana", "implements"],
      valuePo: 200,
      weightKg: 0.25,
      unidentifiedName: "Varinha Curta e Frágil de Esmeralda Bruta",
      surfaceDesc: "Irmã menor da Varinha de Esmeralda, gravada com um único sigilo mineral em sua base.",
      effect: "Frágil contra quedas fortes. Contém 1 efeito menor de terra escolhido pelo Mestre (Identificar rochas/minérios, Disparar farpas metálicas 1d8 Perfurante, Transformar pedra em lama/vidro/ferro em cubo de 30 cm, Revelar pontos fracos de muros em brilho verde, Nuvem de poeira cegante, Explodir 1 pedra em 1d6+2 ou Abrir passagem de 1 m em parede fina). Utilizável 1×/amanhecer (Ação) sem gastar espaços."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_15, {
      packId: "trevas_lote_15",
      label: "Trevas/Arkanum — Lote 15 (Sinos a Varinhas I • 45 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_15 = TREVAS_LOTE_15;
})(window);
