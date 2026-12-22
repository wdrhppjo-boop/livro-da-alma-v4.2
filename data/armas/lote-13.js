/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 13: OUTRAS IV (GUERRA & PESADAS)
   Arquivo: data/armas/lote-13.js
   Armas incluídas (6 — fecha 100% das 23 Outras Armas do Guia):
     1. Machado de Batalha (Marcial • Cortante   • Versátil (1d10) • Maestria: Derrubar)
     2. Martelo de Guerra  (Marcial • Concussão  • Versátil (1d10) • Maestria: Empurrar)
     3. Picareta de Guerra (Marcial • Perfurante • Versátil (1d10) • Maestria: Drenar)
     4. Kanabo             (Marcial • Concussão  • Pesada, Duas Mãos • Maestria: Derrubar)
     5. Marreta            (Marcial • Concussão  • Pesada, Duas Mãos • Maestria: Crítico)
     6. Machado Grande     (Marcial • Cortante   • Pesada, Duas Mãos • Maestria: Trespassar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-13.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 13 — Outras IV", [
    /* ========================================================================
       1. MACHADO DE BATALHA
       ======================================================================== */
    {
      id: "machado_batalha",
      flavor:
        "A clássica lâmina de guerra de anões e norteadores — equilibrada para fatiar escudos em uma mão ou derrubar campeões com duas.",
      evoAttrs: ["FOR", "CON", "DES"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Fio da Batalha (Incomum)",
          versatileUpgradeDie: "1d12",
          features: [
            {
              name: "Corte que Derruba",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Derrubar com o Machado de Batalha mesmo sem possuir Maestria em Armas. Quando empunhado com duas mãos (Versátil), seu dado de dano sobe para 1d12."
            },
            {
              name: "Quebra-Madeira",
              action: "Passiva",
              desc:
                "Seus golpes com o Machado de Batalha causam o dobro do dano contra escudos, portas e estruturas de madeira mundanas."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ordens do Machado de Batalha (Rara)",
          features: [
            {
              name: "Gume da Guerra",
              action: "Passiva",
              desc:
                "Cada balanço do Machado de Batalha carrega o peso da tradição marcial. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "machado_bat_berserker",
              name: "Machado do Berserker",
              subtitle: "Trespassar, Crítico e fúria sangrenta",
              extraMasteries: ["Trespassar", "Crítico"],
              chargeName: "Fúria",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Talho Selvagem",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d10 Cortante extra e somar seu modificador de Força completo ao ataque extra de Trespassar."
                }
              ],
              grau3Features: [
                {
                  name: "Sede de Batalha",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver Ensanguentado (≤50% PV), seus ataques com o Machado de Batalha recebem +1d6 Cortante extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria Imparável",
                  action: "Passiva",
                  desc:
                    "O dano do Talho Selvagem sobe para +2d10 Cortante. Ao confirmar um crítico, você ganha Pontos de Vida Temporários iguais ao seu BP."
                }
              ],
              grau5Features: [
                {
                  name: "Redemoinho do Berserker",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira o Machado de Batalha em uma Emanação de 3 metros. Todos os inimigos fazem TR de Força (CD da Relíquia), sofrendo 9d8 de dano Cortante e caindo Caídos em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "machado_bat_runico",
              name: "Machado Rúnico Anão",
              subtitle: "Frio, Fogo ou Elétrico gravados em runas de guerra",
              elements: ["Frio", "Fogo", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Runas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Runa de Guerra",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Frio, Fogo ou Elétrico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e forçar TR de Constituição (CD da Relíquia) ou o alvo perde a Reação até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Vigor das Montanhas",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6, e você tem Vantagem em TR contra ficar empurrado ou derrubado."
                }
              ],
              grau4Features: [
                {
                  name: "Chama / Gelo Anão",
                  action: "Passiva",
                  desc:
                    "O dano da Runa de Guerra sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Fúria da Forja Ancestral",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você crava o machado no solo liberando uma Emanação de 6 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "machado_bat_escudo",
              name: "Machado do Escudeiro",
              subtitle: "Aparar, Drenar e domínio da linha de frente com escudo",
              extraMasteries: ["Aparar", "Drenar"],
              chargeName: "Posturas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Corte de Guarda",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Drenar. Ao usar Aparar, pode gastar 1 carga para somar +1d8 à redução de dano e desferir um contra-golpe imediato causando 1d8 + modificador Cortante."
                }
              ],
              grau3Features: [
                {
                  name: "Muralha de Batalha",
                  action: "Passiva",
                  desc:
                    "Contra criaturas que estejam Caídas ou sob efeito de Drenar, seus ataques com o Machado de Batalha causam +1d6 extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Linha Firme",
                  action: "Passiva",
                  desc:
                    "O dano do contra-golpe de Corte de Guarda sobe para 2d8 + modificador."
                }
              ],
              grau5Features: [
                {
                  name: "Bastião do Norte",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha Pontos de Vida Temporários iguais a 4 × seu nível, +2 na CA, uma Reação extra exclusiva para Aparar e seus ataques aplicam Derrubar automaticamente se o alvo falhar no TR de Força."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Machado de Batalha (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Machado de Batalha à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Gume Imparável",
              action: "Passiva",
              desc:
                "Seus golpes com o Machado de Batalha ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base com 1 mão sobe para 1d10 (1d12 com 2 mãos)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Machado de Batalha (Lendária)",
          features: [
            {
              name: "Ápice do Guerreiro (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Machado de Batalha contra um alvo Caído, você soma seu modificador de Força completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. MARTELO DE GUERRA
       ======================================================================== */
    {
      id: "martelo_guerra",
      flavor:
        "Cabeça pesada de ferro maciço feita para afundar placas de aço e lançar inimigos para trás — o terror de armaduras pesadas e mortos-vivos.",
      evoAttrs: ["FOR", "CON", "SAB"],
      dcAttrs: ["FOR", "CON", "SAB"],
      graus: {
        1: {
          title: "Grau I — Impacto de Forja (Incomum)",
          versatileUpgradeDie: "1d12",
          features: [
            {
              name: "Recuo Sólido",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Empurrar com o Martelo de Guerra mesmo sem possuir Maestria em Armas. Quando empunhado com duas mãos (Versátil), seu dado de dano sobe para 1d12."
            },
            {
              name: "Quebra-Placas",
              action: "Passiva",
              desc:
                "Seus golpes com o Martelo de Guerra causam o dobro do dano contra estruturas, portas e objetos mundanos."
            }
          ]
        },
        2: {
          title: "Grau II — Três Marteladas da Guerra (Rara)",
          features: [
            {
              name: "Bigorna em Movimento",
              action: "Passiva",
              desc:
                "Cada golpe ressoa como um trovão contra o metal inimigo. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "martelo_g_trovao",
              name: "Martelo do Trovão",
              subtitle: "Trovejante/Elétrico/Radiante e ondas de choque",
              elements: ["Trovejante", "Elétrico", "Radiante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Trovões",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estrondo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Trovejante, Elétrico ou Radiante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e empurrar o alvo 3 metros adicionais."
                }
              ],
              grau3Features: [
                {
                  name: "Eco da Tempestade",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Se o alvo empurrado colidir com parede ou obstáculo, sofre +1d6 do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria do Céu",
                  action: "Passiva",
                  desc:
                    "O dano do Estrondo sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Queda do Trovão Celestial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você bate o Martelo de Guerra no solo liberando uma Emanação de 6 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e ficando Atordoados até o início do seu próximo turno (metade em sucesso)."
                }
              ]
            },
            {
              id: "martelo_g_demolidor",
              name: "Martelo Esmaga-Armaduras",
              subtitle: "Derrubar, redução de CA e dano extra em Constructos/blindados",
              extraMasteries: ["Derrubar", "Drenar"],
              chargeName: "Pancadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Amassar Placas",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Drenar. Ao acertar, gaste 1 carga para causar +1d10 de Concussão extra e reduzir a CA do alvo em −2 até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Terror dos Constructos",
                  action: "Passiva",
                  desc:
                    "Contra Constructos ou criaturas usando armadura pesada, seus ataques causam +1d6 de Concussão extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Ruptura de Aço",
                  action: "Passiva",
                  desc:
                    "O dano de Amassar Placas sobe para +2d10 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença da Bigorna",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma martelada devastadora em uma criatura a 1,5 m com Vantagem. Em acerto, causa o dano da arma + 8d10 de Concussão, derruba o alvo Caído e reduz a CA dele em −3 até o fim do seu próximo turno."
                }
              ]
            },
            {
              id: "martelo_g_sagrado",
              name: "Martelo do Paladino",
              subtitle: "Proteção de aliados, Aparar e empurrão tático",
              extraMasteries: ["Aparar"],
              elements: ["Radiante", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["CAR", "SAB", "FOR"],
              chargeName: "Votos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Luz da Bigorna",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Aparar e escolhe Radiante ou Fogo (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e conceder Pontos de Vida Temporários iguais ao seu BP a um aliado a até 9 m."
                }
              ],
              grau3Features: [
                {
                  name: "Guardião da Linha",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra Mortos-Vivos e Corruptores, causa +1d6 extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Chama Sagrada",
                  action: "Passiva",
                  desc:
                    "O dano da Luz da Bigorna sobe para +3d6 e ignora resistências a Radiante/Fogo."
                }
              ],
              grau5Features: [
                {
                  name: "Martelo da Justiça",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você ergue o Martelo de Guerra e liberta uma onda sagrada em uma Emanação de 6 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso). Aliados na área recuperam 3d8 PV."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Martelo de Guerra (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Martelo de Guerra à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Aço Maciço",
              action: "Passiva",
              desc:
                "Seus golpes com o Martelo de Guerra ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base com 1 mão sobe para 1d10 (1d12 com 2 mãos)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Martelo de Guerra (Lendária)",
          features: [
            {
              name: "Ápice do Esmagador (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Martelo de Guerra, você empurra o alvo 3 metros gratuitamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. PICARETA DE GUERRA
       ======================================================================== */
    {
      id: "picareta_guerra",
      flavor:
        "Bico de aço curvo e maciço forjado para atravessar elmos, cotas de placas e carapaças de pedra com um único golpe concentrado.",
      evoAttrs: ["FOR", "CON", "DES"],
      dcAttrs: ["FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Bico Fura-Placas (Incomum)",
          versatileUpgradeDie: "1d12",
          features: [
            {
              name: "Perfurar Blindagem",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com a Picareta de Guerra mesmo sem possuir Maestria em Armas. Quando empunhada com duas mãos (Versátil), seu dado de dano sobe para 1d12."
            },
            {
              name: "Fenda em Rocha",
              action: "Passiva",
              desc:
                "A Picareta de Guerra causa o dobro do dano contra pedra, estruturas e armaduras naturais espessas (CA 16+)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Pontas da Picareta (Rara)",
          features: [
            {
              name: "Golpe Concentrado",
              action: "Passiva",
              desc:
                "Toda a energia do braço converge na ponta fina de aço. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "picareta_perfura",
              name: "Picareta Rompe-Aço",
              subtitle: "Crítico, redução de CA e destruição de armaduras",
              extraMasteries: ["Crítico"],
              chargeName: "Perfurações",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Abrir Brecha",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra e reduzir a CA do alvo em −2 até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Ponta de Diamante",
                  action: "Passiva",
                  desc:
                    "Contra criaturas usando armadura ou Constructos, seus ataques recebem +1 na jogada de ataque e +1d4 no crítico."
                }
              ],
              grau4Features: [
                {
                  name: "Transfixar Blindagem",
                  action: "Passiva",
                  desc:
                    "O dano de Abrir Brecha sobe para +2d10 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Perfuração Suprema",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma estocada mortal em uma criatura a 1,5 m com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 Perfurante e reduz a CA do alvo em −3 até o fim do seu próximo turno."
                }
              ]
            },
            {
              id: "picareta_profunda",
              name: "Picareta das Profundezas",
              subtitle: "Sangramento, Gancho e combate subterrâneo",
              extraMasteries: ["Sangramento", "Derrubar"],
              chargeName: "Fisgadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Enganchar e Rasgar",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Derrubar. Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Faro de Pedra",
                  action: "Passiva",
                  desc:
                    "Você ganha Visão no Escuro de 18 metros (ou +9 m se já possuir) e causa +1d6 extra contra alvos sob Hemorragia (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Bico Sanguinário",
                  action: "Passiva",
                  desc:
                    "O dano de Enganchar e Rasgar sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Fenda do Abismo",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você crava a Picareta em uma criatura a 1,5 m com Vantagem. Em acerto, causa o dano da arma + 8d10 Perfurante, aplica Hemorragia severa (3d6/turno) e derruba o alvo Caído."
                }
              ]
            },
            {
              id: "picareta_elemental",
              name: "Picareta de Cristal Vivo",
              subtitle: "Fogo, Ácido ou Trovejante que corrói pedra e metal",
              elements: ["Fogo", "Ácido", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Veios",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Veio Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Ácido ou Trovejante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e impedir o alvo de usar Reações até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Ressonância Mineral",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6 e seus ataques ignoram Meia Cobertura feita de pedra ou metal."
                }
              ],
              grau4Features: [
                {
                  name: "Magma / Ácido Puro",
                  action: "Passiva",
                  desc:
                    "O dano do Veio Elemental sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Erupção Subterrânea",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você crava a Picareta no solo detonando uma Emanação de 6 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Picareta de Guerra (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Picareta de Guerra à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Ponta de Adamante",
              action: "Passiva",
              desc:
                "Seus golpes com a Picareta de Guerra ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base com 1 mão sobe para 1d10 (1d12 com 2 mãos)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Picareta de Guerra (Lendária)",
          features: [
            {
              name: "Ápice do Fura-Placas (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Picareta de Guerra, você aplica Drenar automaticamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. KANABO (TETSUBO)
       ======================================================================== */
    {
      id: "kanabo",
      flavor:
        "Clava de ferro pesada e cravejada de pinos — arma lendária dos Onis, forjada para esmagar ossos, derrubar guerreiros e espalhar o terror no campo de batalha.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Peso do Oni (Incomum)",
          features: [
            {
              name: "Esmagar o Solo",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Derrubar com o Kanabo mesmo sem possuir Maestria em Armas. Uma vez por turno, pode rolar novamente um resultado 1 ou 2 em um dos dados de dano (2d6) da arma."
            },
            {
              name: "Presença Temível",
              action: "Passiva",
              desc:
                "O Kanabo concede +1 em testes de Intimidação (Carisma ou Força) e causa o dobro do dano em estruturas mundanas."
            }
          ]
        },
        2: {
          title: "Grau II — Três Fúrias do Kanabo (Rara)",
          features: [
            {
              name: "Tetsubo Ancestral",
              action: "Passiva",
              desc:
                "A força bruta aliada à presença monstruosa do Oni. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "kanabo_oni",
              name: "Kanabo do Oni Rei",
              subtitle: "Empurrar, Crítico e terror contra inimigos próximos",
              extraMasteries: ["Empurrar", "Crítico"],
              chargeName: "Fúrias",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pancada de Oni",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Empurrar e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d12 de Concussão extra e empurrar o alvo 4,5 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Pisotear os Caídos",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Caídas, seus ataques com o Kanabo causam +1d6 de Concussão extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Força Demoníaca",
                  action: "Passiva",
                  desc:
                    "O dano da Pancada de Oni sobe para +2d12 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Fúria do Rei Oni",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma varredura colossal em uma Emanação de 3 metros. Todos os inimigos fazem TR de Força (CD da Relíquia): em falha, sofrem 9d10 de Concussão, caem Caídos e são arremessados 4,5 metros (metade em sucesso)."
                }
              ]
            },
            {
              id: "kanabo_terremoto",
              name: "Kanabo da Montanha",
              subtitle: "Trovejante/Fogo/Frio em abalos sísmicos devastadores",
              elements: ["Trovejante", "Fogo", "Frio"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Abalos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Onda Sísmica",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Trovejante, Fogo ou Frio (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em uma explosão de 3 metros ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Solo Partido",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que derrubar um alvo com Derrubar, ele sofre +1d4 do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Erupção de Ferro",
                  action: "Passiva",
                  desc:
                    "O dano da Onda Sísmica sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Queda do Titã",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você esmaga o chão criando uma Emanação de 6 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 10d8 de dano do seu elemento e caindo Caídos (metade em sucesso)."
                }
              ]
            },
            {
              id: "kanabo_ferro",
              name: "Kanabo Inquebrável",
              subtitle: "Drenar, Aparar e resistência sobre-humana",
              extraMasteries: ["Drenar", "Aparar"],
              chargeName: "Vigor",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bloqueio de Pinos",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Drenar e Aparar. Ao usar Aparar, pode gastar 1 carga para somar +1d10 à redução de dano e ganhar PV Temporários iguais ao seu BP."
                }
              ],
              grau3Features: [
                {
                  name: "Corpo de Ferro",
                  action: "Passiva",
                  desc:
                    "Enquanto empunhar o Kanabo, você tem Vantagem em TR contra ser empurrado ou derrubado."
                }
              ],
              grau4Features: [
                {
                  name: "Retaliação Pesada",
                  action: "Passiva",
                  desc:
                    "A redução de dano de Bloqueio de Pinos sobe para +2d10."
                }
              ],
              grau5Features: [
                {
                  name: "Baluarte do Oni",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha Pontos de Vida Temporários iguais a 4 × seu nível, resistência a dano Cortante, Perfurante e de Concussão, e uma Reação extra para Aparar."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Kanabo (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Kanabo às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Ferro Lendário",
              action: "Passiva",
              desc:
                "Seus golpes com o Kanabo ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 3d6."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Kanabo Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Oni (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Kanabo contra um alvo Caído, você soma seu modificador de Força completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. MARRETA (MAUL)
       ======================================================================== */
    {
      id: "marreta",
      flavor:
        "Cabeça colossal de duas mãos forjada para demolir muralhas, portões e os ossos de qualquer criatura tola o suficiente para ficar na frente.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Impacto Demolidor (Incomum)",
          features: [
            {
              name: "Crítico de Bigorna",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Crítico (19–20, cumulativa) com a Marreta mesmo sem possuir Maestria em Armas. Uma vez por turno, pode rolar novamente um resultado 1 ou 2 em um dos dados de dano (2d6)."
            },
            {
              name: "Destruir Estruturas",
              action: "Passiva",
              desc:
                "Seus golpes com a Marreta causam o dobro do dano contra portas, muralhas e estruturas mundanas."
            }
          ]
        },
        2: {
          title: "Grau II — Três Obras da Marreta (Rara)",
          features: [
            {
              name: "Peso da Terra",
              action: "Passiva",
              desc:
                "Cada marretada cai como um cometa concentrado. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "marreta_demolidor",
              name: "Marreta Demolidora",
              subtitle: "Derrubar, Empurrar e esmagar blindados",
              extraMasteries: ["Derrubar", "Empurrar"],
              chargeName: "Demolições",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Quebra-Muralha",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Empurrar. Ao acertar, gaste 1 carga para causar +1d12 de Concussão extra e empurrar o alvo 4,5 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Impacto Crítico",
                  action: "Passiva",
                  desc:
                    "Ao confirmar um acerto crítico com a Marreta, você soma +1d12 extra ao dano e o alvo cai Caído se for Grande ou menor."
                }
              ],
              grau4Features: [
                {
                  name: "Ruína do Aço",
                  action: "Passiva",
                  desc:
                    "O dano de Quebra-Muralha sobe para +2d12 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Marretada do Titã",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma marretada apocalíptica em uma criatura a 1,5 m com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 9d10 de Concussão e atordoa o alvo até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "marreta_vulcao",
              name: "Marreta da Fornalha",
              subtitle: "Fogo, Trovejante ou Radiante em erupções de impacto",
              elements: ["Fogo", "Trovejante", "Radiante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Erupções",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Faísca Colossal",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Radiante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 3 metros ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Calor da Bigorna",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Em críticos, os inimigos adjacentes ao alvo sofrem dano igual ao seu BP do elemento escolhido."
                }
              ],
              grau4Features: [
                {
                  name: "Forja Viva",
                  action: "Passiva",
                  desc:
                    "O dano da Faísca Colossal sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Explosão da Bigorna Celestial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você esmaga o chão liberando uma Emanação de 6 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 10d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "marreta_trespassar",
              name: "Marreta Varredora",
              subtitle: "Trespassar, Drenar e impacto em grupo",
              extraMasteries: ["Trespassar", "Drenar"],
              chargeName: "Varreduras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Balanço Amplo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Drenar. Ao acertar, gaste 1 carga para causar +1d10 de Concussão e somar seu modificador de Força completo ao ataque extra de Trespassar."
                }
              ],
              grau3Features: [
                {
                  name: "Peso Imparável",
                  action: "Passiva",
                  desc:
                    "Contra criaturas sob efeito de Drenar, seus ataques com a Marreta causam +1d6 extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Onda de Ferro",
                  action: "Passiva",
                  desc:
                    "O dano do Balanço Amplo sobe para +2d10 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Ciclone da Marreta",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a Marreta em uma Emanação de 3 metros. Todos os inimigos fazem TR de Força (CD da Relíquia), sofrendo 9d10 de Concussão e sendo empurrados 4,5 metros (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Marreta (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Marreta às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Impacto Absoluto",
              action: "Passiva",
              desc:
                "Seus golpes com a Marreta ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 3d6."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Marreta Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Demolição (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao confirmar um acerto crítico com a Marreta, você recupera 1 carga da sua Trilha, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       6. MACHADO GRANDE (GREATAXE)
       ======================================================================== */
    {
      id: "machado_grande",
      flavor:
        "Lâmina imensa em meia-lua que corta o ar com um uivo faminto — símbolo máximo da fúria bárbara e das varreduras que limpam o campo de batalha.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Fúria do Aço (Incomum)",
          features: [
            {
              name: "Varredura de Sangue",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Trespassar com o Machado Grande mesmo sem possuir Maestria em Armas. O golpe extra de Trespassar pode atingir inimigos a até 3 metros do alvo original."
            },
            {
              name: "Gume Brutal",
              action: "Passiva",
              desc:
                "Uma vez por turno, você pode rolar novamente um resultado 1 ou 2 no dado de dano (1d12) do Machado Grande."
            }
          ]
        },
        2: {
          title: "Grau II — Três Fúrias do Machado Grande (Rara)",
          features: [
            {
              name: "Sede de Guerra",
              action: "Passiva",
              desc:
                "O Machado Grande não conhece meio-termo: apenas aço, sangue e fúria absoluta. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "machado_g_furia",
              name: "Machado do Berserker Supremo",
              subtitle: "Crítico expandido, Sangramento e fúria sem limites",
              extraMasteries: ["Crítico", "Sangramento"],
              chargeName: "Fúrias Rubras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Talho Carniceiro",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Sangramento. Ao acertar, gaste 1 carga para causar +1d12 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Frenesi de Sangue",
                  action: "Passiva",
                  desc:
                    "Ao confirmar um crítico com o Machado Grande, você adiciona +1d12 extra ao dano e pode ativar Trespassar mesmo que já tenha usado neste turno."
                }
              ],
              grau4Features: [
                {
                  name: "Guilhotina Imparável",
                  action: "Passiva",
                  desc:
                    "O dano do Talho Carniceiro sobe para +2d12 Cortante (ou +3d12 se o alvo estiver Ensanguentado)."
                }
              ],
              grau5Features: [
                {
                  name: "Execução do Rei Bárbaro",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere o corte supremo contra uma criatura a 1,5 m com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 9d10 Cortante e aplica Hemorragia severa (3d6/turno)."
                }
              ]
            },
            {
              id: "machado_g_tempestade",
              name: "Machado da Tempestade",
              subtitle: "Elétrico/Trovejante/Fogo em ondas de choque",
              elements: ["Elétrico", "Trovejante", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Tempestades",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Raio do Machado",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico, Trovejante ou Fogo (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 3 metros ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Arco Elemental",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. O ataque extra de Trespassar causa +1d4 do seu elemento automaticamente."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria dos Céus",
                  action: "Passiva",
                  desc:
                    "O dano do Raio do Machado sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Trovão do Machado Ancestral",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira o Machado Grande liberando uma Emanação de 6 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "machado_g_varredura",
              name: "Machado do Varredor",
              subtitle: "Empurrar, Derrubar e limpeza de hordas",
              extraMasteries: ["Empurrar", "Derrubar"],
              chargeName: "Varreduras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arco de Ferro",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Empurrar e Derrubar. Ao acertar, gaste 1 carga para causar +1d12 Cortante extra e somar seu modificador de Força completo ao ataque extra de Trespassar."
                }
              ],
              grau3Features: [
                {
                  name: "Fúria da Horda",
                  action: "Passiva",
                  desc:
                    "Sempre que reduzir um inimigo a 0 PV com o Machado Grande, você ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Foice de Guerra",
                  action: "Passiva",
                  desc:
                    "O dano do Arco de Ferro sobe para +2d12 Cortante."
                }
              ],
              grau5Features: [
                {
                  name: "Ciclone da Carnificina",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira o Machado Grande em uma Emanação de 3 metros. Todos os inimigos fazem TR de Força (CD da Relíquia): em falha, sofrem 9d10 de dano Cortante, caem Caídos e são empurrados 4,5 metros (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Machado Grande (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Machado Grande às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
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
                "Seus golpes com o Machado Grande ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 2d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Machado Grande (Lendária)",
          features: [
            {
              name: "Ápice da Fúria (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao ativar a Maestria Trespassar com o Machado Grande, você pode somar seu modificador de Força completo ao dano do segundo ataque, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);