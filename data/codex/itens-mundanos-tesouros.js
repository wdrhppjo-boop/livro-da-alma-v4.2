/* ============================================================================
   LIVRO DA ALMA v5.0 — LOTE 2 (PARTE 1): ITENS MUNDANOS, RIQUEZAS & TESOUROS
   Arquivo: data/codex/itens-mundanos-tesouros.js
   Exportação Global: window.LIVRO_ALMA_ITENS_MUNDANOS
   Uso dinâmico por:
     - js/ui/mestre/mestre-itens.js (Compêndio Universal de Itens)
     - js/ui/mestre/geradores/gen-loot.js (Gerador de Loot)
     - js/ui/mestre/geradores/gen-lojas.js (Gerador de Lojas)
   Conteúdo:
     - Equipamentos de Aventura PHB 2024 (45 itens)
     - Pacotes de Equipamento PHB 2024 (7 pacotes)
     - Montarias, Veículos & Arreios (16 itens)
     - Bens Comerciais & Mercadorias (14 itens)
     - Serviços, Hospedagem & Estilo de Vida (14 entradas)
     - 72 Gemas & Pedras Preciosas (10, 50, 100, 500, 1.000 e 5.000 po)
     - 50 Obras de Arte & Tesouros (25, 250, 750, 2.500 e 7.500 po)
     - 5 Orbes de Essência Mágica (Economia da Campanha)
   ============================================================================ */

