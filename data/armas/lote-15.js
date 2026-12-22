/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 15: DISTÂNCIA II (ESPECIAIS & LÂMINAS)
   Arquivo: data/armas/lote-15.js
   Armas incluídas (6):
     1. Besta Leve      (Simples • Perfurante • Munição 24/96: Virote, Recarga, Duas Mãos • Maestria: Lentidão)
     2. Boleadeira      (Marcial • Concussão  • Especial, Arremesso 9/18 • Sem Maestria base)
     3. Rede            (Marcial • Concussão  • Especial, Arremesso 1.5/4.5 • Sem Maestria base)
     4. Zarabatana      (Marcial • Perfurante • Munição 7.5/30: Agulha, Recarga • Maestria: Afligir)
     5. Shuriken        (Marcial • Perfurante • Acuidade, Arremesso 6/18 • Maestria: Drenar)
     6. Cartão de Metal (Marcial • Cortante   • Acuidade, Arremesso 6/18 • Maestria: Sangramento)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-15.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 15 — Distância II", [
    /* ========================================================================
       1. BESTA LEVE
       ======================================================================== */
    {
      id: "besta_leve",
      flavor:
        "Besta prática e precisa de fácil manejo — a favorita de sentinelas, batedores e arcanistas que querem manter o inimigo lento e à distância.",
      evoAttrs: ["DES", "INT", "SAB"],
      dcAttrs: ["DES", "INT", "SAB"],
      graus: {
        1: {
          title: "Grau I — Gatilho Rápido (Incomum)",
          features: [
            {
              name: "Virote Debilitante",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Lentidão com a Besta Leve mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d10 em alvos que já estejam sob efeito de Lentidão."
            },
            {
              name: "Recarga Fluida",
              action: "Passiva",
              desc:
                "Recarregar a Besta Leve faz parte livre do ataque para o seu primeiro disparo adicional por turno (se você possuir Ataque Extra)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Mecanismos da Besta Leve (Rara)",
          features: [
            {
              name: "Corda Tensa",
              action: "Passiva",
              desc:
                "Uma besta leve bem calibrada é silenciosa, letal e implacável. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "besta_l_sniper",
              name: "Besta do Sentinela",
              subtitle: "Estender (96 m), Crítico e tiros que ignoram cobertura",
              extraMasteries: ["Estender", "Crítico"],
              chargeName: "Miras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virote Certeiro",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 96 m!) e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra e ignorar Meia Cobertura."
                }
              ],
              grau3Features: [
                {
                  name: "Mira Firme",
                  action: "Passiva",
                  desc:
                    "Se você não se mover antes de atirar no turno, recebe +1 na jogada de ataque com a Besta Leve."
                }
              ],
              grau4Features: [
                {
                  name: "Furar Escudos",
                  action: "Passiva",
                  desc:
                    "O dano do Virote Certeiro sobe para +2d10 Perfurante e seus disparos ignoram Meia e Três-Quartos de Cobertura."
                }
              ],
              grau5Features: [
                {
                  name: "O Virote Perfeito",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você mira com calma absoluta e dispara um virote letal a até 96 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 Perfurante e reduz o deslocamento do alvo a 0 por 1 turno."
                }
              ]
            },
            {
              id: "besta_l_elemental",
              name: "Besta Rúnica",
              subtitle: "Fogo, Frio ou Elétrico gravados no trilho da besta",
              elements: ["Fogo", "Frio", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Runas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virote Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Frio ou Elétrico (+1d4 desse dano). Ao acertar, gaste 1 carga para detonar +2d6 desse elemento em 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Trilho Carregado",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que acertar um alvo sob Lentidão, causa +1d4 extra do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Descarga Rúnica",
                  action: "Passiva",
                  desc:
                    "O dano do Virote Elemental sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Salva Arcana",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um virote sobrecarregado em um ponto a até 96 metros que explode em uma esfera de 4,5 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "besta_l_controle",
              name: "Besta de Contenção",
              subtitle: "Derrubar, Drenar e imobilizar inimigos à distância",
              extraMasteries: ["Derrubar", "Drenar"],
              chargeName: "Travas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virote Pesado",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Drenar. Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Passo Travado",
                  action: "Passiva",
                  desc:
                    "A redução de velocidade da Maestria Lentidão com a Besta Leve aumenta para 4,5 metros."
                }
              ],
              grau4Features: [
                {
                  name: "Prender no Solo",
                  action: "Passiva",
                  desc:
                    "O dano do Virote Pesado sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva de Virotes Travadores",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma rajada de 3 virotes em até 3 alvos a até 24 metros com Vantagem. Cada acerto causa o dano da arma + 3d8 Perfurante e força TR de Constituição (CD da Relíquia) ou o alvo tem o deslocamento reduzido a 0."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Besta Leve (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Besta Leve às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Gatilho Imparável",
              action: "Passiva",
              desc:
                "Seus disparos com a Besta Leve ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Besta Leve (Lendária)",
          features: [
            {
              name: "Ápice do Atirador (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com a Besta Leve contra um alvo sob Lentidão, você soma seu modificador de Destreza completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. BOLEADEIRA
       ======================================================================== */
    {
      id: "boleadeira",
      flavor:
        "Três esferas pesadas ligadas por tiras de couro — gira pelos ares para enredar pernas, derrubar montarias e imobilizar a presa sem derramar uma gota de sangue.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Laço de Caça (Incomum)",
          features: [
            {
              name: "Tiras Reforçadas",
              action: "Passiva",
              desc:
                "A CD para escapar da sua Boleadeira e os PV dela escalam normalmente com o Material (+1: 12 / +2: 13 / +3: 15) e recebem +1 adicional na CD. Além disso, você pode optar por causar 1d4 de dano de Concussão no impacto."
            },
            {
              name: "Retorno ao Braço",
              action: "Passiva",
              desc:
                "Caso erre o arremesso da Boleadeira, você pode puxá-la de volta com segurança no final do seu turno."
            }
          ]
        },
        2: {
          title: "Grau II — Três Laços da Boleadeira (Rara)",
          features: [
            {
              name: "Captura Perfeita",
              action: "Passiva",
              desc:
                "As três esferas tornam-se uma armadilha viva capaz de deter até os mais ferozes monstros. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "bole_cacador",
              name: "Boleadeira do Caçador de Recompensas",
              subtitle: "Derrubar, CD ampliada e dano extra em alvos Impedidos",
              extraMasteries: ["Derrubar", "Lentidão"],
              chargeName: "Laços",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Enredar e Derrubar",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Lentidão. Ao acertar a Boleadeira, gaste 1 carga para causar 2d6 de Concussão extra e derrubar o alvo Caído além de Impedido."
                }
              ],
              grau3Features: [
                {
                  name: "Nó Cego",
                  action: "Passiva",
                  desc:
                    "Criaturas têm Desvantagem no primeiro teste de Força feito para escapar da sua Boleadeira."
                }
              ],
              grau4Features: [
                {
                  name: "Tiras de Aço",
                  action: "Passiva",
                  desc:
                    "O dano de Enredar e Derrubar sobe para 3d6 de Concussão, e a Boleadeira pode afetar criaturas Enormes."
                }
              ],
              grau5Features: [
                {
                  name: "Captura do Gigante",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança a Boleadeira mágica contra uma criatura a até 18 metros (mesmo Enorme ou Imensa). O alvo faz TR de Força (CD da Relíquia): em falha, sofre 7d10 de Concussão, fica Impedido e Caído por 1 minuto (TR no fim do turno escapa)."
                }
              ]
            },
            {
              id: "bole_elemental",
              name: "Boleadeira da Tempestade",
              subtitle: "Elétrico, Frio ou Fogo que punem quem tenta escapar",
              elements: ["Elétrico", "Frio", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Cargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Amarras Elementais",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico, Frio ou Fogo (+1d4 desse dano). Ao prender uma criatura, gaste 1 carga para causar +2d6 desse elemento; enquanto ela estiver Impedida, sofre 1d6 desse dano no início de cada turno."
                }
              ],
              grau3Features: [
                {
                  name: "Choque / Gelo Protetor",
                  action: "Passiva",
                  desc:
                    "A Boleadeira ganha resistência ao elemento escolhido e não pode ser destruída por ele."
                }
              ],
              grau4Features: [
                {
                  name: "Prisão Elemental",
                  action: "Passiva",
                  desc:
                    "O dano inicial das Amarras Elementais sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Laço do Raio Eterno",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa a Boleadeira criando uma esfera de 4,5 metros a até 18 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 8d8 de dano do seu elemento e ficando Impedidos até o fim do próximo turno deles."
                }
              ]
            },
            {
              id: "bole_desarme",
              name: "Boleadeira Quebra-Armas",
              subtitle: "Desarmar, Afligir e travar braços e escudos",
              extraMasteries: ["Desarmar", "Afligir"],
              chargeName: "Fisgadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Travar Braço",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Desarmar e Afligir. Ao acertar, gaste 1 carga para causar 1d8 de Concussão e forçar TR de Força (CD da Relíquia + 3 pela Maestria Desarmar) ou o alvo larga a arma empunhada."
                }
              ],
              grau3Features: [
                {
                  name: "Alcance Ampliado",
                  action: "Passiva",
                  desc:
                    "O alcance normal de arremesso da Boleadeira sobe para 12 metros (longo 24 metros)."
                }
              ],
              grau4Features: [
                {
                  name: "Enlaçar Conjurador",
                  action: "Passiva",
                  desc:
                    "Criaturas presas pela sua Boleadeira têm Desvantagem em testes para manter Concentração."
                }
              ],
              grau5Features: [
                {
                  name: "Prisão da Guarda",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa a Boleadeira em até 2 inimigos a até 18 metros. Cada alvo sofre 6d10 de Concussão, fica Impedido e perde a Reação até o início do seu próximo turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Boleadeira (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Boleadeira à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Cordas Indestrutíveis",
              action: "Passiva",
              desc:
                "A sua Boleadeira dobra seus Pontos de Vida máximos e ignora resistência a dano de Concussão e ao elemento da sua Trilha."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Boleadeira (Lendária)",
          features: [
            {
              name: "Ápice do Captor (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). A CD para escapar da sua Boleadeira passa a ser igual à CD da sua Relíquia, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. REDE
       ======================================================================== */
    {
      id: "rede",
      flavor:
        "Malha pesada de cordas ou fios metálicos com pesos nas bordas — transforma um arremesso certeiro em uma armadilha de área capaz de deter grupos inteiros.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Malha Firme (Incomum)",
          features: [
            {
              name: "Trama Reforçada",
              action: "Passiva",
              desc:
                "A CD para escapar da sua Rede recebe +1 adicional além da escala do Material (+1: 12 / +2: 13 / +3: 15), e o alcance normal sobe para 4,5 metros (longo 9 metros)."
            },
            {
              name: "Recolher Rápido",
              action: "Passiva",
              desc:
                "Se a Rede for cortada ou destruída, você pode remendá-la em um Descanso Curto sem gastar ouro."
            }
          ]
        },
        2: {
          title: "Grau II — Três Tramas da Rede (Rara)",
          features: [
            {
              name: "Armadilha Viva",
              action: "Passiva",
              desc:
                "Sua Rede deixa de ser apenas uma corda e se torna uma arma tática terrível. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "rede_gladiador",
              name: "Rede do Retiário",
              subtitle: "Derrubar, malha com espinhos e dano contínuo",
              extraMasteries: ["Derrubar", "Sangramento"],
              chargeName: "Armadilhas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Malha Farpada",
                  action: "1 Carga (ao prender)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Sangramento. Criaturas que falharem no TR da sua Rede sofrem 2d6 de dano Cortante e caem Caídas além de ficarem Impedidas."
                }
              ],
              grau3Features: [
                {
                  name: "Pesos de Chumbo",
                  action: "Passiva",
                  desc:
                    "Você recebe +2 em ataques feitos com uma arma de uma mão (como Tridente) contra criaturas presas pela sua Rede."
                }
              ],
              grau4Features: [
                {
                  name: "Teia de Aço",
                  action: "Passiva",
                  desc:
                    "A área da Rede sobe para 4,5 metros e pode afetar criaturas Enormes."
                }
              ],
              grau5Features: [
                {
                  name: "Grande Rede da Arena",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa uma rede gigante em uma área de 6 metros de raio a até 12 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia): em falha, sofrem 8d8 de dano Cortante, ficam Impedidos e Caídos."
                }
              ]
            },
            {
              id: "rede_elemental",
              name: "Rede Elemental",
              subtitle: "Fios de Elétrico, Fogo ou Frio que eletrocutam/queimam os presos",
              elements: ["Elétrico", "Fogo", "Frio"],
              grau2ElementDie: "1d6",
              grau3ElementDie: "1d8",
              chargeName: "Descargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Trama Energizada",
                  action: "1 Carga (ao prender)",
                  desc:
                    "Escolha Elétrico, Fogo ou Frio. Gaste 1 carga ao lançar a Rede: criaturas que falharem no TR sofrem 2d6 desse elemento (e mais 1d6 no início de cada turno enquanto presas)."
                }
              ],
              grau3Features: [
                {
                  name: "Proteção dos Fios",
                  action: "Passiva",
                  desc:
                    "A Rede torna-se imune a dano do elemento escolhido."
                }
              ],
              grau4Features: [
                {
                  name: "Sobrecarga",
                  action: "Passiva",
                  desc:
                    "O dano da Trama Energizada sobe para 3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Gaiola da Tempestade",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "A Rede se expande em uma cúpula elemental de 4,5 metros por 1 minuto. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 do seu elemento e ficando Impedidos."
                }
              ]
            },
            {
              id: "rede_sombra",
              name: "Rede do Caçador Noturno",
              subtitle: "Impedir conjuração, Afligir e silêncio",
              extraMasteries: ["Afligir", "Drenar"],
              chargeName: "Véus",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Trama Silenciosa",
                  action: "1 Carga (ao prender)",
                  desc:
                    "Você desbloqueia as Maestrias Afligir e Drenar. Gaste 1 carga ao lançar a Rede: criaturas presas sofrem Desvantagem em TR para manter Concentração e não podem se teletransportar."
                }
              ],
              grau3Features: [
                {
                  name: "Manto de Furtividade",
                  action: "Passiva",
                  desc:
                    "A Rede concede Vantagem em testes de Furtividade para ocultá-la em penumbra."
                }
              ],
              grau4Features: [
                {
                  name: "Âncora Dimensional",
                  action: "Passiva",
                  desc:
                    "Criaturas presas sofrem 1d8 de dano Psíquico se falharem ao tentar escapar."
                }
              ],
              grau5Features: [
                {
                  name: "Selo das Sombras",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Uma malha sombria envolve uma esfera de 6 metros a até 12 metros. Inimigos na área fazem TR de Sabedoria (CD da Relíquia), sofrendo 8d8 Psíquico e ficando Impedidos e Cegos até o fim do próximo turno deles."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Rede (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Rede à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Malha de Adamante",
              action: "Passiva",
              desc:
                "Sua Rede dobra seus Pontos de Vida máximos e ignora resistência a dano físico ou elemental da sua Trilha."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Rede Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Retiário (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). A CD para escapar da sua Rede passa a ser igual à CD da sua Relíquia, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. ZARABATANA
       ======================================================================== */
    {
      id: "zarabatana",
      flavor:
        "Tubo silencioso e quase indetectável — feito para soprar agulhas envenenadas das sombras sem nunca revelar quem disparou.",
      evoAttrs: ["DES", "INT", "SAB"],
      dcAttrs: ["DES", "INT", "SAB"],
      graus: {
        1: {
          title: "Grau I — Sopro Silencioso (Incomum)",
          features: [
            {
              name: "Agulha Certeira",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com a Zarabatana mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d4 (em vez de 1 fixo)."
            },
            {
              name: "Sopro Invisível",
              action: "Passiva",
              desc:
                "Disparar a Zarabatana a partir de ocultação ou penumbra não revela sua posição se você passar em um teste de Furtividade contra a Percepção Passiva do alvo."
            }
          ]
        },
        2: {
          title: "Grau II — Três Venenos da Zarabatana (Rara)",
          features: [
            {
              name: "Tubo do Assassino",
              action: "Passiva",
              desc:
                "Um único sopro pode decidir uma batalha antes mesmo que o primeiro grito ecoe. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "zara_peconha",
              name: "Zarabatana da Peçonha Mortal",
              subtitle: "Veneno/Ácido concentrado e paralisia",
              elements: ["Veneno", "Ácido"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Doses",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Agulha Tóxica",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Veneno ou Ácido (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e forçar TR de Constituição (CD da Relíquia) ou o alvo fica Envenenado até o fim do próximo turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Duração Estendida",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6, e venenos aplicados nas agulhas duram o dobro do tempo."
                }
              ],
              grau4Features: [
                {
                  name: "Veneno Imperial",
                  action: "Passiva",
                  desc:
                    "O dano da Agulha Tóxica sobe para +3d6 e ignora resistências a Veneno/Ácido."
                }
              ],
              grau5Features: [
                {
                  name: "Sopro da Morte Silenciosa",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você sopra uma agulha mortal a até 30 metros com Vantagem. Em acerto, causa o dano da arma + 8d10 de Veneno/Ácido e força TR de Constituição (CD da Relíquia) ou o alvo fica Paralisado até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "zara_sniper",
              name: "Zarabatana de Precisão",
              subtitle: "Estender (30 m), Forma (d12 em críticos) e Crítico",
              extraMasteries: ["Estender", "Forma"],
              chargeName: "Agulhas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro no Pescoço",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 30 m!) e Forma (críticos viram 1d12!). Ao acertar com Vantagem, gaste 1 carga para causar +2d6 Perfurante extra."
                }
              ],
              grau3Features: [
                {
                  name: "Mira Fria",
                  action: "Passiva",
                  desc:
                    "Seus disparos com a Zarabatana ignoram Meia Cobertura."
                }
              ],
              grau4Features: [
                {
                  name: "Fresta Vital",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro no Pescoço sobe para +3d6 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Sopro do Ponto Vital",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma agulha perfeita a até 30 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 Perfurante."
                }
              ]
            },
            {
              id: "zara_sono",
              name: "Zarabatana do Sonho",
              subtitle: "Psíquico, Drenar e lentidão mental",
              extraMasteries: ["Drenar", "Lentidão"],
              elements: ["Psíquico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Brumas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Agulha Entorpecente",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Drenar e Lentidão (+1d4 Psíquico). Ao acertar, gaste 1 carga para causar +2d6 Psíquico e forçar TR de Sabedoria (CD da Relíquia) ou o alvo perde a Reação e tem deslocamento reduzido à metade."
                }
              ],
              grau3Features: [
                {
                  name: "Sussurro Mental",
                  action: "Passiva",
                  desc:
                    "O dano psíquico passivo sobe para +1d6, e o alvo sofre Desvantagem em testes de Concentração."
                }
              ],
              grau4Features: [
                {
                  name: "Sonolência Profunda",
                  action: "Passiva",
                  desc:
                    "O dano da Agulha Entorpecente sobe para +3d6 e ignora resistências a Psíquico."
                }
              ],
              grau5Features: [
                {
                  name: "Sopro do Esquecimento",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma névoa psíquica em cone de 9 metros. Todos os inimigos fazem TR de Sabedoria (CD da Relíquia), sofrendo 8d10 Psíquico e ficando Incapacitados até o início do seu próximo turno (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Zarabatana (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Zarabatana à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Tubo Mestre",
              action: "Passiva",
              desc:
                "Seus disparos com a Zarabatana ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d6."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Zarabatana (Lendária)",
          features: [
            {
              name: "Ápice do Assassino (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com a Zarabatana com Vantagem, você soma seu modificador de Destreza completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. SHURIKEN
       ======================================================================== */
    {
      id: "shuriken",
      flavor:
        "Estrela de aço balanceada dos ninjas — veloz, silenciosa e feita para chover sobre o campo de batalha enfraquecendo a defesa inimiga.",
      evoAttrs: ["DES", "SAB", "FOR"],
      dcAttrs: ["DES", "SAB", "FOR"],
      graus: {
        1: {
          title: "Grau I — Estrela Veloz (Incomum)",
          features: [
            {
              name: "Giro Debilitante",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com a Shuriken mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e sacar shurikens faz parte livre de qualquer ataque."
            },
            {
              name: "Voo Silencioso",
              action: "Passiva",
              desc:
                "Seu alcance normal de arremesso sobe para 9 metros (longo 18 metros)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes da Shuriken (Rara)",
          features: [
            {
              name: "Chuva de Estrelas",
              action: "Passiva",
              desc:
                "Uma única estrela distrai; uma rajada decide a luta. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "shuriken_rajada",
              name: "Estrela do Vendaval",
              subtitle: "Ágil, Trespassar e múltiplos alvos",
              extraMasteries: ["Ágil", "Trespassar"],
              chargeName: "Estrelas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Leque de Aço",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Trespassar. Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra e atingir um segundo inimigo a até 3 m do alvo original."
                }
              ],
              grau3Features: [
                {
                  name: "Retorno Sutil",
                  action: "Passiva",
                  desc:
                    "Suas shurikens arremessadas retornam automaticamente ao seu estojo no fim do turno."
                }
              ],
              grau4Features: [
                {
                  name: "Rajada Perfeita",
                  action: "Passiva",
                  desc:
                    "O dano do Leque de Aço sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade das Cem Estrelas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa uma chuva de shurikens em um cone de 12 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano Perfurante em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "shuriken_sombra",
              name: "Shuriken das Sombras",
              subtitle: "Necrótico/Veneno/Elétrico em ataques furtivos",
              elements: ["Necrótico", "Veneno", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Sombras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estrela Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Necrótico, Veneno ou Elétrico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e impor Desvantagem no próximo ataque do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Corte na Penumbra",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Em penumbra ou escuridão, o primeiro arremesso não revela sua posição."
                }
              ],
              grau4Features: [
                {
                  name: "Sombra Letal",
                  action: "Passiva",
                  desc:
                    "O dano da Estrela Elemental sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Eclipse de Estrelas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara 4 estrelas sombrias com Vantagem contra até 4 alvos em até 18 metros. Cada acerto causa o dano da arma + 3d8 do seu elemento."
                }
              ]
            },
            {
              id: "shuriken_crítico",
              name: "Shuriken de Precisão",
              subtitle: "Estender (18 m), Crítico e sangramento",
              extraMasteries: ["Estender", "Crítico"],
              chargeName: "Miras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estrela Mortal",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 18 m!) e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra."
                }
              ],
              grau3Features: [
                {
                  name: "Corta-Cobertura",
                  action: "Passiva",
                  desc:
                    "Seus arremessos com a Shuriken ignoram Meia Cobertura."
                }
              ],
              grau4Features: [
                {
                  name: "Estrela Rubra",
                  action: "Passiva",
                  desc:
                    "O dano da Estrela Mortal sobe para +2d8 Perfurante. Ao confirmar um crítico, você recupera 1 carga."
                }
              ],
              grau5Features: [
                {
                  name: "A Estrela Final",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança uma shuriken fatal em uma criatura a até 18 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 Perfurante."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Shuriken (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Shuriken à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Aço sem Vento",
              action: "Passiva",
              desc:
                "Seus arremessos com a Shuriken ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Shuriken (Lendária)",
          features: [
            {
              name: "Ápice do Ninja (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um arremesso com a Shuriken, você soma seu modificador de Destreza completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       6. CARTÃO DE METAL
       ======================================================================== */
    {
      id: "cartao_metal",
      flavor:
        "Carta de baralho forjada em aço finíssimo de bordas afiadas como navalha — a arma favorita de apostadores, ilusionistas e assassinos elegantes.",
      evoAttrs: ["DES", "CAR", "INT"],
      dcAttrs: ["CAR", "DES", "INT"],
      graus: {
        1: {
          title: "Grau I — Naipe de Aço (Incomum)",
          features: [
            {
              name: "Corte de Navalha",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Sangramento com o Cartão de Metal mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e você tem Vantagem para ocultá-lo em roupas ou baralhos."
            },
            {
              name: "Mão da Sorte",
              action: "Passiva",
              desc:
                "Você recebe +1 em testes de Prestidigitação (Destreza) ou Enganação (Carisma) ao manipular o Cartão de Metal."
            }
          ]
        },
        2: {
          title: "Grau II — Três Naipes do Cartão (Rara)",
          features: [
            {
              name: "Aposta Mortal",
              action: "Passiva",
              desc:
                "Cada arremesso é uma jogada de sorte, estilo e corte preciso. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "cartao_apostador",
              name: "Ás de Espadas",
              subtitle: "Crítico expandido, Afligir e danos explosivos no 19–20",
              extraMasteries: ["Crítico", "Afligir"],
              chargeName: "Fichas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Carta Marcada",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Afligir. Ao acertar, gaste 1 carga para causar +1d8 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Sorte do Jogador",
                  action: "Passiva",
                  desc:
                    "Ao confirmar um acerto crítico com o Cartão de Metal, você recupera 1 carga de Fichas."
                }
              ],
              grau4Features: [
                {
                  name: "Corte de Ouro",
                  action: "Passiva",
                  desc:
                    "O dano da Carta Marcada sobe para +2d8 Cortante."
                }
              ],
              grau5Features: [
                {
                  name: "All-In Mortal",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança uma sequência de cartas com Vantagem e margem de crítico expandida em +2 contra uma criatura a até 18 metros. Em acerto, causa o dano da arma + 8d10 Cortante e aplica Hemorragia severa (3d6/turno)."
                }
              ]
            },
            {
              id: "cartao_arcano",
              name: "Baralho Elemental",
              subtitle: "Fogo, Elétrico ou Psíquico em cartas explosivas",
              elements: ["Fogo", "Elétrico", "Psíquico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["CAR", "INT", "DES"],
              chargeName: "Cartas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Carta Explosiva",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Elétrico ou Psíquico (+1d4 desse dano). Ao acertar, gaste 1 carga para detonar a carta causando +2d6 desse elemento em 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Truque de Manga",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que acertar com Vantagem, causa +1d4 extra do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Coringa Arcano",
                  action: "Passiva",
                  desc:
                    "O dano da Carta Explosiva sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Leque do Destino",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você abre um leque de cartas arcanas em cone de 9 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "cartao_ricochete",
              name: "Rei de Ouros",
              subtitle: "Retorno automático, Estender e ricochetes precisos",
              extraMasteries: ["Estender", "Ágil"],
              chargeName: "Giros",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Carta Bumerangue",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 18 m!) e Ágil. O cartão sempre retorna à sua mão ao ser arremessado. Ao acertar, gaste 1 carga para causar +1d8 Cortante extra e ignorar Meia Cobertura."
                }
              ],
              grau3Features: [
                {
                  name: "Ricochete de Mesa",
                  action: "Passiva",
                  desc:
                    "Ao acertar um arremesso, pode tentar atingir um 2º inimigo a até 3 m (nova rolagem sem mod. no dano, 1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Fio Inoxidável",
                  action: "Passiva",
                  desc:
                    "O dano da Carta Bumerangue sobe para +2d8 Cortante."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade do Baralho",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa 4 cartas em ricochete contra até 4 alvos em até 18 metros com Vantagem. Cada acerto causa o dano da arma + 2d8 Cortante extra."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Cartão de Metal (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Cartão de Metal à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Fio de Aço Puro",
              action: "Passiva",
              desc:
                "Seus golpes com o Cartão de Metal ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Cartão de Metal (Lendária)",
          features: [
            {
              name: "Ápice do Apostador (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Cartão de Metal, você soma seu modificador de Destreza ou Carisma completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);