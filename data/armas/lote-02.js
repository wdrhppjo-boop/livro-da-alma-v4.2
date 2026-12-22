/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 02: CORPORAIS II (MARCIAIS & FLEXÍVEIS)
   Arquivo: data/armas/lote-02.js
   Armas incluídas (4 — fecha 100% das 8 Armas Corporais do Guia):
     1. Tonfa        (Marcial • Concussão • Leve, Corporal, Acuidade • Maestria: Aparar)
     2. Lu Jiao Dao  (Marcial • Cortante  • Leve, Corporal, Acuidade • Maestria: Ágil)
     3. Nunchaku     (Marcial • Concussão • Leve, Corporal, Acuidade, Flexível • Maestria: Drenar)
     4. Sansetsukon  (Marcial • Concussão • Corporal, Acuidade, Duplo, Duas Mãos, Flexível • Maestria: Desarmar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-02.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 02 — Corporais II", [
    /* ========================================================================
       1. TONFA
       ======================================================================== */
    {
      id: "tonfa",
      flavor:
        "Bastão com empunhadura perpendicular que protege todo o antebraço como um broquel e gira em arcos velozes capazes de desviar lâminas e quebrar ossos.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Guarda do Antebraço (Incomum)",
          features: [
            {
              name: "Defesa Giratória",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Aparar com a Tonfa mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano com a Tonfa sobe para 1d6 e, enquanto você não estiver empunhando um escudo, a Tonfa alinhada ao antebraço concede +1 na sua Classe de Armadura contra ataques corpo a corpo."
            },
            {
              name: "Giro de Contragolpe",
              action: "Passiva",
              desc:
                "Sempre que você usar a Maestria Aparar para reduzir o dano de um ataque corpo a corpo, seu próximo ataque com a Tonfa contra o atacante antes do fim do seu próximo turno causa +1d4 de dano de Concussão."
            }
          ]
        },
        2: {
          title: "Grau II — Três Escolas da Tonfa (Rara)",
          features: [
            {
              name: "Eixo de Equilíbrio",
              action: "Passiva",
              desc:
                "A rotação da empunhadura perpendicular permite alternar entre bloqueio absoluto e impacto centrífugo sem perder ritmo. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "guardiao_muralha",
              name: "Sentinela da Guarda Fechada",
              subtitle: "Bloqueio superior, Defletir projéteis e proteção de aliados",
              extraMasteries: ["Defletir"],
              overrideDcAttrs: ["CON", "SAB", "FOR"],
              chargeName: "Posturas de Guarda",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Escudo Giratório",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Defletir com a Tonfa. Quando você ou um aliado a até 1,5 m sofrer um ataque corpo a corpo ou à distância, pode gastar 1 carga ao usar Aparar ou Defletir: soma +1d8 à redução de dano (Aparar) ou +2 extras na CA (Defletir). Se o ataque errar ou tiver o dano zerado, o atacante sofre a condição de Drenar (Desvantagem no próximo ataque)."
                }
              ],
              grau3Features: [
                {
                  name: "Sentinela Inabalável",
                  action: "Passiva",
                  desc:
                    "O bônus de Giro de Contragolpe sobe para +1d6, e sempre que você proteger um aliado com Escudo Giratório, você e o aliado ganham Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Reflexo de Aço Vivo",
                  action: "Passiva",
                  desc:
                    "Ao usar Defletir e fazer um ataque à distância errar você, pode gastar 1 carga para ricochetear o projétil de volta ao atirador (alcance até 18 m): faça um ataque à distância usando seu bônus de ataque da Tonfa, causando 2d8 + seu modificador de ataque."
                }
              ],
              grau5Features: [
                {
                  name: "Égide dos Mil Giros",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, a Tonfa gira em uma barreira defensiva impecável: você ganha +2 na CA (acumula com Guarda do Antebraço), aliados a até 3 metros de você recebem Meia Cobertura (+2 CA e TR de Destreza), e você ganha uma Reação adicional por rodada exclusiva para usar Aparar ou Defletir."
                }
              ]
            },
            {
              id: "turbilhao_impacto",
              name: "Golpe do Furacão Centrífugo",
              subtitle: "Aceleração rotacional, empurrões e derrubadas",
              extraMasteries: ["Derrubar"],
              chargeName: "Impulsos Centrífugos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Roda Quebra-Ossos",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Derrubar com a Tonfa. Ao acertar um ataque corpo a corpo, pode gastar 1 carga para girar a haste com força centrífuga: causa +1d8 de Concussão extra e empurra o alvo (Grande ou menor) 3 metros em linha reta. Se ele colidir com uma parede ou outra criatura, sofre +1d6 de Concussão adicional."
                }
              ],
              grau3Features: [
                {
                  name: "Cadência Acelerada",
                  action: "Passiva",
                  desc:
                    "Sempre que você derrubar uma criatura usando a Maestria Derrubar, seu deslocamento aumenta em +3 metros até o fim do turno e seu próximo ataque contra ela no mesmo turno causa +1d6 de Concussão."
                }
              ],
              grau4Features: [
                {
                  name: "Impacto de Retorno",
                  action: "Passiva",
                  desc:
                    "O dano extra da Roda Quebra-Ossos sobe para +2d8 de Concussão e a distância do empurrão aumenta para 4,5 metros. Alvos Caídos atingidos pela Roda Quebra-Ossos sofrem Desvantagem no próximo ataque até o fim do próximo turno deles."
                }
              ],
              grau5Features: [
                {
                  name: "Ciclone da Bastonada Suprema",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você avança até 6 metros girando a Tonfa em um vórtice contundente e golpeia todos os inimigos em uma Emanação de 3 metros ao parar. Cada inimigo faz TR de Força (CD da Relíquia): em falha, sofre 8d8 de dano de Concussão, é arremessado 4,5 metros e cai Caído (metade do dano e sem cair em sucesso)."
                }
              ]
            },
            {
              id: "pulso_pacificador",
              name: "Tonfa do Pacificador Arcano",
              subtitle: "Pontos de pressão, contenção e ondas de Energia/Trovejante",
              elements: ["Energia", "Trovejante", "Radiante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["SAB", "DES"],
              chargeName: "Selos de Contenção",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Toque nos Meridianos",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Energia, Trovejante ou Radiante (+1d4 desse dano nos ataques). Ao acertar uma criatura, pode gastar 1 carga para atingir um ponto de pressão: TR de Constituição (CD da Relíquia) ou o alvo sofre +1d8 do elemento escolhido, tem sua velocidade reduzida à metade e não pode realizar Reações até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Golpe Não-Letal Perfeito",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você acertar uma criatura que esteja mantendo Concentração, ela tem Desvantagem no Teste de Resistência de Constituição para manter a Concentração."
                }
              ],
              grau4Features: [
                {
                  name: "Bloqueio de Fluxo",
                  action: "Passiva",
                  desc:
                    "O dano do Toque nos Meridianos sobe para +2d8 e ignora resistências ao elemento escolhido. Em falha no TR, o alvo também fica sob o efeito da Ação de Atrapalhar até o fim do próximo turno dele."
                }
              ],
              grau5Features: [
                {
                  name: "Selo do Silêncio Absoluto",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você aplica três impactos precisos no tórax e ombros de uma criatura a 1,5 m. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 7d10 do seu elemento e força TR de Constituição (CD da Relíquia). Em falha, o alvo fica Paralisado até o final do seu próximo turno (ou Atordoado se for imune a Paralisado); em sucesso, sofre metade do dano extra e tem velocidade reduzida a 0 por 1 turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Guarda (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Tonfa ao seu antebraço com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Bastão Impenetrável",
              action: "Passiva",
              desc:
                "Seus golpes com a Tonfa ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o bônus de +1 na CA de Guarda do Antebraço passa a valer contra ataques à distância também."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Mestre da Tonfa (Lendária)",
          features: [
            {
              name: "Ápice do Guardião (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). A redução de dano da Maestria Aparar com esta Tonfa sobe para 3 × seu Bônus de Proficiência, e você desbloqueia a Técnica Suprema da sua Trilha."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. LU JIAO DAO (FACAS CHIFRE DE CERVO)
       ======================================================================== */
    {
      id: "lu_jiao_dao",
      flavor:
        "Duas lâminas em meia-lua entrelaçadas que envolvem a mão como chifres de cervo — desenhadas para aparar, enganchar e fatiar em ângulos imprevisíveis.",
      evoAttrs: ["DES", "SAB", "CAR"],
      dcAttrs: ["DES", "SAB", "CAR"],
      graus: {
        1: {
          title: "Grau I — Crescente Entrelaçada (Incomum)",
          features: [
            {
              name: "Fluxo das Luas Gêmeas",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Ágil com a Lu Jiao Dao mesmo sem Maestria em Armas. Seu dado mínimo de dano sobe para 1d6 e, quando você realizar o ataque extra da propriedade Leve / Maestria Ágil com esta arma, você pode somar metade do seu modificador de atributo (arredondado para cima) ao dano mesmo sem o estilo de luta correspondente."
            },
            {
              name: "Gancho de Meia-Lua",
              action: "Passiva",
              desc:
                "Ao acertar um ataque com a Lu Jiao Dao, você pode abdicar de 1 dado de dano para executar a Ação de Atrapalhar contra o alvo sem gastar ação adicional (1x por turno)."
            }
          ]
        },
        2: {
          title: "Grau II — Dança dos Chifres de Cervo (Rara)",
          features: [
            {
              name: "Oito Pontas Fluidas",
              action: "Passiva",
              desc:
                "A geometria curva da arma transforma cada bloqueio em abertura imediata para um corte circular. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "danca_bagua",
              name: "Círculo do Bagua",
              subtitle: "Passos circulares, evasão sem Ataque de Oportunidade e contra-cortes",
              extraMasteries: ["Aparar"],
              chargeName: "Giros do Círculo",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Passo Circular Fluido",
                  action: "1 Carga (ao acertar ou usar Aparar)",
                  desc:
                    "Você desbloqueia a Maestria Aparar com a Lu Jiao Dao. Ao acertar um ataque ou usar Aparar, pode gastar 1 carga para deslizar até 4,5 metros ao redor dos inimigos sem provocar Ataques de Oportunidade, somando +1d6 Cortante no seu próximo golpe neste turno."
                }
              ],
              grau3Features: [
                {
                  name: "Redirecionar Impulso",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver se movendo pelo menos 3 metros no seu turno antes de atacar, sua CA aumenta em +2 contra Ataques de Oportunidade e o dano bônus do Passo Circular Fluido sobe para +1d8 Cortante."
                }
              ],
              grau4Features: [
                {
                  name: "Valsa das Oito Direções",
                  action: "Passiva",
                  desc:
                    "Sempre que você usar o ataque extra da Maestria Ágil contra um inimigo diferente do seu primeiro alvo no turno, esse ataque tem Vantagem e causa +1d8 de dano Cortante extra."
                }
              ],
              grau5Features: [
                {
                  name: "Vórtice das Oito Trigramas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você percorre até o seu deslocamento completo em um traçado circular (sem provocar Ataques de Oportunidade), fatiando até 5 inimigos dos quais passar a 1,5 m. Cada alvo faz TR de Destreza (CD da Relíquia), sofrendo 8d8 de dano Cortante em falha (metade em sucesso). Se escolher focar um único inimigo, circula-o por inteiro e ele faz o TR com Desvantagem."
                }
              ]
            },
            {
              id: "chifre_lunar",
              name: "Crescente da Lua Prateada",
              subtitle: "Cortes radiantes/gélidos, luz lunar e caça a metamorfos",
              extraMasteries: ["Afligir"],
              elements: ["Radiante", "Frio"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["SAB", "DES"],
              chargeName: "Fases Lunares",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Fio de Luar",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Afligir e escolhe Radiante ou Frio (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para marcar o alvo com brilho prateado até o fim do seu próximo turno: ele sofre +2d6 do elemento escolhido, não se beneficia de Invisibilidade e emite penumbra em 3 m."
                }
              ],
              grau3Features: [
                {
                  name: "Reflexo da Lua Cheia",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Criaturas marcadas pelo Fio de Luar sofrem Desvantagem em testes para manter Concentração e, se forem Mortos-Vivos ou Metamorfos, sofrem +1d6 de dano extra no primeiro golpe que você acertar por turno."
                }
              ],
              grau4Features: [
                {
                  name: "Lâmina do Eclipse",
                  action: "Passiva",
                  desc:
                    "O dano do Fio de Luar sobe para +3d6 e ignora resistências a Radiante/Frio. Além disso, enquanto a arma brilhar em suas mãos, você tem Vantagem em Testes de Resistência contra ficar Enfeitiçado ou Amedrontado."
                }
              ],
              grau5Features: [
                {
                  name: "Corte da Lua Sangrenta",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você cruza as meias-luas e dispara dois arcos lunares em um cone de 9 metros. Inimigos no cone fazem TR de Constituição (CD da Relíquia): sofrem 8d10 de dano do seu elemento (Radiante ou Frio), ficam Cegos até o fim do próximo turno deles e qualquer efeito de invisibilidade ou metamorfose mágica é suprimido por 1 minuto (metade do dano e sem cegueira em sucesso)."
                }
              ]
            },
            {
              id: "garras_ceifadoras",
              name: "Chifres do Ceifador",
              subtitle: "Enganchar armas, Sangramento e fatiamento crítico",
              extraMasteries: ["Sangramento", "Desarmar"],
              chargeName: "Cortes Cruzados",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tesoura de Aço",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Desarmar com a Lu Jiao Dao. Ao acertar um alvo, pode gastar 1 carga para cruzar as pontas da meia-lua e girar o pulso: causa +1d8 Cortante e força o alvo a fazer um TR de Constituição (CD da Relíquia) ou sofrer Hemorragia (mesmo que você tenha usado outra Maestria no golpe)."
                }
              ],
              grau3Features: [
                {
                  name: "Ruptura em Cruz",
                  action: "Passiva",
                  desc:
                    "Sempre que você acertar dois ataques no mesmo turno em uma criatura que esteja sofrendo de Hemorragia ou Ensanguentada, o segundo golpe causa +1d8 de dano Cortante extra."
                }
              ],
              grau4Features: [
                {
                  name: "Desarme Sangrento",
                  action: "Passiva",
                  desc:
                    "O dano da Tesoura de Aço sobe para +2d8 Cortante. Além disso, sempre que você desarmar com sucesso uma criatura usando a Lu Jiao Dao, o movimento das lâminas causa automaticamente 2d6 + seu modificador de ataque de dano Cortante na mão do alvo."
                }
              ],
              grau5Features: [
                {
                  name: "Guilhotina dos Dois Crescents",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você trava a guarda de um inimigo a 1,5 m e fecha as duas lâminas em um corte cruzado devastador. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 7d10 Cortante e aplica Hemorragia severa (2d8 de dano no início de cada turno do alvo; TR de Constituição CD da Relíquia no fim do turno encerra). Se o alvo estiver Ensanguentado, a margem de crítico deste golpe sobe para 18–20."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo das Meias-Luas (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Lu Jiao Dao às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha em cada Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Fio Sem Resistência",
              action: "Passiva",
              desc:
                "Seus golpes com a Lu Jiao Dao ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o ataque extra da Maestria Ágil passa a adicionar seu modificador de atributo completo ao dano."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica das Lâminas de Cervo (Lendária)",
          features: [
            {
              name: "Ápice da Dança Curva (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, quando errar um ataque com a Lu Jiao Dao, você pode girar o pulso para rerrolar o d20 imediatamente, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. NUNCHAKU
       ======================================================================== */
    {
      id: "nunchaku",
      flavor:
        "Dois bastões curtos unidos por corrente ou corda trançada — sua energia cinética gira em velocidade hipnótica, punindo guardas descuidadas com rajadas imprevisíveis.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "SAB", "CON"],
      graus: {
        1: {
          title: "Grau I — Corrente em Movimento (Incomum)",
          features: [
            {
              name: "Domínio do Flexível",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com o Nunchaku mesmo sem Maestria em Armas e seu dado mínimo de dano sobe para 1d6. Além disso, você domina o arco da propriedade Flexível: quando um erro redirecionar um ataque para outra criatura no alcance, você nunca acerta aliados acidentalmente (pode escolher cancelar o ricochete se só houver aliados)."
            },
            {
              name: "Embalo Cinético",
              action: "Passiva",
              desc:
                "Na primeira vez por turno em que você acertar um ataque com o Nunchaku após já ter acertado outro ataque no mesmo turno, você soma +2 ao dano (cresce para +4 no Grau III)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ritmos do Nunchaku (Rara)",
          features: [
            {
              name: "Chicote de Madeira e Aço",
              action: "Passiva",
              desc:
                "A velocidade de rotação faz os bastões zumbirem no ar como relâmpagos domesticados. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "dragao_veloz",
              name: "Estilo do Dragão Veloz",
              subtitle: "Rajadas incessantes, Ágil, Afligir e combos crescentes",
              extraMasteries: ["Ágil", "Afligir"],
              chargeName: "Ritmo do Dragão",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Chuva de Bastões",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Afligir com o Nunchaku. Como Ação Bônus, gaste 1 carga para desferir dois golpes ultrarrápidos com o Nunchaku contra um alvo a 1,5 m (cada golpe causa o dano base da arma sem somar modificador de atributo no segundo golpe)."
                }
              ],
              grau3Features: [
                {
                  name: "Cadência Hipnótica",
                  action: "Passiva",
                  desc:
                    "Se você acertar 3 ou mais ataques com o Nunchaku no mesmo turno (em um ou mais alvos), ganha +2 na CA até o início do seu próximo turno pelo giro defensivo contínuo dos bastões."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria dos Mil Golpes",
                  action: "Passiva",
                  desc:
                    "Os dois golpes de Chuva de Bastões passam a somar seu modificador de atributo completo, e se ambos acertarem a mesma criatura, ela sofre +2d6 de Concussão extra e perde a Reação até o próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Rugido do Dragão Relâmpago",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você explode em um combo lendário de velocidade sobre-humana contra até 2 inimigos a 1,5 m. Realize 4 ataques com Vantagem usando o Nunchaku (cada golpe causa +2d6 de dano de Concussão adicional). Se pelo menos 3 golpes acertarem a mesma criatura, ela faz TR de Constituição (CD da Relíquia) ou fica Atordoada até o final do próximo turno dela."
                }
              ]
            },
            {
              id: "corrente_trovao",
              name: "Nunchaku do Raio & Chama",
              subtitle: "Fricção elemental, arcos elétricos/ígneos e ricochetes",
              elements: ["Elétrico", "Fogo", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Faiscas Cinéticas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Chicote de Fricção",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico, Fogo ou Trovejante (+1d4 desse dano nos ataques). Ao acertar um ataque, pode gastar 1 carga para liberar uma centelha que salta do alvo principal para até 2 outros inimigos a até 4,5 m dele: cada um (incluindo o alvo original) sofre 2d6 de dano do elemento escolhido (TR de Destreza CD da Relíquia para metade nos secundários)."
                }
              ],
              grau3Features: [
                {
                  name: "Aceleração Elemental",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que o ataque redirecionado da propriedade Flexível acertar um inimigo, ele causa automaticamente +2d6 do seu elemento sem gastar carga."
                }
              ],
              grau4Features: [
                {
                  name: "Corrente Incandescente",
                  action: "Passiva",
                  desc:
                    "O dano do Chicote de Fricção sobe para 3d6 e ignora resistências ao elemento escolhido. Além disso, o alvo principal atingido pelo Chicote de Fricção não pode realizar Reações até o início do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade da Corrente Celestial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira o Nunchaku acima da cabeça gerando um redemoinho elemental em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 8d10 de dano do seu elemento (metade em sucesso). Até o fim do próximo turno, qualquer inimigo que acertar você em corpo a corpo sofre 2d10 de dano do seu elemento como contra-choque."
                }
              ]
            },
            {
              id: "enredo_corrente",
              name: "Laço da Corrente Tática",
              subtitle: "Enrolar armas, desarmar, derrubar e controle de campo",
              extraMasteries: ["Desarmar", "Derrubar"],
              chargeName: "Nós Táticos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Enlaçar Membro",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Desarmar e Derrubar com o Nunchaku. Ao acertar uma criatura Grande ou menor, pode gastar 1 carga para enrolar a corrente no braço ou perna dela: TR de Força ou Destreza (CD da Relíquia) ou o alvo sofre +1d8 de Concussão e fica Agarrado pela corrente até se soltar (ou até você atacar outro alvo)."
                }
              ],
              grau3Features: [
                {
                  name: "Chicote de Desequilíbrio",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Agarradas ou Caídas, seus ataques com o Nunchaku causam +1d6 de Concussão extra e aplicam automaticamente a Maestria Drenar mesmo se você usar outra Maestria."
                }
              ],
              grau4Features: [
                {
                  name: "Puxão de Corrente",
                  action: "Passiva",
                  desc:
                    "O dano de Enlaçar Membro sobe para +2d8 de Concussão. Além disso, quando você falhar em um ataque e ativar a propriedade Flexível, ganha +2 na rolagem do ataque redirecionado contra o segundo inimigo."
                }
              ],
              grau5Features: [
                {
                  name: "Amarração do Mestre das Correntes",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a corrente em velocidade vertiginosa ao redor de uma criatura a até 3 metros, golpeando e prendendo suas articulações. O alvo faz TR de Destreza (CD da Relíquia): em falha, sofre 7d10 de dano de Concussão, fica Impedido e desarmado até o final do seu próximo turno (metade do dano e apenas Caído em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Corrente (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Nunchaku às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Cinética Irrefreável",
              action: "Passiva",
              desc:
                "Seus golpes com o Nunchaku ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o alcance do seu Nunchaku aumenta em +1,5 m (3 metros) sempre que você realizar um ataque redirecionado da propriedade Flexível."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Mestre do Nunchaku (Lendária)",
          features: [
            {
              name: "Ápice do Fluxo Flexível (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). A propriedade Flexível do Nunchaku passa a poder disparar até 2 vezes por rodada (em vez de apenas no 1º erro), e você desbloqueia a Técnica Suprema da sua Trilha."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. SANSETSUKON (BASTÃO DE TRÊS SEÇÕES)
       ======================================================================== */
    {
      id: "sansetsukon",
      flavor:
        "Três hastes rígidas articuladas por elos de metal — combina o alcance de um bastão longo, a defesa de dois escudos e a fúria imprevisível de um mangual duplo.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Três Elos em Harmonia (Incomum)",
          features: [
            {
              name: "Articulação Mestra",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Desarmar com o Sansetsukon mesmo sem Maestria em Armas. Seu dado mínimo de dano sobe para 1d8 (por ser uma arma corporal de Duas Mãos e Duplo) e, quando a propriedade Flexível redirecionar um erro, você nunca atinge aliados acidentalmente."
            },
            {
              name: "Estalo de Alcance",
              action: "Ação Bônus",
              desc:
                "Como Ação Bônus, você estende os três segmentos em linha reta para ganhar +1,5 m de alcance (3 metros) até o final do seu turno."
            }
          ]
        },
        2: {
          title: "Grau II — Três Formas do Sansetsukon (Rara)",
          features: [
            {
              name: "Domínio dos Três Segmentos",
              action: "Passiva",
              desc:
                "Cada uma das três seções passa a atuar em sincronia perfeita — ataque, defesa e alcance em um só movimento. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "bastao_nuvens",
              name: "Três Nuvens do Alcance",
              subtitle: "Alcance permanente, varreduras amplas e Trespassar",
              extraMasteries: ["Estender", "Trespassar"],
              chargeName: "Ondas de Alcance",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Chicote de Três Seções",
                  action: "1 Carga (ao atacar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance corpo a corpo permanente de 3 metros!) e Trespassar. Ao atacar, pode gastar 1 carga para chicotear em arco de 4,5 metros: o golpe principal causa +1d8 de Concussão extra e empurra o alvo 3 metros (ou puxa 3 metros em sua direção, à sua escolha)."
                }
              ],
              grau3Features: [
                {
                  name: "Varredura Contínua",
                  action: "Passiva",
                  desc:
                    "Sempre que você ativar a Maestria Trespassar com o Sansetsukon, pode adicionar seu modificador de atributo ao dano do segundo ataque e o alcance entre o primeiro e o segundo alvo sobe para 3 metros."
                }
              ],
              grau4Features: [
                {
                  name: "Horizonte Articulado",
                  action: "Passiva",
                  desc:
                    "O dano do Chicote de Três Seções sobe para +2d8 de Concussão. Além disso, usar Estalo de Alcance (Ação Bônus) estende seu alcance até 4,5 metros pelo restante do turno."
                }
              ],
              grau5Features: [
                {
                  name: "Varredura dos Três Horizontes",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira os três segmentos em máxima extensão criando uma Emanação de 4,5 metros ao seu redor. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia): em falha, sofrem 8d10 de dano de Concussão, caem Caídos e são arremessados para a borda externa da área (metade do dano e sem cair em sucesso)."
                }
              ]
            },
            {
              id: "trindade_defensiva",
              name: "Muralha dos Três Elos",
              subtitle: "Aparar, Defletir, desarme supremo e controle de duelistas",
              extraMasteries: ["Aparar", "Defletir"],
              overrideDcAttrs: ["SAB", "DES", "FOR"],
              chargeName: "Travas Triplas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Prisão dos Três Bastões",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Defletir com o Sansetsukon. Ao usar Aparar ou quando um inimigo a até 3 m errar um ataque corpo a corpo em você, gaste 1 carga para fechar os três segmentos como um triângulo ao redor da arma ou membro do inimigo: ele sofre 2d6 de Concussão e faz TR de Força (CD da Relíquia + 3) ou é desarmado e tem velocidade reduzida a 0 até o fim do turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Barreira Rotativa",
                  action: "Passiva",
                  desc:
                    "Enquanto empunhar o Sansetsukon com as duas mãos e não estiver Incapacitado, você recebe +2 na CA contra ataques à distância (acumula com Defletir) e +1 na CA contra ataques corpo a corpo."
                }
              ],
              grau4Features: [
                {
                  name: "Desarme de Grão-Mestre",
                  action: "Passiva",
                  desc:
                    "O dano de Prisão dos Três Bastões sobe para 3d6 de Concussão. Se você desarmar um alvo com sucesso, ganha Vantagem em todos os seus ataques contra ele até o final do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Fortaleza Viva dos Três Elos",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você cria uma zona de domínio absoluto em 3 metros ao seu redor: inimigos que entrarem na área ou iniciarem o turno nela sofrem 2d8 de dano de Concussão (1x/turno), você recebe resistência a ataques não mágicos e uma Reação adicional por rodada exclusiva para Aparar, Defletir ou Desarmar."
                }
              ]
            },
            {
              id: "trindade_elemental",
              name: "Trindade Elemental",
              subtitle: "Cada seção canaliza um poder (Fogo, Frio ou Elétrico)",
              elements: ["Fogo", "Frio", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Ressonâncias Triplas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Sintonia das Três Seções",
                  action: "Ação Bônus / 1 Carga (ao acertar)",
                  desc:
                    "Você vincula o Sansetsukon a Fogo, Frio ou Elétrico (+1d4 desse dano nos ataques) e pode alternar qual dos três elementos está ativo usando uma Ação Bônus. Ao acertar, pode gastar 1 carga para descarregar o elemento ativo: +2d6 desse elemento e um efeito — Fogo (incendeia, +1d6 no próximo turno), Frio (velocidade −3 m) ou Elétrico (sem Reações até seu próximo turno)."
                }
              ],
              grau3Features: [
                {
                  name: "Convergência Dupla",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Como o Sansetsukon é uma arma Duplo, quando você acertar dois ataques no mesmo turno após alternar o elemento, o segundo golpe causa +1d6 do elemento anterior somado ao atual."
                }
              ],
              grau4Features: [
                {
                  name: "Descarga Harmônica",
                  action: "Passiva",
                  desc:
                    "O dano de Sintonia das Três Seções sobe para +3d6 e ignora resistências a Fogo, Frio e Elétrico."
                }
              ],
              grau5Features: [
                {
                  name: "Fúria da Trindade Primordial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você alinha os três segmentos e libera Fogo, Frio e Elétrico simultaneamente em uma linha de 12 metros de comprimento por 3 metros de largura. Todos os inimigos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 3d10 de Fogo + 3d10 de Frio + 3d10 Elétrico (9d10 total; metade em sucesso) e sofrendo os efeitos de lentidão (−3 m) e perda de Reação em falha."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo dos Três Elos (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Sansetsukon às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Impacto Sem Barreiras",
              action: "Passiva",
              desc:
                "Seus golpes com o Sansetsukon ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o ataque extra da propriedade Duplo (se usado) ignora Meia Cobertura."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Grão-Mestre (Lendária)",
          features: [
            {
              name: "Ápice dos Três Segmentos (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Sempre que você acertar um ataque com o Sansetsukon, pode aplicar o efeito de duas Maestrias diferentes que possua na arma simultaneamente (1x por turno), e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);