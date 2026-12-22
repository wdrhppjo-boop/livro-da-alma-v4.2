/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 05: ESPADAS I (LEVES & CURVAS)
   Arquivo: data/armas/lote-05.js
   Armas incluídas (5):
     1. Urumi         (Marcial • Cortante • Leve, Acuidade, Alcance, Flexível • Maestria: Sangramento)
     2. Espada Curta  (Marcial • Perfurante • Acuidade, Leve • Maestria: Afligir)
     3. Cimitarra     (Marcial • Cortante • Acuidade, Leve • Maestria: Ágil)
     4. Kopesh        (Marcial • Cortante • Leve, Acuidade, Quebra-Guarda • Maestria: Drenar)
     5. Espada Gancho (Marcial • Cortante • Leve, Acuidade, Quebra-Guarda • Maestria: Desarmar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-05.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 05 — Espadas I", [
    /* ========================================================================
       1. URUMI
       ======================================================================== */
    {
      id: "urumi",
      flavor:
        "Espada-chicote de aço flexível que ondula em arcos mortais — exige disciplina férrea, mas transforma seu portador em um redemoinho de cortes impossíveis de prever.",
      evoAttrs: ["DES", "CAR", "SAB"],
      dcAttrs: ["DES", "CAR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Fita de Aço (Incomum)",
          features: [
            {
              name: "Domínio da Lâmina-Chicote",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Sangramento com o Urumi mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e você domina a propriedade Flexível: quando um erro redirecionar um ataque para outra criatura no alcance, você nunca acerta aliados acidentalmente."
            },
            {
              name: "Arco Sibilante",
              action: "Passiva",
              desc:
                "Enquanto empunhar o Urumi, você pode atacar em 3 metros de alcance sem sofrer penalidade contra inimigos adjacentes (1,5 m) e tem +1 em testes de Intimidação ou Acrobacia ao exibi-lo."
            }
          ]
        },
        2: {
          title: "Grau II — Três Danças do Urumi (Rara)",
          features: [
            {
              name: "Aço que Canta",
              action: "Passiva",
              desc:
                "A fita metálica responde ao menor movimento do pulso como uma serpente viva. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "urumi_serpente",
              name: "Serpente de Aço",
              subtitle: "Alcance estendido, Trespassar em leque e Hemorragia múltipla",
              extraMasteries: ["Estender", "Trespassar"],
              chargeName: "Anéis Cortantes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Varredura Sibilante",
                  action: "1 Carga (ao atacar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance corpo a corpo permanente de 4,5 metros!) e Trespassar. Ao atacar, pode gastar 1 carga para chicotear em um arco de 4,5 metros: o alvo principal sofre +1d8 Cortante e, se ativar Trespassar, pode atingir até 2 inimigos adjacentes ao alvo original."
                }
              ],
              grau3Features: [
                {
                  name: "Fita Sangrenta",
                  action: "Passiva",
                  desc:
                    "Sempre que você acertar o ataque extra da Maestria Trespassar ou o ataque redirecionado da propriedade Flexível, o alvo atingido também sofre um TR de Constituição (CD da Relíquia) ou recebe Hemorragia."
                }
              ],
              grau4Features: [
                {
                  name: "Círculo Proibido",
                  action: "Passiva",
                  desc:
                    "O dano da Varredura Sibilante sobe para +2d8 Cortante. Além disso, inimigos que entrarem pela primeira vez no seu alcance de 4,5 metros provocam Ataque de Oportunidade."
                }
              ],
              grau5Features: [
                {
                  name: "Ciclone das Cem Lâminas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira o Urumi em velocidade absoluta criando uma Emanação cortante de 4,5 metros ao seu redor. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia): em falha, sofrem 8d10 de dano Cortante e ficam sob Hemorragia severa (2d6/turno; TR no fim do turno encerra) (metade do dano e sem Hemorragia em sucesso)."
                }
              ]
            },
            {
              id: "urumi_relampago",
              name: "Chicote da Tempestade",
              subtitle: "Fita condutora de Elétrico, Trovejante ou Fogo",
              elements: ["Elétrico", "Trovejante", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Descargas da Fita",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estalo Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico, Trovejante ou Fogo (+1d4 desse dano nos ataques). Ao acertar um ataque, pode gastar 1 carga para causar +2d6 desse elemento em uma linha curta entre você e o alvo (todos no caminho fazem TR de Destreza CD da Relíquia para metade)."
                }
              ],
              grau3Features: [
                {
                  name: "Chicote Ressonante",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que o ataque redirecionado da propriedade Flexível acertar um inimigo, ele causa automaticamente +1d8 do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Arco Voltaico / Ígneo",
                  action: "Passiva",
                  desc:
                    "O dano do Estalo Elemental sobe para +3d6 e ignora resistências ao elemento escolhido. Inimigos atingidos pelo Estalo Elemental perdem a Reação até o início do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Raio da Fita Celestial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você estala o Urumi em uma linha de 18 metros de comprimento por 1,5 m de largura. Todas as criaturas na linha fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso) e ficando Atordoadas até o início do seu próximo turno em falha."
                }
              ]
            },
            {
              id: "urumi_danca",
              name: "Dançarino do Véu de Aço",
              subtitle: "Evasão, Aparar, Desarmar e graça acrobática",
              extraMasteries: ["Aparar", "Desarmar"],
              overrideDcAttrs: ["DES", "CAR"],
              chargeName: "Passos do Véu",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Laço de Aço",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Desarmar com o Urumi. Ao usar Aparar ou quando um inimigo no seu alcance errar um ataque corpo a corpo em você, gaste 1 carga para chicotear o pulso dele: causa 1d8 + seu modificador Cortante e força TR de Destreza (CD da Relíquia + 3 pela Maestria Desarmar) ou ele é desarmado."
                }
              ],
              grau3Features: [
                {
                  name: "Dança Defensiva",
                  action: "Passiva",
                  desc:
                    "Enquanto se mover pelo menos 3 metros no seu turno, sua CA aumenta em +2 contra ataques de oportunidade e o Urumi forma uma cortina metálica que concede Meia Cobertura contra ataques à distância até o início do seu próximo turno."
                }
              ],
              grau4Features: [
                {
                  name: "Fita Encantadora",
                  action: "Passiva",
                  desc:
                    "O dano do Laço de Aço sobe para 2d8 + modificador. Além disso, inimigos atingidos pelo Laço de Aço têm a velocidade reduzida pela metade até o fim do turno deles."
                }
              ],
              grau5Features: [
                {
                  name: "Valsa da Lâmina Intocável",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você dança com o Urumi em perfeita harmonia: seu deslocamento aumenta em +3 m, você não provoca Ataques de Oportunidade, ganha uma Reação extra por rodada exclusiva para Aparar ou Desarmar, e cada ataque com o Urumi causa +1d6 de dano Cortante extra."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Urumi (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Urumi enrolado à sua cintura com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Aço Elástico Supremo",
              action: "Passiva",
              desc:
                "Seus golpes com o Urumi ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado mínimo do Urumi sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Mestre do Urumi (Lendária)",
          features: [
            {
              name: "Ápice da Fita Mortal (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). A propriedade Flexível do Urumi passa a poder disparar até 2 vezes por rodada (em vez de apenas no 1º erro), e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. ESPADA CURTA
       ======================================================================== */
    {
      id: "espada_curta",
      flavor:
        "Lâmina reta, rápida e confiável — companheira inseparável de espadachins ágeis, ladinos e guerreiros que lutam com duas armas.",
      evoAttrs: ["DES", "FOR", "CAR"],
      dcAttrs: ["DES", "FOR", "CAR"],
      graus: {
        1: {
          title: "Grau I — Estocada de Precisão (Incomum)",
          features: [
            {
              name: "Ritmo do Duelista",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com a Espada Curta mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8 em ataques feitos com Vantagem (1x por turno)."
            },
            {
              name: "Saque Instantâneo",
              action: "Passiva",
              desc:
                "Você recebe +1 na Iniciativa enquanto estiver carregando a Espada Curta e pode sacá-la ou guardá-la livremente como parte de qualquer ataque ou movimento."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes da Espada Curta (Rara)",
          features: [
            {
              name: "Fio Ágil",
              action: "Passiva",
              desc:
                "A lâmina leve corta e perfura com naturalidade absoluta, criando aberturas onde não parecia haver nenhuma. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "curta_duas_laminas",
              name: "Tempestade de Duas Lâminas",
              subtitle: "Ágil, combos rápidos e dano total na mão secundária",
              extraMasteries: ["Ágil"],
              chargeName: "Passos de Duelo",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estocada Dupla",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Ágil com a Espada Curta. Ao acertar um ataque com ela, pode gastar 1 carga para somar +1d8 de dano Perfurante e fazer um passo de 1,5 m sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Harmonia da Mão Secundária",
                  action: "Passiva",
                  desc:
                    "Quando você fizer o ataque extra da propriedade Leve / Maestria Ágil usando a Espada Curta, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Cadência Implacável",
                  action: "Passiva",
                  desc:
                    "O dano da Estocada Dupla sobe para +2d8 Perfurante. Se você acertar dois ataques no mesmo turno com a Espada Curta, ganha +1 na CA até o início do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Frenesi do Duelista Perfeito",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma rajada vertiginosa contra até 2 inimigos a 1,5 m. Realize 4 ataques com Vantagem usando a Espada Curta (cada acerto causa +2d6 de dano Perfurante extra). Se todos acertarem o mesmo alvo, ele também perde a Reação até o fim do seu próximo turno."
                }
              ]
            },
            {
              id: "curta_sombra",
              name: "Lâmina do Véu Sombrio",
              subtitle: "Furtividade, críticos letais e dano Psíquico/Necrótico",
              extraMasteries: ["Crítico"],
              elements: ["Psíquico", "Necrótico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["DES", "CAR", "INT"],
              chargeName: "Sombras da Lâmina",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estocada Fantasma",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Crítico (19–20, cumulativa) e escolhe Psíquico ou Necrótico (+1d4 desse dano nos ataques). Ao acertar um alvo contra o qual tenha Vantagem, gaste 1 carga para causar +2d6 desse elemento e aplicar Desvantagem no próximo TR de Sabedoria ou Constituição dele até o fim do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Corte no Silêncio",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Enquanto estiver em penumbra ou escuridão, seu primeiro ataque com a Espada Curta em cada turno recebe +1d6 de dano do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Perfurar a Mente",
                  action: "Passiva",
                  desc:
                    "O dano da Estocada Fantasma sobe para +3d6 e ignora resistências ao elemento escolhido. Em acertos críticos, o alvo fica Cego até o início do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Golpe da Lâmina Invisível",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desaparece por um instante e se teletransporta até 9 metros para atacar um inimigo pelo ponto cego. O ataque é feito com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 8d10 do seu elemento (Psíquico ou Necrótico) e você fica Invisível até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "curta_gladiador",
              name: "Gládio do Campeão",
              subtitle: "Aparar, pressão de linha de frente e punição em duelos",
              extraMasteries: ["Aparar", "Drenar"],
              chargeName: "Fôlego da Arena",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estocada de Guarda",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Drenar com a Espada Curta. Ao acertar um ataque, pode gastar 1 carga para causar +1d8 Perfurante e ganhar +2 na CA contra o próximo ataque do alvo antes do início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Resposta de Arena",
                  action: "Passiva",
                  desc:
                    "Quando você usar Aparar com sucesso para reduzir dano corpo a corpo, seu próximo ataque com a Espada Curta contra o atacante causa +1d6 de dano extra."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria Disciplinada",
                  action: "Passiva",
                  desc:
                    "O dano da Estocada de Guarda sobe para +2d8 Perfurante. Além disso, enquanto estiver com menos da metade dos seus PV (Ensanguentado), você ganha +1 nas jogadas de ataque com o Gládio."
                }
              ],
              grau5Features: [
                {
                  name: "Salto da Vitória Imperial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você avança até 6 metros e desfere um golpe glorioso em uma criatura a 1,5 m. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d8 de dano Perfurante e você ganha Pontos de Vida Temporários iguais à metade do dano total causado."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Espada Curta (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Espada Curta à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Lâmina Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com a Espada Curta ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da Espada Curta sobe para 1d8 em todos os ataques."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Espada Curta Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Espadachim Ágil (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, quando você acertar um ataque com a Espada Curta com Vantagem, pode somar seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. CIMITARRA
       ======================================================================== */
    {
      id: "cimitarra",
      flavor:
        "Lâmina curva e veloz forjada para cortes deslizantes — feita para cavalgar ventos do deserto e girar em torno dos inimigos sem jamais perder o embalo.",
      evoAttrs: ["DES", "FOR", "CAR"],
      dcAttrs: ["DES", "FOR", "CAR"],
      graus: {
        1: {
          title: "Grau I — Vento Curvo (Incomum)",
          features: [
            {
              name: "Corte Deslizante",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Ágil com a Cimitarra mesmo sem possuir Maestria em Armas. Ao acertar um ataque após se mover pelo menos 3 metros no seu turno, soma +2 ao dano (1x por turno)."
            },
            {
              name: "Fio Aerodinâmico",
              action: "Passiva",
              desc:
                "Quando você usar o ataque extra da propriedade Leve / Maestria Ágil com a Cimitarra, pode dar um passo de 1,5 m logo após o golpe sem provocar Ataques de Oportunidade desse alvo."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes da Cimitarra (Rara)",
          features: [
            {
              name: "Lâmina da Duna e do Vento",
              action: "Passiva",
              desc:
                "Cada curva da espada transforma o movimento do portador em velocidade cortante. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "cimitarra_dervixe",
              name: "Dança do Dervixe",
              subtitle: "Mobilidade extrema, Trespassar em giro e +1 ataque em movimento",
              extraMasteries: ["Trespassar"],
              chargeName: "Giros do Vento",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Giro das Areias",
                  action: "1 Carga (ao atacar)",
                  desc:
                    "Você desbloqueia a Maestria Trespassar com a Cimitarra. Ao se mover pelo menos 3 metros e atacar, pode gastar 1 carga para somar +1d8 de dano Cortante e ganhar +3 metros de deslocamento até o final do turno."
                }
              ],
              grau3Features: [
                {
                  name: "Valsa Cortante",
                  action: "Passiva",
                  desc:
                    "Quando você ativar a Maestria Trespassar com a Cimitarra, soma seu modificador de atributo completo ao dano do segundo ataque e seu bônus de Corte Deslizante sobe para +1d6."
                }
              ],
              grau4Features: [
                {
                  name: "Miragem em Movimento",
                  action: "Passiva",
                  desc:
                    "O dano do Giro das Areias sobe para +2d8 Cortante. Além disso, Ataques de Oportunidade feitos contra você têm Desvantagem enquanto você estiver empunhando a Cimitarra."
                }
              ],
              grau5Features: [
                {
                  name: "Furacão do Dervixe Dourado",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você percorre até 12 metros girando a Cimitarra em um vórtice imparável (sem provocar Ataques de Oportunidade) e golpeia até 5 inimigos dos quais passar a 1,5 m. Cada alvo faz TR de Destreza (CD da Relíquia), sofrendo 8d8 de dano Cortante em falha (metade em sucesso). Você termina com +2 na CA até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "cimitarra_chama",
              name: "Cimitarra do Sol do Deserto",
              subtitle: "Fogo, Radiante ou Elétrico com rastros abrasadores",
              elements: ["Fogo", "Radiante", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Brasas do Sol",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rastro Solar",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Radiante ou Elétrico (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para liberar uma labareda em arco de 3 metros: +2d6 desse elemento no alvo e 1d6 nos inimigos adjacentes a ele."
                }
              ],
              grau3Features: [
                {
                  name: "Calor do Meio-Dia",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Criaturas atingidas pelo Rastro Solar não se beneficiam de invisibilidade até o início do seu próximo turno."
                }
              ],
              grau4Features: [
                {
                  name: "Lâmina Incandescente",
                  action: "Passiva",
                  desc:
                    "O dano do Rastro Solar sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Siroco de Fogo e Luz",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você varre o ar liberando uma onda abrasadora em um cone de 9 metros. Todos os inimigos no cone fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Fogo, Radiante ou Elétrico) e ficando Cegos até o início do seu próximo turno em falha (metade do dano e sem cegueira em sucesso)."
                }
              ]
            },
            {
              id: "cimitarra_sangue",
              name: "Presa Curva do Corsário",
              subtitle: "Sangramento, Crítico e ferocidade contra alvos feridos",
              extraMasteries: ["Sangramento", "Crítico"],
              chargeName: "Fúria dos Mares",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Corte de Abordagem",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Crítico (19–20, cumulativa) com a Cimitarra. Ao acertar um ataque, pode gastar 1 carga para causar +1d8 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou o alvo sofre Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Sede de Sangue",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Ensanguentadas ou sob Hemorragia, seus ataques com a Cimitarra recebem +1d6 de dano Cortante extra (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Lâmina de Execução",
                  action: "Passiva",
                  desc:
                    "O dano do Corte de Abordagem sobe para +2d8 Cortante. Se você reduzir uma criatura a 0 PV com a Cimitarra, ganha Pontos de Vida Temporários iguais ao seu nível."
                }
              ],
              grau5Features: [
                {
                  name: "Abordagem do Capitão Lendário",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você avança até 6 metros e desfere um golpe devastador contra uma criatura a 1,5 m. Faça um ataque com Vantagem e margem de crítico expandida em +2 neste golpe: em acerto, causa o dano da arma + 8d10 de dano Cortante e aplica Hemorragia severa (2d8/turno; TR no fim do turno encerra)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Cimitarra (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Cimitarra à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Fio do Vento",
              action: "Passiva",
              desc:
                "Seus golpes com a Cimitarra ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da Cimitarra sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Cimitarra Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Vento Cortante (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Cimitarra após se mover, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. KOPESH
       ======================================================================== */
    {
      id: "kopesh",
      flavor:
        "Espada em foice das dinastias antigas — sua barriga pesada e ponta em gancho foram esculpidas para arrancar escudos, quebrar guardas e drenar a força do oponente.",
      evoAttrs: ["FOR", "DES", "CON"],
      dcAttrs: ["FOR", "DES", "CON"],
      graus: {
        1: {
          title: "Grau I — Gancho das Dunas (Incomum)",
          features: [
            {
              name: "Curva Rompe-Guarda",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com o Kopesh mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e ao usar a propriedade Quebra-Guarda para Atrapalhar ou Ajudar você ainda causa dano igual ao seu modificador de atributo."
            },
            {
              name: "Peso de Foice",
              action: "Passiva",
              desc:
                "Contra criaturas usando escudo ou cobertura, seus ataques com o Kopesh recebem +1 na jogada de ataque (ou +2 se o alvo estiver sob efeito da Maestria Drenar)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Dinastias do Kopesh (Rara)",
          features: [
            {
              name: "Lâmina do Faraó",
              action: "Passiva",
              desc:
                "O Kopesh une a elegância de uma espada à brutalidade de um machado gancho. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "kopesh_quebra_escudo",
              name: "Quebra-Escudos Real",
              subtitle: "Anular escudos, derrubar alvos e abrir brechas de CA",
              extraMasteries: ["Derrubar", "Desarmar"],
              chargeName: "Ganchos Reais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Puxão de Guarda",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Desarmar com o Kopesh. Ao acertar uma criatura, pode gastar 1 carga para enganchar o escudo ou arma dela: causa +1d8 Cortante, reduz a CA do alvo em −2 até o início do seu próximo turno e força TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Punição do Oponente Caído",
                  action: "Passiva",
                  desc:
                    "Contra criaturas que estejam Caídas ou desarmadas, seus ataques com o Kopesh causam +1d6 de dano Cortante extra (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Destruir Defesa",
                  action: "Passiva",
                  desc:
                    "O dano do Puxão de Guarda sobe para +2d8 Cortante e a redução de CA dura até o final do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença do Faraó Guerreiro",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você engancha e projeta violentamente uma criatura a 1,5 m ao chão enquanto rompe sua guarda. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d10 de dano Cortante, derruba o alvo Caído e reduz a CA dele em −3 até o fim do seu próximo turno."
                }
              ]
            },
            {
              id: "kopesh_sol",
              name: "Kopesh do Sol Escaldante",
              subtitle: "Dano Radiante/Fogo, cegar inimigos e aura dourada",
              elements: ["Radiante", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Luzes Dinásticas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Golpe Solar",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Radiante ou Fogo (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento e forçar TR de Constituição (CD da Relíquia) ou o alvo fica Cego até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Brilho da Alvorada",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra Mortos-Vivos e criaturas sensíveis à luz solar, você causa +1d6 de dano Radiante/Fogo adicional (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Chama Sagrada",
                  action: "Passiva",
                  desc:
                    "O dano do Golpe Solar sobe para +3d6 e ignora resistências a Radiante/Fogo."
                }
              ],
              grau5Features: [
                {
                  name: "Julgamento do Disco Solar",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você ergue o Kopesh e irradia luz/calor cataclísmico em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Radiante ou Fogo) e ficando Cegos até o final do próximo turno deles em falha (metade do dano e sem cegueira em sucesso)."
                }
              ]
            },
            {
              id: "kopesh_necro",
              name: "Kopesh das Areias Malditas",
              subtitle: "Dano Necrótico, drenagem vital e medo do túmulo",
              elements: ["Necrótico", "Psíquico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["CON", "CAR", "FOR"],
              chargeName: "Maldições Antigas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Selo do Túmulo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Necrótico ou Psíquico (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento e impedir o alvo de recuperar Pontos de Vida até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Dreno das Dinastias",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você reduzir uma criatura a 0 PV com o Kopesh, recupera Pontos de Vida iguais ao seu Bônus de Proficiência + modificador de Constituição."
                }
              ],
              grau4Features: [
                {
                  name: "Praga do Sepulcro",
                  action: "Passiva",
                  desc:
                    "O dano do Selo do Túmulo sobe para +3d6 e ignora resistências a Necrótico/Psíquico."
                }
              ],
              grau5Features: [
                {
                  name: "Maldição do Faraó Imortal",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Uma tempestade de areia espectral envolve um raio de 6 metros ao seu redor. Todos os inimigos na área fazem TR de Sabedoria (CD da Relíquia), sofrendo 8d10 de dano do seu elemento (Necrótico ou Psíquico) e ficando Amedrontados e impedidos de recuperar PV até o final do próximo turno deles em falha (metade do dano em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Kopesh (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Kopesh à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Lâmina Dinástica",
              action: "Passiva",
              desc:
                "Seus golpes com o Kopesh ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o efeito de Quebra-Guarda pode ser aplicado 1x por turno sem abdicar do dano."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Kopesh Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Faraó (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Seus ataques com o Kopesh aplicam automaticamente a Maestria Drenar mesmo quando usar outra Maestria no mesmo golpe (1x/turno), e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. ESPADA GANCHO (SHUANGGOU)
       ======================================================================== */
    {
      id: "espada_gancho",
      flavor:
        "Espada oriental com guarda em crescente, punhal no pomo e um gancho afiado na ponta — perfeita para travar, desarmar e encadear golpes de alcance surpreendente.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Gancho de Aço (Incomum)",
          features: [
            {
              name: "Trava da Ponta",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Desarmar com a Espada Gancho mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e ao usar Quebra-Guarda você ainda causa dano igual ao seu modificador de atributo."
            },
            {
              name: "Guarda em Crescente",
              action: "Passiva",
              desc:
                "A guarda curva protege os dedos do portador: você recebe +1 na CA contra ataques corpo a corpo feitos por criaturas que estejam usando armas."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes da Espada Gancho (Rara)",
          features: [
            {
              name: "Quatro Armas em Uma",
              action: "Passiva",
              desc:
                "Gancho, lâmina reta, guarda crescente e punhal no pomo atuam em sincronia. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "gancho_alcance",
              name: "Engate de Duplo Alcance",
              subtitle: "Alcance estendido (+1,5 m), puxar alvos e Derrubar",
              extraMasteries: ["Estender", "Derrubar"],
              chargeName: "Engates Rápidos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Chicote de Gancho",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance corpo a corpo permanente de 3 metros!) e Derrubar. Ao acertar uma criatura, pode gastar 1 carga para causar +1d8 Cortante e puxar um alvo Grande ou menor até 3 metros na sua direção (ou derrubá-lo Caído em falha no TR de Força CD da Relíquia)."
                }
              ],
              grau3Features: [
                {
                  name: "Corpo-a-Corpo Enganchado",
                  action: "Passiva",
                  desc:
                    "Quando você usar o ataque extra da propriedade Leve com a Espada Gancho, pode fazê-lo com seu alcance estendido de 3 metros e somando seu modificador completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Ruptura de Alcance",
                  action: "Passiva",
                  desc:
                    "O dano do Chicote de Gancho sobe para +2d8 Cortante. Além disso, inimigos puxados por você provocam um golpe gratuito de punho/pomo causando dano igual ao seu Bônus de Proficiência."
                }
              ],
              grau5Features: [
                {
                  name: "Giro dos Ganchos Gêmeos",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você engancha e projeta até 3 inimigos a até 4,5 metros de você. Cada alvo faz TR de Força ou Destreza (CD da Relíquia): em falha, sofre 8d8 de dano Cortante, cai Caído e é puxado para até 1,5 m de você (metade do dano e sem cair em sucesso)."
                }
              ]
            },
            {
              id: "gancho_desarme",
              name: "Mestre do Desarme",
              subtitle: "Aparar, desarme implacável e contra-ataques velozes",
              extraMasteries: ["Aparar", "Afligir"],
              chargeName: "Travas Mestras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arrancar a Lâmina",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Afligir com a Espada Gancho. Ao usar a Maestria Desarmar em Reação ou Aparar, pode gastar 1 carga para causar 1d8 + seu modificador Cortante e forçar TR de Força (CD da Relíquia + 3) ou a arma inimiga é arremessada 4,5 metros longe."
                }
              ],
              grau3Features: [
                {
                  name: "Vantagem do Desarmado",
                  action: "Passiva",
                  desc:
                    "Contra criaturas desarmadas ou sob efeito de Afligir, seus ataques com a Espada Gancho causam +1d6 de dano Cortante extra (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Guarda Impenetrável",
                  action: "Passiva",
                  desc:
                    "O dano de Arrancar a Lâmina sobe para 2d8 + modificador. Além disso, o bônus da Guarda em Crescente sobe para +2 na CA contra ataques com armas."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença do Grão-Duelista",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você trava a guarda de uma criatura a até 3 metros e dispara uma sequência de desarme e corte. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d10 de dano Cortante e o alvo faz TR de Força (CD da Relíquia + 3) ou perde qualquer arma/foco empunhado e fica Atordoado até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "gancho_elemental",
              name: "Espada Gancho do Dragão",
              subtitle: "Lâmina infundida em Frio, Elétrico ou Trovejante",
              elements: ["Frio", "Elétrico", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Fôlego do Dragão",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Mordida do Gancho",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Frio, Elétrico ou Trovejante (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento e reduzir a velocidade do alvo em 3 metros até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Aura Dracônica",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você usar Quebra-Guarda com sucesso, o alvo também sofre dano igual ao seu Bônus de Proficiência do elemento escolhido."
                }
              ],
              grau4Features: [
                {
                  name: "Presa Elemental",
                  action: "Passiva",
                  desc:
                    "O dano da Mordida do Gancho sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Fúria dos Dois Dragões",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você libera uma onda de energia em cone de 9 metros a partir da curva da espada. Todos os inimigos no cone fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Frio, Elétrico ou Trovejante) e ficando empurrados 3 metros em falha (metade do dano em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Espada Gancho (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Espada Gancho à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Gancho Sem Barreiras",
              action: "Passiva",
              desc:
                "Seus golpes com a Espada Gancho ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o efeito de Quebra-Guarda pode ser aplicado 1x por turno sem abrir mão do dano."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Espada Gancho Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Guarda e Gancho (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Você ganha uma Reação adicional por rodada exclusiva para usar a Maestria Desarmar ou Aparar com a Espada Gancho, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);