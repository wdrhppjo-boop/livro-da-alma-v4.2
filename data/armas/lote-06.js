/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 06: ESPADAS II (DUELO & PRECISÃO)
   Arquivo: data/armas/lote-06.js
   Armas incluídas (5):
     1. Lâmina Gêmea (Marcial • Cortante   • Duas Mãos, Acuidade, Duplo • Maestria: Ágil)
     2. Falchion     (Marcial • Cortante   • Acuidade • Maestria: Garantido)
     3. Rapieira     (Marcial • Perfurante • Acuidade • Maestria: Afligir)
     4. Estoc        (Marcial • Perfurante • Acuidade • Maestria: Drenar)
     5. Katana       (Marcial • Cortante   • Acuidade, Versátil (1d10) • Maestria: Afligir)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-06.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 06 — Espadas II", [
    /* ========================================================================
       1. LÂMINA GÊMEA
       ======================================================================== */
    {
      id: "lamina_gemea",
      flavor:
        "Duas lâminas opostas unidas por uma empunhadura central equilibrada — feita para quem transforma cada giro do corpo em uma tempestade contínua de aço.",
      evoAttrs: ["DES", "FOR", "CAR"],
      dcAttrs: ["DES", "FOR", "CAR"],
      graus: {
        1: {
          title: "Grau I — Eixo das Duas Pontas (Incomum)",
          features: [
            {
              name: "Harmonia Dupla",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Ágil com a Lâmina Gêmea mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e ao realizar o ataque extra da propriedade Duplo / Maestria Ágil você pode somar metade do seu modificador de atributo (arredondado para cima) ao dano."
            },
            {
              name: "Guarda Giratória",
              action: "Passiva",
              desc:
                "Enquanto empunhar a Lâmina Gêmea com as duas mãos e não estiver Incapacitado, você recebe +1 na CA contra ataques corpo a corpo."
            }
          ]
        },
        2: {
          title: "Grau II — Três Danças da Lâmina Gêmea (Rara)",
          features: [
            {
              name: "Giro Perpétuo",
              action: "Passiva",
              desc:
                "Cada ponta alimenta o embalo da outra sem jamais interromper o ritmo do combate. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "gemea_turbilhao",
              name: "Turbilhão das Duas Pontas",
              subtitle: "Ataques extras, Trespassar em leque e mobilidade contínua",
              extraMasteries: ["Trespassar"],
              chargeName: "Giros de Aço",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Giro Cortante",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Trespassar com a Lâmina Gêmea. Ao acertar um ataque, pode gastar 1 carga para causar +1d8 de dano Cortante extra e mover-se até 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Embale Contínuo",
                  action: "Passiva",
                  desc:
                    "O ataque extra da propriedade Duplo / Maestria Ágil passa a somar seu modificador de atributo completo ao dano, e ao acertar dois ataques no mesmo turno seu deslocamento aumenta em +3 metros."
                }
              ],
              grau4Features: [
                {
                  name: "Tempestade de Duas Lâminas",
                  action: "Passiva",
                  desc:
                    "O dano do Giro Cortante sobe para +2d8 Cortante. Além disso, o bônus da Guarda Giratória sobe para +2 na CA contra ataques corpo a corpo."
                }
              ],
              grau5Features: [
                {
                  name: "Vórtice do Mestre da Lâmina Gêmea",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a Lâmina Gêmea criando uma Emanação de 3 metros ao seu redor. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia): em falha, sofrem 8d10 de dano Cortante e perdem a Reação até o início do seu próximo turno (metade do dano em sucesso)."
                }
              ]
            },
            {
              id: "gemea_elemental",
              name: "Lâminas do Yin-Yang Elemental",
              subtitle: "Fogo, Frio ou Elétrico alternando entre as extremidades",
              elements: ["Fogo", "Frio", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Descargas Duplas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Ponta Polarizada",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Frio ou Elétrico (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento em uma explosão curta de 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Ressonância Oposta",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você acertar dois ataques no mesmo turno com a Lâmina Gêmea, o segundo golpe causa +1d6 adicional do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Sobrecarga Elemental",
                  action: "Passiva",
                  desc:
                    "O dano da Ponta Polarizada sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Nova das Duas Extremidades",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você cruza e crava ambas as pontas no chão, disparando uma onda elemental em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso) e ficando empurrados 3 metros em falha."
                }
              ]
            },
            {
              id: "gemea_duelo",
              name: "Sentinela da Guarda Gêmea",
              subtitle: "Aparar, Defletir e contra-ataques rápidos em rotação",
              extraMasteries: ["Aparar", "Defletir"],
              overrideDcAttrs: ["DES", "CAR"],
              chargeName: "Posturas Rotativas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Muralha de Duas Lâminas",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Defletir com a Lâmina Gêmea. Ao usar Aparar ou Defletir, pode gastar 1 carga para somar +1d8 à redução de dano (ou +2 extras na CA) e desferir um corte rápido causando 1d8 + modificador se o atacante estiver a 1,5 m."
                }
              ],
              grau3Features: [
                {
                  name: "Contra-Giro",
                  action: "Passiva",
                  desc:
                    "Quando você usar Aparar com sucesso, seu próximo ataque com a Lâmina Gêmea contra o atacante antes do fim do seu próximo turno tem Vantagem."
                }
              ],
              grau4Features: [
                {
                  name: "Escudo Giratório",
                  action: "Passiva",
                  desc:
                    "O dano do contra-ataque de Muralha de Duas Lâminas sobe para 2d8 + modificador. Além disso, a Guarda Giratória passa a valer contra ataques à distância também."
                }
              ],
              grau5Features: [
                {
                  name: "Égide do Furacão de Aço",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você gira a Lâmina Gêmea em velocidade defensiva perfeita: ganha +2 na CA, uma Reação extra por rodada exclusiva para Aparar ou Defletir, e todo inimigo que errar um ataque corpo a corpo em você sofre 2d6 de dano Cortante automaticamente."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Lâmina Gêmea (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Lâmina Gêmea às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Duplo Fio Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com a Lâmina Gêmea ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado de dano base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Lâmina Gêmea Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Eixo Duplo (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Sempre que você usar o ataque extra da propriedade Duplo / Maestria Ágil com a Lâmina Gêmea, pode desferir esse golpe contra um alvo diferente com +1d8 de dano Cortante extra, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. FALCHION
       ======================================================================== */
    {
      id: "falchion",
      flavor:
        "Espada larga de gume único e ponta pesada — combina a elegância de uma lâmina ágil com cortes implacáveis que punem até a menor falha defensiva.",
      evoAttrs: ["DES", "FOR", "CON"],
      dcAttrs: ["DES", "FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Gume Implacável (Incomum)",
          features: [
            {
              name: "Corte de Raspão",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Garantido com o Falchion mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d10, e o dano mínimo da Maestria Garantido recebe +1 adicional."
            },
            {
              name: "Peso na Ponta",
              action: "Passiva",
              desc:
                "Ao acertar um ataque com o Falchion contra uma criatura que esteja usando armadura ou cobertura, você recebe +1 nas jogadas de dano (1x por turno)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes do Falchion (Rara)",
          features: [
            {
              name: "Lâmina de Corte Certeiro",
              action: "Passiva",
              desc:
                "A curva pesada da ponta atravessa defesas e garante que cada movimento deixe sua marca. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "falchion_executor",
              name: "Lâmina do Executor",
              subtitle: "Crítico expandido, Sangramento e fúria contra Ensanguentados",
              extraMasteries: ["Crítico", "Sangramento"],
              chargeName: "Golpes Brutais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Talho Profundo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Sangramento com o Falchion. Ao acertar, pode gastar 1 carga para causar +1d10 de dano Cortante extra e forçar TR de Constituição (CD da Relíquia) ou o alvo sofre Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Punição da Ferida",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Ensanguentadas ou sob Hemorragia, seus ataques com o Falchion causam +1d6 de dano Cortante extra (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Corte Inevitável",
                  action: "Passiva",
                  desc:
                    "O dano do Talho Profundo sobe para +2d10 Cortante. Além disso, o dano da Maestria Garantido passa a incluir o bônus numérico do Material do seu Falchion."
                }
              ],
              grau5Features: [
                {
                  name: "Guilhotina do Falchion",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere um talho descendente absoluto em uma criatura a 1,5 m. Faça um ataque com Vantagem e margem de crítico expandida em +2 neste golpe: em acerto, causa o dano da arma + 8d10 de dano Cortante (em erro, ainda causa metade do dano extra pela força da Maestria Garantido)."
                }
              ]
            },
            {
              id: "falchion_chama",
              name: "Falchion da Forja Viva",
              subtitle: "Fogo, Trovejante ou Ácido que rasga armaduras",
              elements: ["Fogo", "Trovejante", "Ácido"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Brasas da Ponta",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arco Abrasador",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Ácido (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para liberar uma onda em cone de 3 metros atrás do alvo: +2d6 desse elemento no alvo e 1d6 nos demais inimigos no cone."
                }
              ],
              grau3Features: [
                {
                  name: "Gume Derretedor",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Mesmo quando você errar um ataque com o Falchion, o dano da Maestria Garantido é somado a +2 de dano do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria Térmica",
                  action: "Passiva",
                  desc:
                    "O dano do Arco Abrasador sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Onda da Fornalha",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você varre o ar liberando uma onda elemental em cone de 9 metros. Todos os inimigos no cone fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso) e perdendo a Reação até o início do seu próximo turno em falha."
                }
              ]
            },
            {
              id: "falchion_vanguarda",
              name: "Falchion da Vanguarda",
              subtitle: "Trespassar em arco, Derrubar e pressão de linha de frente",
              extraMasteries: ["Trespassar", "Derrubar"],
              chargeName: "Varreduras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Varredura de Falchion",
                  action: "1 Carga (ao atacar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Derrubar com o Falchion. Ao acertar, pode gastar 1 carga para causar +1d8 Cortante extra e forçar o alvo (Grande ou menor) a fazer TR de Força (CD da Relíquia) ou cair Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Embale de Linha de Frente",
                  action: "Passiva",
                  desc:
                    "Ao ativar a Maestria Trespassar com o Falchion, você soma seu modificador de atributo completo ao dano do segundo ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Gume Pesado",
                  action: "Passiva",
                  desc:
                    "O dano da Varredura de Falchion sobe para +2d8 Cortante. Inimigos Caídos que forem acertados por você perdem a Reação até o fim do turno deles."
                }
              ],
              grau5Features: [
                {
                  name: "Ciclone da Vanguarda",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você realiza um giro demolidor atingindo todos os inimigos em uma Emanação de 3 metros ao seu redor. Cada alvo faz TR de Força ou Destreza (CD da Relíquia): em falha, sofre 8d10 de dano Cortante e cai Caído (metade do dano e sem cair em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Falchion (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Falchion à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Corte Imparável",
              action: "Passiva",
              desc:
                "Seus golpes com o Falchion ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d12."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Falchion Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Gume Certeiro (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). O dano da Maestria Garantido com o Falchion passa a ser igual ao dobro do seu modificador de atributo, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. RAPIEIRA
       ======================================================================== */
    {
      id: "rapieira",
      flavor:
        "Espada longa e esbelta de guarda elaborada — ícone dos duelistas da nobreza, feita para estocadas fulminantes que encontram a menor brecha na defesa inimiga.",
      evoAttrs: ["DES", "CAR", "INT"],
      dcAttrs: ["DES", "CAR", "INT"],
      graus: {
        1: {
          title: "Grau I — Ponta do Duelista (Incomum)",
          features: [
            {
              name: "Elegância Letal",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com a Rapieira mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e você recebe +1 em testes de Iniciativa enquanto estiver carregando a Rapieira."
            },
            {
              name: "Estocada Finta",
              action: "Passiva",
              desc:
                "Quando você acertar um ataque com Vantagem (inclusive pela Maestria Afligir), soma +2 ao dano (1x por turno)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Escolas da Rapieira (Rara)",
          features: [
            {
              name: "Arte da Esgrima",
              action: "Passiva",
              desc:
                "A ponta da Rapieira dança diante dos olhos do oponente antes de atravessar sua guarda. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "rapieira_duelista",
              name: "Mestre da Esgrima Clássica",
              subtitle: "Aparar, Desarmar, contra-estocadas e domínio 1x1",
              extraMasteries: ["Aparar", "Desarmar"],
              chargeName: "Pontos de Duelo",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Riposte Precisa",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Desarmar com a Rapieira. Quando usar Aparar ou um inimigo a 1,5 m errar um ataque corpo a corpo em você, gaste 1 carga para contra-atacar: causa 1d8 + seu modificador Perfurante e aplica Afligir no alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Graça Defensiva",
                  action: "Passiva",
                  desc:
                    "Enquanto empunhar a Rapieira e não estiver usando escudo ou armadura pesada, você recebe +1 na CA contra ataques corpo a corpo."
                }
              ],
              grau4Features: [
                {
                  name: "Estocada de Campeão",
                  action: "Passiva",
                  desc:
                    "O dano da Riposte Precisa sobe para 2d8 + modificador Perfurante. Além disso, o bônus da Estocada Finta sobe para +1d6 em ataques com Vantagem."
                }
              ],
              grau5Features: [
                {
                  name: "Duelo de Honra Perfeito",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desafia uma criatura a 1,5 m com uma sequência magistral de fintas e estocadas. Realize 3 ataques com Vantagem usando a Rapieira (cada acerto causa +2d8 de dano Perfurante extra). Se todos acertarem, o alvo perde a Reação e tem Desvantagem em ataques contra você até o final do próximo turno dele."
                }
              ]
            },
            {
              id: "florete_fantasma",
              name: "Florete Fantasma",
              subtitle: "Dano Psíquico, atravessar armaduras e ilusões de combate",
              overrideDamageType: "Psíquico",
              elements: ["Psíquico", "Necrótico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["CAR", "INT", "DES"],
              chargeName: "Ecos Mentais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estocada Mental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "O dano base da Rapieira pode ser convertido em Psíquico (+1d4 Psíquico ou Necrótico nos ataques). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento e forçar TR de Inteligência (CD da Relíquia) ou o alvo sofre Desvantagem no próximo ataque e TR de Sabedoria até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Lâmina Espectral",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Uma vez por turno, ao acertar um ataque com Vantagem, a lâmina ignora bônus de escudo mundano do alvo."
                }
              ],
              grau4Features: [
                {
                  name: "Ruptura Psíquica",
                  action: "Passiva",
                  desc:
                    "O dano da Estocada Mental sobe para +3d6 e ignora resistências a Psíquico/Necrótico."
                }
              ],
              grau5Features: [
                {
                  name: "Estocada na Alma",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você projeta uma duplicata fantasma da Rapieira através do corpo e da mente de uma criatura a até 6 metros. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d10 de dano Psíquico ou Necrótico e o alvo faz TR de Sabedoria (CD da Relíquia) ou fica Atordoado até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "rapieira_rosa",
              name: "Espinho da Rosa Carmesim",
              subtitle: "Crítico expandido, Sangramento e elegância sanguinária",
              extraMasteries: ["Crítico", "Sangramento"],
              chargeName: "Espinhos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pétala de Sangue",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Sangramento com a Rapieira. Ao acertar, pode gastar 1 carga para causar +1d8 Perfurante extra e aplicar Hemorragia (TR de Constituição CD da Relíquia para evitar)."
                }
              ],
              grau3Features: [
                {
                  name: "Dança do Espinho",
                  action: "Passiva",
                  desc:
                    "Contra criaturas sob Hemorragia, seus ataques com a Rapieira causam +1d6 de dano Perfurante extra (1x por turno) e você não provoca Ataques de Oportunidade delas ao se afastar."
                }
              ],
              grau4Features: [
                {
                  name: "Rosa de Aço",
                  action: "Passiva",
                  desc:
                    "O dano de Pétala de Sangue sobe para +2d8 Perfurante. Ao confirmar um acerto crítico com a Rapieira, você recupera 1 carga de Espinhos."
                }
              ],
              grau5Features: [
                {
                  name: "Floração Rubra",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma estocada fulminante e gira a lâmina criando um leque carmesim. Faça um ataque com Vantagem e margem de crítico expandida em +2 neste golpe: em acerto, causa o dano da arma + 8d10 de dano Perfurante e aplica Hemorragia severa (3d6/turno; TR no fim do turno encerra)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Rapieira (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Rapieira à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Ponta Sem Resistência",
              action: "Passiva",
              desc:
                "Seus golpes com a Rapieira ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da Rapieira sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Rapieira Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Esgrima (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com Vantagem usando a Rapieira, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. ESTOC
       ======================================================================== */
    {
      id: "estoc",
      flavor:
        "Espada rígida de seção triangular sem fio de corte, forjada exclusivamente para atravessar frestas de armaduras de placas e drenar a postura do oponente.",
      evoAttrs: ["DES", "FOR", "CON"],
      dcAttrs: ["DES", "FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Fura-Placas (Incomum)",
          features: [
            {
              name: "Ponta Triangular",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com o Estoc mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e você recebe +1 nas jogadas de ataque contra criaturas usando armadura pesada ou armadura natural alta (CA 16+)."
            },
            {
              name: "Perfurar a Guarda",
              action: "Passiva",
              desc:
                "O impacto seco do Estoc desestabiliza o adversário: uma vez por turno, ao acertar uma criatura que esteja sob efeito da Maestria Drenar, você causa +2 de dano Perfurante."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes do Estoc (Rara)",
          features: [
            {
              name: "Lança de Uma Mão",
              action: "Passiva",
              desc:
                "Sua espada se comporta como uma cunha de aço maciço feita para vencer fortalezas ambulantes. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "estoc_rompe_armadura",
              name: "Rompe-Armaduras",
              subtitle: "Redução de CA, críticos perfurantes e dano contra blindados",
              extraMasteries: ["Crítico"],
              chargeName: "Estocadas de Cunha",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Abrir Brecha",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Crítico (19–20, cumulativa) com o Estoc. Ao acertar, pode gastar 1 carga para causar +1d8 Perfurante e reduzir a CA do alvo em −2 até o final do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Impacto Interno",
                  action: "Passiva",
                  desc:
                    "Seus acertos críticos com o Estoc ignoram bônus de Meia/Três-Quartos de Cobertura e aplicam automaticamente −2 na CA sem gastar carga."
                }
              ],
              grau4Features: [
                {
                  name: "Transfixar Aço",
                  action: "Passiva",
                  desc:
                    "O dano de Abrir Brecha sobe para +2d8 Perfurante. Contra criaturas usando armadura, você soma +1d4 de dano Perfurante uma vez por turno."
                }
              ],
              grau5Features: [
                {
                  name: "Perfuração do Cavaleiro Supremo",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você avança até 6 metros e desfere uma estocada imparável. Faça um ataque com Vantagem considerando a CA do alvo reduzida em −3: em acerto, causa o dano da arma + 8d10 de dano Perfurante e o alvo fica Vulnerável ao próximo golpe físico que sofrer antes do início do seu próximo turno."
                }
              ]
            },
            {
              id: "estoc_cavaleiro",
              name: "Estoc do Baluarte",
              subtitle: "Aparar, Derrubar e controle de linha de frente",
              extraMasteries: ["Aparar", "Derrubar"],
              chargeName: "Posturas de Ferro",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estocada de Contenção",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Derrubar com o Estoc. Ao acertar, pode gastar 1 carga para causar +1d8 Perfurante e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído e perde a Reação."
                }
              ],
              grau3Features: [
                {
                  name: "Defesa Rígida",
                  action: "Passiva",
                  desc:
                    "Quando você usar Aparar com sucesso, seu próximo ataque com o Estoc contra o atacante recebe +1d6 de dano Perfurante."
                }
              ],
              grau4Features: [
                {
                  name: "Muralha de Aço",
                  action: "Passiva",
                  desc:
                    "O dano da Estocada de Contenção sobe para +2d8 Perfurante. Além disso, a redução de dano da Maestria Aparar sobe em +2."
                }
              ],
              grau5Features: [
                {
                  name: "Bastião Perfurante",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você assume uma postura inabalável: ganha Pontos de Vida Temporários iguais a 4 × seu nível, +2 na CA, uma Reação extra exclusiva para Aparar e seus ataques com o Estoc aplicam Drenar automaticamente (1x/turno)."
                }
              ]
            },
            {
              id: "estoc_relampago",
              name: "Estoc da Lança Celestial",
              subtitle: "Dano de Energia, Elétrico ou Radiante em linha reta",
              elements: ["Energia", "Elétrico", "Radiante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Descargas Lineares",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Raio Perfurante",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Energia, Elétrico ou Radiante (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para disparar um feixe em linha de 6 metros atrás do alvo: +2d6 desse elemento no alvo e TR de Destreza (CD da Relíquia) para metade nos demais na linha."
                }
              ],
              grau3Features: [
                {
                  name: "Fio Energizado",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra alvos usando armadura metálica, você causa +2 de dano adicional do seu elemento (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Perfuração Elemental",
                  action: "Passiva",
                  desc:
                    "O dano do Raio Perfurante sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Lança de Luz e Trovão",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você projeta um raio perfurante em uma linha de 18 metros de comprimento por 1,5 m de largura. Todos os inimigos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso) e ficando Atordoados até o início do seu próximo turno em falha."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Estoc (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Estoc à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Cunha Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com o Estoc ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base do Estoc sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Estoc Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Fura-Placas (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Estoc, você pode reduzir a CA do alvo em −1 até o fim do seu próximo turno (cumulativo até −2), e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. KATANA
       ======================================================================== */
    {
      id: "katana",
      flavor:
        "Lâmina curva de aço dobrado lendária — une velocidade absoluta, corte cirúrgico e a disciplina mortal do Iaijutsu em um único saque perfeito.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "SAB", "CAR"],
      graus: {
        1: {
          title: "Grau I — Fio de Aço Dobrado (Incomum)",
          versatileUpgradeDie: "1d12",
          features: [
            {
              name: "Saque Disciplinado (Iaijutsu)",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com a Katana mesmo sem possuir Maestria em Armas. Seu dado mínimo com duas mãos (Versátil) sobe para 1d12, e você recebe +1 na Iniciativa enquanto carregar a Katana."
            },
            {
              name: "Primeiro Corte",
              action: "Passiva",
              desc:
                "No primeiro turno de cada combate (ou ao sacar a Katana para atacar), seu primeiro ataque com ela causa +1d4 de dano Cortante adicional."
            }
          ]
        },
        2: {
          title: "Grau II — Três Caminhos do Samurai (Rara)",
          features: [
            {
              name: "Alma da Lâmina",
              action: "Passiva",
              desc:
                "O aço dobrado reflete a vontade do portador — corte instantâneo, espírito ancestral ou vento elemental. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "katana_iaijutsu",
              name: "Mestre do Iaijutsu",
              subtitle: "Saque fulminante, Crítico expandido e execuções velozes",
              extraMasteries: ["Crítico", "Sangramento"],
              chargeName: "Foco de Saque",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Saque Relâmpago",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Sangramento com a Katana. Ao acertar um ataque, pode gastar 1 carga para causar +1d10 de dano Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Corte no Instante",
                  action: "Passiva",
                  desc:
                    "O dano do Primeiro Corte sobe para +1d8 Cortante. Sempre que você acertar um ataque com Vantagem com a Katana, pode dar um passo de 1,5 m sem provocar Ataques de Oportunidade."
                }
              ],
              grau4Features: [
                {
                  name: "Aço sem Hesitação",
                  action: "Passiva",
                  desc:
                    "O dano do Saque Relâmpago sobe para +2d10 Cortante. Quando você confirmar um acerto crítico com a Katana, recupera 1 carga de Foco de Saque."
                }
              ],
              grau5Features: [
                {
                  name: "Corte do Dragão Divino",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você embainha a Katana por um instante e atravessa até 9 metros em linha reta (sem provocar Ataques de Oportunidade), cortando até 3 inimigos no caminho. Cada alvo faz TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano Cortante e Hemorragia severa em falha (metade em sucesso). Se houver apenas 1 alvo, ele faz o TR com Desvantagem."
                }
              ]
            },
            {
              id: "katana_espiritual",
              name: "Katana do Vento Espiritual",
              subtitle: "Ondas cortantes à distância, Estender e Elétrico/Frio/Trovejante",
              extraMasteries: ["Estender"],
              elements: ["Elétrico", "Frio", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Espírito do Vento",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Lâmina de Vento",
                  action: "1 Carga (como parte de um ataque)",
                  desc:
                    "Você desbloqueia a Maestria Estender (+1,5 m de alcance corpo a corpo!) e escolhe Elétrico, Frio ou Trovejante (+1d4 desse dano nos ataques). Ao atacar, pode gastar 1 carga para projetar uma onda cortante em linha de 9 metros: TR de Destreza (CD da Relíquia) ou 2d8 do elemento escolhido (metade em sucesso)."
                }
              ],
              grau3Features: [
                {
                  name: "Brisa Afiada",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6 e o dano da linha de Lâmina de Vento sobe para 3d8."
                }
              ],
              grau4Features: [
                {
                  name: "Tempestade de Aço",
                  action: "Passiva",
                  desc:
                    "Os cortes da Katana ignoram resistências ao elemento escolhido, e você soma +3 m ao seu deslocamento no turno em que gastar uma carga de Espírito do Vento."
                }
              ],
              grau5Features: [
                {
                  name: "Juízo da Tempestade Serena",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara três arcos de energia em um cone de 12 metros. Todos os inimigos no cone fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso) e ficando Atordoados até o início do seu próximo turno em falha."
                }
              ]
            },
            {
              id: "katana_bushi",
              name: "Katana do Bushi Inabalável",
              subtitle: "Aparar, Garantido e calma absoluta sob pressão",
              extraMasteries: ["Aparar", "Garantido"],
              overrideDcAttrs: ["SAB", "DES", "FOR"],
              chargeName: "Espírito Bushi",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Guarda Serena",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Garantido com a Katana. Ao usar Aparar, pode gastar 1 carga para somar +1d8 à redução de dano e desferir um corte imediato de 1d8 + modificador Cortante no atacante a 1,5 m."
                }
              ],
              grau3Features: [
                {
                  name: "Mente Vazia",
                  action: "Passiva",
                  desc:
                    "Enquanto empunhar a Katana, você tem Vantagem em Testes de Resistência contra ficar Amedrontado ou Enfeitiçado."
                }
              ],
              grau4Features: [
                {
                  name: "Contra-Ataque Perfeito",
                  action: "Passiva",
                  desc:
                    "O dano do corte imediato de Guarda Serena sobe para 2d8 + modificador. Além disso, o dano da Maestria Garantido passa a somar +2 adicional."
                }
              ],
              grau5Features: [
                {
                  name: "Postura do Shogun Lendário",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você alcança serenidade absoluta: ganha +2 na CA, uma Reação extra por rodada exclusiva para Aparar, imunidade a Amedrontado e seus ataques com a Katana causam +1d6 de dano Cortante extra."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Katana (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Katana à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Aço Dobrado Supremo",
              action: "Passiva",
              desc:
                "Seus golpes com a Katana ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base com 1 mão sobe para 1d10 (1d12 com 2 mãos)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Katana Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Mestre Espadachim (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Katana com Vantagem, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);