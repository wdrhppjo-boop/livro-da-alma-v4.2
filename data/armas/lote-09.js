/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 09: ARMAS DE HASTE (COMPLETA)
   Arquivo: data/armas/lote-09.js
   Armas incluídas (7 — fecha 100% das 7 Armas de Haste do Guia):
     1. Azagaia           (Simples • Perfurante • Arremesso 9/36 • Maestria: Lentidão)
     2. Lança             (Simples • Perfurante • Arremesso 6/18, Versátil (1d8) • Maestria: Drenar)
     3. Tridente          (Marcial • Perfurante • Arremesso 6/18, Versátil (1d10) • Maestria: Derrubar)
     4. Glaive            (Marcial • Cortante   • Pesada, Alcance, Duas Mãos • Maestria: Garantido)
     5. Alabarda          (Marcial • Cortante   • Pesada, Alcance, Duas Mãos • Maestria: Trespassar)
     6. Lança de Montaria (Marcial • Perfurante • Pesada, Alcance, Duas Mãos, Montaria • Maestria: Derrubar)
     7. Lança Longa       (Marcial • Perfurante • Pesada, Alcance, Duas Mãos • Maestria: Empurrar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-09.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 09 — Armas de Haste", [
    /* ========================================================================
       1. AZAGAIA
       ======================================================================== */
    {
      id: "azagaia",
      flavor:
        "Lança leve e equilibrada para o arremesso de longa distância — criada para caçadores e escaramuçadores que querem frear e abater a presa antes que ela alcance a linha de frente.",
      evoAttrs: ["FOR", "DES", "SAB"],
      dcAttrs: ["FOR", "DES", "SAB"],
      graus: {
        1: {
          title: "Grau I — Dardo de Caça (Incomum)",
          features: [
            {
              name: "Voo Rasante",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Lentidão com a Azagaia mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8, e ao arremessar a Azagaia você não sofre Desvantagem em ataques até 18 metros."
            },
            {
              name: "Farpa de Retenção",
              action: "Passiva",
              desc:
                "A Azagaia pode ser sacada livremente como parte do ataque. Quando você acertar uma criatura que já esteja sob efeito de Lentidão, soma +2 ao dano (1x por turno)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ventos da Azagaia (Rara)",
          features: [
            {
              name: "Lança do Horizonte",
              action: "Passiva",
              desc:
                "Sua Azagaia corta o ar como um relâmpago ou um arpão silencioso. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "azagaia_relampago",
              name: "Azagaia do Relâmpago",
              subtitle: "Transforma-se em raio em linha, Elétrico/Trovejante e Retorno",
              elements: ["Elétrico", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Descargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Lança Voltaica",
                  action: "1 Carga (ao arremessar)",
                  desc:
                    "Escolha Elétrico ou Trovejante (+1d4 desse dano nos ataques). A Azagaia sempre retorna à sua mão no fim do ataque. Ao arremessá-la, pode gastar 1 carga para dispará-la como um relâmpago em linha de 18 metros: todos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 3d6 do elemento em falha (metade em sucesso)."
                }
              ],
              grau3Features: [
                {
                  name: "Eco da Tempestade",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6, e o raio em linha da Lança Voltaica sobe para 4d6."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria dos Céus",
                  action: "Passiva",
                  desc:
                    "Seus ataques com a Azagaia ignoram resistências ao elemento escolhido, e inimigos que falharem no TR da Lança Voltaica perdem a Reação até o início do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Lança do Deus da Tempestade",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa a Azagaia aos céus e a faz cair como um trovão apocalíptico em um ponto a até 36 metros (esfera de 6 metros de raio). Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 de dano do seu elemento (metade em sucesso) e ficando Atordoados até o início do seu próximo turno em falha."
                }
              ]
            },
            {
              id: "azagaia_cacador",
              name: "Azagaia do Caçador de Feras",
              subtitle: "Estender, Sangramento e prender a presa ao solo",
              extraMasteries: ["Estender", "Sangramento"],
              chargeName: "Instintos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Cravar no Chão",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 36 m!) e Sangramento com a Azagaia. Ao acertar um arremesso, pode gastar 1 carga para causar +1d8 Perfurante extra e reduzir o deslocamento do alvo à metade até o fim do turno dele (TR de Força CD da Relíquia ou deslocamento 0)."
                }
              ],
              grau3Features: [
                {
                  name: "Faro de Presa",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Ensanguentadas ou sob Hemorragia, seus ataques com a Azagaia causam +1d6 Perfurante extra (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Farpa Profunda",
                  action: "Passiva",
                  desc:
                    "O dano de Cravar no Chão sobe para +2d8 Perfurante. Além disso, a Azagaia retorna à sua mão com um comando livre no fim do seu turno."
                }
              ],
              grau5Features: [
                {
                  name: "Arremesso da Caçada Suprema",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere um arremesso perfeito a até 36 metros ignorando Meia e Três-Quartos de Cobertura. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d10 Perfurante e aplica Hemorragia severa (3d6/turno; TR no fim do turno encerra)."
                }
              ]
            },
            {
              id: "azagaia_escaramuca",
              name: "Azagaia do Escaramuçador",
              subtitle: "Afligir, Ágil e mobilidade veloz em curta/média distância",
              extraMasteries: ["Afligir", "Ágil"],
              chargeName: "Passos Rápidos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arremesso e Recuo",
                  action: "1 Carga (ao atacar)",
                  desc:
                    "Você desbloqueia as Maestrias Afligir e Ágil com a Azagaia. Ao acertar um ataque (corpo a corpo ou arremesso), pode gastar 1 carga para causar +1d8 Perfurante extra e mover-se até 4,5 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Troca Fluida",
                  action: "Passiva",
                  desc:
                    "Se você atacar um inimigo em corpo a corpo e depois se afastar, seu próximo arremesso com a Azagaia contra ele no mesmo turno tem Vantagem."
                }
              ],
              grau4Features: [
                {
                  name: "Ritmo Implacável",
                  action: "Passiva",
                  desc:
                    "O dano do Arremesso e Recuo sobe para +2d8 Perfurante e o deslocamento gratuito sobe para 6 metros."
                }
              ],
              grau5Features: [
                {
                  name: "Saraivada do Vento",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma sequência frenética de arremessos ou estocadas em até 3 inimigos a até 18 metros. Realize 3 ataques com Vantagem (cada acerto causa +2d8 Perfurante extra) e você pode mover-se até metade do seu deslocamento sem provocar Ataques de Oportunidade."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Azagaia (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Azagaia à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Ponta sem Vento",
              action: "Passiva",
              desc:
                "Seus golpes com a Azagaia ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Azagaia Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Lançador (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um arremesso com a Azagaia, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. LANÇA
       ======================================================================== */
    {
      id: "lanca",
      flavor:
        "A arma mais antiga da civilização — simples, mortal e confiável em uma ou duas mãos, capaz de manter feras e guerreiros à distância com precisão incansável.",
      evoAttrs: ["FOR", "DES", "CON"],
      dcAttrs: ["FOR", "DES", "CON"],
      graus: {
        1: {
          title: "Grau I — Haste Fiel (Incomum)",
          versatileUpgradeDie: "1d10",
          features: [
            {
              name: "Postura de Falange",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com a Lança mesmo sem possuir Maestria em Armas. Quando empunhada com duas mãos (Versátil), seu dado de dano sobe para 1d10."
            },
            {
              name: "Estocada Defensiva",
              action: "Passiva",
              desc:
                "Enquanto estiver usando um escudo e a Lança em uma mão, você recebe +1 nas jogadas de dano contra criaturas que erraram um ataque contra você desde o seu último turno."
            }
          ]
        },
        2: {
          title: "Grau II — Três Formas da Lança (Rara)",
          features: [
            {
              name: "Ponta da Coragem",
              action: "Passiva",
              desc:
                "A simplicidade da Lança esconde um potencial ilimitado para muralhas de escudos, saltos acrobáticos e chamas sagradas. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "lanca_falange",
              name: "Lança da Falange",
              subtitle: "Estender, Aparar e barreira impenetrável com escudo",
              extraMasteries: ["Estender", "Aparar"],
              chargeName: "Posturas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estocada de Contenção",
                  action: "1 Carga (ao acertar ou Reação)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance corpo a corpo permanente de 3 metros!) e Aparar com a Lança. Ao acertar um ataque, pode gastar 1 carga para causar +1d8 Perfurante e empurrar o alvo 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Muralha de Escudos e Haste",
                  action: "Passiva",
                  desc:
                    "Enquanto empunhar a Lança com um escudo, inimigos que entrarem no seu alcance de 3 metros provocam Ataque de Oportunidade."
                }
              ],
              grau4Features: [
                {
                  name: "Linha Inquebrável",
                  action: "Passiva",
                  desc:
                    "O dano da Estocada de Contenção sobe para +2d8 Perfurante e a redução de dano de Aparar sobe em +2."
                }
              ],
              grau5Features: [
                {
                  name: "Falange Lendária",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você se torna uma fortaleza viva: ganha Pontos de Vida Temporários iguais a 4 × seu nível, +2 na CA, uma Reação extra exclusiva para Aparar ou Ataque de Oportunidade, e seus golpes aplicam Drenar automaticamente (1x/turno)."
                }
              ]
            },
            {
              id: "lanca_dragao",
              name: "Lança do Dragão Celeste",
              subtitle: "Saltos altos, ataques aéreos e dano Radiante/Fogo/Elétrico",
              elements: ["Radiante", "Fogo", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Saltos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Mergulho do Dragão",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Radiante, Fogo ou Elétrico (+1d4 desse dano nos ataques). Ao acertar um ataque após se mover pelo menos 3 metros (ou saltar), pode gastar 1 carga para causar +2d6 desse elemento e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Asas de Vento",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sua distância de salto é dobrada e você ignora dano de queda de até 9 metros enquanto empunhar a Lança."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria do Céu",
                  action: "Passiva",
                  desc:
                    "O dano do Mergulho do Dragão sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Queda do Meteoro Dracônico",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você salta até 12 metros e desaba sobre um alvo em uma Emanação de 4,5 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e caindo Caídos em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "lanca_retorno",
              name: "Lança do Arremesso Perfeito",
              subtitle: "Retorno automático, Afligir e versatilidade total",
              extraMasteries: ["Afligir", "Crítico"],
              chargeName: "Arremessos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arremesso Perfura-Céu",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Afligir e Crítico (19–20, cumulativa) com a Lança. Sempre que arremessá-la, ela retorna à sua mão no fim do ataque. Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra."
                }
              ],
              grau3Features: [
                {
                  name: "Distância Ampliada",
                  action: "Passiva",
                  desc:
                    "O alcance normal de arremesso da Lança sobe para 12 metros (longo 24 metros) e ignora Meia Cobertura."
                }
              ],
              grau4Features: [
                {
                  name: "Estocada Implacável",
                  action: "Passiva",
                  desc:
                    "O dano do Arremesso Perfura-Céu sobe para +2d8 Perfurante. Ao confirmar um crítico, você recupera 1 carga."
                }
              ],
              grau5Features: [
                {
                  name: "Lança do Horizonte",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa a Lança com força absoluta em uma linha de 24 metros de comprimento por 1,5 m de largura. Todos os inimigos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano Perfurante em falha (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Lança (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Lança à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Ponta da Lenda",
              action: "Passiva",
              desc:
                "Seus golpes com a Lança ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base com 1 mão sobe para 1d8 (1d10 com 2 mãos)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Lança Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Haste Fiel (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Lança, você pode aplicar automaticamente a Maestria Drenar mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. TRIDENTE
       ======================================================================== */
    {
      id: "tridente",
      flavor:
        "Três pontas farpadas forjadas para o domínio dos mares e das arenas — excelente para derrubar monstros, prender armas e lutar submerso sem hesitação.",
      evoAttrs: ["FOR", "DES", "SAB"],
      dcAttrs: ["FOR", "DES", "SAB"],
      graus: {
        1: {
          title: "Grau I — Três Pontas das Marés (Incomum)",
          versatileUpgradeDie: "1d12",
          features: [
            {
              name: "Domínio Submerso",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Derrubar com o Tridente mesmo sem possuir Maestria em Armas. Quando empunhado com duas mãos (Versátil), seu dado de dano sobe para 1d12, e você nunca tem Desvantagem para atacar debaixo d'água."
            },
            {
              name: "Farpas de Gladiador",
              action: "Passiva",
              desc:
                "Quando você derrubar uma criatura usando a Maestria Derrubar, ela sofre +2 de dano Perfurante adicional sempre que você a acertar enquanto estiver Caída (1x por turno)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Reinos do Tridente (Rara)",
          features: [
            {
              name: "Poder das Águas e da Arena",
              action: "Passiva",
              desc:
                "As três pontas canalizam a fúria do oceano, o raio da tormenta ou a astúcia do gladiador. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "tridente_mares",
              name: "Tridente do Senhor dos Mares",
              subtitle: "Frio/Trovejante, ondas de empurrão e natação",
              elements: ["Frio", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Marés",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Onda Esmagadora",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Frio ou Trovejante (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para liberar uma onda de água em cone de 4,5 metros atrás do alvo: +2d6 desse elemento e TR de Força (CD da Relíquia) ou o alvo é empurrado 3 metros e cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Fôlego Oceânico",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Você ganha deslocamento de natação igual ao seu deslocamento de caminhada e consegue respirar embaixo d'água."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria do Maelstrom",
                  action: "Passiva",
                  desc:
                    "O dano da Onda Esmagadora sobe para +3d6 e ignora resistências a Frio/Trovejante."
                }
              ],
              grau5Features: [
                {
                  name: "Tsunami de Poseidon",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você ergue o Tridente e invoca uma parede de água violenta em cone de 12 metros. Todos os inimigos no cone fazem TR de Força (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Frio ou Trovejante), sendo empurrados 6 metros e caindo Caídos em falha (metade do dano em sucesso)."
                }
              ]
            },
            {
              id: "tridente_gladiador",
              name: "Tridente do Retiário",
              subtitle: "Desarmar, Afligir e domínio de rede e arena",
              extraMasteries: ["Desarmar", "Afligir"],
              chargeName: "Fintas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Garfo Trava-Armas",
                  action: "1 Carga (ao acertar ou Reação)",
                  desc:
                    "Você desbloqueia as Maestrias Desarmar e Afligir com o Tridente. Ao acertar ou usar Desarmar em Reação, pode gastar 1 carga para causar +1d8 Perfurante e forçar TR de Força (CD da Relíquia + 3) ou o alvo larga a arma empunhada."
                }
              ],
              grau3Features: [
                {
                  name: "Instinto de Arena",
                  action: "Passiva",
                  desc:
                    "Contra criaturas Caídas ou desarmadas, seus ataques com o Tridente recebem +1d6 de dano Perfurante extra (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Estocada Final",
                  action: "Passiva",
                  desc:
                    "O dano do Garfo Trava-Armas sobe para +2d8 Perfurante. Além disso, o Tridente sempre retorna à sua mão ao ser arremessado."
                }
              ],
              grau5Features: [
                {
                  name: "Julgamento da Arena",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você prende e derruba uma criatura a até 6 metros com maestria absoluta. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d10 Perfurante, derruba o alvo Caído e o desarma automaticamente."
                }
              ]
            },
            {
              id: "tridente_tormenta",
              name: "Tridente do Raio",
              subtitle: "Elétrico em linha, Retorno e alcance ampliado",
              extraMasteries: ["Estender"],
              elements: ["Elétrico", "Radiante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Raios",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Dardo Relâmpago",
                  action: "1 Carga (ao arremessar)",
                  desc:
                    "Você desbloqueia a Maestria Estender (alcance normal 18 m!) e escolhe Elétrico ou Radiante (+1d4 desse dano nos ataques). O Tridente retorna à sua mão ao ser arremessado. Ao acertar, gaste 1 carga para causar +2d6 desse elemento e impedir o alvo de usar Reações até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Coroa de Faíscas",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra criaturas usando armadura metálica ou submersas, você causa +2 de dano extra do seu elemento (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Tempestade nas Pontas",
                  action: "Passiva",
                  desc:
                    "O dano do Dardo Relâmpago sobe para +3d6 e ignora resistências a Elétrico/Radiante."
                }
              ],
              grau5Features: [
                {
                  name: "Tridente do Trovão Celestial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança o Tridente em uma linha de 24 metros de comprimento por 1,5 m de largura. Todos os inimigos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 9d10 de dano do seu elemento (metade em sucesso) e ficando Atordoados até o início do seu próximo turno em falha."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Tridente (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Tridente à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Três Pontas Lendárias",
              action: "Passiva",
              desc:
                "Seus golpes com o Tridente ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base com 1 mão sobe para 1d10 (1d12 com 2 mãos)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Tridente Lendário (Lendária)",
          features: [
            {
              name: "Ápice das Marés (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com o Tridente contra um alvo Caído, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. GLAIVE
       ======================================================================== */
    {
      id: "glaive",
      flavor:
        "Uma lâmina longa de espada montada em uma haste pesada — varre o campo de batalha em arcos fluidos e garante que nenhum inimigo escape sem sentir o frio do aço.",
      evoAttrs: ["FOR", "DES", "CON"],
      dcAttrs: ["FOR", "DES", "CON"],
      graus: {
        1: {
          title: "Grau I — Haste Cortante (Incomum)",
          features: [
            {
              name: "Arco Certeiro",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Garantido com a Glaive mesmo sem possuir Maestria em Armas. O dano mínimo da Maestria Garantido com a Glaive recebe +1 adicional."
            },
            {
              name: "Controle de Perímetro",
              action: "Passiva",
              desc:
                "Enquanto empunhar a Glaive, quando você acertar um Ataque de Oportunidade contra uma criatura tentando entrar ou sair do seu alcance de 3 metros, pode reduzir a velocidade dela em 3 metros até o fim do turno."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes da Glaive (Rara)",
          features: [
            {
              name: "Lâmina da Haste",
              action: "Passiva",
              desc:
                "A Glaive une alcance absoluto, velocidade de corte e controle territorial. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "glaive_sentinela",
              name: "Sentinela do Alcance",
              subtitle: "Estender, Aparar e parar inimigos no alcance máximo",
              extraMasteries: ["Estender", "Aparar"],
              chargeName: "Sentinelas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Golpe de Perímetro",
                  action: "1 Carga (ao acertar ou Oportunidade)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance corpo a corpo permanente de 4,5 metros!) e Aparar com a Glaive. Ao acertar um ataque, pode gastar 1 carga para causar +1d10 Cortante extra e reduzir o deslocamento do alvo a 0 até o final do turno dele (se for Ataque de Oportunidade)."
                }
              ],
              grau3Features: [
                {
                  name: "Vigilância de 4,5 m",
                  action: "Passiva",
                  desc:
                    "Inimigos que entrarem pela primeira vez no seu alcance de 4,5 metros provocam Ataque de Oportunidade."
                }
              ],
              grau4Features: [
                {
                  name: "Barreira de Aço",
                  action: "Passiva",
                  desc:
                    "O dano do Golpe de Perímetro sobe para +2d10 Cortante. Mesmo em erro, o dano da Maestria Garantido inclui o bônus numérico do Material."
                }
              ],
              grau5Features: [
                {
                  name: "Território Inviolável",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você domina todo o espaço em uma Emanação de 4,5 metros: você ganha uma Reação adicional por rodada para Ataques de Oportunidade ou Aparar, e todos os inimigos que iniciarem o turno na área sofrem 2d6 de dano Cortante."
                }
              ]
            },
            {
              id: "glaive_turbilhao",
              name: "Glaive do Redemoinho",
              subtitle: "Trespassar amplo, varreduras rápidas e dano em horda",
              extraMasteries: ["Trespassar", "Derrubar"],
              chargeName: "Varreduras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Varredura Fluida",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Derrubar com a Glaive. Ao acertar, pode gastar 1 carga para causar +1d8 Cortante extra e permitir que o ataque de Trespassar atinja inimigos a até 3 metros do alvo original."
                }
              ],
              grau3Features: [
                {
                  name: "Embale Contínuo",
                  action: "Passiva",
                  desc:
                    "Quando você ativar Trespassar com a Glaive, soma seu modificador de Força completo ao dano do segundo ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Arco Mortal",
                  action: "Passiva",
                  desc:
                    "O dano da Varredura Fluida sobe para +2d8 Cortante. Alvos atingidos por Trespassar fazem TR de Força (CD da Relíquia) ou caem Caídos."
                }
              ],
              grau5Features: [
                {
                  name: "Dança do Dragão da Glaive",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a Glaive em um arco de 4,5 metros ao seu redor. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia): em falha, sofrem 9d8 de dano Cortante e caem Caídos (metade do dano e sem cair em sucesso)."
                }
              ]
            },
            {
              id: "glaive_elemental",
              name: "Glaive do Horizonte Elemental",
              subtitle: "Fogo, Frio ou Elétrico em arcos de longa distância",
              elements: ["Fogo", "Frio", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Arcos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Onda da Lâmina",
                  action: "1 Carga (ao atacar)",
                  desc:
                    "Escolha Fogo, Frio ou Elétrico (+1d4 desse dano nos ataques). Ao atacar, pode gastar 1 carga para projetar um arco elemental em cone de 4,5 metros: +2d6 desse elemento no alvo e TR de Destreza (CD da Relíquia) para metade nos demais."
                }
              ],
              grau3Features: [
                {
                  name: "Rastro Elemental",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Mesmo em erro, o dano da Maestria Garantido soma +2 de dano do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Fio Elemental",
                  action: "Passiva",
                  desc:
                    "O dano da Onda da Lâmina sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Crescente da Tormenta",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um arco gigante de energia em uma linha de 18 metros por 3 metros de largura. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Glaive (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Glaive às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Haste Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com a Glaive ignoram resistência a dano Cortante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d12."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Glaive Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Haste Cortante (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). O dano da Maestria Garantido com a Glaive passa a ser igual ao dobro do seu modificador de Força, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. ALABARDA
       ======================================================================== */
    {
      id: "alabarda",
      flavor:
        "A rainha das armas de haste — combina a lâmina de um machado, a ponta de uma lança e um gancho traseiro para derrubar cavaleiros e varrer exércitos inteiros.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Lâmina de Guarda (Incomum)",
          features: [
            {
              name: "Corte de Formação",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Trespassar com a Alabarda mesmo sem possuir Maestria em Armas. O golpe extra de Trespassar pode atingir inimigos a até 3 metros do alvo original."
            },
            {
              name: "Versatilidade de Ponta",
              action: "Passiva",
              desc:
                "Em cada ataque com a Alabarda, você pode escolher causar dano Cortante (machado) ou Perfurante (ponta da lança)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ordens da Alabarda (Rara)",
          features: [
            {
              name: "Soberania do Campo",
              action: "Passiva",
              desc:
                "Uma única alabarda bem posicionada dita por onde o inimigo pode avançar. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "alabarda_guarda_real",
              name: "Guarda Real",
              subtitle: "Derrubar, Desarmar e frear investidas de cavalaria",
              extraMasteries: ["Derrubar", "Desarmar"],
              chargeName: "Ordens",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Gancho de Infantaria",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Desarmar com a Alabarda. Ao acertar uma criatura Grande ou menor (ou montada), pode gastar 1 carga para causar +1d10 Cortante/Perfurante e forçar TR de Força (CD da Relíquia) ou o alvo cai Caído e é puxado 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Quebra-Carga",
                  action: "Passiva",
                  desc:
                    "Contra criaturas que se moveram pelo menos 3 metros no último turno, seus Ataques de Oportunidade com a Alabarda têm Vantagem e causam +1d6 de dano extra."
                }
              ],
              grau4Features: [
                {
                  name: "Sentinela Real",
                  action: "Passiva",
                  desc:
                    "O dano do Gancho de Infantaria sobe para +2d10. Além disso, inimigos Caídos próximos a você têm Desvantagem ao tentar se levantar."
                }
              ],
              grau5Features: [
                {
                  name: "Muralha da Guarda Imperial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você varre o arco frontal de 4,5 metros derrubando tudo à sua frente. Todos os inimigos na área fazem TR de Força (CD da Relíquia): em falha, sofrem 9d8 de dano Cortante, caem Caídos e têm velocidade reduzida a 0 até o fim do turno deles."
                }
              ]
            },
            {
              id: "alabarda_ceifa",
              name: "Alabarda do Carrasco",
              subtitle: "Trespassar em cadeia, Crítico e execução brutal",
              extraMasteries: ["Crítico", "Empurrar"],
              chargeName: "Execuções",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Varredura Brutal",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Empurrar com a Alabarda. Ao acertar, pode gastar 1 carga para causar +1d10 de dano extra e somar seu modificador de Força completo ao ataque extra de Trespassar."
                }
              ],
              grau3Features: [
                {
                  name: "Terror da Infantaria",
                  action: "Passiva",
                  desc:
                    "Ao confirmar um acerto crítico com a Alabarda, você soma +1d12 extra ao dano e pode ativar Trespassar mesmo que já tenha usado neste turno."
                }
              ],
              grau4Features: [
                {
                  name: "Lâmina Imparável",
                  action: "Passiva",
                  desc:
                    "O dano da Varredura Brutal sobe para +2d10 (ou +3d10 contra alvos Ensanguentados)."
                }
              ],
              grau5Features: [
                {
                  name: "Guilhotina da Alabarda",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere um corte brutal contra uma criatura a até 3 metros. Faça um ataque com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 9d10 de dano Cortante e empurra o alvo 4,5 metros."
                }
              ]
            },
            {
              id: "alabarda_sagrada",
              name: "Alabarda da Cruzada",
              subtitle: "Radiante/Fogo/Elétrico e proteção de aliados",
              elements: ["Radiante", "Fogo", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Selos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Golpe da Ordem",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Radiante, Fogo ou Elétrico (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento e conceder +2 na CA ao aliado mais próximo a até 3 m até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Brilho da Haste",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra Mortos-Vivos e Corruptores, seus ataques causam +1d6 de dano extra (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Justiça Elemental",
                  action: "Passiva",
                  desc:
                    "O dano do Golpe da Ordem sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Bandeira do Sol",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você finca a Alabarda no chão liberando uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso). Aliados na área recuperam 3d8 PV."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Alabarda (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Alabarda às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Lâmina Soberana",
              action: "Passiva",
              desc:
                "Seus golpes com a Alabarda ignoram resistência a dano Cortante/Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d12."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Alabarda Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Guarda Real (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Alabarda, você pode ativar Trespassar mesmo sem matar o alvo e somar seu modificador completo ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       6. LANÇA DE MONTARIA
       ======================================================================== */
    {
      id: "lanca_montaria",
      flavor:
        "Lança cônica de cavalaria projetada para converter a velocidade de um corcel em um impacto perfurante capaz de derrubar qualquer guerreiro da sela.",
      evoAttrs: ["FOR", "CON", "CAR"],
      dcAttrs: ["FOR", "CON", "CAR"],
      graus: {
        1: {
          title: "Grau I — Impacto da Carga (Incomum)",
          features: [
            {
              name: "Carga de Cavalaria",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Derrubar com a Lança de Montaria mesmo sem possuir Maestria em Armas. Enquanto estiver montado, pode empunhá-la com 1 mão (propriedade Montaria) e ao se mover pelo menos 6 metros em linha reta antes de atacar, soma +1d4 de dano Perfurante (1x por turno)."
            },
            {
              name: "Guarda Cônica",
              action: "Passiva",
              desc:
                "A proteção cônica da empunhadura concede Vantagem em TR contra ser empurrado ou derrubado da montaria."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ordens da Cavalaria (Rara)",
          features: [
            {
              name: "Momentum Absoluto",
              action: "Passiva",
              desc:
                "O galope se transforma em uma seta imparável de aço e madeira. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "montaria_trovao",
              name: "Investida do Trovão",
              subtitle: "Empurrar, dano massivo em carga e derrubar blindados",
              extraMasteries: ["Empurrar"],
              chargeName: "Investidas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Impacto de Torneio",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Empurrar com a Lança de Montaria. Ao acertar após se mover pelo menos 3 metros (ou montado), pode gastar 1 carga para causar +1d12 Perfurante extra e empurrar o alvo 4,5 metros, derrubando-o Caído se falhar no TR de Força (CD da Relíquia)."
                }
              ],
              grau3Features: [
                {
                  name: "Embalo de Guerra",
                  action: "Passiva",
                  desc:
                    "O dano extra da Carga de Cavalaria sobe para +1d8 Perfurante e o deslocamento da sua montaria aumenta em +3 metros."
                }
              ],
              grau4Features: [
                {
                  name: "Ariete de Aço",
                  action: "Passiva",
                  desc:
                    "O dano do Impacto de Torneio sobe para +2d12 Perfurante e causa o dobro do dano em estruturas mundanas."
                }
              ],
              grau5Features: [
                {
                  name: "Carga da Cavalaria Imortal",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você avança até 12 metros em linha reta (sem provocar Ataques de Oportunidade) atravessando inimigos. Todos no caminho fazem TR de Força (CD da Relíquia): em falha, sofrem 9d10 de dano Perfurante, caem Caídos e são arremessados 4,5 metros para os lados (metade em sucesso)."
                }
              ]
            },
            {
              id: "montaria_paladino",
              name: "Lança da Cruzada Sagrada",
              subtitle: "Dano Radiante/Fogo, inspiração de aliados e proteção",
              elements: ["Radiante", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Votos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estandarte de Luz",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Radiante ou Fogo (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento e conceder Pontos de Vida Temporários iguais ao seu Bônus de Proficiência a você e à sua montaria."
                }
              ],
              grau3Features: [
                {
                  name: "Montaria Abençoada",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sua montaria recebe +2 na CA e resistência ao elemento escolhido enquanto você estiver montado."
                }
              ],
              grau4Features: [
                {
                  name: "Lança da Alvorada",
                  action: "Passiva",
                  desc:
                    "O dano do Estandarte de Luz sobe para +3d6 e ignora resistências a Radiante/Fogo."
                }
              ],
              grau5Features: [
                {
                  name: "Juízo do Cavaleiro Celestial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma onda de luz divina em uma linha de 18 metros por 3 metros de largura. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 9d10 de dano do seu elemento e ficando Cegos até o início do seu próximo turno em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "montaria_justa",
              name: "Lança do Campeão da Justa",
              subtitle: "Crítico expandido, Estender e duelos à distância curta",
              extraMasteries: ["Estender", "Crítico"],
              chargeName: "Pontos de Justa",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Mira no Elmo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance corpo a corpo de 4,5 metros!) e Crítico (19–20, cumulativa). Ao acertar, pode gastar 1 carga para causar +1d10 Perfurante extra e reduzir a CA do alvo em −2 até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Estabilidade Absoluta",
                  action: "Passiva",
                  desc:
                    "Você não sofre Desvantagem ao atacar inimigos a 1,5 m com a Lança de Montaria."
                }
              ],
              grau4Features: [
                {
                  name: "Impacto de Campeão",
                  action: "Passiva",
                  desc:
                    "O dano da Mira no Elmo sobe para +2d10 Perfurante. Ao confirmar um crítico, o alvo cai Caído automaticamente se for Grande ou menor."
                }
              ],
              grau5Features: [
                {
                  name: "O Golpe da Justa Final",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você mira o ponto mais vulnerável de uma criatura a até 4,5 metros. Faça um ataque com Vantagem e margem de crítico expandida em +2: em acerto, causa o dano da arma + 9d10 Perfurante e atordoa o alvo até o início do seu próximo turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Lança de Montaria (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Lança de Montaria à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Ponta Imparável",
              action: "Passiva",
              desc:
                "Seus golpes com a Lança de Montaria ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d12."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Lança de Montaria (Lendária)",
          features: [
            {
              name: "Ápice do Cavaleiro (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Lança de Montaria após se mover pelo menos 3 metros, você soma seu modificador de Força completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       7. LANÇA LONGA (PIQUE)
       ======================================================================== */
    {
      id: "lanca_longa",
      flavor:
        "Pique colossal de infantaria feito para manter monstros e cavalarias bem longe do grupo — ninguém atravessa a ponta desta haste sem pagar o preço em sangue.",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Muralha de Pontas (Incomum)",
          features: [
            {
              name: "Distância Segura",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Empurrar com a Lança Longa mesmo sem possuir Maestria em Armas. Quando você empurrar um inimigo com ela, pode escolher empurrá-lo até 4,5 metros diretamente para trás."
            },
            {
              name: "Muralha de Aço",
              action: "Passiva",
              desc:
                "Enquanto empunhar a Lança Longa, inimigos que entrarem no seu alcance de 3 metros provocam Ataque de Oportunidade."
            }
          ]
        },
        2: {
          title: "Grau II — Três Formações da Lança Longa (Rara)",
          features: [
            {
              name: "Fronteira Inabalável",
              action: "Passiva",
              desc:
                "Sua haste longa dita o limite exato onde o inimigo pode pisar. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "pique_falange",
              name: "Pique do Bastião",
              subtitle: "Estender (4,5 m), parar movimento a 0 e controle total",
              extraMasteries: ["Estender", "Derrubar"],
              chargeName: "Bloqueios",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estocada Barreira",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance corpo a corpo permanente de 4,5 metros!) e Derrubar com a Lança Longa. Ao acertar um ataque, pode gastar 1 carga para causar +1d10 Perfurante extra e reduzir o deslocamento do alvo a 0 até o fim do turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Domínio de 4,5 m",
                  action: "Passiva",
                  desc:
                    "Inimigos que entrarem no seu alcance de 4,5 metros provocam Ataque de Oportunidade, e você tem +1 na jogada de ataque em Ataques de Oportunidade."
                }
              ],
              grau4Features: [
                {
                  name: "Muralha Perfeita",
                  action: "Passiva",
                  desc:
                    "O dano da Estocada Barreira sobe para +2d10 Perfurante e o alvo empurrado cai Caído se falhar no TR de Força."
                }
              ],
              grau5Features: [
                {
                  name: "Bosque de Piques",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, seu perímetro de 4,5 metros torna-se intransponível: você ganha uma Reação adicional por rodada para Ataques de Oportunidade, inimigos que iniciarem o turno a até 4,5 m sofrem 2d6 Perfurante e não podem usar Desengajar contra você."
                }
              ]
            },
            {
              id: "pique_perfura",
              name: "Pique Fura-Colossos",
              subtitle: "Crítico expandido, Trespassar em linha e dano em Enormes+",
              extraMasteries: ["Crítico", "Trespassar"],
              chargeName: "Estocadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Transfixar",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Trespassar com a Lança Longa. Ao acertar, pode gastar 1 carga para causar +1d10 Perfurante extra (sobe para +2d10 se o alvo for Grande ou maior)."
                }
              ],
              grau3Features: [
                {
                  name: "Perfuração Dupla",
                  action: "Passiva",
                  desc:
                    "Quando você ativar Trespassar com a Lança Longa, pode atingir um inimigo atrás do alvo original (a até 3 m) somando seu modificador de Força completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Ponta Destruidora",
                  action: "Passiva",
                  desc:
                    "O dano de Transfixar sobe para +2d10 (+3d10 contra Grandes+). Ao confirmar um crítico, você recupera 1 carga."
                }
              ],
              grau5Features: [
                {
                  name: "Lança que Perfura o Horizonte",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma estocada colossal em uma linha de 12 metros de comprimento por 1,5 m de largura. Todos os inimigos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 9d10 de dano Perfurante em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "pique_elemental",
              name: "Pique da Tormenta",
              subtitle: "Elétrico, Frio ou Fogo projetado da ponta longa",
              elements: ["Elétrico", "Frio", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Descargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Ponta Energizada",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico, Frio ou Fogo (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento e empurrar o alvo 3 metros adicionais."
                }
              ],
              grau3Features: [
                {
                  name: "Choque / Gelo à Distância",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você acertar um Ataque de Oportunidade, o alvo sofre automaticamente +1d6 do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria da Ponta",
                  action: "Passiva",
                  desc:
                    "O dano da Ponta Energizada sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Raio do Pique Celestial",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um feixe de energia da ponta da Lança Longa em uma linha de 18 metros por 3 metros de largura. Todos os inimigos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 9d10 de dano do seu elemento (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Lança Longa (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Lança Longa às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Aço sem Passagem",
              action: "Passiva",
              desc:
                "Seus golpes com a Lança Longa ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d12."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Lança Longa (Lendária)",
          features: [
            {
              name: "Ápice da Infantaria (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Lança Longa, você pode empurrar o alvo 3 metros e reduzir a velocidade dele em 3 metros gratuitamente, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);