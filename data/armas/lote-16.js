/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 16: DISTÂNCIA III (ARCOS & BESTAS MARCIAIS)
   Arquivo: data/armas/lote-16.js
   Armas incluídas (7 — fecha 100% das 19 Armas à Distância do Guia):
     1. Besta de Mão       (Marcial • Perfurante • Munição 9/36: Virote, Leve, Recarga • Maestria: Afligir)
     2. Besta Dupla        (Marcial • Perfurante • Munição 9/36: Virote, Duplo, Duas Mãos, Recarga (2) • Maestria: Ágil)
     3. Besta de Repetição (Marcial • Perfurante • Munição 9/24: Virote, Duplo, Duas Mãos, Recarga (12), Emperrado, Rajada • Maestria: Drenar)
     4. Besta Automática   (Marcial • Perfurante • Munição 9/36: Virote, Duas Mãos, Recarga (30), Emperrado, Rajada • Maestria: Afligir)
     5. Arco Longo         (Marcial • Perfurante • Munição 45/180: Flecha, Pesada, Duas Mãos, Tensão • Maestria: Lentidão)
     6. Arco Composto      (Marcial • Perfurante • Munição 45/180: Flecha, Pesada, Duas Mãos, Tensão • Maestria: Estender)
     7. Besta Pesada       (Marcial • Perfurante • Munição 30/120: Virote, Pesada, Recarga, Duas Mãos • Maestria: Empurrar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-16.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 16 — Distância III", [
    /* ========================================================================
       1. BESTA DE MÃO
       ======================================================================== */
    {
      id: "besta_mao",
      flavor:
        "Compacta, silenciosa e mortal a curta distância — a companheira inseparável de caçadores de sombras, duelistas urbanos e espiões.",
      evoAttrs: ["DES", "CAR", "INT"],
      dcAttrs: ["DES", "CAR", "INT"],
      graus: {
        1: {
          title: "Grau I — Gatilho Oculto (Incomum)",
          features: [
            {
              name: "Tiro de Flanco",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com a Besta de Mão mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8."
            },
            {
              name: "Disparo à Queima-Roupa",
              action: "Passiva",
              desc:
                "Você não sofre Desvantagem ao atacar com a Besta de Mão contra criaturas a 1,5 m de distância, e recebe +1 em testes de Furtividade para ocultá-la."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes da Besta de Mão (Rara)",
          features: [
            {
              name: "Mecanismo de Sombra",
              action: "Passiva",
              desc:
                "Pequena o bastante para caber sob o manto, rápida o suficiente para decidir o duelo antes do primeiro grito. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "bmao_pistoleiro",
              name: "Pistoleiro das Sombras",
              subtitle: "Ágil, tiros duplos rápidos e mobilidade em combate",
              extraMasteries: ["Ágil", "Crítico"],
              chargeName: "Gatilhos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro Duplo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra e dar um passo de 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Mão Secundária Letal",
                  action: "Passiva",
                  desc:
                    "Quando fizer o ataque extra da propriedade Leve / Maestria Ágil com a Besta de Mão, soma seu modificador de Destreza completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Cadência Perfeita",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro Duplo sobe para +2d8 Perfurante. Ao confirmar um crítico, você recupera 1 carga."
                }
              ],
              grau5Features: [
                {
                  name: "Dança dos Quatro Virotes",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere 4 disparos velozes com Vantagem contra até 3 inimigos a até 18 metros. Cada acerto causa +2d6 Perfurante extra."
                }
              ]
            },
            {
              id: "bmao_peconha",
              name: "Besta da Peçonha",
              subtitle: "Veneno/Ácido/Necrótico e ataques furtivos",
              elements: ["Veneno", "Ácido", "Necrótico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Doses",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virote Envenenado",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Veneno, Ácido ou Necrótico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento e forçar TR de Constituição (CD da Relíquia) ou o alvo fica Envenenado."
                }
              ],
              grau3Features: [
                {
                  name: "Emboscada Silenciosa",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Em penumbra ou escuridão, seu primeiro disparo não revela sua posição."
                }
              ],
              grau4Features: [
                {
                  name: "Toxina Mortal",
                  action: "Passiva",
                  desc:
                    "O dano do Virote Envenenado sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Sombra Venenosa",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um virote letal em uma criatura a até 36 metros com Vantagem. Em acerto, causa o dano da arma + 8d10 do seu elemento e impede o alvo de recuperar PV até o fim do seu próximo turno."
                }
              ]
            },
            {
              id: "bmao_sniper",
              name: "Besta de Precisão",
              subtitle: "Estender (36 m), Drenar e ignorar cobertura",
              extraMasteries: ["Estender", "Drenar"],
              chargeName: "Miras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro de Supressão",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 36 m!) e Drenar. Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra e ignorar Meia e Três-Quartos de Cobertura."
                }
              ],
              grau3Features: [
                {
                  name: "Olho Clínico",
                  action: "Passiva",
                  desc:
                    "Contra criaturas sob efeito de Afligir ou Drenar, soma +1d6 Perfurante (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Virote Imparável",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro de Supressão sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Disparo do Assassino",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você mira o ponto mais fraco de um alvo a até 36 metros com Vantagem. Em acerto, causa o dano da arma + 8d10 Perfurante e o alvo perde a Reação."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Besta de Mão (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Besta de Mão à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Gatilho Supremo",
              action: "Passiva",
              desc:
                "Seus disparos com a Besta de Mão ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Besta de Mão (Lendária)",
          features: [
            {
              name: "Ápice do Atirador Ágil (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com a Besta de Mão com Vantagem, você soma seu modificador de Destreza completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. BESTA DUPLA
       ======================================================================== */
    {
      id: "besta_dupla",
      flavor:
        "Dois arcos sobrepostos em uma única coronha — dispara um par de virotes em fração de segundo antes mesmo que o inimigo perceba o primeiro impacto.",
      evoAttrs: ["DES", "INT", "FOR"],
      dcAttrs: ["DES", "INT"],
      graus: {
        1: {
          title: "Grau I — Par de Virotes (Incomum)",
          features: [
            {
              name: "Disparo Simultâneo",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Ágil com a Besta Dupla mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8."
            },
            {
              name: "Duplo Trilho",
              action: "Passiva",
              desc:
                "Ao realizar o ataque extra da propriedade Duplo / Maestria Ágil com a Besta Dupla, soma metade do seu modificador de Destreza (arredondado para cima) ao dano."
            }
          ]
        },
        2: {
          title: "Grau II — Três Mecanismos da Besta Dupla (Rara)",
          features: [
            {
              name: "Dois Arcos em Sincronia",
              action: "Passiva",
              desc:
                "Cada puxada do gatilho libera um ritmo dobrado de perfuração. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "bdupla_rajada",
              name: "Besta Dupla do Caçador",
              subtitle: "Afligir, Crítico e dano completo no 2º virote",
              extraMasteries: ["Afligir", "Crítico"],
              chargeName: "Pares",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Salva Gêmea",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Afligir e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra."
                }
              ],
              grau3Features: [
                {
                  name: "Gatilho Completo",
                  action: "Passiva",
                  desc:
                    "Quando fizer o ataque extra da propriedade Duplo / Maestria Ágil, soma seu modificador de Destreza completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Dois em Um",
                  action: "Passiva",
                  desc:
                    "O dano da Salva Gêmea sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva Dupla",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara 4 virotes em até 2 alvos a até 36 metros com Vantagem (cada acerto causa +2d6 Perfurante extra)."
                }
              ]
            },
            {
              id: "bdupla_elemental",
              name: "Besta da Polaridade",
              subtitle: "Fogo, Frio ou Elétrico em cada disparo",
              elements: ["Fogo", "Frio", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Cargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virote Polar",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Frio ou Elétrico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Ressonância Dupla",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Se acertar dois virotes no mesmo alvo no mesmo turno, o segundo causa +1d6 extra do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Descarga Dupla",
                  action: "Passiva",
                  desc:
                    "O dano do Virote Polar sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Salva Elemental",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um par de virotes explosivos a até 36 metros (esfera de 4,5 m). Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "bdupla_controle",
              name: "Besta da Guarda",
              subtitle: "Estender (36 m), Lentidão e controle de aproximação",
              extraMasteries: ["Estender", "Lentidão"],
              chargeName: "Travas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virotes de Retenção",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 36 m!) e Lentidão. Ao acertar, gaste 1 carga para causar +1d8 Perfurante e reduzir a velocidade do alvo em 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Recarga Ágil",
                  action: "Passiva",
                  desc:
                    "Uma vez por turno, recarregar a Besta Dupla não consome sua Ação Bônus."
                }
              ],
              grau4Features: [
                {
                  name: "Fogo de Cobertura",
                  action: "Passiva",
                  desc:
                    "O dano de Virotes de Retenção sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Barragem de Contenção",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um leque de virotes em um cone de 12 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 8d8 Perfurante e ficando com velocidade reduzida a 0 até o fim do turno deles."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Besta Dupla (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Besta Dupla às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Dois Arcos Lendários",
              action: "Passiva",
              desc:
                "Seus disparos com a Besta Dupla ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Besta Dupla (Lendária)",
          features: [
            {
              name: "Ápice do Duplo Disparo (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar dois ataques com a Besta Dupla no mesmo alvo, soma seu modificador de Destreza completo mais uma vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. BESTA DE REPETIÇÃO
       ======================================================================== */
    {
      id: "besta_repeticao",
      flavor:
        "Maravilha da engenharia com carregador de 12 virotes e disparo em rajada — transforma o atirador em uma metralhadora medieval.",
      evoAttrs: ["DES", "INT", "FOR"],
      dcAttrs: ["DES", "INT"],
      graus: {
        1: {
          title: "Grau I — Engenharia Firme (Incomum)",
          features: [
            {
              name: "Fogo de Supressão",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com a Besta de Repetição mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d8."
            },
            {
              name: "Mecanismo Lubrificado",
              action: "Passiva",
              desc:
                "O valor mínimo da propriedade Emperrado na Besta de Repetição cai em −1 (passando para 9 ou menos na base) quando você não estiver usando Rajada."
            }
          ]
        },
        2: {
          title: "Grau II — Três Projetos da Besta de Repetição (Rara)",
          features: [
            {
              name: "Cadência de Guerra",
              action: "Passiva",
              desc:
                "Você calibra os engates, a câmara ou os virotes para dominar a batalha. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "brep_metralha",
              name: "Engrenagem Implacável",
              subtitle: "Reduz chance de emperrar, Ágil e rajadas mais seguras",
              extraMasteries: ["Ágil", "Afligir"],
              chargeName: "Calibrações",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Disparo Estável",
                  action: "1 Carga (ao atacar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Afligir. Ao usar Rajada, gaste 1 carga para impedir que o limiar de Emperrado suba durante este turno."
                }
              ],
              grau3Features: [
                {
                  name: "Destravar Relâmpago",
                  action: "Passiva",
                  desc:
                    "Quando você usar sua Ação Bônus para destravar a arma Emperrada, ela volta a funcionar no início do mesmo turno (em vez do fim)."
                }
              ],
              grau4Features: [
                {
                  name: "Virote de Pressão",
                  action: "Passiva",
                  desc:
                    "O primeiro tiro de cada Rajada causa +1d8 Perfurante extra."
                }
              ],
              grau5Features: [
                {
                  name: "Barragem Infinita",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma chuva de virotes em um cone de 12 metros sem risco de emperrar. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 Perfurante e ficando sob efeito de Drenar (metade em sucesso)."
                }
              ]
            },
            {
              id: "brep_elemental",
              name: "Repetidora Arcana",
              subtitle: "Fogo, Elétrico ou Frio infundidos em cada virote",
              elements: ["Fogo", "Elétrico", "Frio"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Bobinas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bobina Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Elétrico ou Frio (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Sobrecarga",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que disparar em Rajada, cada acerto causa +1d4 extra do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Torrente Arcana",
                  action: "Passiva",
                  desc:
                    "O dano da Bobina Elemental sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva Elemental",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você descarrega a bobina em uma esfera de 4,5 metros a até 24 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "brep_sangramento",
              name: "Repetidora Serrilhada",
              subtitle: "Sangramento, Lentidão e pressão contra hordas",
              extraMasteries: ["Sangramento", "Lentidão"],
              chargeName: "Farpas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virotes Farpados",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Lentidão. Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Tiro no Alvo Ferido",
                  action: "Passiva",
                  desc:
                    "Contra criaturas sob Hemorragia ou Drenar, soma +1d4 Perfurante (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Salva Sangrenta",
                  action: "Passiva",
                  desc:
                    "O dano de Virotes Farpados sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade de Farpas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara 4 virotes serrilhados contra até 3 alvos a até 24 metros com Vantagem. Cada acerto causa +2d6 Perfurante e aplica Hemorragia se o alvo falhar no TR."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Besta de Repetição (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Besta de Repetição às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Mecanismo Eterno",
              action: "Passiva",
              desc:
                "Seus disparos ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Besta de Repetição (Lendária)",
          features: [
            {
              name: "Ápice da Rajada (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com a Besta de Repetição, você aplica Drenar automaticamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. BESTA AUTOMÁTICA
       ======================================================================== */
    {
      id: "besta_automatica",
      flavor:
        "O auge da artilharia portátil de corda — carregador de 30 virotes capaz de varrer uma sala inteira em poucos segundos.",
      evoAttrs: ["DES", "INT", "FOR"],
      dcAttrs: ["DES", "INT"],
      graus: {
        1: {
          title: "Grau I — Engenharia Suprema (Incomum)",
          features: [
            {
              name: "Gatilho de Pressão",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Afligir com a Besta Automática mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d10 no primeiro disparo de cada turno."
            },
            {
              name: "Mecanismo Preciso",
              action: "Passiva",
              desc:
                "O limiar de Emperrado cai em −1 (para 9 ou menos na base) quando você não estiver em Rajada."
            }
          ]
        },
        2: {
          title: "Grau II — Três Módulos da Besta Automática (Rara)",
          features: [
            {
              name: "Supressão Total",
              action: "Passiva",
              desc:
                "A quantidade de virotes no ar transforma qualquer cobertura em ilusão. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "bauto_rajada",
              name: "Núcleo Anti-Emperramento",
              subtitle: "Rajadas seguras, Drenar e destravar imediato",
              extraMasteries: ["Drenar", "Estender"],
              chargeName: "Travas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Fogo Automático",
                  action: "1 Carga (ao atacar)",
                  desc:
                    "Você desbloqueia as Maestrias Drenar e Estender (alcance normal 36 m!). Ao usar Rajada, gaste 1 carga para impedir o aumento do limiar de Emperrado neste turno."
                }
              ],
              grau3Features: [
                {
                  name: "Engrenagem Rápida",
                  action: "Passiva",
                  desc:
                    "Destravar a arma com Ação Bônus libera ela imediatamente no mesmo turno."
                }
              ],
              grau4Features: [
                {
                  name: "Cadência Letal",
                  action: "Passiva",
                  desc:
                    "O primeiro acerto de cada Rajada causa +1d10 Perfurante extra."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva de 30 Virotes",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você descarrega uma onda de virotes em um cone de 15 metros sem risco de emperrar. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 Perfurante (metade em sucesso)."
                }
              ]
            },
            {
              id: "bauto_elemental",
              name: "Automática Arcana",
              subtitle: "Fogo, Elétrico ou Trovejante em tiros em sequência",
              elements: ["Fogo", "Elétrico", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Núcleos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rajada Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Elétrico ou Trovejante (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 1,5 m ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Aquecimento Arcano",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6."
                }
              ],
              grau4Features: [
                {
                  name: "Sobrecarga",
                  action: "Passiva",
                  desc:
                    "O dano da Rajada Elemental sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade Automática",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara virotes energizados em uma esfera de 4,5 metros a até 36 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "bauto_crítico",
              name: "Automática de Precisão",
              subtitle: "Crítico, Lentidão e tiros no ponto fraco",
              extraMasteries: ["Crítico", "Lentidão"],
              chargeName: "Miras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Fogo Focado",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Lentidão. Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra."
                }
              ],
              grau3Features: [
                {
                  name: "Alvo Marcado",
                  action: "Passiva",
                  desc:
                    "Ao acertar dois tiros no mesmo alvo no mesmo turno, o segundo causa +1d6 extra."
                }
              ],
              grau4Features: [
                {
                  name: "Mira Automática",
                  action: "Passiva",
                  desc:
                    "O dano do Fogo Focado sobe para +2d10 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Rajada Letal",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara 4 tiros precisos contra até 2 alvos a até 36 metros com Vantagem e margem de crítico expandida em +2. Cada acerto causa +2d6 Perfurante."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Besta Automática (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Besta Automática às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Engenharia Lendária",
              action: "Passiva",
              desc:
                "Seus disparos ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Besta Automática (Lendária)",
          features: [
            {
              name: "Ápice da Supressão (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com a Besta Automática com Vantagem, você soma seu modificador de Destreza completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. ARCO LONGO
       ======================================================================== */
    {
      id: "arco_longo",
      flavor:
        "Clássico arco de guerra alto como seu portador — alcança centenas de metros e crava flechas profundas para parar qualquer avanço inimigo.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Puxada Firme (Incomum)",
          features: [
            {
              name: "Flecha Pesada",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Lentidão com o Arco Longo mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d10 contra alvos a mais de 18 metros."
            },
            {
              name: "Tensão Marcial",
              action: "Passiva",
              desc:
                "Você pode usar Força ou Destreza no ataque e dano (propriedade Tensão), e ignora Meia Cobertura em alvos dentro do alcance normal."
            }
          ]
        },
        2: {
          title: "Grau II — Três Escolas do Arco Longo (Rara)",
          features: [
            {
              name: "Voo do Horizonte",
              action: "Passiva",
              desc:
                "Uma única flecha vinda do horizonte muda o destino de uma batalha inteira. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "alongo_sniper",
              name: "Arco do Franco-Atirador",
              subtitle: "Estender (180 m), Crítico e dano massivo à distância",
              extraMasteries: ["Estender", "Crítico"],
              chargeName: "Miras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro de Horizonte",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 180 m!) e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra e ignorar Três-Quartos de Cobertura."
                }
              ],
              grau3Features: [
                {
                  name: "Vento Favorável",
                  action: "Passiva",
                  desc:
                    "Ao atacar um inimigo a mais de 30 metros, soma +1d4 de dano Perfurante (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Flecha Perfuradora",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro de Horizonte sobe para +2d10 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "A Flecha do Rei",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma flecha legendária a até 180 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 9d10 Perfurante e reduz o deslocamento do alvo a 0."
                }
              ]
            },
            {
              id: "alongo_elemental",
              name: "Arco das Quatro Estações",
              subtitle: "Fogo, Frio ou Elétrico em flechas encantadas",
              elements: ["Fogo", "Frio", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Flechas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Flecha Elemental",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Frio ou Elétrico (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em 3 metros ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Corda Encantada",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6."
                }
              ],
              grau4Features: [
                {
                  name: "Tempestade de Flechas",
                  action: "Passiva",
                  desc:
                    "O dano da Flecha Elemental sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva das Estações",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara para os céus cobrindo uma esfera de 6 metros de raio a até 90 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "alongo_patrulheiro",
              name: "Arco do Patrulheiro",
              subtitle: "Afligir, Trespassar e domínio de campo aberto",
              extraMasteries: ["Afligir", "Trespassar"],
              chargeName: "Instintos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Flecha de Caça",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Afligir e Trespassar. Ao acertar, gaste 1 carga para causar +1d8 Perfurante extra e reduzir o deslocamento do alvo em 4,5 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Passo de Patrulha",
                  action: "Passiva",
                  desc:
                    "Você ignora terreno difícil natural e soma +1 na Iniciativa."
                }
              ],
              grau4Features: [
                {
                  name: "Flecha Perfurante",
                  action: "Passiva",
                  desc:
                    "O dano da Flecha de Caça sobe para +2d8 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Saraivada do Guardião",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara 3 flechas com Vantagem contra até 3 inimigos a até 45 metros. Cada acerto causa +2d8 Perfurante extra e aplica Lentidão."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Arco Longo (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Arco Longo às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Madeira Imparável",
              action: "Passiva",
              desc:
                "Seus disparos ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Arco Longo (Lendária)",
          features: [
            {
              name: "Ápice do Mestre Arqueiro (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com o Arco Longo, você soma seu modificador de ataque completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       6. ARCO COMPOSTO
       ======================================================================== */
    {
      id: "arco_composto",
      flavor:
        "Obra-prima de roldanas, cabos e madeira laminada — multiplica a força da puxada para disparar com precisão absoluta até os limites do horizonte.",
      evoAttrs: ["DES", "FOR", "INT"],
      dcAttrs: ["DES", "FOR", "INT"],
      graus: {
        1: {
          title: "Grau I — Roldanas de Precisão (Incomum)",
          features: [
            {
              name: "Alcance Absoluto",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Estender (alcance normal 180 m sem desvantagem!) com o Arco Composto mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d10 em alvos a mais de 18 metros."
            },
            {
              name: "Tensão Mecânica",
              action: "Passiva",
              desc:
                "Você pode usar Força ou Destreza no ataque e dano (propriedade Tensão)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Projetos do Arco Composto (Rara)",
          features: [
            {
              name: "Precisão de Engenheiro",
              action: "Passiva",
              desc:
                "As roldanas estabilizam sua respiração e transformam cada flecha em um projétil implacável. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "acomposto_sniper",
              name: "Olho do Horizonte",
              subtitle: "Crítico expandido, Afligir e tiros cirúrgicos",
              extraMasteries: ["Crítico", "Afligir"],
              chargeName: "Miras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro Calculado",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Afligir. Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra e ignorar Meia e Três-Quartos de Cobertura."
                }
              ],
              grau3Features: [
                {
                  name: "Cálculo de Vento",
                  action: "Passiva",
                  desc:
                    "Se você não se mover no turno antes de disparar, recebe +1 na jogada de ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Perfurar Blindagem",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro Calculado sobe para +2d10 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "O Tiro Impossível",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma única flecha cirúrgica a até 180 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 9d10 Perfurante."
                }
              ]
            },
            {
              id: "acomposto_elemental",
              name: "Arco Voltaico / Ígneo",
              subtitle: "Elétrico, Fogo ou Energia acelerados pelas roldanas",
              elements: ["Elétrico", "Fogo", "Energia"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Descargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Flecha Acelerada",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico, Fogo ou Energia (+1d4 desse dano). Ao acertar, gaste 1 carga para causar +2d6 desse elemento."
                }
              ],
              grau3Features: [
                {
                  name: "Fio Energizado",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6."
                }
              ],
              grau4Features: [
                {
                  name: "Flecha de Plasma",
                  action: "Passiva",
                  desc:
                    "O dano da Flecha Acelerada sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Raio do Horizonte",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara uma flecha de energia em linha de 36 metros. Todos os inimigos na linha fazem TR de Destreza (CD da Relíquia), sofrendo 9d10 do seu elemento (metade em sucesso)."
                }
              ]
            },
            {
              id: "acomposto_forca",
              name: "Arco de Tensão Pesada",
              subtitle: "Empurrar, Derrubar e impacto devastador",
              extraMasteries: ["Empurrar", "Derrubar"],
              chargeName: "Impactos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Flecha de Aríete",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Empurrar e Derrubar. Ao acertar, gaste 1 carga para causar +1d10 Perfurante extra e empurrar o alvo 3 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Puxada Dupla",
                  action: "Passiva",
                  desc:
                    "Quando usar Força com a propriedade Tensão, soma +1 no dano de todos os disparos."
                }
              ],
              grau4Features: [
                {
                  name: "Impacto Esmagador",
                  action: "Passiva",
                  desc:
                    "O dano da Flecha de Aríete sobe para +2d10 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Saraivada de Força",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara 3 flechas pesadas com Vantagem em até 2 alvos a até 60 metros. Cada acerto causa +2d8 Perfurante e força TR de Força ou o alvo cai Caído."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Arco Composto (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Arco Composto às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Roldanas Perfeitas",
              action: "Passiva",
              desc:
                "Seus disparos ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Arco Composto (Lendária)",
          features: [
            {
              name: "Ápice do Atirador (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com o Arco Composto, você soma seu modificador de ataque completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       7. BESTA PESADA
       ======================================================================== */
    {
      id: "besta_pesada",
      flavor:
        "Besta robusta com arco de aço temperado — cada disparo tem força suficiente para atravessar escudos e arremessar guerreiros para trás.",
      evoAttrs: ["DES", "FOR", "INT"],
      dcAttrs: ["DES", "FOR", "INT"],
      graus: {
        1: {
          title: "Grau I — Arco de Aço (Incomum)",
          features: [
            {
              name: "Impacto de Virote",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Empurrar com a Besta Pesada mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d12 em alvos dentro de 18 metros."
            },
            {
              name: "Fura-Escudos",
              action: "Passiva",
              desc:
                "Seus disparos com a Besta Pesada causam o dobro do dano contra portas e escudos mundanos."
            }
          ]
        },
        2: {
          title: "Grau II — Três Mecanismos da Besta Pesada (Rara)",
          features: [
            {
              name: "Potência de Cerco",
              action: "Passiva",
              desc:
                "A Besta Pesada sacrifica velocidade por poder de parada absoluto. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "bpesada_cerco",
              name: "Besta Quebra-Escudos",
              subtitle: "Derrubar, redução de CA e impacto devastador",
              extraMasteries: ["Derrubar", "Drenar"],
              chargeName: "Virotes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virote de Aríete",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Drenar. Ao acertar, gaste 1 carga para causar +1d12 Perfurante extra e empurrar o alvo 4,5 metros."
                }
              ],
              grau3Features: [
                {
                  name: "Estabilidade",
                  action: "Passiva",
                  desc:
                    "Se você não se mover antes de atirar no turno, soma +2 no dano."
                }
              ],
              grau4Features: [
                {
                  name: "Rompe-Placas",
                  action: "Passiva",
                  desc:
                    "O dano do Virote de Aríete sobe para +2d12 Perfurante."
                }
              ],
              grau5Features: [
                {
                  name: "Disparo de Cerco",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um virote massivo em uma linha de 24 metros. Todos os inimigos na linha fazem TR de Força (CD da Relíquia), sofrendo 9d10 Perfurante e caindo Caídos (metade em sucesso)."
                }
              ]
            },
            {
              id: "bpesada_sniper",
              name: "Besta do Atirador de Elite",
              subtitle: "Estender (120 m), Crítico e precisão cirúrgica",
              extraMasteries: ["Estender", "Crítico"],
              chargeName: "Miras",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Tiro de Elite",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal 120 m!) e Crítico (19–20, cumulativa). Ao acertar, gaste 1 carga para causar +1d12 Perfurante extra."
                }
              ],
              grau3Features: [
                {
                  name: "Corta-Cobertura",
                  action: "Passiva",
                  desc:
                    "Seus disparos ignoram Meia Cobertura."
                }
              ],
              grau4Features: [
                {
                  name: "Virote Mortal",
                  action: "Passiva",
                  desc:
                    "O dano do Tiro de Elite sobe para +2d12 Perfurante. Ao confirmar um crítico, recupera 1 carga."
                }
              ],
              grau5Features: [
                {
                  name: "O Disparo Final",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você mira com perfeição absoluta um alvo a até 120 metros com Vantagem e margem de crítico expandida em +2. Em acerto, causa o dano da arma + 9d10 Perfurante."
                }
              ]
            },
            {
              id: "bpesada_elemental",
              name: "Besta de Artilharia Arcana",
              subtitle: "Fogo, Trovejante ou Elétrico em virotes explosivos",
              elements: ["Fogo", "Trovejante", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Cargas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Virote Detonador",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Elétrico (+1d4 desse dano). Ao acertar, gaste 1 carga para detonar +2d6 desse elemento em 3 metros ao redor do alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Câmara Elemental",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6."
                }
              ],
              grau4Features: [
                {
                  name: "Artilharia Viva",
                  action: "Passiva",
                  desc:
                    "O dano do Virote Detonador sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Explosão de Cerco",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara um virote sobrecarregado em um ponto a até 120 metros (esfera de 4,5 m). Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 do seu elemento (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Besta Pesada (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Besta Pesada às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Arco Indestrutível",
              action: "Passiva",
              desc:
                "Seus disparos ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado base da arma sobe para 1d12."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Besta Pesada (Lendária)",
          features: [
            {
              name: "Ápice do Atirador Pesado (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um disparo com a Besta Pesada, você empurra o alvo 3 metros gratuitamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);