/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.1 — EXPANSÃO PARTE 3 (100% FIEL AO PDF — PÁG. 161)
   Arquivo: data/armaduras-pesadas.js
   Dependência: data/armas/registro.js e data/titulos-escudos.js (GRIMORIO_DEFESAS)
   Armaduras incluídas (5 — fecha 100% das 15 Armaduras e 6 Escudos do Guia!):
     ARMADURA PESADA (5 — CA Base fixa, sem mod. de DES, exatas da Pág. 161):
       1. Cota de Anéis       (CA 14 • Sem req. FOR • Desv. Furtividade • 20 kg • 20 po)
       2. Cota de Malha       (CA 16 • FOR 13       • Desv. Furtividade • 27 kg • 75 po)
       3. Cota de Talas       (CA 17 • FOR 15       • Desv. Furtividade • 30 kg • 250 po)
       4. Placas              (CA 18 • FOR 15       • Desv. Furtividade • 32 kg • 750 po)
       5. Placas Encouraçada  (CA 19 • FOR 17       • Desv. Furtividade • 45 kg • 2.000 po)
   Regra: Opção A (Bônus numérico de CA vem exclusivamente do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades táticas, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_DEFESAS || typeof global.GRIMORIO_DEFESAS.registerDefenseBatch !== "function") {
    console.error("GRIMORIO_DEFESAS não encontrado. Carregue data/titulos-escudos.js antes de data/armaduras-pesadas.js.");
    return;
  }

  global.GRIMORIO_DEFESAS.registerDefenseBatch("Expansão Defensiva III — Armaduras Pesadas do Guia (5)", [
    /* ========================================================================
       1. COTA DE ANÉIS (PESADA — Pág. 161: CA 14 • Sem FOR • Desv. • 20kg • 20po)
       ======================================================================== */
    {
      id: "cota_aneis",
      name: "Cota de Anéis",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Pesada",
      proficiency: "Armadura Pesada",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_ringmail",
      acBase: 14,
      acBonus: 0,
      dexCap: 0,
      strReq: 0,
      stealthDisadvantage: true,
      donTime: "10 Minutos",
      doffTime: "5 Minutos",
      damageDie: "Especial",
      damageTypes: ["Concussão"],
      properties: ["Armadura Pesada", "Desv. Furtividade"],
      baseMastery: null,
      weightKg: 20,
      costPo: 20,
      defaultMaterial: "ferro",
      evoAttrs: ["CON", "FOR", "SAB"],
      dcAttrs: ["CON", "FOR", "SAB"],
      flavor:
        "Couro grosso coberto por fileiras de grossos anéis de metal costurados lado a lado (CA 14, sem req. de FOR) — acessível, resistente e capaz de aguentar longas campanhas longe de qualquer forja.",
      graus: {
        1: {
          title: "Grau I — Anéis Reforçados (Incomum)",
          features: [
            {
              name: "Costura de Campanha",
              action: "Passiva",
              desc:
                "Os anéis costurados sobre o couro espesso amortecem cortes e estocadas: você reduz todo dano Cortante e Perfurante não mágico sofrido em 2 e tem Vantagem em testes para resistir a ser empurrado."
            },
            {
              name: "Fácil Manutenção",
              action: "Passiva",
              desc:
                "Sem placas complexas para emperrar, você pode vestir a Cota de Anéis na metade do tempo (5 minutos) e recebe +2 em testes de ferramentas ou reparos de Descanso Curto nela."
            }
          ]
        },
        2: {
          title: "Grau II — Três Linhas da Cota de Anéis (Rara)",
          features: [
            {
              name: "Aro de Ferro",
              action: "Passiva",
              desc:
                "Cada anel metálico torna-se um ponto de ancoragem para resistência marcial, proteção de fronteira ou runas elementais. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "aneis_fronteira",
              name: "Cota da Guarda da Fronteira",
              subtitle: "Proteção de aliados, interceptação e vigor constante",
              chargeName: "Vigílias",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Interpor o Ombro",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando um aliado a até 1,5 m de você sofrer dano de um ataque, gaste 1 carga como Reação para absorver metade desse dano no lugar dele (reduzindo a parcela que você recebe em 1d8 + seu modificador de Constituição)."
                }
              ],
              grau3Features: [
                {
                  name: "Firme na Linha",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver a até 1,5 m de um aliado, tanto você quanto esse aliado ganham +1 em Testes de Resistência de Força e Constituição."
                }
              ],
              grau4Features: [
                {
                  name: "Muralha de Anéis",
                  action: "Passiva",
                  desc:
                    "A redução de dano de Interpor o Ombro sobe para 2d8 + Constituição, e o alcance da reação aumenta para 3 metros (dando um passo rápido até o aliado sem provocar Ataques de Oportunidade)."
                }
              ],
              grau5Features: [
                {
                  name: "Juramento da Fronteira",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você se torna o escudo vivo do grupo: ganha Pontos de Vida Temporários iguais a 4 × seu nível, resistência a dano Cortante, Perfurante e de Concussão, e uma Reação adicional por rodada exclusiva para usar Interpor o Ombro."
                }
              ]
            },
            {
              id: "aneis_runicos",
              name: "Cota dos Anéis Rúnicos",
              subtitle: "Runas de Frio, Fogo ou Trovejante gravadas nos elos",
              elements: ["Frio", "Fogo", "Trovejante"],
              chargeName: "Anéis Gravados",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pulso dos Anéis",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Frio, Fogo ou Trovejante. Você ganha resistência permanente ao elemento escolhido. Quando um inimigo a até 1,5 m acertar você em corpo a corpo, gaste 1 carga como Reação para descarregar os anéis: ele sofre 2d8 do seu elemento e faz TR de Força (CD da Relíquia) ou é empurrado 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Resguardo Térmico",
                  action: "Passiva",
                  desc:
                    "Você tem Vantagem em TR contra exaustão por climas extremos e contra efeitos em área do elemento escolhido."
                }
              ],
              grau4Features: [
                {
                  name: "Ressonância de Ferro",
                  action: "Passiva",
                  desc:
                    "O contra-dano de Pulso dos Anéis sobe para 3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade dos Mil Anéis",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Todos os anéis da cota brilham e detonam em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e perdendo a Reação (metade em sucesso). Você ganha imunidade ao seu elemento por 1 minuto."
                }
              ]
            },
            {
              id: "aneis_veterano",
              name: "Cota do Veterano de Estrada",
              subtitle: "Marcha sem fadiga, dormir de armadura e sobrevida",
              chargeName: "Fôlego",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Segundo Fôlego Blindado",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Gaste 1 carga como Ação Bônus para firmar a postura e recuperar 2d6 + seu modificador de Constituição em Pontos de Vida (ou encerrar a condição Amedrontado ou Envenenado)."
                }
              ],
              grau3Features: [
                {
                  name: "Viajante Incansável",
                  action: "Passiva",
                  desc:
                    "Você pode dormir vestindo a Cota de Anéis sem nenhuma penalidade, ignora a Desvantagem em Furtividade ao caminhar em ritmo cauteloso e tem Vantagem em TR contra exaustão."
                }
              ],
              grau4Features: [
                {
                  name: "Calejado pela Guerra",
                  action: "Passiva",
                  desc:
                    "A cura de Segundo Fôlego Blindado sobe para 3d6 + Constituição, e você também ganha +1 em Testes de Resistência contra a Morte."
                }
              ],
              grau5Features: [
                {
                  name: "Sobrevivente Inquebrável",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ignora efeitos de Exaustão, regenera 2d6 PV no início de cada turno em que estiver com pelo menos 1 PV e abaixo da metade da vida, e ganha Pontos de Vida Temporários iguais a 4 × seu nível."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Cota de Anéis (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar a Cota de Anéis com uma Ação Bônus (ou invocá-la diretamente sobre o corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Anéis Impenetráveis",
              action: "Passiva",
              desc:
                "A redução de dano Cortante e Perfurante de Costura de Campanha sobe para 4 e passa a valer contra ataques mágicos também."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Cota de Anéis (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Veterano (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, ao sofrer dano de um ataque, você reduz esse dano em um valor igual ao seu Bônus de Proficiência sem gastar Reação, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. COTA DE MALHA (PESADA — Pág. 161: CA 16 • FOR 13 • Desv. • 27kg • 75po)
       ======================================================================== */
    {
      id: "cota_malha",
      name: "Cota de Malha",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Pesada",
      proficiency: "Armadura Pesada",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_chainmail",
      acBase: 16,
      acBonus: 0,
      dexCap: 0,
      strReq: 13,
      stealthDisadvantage: true,
      donTime: "10 Minutos",
      doffTime: "5 Minutos",
      damageDie: "Especial",
      damageTypes: ["Cortante"],
      properties: ["Armadura Pesada", "FOR 13", "Desv. Furtividade"],
      baseMastery: null,
      weightKg: 27,
      costPo: 75,
      defaultMaterial: "ferro",
      evoAttrs: ["FOR", "CON", "CAR"],
      dcAttrs: ["CON", "FOR", "CAR"],
      flavor:
        "Túnica longa de elos de aço entrelaçados sobre acolchoamento espesso (CA 16, FOR 13) — a armadura clássica dos cruzados, clérigos de guerra e guerreiros de vanguarda.",
      graus: {
        1: {
          title: "Grau I — Malha Temperada (Incomum)",
          features: [
            {
              name: "Trama Fechada",
              action: "Passiva",
              desc:
                "Os elos densos impedem lâminas e pontas de atravessar sua guarda: você reduz todo dano Cortante e Perfurante não mágico sofrido em 2 e tem Vantagem em TR contra a condição Hemorragia."
            },
            {
              name: "Resiliência de Batalha",
              action: "Passiva",
              desc:
                "Você recebe +1 em Testes de Resistência de Constituição enquanto estiver vestindo a Cota de Malha."
            }
          ]
        },
        2: {
          title: "Grau II — Três Juramentos da Cota de Malha (Rara)",
          features: [
            {
              name: "Elos da Devoção",
              action: "Passiva",
              desc:
                "A malha de guerra responde à fé, à força bruta ou à tempestade do seu portador. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "malha_templario",
              name: "Cota do Templário",
              subtitle: "Luz Radiante/Fogo, punição a mortos-vivos e proteção de grupo",
              elements: ["Radiante", "Fogo"],
              overrideDcAttrs: ["CAR", "SAB", "CON"],
              chargeName: "Selos da Fé",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Escudo da Devoção",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Radiante ou Fogo. Você ganha resistência permanente ao elemento escolhido. Quando sofrer dano de um inimigo a até 3 metros, gaste 1 carga como Reação para irradiar chama sagrada: você ganha PV Temporários iguais a 1d8 + BP e o atacante sofre 2d6 do seu elemento (3d6 se for Morto-Vivo ou Corruptor)."
                }
              ],
              grau3Features: [
                {
                  name: "Manto Consagrado",
                  action: "Passiva",
                  desc:
                    "A Cota de Malha pode servir como símbolo sagrado, e você e aliados a até 3 metros têm Vantagem em TR contra ficar Amedrontado ou Possuído."
                }
              ],
              grau4Features: [
                {
                  name: "Fogo Purificador",
                  action: "Passiva",
                  desc:
                    "O contra-dano do Escudo da Devoção sobe para 3d6 (4d6 contra Mortos-Vivos/Corruptores) e ignora resistências a Radiante/Fogo."
                }
              ],
              grau5Features: [
                {
                  name: "Armadura do Arcanjo Guerreiro",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, luz divina transborda de cada elo: você ganha imunidade ao seu elemento, Pontos de Vida Temporários iguais a 4 × seu nível, e uma Emanação de 4,5 metros que cura 1d8 PV nos aliados no início do seu turno e causa 2d8 do seu elemento nos inimigos que iniciarem o turno na área."
                }
              ]
            },
            {
              id: "malha_colosso",
              name: "Cota do Quebra-Linhas",
              subtitle: "Absorção pesada de dano físico, anti-crítico e força de carga",
              chargeName: "Firmezas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tensão dos Elos",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você sofrer dano Cortante, Perfurante ou de Concussão, gaste 1 carga como Reação para tencionar a malha e reduzir o dano em 1d12 + seu modificador de Constituição."
                }
              ],
              grau3Features: [
                {
                  name: "Massa Imóvel",
                  action: "Passiva",
                  desc:
                    "Você reduz qualquer empurrão sofrido em 3 metros, tem Vantagem em testes para resistir a ser derrubado Caído e dobra sua capacidade de carga."
                }
              ],
              grau4Features: [
                {
                  name: "Malha de Guerra",
                  action: "Passiva",
                  desc:
                    "A redução de dano de Tensão dos Elos sobe para 2d12 + Constituição e, se o golpe era um acerto crítico, você também anula os dados extras do crítico."
                }
              ],
              grau5Features: [
                {
                  name: "Muralha de Aço Vivo",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha Pontos de Vida Temporários iguais a 5 × seu nível, resistência a todo dano físico, imunidade a ser empurrado ou Caído, e todo inimigo que acertar você em corpo a corpo sofre 2d6 de Concussão do impacto rebote."
                }
              ]
            },
            {
              id: "malha_tormenta",
              name: "Cota do Arauto da Tormenta",
              subtitle: "Elos condutores de Elétrico/Trovejante e contra-choques",
              elements: ["Elétrico", "Trovejante"],
              chargeName: "Descargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Gaiola Voltaica",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Elétrico ou Trovejante. Você ganha resistência permanente ao elemento escolhido. Quando um inimigo acertar você em corpo a corpo (ou você sofrer dano elétrico/trovejante), gaste 1 carga como Reação para eletrocutar o atacante a até 3 m: ele sofre 2d8 do seu elemento e perde a Reação até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Passo do Relâmpago",
                  action: "Passiva",
                  desc:
                    "O peso da malha é aliviado por correntes estáticas: seu deslocamento sobe em +1,5 m e você tem Vantagem em TR contra ficar Paralisado."
                }
              ],
              grau4Features: [
                {
                  name: "Arco em Cadeia",
                  action: "Passiva",
                  desc:
                    "O dano da Gaiola Voltaica sobe para 3d8, ignora resistências a Elétrico/Trovejante e salta para 1 outro inimigo a até 3 m do atacante (causando metade)."
                }
              ],
              grau5Features: [
                {
                  name: "Avatar da Tempestade Blindada",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Raios irrompem de todos os elos em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 do seu elemento e ficando Atordoados até o início do seu próximo turno em falha (metade em sucesso). Você ganha imunidade ao seu elemento por 1 minuto."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Cota de Malha (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar a Cota de Malha com uma Ação Bônus (ou invocá-la diretamente ao corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Elos Impenetráveis",
              action: "Passiva",
              desc:
                "A redução de dano Cortante e Perfurante de Trama Fechada sobe para 4 (incluindo ataques mágicos) e você se torna imune à condição Hemorragia."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Cota de Malha (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Cruzado (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, quando você sofrer dano de um ataque, reduz esse dano em um valor igual ao seu Bônus de Proficiência sem gastar Reação, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. COTA DE TALAS (PESADA — Pág. 161: CA 17 • FOR 15 • Desv. • 30kg • 250po)
       ======================================================================== */
    {
      id: "cota_talas",
      name: "Cota de Talas",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Pesada",
      proficiency: "Armadura Pesada",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_splint",
      acBase: 17,
      acBonus: 0,
      dexCap: 0,
      strReq: 15,
      stealthDisadvantage: true,
      donTime: "10 Minutos",
      doffTime: "5 Minutos",
      damageDie: "Especial",
      damageTypes: ["Concussão"],
      properties: ["Armadura Pesada", "FOR 15", "Desv. Furtividade"],
      baseMastery: null,
      weightKg: 30,
      costPo: 250,
      defaultMaterial: "ferro",
      evoAttrs: ["FOR", "CON", "SAB"],
      dcAttrs: ["FOR", "CON", "SAB"],
      flavor:
        "Estreitas tiras verticais de aço temperado rebitadas sobre couro grosso e malha articulada (CA 17, FOR 15) — blindagem de guerra feita para suportar golpes de gigantes.",
      graus: {
        1: {
          title: "Grau I — Lâminas Verticais (Incomum)",
          features: [
            {
              name: "Talas Temperadas",
              action: "Passiva",
              desc:
                "As tiras rígidas distribuem impactos brutais por toda a estrutura: você reduz todo dano Cortante, Perfurante e de Concussão não mágico sofrido em 3 e reduz qualquer empurrão sofrido em 3 metros."
            },
            {
              name: "Articulação Firme",
              action: "Passiva",
              desc:
                "Você tem Vantagem em Testes de Resistência contra ficar Caído e reduz qualquer dano de queda pela metade."
            }
          ]
        },
        2: {
          title: "Grau II — Três Escolas da Cota de Talas (Rara)",
          features: [
            {
              name: "Rigidez Marcial",
              action: "Passiva",
              desc:
                "As talas verticais podem assumir a tradição samurai, o vigor de cerco ou o terror das forjas sombrias. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "talas_samurai",
              name: "Armadura O-Yoroi (Talas do Bushi)",
              subtitle: "Disciplina marcial, contra-ataque em Reação e mente inabalável",
              overrideDcAttrs: ["SAB", "FOR", "CON"],
              chargeName: "Espírito Bushi",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Postura do Shogun",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando uma criatura a até 1,5 m acertar ou errar um ataque corpo a corpo em você, gaste 1 carga como Reação para travar a lâmina nas talas: você reduz o dano em 1d10 + seu BP e ganha Vantagem no seu próximo ataque contra ela antes do final do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Calma no Caos",
                  action: "Passiva",
                  desc:
                    "Você recebe +2 em Testes de Resistência de Sabedoria e tem Vantagem em TR contra ficar Amedrontado ou Enfeitiçado."
                }
              ],
              grau4Features: [
                {
                  name: "Honra das Talas",
                  action: "Passiva",
                  desc:
                    "A redução de dano de Postura do Shogun sobe para 2d10 + BP e, se o atacante estiver a 1,5 m, você pode desferir 1 ataque com sua arma contra ele como parte da mesma Reação."
                }
              ],
              grau5Features: [
                {
                  name: "Vontade do Daimyo Imortal",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você se torna inabalável: ganha imunidade a Amedrontado e Enfeitiçado, Pontos de Vida Temporários iguais a 4 × seu nível, +2 na CA, e uma Reação adicional por rodada exclusiva para usar Postura do Shogun."
                }
              ]
            },
            {
              id: "talas_cerco",
              name: "Talas do Bastião de Cerco",
              subtitle: "Resistência a dano em área, cobrir aliados e PV Temporários",
              chargeName: "Fortificações",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Fechar a Guarda",
                  action: "Ação Bônus ou Reação (1 Carga)",
                  desc:
                    "Gaste 1 carga para travar as talas ao redor do corpo até o início do seu próximo turno: você ganha Pontos de Vida Temporários iguais a 2d8 + seu modificador de Constituição e tem Vantagem em TR de Destreza e Força contra efeitos em área."
                }
              ],
              grau3Features: [
                {
                  name: "Abrigo de Aço",
                  action: "Passiva",
                  desc:
                    "Aliados adjacentes a você (a até 1,5 m) recebem Meia Cobertura (+2 na CA e em TR de Destreza) contra ataques que passem pelo seu espaço."
                }
              ],
              grau4Features: [
                {
                  name: "Bastião Inabalável",
                  action: "Passiva",
                  desc:
                    "Os PV Temporários de Fechar a Guarda sobem para 3d8 + Constituição, e quando você passar em um TR para metade do dano, reduz o dano restante em 2 × seu BP."
                }
              ],
              grau5Features: [
                {
                  name: "Fortaleza de Cerco",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha Pontos de Vida Temporários iguais a 5 × seu nível, resistência a todo dano físico e de efeitos em área, e não pode ser movido contra a vontade nem derrubado Caído."
                }
              ]
            },
            {
              id: "talas_sombrias",
              name: "Talas do Terror de Ferro",
              subtitle: "Necrótico/Psíquico/Fogo, aura intimidadora e punição sombria",
              elements: ["Necrótico", "Psíquico", "Fogo"],
              overrideDcAttrs: ["CAR", "CON", "FOR"],
              chargeName: "Ecos Sombrios",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Retaliação Cruel",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Necrótico, Psíquico ou Fogo. Você ganha resistência permanente ao elemento escolhido. Quando uma criatura a até 9 metros causar dano em você, gaste 1 carga como Reação para marcar o agressor: ele faz TR de Sabedoria (CD da Relíquia) ou sofre 2d8 do seu elemento e fica Amedrontado de você até o fim do próximo turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Presença Aterradora",
                  action: "Passiva",
                  desc:
                    "Você ganha +2 em testes de Intimidação e criaturas Amedrontadas por você têm −1 nas jogadas de ataque contra qualquer alvo."
                }
              ],
              grau4Features: [
                {
                  name: "Ferro Amaldiçoado",
                  action: "Passiva",
                  desc:
                    "O dano da Retaliação Cruel sobe para 3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Armadura do Senhor da Guerra Sombrio",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Uma onda de terror irrompe das talas em uma Emanação de 6 metros. Todos os inimigos fazem TR de Sabedoria (CD da Relíquia), sofrendo 9d8 do seu elemento e ficando Amedrontados por 1 minuto (TR no fim do turno encerra; metade e sem medo em sucesso). Você ganha imunidade ao seu elemento por 1 minuto."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Cota de Talas (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar a Cota de Talas com uma Ação Bônus (ou invocá-la diretamente ao corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Talas Inquebráveis",
              action: "Passiva",
              desc:
                "A redução de dano físico de Talas Temperadas sobe para 4 e passa a valer contra ataques mágicos também. Além disso, o requerimento de Força efetivo da armadura cai em −2 (ou permite dormir sem penalidade)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Cota de Talas (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Blindado (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, quando você sofrer um acerto crítico, as talas desviam o impacto transformando o crítico em acerto normal, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. PLACAS (PESADA — Pág. 161: CA 18 • FOR 15 • Desv. • 32kg • 750po)
       ======================================================================== */
    {
      id: "armadura_placas",
      name: "Placas",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Pesada",
      proficiency: "Armadura Pesada",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_plate",
      acBase: 18,
      acBonus: 0,
      dexCap: 0,
      strReq: 15,
      stealthDisadvantage: true,
      donTime: "10 Minutos",
      doffTime: "5 Minutos",
      damageDie: "Especial",
      damageTypes: ["Concussão"],
      properties: ["Armadura Pesada", "FOR 15", "Desv. Furtividade"],
      baseMastery: null,
      weightKg: 32,
      costPo: 750,
      defaultMaterial: "ferro",
      evoAttrs: ["FOR", "CON", "CAR"],
      dcAttrs: ["FOR", "CON", "CAR"],
      flavor:
        "Placas inteiriças e articuladas forjadas sob medida da cabeça aos pés (CA 18, FOR 15) — reservadas aos maiores paladinos, generais e campeões do reino.",
      graus: {
        1: {
          title: "Grau I — Fortaleza Encarnada (Incomum)",
          features: [
            {
              name: "Placas Soberanas",
              action: "Passiva",
              desc:
                "As placas perfeitamente anguladas desviam golpes letais: você reduz todo dano Cortante, Perfurante e de Concussão não mágico sofrido em 3 e, uma vez por combate (ou Descanso Curto), pode transformar um acerto crítico sofrido em um acerto normal."
            },
            {
              name: "Porte de Campeão",
              action: "Passiva",
              desc:
                "Você recebe +2 em testes de Intimidação ou Persuasão quando estiver de visor erguido e reduz qualquer empurrão sofrido em 3 metros."
            }
          ]
        },
        2: {
          title: "Grau II — Três Lendas das Placas (Rara)",
          features: [
            {
              name: "Obra-Prima da Cavalaria",
              action: "Passiva",
              desc:
                "A armadura de Placas transforma seu portador em um monumento vivo de guerra. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "placas_juggernaut",
              name: "Placas do Colosso Imparável",
              subtitle: "Atropelamento blindado, redução extrema e imunidade a controle",
              chargeName: "Fúrias de Ferro",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Marcha do Juggernaut",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Gaste 1 carga como Ação Bônus para ativar o embalo das placas até o final do seu turno: você ignora terreno difícil, ganha Pontos de Vida Temporários iguais a 2d8 + seu modificador de Constituição, e pode atravessar o espaço de inimigos Grandes ou menores (TR de Força CD da Relíquia ou sofrem 2d8 de Concussão e caem Caídos)."
                }
              ],
              grau3Features: [
                {
                  name: "Inabalável",
                  action: "Passiva",
                  desc:
                    "Você não pode ser movido contra a vontade nem derrubado Caído enquanto estiver consciente e de pé, e ganha Vantagem em TR contra ficar Paralisado ou Impedido."
                }
              ],
              grau4Features: [
                {
                  name: "Couraça Titânica",
                  action: "Passiva",
                  desc:
                    "Os PV Temporários e o dano de atropelamento de Marcha do Juggernaut sobem para 3d8, e você reduz todo dano físico sofrido em 5 (substituindo os 3 de Placas Soberanas)."
                }
              ],
              grau5Features: [
                {
                  name: "Titã de Aço Indomável",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você se torna uma força da natureza: ganha Pontos de Vida Temporários iguais a 6 × seu nível, resistência a todo dano Cortante, Perfurante e de Concussão, imunidade a ser Agarrado, Impedido, Paralisado ou Atordoado, e pode usar Marcha do Juggernaut 1x/turno sem gastar carga."
                }
              ]
            },
            {
              id: "placas_celestial",
              name: "Placas do Guardião Celestial",
              subtitle: "Aura sagrada de Radiante/Energia, cura e proteção total do grupo",
              elements: ["Radiante", "Energia"],
              overrideDcAttrs: ["CAR", "SAB", "CON"],
              chargeName: "Graças Divinas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Égide Radiante",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Radiante ou Energia. Você ganha resistência permanente ao elemento escolhido. Quando você ou um aliado a até 4,5 metros for alvo de um ataque ou magia, gaste 1 carga como Reação para envolver o alvo em luz: reduz o dano em 2d8 + seu modificador de Carisma (ou BP) e causa 2d6 do seu elemento ao atacante (se estiver a até 9 m)."
                }
              ],
              grau3Features: [
                {
                  name: "Aura do Campeão",
                  action: "Passiva",
                  desc:
                    "Você e todos os aliados a até 3 metros de você somam +1 em todos os Testes de Resistência e têm Vantagem contra ficar Amedrontado."
                }
              ],
              grau4Features: [
                {
                  name: "Armadura Consagrada",
                  action: "Passiva",
                  desc:
                    "A redução de dano da Égide Radiante sobe para 3d8 + modificador e o contra-dano sobe para 3d6 (ignorando resistências ao elemento escolhido)."
                }
              ],
              grau5Features: [
                {
                  name: "Baluarte dos Céus",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Asas de luz irrompem das suas ombreiras em uma Emanação de 9 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 do seu elemento e ficando Cegos até o fim do próximo turno deles (metade em sucesso). Você e todos os aliados na área recuperam 5d8 PV e ganham +2 na CA por 1 minuto."
                }
              ]
            },
            {
              id: "placas_dragao",
              name: "Placas do Matador de Dragões",
              subtitle: "Resistência elemental dracônica, anti-sopro e salto titânico",
              elements: ["Fogo", "Frio", "Elétrico", "Ácido"],
              chargeName: "Escamas de Aço",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Placas Anti-Sopro",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Fogo, Frio, Elétrico ou Ácido. Você ganha resistência permanente ao elemento escolhido. Quando sofrer dano elemental ou de um efeito em área, gaste 1 carga como Reação para reduzir esse dano em 2d10 + seu BP e armazenar a energia nas placas: seu próximo ataque corpo a corpo causa +2d6 do elemento absorvido."
                }
              ],
              grau3Features: [
                {
                  name: "Caçador de Colossos",
                  action: "Passiva",
                  desc:
                    "Você tem Vantagem em TR contra Presença Aterradora e efeitos em área de criaturas Enormes ou Imensas, e sua distância de salto é dobrada mesmo vestindo placas."
                }
              ],
              grau4Features: [
                {
                  name: "Forja Dracônica",
                  action: "Passiva",
                  desc:
                    "A redução de Placas Anti-Sopro sobe para 3d10 + BP e o contra-dano armazenado sobe para +3d6 (ignorando resistências ao elemento escolhido)."
                }
              ],
              grau5Features: [
                {
                  name: "Armadura do Rei dos Dragões",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você desperta o poder dracônico nas placas: ganha imunidade ao elemento escolhido, resistência a todos os demais elementos (Fogo, Frio, Elétrico e Ácido), Pontos de Vida Temporários iguais a 5 × seu nível, e uma explosão elemental gratuita em 4,5 metros (4d8 do seu elemento, TR Destreza metade) sempre que usar sua Ação Bônus."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo das Placas (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar toda a armadura de Placas com uma Ação Bônus (ou invocá-la peça por peça diretamente ao corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Placas Invioláveis",
              action: "Passiva",
              desc:
                "A redução de dano de Placas Soberanas passa a valer contra ataques mágicos também, e você pode transformar 1 acerto crítico contra você em acerto normal uma vez por rodada (sem gastar Reação)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica das Placas Lendárias (Lendária)",
          features: [
            {
              name: "Ápice do Grão-Defensor (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Você soma +1 em todos os seus Testes de Resistência enquanto vestir as Placas, e uma vez por combate ao cair a 0 PV sem morrer instantaneamente, a armadura o mantém de pé com 1 PV + 3 × seu nível em PV Temporários. Você também desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. PLACAS ENCOURAÇADA (PESADA — Pág. 161: CA 19 • FOR 17 • Desv. • 45kg • 2000po)
       A armadura suprema do Guia de Xyleff Sualky! Elmo com chifres, ombreiras
       colossais cravejadas de espinhos e dupla camada de aço de cerco.
       ======================================================================== */
    {
      id: "placas_encouracada",
      name: "Placas Encouraçada",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Pesada",
      proficiency: "Armadura Pesada",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_juggernaut_plate",
      acBase: 19,
      acBonus: 0,
      dexCap: 0,
      strReq: 17,
      stealthDisadvantage: true,
      donTime: "15 Minutos",
      doffTime: "5 Minutos",
      damageDie: "Especial",
      damageTypes: ["Perfurante", "Concussão"],
      properties: ["Armadura Pesada", "FOR 17", "Desv. Furtividade"],
      baseMastery: null,
      weightKg: 45,
      costPo: 2000,
      defaultMaterial: "ferro",
      evoAttrs: ["FOR", "CON", "CAR"],
      dcAttrs: ["FOR", "CON", "CAR"],
      flavor:
        "A obra suprema de blindagem do Guia (CA 19, FOR 17, 45 kg) — dupla camada de chapas de cerco, ombreiras descomunais cravejadas de espinhos e elmo de guerra que transformam o portador em uma fortaleza viva.",
      graus: {
        1: {
          title: "Grau I — Dupla Blindagem de Cerco (Incomum)",
          features: [
            {
              name: "Chapas de Encouraçado",
              action: "Passiva",
              desc:
                "As duas camadas de placas pesadas absorvem até golpes de monstros gigantes: você reduz todo dano Cortante, Perfurante e de Concussão não mágico sofrido em 4, e você conta como uma categoria de tamanho maior para resistir a ser empurrado, agarrado ou derrubado."
            },
            {
              name: "Ombreiras Cravejadas",
              action: "Passiva",
              desc:
                "Sempre que uma criatura iniciar um agarrão contra você (ou colidir com você em carga), ela sofre dano Perfurante igual ao seu Bônus de Proficiência nos espinhos das ombreiras e joelheiras."
            }
          ]
        },
        2: {
          title: "Grau II — Três Colossos da Placas Encouraçada (Rara)",
          features: [
            {
              name: "Peso de Fortaleza",
              action: "Passiva",
              desc:
                "Vestir 45 quilos de aço de cerco exige um corpo titânico — e recompensa seu portador com presença avassaladora. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "enc_colosso_espinhos",
              name: "Encouraçado de Chifres e Espinhos",
              subtitle: "Investida demolidora, contra-dano perfurante e terror em batalha",
              chargeName: "Investidas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Aríete Espinhoso",
                  action: "Ação Bônus ou Reação (1 Carga)",
                  desc:
                    "Após mover-se pelo menos 3 metros em direção a um inimigo (Ação Bônus), ou quando um inimigo a 1,5 m acertar você em corpo a corpo (Reação), gaste 1 carga para esmagá-lo contra suas ombreiras e chifres: o alvo faz TR de Força (CD da Relíquia) ou sofre 2d10 Perfurante/Concussão, é empurrado 3 metros e cai Caído (metade e sem cair em sucesso)."
                }
              ],
              grau3Features: [
                {
                  name: "Silhueta Aterradora",
                  action: "Passiva",
                  desc:
                    "Você ganha +2 em testes de Intimidação (Força ou Carisma), o dano passivo das Ombreiras Cravejadas sobe para 1d6 + BP e ataques de oportunidade contra você durante uma investida têm Desvantagem."
                }
              ],
              grau4Features: [
                {
                  name: "Impacto de Muralha Viva",
                  action: "Passiva",
                  desc:
                    "O dano do Aríete Espinhoso sobe para 3d10 (causando o dobro do dano contra portas e estruturas mundanas), e inimigos que falharem no TR também sofrem a condição Hemorragia."
                }
              ],
              grau5Features: [
                {
                  name: "Fúria do Encouraçado Imortal",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara até 9 metros em linha reta como um ariete imparável de ferro e espinhos (sem provocar Ataques de Oportunidade, atravessando inimigos e paredes de madeira). Todos os inimigos em uma faixa de 3 metros fazem TR de Força (CD da Relíquia): em falha, sofrem 10d8 de dano Perfurante/Concussão, caem Caídos e ficam Amedrontados até o fim do próximo turno deles (metade em sucesso). Você ganha 4 × seu nível em PV Temporários."
                }
              ]
            },
            {
              id: "enc_fortaleza_absoluta",
              name: "Cidadela Ambulante",
              subtitle: "Absorção suprema, Meia Cobertura a aliados e imunidade a críticos",
              chargeName: "Travas de Cerco",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Modo Fortaleza",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você sofrer dano de qualquer ataque ou efeito em área (ou um acerto crítico), gaste 1 carga como Reação para travar todas as juntas da encouraçada: transforma críticos em acertos normais, reduz o dano sofrido em 2d10 + seu modificador de Constituição e impede qualquer deslocamento forçado."
                }
              ],
              grau3Features: [
                {
                  name: "Escudo de 45 Quilos",
                  action: "Passiva",
                  desc:
                    "Aliados adjacentes atrás de você (a até 1,5 m) recebem Meia Cobertura (+2 CA e TR de Destreza), e você é imune a ser empurrado ou derrubado Caído enquanto estiver consciente."
                }
              ],
              grau4Features: [
                {
                  name: "Chapa Indestrutível",
                  action: "Passiva",
                  desc:
                    "A redução de dano do Modo Fortaleza sobe para 3d10 + Constituição, e você reduz todo dano Cortante, Perfurante e de Concussão (inclusive mágico) em 5."
                }
              ],
              grau5Features: [
                {
                  name: "Monumento Indomável",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você se torna literalmente uma fortaleza viva: ganha Pontos de Vida Temporários iguais a 6 × seu nível, resistência a todos os danos exceto Psíquico, imunidade a acertos críticos (viram acertos normais) e a ser Agarrado, Impedido, Paralisado ou Atordoado."
                }
              ]
            },
            {
              id: "enc_forja_tita",
              name: "Encouraçado da Fornalha Titânica",
              subtitle: "Fogo, Trovejante ou Frio irradiando pelas frestas da armadura",
              elements: ["Fogo", "Trovejante", "Frio"],
              chargeName: "Pressões",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Exaustão da Fornalha",
                  action: "Reação ou Ação Bônus (1 Carga)",
                  desc:
                    "Escolha Fogo, Trovejante ou Frio. Você ganha resistência permanente ao elemento escolhido. Gaste 1 carga para liberar uma rajada de pressão pelas juntas da armadura em uma Emanação de 3 metros: todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 2d10 do seu elemento e perdendo a Reação em falha (metade em sucesso)."
                }
              ],
              grau3Features: [
                {
                  name: "Caldeira Interna",
                  action: "Passiva",
                  desc:
                    "O peso de 45 kg é sustentado pela energia interna: seu deslocamento nunca é reduzido por terreno difícil mundano e você tem Vantagem em TR contra efeitos do elemento escolhido."
                }
              ],
              grau4Features: [
                {
                  name: "Núcleo Superaquecido",
                  action: "Passiva",
                  desc:
                    "O dano de Exaustão da Fornalha sobe para 3d10 (ignorando resistências ao elemento escolhido) e empurra os inimigos que falharem no TR em 3 metros."
                }
              ],
              grau5Features: [
                {
                  name: "Sobrecarga do Titã de Ferro",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você abre todas as válvulas da Placas Encouraçada em uma detonação cataclísmica de 6 metros de raio. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 10d8 do seu elemento, caindo Caídos e sendo arremessados 4,5 metros (metade e sem cair em sucesso). Por 1 minuto, você ganha imunidade ao seu elemento e todo inimigo que terminar o turno a 1,5 m de você sofre 2d8 desse elemento."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Placas Encouraçada (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar os 45 kg da Placas Encouraçada com uma Ação Bônus (ou invocá-la peça por peça diretamente ao corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Chapas de Titã",
              action: "Passiva",
              desc:
                "A redução de dano físico de Chapas de Encouraçado sobe para 5 (incluindo ataques mágicos) e você pode transformar 1 acerto crítico contra você em acerto normal uma vez por rodada sem gastar Reação."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Placas Encouraçada (Lendária)",
          features: [
            {
              name: "Ápice do Colosso Encouraçado (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Você soma +1 em todos os seus Testes de Resistência, não sofre penalidade de sono ou fadiga vestindo os 45 kg da armadura, e uma vez por combate ao cair a 0 PV sem morrer instantaneamente, permanece de pé com 1 PV + 3 × seu nível em PV Temporários. Você também desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);