/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 70: BANCADA 2 — HERBALISMO
   Arquivo: data/bancadas/herbalismo.js
   Dependência: data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
   Conteúdo (100% fiel ao Guia de Xyleff & PDF Curandeiro/Xamã):
     - 8 Ramos padrão (d20) + Ramo Marrom Coringa (EXCLUSIVO Curandeiro Nv.10+)
     - 44 Receitas completas (23 Gerais + 20 Curandeiro/Doutorados + 1 Xamã)
     - Tabelas auxiliares do Curandeiro (Compatibilidade Sanguínea d8 e
       Venenos de Sangue do Dr. Morte)
     - Motor de Forrageio CSPRNG, Estoque de Boticário, Preparo com consumo
       real de ramos/moedas e registro no Inventário Unificado
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_BANCADAS;
  if (!hub || typeof hub.registerBench !== "function") {
    console.error("LIVRO_ALMA_BANCADAS não encontrado. Carregue registro-bancadas.js antes de herbalismo.js.");
    return;
  }

  /* --------------------------------------------------------------------------
     1. 9 RAMOS HERBÁCEOS (8 PADRÃO + RAMO MARROM EXCLUSIVO CURANDEIRO Nv.10+)
     -------------------------------------------------------------------------- */
  const HERB_BRANCHES = [
    { id: "amarelo",  name: "Ramo Amarelo",  color: "#e6c229", d20Min: 1,  d20Max: 4,  pricePo: 5,   buyable: true,  desc: "Revitalizante, alivia fadiga, melhora o humor e tem propriedades anti-inflamatórias." },
    { id: "verde",    name: "Ramo Verde",    color: "#3aa655", d20Min: 5,  d20Max: 8,  pricePo: 5,   buyable: true,  desc: "Equilibrante, acalma a mente, melhora o sono e tem propriedades antioxidantes." },
    { id: "laranja",  name: "Ramo Laranja",  color: "#e67e22", d20Min: 9,  d20Max: 11, pricePo: 5,   buyable: true,  desc: "Calmante, reduz ansiedade e estresse e melhora a digestão." },
    { id: "roxo",     name: "Ramo Roxo",     color: "#8e44ad", d20Min: 12, d20Max: 14, pricePo: 5,   buyable: true,  desc: "Purificante, desintoxica o corpo, melhora a função cerebral e é anti-inflamatório." },
    { id: "vermelho", name: "Ramo Vermelho", color: "#c0392b", d20Min: 15, d20Max: 16, pricePo: 50,  buyable: true,  desc: "Estimulante e energizante, melhora a concentração e a circulação sanguínea." },
    { id: "azul",     name: "Ramo Azul",     color: "#2980b9", d20Min: 17, d20Max: 18, pricePo: 50,  buyable: true,  desc: "Relaxante, alivia tensão muscular e promove paz e tranquilidade." },
    { id: "branco",   name: "Ramo Branco",   color: "#ecf0f1", d20Min: 19, d20Max: 19, pricePo: 150, buyable: true,  desc: "Purificante superior, clareza mental, paz interior e anti-inflamatório." },
    { id: "preto",    name: "Ramo Preto",    color: "#2c2c34", d20Min: 20, d20Max: 20, pricePo: 150, buyable: true,  desc: "Fortalecedor extremo, aumenta resistência física e mental, com efeito analgésico." },
    {
      id: "marrom",
      name: "Ramo Marrom (Raiz Coringa)",
      color: "#7c4f2b",
      d20Min: null,
      d20Max: null,
      pricePo: 1,
      buyable: false,
      wildcard: true,
      reqClass: "curandeiro",
      reqLevel: 10,
      exclusive: true,
      desc: "EXCLUSIVO DA CLASSE CURANDEIRO (Nv. 10+): obtido (+1) em todo forrageio bem-sucedido. Substitui qualquer cor em qualquer receita! Não pode ser comprado nem usado por outras classes."
    }
  ];

  /* --------------------------------------------------------------------------
     2. 44 RECEITAS DE HERBALISMO (23 GERAIS + 20 CURANDEIRO + 1 XAMÃ)
     -------------------------------------------------------------------------- */
  const HERB_RECIPES = [
    /* === 23 RECEITAS GERAIS === */
    { id: "antitoxina", name: "Antitoxina", pricePo: 50, scope: "Geral", tool: "kit_herbalismo", craftDC: 12,
      ingredients: { laranja: 2, verde: 2 },
      effect: "Ao beber ou administrar (Ação Bônus 5.5e), concede Vantagem em TR contra Veneno por 1 hora." },
    { id: "pocao_cura_menor", name: "Poção Não Mágica de Cura Menor", pricePo: 50, scope: "Geral", tool: "kit_herbalismo", craftDC: 11, isStarterDefault: true,
      ingredients: { roxo: 1, amarelo: 1, laranja: 1, verde: 1 }, healDice: "2d4+2",
      effect: "Cura 2d4 + 2 Pontos de Vida (funciona em campo antimagia)." },
    { id: "pocao_cura_maior", name: "Poção Não Mágica de Cura Maior", pricePo: 250, scope: "Geral", tool: "kit_herbalismo", craftDC: 15,
      ingredients: { vermelho: 1, azul: 1 }, extraItem: "Poção de Cura Menor", healDice: "4d4+4",
      effect: "Exige 1 Poção de Cura Menor + ramos. Cura 4d4 + 4 Pontos de Vida." },
    { id: "veneno_basico_5e", name: "Veneno Básico (D&D 5e)", pricePo: 50, scope: "Geral", tool: "kit_venenos", craftDC: 10,
      ingredients: { roxo: 1, amarelo: 1, laranja: 1, verde: 1 },
      effect: "Cobre 1 arma cortante/perfurante ou até 3 munições por 1 min. Alvo faz TR CON CD 10 ou sofre 1d4 Veneno." },
    { id: "veneno_basico_2024", name: "Veneno Básico (D&D 2024)", pricePo: 100, scope: "Geral", tool: "kit_venenos", craftDC: 11,
      ingredients: { azul: 1, roxo: 1, amarelo: 1 },
      effect: "Cobre 1 arma cortante/perfurante ou até 3 munições por 1 min. Acerto causa +1d4 de dano de Veneno direto." },
    { id: "racao_vegetal", name: "Ração de Viagem Vegetal (1 dia)", pricePo: 0.5, scope: "Geral", tool: "kit_herbalismo", craftDC: 10, isStarterDefault: true,
      ingredients: { diff3: 1 },
      effect: "3 ramos de cores diferentes. Alimentos desidratados sem carne que alimentam por 1 dia." },
    { id: "conservante_alimentar", name: "Conservante Alimentar", pricePo: 5, scope: "Geral", tool: "kit_herbalismo", craftDC: 10,
      ingredients: { roxo: 1, amarelo: 1 },
      effect: "Aplicado em até 5 kg de comida, adiciona +3 dias de validade (apenas 1 vez por comida)." },
    { id: "pocao_escalar", name: "Poção de Escalar", pricePo: 75, scope: "Geral", tool: "kit_herbalismo", craftDC: 13,
      ingredients: { vermelho: 1 },
      effect: "Deslocamento de escalada igual ao de caminhada e Vantagem em Atletismo para escalar por 1 hora." },
    { id: "repelente", name: "Repelente", pricePo: 5, scope: "Geral", tool: "kit_herbalismo", craftDC: 10,
      ingredients: { laranja: 1, verde: 1 },
      effect: "Nenhum inseto menor que você consegue se aproximar por 8 horas." },
    { id: "desodorante", name: "Desodorante Herbal", pricePo: 5, scope: "Geral", tool: "kit_herbalismo", craftDC: 10,
      ingredients: { roxo: 1, amarelo: 1 },
      effect: "Neutraliza odores corporais por até 24 horas (útil contra rastreamento olfativo)." },
    { id: "pomada_revitalizante", name: "Pomada Revitalizante", pricePo: 5, scope: "Geral", tool: "kit_herbalismo", craftDC: 11, isStarterDefault: true,
      ingredients: { roxo: 1, amarelo: 1, verde: 1, laranja: 1 }, healDice: "1d10",
      effect: "Passada em uma criatura durante um Descanso Curto, recupera +1d10 Pontos de Vida." },
    { id: "tonico_refrescante", name: "Tônico Refrescante", pricePo: 30, scope: "Geral", tool: "kit_herbalismo", craftDC: 12,
      ingredients: { azul: 1, roxo: 2 },
      effect: "Vantagem em TR contra Exaustão por calor extremo por 24 horas." },
    { id: "tonico_aquecimento", name: "Tônico do Aquecimento", pricePo: 30, scope: "Geral", tool: "kit_herbalismo", craftDC: 12,
      ingredients: { vermelho: 1, amarelo: 2 },
      effect: "Vantagem em TR contra Exaustão por frio extremo por 24 horas." },
    { id: "corda_canhamo", name: "Corda de Cânhamo (5 m)", pricePo: 0.1, scope: "Geral", tool: "kit_herbalismo", craftDC: 10,
      ingredients: { verde: 2 }, nonConsumable: true,
      effect: "Produz 5 metros de corda resistente de cânhamo (item permanente)." },
    { id: "tinta_herbal", name: "Tinta Herbal (150 ml)", pricePo: 5, scope: "Geral", tool: "kit_herbalismo", craftDC: 10,
      ingredients: { same2: 1 },
      effect: "2 ramos da mesma cor. Produz 150 ml de tinta durável da mesma cor dos ramos." },
    { id: "tinta_invisivel", name: "Tinta Invisível (50 ml)", pricePo: 25, scope: "Geral", tool: "kit_herbalismo", craftDC: 13,
      ingredients: { verde: 1, amarelo: 1 },
      effect: "Torna-se invisível ao secar; reaparece com chama suave ou solução reveladora." },
    { id: "kit_disfarce_herbal", name: "Kit de Disfarce Herbal", pricePo: 25, scope: "Geral", tool: "kit_herbalismo", craftDC: 12,
      ingredients: { diff4: 1 }, nonConsumable: true,
      effect: "4 ramos de cores diferentes. Funciona exatamente como um Kit de Disfarce comum." },
    { id: "perfume_herbal", name: "Perfume Herbal (240 ml)", pricePo: 5, scope: "Geral", tool: "kit_herbalismo", craftDC: 10,
      ingredients: { laranja: 1 },
      effect: "Por 1h, concede Vantagem em Persuasão ao usar a ação Influenciar em Humanoide Indiferente a 1,5 m." },
    { id: "giz_colorido", name: "Giz Colorido Herbal (10 unid.)", pricePo: 5, scope: "Geral", tool: "kit_herbalismo", craftDC: 10,
      ingredients: { any: 1 },
      effect: "10 pedaços de giz na cor do ramo usado; marcas duram 24h em pedra/madeira." },
    { id: "cola_vegetal", name: "Cola Vegetal (5 usos)", pricePo: 10, scope: "Geral", tool: "kit_herbalismo", craftDC: 11,
      ingredients: { roxo: 1, amarelo: 1 },
      effect: "Cada uso cola 2 objetos Pequenos ou menores (removida com 1 min de esforço ou água quente)." },
    { id: "oleo_vegetal", name: "Óleo Vegetal", pricePo: 0.1, scope: "Geral", tool: "kit_herbalismo", craftDC: 10,
      ingredients: { amarelo: 1, laranja: 1 }, extraItem: "Fonte de calor",
      effect: "Produz 1 frasco de óleo comum." },
    { id: "oleo_linhaca_herbal", name: "Óleo de Linhaça Fervido (1d10 usos)", pricePo: 1, scope: "Geral", tool: "kit_herbalismo", craftDC: 11, isStarterDefault: true,
      ingredients: { laranja: 1, verde: 1 }, yieldDice: "1d10",
      effect: "Produz 1d10 usos! Protege item contra umidade/oxidação por 7 dias e ignora a 1ª tentativa de quebra/desgaste na semana." },
    { id: "sabonete", name: "Sabonete Herbal", pricePo: 0.1, scope: "Geral", tool: "kit_herbalismo", craftDC: 10,
      ingredients: { roxo: 1 },
      effect: "10 min em Descanso Curto: remove sujeira, manchas não mágicas e odores fortes." },

    /* === 20 EXCLUSIVAS DE CURANDEIRO & DOUTORADOS === */
    { id: "repouso_verde", name: "Repouso Verde", pricePo: 400, scope: "Curandeiro", reqClass: "curandeiro", reqLevel: 1, tool: "kit_herbalismo", craftDC: 14,
      ingredients: { verde: 3, preto: 1, branco: 1 },
      effect: "Protege cadáver de decomposição por 5 dias e estende o prazo de ressurreição (reaplicável a cada 5 dias)." },
    { id: "pocao_folego", name: "Poção do Fôlego", pricePo: 300, scope: "Curandeiro", reqClass: "curandeiro", reqLevel: 1, tool: "kit_herbalismo", craftDC: 13,
      ingredients: { azul: 3 },
      effect: "Permite prender a respiração por 1 hora após beber." },
    { id: "antidoto_petrificacao", name: "Antídoto de Petrificação", pricePo: 150, scope: "Curandeiro", reqClass: "curandeiro", reqLevel: 1, tool: "kit_herbalismo", craftDC: 14,
      ingredients: { vermelho: 1, azul: 1 }, extraItem: "1 Ramo Branco ou Preto",
      effect: "Aplicado em criatura petrificada, despetrifica-a em 1d10 horas." },
    { id: "item_herbaceo_falso", name: "Item Herbáceo Falso (Placebo)", pricePo: 5, scope: "Curandeiro", reqClass: "curandeiro", reqLevel: 1, tool: "kit_herbalismo", craftDC: 10,
      ingredients: { any: 1 },
      effect: "Idêntico visualmente a qualquer item herbáceo, sem efeito (Farmacêutico Nv.3 ativa Efeito Placebo no 3º uso!)." },
    { id: "pocao_envenenamento", name: "Poção de Envenenamento (Ingestão)", pricePo: 500, scope: "Curandeiro", reqClass: "curandeiro", reqLevel: 1, tool: "kit_venenos", craftDC: 15,
      ingredients: { any: 1, branco: 1, preto: 1 },
      effect: "Parece poção de cura. Beber causa 3d6 Veneno + TR CON CD 13 ou Envenenado (3d6/turno; cada sucesso reduz 1d6 até 0)." },
    { id: "veneno_diluido", name: "Frasco de Veneno Diluído (×2)", pricePo: 0, scope: "Curandeiro", reqClass: "curandeiro", reqLevel: 1, tool: "kit_venenos", craftDC: 11,
      ingredients: { any: 1 }, extraItem: "1 Frasco de Veneno",
      effect: "Divide 1 frasco de veneno em 2 frascos com metade do dano original." },
    { id: "soro_verdade", name: "Soro da Verdade (Ingestão)", pricePo: 250, scope: "Curandeiro", reqClass: "curandeiro", reqLevel: 1, tool: "kit_venenos", craftDC: 12,
      ingredients: { branco: 1, azul: 1 },
      effect: "TR CAR (CD 8 + bônus de Medicina do criador) ou não pode mentir deliberadamente por 1 minuto." },
    { id: "reagente_cura_melhorada", name: "Poção de Cura Melhorada (Reagente Saturado)", pricePo: 0, scope: "Curandeiro Nv.15", reqClass: "curandeiro", reqLevel: 15, tool: "kit_herbalismo", craftDC: 18,
      ingredients: { branco: 5, vermelho: 5 }, extraItem: "Qualquer Poção de Cura",
      effect: "Dobra os dados de cura rolados! Consumidor não pode beber nenhuma outra poção por 24h." },
    { id: "reagente_veneno_melhorado", name: "Veneno Melhorado (Reagente Saturado)", pricePo: 0, scope: "Curandeiro Nv.15", reqClass: "curandeiro", reqLevel: 15, tool: "kit_venenos", craftDC: 18,
      ingredients: { preto: 5, azul: 5 }, extraItem: "1 Frasco de Veneno",
      effect: "Dobra os dados de dano do veneno! Alvo fica imune a outros venenos por 24h após sofrer o dano." },
    { id: "pocao_cura_superior", name: "Poção de Cura Superior", pricePo: 1000, scope: "Curandeiro Nv.16", reqClass: "curandeiro", reqLevel: 16, tool: "kit_herbalismo", craftDC: 17,
      ingredients: { branco: 1, preto: 1, vermelho: 1, azul: 1 }, extraItem: "Poção de Cura Maior", healDice: "8d4+8",
      effect: "Cura 8d4 + 8 Pontos de Vida." },
    { id: "pocao_cura_suprema", name: "Poção de Cura Suprema", pricePo: 3000, scope: "Curandeiro Nv.16", reqClass: "curandeiro", reqLevel: 16, tool: "kit_herbalismo", craftDC: 18,
      ingredients: { branco: 3, preto: 3 }, extraItem: "Poção de Cura Superior", healDice: "10d4+20",
      effect: "Cura 10d4 + 20 Pontos de Vida." },
    { id: "pocao_cura_completa", name: "Poção de Cura Completa", pricePo: 6000, scope: "Curandeiro Nv.16", reqClass: "curandeiro", reqLevel: 16, tool: "kit_herbalismo", craftDC: 19,
      ingredients: { branco: 3, preto: 3 }, extraItem: "Poção de Cura Suprema", healFlat: 70,
      effect: "Cura 70 PV fixos + remove Cegueira, Surdez e qualquer doença." },
    { id: "pocao_vitalidade", name: "Poção de Vitalidade", pricePo: 8000, scope: "Curandeiro Nv.16", reqClass: "curandeiro", reqLevel: 16, tool: "kit_herbalismo", craftDC: 20,
      ingredients: { branco: 3, preto: 3 }, extraItem: "Poção de Cura Completa",
      effect: "Remove toda Exaustão, doença e veneno; por 24h recupera valor máximo em Dados de Vida gastos." },
    { id: "pocao_velocidade_herb", name: "Poção de Velocidade (Herbal)", pricePo: 3000, scope: "Curandeiro Nv.16", reqClass: "curandeiro", reqLevel: 16, tool: "kit_herbalismo", craftDC: 18,
      ingredients: { branco: 3, preto: 3, vermelho: 2, azul: 2 },
      effect: "Concede os efeitos da magia Velocidade por 1 minuto sem exigir Concentração." },
    { id: "anestesico_res", name: "Anestésico da Resistência Inabalável", pricePo: 350, scope: "Farmacêutico Nv.6", reqClass: "curandeiro", reqSubclass: "Farmacêutico", reqLevel: 6, tool: "kit_herbalismo", craftDC: 15,
      ingredients: { branco: 2, any: 1 },
      effect: "Resistência a 1 tipo de dano escolhido por 10 min. Colateral: Vulnerabilidade ao mesmo dano por 30 min." },
    { id: "cura_vital_ultra", name: "Cura Vital Ultrapoderosa", pricePo: 200, scope: "Farmacêutico Nv.11", reqClass: "curandeiro", reqSubclass: "Farmacêutico", reqLevel: 11, tool: "kit_herbalismo", craftDC: 16,
      ingredients: { verde: 1, roxo: 1, amarelo: 1 },
      effect: "Cura 3d8, 5d8, 7d8 ou 9d8 à escolha. Colateral (24h depois): sofre o mesmo valor em dano irredutível!" },
    { id: "ultra_energetico", name: "Ultra Energético Incrível", pricePo: 900, scope: "Farmacêutico Nv.15", reqClass: "curandeiro", reqSubclass: "Farmacêutico", reqLevel: 15, tool: "kit_herbalismo", craftDC: 18,
      ingredients: { branco: 5, vermelho: 3, amarelo: 1, verde: 1 },
      effect: "5 min: +3 m desl., +1 Ação/turno, Vantagem em testes/TR DES, +2 CA. Colateral: +2 Exaustão ao fim." },
    { id: "ultima_pocao_suprema", name: "Última Poção de Poder Supremo", pricePo: 4500, scope: "Farmacêutico Nv.18", reqClass: "curandeiro", reqSubclass: "Farmacêutico", reqLevel: 18, tool: "kit_herbalismo", craftDC: 20,
      ingredients: { preto: 10, branco: 10, vermelho: 15, azul: 15 },
      effect: "10 min: Vantagem em todos ataques, Resistência a todo dano, +5 em testes/TR, +6 m desl. Colateral: cai a 0 PV + 5 níveis de Exaustão!" },
    { id: "substancia_clandestina", name: "Substância (Calmante Impopular)", pricePo: 150, scope: "Médico Clandestino Nv.3", reqClass: "curandeiro", reqSubclass: "Médico Clandestino", reqLevel: 3, tool: "kit_herbalismo", craftDC: 13,
      ingredients: { verde: 3 },
      effect: "Calmante inalável vendável por 150 po (altamente viciante)." },
    { id: "shake_proteico", name: "Shake Proteico", pricePo: 65, scope: "Personal Trainer Nv.6", reqClass: "curandeiro", reqSubclass: "Personal Trainer", reqLevel: 6, tool: "kit_herbalismo", craftDC: 13,
      ingredients: { verde: 3, vermelho: 1 },
      effect: "Vantagem em TR contra Exaustão por 1h e permite fazer Treinamento Intensivo durante Descanso Curto." },
    { id: "o_suco", name: "O Suco", pricePo: 1000, scope: "Personal Trainer Nv.18", reqClass: "curandeiro", reqSubclass: "Personal Trainer", reqLevel: 18, tool: "kit_herbalismo", craftDC: 19,
      ingredients: { preto: 3, branco: 3, vermelho: 1, laranja: 1 },
      effect: "24h: +4 FOR (teto 24); uso por 7 dias aumenta 1 categoria de tamanho. Colateral: Desvantagem global por N dias após parar." },
    { id: "antidoto_dr_morte", name: "Antídoto (Cura da Patologia)", pricePo: 0, scope: "Dr. Morte Nv.18", reqClass: "curandeiro", reqSubclass: "Dr. Morte", reqLevel: 18, tool: "kit_herbalismo", craftDC: 20,
      ingredients: { branco: 1, preto: 2, azul: 3, vermelho: 3, roxo: 3 },
      effect: "Cura permanentemente a doença do Dr. Morte (permite trocar de arquétipo de Curandeiro)." },

    /* === EXCLUSIVA DE XAMÃ === */
    { id: "apanhador_sonhos", name: "Apanhador de Sonhos", pricePo: 1, scope: "Xamã", reqClass: "xama", reqLevel: 2, tool: "kit_herbalismo", craftDC: 10, isStarterDefault: true,
      ingredients: { azul: 1, roxo: 1 }, extraItem: "1 Pena", nonConsumable: true,
      effect: "Quem dormir mais próximo tem Vantagem em TR contra a magia Sonho e ilusões durante o sono." }
  ];

  const HERB_RECIPES_BY_ID = {};
  HERB_RECIPES.forEach((r) => { HERB_RECIPES_BY_ID[r.id] = r; });

  /* --------------------------------------------------------------------------
     3. TABELAS AUXILIARES DO CURANDEIRO (SANGUE & DR. MORTE)
     -------------------------------------------------------------------------- */
  const BLOOD_COMPATIBILITY = [
    { d8: 1, type: "A+",  donatesTo: ["A+", "AB+"],              receivesFrom: ["A+", "A-", "O+", "O-"] },
    { d8: 2, type: "A-",  donatesTo: ["A+", "A-", "AB+", "AB-"], receivesFrom: ["A-", "O-"] },
    { d8: 3, type: "B+",  donatesTo: ["B+", "AB+"],              receivesFrom: ["B+", "B-", "O+", "O-"] },
    { d8: 4, type: "B-",  donatesTo: ["B+", "B-", "AB+", "AB-"], receivesFrom: ["B-", "O-"] },
    { d8: 5, type: "AB+", donatesTo: ["AB+"],                    receivesFrom: ["Todos"] },
    { d8: 6, type: "AB-", donatesTo: ["AB+", "AB-"],             receivesFrom: ["AB-", "A-", "B-", "O-"] },
    { d8: 7, type: "O+",  donatesTo: ["A+", "B+", "AB+", "O+"],  receivesFrom: ["O+", "O-"] },
    { d8: 8, type: "O-",  donatesTo: ["Todos"],                  receivesFrom: ["O-"] }
  ];

  const DR_MORTE_BLOOD_POISONS = [
    { hpCost: 5,   dc: 12, dmg: "1d4",  prepTime: "1 minuto" },
    { hpCost: 10,  dc: 13, dmg: "2d4",  prepTime: "2 minutos" },
    { hpCost: 30,  dc: 14, dmg: "3d6",  prepTime: "10 minutos" },
    { hpCost: 60,  dc: 15, dmg: "6d6",  prepTime: "30 minutos" },
    { hpCost: 90,  dc: 16, dmg: "9d6",  prepTime: "1 hora" },
    { hpCost: 120, dc: 17, dmg: "12d6", prepTime: "8 horas" }
  ];

  /* --------------------------------------------------------------------------
     4. ACESSO, VISIBILIDADE DO RAMO MARROM, FORRAGEIO & PREPARO
     -------------------------------------------------------------------------- */
  function checkHerbalismAccess(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const reasons = [];
    if (!p || !p.character) return { ok: false, hasProf: false, hasPhys: false, reasons: ["Selecione um personagem."] };

    const hasProf = hub.hasToolProficiency(p, "kit_herbalismo");
    const hasPhys = hub.hasPhysicalToolInInventory(p, "kit_herbalismo");
    if (!hasProf) reasons.push("Exige proficiência em Kit de Herbalismo.");
    if (opts.checkInventory !== false && !hasPhys) reasons.push("Você precisa portar um Kit de Herbalismo no Inventário.");
    return { ok: reasons.length === 0, hasProf, hasPhys, requiredToolId: "kit_herbalismo", reasons };
  }

  function getVisibleHerbBranches(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const gm = opts.gmUnlocked !== undefined ? Boolean(opts.gmUnlocked) : hub.isGmUnlocked();

    return HERB_BRANCHES.filter((b) => {
      if (!b.exclusive) return true;
      if (gm) return true;
      if (!p) return false;
      if (b.id === "marrom") {
        return opts.requireUsable ? hub.canUseBrownBranch(p, false) : hub.isCurandeiro(p);
      }
      if (b.reqClass) return hub.getClassLevel(p, b.reqClass) >= (Number(b.reqLevel) || 1);
      return true;
    });
  }

  function getEligibleHerbRecipes(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const curLvl = hub.getClassLevel(p, "curandeiro");
    const curSub = hub.norm(hub.getClassSubclass(p, "curandeiro"));
    const xamaLvl = hub.getClassLevel(p, "xama");
    const showLocked = Boolean(opts.includeLocked || hub.isGmUnlocked());

    return HERB_RECIPES.filter((r) => {
      if (showLocked) return true;
      if (!r.reqClass) return true;
      if (r.reqClass === "curandeiro") {
        if (curLvl < (Number(r.reqLevel) || 1)) return false;
        if (r.reqSubclass && !curSub.includes(hub.norm(r.reqSubclass))) return false;
        return true;
      }
      if (r.reqClass === "xama") return xamaLvl >= (Number(r.reqLevel) || 1);
      return false;
    });
  }

  function formatIngredientsText(ingMap) {
    const parts = [];
    Object.keys(ingMap || {}).forEach((k) => {
      const q = Number(ingMap[k]) || 0;
      if (q <= 0) return;
      if (k === "any") parts.push(`${q}× Qualquer cor`);
      else if (k === "same2") parts.push("2× Mesma cor");
      else if (k === "diff3") parts.push("3× Cores diferentes");
      else if (k === "diff4") parts.push("4× Cores diferentes");
      else parts.push(`${q}× ${k[0].toUpperCase()}${k.slice(1)}`);
    });
    return parts.join(" + ") || "Livre";
  }

  function rollForageHerb(isCurandeiroOrXama, curandeiroLevel, profileOverride) {
    const p = profileOverride ? hub.getProfile(profileOverride) : null;
    if (p && !hub.isGmUnlocked()) {
      const access = checkHerbalismAccess(p, { checkInventory: true });
      if (!access.ok) {
        return { ok: false, reasons: access.reasons, d20: null, branch: null, qty: 0, bonusBrown: 0 };
      }
    }

    const d20 = hub.rollDie(20);
    const branch = HERB_BRANCHES.find((b) => b.d20Min !== null && d20 >= b.d20Min && d20 <= b.d20Max) || HERB_BRANCHES[0];
    const curLvl = p ? hub.getClassLevel(p, "curandeiro") : (Number(curandeiroLevel) || 0);
    const xamaLvl = p ? hub.getClassLevel(p, "xama") : 0;
    const boosted = p ? (curLvl >= 1 || xamaLvl >= 2) : Boolean(isCurandeiroOrXama);

    const qty = boosted ? 4 : 2;
    const bonusBrown = curLvl >= 10 ? 1 : 0;

    if (p && p.inventory) {
      if (!p.inventory.herbs) p.inventory.herbs = {};
      p.inventory.herbs[branch.id] = (parseInt(p.inventory.herbs[branch.id], 10) || 0) + qty;
      if (bonusBrown > 0) {
        p.inventory.herbs.marrom = (parseInt(p.inventory.herbs.marrom, 10) || 0) + bonusBrown;
      }
      if (global.LIVRO_ALMA_STORE) global.LIVRO_ALMA_STORE.save("herbal:forage");
    }

    return { ok: true, d20, branch, qty, bonusBrown };
  }

  function rollHerbalistStock(slotsCount) {
    const count = Math.max(1, Math.min(8, parseInt(slotsCount, 10) || 4));
    const stock = {};
    for (let i = 0; i < count; i++) {
      const r = hub.rollDie(20);
      const q = hub.rollDie(4);
      const branch = HERB_BRANCHES.find((b) => b.d20Min !== null && r >= b.d20Min && r <= b.d20Max) || HERB_BRANCHES[0];
      stock[branch.id] = (stock[branch.id] || 0) + q;
    }
    return stock;
  }

  function brewHerbRecipe(recipeId, profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const st = global.LIVRO_ALMA_STORE;
    const chk = hub.canCraftRecipe("herbalismo", recipeId, p, opts);
    if (!chk.ok || !st) {
      return { ok: false, reason: (chk.reasons || ["Preparo indisponível."]).join(" • ") };
    }

    const r = chk.recipe;
    if (opts.consumeStock !== false) {
      const sp = hub.consumeHerbStock(p, r.ingredients, opts);
      if (!sp.ok) return { ok: false, reason: sp.reason };
    }

    const qty = r.yieldDice === "1d10" ? hub.rollDie(10) : 1;
    const created = st.addItemToInventory({
      name: r.name,
      category: r.nonConsumable ? "quest" : "consumable",
      subType: r.id === "oleo_linhaca_herbal" ? "oil" : "herbal",
      qty,
      weightKg: r.nonConsumable ? 1 : 0.2,
      valuePo: Number(r.pricePo) || 5,
      containerId: "cont_mochila",
      desc: r.effect
    }, p);

    st.save("bancada:herbal-brew");
    return {
      ok: true,
      recipe: r,
      qty,
      item: created,
      summary: `🌿 Preparou ${qty}× ${r.name} e guardou no Inventário!`
    };
  }

  /* --------------------------------------------------------------------------
     5. REGISTRO NA CENTRAL DE BANCADAS & COMPATIBILIDADE `LIVRO_ALMA_SISTEMAS`
     -------------------------------------------------------------------------- */
  hub.registerRecipeDomain("herbalismo", {
    label: "Herbalismo",
    catalog: HERB_RECIPES,
    byId: HERB_RECIPES_BY_ID,
    starterDefaults: ["pocao_cura_menor", "racao_vegetal", "pomada_revitalizante", "oleo_linhaca_herbal"],
    benchKey: "herbalismo",
    getAutoKnownIds(prof) {
      if (hub.isCurandeiro(prof)) {
        return { replaceAll: true, ids: getEligibleHerbRecipes(prof).map((r) => r.id) };
      }
      const extra = [];
      if (hub.getClassLevel(prof, "xama") >= 2) extra.push("apanhador_sonhos");
      return { replaceAll: false, ids: extra };
    },
    computeAllowance(prof) {
      if (hub.isCurandeiro(prof)) {
        return { eligible: true, totalFreePicks: HERB_RECIPES.length, nonDefaultKnown: getEligibleHerbRecipes(prof).length, remainingFreePicks: 0, allKnownByClass: true };
      }
      const access = checkHerbalismAccess(prof, { checkInventory: false });
      if (!access.ok) return { eligible: false, totalFreePicks: 0, nonDefaultKnown: 0, remainingFreePicks: 0, allKnownByClass: false };
      const attrs = hub.getEffectiveAttrs(prof);
      const milestones = [5, 9, 13, 17].filter((m) => hub.getTotalLevel(prof) >= m).length;
      const base = Math.max(1, 1 + Math.max(hub.getMod(attrs.INT), hub.getMod(attrs.SAB))) +
        (hub.getClassLevel(prof, "xama") >= 2 || hub.getClassLevel(prof, "druida") >= 1 ? 2 : 0);
      const defaults = ["pocao_cura_menor", "racao_vegetal", "pomada_revitalizante", "oleo_linhaca_herbal"];
      const known = hub.getKnownRecipes("herbalismo", prof);
      const nonDef = known.filter((id) => !defaults.includes(id)).length;
      return { eligible: true, totalFreePicks: base + milestones, nonDefaultKnown: nonDef, remainingFreePicks: Math.max(0, (base + milestones) - nonDef), allKnownByClass: false };
    },
    validateLearn(recipe, prof) {
      if (recipe.reqClass && !getEligibleHerbRecipes(prof).some((r) => r.id === recipe.id)) {
        return { ok: false, reason: `Receita restrita a ${recipe.scope}.` };
      }
      return { ok: true };
    }
  });

  const HERBAL_API = {
    name: "Bancada de Herbalismo",
    icon: "🌿",
    order: 2,
    requiredToolIds: ["kit_herbalismo"],
    HERB_BRANCHES,
    HERB_RECIPES,
    HERBALISM_RECIPES: HERB_RECIPES,
    HERB_RECIPES_BY_ID,
    BLOOD_COMPATIBILITY,
    DR_MORTE_BLOOD_POISONS,
    checkAccess: checkHerbalismAccess,
    getVisibleHerbBranches,
    getEligibleHerbRecipes,
    formatIngredientsText,
    rollForageHerb,
    rollHerbalistStock,
    brewHerbRecipe
  };

  hub.registerBench("herbalismo", HERBAL_API);

  // Anexa na ponte LIVRO_ALMA_SISTEMAS para retrocompatibilidade
  Object.assign(hub, {
    HERB_BRANCHES,
    HERB_RECIPES,
    HERBALISM_RECIPES: HERB_RECIPES,
    HERB_RECIPES_BY_ID,
    BLOOD_COMPATIBILITY,
    DR_MORTE_BLOOD_POISONS,
    canAccessHerbalismBench: checkHerbalismAccess,
    getVisibleHerbBranches,
    getEligibleHerbRecipes,
    rollForageHerb,
    rollHerbalistStock
  });

  global.LIVRO_ALMA_HERBALISMO = HERBAL_API;
})(window);
