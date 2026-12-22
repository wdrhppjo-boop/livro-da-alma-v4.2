/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 01: CORPORAIS I (PUNHOS & GARRAS)
   Arquivo: data/armas/lote-01.js
   Armas incluídas (4):
     1. Cestus      (Simples • Concussão • Leve, Corporal • Maestria: Ágil)
     2. Katar       (Simples • Perfurante • Leve, Corporal • Maestria: Afligir)
     3. Bagh Nakh   (Simples • Cortante • Leve, Corporal • Maestria: Drenar)
     4. Tekko-kagi  (Marcial • Cortante • Leve, Corporal, Acuidade • Maestria: Desarmar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-01.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 01 — Corporais I", [
    /* ========================================================================
       1. CESTUS
       ======================================================================== */
    {
      id: "cestus",
      flavor:
        "Tiras de couro curtido reforçadas com placas contundentes que transformam cada soco em uma marretada disciplinada.",
      evoAttrs: ["FOR", "DES", "CON"],
      dcAttrs: ["FOR", "CON", "SAB"],
      graus: {
        1: {
          title: "Grau I — Punho Calejado (Incomum)",
          features: [
            {
              name: "Cadência de Pugilista",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Ágil com o Cestus mesmo sem possuir Maestria em Armas. Além disso, seu dado mínimo de ataque desarmado com o Cestus passa a ser 1d6 (se já for 1d6 ou maior por classe ou talento, você pode rolar novamente um resultado 1 no dado de dano uma vez por turno)."
            },
            {
              name: "Guarda Fechada",
              action: "Passiva",
              desc:
                "Enquanto empunhar um Cestus, você mantém a mão livre para segurar objetos, escalar ou agarrar criaturas sem perder os benefícios da arma, e recebe +1 em testes de Atletismo (Força) feitos para iniciar ou manter agarrões."
            }
          ]
        },
        2: {
          title: "Grau II — Escola do Ringue (Rara)",
          features: [
            {
              name: "Impacto Disciplinado",
              action: "Passiva",
              desc:
                "Os ataques realizados com o Cestus contam como mágicos apenas para fins de interação com efeitos que exigem armas mágicas (mantendo a imunidade do Material a antimagia). Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "pugilista_arena",
              name: "Punho do Gladiador",
              subtitle: "Combos implacáveis, empurrões e atordoamento",
              extraMasteries: ["Empurrar"],
              chargeName: "Fôlego de Combate",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Gancho Demolidor",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Empurrar com o Cestus. Ao acertar um ataque corpo a corpo, pode gastar 1 carga de Fôlego de Combate para somar +1d8 de dano de Concussão e forçar o alvo a fazer um TR de Constituição (CD da Relíquia). Em falha, o alvo perde a Reação até o início do seu próximo turno e não pode fazer Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Sequência Implacável",
                  action: "Passiva",
                  desc:
                    "Sempre que você acertar dois ataques consecutivos no mesmo turno contra a mesma criatura com o Cestus, o segundo golpe causa +1d6 de dano de Concussão adicional e o alvo tem Desvantagem no próximo TR de Constituição que fizer contra habilidades deste Cestus até o fim do turno."
                }
              ],
              grau4Features: [
                {
                  name: "Quebra-Costelas",
                  action: "Passiva / 1 Carga",
                  desc:
                    "O dano extra do Gancho Demolidor sobe para +2d8. Além disso, se o alvo falhar no TR de Constituição enquanto estiver Ensanguentado, ele também fica Caído e sua velocidade é reduzida pela metade até o final do próximo turno dele."
                }
              ],
              grau5Features: [
                {
                  name: "Nocaute do Campeão Eterno",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma saraivada relâmpago seguida de um cruzado titânico em uma criatura ao alcance. Realize um ataque com Vantagem: em acerto, além do dano normal, o alvo sofre +6d10 de dano de Concussão e deve fazer um TR de Constituição (CD da Relíquia). Em falha, fica Atordoado até o final do seu próximo turno e é arremessado 6 metros para trás (em sucesso, sofre metade do dano extra e é empurrado 3 metros)."
                }
              ]
            },
            {
              id: "punho_trovao",
              name: "Punho Tempestuoso",
              subtitle: "Ondas de choque elementais e impacto em área",
              elements: ["Trovejante", "Fogo", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Cargas da Tormenta",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Soco de Onda de Choque",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha o elemento do seu punho (Trovejante, Fogo ou Elétrico): seus golpes causam +1d4 desse elemento. Ao acertar um ataque, pode gastar 1 carga para projetar um cone de 4,5 metros atrás do alvo: todas as criaturas no cone (exceto você) fazem TR de Destreza (CD da Relíquia), sofrendo 2d6 de dano do elemento escolhido em falha ou metade em sucesso."
                }
              ],
              grau3Features: [
                {
                  name: "Pulso Estrondoso",
                  action: "Passiva",
                  desc:
                    "O dano elemental dos seus ataques sobe para +1d6, e o dano do cone do Soco de Onda de Choque aumenta para 3d6 (ou 3d8 contra alvos que estejam dentro de 1,5 m do alvo principal). Objetos não carregados no cone são empurrados 3 metros."
                }
              ],
              grau4Features: [
                {
                  name: "Epicentro Vivo",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Você pode golpear o chão com o Cestus para criar uma Emanação de 3 metros até o início do seu próximo turno. Inimigos que começarem o turno ou entrarem na área sofrem dano do seu elemento igual a 1d8 + seu Bônus de Proficiência, e você ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Impacto do Cataclismo",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você salta até metade do seu deslocamento (sem provocar Ataques de Oportunidade) e esmaga o solo com força apocalíptica. Todas as criaturas à sua escolha em uma Emanação de 6 metros fazem TR de Destreza (CD da Relíquia): sofrem 8d10 de dano do seu elemento, são empurradas 4,5 metros e ficam Caídas em falha (metade do dano e sem cair em sucesso)."
                }
              ]
            },
            {
              id: "muralha_ferro",
              name: "Manopla do Bastião",
              subtitle: "Aparar golpes pesados, contra-ataque e vigor",
              extraMasteries: ["Aparar"],
              overrideDcAttrs: ["CON", "FOR"],
              chargeName: "Vigor do Bastião",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bloqueio de Aço e Couro",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Aparar com o Cestus. Quando usar Aparar para reduzir o dano de um ataque corpo a corpo, pode gastar 1 carga de Vigor do Bastião para somar 1d8 + seu modificador de Constituição à redução de dano. Se reduzir o dano a 0, você realiza imediatamente 1 ataque corpo a corpo com o Cestus contra o atacante como parte da mesma Reação."
                }
              ],
              grau3Features: [
                {
                  name: "Postura Inabalável",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver empunhando o Cestus e não estiver Incapacitado, qualquer efeito que tente empurrar ou derrubar você tem sua distância reduzida em 3 metros, e você ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência na primeira vez por rodada em que usar Aparar."
                }
              ],
              grau4Features: [
                {
                  name: "Contra-Golpe Demolidor",
                  action: "Passiva",
                  desc:
                    "O dado adicional do Bloqueio de Aço e Couro sobe para 2d8 + modificador de Constituição. Além disso, o contra-ataque da Reação é feito com Vantagem e aplica automaticamente o efeito da Maestria Drenar no alvo (Desvantagem no próximo ataque)."
                }
              ],
              grau5Features: [
                {
                  name: "Bastião Inquebrável",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você assume uma postura lendária: ganha Pontos de Vida Temporários iguais a 4 × seu nível, resistência a dano Cortante, Perfurante e de Concussão, e uma vez por turno quando uma criatura a 1,5 m errar um ataque contra você ou tiver o dano zerado pelo seu Aparar, você pode desferir um soco revidado (sem gastar Reação) que causa +2d10 de Concussão extra."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Punho (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Cestus diretamente às suas mãos com uma Ação Bônus se ele estiver no mesmo plano. Você não pode ser desarmado enquanto consciente, e passa a recuperar 1 carga da sua Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Punhos que Quebram Barreiras",
              action: "Passiva",
              desc:
                "Seus golpes com o Cestus ignoram resistência a dano de Concussão (e ao elemento da sua Trilha, se houver) e causam o dobro do dano contra barreiras físicas, portas e escudos mundanos."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Pugilista (Lendária)",
          features: [
            {
              name: "Ápice Corporal (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até o limite de 30). Uma vez por turno, quando você acertar um ataque com o Cestus, pode adicionar seu modificador de Constituição ao dano como impacto interno puro, e você desbloqueia a Técnica Suprema da sua Trilha."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. KATAR
       ======================================================================== */
    {
      id: "katar",
      flavor:
        "Lâmina triangular empunhada em barra transversal, criada para estocadas retilíneas que perfuram cotas de malha e frestas de placas.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      grau1AttackAttrs: ["DES"],
      graus: {
        1: {
          title: "Grau I — Estocada Alinhada (Incomum)",
          features: [
            {
              name: "Alinhamento do Antebraço",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com o Katar mesmo sem Maestria em Armas e pode usar Destreza ou Força em suas jogadas de ataque e dano (como se possuísse Acuidade). Seu dado mínimo de dano com o Katar sobe para 1d6."
            },
            {
              name: "Ponta Busca-Frestas",
              action: "Passiva",
              desc:
                "Quando você ataca com Vantagem usando o Katar (inclusive pela Maestria Afligir), ignora o bônus de Meia Cobertura do alvo e pode somar +2 na rolagem de dano uma vez por turno."
            }
          ]
        },
        2: {
          title: "Grau II — Arte da Estocada (Rara)",
          features: [
            {
              name: "Precisão Cirúrgica",
              action: "Passiva",
              desc:
                "Sua empunhadura se funde ao eixo do seu braço, transformando o Katar em uma extensão perfurante letal. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "perfura_placas",
              name: "Estocada Fura-Placas",
              subtitle: "Perfuração de armaduras, redução de CA e críticos",
              extraMasteries: ["Crítico"],
              chargeName: "Golpes Perfurantes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Romper Junções",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Crítico (19–20, cumulativa). Ao acertar uma criatura usando armadura ou armadura natural, pode gastar 1 carga para causar +1d8 Perfurante e abrir uma brecha: a CA do alvo é reduzida em −2 até o final do seu próximo turno (não acumula com ela mesma)."
                }
              ],
              grau3Features: [
                {
                  name: "Lâmina em Cunha",
                  action: "Passiva",
                  desc:
                    "Seus acertos críticos com o Katar adicionam 1 dado extra de dano da arma e aplicam automaticamente a redução de −2 na CA de Romper Junções sem gastar carga."
                }
              ],
              grau4Features: [
                {
                  name: "Transfixar Aço",
                  action: "Passiva",
                  desc:
                    "O dano bônus de Romper Junções sobe para +2d8 Perfurante e, se a campanha usar a regra de Durabilidade, o alvo sofre Desvantagem no próximo teste de durabilidade da armadura."
                }
              ],
              grau5Features: [
                {
                  name: "Lança do Coração de Ferro",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você avança até 6 metros em linha reta (sem provocar Ataques de Oportunidade) e crava o Katar no ponto mais vulnerável do alvo. O ataque é feito com Vantagem e considera a CA do alvo reduzida em −4. Em acerto, causa +8d8 de dano Perfurante e o alvo fica Vulnerável ao próximo golpe físico que sofrer até o início do seu próximo turno (em erro, ainda causa metade do dano extra)."
                }
              ]
            },
            {
              id: "presa_escorpiao",
              name: "Presa do Escorpião",
              subtitle: "Canais alquímicos de veneno, ácido e sangramento",
              extraMasteries: ["Sangramento"],
              elements: ["Veneno", "Ácido"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Glândulas Alquímicas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Sulco Peçonhento",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Sangramento e escolhe Veneno ou Ácido (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para injetar uma toxina concentrada: TR de Constituição (CD da Relíquia) ou o alvo sofre +2d6 do elemento escolhido e fica Envenenado até o final do próximo turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Ferida Corrosiva",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Criaturas que estejam sofrendo de Hemorragia ou Envenenado recebem +1d6 de dano adicional sempre que você acertá-las com o Katar (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Veneno de Mestre",
                  action: "Passiva",
                  desc:
                    "Sua toxina supera resistências ao elemento escolhido (Veneno ou Ácido) e trata imunidade a Veneno de criaturas vivas não-Constructos/não-Mortos-Vivos como apenas resistência. O dano do Sulco Peçonhento sobe para +3d6."
                }
              ],
              grau5Features: [
                {
                  name: "Picada do Escorpião Imperial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você realiza até 3 estocadas fulminantes contra uma mesma criatura. Cada acerto injeta um veneno cumulativo; ao fim da sequência, a criatura faz um TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Veneno ou Ácido) e ficando Envenenada e sob Hemorragia severa por 1 minuto (metade do dano em sucesso; repete o TR no fim de cada turno para encerrar as condições)."
                }
              ]
            },
            {
              id: "lanca_sombra",
              name: "Agulha do Passo Oculto",
              subtitle: "Teleporte curto, golpes furtivos e dano psíquico/necrótico",
              elements: ["Psíquico", "Necrótico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["DES", "INT", "SAB"],
              chargeName: "Passos Sombrios",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Cintilação de Lâmina",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Escolha Psíquico ou Necrótico (+1d4 desse dano nos ataques). Como Ação Bônus, gaste 1 carga para se teletransportar até 6 metros para um espaço desocupado adjacente a uma criatura que você possa ver; seu próximo ataque com o Katar neste turno tem Vantagem e causa +1d6 extra do elemento escolhido."
                }
              ],
              grau3Features: [
                {
                  name: "Eco Silencioso",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6 e o alcance da Cintilação de Lâmina aumenta para 9 metros. Se você acertar um ataque com Vantagem, a criatura atingida não pode fazer Ataques de Oportunidade contra você até o final do seu turno."
                }
              ],
              grau4Features: [
                {
                  name: "Lâmina no Ponto Cego",
                  action: "Passiva",
                  desc:
                    "Se você atacar uma criatura que ainda não agiu no combate ou que esteja sob efeito da sua Maestria Afligir, o dano extra da Cintilação de Lâmina sobe para +2d8 e ignora resistências a Psíquico/Necrótico."
                }
              ],
              grau5Features: [
                {
                  name: "Corte Entre Batimentos",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desaparece em um borrão e atravessa até 3 inimigos em até 12 metros, aparecendo atrás de um deles. Cada alvo faz TR de Sabedoria (CD da Relíquia), sofrendo 7d10 de dano do seu elemento (Psíquico ou Necrótico) e ficando Cego até o fim do seu próximo turno em falha (metade do dano e sem cegueira em sucesso). Um alvo isolado sofre o golpe concentrado com Desvantagem no TR."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Estocada (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Katar à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Perfuração Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com o Katar ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o bônus da Ponta Busca-Frestas sobe para +4 de dano em ataques feitos com Vantagem (1x por turno)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Lâmina de Punho (Lendária)",
          features: [
            {
              name: "Ápice do Perfurador (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao confirmar um acerto crítico com o Katar, você recupera 1 carga da sua Trilha, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. BAGH NAKH
       ======================================================================== */
    {
      id: "bagh_nakh",
      flavor:
        "Quatro garras curvas presas a anéis ocultos na palma da mão — invisíveis em um aperto amigável, devastadoras quando o punho se fecha.",
      evoAttrs: ["DES", "FOR", "CAR"],
      dcAttrs: ["DES", "FOR", "CAR"],
      grau1AttackAttrs: ["DES"],
      graus: {
        1: {
          title: "Grau I — Garras na Palma (Incomum)",
          features: [
            {
              name: "Presa Oculta",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com o Bagh Nakh mesmo sem Maestria em Armas e pode usar Destreza ou Força em ataque e dano. Seu dado mínimo com o Bagh Nakh sobe para 1d6, e você tem Vantagem em testes de Prestidigitação (Destreza) ou Enganação (Carisma) para ocultar a arma na palma da mão."
            },
            {
              name: "Dilacerar no Agarrão",
              action: "Passiva",
              desc:
                "Enquanto uma criatura estiver Agarrada por você, seus ataques com o Bagh Nakh contra ela recebem +2 nas jogadas de dano."
            }
          ]
        },
        2: {
          title: "Grau II — Instinto Predatório (Rara)",
          features: [
            {
              name: "Corte que Enfraquece",
              action: "Passiva",
              desc:
                "Cada rasgo das garras abre tendões e mina a confiança do oponente. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "garra_tigre",
              name: "Fúria do Tigre Branco",
              subtitle: "Hemorragia feroz, bônus contra Ensanguentados e bote",
              extraMasteries: ["Sangramento"],
              chargeName: "Instinto Feral",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bote Dilacerante",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Sangramento com o Bagh Nakh. Ao acertar um ataque após se mover pelo menos 3 metros em direção ao alvo (ou contra um alvo Ensanguentado), pode gastar 1 carga para causar +1d8 de dano Cortante e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Cheiro de Sangue",
                  action: "Passiva",
                  desc:
                    "Você ganha +3 metros de deslocamento quando se move na direção de uma criatura Ensanguentada ou sob Hemorragia, e causa +1d6 de dano Cortante extra uma vez por turno contra alvos nessas condições."
                }
              ],
              grau4Features: [
                {
                  name: "Garras de Rasgar Carne",
                  action: "Passiva",
                  desc:
                    "O dano do Bote Dilacerante sobe para +2d8 Cortante. Além disso, criaturas que falharem no TR da sua Maestria Sangramento não podem recuperar Pontos de Vida até o início do próximo turno delas."
                }
              ],
              grau5Features: [
                {
                  name: "Banquete do Tigre Ancestral",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você salta até 9 metros sobre uma criatura e a rasga em um frenesi de quatro golpes simultâneos. O alvo sofre 8d8 de dano Cortante (TR de Constituição CD da Relíquia para metade) e, em falha, fica Caído, sofre Hemorragia grave e tem seu deslocamento reduzido a 0 até o final do próximo turno dele. Se o alvo estiver Ensanguentado, você rola o dano com 2d8 adicionais."
                }
              ]
            },
            {
              id: "palma_oculta",
              name: "Mão de Veludo e Aço",
              subtitle: "Infiltração, emboscadas sociais e fintas mortais",
              extraMasteries: ["Afligir"],
              overrideDcAttrs: ["DES", "CAR"],
              chargeName: "Truques da Palma",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Saudação Traiçoeira",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Afligir com o Bagh Nakh. Se acertar uma criatura que esteja a 1,5 m de um aliado seu ou contra a qual você tenha Vantagem, pode gastar 1 carga para causar +2d6 de dano Cortante e realizar a Ação de Atrapalhar contra ela gratuitamente."
                }
              ],
              grau3Features: [
                {
                  name: "Mão Desarmada Ilusória",
                  action: "Ação Bônus",
                  desc:
                    "Você retrai magicamente as garras para os anéis, tornando o Bagh Nakh indistinguível de anéis comuns (sem emitir aura mágica óbvia) e pode estendê-las sem gastar ação no momento do ataque. Você soma seu modificador de Carisma na Iniciativa se estiver com o Bagh Nakh oculto."
                }
              ],
              grau4Features: [
                {
                  name: "Corte nos Tendões",
                  action: "Passiva",
                  desc:
                    "O dano extra de Saudação Traiçoeira sobe para +3d6 Cortante e reduz a velocidade do alvo em 4,5 metros até o início do seu próximo turno, impedindo-o de realizar a ação Desengajar."
                }
              ],
              grau5Features: [
                {
                  name: "O Aperto Final",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Em um movimento quase imperceptível, você agarra e rasga pontos vitais de uma criatura a 1,5 m. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 7d10 de dano Cortante e força TR de Constituição (CD da Relíquia). Em falha, o alvo fica Incapacitado pela dor até o início do seu próximo turno e silenciado (incapaz de falar ou conjurar magias com componente verbal) até recuperar PV."
                }
              ]
            },
            {
              id: "sede_carmesim",
              name: "Garra Sanguinária",
              subtitle: "Drenagem vital, bloqueio de cura e terror predatório",
              elements: ["Necrótico", "Psíquico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["CON", "CAR"],
              chargeName: "Gota Sombria",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rasgo Vampírico",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Necrótico ou Psíquico (+1d4 desse dano nos ataques). Ao acertar uma criatura viva, pode gastar 1 carga para causar +2d6 desse elemento e recuperar Pontos de Vida (ou Pontos de Vida Temporários, se estiver cheio) iguais à metade do dano elemental causado."
                }
              ],
              grau3Features: [
                {
                  name: "Ferida que Não Cicatriza",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você ativar a Maestria Drenar ou o Rasgo Vampírico em uma criatura, ela não pode recuperar Pontos de Vida até o início do seu próximo turno (bloqueia inclusive Regeneração de monstros como Vampiros e Trolls)."
                }
              ],
              grau4Features: [
                {
                  name: "Aura do Predador Noturno",
                  action: "Passiva",
                  desc:
                    "O dano do Rasgo Vampírico sobe para +3d6 e ignora resistências a Necrótico/Psíquico. Quando você derrubar uma criatura a 0 PV com o Bagh Nakh, inimigos a até 3 metros fazem TR de Sabedoria (CD da Relíquia) ou ficam Amedrontados de você até o fim do próximo turno deles."
                }
              ],
              grau5Features: [
                {
                  name: "Colheita das Quatro Garras",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você rasga o ar criando uma Emanação sombria de 4,5 metros ao seu redor. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 8d8 de dano do seu elemento (metade em sucesso) e ficando impedidos de recuperar PV por 1 minuto (TR no fim do turno encerra). Você recupera PV iguais a metade do maior dano causado a um único alvo."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Garra (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Bagh Nakh diretamente para seus dedos com uma Ação Bônus, não pode ser desarmado enquanto consciente e recupera 1 carga da sua Trilha em cada Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Corte Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com o Bagh Nakh ignoram resistência a dano Cortante e ao elemento da sua Trilha. Contra criaturas Agarradas por você, o bônus de Dilacerar no Agarrão sobe para +1d6."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Presa Oculta (Lendária)",
          features: [
            {
              name: "Ápice do Predador (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Seus ataques com o Bagh Nakh aplicam automaticamente a Maestria Drenar mesmo quando você usar outra Maestria no mesmo golpe (1x por turno), e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. TEKKO-KAGI
       ======================================================================== */
    {
      id: "tekko_kagi",
      flavor:
        "Garras metálicas longas montadas sobre o dorso da mão — forjadas por mestres shinobi para travar lâminas inimigas, desarmar duelistas e escalar fortalezas.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Garras do Shinobi (Incomum)",
          features: [
            {
              name: "Dentes Trava-Lâminas",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Desarmar com o Tekko-kagi mesmo sem Maestria em Armas. Seu dado mínimo de dano com o Tekko-kagi sobe para 1d6, e você ganha deslocamento de escalada igual à metade do seu deslocamento de caminhada em superfícies de madeira, pedra ou terra."
            },
            {
              name: "Pegada de Aço",
              action: "Passiva",
              desc:
                "Quando você desarmar com sucesso uma criatura usando o Tekko-kagi, você pode optar por arremessar a arma dela até 3 metros em qualquer direção ou segurá-la se tiver uma mão livre."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes das Garras (Rara)",
          features: [
            {
              name: "Reflexo de Aço",
              action: "Passiva",
              desc:
                "As quatro hastes afiadas do dorso da sua mão respondem com precisão quase instantânea. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "quebra_laminas",
              name: "Trava-Espadas Shinobi",
              subtitle: "Mestre do desarme, Aparar e contra-ataques punitivos",
              extraMasteries: ["Aparar"],
              chargeName: "Refúgio de Aço",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pinça Quebra-Guarda",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Aparar com o Tekko-kagi. Sempre que uma criatura a 1,5 m errar um ataque corpo a corpo em você (ou quando você reduzir o dano dela com Aparar), pode gastar 1 carga para travar o golpe dela: ela sofre 2d6 de dano Cortante e faz TR de Força ou Destreza (CD da Relíquia + 3 pela Maestria Desarmar) ou é desarmada imediatamente."
                }
              ],
              grau3Features: [
                {
                  name: "Controle de Armamento",
                  action: "Passiva",
                  desc:
                    "Contra criaturas que estejam desarmadas ou usando armas naturais, seus ataques com o Tekko-kagi recebem +1d4 de dano Cortante. Além disso, se a regra de Durabilidade estiver ativa, um sucesso na Pinça Quebra-Guarda pode forçar um teste de durabilidade na arma metálica do inimigo."
                }
              ],
              grau4Features: [
                {
                  name: "Muralha de Quatro Pontas",
                  action: "Passiva",
                  desc:
                    "O dano da Pinça Quebra-Guarda sobe para 3d6 Cortante, e você pode aplicar a Maestria Aparar também contra ataques feitos contra um aliado adjacente a até 1,5 m de você."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença do Desarmador",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você entra em um duelo de velocidade absoluta contra uma criatura a 1,5 m. Realize um ataque com Vantagem: em acerto, a criatura sofre +7d10 de dano Cortante e faz TR de Força (CD da Relíquia + 3). Em falha, qualquer arma ou foco que ela empunhe é arrancado e lançado 6 metros longe, e ela sofre Desvantagem em todos os ataques até o final do próximo turno dela (metade do dano extra em sucesso)."
                }
              ]
            },
            {
              id: "garra_sombra",
              name: "Garra da Noite Silenciosa",
              subtitle: "Escalada total, furtividade em penumbra e execuções",
              extraMasteries: ["Crítico"],
              overrideDcAttrs: ["DES", "SAB"],
              chargeName: "Véus Noturnos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Salto da Sombra",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Crítico (19–20, cumulativa) e seu deslocamento de escalada passa a ser igual ao seu deslocamento completo. Como Ação Bônus, gaste 1 carga para ficar Invisível enquanto estiver em penumbra ou escuridão até o início do seu próximo turno (ou até atacar/conjurar); o primeiro golpe ao sair da invisibilidade causa +2d6 Cortante."
                }
              ],
              grau3Features: [
                {
                  name: "Caçador de Telhados",
                  action: "Passiva",
                  desc:
                    "Você não sofre dano de queda de até 9 metros enquanto empunhar o Tekko-kagi (cravando as garras para frear) e ganha Vantagem em testes de Furtividade (Destreza) em penumbra ou no escuro."
                }
              ],
              grau4Features: [
                {
                  name: "Corte de Execução",
                  action: "Passiva",
                  desc:
                    "O dano extra do Salto da Sombra sobe para +3d6 Cortante. Quando você acerta um crítico com o Tekko-kagi, o alvo também sofre os efeitos de Sangramento automaticamente (sem direito a TR se estiver Ensanguentado)."
                }
              ],
              grau5Features: [
                {
                  name: "Eclipse das Quatro Lâminas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você envolve um raio de 6 metros em penumbra mágica por 1 minuto (que você enxerga normalmente) e desfere uma investida letal contra um inimigo dentro da área. O ataque é feito com Vantagem, sua margem de crítico naquele golpe se estende em +2 (ex.: 17–20) e em acerto causa +8d8 de dano Cortante adicional; se reduzir o alvo a 0 PV, você fica Invisível até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "garras_tempestade",
              name: "Garras do Vento Cortante",
              subtitle: "Ondas de corte projetadas, alcance estendido e raio/gelo",
              extraMasteries: ["Estender"],
              elements: ["Elétrico", "Frio", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Lâminas de Vento",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arco Cortante",
                  action: "1 Carga (como parte de um ataque)",
                  desc:
                    "Você desbloqueia a Maestria Estender (+1,5 m de alcance corpo a corpo!) e escolhe Elétrico, Frio ou Trovejante (+1d4 nos ataques). Ao atacar, pode gastar 1 carga para projetar um corte elemental em linha de 9 metros de comprimento por 1,5 m de largura: criaturas na linha fazem TR de Destreza (CD da Relíquia), sofrendo 2d8 do elemento escolhido em falha ou metade em sucesso."
                }
              ],
              grau3Features: [
                {
                  name: "Rajada Deslizante",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6, e o dano da linha do Arco Cortante aumenta para 3d8. Sempre que usar uma carga de Lâminas de Vento, seu deslocamento aumenta em +3 metros até o fim do turno."
                }
              ],
              grau4Features: [
                {
                  name: "Garras Relampejantes",
                  action: "Passiva",
                  desc:
                    "Seus ataques com o Tekko-kagi ignoram resistências ao elemento escolhido, e você pode realizar Ataques de Oportunidade no seu alcance estendido de 3 metros com ondas cortantes."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade das Mil Garras",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira com velocidade sobrenatural liberando uma espiral de cortes elementais em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 8d10 de dano do seu elemento (metade em sucesso). Até o início do seu próximo turno, ventos cortantes ao seu redor impõem Desvantagem em ataques à distância contra você."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Shinobi (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Tekko-kagi ao dorso da sua mão com uma Ação Bônus, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha em cada Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Aço que Corta o Impossível",
              action: "Passiva",
              desc:
                "Seus golpes com o Tekko-kagi ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, sua velocidade de escalada passa a funcionar até em superfícies lisas ou verticais de pedra polida e metal."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica das Garras Mestras (Lendária)",
          features: [
            {
              name: "Ápice do Mestre Shinobi (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Você ganha uma Reação adicional por rodada que só pode ser usada para ativar as Maestrias Desarmar ou Aparar do Tekko-kagi, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);