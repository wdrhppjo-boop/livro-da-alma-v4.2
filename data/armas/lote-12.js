/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 12: OUTRAS III (FOICES & MAÇA-ESTRELA)
   Arquivo: data/armas/lote-12.js
   Armas incluídas (5):
     1. Foice Média   (Marcial • Cortante  • Leve, Acuidade, Quebra-Guarda • Maestria: Afligir)
     2. Foice Dupla   (Marcial • Cortante  • Pesada, Duas Mãos, Acuidade, Quebra-Guarda, Duplo • Maestria: Ágil)
     3. Mangual Atroz (Marcial • Concussão • Duas Mãos, Duplo, Flexível • Maestria: Garantido)
     4. Foice Grande  (Marcial • Cortante  • Duas Mãos, Pesada, Acuidade, Quebra-Guarda • Maestria: Derrubar)
     5. Maça-Estrela  (Marcial • Perfurante • Maestria: Drenar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-12.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 12 — Outras III", [
    /* ========================================================================
       1. FOICE MÉDIA
       ======================================================================== */
    {
      id: "foice_media",
      flavor:
        "Foice de combate balanceada para uma mão — sua curva fechada engancha guardas, abre brechas letais e colhe vidas em ritmo veloz.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "SAB", "FOR"],
      graus: {
        1: {
          title: "Grau I — Curva da Colheita (Incomum)",
          features: [
            {
              name: "Fio Enganchador",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com a Foice Média mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e ao usar Quebra-Guarda para Atrapalhar ou Ajudar você ainda causa dano igual ao seu modificador de atributo."
            },
            {
              name: "Corte de Flanco",
              action: "Passiva",
              desc:
                "Quando você acertar um ataque com Vantagem (inclusive pela Maestria Afligir), soma +2 ao dano Cortante (1x por turno)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ceifas da Foice Média (Rara)",
          features: [
            {
              name: "Gume da Meia-Lua",
              action: "Passiva",
              desc:
                "A curva da lâmina dita o ritmo da batalha entre fintas, sangramento e magia lunar. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "foice_m_ceifador",
              name: "Foice do Sangue Frio",
              subtitle: "Sangramento, Crítico e punição em alvos feridos",
              extraMasteries: ["Sangramento", "Crítico"],
              chargeName: "Ceifas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rasgo em Gancho",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d8 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Colheita Carmesim",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Ensanguentadas ou sob Hemorragia, seus ataques com a Foice Média causam +1d6 Cortante extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Fio Voraz",
                  action: "Passiva",
                  desc:
                    "O dano do Rasgo em Gancho sobe para +2d8 Cortante."
                }
              ],
              grau5Features: [
                {
                  name: "Execução da Meia-Lua",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma sequência de cortes em arco com Vantagem e margem de crítico expandida em +2 contra uma criatura a 1,5 m. Em acerto, causa o dano da arma + 8d10 Cortante e aplica Hemorragia severa (3d6/turno)."
                }
              ]
            },
            {
              id: "foice_m_sombra",
              name: "Foice do Crepúsculo",
              subtitle: "Necrótico/Psíquico/Radiante e bloqueio de cura",
              elements: ["Necrótico", "Psíquico", "Radiante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Ecos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Corte do Véu",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Necrótico, Psíquico ou Radiante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e impedir o alvo de recuperar PV até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Brilho do Crepúsculo",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que derrubar uma criatura a 0 PV, recupera PV iguais ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Lâmina Espectral",
                  action: "Passiva",
                  desc:
                    "O dano do Corte do Véu sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Colheita das Almas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você varre o ar liberando energia espiritual em uma Emanação de 4,5 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "foice_m_duelo",
              name: "Foice Quebra-Guarda",
              subtitle: "Desarmar, Aparar e domínio de duelos ágeis",
              extraMasteries: ["Desarmar", "Aparar"],
              chargeName: "Fisgadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Trava de Foice",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Desarmar e Aparar. Ao usar Aparar, pode gastar 1 carga para causar 1d8 + modificador Cortante no atacante e forçar TR de Força (CD da Relíquia + 3) ou ele é desarmado."
                }
              ],
              grau3Features: [
                {
                  name: "Mão Secundária Ágil",
                  action: "Passiva",
                  desc:
                    "Ao realizar o ataque extra da propriedade Leve com a Foice Média, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Quebra-Defesa",
                  action: "Passiva",
                  desc:
                    "O dano da Trava de Foice sobe para 2d8 + modificador. Contra inimigos sob Afligir, você ignora bônus de escudo mundano."
                }
              ],
              grau5Features: [
                {
                  name: "Duelo do Ceifador",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você realiza 4 ataques velozes com Vantagem contra até 2 inimigos a 1,5 m (cada acerto causa +2d6 Cortante extra)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Foice Média (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Foice Média à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Gume da Lenda",
              action: "Passiva",
              desc:
                "Seus golpes com a Foice Média ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o efeito de Quebra-Guarda pode ser aplicado 1x/turno sem abdicar do dano."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Foice Média (Lendária)",
          features: [
            {
              name: "Ápice da Colheita (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Foice Média com Vantagem, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. FOICE DUPLA
       ======================================================================== */
    {
      id: "foice_dupla",
      flavor:
        "Duas lâminas em foice unidas em uma haste pesada de duas mãos — um turbilhão mortal que engancha, derruba e fatia tudo ao redor do portador.",
      evoAttrs: ["DES", "FOR", "CON"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Eixo da Dupla Ceifa (Incomum)",
          features: [
            {
              name: "Ritmo de Duas Foices",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Ágil com a Foice Dupla mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e ao usar Quebra-Guarda você ainda causa dano igual ao seu modificador de atributo."
            },
            {
              name: "Guarda em Cruz",
              action: "Passiva",
              desc:
                "Enquanto empunhar a Foice Dupla com as duas mãos e não estiver Incapacitado, você recebe +1 na CA contra ataques corpo a corpo."
            }
          ]
        },
        2: {
          title: "Grau II — Três Danças da Foice Dupla (Rara)",
          features: [
            {
              name: "Asas do Ceifador",
              action: "Passiva",
              desc:
                "Cada ponta alimenta o giro da outra em uma tempestade de aço curvo. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "foice_d_turbilhao",
              name: "Turbilhão Duplo",
              subtitle: "Trespassar em arco, Derrubar e dano completo no ataque extra",
              extraMasteries: ["Trespassar", "Derrubar"],
              chargeName: "Giros",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Varredura de Duas Pontas",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Derrubar. Ao acertar, gaste 1 carga para causar +1d8 Cortante extra e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Embalo Duplo",
                  action: "Passiva",
                  desc:
                    "Ao fazer o ataque extra da propriedade Duplo / Maestria Ágil com a Foice Dupla, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Ceifa Imparável",
                  action: "Passiva",
                  desc:
                    "O dano da Varredura de Duas Pontas sobe para +2d8 Cortante."
                }
              ],
              grau5Features: [
                {
                  name: "Ciclone das Foices Gêmeas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a Foice Dupla em uma Emanação de 3 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano Cortante e caindo Caídos em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "foice_d_sombra",
              name: "Foice Dupla do Eclipse",
              subtitle: "Necrótico/Frio/Psíquico e passos fantasmagóricos",
              elements: ["Necrótico", "Frio", "Psíquico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Sombras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Crescente Sombrio",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Necrótico, Frio ou Psíquico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e reduzir a velocidade do alvo em 3 metros até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Ressonância do Eclipse",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que acertar dois ataques no mesmo turno, o segundo causa +1d6 adicional do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Lâmina da Noite",
                  action: "Passiva",
                  desc:
                    "O dano do Crescente Sombrio sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Eclipse Total",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você libera uma onda sombria em uma Emanação de 6 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e ficando Cegos até o início do seu próximo turno (metade em sucesso)."
                }
              ]
            },
            {
              id: "foice_d_sangue",
              name: "Foice Dupla Carmesim",
              subtitle: "Sangramento, Aparar e frenesi contra hordas",
              extraMasteries: ["Sangramento", "Aparar"],
              chargeName: "Frenesis",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Corte Cruzado",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Aparar. Ao acertar, gaste 1 carga para causar +1d8 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Sede de Sangue",
                  action: "Passiva",
                  desc:
                    "Contra criaturas sob Hemorragia ou Ensanguentadas, seus ataques causam +1d6 Cortante extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Guarda Sangrenta",
                  action: "Passiva",
                  desc:
                    "O dano do Corte Cruzado sobe para +2d8 Cortante e a Guarda em Cruz sobe para +2 na CA."
                }
              ],
              grau5Features: [
                {
                  name: "Colheita Carmesim",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere 4 ataques giratórios com Vantagem contra até 2 inimigos a 1,5 m (cada acerto causa +2d6 Cortante e aplica Hemorragia se falhar no TR de Constituição)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Foice Dupla (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Foice Dupla às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Duplo Fio Supremo",
              action: "Passiva",
              desc:
                "Seus golpes com a Foice Dupla ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Foice Dupla (Lendária)",
          features: [
            {
              name: "Ápice da Dupla Ceifa (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Foice Dupla, você aplica Quebra-Guarda gratuitamente sem abdicar do dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. MANGUAL ATROZ
       ======================================================================== */
    {
      id: "mangual_atroz",
      flavor:
        "Duas esferas de ferro espinhosas presas às extremidades de uma longa haste — uma arma brutal que nunca erra completamente seu alvo.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Duas Cabeças de Ferro (Incomum)",
          features: [
            {
              name: "Impacto Garantido",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Garantido com o Mangual Atroz mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e você nunca acerta aliados acidentalmente com a propriedade Flexível."
            },
            {
              name: "Embalo Duplo",
              action: "Passiva",
              desc:
                "Quando você usar o ataque extra da propriedade Duplo com o Mangual Atroz, soma metade do seu modificador de Força (arredondado para cima) ao dano."
            }
          ]
        },
        2: {
          title: "Grau II — Três Fúrias do Mangual Atroz (Rara)",
          features: [
            {
              name: "Correntes Geminadas",
              action: "Passiva",
              desc:
                "Mesmo quando o inimigo desvia de uma esfera, a outra já está descendo. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "atroz_demolidor",
              name: "Mangual Demolidor",
              subtitle: "Derrubar, Empurrar e esmagar escudos e estruturas",
              extraMasteries: ["Derrubar", "Empurrar"],
              chargeName: "Pancadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Impacto Duplo",
                  action: "1 Carga (ao acertar ou errar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Empurrar. Ao acertar, gaste 1 carga para causar +1d10 de Concussão extra e empurrar o alvo 3 metros. Se errar, pode gastar 1 carga para dobrar o dano da Maestria Garantido."
                }
              ],
              grau3Features: [
                {
                  name: "Força Inexorável",
                  action: "Passiva",
                  desc:
                    "O dano da Maestria Garantido passa a incluir o bônus numérico do Material do seu Mangual Atroz."
                }
              ],
              grau4Features: [
                {
                  name: "Esmagar Fortalezas",
                  action: "Passiva",
                  desc:
                    "O dano do Impacto Duplo sobe para +2d10 de Concussão e causa o dobro do dano em estruturas mundanas."
                }
              ],
              grau5Features: [
                {
                  name: "Avalanche de Ferro",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira ambas as esferas criando uma Emanação de 3 metros. Todos os inimigos fazem TR de Força (CD da Relíquia): em falha, sofrem 9d10 de Concussão, caem Caídos e são empurrados 4,5 metros (metade em sucesso)."
                }
              ]
            },
            {
              id: "atroz_elemental",
              name: "Mangual do Caos Elemental",
              subtitle: "Fogo, Trovejante ou Frio em detonações duplas",
              elements: ["Fogo", "Trovejante", "Frio"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Detonações",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estilhaço Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Frio (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Rastro de Fúria",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Mesmo em erro, o dano da Maestria Garantido soma +2 de dano do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Sobrecarga",
                  action: "Passiva",
                  desc:
                    "O dano do Estilhaço Elemental sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade de Duas Esferas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arrebenta o solo com as duas esferas em uma Emanação de 6 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "atroz_dreno",
              name: "Mangual do Carrasco",
              subtitle: "Drenar, Crítico e punição pesada",
              extraMasteries: ["Drenar", "Crítico"],
              chargeName: "Golpes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pancada Brutal",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Drenar e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d10 de Concussão extra e impedir o alvo de usar Reações até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Segundo Impacto",
                  action: "Passiva",
                  desc:
                    "Ao realizar o ataque extra da propriedade Duplo, você soma seu modificador de Força completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Quebra-Moral",
                  action: "Passiva",
                  desc:
                    "O dano da Pancada Brutal sobe para +2d10 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença Atroz",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma sequência implacável contra uma criatura a 1,5 m com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 de Concussão (em erro, ainda causa metade do dano extra pela Maestria Garantido)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Mangual Atroz (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Mangual Atroz às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Ferro Inevitável",
              action: "Passiva",
              desc:
                "Seus golpes com o Mangual Atroz ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Mangual Atroz (Lendária)",
          features: [
            {
              name: "Ápice do Impacto Duplo (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). O dano da Maestria Garantido passa a ser igual ao dobro do seu modificador de Força, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. FOICE GRANDE
       ======================================================================== */
    {
      id: "foice_grande",
      flavor:
        "O símbolo eterno da ceifa — uma longa haste coroada por uma lâmina curva imensa capaz de derrubar guerreiros, cortar fileiras inteiras e ceifar até a própria esperança.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Lâmina da Colheita (Incomum)",
          features: [
            {
              name: "Rasteira de Aço",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Derrubar com a Foice Grande mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d10, e ao usar Quebra-Guarda você ainda causa dano igual ao seu modificador de atributo."
            },
            {
              name: "Arco Amplo",
              action: "Passiva",
              desc:
                "Contra criaturas Caídas, seus ataques com a Foice Grande causam +2 de dano Cortante adicional (1x por turno)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Sombras da Foice Grande (Rara)",
          features: [
            {
              name: "Símbolo da Ceifa",
              action: "Passiva",
              desc:
                "A Foice Grande caminha entre a vida, a morte e o aço implacável. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "foice_g_ceifador",
              name: "Foice do Ceifador de Almas",
              subtitle: "Necrótico/Psíquico, bloqueio de cura e drenagem vital",
              elements: ["Necrótico", "Psíquico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Almas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Ceifa Espiritual",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Necrótico ou Psíquico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento, impedir o alvo de recuperar PV até o início do seu próximo turno e recuperar PV iguais ao seu BP."
                }
              ],
              grau3Features: [
                {
                  name: "Sombra da Morte",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra criaturas Ensanguentadas, você causa +1d6 adicional do seu elemento (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Colheita Implacável",
                  action: "Passiva",
                  desc:
                    "O dano da Ceifa Espiritual sobe para +3d6 e ignora resistências a Necrótico/Psíquico."
                }
              ],
              grau5Features: [
                {
                  name: "O Último Corte",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você varre o ar liberando uma onda sombria em uma Emanação de 6 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d10 de dano do seu elemento e ficando Amedrontados até o fim do próximo turno deles (metade em sucesso)."
                }
              ]
            },
            {
              id: "foice_g_varredura",
              name: "Foice da Tempestade de Aço",
              subtitle: "Estender (3 m), Trespassar e varredura em hordas",
              extraMasteries: ["Estender", "Trespassar"],
              chargeName: "Varreduras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Corte de Campo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance corpo a corpo de 3 metros!) e Trespassar. Ao acertar, gaste 1 carga para causar +1d10 Cortante extra e somar seu modificador completo ao ataque de Trespassar."
                }
              ],
              grau3Features: [
                {
                  name: "Ceifa de Horda",
                  action: "Passiva",
                  desc:
                    "Inimigos que entrarem no seu alcance de 3 metros provocam Ataque de Oportunidade."
                }
              ],
              grau4Features: [
                {
                  name: "Arco Infinito",
                  action: "Passiva",
                  desc:
                    "O dano do Corte de Campo sobe para +2d10 Cortante."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade da Colheita",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a Foice Grande em uma Emanação de 4,5 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano Cortante e caindo Caídos em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "foice_g_sangue",
              name: "Foice da Lua de Sangue",
              subtitle: "Crítico expandido, Sangramento e execuções brutais",
              extraMasteries: ["Crítico", "Sangramento"],
              chargeName: "Luar Rubro",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Talho da Lua Rubra",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Sangramento. Ao acertar, gaste 1 carga para causar +1d10 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Fio Voraz",
                  action: "Passiva",
                  desc:
                    "Ao confirmar um acerto crítico com a Foice Grande, você recupera 1 carga de Luar Rubro."
                }
              ],
              grau4Features: [
                {
                  name: "Foice Carrasca",
                  action: "Passiva",
                  desc:
                    "O dano do Talho da Lua Rubra sobe para +2d10 Cortante."
                }
              ],
              grau5Features: [
                {
                  name: "Decapitação Lunar",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere um arco letal contra uma criatura a 1,5 m com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 9d10 Cortante e aplica Hemorragia severa (3d6/turno)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Foice Grande (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Foice Grande às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Lâmina do Fim",
              action: "Passiva",
              desc:
                "Seus golpes com a Foice Grande ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d12."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Foice Grande (Lendária)",
          features: [
            {
              name: "Ápice do Ceifador (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Foice Grande, você pode aplicar Quebra-Guarda gratuitamente sem abdicar do dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. MAÇA-ESTRELA
       ======================================================================== */
    {
      id: "maca_estrela",
      flavor:
        "Esfera maciça cravejada de espinhos perfurantes — une o peso esmagador de uma maça à penetração cruel de uma lança para drenar o fôlego do adversário.",
      evoAttrs: ["FOR", "CON", "DES"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Espinhos de Aço (Incomum)",
          features: [
            {
              name: "Impacto Espinhoso",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com a Maça-Estrela mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d10 contra alvos usando armadura pesada."
            },
            {
              name: "Ponta de Guerra",
              action: "Passiva",
              desc:
                "Você pode alternar o tipo de dano da Maça-Estrela entre Perfurante (espinhos) e Concussão (peso) em cada ataque."
            }
          ]
        },
        2: {
          title: "Grau II — Três Estrelas de Guerra (Rara)",
          features: [
            {
              name: "Constelação de Ferro",
              action: "Passiva",
              desc:
                "Cada espinho foi forjado para rasgar armaduras e punir quem ousa erguer a guarda. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "estrela_sangue",
              name: "Maça-Estrela Sangrenta",
              subtitle: "Sangramento, Crítico e feridas profundas",
              extraMasteries: ["Sangramento", "Crítico"],
              chargeName: "Espinhos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Perfurar e Rasgar",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Ferida Profunda",
                  action: "Passiva",
                  desc:
                    "Contra criaturas sob Hemorragia ou Drenar, seus ataques com a Maça-Estrela causam +1d6 extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Espinhos Mortais",
                  action: "Passiva",
                  desc:
                    "O dano de Perfurar e Rasgar sobe para +2d10 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Impacto da Estrela Rubra",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma pancada brutal em uma criatura a 1,5 m com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 Perfurante e aplica Hemorragia severa (3d6/turno)."
                }
              ]
            },
            {
              id: "estrela_luz",
              name: "Estrela da Alvorada",
              subtitle: "Radiante/Fogo/Trovejante em clarões explosivos",
              elements: ["Radiante", "Fogo", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Clarões",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pulso Estelar",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Radiante, Fogo ou Trovejante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e forçar TR de Constituição (CD da Relíquia) ou o alvo fica Cego até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Brilho da Estrela",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra Mortos-Vivos e Corruptores, causa +1d6 adicional (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Supernova",
                  action: "Passiva",
                  desc:
                    "O dano do Pulso Estelar sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Queda da Estrela da Manhã",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você ergue a Maça-Estrela e explode em uma Emanação de 6 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e ficando Cegos (metade em sucesso)."
                }
              ]
            },
            {
              id: "estrela_quebra",
              name: "Estrela Quebra-Guarda",
              subtitle: "Derrubar, Empurrar e esmagar blindados",
              extraMasteries: ["Derrubar", "Empurrar"],
              chargeName: "Pancadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pancada Fura-Placas",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Empurrar. Ao acertar, gaste 1 carga para causar +1d10 extra e reduzir a CA do alvo em −2 até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Impacto Interno",
                  action: "Passiva",
                  desc:
                    "Contra criaturas usando armadura pesada, seus ataques recebem +1 na jogada de ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Ruína do Aço",
                  action: "Passiva",
                  desc:
                    "O dano da Pancada Fura-Placas sobe para +2d10."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença da Maça-Estrela",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma pancada vertical devastadora em uma criatura a 1,5 m com Vantagem. Em acerto, causa o dano da arma + 8d10 Perfurante/Concussão e o alvo cai Caído e fica Atordoado até o início do seu próximo turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Maça-Estrela (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Maça-Estrela à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Espinhos Lendários",
              action: "Passiva",
              desc:
                "Seus golpes com a Maça-Estrela ignoram resistência a dano Perfurante/Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Maça-Estrela (Lendária)",
          features: [
            {
              name: "Ápice dos Espinhos (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Maça-Estrela, você aplica Drenar automaticamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);