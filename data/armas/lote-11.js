/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 11: OUTRAS II (CORRENTES & FLEXÍVEIS)
   Arquivo: data/armas/lote-11.js
   Armas incluídas (6):
     1. Machadinha        (Simples • Cortante  • Leve, Arremesso 6/18 • Maestria: Afligir)
     2. Clava Grande      (Simples • Concussão • Duas Mãos • Maestria: Empurrar)
     3. Chicote           (Marcial • Cortante  • Acuidade, Alcance, Puxão, Flexível • Maestria: Desarmar)
     4. Peso com Corrente (Marcial • Concussão • Duas Mãos, Duplo, Acuidade, Alcance, Flexível • Maestria: Forma)
     5. Kusarigama        (Marcial • Cortante/Concussão • Duas Mãos, Duplo, Acuidade, Alcance, Quebra-Guarda, Puxão, Flexível • Maestria: Desarmar)
     6. Mangual           (Marcial • Concussão • Flexível • Maestria: Drenar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-11.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 11 — Outras II", [
    /* ========================================================================
       1. MACHADINHA
       ======================================================================== */
    {
      id: "machadinha",
      flavor:
        "Pequeno machado equilibrado tanto para fatiar madeira em acampamentos quanto para arremessos rápidos e golpes ferozes com duas armas.",
      evoAttrs: ["FOR", "DES", "CON"],
      dcAttrs: ["FOR", "DES", "CON"],
      graus: {
        1: {
          title: "Grau I — Fio do Batedor (Incomum)",
          features: [
            {
              name: "Corte de Flanco",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com a Machadinha mesmo sem possuir Maestria em Armas. Seu alcance normal de arremesso sobe para 9 metros (longo 18 metros) e você pode sacá-la livremente como parte do ataque."
            },
            {
              name: "Ferramenta de Sobrevivência",
              action: "Passiva",
              desc:
                "A Machadinha causa o dobro do dano contra madeira e cordas mundanas e concede +2 em testes de Sobrevivência em florestas."
            }
          ]
        },
        2: {
          title: "Grau II — Três Trilhas da Machadinha (Rara)",
          features: [
            {
              name: "Gume Versátil",
              action: "Passiva",
              desc:
                "Leve na mão, implacável no arremesso e feroz em emboscadas. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "machadinha_berseker",
              name: "Machadinha do Berserker",
              subtitle: "Ágil, Sangramento e fúria de duas mãos",
              extraMasteries: ["Ágil", "Sangramento"],
              chargeName: "Fúria",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Talho Selvagem",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Sangramento. Ao acertar, gaste 1 carga para causar +1d8 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Mão Secundária Feroz",
                  action: "Passiva",
                  desc:
                    "Quando fizer o ataque extra da propriedade Leve / Maestria Ágil com a Machadinha, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Frenesi de Corte",
                  action: "Passiva",
                  desc:
                    "O dano do Talho Selvagem sobe para +2d8 Cortante (ou +3d8 se o alvo estiver Ensanguentado)."
                }
              ],
              grau5Features: [
                {
                  name: "Dança do Machado Rubro",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere 4 golpes frenéticos contra até 2 inimigos a 1,5 m com Vantagem (cada acerto causa +2d6 Cortante extra)."
                }
              ]
            },
            {
              id: "machadinha_retorno",
              name: "Machadinha do Vento",
              subtitle: "Retorno automático, Estender e arremessos letais",
              extraMasteries: ["Estender"],
              chargeName: "Ventos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Voo Certeiro",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Estender (alcance normal 18 m!). A Machadinha sempre retorna à sua mão ao ser arremessada. Ao acertar, gaste 1 carga para causar +1d8 Cortante extra e ignorar Meia e Três-Quartos de Cobertura."
                }
              ],
              grau3Features: [
                {
                  name: "Ricochete",
                  action: "Passiva",
                  desc:
                    "Ao acertar um arremesso, pode tentar atingir um 2º inimigo a até 3 m (nova rolagem sem mod. no dano, 1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Lâmina do Horizonte",
                  action: "Passiva",
                  desc:
                    "O dano do Voo Certeiro sobe para +2d8 Cortante."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva de Machadinhas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa cópias espirituais em um cone de 12 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano Cortante em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "machadinha_elemental",
              name: "Machadinha da Tundra & Brasa",
              subtitle: "Frio, Fogo ou Elétrico para caçadores do ermo",
              elements: ["Frio", "Fogo", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Runas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Golpe Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Frio, Fogo ou Elétrico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e reduzir a velocidade do alvo em 3 metros até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Fio do Ermo",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6, e você tem Vantagem em TR contra exaustão por frio ou calor."
                }
              ],
              grau4Features: [
                {
                  name: "Corte Elemental",
                  action: "Passiva",
                  desc:
                    "O dano do Golpe Elemental sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade do Ermo",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa a Machadinha em um ponto a até 18 metros onde ela explode em uma esfera de 4,5 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Machadinha (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Machadinha à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Fio Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com a Machadinha ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Machadinha (Lendária)",
          features: [
            {
              name: "Ápice do Batedor (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Machadinha, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. CLAVA GRANDE
       ======================================================================== */
    {
      id: "clava_grande",
      flavor:
        "Tronco pesado esculpido para duas mãos — simples, brutal e feito para arremessar inimigos para longe como bonecos de pano.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Peso Bruto (Incomum)",
          features: [
            {
              name: "Empurrão Pesado",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Empurrar com a Clava Grande mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d10 e o empurrão chega a 4,5 metros."
            },
            {
              name: "Pancada em Estruturas",
              action: "Passiva",
              desc:
                "Seus golpes com a Clava Grande causam o dobro do dano contra portas, móveis e estruturas de madeira mundanas."
            }
          ]
        },
        2: {
          title: "Grau II — Três Forças da Clava Grande (Rara)",
          features: [
            {
              name: "Impacto de Gigante",
              action: "Passiva",
              desc:
                "O peso descomunal da clava transforma cada balanço em um abalo físico. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "clava_g_bruto",
              name: "Clava Quebra-Linhas",
              subtitle: "Derrubar, Trespassar e arremessar inimigos contra paredes",
              extraMasteries: ["Derrubar", "Trespassar"],
              chargeName: "Arremessos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pancada de Aríete",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Trespassar. Ao acertar, gaste 1 carga para causar +1d10 de Concussão extra e empurrar o alvo 4,5 metros (se colidir com parede/obstáculo, +1d8 de Concussão)."
                }
              ],
              grau3Features: [
                {
                  name: "Embale Pesado",
                  action: "Passiva",
                  desc:
                    "Ao ativar Trespassar com a Clava Grande, soma seu modificador de Força completo ao dano do segundo ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Onda de Choque",
                  action: "Passiva",
                  desc:
                    "O dano da Pancada de Aríete sobe para +2d10 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Varredura do Ogro Lendário",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a Clava Grande em uma Emanação de 3 metros. Todos os inimigos fazem TR de Força (CD da Relíquia): em falha, sofrem 9d8 de Concussão, caem Caídos e são arremessados 4,5 metros (metade em sucesso)."
                }
              ]
            },
            {
              id: "clava_g_terra",
              name: "Clava da Rocha Viva",
              subtitle: "Trovejante/Fogo/Frio e abalos sísmicos no chão",
              elements: ["Trovejante", "Fogo", "Frio"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Abalos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Fenda no Solo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Trovejante, Fogo ou Frio (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e criar terreno difícil em 3 metros ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Eco Elemental",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Inimigos empurrados pela Clava sofrem +1d4 adicional do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Ruptura de Pedra",
                  action: "Passiva",
                  desc:
                    "O dano da Fenda no Solo sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Terremoto da Montanha",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você esmaga o chão em uma Emanação de 6 metros. Todos os inimigos fazem TR de Força (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e caindo Caídos (metade em sucesso)."
                }
              ]
            },
            {
              id: "clava_g_dreno",
              name: "Clava do Campeão",
              subtitle: "Drenar, Crítico e golpes de nocaute",
              extraMasteries: ["Drenar", "Crítico"],
              chargeName: "Fôlego",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pancada no Tórax",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Drenar e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d10 de Concussão extra e impedir o alvo de usar Reações até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Força Inabalável",
                  action: "Passiva",
                  desc:
                    "Ao confirmar um crítico, você ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Impacto Esmagador",
                  action: "Passiva",
                  desc:
                    "O dano da Pancada no Tórax sobe para +2d10 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Nocaute Titânico",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma pancada vertical com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 de Concussão e o alvo faz TR de Constituição ou fica Atordoado até o início do seu próximo turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Clava Grande (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Clava Grande às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Peso Imparável",
              action: "Passiva",
              desc:
                "Seus golpes com a Clava Grande ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d12."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Clava Grande (Lendária)",
          features: [
            {
              name: "Ápice do Gigante (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Clava Grande, você empurra o alvo 3 metros gratuitamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. CHICOTE
       ======================================================================== */
    {
      id: "chicote",
      flavor:
        "Tira flexível de couro trançado que estala como um trovão — famosa por desarmar duelistas, puxar inimigos da borda e alcançar o que nenhuma espada alcança.",
      evoAttrs: ["DES", "CAR", "FOR"],
      dcAttrs: ["DES", "CAR", "FOR"],
      graus: {
        1: {
          title: "Grau I — Estalo Certeiro (Incomum)",
          features: [
            {
              name: "Domínio da Corda",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Desarmar com o Chicote mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e você nunca acerta aliados acidentalmente quando a propriedade Flexível redirecionar um erro."
            },
            {
              name: "Laço de Agarrão",
              action: "Passiva",
              desc:
                "A propriedade Puxão permite usar Agarrar em 3 metros de alcance; você pode usar Acrobacia (Destreza) ou Atletismo (Força) nesses agarrões."
            }
          ]
        },
        2: {
          title: "Grau II — Três Estalos do Chicote (Rara)",
          features: [
            {
              name: "Ponta que Estala",
              action: "Passiva",
              desc:
                "O chicote combina alcance, graça e controle implacável. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "chicote_cacador",
              name: "Chicote do Caçador",
              subtitle: "Estender (4,5 m), Derrubar e puxar inimigos para perto",
              extraMasteries: ["Estender", "Derrubar"],
              chargeName: "Laços",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Puxão Brutal",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance de 4,5 metros!) e Derrubar. Ao acertar, gaste 1 carga para causar +1d8 Cortante extra e puxar uma criatura Grande ou menor até 4,5 m em sua direção."
                }
              ],
              grau3Features: [
                {
                  name: "Estalo de Agarrão",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Agarradas ou Caídas, seus ataques com o Chicote causam +1d6 Cortante extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Mestre do Laço",
                  action: "Passiva",
                  desc:
                    "O dano do Puxão Brutal sobe para +2d8 Cortante e o alvo puxado cai Caído se falhar no TR de Força."
                }
              ],
              grau5Features: [
                {
                  name: "Chicote do Titã Domador",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você laça até 3 inimigos em até 4,5 metros. Todos fazem TR de Destreza ou Força (CD da Relíquia): em falha, sofrem 8d8 de dano Cortante, caem Caídos e são puxados para até 1,5 m de você (metade em sucesso)."
                }
              ]
            },
            {
              id: "chicote_trovao",
              name: "Chicote da Tempestade",
              subtitle: "Elétrico/Trovejante/Fogo com estalos explosivos",
              elements: ["Elétrico", "Trovejante", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Estalos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estalo Relâmpago",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico, Trovejante ou Fogo (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e impedir o alvo de usar Reações até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Chicote Energizado",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Se a propriedade Flexível acertar um inimigo, causa +1d6 do seu elemento automaticamente."
                }
              ],
              grau4Features: [
                {
                  name: "Descarga na Ponta",
                  action: "Passiva",
                  desc:
                    "O dano do Estalo Relâmpago sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Raio da Ponta do Chicote",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você estala o Chicote criando uma linha de energia de 18 metros. Todos os inimigos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "chicote_duelo",
              name: "Chicote da Serpente",
              subtitle: "Sangramento, Afligir e desarme acrobático",
              extraMasteries: ["Sangramento", "Afligir"],
              chargeName: "Cortes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Mordida de Couro",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Afligir. Ao acertar, gaste 1 carga para causar +1d8 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Desarme Elegante",
                  action: "Passiva",
                  desc:
                    "Quando desarmar uma criatura usando o Chicote, você pode puxar a arma dela até a sua mão livre (se tiver)."
                }
              ],
              grau4Features: [
                {
                  name: "Estalo Mortal",
                  action: "Passiva",
                  desc:
                    "O dano da Mordida de Couro sobe para +2d8 Cortante."
                }
              ],
              grau5Features: [
                {
                  name: "Fúria da Víbora",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você estala o Chicote 3 vezes contra até 2 alvos a até 4,5 metros com Vantagem (cada acerto causa +2d8 Cortante e aplica Hemorragia se o alvo falhar no TR de Constituição)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Chicote (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Chicote à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Estalo Imparável",
              action: "Passiva",
              desc:
                "Seus golpes com o Chicote ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Chicote Lendário (Lendária)",
          features: [
            {
              name: "Ápice da Corda (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). A propriedade Flexível do Chicote pode disparar até 2 vezes por rodada, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. PESO COM CORRENTE
       ======================================================================== */
    {
      id: "peso_corrente",
      flavor:
        "Dois pesos de ferro unidos por uma longa corrente — uma arma dupla e flexível que transforma impactos giratórios em críticos devastadores.",
      evoAttrs: ["DES", "FOR", "CON"],
      dcAttrs: ["DES", "FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Eixo da Corrente (Incomum)",
          features: [
            {
              name: "Impacto de Forma",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Forma com o Peso com Corrente mesmo sem possuir Maestria em Armas (eleva o dado de dano para 1d12 nos críticos!). Seu dado mínimo de dano sobe para 1d6."
            },
            {
              name: "Controle Flexível",
              action: "Passiva",
              desc:
                "Você nunca acerta aliados acidentalmente quando a propriedade Flexível redirecionar um erro."
            }
          ]
        },
        2: {
          title: "Grau II — Três Giros do Peso com Corrente (Rara)",
          features: [
            {
              name: "Esfera em Órbita",
              action: "Passiva",
              desc:
                "O embalo da corrente transforma cada giro em ameaça constante em 360 graus. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "peso_crítico",
              name: "Orbita do Impacto Crítico",
              subtitle: "Crítico expandido, Forma (1d12) e Derrubar",
              extraMasteries: ["Crítico", "Derrubar"],
              chargeName: "Órbitas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pancada de Pêndulo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Derrubar. Ao acertar, gaste 1 carga para causar +1d10 de Concussão extra e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Inércia Letal",
                  action: "Passiva",
                  desc:
                    "Em acertos críticos com o Peso com Corrente, além do 1d12 da Maestria Forma, você rola +1d12 extra."
                }
              ],
              grau4Features: [
                {
                  name: "Massa Imparável",
                  action: "Passiva",
                  desc:
                    "O dano da Pancada de Pêndulo sobe para +2d10 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Meteoro da Corrente",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma pancada giratória de força absoluta contra uma criatura a até 3 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 de Concussão e o alvo cai Caído."
                }
              ]
            },
            {
              id: "peso_varredura",
              name: "Corrente do Redemoinho",
              subtitle: "Estender (4,5 m), Trespassar e limpeza de área",
              extraMasteries: ["Estender", "Trespassar"],
              chargeName: "Varreduras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arco de Ferro",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance de 4,5 metros!) e Trespassar. Ao acertar, gaste 1 carga para causar +1d8 de Concussão e permitir que Trespassar atinja inimigos a até 3 m do alvo original."
                }
              ],
              grau3Features: [
                {
                  name: "Duplo Impacto",
                  action: "Passiva",
                  desc:
                    "Quando fizer o ataque extra da propriedade Duplo, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Círculo de Aço",
                  action: "Passiva",
                  desc:
                    "O dano do Arco de Ferro sobe para +2d8 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Vórtice das Correntes",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a corrente em uma Emanação de 4,5 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de Concussão e sendo empurrados 3 metros em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "peso_elemental",
              name: "Corrente do Meteoro Elemental",
              subtitle: "Fogo, Trovejante ou Frio em órbitas explosivas",
              elements: ["Fogo", "Trovejante", "Frio"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Impactos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Esfera Incandescente",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Frio (+1d4 desse dano). Ao acertar, gaste 1 carga para detonar uma onda de 1,5 m ao redor do alvo causando +2d6 desse elemento."
                }
              ],
              grau3Features: [
                {
                  name: "Rastro de Energia",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que a propriedade Flexível acertar um inimigo, causa +1d6 extra do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Choque Orbital",
                  action: "Passiva",
                  desc:
                    "O dano da Esfera Incandescente sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Cometa da Corrente",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa o peso em arco de 4,5 metros ao seu redor. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Peso com Corrente (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Peso com Corrente às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Corrente Inquebrável",
              action: "Passiva",
              desc:
                "Seus golpes com o Peso com Corrente ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Peso com Corrente (Lendária)",
          features: [
            {
              name: "Ápice do Pêndulo (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). A propriedade Flexível pode disparar até 2 vezes por rodada, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. KUSARIGAMA
       ======================================================================== */
    {
      id: "kusarigama",
      flavor:
        "Foice curva ligada a um peso de ferro por uma longa corrente — uma das armas mais técnicas já criadas, unindo desarme, puxão, quebra-guarda e alcance letal.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Foice e Peso (Incomum)",
          features: [
            {
              name: "Mestre da Corrente",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Desarmar com a Kusarigama mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e você nunca acerta aliados acidentalmente com a propriedade Flexível."
            },
            {
              name: "Duplo Estilo",
              action: "Passiva",
              desc:
                "Em cada ataque você pode alternar livremente entre a foice (Cortante) e o peso (Concussão). Ao usar Quebra-Guarda, ainda causa dano igual ao seu modificador de atributo."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes da Kusarigama (Rara)",
          features: [
            {
              name: "Harmonia Letal",
              action: "Passiva",
              desc:
                "A corrente aprisiona e puxa; a foice encerra o combate. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "kusa_shinobi",
              name: "Kusarigama do Shinobi",
              subtitle: "Estender (4,5 m), Aparar e puxar alvos para a foice",
              extraMasteries: ["Estender", "Aparar"],
              chargeName: "Laços",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Puxar para o Corte",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance de 4,5 metros!) e Aparar. Ao acertar, gaste 1 carga para causar +1d8 de dano extra e puxar uma criatura Grande ou menor até 4,5 m em sua direção."
                }
              ],
              grau3Features: [
                {
                  name: "Combo Foice-Peso",
                  action: "Passiva",
                  desc:
                    "Quando você alternar entre Cortante e Concussão em dois ataques no mesmo turno, o segundo golpe causa +1d6 de dano extra."
                }
              ],
              grau4Features: [
                {
                  name: "Trava da Corrente",
                  action: "Passiva",
                  desc:
                    "O dano de Puxar para o Corte sobe para +2d8. Ao desarmar com sucesso usando a Kusarigama, pode puxar a arma inimiga até sua mão livre."
                }
              ],
              grau5Features: [
                {
                  name: "Dança do Ceifador Shinobi",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a corrente atingindo até 3 inimigos em até 4,5 metros. Todos fazem TR de Destreza (CD da Relíquia): em falha, sofrem 9d8 de dano Cortante/Concussão, caem Caídos e são puxados para até 1,5 m de você (metade em sucesso)."
                }
              ]
            },
            {
              id: "kusa_ceifador",
              name: "Kusarigama da Hemorragia",
              subtitle: "Sangramento, Crítico e execuções rápidas",
              extraMasteries: ["Sangramento", "Crítico"],
              chargeName: "Ceifas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Corte de Foice",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d8 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Presa Sangrenta",
                  action: "Passiva",
                  desc:
                    "Contra criaturas sob Hemorragia ou Ensanguentadas, seus ataques com a Kusarigama causam +1d6 extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Foice Implacável",
                  action: "Passiva",
                  desc:
                    "O dano do Corte de Foice sobe para +2d8 Cortante."
                }
              ],
              grau5Features: [
                {
                  name: "Guilhotina da Corrente",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você laça uma criatura a até 3 metros e puxa a foice com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 Cortante e aplica Hemorragia severa (3d6/turno)."
                }
              ]
            },
            {
              id: "kusa_sombra",
              name: "Kusarigama das Sombras",
              subtitle: "Necrótico/Psíquico/Veneno e ataques em penumbra",
              elements: ["Necrótico", "Psíquico", "Veneno"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Véus",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Corrente Sombria",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Necrótico, Psíquico ou Veneno (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e impor Desvantagem no próximo ataque do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Corte Oculto",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Em penumbra ou escuridão, seu primeiro ataque no turno tem Vantagem."
                }
              ],
              grau4Features: [
                {
                  name: "Veneno / Sombra Suprema",
                  action: "Passiva",
                  desc:
                    "O dano da Corrente Sombria sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Eclipse da Corrente",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a corrente sombria em uma Emanação de 4,5 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e ficando Cegos até o início do seu próximo turno (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Kusarigama (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Kusarigama às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Elo Lendário",
              action: "Passiva",
              desc:
                "Seus golpes com a Kusarigama ignoram resistência a dano Cortante, de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Kusarigama (Lendária)",
          features: [
            {
              name: "Ápice da Técnica Shinobi (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Kusarigama, você pode aplicar Quebra-Guarda gratuitamente sem abdicar do dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       6. MANGUAL
       ======================================================================== */
    {
      id: "mangual",
      flavor:
        "Cabeça espinhosa ligada a um cabo por corrente curta — contorna escudos, esmaga defesas e mina a força de qualquer oponente.",
      evoAttrs: ["FOR", "CON", "DES"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Contorna-Escudos (Incomum)",
          features: [
            {
              name: "Impacto Curvo",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com o Mangual mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d10 em alvos usando escudo, e você nunca acerta aliados acidentalmente com a propriedade Flexível."
            },
            {
              name: "Ignorar Escudo",
              action: "Passiva",
              desc:
                "A corrente contorna guardas frontais: você recebe +1 na jogada de ataque contra criaturas usando escudo."
            }
          ]
        },
        2: {
          title: "Grau II — Três Giros do Mangual (Rara)",
          features: [
            {
              name: "Esfera de Ferro",
              action: "Passiva",
              desc:
                "A bola espinhosa desce em ângulos impossíveis de bloquear. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "mangual_esmagador",
              name: "Mangual Esmagador",
              subtitle: "Derrubar, Empurrar e punição brutal em blindados",
              extraMasteries: ["Derrubar", "Empurrar"],
              chargeName: "Pancadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Impacto de Corrente",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Empurrar com o Mangual. Ao acertar, gaste 1 carga para causar +1d10 de Concussão extra e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Quebra-Escudo",
                  action: "Passiva",
                  desc:
                    "Contra criaturas usando escudo ou armadura pesada, seus ataques causam +1d4 de Concussão extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Bola Demolidora",
                  action: "Passiva",
                  desc:
                    "O dano do Impacto de Corrente sobe para +2d10 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença do Mangual",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma pancada vertical devastadora em uma criatura a 1,5 m com Vantagem. Em acerto, causa o dano da arma + 8d10 de Concussão e o alvo cai Caído e fica Atordoado até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "mangual_chama",
              name: "Mangual do Incenso Ardente",
              subtitle: "Fogo, Radiante ou Necrótico em ondas de choque",
              elements: ["Fogo", "Radiante", "Necrótico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Brasas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Chama do Mangual",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Radiante ou Necrótico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em uma explosão de 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Rastro Sagrado / Profano",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que a propriedade Flexível acertar um inimigo, causa +1d6 do seu elemento automaticamente."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria do Incensário",
                  action: "Passiva",
                  desc:
                    "O dano da Chama do Mangual sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Explosão do Incensário",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira o Mangual criando uma Emanação de 4,5 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "mangual_crítico",
              name: "Mangual do Carniceiro",
              subtitle: "Crítico, Sangramento e terror em linha de frente",
              extraMasteries: ["Crítico", "Sangramento"],
              chargeName: "Espinhos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Espinhos Giratórios",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Sangramento. Ao acertar, gaste 1 carga para causar +1d8 de Concussão extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Golpe Cruel",
                  action: "Passiva",
                  desc:
                    "Contra criaturas sob Hemorragia ou Drenar, seus ataques com o Mangual causam +1d6 extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Esfera Sangrenta",
                  action: "Passiva",
                  desc:
                    "O dano de Espinhos Giratórios sobe para +2d8 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Frenesi do Mangual",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma pancada giratória em uma criatura a 1,5 m com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 de Concussão e aplica Hemorragia severa (3d6/turno)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Mangual (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Mangual à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Esfera Indestrutível",
              action: "Passiva",
              desc:
                "Seus golpes com o Mangual ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Mangual Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Contorna-Escudos (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Mangual, você aplica Drenar automaticamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);