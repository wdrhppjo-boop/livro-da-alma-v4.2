/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.1 — EXPANSÃO PARTE 2 (100% FIEL AO PDF — PÁG. 161)
   Arquivo: data/armaduras-leves-medias.js
   Dependência: data/armas/registro.js e data/titulos-escudos.js (GRIMORIO_DEFESAS)
   Armaduras incluídas (10 — 5 Leves + 5 Médias exatas da Página 161 do PDF):
     ARMADURA LEVE (5):
       1. Acolchoada       (CA 11 + DES        • Desv. Furtividade • 4 kg  • 10 po)
       2. Couro            (CA 11 + DES        • Sem desv.         • 5 kg  • 30 po)
       3. Brigantina       (CA 12 + DES        • Desv. Furtividade • 6 kg  • 30 po)
       4. Couro Batido     (CA 12 + DES        • Sem desv.         • 6 kg  • 75 po)
       5. Peça de Armadura (+2 CA + Especial   • Sem desv.         • 2 kg  • 50 po)
     ARMADURA MÉDIA (5):
       6. Gibão de Peles   (CA 12 + DES máx. 2 • Sem desv.         • 6 kg  • 10 po)
       7. Camisão de Malha (CA 13 + DES máx. 2 • Sem desv.         • 10 kg • 30 po)
       8. Brunea           (CA 14 + DES máx. 2 • Desv. Furtividade • 22 kg • 30 po)
       9. Peitoral         (CA 14 + DES máx. 2 • Sem desv.         • 10 kg • 75 po)
      10. Meia-armadura    (CA 15 + DES máx. 2 • Desv. Furtividade • 20 kg • 50 po)
   Regra: Opção A (Bônus numérico de CA vem exclusivamente do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades táticas, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_DEFESAS || typeof global.GRIMORIO_DEFESAS.registerDefenseBatch !== "function") {
    console.error("GRIMORIO_DEFESAS não encontrado. Carregue data/titulos-escudos.js antes de data/armaduras-leves-medias.js.");
    return;
  }

  global.GRIMORIO_DEFESAS.registerDefenseBatch("Expansão Defensiva II — Armaduras Leves & Médias do Guia (10)", [
    /* ========================================================================
       1. ACOLCHOADA (LEVE — Pág. 161: CA 11 + DES • Desv. • 4kg • 10po)
       ======================================================================== */
    {
      id: "armadura_acolchoada",
      name: "Acolchoada",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Leve",
      proficiency: "Armadura Leve",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_padded",
      acBase: 11,
      acBonus: 0,
      dexCap: null,
      strReq: 0,
      stealthDisadvantage: true,
      donTime: "1 Minuto",
      doffTime: "1 Minuto",
      damageDie: "Especial",
      damageTypes: ["Concussão"],
      properties: ["Armadura Leve", "Desv. Furtividade"],
      baseMastery: null,
      weightKg: 4,
      costPo: 10,
      defaultMaterial: "couro_escamas_c",
      evoAttrs: ["DES", "CON", "CAR"],
      dcAttrs: ["CON", "DES", "CAR"],
      flavor:
        "Camadas espessas de tecido costurado e enchimento denso (CA 11 + DES) — absorve pancadas contundentes, isola contra o frio e serve de base confiável para viajantes e acrobatas.",
      graus: {
        1: {
          title: "Grau I — Costura Reforçada (Incomum)",
          features: [
            {
              name: "Amortecimento Denso",
              action: "Passiva",
              desc:
                "O enchimento aprimorado absorve impactos secos: você reduz todo dano de Concussão não mágico sofrido em 2 e reduz qualquer dano de queda pela metade."
            },
            {
              name: "Ajuste Silencioso",
              action: "Passiva",
              desc:
                "As costuras são refeitas sob medida para o seu corpo, eliminando completamente a Desvantagem em testes de Furtividade (Destreza) da armadura Acolchoada."
            }
          ]
        },
        2: {
          title: "Grau II — Três Tecelagens da Acolchoada (Rara)",
          features: [
            {
              name: "Trama Sobrenatural",
              action: "Passiva",
              desc:
                "Os fios e o estofamento passam a canalizar proteção térmica, leveza acrobática ou fios rúnicos. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "acolch_acrobata",
              name: "Gibão do Acrobata",
              subtitle: "Esquiva fluida, rolamentos defensivos e imunidade a quedas",
              chargeName: "Rolamentos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rolamento Amortecido",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você sofrer dano de um ataque corpo a corpo ou à distância que possa ver, gaste 1 carga como Reação para reduzir o dano em 1d10 + seu modificador de Destreza e mover-se até 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Passo de Pluma",
                  action: "Passiva",
                  desc:
                    "Seu deslocamento aumenta em +1,5 metros e você pode se levantar de Caído gastando apenas 1,5 m de movimento."
                }
              ],
              grau4Features: [
                {
                  name: "Esquiva Elástica",
                  action: "Passiva",
                  desc:
                    "A redução de dano do Rolamento Amortecido sobe para 2d10 + Destreza, e você ignora completamente o dano de quedas de até 18 metros."
                }
              ],
              grau5Features: [
                {
                  name: "Dança do Vento Intocável",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, o gibão envolve você em leveza absoluta: seu deslocamento sobe em +4,5 metros, ataques contra você feitos por inimigos que já erraram você no turno têm Desvantagem, e você ganha uma Reação adicional por rodada exclusiva para usar Rolamento Amortecido."
                }
              ]
            },
            {
              id: "acolch_termico",
              name: "Manto do Alpinista Elemental",
              subtitle: "Isolamento contra Frio/Fogo/Trovejante e absorção térmica",
              elements: ["Frio", "Fogo", "Trovejante"],
              chargeName: "Selos Térmicos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Forro Isolante",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Frio, Fogo ou Trovejante. Você tem Vantagem em TR contra exaustão por climas extremos. Como Reação ao sofrer dano do elemento escolhido (ou dano de Concussão), gaste 1 carga para ganhar resistência àquele dano até o início do seu próximo turno e ganhar PV Temporários iguais a 1d8 + BP."
                }
              ],
              grau3Features: [
                {
                  name: "Casulo Confortável",
                  action: "Passiva",
                  desc:
                    "Você pode dormir vestindo a armadura Acolchoada sem nenhuma penalidade e ganha resistência permanente ao elemento escolhido."
                }
              ],
              grau4Features: [
                {
                  name: "Rebote Térmico",
                  action: "Passiva",
                  desc:
                    "Os PV Temporários do Forro Isolante sobem para 2d8 + BP e, quando um inimigo a 1,5 m acertar você enquanto esses PV estiverem ativos, ele sofre 2d6 de dano do seu elemento."
                }
              ],
              grau5Features: [
                {
                  name: "Santuário do Sobrevivente",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha imunidade ao elemento escolhido, Pontos de Vida Temporários iguais a 4 × seu nível, e uma Emanação protetora de 3 metros que concede resistência ao seu elemento para todos os aliados próximos."
                }
              ]
            },
            {
              id: "acolch_tecelao",
              name: "Veste do Tecelão Arcano",
              subtitle: "Fios rúnicos para conjuradores, Concentração e proteção mágica",
              overrideDcAttrs: ["INT", "SAB", "CAR"],
              chargeName: "Fios Rúnicos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Trama de Foco",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você falhar em um Teste de Resistência de Constituição para manter Concentração (ou em um TR contra magia), gaste 1 carga como Reação para somar 1d6 + seu Bônus de Proficiência ao resultado, podendo transformar a falha em sucesso."
                }
              ],
              grau3Features: [
                {
                  name: "Bolsos Costurados",
                  action: "Passiva",
                  desc:
                    "As costuras funcionam como bolsa de componentes e foco arcano; você pode sacar poções, pergaminhos ou varinhas sem gastar interação de objeto."
                }
              ],
              grau4Features: [
                {
                  name: "Barreira de Seda Rúnica",
                  action: "Passiva",
                  desc:
                    "O bônus da Trama de Foco sobe para 1d8 + BP. Além disso, sempre que você conjurar uma magia de 1º nível ou superior, ganha PV Temporários iguais ao nível da magia + seu BP."
                }
              ],
              grau5Features: [
                {
                  name: "Manto do Arquitecelão",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, runas douradas iluminam cada costura: você ganha Vantagem em todos os Testes de Resistência contra magias e efeitos mágicos, resistência a dano de magias, e não pode perder Concentração por dano menor ou igual a 20."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Acolchoada (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar a Acolchoada com uma Ação Bônus (ou invocá-la diretamente sobre o corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Acolchoamento Impenetrável",
              action: "Passiva",
              desc:
                "A redução de dano de Concussão do Amortecimento Denso sobe para 4 e passa a valer contra ataques mágicos também. Além disso, você tem Vantagem em testes para resistir a ser empurrado ou agarrado."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Gibão Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Ágil (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, quando sofrer dano de um ataque, você reduz esse dano em um valor igual ao seu Bônus de Proficiência sem gastar Reação, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. COURO (LEVE — Pág. 161: CA 11 + DES • Sem desv. • 5kg • 30po)
       ======================================================================== */
    {
      id: "armadura_couro",
      name: "Couro",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Leve",
      proficiency: "Armadura Leve",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_leather",
      acBase: 11,
      acBonus: 0,
      dexCap: null,
      strReq: 0,
      stealthDisadvantage: false,
      donTime: "1 Minuto",
      doffTime: "1 Minuto",
      damageDie: "Especial",
      damageTypes: ["Perfurante"],
      properties: ["Armadura Leve"],
      baseMastery: null,
      weightKg: 5,
      costPo: 30,
      defaultMaterial: "couro_escamas_c",
      evoAttrs: ["DES", "SAB", "CAR"],
      dcAttrs: ["DES", "SAB", "CAR"],
      flavor:
        "Peitoral e ombreiras moldados em couro fervido e oleado (CA 11 + DES) — silenciosa como uma segunda pele para batedores, caçadores e espiões.",
      graus: {
        1: {
          title: "Grau I — Segunda Pele (Incomum)",
          features: [
            {
              name: "Passo Silencioso",
              action: "Passiva",
              desc:
                "O couro tratado não range nem reflete luz: você recebe +2 em testes de Furtividade (Destreza) e pode realizar a ação Esconder-se mesmo sob penumbra leve ou cobertura parcial."
            },
            {
              name: "Agilidade de Caçador",
              action: "Passiva",
              desc:
                "Você soma +1 na Iniciativa enquanto estiver vestindo a armadura de Couro."
            }
          ]
        },
        2: {
          title: "Grau II — Três Pelagens do Couro (Rara)",
          features: [
            {
              name: "Couro Adaptável",
              action: "Passiva",
              desc:
                "O couro molda-se ao estilo furtivo, selvagem ou ágil do seu portador. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "couro_sombras",
              name: "Couro do Andarilho das Sombras",
              subtitle: "Camuflagem em penumbra, invisibilidade curta e evasão",
              chargeName: "Véus de Sombra",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Dissipar na Penumbra",
                  action: "Ação Bônus ou Reação (1 Carga)",
                  desc:
                    "Quando estiver em penumbra ou escuridão (ou ao sofrer um ataque que erre você), gaste 1 carga para ficar Invisível até o início do seu próximo turno (ou até atacar/conjurar) e mover-se até 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Olhar Noturno",
                  action: "Passiva",
                  desc:
                    "Você ganha Visão no Escuro de 18 metros (ou +9 m se já possuir) e não deixa pegadas nem rastro olfativo não mágico."
                }
              ],
              grau4Features: [
                {
                  name: "Sombra Escorregadia",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver em penumbra ou escuridão, ataques à distância contra você têm Desvantagem e o bônus de Passo Silencioso sobe para +3 em Furtividade."
                }
              ],
              grau5Features: [
                {
                  name: "Manto do Eclipse Vivo",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você se funde às sombras: ganha resistência a todos os danos exceto Radiante enquanto estiver em penumbra/escuridão, pode se teletransportar até 9 metros entre sombras como Ação Bônus, e ataques de oportunidade contra você falham automaticamente."
                }
              ]
            },
            {
              id: "couro_fera",
              name: "Couro da Fera Selvagem",
              subtitle: "Sentidos aguçados, resistência natural e fôlego de caçador",
              chargeName: "Instintos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Instinto de Sobrevivência",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você falhar em um Teste de Resistência de Destreza ou Sabedoria, ou quando for surpreendido/atacado por um inimigo oculto, gaste 1 carga como Reação para rerrolar o TR (ou cancelar a Vantagem do atacante) e ganhar PV Temporários iguais a 1d8 + BP."
                }
              ],
              grau3Features: [
                {
                  name: "Pele da Floresta",
                  action: "Passiva",
                  desc:
                    "Você ignora terreno difícil natural (lama, espinhos, neve, galhos) e tem Vantagem em testes de Percepção (Sabedoria) e Sobrevivência."
                }
              ],
              grau4Features: [
                {
                  name: "Couro Espesso",
                  action: "Passiva",
                  desc:
                    "Os PV Temporários de Instinto de Sobrevivência sobem para 2d8 + BP, e você ganha resistência a dano de Veneno e Vantagem em TR contra ficar Envenenado."
                }
              ],
              grau5Features: [
                {
                  name: "Aspecto do Predador Alfa",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, seu deslocamento sobe em +4,5 metros, você ganha Percepção às Cegas de 9 metros, resistência a dano físico não mágico e regenera Pontos de Vida iguais ao seu Bônus de Proficiência no início de cada turno enquanto estiver com pelo menos 1 PV."
                }
              ]
            },
            {
              id: "couro_corsario",
              name: "Casaco do Espadachim Errante",
              subtitle: "Reflexos em duelo, fuga rápida e contra-passo",
              chargeName: "Passos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Esquiva Fanfarrona",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando um ataque corpo a corpo acertar você, gaste 1 carga como Reação para girar o tronco e somar +3 à sua CA contra aquele ataque (podendo fazê-lo errar). Se o ataque errar, você dá um passo de 1,5 m sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Ginga Inesperada",
                  action: "Passiva",
                  desc:
                    "O bônus na Iniciativa de Agilidade de Caçador sobe para +2, e você tem Vantagem em testes de Acrobacia para escapar de agarrões ou amarras."
                }
              ],
              grau4Features: [
                {
                  name: "Golpe de Troco",
                  action: "Passiva",
                  desc:
                    "O bônus de CA da Esquiva Fanfarrona sobe para +4 e, se fizer o ataque errar, seu próximo ataque contra o atacante antes do fim do seu próximo turno tem Vantagem."
                }
              ],
              grau5Features: [
                {
                  name: "Intocável nos Sete Mares",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha +2 na CA contra o primeiro ataque de cada inimigo no turno, uma Reação adicional por rodada exclusiva para Esquiva Fanfarrona, e não sofre dano em sucessos de TR de Destreza (metade em falhas)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Couro (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar a armadura de Couro com uma Ação Bônus (ou invocá-la diretamente ao corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Couro Encurtido Supremo",
              action: "Passiva",
              desc:
                "Você pode dormir com a armadura sem penalidade e ganha Evasão Aprimorada: quando falhar em um TR de Destreza para sofrer metade do dano, reduz o dano sofrido em 2 × seu Bônus de Proficiência."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Couro Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Furtivo (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ataques feitos contra você por inimigos que ainda não agiram no combate (ou contra os quais você esteja oculto) têm Desvantagem automática, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. BRIGANTINA (LEVE — Pág. 161: CA 12 + DES • Desv. • 6kg • 30po)
       ======================================================================== */
    {
      id: "brigantina",
      name: "Brigantina",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Leve",
      proficiency: "Armadura Leve",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_brigandine",
      acBase: 12,
      acBonus: 0,
      dexCap: null,
      strReq: 0,
      stealthDisadvantage: true,
      donTime: "1 Minuto",
      doffTime: "1 Minuto",
      damageDie: "Especial",
      damageTypes: ["Cortante"],
      properties: ["Armadura Leve", "Desv. Furtividade"],
      baseMastery: null,
      weightKg: 6,
      costPo: 30,
      defaultMaterial: "ferro",
      evoAttrs: ["DES", "FOR", "CON"],
      dcAttrs: ["DES", "CON", "FOR"],
      flavor:
        "Gibão de lona ou couro pesado forrado internamente com dezenas de pequenas placas metálicas rebitadas (CA 12 + DES) — favorita de mercenários e escaramuçadores por oferecer blindagem de aço com leveza de túnica.",
      graus: {
        1: {
          title: "Grau I — Placas Ocultas no Forro (Incomum)",
          features: [
            {
              name: "Forro de Aço",
              action: "Passiva",
              desc:
                "As plaquetas internas absorvem estocadas traiçoeiras: você reduz todo dano Perfurante não mágico sofrido em 2 e tem Vantagem em testes para resistir a ser empurrado ou desestabilizado."
            },
            {
              name: "Fivelas de Campanha",
              action: "Passiva",
              desc:
                "Você pode vestir ou retirar a Brigantina em metade do tempo (30 segundos) e sua aparência discreta permite usá-la em tavernas e cidades sem parecer uma fortaleza ambulante."
            }
          ]
        },
        2: {
          title: "Grau II — Três Companhias da Brigantina (Rara)",
          features: [
            {
              name: "Blindagem Flexível",
              action: "Passiva",
              desc:
                "Cada plaqueta rebitada articula-se com o movimento do tronco, combinando agilidade com solidez de infantaria. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "brig_mercenaria",
              name: "Brigantina da Companhia Livre",
              subtitle: "Sobrevivência tática, anti-crítico e fôlego em combates longos",
              chargeName: "Fôlegos de Guerra",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Placa de Sacrifício",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você sofrer dano de um ataque ou acerto crítico, gaste 1 carga como Reação para girar o tronco e absorver o golpe nas plaquetas frontais: reduz o dano em 1d10 + seu modificador de Constituição (se for crítico, também anula os dados extras do crítico)."
                }
              ],
              grau3Features: [
                {
                  name: "Veterano de Estrada",
                  action: "Passiva",
                  desc:
                    "Você pode dormir vestindo a Brigantina sem penalidade, ignora a Desvantagem em Furtividade ao caminhar em ritmo cauteloso e ganha +1 em Testes de Resistência de Constituição."
                }
              ],
              grau4Features: [
                {
                  name: "Forro Duplo",
                  action: "Passiva",
                  desc:
                    "A redução de dano da Placa de Sacrifício sobe para 2d10 + Constituição, e sempre que você cair abaixo da metade dos seus PV (Ensanguentado), ganha PV Temporários iguais a 2 × seu BP (1x/combate)."
                }
              ],
              grau5Features: [
                {
                  name: "Couraça do Capitão Invicto",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você assume a resistência lendária das companhias veteranas: ganha Pontos de Vida Temporários iguais a 4 × seu nível, resistência a dano Cortante, Perfurante e de Concussão, e uma Reação adicional por rodada exclusiva para usar Placa de Sacrifício."
                }
              ]
            },
            {
              id: "brig_silenciosa",
              name: "Brigantina de Veludo e Ferro",
              subtitle: "Anula Desv. Furtividade, passo ágil e proteção contra emboscadas",
              chargeName: "Passos Velados",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rebites Acolchoados",
                  action: "Reação (1 Carga)",
                  desc:
                    "O forro de veludo silencia o tilintar das plaquetas, eliminando permanentemente a Desvantagem em Furtividade da Brigantina. Como Reação quando sofrer um ataque à distância ou ser alvo de uma armadilha, gaste 1 carga para somar +3 à CA ou ao TR de Destreza contra aquele efeito."
                }
              ],
              grau3Features: [
                {
                  name: "Sombra Blindada",
                  action: "Passiva",
                  desc:
                    "Você ganha +2 na Iniciativa, não pode ser Surpreendido enquanto consciente e soma +1 em testes de Furtividade (Destreza)."
                }
              ],
              grau4Features: [
                {
                  name: "Desvio Silencioso",
                  action: "Passiva",
                  desc:
                    "O bônus dos Rebites Acolchoados sobe para +4 e, se fizer o ataque errar ou passar no TR, você pode mover-se até 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau5Features: [
                {
                  name: "Brigantina do Fantasma de Aço",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você combina agilidade fantasmagórica e proteção de aço: ataques contra você feitos a mais de 3 metros têm Desvantagem, você não sofre dano em sucessos de TR de Destreza (metade em falhas), e ganha +3 m de deslocamento."
                }
              ]
            },
            {
              id: "brig_elemental",
              name: "Brigantina de Escamas Alquímicas",
              subtitle: "Placas tratadas com Fogo, Frio ou Ácido e contra-choque",
              elements: ["Fogo", "Frio", "Ácido"],
              chargeName: "Placas Ativas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rebote das Plaquetas",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Fogo, Frio ou Ácido. Você ganha resistência permanente ao elemento escolhido. Quando um inimigo a até 1,5 m acertar você em corpo a corpo, gaste 1 carga como Reação para fazer as plaquetas explodirem em energia: o atacante sofre 2d6 do seu elemento e perde a Reação até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Forro Temperado",
                  action: "Passiva",
                  desc:
                    "Você tem Vantagem em TR contra efeitos de dano do elemento escolhido e o peso da Brigantina cai em 25%."
                }
              ],
              grau4Features: [
                {
                  name: "Descarga de Fivelas",
                  action: "Passiva",
                  desc:
                    "O contra-dano do Rebote das Plaquetas sobe para 3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade do Gibão de Aço",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Todas as plaquetas internas irradiam energia em uma Emanação de 4,5 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (metade em sucesso). Você ganha imunidade ao seu elemento por 1 minuto."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Brigantina (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar a Brigantina com uma Ação Bônus (ou invocá-la diretamente ao tronco no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Plaquetas Invioláveis",
              action: "Passiva",
              desc:
                "A redução de dano Perfurante do Forro de Aço sobe para 4 e passa a valer contra ataques mágicos também. Além disso, reduz qualquer dano Cortante não mágico em 2."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Brigantina (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Mercenário (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, ao sofrer dano de um ataque, você reduz esse dano em um valor igual ao seu Bônus de Proficiência sem gastar Reação, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. COURO BATIDO (LEVE — Pág. 161: CA 12 + DES • Sem desv. • 6kg • 75po)
       ======================================================================== */
    {
      id: "couro_batido",
      name: "Couro Batido",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Leve",
      proficiency: "Armadura Leve",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_studded",
      acBase: 12,
      acBonus: 0,
      dexCap: null,
      strReq: 0,
      stealthDisadvantage: false,
      donTime: "1 Minuto",
      doffTime: "1 Minuto",
      damageDie: "Especial",
      damageTypes: ["Perfurante"],
      properties: ["Armadura Leve"],
      baseMastery: null,
      weightKg: 6,
      costPo: 75,
      defaultMaterial: "couro_escamas_c",
      evoAttrs: ["DES", "CON", "CAR"],
      dcAttrs: ["DES", "CON", "CAR"],
      flavor:
        "Couro flexível reforçado com centenas de rebites e tachas metálicas próximas (CA 12 + DES) — o ápice das armaduras leves silenciosas, unindo mobilidade total e proteção confiável.",
      graus: {
        1: {
          title: "Grau I — Rebites Temperados (Incomum)",
          features: [
            {
              name: "Malha de Tachas",
              action: "Passiva",
              desc:
                "Os rebites metálicos desviam cortes rasos: na primeira vez em cada combate em que você sofrer dano Cortante ou Perfurante, reduz esse dano em 1d6 + seu Bônus de Proficiência."
            },
            {
              name: "Ajuste de Duelista",
              action: "Passiva",
              desc:
                "Você pode alternar armas, sacar munições ou usar itens de cinto com fluidez total, recebendo +1 em testes de Acrobacia (Destreza)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Reforços do Couro Batido (Rara)",
          features: [
            {
              name: "Aço Sobre Couro",
              action: "Passiva",
              desc:
                "Os rebites podem ser esculpidos em espinhos, runas elétricas ou placas camufladas. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "batido_espinhos",
              name: "Couro Batido de Espinhos",
              subtitle: "Contra-dano em agarrões, punir ataques corpo a corpo e Sangramento",
              chargeName: "Espinhos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rebites Pontiagudos",
                  action: "Reação (1 Carga)",
                  desc:
                    "Sempre que uma criatura iniciar um agarrão contra você (ou mantê-lo), ela sofre dano Perfurante igual ao seu BP. Quando um inimigo a 1,5 m acertar você em corpo a corpo, gaste 1 carga como Reação para devolver 2d6 Perfurante e forçar TR de Constituição (CD da Relíquia) ou ele sofre Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Abrace o Aço",
                  action: "Passiva",
                  desc:
                    "Você tem Vantagem em testes para escapar de agarrões, e o dano passivo contra criaturas que agarrem você sobe para 1d6 + BP."
                }
              ],
              grau4Features: [
                {
                  name: "Ombros Serrilhados",
                  action: "Passiva",
                  desc:
                    "O contra-dano dos Rebites Pontiagudos sobe para 3d6 Perfurante e ignora resistências a dano não mágico."
                }
              ],
              grau5Features: [
                {
                  name: "Erupção de Espinhos de Aço",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você projeta uma saraivada de espinhos metálicos a partir dos rebites em uma Emanação de 4,5 metros. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 8d10 de dano Perfurante e Hemorragia severa (2d8/turno) em falha (metade em sucesso)."
                }
              ]
            },
            {
              id: "batido_sentinela",
              name: "Armadura do Agente Oculto",
              subtitle: "Anti-crítico, esquiva tática e proteção contra emboscadas",
              chargeName: "Reflexos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Deflexão de Rebote",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você sofrer um acerto crítico (ou um ataque feito com Vantagem), gaste 1 carga como Reação para transformar o crítico em um acerto normal (ou cancelar o dano extra de Vantagem/Furtivo) e reduzir o dano em 1d8."
                }
              ],
              grau3Features: [
                {
                  name: "Sexto Sentido",
                  action: "Passiva",
                  desc:
                    "Você não pode ser Surpreendido enquanto não estiver Incapacitado e recebe +2 na Iniciativa."
                }
              ],
              grau4Features: [
                {
                  name: "Rebites Desviadores",
                  action: "Passiva",
                  desc:
                    "A redução de dano da Deflexão de Rebote sobe para 2d8 + seu BP, e após usá-la você pode dar um passo de 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau5Features: [
                {
                  name: "Vigilância Perfeita",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, nenhum ataque contra você pode ter Vantagem, acertos críticos contra você viram acertos normais automaticamente, e você ganha Pontos de Vida Temporários iguais a 4 × seu nível."
                }
              ]
            },
            {
              id: "batido_tempestade",
              name: "Couro Batido Voltaico",
              subtitle: "Rebites condutores de Elétrico, Fogo ou Frio e mobilidade",
              elements: ["Elétrico", "Fogo", "Frio"],
              chargeName: "Descargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Malha Condutora",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Elétrico, Fogo ou Frio. Quando sofrer dano corpo a corpo ou do elemento escolhido, gaste 1 carga como Reação para ganhar resistência ao seu elemento até o próximo turno e disparar uma centelha causando 2d6 do elemento no atacante (a até 3 m)."
                }
              ],
              grau3Features: [
                {
                  name: "Passo Carregado",
                  action: "Passiva",
                  desc:
                    "Você ganha resistência permanente ao elemento escolhido e, após usar Malha Condutora, seu deslocamento aumenta em +3 metros no seu próximo turno."
                }
              ],
              grau4Features: [
                {
                  name: "Sobrecarga dos Rebites",
                  action: "Passiva",
                  desc:
                    "O contra-dano da Malha Condutora sobe para 3d6, ignora resistências ao elemento escolhido e impede o atacante de usar Reações até o início do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Campo de Tempestade Pessoal",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, arcos elementais saltam entre todos os rebites: você ganha imunidade ao seu elemento, +3 metros de deslocamento, e todo inimigo que iniciar o turno a 1,5 m de você ou acertar você em corpo a corpo sofre 2d8 de dano do seu elemento."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Couro Batido (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar o Couro Batido com uma Ação Bônus (ou invocá-lo ao corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Rebites de Elite",
              action: "Passiva",
              desc:
                "A redução da Malha de Tachas passa a funcionar uma vez por turno (reduzindo o primeiro dano Cortante ou Perfurante sofrido no turno em 1d6) em vez de apenas uma vez por combate."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Couro Batido (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Leve (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Você soma +1 em todos os Testes de Resistência de Destreza e Constituição, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. PEÇA DE ARMADURA (LEVE ESPECIAL — Pág. 161: +2 + Especial • 2kg • 50po)
       Regra da Pág. 161: Elmo, brafoneira ou bracelete. Conta como SEM ARMADURA!
       Soma +2 (+ bônus do material) à CA sem armadura; com Defesa sem Armadura
       (Bárbaro/Monge), substitui o menor modificador exigido pela classe.
       ======================================================================== */
    {
      id: "peca_armadura",
      name: "Peça de Armadura",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Leve",
      isArmorPiece: true,
      proficiency: "Armadura Leve (Conta Sem Armadura)",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_piece",
      acBase: null,
      acBonus: 2,
      dexCap: null,
      strReq: 0,
      stealthDisadvantage: false,
      donTime: "1 Ação",
      doffTime: "1 Ação",
      damageDie: "Especial",
      damageTypes: ["Concussão"],
      properties: ["Armadura Leve", "Especial (Sem Armadura)", "+2 CA Base"],
      baseMastery: null,
      weightKg: 2,
      costPo: 50,
      defaultMaterial: "ferro",
      evoAttrs: ["DES", "CON", "SAB"],
      dcAttrs: ["CON", "SAB", "DES"],
      flavor:
        "Apenas um elmo, brafoneira ou par de braceletes forjados (+2 CA + Material) — você ainda conta como SEM ARMADURA (ideal para Bárbaros, Monges e Conjuradores; na Defesa sem Armadura substitui o menor modificador exigido).",
      graus: {
        1: {
          title: "Grau I — Guarnição Livre (Incomum)",
          features: [
            {
              name: "Regra Especial — Corpo Livre (Pág. 161)",
              action: "Passiva",
              desc:
                "Você continua contando como SEM ARMADURA (mantendo Defesa sem Armadura, Movimento Sem Armadura e habilidades de Monge/Bárbaro/Mago; não ativa bônus que exigem vestir armadura como Estilo Defesa). Sem Defesa sem Armadura, soma +2 (+ bônus do Material) à sua CA base (10 + DES). Com Defesa sem Armadura, substitui o menor dos dois modificadores exigidos pela classe por [2 + bônus do Material]."
            },
            {
              name: "Guarda de Bracelete / Elmo",
              action: "Passiva",
              desc:
                "Uma vez por turno, você pode usar a peça (bracelete, ombreira ou elmo) para absorver o impacto de um golpe raso, reduzindo em 2 o dano de qualquer ataque de oportunidade sofrido enquanto se movimenta."
            }
          ]
        },
        2: {
          title: "Grau II — Três Formas da Peça de Armadura (Rara)",
          features: [
            {
              name: "Essência Concentrada",
              action: "Passiva",
              desc:
                "Toda a arte do ferreiro concentra-se em uma única peça icônica — braceletes de monge, brafoneira de bárbaro ou diadema de conjurador. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "peca_braceletes_monge",
              name: "Braceletes do Mestre Desarmado",
              subtitle: "Desviar golpes, Aparar/Defletir e harmonia com Defesa sem Armadura",
              chargeName: "Focos Marciais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bloqueio de Antebraço",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você sofrer um ataque corpo a corpo ou à distância, gaste 1 carga como Reação para cruzar os braceletes: reduz o dano sofrido em 1d10 + seu modificador de Destreza (ou Sabedoria). Se reduzir o dano a 0, você pode desferir imediatamente 1 ataque desarmado contra o atacante (se a 1,5 m)."
                }
              ],
              grau3Features: [
                {
                  name: "Fluxo Sem Peso",
                  action: "Passiva",
                  desc:
                    "Seu deslocamento aumenta em +3 metros enquanto contar como sem armadura, e você tem Vantagem em TR contra ficar Paralisado ou Derrubado."
                }
              ],
              grau4Features: [
                {
                  name: "Deflexão Perfeita",
                  action: "Passiva",
                  desc:
                    "A redução de dano do Bloqueio de Antebraço sobe para 2d10 + modificador e passa a funcionar também contra magias de ataque à distância."
                }
              ],
              grau5Features: [
                {
                  name: "Corpo de Diamante Livre",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você atinge o ápice da defesa sem armadura: ganha +2 na CA, deslocamento +4,5 m, resistência a dano físico, e uma Reação adicional por rodada exclusiva para usar Bloqueio de Antebraço."
                }
              ]
            },
            {
              id: "peca_brafoneira_barbaro",
              name: "Brafoneira da Fúria Indômita",
              subtitle: "Vigor de bárbaro, PV Temporários e contra-choque brutal",
              chargeName: "Fúrias",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Ombreira de Impacto",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você sofrer dano de um inimigo a até 1,5 m (ou ativar sua Fúria), gaste 1 carga para absorver o impacto na brafoneira: ganha Pontos de Vida Temporários iguais a 1d12 + seu modificador de Constituição e devolve 1d8 + FOR de dano de Concussão no atacante."
                }
              ],
              grau3Features: [
                {
                  name: "Coração Selvagem",
                  action: "Passiva",
                  desc:
                    "Você tem Vantagem em TR contra ficar Amedrontado ou Enfeitiçado e reduz qualquer empurrão sofrido em 3 metros."
                }
              ],
              grau4Features: [
                {
                  name: "Aço na Carne",
                  action: "Passiva",
                  desc:
                    "Os PV Temporários da Ombreira de Impacto sobem para 2d12 + Constituição e o contra-dano sobe para 2d8 + FOR, empurrando o agressor 3 metros."
                }
              ],
              grau5Features: [
                {
                  name: "Brafoneira do Campeão Imortal",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha Pontos de Vida Temporários iguais a 5 × seu nível, resistência a todos os danos exceto Psíquico, e na primeira vez em que cair a 0 PV durante o efeito você permanece de pé com 1 PV + 20 PV Temporários."
                }
              ]
            },
            {
              id: "peca_elmo_arcano",
              name: "Elmo / Diadema da Mente Blindada",
              subtitle: "Proteção psíquica/mágica, Concentração e clarão arcano",
              elements: ["Energia", "Psíquico", "Radiante"],
              overrideDcAttrs: ["INT", "SAB", "CAR"],
              chargeName: "Selos Mentais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Barreira de Pensamento",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Energia, Psíquico ou Radiante. A peça serve como foco de conjuração. Quando falhar em um TR mental (INT/SAB/CAR) ou de Concentração, gaste 1 carga como Reação para somar +1d8 + BP ao teste; se passar, o agressor a até 18 m sofre 2d6 do seu elemento."
                }
              ],
              grau3Features: [
                {
                  name: "Mente Serena",
                  action: "Passiva",
                  desc:
                    "Você ganha resistência permanente ao elemento escolhido e não pode ter seus pensamentos lidos contra a vontade."
                }
              ],
              grau4Features: [
                {
                  name: "Coroa de Éter",
                  action: "Passiva",
                  desc:
                    "O contra-dano da Barreira de Pensamento sobe para 3d6 (ignorando resistências ao elemento escolhido), e você recebe +1 em TR contra magias."
                }
              ],
              grau5Features: [
                {
                  name: "Diadema do Arquimago Livre",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, um halo mágico protege seu corpo sem pesar: você ganha Vantagem em todos os TR contra magias, resistência a dano de magias, imunidade ao seu elemento e +2 na CA."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Peça de Armadura (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Livre / Passiva",
              desc:
                "Você pode invocar e acoplar a Peça de Armadura diretamente ao seu corpo com uma Ação Bônus (ou Ação Livre no início do combate) no mesmo plano, e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Guarnição Perfeita",
              action: "Passiva",
              desc:
                "O bônus base da Peça de Armadura (antes do Material) sobe de +2 para +3, mantendo integralmente seu status de SEM ARMADURA para habilidades de classe."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Peça Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Livre (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, ao sofrer um acerto crítico, a peça desvia o golpe letal transformando o crítico em acerto normal, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       6. GIBÃO DE PELES (MÉDIA — Pág. 161: CA 12 + DES máx. 2 • 6kg • 10po)
       ======================================================================== */
    {
      id: "gibao_peles",
      name: "Gibão de Peles",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Média",
      proficiency: "Armadura Média",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_hide",
      acBase: 12,
      acBonus: 0,
      dexCap: 2,
      strReq: 0,
      stealthDisadvantage: false,
      donTime: "5 Minutos",
      doffTime: "1 Minuto",
      damageDie: "Especial",
      damageTypes: ["Concussão"],
      properties: ["Armadura Média", "DES máx. +2"],
      baseMastery: null,
      weightKg: 6,
      costPo: 10,
      defaultMaterial: "couro_escamas_c",
      evoAttrs: ["CON", "FOR", "SAB"],
      dcAttrs: ["CON", "FOR", "SAB"],
      flavor:
        "Peles espessas e couros brutos de grandes feras selvagens (CA 12 + DES máx. 2) — a vestimenta tradicional de druidas, bárbaros e patrulheiros que enfrentam o ermo sem usar metal.",
      graus: {
        1: {
          title: "Grau I — Pele da Fera (Incomum)",
          features: [
            {
              name: "Vigor Selvagem",
              action: "Passiva",
              desc:
                "A essência da fera protege seu corpo: sempre que você rolar Iniciativa, ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência + seu modificador de Constituição."
            },
            {
              name: "Sem Metal",
              action: "Passiva",
              desc:
                "Você tem Vantagem em Testes de Resistência contra exaustão por frio e pode dormir vestindo o Gibão de Peles sem penalidade."
            }
          ]
        },
        2: {
          title: "Grau II — Três Totens do Gibão de Peles (Rara)",
          features: [
            {
              name: "Espírito do Couro Bruto",
              action: "Passiva",
              desc:
                "O gibão desperta a força ancestral de um grande predador da natureza. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "gibao_urso",
              name: "Pele do Grande Urso",
              subtitle: "Resistência bruta, vigor massivo e firmeza contra empurrões",
              chargeName: "Fôlego de Urso",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rugido da Pele Grossa",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Gaste 1 carga como Ação Bônus para enrijecer a pelagem: você ganha Pontos de Vida Temporários iguais a 2d8 + seu modificador de Constituição e reduz todo dano físico sofrido em 2 até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Corpo de Montanha",
                  action: "Passiva",
                  desc:
                    "Você conta como uma categoria de tamanho maior para capacidade de carga e testes de Atletismo (empurrar/arrastar), e tem Vantagem em TR contra ser derrubado Caído."
                }
              ],
              grau4Features: [
                {
                  name: "Couro de Titã",
                  action: "Passiva",
                  desc:
                    "Os PV Temporários de Rugido da Pele Grossa sobem para 3d8 + Constituição, e a redução de dano físico sobe para 4 durante o efeito."
                }
              ],
              grau5Features: [
                {
                  name: "Avatar do Urso Ancestral",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você assume a resistência lendária do Urso Primordial: ganha Pontos de Vida Temporários iguais a 5 × seu nível, resistência a todos os danos exceto Psíquico, e imunidade a ficar Amedrontado ou Caído."
                }
              ]
            },
            {
              id: "gibao_lobo",
              name: "Pelagem do Lobo Invernal",
              subtitle: "Frio/Trovejante, velocidade em matilha e uivo intimidador",
              elements: ["Frio", "Trovejante"],
              chargeName: "Uivos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Uivo da Matilha",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Escolha Frio ou Trovejante. Gaste 1 carga como Ação Bônus para emitir um uivo feroz em 4,5 metros: inimigos na área fazem TR de Sabedoria (CD da Relíquia) ou sofrem 2d6 do elemento e têm Desvantagem no próximo ataque contra aliados seus."
                }
              ],
              grau3Features: [
                {
                  name: "Corrida na Neve",
                  action: "Passiva",
                  desc:
                    "Você ganha resistência ao elemento escolhido, +3 metros de deslocamento e ignora terreno difícil de neve, gelo ou floresta."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria da Matilha",
                  action: "Passiva",
                  desc:
                    "O dano do Uivo da Matilha sobe para 3d6 e ignora resistências a Frio/Trovejante. Além disso, o aliado mais próximo a até 4,5 m ganha Vantagem no próximo ataque."
                }
              ],
              grau5Features: [
                {
                  name: "Nevasca do Lobo Alfa",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Uma nevasca uivante explode em uma Emanação de 6 metros ao seu redor. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento e ficando Amedrontados e com velocidade reduzida à metade até o fim do próximo turno deles (metade em sucesso)."
                }
              ]
            },
            {
              id: "gibao_druida",
              name: "Manto de Musgo e Casca",
              subtitle: "Regeneração viva, espinhos naturais e harmonia com Forma Selvagem",
              chargeName: "Brotos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Casca Regeneradora",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Gaste 1 carga como Ação Bônus para fazer musgo e casca viva fecharem suas feridas: você recupera 2d6 + seu modificador de Sabedoria (ou Constituição) em PV e encerra a condição Hemorragia ou Envenenado."
                }
              ],
              grau3Features: [
                {
                  name: "Vínculo da Forma Selvagem",
                  action: "Passiva",
                  desc:
                    "O Gibão se funde perfeitamente a transformações mágicas (como Forma Selvagem ou Metamorfose), mantendo seus bônus de Material e habilidades passivas ativos na forma animal."
                }
              ],
              grau4Features: [
                {
                  name: "Seiva Abundante",
                  action: "Passiva",
                  desc:
                    "A cura da Casca Regeneradora sobe para 3d6 + modificador, e enquanto estiver sob luz solar ou sobre terra/grama você recebe +1 em TR de Constituição."
                }
              ],
              grau5Features: [
                {
                  name: "Guardião do Bosque Eterno",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você regenera 2d8 PV no início de cada turno enquanto tiver pelo menos 1 PV, ganha resistência a dano de Concussão, Perfurante e Cortante não mágico, e raízes em 3 metros ao seu redor criam terreno difícil apenas para inimigos."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Gibão de Peles (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar o Gibão de Peles com uma Ação Bônus (ou invocá-lo ao corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Pele Indomável",
              action: "Passiva",
              desc:
                "O máximo de Destreza somado à CA do Gibão de Peles sobe de +2 para +3 (se você tiver DES 16+), e os PV Temporários de Vigor Selvagem dobram no início do combate."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Gibão Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Selvagem (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por combate, quando você cair a 0 PV sem morrer instantaneamente, o espírito da fera mantém você de pé com 1 PV + 2 × seu nível em PV Temporários, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       7. CAMISÃO DE MALHA (MÉDIA — Pág. 161: CA 13 + DES máx. 2 • 10kg • 30po)
       ======================================================================== */
    {
      id: "camisao_malha",
      name: "Camisão de Malha",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Média",
      proficiency: "Armadura Média",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_chainshirt",
      acBase: 13,
      acBonus: 0,
      dexCap: 2,
      strReq: 0,
      stealthDisadvantage: false,
      donTime: "5 Minutos",
      doffTime: "1 Minuto",
      damageDie: "Especial",
      damageTypes: ["Cortante"],
      properties: ["Armadura Média", "DES máx. +2"],
      baseMastery: null,
      weightKg: 10,
      costPo: 30,
      defaultMaterial: "ferro",
      evoAttrs: ["DES", "CON", "FOR"],
      dcAttrs: ["CON", "DES", "FOR"],
      flavor:
        "Milhares de elos metálicos entrelaçados usados entre camadas de tecido ou sob roupas comuns (CA 13 + DES máx. 2) — protege discretamente sem jamais comprometer o sigilo.",
      graus: {
        1: {
          title: "Grau I — Elos Silenciosos (Incomum)",
          features: [
            {
              name: "Malha Anti-Corte",
              action: "Passiva",
              desc:
                "Os elos fechados impedem lâminas de abrir feridas profundas: você reduz todo dano Cortante não mágico sofrido em 2 e tem Vantagem em Testes de Resistência contra a condição Hemorragia."
            },
            {
              name: "Sob o Manto",
              action: "Passiva",
              desc:
                "O Camisão de Malha pode ser vestido confortavelmente sob roupas nobres ou capas comuns sem ser percebido (Percepção CD 18 para notar) e permite dormir sem penalidade."
            }
          ]
        },
        2: {
          title: "Grau II — Três Malhas do Camisão (Rara)",
          features: [
            {
              name: "Anéis Entrelaçados",
              action: "Passiva",
              desc:
                "A malha metálica torna-se uma rede viva de proteção discreta, reflexão mágica ou agilidade urbana. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "camisao_nobre",
              name: "Malha do Guarda-Costas Real",
              subtitle: "Proteção discreta contra assassinos, venenos e críticos",
              chargeName: "Interceptações",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Elos Anti-Assassino",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você ou um aliado a 1,5 m sofrer um acerto crítico ou ataque com Vantagem, gaste 1 carga como Reação para anular o dano crítico (vira acerto normal) e reduzir o dano em 1d10."
                }
              ],
              grau3Features: [
                {
                  name: "Vigilância de Corte",
                  action: "Passiva",
                  desc:
                    "Você não pode ser Surpreendido enquanto estiver consciente e ganha +2 em testes de Intuição (Sabedoria) e Percepção."
                }
              ],
              grau4Features: [
                {
                  name: "Malha Impenetrável",
                  action: "Passiva",
                  desc:
                    "A redução de dano dos Elos Anti-Assassino sobe para 2d10 + seu BP, e você ganha resistência a dano de Veneno."
                }
              ],
              grau5Features: [
                {
                  name: "Égide do Protetor Oculto",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, os elos brilham sob sua veste: você ganha Pontos de Vida Temporários iguais a 4 × seu nível, imunidade a acertos críticos (viram acertos normais), e pode tomar para si o dano de qualquer ataque dirigido a um aliado a até 1,5 m (reduzindo esse dano pela metade)."
                }
              ]
            },
            {
              id: "camisao_elfico",
              name: "Malha Élfica Leve",
              subtitle: "Mobilidade máxima, limite de DES +3 e passo ágil",
              chargeName: "Passos Élficos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Giro de Elos",
                  action: "Reação (1 Carga)",
                  desc:
                    "Os elos são tão leves que permitem somar até +3 de Destreza à CA (em vez de +2). Como Reação quando um ataque acertar você, gaste 1 carga para somar +3 à CA contra aquele golpe; se errar, você se move 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Graça Silvestre",
                  action: "Passiva",
                  desc:
                    "O peso do Camisão cai pela metade, seu deslocamento sobe em +1,5 m e você ganha +2 em testes de Furtividade (Destreza)."
                }
              ],
              grau4Features: [
                {
                  name: "Malha Cantante",
                  action: "Passiva",
                  desc:
                    "O bônus de CA do Giro de Elos sobe para +4 e você tem Vantagem em TR contra ficar Enfeitiçado ou Paralisado."
                }
              ],
              grau5Features: [
                {
                  name: "Veste dos Príncipes Élficos",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você flui como mercúrio: seu deslocamento aumenta em +4,5 m, ataques à distância contra você têm Desvantagem, você não provoca Ataques de Oportunidade e ganha uma Reação extra por rodada exclusiva para Giro de Elos."
                }
              ]
            },
            {
              id: "camisao_arcano",
              name: "Malha do Guerreiro Arcano",
              subtitle: "Dissipar energia, Elétrico/Energia/Frio e revide místico",
              elements: ["Energia", "Elétrico", "Frio"],
              chargeName: "Anéis Rúnicos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Absorção de Elos",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Energia, Elétrico ou Frio. Quando você sofrer dano de magia ou dano elemental, gaste 1 carga como Reação para reduzir o dano em 1d10 + seu BP e carregar sua próxima arma com +1d8 do seu elemento."
                }
              ],
              grau3Features: [
                {
                  name: "Malha Condutora",
                  action: "Passiva",
                  desc:
                    "Você ganha resistência permanente ao elemento escolhido e +1 em Testes de Resistência de Constituição para manter Concentração."
                }
              ],
              grau4Features: [
                {
                  name: "Refração Rúnica",
                  action: "Passiva",
                  desc:
                    "A redução de Absorção de Elos sobe para 2d10 + BP e o bônus no seu próximo ataque sobe para +2d8 (ignorando resistências ao elemento escolhido)."
                }
              ],
              grau5Features: [
                {
                  name: "Armadura do Mago de Guerra",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha Vantagem em TR contra magias, resistência a dano de magias, +2 na CA contra ataques mágicos e toda magia que errar você ou cujo TR você passar devolve 3d8 do seu elemento ao conjurador (a até 18 m)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Camisão de Malha (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar o Camisão de Malha com uma Ação Bônus (ou invocá-lo diretamente sob suas roupas no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Malha sem Falhas",
              action: "Passiva",
              desc:
                "A redução de dano Cortante de Malha Anti-Corte sobe para 4 (incluindo ataques mágicos) e você se torna imune à condição Hemorragia."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Camisão Lendário (Lendária)",
          features: [
            {
              name: "Ápice da Malha Fina (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, quando um ataque corpo a corpo acertar você, os elos absorvem dano igual ao seu Bônus de Proficiência sem gastar Reação, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       8. BRUNEA (MÉDIA — Pág. 161: CA 14 + DES máx. 2 • Desv. • 22kg • 30po)
       ======================================================================== */
    {
      id: "brunea",
      name: "Brunea",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Média",
      proficiency: "Armadura Média",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_scale",
      acBase: 14,
      acBonus: 0,
      dexCap: 2,
      strReq: 0,
      stealthDisadvantage: true,
      donTime: "5 Minutos",
      doffTime: "1 Minuto",
      damageDie: "Especial",
      damageTypes: ["Perfurante"],
      properties: ["Armadura Média", "DES máx. +2", "Desv. Furtividade"],
      baseMastery: null,
      weightKg: 22,
      costPo: 30,
      defaultMaterial: "ferro",
      evoAttrs: ["CON", "FOR", "DES"],
      dcAttrs: ["CON", "FOR", "CAR"],
      flavor:
        "Centenas de escamas metálicas ou orgânicas sobrepostas como a pele de um dragão (CA 14 + DES máx. 2) — barulhenta ao caminhar, mas formidável para desviar flechas e golpes oblíquos.",
      graus: {
        1: {
          title: "Grau I — Escamas Sobrepostas (Incomum)",
          features: [
            {
              name: "Desvio Escamado",
              action: "Passiva",
              desc:
                "As escamas inclinadas fazem projéteis resvalarem: você reduz todo dano Perfurante de ataques à distância não mágicos em 3."
            },
            {
              name: "Postura de Dragão",
              action: "Passiva",
              desc:
                "O som metálico intimidador das escamas concede +1 em testes de Intimidação e Vantagem em TR contra ficar Amedrontado por dragões ou monstruosidades."
            }
          ]
        },
        2: {
          title: "Grau II — Três Linhagens da Brunea (Rara)",
          features: [
            {
              name: "Pele Escamada",
              action: "Passiva",
              desc:
                "As escamas ressoam com o poder dos dragões, das serpentes ou das legiões de ferro. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "brunea_dragao",
              name: "Brunea do Sangue Dracônico",
              subtitle: "Resistência elemental dracônica e sopro/aura de revide",
              elements: ["Fogo", "Frio", "Elétrico", "Ácido"],
              chargeName: "Escamas Dracônicas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Escama Elemental",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Fogo, Frio, Elétrico ou Ácido. Você ganha resistência permanente ao elemento escolhido. Quando sofrer dano de um ataque corpo a corpo (ou de um efeito em área), gaste 1 carga como Reação para liberar uma labareda/onda em 3 metros: inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 2d8 do elemento em falha (metade em sucesso)."
                }
              ],
              grau3Features: [
                {
                  name: "Presença Escamada",
                  action: "Passiva",
                  desc:
                    "Você ganha Vantagem em Testes de Resistência contra sopros e efeitos em área do elemento escolhido, e pode usar uma Ação Bônus 1x/combate para ganhar PV Temporários iguais a 2 × seu BP."
                }
              ],
              grau4Features: [
                {
                  name: "Fúria das Escamas",
                  action: "Passiva",
                  desc:
                    "O dano da Escama Elemental sobe para 3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Couraça do Dragão Ancião",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, asas espectrais e escamas incandescentes envolvem você: ganha imunidade ao elemento escolhido, deslocamento de voo de 9 metros, Pontos de Vida Temporários iguais a 4 × seu nível, e uma vez por turno pode soltar um sopro em cone de 6 metros causando 4d8 do seu elemento (TR Destreza metade)."
                }
              ]
            },
            {
              id: "brunea_serpente",
              name: "Brunea da Serpente Silenciosa",
              subtitle: "Remove Desv. Furtividade, esquiva escorregadia e anti-agarrão",
              chargeName: "Trocas de Pele",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Escamas Lubrificadas",
                  action: "Reação (1 Carga)",
                  desc:
                    "As escamas deslizam sem ruído, eliminando a Desvantagem em Furtividade da Brunea. Quando um inimigo agarrar você, derrubar você ou acertar um golpe corpo a corpo, gaste 1 carga como Reação para escorregar para fora: escapa automaticamente do agarrão, reduz o dano em 1d10 e move-se 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Flexibilidade Ofídica",
                  action: "Passiva",
                  desc:
                    "O limite de Destreza da Brunea sobe de +2 para +3 (se você tiver DES 16+), e você ganha resistência a dano de Veneno."
                }
              ],
              grau4Features: [
                {
                  name: "Troca de Pele",
                  action: "Passiva",
                  desc:
                    "A redução de Escamas Lubrificadas sobe para 2d10 e também remove 1 condição entre Envenenado, Impedido ou Caído."
                }
              ],
              grau5Features: [
                {
                  name: "Aspecto da Hidra Imortal",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você se torna imune a ser Agarrado, Impedido ou Paralisado, recupera 2d6 PV no início de cada turno em que sofreu dano no turno anterior, e inimigos têm Desvantagem em Ataques de Oportunidade contra você."
                }
              ]
            },
            {
              id: "brunea_bastião",
              name: "Brunea da Legião de Ferro",
              subtitle: "Resiliência em linha de frente, contra-impacto e proteção de flanco",
              chargeName: "Ordens",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Trava de Escamas",
                  action: "Reação (1 Carga)",
                  desc:
                    "Quando você sofrer dano Cortante, Perfurante ou de Concussão, gaste 1 carga como Reação para travar as escamas em bloco rígido: reduz o dano em 1d12 + seu modificador de Constituição e impede qualquer empurrão daquele golpe."
                }
              ],
              grau3Features: [
                {
                  name: "Linha Cerrada",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver a até 1,5 m de um aliado, tanto você quanto o aliado ganham +1 em Testes de Resistência de Força e Constituição."
                }
              ],
              grau4Features: [
                {
                  name: "Escamas Inabaláveis",
                  action: "Passiva",
                  desc:
                    "A redução de dano da Trava de Escamas sobe para 2d12 + Constituição e você se torna imune a ser empurrado contra a vontade durante o efeito."
                }
              ],
              grau5Features: [
                {
                  name: "Muralha de Escamas Eternas",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha Pontos de Vida Temporários iguais a 5 × seu nível, resistência a dano físico, e todo inimigo que acertar você em corpo a corpo tem a arma desviada e sofre Desvantagem no próximo ataque (efeito Drenar)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Brunea (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar a Brunea com uma Ação Bônus (ou invocá-la ao corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Escamas Impenetráveis",
              action: "Passiva",
              desc:
                "A redução de dano Perfurante à distância do Desvio Escamado sobe para 5 e passa a valer contra ataques mágicos também. Além disso, o peso efetivo da Brunea cai pela metade."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Brunea Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Escamado (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, quando você sofrer um acerto crítico, as escamas absorvem o impacto reduzindo o dano crítico extra pela metade, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       9. PEITORAL (MÉDIA — Pág. 161: CA 14 + DES máx. 2 • Sem desv. • 10kg • 75po)
       ======================================================================== */
    {
      id: "peitoral_aco",
      name: "Peitoral",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Média",
      proficiency: "Armadura Média",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_breastplate",
      acBase: 14,
      acBonus: 0,
      dexCap: 2,
      strReq: 0,
      stealthDisadvantage: false,
      donTime: "5 Minutos",
      doffTime: "1 Minuto",
      damageDie: "Especial",
      damageTypes: ["Concussão"],
      properties: ["Armadura Média", "DES máx. +2"],
      baseMastery: null,
      weightKg: 10,
      costPo: 75,
      defaultMaterial: "ferro",
      evoAttrs: ["CON", "FOR", "CAR"],
      dcAttrs: ["CAR", "CON", "FOR"],
      flavor:
        "Placa torácica esculpida sob medida com couro maleável nos membros (CA 14 + DES máx. 2) — o equilíbrio nobre entre proteção de elite e sigilo impecável.",
      graus: {
        1: {
          title: "Grau I — Coração de Aço (Incomum)",
          features: [
            {
              name: "Placa Vital",
              action: "Passiva",
              desc:
                "A curva reforçada sobre o peito desvia estocadas fatais: uma vez por combate (ou Descanso Curto), você pode transformar um acerto crítico contra você em um acerto normal."
            },
            {
              name: "Porte Nobre",
              action: "Passiva",
              desc:
                "O acabamento impecável do Peitoral concede +1 em testes de Persuasão ou Intimidação e permite agir com total silêncio em missões táticas."
            }
          ]
        },
        2: {
          title: "Grau II — Três Brasões do Peitoral (Rara)",
          features: [
            {
              name: "Emblema do Campeão",
              action: "Passiva",
              desc:
                "O brasão gravado no centro do peito canaliza comando, brilho divino ou velocidade de duelo. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "peitoral_comandante",
              name: "Peitoral do Comandante",
              subtitle: "Inspiração tática, PV Temporários em grupo e liderança",
              overrideDcAttrs: ["CAR", "SAB", "CON"],
              chargeName: "Ordens Reais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Grito de Vanguarda",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Gaste 1 carga como Ação Bônus para bater no peitoral e inspirar até 3 aliados a até 9 metros: cada um (incluindo você) ganha Pontos de Vida Temporários iguais a 1d8 + seu modificador de Carisma (ou BP) e Vantagem em TR contra Amedrontado por 1 rodada."
                }
              ],
              grau3Features: [
                {
                  name: "Presença Inabalável",
                  action: "Passiva",
                  desc:
                    "Você recebe +1 na Iniciativa e aliados a até 3 metros de você somam +1 em Testes de Resistência de Sabedoria."
                }
              ],
              grau4Features: [
                {
                  name: "Bandeira Viva",
                  action: "Passiva",
                  desc:
                    "Os PV Temporários de Grito de Vanguarda sobem para 2d8 + Carisma (ou BP), e 1 aliado inspirado pode usar a Reação dele para mover-se metade do deslocamento sem provocar Ataques de Oportunidade."
                }
              ],
              grau5Features: [
                {
                  name: "Estandarte do Rei Invicto",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você irradia coragem absoluta em 9 metros: você e todos os aliados na área tornam-se imunes a Amedrontado, ganham +2 em jogadas de ataque contra o primeiro alvo do turno e recuperam 3d8 PV no momento da ativação."
                }
              ]
            },
            {
              id: "peitoral_alvorada",
              name: "Peitoral da Alvorada",
              subtitle: "Luz Radiante/Fogo, punir mortos-vivos e cegar atacantes",
              elements: ["Radiante", "Fogo"],
              chargeName: "Clarões",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Brasão Cegante",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Radiante ou Fogo. Quando uma criatura a até 6 metros atacar você, gaste 1 carga como Reação para emitir um clarão do peitoral: o atacante faz TR de Constituição (CD da Relíquia) ou sofre 2d6 do elemento, tem Desvantagem no ataque e fica Cego até o fim do turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Armadura Consagrada",
                  action: "Passiva",
                  desc:
                    "Você ganha resistência permanente ao elemento escolhido, e Mortos-Vivos ou Corruptores sofrem −1 nas jogadas de ataque contra você."
                }
              ],
              grau4Features: [
                {
                  name: "Sol no Peito",
                  action: "Passiva",
                  desc:
                    "O dano do Brasão Cegante sobe para 3d6 e ignora resistências a Radiante/Fogo. Você também pode iluminar 9 m de luz plena como Ação Bônus."
                }
              ],
              grau5Features: [
                {
                  name: "Armadura do Sol Nascente",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Uma explosão solar irrompe do seu peitoral em uma Emanação de 6 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 do seu elemento e ficando Cegos até o fim do próximo turno deles (metade em sucesso). Você ganha imunidade ao seu elemento por 1 minuto."
                }
              ]
            },
            {
              id: "peitoral_duelista",
              name: "Peitoral do Campeão de Torneio",
              subtitle: "Limite DES +3, esquiva de precisão e vigor em duelos",
              chargeName: "Posturas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Aparada de Peitoral",
                  action: "Reação (1 Carga)",
                  desc:
                    "O corte anatômico permite somar até +3 de Destreza à CA (em vez de +2). Quando um ataque acertar você, gaste 1 carga como Reação para desviar o golpe pela curva do peitoral: reduz o dano em 1d12 + seu BP e ganha Vantagem no seu próximo ataque contra o atacante."
                }
              ],
              grau3Features: [
                {
                  name: "Equilíbrio Perfeito",
                  action: "Passiva",
                  desc:
                    "Você tem Vantagem em testes de Atletismo ou Acrobacia para evitar ser empurrado ou derrubado, e seu deslocamento sobe em +1,5 m."
                }
              ],
              grau4Features: [
                {
                  name: "Couraça de Campeão",
                  action: "Passiva",
                  desc:
                    "A redução de dano da Aparada de Peitoral sobe para 2d12 + BP."
                }
              ],
              grau5Features: [
                {
                  name: "Invencível na Arena",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha +2 na CA contra ataques corpo a corpo, Pontos de Vida Temporários iguais a 4 × seu nível, e uma Reação adicional por rodada exclusiva para usar Aparada de Peitoral."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Peitoral (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar o Peitoral com uma Ação Bônus (ou invocá-lo diretamente ao tórax no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Coração Indestrutível",
              action: "Passiva",
              desc:
                "A Placa Vital passa a poder anular 1 acerto crítico contra você uma vez por rodada (em vez de uma vez por combate), sem gastar Reação."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Peitoral Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Defensor Nobre (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Você soma +1 em todos os seus Testes de Resistência enquanto vestir o Peitoral, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       10. MEIA-ARMADURA (MÉDIA — Pág. 161: CA 15 + DES máx. 2 • Desv. • 20kg • 50po)
       ======================================================================== */
    {
      id: "meia_armadura",
      name: "Meia-armadura",
      group: "Armaduras",
      itemKind: "armor",
      armorCategory: "Média",
      proficiency: "Armadura Média",
      combatMode: "Corpo a Corpo",
      spriteType: "armor_halfplate",
      acBase: 15,
      acBonus: 0,
      dexCap: 2,
      strReq: 0,
      stealthDisadvantage: true,
      donTime: "5 Minutos",
      doffTime: "1 Minuto",
      damageDie: "Especial",
      damageTypes: ["Concussão"],
      properties: ["Armadura Média", "DES máx. +2", "Desv. Furtividade"],
      baseMastery: null,
      weightKg: 20,
      costPo: 50,
      defaultMaterial: "ferro",
      evoAttrs: ["CON", "FOR", "DES"],
      dcAttrs: ["CON", "FOR", "DES"],
      flavor:
        "Placas articuladas cobrindo quase todo o corpo com exceção das grevas leves (CA 15 + DES máx. 2) — o ápice das armaduras médias, unindo blindagem de cavaleiro e agilidade de vanguarda.",
      graus: {
        1: {
          title: "Grau I — Placas Articuladas (Incomum)",
          features: [
            {
              name: "Blindagem de Vanguarda",
              action: "Passiva",
              desc:
                "As placas de ombro, tórax e braços reduzem todo dano Cortante, Perfurante e de Concussão não mágico sofrido em 2 enquanto você não estiver Incapacitado."
            },
            {
              name: "Juntas Bem Oleadas",
              action: "Passiva",
              desc:
                "Você ignora penalidades de terreno difícil causadas por escombros ou lama e tem +1 em Testes de Resistência de Força."
            }
          ]
        },
        2: {
          title: "Grau II — Três Forjas da Meia-armadura (Rara)",
          features: [
            {
              name: "Aço em Movimento",
              action: "Passiva",
              desc:
                "A Meia-armadura oferece a solidez das placas sem aprisionar o guerreiro. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "meia_vanguarda",
              name: "Meia-armadura do Rompe-Linhas",
              subtitle: "Investida blindada, resistência física e contra-choque",
              chargeName: "Investidas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Ombreira de Aríete",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Após mover-se pelo menos 3 metros em direção a um inimigo, gaste 1 carga como Ação Bônus para colidir com a ombreira blindada: o alvo faz TR de Força (CD da Relíquia) ou sofre 2d8 de Concussão, é empurrado 3 metros e cai Caído. Você ganha PV Temporários iguais a 1d8 + BP."
                }
              ],
              grau3Features: [
                {
                  name: "Passo de Guerra",
                  action: "Passiva",
                  desc:
                    "Seu deslocamento sobe em +1,5 m quando você se move em direção a um inimigo hostil, e você reduz qualquer empurrão sofrido em 3 metros."
                }
              ],
              grau4Features: [
                {
                  name: "Placas de Impacto",
                  action: "Passiva",
                  desc:
                    "O dano da Ombreira de Aríete sobe para 3d8 de Concussão e os PV Temporários sobem para 2d8 + BP."
                }
              ],
              grau5Features: [
                {
                  name: "Avanço do Invencível",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você se torna imparável: ganha Pontos de Vida Temporários iguais a 5 × seu nível, resistência a dano Cortante, Perfurante e de Concussão, imunidade a ser empurrado ou impedido, e seu deslocamento aumenta em +3 metros."
                }
              ]
            },
            {
              id: "meia_fantasma",
              name: "Meia-armadura do Batedor de Elite",
              subtitle: "Anula Desv. Furtividade, limite DES +3 e mobilidade tática",
              chargeName: "Juntas Ágeis",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Placas Silenciadas",
                  action: "Reação (1 Carga)",
                  desc:
                    "As juntas são forradas com couro macio, eliminando a Desvantagem em Furtividade e elevando o limite de Destreza da Meia-armadura para +3 (se DES 16+). Como Reação ao sofrer um ataque à distância ou efeito em área, gaste 1 carga para reduzir o dano em 1d12 + Destreza."
                }
              ],
              grau3Features: [
                {
                  name: "Flexibilidade de Elite",
                  action: "Passiva",
                  desc:
                    "O peso efetivo da armadura cai pela metade, você pode dormir vestindo-a sem penalidade e recebe +2 em Testes de Resistência de Destreza."
                }
              ],
              grau4Features: [
                {
                  name: "Esquiva Blindada",
                  action: "Passiva",
                  desc:
                    "A redução de dano de Placas Silenciadas sobe para 2d12 + Destreza, e após usá-la você pode dar um passo de 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau5Features: [
                {
                  name: "Espectro de Aço",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ganha +3 metros de deslocamento, não sofre dano em sucessos de TR de Destreza (metade em falhas), ataques à distância contra você têm Desvantagem e uma Reação extra por rodada para usar Placas Silenciadas."
                }
              ]
            },
            {
              id: "meia_elemental",
              name: "Meia-armadura Rúnica",
              subtitle: "Fogo, Frio ou Elétrico canalizados nas placas peitorais",
              elements: ["Fogo", "Frio", "Elétrico"],
              chargeName: "Selos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Placas Carregadas",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Fogo, Frio ou Elétrico. Você ganha resistência permanente ao elemento escolhido. Quando um inimigo a 1,5 m acertar você em corpo a corpo, gaste 1 carga como Reação para descarregar as runas: ele sofre 2d8 do seu elemento e é empurrado 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Aço Temperado",
                  action: "Passiva",
                  desc:
                    "Enquanto vestir a Meia-armadura, você tem Vantagem em TR contra efeitos de dano do elemento escolhido e ganha +1 em TR de Constituição."
                }
              ],
              grau4Features: [
                {
                  name: "Descarga Rúnica",
                  action: "Passiva",
                  desc:
                    "O contra-dano das Placas Carregadas sobe para 3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Armadura da Tempestade",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você sobrecarrega todas as placas liberando uma Emanação de 6 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 do seu elemento (metade em sucesso). Por 1 minuto, você ganha imunidade ao seu elemento e todo inimigo que acertar você em corpo a corpo sofre 2d6 desse elemento."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Meia-armadura (Muito Rara)",
          features: [
            {
              name: "Vestir Instantâneo & Recuperação",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode vestir ou retirar a Meia-armadura com uma Ação Bônus (ou invocá-la diretamente sobre o corpo no mesmo plano) e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Placas Implacáveis",
              action: "Passiva",
              desc:
                "A redução de dano da Blindagem de Vanguarda sobe para 3 e passa a valer contra ataques mágicos também. Além disso, acertos críticos contra você causam −2 dados de dano extra."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Meia-armadura (Lendária)",
          features: [
            {
              name: "Ápice do Defensor de Vanguarda (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, quando você sofrer dano de qualquer ataque, reduz esse dano em um valor igual ao seu Bônus de Proficiência sem gastar Reação, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);