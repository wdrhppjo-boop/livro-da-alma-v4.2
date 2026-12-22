/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 10: OUTRAS I (SIMPLES & BASTÕES)
   Arquivo: data/armas/lote-10.js
   Armas incluídas (6):
     1. Clava        (Simples • Concussão • Leve • Maestria: Lentidão)
     2. Foice Curta  (Simples • Cortante  • Leve • Maestria: Ágil)
     3. Martelo Leve (Simples • Concussão • Leve, Arremesso 6/18 • Maestria: Ágil)
     4. Maça         (Simples • Concussão • Maestria: Drenar)
     5. Bordão       (Simples • Concussão • Versátil (1d8) • Maestria: Derrubar)
     6. Bastão       (Simples • Concussão • Duas Mãos, Duplo, Acuidade • Maestria: Empurrar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-10.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 10 — Outras I", [
    /* ========================================================================
       1. CLAVA
       ======================================================================== */
    {
      id: "clava",
      flavor:
        "Um pedaço de madeira robusta, polido pelo uso e pela sobrevivência — simples, confiável e surpreendentemente brutal quando cai nas mãos certas.",
      evoAttrs: ["FOR", "CON", "SAB"],
      dcAttrs: ["FOR", "CON", "SAB"],
      graus: {
        1: {
          title: "Grau I — Madeira Endurecida (Incomum)",
          features: [
            {
              name: "Golpe Quebra-Passo",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Lentidão com a Clava mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e o alvo atingido sob efeito de Lentidão recebe +2 de dano no próximo golpe que você acertar."
            },
            {
              name: "Simplicidade Confiável",
              action: "Passiva",
              desc:
                "Por ser uma arma simples e leve, você pode usar Sabedoria ou Força em ataques com a Clava (ideal para Druidas e Monges) e tem Vantagem em testes para resistir a desarme."
            }
          ]
        },
        2: {
          title: "Grau II — Três Raízes da Clava (Rara)",
          features: [
            {
              name: "Peso Natural",
              action: "Passiva",
              desc:
                "A Clava absorve a força da natureza, da rua ou da fúria bruta. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "clava_druida",
              name: "Clava do Carvalho Ancestral",
              subtitle: "Energia da natureza, Derrubar e dano Radiante/Trovejante",
              extraMasteries: ["Derrubar"],
              elements: ["Radiante", "Trovejante", "Ácido"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["SAB", "FOR"],
              chargeName: "Seiva Antiga",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Impacto da Floresta",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Derrubar e escolhe Radiante, Trovejante ou Ácido (+1d4 desse dano). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído em raízes espectrais."
                }
              ],
              grau3Features: [
                {
                  name: "Casca de Ferro",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você usar Impacto da Floresta, ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria do Bosque",
                  action: "Passiva",
                  desc:
                    "O dano do Impacto da Floresta sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Golpe da Árvore do Mundo",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você bate com a Clava no solo invocando raízes gigantes em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Força (CD da Relíquia), sofrendo 9d8 de dano do seu elemento, caindo Caídos e ficando Impedidos até o fim do próximo turno deles (metade em sucesso)."
                }
              ]
            },
            {
              id: "clava_brigao",
              name: "Clava do Brigão de Rua",
              subtitle: "Empurrar, Drenar e nocautes sujos",
              extraMasteries: ["Empurrar", "Drenar"],
              chargeName: "Golpes Sujos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pancada no Joelho",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Empurrar e Drenar com a Clava. Ao acertar, pode gastar 1 carga para causar +1d8 de Concussão extra e impedir o alvo de realizar a ação Disparada até o fim do turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Nocaute Rápido",
                  action: "Passiva",
                  desc:
                    "Você pode declarar qualquer golpe com a Clava como não-letal sem penalidade, e causa +1d6 extra contra criaturas sob efeito de Lentidão ou Drenar (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Quebra-Guarda de Beco",
                  action: "Passiva",
                  desc:
                    "O dano da Pancada no Joelho sobe para +2d8 de Concussão. Alvos atingidos perdem a Reação até o início do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "O Último Aviso",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma sequência brutal de golpes em uma criatura a 1,5 m. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d8 de Concussão e força TR de Constituição (CD da Relíquia) ou o alvo fica Atordoado até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "clava_trovao",
              name: "Porrete da Fúria",
              subtitle: "Crítico expandido, Ágil e combos selvagens",
              extraMasteries: ["Ágil", "Crítico"],
              chargeName: "Fúria",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Porretada Dupla",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Crítico (19–20, cumulativa). Ao acertar, pode gastar 1 carga para somar +1d8 de Concussão extra e ganhar +1 na CA até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Ritmo Selvagem",
                  action: "Passiva",
                  desc:
                    "Quando fizer o ataque extra da propriedade Leve / Maestria Ágil com a Clava, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Impacto Esmagador",
                  action: "Passiva",
                  desc:
                    "O dano da Porretada Dupla sobe para +2d8 de Concussão. Ao confirmar um crítico, o alvo cai Caído se for Grande ou menor."
                }
              ],
              grau5Features: [
                {
                  name: "Frenesi do Bárbaro Lendário",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere 3 porretadas violentas contra até 2 inimigos a 1,5 m com Vantagem e margem de crítico expandida em +2. Cada acerto causa +2d8 de Concussão extra."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Clava (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Clava à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Madeira de Ferro",
              action: "Passiva",
              desc:
                "Seus golpes com a Clava ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Clava Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Simplicidade (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Clava, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. FOICE CURTA
       ======================================================================== */
    {
      id: "foice_curta",
      flavor:
        "Lâmina em crescente usada por colhedores e druidas — sua curva natural corta caules, cordas e gargantas com a mesma eficiência silenciosa.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "SAB", "FOR"],
      graus: {
        1: {
          title: "Grau I — Colheita Afiada (Incomum)",
          features: [
            {
              name: "Corte Circular",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Ágil com a Foice Curta mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6."
            },
            {
              name: "Fio do Druida",
              action: "Passiva",
              desc:
                "Você pode usar Sabedoria ou Destreza nas jogadas de ataque e dano com a Foice Curta, e ela pode servir como foco druídico."
            }
          ]
        },
        2: {
          title: "Grau II — Três Colheitas da Foice Curta (Rara)",
          features: [
            {
              name: "Lâmina do Ciclo",
              action: "Passiva",
              desc:
                "A foice representa tanto a colheita que nutre quanto o corte que encerra um ciclo. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "foice_c_lua",
              name: "Foice da Lua Crescente",
              subtitle: "Radiante/Frio, Afligir e luz que revela inimigos",
              extraMasteries: ["Afligir"],
              elements: ["Radiante", "Frio"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Luas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Brilho Lunar",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Afligir e escolhe Radiante ou Frio (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e dissipar invisibilidade do alvo até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Ciclo da Colheita",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que derrubar uma criatura a 0 PV, você recupera Pontos de Vida iguais ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Luar Prateado",
                  action: "Passiva",
                  desc:
                    "O dano do Brilho Lunar sobe para +3d6 e ignora resistências a Radiante/Frio."
                }
              ],
              grau5Features: [
                {
                  name: "Colheita do Luar Eterno",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você varre o ar liberando um arco de luar em cone de 9 metros. Todos os inimigos no cone fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e ficando Cegos até o início do seu próximo turno em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "foice_c_sangue",
              name: "Foice do Ceifador",
              subtitle: "Sangramento, Crítico e dano Necrótico",
              extraMasteries: ["Sangramento", "Crítico"],
              elements: ["Necrótico", "Veneno"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Ceifas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Talho da Colheita",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Crítico (19–20, cumulativa). Ao acertar, pode gastar 1 carga para causar +1d8 extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Fio Voraz",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra alvos Ensanguentados ou sob Hemorragia, você soma +1d6 de dano extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Colheita Sombria",
                  action: "Passiva",
                  desc:
                    "O dano do Talho da Colheita sobe para +2d8 e ignora resistências a Necrótico/Veneno."
                }
              ],
              grau5Features: [
                {
                  name: "Sussurro da Foice Final",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma sequência letal em uma criatura a 1,5 m com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 de dano Necrótico/Veneno e aplica Hemorragia severa (3d6/turno)."
                }
              ]
            },
            {
              id: "foice_c_danca",
              name: "Foice do Escaramuçador",
              subtitle: "Desarmar, Aparar e mobilidade veloz",
              extraMasteries: ["Desarmar", "Aparar"],
              chargeName: "Passos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Gancho Rápido",
                  action: "1 Carga (ao acertar ou Reação)",
                  desc:
                    "Você desbloqueia as Maestrias Desarmar e Aparar. Ao usar Aparar ou acertar um ataque, pode gastar 1 carga para causar +1d8 Cortante e dar um passo de 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Mão Secundária Letal",
                  action: "Passiva",
                  desc:
                    "Quando realizar o ataque extra da propriedade Leve / Maestria Ágil com a Foice Curta, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Fio Ágil",
                  action: "Passiva",
                  desc:
                    "O dano do Gancho Rápido sobe para +2d8 Cortante. Você ganha +1 na CA contra ataques corpo a corpo enquanto empunhar a Foice Curta."
                }
              ],
              grau5Features: [
                {
                  name: "Turbilhão das Duas Foices",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira entre até 2 inimigos a 1,5 m desferindo 4 ataques com Vantagem (cada acerto causa +2d6 Cortante extra)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Foice Curta (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Foice Curta à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Gume Sem Barreiras",
              action: "Passiva",
              desc:
                "Seus golpes com a Foice Curta ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Foice Curta (Lendária)",
          features: [
            {
              name: "Ápice da Colheita (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Foice Curta, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. MARTELO LEVE
       ======================================================================== */
    {
      id: "martelo_leve",
      flavor:
        "Ferramenta de forja e arma de arremesso ágil — o som do metal contra o osso ressoa como uma bigorna em movimento.",
      evoAttrs: ["FOR", "DES", "CON"],
      dcAttrs: ["FOR", "DES", "CON"],
      graus: {
        1: {
          title: "Grau I — Martelo de Forja (Incomum)",
          features: [
            {
              name: "Ritmo da Bigorna",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Ágil com o Martelo Leve mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e o alcance normal de arremesso sobe para 9 metros (longo 18 metros)."
            },
            {
              name: "Mão do Ferreiro",
              action: "Passiva",
              desc:
                "Você recebe +2 em testes de ferramentas de ferreiro ou para reparar equipamentos em Descanso Curto."
            }
          ]
        },
        2: {
          title: "Grau II — Três Obras do Martelo Leve (Rara)",
          features: [
            {
              name: "Impacto Veloz",
              action: "Passiva",
              desc:
                "Leve na mão, pesado no impacto — escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "martelo_l_retorno",
              name: "Martelo do Trovão de Mão",
              subtitle: "Retorno automático, Elétrico/Trovejante e arremessos rápidos",
              elements: ["Elétrico", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Centelhas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Choque de Arremesso",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico ou Trovejante (+1d4 desse dano). O Martelo Leve retorna à sua mão ao ser arremessado. Ao acertar, gaste 1 carga para causar +2d6 desse elemento e empurrar o alvo 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Estrondo Rápido",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Quando fizer o ataque extra da Maestria Ágil à distância, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Raio da Bigorna",
                  action: "Passiva",
                  desc:
                    "O dano do Choque de Arremesso sobe para +3d6 e ignora resistências a Elétrico/Trovejante."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade de Martelos",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa o Martelo Leve em ricochete contra até 4 inimigos a até 18 metros. Cada alvo faz TR de Destreza (CD da Relíquia), sofrendo 8d10 de dano do seu elemento em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "martelo_l_anão",
              name: "Martelo do Mestre Anão",
              subtitle: "Derrubar, Empurrar e bônus contra Constructos/blindados",
              extraMasteries: ["Derrubar", "Empurrar"],
              chargeName: "Golpes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Martelada Rápida",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Empurrar. Ao acertar, pode gastar 1 carga para causar +1d8 de Concussão extra e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Fura-Escudos",
                  action: "Passiva",
                  desc:
                    "Contra Constructos ou criaturas usando armadura pesada, seus ataques com o Martelo Leve causam +1d4 extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Impacto de Bigorna",
                  action: "Passiva",
                  desc:
                    "O dano da Martelada Rápida sobe para +2d8 de Concussão e o empurrão sobe para 4,5 m."
                }
              ],
              grau5Features: [
                {
                  name: "Fúria da Montanha",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma rajada de 3 marteladas velozes com Vantagem contra um inimigo a até 9 metros. Cada acerto causa +2d8 de Concussão e o alvo cai Caído se falhar no TR de Força."
                }
              ]
            },
            {
              id: "martelo_l_brasa",
              name: "Martelo da Forja Ardente",
              subtitle: "Fogo/Radiante e proteção contra frio e desgaste",
              elements: ["Fogo", "Radiante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Brasas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Centelha de Forja",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo ou Radiante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e conceder +1d4 de dano de Fogo/Radiante ao próximo ataque de um aliado adjacente."
                }
              ],
              grau3Features: [
                {
                  name: "Calor Persistente",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6 e você tem Vantagem em TR contra exaustão por frio extremo."
                }
              ],
              grau4Features: [
                {
                  name: "Metal em Brasa",
                  action: "Passiva",
                  desc:
                    "O dano da Centelha de Forja sobe para +3d6 e ignora resistências a Fogo/Radiante."
                }
              ],
              grau5Features: [
                {
                  name: "Erupção da Forja",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa o Martelo em chamas a até 18 metros explodindo em uma esfera de 4,5 metros de raio. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Martelo Leve (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Martelo Leve à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Impacto Indestrutível",
              action: "Passiva",
              desc:
                "Seus golpes com o Martelo Leve ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Martelo Leve (Lendária)",
          features: [
            {
              name: "Ápice do Ferreiro (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Martelo Leve, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. MAÇA
       ======================================================================== */
    {
      id: "maca",
      flavor:
        "Cabeça de metal cravejada de flanges — arma clássica de clérigos e templários, feita para quebrar ossos e drenar a força do adversário sem derramar sangue em vão.",
      evoAttrs: ["FOR", "SAB", "CON"],
      dcAttrs: ["FOR", "SAB", "CAR"],
      graus: {
        1: {
          title: "Grau I — Peso Sagrado (Incomum)",
          features: [
            {
              name: "Pancada Debilitante",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com a Maça mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8."
            },
            {
              name: "Símbolo de Fé",
              action: "Passiva",
              desc:
                "A Maça pode ser usada como símbolo sagrado por seu portador, e você recebe +1 em TR contra ficar Amedrontado enquanto empunhá-la."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ordens da Maça (Rara)",
          features: [
            {
              name: "Julgamento Contundente",
              action: "Passiva",
              desc:
                "Cada golpe da Maça carrega a autoridade de um juramento inabalável. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "maca_clero",
              name: "Maça do Sol Divino",
              subtitle: "Radiante/Fogo, cura leve de aliados e punição a mortos-vivos",
              elements: ["Radiante", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["SAB", "CAR", "FOR"],
              chargeName: "Luzes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Golpe da Aurora",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Radiante ou Fogo (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e curar Pontos de Vida iguais ao seu Bônus de Proficiência em você ou em um aliado a até 9 m."
                }
              ],
              grau3Features: [
                {
                  name: "Flagelo dos Mortos",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra Mortos-Vivos e Corruptores, seus ataques causam +1d6 de dano extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Chama Consagrada",
                  action: "Passiva",
                  desc:
                    "O dano do Golpe da Aurora sobe para +3d6 e ignora resistências a Radiante/Fogo."
                }
              ],
              grau5Features: [
                {
                  name: "Clarão da Catedral",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você ergue a Maça irradiando luz pura em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso). Aliados na área recuperam 4d8 PV."
                }
              ]
            },
            {
              id: "maca_quebra_ossos",
              name: "Maça Quebra-Ossos",
              subtitle: "Derrubar, Empurrar e esmagar armaduras pesadas",
              extraMasteries: ["Derrubar", "Empurrar"],
              chargeName: "Pancadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Esmagar a Guarda",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Empurrar com a Maça. Ao acertar, pode gastar 1 carga para causar +1d10 de Concussão extra e reduzir a CA do alvo em −2 até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Impacto Profundo",
                  action: "Passiva",
                  desc:
                    "Contra criaturas usando armadura pesada ou sob efeito de Drenar, seus ataques com a Maça causam +1d4 de Concussão extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Ruína do Aço",
                  action: "Passiva",
                  desc:
                    "O dano de Esmagar a Guarda sobe para +2d10 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença da Maça",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma pancada vertical devastadora em uma criatura a 1,5 m com Vantagem. Em acerto, causa o dano da arma + 8d10 de Concussão e o alvo cai Caído e fica Atordoado até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "maca_necro",
              name: "Maça da Penitência",
              subtitle: "Necrótico/Trovejante e bloqueio de cura",
              elements: ["Necrótico", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Penitências",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Selo de Silêncio",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Necrótico ou Trovejante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e impedir o alvo de recuperar PV até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Eco da Dor",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você ativar a Maestria Drenar, o alvo também sofre dano igual ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Voz do Julgamento",
                  action: "Passiva",
                  desc:
                    "O dano do Selo de Silêncio sobe para +3d6 e ignora resistências a Necrótico/Trovejante."
                }
              ],
              grau5Features: [
                {
                  name: "Sino do Fim",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você bate a Maça gerando um badalar ensurdecedor em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e ficando impedidos de usar Reações e recuperar PV até o fim do próximo turno deles."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Maça (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Maça à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Flanges Indestrutíveis",
              action: "Passiva",
              desc:
                "Seus golpes com a Maça ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Maça Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Autoridade (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Maça, você aplica Drenar automaticamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. BORDÃO
       ======================================================================== */
    {
      id: "bordao",
      flavor:
        "Vara longa de madeira maciça — companheira de monges, druidas e magos errantes que buscam equilíbrio perfeito entre defesa, controle e sabedoria.",
      evoAttrs: ["FOR", "DES", "SAB"],
      dcAttrs: ["SAB", "INT", "FOR"],
      graus: {
        1: {
          title: "Grau I — Eixo do Equilíbrio (Incomum)",
          versatileUpgradeDie: "1d10",
          features: [
            {
              name: "Rasteira de Mestre",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Derrubar com o Bordão mesmo sem possuir Maestria em Armas. Quando empunhado com duas mãos (Versátil), seu dado de dano sobe para 1d10."
            },
            {
              name: "Foco de Caminhante",
              action: "Passiva",
              desc:
                "O Bordão pode ser usado como foco arcano ou druídico, e você pode usar Sabedoria ou Destreza em seus ataques com ele."
            }
          ]
        },
        2: {
          title: "Grau II — Três Caminhos do Bordão (Rara)",
          features: [
            {
              name: "Haste do Sábio",
              action: "Passiva",
              desc:
                "O Bordão se torna a extensão da sua mente e do seu espírito. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "bordao_monge",
              name: "Bordão do Vento",
              subtitle: "Aparar, Empurrar e saltos acrobáticos de monge",
              extraMasteries: ["Aparar", "Empurrar"],
              chargeName: "Fluxo de Ki",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Varredura de Vento",
                  action: "1 Carga (ao acertar ou Reação)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Empurrar com o Bordão. Ao acertar, pode gastar 1 carga para causar +1d8 de Concussão e dar um passo de 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Equilíbrio Perfeito",
                  action: "Passiva",
                  desc:
                    "Enquanto empunhar o Bordão com as duas mãos e não estiver usando armadura pesada, você recebe +1 na CA contra ataques corpo a corpo."
                }
              ],
              grau4Features: [
                {
                  name: "Golpe Giratório",
                  action: "Passiva",
                  desc:
                    "O dano da Varredura de Vento sobe para +2d8 de Concussão. Sua distância de salto é dobrada enquanto empunhar o Bordão."
                }
              ],
              grau5Features: [
                {
                  name: "Ciclone do Mestre Monge",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira o Bordão criando uma Emanação de 3 metros. Todos os inimigos na área fazem TR de Força (CD da Relíquia): em falha, sofrem 8d10 de Concussão, caem Caídos e são empurrados 4,5 metros (metade em sucesso)."
                }
              ]
            },
            {
              id: "bordao_arcano",
              name: "Cajado da Centelha Arcana",
              subtitle: "Energia/Fogo/Elétrico e canalização mágica",
              elements: ["Energia", "Fogo", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["INT", "SAB", "CAR"],
              chargeName: "Runas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pulso Arcano",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Energia, Fogo ou Elétrico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e empurrar o alvo 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Condutor Místico",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6, e você ganha +1 em testes de Arcanismo ou Natureza enquanto empunhar o Bordão."
                }
              ],
              grau4Features: [
                {
                  name: "Onda Elemental",
                  action: "Passiva",
                  desc:
                    "O dano do Pulso Arcano sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Explosão do Arquimago",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você bate o Bordão no chão liberando uma onda arcana em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "bordao_sentinela",
              name: "Bordão da Floresta",
              subtitle: "Estender, Drenar e controle de alcance",
              extraMasteries: ["Estender", "Drenar"],
              chargeName: "Raízes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estocada de Raiz",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance corpo a corpo de 3 metros!) e Drenar. Ao acertar, pode gastar 1 carga para causar +1d8 de Concussão e reduzir a velocidade do alvo a 0 até o fim do turno dele (TR de Força CD da Relíquia)."
                }
              ],
              grau3Features: [
                {
                  name: "Guarda de Madeira",
                  action: "Passiva",
                  desc:
                    "Inimigos que entrarem no seu alcance de 3 metros provocam Ataque de Oportunidade."
                }
              ],
              grau4Features: [
                {
                  name: "Cajado Imparável",
                  action: "Passiva",
                  desc:
                    "O dano da Estocada de Raiz sobe para +2d8 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Prisão do Bosque Sagrado",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você finca o Bordão e cria uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Força (CD da Relíquia): em falha, sofrem 8d8 de Concussão e ficam Impedidos e Caídos até o início do seu próximo turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Bordão (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Bordão às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Madeira Sagrada",
              action: "Passiva",
              desc:
                "Seus golpes com o Bordão ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base com 1 mão sobe para 1d8 (1d10 com 2 mãos)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Bordão Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Equilíbrio (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Bordão, você pode derrubar o alvo Caído (se Grande ou menor) se ele já estiver sob efeito de Drenar, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       6. BASTÃO (DUPLO / BO)
       ======================================================================== */
    {
      id: "bastao",
      flavor:
        "Bastão longo de duas mãos com ambas as pontas equilibradas para combate — gira em velocidade hipnótica para empurrar, desarmar e bloquear qualquer agressão.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Eixo Duplo (Incomum)",
          features: [
            {
              name: "Giro de Duas Pontas",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Empurrar com o Bastão mesmo sem possuir Maestria em Armas. Por ser uma arma Duplo e de Acuidade, você recebe +1 na CA contra ataques corpo a corpo enquanto empunhá-lo com as duas mãos."
            },
            {
              name: "Ponta de Apoio",
              action: "Passiva",
              desc:
                "Quando você usar o ataque extra da propriedade Duplo com o Bastão, soma metade do seu modificador de atributo (arredondado para cima) ao dano."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes do Bastão (Rara)",
          features: [
            {
              name: "Mestre do Bo",
              action: "Passiva",
              desc:
                "Cada extremidade atua em perfeita sincronia defensiva e ofensiva. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "bastao_muralha",
              name: "Bastão da Guarda Giratória",
              subtitle: "Aparar, Defletir e contra-ataques rápidos",
              extraMasteries: ["Aparar", "Defletir"],
              chargeName: "Giros Defensivos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Escudo de Bastão",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Defletir com o Bastão. Ao usar Aparar ou Defletir, pode gastar 1 carga para somar +1d8 à redução de dano (ou +2 extras na CA) e empurrar o atacante 3 metros se estiver a 1,5 m."
                }
              ],
              grau3Features: [
                {
                  name: "Fortaleza em Rotação",
                  action: "Passiva",
                  desc:
                    "Enquanto empunhar o Bastão com as duas mãos, o bônus de +1 na CA também vale contra ataques à distância."
                }
              ],
              grau4Features: [
                {
                  name: "Reflexo de Grão-Mestre",
                  action: "Passiva",
                  desc:
                    "Quando reduzir um dano a 0 com Aparar, você realiza imediatamente um ataque com o Bastão contra o atacante (sem gastar ação)."
                }
              ],
              grau5Features: [
                {
                  name: "Muralha dos Ventos",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha +2 na CA, uma Reação extra exclusiva para Aparar ou Defletir, e todo inimigo que errar um ataque corpo a corpo em você é empurrado 3 metros."
                }
              ]
            },
            {
              id: "bastao_agil",
              name: "Bastão da Tempestade Dupla",
              subtitle: "Ágil, Trespassar e rajadas incessantes",
              extraMasteries: ["Ágil", "Trespassar"],
              chargeName: "Ritmos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Combo Duplo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Trespassar com o Bastão. Ao acertar, pode gastar 1 carga para causar +1d8 de Concussão extra e empurrar o alvo 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Embalo Completo",
                  action: "Passiva",
                  desc:
                    "Quando realizar o ataque extra da propriedade Duplo / Maestria Ágil com o Bastão, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Varredura Dupla",
                  action: "Passiva",
                  desc:
                    "O dano do Combo Duplo sobe para +2d8 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Fúria do Bastão Celestial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira entre até 3 inimigos a até 3 metros desferindo 4 ataques com Vantagem (cada acerto causa +2d6 de Concussão e empurra 3 metros)."
                }
              ]
            },
            {
              id: "bastao_elemental",
              name: "Bastão do Trovão & Vento",
              subtitle: "Trovejante/Elétrico/Frio em ondas de choque",
              elements: ["Trovejante", "Elétrico", "Frio"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Ondas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pulso Duplo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Trovejante, Elétrico ou Frio (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em uma explosão de 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Vento Elemental",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que empurrar um inimigo, ele sofre +1d4 adicional do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Giro Sobrecarga",
                  action: "Passiva",
                  desc:
                    "O dano do Pulso Duplo sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Furacão Elemental",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira o Bastão criando uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Força (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e sendo empurrados 4,5 metros (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Bastão (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Bastão às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Eixo Inquebrável",
              action: "Passiva",
              desc:
                "Seus golpes com o Bastão ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Bastão Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Mestre do Bo (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Bastão, você pode empurrar o alvo 3 metros gratuitamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);