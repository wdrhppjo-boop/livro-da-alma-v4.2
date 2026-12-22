/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 17: ARMAS DE FOGO (COMPLETA)
   Arquivo: data/armas/lote-17.js
   Armas incluídas (5 — fecha 100% das 92 Armas do Guia!):
     1. Mosquete  (Arma de Fogo • Perfurante • Munição 12/36: Bala, Recarga, Duas Mãos, Emperrado, Ignição • Maestria: Lentidão)
     2. Pistola   (Arma de Fogo • Perfurante • Munição 9/27: Bala, Recarga, Emperrado, Ignição • Maestria: Afligir)
     3. Bacamarte (Arma de Fogo • Perfurante • Munição 12/36: Bala, Recarga, Duas Mãos, Emperrado, Ignição • Maestria: Drenar)
     4. Canhão    (Arma de Fogo • Concussão  • Munição 18/36: Bala, Recarga, Duas Mãos, Emperrado, Ignição, Pesada, Colossal • Maestria: Empurrar)
     5. Arcabuz   (Arma de Fogo • Perfurante • Munição 9/18: Bala, Recarga, Duas Mãos, Emperrado, Ignição • Maestria: Garantido)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-17.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 17 — Armas de Fogo", [
    /* ========================================================================
       1. MOSQUETE
       ======================================================================== */
    {
      id: "mosquete",
      flavor:
        "Cano longo de aço reforçado que converte pólvora em impacto perfurante devastador — símbolo dos atiradores de elite e das linhas de infantaria moderna.",
      evoAttrs: ["DES", "INT", "SAB"],
      dcAttrs: ["DES", "INT", "SAB"],
      graus: {
        1: {
          title: "Grau I — Cano Longo (Incomum)",
          features: [
            {
              name: "Tiro de Parada",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Lentidão com o Mosquete mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d12 (com 2d6 contra alvos sob Lentidão no Grau IV)."
            },
            {
              name: "Câmara Limpa",
              action: "Passiva",
              desc:
                "O valor mínimo da propriedade Emperrado no Mosquete cai em −1 (passando para 6 ou menos na base), e o dano de Queima-Roupa da propriedade Ignição recebe +1 adicional."
            }
          ]
        },
        2: {
          title: "Grau II — Três Escolas do Mosquete (Rara)",
          features: [
            {
              name: "Balística Arcana",
              action: "Passiva",
              desc:
                "O estampido do mosquete ecoa como um trovão calculado no campo de batalha. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "mosq_sniper",
              name: "Mosquete de Elite",
              subtitle: "Estender (36 m), Crítico e perfurar armaduras pesadas",
              extraMasteries: ["Estender", "Crítico"],
              chargeName: "Balas de Chumbo",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro Perfurador",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 36 m!) e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d12 Perfurante extra e ignorar Meia e Três-Quartos de Cobertura."
                }
              ],
              grau3Features: [
                {
                  name: "Respiração Firme",
                  action: "Passiva",
                  desc:
                    "Se você não se mover antes de disparar no turno, recebe +1 na jogada de ataque e não emperra com um 2 natural."
                }
              ],
              grau4Features: [
                {
                  name: "Bala Rompe-Placas",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro Perfurador sobe para +2d12 Perfurante e reduz a CA do alvo em −1 até o início do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "O Tiro do Século",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma bala perfeita a até 36 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 9d10 Perfurante e o alvo perde a Reação e tem o deslocamento reduzido a 0."
                }
              ]
            },
            {
              id: "mosq_polvora",
              name: "Mosquete da Pólvora Arcana",
              subtitle: "Fogo, Elétrico ou Trovejante em tiros explosivos",
              elements: ["Fogo", "Elétrico", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Cargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro Incandescente",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Elétrico ou Trovejante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Pólvora Seca",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sua pólvora não falha por umidade leve ou chuva (mas ainda exige Pólvora Elukiana submerso)."
                }
              ],
              grau4Features: [
                {
                  name: "Detonação do Cano",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro Incandescente sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Disparo do Trovão Rubro",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um feixe explosivo em uma linha de 24 metros por 1,5 m de largura. Todos os inimigos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "mosq_infantaria",
              name: "Mosquete de Baioneta",
              subtitle: "Drenar, Empurrar e combate feroz a curta distância",
              extraMasteries: ["Drenar", "Empurrar"],
              chargeName: "Salvas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estampido de Choque",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Drenar e Empurrar. Ao acertar a até 9 metros, gaste 1 carga para causar +1d10 Perfurante e empurrar o alvo 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Queima-Roupa Seguro",
                  action: "Passiva",
                  desc:
                    "Você não sofre Desvantagem ao disparar o Mosquete contra inimigos a 1,5 m de distância."
                }
              ],
              grau4Features: [
                {
                  name: "Recarga de Batalha",
                  action: "Passiva",
                  desc:
                    "O dano do Estampido de Choque sobe para +2d10 Perfurante e o dano de Queima-Roupa soma +2."
                }
              ],
              grau5Features: [
                {
                  name: "Investida da Linha de Fogo",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um tiro colossal à queima-roupa em um cone de 9 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 Perfurante/Fogo e caindo Caídos (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Mosquete (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Mosquete às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Cano Inquebrável",
              action: "Passiva",
              desc:
                "Seus disparos ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 2d6."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Mosquete Lendário (Lendária)",
          features: [
            {
              name: "Ápice da Pólvora (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com o Mosquete, você soma seu modificador de Destreza completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. PISTOLA
       ======================================================================== */
    {
      id: "pistola",
      flavor:
        "Arma de fogo compacta de uma mão — companheira de corsários, duelistas e pistoleiros arcanos que vencem no saque mais rápido do oeste.",
      evoAttrs: ["DES", "CAR", "INT"],
      dcAttrs: ["DES", "CAR", "INT"],
      graus: {
        1: {
          title: "Grau I — Saque Rápido (Incomum)",
          features: [
            {
              name: "Tiro de Duelo",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com a Pistola mesmo sem possuir Maestria em Armas. Você recebe +1 na Iniciativa enquanto estiver carregando a Pistola."
            },
            {
              name: "Mecanismo Confiável",
              action: "Passiva",
              desc:
                "O valor mínimo da propriedade Emperrado na Pistola cai em −1 (passando para 6 ou menos na base)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes da Pistola (Rara)",
          features: [
            {
              name: "Gatilho de Ouro",
              action: "Passiva",
              desc:
                "A Pistola premia quem saca primeiro, mira frio e jamais hesita. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "pist_pistoleiro",
              name: "Pistola do Duelista",
              subtitle: "Ágil, Crítico e duelos à queima-roupa",
              extraMasteries: ["Ágil", "Crítico"],
              chargeName: "Balas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro no Saque",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra e dar um passo de 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Mão Rápida",
                  action: "Passiva",
                  desc:
                    "Você não sofre Desvantagem ao disparar a Pistola contra inimigos a 1,5 m de distância."
                }
              ],
              grau4Features: [
                {
                  name: "Bala de Ouro",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro no Saque sobe para +2d10 Perfurante. Ao confirmar um crítico, você recupera 1 carga."
                }
              ],
              grau5Features: [
                {
                  name: "Meio-Dia do Pistoleiro",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara 3 tiros fulminantes com Vantagem e margem de crítico expandida em +2 contra até 3 alvos a até 18 metros. Cada acerto causa +2d8 Perfurante extra."
                }
              ]
            },
            {
              id: "pist_arcana",
              name: "Pistola Arcana",
              subtitle: "Fogo, Elétrico ou Energia em disparos místicos",
              elements: ["Fogo", "Elétrico", "Energia"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["CAR", "INT", "DES"],
              chargeName: "Cargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Disparo Místico",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Elétrico ou Energia (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e dissipar invisibilidade do alvo até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Cano Rúnico",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6, e a Pistola pode ser usada como foco arcano."
                }
              ],
              grau4Features: [
                {
                  name: "Bala Arcana",
                  action: "Passiva",
                  desc:
                    "O dano do Disparo Místico sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Rajada do Pistoleiro Arcano",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um feixe de energia em um cone de 9 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "pist_corsario",
              name: "Pistola do Corsário",
              subtitle: "Desarmar, Drenar e truques sujos de abordagem",
              extraMasteries: ["Desarmar", "Drenar"],
              chargeName: "Truques",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro de Abordagem",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Desarmar e Drenar. Ao acertar, gaste 1 carga para causar +1d8 Perfurante e forçar TR de Força (CD da Relíquia + 3 pela Maestria Desarmar) ou o alvo larga a arma empunhada."
                }
              ],
              grau3Features: [
                {
                  name: "Queima-Roupa Cruel",
                  action: "Passiva",
                  desc:
                    "O dano de Queima-Roupa da propriedade Ignição recebe +2 adicional."
                }
              ],
              grau4Features: [
                {
                  name: "Pólvora de Abordagem",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro de Abordagem sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Salva do Capitão",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara à queima-roupa contra uma criatura a até 9 metros com Vantagem. Em acerto, causa o dano da arma + 8d10 Perfurante e o alvo fica Atordoado até o início do seu próximo turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Pistola (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Pistola à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Gatilho de Ouro",
              action: "Passiva",
              desc:
                "Seus disparos ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d12."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Pistola Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Pistoleiro (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com a Pistola com Vantagem, você soma seu modificador de Destreza completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. BACAMARTE
       ======================================================================== */
    {
      id: "bacamarte",
      flavor:
        "Boca larga de latão e ferro que cospe uma nuvem de estilhaços e fogo — o terror de corredores estreitos, abordagens navais e formações fechadas.",
      evoAttrs: ["FOR", "DES", "CON"],
      dcAttrs: ["FOR", "DES", "CON"],
      graus: {
        1: {
          title: "Grau I — Boca Larga (Incomum)",
          features: [
            {
              name: "Chuva de Chumbo",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com o Bacamarte mesmo sem possuir Maestria em Armas. Uma vez por turno, pode rolar novamente um resultado 1 ou 2 em um dos dados de dano (2d6)."
            },
            {
              name: "Queima-Roupa Brutal",
              action: "Passiva",
              desc:
                "O dano de Queima-Roupa da propriedade Ignição recebe +2 adicional e você não sofre Desvantagem ao atirar a 1,5 m."
            }
          ]
        },
        2: {
          title: "Grau II — Três Cargas do Bacamarte (Rara)",
          features: [
            {
              name: "Estilhaço Implacável",
              action: "Passiva",
              desc:
                "Quando o Bacamarte ruge, ninguém sai ileso. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "baca_cone",
              name: "Bacamarte Varredor",
              subtitle: "Trespassar, Empurrar e estilhaços em cone",
              extraMasteries: ["Trespassar", "Empurrar"],
              chargeName: "Cargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estilhaço Amplo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Empurrar. Ao acertar, gaste 1 carga para causar +1d12 Perfurante extra e empurrar o alvo 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Recuo Sólido",
                  action: "Passiva",
                  desc:
                    "Ao ativar Trespassar com o Bacamarte, soma seu modificador de atributo completo ao dano do segundo alvo."
                }
              ],
              grau4Features: [
                {
                  name: "Nuvem de Chumbo",
                  action: "Passiva",
                  desc:
                    "O dano do Estilhaço Amplo sobe para +2d12 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Trovão da Boca Larga",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um cone devastador de 9 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 Perfurante/Fogo e caindo Caídos (metade em sucesso)."
                }
              ]
            },
            {
              id: "baca_fogo",
              name: "Bacamarte da Fornalha",
              subtitle: "Fogo, Trovejante ou Ácido em rajadas curtas",
              elements: ["Fogo", "Trovejante", "Ácido"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Pólvoras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Labareda do Cano",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Ácido (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 3 metros ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Calor da Boca Larga",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria Incendiária",
                  action: "Passiva",
                  desc:
                    "O dano da Labareda do Cano sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Explosão de Dragão",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você vomita chamas/energia em um cone de 12 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "baca_choque",
              name: "Bacamarte Quebra-Guarda",
              subtitle: "Derrubar, Crítico e impacto devastador de perto",
              extraMasteries: ["Derrubar", "Crítico"],
              chargeName: "Chumbadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro de Aríete",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Estrondo Atordoante",
                  action: "Passiva",
                  desc:
                    "Inimigos atingidos a até 9 metros perdem a Reação até o início do seu próximo turno."
                }
              ],
              grau4Features: [
                {
                  name: "Chumbada Maciça",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro de Aríete sobe para +2d10 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença à Queima-Roupa",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você encosta o cano em uma criatura a até 3 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 9d10 Perfurante e atordoa o alvo até o início do seu próximo turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Bacamarte (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Bacamarte às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Cano de Bronze Eterno",
              action: "Passiva",
              desc:
                "Seus disparos ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 3d6."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Bacamarte (Lendária)",
          features: [
            {
              name: "Ápice do Estilhaço (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com o Bacamarte a até 9 metros, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. CANHÃO
       ======================================================================== */
    {
      id: "canhao",
      flavor:
        "Artilharia portátil colossal de bronze e ferro — cada disparo retumba como o fim do mundo, arremessa gigantes para trás e abre buracos em muralhas de pedra.",
      evoAttrs: ["FOR", "CON", "INT"],
      dcAttrs: ["FOR", "CON", "INT"],
      graus: {
        1: {
          title: "Grau I — Boca de Cerco (Incomum)",
          features: [
            {
              name: "Recuo de Artilharia",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Empurrar (4,5 m em armas Colossais!) com o Canhão mesmo sem possuir Maestria em Armas. Seus disparos causam o dobro do dano contra estruturas, muralhas e embarcações."
            },
            {
              name: "Câmara Reforçada",
              action: "Passiva",
              desc:
                "O valor mínimo da propriedade Emperrado no Canhão cai em −1 (passando para 6 ou menos na base)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Baterias do Canhão (Rara)",
          features: [
            {
              name: "Trovão de Ferro",
              action: "Passiva",
              desc:
                "O Canhão não atira em inimigos — ele apaga a direção em que estava apontado. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "canhao_cerco",
              name: "Canhão Quebra-Muralhas",
              subtitle: "Derrubar, Trespassar em linha e destruição de estruturas",
              extraMasteries: ["Derrubar", "Trespassar"],
              chargeName: "Balaços",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bala de Demolição",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Trespassar (atinge até 6 m atrás!). Ao acertar, gaste 1 carga para causar +2d10 de Concussão extra e empurrar o alvo 6 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Impacto de Cerco",
                  action: "Passiva",
                  desc:
                    "Contra Constructos ou criaturas Enormes/Imensas, seus disparos causam +1d12 extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Ruína de Fortalezas",
                  action: "Passiva",
                  desc:
                    "O dano da Bala de Demolição sobe para +3d10 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Disparo do Titã",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma bala colossal em uma linha de 36 metros por 3 metros de largura. Todos os inimigos na área fazem TR de Força (CD da Relíquia), sofrendo 11d8 de Concussão e caindo Caídos (metade em sucesso)."
                }
              ]
            },
            {
              id: "canhao_explosivo",
              name: "Canhão de Fogo Grego",
              subtitle: "Fogo, Trovejante ou Energia em explosões maciças",
              elements: ["Fogo", "Trovejante", "Energia"],
              grau2ElementDie: "1d6",
              grau3ElementDie: "1d8",
              chargeName: "Bombas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bola Explosiva",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Energia (+1d6 desse dano). Ao acertar, gaste 1 carga para detonar uma esfera de 4,5 metros ao redor do alvo: +2d8 desse elemento no alvo e TR de Destreza para metade nos demais."
                }
              ],
              grau3Features: [
                {
                  name: "Pólvora de Guerra",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d8 e o dano de Queima-Roupa soma +2."
                }
              ],
              grau4Features: [
                {
                  name: "Bomba Incendiária",
                  action: "Passiva",
                  desc:
                    "O dano da Bola Explosiva sobe para +3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Artilharia do Apocalipse",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma bala incandescente em um ponto a até 36 metros explodindo em uma esfera de 6 metros de raio. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 10d10 do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "canhao_metralha",
              name: "Canhão de Estilhaço",
              subtitle: "Drenar, Crítico e cones de destruição curta",
              extraMasteries: ["Drenar", "Crítico"],
              chargeName: "Estilhaços",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Metralha de Ferro",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Drenar e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d12 de Concussão extra e atordoar o alvo até o início do seu próximo turno se falhar no TR de Constituição."
                }
              ],
              grau3Features: [
                {
                  name: "Estampido",
                  action: "Passiva",
                  desc:
                    "Ao confirmar um acerto crítico com o Canhão, soma +1d12 extra ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Bala Maciça",
                  action: "Passiva",
                  desc:
                    "O dano da Metralha de Ferro sobe para +2d12 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Salva Final do Canhão",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma saraivada de estilhaços em um cone de 12 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 10d8 de Concussão e ficando Atordoados até o início do seu próximo turno (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Canhão (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Canhão às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Bronze Imortal",
              action: "Passiva",
              desc:
                "Seus disparos ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 2d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Canhão Lendário (Lendária)",
          features: [
            {
              name: "Ápice da Artilharia (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Cada ataque extra convertido pela propriedade Colossal passa a causar +1d12 + seu Bônus de Proficiência de dano extra, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. ARCABUZ
       ======================================================================== */
    {
      id: "arcabuz",
      flavor:
        "Antiga arma de fogo de pavio e cano pesado — rústica, barulhenta e confiável, feita para garantir que cada disparo deixe sua marca mesmo contra a melhor armadura.",
      evoAttrs: ["DES", "FOR", "INT"],
      dcAttrs: ["DES", "INT", "FOR"],
      graus: {
        1: {
          title: "Grau I — Pavio Acesa (Incomum)",
          features: [
            {
              name: "Impacto Garantido",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Garantido com o Arcabuz mesmo sem possuir Maestria em Armas. O dano mínimo da Maestria Garantido recebe +1 adicional."
            },
            {
              name: "Coronha Pesada",
              action: "Passiva",
              desc:
                "O Arcabuz pode ser usado em corpo a corpo como uma maça improvisada sem penalidade, e o limiar de Emperrado cai em −1 (para 6 ou menos na base)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ordens do Arcabuz (Rara)",
          features: [
            {
              name: "Trovão da Infantaria",
              action: "Passiva",
              desc:
                "O pavio arde, a fumaça sobe e o inimigo cai. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "arca_guarda",
              name: "Arcabuz do Tercio",
              subtitle: "Empurrar, Estender (18 m) e tiros de parada",
              extraMasteries: ["Empurrar", "Estender"],
              chargeName: "Salvas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Fogo Cerrado",
                  action: "1 Carga (ao acertar ou errar)",
                  desc:
                    "Você desbloqueia as Maestrias Empurrar e Estender (alcance normal 18 m!). Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra. Se errar, gaste 1 carga para dobrar o dano da Maestria Garantido."
                }
              ],
              grau3Features: [
                {
                  name: "Firmeza",
                  action: "Passiva",
                  desc:
                    "O dano da Maestria Garantido passa a incluir o bônus numérico do Material do seu Arcabuz."
                }
              ],
              grau4Features: [
                {
                  name: "Tiro de Linha",
                  action: "Passiva",
                  desc:
                    "O dano do Fogo Cerrado sobe para +2d10 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Salva do Tercio Lendário",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma saraivada em um cone de 9 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 Perfurante e sendo empurrados 3 metros (metade em sucesso)."
                }
              ]
            },
            {
              id: "arca_fogo",
              name: "Arcabuz da Brasa",
              subtitle: "Fogo, Trovejante ou Frio em pólvora alquímica",
              elements: ["Fogo", "Trovejante", "Frio"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Brasas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pólvora Incandescente",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Frio (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Fumaça Viva",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Mesmo em erro, o dano da Maestria Garantido soma +2 do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Chama / Gelo Puro",
                  action: "Passiva",
                  desc:
                    "O dano da Pólvora Incandescente sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Erupção do Arcabuz",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma nuvem elemental em um cone de 9 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "arca_caca",
              name: "Arcabuz do Caçador",
              subtitle: "Derrubar, Crítico e balas pesadas",
              extraMasteries: ["Derrubar", "Crítico"],
              chargeName: "Balas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro Pesado",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra."
                }
              ],
              grau3Features: [
                {
                  name: "Olho Firme",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Grandes ou maiores, soma +1 na jogada de ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Bala de Chumbo",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro Pesado sobe para +2d10 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Caçada Final",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você mira uma criatura a até 18 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 8d10 Perfurante e derruba o alvo Caído."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Arcabuz (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Arcabuz às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Cano Indestrutível",
              action: "Passiva",
              desc:
                "Seus disparos ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d12."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Arcabuz Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Arcabuzeiro (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). O dano da Maestria Garantido com o Arcabuz passa a ser igual ao dobro do seu modificador de Destreza, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);