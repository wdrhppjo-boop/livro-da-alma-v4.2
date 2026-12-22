/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.0 — LOTE 03: SUTIS I (OCULTAS & ARREMESSO)
   Arquivo: data/armas/lote-03.js
   Armas incluídas (5):
     1. Agulha  (Simples • Perfurante • Leve, Acuidade, Arremesso 6/6 • Maestria: Forma)
     2. Jitte   (Simples • Concussão  • Leve, Acuidade • Maestria: Desarmar)
     3. Adaga   (Simples • Perfurante • Leve, Acuidade, Arremesso 6/18 • Maestria: Ágil)
     4. Kunai   (Simples • Perfurante • Leve, Acuidade, Arremesso 6/18 • Maestria: Lentidão)
     5. Punhal  (Simples • Perfurante • Leve, Acuidade • Maestria: Forma)
   Regra: Opção A (Bônus numérico exclusivo do Material + Obra-Prima;
          Graus I–V concedem +1 Atributo, habilidades, 3 Trilhas e Suprema).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.registerLot !== "function") {
    console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes do lote-03.js.");
    return;
  }

  global.GRIMORIO_ARMAS.registerLot("Lote 03 — Sutis I", [
    /* ========================================================================
       1. AGULHA
       ======================================================================== */
    {
      id: "agulha",
      flavor:
        "Estilete finíssimo de precisão cirúrgica — quase impossível de notar até o instante em que encontra uma junta vital, um tendão ou uma fresta na armadura.",
      evoAttrs: ["DES", "INT", "SAB"],
      dcAttrs: ["DES", "INT", "SAB"],
      graus: {
        1: {
          title: "Grau I — Ponto Cirúrgico (Incomum)",
          features: [
            {
              name: "Fio de Precisão",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Forma com a Agulha mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano com a Agulha sobe para 1d4 (em vez de 1 fixo), e em acertos críticos a Maestria Forma eleva esse dado para 1d12 por dado rolado."
            },
            {
              name: "Mira Silenciosa",
              action: "Passiva",
              desc:
                "Ataques à distância ou arremessos realizados com a Agulha a partir de ocultação ou penumbra não revelam automaticamente sua posição se você obtiver sucesso em um teste de Furtividade (Destreza) contra a Percepção Passiva dos alvos."
            }
          ]
        },
        2: {
          title: "Grau II — Três Caminhos da Agulha (Rara)",
          features: [
            {
              name: "Bater no Ponto Exato",
              action: "Passiva",
              desc:
                "Em vez de força bruta, a Agulha canaliza precisão extrema em pontos sensíveis. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "acupuntura_letal",
              name: "Acupuntura de Precisão",
              subtitle: "Paralisia localizada, perda de reações e críticos amplificados",
              extraMasteries: ["Crítico"],
              chargeName: "Pontos de Pressão",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bloqueio de Nervo",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Crítico (19–20, cumulativa) com a Agulha. Ao acertar um ataque, pode gastar 1 carga para atingir um ponto nervoso: o alvo sofre +1d8 de dano Perfurante e faz TR de Constituição (CD da Relíquia). Em falha, não pode usar Reações e tem seu deslocamento reduzido em 3 metros até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Critério do Mestre Cirurgião",
                  action: "Passiva",
                  desc:
                    "Quando você confirmar um acerto crítico com a Agulha, pode aplicar o efeito de Bloqueio de Nervo sem gastar carga e adiciona +1d12 extra ao dano crítico."
                }
              ],
              grau4Features: [
                {
                  name: "Fresta de Armadura",
                  action: "Passiva",
                  desc:
                    "O dano do Bloqueio de Nervo sobe para +2d8 Perfurante. Além disso, ataques com a Agulha contra criaturas que estejam usando armadura ou armadura natural ignoram +1 de CA concedido pela armadura (1x por turno)."
                }
              ],
              grau5Features: [
                {
                  name: "Estocada do Ponto Cego Absoluto",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma estocada minúscula e fulminante contra uma criatura a até 6 metros. O ataque é feito com Vantagem e tem +2 na margem de crítico apenas neste golpe. Em acerto, causa o dano da arma + 8d10 de dano Perfurante e o alvo faz TR de Constituição (CD da Relíquia): em falha, fica Paralisado até o final do seu próximo turno (metade do dano extra e sem paralisia em sucesso)."
                }
              ]
            },
            {
              id: "agulha_peconhenta",
              name: "Agulha da Peçonha Arcana",
              subtitle: "Infusão de Veneno, Ácido ou Psíquico em golpes sutis",
              elements: ["Veneno", "Ácido", "Psíquico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Gotas Destiladas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Injeção Sutil",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Veneno, Ácido ou Psíquico (+1d4 desse dano nos ataques). Ao acertar um ataque com a Agulha, pode gastar 1 carga para injetar uma dose concentrada: +2d6 do elemento escolhido e TR de Constituição (ou Inteligência para Psíquico, CD da Relíquia) ou o alvo sofre Desvantagem em sua próxima jogada de ataque antes do fim do próximo turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Destilação Contínua",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você usar Injeção Sutil em uma criatura que já esteja Envenenada ou sofrendo dano contínuo, o dano extra sobe em +1d6."
                }
              ],
              grau4Features: [
                {
                  name: "Toxina Penetrante",
                  action: "Passiva",
                  desc:
                    "O dano da Injeção Sutil sobe para +3d6 e ignora resistências ao elemento escolhido (tratando imunidade a Veneno de criaturas vivas não-Constructos/não-Mortos-Vivos como resistência)."
                }
              ],
              grau5Features: [
                {
                  name: "Agulha do Veneno Silencioso",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você lança uma agulha envolta em toxina concentrada contra um alvo a até 9 metros. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 8d8 do seu elemento e o alvo faz TR de Constituição (CD da Relíquia). Em falha, fica Envenenado por 1 minuto e sofre 2d8 do mesmo elemento no início de cada turno dele (repete o TR no fim de cada turno para encerrar)."
                }
              ]
            },
            {
              id: "fio_arcano",
              name: "Agulha do Fio Astral",
              subtitle: "Fios de energia/força, arremessos recuperáveis e Afligir",
              extraMasteries: ["Afligir"],
              elements: ["Energia", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["INT", "DES", "SAB"],
              chargeName: "Fios Astrais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Fio Condutor",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Afligir e escolhe Energia ou Elétrico (+1d4 desse dano nos ataques). Quando arremessar a Agulha e acertar, pode gastar 1 carga para puxar um fio astral que causa +2d6 do elemento escolhido e puxa uma criatura Grande ou menor até 3 metros em sua direção (ou puxa você até o alvo se ele for Enorme ou maior)."
                }
              ],
              grau3Features: [
                {
                  name: "Retorno Instantâneo",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Toda vez que você arremessar a Agulha, ela retorna automaticamente à sua mão ou bolso ao final do ataque (acertando ou errando), sem gastar ação."
                }
              ],
              grau4Features: [
                {
                  name: "Ressonância de Fio",
                  action: "Passiva",
                  desc:
                    "O dano do Fio Condutor sobe para +3d6 de Energia ou Elétrico e ignora resistências a esse elemento. Além disso, o alcance normal de arremesso da Agulha sobe para 9 metros (longo 18 metros)."
                }
              ],
              grau5Features: [
                {
                  name: "Costura Astral",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara até 3 agulhas ligadas por fios de energia contra até 3 alvos a até 12 metros (ou todas no mesmo alvo). Cada agulha faz uma jogada de ataque com Vantagem e causa 3d8 + seu modificador de dano do seu elemento. Se todas atingirem o mesmo alvo, fios astrais se entrelaçam ao redor dele, deixando-o Impedido até o final do próximo turno dele (TR de Força ou Destreza CD da Relíquia no fim do turno escapa)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Agulha (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Agulha à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Fio Inquebrável",
              action: "Passiva",
              desc:
                "Seus golpes com a Agulha ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado mínimo da Agulha sobe para 1d6 (virando 1d12 em críticos com a Maestria Forma)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Agulha Mestra (Lendária)",
          features: [
            {
              name: "Ápice da Precisão Absoluta (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Sempre que você confirmar um acerto crítico com a Agulha, você pode adicionar seu modificador de atributo completo uma segunda vez ao dano, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. JITTE
       ======================================================================== */
    {
      id: "jitte",
      flavor:
        "Clava curta de metal com um gancho lateral curvo — instrumento clássico de guardas e magistrados para travar lâminas, desarmar agressores e submeter alvos sem matar.",
      evoAttrs: ["DES", "FOR", "SAB"],
      dcAttrs: ["DES", "FOR", "SAB"],
      graus: {
        1: {
          title: "Grau I — Gancho do Magistrado (Incomum)",
          features: [
            {
              name: "Trava de Lâmina",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Desarmar com o Jitte mesmo sem Maestria em Armas. Seu dado mínimo de dano com o Jitte sobe para 1d6, e você ganha +2 na CA contra ataques corpo a corpo feitos com armas metálicas ou de haste enquanto empunhar o Jitte."
            },
            {
              name: "Capturar e Conter",
              action: "Passiva",
              desc:
                "Ao acertar um ataque com o Jitte, você pode declarar o golpe como não-letal sem penalidade e ganha +2 em testes de Atletismo (Força) para agarrar ou empurrar o alvo."
            }
          ]
        },
        2: {
          title: "Grau II — Três Doutrinas do Jitte (Rara)",
          features: [
            {
              name: "Autoridade do Gancho",
              action: "Passiva",
              desc:
                "O gancho lateral do Jitte prende, torce e neutraliza a ameaça do adversário antes que ele conclua seu golpe. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "guarda_magistrado",
              name: "Guarda do Magistrado",
              subtitle: "Aparar, desarmar em Reação e punir ataques errados",
              extraMasteries: ["Aparar"],
              chargeName: "Selos da Lei",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Gancho de Contenção",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Aparar com o Jitte. Quando usar a Maestria Desarmar em Reação (ou usar Aparar contra um golpe corpo a corpo), pode gastar 1 carga para causar 1d8 + seu modificador de Concussão no atacante e forçá-lo a fazer um TR de Força (CD da Relíquia + 3 pela Maestria Desarmar) ou ser desarmado e ter a velocidade reduzida a 0 até o final do turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Vigilância Implacável",
                  action: "Passiva",
                  desc:
                    "Se uma criatura desarmada por você tentar pegar sua arma no chão ou sacar outra arma, você pode fazer um ataque corpo a corpo com o Jitte contra ela usando sua Reação (se disponível)."
                }
              ],
              grau4Features: [
                {
                  name: "Julgamento de Ferro",
                  action: "Passiva",
                  desc:
                    "O dano do Gancho de Contenção sobe para 2d8 + modificador de Concussão. Além disso, criaturas desarmadas por você sofrem +1d6 de dano de Concussão extra sempre que você as acertar com o Jitte."
                }
              ],
              grau5Features: [
                {
                  name: "Sentença do Grão-Magistrado",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você aplica uma imobilização marcial fulminante contra uma criatura a 1,5 m. Faça um ataque com Vantagem: em acerto, causa o dano da arma + 7d8 de Concussão e o alvo faz TR de Força (CD da Relíquia + 3). Em falha, todas as armas empunhadas pelo alvo caem a 3 metros de distância e ele fica Impedido e incapaz de usar ações de ataque até o final do próximo turno dele (metade do dano extra e sem Impedido em sucesso)."
                }
              ]
            },
            {
              id: "torcao_articular",
              name: "Torção Articular",
              subtitle: "Derrubar, imobilizar e quebrar posturas ofensivas",
              extraMasteries: ["Derrubar", "Empurrar"],
              chargeName: "Chaves de Torção",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Chave de Gancho",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Empurrar com o Jitte. Ao acertar uma criatura Grande ou menor, pode gastar 1 carga para torcer o braço ou perna dela com o gancho: +1d8 de Concussão e TR de Força ou Destreza (CD da Relíquia) ou o alvo fica Caído e sofre Desvantagem em ataques até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Alavanca Precisa",
                  action: "Passiva",
                  desc:
                    "Quando você usar a Maestria Empurrar com o Jitte, pode empurrar o alvo em qualquer direção horizontal (não apenas para longe), podendo jogá-lo Caído ou contra um obstáculo para +1d6 de Concussão."
                }
              ],
              grau4Features: [
                {
                  name: "Imobilização Total",
                  action: "Passiva",
                  desc:
                    "O dano da Chave de Gancho sobe para +2d8 de Concussão. Se um alvo já estiver Caído ou Agarrado por você, seus ataques com o Jitte contra ele têm Vantagem."
                }
              ],
              grau5Features: [
                {
                  name: "Queda do Infrator",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você engancha a perna e o pulso de uma criatura a 1,5 m e a projeta violentamente ao solo. O alvo faz TR de Força ou Destreza (CD da Relíquia): em falha, sofre 8d10 de Concussão, cai Caído, fica Impedido até o início do seu próximo turno e tem a CA reduzida em −2 enquanto estiver Caído (metade do dano e apenas Caído em sucesso)."
                }
              ]
            },
            {
              id: "jitte_trovao",
              name: "Jitte da Centelha Jurisdicional",
              subtitle: "Descargas elétricas/trovejantes que atordoam e interrompem",
              elements: ["Elétrico", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["SAB", "DES", "FOR"],
              chargeName: "Cargas de Choque",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Descarga de Contenção",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Elétrico ou Trovejante (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para liberar um pulso pelo gancho: o alvo sofre +2d6 do elemento escolhido e faz TR de Constituição (CD da Relíquia) ou perde a Concentração e não pode realizar Reações até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Choque em Cadeia Curta",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você acertar um ataque com o Jitte, uma faísca estala na mão do alvo: se ele estiver empunhando uma arma metálica, sofre +1d4 de dano do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Paralisia Temporária",
                  action: "Passiva",
                  desc:
                    "O dano da Descarga de Contenção sobe para +3d6 e ignora resistências ao elemento escolhido. Em falha no TR de Constituição, o alvo também sofre Desvantagem em ataques até o fim do turno dele."
                }
              ],
              grau5Features: [
                {
                  name: "Raio da Justiça Selada",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você descarrega uma tempestade contida no gancho do Jitte em uma Emanação de 4,5 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 8d8 de dano do seu elemento (Elétrico ou Trovejante) e ficando Atordoados até o início do seu próximo turno em falha (metade do dano e sem atordoamento em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Jitte (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Jitte à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Gancho Indestrutível",
              action: "Passiva",
              desc:
                "Seus golpes com o Jitte ignoram resistência a dano de Concussão e ao elemento da sua Trilha. Além disso, o bônus na CA da Trava de Lâmina sobe para +3 contra armas metálicas ou de haste."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Mestre do Jitte (Lendária)",
          features: [
            {
              name: "Ápice da Contenção (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, quando você acertar um ataque com o Jitte, pode forçar o alvo a fazer um TR de Força (CD da Relíquia + 3 pela Maestria Desarmar) para largar um item que esteja segurando, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. ADAGA
       ======================================================================== */
    {
      id: "adaga",
      flavor:
        "Lâmina clássica de duplo gume, equilibrada tanto para golpes rápidos de perto quanto para arremessos precisos no meio do caos.",
      evoAttrs: ["DES", "FOR", "CAR"],
      dcAttrs: ["DES", "FOR", "CAR"],
      graus: {
        1: {
          title: "Grau I — Lâmina do Duelista Sutil (Incomum)",
          features: [
            {
              name: "Duplo Ritmo",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Ágil com a Adaga mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano com a Adaga sobe para 1d6, e sacar ou guardar a Adaga faz parte livre de qualquer movimento ou ataque."
            },
            {
              name: "Arremesso Expedito",
              action: "Passiva",
              desc:
                "Ao arremessar a Adaga, você pode usar Destreza ou Força tanto para o ataque quanto para o dano e seu alcance normal de arremesso sobe para 9 metros (longo 18 metros)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Caminhos da Adaga (Rara)",
          features: [
            {
              name: "Gume Versátil das Sombras",
              action: "Passiva",
              desc:
                "A adaga se adapta ao estilo do seu corpo — duelos rápidos, arremessos fantasmagóricos ou golpes furtivos. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "danca_adagas",
              name: "Dança das Adagas Gêmeas",
              subtitle: "Ataques extras velozes, Afligir e combos em sequência",
              extraMasteries: ["Afligir"],
              chargeName: "Impulsos da Lâmina",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Corte Relâmpago",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Afligir com a Adaga. Ao acertar um ataque, pode gastar 1 carga para desferir um corte complementar imediato (ou somar +1d8 de dano Perfurante) contra o alvo; se o alvo já estiver sob efeito de Afligir, este golpe extra tem Vantagem automática."
                }
              ],
              grau3Features: [
                {
                  name: "Lâmina na Mão Secundária",
                  action: "Passiva",
                  desc:
                    "Quando você fizer o ataque extra da propriedade Leve / Maestria Ágil com a Adaga, soma seu modificador de atributo completo ao dano e ganha +1 na CA até o início do seu próximo turno."
                }
              ],
              grau4Features: [
                {
                  name: "Torrente de Aço",
                  action: "Passiva",
                  desc:
                    "O dano extra do Corte Relâmpago sobe para +2d8 Perfurante. Além disso, a primeira vez em cada turno em que você acertar um ataque com Vantagem com a Adaga, causa +1d6 de dano Perfurante adicional."
                }
              ],
              grau5Features: [
                {
                  name: "Chuva de Lâminas Carmin",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desata uma tempestade de golpes velozes contra até 2 criaturas a até 3 metros de você. Realize 3 ataques com Vantagem usando a Adaga (cada acerto causa +2d8 de dano Perfurante adicional). Se todos os 3 golpes acertarem o mesmo alvo, ele também sofre Hemorragia severa (2d6 de dano no início de cada turno; TR de Constituição CD da Relíquia no fim do turno encerra)."
                }
              ]
            },
            {
              id: "adaga_fantasma",
              name: "Adaga do Retorno Espectral",
              subtitle: "Arremessos teletransportados, Retorno e dano de Força/Trovejante",
              elements: ["Energia", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["DES", "CAR", "FOR"],
              chargeName: "Ecos Espectrais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Arremesso Teletransportado",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Escolha Energia ou Trovejante (+1d4 desse dano nos ataques). Quando arremessar a Adaga e acertar uma criatura a até 18 metros, pode gastar uma Ação Bônus e 1 carga para se teletransportar instantaneamente para um espaço desocupado a até 1,5 m do alvo, causando +2d6 do elemento escolhido no impacto."
                }
              ],
              grau3Features: [
                {
                  name: "Lâmina Bumerangue",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Sempre que você arremessar a Adaga, ela retorna imediatamente à sua mão após o ataque (acertando ou errando) e ignora Meia e Três-Quartos de Cobertura."
                }
              ],
              grau4Features: [
                {
                  name: "Estalo de Teleporte",
                  action: "Passiva",
                  desc:
                    "O dano extra do Arremesso Teletransportado sobe para +3d6 e ignora resistências a Energia/Trovejante. Além disso, o teleporte não provoca Ataques de Oportunidade e concede Vantagem no seu próximo ataque contra o alvo teleportado."
                }
              ],
              grau5Features: [
                {
                  name: "Eclipse de Mil Arremessos",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa cópias espectrais da Adaga em uma linha de 18 metros de comprimento por 3 metros de largura. Cada criatura na linha faz TR de Destreza (CD da Relíquia), sofrendo 8d10 de dano do seu elemento (Energia ou Trovejante) em falha (metade em sucesso), e você pode se teletransportar para um espaço desocupado a até 1,5 m de qualquer criatura atingida na linha."
                }
              ]
            },
            {
              id: "sombra_assassina",
              name: "Lâmina do Assassino Oculto",
              subtitle: "Emboscadas, críticos letais e punição a alvos desprevenidos",
              extraMasteries: ["Crítico", "Sangramento"],
              chargeName: "Golpes Furtivos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Golpe na Sombra",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Crítico (19–20, cumulativa) e Sangramento com a Adaga. Ao acertar uma criatura contra a qual tenha Vantagem (ou que ainda não tenha agido no combate), pode gastar 1 carga para somar +2d8 de dano Perfurante e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Vantagem da Penumbra",
                  action: "Passiva",
                  desc:
                    "Enquanto você estiver em penumbra ou escuridão, seu primeiro ataque com a Adaga em cada turno recebe +1d6 de dano Perfurante extra contra alvos que estejam Ensanguentados ou sob Hemorragia."
                }
              ],
              grau4Features: [
                {
                  name: "Execução Silenciosa",
                  action: "Passiva",
                  desc:
                    "O dano extra do Golpe na Sombra sobe para +3d8 Perfurante. Se você reduzir uma criatura a 0 PV com um ataque de Adaga, pode fazer 1 ataque extra imediato (1x por turno) contra outra criatura a até 9 metros."
                }
              ],
              grau5Features: [
                {
                  name: "Golpe da Meia-Noite",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você desfere uma estocada mortal de precisão absoluta contra uma criatura a até 6 metros. O ataque é feito com Vantagem e sua margem de crítico sobe em +2 (ex.: 17–20) apenas neste golpe. Em acerto, causa o dano da arma + 9d8 de dano Perfurante (ou +11d8 se o alvo estiver Ensanguentado); se o alvo for reduzido a 0 PV pelo ataque, você pode se teletransportar até 18 metros para uma área de penumbra ou escuridão."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Adaga (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Adaga à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Gume Sem Limites",
              action: "Passiva",
              desc:
                "Seus golpes com a Adaga ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado mínimo da Adaga sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Adaga Lendária (Lendária)",
          features: [
            {
              name: "Ápice da Lâmina Sutil (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, quando você acertar um ataque com a Adaga, pode adicionar seu modificador de atributo completo como dano extra do mesmo tipo, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. KUNAI
       ======================================================================== */
    {
      id: "kunai",
      flavor:
        "Lâmina utilitária e de arremesso com anel na base — usada tanto como estilete de combate próximo quanto como dardo pesado capaz de prender cordas e frear inimigos.",
      evoAttrs: ["DES", "SAB", "FOR"],
      dcAttrs: ["DES", "SAB", "FOR"],
      graus: {
        1: {
          title: "Grau I — Passo Travado (Incomum)",
          features: [
            {
              name: "Corte de Tendão",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Lentidão com a Kunai mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano com a Kunai sobe para 1d6, e o efeito de Lentidão reduz o deslocamento do alvo em 3 metros até o início do seu próximo turno (acumulando com até +1,5 m adicional no Grau III)."
            },
            {
              name: "Anel de Corda e Arremesso",
              action: "Passiva",
              desc:
                "Você pode prender uma corda, fio de seda ou corrente ao anel da Kunai e arremessá-la para fixar pontos de ancoragem ou escalada (alcance normal 9 m, longo 18 m)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Caminhos da Kunai (Rara)",
          features: [
            {
              name: "Controle e Mobilidade Shinobi",
              action: "Passiva",
              desc:
                "Cada arremesso ou estocada da Kunai dita o ritmo do campo de batalha. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "ancora_corrente",
              name: "Ancoragem de Corrente",
              subtitle: "Puxar alvos, prender à distância e imobilização tática",
              extraMasteries: ["Afligir"],
              chargeName: "Selos de Âncora",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Kunai de Tração",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia a Maestria Afligir com a Kunai. Ao acertar uma criatura a até 18 metros com a Kunai, pode gastar 1 carga para puxar o alvo (Grande ou menor) até 4,5 metros na sua direção (ou puxar você até um alvo maior/ancorado), causando +1d8 de dano Perfurante."
                }
              ],
              grau3Features: [
                {
                  name: "Freio de Passo",
                  action: "Passiva",
                  desc:
                    "A redução de velocidade da Maestria Lentidão com esta Kunai aumenta para 4,5 metros até o início do seu próximo turno, e o alvo sofre Desvantagem em testes de Atletismo ou Acrobacia para se mover."
                }
              ],
              grau4Features: [
                {
                  name: "Prender ao Solo",
                  action: "Passiva",
                  desc:
                    "O dano da Kunai de Tração sobe para +2d8 Perfurante. Além disso, se você acertar um alvo com a Kunai à distância, pode cravá-la: o alvo faz TR de Força ou Destreza (CD da Relíquia) ou tem seu deslocamento reduzido a 0 até gastar uma Ação para arrancar a lâmina."
                }
              ],
              grau5Features: [
                {
                  name: "Teia de Kunais Ancoradas",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa um leque de kunais ligadas por fios de aço em um cone de 9 metros. Cada criatura no cone faz TR de Destreza (CD da Relíquia): em falha, sofre 7d10 de dano Perfurante e fica Impedida até o final do próximo turno dela (metade do dano e apenas com deslocamento reduzido em 6 m em sucesso)."
                }
              ]
            },
            {
              id: "kunai_explosiva",
              name: "Kunai Detonadora",
              subtitle: "Selos explosivos de Fogo, Trovejante ou Ácido em área",
              elements: ["Fogo", "Trovejante", "Ácido"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Selos Explosivos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Selo Detonador",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo, Trovejante ou Ácido (+1d4 desse dano nos ataques). Ao acertar um ataque com a Kunai, pode gastar 1 carga para detonar um selo rúnico em uma esfera de 3 metros centrada no alvo: criaturas na área fazem TR de Destreza (CD da Relíquia), sofrendo 2d8 do elemento escolhido em falha ou metade em sucesso."
                }
              ],
              grau3Features: [
                {
                  name: "Detonação Estendida",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6, e o raio do Selo Detonador aumenta para 4,5 metros (causando 3d8 do elemento escolhido)."
                }
              ],
              grau4Features: [
                {
                  name: "Chama / Choque Contido",
                  action: "Passiva",
                  desc:
                    "O dano do Selo Detonador sobe para 4d8 e ignora resistências ao elemento escolhido. Criaturas que falharem no TR também sofrem o efeito de Lentidão (−3 m de deslocamento)."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade de Selos Carmesim",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa uma kunai rúnica de carga máxima a até 18 metros que explode em uma esfera de 6 metros de raio. Todas as criaturas na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Fogo, Trovejante ou Ácido) e ficando Caídas em falha (metade do dano e sem cair em sucesso)."
                }
              ]
            },
            {
              id: "kunai_sombra",
              name: "Kunai do Passo Fantasma",
              subtitle: "Teleporte para a lâmina arremessada, Ágil e emboscadas",
              extraMasteries: ["Ágil", "Crítico"],
              overrideDcAttrs: ["DES", "SAB"],
              chargeName: "Saltos de Kunai",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Substituição de Sombra",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Crítico (19–20, cumulativa) com a Kunai. Após arremessar a Kunai (até 18 m), pode gastar uma Ação Bônus e 1 carga para trocar de lugar com ela em um piscar de olhos, ganhando Vantagem no seu próximo ataque corpo a corpo neste turno."
                }
              ],
              grau3Features: [
                {
                  name: "Arremesso Duplo",
                  action: "Passiva",
                  desc:
                    "Quando você fizer o ataque extra da propriedade Leve / Maestria Ágil com a Kunai, pode fazê-lo como um arremesso à distância sem penalidade, somando seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Reflexo Fantasma",
                  action: "Passiva",
                  desc:
                    "Quando você usar Substituição de Sombra, o ataque com Vantagem ganha +2d6 de dano Perfurante extra e aplica automaticamente a Maestria Lentidão."
                }
              ],
              grau5Features: [
                {
                  name: "Dança do Relâmpago Oculto",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa kunais em até 3 alvos distintos em até 18 metros e encadeia saltos instantâneos entre eles, finalizando adjacente ao último alvo. Cada alvo sofre um ataque com Vantagem que causa o dano da arma + 5d8 de dano Perfurante adicional; você ganha +2 na CA até o início do seu próximo turno."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Kunai (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Kunai à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Lâmina que Não Falha",
              action: "Passiva",
              desc:
                "Seus golpes com a Kunai ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado mínimo da Kunai sobe para 1d8."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Kunai Mestra (Lendária)",
          features: [
            {
              name: "Ápice do Controle Shinobi (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, quando você acertar um ataque com a Kunai, pode adicionar seu modificador de atributo completo como dano extra, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. PUNHAL
       ======================================================================== */
    {
      id: "punhal",
      flavor:
        "Lâmina estreita e pesada na base, desenhada para golpes curtos e cruéis à queima-roupa — quando encontra um ponto vital em um crítico, seu impacto cresce de forma brutal.",
      evoAttrs: ["DES", "FOR", "CON"],
      dcAttrs: ["DES", "FOR", "CON"],
      graus: {
        1: {
          title: "Grau I — Fio de Crítico Brutal (Incomum)",
          features: [
            {
              name: "Forma Cruel",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Forma com o Punhal mesmo sem possuir Maestria em Armas. Seu dado mínimo de dano com o Punhal sobe para 1d6, e em acertos críticos a Maestria Forma transforma cada dado de dano base da arma em 1d12."
            },
            {
              name: "Golpe de Perto",
              action: "Passiva",
              desc:
                "Quando você atacar com o Punhal em corpo a corpo (a 1,5 m) contra uma criatura que esteja Caída, Agarrada, Impedida ou sob efeito de Afligir/Drenar, você soma +2 ao dano (1x por turno)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Caminhos do Punhal (Rara)",
          features: [
            {
              name: "Lâmina de Sangue e Precisão",
              action: "Passiva",
              desc:
                "O punhal recompensa golpes calculados e punições severas contra inimigos feridos. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "punhal_carniceiro",
              name: "Estocada do Carniceiro",
              subtitle: "Hemorragia severa, dano extra em alvos feridos e Crítico",
              extraMasteries: ["Sangramento", "Crítico"],
              chargeName: "Fúria de Sangue",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Sangrar até o Osso",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Sangramento e Crítico (19–20, cumulativa) com o Punhal. Ao acertar, pode gastar 1 carga para causar +1d8 de dano Perfurante extra e impor Hemorragia (TR de Constituição CD da Relíquia para evitar). Se o alvo já estiver Ensanguentado, o dano extra sobe para +2d8."
                }
              ],
              grau3Features: [
                {
                  name: "Agressão sobre a Ferida",
                  action: "Passiva",
                  desc:
                    "O bônus de Golpe de Perto sobe para +1d6 Perfurante contra alvos Ensanguentados ou sob Hemorragia, e você ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência quando confirmar um acerto crítico (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Crítico Devastador",
                  action: "Passiva",
                  desc:
                    "Em acertos críticos com o Punhal, além de usar 1d12 pela Maestria Forma, você rola +1d12 adicional e o alvo faz o TR de Sangramento com Desvantagem."
                }
              ],
              grau5Features: [
                {
                  name: "Execução do Carniceiro",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você crava o Punhal fundo e gira a lâmina em uma criatura a 1,5 m. Faça um ataque com Vantagem e margem de crítico expandida em +2 neste golpe: em acerto, causa o dano da arma + 8d10 de dano Perfurante e aplica Hemorragia severa (3d6 de dano no início de cada turno do alvo; TR de Constituição CD da Relíquia no fim do turno encerra)."
                }
              ]
            },
            {
              id: "punhal_chama_sombra",
              name: "Punhal das Brasas Sombrias",
              subtitle: "Dano de Fogo ou Necrótico e explosões térmicas/sombrias",
              elements: ["Fogo", "Necrótico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Brasas Sombrias",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Lâmina em Brasa",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Fogo ou Necrótico (+1d4 desse dano nos ataques). Ao acertar, pode gastar 1 carga para liberar uma labareda ou onda necrótica no ponto do golpe: +2d6 do elemento escolhido e o alvo não pode realizar Reações até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Combustão / Necrose",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Em um acerto crítico com o Punhal, os dados elementais também são dobrados e o alvo sofre +1d8 extra do elemento escolhido."
                }
              ],
              grau4Features: [
                {
                  name: "Chama Profana / Rubra",
                  action: "Passiva",
                  desc:
                    "O dano de Lâmina em Brasa sobe para +3d6 e ignora resistências ao elemento escolhido. Se o alvo estiver Ensanguentado, a labareda causa +1d8 adicional."
                }
              ],
              grau5Features: [
                {
                  name: "Alvorada de Cinzas e Sangue",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você libera uma explosão concentrada em uma Emanação de 3 metros a partir do alvo atingido (a até 1,5 m de você). Todos os inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 9d8 de dano do seu elemento (Fogo ou Necrótico) em falha (metade em sucesso); o alvo principal do golpe sofre +2d10 extra."
                }
              ]
            },
            {
              id: "punhal_duelista",
              name: "Punhal do Duelista Fechado",
              subtitle: "Aparar em guarda curta, Afligir e contra-ataques",
              extraMasteries: ["Aparar", "Afligir"],
              overrideDcAttrs: ["DES", "CON"],
              chargeName: "Fintas de Guarda",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Finta e Aparada",
                  action: "1 Carga / Reação",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Afligir com o Punhal. Ao acertar um ataque, pode gastar 1 carga para aplicar Afligir e ganhar +2 na CA contra o próximo ataque do alvo antes do início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Contra-Estocada Rápida",
                  action: "Passiva",
                  desc:
                    "Quando você usar a Maestria Aparar para reduzir o dano de um ataque corpo a corpo, seu próximo ataque com o Punhal contra o atacante antes do final do seu próximo turno tem Vantagem."
                }
              ],
              grau4Features: [
                {
                  name: "Guarda de Aço Curto",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver empunhando o Punhal e não estiver Incapacitado, você ganha +1 na CA contra ataques corpo a corpo e o bônus da Finta e Aparada sobe para +3 na CA."
                }
              ],
              grau5Features: [
                {
                  name: "Duelista da Lâmina Única",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você entra em um duelo de curta distância contra uma criatura a 1,5 m. Faça um ataque com Vantagem e margem de crítico 18–20 neste golpe: em acerto, causa o dano da arma + 8d8 de dano Perfurante e você ganha Pontos de Vida Temporários iguais à metade do dano causado (duram por 1 hora)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Punhal (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Punhal à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Lâmina Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com o Punhal ignoram resistência a dano Perfurante e ao elemento da sua Trilha. Além disso, o dado mínimo do Punhal sobe para 1d8 (1d12 em críticos com a Maestria Forma)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Punhal Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Crítico Brutal (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Seus ataques com o Punhal causam +1d6 de dano Perfurante adicional em todos os golpes contra alvos que estejam sob qualquer condição ou penalidade, e você desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);