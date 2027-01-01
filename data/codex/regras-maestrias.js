/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — ENTREGA 3: REGRAS, PROPRIEDADES E MAESTRIAS
   Arquivo: data/regras-maestrias.js (Versão Atualizada com Motor CSPRNG)
   Conteúdo:
     - 25 Propriedades de Armas + Ação de Atrapalhar + Regras Especiais
     - 15 Maestrias Revisadas (com suporte a aliases do PDF e da 5.5e)
     - Munições Base, 8 Modificações de Munição e 11 Pólvoras
     - Tabelas de Tempo de Forja, Encantamento, Dureza Conjurada e Óleo
     - Códice de Consulta (6 Capítulos + 12 FAQs) e Buscador de Palavras-Chave
     - Motor Global de Aleatoriedade Criptográfica (GRIMORIO_RNG — Web Crypto
       CSPRNG + Amostragem por Rejeição, Zero Modulo Bias)
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. 25 PROPRIEDADES DE ARMAS + TERMOS DE COMBATE (PDF Págs. 151–153)
     -------------------------------------------------------------------------- */
  const PROPERTIES_DB = {
    "Corporal": {
      name: "Corporal",
      category: "Nova (PDF)",
      summary: "Usa o dado do ataque desarmado em ataques corpo a corpo e concede vantagem contra desarme.",
      fullText:
        "Enquanto empunha uma arma com essa propriedade, o dano da arma é o mesmo dano do seu ataque desarmado para ataques corpo a corpo com essa arma. Você também pode se beneficiar de características e habilidades envolvendo ataques desarmados mesmo usando uma arma com essa propriedade, desde que os ataques sejam corpo a corpo. Além disso, você tem Vantagem em testes feitos para manter esta arma em suas mãos em tentativas de desarme."
    },
    "Tensão": {
      name: "Tensão",
      category: "Nova (PDF)",
      summary: "Permite usar Força ou Destreza em ataques à distância (mesmo atributo para ataque e dano).",
      fullText:
        "Ao fazer um ataque com arma de longo alcance com uma arma de Tensão, você pode usar o modificador de Destreza ou de Força para a jogada de ataque e para a rolagem de dano. Você deve usar o mesmo modificador para ambos."
    },
    "Cobertura Massiva": {
      name: "Cobertura Massiva",
      category: "Nova (PDF)",
      summary: "Usa Reação para posicionar a arma/escudo à frente e ganhar Meia Cobertura até o próximo turno.",
      fullText:
        "Seu equipamento é tão grande e desproporcional ao seu tamanho que você pode usá-lo como cobertura. Você pode usar sua Reação para posicionar sua arma ou escudo à sua frente: ela conta como Meia Cobertura (+2 na CA e em Testes de Resistência de Destreza) até o início do seu próximo turno."
    },
    "Duplo": {
      name: "Duplo",
      category: "Nova (PDF)",
      summary: "Conta como duas armas para a regra de materiais; cada extremidade custa metade do PDE.",
      fullText:
        "Essa arma conta como duas armas diferentes para a regra de materiais, e cada extremidade custa metade do PDE (Preço do Equipamento). Exemplo: em uma Lâmina Gêmea que custa 80 po, se você quiser forjar apenas uma extremidade com um material melhor, o PDE considerado para aquela extremidade é de 40 po."
    },
    "Espaço": {
      name: "Espaço",
      category: "Nova (PDF)",
      summary: "Exige distância mínima para golpear sem desvantagem (ideal para armas longas de alcance).",
      fullText:
        "Você precisa manter distância adequada de seu alvo (não estando colado além do mínimo de 1,5 m exigido pela haste) ao atacar com essa arma, ou terá Desvantagem na jogada de ataque. Quando obtida via Modificação Espaço (+20 po em armas com Alcance), aumenta o dado de dano da arma em um passo (1 → d4 → d6 → d8 → d10 → d12/2d6)."
    },
    "Quebra-Guarda": {
      name: "Quebra-Guarda",
      category: "Nova (PDF)",
      summary: "Ao acertar, pode abdicar do dano para realizar Atrapalhar ou Ajudar contra o alvo.",
      fullText:
        "Armas com essa propriedade possuem uma extremidade projetada para fisgar e puxar a arma ou partes do corpo de uma criatura, desfazendo sua guarda. Quando acertar um ataque contra uma criatura com esta arma, você pode optar por não causar dano para realizar a ação de Atrapalhar contra ela ou a ação de Ajudar para outra criatura atacá-la até o final da rodada."
    },
    "Colossal": {
      name: "Colossal",
      category: "Nova (PDF)",
      summary: "Apenas 1 ataque por ação; cada ataque extra vira +1d12. Desv. vs Pequenas−, Vant. vs Enormes+.",
      fullText:
        "Você só pode realizar um ataque com esta arma ao executar a ação Atacar, e ele deve ser o primeiro ataque da sua vez. Após realizar esse ataque, você não pode fazer outros ataques até o início do seu próximo turno, exceto pela Maestria Trespassar. Se possuir mais de um ataque como parte da mesma ação Atacar, em vez de realizar os ataques adicionais, você causa +1d12 de dano extra para cada ataque que teria. Se puder realizar ataques adicionais por outra ação (como Surto de Ação), você soma todos os ataques que faria naquele turno e gasta todas as ações correspondentes para um único golpe com +1d12 por ataque extra. Você tem Desvantagem em ataques contra criaturas Pequenas ou menores e Vantagem contra criaturas Enormes ou maiores. Munições colossais pesam +1 kg; usar munição normal causa apenas metade do dano."
    },
    "Retorno": {
      name: "Retorno",
      category: "Nova (PDF)",
      summary: "Retorna à mão ao final do turno se errar e ignora Meia e Três-Quartos de Cobertura.",
      fullText:
        "Caso você erre o ataque à distância, esta arma retorna para a sua mão no final do seu turno se você tiver uma mão livre. Essa arma também faz curvas ou quica em superfícies antes de acertar o alvo, ignorando Meia Cobertura e Três-Quartos de Cobertura."
    },
    "Puxão": {
      name: "Puxão",
      category: "Nova (PDF)",
      summary: "Permite usar Agarrar pelo alcance da arma e puxar o alvo para perto em caso de falha.",
      fullText:
        "Você pode usar a ação de Agarrar pelo alcance dessa arma em vez do alcance do seu ataque corpo a corpo. Sempre que realizar a ação de agarrão com essa arma e a criatura falhar no teste, você a move o mais perto possível de você."
    },
    "Emperrado": {
      name: "Emperrado",
      category: "Nova (PDF)",
      summary: "Tirar 7 ou menos natural trava a arma e cancela os ataques restantes (10 ou menos com Rajada).",
      fullText:
        "Sempre que você tirar 7 ou menos natural no d20 em uma rolagem de ataque com essa arma, ela trava. O ataque não acontece e você perde todos os outros ataques que teria na ação utilizada. Você pode usar uma Ação Bônus para destravar a arma; ao fazer isso, ela volta a funcionar ao final do seu turno. Caso a arma tenha a propriedade Rajada, o valor base para travar é 10 ou menos (em vez de 7)."
    },
    "Rajada": {
      name: "Rajada",
      category: "Nova (PDF)",
      summary: "Emperra em 10−; ao fim dos ataques, permite +3 disparos extras (+2 de emperrar por disparo).",
      fullText:
        "Sua arma conta com a propriedade Emperrado e o valor mínimo para travar passa a ser 10 (em vez de 7) em todos os ataques. Ao utilizar a ação Atacar e encerrar todos os seus ataques normais, você pode escolher realizar 3 ataques adicionais como parte da mesma ação. Cada ataque extra aumenta em +2 o valor necessário para a arma travar (12, 14, 16), acumulando apenas até o final do turno. Todos os ataques consomem munição normalmente e não contam para aumentar dano de Ataque Concentrado ou Colossal."
    },
    "Ignição": {
      name: "Ignição",
      category: "Nova (PDF)",
      summary: "Consome munição + pólvora; dano de fogo Queima-Roupa (BP) a 1,5 m; falha úmida; estrondo 300 m.",
      fullText:
        "Armas de fogo que usam reação explosiva: (1) Consumo Duplo — cada disparo consome 1 munição e 1 carga de pólvora (sem pólvora não dispara). (2) Queima-Roupa — qualquer criatura a 1,5 m diretamente à frente do disparo sofre dano de fogo igual ao seu Bônus de Proficiência, mesmo não sendo o alvo (não ocorre se emperrar). (3) Pólvora Molhada — não dispara debaixo d'água e falha se a pólvora estiver úmida (salvo Pólvora Elukiana). (4) Estrondo Ensurdecedor — ouvido claramente a até 300 metros (salvo Pólvora Silente)."
    },
    "Recarga": {
      name: "Recarga",
      category: "Revisada (PDF)",
      summary: "Limita quantos disparos você realiza antes de precisar recarregar (padrão 1, ou X em Recarga X).",
      fullText:
        "Você só pode disparar a quantidade especificada de munições de uma arma com Recarga quando usar uma Ação, Ação Bônus ou Reação para dispará-la, independentemente do número de ataques que possua. Se houver um número entre parênteses — ex.: Recarga (2), Recarga (12), Recarga (30) — ele indica quantos disparos você tem antes de recarregar; sem número, você possui apenas 1 disparo."
    },
    "Distância": {
      name: "Distância",
      category: "Clássica",
      summary: "Indica alcance normal e longo em metros; atacar além do normal impõe Desvantagem.",
      fullText:
        "Uma arma à distância lista dois números em metros após Munição ou Arremesso: o primeiro é o alcance normal e o segundo é o alcance longo. Atacar além do alcance normal impõe Desvantagem na jogada de ataque, e você não pode atacar alvos além do alcance longo."
    },
    "Alcance": {
      name: "Alcance",
      category: "Clássica",
      summary: "Adiciona +1,5 metros ao alcance de ataques corpo a corpo e Ataques de Oportunidade.",
      fullText:
        "Uma arma com esta propriedade adiciona 1,5 metros ao seu alcance quando você ataca com ela, bem como ao determinar seu alcance para realizar Ataques de Oportunidade."
    },
    "Arremesso": {
      name: "Arremesso",
      category: "Clássica",
      summary: "Permite arremessar a arma (sacando como parte do ataque) usando seu modificador corpo a corpo.",
      fullText:
        "Você pode arremessar a arma para realizar um ataque à distância e pode sacá-la como parte do ataque. Se for uma arma corpo a corpo, use o mesmo modificador de atributo nas jogadas de ataque e dano que usaria no corpo a corpo."
    },
    "Duas Mãos": {
      name: "Duas Mãos",
      category: "Clássica",
      summary: "Requer as duas mãos para atacar com a arma.",
      fullText:
        "Uma arma com a propriedade Duas Mãos exige que ambas as mãos sejam utilizadas no momento do ataque."
    },
    "Versátil": {
      name: "Versátil",
      category: "Clássica",
      summary: "Pode ser usada com 1 ou 2 mãos; o dado entre parênteses aplica-se quando usada com 2 mãos.",
      fullText:
        "Pode ser empunhada com uma ou duas mãos. Quando usada com duas mãos para um ataque corpo a corpo, utiliza o dado de dano indicado entre parênteses."
    },
    "Acuidade": {
      name: "Acuidade",
      category: "Clássica",
      summary: "Permite escolher Força ou Destreza para ataque e dano (mesmo modificador em ambos).",
      fullText:
        "Ao atacar com uma arma de Acuidade, você escolhe usar seu modificador de Força ou de Destreza para as jogadas de ataque e de dano, devendo usar o mesmo modificador para ambas."
    },
    "Munição": {
      name: "Munição",
      category: "Clássica",
      summary: "Exige munição para disparar (mão livre para carregar arma de 1 mão); recupera metade pós-luta.",
      fullText:
        "Você só pode atacar à distância se tiver a munição especificada. Cada ataque gasta 1 peça de munição. Puxar a munição faz parte do ataque (é preciso ter uma mão livre para carregar armas de uma mão). Após o combate, você pode gastar 1 minuto para recuperar metade da munição gasta (arredondado para baixo)."
    },
    "Pesada": {
      name: "Pesada",
      category: "Revisada (PDF)",
      summary: "Exige FOR 13+ (corpo a corpo) ou DES 13+ (distância). Colossais Pesadas exigem FOR 13+ e DES 13+.",
      fullText:
        "Você tem Desvantagem nas jogadas de ataque com uma arma Pesada se ela for corpo a corpo e sua Força for menor que 13, ou se for à distância e sua Destreza for menor que 13. Em armas Colossais com a propriedade Pesada, você precisa ter TANTO Força 13+ QUANTO Destreza 13+."
    },
    "Flexível": {
      name: "Flexível",
      category: "Nova (PDF)",
      summary: "No 1º erro da rodada, ataca outra criatura no alcance (mesmo aliado; ou você se sem proficiência).",
      fullText:
        "Esta arma possui uma parte maleável (corda, corrente ou lâmina flexível). Na primeira vez que você errar uma jogada de ataque contra uma criatura na rodada havendo outra criatura no alcance da arma, você realiza imediatamente outra jogada de ataque contra essa segunda criatura como parte do mesmo ataque, mesmo que seja um aliado. O dano é o mesmo que o primeiro ataque causaria. Havendo mais de uma criatura elegível, o alvo é escolhido aleatoriamente. Se você não tiver proficiência com a arma, você mesmo também conta como alvo possível! Esse ataque extra ocorre mesmo com Colossal ou Ataque Concentrado e não soma na contagem de ataques desses efeitos."
    },
    "Leve": {
      name: "Leve",
      category: "Clássica",
      summary: "Permite 1 ataque extra como Ação Bônus com outra arma diferente (sem somar mod. ao dano).",
      fullText:
        "Quando você realiza a ação Atacar em seu turno e ataca com uma arma Leve, pode fazer um ataque extra como Ação Bônus mais tarde no mesmo turno com uma arma diferente, sem somar seu modificador de atributo ao dano (a menos que seja negativo)."
    },
    "Montaria": {
      name: "Montaria",
      category: "Nova (PDF)",
      summary: "Permite segurar uma arma de Duas Mãos com apenas 1 mão enquanto estiver montado.",
      fullText:
        "Enquanto você estiver montado, pode empunhar e atacar com esta arma usando apenas uma mão em vez de duas."
    },
    "Especial": {
      name: "Especial",
      category: "Revisada (PDF)",
      summary: "Regras únicas para Rede (área 3 m, Impedida) e Boleadeira (alvo único, Impedida) que escalam com o material.",
      fullText:
        "Rede: 1 único ataque por ação/bônus/reação. Afeta área de 3 m; criaturas Grandes ou menores fazem TR Destreza CD 10 ou ficam Impedidas. Escapar: Ação + Força CD 10, ou causar 5 de dano cortante à rede (CA 10, destrói a rede). Boleadeira: 1 único ataque; criatura Grande ou menor atingida fica Impedida (escapar: Força CD 10 ou 5 de dano cortante CA 10). Escala por Material em ambas: +1 (CA/CD 12, 10 PV), +2 (CA/CD 13, 15 PV) e +3 (CA/CD 15, 20 PV)."
    },

    /* Termos Complementares do PDF e da 5.5e */
    "Ação de Atrapalhar": {
      name: "Ação de Atrapalhar",
      category: "Ação Especial (PDF)",
      summary: "Impõe Desvantagem no próximo teste de habilidade ou na 1ª jogada de ataque do alvo.",
      fullText:
        "Você pode atrapalhar outra criatura para impedir que ela conclua uma atividade, impondo Desvantagem no próximo teste de habilidade que ela realizar para isso antes do início do seu próximo turno. Alternativamente, você pode fintar e distrair uma criatura para proteger alguém a até 1,5 m de você: se o alvo atacar antes do seu próximo turno, a primeira jogada de ataque dele terá Desvantagem."
    },
    "Hemorragia": {
      name: "Hemorragia",
      category: "Condição (PDF)",
      summary: "Sangramento contínuo provocado pela Maestria Sangramento (não empilha via Maestria).",
      fullText:
        "Condição de sangramento contínuo que causa dano perfurante/sangramento no início do turno da criatura afetada até ser estancada (teste de Medicina, cura mágica ou fim da duração). Embora a condição Hemorragia possa acumular de fontes distintas, você não pode aplicar mais de uma pilha de Hemorragia na mesma criatura utilizando a Maestria Sangramento."
    },
    "Ensanguentado": {
      name: "Ensanguentado (Bloodied)",
      category: "Condição (5.5e)",
      summary: "Criatura com 50% ou menos dos seus Pontos de Vida máximos.",
      fullText:
        "Uma criatura está Ensanguentada quando seus Pontos de Vida atuais são iguais ou inferiores à metade de seus Pontos de Vida máximos. Várias habilidades de evolução e técnicas supremas ativam bônus adicionais contra alvos Ensanguentados."
    },
    "Emanação": {
      name: "Emanação (5.5e)",
      category: "Área de Efeito (5.5e)",
      summary: "Área circular que irradia a partir de você (ou de um ponto) e se move com a origem.",
      fullText:
        "Uma Emanação estende-se em linhas retas a partir de uma criatura ou objeto em todas as direções até o raio especificado. Ela se move junto com a criatura ou objeto de origem enquanto durar."
    },
    "PDE": {
      name: "PDE (Preço do Equipamento)",
      category: "Economia (PDF)",
      summary: "Fórmula: (PDE Base + Modificações) × Multiplicador do Material.",
      fullText:
        "Todo item tem um Preço do Equipamento (PDE) listado nas tabelas de armas. O valor final do item forjado é sempre (PDE Base + soma das Modificações) × Multiplicador do Material. Ao modificar um item já existente de material caro, paga-se apenas (Custo da Modificação × Multiplicador do Material). Fornecer a matéria-prima ao NPC artesão reduz o custo do material em 50%."
    },
    "Obra-Prima": {
      name: "Obra-Prima",
      category: "Forja (PDF)",
      summary: "Tirar 20 natural no teste de criação aumenta o bônus do material em +1 (máximo +3).",
      fullText:
        "Se o artesão obtiver um 20 natural no d20 durante a forja, o item se torna uma Obra-Prima e recebe +1 adicional em seu modificador (ex.: Aço Tier B +1 vira +2). O limite absoluto continua sendo +3 — portanto, itens de Tier S (+3) já são considerados Obras-Primas por natureza."
    },
    "Material Vivo": {
      name: "Material Vivo",
      category: "Materiais (PDF)",
      summary: "Sofre desgaste por dano Psíquico; se quebrar, só pode ser restaurado por magia de ressurreição.",
      fullText:
        "Materiais como Elementium, Samambaia Metamórfica/Primordial, Hera Lunar, Coral e Artrópode Treinado são vivos. Diferente de materiais inertes, eles sofrem desgaste ao receber dano Psíquico e muitos possuem necessidades de alimentação ou luz. Se um item de Material Vivo quebrar completamente, ele não pode ser consertado normalmente: precisa ser revivido com magia de ressurreição (sem custo de peças de ouro)."
    }
  };

  /* --------------------------------------------------------------------------
     2. 15 MAESTRIAS REVISADAS (PDF Págs. 153–154)
     -------------------------------------------------------------------------- */
  const MASTERIES_DB = {
    "Trespassar": {
      id: "Trespassar",
      name: "Trespassar",
      aliases: ["Cortar", "Cleave"],
      trigger: "Acerto (1x/turno)",
      isReaction: false,
      requiresSave: false,
      summary: "2º ataque contra outra criatura a 1,5 m do alvo (ou 6 m atrás em armas à distância colossais), sem mod. no dano.",
      fullText:
        "Se você atingir uma criatura com um ataque corpo a corpo ou à distância usando esta arma, pode fazer um segundo ataque com a arma contra outra criatura a até 1,5 metros do alvo original (ou até 6 metros atrás do alvo original para armas à distância Colossais) que também esteja ao seu alcance. Em caso de acerto, a segunda criatura recebe o dano da arma sem adicionar seu modificador de atributo (a menos que seja negativo). Limite: uma vez por turno."
    },
    "Garantido": {
      id: "Garantido",
      name: "Garantido",
      aliases: ["Arranhar", "Graze"],
      trigger: "Erro no Ataque",
      isReaction: false,
      requiresSave: false,
      summary: "Ao errar, causa dano igual ao modificador usado no ataque (em armas Colossais, multiplica pelos ataques que teria).",
      fullText:
        "Se sua rolagem de ataque com esta arma errar uma criatura, você causa dano a ela igual ao modificador de atributo usado na jogada de ataque (mesmo tipo de dano da arma). Se for uma arma Colossal, você adiciona esse dano para cada ataque que teria caso não precisasse realizar apenas um golpe com ela."
    },
    "Ágil": {
      id: "Ágil",
      name: "Ágil",
      aliases: ["Agil", "Nick"],
      trigger: "Ação Atacar (1x/turno)",
      isReaction: false,
      requiresSave: false,
      summary: "Realiza o ataque extra da propriedade Leve como parte da ação Atacar, liberando a Ação Bônus.",
      fullText:
        "Quando você fizer o ataque extra com uma arma com a propriedade Leve, pode realizá-lo como parte da ação Atacar em vez de gastar sua Ação Bônus. Você só pode fazer esse ataque extra uma vez por turno."
    },
    "Empurrar": {
      id: "Empurrar",
      name: "Empurrar",
      aliases: ["Empurra", "Push"],
      trigger: "Acerto",
      isReaction: false,
      requiresSave: false,
      summary: "Empurra alvo Grande ou menor até 3 m diretamente para longe (4,5 m se Colossal).",
      fullText:
        "Se você atingir uma criatura Grande ou menor com esta arma, pode empurrá-la até 3 metros diretamente para longe de você (ou até 4,5 metros se a arma possuir a propriedade Colossal)."
    },
    "Desarmar": {
      id: "Desarmar",
      name: "Desarmar",
      aliases: ["Disarmar"],
      trigger: "Manobra / Reação (Erro inimigo)",
      isReaction: true,
      requiresSave: false,
      summary: "+3 na CD de desarme; Reação quando inimigo erra golpe corpo a corpo para desarmá-lo e cancelar a ação.",
      fullText:
        "Qualquer teste de desarmar que fizer usando esta arma recebe um bônus de +3 na CD do teste. Além disso, quando uma criatura errar um ataque com arma corpo a corpo contra você, você pode usar sua Reação para realizar uma ação de desarmar. Em um sucesso, a criatura é desarmada e perde o restante da sua ação de ataque."
    },
    "Drenar": {
      id: "Drenar",
      name: "Drenar",
      aliases: ["Minar", "Sap"],
      trigger: "Acerto",
      isReaction: false,
      requiresSave: false,
      summary: "O alvo sofre Desvantagem na próxima jogada de ataque antes do início do seu próximo turno.",
      fullText:
        "Se você atingir uma criatura com esta arma, essa criatura terá Desvantagem na próxima jogada de ataque que realizar antes do início do seu próximo turno."
    },
    "Sangramento": {
      id: "Sangramento",
      name: "Sangramento",
      aliases: ["Bleed"],
      trigger: "Acerto (TR CON)",
      isReaction: false,
      requiresSave: true,
      saveAttr: "CON",
      summary: "TR de Constituição (CD 8 + mod. ataque + BP) ou sofre a condição Hemorragia (máx. 1 via Maestria).",
      fullText:
        "Se você atingir uma criatura com esta arma, ela deve fazer um Teste de Resistência de Constituição (CD 8 + modificador de atributo usado no ataque + seu Bônus de Proficiência). Em caso de falha, sofre a condição Hemorragia. Apesar de Hemorragia ser acumulável de fontes distintas, você não pode aplicar mais de uma pilha na mesma criatura usando esta Maestria."
    },
    "Lentidão": {
      id: "Lentidão",
      name: "Lentidão",
      aliases: ["Lento", "Slow"],
      trigger: "Acerto com Dano",
      isReaction: false,
      requiresSave: false,
      summary: "Reduz a velocidade do alvo em 3 m até o início do seu próximo turno (não acumula além de 3 m).",
      fullText:
        "Se você atingir uma criatura com esta arma e causar dano, pode reduzir a Velocidade dela em 3 metros até o início do seu próximo turno. Atingir o alvo múltiplas vezes com Lentidão não acumula a redução além de 3 metros."
    },
    "Derrubar": {
      id: "Derrubar",
      name: "Derrubar",
      aliases: ["Topple"],
      trigger: "Acerto (TR CON)",
      isReaction: false,
      requiresSave: true,
      saveAttr: "CON",
      summary: "TR de Constituição (CD 8 + mod. ataque + BP) ou o alvo fica Caído (Prone).",
      fullText:
        "Se você atingir uma criatura com esta arma, pode forçá-la a fazer um Teste de Resistência de Constituição (CD 8 + modificador de atributo usado no ataque + seu Bônus de Proficiência). Em caso de falha, a criatura fica com a condição Caída."
    },
    "Forma": {
      id: "Forma",
      name: "Forma",
      aliases: [],
      trigger: "Acerto Crítico",
      isReaction: false,
      requiresSave: false,
      summary: "Em um acerto crítico, o dado base de dano da arma sobe para 1d12 em vez do dado original.",
      fullText:
        "Quando realizar um acerto crítico com esta arma, o dado de dano base dela naquele crítico passa a ser 1d12 (por dado da arma) em vez do dado de dano original dela — excelente para armas leves/sutis como Agulha, Punhal e Peso com Corrente."
    },
    "Afligir": {
      id: "Afligir",
      name: "Afligir",
      aliases: ["Aflingir", "Vex", "Vexar"],
      trigger: "Acerto com Dano",
      isReaction: false,
      requiresSave: false,
      summary: "Concede Vantagem na sua próxima jogada de ataque contra o alvo até o final do seu próximo turno.",
      fullText:
        "Se você atingir uma criatura com esta arma e causar dano a ela, você terá Vantagem na próxima jogada de ataque que fizer contra essa criatura antes do final do seu próximo turno."
    },
    "Defletir": {
      id: "Defletir",
      name: "Defletir",
      aliases: ["Deflet"],
      trigger: "Reação (Ataque à Distância)",
      isReaction: true,
      requiresSave: false,
      summary: "Usa Reação para adicionar seu Bônus de Proficiência à CA contra um ataque à distância.",
      fullText:
        "Quando uma criatura fizer uma jogada de ataque à distância contra você, você pode usar sua Reação para adicionar seu Bônus de Proficiência à sua CA contra aquele ataque, podendo fazê-lo errar."
    },
    "Aparar": {
      id: "Aparar",
      name: "Aparar",
      aliases: ["Parry"],
      trigger: "Reação (Acerto Corpo a Corpo)",
      isReaction: true,
      requiresSave: false,
      summary: "Usa Reação para reduzir o dano de um ataque corpo a corpo sofrido em 2 × Bônus de Proficiência.",
      fullText:
        "Quando uma criatura acertar você com um ataque corpo a corpo, você pode usar sua Reação para reduzir o dano sofrido em um valor igual ao dobro do seu Bônus de Proficiência."
    },
    "Crítico": {
      id: "Crítico",
      name: "Crítico",
      aliases: ["Critico", "Critic"],
      trigger: "Passivo (Margem de Crítico)",
      isReaction: false,
      requiresSave: false,
      summary: "Crítico em 19–20, acumulando com outros efeitos (18–20, 17–20 até 16–20).",
      fullText:
        "Armas com esta Maestria têm margem de acerto crítico aprimorada para 19 ou 20 no d20. Se outro efeito ou material (como Ébano ou característica de classe) também ampliar sua margem de crítico, os efeitos são cumulativos (18–20, 17–20 ou 16–20)."
    },
    "Estender": {
      id: "Estender",
      name: "Estender",
      aliases: [],
      trigger: "Passivo (Alcance)",
      isReaction: false,
      requiresSave: false,
      summary: "Corpo a corpo ganha +1,5 m de alcance; à distância transforma alcance longo em normal (sem desvantagem).",
      fullText:
        "Armas corpo a corpo com esta Maestria têm seu alcance aumentado em +1,5 metros. Para armas à distância, o alcance longo passa a ser considerado alcance normal, eliminando a Desvantagem para ataques dentro dessa distância (ex.: Arco Composto 45/180 m ataca normalmente até 180 m)."
    }
  };

  /* --------------------------------------------------------------------------
     3. MUNIÇÕES BASE, 8 MODIFICAÇÕES DE MUNIÇÃO E 11 PÓLVORAS (PDF Págs. 159–160)
     -------------------------------------------------------------------------- */
  const AMMO_BASE_DB = [
    { id: "flecha", name: "Flecha (20 unid.)", qty: 20, weightKg: 0.1, costPo: 1, note: "Para Arcos. Versão colossal pesa +1 kg." },
    { id: "virote", name: "Virote (20 unid.)", qty: 20, weightKg: 0.1, costPo: 1, note: "Para Bestas. Versão colossal pesa +1 kg." },
    { id: "bala", name: "Bala de Metal/Pedra (20 unid.)", qty: 20, weightKg: 0.75, costPo: 1, note: "Para Funda, Estilingue e Armas de Fogo." },
    { id: "agulha", name: "Agulha de Zarabatana (50 unid.)", qty: 50, weightKg: 0.05, costPo: 1, note: "Para Zarabatana." },
    { id: "carregador", name: "Carregador de Munição (10 virotes)", qty: 1, weightKg: 0.5, costPo: 5, note: "Exige modificação Suporte para Carregador em Bestas; ignora Recarga enquanto cheio." }
  ];

  const AMMO_MODS_DB = [
    {
      id: "comum",
      name: "Munição Comum",
      costPo: 0,
      qtyPerCost: 1,
      dmgTypeOverride: null,
      masteryOverride: null,
      ignoreLongDis: false,
      forceArmorDurability: false,
      summary: "Munição padrão sem modificação especial."
    },
    {
      id: "assobiante",
      name: "Munição Assobiante",
      costPo: 5,
      qtyPerCost: 5,
      dmgTypeOverride: null,
      masteryOverride: null,
      ignoreLongDis: false,
      forceArmorDurability: false,
      summary: "5 po para 5 unid. Entalhada como apito; gera som estridente ou imita animais ao ser disparada."
    },
    {
      id: "franco_atirador",
      name: "Munição de Franco-Atirador",
      costPo: 5,
      qtyPerCost: 1,
      dmgTypeOverride: null,
      masteryOverride: null,
      ignoreLongDis: true,
      forceArmorDurability: false,
      summary: "5 po por unid. Você não possui Desvantagem em ataques contra criaturas na distância longa."
    },
    {
      id: "lua_crescente",
      name: "Munição Lua Crescente",
      costPo: 5,
      qtyPerCost: 1,
      dmgTypeOverride: null,
      masteryOverride: null,
      ignoreLongDis: false,
      forceArmorDurability: false,
      summary: "5 po por unid. Ao realizar a ação especial Ataque Desestabilizante, você não causa metade do dano."
    },
    {
      id: "chisel",
      name: "Munição Chisel",
      costPo: 10,
      qtyPerCost: 1,
      dmgTypeOverride: null,
      masteryOverride: null,
      ignoreLongDis: false,
      forceArmorDurability: true,
      summary: "10 po por unid. Todo acerto força a criatura a rolar um teste de durabilidade para sua armadura."
    },
    {
      id: "incendiaria",
      name: "Munição Incendiária",
      costPo: 10,
      qtyPerCost: 1,
      dmgTypeOverride: null,
      masteryOverride: null,
      ignoreLongDis: false,
      forceArmorDurability: false,
      summary: "10 po por unid. Pequena gaiola com pano em óleo/resina; deve ser acesa antes do disparo e incendeia objetos inflamáveis."
    },
    {
      id: "impacto",
      name: "Munição de Impacto",
      costPo: 10,
      qtyPerCost: 1,
      dmgTypeOverride: "Concussão",
      masteryOverride: "Derrubar",
      ignoreLongDis: false,
      forceArmorDurability: false,
      summary: "10 po por unid. Muda o dano para Concussão e permite trocar a Maestria da arma para Derrubar (Topple)."
    },
    {
      id: "dilaceradora",
      name: "Munição Dilaceradora",
      costPo: 10,
      qtyPerCost: 1,
      dmgTypeOverride: "Cortante",
      masteryOverride: "Sangramento",
      ignoreLongDis: false,
      forceArmorDurability: false,
      summary: "10 po por unid. Muda o dano para Cortante e permite trocar a Maestria da arma para Sangramento (Bleed)."
    },
    {
      id: "inquebravel",
      name: "Munição Inquebrável",
      costPo: 25,
      qtyPerCost: 1,
      dmgTypeOverride: null,
      masteryOverride: null,
      ignoreLongDis: false,
      forceArmorDurability: false,
      summary: "25 po por unid. Projetada para não quebrar com impactos; recupera 100% das unidades usadas após o combate."
    }
  ];

  const GUNPOWDER_DB = [
    {
      id: "negra",
      name: "Pólvora Negra",
      costPo10: 5,
      atkBonus: 0,
      extraDmgDice: null,
      jamDelta: 0,
      pbMult: 1,
      pbType: "Fogo",
      underwater: false,
      silent: false,
      blindEffect: false,
      recoilSmall: false,
      summary: "5 po (10 cargas). Opção mais barata e comum. Queima-roupa padrão (1×BP Fogo), falha molhada."
    },
    {
      id: "elukiana",
      name: "Pólvora Elukiana",
      costPo10: 15,
      atkBonus: 0,
      extraDmgDice: null,
      jamDelta: 0,
      pbMult: 1,
      pbType: "Fogo",
      underwater: true,
      silent: false,
      blindEffect: false,
      recoilSmall: false,
      summary: "15 po (10 cargas). Mantém propriedades mesmo molhada ou submersa, permitindo disparos debaixo d'água."
    },
    {
      id: "silente",
      name: "Pólvora Silente",
      costPo10: 15,
      atkBonus: 0,
      extraDmgDice: null,
      jamDelta: 0,
      pbMult: 1,
      pbType: "Fogo",
      underwater: false,
      silent: true,
      blindEffect: false,
      recoilSmall: false,
      summary: "15 po (10 cargas). Suprime completamente o estrondo ensurdecedor; som não pode ser ouvido além de 3 metros."
    },
    {
      id: "fumegante",
      name: "Pólvora Fumegante",
      costPo10: 20,
      atkBonus: 0,
      extraDmgDice: null,
      jamDelta: 0,
      pbMult: 1,
      pbType: "Fogo",
      underwater: false,
      silent: false,
      blindEffect: false,
      recoilSmall: false,
      summary: "20 po (10 cargas). Gera fumaça leve (penumbra) a 1,5 m à frente após o disparo até o início do próximo turno."
    },
    {
      id: "potente",
      name: "Pólvora Potente",
      costPo10: 30,
      atkBonus: 0,
      extraDmgDice: "1d10",
      jamDelta: 3,
      pbMult: 1,
      pbType: "Fogo",
      underwater: false,
      silent: false,
      blindEffect: false,
      recoilSmall: true,
      summary: "30 po (10 cargas). Mistura instável: +1d10 de dano, +3 no valor de Emperrado e empurra usuário Pequeno− em 1,5 m."
    },
    {
      id: "refinada",
      name: "Pólvora Refinada",
      costPo10: 50,
      atkBonus: 1,
      extraDmgDice: null,
      jamDelta: 0,
      pbMult: 1,
      pbType: "Fogo",
      underwater: false,
      silent: false,
      blindEffect: false,
      recoilSmall: false,
      summary: "50 po (10 cargas). Composição estável que concede +1 nas jogadas de ataque."
    },
    {
      id: "luz",
      name: "Pólvora de Luz",
      costPo10: 75,
      atkBonus: 0,
      extraDmgDice: null,
      jamDelta: 0,
      pbMult: 1,
      pbType: "Fogo",
      underwater: false,
      silent: false,
      blindEffect: true,
      recoilSmall: false,
      summary: "75 po (10 cargas). Clarão no queima-roupa: TR CON (CD 8 + DES + BP) ou fica Cego até o início do próximo turno (1x por combate)."
    },
    {
      id: "vermelha",
      name: "Pólvora Vermelha",
      costPo10: 100,
      atkBonus: 0,
      extraDmgDice: null,
      jamDelta: 0,
      pbMult: 2,
      pbType: "Fogo",
      underwater: false,
      silent: false,
      blindEffect: false,
      recoilSmall: false,
      summary: "100 po (10 cargas). Dano de queima-roupa sobe para 2× seu Bônus de Proficiência (Fogo)."
    },
    {
      id: "azul",
      name: "Pólvora Azul",
      costPo10: 100,
      atkBonus: 0,
      extraDmgDice: null,
      jamDelta: 0,
      pbMult: 2,
      pbType: "Frio",
      underwater: false,
      silent: false,
      blindEffect: false,
      recoilSmall: false,
      summary: "100 po (10 cargas). Dano de queima-roupa sobe para 2× seu Bônus de Proficiência como dano de Frio."
    },
    {
      id: "amarela",
      name: "Pólvora Amarela",
      costPo10: 100,
      atkBonus: 0,
      extraDmgDice: null,
      jamDelta: 0,
      pbMult: 2,
      pbType: "Elétrico",
      underwater: false,
      silent: false,
      blindEffect: false,
      recoilSmall: false,
      summary: "100 po (10 cargas). Dano de queima-roupa sobe para 2× seu Bônus de Proficiência como dano Elétrico."
    },
    {
      id: "verde",
      name: "Pólvora Verde",
      costPo10: 100,
      atkBonus: 0,
      extraDmgDice: null,
      jamDelta: 0,
      pbMult: 2,
      pbType: "Ácido",
      underwater: false,
      silent: false,
      blindEffect: false,
      recoilSmall: false,
      summary: "100 po (10 cargas). Dano de queima-roupa sobe para 2× seu Bônus de Proficiência como dano Ácido."
    }
  ];

  /* --------------------------------------------------------------------------
     4. TABELAS DE CRIAÇÃO, ENCANTAMENTO, DURABILIDADE E ÓLEO (PDF Págs. 169–173)
     -------------------------------------------------------------------------- */
  const CRAFT_TIME_TABLE = {
    D: 24,
    C: 24,
    B: 48,
    A: 96,
    S: 192
  };

  const ENCHANTMENT_RULES = [
    { id: "comum", name: "Comum", reqMaterial: null, reqLabel: "Qualquer Material", hours: 24, days: 3, costPo: 50 },
    { id: "incomum", name: "Incomum", reqMaterial: null, reqLabel: "Qualquer Material", hours: 24, days: 3, costPo: 200 },
    { id: "raro", name: "Raro", reqMaterial: ["starwood", "starstone", "starmetal"], reqLabel: "StarWood, StarStone ou StarMetal", hours: 48, days: 6, costPo: 2000 },
    { id: "muito_raro", name: "Muito Raro", reqMaterial: ["starstone", "starmetal"], reqLabel: "StarStone ou StarMetal", hours: 96, days: 12, costPo: 20000 },
    { id: "lendario", name: "Lendário", reqMaterial: ["starmetal"], reqLabel: "StarMetal (Tier S)", hours: 192, days: 24, costPo: 100000 }
  ];

  const CONJURED_HARDNESS_TABLE = [
    { spellLevel: "1º Nível", die: "1d4" },
    { spellLevel: "2º Nível", die: "1d6" },
    { spellLevel: "3º Nível", die: "1d8" },
    { spellLevel: "4º Nível", die: "1d10" },
    { spellLevel: "5º Nível", die: "1d12" },
    { spellLevel: "6º Nível", die: "1d20" },
    { spellLevel: "7º ao 9º Nível", die: "1d100" }
  ];

  const OIL_ITEM = {
    id: "oleo_linhaca",
    name: "Óleo de Linhaça Fervido",
    costPo: 1,
    usesPerBottle: 5,
    applyMinutes: 10,
    durationDays: 7,
    description:
      "Frasco com 5 usos (1 po). Aplicar exige 10 minutos em um item limpo e seco. Por 7 dias protege contra desgaste ambiental (umidade, maresia, oxidação) e permite ignorar o primeiro teste de desgaste causado por acerto crítico."
  };

  /* --------------------------------------------------------------------------
     5. CÓDICE DE REGRAS (6 CAPÍTULOS COMPLETOS + 12 FAQs)
     -------------------------------------------------------------------------- */
  const CODEX_CHAPTERS = {
    1: {
      title: "Capítulo I — Evolução de Relíquias (Graus I–V & Opção A)",
      intro:
        "No Grimório v2.0, sua arma cresce em duas frentes complementares: a Evolução Heroica por Graus (Talentos da 5.5e ligados ao vínculo com o portador) e a Qualidade Física do Material forjado por NPCs Artesãos.",
      sections: [
        {
          heading: "Regra Ativa da Mesa — Opção A (Separação Limpa)",
          badge: "Core",
          html:
            "<p><strong>Bônus Numérico (−2 até +3):</strong> Vem <em>exclusivamente</em> da qualidade do <strong>Material</strong> (Tier D a S) + eventual <strong>Obra-Prima</strong> (+1 no teto de +3), respeitando integralmente o PDF de Materiais.</p>" +
            "<p><strong>Graus de Evolução (I a V):</strong> Concedem <strong>+1 de Atributo</strong> por grau (máximo 20 nos Graus I–IV; máximo 30 na Dádiva Épica do Grau V), habilidades exclusivas da arma, escolha permanente de uma das <strong>3 Trilhas</strong> no Grau II, Vínculo no Grau III, Aprimoramentos de Relíquia no Grau IV e <strong>Técnica Suprema</strong> no Grau V.</p>"
        },
        {
          heading: "Travas de Nível e Marcos de Talento",
          badge: "Progressão",
          html:
            "<table class='codex-table'><thead><tr><th>Grau</th><th>Nível Mín.</th><th>Teto Atributo</th><th>Marco Desbloqueado</th></tr></thead><tbody>" +
            "<tr><td><strong>Grau I</strong></td><td>4º nível</td><td>20</td><td>+1 Atributo, uso da Maestria base da arma e habilidade assinatura inicial.</td></tr>" +
            "<tr><td><strong>Grau II</strong></td><td>6º nível</td><td>20</td><td>+1 Atributo e escolha permanente de 1 entre 3 Trilhas (e Elemento, se houver).</td></tr>" +
            "<tr><td><strong>Grau III</strong></td><td>10º nível</td><td>20</td><td>+1 Atributo, Vínculo de Maestria (invocação, anti-desarme, +1 carga em Descanso Curto) e Evolução da Trilha.</td></tr>" +
            "<tr><td><strong>Grau IV</strong></td><td>14º nível</td><td>20</td><td>+1 Atributo, Relíquia Viva (ignora resistências da arma/trilha) e Refinamento das técnicas.</td></tr>" +
            "<tr><td><strong>Grau V</strong></td><td>19º nível</td><td>30 (Épico)</td><td>Dádiva Épica (+1 em qualquer atributo até 30), status Lendário e Técnica Suprema (1x/Descanso Curto ou Longo).</td></tr>" +
            "</tbody></table>"
        },
        {
          heading: "Armas em Modo Base vs. Evoluídas",
          badge: "92 Armas",
          html:
            "<p>Todas as <strong>92 armas</strong> do Guia de Xyleff Sualky já estão cadastradas e jogáveis desde o primeiro dia na <strong>Oficina NPC</strong> e na <strong>Arena Bestiária</strong> com seus danos, custos PDE, propriedades e maestrias exatos. As armas marcadas com estrela dourada (★) já possuem sua árvore completa de Graus I–V e 3 Trilhas; as demais entram em lotes de 3 em 3 sem apagar seu progresso salvo.</p>"
        }
      ]
    },
    2: {
      title: "Capítulo II — 25 Propriedades de Armas & Ação de Atrapalhar",
      intro:
        "Lista completa das propriedades oficiais e personalizadas do Guia (páginas 151–153). Clique em qualquer termo em qualquer tela do Grimório para consultar sua regra imediatamente.",
      dynamicType: "properties"
    },
    3: {
      title: "Capítulo III — 15 Maestrias de Armas Revisadas",
      intro:
        "Todas as 15 Maestrias utilizadas pelas 92 armas do sistema (páginas 153–154). No Grau I da sua Relíquia, você pode usar a Maestria da arma mesmo sem a característica de classe Maestria em Armas.",
      dynamicType: "masteries"
    },
    4: {
      title: "Capítulo IV — 25 Modificações, PDE, Munições & Pólvoras",
      intro:
        "Regras completas de personalização mecânica (páginas 159–168), cálculo de PDE para itens novos ou já existentes, 8 tipos de munições modificadas e 11 pólvoras para armas com Ignição.",
      dynamicType: "mods_ammo"
    },
    5: {
      title: "Capítulo V — 68 Materiais, Junção (SS/SA) & Durabilidade",
      intro:
        "Catálogo completo de Metais, Vegetais, Geológicos e Orgânicos (páginas 168–197), limites de junção de múltiplos materiais (Tier SS e Tier SA) e a regra opcional de desgaste e quebra.",
      dynamicType: "materials"
    },
    6: {
      title: "Capítulo VI — Oficina de Artesãos NPC, Encantamento & FAQ",
      intro:
        "Regras de contratação de artesãos preparados pelo Mestre, tabela de horas e encantamentos por StarWood/StarStone/StarMetal e respostas para as dúvidas mais comuns da mesa.",
      dynamicType: "workshop_faq"
    }
  };

  const FAQ_DB = [
    {
      q: "Por que não consigo trocar o material ou adicionar modificações direto na aba Forja?",
      a: "Pela regra da campanha, nenhum jogador pode modificar ou reforjar sua arma sozinho. Toda alteração estrutural exige visitar um Artesão NPC configurado pelo Mestre na aba 'Oficina NPC', possuindo o ouro (PO) e o acesso aos materiais."
    },
    {
      q: "Como funciona a Opção A entre Grau de Evolução e Bônus do Material?",
      a: "O bônus numérico de ataque/dano (−2 a +3) vem unicamente do Material (Tier D = −1/−2, Tier C = 0, Tier B = +1, Tier A = +2, Tier S = +3) somado a +1 se for Obra-Prima (teto +3). Os Graus I–V fornecem os aumentos de atributo, trilhas, cargas, habilidades e Técnicas Supremas."
    },
    {
      q: "Como o custo PDE muda quando modifico uma arma que já é de um material caro?",
      a: "Ao criar do zero: (PDE Base + Modificações) × Multiplicador do Material. Ao adicionar uma modificação depois em uma arma já pronta: você paga apenas (Custo da Modificação × Multiplicador do Material), sem pagar o corpo da arma novamente."
    },
    {
      q: "O que acontece se eu levar a matéria-prima (ex.: um lingote de Ébano) ao ferreiro NPC?",
      a: "Marque a opção 'Forneci a matéria-prima' no balcão da Oficina: o custo do serviço de fundição cai exatamente pela metade (−50% no valor exigido do material)."
    },
    {
      q: "Um NPC Artesão pode falhar e destruir meus materiais raros?",
      a: "Não! Conforme a página 171 do PDF, todo NPC que fabrica itens com materiais é considerado um Forjador nível 1, sem margem de erro na criação — evitando perda de tempo e desperdício de materiais."
    },
    {
      q: "Qual a diferença entre um item Tier SS e um item Tier SA na junção de materiais?",
      a: "Tier SS ocorre ao unir 2 materiais Tier S: a partir do 3º material (até o máximo de 4), os extras aplicam apenas propriedades marcadas como 'Geral' ou 'Material Vivo'. Já Tier SA permite unir até 4 materiais sem repetir Tier S (ex.: 1 Tier S + 3 Tier A), mantendo todos os efeitos compatíveis. Dureza e Bônus são sempre o maior valor entre eles, enquanto custos e tempos são somados."
    },
    {
      q: "O que acontece quando uma arma com propriedade 'Duplo' recebe materiais?",
      a: "Ela conta como duas armas diferentes: cada extremidade usa metade do PDE base (ex.: Lâmina Gêmea de 80 po usa 40 po por ponta), permitindo forjar cada ponta de um material distinto."
    },
    {
      q: "Como funciona a propriedade Colossal com Ataque Extra ou Surto de Ação?",
      a: "Você realiza apenas 1 ataque por turno com a arma (exceto pelo golpe extra de Trespassar). Cada ataque adicional que você teria na ação Atacar (ou somando Surto de Ação) converte-se em +1d12 de dano extra nesse golpe único. Além disso, tem Desvantagem contra Pequenas− e Vantagem contra Enormes+."
    },
    {
      q: "Como funciona Emperrado e Rajada em armas de fogo ou bestas automáticas?",
      a: "Emperrado trava no 7 ou menos natural (cancelando o ataque e demais ataques da ação; destrava com Ação Bônus voltando no fim do turno). Com Rajada, o valor base sobe para 10 ou menos e, após seus ataques normais, você pode disparar 3 ataques extras onde o limiar de travar sobe +2 a cada tiro (12, 14, 16)."
    },
    {
      q: "Como o bônus do Material funciona em arcos/bestas e nas munições?",
      a: "Segundo a página 169: armas corpo a corpo e de arremesso aplicam o bônus no ataque E no dano; armas à distância com Munição aplicam o bônus apenas no ataque; já o material da Munição aplica seu bônus apenas no dano."
    },
    {
      q: "Como funciona a regra opcional de Durabilidade e o Óleo de Linhaça?",
      a: "Ao sofrer risco de desgaste, role o dado de Dureza do material (d4 a d100; ∞ nunca desgasta). 4+ nada acontece (a menos que já tenha penalidade negativa, quando piora em −1). 1–3 aplica −1 (ou quebra se já estava negativo). Em −5 o item quebra automaticamente (usá-lo impõe −5; consertar custa metade do valor). O Óleo de Linhaça Fervido (1 po, 5 usos) protege por 7 dias do ambiente e ignora o 1º teste de desgaste por crítico."
    },
    {
      q: "Quais materiais permitem encantar itens Raros, Muito Raros e Lendários?",
      a: "Comum e Incomum: qualquer material (24h, 50/200 po). Raro: exige StarWood (ou superior), 48h e 2.000 po. Muito Raro: exige StarStone (ou StarMetal), 96h e 20.000 po. Lendário: exige StarMetal (Tier S), 192h e 100.000 po."
    }
  ];

  /* --------------------------------------------------------------------------
     6. RESOLVEDORES GLOBAIS (MAESTRIAS & PALAVRAS-CHAVE CLICÁVEIS)
     -------------------------------------------------------------------------- */
  function normalizeText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  /**
   * Resolve qualquer nome ou alias de Maestria (ex.: "Aflingir", "Sap", "Empurra", "Bleed")
   * para o objeto canônico em MASTERIES_DB.
   */
  function resolveMastery(name) {
    if (!name) return null;
    if (MASTERIES_DB[name]) return MASTERIES_DB[name];
    const target = normalizeText(name);
    const keys = Object.keys(MASTERIES_DB);
    for (let i = 0; i < keys.length; i++) {
      const m = MASTERIES_DB[keys[i]];
      if (normalizeText(m.name) === target) return m;
      if (m.aliases && m.aliases.some(a => normalizeText(a) === target)) return m;
    }
    return null;
  }

  /**
   * Resolve qualquer nome de Propriedade (inclusive com parâmetros como "Versátil (1d10)" ou "Recarga (12)").
   */
  function resolveProperty(rawName) {
    if (!rawName) return null;
    const cleaned = String(rawName).replace(/\(.*?\)/g, "").replace(/-/g, " ").trim();
    const target = normalizeText(cleaned);
    const keys = Object.keys(PROPERTIES_DB);
    for (let i = 0; i < keys.length; i++) {
      const prop = PROPERTIES_DB[keys[i]];
      const normKey = normalizeText(prop.name.replace(/-/g, " "));
      if (normKey === target) return prop;
    }
    if (target === "dupla") return PROPERTIES_DB["Duplo"];
    if (target === "cobertura massiva") return PROPERTIES_DB["Cobertura Massiva"];
    if (target === "quebra guarda") return PROPERTIES_DB["Quebra-Guarda"];
    return null;
  }

  /**
   * Busca unificada para o Modal de Palavra-Chave (.kw-link):
   * Procura em Maestrias, Propriedades, Materiais, Modificações, Munições e Pólvoras.
   */
  function findKeyword(term) {
    if (!term) return null;

    const m = resolveMastery(term);
    if (m) {
      return {
        title: `⚡ Maestria: ${m.name}`,
        badge: m.trigger,
        bodyHtml: `<p>${m.fullText}</p>`
      };
    }

    const p = resolveProperty(term);
    if (p) {
      return {
        title: `📌 Propriedade: ${p.name}`,
        badge: p.category,
        bodyHtml: `<p>${p.fullText}</p>`
      };
    }

    const target = normalizeText(term);

    if (global.GRIMORIO_MATERIAIS && Array.isArray(global.GRIMORIO_MATERIAIS.LIST)) {
      const mat = global.GRIMORIO_MATERIAIS.LIST.find(x => normalizeText(x.name) === target || normalizeText(x.id) === target);
      if (mat) {
        const propsHtml = (mat.effects || []).map(e => `<li><strong>${e.scope}:</strong> ${e.text}</li>`).join("");
        return {
          title: `💎 Material: ${mat.name} (Tier ${mat.tier})`,
          badge: `${mat.costMult}× PDE • Dureza ${mat.hardness} • ${mat.bonus >= 0 ? "+" + mat.bonus : mat.bonus}`,
          bodyHtml: `<p>${mat.description}</p>${propsHtml ? `<ul>${propsHtml}</ul>` : ""}`
        };
      }
    }

    if (global.GRIMORIO_MODS && Array.isArray(global.GRIMORIO_MODS.LIST)) {
      const mod = global.GRIMORIO_MODS.LIST.find(x => normalizeText(x.name) === target || normalizeText(x.id) === target);
      if (mod) {
        return {
          title: `⚙️ Modificação: ${mod.name}`,
          badge: mod.costPo > 0 ? `+${mod.costPo} po no PDE` : "Sem custo",
          bodyHtml: `<p><strong>Compatível:</strong> ${mod.compatLabel}</p><p>${mod.description}</p><p><strong>Efeito:</strong> ${mod.effect}</p>`
        };
      }
    }

    const gp = GUNPOWDER_DB.find(x => normalizeText(x.name) === target || normalizeText(x.id) === target);
    if (gp) {
      return {
        title: `💥 ${gp.name}`,
        badge: `${gp.costPo10} po / 10 cargas`,
        bodyHtml: `<p>${gp.summary}</p>`
      };
    }

    const am = AMMO_MODS_DB.find(x => normalizeText(x.name) === target || normalizeText(x.id) === target);
    if (am) {
      return {
        title: `🏹 ${am.name}`,
        badge: `${am.costPo} po`,
        bodyHtml: `<p>${am.summary}</p>`
      };
    }

    return null;
  }

  /* --------------------------------------------------------------------------
     7. MOTOR DE ALEATORIEDADE CRIPTOGRÁFICA (CSPRNG + REJECTION SAMPLING)
     Substitui Math.random() por entropia criptográfica do sistema operacional
     (crypto.getRandomValues) com Amostragem por Rejeição, garantindo 0% de
     viés estatístico (zero modulo bias) em qualquer dado (d4 a d100+).
     -------------------------------------------------------------------------- */
  const _rngBuf = (typeof Uint32Array !== "undefined") ? new Uint32Array(1) : null;

  function isCryptoSupported() {
    return Boolean(global.crypto && typeof global.crypto.getRandomValues === "function" && _rngBuf);
  }

  function rollDie(sides) {
    const s = Math.floor(Number(sides) || 0);
    if (s <= 1) return 1;

    if (isCryptoSupported()) {
      const range = 0x100000000; // 2^32 (4.294.967.296)
      const limit = Math.floor(range / s) * s;
      let rand = 0;
      let guard = 0;
      do {
        global.crypto.getRandomValues(_rngBuf);
        rand = _rngBuf[0];
        guard++;
      } while (rand >= limit && guard < 32);
      return (rand % s) + 1;
    }

    return Math.floor(Math.random() * s) + 1;
  }

  function rollDice(count, sides) {
    const qty = Math.max(0, Math.floor(Number(count) || 0));
    const rolls = [];
    let total = 0;
    for (let i = 0; i < qty; i++) {
      const r = rollDie(sides);
      rolls.push(r);
      total += r;
    }
    return { total, rolls };
  }

  function testDistribution(sides, samples) {
    const s = Math.max(2, Math.floor(Number(sides) || 20));
    const n = Math.max(100, Math.floor(Number(samples) || 10000));
    const counts = {};
    for (let f = 1; f <= s; f++) counts[f] = 0;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const r = rollDie(s);
      counts[r]++;
      sum += r;
    }
    return {
      engine: isCryptoSupported() ? "Web Crypto CSPRNG (Zero Modulo Bias)" : "Math.random Fallback",
      die: `d${s}`,
      samples: n,
      expectedMean: (s + 1) / 2,
      actualMean: Number((sum / n).toFixed(4)),
      counts
    };
  }

  /* --------------------------------------------------------------------------
     EXPORTAÇÃO NO ESCOPO GLOBAL DO GRIMÓRIO
     -------------------------------------------------------------------------- */
  global.GRIMORIO_RNG = {
    isCryptoSupported,
    rollDie,
    rollDice,
    testDistribution
  };

  global.GRIMORIO_REGRAS = {
    PROPERTIES_DB,
    MASTERIES_DB,
    AMMO_BASE_DB,
    AMMO_MODS_DB,
    GUNPOWDER_DB,
    CRAFT_TIME_TABLE,
    ENCHANTMENT_RULES,
    CONJURED_HARDNESS_TABLE,
    OIL_ITEM,
    CODEX_CHAPTERS,
    FAQ_DB,
    normalizeText,
    resolveMastery,
    resolveProperty,
    findKeyword,
    rollDie,
    rollDice
  };
})(window);