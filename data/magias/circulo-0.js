/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 52: TRUQUES (CÍRCULO 0 — PHB 2024)
   Arquivo: data/magias/circulo-0.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo: 36 Truques oficiais 5.5e + listas de Artífice, Bruxo, Bardo,
             Clérigo, Druida, Feiticeiro e Mago (Moldar Sangue já incluso no motor).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerSpellPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue motor-magias.js antes de circulo-0.js.");
    return;
  }

  global.LIVRO_ALMA_MAGIAS.registerSpellPack("Círculo 0 — Truques (5.5e)", [
    {
      n: "Amizade", en: "Friends", l: 0, s: "Encantamento", t: "1 Ação", r: "3 m", d: "Conc., até 1 min", c: "S, M",
      mat: "Um pouco de maquiagem", conc: true, save: "SAB", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Você emana encanto mágico sobre 1 criatura humanoide a até 3 m. Em falha no TR de SAB, fica Enfeitiçada por você pela duração (acaba se sofrer dano ou ataque). Ao terminar, percebe que foi influenciada."
    },
    {
      n: "Badalar os Mortos", en: "Toll the Dead", l: 0, s: "Necromancia", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      save: "SAB", dmg: "1d8", dmgType: "Necrótico", cls: ["bruxo", "clerigo", "mago"],
      desc: "Um sino fúnebre ecoa sobre 1 criatura visível a 18 m. Em falha no TR de SAB, sofre 1d8 Necrótico (ou 1d12 Necrótico se estiver abaixo dos PV Máximos). Escala para 2/3/4 dados nos Níveis 5/11/17."
    },
    {
      n: "Bordão Místico", en: "Shillelagh", l: 0, s: "Transmutação", t: "1 Ação Bônus", r: "Pessoal", d: "1 min", c: "V, S, M",
      mat: "Visco e um bordão ou clava", cls: ["druida"],
      desc: "Imbui sua clava ou bordão com poder natural: usa seu atributo de conjuração no ataque/dano, o dano pode ser Energia e o dado sobe para 1d8 (1d10 Nv.5, 1d12 Nv.11, 2d6 Nv.17)."
    },
    {
      n: "Brilho Estelar", en: "Starry Wisp", l: 0, s: "Evocação", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      atk: "distancia", dmg: "1d8", dmgType: "Radiante", cls: ["bardo", "druida"],
      desc: "Dispara uma faísca estelar em ataque mágico à distância: causa 1d8 Radiante e o alvo emite Penumbra em 3 m até o fim do seu próximo turno, não podendo se beneficiar de Invisibilidade. Escala nos Nv.5/11/17."
    },
    {
      n: "Chama Sagrada", en: "Sacred Flame", l: 0, s: "Evocação", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      save: "DES", dmg: "1d8", dmgType: "Radiante", cls: ["clerigo"],
      desc: "Chama radiante desce sobre 1 criatura visível (ignora Meia e Três-Quartos de Cobertura). Em falha no TR de DES, sofre 1d8 Radiante. Escala para 2d8/3d8/4d8 nos Níveis 5/11/17."
    },
    {
      n: "Chicote de Espinhos", en: "Thorn Whip", l: 0, s: "Transmutação", t: "1 Ação", r: "9 m", d: "Instantânea", c: "V, S, M",
      mat: "Caule de planta com espinhos", atk: "corpo", dmg: "1d6", dmgType: "Perfurante", cls: ["druida", "artifice"],
      desc: "Cria um chicote de vinhas (ataque mágico CaC até 9 m): causa 1d6 Perfurante e, se o alvo for Grande ou menor, você pode puxá-lo até 3 m para perto de você. Escala nos Níveis 5/11/17."
    },
    {
      n: "Consertar", en: "Mending", l: 0, s: "Transmutação", t: "1 Minuto", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Dois ímãs", cls: ["bardo", "clerigo", "druida", "feiticeiro", "mago", "artifice"],
      desc: "Repara completamente uma única quebra, rachadura ou rasgo de até 30 cm em um objeto tocado, sem deixar marcas. Restaura a estrutura física de itens mágicos sem devolver propriedades mágicas perdidas."
    },
    {
      n: "Druidismo", en: "Druidcraft", l: 0, s: "Transmutação", t: "1 Ação", r: "9 m", d: "Instantânea", c: "V, S",
      cls: ["druida"],
      desc: "Cria um pequeno prodígio natural: prevê o clima nas próximas 24h, faz uma flor desabrochar, cria efeito sensorial natural inofensivo ou acende/apaga uma chama pequena."
    },
    {
      n: "Elementismo", en: "Elementalism", l: 0, s: "Transmutação", t: "1 Ação", r: "9 m", d: "Instantânea", c: "V, S",
      cls: ["druida", "feiticeiro", "mago"],
      desc: "Controla os quatro elementos em cubo de 1,5 m: brisa leve (Ar), poeira/marcas na terra (Terra), brasas e fumaça inofensiva (Fogo), névoa ou 1 xícara de água limpa (Água) ou molda silhueta elemental por 1h."
    },
    {
      n: "Espirro Ácido", en: "Acid Splash", l: 0, s: "Evocação", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      save: "DES", dmg: "1d6", dmgType: "Ácido", cls: ["feiticeiro", "mago", "artifice"],
      desc: "Arremessa uma bolha ácida que estoura em esfera de 1,5 m a até 18 m. Criaturas na área fazem TR de DES ou sofrem 1d6 Ácido. Escala para 2d6/3d6/4d6 nos Níveis 5/11/17."
    },
    {
      n: "Estabilizar", en: "Spare the Dying", l: 0, s: "Necromancia", t: "1 Ação", r: "4,5 m", d: "Instantânea", c: "V, S",
      cls: ["clerigo", "druida", "artifice"],
      desc: "Escolhe 1 criatura viva com 0 PV dentro do alcance: ela fica imediatamente Estabilizada. O alcance dobra nos Níveis 5 (9 m), 11 (18 m) e 17 (36 m)."
    },
    {
      n: "Explosão Elemental", en: "Sorcerous Burst", l: 0, s: "Evocação", t: "1 Ação", r: "36 m", d: "Instantânea", c: "V, S",
      atk: "distancia", dmg: "1d8", dmgType: "Energia", cls: ["feiticeiro"],
      desc: "Truque exclusivo de Feiticeiro: escolhe Ácido, Elétrico, Fogo, Frio, Psíquico, Trovejante ou Veneno. Em acerto causa 1d8; sempre que rolar 8 no d8, rola +1d8 extra (até seu mod. de atributo/conjuração). Escala nos Nv.5/11/17."
    },
    {
      n: "Golpe Certeiro", en: "True Strike", l: 0, s: "Adivinhação", t: "1 Ação", r: "Pessoal", d: "Instantânea", c: "S, M",
      mat: "Uma arma proficiente de valor ≥ 1 pc", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Reformulado 5.5e! Realiza 1 ataque com a arma usada no componente, substituindo FOR/DES pelo seu atributo de conjuração e podendo converter o dano para Radiante. Causa +1d6/+2d6/+3d6 Radiante extra nos Níveis 5/11/17."
    },
    {
      n: "Ilusão Menor", en: "Minor Illusion", l: 0, s: "Ilusão", t: "1 Ação", r: "9 m", d: "1 min", c: "S, M",
      mat: "Um pouco de lã", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Cria um som ou a imagem estática de um objeto (até cubo de 1,5 m) por 1 minuto. Interação física revela a ilusão; ação Estudar (Investigação vs sua CD) também a discerne."
    },
    {
      n: "Lâmina Trovejante", en: "Booming Blade", l: 0, s: "Evocação", t: "1 Ação", r: "Pessoal (1,5 m)", d: "1 rodada", c: "S, M",
      mat: "Uma arma corpo a corpo (≥ 1 pp)", dmg: "1d8", dmgType: "Trovejante", cls: ["bruxo", "feiticeiro", "mago", "artifice"],
      desc: "Realiza 1 ataque corpo a corpo com a arma. Em acerto, o alvo fica envolto em energia sonora: se se mover 1,5 m+ voluntariamente antes do seu próximo turno, sofre 1d8 Trovejante (+1d8 no impacto e +1d8 no movimento nos Nv.5/11/17)."
    },
    {
      n: "Lasca Mental", en: "Mind Sliver", l: 0, s: "Encantamento", t: "1 Ação", r: "18 m", d: "1 rodada", c: "V",
      save: "INT", dmg: "1d6", dmgType: "Psíquico", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Crava uma estaca psíquica na mente de 1 criatura visível. Em falha no TR de INT, sofre 1d6 Psíquico e subtrai 1d4 do próximo Teste de Resistência que fizer até o fim do seu próximo turno. Escala nos Nv.5/11/17."
    },
    {
      n: "Luz", en: "Light", l: 0, s: "Evocação", t: "1 Ação", r: "Toque", d: "1 hora", c: "V, M",
      mat: "Vaga-lume ou musgo fosforescente", cls: ["bardo", "clerigo", "feiticeiro", "mago", "artifice"],
      desc: "Toca um objeto de até 3 m: ele emite Luz Plena em 6 m e Penumbra por +6 m na cor escolhida. Encerra se você conjurar novamente."
    },
    {
      n: "Luzes Dançantes", en: "Dancing Lights", l: 0, s: "Ilusão", t: "1 Ação", r: "36 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Um pouco de fósforo", conc: true, cls: ["bardo", "feiticeiro", "mago", "artifice"],
      desc: "Cria até 4 esferas luminosas (ou 1 silhueta humanoide) que emitem Penumbra em 3 m cada. Ação Bônus move todas em até 18 m."
    },
    {
      n: "Mãos Mágicas", en: "Mage Hand", l: 0, s: "Conjuração", t: "1 Ação", r: "9 m", d: "1 min", c: "V, S",
      cls: ["bardo", "bruxo", "feiticeiro", "mago", "artifice"],
      desc: "Invoca uma mão espectral flutuante capaz de manipular objetos, abrir portas destrancadas, derramar frascos e carregar até 5 kg (não ataca nem ativa itens mágicos)."
    },
    {
      n: "Mensagem", en: "Message", l: 0, s: "Transmutação", t: "1 Ação", r: "36 m", d: "1 rodada", c: "S, M",
      mat: "Um fio de cobre", cls: ["bardo", "druida", "feiticeiro", "mago", "artifice"],
      desc: "Aponta para 1 criatura e sussurra uma mensagem audível apenas por ela; o alvo pode responder com um sussurro que só você escuta (atravessa barreiras finas)."
    },
    {
      n: "Orientação", en: "Guidance", l: 0, s: "Adivinhação", t: "1 Ação", r: "Toque", d: "Conc., até 1 min", c: "V, S",
      conc: true, cls: ["clerigo", "druida", "artifice"],
      desc: "Toca 1 criatura voluntária e escolhe 1 Perícia: pela duração, o alvo soma +1d4 a qualquer teste de habilidade que usar a perícia escolhida."
    },
    {
      n: "Palavra de Resplendor", en: "Word of Radiance", l: 0, s: "Evocação", t: "1 Ação", r: "Pessoal (1,5 m)", d: "Instantânea", c: "V, M",
      mat: "Símbolo sagrado", save: "CON", dmg: "1d6", dmgType: "Radiante", cls: ["clerigo"],
      desc: "Palavra divina irradia luz em Emanação de 1,5 m: criaturas escolhidas na área fazem TR de CON ou sofrem 1d6 Radiante. Escala para 2d6/3d6/4d6 nos Níveis 5/11/17."
    },
    {
      n: "Prestidigitação", en: "Prestidigitation", l: 0, s: "Transmutação", t: "1 Ação", r: "3 m", d: "Até 1 hora", c: "V, S",
      cls: ["bardo", "bruxo", "feiticeiro", "mago", "artifice"],
      desc: "Truque arcano versátil: faíscas/aromas, acender ou apagar velas, limpar/sujar 0,3 m³, aquecer/esfriar/temperar comida, criar marca colorida ou pequena bugiganga ilusória (até 3 efeitos ativos)."
    },
    {
      n: "Produzir Chama", en: "Produce Flame", l: 0, s: "Conjuração", t: "1 Ação Bônus", r: "Pessoal", d: "10 min", c: "V, S",
      atk: "distancia", dmg: "1d8", dmgType: "Fogo", cls: ["druida"],
      desc: "Na 5.5e é Ação Bônus! Cria chama na palma (Luz Plena 6 m + Penumbra 6 m). Com uma Ação Mágica, arremessa fogo até 18 m causando 1d8 Fogo (escala nos Nv.5/11/17)."
    },
    {
      n: "Raio de Fogo", en: "Fire Bolt", l: 0, s: "Evocação", t: "1 Ação", r: "36 m", d: "Instantânea", c: "V, S",
      atk: "distancia", dmg: "1d10", dmgType: "Fogo", cls: ["feiticeiro", "mago", "artifice"],
      desc: "Dispara um dardo flamejante até 36 m (ataque mágico à distância): causa 1d10 Fogo e incendeia objetos inflamáveis não carregados. Escala para 2d10/3d10/4d10 nos Níveis 5/11/17."
    },
    {
      n: "Raio de Gelo", en: "Ray of Frost", l: 0, s: "Evocação", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V, S",
      atk: "distancia", dmg: "1d8", dmgType: "Frio", cls: ["feiticeiro", "mago", "artifice"],
      desc: "Raio gélido azul-branco até 18 m: causa 1d8 Frio e reduz o deslocamento do alvo em 3 m até o início do seu próximo turno. Escala para 2d8/3d8/4d8 nos Níveis 5/11/17."
    },
    {
      n: "Rajada de Veneno", en: "Poison Spray", l: 0, s: "Necromancia", t: "1 Ação", r: "9 m", d: "Instantânea", c: "V, S",
      atk: "distancia", dmg: "1d12", dmgType: "Veneno", cls: ["bruxo", "druida", "feiticeiro", "mago", "artifice"],
      desc: "Reformulado 5.5e! Ataque mágico à distância (9 m) projetando névoa tóxica que causa 1d12 de dano de Veneno. Escala para 2d12/3d12/4d12 nos Níveis 5/11/17."
    },
    {
      n: "Rajada Mística", en: "Eldritch Blast", l: 0, s: "Evocação", t: "1 Ação", r: "36 m", d: "Instantânea", c: "V, S",
      atk: "distancia", dmg: "1d10", dmgType: "Energia", cls: ["bruxo"],
      desc: "Feixe crepitante de energia pura (ataque à distância, 1d10 Energia). Cria múltiplos feixes independentes nos Níveis 5 (2), 11 (3) e 17 (4) — combinável com Invocações Místicas."
    },
    {
      n: "Resistência", en: "Resistance", l: 0, s: "Abjuração", t: "1 Ação", r: "Toque", d: "Conc., até 1 min", c: "V, S",
      conc: true, cls: ["clerigo", "druida", "artifice"],
      desc: "Reformulado 5.5e! Toca 1 aliado e escolhe Ácido, Concussão, Cortante, Elétrico, Fogo, Frio, Necrótico, Perfurante, Radiante ou Trovejante: reduz 1×/turno o dano daquele tipo em 1d4."
    },
    {
      n: "Sopro de Trovão", en: "Thunderclap", l: 0, s: "Evocação", t: "1 Ação", r: "Pessoal (1,5 m)", d: "Instantânea", c: "S",
      save: "CON", dmg: "1d6", dmgType: "Trovejante", cls: ["bardo", "bruxo", "druida", "feiticeiro", "mago", "artifice"],
      desc: "Onda sonora audível a 30 m em Emanação de 1,5 m: criaturas na área fazem TR de CON ou sofrem 1d6 Trovejante. Escala para 2d6/3d6/4d6 nos Níveis 5/11/17."
    },
    {
      n: "Taumaturgia", en: "Thaumaturgy", l: 0, s: "Transmutação", t: "1 Ação", r: "9 m", d: "Até 1 min", c: "V",
      cls: ["clerigo"],
      desc: "Manifesta um sinal sobrenatural: voz 3× mais alta (Vantagem em Intimidação), chamas piscam/mudam de cor, tremores leves, sons espectrais, portas/janelas abrem ou fecham, ou altera cor dos olhos."
    },
    {
      n: "Toque Arrepiante", en: "Chill Touch", l: 0, s: "Necromancia", t: "1 Ação", r: "Toque", d: "Instantânea", c: "V, S",
      atk: "corpo", dmg: "1d10", dmgType: "Necrótico", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Reformulado 5.5e! Ataque mágico corpo a corpo (Toque): causa 1d10 Necrótico e o alvo não pode recuperar Pontos de Vida até o final do seu próximo turno. Escala nos Nv.5/11/17."
    },
    {
      n: "Toque Chocante", en: "Shocking Grasp", l: 0, s: "Evocação", t: "1 Ação", r: "Toque", d: "Instantânea", c: "V, S",
      atk: "corpo", dmg: "1d8", dmgType: "Elétrico", cls: ["feiticeiro", "mago", "artifice"],
      desc: "Relâmpago salta da sua mão (ataque mágico CaC): causa 1d8 Elétrico e impede o alvo de realizar Ataques de Oportunidade até o início do próximo turno dele. Escala nos Nv.5/11/17."
    },
    {
      n: "Trombeta de Pedra", en: "Magic Stone", l: 0, s: "Transmutação", t: "1 Ação Bônus", r: "Toque", d: "1 min", c: "V, S",
      atk: "distancia", dmg: "1d6", dmgType: "Concussão", cls: ["bruxo", "druida", "artifice"],
      desc: "Imbui até 3 seixos com magia: você ou aliados podem arremessá-los (18 m) ou dispará-los com Funda usando seu modificador de conjuração para ataque e dano (1d6 + mod Concussão)."
    },
    {
      n: "Zombaria Perversa", en: "Vicious Mockery", l: 0, s: "Encantamento", t: "1 Ação", r: "18 m", d: "Instantânea", c: "V",
      save: "SAB", dmg: "1d6", dmgType: "Psíquico", cls: ["bardo"],
      desc: "Reformulado 5.5e (agora d6)! Lança insulto encantado em 1 criatura que o escute: TR de SAB ou sofre 1d6 Psíquico e tem Desvantagem na próxima jogada de ataque até fim do próximo turno dela. Escala nos Nv.5/11/17."
    },
    {
      n: "Lâmina de Fogo Verde", en: "Green-Flame Blade", l: 0, s: "Evocação", t: "1 Ação", r: "Pessoal (1,5 m)", d: "Instantânea", c: "S, M",
      mat: "Uma arma corpo a corpo (≥ 1 pp)", dmg: "1d8", dmgType: "Fogo", cls: ["bruxo", "feiticeiro", "mago", "artifice"],
      desc: "Realiza 1 ataque corpo a corpo com a arma. Em acerto, fogo esmeralda salta para 1 segundo inimigo a 1,5 m causando dano de Fogo igual ao seu mod. de conjuração (+1d8 em ambos nos Nv.5/11/17)."
    }
  ]);
})(window);
