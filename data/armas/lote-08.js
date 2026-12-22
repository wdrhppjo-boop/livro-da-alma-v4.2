/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 08: ARMAS COLOSSAIS (COMPLETA)
   Arquivo: data/armas/lote-08.js
   Armas incluídas (7 — fecha 100% das 7 Armas Colossais do Guia):
     1. Clava Colossal   (Simples • Concussão  • Pesada, Duas Mãos, Alcance, Colossal, Cobertura Massiva • Maestria: Derrubar)
     2. Espada Colossal  (Marcial • Cortante   • Pesada, Duas Mãos, Alcance, Colossal, Cobertura Massiva • Maestria: Trespassar)
     3. Machado Colossal (Marcial • Cortante   • Pesada, Duas Mãos, Alcance, Colossal, Cobertura Massiva • Maestria: Crítico)
     4. Martelo Colossal (Marcial • Concussão  • Pesada, Duas Mãos, Alcance, Colossal, Cobertura Massiva • Maestria: Drenar)
     5. Shuriken Gigante (Marcial • Cortante   • Acuidade, Retorno, Arremesso 9/24, Colossal, Pesada • Maestria: Trespassar)
     6. Arco Colossal    (Marcial • Perfurante • Munição 30/120: Flecha, Pesada, Duas Mãos, Colossal, Tensão • Maestria: Trespassar)
     7. Besta Colossal   (Marcial • Perfurante • Munição 30/120: Flecha, Recarga, Pesada, Duas Mãos, Colossal, Tensão • Maestria: Empurrar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-08.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 08 — Armas Colossais", [
    /* ========================================================================
       1. CLAVA COLOSSAL
       ======================================================================== */
    {
      id: "clava_colossal",
      flavor:
        "Um tronco inteiro reforçado com faixas de ferro e rebites pesados — cada golpe cai como um desabamento e serve como muralha contra flechas e lâminas.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Peso do Carvalho Antigo (Incomum)",
          features: [
            {
              name: "Queda Sísmica",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Derrubar com a Clava Colossal mesmo sem possuir Maestria em Armas. Sempre que você acertar seu golpe único Colossal, você soma +2 ao dano (cresce para +4 no Grau III) e causa o dobro do dano contra estruturas e objetos mundanos."
            },
            {
              name: "Muralha de Madeira",
              action: "Passiva",
              desc:
                "Quando você usar sua Reação para ativar a propriedade Cobertura Massiva com a Clava Colossal, você também concede Meia Cobertura a 1 aliado que esteja a até 1,5 m atrás de você."
            }
          ]
        },
        2: {
          title: "Grau II — Três Forças da Clava Colossal (Rara)",
          features: [
            {
              name: "Esmagar o Solo",
              action: "Passiva",
              desc:
                "O tamanho absurdo da clava transforma cada balanço em um evento sísmico no campo de batalha. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "clava_terremoto",
              name: "Clava do Terremoto",
              subtitle: "Ondas de choque no chão, Empurrar e terreno difícil",
              extraMasteries: ["Empurrar"],
              chargeName: "Abalos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Esmagamento Sísmico",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Empurrar (4,5 m em armas Colossais!). Ao acertar seu golpe Colossal, pode gastar 1 carga para causar +1d12 de dano de Concussão extra e gerar uma onda de choque de 3 metros ao redor do alvo: outras criaturas na área fazem TR de Força (CD da Relíquia) ou caem Caídas."
                }
              ],
              grau3Features: [
                {
                  name: "Solo Rachado",
                  action: "Passiva",
                  desc:
                    "A área ao redor do alvo atingido por Esmagamento Sísmico torna-se terreno difícil até o início do seu próximo turno, e o alvo sofre Desvantagem para se levantar se cair Caído."
                }
              ],
              grau4Features: [
                {
                  name: "Epicentro Colossal",
                  action: "Passiva",
                  desc:
                    "O dano extra do Esmagamento Sísmico sobe para +2d12 de Concussão e o raio da onda de choque sobe para 4,5 metros."
                }
              ],
              grau5Features: [
                {
                  name: "Queda do Gigante da Montanha",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma pancada vertical cataclísmica no solo em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Destreza ou Força (CD da Relíquia): em falha, sofrem 10d8 de dano de Concussão, caem Caídos e são arremessados 4,5 metros (metade do dano e sem cair em sucesso)."
                }
              ]
            },
            {
              id: "clava_bastião",
              name: "Muralha do Titã",
              subtitle: "Cobertura Massiva ampliada, Aparar e resistência física",
              extraMasteries: ["Aparar"],
              chargeName: "Posturas Titânicas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Escudo de Tronco",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Aparar com a Clava Colossal. Ao ativar Cobertura Massiva ou Aparar, pode gastar 1 carga para ganhar Pontos de Vida Temporários iguais a 2 × seu Bônus de Proficiência e somar +1d10 à redução de dano de Aparar."
                }
              ],
              grau3Features: [
                {
                  name: "Bastião Ambulante",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver sob efeito da Cobertura Massiva da Clava Colossal, você tem Vantagem em TR de Força e Constituição contra efeitos que tentem empurrar ou derrubar você."
                }
              ],
              grau4Features: [
                {
                  name: "Contra-Impacto",
                  action: "Passiva",
                  desc:
                    "A redução de dano do Escudo de Tronco sobe para +2d10, e se um inimigo a até 3 m errar um ataque corpo a corpo em você enquanto estiver com Cobertura Massiva, você pode empurrá-lo 3 metros."
                }
              ],
              grau5Features: [
                {
                  name: "Fortaleza Inabalável",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você assume uma postura monumental: ganha Pontos de Vida Temporários iguais a 4 × seu nível, resistência a dano Cortante, Perfurante e de Concussão, e sua Cobertura Massiva permanece ativa sem gastar Reação."
                }
              ]
            },
            {
              id: "clava_trovao",
              name: "Clava da Tempestade Primordial",
              subtitle: "Impactos Trovejantes, Fogo ou Frio em ondas expansivas",
              elements: ["Trovejante", "Fogo", "Frio"],
              grau2ElementDie: "1d6",
              grau3ElementDie: "1d8",
              chargeName: "Ressonâncias",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estrondo Colossal",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Trovejante, Fogo ou Frio (+1d6 desse dano nos ataques). Ao acertar, pode gastar 1 carga para liberar uma explosão elemental em cone de 4,5 metros atrás do alvo: +2d8 desse elemento no alvo e TR de Constituição (CD da Relíquia) para metade nos demais."
                }
              ],
              grau3Features: [
                {
                  name: "Eco da Pancada",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d8. Inimigos atingidos pelo Estrondo Colossal perdem a Reação até o início do seu próximo turno."
                }
              ],
              grau4Features: [
                {
                  name: "Impacto Elemental Supremo",
                  action: "Passiva",
                  desc:
                    "O dano do Estrondo Colossal sobe para +3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Rugido do Céu e da Terra",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você esmaga o ar liberando uma onda elemental em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 9d10 de dano do seu elemento (metade em sucesso) e ficando Atordoados até o início do seu próximo turno em falha."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Clava Colossal (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Clava Colossal às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Peso que Quebra Tudo",
              action: "Passiva",
              desc:
                "Seus golpes com a Clava Colossal ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 2d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Clava Colossal (Lendária)",
          features: [
            {
              name: "Ápice do Gigante (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Cada ataque extra convertido pela propriedade Colossal passa a causar +1d12 + seu Bônus de Proficiência de dano extra, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. ESPADA COLOSSAL
       ======================================================================== */
    {
      id: "espada_colossal",
      flavor:
        "Uma lâmina larga como uma porta de castelo e mais alta que seu portador — forjada para partir hordas ao meio em um único arco inevitável.",
      evoAttrs: ["FOR", "CON", "DES"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Lâmina de Cerco (Incomum)",
          features: [
            {
              name: "Arco Demolidor",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Trespassar com a Espada Colossal mesmo sem possuir Maestria em Armas. O golpe extra de Trespassar pode atingir inimigos a até 3 metros do alvo original (em vez de 1,5 m) e causa o dobro do dano contra estruturas mundanas."
            },
            {
              name: "Escudo de Aço Largo",
              action: "Passiva",
              desc:
                "Quando você usar sua Reação para ativar Cobertura Massiva com a Espada Colossal, ela também reduz em 2 o dano de qualquer ataque à distância que mesmo assim acertar você."
            }
          ]
        },
        2: {
          title: "Grau II — Três Legendas da Espada Colossal (Rara)",
          features: [
            {
              name: "Peso da Lâmina Gigante",
              action: "Passiva",
              desc:
                "Cada único golpe da Espada Colossal carrega a força de um batalhão inteiro. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "espada_col_ceifa",
              name: "Ceifadora de Exércitos",
              subtitle: "Trespassar em cadeia, Garantido e domínio de hordas",
              extraMasteries: ["Garantido"],
              chargeName: "Varreduras Colossais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Varredura de Ferro",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Garantido (em armas Colossais, multiplica pelos ataques que teria!). Ao acertar seu golpe Colossal, pode gastar 1 carga para causar +1d12 Cortante extra e permitir que o golpe de Trespassar some seu modificador de Força completo ao dano."
                }
              ],
              grau3Features: [
                {
                  name: "Embale de Horda",
                  action: "Passiva",
                  desc:
                    "Sempre que você reduzir um inimigo a 0 PV com a Espada Colossal, você pode realizar um segundo ataque de Trespassar contra outro inimigo dentro do alcance (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Lâmina Imparável",
                  action: "Passiva",
                  desc:
                    "O dano da Varredura de Ferro sobe para +2d12 Cortante. Mesmo em erro, o dano da Maestria Garantido inclui o bônus numérico do Material da arma."
                }
              ],
              grau5Features: [
                {
                  name: "Corte que Parte a Terra",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você realiza um arco horizontal titânico em um cone de 6 metros. Todos os inimigos na área fazem TR de Destreza ou Força (CD da Relíquia): em falha, sofrem 10d8 de dano Cortante e são empurrados 4,5 metros (metade do dano em sucesso)."
                }
              ]
            },
            {
              id: "espada_col_tita",
              name: "Matadora de Dragões",
              subtitle: "Dano brutal em alvos Enormes/Imensos e Crítico colossal",
              extraMasteries: ["Crítico"],
              chargeName: "Golpes Titânicos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Talho de Colosso",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Crítico (19–20, cumulativa) com a Espada Colossal. Ao acertar uma criatura Grande ou maior, pode gastar 1 carga para causar +2d10 Cortante extra (sobe para +3d10 se o alvo for Enorme ou Imenso)."
                }
              ],
              grau3Features: [
                {
                  name: "Fúria Contra Gigantes",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Enormes ou Imensas, seus acertos críticos com a Espada Colossal adicionam +1d12 extra ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Ruptura de Escamas",
                  action: "Passiva",
                  desc:
                    "O dano do Talho de Colosso sobe para +3d10 (+4d10 contra Enormes+). Ao acertar um alvo com Vantagem, você ignora +1 de CA concedido por armadura natural."
                }
              ],
              grau5Features: [
                {
                  name: "Queda do Rei Dragão",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você salta e desce a Espada Colossal com força apocalíptica sobre uma criatura ao alcance. Faça um ataque com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 10d10 de dano Cortante (se o alvo for Enorme ou Imenso, soma +2d12 extras)."
                }
              ]
            },
            {
              id: "espada_col_elemental",
              name: "Lâmina do Eclipse Elemental",
              subtitle: "Fogo, Frio ou Energia em fendas gigantes no ar",
              elements: ["Fogo", "Frio", "Energia"],
              grau2ElementDie: "1d6",
              grau3ElementDie: "1d8",
              chargeName: "Fendas Elementais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Fenda de Energia",
                  action: "1 Carga (ao atacar)",
                  desc:
                    "Escolha Fogo, Frio ou Energia (+1d6 desse dano nos ataques). Ao atacar, pode gastar 1 carga para projetar um arco elemental em linha de 9 metros: +2d8 desse elemento no alvo principal e TR de Destreza (CD da Relíquia) para metade nos demais na linha."
                }
              ],
              grau3Features: [
                {
                  name: "Rastro Abrasador",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d8. O ataque extra de Trespassar causa automaticamente +1d6 do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Corte Planar",
                  action: "Passiva",
                  desc:
                    "O dano da Fenda de Energia sobe para +3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Onda do Eclipse",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você libera uma fenda colossal em uma linha de 18 metros de comprimento por 3 metros de largura. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 de dano do seu elemento (Fogo, Frio ou Energia) em falha (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Espada Colossal (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Espada Colossal às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Lâmina Sem Limites",
              action: "Passiva",
              desc:
                "Seus golpes com a Espada Colossal ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 2d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Espada Colossal (Lendária)",
          features: [
            {
              name: "Ápice do Colosso (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Cada ataque extra convertido pela propriedade Colossal passa a causar +1d12 + seu Bônus de Proficiência de dano extra, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. MACHADO COLOSSAL
       ======================================================================== */
    {
      id: "machado_colossal",
      flavor:
        "Lâmina em crescente monstruosa equilibrada em um cabo do tamanho de uma lança — feita para decapitar gigantes e fender o solo com críticos cataclísmicos.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Fio da Execução (Incomum)",
          features: [
            {
              name: "Crítico Colossal",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Crítico (19–20, cumulativa) com o Machado Colossal mesmo sem possuir Maestria em Armas. Em acertos críticos, você pode rolar novamente um resultado 1 ou 2 em um dos dados de dano."
            },
            {
              name: "Guarda de Meia-Lua",
              action: "Passiva",
              desc:
                "O dano contra estruturas mundanas é dobrado. Ao usar Cobertura Massiva, o inimigo que errar um ataque corpo a corpo contra você antes do início do seu próximo turno fica sob efeito de Drenar."
            }
          ]
        },
        2: {
          title: "Grau II — Três Fúrias do Machado Colossal (Rara)",
          features: [
            {
              name: "Fúria de Aço",
              action: "Passiva",
              desc:
                "O Machado Colossal recompensa quem aposta tudo em um único golpe devastador. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "machado_col_decapitador",
              name: "Lâmina do Decapitador",
              subtitle: "Críticos massivos, Sangramento severo e execução",
              extraMasteries: ["Sangramento"],
              chargeName: "Fúria Rubra",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Talho de Execução",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Sangramento com o Machado Colossal. Ao acertar seu golpe Colossal, pode gastar 1 carga para causar +1d12 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Êxtase da Batalha",
                  action: "Passiva",
                  desc:
                    "Ao confirmar um acerto crítico com o Machado Colossal, você adiciona +1d12 extra ao dano e ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Sede de Gigantes",
                  action: "Passiva",
                  desc:
                    "O dano do Talho de Execução sobe para +2d12 Cortante (ou +3d12 contra alvos Ensanguentados)."
                }
              ],
              grau5Features: [
                {
                  name: "Guilhotina do Titã",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere o corte mais brutal da história contra uma criatura ao alcance. Faça um ataque com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 10d10 Cortante e aplica Hemorragia severa (3d6/turno; TR no fim do turno encerra)."
                }
              ]
            },
            {
              id: "machado_col_varredura",
              name: "Fúria do Redemoinho",
              subtitle: "Trespassar amplo, Empurrar e limpeza de campo",
              extraMasteries: ["Trespassar", "Empurrar"],
              chargeName: "Giros Pesados",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Giro de Lenhador",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Empurrar (4,5 m!) com o Machado Colossal. Ao acertar, pode gastar 1 carga para causar +1d12 Cortante extra e permitir que Trespassar atinja um inimigo a até 3 metros do alvo original."
                }
              ],
              grau3Features: [
                {
                  name: "Força Centrífuga",
                  action: "Passiva",
                  desc:
                    "Ao ativar Trespassar com o Machado Colossal, você soma seu modificador de Força completo ao dano do segundo ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Vendaval de Ferro",
                  action: "Passiva",
                  desc:
                    "O dano do Giro de Lenhador sobe para +2d12 Cortante. Inimigos empurrados que baterem em paredes ou aliados sofrem +1d8 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Ciclone do Machado Ancestral",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira o Machado Colossal atingindo todos os inimigos em uma Emanação de 4,5 metros. Todos fazem TR de Força (CD da Relíquia): em falha, sofrem 9d10 de dano Cortante e são empurrados 4,5 metros (metade do dano em sucesso)."
                }
              ]
            },
            {
              id: "machado_col_trovao",
              name: "Machado do Trovão",
              subtitle: "Elétrico, Trovejante ou Fogo em descargas massivas",
              elements: ["Elétrico", "Trovejante", "Fogo"],
              grau2ElementDie: "1d6",
              grau3ElementDie: "1d8",
              chargeName: "Tempestades",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Impacto Fulminante",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico, Trovejante ou Fogo (+1d6 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d8 desse elemento em uma explosão de 3 metros ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Trovão no Aço",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d8. Em acertos críticos, os inimigos a até 3 metros do alvo sofrem dano igual ao seu Bônus de Proficiência do elemento escolhido."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria Elemental",
                  action: "Passiva",
                  desc:
                    "O dano do Impacto Fulminante sobe para +3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Descida do Raio Ancestral",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você ergue o machado ao céu e desce um raio colossal em uma Emanação de 6 metros centrada no alvo. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 de dano do seu elemento (metade em sucesso) e ficando Atordoados até o início do seu próximo turno em falha."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Machado Colossal (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Machado Colossal às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Lâmina Indestrutível",
              action: "Passiva",
              desc:
                "Seus golpes com o Machado Colossal ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 2d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Machado Colossal (Lendária)",
          features: [
            {
              name: "Ápice da Execução (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Cada ataque extra convertido pela propriedade Colossal passa a causar +1d12 + seu Bônus de Proficiência de dano extra, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. MARTELO COLOSSAL
       ======================================================================== */
    {
      id: "martelo_colossal",
      flavor:
        "Bloco maciço de metal ou pedra talhada acoplado a uma haste reforçada — esmaga armaduras, derruba muros e deixa o oponente sem fôlego para revidar.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Peso de Fornalha (Incomum)",
          features: [
            {
              name: "Impacto Esmagador",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com o Martelo Colossal mesmo sem possuir Maestria em Armas. Seu golpe causa o dobro do dano contra estruturas, portas e escudos mundanos."
            },
            {
              name: "Escudo de Bigorna",
              action: "Passiva",
              desc:
                "Enquanto estiver sob efeito da Cobertura Massiva do Martelo Colossal, o atacante que acertar você em corpo a corpo sofre dano de Concussão igual ao seu Bônus de Proficiência pelo ricochete no metal."
            }
          ]
        },
        2: {
          title: "Grau II — Três Obras do Martelo Colossal (Rara)",
          features: [
            {
              name: "Martelada Soberana",
              action: "Passiva",
              desc:
                "O Martelo Colossal não apenas fere: ele esmaga a vontade e a defesa de quem o enfrenta. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "martelo_col_demolidor",
              name: "Demolidor de Fortalezas",
              subtitle: "Derrubar, redução de CA e dano dobrado em Constructos/blindados",
              extraMasteries: ["Derrubar", "Empurrar"],
              chargeName: "Pancadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Quebra-Placas",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Empurrar (4,5 m!) com o Martelo Colossal. Ao acertar, pode gastar 1 carga para causar +1d12 de Concussão extra e reduzir a CA do alvo em −2 até o final do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Impacto Interno",
                  action: "Passiva",
                  desc:
                    "Contra Constructos ou criaturas usando armadura pesada, seus golpes com o Martelo Colossal causam +1d6 de dano de Concussão extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Ruína da Blindagem",
                  action: "Passiva",
                  desc:
                    "O dano do Quebra-Placas sobe para +2d12 de Concussão e o alvo cai Caído automaticamente se for Grande ou menor e falhar no TR de Força."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença do Demolidor",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma marretada vertical titânica em uma criatura ao alcance. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 10d10 de Concussão, derruba o alvo Caído e reduz a CA dele em −3 até o fim do seu próximo turno."
                }
              ]
            },
            {
              id: "martelo_col_forja",
              name: "Martelo do Vulcão",
              subtitle: "Fogo, Trovejante ou Radiante em erupções de impacto",
              elements: ["Fogo", "Trovejante", "Radiante"],
              grau2ElementDie: "1d6",
              grau3ElementDie: "1d8",
              chargeName: "Erupções",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Faísca da Bigorna",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Radiante (+1d6 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d8 desse elemento em uma explosão de 3 metros ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Calor da Forja",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d8. Sempre que usar Drenar com sucesso, o alvo também sofre dano igual ao seu Bônus de Proficiência do elemento escolhido."
                }
              ],
              grau4Features: [
                {
                  name: "Bigorna Incandescente",
                  action: "Passiva",
                  desc:
                    "O dano da Faísca da Bigorna sobe para +3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Martelada do Vulcão Ancião",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você golpeia o solo liberando uma explosão vulcânica/divina em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 10d8 de dano do seu elemento (metade em sucesso) e ficando Atordoados até o início do seu próximo turno em falha."
                }
              ]
            },
            {
              id: "martelo_col_bastiao",
              name: "Guardião da Bigorna",
              subtitle: "Garantido, Aparar e resistência sobrenatural",
              extraMasteries: ["Garantido", "Aparar"],
              chargeName: "Vigor de Ferro",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Muralha de Metal",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Garantido e Aparar com o Martelo Colossal. Ao usar Aparar, pode gastar 1 carga para somar +1d10 à redução de dano e ganhar Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
                }
              ],
              grau3Features: [
                {
                  name: "Inabalável",
                  action: "Passiva",
                  desc:
                    "Enquanto empunhar o Martelo Colossal, você tem Vantagem em TR contra ser empurrado, derrubado ou desarmado."
                }
              ],
              grau4Features: [
                {
                  name: "Retaliação de Bigorna",
                  action: "Passiva",
                  desc:
                    "A redução de dano de Muralha de Metal sobe para +2d10, e mesmo se errar o ataque, o dano da Maestria Garantido soma o bônus numérico do Material."
                }
              ],
              grau5Features: [
                {
                  name: "Colosso de Ferro Vivo",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha Pontos de Vida Temporários iguais a 4 × seu nível, resistência a dano Cortante, Perfurante e de Concussão, e sua Cobertura Massiva fica ativa sem gastar Reação."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Martelo Colossal (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Martelo Colossal às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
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
                "Seus golpes com o Martelo Colossal ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 2d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Martelo Colossal (Lendária)",
          features: [
            {
              name: "Ápice do Esmagador (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Cada ataque extra convertido pela propriedade Colossal passa a causar +1d12 + seu Bônus de Proficiência de dano extra, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. SHURIKEN GIGANTE
       ======================================================================== */
    {
      id: "shuriken_gigante",
      flavor:
        "Estrela de aço descomunal com lâminas do tamanho de espadas — gira pelos ares cortando formações inteiras antes de retornar à mão do portador.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Asa Cortante (Incomum)",
          features: [
            {
              name: "Giro de Retorno",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Trespassar com a Shuriken Gigante mesmo sem possuir Maestria em Armas. Sempre que você arremessá-la, ela retorna automaticamente à sua mão no final do ataque (acertando ou errando)."
            },
            {
              name: "Curva Aerodinâmica",
              action: "Passiva",
              desc:
                "A Shuriken Gigante ignora Meia e Três-Quartos de Cobertura (pela propriedade Retorno) e o alcance normal de arremesso sobe para 12 metros (longo 24 metros)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ventos da Shuriken Gigante (Rara)",
          features: [
            {
              name: "Trajetória Mortal",
              action: "Passiva",
              desc:
                "Uma estrela de aço desse porte transforma o céu em um campo de corte. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "shuriken_gig_ricochete",
              name: "Estrela do Ricochete",
              subtitle: "Trespassar de longo alcance, Estender e múltiplos alvos",
              extraMasteries: ["Estender", "Afligir"],
              chargeName: "Ricochetes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Giro Perfurante",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 24 m!) e Afligir. Ao acertar um arremesso, pode gastar 1 carga para causar +1d12 Cortante extra e fazer a estrela atravessar até 2 inimigos adicionais a até 6 metros atrás do alvo (nova rolagem de ataque sem mod. no dano)."
                }
              ],
              grau3Features: [
                {
                  name: "Asa Implacável",
                  action: "Passiva",
                  desc:
                    "Ao ativar Trespassar à distância com a Shuriken Gigante, você soma seu modificador de atributo completo ao dano do segundo alvo."
                }
              ],
              grau4Features: [
                {
                  name: "Órbita Mortal",
                  action: "Passiva",
                  desc:
                    "O dano do Giro Perfurante sobe para +2d12 Cortante e a estrela retorna deixando um rastro de vento que impõe Desvantagem no próximo ataque do alvo principal."
                }
              ],
              grau5Features: [
                {
                  name: "Vendaval da Estrela Imperial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança a Shuriken Gigante em uma linha de 24 metros de comprimento por 3 metros de largura, fazendo-a voltar pelo mesmo trajeto. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d10 de dano Cortante em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "shuriken_gig_elemental",
              name: "Estrela do Vento Elemental",
              subtitle: "Elétrico, Fogo ou Trovejante em espirais explosivas",
              elements: ["Elétrico", "Fogo", "Trovejante"],
              grau2ElementDie: "1d6",
              grau3ElementDie: "1d8",
              chargeName: "Espirais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Disco Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico, Fogo ou Trovejante (+1d6 desse dano nos ataques). Ao acertar, pode gastar 1 carga para detonar uma onda em 3 metros ao redor do alvo: +2d8 desse elemento no alvo e TR de Destreza (CD da Relíquia) para metade nos adjacentes."
                }
              ],
              grau3Features: [
                {
                  name: "Turbulência",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d8. Inimigos atingidos pelo Disco Elemental perdem a Reação até o início do seu próximo turno."
                }
              ],
              grau4Features: [
                {
                  name: "Disco Solar / Voltaico",
                  action: "Passiva",
                  desc:
                    "O dano do Disco Elemental sobe para +3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Supernova Giratória",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa a Shuriken Gigante até um ponto a até 24 metros onde ela explode em uma esfera de 6 metros de raio. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "shuriken_gig_sombra",
              name: "Estrela das Sombras",
              subtitle: "Crítico expandido, Sangramento e teleporte de troca",
              extraMasteries: ["Crítico", "Sangramento"],
              chargeName: "Sombras Giratórias",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Corte de Sombra",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Sangramento com a Shuriken Gigante. Ao acertar, pode gastar 1 carga para causar +1d10 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Troca de Estrela",
                  action: "Passiva",
                  desc:
                    "Uma vez por turno, após arremessar a Shuriken Gigante, você pode gastar 1 carga como Ação Bônus para se teletransportar para o espaço em que ela atingiu o alvo (até 18 m)."
                }
              ],
              grau4Features: [
                {
                  name: "Lâmina Sombria",
                  action: "Passiva",
                  desc:
                    "O dano do Corte de Sombra sobe para +2d10 Cortante. Em penumbra ou escuridão, você tem Vantagem no primeiro ataque do combate com a Shuriken Gigante."
                }
              ],
              grau5Features: [
                {
                  name: "Eclipse Giratório",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desaparece e lança a Shuriken Gigante em uma criatura a até 24 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 9d10 Cortante e aplica Hemorragia severa (3d6/turno)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Shuriken Gigante (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Shuriken Gigante às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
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
                "Seus golpes com a Shuriken Gigante ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 2d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Shuriken Gigante (Lendária)",
          features: [
            {
              name: "Ápice do Arremesso Colossal (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Cada ataque extra convertido pela propriedade Colossal passa a causar +1d12 + seu Bônus de Proficiência de dano extra, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       6. ARCO COLOSSAL
       ======================================================================== */
    {
      id: "arco_colossal",
      flavor:
        "Um arco monumental construído para disparar flechas do tamanho de lanças — cada disparo atravessa filas inteiras de soldados como um raio de madeira e aço.",
      evoAttrs: ["FOR", "DES"],
      dcAttrs: ["FOR", "DES", "SAB"],
      graus: {
        1: {
          title: "Grau I — Tensão Titânica (Incomum)",
          features: [
            {
              name: "Flecha de Lança",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Trespassar com o Arco Colossal mesmo sem possuir Maestria em Armas (atinge inimigos até 6 m atrás do alvo original em armas à distância Colossais). Você pode usar Força ou Destreza no ataque e dano (propriedade Tensão)."
            },
            {
              name: "Impacto Perfurante",
              action: "Passiva",
              desc:
                "Seus disparos com o Arco Colossal causam o dobro do dano contra estruturas, portas e escudos mundanos."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes do Arco Colossal (Rara)",
          features: [
            {
              name: "Puxada de Gigante",
              action: "Passiva",
              desc:
                "A corda de tensão monumental transforma uma única flecha em um projétil de cerco. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "arco_col_perfura",
              name: "Arco Mata-Dragões",
              subtitle: "Estender, perfurar armaduras e dano massivo em Enormes+",
              extraMasteries: ["Estender", "Crítico"],
              chargeName: "Flechas de Cerco",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro de Artilharia",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal vira 120 m sem desvantagem!) e Crítico (19–20, cumulativa). Ao acertar, pode gastar 1 carga para causar +2d10 Perfurante extra (sobe para +3d10 se o alvo for Enorme ou Imenso)."
                }
              ],
              grau3Features: [
                {
                  name: "Perfuração em Linha",
                  action: "Passiva",
                  desc:
                    "Ao ativar Trespassar com o Arco Colossal, você soma seu modificador de atributo completo ao dano do segundo alvo atingido atrás do primeiro."
                }
              ],
              grau4Features: [
                {
                  name: "Rompe-Escamas",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro de Artilharia sobe para +3d10 (+4d10 contra Enormes+). Seus tiros ignoram Meia Cobertura."
                }
              ],
              grau5Features: [
                {
                  name: "Flecha do Horizonte Partido",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma flecha titânica em uma linha de 36 metros de comprimento por 1,5 m de largura. Todos os inimigos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 de dano Perfurante em falha (metade em sucesso). Alvos Enormes ou Imensos fazem o TR com Desvantagem."
                }
              ]
            },
            {
              id: "arco_col_empurrao",
              name: "Arco do Impacto",
              subtitle: "Empurrar, Derrubar e pregar inimigos ao solo",
              extraMasteries: ["Empurrar", "Derrubar"],
              chargeName: "Tiros Pesados",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Flecha de Aríete",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Empurrar (4,5 m!) e Derrubar com o Arco Colossal. Ao acertar, pode gastar 1 carga para causar +1d12 Perfurante extra e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído e é empurrado 4,5 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Imobilizar na Parede",
                  action: "Passiva",
                  desc:
                    "Se um inimigo empurrado por você colidir com uma parede ou obstáculo, sofre +1d8 de dano de Concussão adicional."
                }
              ],
              grau4Features: [
                {
                  name: "Rajada de Vento",
                  action: "Passiva",
                  desc:
                    "O dano da Flecha de Aríete sobe para +2d12 Perfurante e o empurrão aumenta para 6 metros."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva de Estacas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma flecha colossal que se divide no ar em uma área de 6 metros de raio a até 120 metros. Todos os inimigos na área fazem TR de Força ou Destreza (CD da Relíquia): em falha, sofrem 9d10 de dano Perfurante, caem Caídos e têm velocidade reduzida a 0 até o fim do turno deles."
                }
              ]
            },
            {
              id: "arco_col_elemental",
              name: "Arco das Estrelas Elementais",
              subtitle: "Fogo, Elétrico ou Frio em flechas explosivas",
              elements: ["Fogo", "Elétrico", "Frio"],
              grau2ElementDie: "1d6",
              grau3ElementDie: "1d8",
              chargeName: "Flechas Arcanas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Ponta Detonadora",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Elétrico ou Frio (+1d6 desse dano nos ataques). Ao acertar, pode gastar 1 carga para detonar uma esfera de 3 metros ao redor do alvo: +2d8 desse elemento no alvo e TR de Destreza (CD da Relíquia) para metade nos adjacentes."
                }
              ],
              grau3Features: [
                {
                  name: "Rastro Celestial",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d8. O ataque extra de Trespassar causa automaticamente +1d6 do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Flecha Meteórica",
                  action: "Passiva",
                  desc:
                    "O dano da Ponta Detonadora sobe para +3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Flecha do Cataclismo",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma única flecha colossal incandescente em um ponto a até 120 metros que explode em uma esfera de 6 metros de raio. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Arco Colossal (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Arco Colossal às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Corda Implacável",
              action: "Passiva",
              desc:
                "Seus tiros com o Arco Colossal ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 2d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Arco Colossal (Lendária)",
          features: [
            {
              name: "Ápice do Arqueiro Titã (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Cada ataque extra convertido pela propriedade Colossal passa a causar +1d12 + seu Bônus de Proficiência de dano extra, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       7. BESTA COLOSSAL
       ======================================================================== */
    {
      id: "besta_colossal",
      flavor:
        "Uma balista portátil montada em uma coronha gigantesca — seu disparo único atravessa escudos, empurra monstros gigantes e treme a mão de quem segura o gatilho.",
      evoAttrs: ["DES", "FOR"],
      dcAttrs: ["DES", "FOR", "INT"],
      graus: {
        1: {
          title: "Grau I — Gatilho de Balista (Incomum)",
          features: [
            {
              name: "Recuo Monumental",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Empurrar (4,5 m em armas Colossais!) com a Besta Colossal mesmo sem possuir Maestria em Armas. Você pode usar Força ou Destreza no ataque e dano (propriedade Tensão)."
            },
            {
              name: "Força de Cerco",
              action: "Passiva",
              desc:
                "Seus disparos com a Besta Colossal causam o dobro do dano contra estruturas, portas e escudos mundanos."
            }
          ]
        },
        2: {
          title: "Grau II — Três Mecanismos da Besta Colossal (Rara)",
          features: [
            {
              name: "Engenharia de Gigante",
              action: "Passiva",
              desc:
                "A Besta Colossal une precisão mecânica a poder de fogo de artilharia. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "besta_col_balista",
              name: "Balista Quebra-Muros",
              subtitle: "Trespassar em linha, Derrubar e dano brutal em estruturas",
              extraMasteries: ["Trespassar", "Derrubar"],
              chargeName: "Virotes de Cerco",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virote Perfurador",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar (atinge até 6 m atrás!) e Derrubar com a Besta Colossal. Ao acertar, pode gastar 1 carga para causar +1d12 Perfurante extra e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Recarga Rápida",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver parado sem se mover no turno, você recebe +2 nas jogadas de dano com a Besta Colossal (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Impacto de Muralha",
                  action: "Passiva",
                  desc:
                    "O dano do Virote Perfurante sobe para +2d12 Perfurante e o empurrão da Maestria Empurrar sobe para 6 metros."
                }
              ],
              grau5Features: [
                {
                  name: "Disparo da Balista Real",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um virote gigantesco em uma linha de 36 metros de comprimento por 1,5 m de largura. Todos os inimigos na linha fazem TR de Força (CD da Relíquia): em falha, sofrem 10d8 de dano Perfurante, caem Caídos e são empurrados 6 metros (metade em sucesso)."
                }
              ]
            },
            {
              id: "besta_col_sniper",
              name: "Besta de Precisão Extrema",
              subtitle: "Estender, Crítico e eliminar alvos blindados",
              extraMasteries: ["Estender", "Crítico"],
              chargeName: "Miras de Aço",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro de Franco-Atirador",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal vira 120 m!) e Crítico (19–20, cumulativa). Ao acertar, pode gastar 1 carga para causar +2d10 Perfurante extra e ignorar Meia e Três-Quartos de Cobertura."
                }
              ],
              grau3Features: [
                {
                  name: "Mira Fria",
                  action: "Passiva",
                  desc:
                    "Ao atacar uma criatura que esteja a mais de 18 metros de distância, você soma +2 nas jogadas de dano (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Perfurar Aço",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro de Franco-Atirador sobe para +3d10 Perfurante. Ao confirmar um crítico, você recupera 1 carga de Miras de Aço."
                }
              ],
              grau5Features: [
                {
                  name: "O Único Tiro Perfeito",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você prende a respiração e dispara um único virote cirúrgico a até 120 metros. Faça um ataque com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 10d10 de dano Perfurante e reduz a CA do alvo em −2 até o fim do seu próximo turno."
                }
              ]
            },
            {
              id: "besta_col_elemental",
              name: "Balista de Energia",
              subtitle: "Virotes de Fogo, Elétrico ou Energia com explosão em área",
              elements: ["Fogo", "Elétrico", "Energia"],
              grau2ElementDie: "1d6",
              grau3ElementDie: "1d8",
              chargeName: "Cargas Arcanas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virote Explosivo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Elétrico ou Energia (+1d6 desse dano nos ataques). Ao acertar, pode gastar 1 carga para detonar uma esfera de 3 metros ao redor do alvo: +2d8 desse elemento no alvo e TR de Destreza (CD da Relíquia) para metade nos adjacentes."
                }
              ],
              grau3Features: [
                {
                  name: "Câmara Carregada",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d8. Inimigos empurrados pela Maestria Empurrar sofrem +1d4 do seu elemento se colidirem com um obstáculo."
                }
              ],
              grau4Features: [
                {
                  name: "Artilharia Elemental",
                  action: "Passiva",
                  desc:
                    "O dano do Virote Explosivo sobe para +3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Canhão da Balista Arcana",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um virote sobrecarregado em um ponto a até 120 metros que explode em uma esfera de 6 metros de raio. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Besta Colossal (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Besta Colossal às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Tensão Imparável",
              action: "Passiva",
              desc:
                "Seus tiros com a Besta Colossal ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 2d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Besta Colossal (Lendária)",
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
    }
  ]);
})(window);