/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 61: MAGIAS DE 9º CÍRCULO (PHB 2024)
   Arquivo: data/magias/circulo-9.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo: 18 Magias de 9º Círculo oficiais 5.5e (incluindo Alterar Forma,
             Aprisionamento, Chuva de Meteoros, Cura em Massa, Desejo, Estranho,
             Metamorfose Verdadeira, Muralha Prismática, Palavra de Poder Curar,
             Palavra de Poder Matar 5.5e, Parar o Tempo, Portal, Previsão,
             Projeção Astral e Ressurreição Verdadeira).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerSpellPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue motor-magias.js antes de circulo-9.js.");
    return;
  }

  global.LIVRO_ALMA_MAGIAS.registerSpellPack("9º Círculo (5.5e)", [
    {
      n: "Alterar Forma", en: "Shapechange", l: 9, s: "Transmutação", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Diadema de jade de 1.500+ po", conc: true, cls: ["druida", "mago"],
      desc: "Reformulado 5.5e! Assume a forma de qualquer criatura vista (exceto Constructo/Morto-Vivo) de ND ≤ seu nível, mantendo suas características de classe, mente e ganhando PV Temporários iguais aos PV da forma. Pode trocar de forma com 1 Ação!"
    },
    {
      n: "Aprisionamento", en: "Imprisonment", l: 9, s: "Abjuração", t: "1 Minuto", r: "9 m", d: "Até ser dissipada", c: "V, S, M",
      mat: "Representação do alvo e componente especial de 500 po × DV do alvo", save: "SAB", cls: ["bruxo", "mago"],
      desc: "Sela permanentemente 1 criatura visível em falha no TR de SAB sob uma condição de libertação específica: Sepultamento, Acorrentamento, Prisão Protegida, Contenção em Minúscula Gema ou Sono Eterno."
    },
    {
      n: "Chuva de Meteoros", en: "Meteor Swarm", l: 9, s: "Evocação", t: "1 Ação", r: "1,5 km", d: "Instantânea", c: "V, S",
      save: "DES", dmg: "20d6+20d6", dmgType: "Fogo", cls: ["feiticeiro", "mago"],
      desc: "Quatro meteoros colossais caem em 4 pontos visíveis a até 1,5 km (esferas de 12 m de raio cada): criaturas nas áreas fazem TR de DES, sofrendo 20d6 Fogo + 20d6 Concussão (40d6 total! Metade em sucesso; áreas sobrepostas contam só 1×)."
    },
    {
      n: "Cura em Massa", en: "Mass Heal", l: 9, s: "Abjuração", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      heal: "700", cls: ["clerigo"],
      desc: "Torrente de energia divina restaura até 700 Pontos de Vida divididos como você escolher entre qualquer número de criaturas visíveis a até 18 m, encerrando Cego, Surdo e Envenenado em todas as curadas!"
    },
    {
      n: "Desejo", en: "Wish", l: 9, s: "Conjuração", t: "1 Ação", r: "Pessoal", d: "Instantânea", c: "V",
      cls: ["feiticeiro", "mago"],
      desc: "A magia mortal mais poderosa! Uso seguro: duplica instantaneamente QUALQUER magia de 8º círculo ou inferior sem gastar componentes caros. Usos livres (criar riquezas, restaurar grupo inteiro, alterar a realidade) impõem estresse mágico (33% de chance de nunca mais conjurar Desejo)."
    },
    {
      n: "Estranho", en: "Weird", l: 9, s: "Ilusão", t: "1 Ação", r: "36 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "SAB", dmg: "10d10", dmgType: "Psíquico", cls: ["bruxo", "mago"],
      desc: "Reformulado 5.5e! Esfera de 9 m de raio de pesadelos vivos: criaturas fazem TR de SAB (10d10 Psíquico + Amedrontado em falha; metade em sucesso). Enquanto Amedrontadas, sofrem 5d10 Psíquico no fim de cada turno até passar no TR."
    },
    {
      n: "Grito Psíquico", en: "Psychic Scream", l: 9, s: "Encantamento", t: "1 Ação", r: "27 m", d: "Instantânea", c: "S",
      save: "INT", dmg: "14d6", dmgType: "Psíquico", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Libera onda mental silenciosa contra até 10 criaturas visíveis (INT 3+): TR de INT ou sofrem 14d6 Psíquico e ficam ATORDOADAS (repetem TR no fim do turno; metade e sem atordoar em sucesso). Reduzir a 0 PV estoura a cabeça da vítima!"
    },
    {
      n: "Lâmina do Desastre", en: "Blade of Disaster", l: 9, s: "Conjuração", t: "1 Ação Bônus", r: "18 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, atk: "corpo", dmg: "4d12", dmgType: "Energia", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Fenda planar afiada que atravessa Muralha de Energia e realiza até 2 ataques por Ação Bônus (4d12 Energia cada): acerta Crítico em 18–20 e, no Crítico, causa +8d12 (12d12 Energia total no golpe!)."
    },
    {
      n: "Metamorfose Verdadeira", en: "True Polymorph", l: 9, s: "Transmutação", t: "1 Ação", r: "9 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Gota de mercúrio, goma-arábica e fio de fumaça", conc: true, save: "SAB", cls: ["bardo", "bruxo", "mago"],
      desc: "Transforma Criatura em Criatura (ND ≤ nível/ND do alvo), Criatura em Objeto ou Objeto (até 3 m) em Criatura (ND ≤ 9). Mantendo Concentração pela hora inteira, a transformação dura até ser dissipada!"
    },
    {
      n: "Muralha Prismática", en: "Prismatic Wall", l: 9, s: "Abjuração", t: "1 Ação", r: "18 m", d: "10 min", c: "V, S",
      save: "DES", dmg: "10d6", dmgType: "Energia", cls: ["bardo", "mago"],
      desc: "Sem Concentração! Parede (27 m × 9 m) ou esfera (9 m de diâmetro) formada por 7 camadas coloridas (Vermelho→Violeta) que causam 10d6 de múltiplos elementos, Petrificação e Banimento, exigindo magias específicas em ordem para derrubar cada camada."
    },
    {
      n: "Palavra de Poder Curar", en: "Power Word Heal", l: 9, s: "Enchantment", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V",
      cls: ["bardo", "clerigo"],
      desc: "Reformulado 5.5e (alcance 18 m)! 1 criatura visível recupera TODOS os seus Pontos de Vida Máximos, encerra Enfeitiçado, Amedrontado, Paralisado, Envenenado e Atordoado, e pode levantar-se de Caído imediatamente com sua Reação."
    },
    {
      n: "Palavra de Poder Matar", en: "Power Word Kill", l: 9, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V",
      dmg: "12d12", dmgType: "Psíquico", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Reformulado 5.5e! Pronuncia uma palavra mortal contra 1 criatura visível: se ela tiver 100 PV ou menos, MORRE INSTANTANEAMENTE sem Teste de Resistência! Se tiver 101+ PV, ainda sofre 12d12 de dano Psíquico!"
    },
    {
      n: "Parar o Tempo", en: "Time Stop", l: 9, s: "Transmutação", t: "1 Ação", r: "Pessoal", d: "Instantânea", c: "V",
      cls: ["feiticeiro", "mago"],
      desc: "Congela o fluxo do tempo para todo o resto do universo: você realiza imediatamente 1d4 + 1 turnos consecutivos! A magia termina cedo se uma ação sua afetar outra criatura ou objeto vestido/carregado por ela."
    },
    {
      n: "Portal", en: "Gate", l: 9, s: "Conjuração", t: "1 Ação", r: "18 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Diamante de 5.000+ po", conc: true, cls: ["bruxo", "clerigo", "feiticeiro", "mago"],
      desc: "Rasga um portal circular (1,5 m a 6 m de diâmetro) ligando seu plano a qualquer ponto preciso em outro Plano de Existência. Pode pronunciar o nome verdadeiro de uma criatura específica para puxá-la através do portal!"
    },
    {
      n: "Previsão", en: "Foresight", l: 9, s: "Adivinhação", t: "1 Minuto", r: "Toque", d: "8 horas", c: "V, S, M",
      mat: "Uma pena de beija-flor", cls: ["bardo", "bruxo", "druida", "mago"],
      desc: "Sem Concentração! Por 8 horas, o alvo tocado ganha Vantagem em TODOS os Testes de d20 (jogadas de ataque, testes de habilidade e Testes de Resistência), e todas as jogadas de ataque contra ele sofrem Desvantagem!"
    },
    {
      n: "Projeção Astral", en: "Astral Projection", l: 9, s: "Necromancia", t: "1 Hora", r: "3 m", d: "Especial", c: "V, S, M",
      mat: "Jacinto de 1.000 po e barra de prata de 100 po por criatura (consumidos)", cls: ["bruxo", "clerigo", "mago"],
      desc: "Projeta as almas de você e até 8 criaturas voluntárias no Plano Astral conectadas por cordões prateados enquanto seus corpos físicos permanecem em animação suspensa segura (usada também no Nv. 18 do Xamã)."
    },
    {
      n: "Ressurreição Verdadeira", en: "True Resurrection", l: 9, s: "Necromancia", t: "1 Hora", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Diamantes de 25.000 po (consumidos)", cls: ["clerigo", "druida"],
      desc: "Traz de volta à vida qualquer criatura morta há até 200 anos (exceto velhice) com PV máximos, zero penalidades, removendo todas as maldições/doenças e até recriando um corpo inteiramente novo se o original não existir mais!"
    },
    {
      n: "Tempestade da Vingança", en: "Storm of Vengeance", l: 9, s: "Conjuração", t: "1 Ação", r: "1,5 km", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "CON", dmg: "2d6", dmgType: "Trovejante", cls: ["druida"],
      desc: "Tempestade apocalíptica de 108 m de raio que evolui por 10 rodadas: Rod. 1 trovão (2d6 + Surdo); Rod. 2 chuva ácida (4d6 Ácido); Rod. 3 até 6 raios (10d6 Elétrico cada); Rod. 4 granizo (2d6 Concussão); Rod. 5–10 nevasca congelante (1d6 Frio + ventos + Terreno Difícil)."
    }
  ]);
})(window);
