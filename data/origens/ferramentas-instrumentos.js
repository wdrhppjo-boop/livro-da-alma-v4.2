/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3C, ENTREGA 3.12: FERRAMENTAS & INSTRUMENTOS (21+10)
   Arquivo: data/origens/ferramentas-instrumentos.js
   Dependência: data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
   Regras da Campanha:
     - 21 Ferramentas (Artesão & Especiais): aceitam SOMENTE Metais na Oficina
       (exceto Conjunto de Jogos), sem Graus I–V e sem Títulos.
     - Novo kit especializado v7.2: Suplementos de Detonação (`suplementos_detonacao`)
       para a Bancada de Bombas e produção de munições de armas de fogo.
     - 10 Instrumentos Musicais: PDE base de 75 po, aceitam QUALQUER família de
       material, somam bônus do Material nos testes e entram fisicamente no
       Inventário.
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ORIGENS || typeof global.LIVRO_ALMA_ORIGENS.registerTools !== "function") {
    console.error("LIVRO_ALMA_ORIGENS não encontrado. Carregue registro-origens.js antes de ferramentas-instrumentos.js.");
    return;
  }

  const ALL_FAMILIES = ["Metal", "Vegetal", "Geológico", "Orgânico"];

  global.LIVRO_ALMA_ORIGENS.registerTools([
    {
      id: "ferramentas_ferreiro", name: "Ferramentas de Ferreiro", enName: "Smith's Tools",
      costPo: 20, weightKg: 4, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: "Metal", utilizeCD: 15, attr: "FOR", spriteType: "hammer",
      desc: "Habilita forja de Metais (Tiers D/C na Bancada), reparos metálicos e abertura de fechaduras à força."
    },
    {
      id: "ferramentas_carpinteiro", name: "Ferramentas de Carpinteiro", enName: "Carpenter's Tools",
      costPo: 8, weightKg: 3, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: "Vegetal", utilizeCD: 15, attr: "FOR", spriteType: "axe",
      desc: "Habilita trabalho em Materiais Vegetais (Tiers D/C), construção de abrigos e inspeção de estruturas de madeira."
    },
    {
      id: "ferramentas_entalhador", name: "Ferramentas de Entalhador", enName: "Woodcarver's Tools",
      costPo: 1, weightKg: 2.5, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: "Vegetal", utilizeCD: 10, attr: "DES", spriteType: "dagger",
      desc: "Habilita entalhe em Materiais Vegetais (Tiers D/C), fabricação de flechas, hastes e símbolos de madeira."
    },
    {
      id: "ferramentas_joalheiro", name: "Ferramentas de Joalheiro", enName: "Jeweler's Tools",
      costPo: 25, weightKg: 1, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: "Geológico", utilizeCD: 15, attr: "INT", spriteType: "focus_crystal",
      desc: "Habilita lapidação de Materiais Geológicos (Tiers D/C) e avaliação exata de gemas e joias."
    },
    {
      id: "ferramentas_coureiro", name: "Ferramentas de Coureiro", enName: "Leatherworker's Tools",
      costPo: 5, weightKg: 2.5, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: "Orgânico", utilizeCD: 10, attr: "DES", spriteType: "dagger",
      desc: "Habilita trabalho em Materiais Orgânicos (Tiers D/C), reparo de couros, arreios e contêineres."
    },
    {
      id: "ferramentas_funileiro", name: "Ferramentas de Funileiro", enName: "Tinker's Tools",
      costPo: 50, weightKg: 5, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 20, attr: "DES", spriteType: "hammer",
      desc: "Essencial para Artífices: reparo de mecanismos finos, criação de engenhocas e suporte à Forja do Jogador."
    },
    {
      id: "ferramentas_ladrao", name: "Ferramentas de Ladrão", enName: "Thieves' Tools",
      costPo: 25, weightKg: 0.5, category: "Especial", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 15, attr: "DES", spriteType: "needle",
      desc: "Gazuas, espelho pequeno e pinças para abrir fechaduras (CD 15) e desarmar armadilhas mecânicas."
    },
    {
      id: "suprimentos_alquimista", name: "Kit de Alquimista", enName: "Alchemist's Supplies",
      costPo: 50, weightKg: 4, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 15, attr: "INT", spriteType: "focus_orb",
      desc: "Habilita a Bancada de Alquimia (Elixires, Resistências & Óleos) e identificação de substâncias alquímicas."
    },
    {
      id: "suplementos_detonacao", name: "Suplementos de Detonação", enName: "Demolition & Munitions Supplies",
      costPo: 50, weightKg: 4, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 15, attr: "INT", spriteType: "hammer",
      desc: "Moldes de chumbo, medidores de pólvora, pavios tratados e prensas manuais. Habilita exclusivamente a Bancada de Bombas e a produção de munições para armas de fogo."
    },
    {
      id: "suprimentos_cervejeiro", name: "Suprimentos de Cervejeiro", enName: "Brewer's Supplies",
      costPo: 20, weightKg: 4.5, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 15, attr: "SAB", spriteType: "focus_orb",
      desc: "Habilita a Bancada de Cervejeiro (50 bebidas alcoólicas em lote, maturação e análise de pureza de líquidos)."
    },
    {
      id: "utensilios_cozinheiro", name: "Utensílios de Cozinheiro", enName: "Cook's Utensils",
      costPo: 1, weightKg: 4, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 10, attr: "SAB", spriteType: "mace",
      desc: "Habilita a Bancada de Cozinha Monstruosa (Refeições Mágicas, Petiscos e Temperos Metamágicos)."
    },
    {
      id: "kit_herbalismo", name: "Kit de Herbalismo", enName: "Herbalism Kit",
      costPo: 5, weightKg: 1.5, category: "Especial", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 10, attr: "INT", spriteType: "focus_mistletoe",
      desc: "Habilita a Bancada de Herbalismo (Poções Não Mágicas com Ramos, Bálsamos Médicos e Poção de Cura 5.5e)."
    },
    {
      id: "kit_venenos", name: "Kit de Venenos", enName: "Poisoner's Kit",
      costPo: 50, weightKg: 1, category: "Especial", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 20, attr: "INT", spriteType: "focus_orb",
      desc: "Habilita a Bancada de Venenos (60 Venenos do sistema, incl. destilação e extração segura de toxinas)."
    },
    {
      id: "ferramentas_cartografo", name: "Ferramentas de Cartógrafo", enName: "Cartographer's Tools",
      costPo: 15, weightKg: 3, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 15, attr: "SAB", spriteType: "focus_wand",
      desc: "Permite desenhar mapas precisos de regiões exploradas e traçar rotas seguras de viagem."
    },
    {
      id: "suprimentos_caligrafo", name: "Suprimentos de Calígrafo", enName: "Calligrapher's Supplies",
      costPo: 10, weightKg: 2.5, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 15, attr: "DES", spriteType: "focus_wand",
      desc: "Habilita escrita de Pergaminhos de Magia (PHB 2024) e identificação de caligrafias e documentos."
    },
    {
      id: "kit_disfarce", name: "Kit de Disfarce", enName: "Disguise Kit",
      costPo: 25, weightKg: 1.5, category: "Especial", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 10, attr: "CAR", spriteType: "focus_amulet",
      desc: "Cosméticos, perucas e acessórios para alterar aparência e assumir identidades falsas."
    },
    {
      id: "kit_falsificacao", name: "Kit de Falsificação", enName: "Forgery Kit",
      costPo: 15, weightKg: 2.5, category: "Especial", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 15, attr: "DES", spriteType: "focus_wand",
      desc: "Tintas, lacres e selos para duplicar documentos oficiais, selos nobres e salvos-condutos."
    },
    {
      id: "ferramentas_navegador", name: "Ferramentas de Navegador", enName: "Navigator's Tools",
      costPo: 25, weightKg: 1, category: "Especial", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 10, attr: "SAB", spriteType: "focus_orb",
      desc: "Sextante, bússola e cartas náuticas para traçar cursos marítimos e evitar se perder no mar."
    },
    {
      id: "ferramentas_pedreiro", name: "Ferramentas de Pedreiro", enName: "Mason's Tools",
      costPo: 10, weightKg: 4, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 10, attr: "FOR", spriteType: "hammer",
      desc: "Cinzel e marreta para encontrar portas secretas, pontos fracos em alvenaria e reparar rochas."
    },
    {
      id: "ferramentas_vidreiro", name: "Ferramentas de Vidreiro", enName: "Glassblower's Tools",
      costPo: 30, weightKg: 2.5, category: "Artesão", allowedMaterialFamilies: ["Metal"],
      forgesFamily: null, utilizeCD: 15, attr: "INT", spriteType: "focus_crystal",
      desc: "Moldagem de frascos, lentes, recipientes alquímicos e identificação de cristais e vidros."
    },
    {
      id: "conjunto_jogos", name: "Conjunto de Jogos", enName: "Gaming Set",
      costPo: 1, weightKg: 0.5, category: "Especial", allowedMaterialFamilies: ALL_FAMILIES,
      forgesFamily: null, utilizeCD: 10, attr: "SAB", spriteType: "card",
      desc: "Dados, baralho ou tabuleiro para apostas, socialização e leitura de blefes em tavernas."
    }
  ]);

  global.LIVRO_ALMA_ORIGENS.registerInstruments([
    { id: "inst_alaude",    name: "Alaúde",            enName: "Lute",     costPo: 75, weightKg: 1,   spriteType: "focus_rod",  desc: "Instrumento de cordas clássico de bardos e menestréis (PDE 75 po; aceita qualquer material)." },
    { id: "inst_flauta",    name: "Flauta",            enName: "Flute",    costPo: 75, weightKg: 0.5, spriteType: "focus_wand", desc: "Instrumento de sopro leve e portátil (PDE 75 po; aceita qualquer material)." },
    { id: "inst_flauta_pa", name: "Flauta de Pã",      enName: "Pan Flute",costPo: 75, weightKg: 1,   spriteType: "focus_wand", desc: "Tubos melódicos apreciados por xamãs, druidas e feéricos (PDE 75 po; aceita qualquer material)." },
    { id: "inst_gaita",     name: "Gaita de Foles",    enName: "Bagpipes", costPo: 75, weightKg: 3,   spriteType: "focus_rod",  desc: "Som potente e marcante para marchas de guerra e festivais (PDE 75 po; aceita qualquer material)." },
    { id: "inst_lira",      name: "Lira",              enName: "Lyre",     costPo: 75, weightKg: 1,   spriteType: "focus_rod",  desc: "Pequena harpa de mão de timbre cristalino (PDE 75 po; aceita qualquer material)." },
    { id: "inst_tambor",    name: "Tambor",            enName: "Drum",     costPo: 75, weightKg: 1.5, spriteType: "shield_buckler", desc: "Percussão ritual e de cadência militar (PDE 75 po; aceita qualquer material)." },
    { id: "inst_trombeta",  name: "Trombeta / Chifre", enName: "Horn",     costPo: 75, weightKg: 1,   spriteType: "focus_wand", desc: "Sopro sonoro audível a longas distâncias (PDE 75 po; aceita qualquer material)." },
    { id: "inst_viola",     name: "Viola",             enName: "Viol",     costPo: 75, weightKg: 0.5, spriteType: "focus_rod",  desc: "Instrumento de arco refinado de cortes nobres (PDE 75 po; aceita qualquer material)." },
    { id: "inst_dulcimer",  name: "Dulcimer",          enName: "Dulcimer", costPo: 75, weightKg: 5,   spriteType: "focus_rod",  desc: "Cordas percutidas de ressonância harmônica rica (PDE 75 po; aceita qualquer material)." },
    { id: "inst_charamela", name: "Charamela",         enName: "Shawm",    costPo: 75, weightKg: 0.5, spriteType: "focus_wand", desc: "Instrumento de palheta brilhante típico de arautos (PDE 75 po; aceita qualquer material)." }
  ]);
})(window);
