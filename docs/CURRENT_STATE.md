# Estado atual e certificações

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Estado datado: revalidar main antes de agir.

## Estado verificado no GitHub

Main na baseline acima, única branch antes do PMDG, nenhum PR/issue aberto observado. Último Atualizar [#2782](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46331896369) success 29/11 22:05:10 BRT; último Pages [#8222](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46332716095) success 29/11 22:05:56 BRT, SHA baseline. Não equivale a smoke test no navegador.

| Indicador | Baseline |
|---|---|
| Calendário/resultados | 380; 370 concluídos, 10 restantes |
| Apostas R20+ | 180/180 apurados; 18 rodadas concluídas |
| Blocos 21–35 | 5 concluídos, 30/30 cada |
| Bloco 36–38 | fechado para envio, 20/30 em apuração |
| Auditoria geral | ok, 0 críticos/avisos, 29/11 22:04:59 BRT |
| Fichas | 0 sem estatísticas, inconsistências ou pendências |
| TV | 16/16 na janela, 0 críticos sem canal, 4 preservados, 2 fontes falharam; 29/11 12:35 BRT |
| AF | 1.3, 2.000.000 simulações, 370/10, auditoria ok |
| AF-Avaliação | coletando_historico; avaliação final não publicada |
| Coleta essencial | ok, sincronizada; sucesso registrado 29/11 21:42:04 BRT |
| Worker | código 2.0.4, deploy/health [#23](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46160526007) success; health atual não consultado diretamente |

Fontes: dados-br/auditoria-geral.json, apuracao.json, auditoria-jogos-detalhes.json, auditoria-transmissoes-tv.json, status-atualizacao.json, probabilidades-brasileirao.json, auditoria-probabilidades.json, avaliacao-af-previsao.json, package.json do Worker.

Post-FINAL d6d46ed: [#2770](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46093763592) e [#8208](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46094467188) success. TV b3d0694: [#1830](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46279204142) e [#8215](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46279314284) success. Pages #8213/#8217 falharam em 29/11, seguidos de sucessos; causa específica não inspecionada.

PMDG branch docs/pmdg-v1, [PR #1](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/pull/1) aberto; primeira CI [46448893783](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46448893783) success no head f659356 (19 documentos/checklist, 52 links locais). Revalidar CI do head mais recente antes de integrar. Sem autorização de merge/deploy nesta sessão. Veja [pendências](KNOWN_ISSUES.md).

## Atualização verificada — 02/12/2026

Main consultada no commit `a6931f46afa16e8421ed4402a542bd9d0eef8531`. PR #1 integrada em 30/11, merge 3cd9888f47d214c4e6a741367b31cabcb06c054a; CI 46449077578 success. Alerta 12:38 BRT: idade >48h após último sucesso de coleta 29/11 21:42:04; último FINAL 29/11 21:26:18. Não havia novo jogo vencido; dez partidas R38 previstas para 02/12 21:30. Atualizar [46918544573](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46918544573) success, coleta 12:51:04; auditoria 12:51:47 ok (0 críticos/avisos), 370/380, 180/180, 5 blocos completos e último 20/30; Pages [46919794018](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46919794018) success. Health Worker e smoke público não revalidados.

Hotfix em branch `fix/auditoria-frescor-por-agenda`: auditoria de frescor contextual por agenda, regressões offline na CI PMDG existente; aguarda PR/CI e autorização de merge/publicação. Sem mudanças em dados, cálculos, Worker, secrets ou produção. Não repetir coleta por idade. Não congelar antes do FINAL real dos 10 jogos e certificação integral.

## Checkpoint vigente — pós-merge PR #2 (02/12/2026)

PR #2 integrada com autorização explícita em 02/12/2026; merge `3085b81b286fada7c5ef7f75d16a684db7ac82ef`; HEAD de teste `6c774a41e48f70ff7e44d6b8bc1e9706e5c7373a`; CI [46920515273](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46920515273) com PMDG e regressões offline aprovadas. Regra de frescor confirmada na main. Pages automático [46922860539](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46922860539): success confirmado nos logs; publicação Pages concluída. Nenhum novo dispatch manual, coleta, SQL, consulta esportiva paga, e-mail ou alteração de Worker.

Último snapshot confirmado no merge: auditoria `ok` (0 críticos/0 avisos), 370/380 resultados, 180/180 apurados, 5 blocos concluídos e último em apuração, 0 fichas sem estatísticas. Não confundir correção integrada com congelamento da temporada. R38 permanece operacional; congelamento/descontinuação condicionados ao FINAL real e certificação do resultado. Consulta web pública inicial retornou HTML em cache, sem acesso ao JSON; não é smoke test atual. Este checkpoint prevalece sobre o estado histórico acima.

**Certificação da publicação:** Pages 46922860539/job 143609115201: success às 13:10:26 BRT, log Reported success!, etapa Deploy to GitHub Pages e registro do hash aprovados. Hash do pacote publicado: `2ae7892eb1d1d7c08309fe6b7d2f7bf4ca8a56868247ecd0bcb490ddd033bc59`; SHA256 do ZIP: `131eee64d7eb3418895cd198a68a0d910b380c70a8fc63aff9526330aa6d8256`. URL confirmada no log: https://brasileirao2026almoco.com.br/. Acesso independente ao JSON público não disponível (web retornou erro, ambiente local sem resolução DNS); não afirmar verificação visual ou end-to-end do domínio. Não repetir deploy por essa limitação.


## 03/12 — recuperação da publicação final
380 resultados, 20 clubes com 38 jogos, 190 apostas apuradas e seis blocos concluídos verificados no commit `89f277399d281f0448e9a8593d0a9c1c68eccd37`. Runs 47021106287 e 47023887849 falharam no validador pré-jogo (zero tratado como ausente). Hotfix aceita zero explícito, adiciona regressão e exibe situação definitiva do bolão em vez de projeções quando todos os clubes completam 38 jogos. Campeão LAÉRCIO 446, Marco Lopes 436; Bob Boneca 400, Vilella 399 no corte. Publicação Pages autorizada pelo usuário. Auditoria geral/AF ainda defasados, calendário post 371; não declarar congelamento integral. Preservar dados e histórico, sem novas simulações nesta correção.


## 03/12 — segunda correção de encerramento
Main observada no commit `4e3d64fe930462d7b3d81b644ad1f19d8026f97f`. Pages 47027594697 falhou exclusivamente na API interna de artefatos (Found 0 artifact(s) após upload/barreira REST). Atualizar 47071647786/job 144132345168 passou pelos geradores AF mas falhou no gate YAML final com o mesmo bug de zero tratado como ausente. Corrigidas quatro validações independentes de quantidade no workflow, mantendo rejeição de chaves ausentes e cobertura/hash. Nenhuma alteração de placares, palpites, modelo ou histórico. Publicação automática por push autorizada para recuperar site imediatamente; próxima execução normal do Atualizar precisa confirmar gate e materializar artefatos finais. Não repetir execução antiga com SHA defeituoso. Encerramento integral permanece condicionado à publicação e auditoria 380/380; não desativar prematuramente.


## 03/12 — recuperação comprovada do Atualizar e correção da publicação
Main consultada no commit `35e271698c39b9208032dd7e7dd826dd61090b88`. O alerta 06:07:38 foi superado: Atualizar 47083465554 e 47091559591 success (07:18 e 08:08 BRT); gate final e commit integral aprovados. Auditoria geral 08:08:07 ok (0 críticos/avisos), calendário 380/380 FINAL, 190/190 apostas, seis blocos, zero jogos sem estatísticas, AF 380/0, pré-jogo vazio válido. Bolão LAÉRCIO 446, Marco Lopes 436, Bob 400, Vilella 399. AF-Avaliação aguarda campeão da Copa do Brasil; histórico válido 153 snapshots, hash final 037d7c1f4f28e7fd458a54a787d9be6d2c5b68f7c58f2b3fcb5deaa5aad4268c. Não forçar desfecho continental. Pages 47084708984 success; 47092961369 falhou 0,3s após visibilidade REST do artifact 15711482389 (Found 0 artifact(s)); dados intactos. Barreira Pages reforçada com três leituras consecutivas do mesmo ID e carência de 15s, limite de 20 consultas, uma única implantação por run, sem repetir coleta/AF nem cancelar deployment. Trata mitigação de consistência eventual, não garantia contra indisponibilidade externa. Novo deploy automático por push; certificar seu resultado. Encerramento definitivo condicionado à publicação e resolução continental; sem desligar automações nesta etapa.
