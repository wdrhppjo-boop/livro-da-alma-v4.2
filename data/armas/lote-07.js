/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 07: ESPADAS III (LONGAS & PESADAS)
   Arquivo: data/armas/lote-07.js
   Armas incluídas (4 — fecha 100% das 14 Espadas do Guia):
     1. Espada Longa    (Marcial • Cortante • Versátil (1d10) • Maestria: Drenar)
     2. Flamberge       (Marcial • Cortante • Versátil (1d10) • Maestria: Sangramento)
     3. Espada Bastarda (Marcial • Cortante • Versátil (1d10) • Maestria: Garantido)
     4. Espada Grande   (Marcial • Cortante • Pesada, Duas Mãos • Maestria: Garantido)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-07.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 07 — Espadas III", [
    /* ========================================================================
       1. ESPADA LONGA
       ======================================================================== */
    {
      id: "espada_longa",
      flavor:
        "O ícone atemporal da cavalaria e dos aventureiros — perfeitamente equilibrada entre defesa, precisão e poder de corte em uma ou duas mãos.",
      evoAttrs: ["FOR", "DES", "CAR"],
      dcAttrs: ["FOR", "DES", "CAR"],
      graus: {
        1: {
          title: "Grau I — Lâmina do Cavaleiro (Incomum)",
          versatileUpgradeDie: "1d12",
          twoHandedExtraMastery: "Garantido",
          features: [
            {
              name: "Versatilidade Marcial",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com a Espada Longa mesmo sem possuir Maestria em Armas. Quando empunhada com duas mãos, seu dado de dano sobe para 1d12 e você também pode aplicar a Maestria Garantido."
            },
            {
              name: "Honra da Guarda",
              action: "Passiva",
              desc:
                "Enquanto empunhar a Espada Longa, você recebe +1 em Testes de Resistência contra ficar Amedrontado."
            }
          ]
        },
        2: {
          title: "Grau II — Três Juramentos da Espada Longa (Rara)",
          features: [
            {
              name: "Aço da Vocação",
              action: "Passiva",
              desc:
                "A lâmina assume o reflexo do seu código de combate — duelo gracioso, baluarte sagrado ou chama heroica. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "duelista",
              name: "Lâmina do Duelista",
              subtitle: "Acuidade (DES), Aparar e contra-ataques precisos",
              overrideAttackAttrs: ["DES", "FOR"],
              extraMasteries: ["Aparar"],
              chargeName: "Fintas de Espada",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Postura de Esgrima",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você pode usar Destreza no ataque e dano com a Espada Longa (como se tivesse Acuidade) e desbloqueia a Maestria Aparar. Ao usar Aparar contra um golpe corpo a corpo, pode gastar 1 carga para somar +1d8 à redução de dano e desferir um contra-golpe imediato causando 1d8 + seu modificador Cortante."
                }
              ],
              grau3Features: [
                {
                  name: "Graça do Mestre Espadachim",
                  action: "Passiva",
                  desc:
                    "Quando você acertar um ataque com a Espada Longa após usar Aparar no último turno, esse ataque tem Vantagem e causa +1d6 de dano Cortante extra."
                }
              ],
              grau4Features: [
                {
                  name: "Reflexo Impecável",
                  action: "Passiva",
                  desc:
                    "O dano do contra-golpe de Postura de Esgrima sobe para 2d8 + modificador. Além disso, enquanto não estiver usando armadura pesada, você ganha +1 na CA contra ataques corpo a corpo."
                }
              ],
              grau5Features: [
                {
                  name: "Corte da Perfeição",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma sequência relâmpago de três cortes majestosos contra uma criatura a 1,5 m. Faça 3 ataques com Vantagem (cada acerto causa +2d8 de dano Cortante extra). Você ganha +2 na CA e uma Reação adicional para Aparar até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "guardiao_sagrado",
              name: "Espada da Alvorada",
              subtitle: "Luz Radiante, proteção de aliados e punição a mortos-vivos",
              elements: ["Radiante", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["CAR", "FOR", "SAB"],
              chargeName: "Selos da Alvorada",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Golpe Radiante",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Radiante ou Fogo (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento e conceder Pontos de Vida Temporários iguais ao seu Bônus de Proficiência a um aliado a até 9 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Brilho Protetor",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra Mortos-Vivos e Corruptores, seus ataques causam +1d6 de dano adicional (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Chama Purificadora",
                  action: "Passiva",
                  desc:
                    "O dano do Golpe Radiante sobe para +3d6 e ignora resistências a Radiante/Fogo. Aliados a até 3 metros de você recebem Vantagem em TR contra Amedrontado."
                }
              ],
              grau5Features: [
                {
                  name: "Julgamento da Alvorada",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você ergue a espada e faz descer um pilar de luz divina em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Radiante ou Fogo) e ficando Cegos até o final do próximo turno deles em falha (metade do dano em sucesso). Aliados na área recuperam 3d8 PV."
                }
              ]
            },
            {
              id: "comandante_guerra",
              name: "Lâmina do Comandante",
              subtitle: "Liderança tática, Trespassar e ordens de batalha",
              extraMasteries: ["Trespassar", "Empurrar"],
              overrideDcAttrs: ["CAR", "FOR"],
              chargeName: "Ordens Táticas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Golpe de Comando",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Empurrar com a Espada Longa. Ao acertar um ataque, pode gastar 1 carga para causar +1d8 Cortante extra e permitir que um aliado que possa vê-lo use a Reação dele para realizar 1 ataque com arma ou mover-se até metade do deslocamento."
                }
              ],
              grau3Features: [
                {
                  name: "Presença de Batalha",
                  action: "Passiva",
                  desc:
                    "Quando você ativar a Maestria Trespassar com a Espada Longa, soma seu modificador de atributo completo ao dano do segundo ataque e concede +1 na jogada de ataque do aliado comandado."
                }
              ],
              grau4Features: [
                {
                  name: "Bandeira Viva",
                  action: "Passiva",
                  desc:
                    "O dano do Golpe de Comando sobe para +2d8 Cortante. Sempre que você reduzir um inimigo a 0 PV, aliados a até 9 metros ganham Pontos de Vida Temporários iguais ao seu modificador de Carisma + BP."
                }
              ],
              grau5Features: [
                {
                  name: "Investida do Estandarte Real",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você brada uma ordem épica e avança até 6 metros golpeando até 2 inimigos ao seu alcance. Cada alvo sofre um ataque com Vantagem que causa o dano da arma + 6d10 Cortante. Até o início do seu próximo turno, todos os aliados a até 9 metros têm Vantagem nas jogadas de ataque."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Espada Longa (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Espada Longa à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Lâmina da Lenda",
              action: "Passiva",
              desc:
                "Seus golpes com a Espada Longa ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base com 1 mão sobe para 1d10 (1d12 com 2 mãos)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Campeão (Lendária)",
          features: [
            {
              name: "Ápice do Cavaleiro (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Espada Longa, você pode aplicar automaticamente a Maestria Drenar mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. FLAMBERGE
       ======================================================================== */
    {
      id: "flamberge",
      flavor:
        "Espada de lâmina flamejante ondulada — seu fio serrilhado rasga carne e armaduras com vibração constante, abrindo feridas profundas que não cessam de sangrar.",
      evoAttrs: ["FOR", "CON", "DES"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Fio de Chama Ondulada (Incomum)",
          versatileUpgradeDie: "1d12",
          features: [
            {
              name: "Corte Serrilhado",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Sangramento com a Flamberge mesmo sem possuir Maestria em Armas. Quando empunhada com duas mãos, seu dado de dano sobe para 1d12, e o alvo sofre −1 no TR de Constituição contra a sua Maestria Sangramento."
            },
            {
              name: "Vibração de Aço",
              action: "Passiva",
              desc:
                "Sempre que você acertar uma criatura que já esteja sob efeito de Hemorragia, seu primeiro golpe por turno causa +2 de dano Cortante adicional."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ondas da Flamberge (Rara)",
          features: [
            {
              name: "Fogo no Aço",
              action: "Passiva",
              desc:
                "A lâmina sinuosa vibra em ressonância térmica e sanguinária. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "flamberge_carmesim",
              name: "Flamberge da Hemorragia",
              subtitle: "Sangramento agravado, Crítico e terror sangrento",
              extraMasteries: ["Crítico"],
              chargeName: "Ondas Rubras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rasgo Flamejante",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Crítico (19–20, cumulativa) com a Flamberge. Ao acertar, pode gastar 1 carga para causar +1d10 Cortante extra e forçar TR de Constituição (CD da Relíquia) com Desvantagem ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Ferida Aberta",
                  action: "Passiva",
                  desc:
                    "O dano da condição Hemorragia aplicada pela Flamberge aumenta em +1d4. Contra criaturas Ensanguentadas, você soma +1d6 de dano Cortante extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Aço Carniceiro",
                  action: "Passiva",
                  desc:
                    "O dano do Rasgo Flamejante sobe para +2d10 Cortante. Criaturas sob Hemorragia causada pela Flamberge não podem recuperar PV até estancarem o sangramento."
                }
              ],
              grau5Features: [
                {
                  name: "Dança das Ondas de Sangue",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma sequência de cortes em arco serrilhado contra até 2 inimigos a 1,5 m. Cada alvo sofre um ataque com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 7d10 Cortante e aplica Hemorragia severa (3d6/turno; TR no fim do turno encerra)."
                }
              ]
            },
            {
              id: "flamberge_chama",
              name: "Flamberge da Fornalha",
              subtitle: "Lâmina em chamas reais, Fogo/Trovejante e cones abrasadores",
              elements: ["Fogo", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Chamas Onduladas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Onda Ígnea",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo ou Trovejante (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para liberar uma onda térmica em cone de 4,5 metros atrás do alvo: +2d6 desse elemento no alvo e TR de Destreza (CD da Relíquia) para metade nos demais no cone."
                }
              ],
              grau3Features: [
                {
                  name: "Fio em Brasa",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você acertar um crítico com a Flamberge, o alvo fica incendiado sofrendo 1d6 de dano do seu elemento no início do próximo turno dele."
                }
              ],
              grau4Features: [
                {
                  name: "Calor da Forja Ancestral",
                  action: "Passiva",
                  desc:
                    "O dano da Onda Ígnea sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Erupção da Flamberge",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você crava a Flamberge no solo liberando labaredas ondulantes em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Fogo ou Trovejante) e ficando empurrados 3 metros em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "flamberge_quebra",
              name: "Flamberge Quebra-Lâminas",
              subtitle: "Desarmar, Aparar e vibração que desestabiliza defesas",
              extraMasteries: ["Desarmar", "Aparar"],
              chargeName: "Vibrações",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Ressonância de Guarda",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Desarmar e Aparar com a Flamberge. Ao usar Aparar, pode gastar 1 carga para fazer a arma inimiga vibrar violentamente: causa 1d8 + modificador Cortante no atacante e força TR de Força (CD da Relíquia + 3) ou ele é desarmado."
                }
              ],
              grau3Features: [
                {
                  name: "Fio Intimidante",
                  action: "Passiva",
                  desc:
                    "Sempre que você acertar um ataque contra uma criatura que esteja usando arma metálica, o próximo ataque dela contra você sofre −1 na jogada."
                }
              ],
              grau4Features: [
                {
                  name: "Destruir Postura",
                  action: "Passiva",
                  desc:
                    "O dano de Ressonância de Guarda sobe para 2d8 + modificador. Se a regra de Durabilidade estiver ativa, um sucesso em Desarmar pode forçar um teste de durabilidade na arma inimiga."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença do Aço Vibrante",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere um golpe ressonante contra uma criatura a 1,5 m. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d10 Cortante e o alvo faz TR de Constituição (CD da Relíquia) ou fica Atordoado até o início do seu próximo turno e larga qualquer arma empunhada."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Flamberge (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Flamberge à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Ondas Implacáveis",
              action: "Passiva",
              desc:
                "Seus golpes com a Flamberge ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base com 1 mão sobe para 1d10 (1d12 com 2 mãos)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Flamberge Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Fio Ondulado (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Flamberge contra um alvo sob Hemorragia, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. ESPADA BASTARDA
       ======================================================================== */
    {
      id: "espada_bastarda",
      flavor:
        "Espada de uma mão e meia mais leve que a Espada Longa — projetada para golpes certos, transições rápidas e ataques que sempre encontram o alvo.",
      evoAttrs: ["FOR", "DES", "CON"],
      dcAttrs: ["FOR", "DES", "CON"],
      graus: {
        1: {
          title: "Grau I — Equilíbrio Bastardo (Incomum)",
          versatileUpgradeDie: "1d12",
          features: [
            {
              name: "Fio Certeiro",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Garantido com a Espada Bastarda mesmo sem possuir Maestria em Armas. Quando empunhada com duas mãos, seu dado de dano sobe para 1d12 e o dano da Maestria Garantido recebe +1 adicional."
            },
            {
              name: "Transição Ágil",
              action: "Passiva",
              desc:
                "Alternar entre empunhadura de 1 mão e 2 mãos com a Espada Bastarda é totalmente livre durante seu turno, e você recebe +1 em testes de Atletismo (Força) ou Acrobacia (Destreza) durante duelos."
            }
          ]
        },
        2: {
          title: "Grau II — Três Escolas da Espada Bastarda (Rara)",
          features: [
            {
              name: "Aço sem Hesitação",
              action: "Passiva",
              desc:
                "A lâmina de uma mão e meia combina o melhor dos dois mundos: alcance, impacto e precisão. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "bastarda_imparavel",
              name: "Fio Imparável",
              subtitle: "Garantido ampliado, Drenar e pressão constante",
              extraMasteries: ["Drenar", "Empurrar"],
              chargeName: "Golpes Firmes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Impacto Contínuo",
                  action: "1 Carga (ao acertar ou errar)",
                  desc:
                    "Você desbloqueia as Maestrias Drenar e Empurrar com a Espada Bastarda. Ao acertar, gaste 1 carga para causar +1d10 Cortante extra. Mesmo se errar, você pode gastar 1 carga para dobrar o dano da Maestria Garantido neste ataque."
                }
              ],
              grau3Features: [
                {
                  name: "Pressão Incessante",
                  action: "Passiva",
                  desc:
                    "O dano da Maestria Garantido passa a incluir o bônus numérico do Material da sua Espada Bastarda."
                }
              ],
              grau4Features: [
                {
                  name: "Romper Postura",
                  action: "Passiva",
                  desc:
                    "O dano do Impacto Contínuo sobe para +2d10 Cortante. Quando você acertar uma criatura após ter errado um ataque contra ela no mesmo turno, recebe +1d6 de dano extra."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença Inexorável",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere um golpe certeiro e impossível de ignorar em uma criatura a 1,5 m. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d10 Cortante (em erro, ainda causa metade do dano extra pela força da Maestria Garantido) e empurra o alvo 4,5 metros."
                }
              ]
            },
            {
              id: "bastarda_mercenaria",
              name: "Espada do Mercenário",
              subtitle: "Derrubar, Crítico e brutalidade prática em combate",
              extraMasteries: ["Derrubar", "Crítico"],
              chargeName: "Truques de Guerra",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Golpe de Pomo e Lâmina",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Crítico (19–20, cumulativa) com a Espada Bastarda. Ao acertar, pode gastar 1 carga para causar +1d8 de dano extra e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Aproveitar Brecha",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Caídas ou Ensanguentadas, seus ataques com a Espada Bastarda causam +1d6 de dano extra (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Golpe Veterano",
                  action: "Passiva",
                  desc:
                    "O dano do Golpe de Pomo e Lâmina sobe para +2d8. Ao confirmar um acerto crítico, o alvo cai Caído automaticamente se for Grande ou menor."
                }
              ],
              grau5Features: [
                {
                  name: "Execução do Veterano",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você derruba e atravessa a guarda de uma criatura a 1,5 m. Faça um ataque com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 8d10 de dano Cortante, derruba o alvo Caído e reduz a velocidade dele a 0 até o fim do turno dele."
                }
              ]
            },
            {
              id: "bastarda_runica",
              name: "Bastarda Rúnica",
              subtitle: "Runas de Frio, Elétrico ou Energia gravadas na lâmina",
              elements: ["Frio", "Elétrico", "Energia"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["INT", "FOR", "DES"],
              chargeName: "Runas de Guerra",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Detonar Runa",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Frio, Elétrico ou Energia (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para detonar uma runa na lâmina causando +2d6 desse elemento e reduzindo a velocidade do alvo em 3 metros até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Aço Rúnico",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que errar um ataque com a Espada Bastarda, o dano da Maestria Garantido é acompanhado por +2 de dano do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Runa Sobrecarga",
                  action: "Passiva",
                  desc:
                    "O dano de Detonar Runa sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Erupção das Runas Antigas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você libera todas as runas da lâmina em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Frio, Elétrico ou Energia) em falha (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Espada Bastarda (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Espada Bastarda à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Fio Sem Barreiras",
              action: "Passiva",
              desc:
                "Seus golpes com a Espada Bastarda ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base com 1 mão sobe para 1d10 (1d12 com 2 mãos)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Espada Bastarda Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Guerreiro Completo (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). O dano da Maestria Garantido com a Espada Bastarda passa a ser igual ao dobro do seu modificador de atributo, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. ESPADA GRANDE (MONTANTE / GREATSWORD)
       ======================================================================== */
    {
      id: "espada_grande",
      flavor:
        "Montante colossal de duas mãos forjada para romper linhas de infantaria inteiras — cada golpe carrega o peso implacável do aço pesado.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Peso da Montante (Incomum)",
          features: [
            {
              name: "Corte Inevitável",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Garantido com a Espada Grande mesmo sem possuir Maestria em Armas. Uma vez por turno, você pode rolar novamente um resultado 1 ou 2 em um dos dados de dano (2d6) da arma."
            },
            {
              name: "Momentum Pesado",
              action: "Passiva",
              desc:
                "O dano mínimo da Maestria Garantido com a Espada Grande recebe +1 adicional e causa o dobro do dano contra objetos, portas e estruturas mundanas."
            }
          ]
        },
        2: {
          title: "Grau II — Três Legiões da Espada Grande (Rara)",
          features: [
            {
              name: "Fúria do Aço Pesado",
              action: "Passiva",
              desc:
                "A Espada Grande não conhece sutileza — apenas impacto, alcance e destruição. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "montante_tita",
              name: "Lâmina do Titã",
              subtitle: "Trespassar devastador, Empurrar e domínio de hordas",
              extraMasteries: ["Trespassar", "Empurrar"],
              chargeName: "Fúria Titânica",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Varredura de Ferro",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Empurrar com a Espada Grande. Ao acertar um ataque, pode gastar 1 carga para causar +1d12 Cortante extra e empurrar o alvo (Grande ou menor) 4,5 metros em linha reta."
                }
              ],
              grau3Features: [
                {
                  name: "Golpe de Infantaria",
                  action: "Passiva",
                  desc:
                    "Quando você ativar a Maestria Trespassar com a Espada Grande, soma seu modificador de Força completo ao dano do segundo ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Avalanche de Aço",
                  action: "Passiva",
                  desc:
                    "O dano da Varredura de Ferro sobe para +2d12 Cortante. Inimigos empurrados que colidirem com uma parede ou outra criatura sofrem +1d8 de Concussão adicional."
                }
              ],
              grau5Features: [
                {
                  name: "Fúria do Colosso",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma varredura colossal em uma Emanação de 3 metros ao seu redor. Todos os inimigos na área fazem TR de Força (CD da Relíquia): em falha, sofrem 9d10 de dano Cortante, são empurrados 4,5 metros e caem Caídos (metade do dano e sem cair em sucesso)."
                }
              ]
            },
            {
              id: "montante_executor",
              name: "Lâmina do Carrasco",
              subtitle: "Crítico devastador, Derrubar e golpes finais",
              extraMasteries: ["Crítico", "Derrubar"],
              chargeName: "Golpes Finais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Sentença Pesada",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Derrubar com a Espada Grande. Ao acertar, pode gastar 1 carga para causar +2d6 Cortante extra e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Brutalidade do Carrasco",
                  action: "Passiva",
                  desc:
                    "Em um acerto crítico com a Espada Grande, você soma +1d12 de dano Cortante extra e ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Guilhotina Inexorável",
                  action: "Passiva",
                  desc:
                    "O dano da Sentença Pesada sobe para +3d6 Cortante (ou +4d6 contra alvos Ensanguentados ou Caídos)."
                }
              ],
              grau5Features: [
                {
                  name: "Decapitação Lendária",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você ergue a montante acima da cabeça e desce com fúria absoluta sobre uma criatura a 1,5 m. Faça um ataque com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 9d10 de dano Cortante (em erro, ainda causa metade do dano extra pela Maestria Garantido)."
                }
              ]
            },
            {
              id: "montante_cataclismo",
              name: "Montante do Cataclismo",
              subtitle: "Fogo, Trovejante ou Frio em ondas de choque maciças",
              elements: ["Fogo", "Trovejante", "Frio"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Erupções",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Impacto Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Frio (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para liberar uma onda de choque de 3 metros ao redor do alvo: +2d6 desse elemento no alvo e TR de Destreza (CD da Relíquia) para metade nos inimigos adjacentes."
                }
              ],
              grau3Features: [
                {
                  name: "Lâmina Cataclísmica",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Mesmo quando você errar um ataque com a Espada Grande, o dano da Maestria Garantido é acompanhado por +3 de dano do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Ruptura Elemental",
                  action: "Passiva",
                  desc:
                    "O dano do Impacto Elemental sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Fenda do Cataclismo",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você crava a Espada Grande no chão rasgando uma linha de 18 metros de comprimento por 3 metros de largura. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 de dano do seu elemento (Fogo, Trovejante ou Frio) e caindo Caídos em falha (metade do dano e sem cair em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Espada Grande (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Espada Grande às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Aço Indomável",
              action: "Passiva",
              desc:
                "Seus golpes com a Espada Grande ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 3d6 (mantendo o rerrolar de 1 ou 2)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Montante Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Aço Pesado (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). O dano da Maestria Garantido com a Espada Grande passa a ser igual ao dobro do seu modificador de Força, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);