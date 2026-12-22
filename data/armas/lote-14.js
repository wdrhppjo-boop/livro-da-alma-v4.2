/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 14: DISTÂNCIA I (SIMPLES & ARREMESSO)
   Arquivo: data/armas/lote-14.js
   Armas incluídas (6):
     1. Estilingue (Simples • Concussão  • Munição 9/36: Bala, Leve, Tensão, Duas Mãos • Maestria: Afligir)
     2. Dardo      (Simples • Perfurante • Acuidade, Arremesso 6/18 • Maestria: Afligir)
     3. Funda      (Simples • Concussão  • Munição 9/36: Bala • Maestria: Lentidão)
     4. Arpão      (Simples • Perfurante • Puxão, Arremesso 6/18 • Maestria: Drenar)
     5. Bumerangue (Simples • Concussão  • Acuidade, Arremesso 9/36, Retorno • Maestria: Afligir)
     6. Arco Curto (Simples • Perfurante • Munição 24/96: Flecha, Duas Mãos • Maestria: Afligir)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-14.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 14 — Distância I", [
    /* ========================================================================
       1. ESTILINGUE
       ======================================================================== */
    {
      id: "estilingue",
      flavor:
        "Forquilha tensa de madeira elástica e couro — discreta como um brinquedo, mas capaz de disparar projéteis com precisão cirúrgica contra pontos vitais e distrair qualquer guarda.",
      evoAttrs: ["DES", "FOR", "INT"],
      dcAttrs: ["DES", "FOR", "INT"],
      graus: {
        1: {
          title: "Grau I — Elástico Tenso (Incomum)",
          features: [
            {
              name: "Tiro de Traquinagem",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com o Estilingue mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e você pode usar Força ou Destreza no ataque e dano (propriedade Tensão)."
            },
            {
              name: "Munição Improvisada",
              action: "Passiva",
              desc:
                "Você nunca fica sem munição comum em ambientes naturais (pode usar pedrinhas ou nozes sem penalidade) e recebe +1 em testes de Furtividade para esconder o Estilingue."
            }
          ]
        },
        2: {
          title: "Grau II — Três Truques do Estilingue (Rara)",
          features: [
            {
              name: "Tensão de Precisão",
              action: "Passiva",
              desc:
                "Pequeno, silencioso e terrivelmente irritante para qualquer inimigo. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "estilingue_sniper",
              name: "Estilingue de Precisão",
              subtitle: "Estender, Crítico e tiros que cegam e desorientam",
              extraMasteries: ["Estender", "Crítico"],
              chargeName: "Pedras Certeiras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro no Olho",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal vira 36 m!) e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d8 de Concussão extra e forçar TR de Constituição (CD da Relíquia) ou o alvo fica Cego até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Disparo Furtivo",
                  action: "Passiva",
                  desc:
                    "Atacar com o Estilingue enquanto estiver escondido não revela sua posição se você obtiver sucesso em um teste de Furtividade contra a Percepção Passiva do alvo."
                }
              ],
              grau4Features: [
                {
                  name: "Ricochete Perfeito",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro no Olho sobe para +2d8 de Concussão e seus disparos ignoram Meia Cobertura."
                }
              ],
              grau5Features: [
                {
                  name: "A Pedra de Davi",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você puxa o elástico ao limite contra uma criatura a até 36 metros. Faça um ataque com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 8d10 de Concussão (ou +10d10 se o alvo for Grande ou maior) e derruba o alvo Caído."
                }
              ]
            },
            {
              id: "estilingue_alquimico",
              name: "Estilingue Alquímico",
              subtitle: "Dispara cápsulas de Fogo, Ácido ou Trovejante em área",
              elements: ["Fogo", "Ácido", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Cápsulas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bola Detonadora",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Ácido ou Trovejante (+1d4 desse dano). Ao acertar, gaste 1 carga para explodir uma cápsula em 3 metros ao redor do alvo: +2d6 desse elemento no alvo e TR de Destreza (CD da Relíquia) para metade nos adjacentes."
                }
              ],
              grau3Features: [
                {
                  name: "Estalo Ácido / Ígneo",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que acertar um alvo com Vantagem, a cápsula causa +1d4 extra do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Mistura Concentrada",
                  action: "Passiva",
                  desc:
                    "O dano da Bola Detonadora sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva de Frascos",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma cápsula mestra em um ponto a até 36 metros que explode em uma esfera de 4,5 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "estilingue_travesso",
              name: "Estilingue do Trapaceiro",
              subtitle: "Ágil, Desarmar e disparos duplos irritantes",
              extraMasteries: ["Ágil", "Desarmar"],
              chargeName: "Travessuras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro na Mão",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Desarmar. Ao acertar, gaste 1 carga para causar +1d8 de Concussão e forçar TR de Destreza (CD da Relíquia + 3 pela Maestria Desarmar) ou o alvo larga o item que está segurando."
                }
              ],
              grau3Features: [
                {
                  name: "Segundo Disparo",
                  action: "Passiva",
                  desc:
                    "Quando você fizer o ataque extra da propriedade Leve / Maestria Ágil com o Estilingue, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Distração Perfeita",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro na Mão sobe para +2d8. Alvos atingidos pelo Estilingue sofrem Desvantagem no próximo teste de Concentração."
                }
              ],
              grau5Features: [
                {
                  name: "Rajada do Trapaceiro",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara 4 projéteis velozes com Vantagem contra até 3 inimigos a até 36 metros. Cada acerto causa +2d6 de Concussão extra e aplica Afligir."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Estilingue (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Estilingue à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Elástico Implacável",
              action: "Passiva",
              desc:
                "Seus tiros com o Estilingue ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Estilingue Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Atirador Ágil (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Estilingue com Vantagem, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. DARDO
       ======================================================================== */
    {
      id: "dardo",
      flavor:
        "Ponta de aço equilibrada com aletas — rápido para sacar, letal em arremessos contínuos e mortal quando carregado de veneno ou energia arcana.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Voo Fino (Incomum)",
          features: [
            {
              name: "Aleta Certeira",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com o Dardo mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e sacar dardos faz parte livre de qualquer ataque."
            },
            {
              name: "Arremesso em Sequência",
              action: "Passiva",
              desc:
                "Ao acertar uma criatura que já esteja sob efeito de Afligir, seu próximo dardo contra ela no mesmo turno causa +2 de dano Perfurante (1x por turno)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Pontas do Dardo (Rara)",
          features: [
            {
              name: "Agulha Voadora",
              action: "Passiva",
              desc:
                "Leve o bastante para desaparecer na palma da mão e rápido o suficiente para perfurar antes da reação inimiga. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "dardo_peconha",
              name: "Dardo da Víbora",
              subtitle: "Veneno, Ácido e Sangramento contínuo",
              extraMasteries: ["Sangramento"],
              elements: ["Veneno", "Ácido"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Toxinas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Ponta Peçonhenta",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Sangramento e escolhe Veneno ou Ácido (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e forçar TR de Constituição (CD da Relíquia) ou o alvo fica Envenenado até o fim do próximo turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Ferida Corrosiva",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra alvos Envenenados ou sob Hemorragia, seus dardos causam +1d4 extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Veneno Puro",
                  action: "Passiva",
                  desc:
                    "O dano da Ponta Peçonhenta sobe para +3d6 e ignora resistências a Veneno/Ácido."
                }
              ],
              grau5Features: [
                {
                  name: "Leque de Víboras",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança uma saraivada de dardos envenenados em um cone de 9 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e ficando Envenenados por 1 minuto em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "dardo_retorno",
              name: "Dardo do Vento",
              subtitle: "Estender, Ágil e retorno automático à mão",
              extraMasteries: ["Estender", "Ágil"],
              chargeName: "Ventos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Voo Corta-Vento",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 18 m!) e Ágil. O Dardo sempre retorna à sua mão no fim do ataque. Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra."
                }
              ],
              grau3Features: [
                {
                  name: "Chuva Rápida",
                  action: "Passiva",
                  desc:
                    "Os dardos arremessados ignoram Meia Cobertura e você recebe +1 na Iniciativa."
                }
              ],
              grau4Features: [
                {
                  name: "Precisão de Falcão",
                  action: "Passiva",
                  desc:
                    "O dano do Voo Corta-Vento sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade de Dardos",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara 4 dardos de vento com Vantagem contra até 4 alvos em até 18 metros. Cada acerto causa o dano da arma + 2d8 Perfurante extra."
                }
              ]
            },
            {
              id: "dardo_sombra",
              name: "Dardo das Sombras",
              subtitle: "Crítico expandido, dano Psíquico/Necrótico e emboscadas",
              extraMasteries: ["Crítico"],
              elements: ["Psíquico", "Necrótico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Ecos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Dardo Silencioso",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Crítico (19–20, cumulativa) e escolhe Psíquico ou Necrótico (+1d4 desse dano). Ao acertar com Vantagem, gaste 1 carga para causar +2d6 desse elemento."
                }
              ],
              grau3Features: [
                {
                  name: "Penumbra Letal",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Em penumbra ou escuridão, o primeiro dardo do turno não revela sua posição."
                }
              ],
              grau4Features: [
                {
                  name: "Corte Mental",
                  action: "Passiva",
                  desc:
                    "O dano do Dardo Silencioso sobe para +3d6 e ignora resistências a Psíquico/Necrótico."
                }
              ],
              grau5Features: [
                {
                  name: "Execução Invisível",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um dardo sombrio em uma criatura a até 18 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 do seu elemento."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Dardo (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Dardo à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Ponta sem Limites",
              action: "Passiva",
              desc:
                "Seus ataques com o Dardo ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Dardo Lendário (Lendária)",
          features: [
            {
              name: "Ápice da Precisão (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Dardo com Vantagem, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. FUNDA
       ======================================================================== */
    {
      id: "funda",
      flavor:
        "Simples tira de couro que converte força centrífuga em velocidade brutal — capaz de abater monstros gigantes com uma pedra bem lançada.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "SAB", "FOR"],
      graus: {
        1: {
          title: "Grau I — Giro Centrífugo (Incomum)",
          features: [
            {
              name: "Pedra que Atrasa",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Lentidão com a Funda mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e você pode usar pedras comuns sem penalidade."
            },
            {
              name: "Giro Oculto",
              action: "Passiva",
              desc:
                "A Funda ocupa quase nenhum espaço e concede +2 em testes de Furtividade para ocultá-la. Contra criaturas sob Lentidão, causa +2 de dano (1x/turno)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Giros da Funda (Rara)",
          features: [
            {
              name: "Bala de Guerra",
              action: "Passiva",
              desc:
                "A rotação do couro transforma projéteis simples em verdadeiros tiros de artilharia pessoal. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "funda_davi",
              name: "Funda do Matador de Gigantes",
              subtitle: "Derrubar, Empurrar e dano bônus contra Grandes/Enormes+",
              extraMasteries: ["Derrubar", "Empurrar"],
              chargeName: "Pedras Pesadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Impacto de Gigante",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Empurrar. Ao acertar, gaste 1 carga para causar +1d8 de Concussão extra (+2d8 se o alvo for Grande ou maior) e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Mirar na Testa",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Grandes ou maiores, seus ataques com a Funda recebem +1 na jogada de ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Pedrada Sísmica",
                  action: "Passiva",
                  desc:
                    "O dano de Impacto de Gigante sobe para +2d8 (+3d8 contra Grandes+)."
                }
              ],
              grau5Features: [
                {
                  name: "O Golpe de Davi",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a Funda ao limite e dispara contra uma criatura a até 36 metros com Vantagem. Em acerto, causa o dano da arma + 8d10 de Concussão (ou +10d10 contra Grandes+) e o alvo fica Atordoado até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "funda_trovao",
              name: "Funda da Tempestade",
              subtitle: "Trovejante, Elétrico ou Fogo em disparos sônicos",
              elements: ["Trovejante", "Elétrico", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Estalos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bala Sônica",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Trovejante, Elétrico ou Fogo (+1d4 desse dano). Ao acertar, gaste 1 carga para detonar uma onda de 3 metros ao redor do alvo causando +2d6 desse elemento."
                }
              ],
              grau3Features: [
                {
                  name: "Assobio Trovejante",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Inimigos atingidos perdem a Reação até o início do seu próximo turno."
                }
              ],
              grau4Features: [
                {
                  name: "Meteoro de Bolso",
                  action: "Passiva",
                  desc:
                    "O dano da Bala Sônica sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva de Meteoros",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma bala rúnica em um ponto a até 36 metros explodindo em uma esfera de 4,5 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "funda_alcance",
              name: "Funda do Horizonte",
              subtitle: "Estender, Crítico e tiros de precisão extrema",
              extraMasteries: ["Estender", "Crítico"],
              chargeName: "Miras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro Curvo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal vira 36 m!) e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d8 de Concussão extra e ignorar Meia e Três-Quartos de Cobertura."
                }
              ],
              grau3Features: [
                {
                  name: "Olho Clínico",
                  action: "Passiva",
                  desc:
                    "Ao atacar um inimigo a mais de 18 metros, soma +2 no dano (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Giro Perfeito",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro Curvo sobe para +2d8 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Bala do Horizonte",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma bala cirúrgica a até 36 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 de Concussão e reduz o deslocamento do alvo a 0 por 1 turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Funda (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Funda à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Couro Inquebrável",
              action: "Passiva",
              desc:
                "Seus ataques com a Funda ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Funda Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Rotação (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Funda, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. ARPÃO
       ======================================================================== */
    {
      id: "arpao",
      flavor:
        "Haste pesada com ponta farpada presa a uma corda ou corrente — forjada para caçar monstros marinhos, arrastar inimigos para perto e impedir qualquer fuga.",
      evoAttrs: ["FOR", "DES", "CON"],
      dcAttrs: ["FOR", "DES", "CON"],
      graus: {
        1: {
          title: "Grau I — Ponta Farpada (Incomum)",
          features: [
            {
              name: "Fisgada Firme",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com o Arpão mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e você nunca sofre Desvantagem para atacar debaixo d'água."
            },
            {
              name: "Cabo de Puxão",
              action: "Passiva",
              desc:
                "Sempre que acertar um arremesso com o Arpão, pode usar a propriedade Puxão para tentar puxar uma criatura Grande ou menor até 3 metros na sua direção."
            }
          ]
        },
        2: {
          title: "Grau II — Três Caçadas do Arpão (Rara)",
          features: [
            {
              name: "Lança dos Mares",
              action: "Passiva",
              desc:
                "Uma vez fisgado, nada escapa da corda do Arpão. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "arpao_baleeiro",
              name: "Arpão do Baleeiro",
              subtitle: "Puxão brutal, Sangramento e caça a feras Grandes/Enormes",
              extraMasteries: ["Sangramento", "Derrubar"],
              chargeName: "Farpas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arrastar a Presa",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Derrubar. Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra, aplicar Hemorragia (TR de Constituição CD da Relíquia) e puxar o alvo até 4,5 m em sua direção."
                }
              ],
              grau3Features: [
                {
                  name: "Caçador de Leviatãs",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Grandes ou maiores, seus ataques com o Arpão causam +1d6 Perfurante extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Ancorar",
                  action: "Passiva",
                  desc:
                    "O dano de Arrastar a Presa sobe para +2d8 Perfurante. O alvo fisgado tem a velocidade reduzida a 0 até gastar uma Ação para arrancar a farpa."
                }
              ],
              grau5Features: [
                {
                  name: "O Grande Arpão",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa o Arpão com força titânica em uma criatura a até 18 metros. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d10 Perfurante, puxa o alvo até 9 metros e aplica Hemorragia severa (3d6/turno)."
                }
              ]
            },
            {
              id: "arpao_mar",
              name: "Arpão do Abismo",
              subtitle: "Frio/Elétrico/Trovejante e natação natural",
              elements: ["Frio", "Elétrico", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Ondas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Maré Elétrica / Gélida",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Frio, Elétrico ou Trovejante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e reduzir a velocidade do alvo em 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Corpo Anfíbio",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Você ganha deslocamento de natação igual ao de caminhada."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria do Abismo",
                  action: "Passiva",
                  desc:
                    "O dano da Maré sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Vórtice das Profundezas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você finca o Arpão no solo ou água liberando uma Emanação de 6 metros. Todos os inimigos fazem TR de Força (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e sendo puxados 4,5 metros em direção a você (metade em sucesso)."
                }
              ]
            },
            {
              id: "arpao_retorno",
              name: "Arpão da Corrente Viva",
              subtitle: "Estender (18 m), Retorno automático e Desarmar",
              extraMasteries: ["Estender", "Desarmar"],
              chargeName: "Correntes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Puxar pela Corrente",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 18 m!) e Desarmar. O Arpão sempre retorna à sua mão. Ao acertar, gaste 1 carga para causar +1d8 Perfurante e forçar TR de Força (CD da Relíquia + 3) ou o alvo é desarmado."
                }
              ],
              grau3Features: [
                {
                  name: "Corda Eterna",
                  action: "Passiva",
                  desc:
                    "Você pode puxar a si mesmo em direção a um objeto fixo ou criatura Enorme+ usando uma Ação Bônus após acertar o Arpão."
                }
              ],
              grau4Features: [
                {
                  name: "Gancho Mortal",
                  action: "Passiva",
                  desc:
                    "O dano de Puxar pela Corrente sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Caçada das Correntes",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara o Arpão encadeando até 3 alvos a até 18 metros. Todos fazem TR de Destreza (CD da Relíquia), sofrendo 8d8 de dano Perfurante e sendo puxados 4,5 m em sua direção."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Arpão (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Arpão à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Farpa Inquebrável",
              action: "Passiva",
              desc:
                "Seus ataques com o Arpão ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Arpão Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Caçador (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Arpão, você aplica Drenar automaticamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. BUMERANGUE
       ======================================================================== */
    {
      id: "bumerangue",
      flavor:
        "Lâmina curva esculpida para planar pelos ares — contorna muros e escudos com facilidade, retorna à mão em um arco gracioso e acerta de onde o inimigo menos espera.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "SAB", "CAR"],
      graus: {
        1: {
          title: "Grau I — Asa Curva (Incomum)",
          features: [
            {
              name: "Voo Certeiro",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com o Bumerangue mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e ele sempre retorna à sua mão no fim do ataque (acertando ou errando)."
            },
            {
              name: "Curva Inesperada",
              action: "Passiva",
              desc:
                "O Bumerangue ignora Meia e Três-Quartos de Cobertura (pela propriedade Retorno) e concede +1 nas jogadas de dano contra alvos atrás de obstáculos."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ventos do Bumerangue (Rara)",
          features: [
            {
              name: "Arco Perfeito",
              action: "Passiva",
              desc:
                "O Bumerangue dança no ar obedecendo apenas à sua vontade. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "bume_ricochete",
              name: "Bumerangue do Ricochete",
              subtitle: "Trespassar à distância, Estender e múltiplos alvos",
              extraMasteries: ["Trespassar", "Estender"],
              chargeName: "Curvas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Salto em Cadeia",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Estender (alcance normal 36 m!). Ao acertar um arremesso, gaste 1 carga para causar +1d8 de Concussão extra e ricochetear em outro inimigo a até 4,5 m (nova rolagem de ataque)."
                }
              ],
              grau3Features: [
                {
                  name: "Golpe de Volta",
                  action: "Passiva",
                  desc:
                    "Ao ativar Trespassar com o Bumerangue, soma seu modificador de atributo completo ao dano do segundo alvo."
                }
              ],
              grau4Features: [
                {
                  name: "Órbita Implacável",
                  action: "Passiva",
                  desc:
                    "O dano do Salto em Cadeia sobe para +2d8 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Voo dos Cem Ventos",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança o Bumerangue em ricochete atingindo até 5 inimigos a até 36 metros. Todos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano de Concussão em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "bume_elemental",
              name: "Bumerangue da Aurora",
              subtitle: "Fogo, Elétrico ou Trovejante em rastros luminosos",
              elements: ["Fogo", "Elétrico", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Rastros",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arco Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Elétrico ou Trovejante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e dissipar invisibilidade do alvo até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Vento Ardente",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que o Bumerangue errar e retornar, causa dano igual ao seu BP do elemento escolhido ao próximo ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Cometa Curvo",
                  action: "Passiva",
                  desc:
                    "O dano do Arco Elemental sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Supernova em Arco",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança o Bumerangue em uma linha curva de 24 metros que explode em 4,5 metros no ponto final. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "bume_atordoar",
              name: "Bumerangue de Guerra",
              subtitle: "Derrubar, Desarmar e pancadas de nocaute",
              extraMasteries: ["Derrubar", "Desarmar"],
              chargeName: "Pancadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pancada na Nuca",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Desarmar. Ao acertar, gaste 1 carga para causar +1d8 de Concussão e forçar TR de Constituição (CD da Relíquia) ou o alvo cai Caído e perde a Reação."
                }
              ],
              grau3Features: [
                {
                  name: "Mestre do Retorno",
                  action: "Passiva",
                  desc:
                    "Você pode usar a Maestria Desarmar à distância (até 18 m) com o Bumerangue."
                }
              ],
              grau4Features: [
                {
                  name: "Impacto Duplo",
                  action: "Passiva",
                  desc:
                    "O dano da Pancada na Nuca sobe para +2d8 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Nocaute Aéreo",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança o Bumerangue em uma criatura a até 36 metros com Vantagem. Em acerto, causa o dano da arma + 8d10 de Concussão e o alvo fica Atordoado até o início do seu próximo turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Bumerangue (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Bumerangue à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Asa Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com o Bumerangue ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Bumerangue Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Voo (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um arremesso com o Bumerangue, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       6. ARCO CURTO
       ======================================================================== */
    {
      id: "arco_curto",
      flavor:
        "Arco leve e ágil, perfeito para atiradores em movimento, cavaleiros das estepes e batedores que nunca param em um só lugar.",
      evoAttrs: ["DES", "SAB", "CAR"],
      dcAttrs: ["DES", "SAB"],
      graus: {
        1: {
          title: "Grau I — Corda Rápida (Incomum)",
          features: [
            {
              name: "Tiro de Caçador",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com o Arco Curto mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8."
            },
            {
              name: "Passo Ligeiro",
              action: "Passiva",
              desc:
                "Você pode usar o Arco Curto enquanto estiver montado ou se movendo sem penalidade, e recebe +1 em testes de Iniciativa."
            }
          ]
        },
        2: {
          title: "Grau II — Três Trilhas do Arco Curto (Rara)",
          features: [
            {
              name: "Flecha Veloz",
              action: "Passiva",
              desc:
                "O Arco Curto brilha nas mãos de quem transforma velocidade em precisão mortal. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "arco_c_rajada",
              name: "Arco do Batedor Veloz",
              subtitle: "Ágil, mobilidade extrema e saraivadas de flechas",
              extraMasteries: ["Ágil", "Lentidão"],
              chargeName: "Flechas Rápidas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro e Passo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Lentidão. Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra e mover-se até 4,5 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Disparo em Corrida",
                  action: "Passiva",
                  desc:
                    "Quando você se mover pelo menos 3 metros antes de disparar, recebe +1d4 no primeiro acerto do turno."
                }
              ],
              grau4Features: [
                {
                  name: "Corda Elástica",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro e Passo sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Saraivada do Batedor",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara 4 flechas velozes com Vantagem contra até 3 inimigos a até 24 metros. Cada acerto causa +2d6 Perfurante extra."
                }
              ]
            },
            {
              id: "arco_c_elemental",
              name: "Arco da Floresta Elemental",
              subtitle: "Fogo, Frio ou Elétrico canalizados nas flechas",
              elements: ["Fogo", "Frio", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Flechas Arcanas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Flecha Encantada",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Frio ou Elétrico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Corda Elemental",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que acertar com Vantagem, causa +1d4 extra do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Rajada Arcana",
                  action: "Passiva",
                  desc:
                    "O dano da Flecha Encantada sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva Elemental",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma flecha para o alto que chove em uma área de 6 metros de raio a até 24 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "arco_c_sniper",
              name: "Arco da Emboscada",
              subtitle: "Crítico expandido, Estender e ataques furtivos",
              extraMasteries: ["Crítico", "Estender"],
              chargeName: "Miras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Flecha Furtiva",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Estender (alcance normal 96 m!). Ao acertar com Vantagem, gaste 1 carga para causar +2d6 Perfurante extra."
                }
              ],
              grau3Features: [
                {
                  name: "Olho da Águia",
                  action: "Passiva",
                  desc:
                    "Seus disparos com o Arco Curto ignoram Meia Cobertura."
                }
              ],
              grau4Features: [
                {
                  name: "Perfurar a Guarda",
                  action: "Passiva",
                  desc:
                    "O dano da Flecha Furtiva sobe para +3d6 Perfurante. Ao confirmar um crítico, você recupera 1 carga."
                }
              ],
              grau5Features: [
                {
                  name: "Flecha Mortal",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você mira o ponto mais fraco de um inimigo a até 96 metros. Faça um ataque com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 8d10 Perfurante."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Arco Curto (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Arco Curto às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Corda Lendária",
              action: "Passiva",
              desc:
                "Seus disparos com o Arco Curto ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Arco Curto Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Arqueiro (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Arco Curto com Vantagem, você soma seu modificador de Destreza completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);