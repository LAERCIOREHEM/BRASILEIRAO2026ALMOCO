# Registro de decisões

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Estado datado: revalidar main antes de agir.

| ID | Decisão / racional | Evidência |
|---|---|---|
| D01 jul | Pages/JSON, ESPN, Copa independente; sem TUPAL | docs históricos, CNAME/código |
| D02 jul | MAP/Monte Carlo sem odds/AF-Score, validação temporal | config AF e relatórios 1–5 |
| D03 jul–set | Blocos 30 jogos e relógio/apuração independentes; sigilo/comprovante | SQL exec18–22/config |
| D04 17/09 | Deadline histórico congelado separado, MEC restrito, sem fabricar palpites | SQL HOTFIX_20260917 |
| D05 ago–out | repo-write-main serial, Pages separado, cancel-in-progress false; Worker por evidência | workflows/Worker |
| D06 06/10 | FINAL ledger one-shot, shadow para contenção | Worker README/código, histórico |
| D07 24/10 | FINAL explícito em vez de idade | 8ea3b68 |
| D08 15/11 | summary quando scoreboard in, agenda CBF | 6af196c/d3210c e código |
| D09 21/11 | barreira REST artifact; sem varredura normal de deployments | 1cfe937, limitações posteriores |
| D10 27/11 | quarentena nominal limitada, recuperação AF, alertas específicos | d6d46ed #2770/#8208 |
| D11 28/11 | TV recheck 24h/3h crítico, não MAIN | b3d0694 Worker 2.0.4 |
| D12 30/11 | SSOT documental, branch/PR, CI offline, sem merge | PMDG-V1 |

Alternativas rejeitadas: fabricar dados, antecipar FINAL por relógio, silenciar auditoria, retry ilimitado, compartilhar credenciais, avaliar campeonato incompleto. Nova decisão: data, contexto, alternativas, motivação, risco, evidência, reversão e autorização. Referências históricas não certificam deploy por si sós.

## D13 — 02/12: frescor orientado à agenda e encerramento condicionado

Alerta falso de idade >48h entre R37 e R38, apesar de snapshot íntegro. Regra proposta: manter 30/48h quando houver jogo vencido/em curso, agenda indefinida/divergente, falha de fonte, snapshot incoerente ou ausência de prova; apenas intervalo com todos os jogos restantes futuros corroborados por calendário/eventos/jogos e sucesso posterior aos finais publicados vira informativo até o primeiro kickoff. Não renovar timestamps artificialmente, não suprimir outros críticos e não acionar coleta por idade. Temporada completa não implica congelamento automático. Branch `fix/auditoria-frescor-por-agenda`, CI offline pendente, merge/publicação condicionados. Encerramento definitivo após certificação integral e autorização; preservar histórico, sem novas simulações após fechamento certificado.

- D13 — execução 02/12: merge autorizado e concluído em 3085b81b286fada7c5ef7f75d16a684db7ac82ef; CI 46920515273 aprovada. Exceção de frescor permanece estrita e não equivale ao encerramento definitivo. Manter rotina e dados até R38 final; nenhuma alteração adicional do Worker/Supabase.


## 03/12 — recuperação da publicação final
380 resultados, 20 clubes com 38 jogos, 190 apostas apuradas e seis blocos concluídos verificados no commit `89f277399d281f0448e9a8593d0a9c1c68eccd37`. Runs 47021106287 e 47023887849 falharam no validador pré-jogo (zero tratado como ausente). Hotfix aceita zero explícito, adiciona regressão e exibe situação definitiva do bolão em vez de projeções quando todos os clubes completam 38 jogos. Campeão LAÉRCIO 446, Marco Lopes 436; Bob Boneca 400, Vilella 399 no corte. Publicação Pages autorizada pelo usuário. Auditoria geral/AF ainda defasados, calendário post 371; não declarar congelamento integral. Preservar dados e histórico, sem novas simulações nesta correção.


## 03/12 — segunda correção de encerramento
Main observada no commit `4e3d64fe930462d7b3d81b644ad1f19d8026f97f`. Pages 47027594697 falhou exclusivamente na API interna de artefatos (Found 0 artifact(s) após upload/barreira REST). Atualizar 47071647786/job 144132345168 passou pelos geradores AF mas falhou no gate YAML final com o mesmo bug de zero tratado como ausente. Corrigidas quatro validações independentes de quantidade no workflow, mantendo rejeição de chaves ausentes e cobertura/hash. Nenhuma alteração de placares, palpites, modelo ou histórico. Publicação automática por push autorizada para recuperar site imediatamente; próxima execução normal do Atualizar precisa confirmar gate e materializar artefatos finais. Não repetir execução antiga com SHA defeituoso. Encerramento integral permanece condicionado à publicação e auditoria 380/380; não desativar prematuramente.


## 03/12 — recuperação comprovada do Atualizar e correção da publicação
Main consultada no commit `35e271698c39b9208032dd7e7dd826dd61090b88`. O alerta 06:07:38 foi superado: Atualizar 47083465554 e 47091559591 success (07:18 e 08:08 BRT); gate final e commit integral aprovados. Auditoria geral 08:08:07 ok (0 críticos/avisos), calendário 380/380 FINAL, 190/190 apostas, seis blocos, zero jogos sem estatísticas, AF 380/0, pré-jogo vazio válido. Bolão LAÉRCIO 446, Marco Lopes 436, Bob 400, Vilella 399. AF-Avaliação aguarda campeão da Copa do Brasil; histórico válido 153 snapshots, hash final 037d7c1f4f28e7fd458a54a787d9be6d2c5b68f7c58f2b3fcb5deaa5aad4268c. Não forçar desfecho continental. Pages 47084708984 success; 47092961369 falhou 0,3s após visibilidade REST do artifact 15711482389 (Found 0 artifact(s)); dados intactos. Barreira Pages reforçada com três leituras consecutivas do mesmo ID e carência de 15s, limite de 20 consultas, uma única implantação por run, sem repetir coleta/AF nem cancelar deployment. Trata mitigação de consistência eventual, não garantia contra indisponibilidade externa. Novo deploy automático por push; certificar seu resultado. Encerramento definitivo condicionado à publicação e resolução continental; sem desligar automações nesta etapa.
