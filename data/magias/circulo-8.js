/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 60: MAGIAS DE 8º CÍRCULO (PHB 2024)
   Arquivo: data/magias/circulo-8.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo: 18 Magias de 8º Círculo oficiais 5.5e (incluindo Aura Sagrada,
             Campo Antimagia, Clone, Dominar Monstro, Enfraquecer Intelecto,
             Explosão Solar, Labirinto, Mente em Branco, Palavra de Poder
             Atordoar, Semiplano, Terremoto e Tsunami).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerSpellPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue motor-magias.js antes de circulo-8.js.");
    return;
  }

  global.LIVRO_ALMA_MAGIAS.registerSpellPack("8º Círculo (5.5e)", [
    {
      n: "Antipatia/Simpatia", en: "Antipathy/Sympathy", l: 8, s: "Encantamento", t: "1 Hora", r: "18 m", d: "10 dias", c: "V, S, M",
      mat: "Pedaço de alúmen embebido em vinagre (antipatia) ou gota de mel (simpatia)", save: "SAB", cls: ["bardo", "druida", "mago"],
      desc: "Imbui objeto ou área de até 60 m de cubo para repelir (Amedrontado fugindo) ou atrair irresistivelmente um tipo específico de criatura por 10 dias (TR de SAB para resistir)."
    },
    {
      n: "Aura Sagrada", en: "Holy Aura", l: 8, s: "Abjuração", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Relicário de 1.000+ po", conc: true, save: "CON", cls: ["clerigo"],
      desc: "Emanação divina de 9 m: aliados na aura têm Vantagem em TODOS os Testes de Resistência, inimigos têm Desvantagem ao atacá-los e Corruptores/Mortos-Vivos que acertarem em CaC fazem TR de CON ou ficam Cegos."
    },
    {
      n: "Campo Antimagia", en: "Antimagic Field", l: 8, s: "Abjuração", t: "1 Ação", r: "Pessoal (3 m)", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Limalha de ferro", conc: true, cls: ["clerigo", "mago"],
      desc: "Emanação de 3 m onde toda magia (exceto Artefatos e divindades) é suprimida: magias não podem ser conjuradas, itens mágicos tornam-se mundanos, invocações somem temporariamente e áreas mágicas não penetram a aura."
    },
    {
      n: "Clone", en: "Clone", l: 8, s: "Necromancia", t: "1 Hora", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Diamante de 1.000 po, carne do alvo e recipiente selado de 2.000 po", cls: ["mago"],
      desc: "Cultiva uma réplica viva inerte de 1 criatura viva (amadurece em 120 dias): quando o original morrer, sua alma transfere-se automaticamente para o clone jovem e intacto!"
    },
    {
      n: "Controlar o Clima", en: "Control Weather", l: 8, s: "Transmutação", t: "10 Minutos", r: "Pessoal (8 km)", d: "Conc., até 8 horas", c: "V, S, M",
      mat: "Incenso queimando", conc: true, cls: ["clerigo", "druida", "mago"],
      desc: "Altera gradualmente (a cada 1d4×10 min) precipitação, temperatura e vento em raio de 8 quilômetros ao ar livre — de calmaria a nevascas, vendavais ou calor escaldante."
    },
    {
      n: "Dominar Monstro", en: "Dominate Monster", l: 8, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Conc., até 1 hora", c: "V, S",
      conc: true, save: "SAB", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Qualquer criatura visível a 18 m faz TR de SAB (Vantagem se em combate contra você) ou fica Enfeitiçada sob seu controle telepático total (repete TR ao sofrer dano).",
      up: "9º círculo: duração sobe para até 8 horas."
    },
    {
      n: "Enfraquecer Intelecto", en: "Befuddlement", l: 8, s: "Encantamento", t: "1 Ação", r: "45 m", d: "Instantânea", c: "V, S, M",
      mat: "Um punhado de esferas de argila, cristal ou vidro", save: "INT", dmg: "10d12", dmgType: "Psíquico", cls: ["bardo", "bruxo", "druida", "mago"],
      desc: "Reformulado 5.5e (substitui Feeblemind)! Destrói a clareza mental de 1 criatura: TR de INT (10d12 Psíquico em falha, metade em sucesso). Em falha, não pode conjurar magias nem realizar a ação Magia (repete TR a cada 30 dias; Restauração Maior ou Cura Completa encerram)."
    },
    {
      n: "Explosão Solar", en: "Sunburst", l: 8, s: "Evocação", t: "1 Ação", r: "45 m", d: "Instantânea", c: "V, S, M",
      mat: "Um pedaço de pedra-do-sol", save: "CON", dmg: "12d6", dmgType: "Radiante", cls: ["clerigo", "druida", "feiticeiro", "mago"],
      desc: "Luz solar ofuscante explode em esfera de 18 m de raio: TR de CON (12d6 Radiante e Cego por 1 min em falha; metade e sem cegueira em sucesso; Mortos-Vivos têm Desvantagem). Dissipa toda escuridão mágica na área."
    },
    {
      n: "Formas Animais", en: "Animal Shapes", l: 8, s: "Transmutação", t: "1 Ação", r: "9 m", d: "24 horas", c: "V, S",
      cls: ["druida"],
      desc: "Reformulado 5.5e (sem Concentração)! Transforma qualquer número de criaturas voluntárias a 9 m em Bestas Grande ou menor de ND ≤ 4 (os PV da Besta tornam-se PV Temporários). Com Ação, altera as formas novamente."
    },
    {
      n: "Labirinto", en: "Maze", l: 8, s: "Conjuração", t: "1 Ação", r: "18 m", d: "Conc., até 10 min", c: "V, S",
      conc: true, cls: ["mago"],
      desc: "Sem TR inicial! Bane instantaneamente 1 criatura visível para um semiplano labiríntico. Para escapar antes do fim da magia, o alvo precisa usar a ação Estudar e passar em teste de Investigação CD 20 (Minotauros passam automaticamente)."
    },
    {
      n: "Loquacidade", en: "Glibness", l: 8, s: "Encantamento", t: "1 Ação", r: "Pessoal", d: "1 hora", c: "V",
      cls: ["bardo", "bruxo"],
      desc: "Sem Concentração! Por 1 hora, sempre que fizer um teste de Carisma, pode substituir o número rolado no d20 por 15 natural, e qualquer magia que detecte mentiras indica que você fala a verdade."
    },
    {
      n: "Mente em Branco", en: "Mind Blank", l: 8, s: "Abjuração", t: "1 Ação", r: "Toque", d: "24 horas", c: "V, S",
      cls: ["bardo", "mago"],
      desc: "Sem Concentração! Por 24 horas, a criatura tocada fica IMUNE a dano Psíquico, imune à condição Enfeitiçado e completamente impenetrável a leitura mental, telepatia indesejada e magias de Adivinhação (até Desejo falha em espioná-la)."
    },
    {
      n: "Nuvem Incendiária", en: "Incendiary Cloud", l: 8, s: "Conjuração", t: "1 Ação", r: "45 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "DES", dmg: "10d8", dmgType: "Fogo", cls: ["druida", "feiticeiro", "mago"],
      desc: "Esfera de 6 m de raio de fumaça e brasas (Fortemente Obscurecida; afasta-se 3 m de você no início de cada turno): TR de DES ou 10d8 Fogo (metade em sucesso) ao surgir, entrar ou encerrar o turno lá."
    },
    {
      n: "Palavra de Poder Atordoar", en: "Power Word Stun", l: 8, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V",
      save: "CON", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Reformulado 5.5e! Profere uma palavra de poder contra 1 criatura visível: se ela tiver 150 PV ou menos, fica ATORDOADA sem TR inicial (repete TR de CON no fim de cada turno dela). Se tiver 151+ PV, ainda tem deslocamento reduzido a 0 até o início do seu próximo turno!"
    },
    {
      n: "Semiplano", en: "Demiplane", l: 8, s: "Conjuração", t: "1 Ação", r: "18 m", d: "1 hora", c: "S",
      cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Cria uma porta sombria em superfície plana levando a uma câmara extradimensional vazia de 9×9×9 m de pedra ou madeira (pode reconectar a qualquer semiplano existente que você conheça)."
    },
    {
      n: "Telepatia", en: "Telepathy", l: 8, s: "Adivinhação", t: "1 Ação", r: "Ilimitado", d: "24 horas", c: "V, S, M",
      mat: "Par de anéis de prata interligados", cls: ["mago"],
      desc: "Sem Concentração! Cria elo telepático bilateral com 1 criatura voluntária familiar em qualquer lugar do mesmo plano por 24 horas, transmitindo palavras, imagens, sons e sensações instantaneamente."
    },
    {
      n: "Terremoto", en: "Earthquake", l: 8, s: "Transmutação", t: "1 Ação", r: "150 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Roca quebrada", conc: true, save: "DES", dmg: "50", dmgType: "Concussão", cls: ["clerigo", "druida", "feiticeiro"],
      desc: "Tremor cataclísmico em raio de 30 m (Terreno Difícil): TR de DES ou cai Caído e conjuradores perdem Concentração (TR CON). Abre 1d6 fissuras de 3–30 m de profundidade e causa 50 de dano estrutural por turno, derrubando edifícios (TR DES ou 12d6 Concussão e soterrado)!"
    },
    {
      n: "Tsunami", en: "Tsunami", l: 8, s: "Conjuração", t: "1 Minuto", r: "Visão", d: "Conc., até 6 rodadas", c: "V, S",
      conc: true, save: "FOR", dmg: "6d10", dmgType: "Concussão", cls: ["druida"],
      desc: "Ergue uma muralha d'água colossal (90 m largura × 90 m altura × 15 m espessura): TR de FOR ou 6d10 Concussão (metade em sucesso). A cada rodada avança 15 m reduzindo altura em 15 m e dano em 1d10, arrastando criaturas e embarcações."
    }
  ]);
})(window);