(function (global) {
  "use strict";

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") {
      return global.LIVRO_ALMA_STORE.rollDie(s);
    }
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(s);
    }
    return Math.floor(Math.random() * s) + 1;
  }

  function pickRandom(arr) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[rollDie(arr.length) - 1] || arr[0];
  }

  function item(id, name, enName, group, valuePo, weightKg, desc, shopTypes, extra) {
    return Object.assign({
      id,
      name,
      enName: enName || "",
      group,
      valuePo: Number(valuePo) || 0,
      weightKg: Number(weightKg) || 0,
      desc: desc || "",
      shopTypes: Array.isArray(shopTypes) ? shopTypes : ["geral"],
      rarity: "Comum"
    }, extra || {});
  }

  /* --------------------------------------------------------------------------
     1. EQUIPAMENTOS DE AVENTURA (PHB 5.5e / 2024)
     -------------------------------------------------------------------------- */
  const ADVENTURING_GEAR = [
    item("eq_acido", "Ácido (Frasco)", "Acid", "Aventura", 25, 0.5,
      "Ação de Ataque (arremesso 6 m): alvo faz TR DES (CD 8 + DES + BP) ou sofre 2d6 de dano de Ácido.", ["boticario", "arcano", "negro"]),
    item("eq_agua_benta", "Água Benta (Frasco)", "Holy Water", "Aventura", 25, 0.5,
      "Ação de Ataque (arremesso 6 m): Corruptor ou Morto-Vivo faz TR DES ou sofre 2d8 de dano Radiante.", ["boticario", "arcano", "geral"]),
    item("eq_algemas", "Algemas (com Chave)", "Manacles", "Aventura", 2, 3,
      "Prendem criatura Pequena ou Média (CD 20 DES para escapar, CD 25 FOR para arrebentar, CD 15 Ferramentas de Ladrão).", ["ferreiro", "armeiro", "geral", "negro"]),
    item("eq_ampulheta", "Ampulheta", "Hourglass", "Aventura", 25, 0.5,
      "Mede intervalos precisos de 1 hora.", ["arcano", "joalheiro", "geral"]),
    item("eq_antidoto", "Antitoxina (Frasco)", "Antitoxin", "Aventura", 50, 0.05,
      "Ação Bônus: concede Vantagem em TR contra Veneno e contra a condição Envenenado por 1 hora.", ["boticario", "geral"]),
    item("eq_ariete", "Aríete Portátil", "Portable Ram", "Aventura", 4, 17.5,
      "Concede +4 em testes de Força para arrombar portas (Vantagem se outro aliado ajudar).", ["ferreiro", "armeiro"]),
    item("eq_armadilha_caca", "Armadilha de Caça", "Hunting Trap", "Aventura", 5, 12.5,
      "Ação para armar (CD 13 DES): causa 1d4 Perfurante e reduz deslocamento a 0 m até escapar (FOR CD 13).", ["ferreiro", "geral", "negro"]),
    item("eq_balanca", "Balança de Mercador", "Merchant's Scale", "Aventura", 5, 1.5,
      "Pesa moedas, gemas e pós com precisão de até 1 kg.", ["geral", "joalheiro"]),
    item("eq_barril", "Barril de Madeira", "Barrel", "Aventura", 2, 35,
      "Comporta até 150 litros de líquido ou 110 litros de sólidos.", ["geral", "taverna"]),
    item("eq_bau", "Baú Reforçado", "Chest", "Aventura", 5, 12.5,
      "Comporta até 150 kg de equipamento; pode receber cadeado.", ["geral", "ferreiro"]),
    item("eq_bolsa_componentes", "Bolsa de Componentes", "Component Pouch", "Aventura", 25, 1,
      "Contém todos os componentes materiais sem custo especificado para conjuração.", ["arcano", "boticario"]),
    item("eq_cadeado", "Cadeado de Ferro", "Lock", "Aventura", 10, 0.5,
      "Tranca portas ou baús (Ferramentas de Ladrão CD 15 para abrir sem a chave).", ["ferreiro", "geral", "negro"]),
    item("eq_cantil", "Cantil (Odre)", "Waterskin", "Aventura", 0.2, 2.5,
      "Armazena até 2 litros de água (supre 1 dia de viagem em clima temperado).", ["geral", "taverna"]),
    item("eq_corrente", "Corrente de Ferro (3 m)", "Chain", "Aventura", 5, 5,
      "10 PV, CD 20 FOR para romper; pode prender criaturas ou objetos pesados.", ["ferreiro", "armeiro"]),
    item("eq_corda", "Corda de Cânhamo (15 m)", "Rope", "Aventura", 1, 2.5,
      "2 PV; pode ser amarrada (Sobrevivência/Prestidigitação) ou rompida com FOR CD 17.", ["geral"]),
    item("eq_esferas", "Esferas de Metal (1.000 un.)", "Ball Bearings", "Aventura", 1, 1,
      "Ação: cobre área de 3×3 m; criaturas que entram fazem TR DES CD 10 ou caem Caídas.", ["ferreiro", "geral", "negro"]),
    item("eq_espelho", "Espelho de Aço Polido", "Mirror", "Aventura", 5, 0.25,
      "Útil para espiar esquinas, sinalizar com luz ou enfrentar criaturas de olhar petrificante.", ["geral", "joalheiro", "arcano"]),
    item("eq_estrepes", "Estrepes (Bolsa com 20)", "Caltrops", "Aventura", 1, 1,
      "Ação: cobre 1,5×1,5 m; TR DES CD 15 ou sofre 1 Perfurante e perde 3 m de deslocamento até receber cura.", ["ferreiro", "armeiro", "negro"]),
    item("eq_fogo_alquimico", "Fogo Alquímico (Frasco)", "Alchemist's Fire", "Aventura", 50, 0.5,
      "Arremesso 6 m (TR DES): causa 1d4 de dano de Fogo por turno (Queimando) até gastar Ação para apagar.", ["boticario", "arcano", "negro"]),
    item("eq_frasco_vidro", "Frasco / Ampola de Vidro", "Vial / Flask", "Aventura", 1, 0.05,
      "Recipiente hermético para poções, ácidos, venenos ou reagentes (até 120 ml).", ["boticario", "arcano", "geral"]),
    item("eq_gancho_escalada", "Gancho de Escalada (Arpéu)", "Grappling Hook", "Aventura", 2, 2,
      "Preso a uma corda, ancora-se em parapeitos e galhos para escalada rápida.", ["ferreiro", "geral", "negro"]),
    item("eq_grimorio_branco", "Grimório em Branco (100 pág.)", "Spellbook", "Aventura", 50, 1.5,
      "Encadernado em couro resistente com pergaminho de qualidade arcana para copiar magias.", ["arcano"]),
    item("eq_kit_escalada", "Kit de Escalada", "Climber's Kit", "Aventura", 25, 6,
      "Pitons, luvas, botas especiais e arreio. Ação para ancorar impede quedas acima de 7,5 m do ponto fixado.", ["geral", "ferreiro"]),
    item("eq_kit_socorros", "Kit de Primeiros Socorros (10 usos)", "Healer's Kit", "Aventura", 5, 1.5,
      "Ação Utilizar (1 uso): estabiliza automaticamente criatura a 0 PV sem teste de Medicina.", ["boticario", "geral"]),
    item("eq_lanterna_foco", "Lanterna Foco (Bullseye)", "Bullseye Lantern", "Aventura", 10, 1,
      "Consome 1 frasco de óleo/6h. Cone de 18 m de Luz Plena + 18 m de Penumbra.", ["ferreiro", "geral"]),
    item("eq_lanterna_furta", "Lanterna Furta-Fogo", "Hooded Lantern", "Aventura", 5, 1,
      "Consome 1 frasco de óleo/6h. Raio 9 m Luz Plena + 9 m Penumbra (pode abaixar tampa para 1,5 m).", ["ferreiro", "geral", "negro"]),
    item("eq_lupa", "Lupa de Aumento", "Magnifying Glass", "Aventura", 100, 0.1,
      "Concede Vantagem em testes para avaliar ou inspecionar detalhes minúsculos e gemas.", ["joalheiro", "arcano"]),
    item("eq_luneta", "Luneta (Telescópio)", "Spyglass", "Aventura", 1000, 0.5,
      "Amplia objetos distantes em 2× — item valioso para navegadores e batedores.", ["joalheiro", "arcano", "geral"]),
    item("eq_mochila", "Mochila de Viagem", "Backpack", "Aventura", 2, 2.5,
      "Comporta até 15 kg (30 litros) de suprimentos e equipamento pessoal.", ["geral"]),
    item("eq_oleo_frasco", "Óleo (Frasco)", "Oil", "Aventura", 0.1, 0.5,
      "Combustível para lanternas (6h) ou arremesso (6 m): alvo coberto sofre +5 de dano de Fogo ao ser incendiado.", ["geral", "boticario", "taverna"]),
    item("eq_pa", "Pá de Ferro", "Shovel", "Aventura", 2, 2.5,
      "Escava terra, areia ou trincheiras em acampamentos.", ["ferreiro", "geral"]),
    item("eq_pe_cabra", "Pé de Cabra", "Crowbar", "Aventura", 2, 2.5,
      "Concede Vantagem em testes de Força onde alavanca pode ser aplicada (portas, tampas, caixas).", ["ferreiro", "geral", "negro"]),
    item("eq_pederneira", "Pederneira (Caixa de Fogo)", "Tinderbox", "Aventura", 0.5, 0.5,
      "Ação Bônus acende tocha, lanterna ou lareira; 1 minuto para acender fogueira comum.", ["geral"]),
    item("eq_pergaminho_folha", "Pergaminho & Tinta (Conjunto)", "Parchment & Ink", "Aventura", 10, 0.1,
      "Frasco de 30 ml de tinta preta, pena e 10 folhas de pergaminho para mapas e notas.", ["geral", "arcano"]),
    item("eq_polia", "Roldana e Polia", "Block and Tackle", "Aventura", 1, 2.5,
      "Permite erguer até 4× o peso normal quando acoplada a uma corda.", ["ferreiro", "geral"]),
    item("eq_racoes", "Rações de Viagem (1 dia)", "Rations", "Aventura", 0.5, 1,
      "Carne seca, biscoitos duros, frutas secas e nozes suficientes para 1 dia de marcha.", ["geral", "taverna"]),
    item("eq_rede_caca", "Rede de Captura", "Net", "Aventura", 1, 1.5,
      "Arremesso 4,5 m (TR DES): deixa criatura Grande ou menor Impedida (CD 10 FOR ou 5 de dano Cortante para rasgar).", ["armeiro", "geral"]),
    item("eq_roupa_fina", "Roupas Finas (Nobreza)", "Fine Clothes", "Aventura", 15, 3,
      "Tecidos nobres e bordados adequados a cortes reais, bailes e audiências diplomáticas.", ["geral", "joalheiro"]),
    item("eq_roupa_viajante", "Roupas de Viajante", "Traveler's Clothes", "Aventura", 2, 2,
      "Botas resistentes, manto com capuz e túnica reforçada para estradas e clima variado.", ["geral"]),
    item("eq_robe_conjurador", "Robe de Conjurador (Base)", "Spellcaster's Robe", "Vestimenta", 10, 2,
      "Robe amplo de tecido fino preparado para receber encantamentos com Orbe de Roupas.", ["arcano", "geral"], { invCategory: "clothing", orbCategory: "roupas" }),
    item("eq_capa_capuz", "Capa com Capuz (Base)", "Hooded Cloak", "Vestimenta", 5, 1,
      "Capa longa resistente para viagem; serve de base para Capa Élfica ou Manto de Proteção.", ["geral", "arcano"], { invCategory: "clothing", orbCategory: "roupas" }),
    item("eq_saco_dormir", "Saco de Dormir", "Bedroll", "Aventura", 1, 3.5,
      "Mantém o aventureiro aquecido em descansos ao relento em climas temperados.", ["geral"]),
    item("eq_sineta", "Sino & Fio de Alarme", "Bell & Tripwire", "Aventura", 1, 0.2,
      "Monta alarme sonoro simples ao redor de acampamentos e portas.", ["geral", "negro"]),
    item("eq_tenda", "Tenda de Campanha (2 pessoas)", "Tent", "Aventura", 2, 10,
      "Abrigo de lona impermeabilizada simples para até 2 criaturas Médias.", ["geral"]),
    item("eq_tocha", "Tocha", "Torch", "Aventura", 0.01, 0.5,
      "Queima por 1 hora (Luz Plena 6 m + Penumbra 6 m). Como arma improvisada causa 1 de dano de Fogo.", ["geral", "taverna"]),
    item("eq_vara_3m", "Vara de Madeira (3 metros)", "Pole (10-foot)", "Aventura", 0.05, 3.5,
      "Clássica ferramenta de masmorreiro para sondar pisos falsos, placas de pressão e fossos.", ["geral"]),
    item("eq_veneno_basico_phb", "Veneno Básico (Frasco PHB)", "Basic Poison", "Aventura", 100, 0.05,
      "Ação Bônus: cobre 1 arma ou 3 munições por 1 min; acertos causam +1d4 de dano de Veneno.", ["boticario", "negro"])
  ];

  /* --------------------------------------------------------------------------
     2. PACOTES DE EQUIPAMENTO (PHB 2024)
     -------------------------------------------------------------------------- */
  const EQUIPMENT_PACKS = [
    item("pk_assaltante", "Pacote de Assaltante", "Burglar's Pack", "Pacote", 16, 21,
      "Mochila, 1.000 esferas, sino, 10 velas, pé de cabra, lanterna furta-fogo, 7 frascos de óleo, 5 rações, corda 15 m, pederneira e cantil.", ["geral", "negro"]),
    item("pk_diplomata", "Pacote de Diplomata", "Diplomat's Pack", "Pacote", 39, 19.5,
      "Baú, roupas finas, tinta, pena, lâmpada, 2 estojos de mapas, 4 óleos, 5 papéis, 5 pergaminhos, perfume e pederneira.", ["geral"]),
    item("pk_masmorreiro", "Pacote de Masmorreiro", "Dungeoneer's Pack", "Pacote", 12, 27.5,
      "Mochila, estrepes, pé de cabra, 2 óleos, 10 rações, corda 15 m, pederneira, 10 tochas e cantil.", ["geral", "ferreiro"]),
    item("pk_artista", "Pacote de Artista", "Entertainer's Pack", "Pacote", 40, 29,
      "Mochila, saco de dormir, sino, lanterna foco, 3 fantasias, espelho, 8 óleos, 9 rações, pederneira e cantil.", ["geral"]),
    item("pk_explorador", "Pacote de Explorador", "Explorer's Pack", "Pacote", 10, 27.5,
      "Mochila, saco de dormir, 2 óleos, 10 rações, corda 15 m, pederneira, 10 tochas e cantil.", ["geral"]),
    item("pk_sacerdote", "Pacote de Sacerdote", "Priest's Pack", "Pacote", 33, 14.5,
      "Mochila, cobertor, água benta, lâmpada, 7 rações, vestes cerimoniais e pederneira.", ["geral", "boticario"]),
    item("pk_erudito", "Pacote de Erudito", "Scholar's Pack", "Pacote", 40, 11,
      "Mochila, livro de estudos, tinta, pena, lâmpada, 10 óleos, 10 pergaminhos e pederneira.", ["geral", "arcano"])
  ];

  /* --------------------------------------------------------------------------
     3. MONTARIAS, VEÍCULOS & ARREIOS (PHB 2024)
     -------------------------------------------------------------------------- */
  const MOUNTS_VEHICLES = [
    item("mt_mula", "Mula / Burro", "Mule", "Montaria", 8, 0, "Desl. 12 m • Capacidade de carga: 210 kg. Teimoso, mas excelente animal de carga.", ["geral"]),
    item("mt_ponei", "Pônei", "Pony", "Montaria", 30, 0, "Desl. 12 m • Capacidade: 112 kg. Ideal para criaturas Pequenas.", ["geral"]),
    item("mt_cavalo_tracao", "Cavalo de Tração", "Draft Horse", "Montaria", 50, 0, "Desl. 12 m • Capacidade: 270 kg. Puxa carroças e arados.", ["geral"]),
    item("mt_cavalo_montaria", "Cavalo de Montaria", "Riding Horse", "Montaria", 75, 0, "Desl. 18 m • Capacidade: 240 kg. Montaria rápida para estradas.", ["geral"]),
    item("mt_cavalo_guerra", "Cavalo de Guerra", "Warhorse", "Montaria", 400, 0, "Desl. 18 m • Capacidade: 270 kg • Treinado para combate e armadura de montaria.", ["armeiro", "geral"]),
    item("mt_camelo", "Camelo", "Camel", "Montaria", 50, 0, "Desl. 15 m • Capacidade: 240 kg. Resistente a longas travessias em desertos.", ["geral"]),
    item("mt_mastim", "Mastim de Guarda", "Mastiff", "Montaria", 25, 0, "Desl. 12 m • Capacidade: 97 kg. Cão de guarda ou montaria para Pequenos.", ["geral"]),
    item("mt_elefante", "Elefante", "Elephant", "Montaria", 200, 0, "Desl. 12 m • Capacidade: 660 kg. Besta colossal de guerra ou transporte.", ["geral"]),
    item("mt_sela_montaria", "Sela de Montaria + Freio", "Riding Saddle", "Arreio", 10, 12.5, "Sela padrão com estribos e rédeas.", ["geral", "armeiro"]),
    item("mt_sela_militar", "Sela Militar", "Military Saddle", "Arreio", 20, 15, "Concede Vantagem em testes feitos para permanecer montado em combate.", ["armeiro"]),
    item("mt_alforje", "Alforjes de Couro", "Saddlebags", "Arreio", 4, 4, "Bolsas duplas acopladas à montaria (suportam até 30 kg).", ["geral"]),
    item("mt_barda", "Armadura de Montaria (Barda)", "Barding", "Arreio", 200, 30, "Custa 4× o valor e pesa 2× o peso de uma armadura humanoide equivalente.", ["armeiro", "ferreiro"]),
    item("vh_carroca", "Carroça (2 rodas)", "Cart", "Veículo", 15, 100, "Puxada por 1 animal; carrega até 500 kg de suprimentos.", ["geral"]),
    item("vh_carruagem", "Carruagem Fechada", "Carriage", "Veículo", 100, 300, "Puxada por 2 cavalos; transporta até 4 passageiros com proteção contra clima.", ["geral"]),
    item("vh_barco_remo", "Barco a Remo", "Rowboat", "Veículo", 50, 50, "Desl. 2,5 km/h • 50 PV, CA 11 • Leva até 4 criaturas Médias.", ["geral"]),
    item("vh_veleiro", "Veleiro (Navio de Viagem)", "Sailing Ship", "Veículo", 10000, 0, "Desl. 3 km/h • 300 PV, CA 15, Limiar de Dano 15 • Tripulação 20 + 20 passageiros.", ["geral"])
  ];

  /* --------------------------------------------------------------------------
     4. BENS COMERCIAIS & MERCADORIAS (PHB 2024)
     -------------------------------------------------------------------------- */
  const TRADE_GOODS = [
    item("tr_trigo", "Trigo (500 g)", "Wheat", "Mercadoria", 0.01, 0.5, "Grão básico comercializado em sacas.", ["geral", "taverna"]),
    item("tr_farinha", "Farinha (500 g)", "Flour", "Mercadoria", 0.02, 0.5, "Base para pães e suprimentos de viagem.", ["geral", "taverna"]),
    item("tr_sal", "Sal (500 g)", "Salt", "Mercadoria", 0.05, 0.5, "Conservante essencial de carnes e alimentos.", ["geral", "taverna"]),
    item("tr_ferro_barra", "Barra de Ferro (500 g)", "Iron Ingot", "Mercadoria", 0.1, 0.5, "Lingote bruto para forja básica.", ["ferreiro", "geral"]),
    item("tr_cobre_barra", "Barra de Cobre (500 g)", "Copper Ingot", "Mercadoria", 0.5, 0.5, "Metal comercial equivalente a 50 PC.", ["ferreiro", "joalheiro"]),
    item("tr_gengibre", "Gengibre / Canela (500 g)", "Ginger / Cinnamon", "Mercadoria", 1, 0.5, "Especiaria aromática valorizada em tavernas e boticários.", ["boticario", "taverna", "geral"]),
    item("tr_pimenta", "Pimenta-do-Reino (500 g)", "Pepper", "Mercadoria", 2, 0.5, "Tempero fino de alta liquidez em mercados.", ["boticario", "taverna", "geral"]),
    item("tr_cravo", "Cravo-da-Índia (500 g)", "Cloves", "Mercadoria", 3, 0.5, "Especiaria rara importada de regiões tropicais.", ["boticario", "geral"]),
    item("tr_prata_barra", "Barra de Prata (500 g)", "Silver Ingot", "Mercadoria", 5, 0.5, "Lingote de prata pura (vale 5 po em qualquer reino).", ["joalheiro", "ferreiro"]),
    item("tr_seda", "Seda Fina (1 m²)", "Silk", "Mercadoria", 10, 0.2, "Tecido nobre leve e muito procurado por alfaiates.", ["geral", "joalheiro"]),
    item("tr_acafrao", "Açafrão (500 g)", "Saffron", "Mercadoria", 15, 0.5, "Especiaria dourada raríssima — vale mais que prata por peso.", ["boticario", "joalheiro", "taverna"]),
    item("tr_ouro_barra", "Barra de Ouro (500 g)", "Gold Ingot", "Mercadoria", 50, 0.5, "Lingote de ouro cunhado aceito como moeda comercial integral.", ["joalheiro", "negro"]),
    item("tr_platina_barra", "Barra de Platina (500 g)", "Platinum Ingot", "Mercadoria", 500, 0.5, "Reserva de valor portátil de grandes casas mercantes.", ["joalheiro", "negro"]),
    item("tr_peles_exoticas", "Fardo de Peles Exóticas", "Exotic Furs", "Mercadoria", 25, 5, "Peles curtidas de bestas árticas ou das montanhas.", ["geral", "armeiro"])
  ];

  /* --------------------------------------------------------------------------
     5. SERVIÇOS, ESTALAGEM & ESTILO DE VIDA (PHB 2024)
     -------------------------------------------------------------------------- */
  const SERVICES = [
    item("sv_estalagem_esqu", "Estalagem: Esqualidez (Noite)", "Inn: Squalid", "Serviço", 0.07, 0, "Chão de palha úmido, alto risco de furto ou doença.", ["taverna"]),
    item("sv_estalagem_pobre", "Estalagem: Pobre (Noite)", "Inn: Poor", "Serviço", 0.1, 0, "Dormitório coletivo simples com cobertor rústico.", ["taverna"]),
    item("sv_estalagem_mod", "Estalagem: Modesta (Noite)", "Inn: Modest", "Serviço", 0.5, 0, "Quarto simples limpo com tranca básica.", ["taverna"]),
    item("sv_estalagem_conf", "Estalagem: Confortável (Noite)", "Inn: Comfortable", "Serviço", 0.8, 0, "Quarto privativo aquecido com banho quente.", ["taverna"]),
    item("sv_estalagem_rico", "Estalagem: Rico (Noite)", "Inn: Wealthy", "Serviço", 2, 0, "Suíte ampla com serviço de quarto e segurança.", ["taverna"]),
    item("sv_estalagem_arist", "Estalagem: Aristocrático (Noite)", "Inn: Aristocratic", "Serviço", 4, 0, "Aposentos luxuosos com criadagem exclusiva e vinho fino.", ["taverna"]),
    item("sv_refeicao_mod", "Refeição + Caneca de Cerveja", "Modest Meal & Ale", "Serviço", 0.34, 0, "Ensopado quente, pão fresco e caneca de cerveja da casa.", ["taverna"]),
    item("sv_banquete", "Banquete Nobre (por pessoa)", "Banquet", "Serviço", 10, 0, "Vários pratos elaborados, carnes assadas e vinhos raros.", ["taverna"]),
    item("sv_estabulo", "Estábulo & Forragem (1 dia)", "Stabling", "Serviço", 0.5, 0, "Abrigo seguro, água e ração para 1 montaria.", ["taverna", "geral"]),
    item("sv_mensageiro", "Mensageiro (por km)", "Messenger", "Serviço", 0.02, 0, "Entrega cartas lacradas a cavalo entre cidades próximas.", ["geral", "taverna"]),
    item("sv_trabalhador", "Ajudante Comum (por dia)", "Untrained Hireling", "Serviço", 0.2, 0, "Carregador, guia local, escavador ou tocheiro não treinado.", ["geral", "taverna"]),
    item("sv_especialista", "Especialista / Mercenário (dia)", "Skilled Hireling", "Serviço", 2, 0, "Escolta armada, tradutor, escriba ou artesão qualificado.", ["taverna", "armeiro", "negro"]),
    item("sv_magia_1", "Conjuração Paga (1º Círculo)", "Spellcasting Service (1st)", "Serviço", 50, 0, "Ex.: Curar Ferimentos, Identificação ou Detectar Veneno em templo/guilda (+custo material).", ["arcano", "boticario"]),
    item("sv_magia_3", "Conjuração Paga (3º Círculo)", "Spellcasting Service (3rd)", "Serviço", 300, 0, "Ex.: Remover Maldição, Dissipar Magia ou Revivificar (+componentes materiais).", ["arcano", "boticario"])
  ];

  /* --------------------------------------------------------------------------
     6. GEMAS & PEDRAS PRECIOSAS (72 GEMAS EM 6 PATAMARES DMG 2024)
     -------------------------------------------------------------------------- */
  const GEMS_BY_TIER = {
    10: [
      { name: "Azurita", desc: "Pedra azul-escura opaca manchada." },
      { name: "Ágata Listrada", desc: "Translúcida em faixas marrons, azuis, brancas ou vermelhas." },
      { name: "Quartzo Azul", desc: "Transparente de tom azul-pálido." },
      { name: "Ágata Olho", desc: "Círculos translúcidos cinzentos, brancos e marrons." },
      { name: "Hematita", desc: "Opaca cinza-escura de brilho metálico." },
      { name: "Lápis-Lazúli", desc: "Azul-escuro opaco salpicado de manchas douradas." },
      { name: "Malaquita", desc: "Opaca em estrias de verde claro e escuro." },
      { name: "Ágata Musgo", desc: "Translúcida rosa ou amarela com marcas verdes." },
      { name: "Obsidiana", desc: "Vidro vulcânico negro opaco muito polido." },
      { name: "Rodocrosita", desc: "Opaca de tom rosa-claro." },
      { name: "Olho-de-Tigre", desc: "Translúcida marrom com centro dourado brilhante." },
      { name: "Turquesa", desc: "Azul-esverdeada opaca muito usada em amuletos." }
    ],
    50: [
      { name: "Pedra-de-Sangue", desc: "Cinza-escura opaca com pintas vermelhas vivas." },
      { name: "Cornalina", desc: "Opaca alaranjada a vermelho-castanha." },
      { name: "Calcedônia", desc: "Opaca de branco leitoso puro." },
      { name: "Crisoprásio", desc: "Translúcida de verde-maçã brilhante." },
      { name: "Citrino", desc: "Transparente amarelo-castanho dourado." },
      { name: "Jaspe", desc: "Opaca azul, preta ou castanha." },
      { name: "Pedra-da-Lua", desc: "Translúcida branca com brilho azulado lunar." },
      { name: "Ônix", desc: "Opaca em bandas negras e brancas." },
      { name: "Quartzo Fumê", desc: "Transparente acinzentado ou amarelado." },
      { name: "Sardônica", desc: "Opaca em faixas vermelhas e brancas." },
      { name: "Quartzo Rosa Estrela", desc: "Translúcida rosada com estrela branca central." },
      { name: "Zircão", desc: "Transparente azul-esverdeado pálido." }
    ],
    100: [
      { name: "Âmbar", desc: "Resina fossilizada dourada transparente." },
      { name: "Ametista", desc: "Transparente de roxo profundo." },
      { name: "Crisoberilo", desc: "Transparente amarelo-esverdeado cintilante." },
      { name: "Coral Vermelho", desc: "Opaco carmesim esculpido." },
      { name: "Granada", desc: "Transparente vermelha, castanha ou violeta." },
      { name: "Jade", desc: "Translúcida verde-claro, escuro ou branco." },
      { name: "Azeviche", desc: "Opaca negra intensa muito leve." },
      { name: "Pérola", desc: "Opaca branca, dourada ou rosada lustrosa." },
      { name: "Espinélio", desc: "Transparente vermelho vivo ou verde-escuro." },
      { name: "Turmalina", desc: "Transparente verde-pálido, azul ou rosa." }
    ],
    500: [
      { name: "Alexandrita", desc: "Transparente verde-escura que muda p/ púrpura à luz de velas." },
      { name: "Água-Marinha", desc: "Transparente azul-esverdeada cristalina." },
      { name: "Pérola Negra", desc: "Opaca negra pura de brilho iridescente." },
      { name: "Espinélio Azul", desc: "Transparente de azul profundo intenso." },
      { name: "Peridoto", desc: "Transparente verde-oliva luminoso." },
      { name: "Topázio Imperial", desc: "Transparente amarelo-dourado impecável." }
    ],
    1000: [
      { name: "Opala Negra", desc: "Translúcida verde-escura com lampejos dourados e pretos." },
      { name: "Safira Azul", desc: "Transparente azul-celeste a azul-marinho puro." },
      { name: "Esmeralda", desc: "Transparente verde-brilhante profundo." },
      { name: "Opala de Fogo", desc: "Translúcida vermelho-chama incandescente." },
      { name: "Opala Branca", desc: "Translúcida azul-pálida com manchas verdes e douradas." },
      { name: "Rubi Estrela", desc: "Translúcido rubi com estrela branca no centro." },
      { name: "Safira Estrela", desc: "Translúcida azul com estrela branca luminosa." },
      { name: "Safira Amarela", desc: "Transparente amarelo-sol ardente." }
    ],
    5000: [
      { name: "Safira Negra", desc: "Translúcida negra com reflexos cintilantes raros." },
      { name: "Diamante", desc: "Transparente puro (incolor, azul-gelo ou rosado) — componente de Ressurreição." },
      { name: "Jacinto", desc: "Transparente laranja-fogo brilhante." },
      { name: "Rubi Sangue-de-Pombo", desc: "Transparente carmesim perfeito de pureza real." }
    ]
  };

  const GEMS_LIST = [];
  Object.keys(GEMS_BY_TIER).forEach((tierStr) => {
    const val = Number(tierStr);
    const rar = val >= 5000 ? "Lendário" : (val >= 1000 ? "Muito Raro" : (val >= 500 ? "Raro" : (val >= 50 ? "Incomum" : "Comum")));
    GEMS_BY_TIER[tierStr].forEach((g, idx) => {
      GEMS_LIST.push(item(
        `gem_${val}_${idx + 1}`,
        `${g.name} (${val.toLocaleString("pt-BR")} po)`,
        g.name,
        "Gema",
        val,
        0.02,
        g.desc,
        ["joalheiro", "negro", "arcano"],
        { rarity: rar, gemTierPo: val }
      ));
    });
  });

  /* --------------------------------------------------------------------------
     7. OBRAS DE ARTE & TESOUROS COMERCIAIS (50 OBJETOS EM 5 PATAMARES DMG)
     -------------------------------------------------------------------------- */
  const ART_BY_TIER = {
    25: [
      "Jarro de prata finamente gravado",
      "Estatueta de osso esculpida à mão",
      "Bracelete de ouro fino simples",
      "Vestimenta de tecido dourado bordado",
      "Máscara de veludo preto costurada com fios de prata",
      "Cálice de cobre com filigrana de prata",
      "Par de dados de osso gravados com runas",
      "Pequeno espelho em moldura de madeira pintada",
      "Lenço de seda bordado com brasão nobre",
      "Medalhão de ouro contendo retrato pintado"
    ],
    250: [
      "Anel de ouro cravejado com pedras-de-sangue",
      "Estatueta de marfim de um herói antigo",
      "Bracelete largo de ouro maciço",
      "Colar de prata com pingente de gema",
      "Coroa de bronze polido de um antigo senhor",
      "Robe de seda bordado com fios de ouro",
      "Tapeçaria grande e bem preservada (2×3 m)",
      "Caneca de latão decorada com jades",
      "Caixa de miniaturas de animais em turquesa",
      "Gaiola de pássaro em ouro com filigrana de eletro"
    ],
    750: [
      "Cálice de prata cravejado com pedras-da-lua",
      "Espada longa cerimonial folheada a prata com azeviche no pomo",
      "Harpa esculpida em madeira exótica com marfim e zircão",
      "Ídolo pequeno de ouro maciço",
      "Pente de ouro em forma de dragão com olhos de granada",
      "Rolha de garrafa em ouro gravada com folhas e ametistas",
      "Adaga cerimonial de eletro com pérola negra no pomo",
      "Broche de prata e ouro de antiga ordem cavaleiresca",
      "Estatueta de obsidiana com incrustações de ouro",
      "Máscara de guerra dourada pintada"
    ],
    2500: [
      "Corrente fina de ouro cravejada com opala de fogo",
      "Pintura obra-prima antiga em moldura dourada",
      "Manto de seda e veludo bordado com inúmeras pedras-da-lua",
      "Bracelete de platina cravejado com safira azul",
      "Luva bordada com lascas de pedras preciosas",
      "Tornozeleira cravejada de joias reais",
      "Caixa de música em ouro de engenharia élfica",
      "Tiara de ouro com quatro águas-marinhas",
      "Tapa-olho com olho falso de safira e pedra-da-lua",
      "Colar de pequenas pérolas rosadas raras"
    ],
    7500: [
      "Coroa de ouro cravejada de diamantes e rubis",
      "Anel de platina adornado com joias imperiais",
      "Estatueta pequena de ouro cravejada de rubis",
      "Taça de ouro incrustada de esmeraldas",
      "Caixa de joias de ouro com filigrana de platina",
      "Sarcófago infantil pintado em folha de ouro",
      "Jogo de tabuleiro em jade com peças de ouro maciço",
      "Chifre de bebida em marfim cravejado com filigrana de ouro",
      "Cetro real de platina coroado por uma safira estrela",
      "Relicário de cristal e platina de uma dinastia perdida"
    ]
  };

  const ART_LIST = [];
  Object.keys(ART_BY_TIER).forEach((tierStr) => {
    const val = Number(tierStr);
    const rar = val >= 7500 ? "Lendário" : (val >= 2500 ? "Muito Raro" : (val >= 750 ? "Raro" : (val >= 250 ? "Incomum" : "Comum")));
    ART_BY_TIER[tierStr].forEach((desc, idx) => {
      ART_LIST.push(item(
        `art_${val}_${idx + 1}`,
        `${desc} (${val.toLocaleString("pt-BR")} po)`,
        "",
        "Obra de Arte",
        val,
        val >= 2500 ? 1.5 : 0.5,
        `Objeto de arte e coleção negociável pelo valor integral (${val.toLocaleString("pt-BR")} po) em cidades ou joalheiros.`,
        ["joalheiro", "negro"],
        { rarity: rar, artTierPo: val }
      ));
    });
  });

  /* --------------------------------------------------------------------------
     8. ORBES DE ESSÊNCIA MÁGICA TIPADOS (5 RARIDADES × 13 SUBTIPOS = 65 ORBES)
     -------------------------------------------------------------------------- */
  const FALLBACK_ORB_CATS = {
    universal:         { label: "Universal (Essência Pura)", short: "Universal",   shopTypes: ["arcano", "negro"],            desc: "Coringa raro — pode ser usado em qualquer categoria de equipamento." },
    espadas:           { label: "Espadas",                   short: "Espadas",     shopTypes: ["ferreiro", "armeiro", "arcano"], desc: "Exclusivo para Espadas." },
    sutis:             { label: "Armas Sutis",               short: "Sutis",       shopTypes: ["armeiro", "negro", "arcano"],    desc: "Exclusivo para Armas Sutis." },
    haste:             { label: "Armas de Haste",            short: "Haste",       shopTypes: ["ferreiro", "armeiro", "arcano"], desc: "Exclusivo para Armas de Haste." },
    corporais:         { label: "Armas Corporais",           short: "Corporais",   shopTypes: ["armeiro", "negro", "arcano"],    desc: "Exclusivo para Armas Corporais." },
    colossais:         { label: "Armas Colossais",           short: "Colossais",   shopTypes: ["ferreiro", "armeiro", "arcano"], desc: "Exclusivo para Armas Colossais." },
    distancia:         { label: "Armas à Distância",         short: "Distância",   shopTypes: ["armeiro", "geral", "arcano"],    desc: "Exclusivo para Arcos, Bestas, Fundas e Armas de Fogo." },
    armaduras_leves:   { label: "Armaduras Leves",           short: "Arm. Leve",   shopTypes: ["armeiro", "geral", "arcano"],    desc: "Exclusivo para Armaduras Leves." },
    armaduras_medias:  { label: "Armaduras Médias",          short: "Arm. Média",  shopTypes: ["armeiro", "ferreiro", "arcano"], desc: "Exclusivo para Armaduras Médias." },
    armaduras_pesadas: { label: "Armaduras Pesadas",         short: "Arm. Pesada", shopTypes: ["armeiro", "ferreiro", "arcano"], desc: "Exclusivo para Armaduras Pesadas." },
    escudos:           { label: "Escudos",                   short: "Escudos",     shopTypes: ["armeiro", "ferreiro", "arcano"], desc: "Exclusivo para Escudos." },
    focos:             { label: "Focos de Conjuração",       short: "Focos",       shopTypes: ["arcano", "boticario"],           desc: "Exclusivo para Focos de Conjuração." },
    roupas:            { label: "Roupas & Vestes",           short: "Roupas",      shopTypes: ["arcano", "geral", "joalheiro"],  desc: "Exclusivo para Robes de Mago, Capas Élficas, Mantos e Vestes." }
  };

  const ORB_TIER_SPECS = [
    { id: "comum",      rarity: "Comum",      po: 50 },
    { id: "incomum",    rarity: "Incomum",    po: 250 },
    { id: "raro",       rarity: "Raro",       po: 1500 },
    { id: "muito_raro", rarity: "Muito Raro", po: 10000 },
    { id: "lendario",   rarity: "Lendário",   po: 50000 }
  ];

  const econOrbCats = (global.LIVRO_ALMA_ECONOMY && global.LIVRO_ALMA_ECONOMY.ORB_CATEGORIES) || FALLBACK_ORB_CATS;
  const econOrbOrder = (global.LIVRO_ALMA_ECONOMY && global.LIVRO_ALMA_ECONOMY.ORB_CATEGORY_ORDER) || Object.keys(FALLBACK_ORB_CATS);

  const ESSENCE_ORBS = [];
  ORB_TIER_SPECS.forEach((t) => {
    econOrbOrder.forEach((catId) => {
      const cm = econOrbCats[catId] || FALLBACK_ORB_CATS[catId];
      if (!cm) return;
      const isUniv = catId === "universal";
      const val = isUniv ? Math.round(t.po * 1.5) : t.po;
      ESSENCE_ORBS.push(item(
        `orb_${t.id}_${catId}`,
        `Orbe ${t.rarity} — ${cm.label}`,
        `${t.rarity} Essence Orb (${cm.short})`,
        "Orbe de Essência",
        val,
        0.1,
        `${cm.desc} Consumir 1 Orbe na Oficina NPC reduz o custo de encantamento ${t.rarity} de 3× para 1×.`,
        cm.shopTypes || ["arcano"],
        { rarity: t.rarity, orbTier: t.id, orbCategory: catId }
      ));
    });
  });


  const ALL_LIST = []
    .concat(ADVENTURING_GEAR, EQUIPMENT_PACKS, MOUNTS_VEHICLES, TRADE_GOODS, SERVICES, GEMS_LIST, ART_LIST, ESSENCE_ORBS);

  function getAll() {
    return ALL_LIST.slice();
  }

  function rollGem(tierPo) {
    const key = Number(tierPo) || 50;
    const pool = GEMS_LIST.filter((g) => g.gemTierPo === key);
    return pickRandom(pool.length ? pool : GEMS_LIST);
  }

  function rollArtObject(tierPo) {
    const key = Number(tierPo) || 250;
    const pool = ART_LIST.filter((a) => a.artTierPo === key);
    return pickRandom(pool.length ? pool : ART_LIST);
  }

  function registerItems(list) {
    if (!Array.isArray(list)) return 0;
    const existing = new Set(ALL_LIST.map((x) => x && x.id).filter(Boolean));
    let added = 0;
    list.forEach((raw) => {
      if (!raw || !raw.id || !raw.name || existing.has(raw.id)) return;
      const item = Object.assign({
        group: "Equipamento de Aventura",
        invCategory: "outros",
        weightKg: 0.25,
        valuePo: 0,
        desc: "",
        shopTypes: []
      }, raw);
      ALL_LIST.push(item);
      if (item.group === "Equipamento de Aventura" || item.group === "Equipamento Especial" || item.group === "Item-Chave de Aventura") {
        ADVENTURING_GEAR.push(item);
      }
      existing.add(item.id);
      added += 1;
    });
    return added;
  }

  global.LIVRO_ALMA_ITENS_MUNDANOS = {
    ADVENTURING_GEAR,
    EQUIPMENT_PACKS,
    MOUNTS_VEHICLES,
    TRADE_GOODS,
    SERVICES,
    GEMS_BY_TIER,
    GEMS_LIST,
    ART_BY_TIER,
    ART_LIST,
    ESSENCE_ORBS,
    LIST: ALL_LIST,
    getAll,
    registerItems,
    rollGem,
    rollArtObject
  };
})(window);
