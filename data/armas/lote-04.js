/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 04: SUTIS II (EXÓTICAS & QUEBRA-GUARDA)
   Arquivo: data/armas/lote-04.js
   Armas incluídas (4 — fecha 100% das 9 Armas Sutis do Guia):
     1. Adaga Kris  (Simples • Perfurante • Leve, Acuidade • Maestria: Sangramento)
     2. Sai         (Marcial • Perfurante • Leve, Acuidade • Maestria: Aparar)
     3. Hunga-munga (Marcial • Perfurante/Cortante • Leve, Acuidade, Quebra-Guarda, Arremesso 6/18 • Maestria: Aparar)
     4. Kpinga      (Marcial • Perfurante • Leve, Acuidade, Quebra-Guarda, Arremesso 6/18 • Maestria: Desarmar)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-04.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 04 — Sutis II", [
    /* ========================================================================
       1. ADAGA KRIS
       ======================================================================== */
    {
      id: "adaga_kris",
      flavor:
        "Lâmina ondulada e ritualística forjada em camadas — cada curva abre feridas serrilhadas que não param de sangrar e carrega uma aura ancestral temida por espíritos.",
      evoAttrs: ["DES", "CAR", "SAB"],
      dcAttrs: ["DES", "CAR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Fio Ondulado (Incomum)",
          features: [
            {
              name: "Lâmina em Serpente",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Sangramento com a Adaga Kris mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano com a Kris sobe para 1d6, e o alvo tem −1 no TR de Constituição feito contra a sua Maestria Sangramento."
            },
            {
              name: "Canal Ritualístico",
              action: "Passiva",
              desc:
                "A Adaga Kris pode ser usada como foco arcano ou símbolo sagrado por seu portador. Além disso, contra criaturas que estejam sob efeito de Hemorragia, seu primeiro golpe por turno recebe +2 de dano."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ritos da Kris (Rara)",
          features: [
            {
              name: "Ondas de Sangue e Espírito",
              action: "Passiva",
              desc:
                "As curvas assimétricas da lâmina ressoam tanto na carne quanto no mundo espiritual. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "kris_serpente_rubra",
              name: "Serpente de Sangue",
              subtitle: "Hemorragia agravada, críticos sangrentos e dano em Ensanguentados",
              extraMasteries: ["Crítico"],
              chargeName: "Ondas de Sangue",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Rasgo Serrilhado",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Crítico (19–20, cumulativa) com a Adaga Kris. Ao acertar uma criatura, pode gastar 1 carga para torcer a lâmina ondulada: causa +1d8 de dano Perfurante extra e aplica Hemorragia automaticamente se o alvo já estiver Ensanguentado (ou força TR de Constituição com Desvantagem)."
                }
              ],
              grau3Features: [
                {
                  name: "Ferida Serpenteada",
                  action: "Passiva",
                  desc:
                    "O dano da condição Hemorragia aplicada pela sua Adaga Kris aumenta em +1d4 e, sempre que o alvo sofrer esse dano no início do turno dele, você ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Sede da Lâmina Ondulada",
                  action: "Passiva",
                  desc:
                    "O dano extra do Rasgo Serrilhado sobe para +2d8 Perfurante. Criaturas sob Hemorragia causada pela Kris não podem recuperar Pontos de Vida até estancarem o sangramento."
                }
              ],
              grau5Features: [
                {
                  name: "Rito da Víbora Carmesim",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você crava a Kris e libera uma ondulação vital letal em uma criatura a 1,5 m. Faça um ataque com Vantagem e margem de crítico expandida em +2 neste golpe: em acerto, causa o dano da arma + 8d10 de dano Perfurante e aplica Hemorragia severa (3d6 de dano no início de cada turno do alvo; TR de Constituição CD da Relíquia no fim do turno encerra)."
                }
              ]
            },
            {
              id: "kris_espirito",
              name: "Kris do Guardião Ancestral",
              subtitle: "Lâmina espiritual contra mortos-vivos, corruptores e dano Radiante/Necrótico",
              elements: ["Radiante", "Necrótico", "Psíquico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["SAB", "CAR", "DES"],
              chargeName: "Ecos Ancestrais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Corte no Espírito",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Radiante, Necrótico ou Psíquico (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para causar +2d6 desse elemento e forçar TR de Sabedoria (CD da Relíquia) ou o alvo fica impedido de usar Reações e sofre Desvantagem no próximo TR contra efeitos mágicos até o fim do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Flagelo de Sombras",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Contra Mortos-Vivos, Corruptores ou Aberrações, você causa +1d6 de dano extra do seu elemento uma vez por turno."
                }
              ],
              grau4Features: [
                {
                  name: "Aço Ritualístico Supremo",
                  action: "Passiva",
                  desc:
                    "O dano do Corte no Espírito sobe para +3d6 e ignora resistências ao elemento escolhido. Enquanto empunhar a Kris, você tem Vantagem em TR contra ser Possuído ou Amedrontado."
                }
              ],
              grau5Features: [
                {
                  name: "Invocação do Espírito da Lâmina",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desperta a alma ancestral forjada na Adaga Kris em uma Emanação de 6 metros. Todos os inimigos na área fazem TR de Sabedoria (CD da Relíquia), sofrendo 8d10 de dano do seu elemento (Radiante, Necrótico ou Psíquico) e ficando Amedrontados até o final do próximo turno deles em falha (metade do dano e sem medo em sucesso)."
                }
              ]
            },
            {
              id: "kris_veneno",
              name: "Kris da Alquimia Sombria",
              subtitle: "Sulcos ondulados que retêm veneno e ácido por mais tempo",
              extraMasteries: ["Afligir"],
              elements: ["Veneno", "Ácido"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Doses Onduladas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Peçonha Persistente",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Afligir e escolhe Veneno ou Ácido (+1d4 desse dano nos ataques). Óleos e venenos aplicados na Kris duram o dobro do tempo. Ao acertar, gaste 1 carga para causar +2d6 desse elemento e forçar TR de Constituição (CD da Relíquia) ou o alvo fica Envenenado até o fim do próximo turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Reação Alquímica",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você acertar uma criatura que já esteja Envenenada ou sob Hemorragia, a mistura reage causando +1d6 de dano do seu elemento (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Ácido Ritual",
                  action: "Passiva",
                  desc:
                    "O dano da Peçonha Persistente sobe para +3d6 e ignora resistências a Veneno e Ácido (tratando imunidade a Veneno de criaturas vivas não-Constructos/não-Mortos-Vivos como resistência)."
                }
              ],
              grau5Features: [
                {
                  name: "Praga da Lâmina Serpentina",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa uma névoa venenosa em cone de 6 metros a partir da Kris. Todos os inimigos no cone fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Veneno ou Ácido) e ficando Envenenados por 1 minuto em falha (metade do dano em sucesso; TR no fim de cada turno encerra a condição)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Kris (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Adaga Kris à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Fio Ritual Sem Barreiras",
              action: "Passiva",
              desc:
                "Seus golpes com a Adaga Kris ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado mínimo da Kris sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Kris Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Lâmina Ancestral (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, quando você acertar um ataque com a Kris contra uma criatura sob Hemorragia, você soma seu modificador de atributo completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. SAI
       ======================================================================== */
    {
      id: "sai",
      flavor:
        "Tridente curto de aço maciço com duas hastes laterais curvas — forjado para aparar espadas, travar lanças, desarmar oponentes e responder com estocadas fulminantes.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Guarda de Três Pontas (Incomum)",
          features: [
            {
              name: "Forquilha Defensiva",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Aparar com o Sai mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano com o Sai sobe para 1d6, e enquanto você não estiver empunhando um escudo, o Sai concede +1 na CA contra ataques corpo a corpo."
            },
            {
              name: "Troca de Empunhadura",
              action: "Passiva",
              desc:
                "Você pode alternar o Sai livremente entre ponta (dano Perfurante) e pomo pesado (dano de Concussão) em cada ataque, permitindo aplicar golpes não-letais sem penalidade."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes do Sai (Rara)",
          features: [
            {
              name: "Equilíbrio entre Aparar e Perfurar",
              action: "Passiva",
              desc:
                "As duas hastes laterais (yoku) transformam cada defesa em uma armadilha para a lâmina inimiga. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "sai_trava_espadas",
              name: "Mestre Trava-Espadas",
              subtitle: "Desarme superior, Aparar ampliado e contra-estocada imediata",
              extraMasteries: ["Desarmar"],
              chargeName: "Travas de Yoku",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pinça de Aço",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Desarmar com o Sai. Quando usar Aparar para reduzir o dano de um ataque corpo a corpo (ou quando um inimigo a 1,5 m errar um ataque em você), gaste 1 carga para travar a arma dele: causa 1d8 + seu modificador Perfurante e o alvo faz TR de Força ou Destreza (CD da Relíquia + 3) ou é desarmado."
                }
              ],
              grau3Features: [
                {
                  name: "Contra-Ritmo Perfeito",
                  action: "Passiva",
                  desc:
                    "Sempre que você usar Aparar com sucesso contra uma criatura, seu próximo ataque com o Sai contra ela antes do final do seu próximo turno tem Vantagem e causa +1d4 Perfurante."
                }
              ],
              grau4Features: [
                {
                  name: "Quebra-Lâmina",
                  action: "Passiva",
                  desc:
                    "O dano da Pinça de Aço sobe para 2d8 + modificador Perfurante. Se você reduzir o dano de um ataque a 0 com Aparar, não gasta carga para usar Pinça de Aço nesse golpe."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença das Três Pontas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma sequência de aparada e estocada letal contra uma criatura a 1,5 m. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d8 de dano Perfurante e força TR de Força (CD da Relíquia + 3). Em falha, qualquer arma empunhada pelo alvo é lançada 6 metros longe e ele fica Atordoado até o início do seu próximo turno (metade do dano extra em sucesso)."
                }
              ]
            },
            {
              id: "sai_agil",
              name: "Sai das Estocadas Gêmeas",
              subtitle: "Velocidade implacável, Ágil, Afligir e combos em duelo",
              extraMasteries: ["Ágil", "Afligir"],
              chargeName: "Passos de Duelo",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Flanco Relâmpago",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Afligir com o Sai. Ao acertar um ataque com o Sai, pode gastar 1 carga para desferir uma estocada adicional com o pomo ou lâmina (+1d8 de dano) e dar um passo de até 3 metros sem provocar Ataques de Oportunidade."
                }
              ],
              grau3Features: [
                {
                  name: "Ritmo Duplo",
                  action: "Passiva",
                  desc:
                    "Quando você realizar o ataque extra da propriedade Leve / Maestria Ágil com o Sai, pode somar seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Perfuração em Cadeia",
                  action: "Passiva",
                  desc:
                    "O dano do Flanco Relâmpago sobe para +2d8. Sempre que você acertar dois ataques no mesmo turno contra a mesma criatura, sua CA aumenta em +2 contra ataques dela até o início do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Turbilhão dos Dois Sais",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você explode em velocidade quase invisível contra até 2 inimigos a 1,5 m. Realize 4 ataques com Vantagem usando o Sai (cada acerto causa +2d6 de dano Perfurante adicional). Até o início do seu próximo turno, você ganha +3 na CA contra ataques corpo a corpo e à distância."
                }
              ]
            },
            {
              id: "sai_elemental",
              name: "Sai do Guardião Elemental",
              subtitle: "Defletir projéteis, ondas de Fogo, Frio ou Elétrico",
              extraMasteries: ["Defletir"],
              elements: ["Fogo", "Frio", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Selos Elementais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Haste Condutora",
                  action: "1 Carga (ao acertar ou usar Defletir)",
                  desc:
                    "Você desbloqueia a Maestria Defletir e escolhe Fogo, Frio ou Elétrico (+1d4 desse dano nos ataques). Ao acertar, gaste 1 carga para causar +2d6 desse elemento em um pulso curto (1,5 m) ao redor do alvo. Ao usar Defletir para fazer um projétil errar, pode gastar 1 carga para disparar um raio de retorno (alcance 18 m, 2d6 do elemento)."
                }
              ],
              grau3Features: [
                {
                  name: "Escudo de Energia",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6, e você ganha resistência ao elemento escolhido enquanto estiver empunhando o Sai (apenas contra ataques à distância ou em área)."
                }
              ],
              grau4Features: [
                {
                  name: "Retorno Elemental",
                  action: "Passiva",
                  desc:
                    "O dano da Haste Condutora sobe para +3d6 e ignora resistências ao elemento escolhido. O disparo de retorno ao usar Defletir sobe para 3d6."
                }
              ],
              grau5Features: [
                {
                  name: "Barreira do Tridente Celestial",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, as hastes do Sai irradiam energia pura: você ganha resistência completa ao seu elemento, +2 na CA, uma Reação extra por rodada exclusiva para Aparar ou Defletir, e todo inimigo que errar um ataque corpo a corpo em você sofre 2d8 de dano do seu elemento automaticamente."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Sai (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Sai à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Aço Indestrutível",
              action: "Passiva",
              desc:
                "Seus golpes com o Sai ignoram resistência a dano Perfurante/Concussão e ao elemento da sua Trilha. Além disso, o dado mínimo do Sai sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Mestre do Sai (Lendária)",
          features: [
            {
              name: "Ápice da Guarda Perfeita (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Você ganha uma Reação adicional por rodada exclusiva para usar a Maestria Aparar ou Defletir com o Sai, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. HUNGA-MUNGA
       ======================================================================== */
    {
      id: "hunga_munga",
      flavor:
        "Lâmina exótica de múltiplas pontas afiadas e perfil aerodinâmico — desenhada tanto para fisgar escudos e desarmar de perto quanto para girar como um projétil implacável.",
      evoAttrs: ["DES", "FOR", "CAR"],
      dcAttrs: ["DES", "FOR", "CAR"],
      graus: {
        1: {
          title: "Grau I — Lâmina Multigume (Incomum)",
          features: [
            {
              name: "Quatro Ângulos de Corte",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Aparar com a Hunga-munga mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano sobe para 1d6, e você pode alternar livremente entre dano Cortante e Perfurante em cada ataque."
            },
            {
              name: "Fisgada de Guarda",
              action: "Passiva",
              desc:
                "Quando você usar a propriedade Quebra-Guarda para realizar a Ação de Atrapalhar ou Ajudar sem causar dano, o alcance dessa manobra também vale em arremessos até 6 metros e você pode causar dano igual ao seu modificador de atributo no impacto."
            }
          ]
        },
        2: {
          title: "Grau II — Três Formas da Hunga-munga (Rara)",
          features: [
            {
              name: "Geometria Imprevisível",
              action: "Passiva",
              desc:
                "Cada uma das pontas curvas da arma tem um propósito: quebrar escudos, girar pelos ares ou rasgar em ângulo fechado. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "hunga_retorno",
              name: "Asa de Retorno",
              subtitle: "Arremesso de longo alcance, Retorno automático e ignorar cobertura",
              extraMasteries: ["Estender", "Afligir"],
              chargeName: "Giros Aéreos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Trajetória Curva",
                  action: "1 Carga (ao arremessar)",
                  desc:
                    "Você desbloqueia as Maestrias Estender (alcance normal de arremesso vira 18 m sem desvantagem!) e Afligir. Sempre que arremessar a Hunga-munga, ela retorna automaticamente à sua mão no fim do ataque (acertando ou errando). Ao acertar um arremesso, gaste 1 carga para fazê-la ricochetear em um 2º inimigo a até 4,5 m (nova rolagem de ataque, +1d6 de dano extra)."
                }
              ],
              grau3Features: [
                {
                  name: "Voo Corta-Cobertura",
                  action: "Passiva",
                  desc:
                    "Seus arremessos com a Hunga-munga ignoram Meia Cobertura e Três-Quartos de Cobertura, e o dano do ricochete sobe para +1d8."
                }
              ],
              grau4Features: [
                {
                  name: "Bumerangue de Guerra",
                  action: "Passiva",
                  desc:
                    "O ricochete da Trajetória Curva pode atingir até 2 inimigos adicionais em cadeia (até 4,5 m entre eles), causando +2d6 de dano extra no alvo principal."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade de Lâminas Giratórias",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança a Hunga-munga em um grande arco circular que atravessa uma linha de 18 metros e volta por outra linha adjacente de retorno. Todas as criaturas à sua escolha na área fazem TR de Destreza (CD da Relíquia), sofrendo 8d10 de dano Cortante ou Perfurante (metade em sucesso) e perdendo a Reação em falha."
                }
              ]
            },
            {
              id: "hunga_quebra_escudo",
              name: "Mestre Quebra-Escudos",
              subtitle: "Anular escudos, abrir brechas de CA e punir com Atrapalhar/Ajudar",
              extraMasteries: ["Drenar"],
              chargeName: "Fisgadas Táticas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arrancar a Guarda",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Drenar com a Hunga-munga. Ao acertar uma criatura usando escudo ou cobertura, pode gastar 1 carga para enganchar a guarda dela: causa +1d8 de dano extra e reduz a CA do alvo em −2 até o início do seu próximo turno, além de aplicar o efeito de Quebra-Guarda (Atrapalhar ou Ajudar) sem abrir mão do dano!"
                }
              ],
              grau3Features: [
                {
                  name: "Brecha Aberta",
                  action: "Passiva",
                  desc:
                    "Sempre que você aplicar a Ação de Atrapalhar ou Ajudar com a Hunga-munga, o primeiro aliado que acertar o alvo até o final da rodada causa +1d6 de dano extra."
                }
              ],
              grau4Features: [
                {
                  name: "Desmantelar Defesa",
                  action: "Passiva",
                  desc:
                    "O dano extra de Arrancar a Guarda sobe para +2d8 e o efeito dura até o final do seu próximo turno. Contra inimigos que estejam sob efeito de Drenar, você tem +2 nas jogadas de dano."
                }
              ],
              grau5Features: [
                {
                  name: "Ruptura Absoluta da Guarda",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você fisga e arranca brutalmente a defesa de uma criatura a até 9 metros. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 7d10 de dano Cortante/Perfurante, reduz a CA do alvo em −3 até o fim do seu próximo turno e concede Vantagem a todos os ataques feitos por você e seus aliados contra esse alvo até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "hunga_sol",
              name: "Lâmina do Vento Solar",
              subtitle: "Arremessos flamejantes, radiantes ou elétricos com explosão curta",
              elements: ["Fogo", "Radiante", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Faiscas Solares",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Espiral Ardente",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Radiante ou Elétrico (+1d4 desse dano nos ataques). Ao acertar um ataque (corpo a corpo ou arremesso), pode gastar 1 carga para liberar uma onda de calor/energia em 3 metros ao redor do alvo: o alvo sofre +2d6 do elemento escolhido e inimigos adjacentes a ele sofrem dano igual ao seu Bônus de Proficiência."
                }
              ],
              grau3Features: [
                {
                  name: "Rastro de Chama",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você arremessar a Hunga-munga, ela deixa um rastro luminoso que dissipa penumbra/escuridão não mágica ao longo do trajeto."
                }
              ],
              grau4Features: [
                {
                  name: "Giro Solar",
                  action: "Passiva",
                  desc:
                    "O dano da Espiral Ardente sobe para +3d6 e ignora resistências ao elemento escolhido. Inimigos adjacentes ao alvo atingido passam a sofrer 2d6 de dano do elemento (TR de Destreza CD da Relíquia para metade)."
                }
              ],
              grau5Features: [
                {
                  name: "Disco Solar da Ruína",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa a Hunga-munga em chamas até um ponto a até 18 metros onde ela explode em uma esfera de 4,5 metros de raio. Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Fogo, Radiante ou Elétrico) e ficando Cegos até o início do seu próximo turno em falha (metade do dano e sem cegueira em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Hunga-munga (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Hunga-munga à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Gume Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com a Hunga-munga ignoram resistência a dano Cortante, Perfurante e ao elemento da sua Trilha. Além disso, o dado mínimo da arma sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Lâmina Multigume (Lendária)",
          features: [
            {
              name: "Ápice dos Quatro Gumes (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Sempre que você acertar um ataque com a Hunga-munga, pode aplicar o efeito de Quebra-Guarda (Atrapalhar ou Ajudar) gratuitamente uma vez por turno sem abdicar do dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. KPINGA
       ======================================================================== */
    {
      id: "kpinga",
      flavor:
        "Faca de arremesso triangular com três lâminas pontiagudas — projetada para ferir de qualquer ângulo, enganchar a arma inimiga e derrubar presas em fuga.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Três Pontas Predatórias (Incomum)",
          features: [
            {
              name: "Garra de Desarme",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Desarmar com a Kpinga mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano com a Kpinga sobe para 1d6, e você pode aplicar a Maestria Desarmar mesmo em arremessos a até 6 metros."
            },
            {
              name: "Arremesso em Ângulo",
              action: "Passiva",
              desc:
                "Ao acertar um ataque com a Kpinga usando a propriedade Quebra-Guarda, você pode realizar a Ação de Atrapalhar ou Ajudar sem perder todo o dano (ainda causa dano igual ao seu modificador de atributo)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Trilhas da Kpinga (Rara)",
          features: [
            {
              name: "Voo das Três Lâminas",
              action: "Passiva",
              desc:
                "A Kpinga se transforma em um instrumento cirúrgico de desarme, caçada e sangramento. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "kpinga_cacador",
              name: "Kpinga do Caçador de Presas",
              subtitle: "Retorno veloz, Sangramento e dano extra contra alvos em fuga",
              extraMasteries: ["Sangramento", "Lentidão"],
              chargeName: "Instintos de Caça",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Lâmina de Retenção",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Lentidão com a Kpinga. Sempre que arremessar a Kpinga, ela retorna à sua mão no fim do ataque. Ao acertar, pode gastar 1 carga para causar +1d8 Perfurante extra e reduzir o deslocamento do alvo em 4,5 m até o início do seu próximo turno (impedindo a ação Disparada se falhar no TR de Constituição CD da Relíquia)."
                }
              ],
              grau3Features: [
                {
                  name: "Alvo Ferido",
                  action: "Passiva",
                  desc:
                    "O alcance normal de arremesso da Kpinga sobe para 9 metros (longo 24 metros). Contra criaturas que estejam sob efeito de Lentidão ou Hemorragia, você causa +1d6 de dano Perfurante extra (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Três Pontas no Coração",
                  action: "Passiva",
                  desc:
                    "O dano da Lâmina de Retenção sobe para +2d8 Perfurante. Além disso, Ataques de Oportunidade feitos com a Kpinga contra inimigos tentando fugir do seu alcance têm Vantagem."
                }
              ],
              grau5Features: [
                {
                  name: "Arremesso da Caçada Final",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você marca uma presa a até 24 metros e arremessa a Kpinga com força total (ignorando Meia e Três-Quartos de Cobertura). Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d8 de dano Perfurante e o alvo faz TR de Constituição (CD da Relíquia). Em falha, sofre Hemorragia severa (2d8/turno) e tem o deslocamento reduzido a 0 até o fim do próximo turno dele."
                }
              ]
            },
            {
              id: "kpinga_desarmador",
              name: "Lâmina do Mestre Desarmador",
              subtitle: "Desarme à distância, Aparar e domínio de duelos",
              extraMasteries: ["Aparar", "Afligir"],
              chargeName: "Ganchos de Aço",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Estrela Arranca-Armas",
                  action: "1 Carga (ao acertar ou Reação)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Afligir com a Kpinga. Quando acertar um ataque (corpo a corpo ou arremesso até 9 m), pode gastar 1 carga para causar +1d8 Perfurante e forçar um TR de Força (CD da Relíquia + 3 pela Maestria Desarmar): em falha, o alvo larga a arma/objeto empunhado, que cai a 3 metros longe dele."
                }
              ],
              grau3Features: [
                {
                  name: "Punição do Desarmado",
                  action: "Passiva",
                  desc:
                    "Contra criaturas que estejam desarmadas ou sob o efeito de Afligir, seus ataques com a Kpinga recebem +1d6 de dano Perfurante adicional (1x por turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Reflexo de Três Lâminas",
                  action: "Passiva",
                  desc:
                    "O dano da Estrela Arranca-Armas sobe para +2d8 Perfurante. Além disso, sempre que você usar a Maestria Desarmar em Reação e tiver sucesso, você pode fazer um ataque corpo a corpo imediato com a Kpinga como parte da mesma Reação."
                }
              ],
              grau5Features: [
                {
                  name: "Desarme Absoluto",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você gira a Kpinga travando e rompendo a guarda de até 2 inimigos a até 9 metros. Cada alvo sofre um ataque com Vantagem que causa o dano da arma + 6d10 de dano Perfurante e faz TR de Força (CD da Relíquia + 3) ou é desarmado e perde a Reação até o fim do seu próximo turno."
                }
              ]
            },
            {
              id: "kpinga_sombra",
              name: "Kpinga do Vento Sombrio",
              subtitle: "Veneno, Necrótico ou Trovejante com ataques velozes em penumbra",
              elements: ["Necrótico", "Veneno", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Ventos Sombrios",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Giro Sombrio",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Necrótico, Veneno ou Trovejante (+1d4 desse dano nos ataques). Ao acertar um ataque com a Kpinga, pode gastar 1 carga para causar +2d6 desse elemento e envolver o alvo em uma névoa/zumbido que impõe Desvantagem no próximo ataque dele antes do início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Corte Silencioso",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Em ambientes de penumbra ou escuridão, seu primeiro ataque com a Kpinga em cada turno tem Vantagem se você não tiver se movido em linha reta em direção ao alvo."
                }
              ],
              grau4Features: [
                {
                  name: "Eco Elemental",
                  action: "Passiva",
                  desc:
                    "O dano do Giro Sombrio sobe para +3d6 e ignora resistências ao elemento escolhido (tratando imunidade a Veneno de criaturas vivas não-Constructos/não-Mortos-Vivos como resistência)."
                }
              ],
              grau5Features: [
                {
                  name: "Vendaval das Três Sombras",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desaparece por um instante e dispara a Kpinga criando um vórtice sombrio de 4,5 metros de raio a até 18 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 8d10 de dano do seu elemento (metade em sucesso) e ficando Cegos até o final do seu próximo turno em falha."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Kpinga (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Kpinga à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Três Lâminas Implacáveis",
              action: "Passiva",
              desc:
                "Seus golpes com a Kpinga ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado mínimo da Kpinga sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Kpinga Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Mestre das Três Pontas (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Kpinga, você pode aplicar tanto a Maestria Desarmar quanto Quebra-Guarda no mesmo golpe sem abrir mão do dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);