# Histórico de mudanças

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Revalidar main antes de agir.

Histórico seletivo; não substitui Git log. Datas BRT; versão AF e Worker não são versão global do site.

| Data | Entrega | Evidência |
|---|---|---|
| 05/07 | Brasileirão v2, ESPN, visual | docs históricos |
| 17–18/07 | AF Execuções 1,2,2.5,4,5: base, backtest, MC, copas, forma, histórico/avaliação | relatórios AF/config |
| 18/07 | Execuções 6–8, fallback, mídia, mobile/menu/clubes | relatórios preservados |
| jul–set | Apostas, ligas, blocos, ranking, desafios, e-mails | SQL exec10–22 e scripts |
| 17/09 | elegibilidade R21–23, prazo congelado | SQL HOTFIX_20260917 |
| 03–06/10 | storms Pages/Actions; Worker 2.0.1/2.0.2 e ledger FINAL | Worker README/código e histórico |
| 24/10 | FINAL explícito | [8ea3b68](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/commit/8ea3b68cdc2793a12ac88e9f5000741a90ce43d7) |
| 15/11 | Worker 2.0.3, recuperação R21 e agenda R35–38 | 6af196c/d3210c, runs históricos 43716923071/43716979144/43717350388 |
| 21/11 | barreira REST artefato Pages | 1cfe937, recorrência posterior |
| 27–28/11 | Post-FINAL Statistical Integrity & Alert Reliability | [d6d46ed](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/commit/d6d46ed6f3cb17e3ec32757ccff0e83b057b368e), #2770/#8208 |
| 28/11 | TV recheck e roteamento, Worker 2.0.4 | [b3d0694](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/commit/b3d0694d0acef48784029aa2f423c3d701aad766), #23/#1830 |
| 30/11 | PMDG-V1 | branch docs/pmdg-v1, [PR #1](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/pull/1), primeira CI 46448893783 success; sem merge |

Histórico antigo não foi todo revalidado em logs. Atualizar com escopo, commit/PR, teste, publicação e pendências.

- 30/11: PMDG-V1 integrado pela PR #1, merge 3cd9888f47d214c4e6a741367b31cabcb06c054a, CI 46449077578 success.
- 02/12: hotfix de frescor por agenda em `fix/auditoria-frescor-por-agenda`, testes offline adicionados à CI existente; não integrado nem publicado. Incidente recuperado operacionalmente nos runs 46918544573 e 46919794018, auditoria 0 críticos/avisos.

- 02/12: PR #2 integrada no merge 3085b81b286fada7c5ef7f75d16a684db7ac82ef, CI 46920515273 aprovada; publicação automática [46922860539](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46922860539) success. Operação R38 preservada. Encerramento ainda condicionado à certificação.

- 02/12: Pages 46922860539 success; confirmação do deploy e hash do pacote às 13:10 BRT. Sem novo deploy documental. Verificação independente do domínio indisponível.


## 03/12 — recuperação da publicação final
380 resultados, 20 clubes com 38 jogos, 190 apostas apuradas e seis blocos concluídos verificados no commit `89f277399d281f0448e9a8593d0a9c1c68eccd37`. Runs 47021106287 e 47023887849 falharam no validador pré-jogo (zero tratado como ausente). Hotfix aceita zero explícito, adiciona regressão e exibe situação definitiva do bolão em vez de projeções quando todos os clubes completam 38 jogos. Campeão LAÉRCIO 446, Marco Lopes 436; Bob Boneca 400, Vilella 399 no corte. Publicação Pages autorizada pelo usuário. Auditoria geral/AF ainda defasados, calendário post 371; não declarar congelamento integral. Preservar dados e histórico, sem novas simulações nesta correção.


## 03/12 — segunda correção de encerramento
Main observada no commit `4e3d64fe930462d7b3d81b644ad1f19d8026f97f`. Pages 47027594697 falhou exclusivamente na API interna de artefatos (Found 0 artifact(s) após upload/barreira REST). Atualizar 47071647786/job 144132345168 passou pelos geradores AF mas falhou no gate YAML final com o mesmo bug de zero tratado como ausente. Corrigidas quatro validações independentes de quantidade no workflow, mantendo rejeição de chaves ausentes e cobertura/hash. Nenhuma alteração de placares, palpites, modelo ou histórico. Publicação automática por push autorizada para recuperar site imediatamente; próxima execução normal do Atualizar precisa confirmar gate e materializar artefatos finais. Não repetir execução antiga com SHA defeituoso. Encerramento integral permanece condicionado à publicação e auditoria 380/380; não desativar prematuramente.


## 03/12 — recuperação comprovada do Atualizar e correção da publicação
Main consultada no commit `35e271698c39b9208032dd7e7dd826dd61090b88`. O alerta 06:07:38 foi superado: Atualizar 47083465554 e 47091559591 success (07:18 e 08:08 BRT); gate final e commit integral aprovados. Auditoria geral 08:08:07 ok (0 críticos/avisos), calendário 380/380 FINAL, 190/190 apostas, seis blocos, zero jogos sem estatísticas, AF 380/0, pré-jogo vazio válido. Bolão LAÉRCIO 446, Marco Lopes 436, Bob 400, Vilella 399. AF-Avaliação aguarda campeão da Copa do Brasil; histórico válido 153 snapshots, hash final 037d7c1f4f28e7fd458a54a787d9be6d2c5b68f7c58f2b3fcb5deaa5aad4268c. Não forçar desfecho continental. Pages 47084708984 success; 47092961369 falhou 0,3s após visibilidade REST do artifact 15711482389 (Found 0 artifact(s)); dados intactos. Barreira Pages reforçada com três leituras consecutivas do mesmo ID e carência de 15s, limite de 20 consultas, uma única implantação por run, sem repetir coleta/AF nem cancelar deployment. Trata mitigação de consistência eventual, não garantia contra indisponibilidade externa. Novo deploy automático por push; certificar seu resultado. Encerramento definitivo condicionado à publicação e resolução continental; sem desligar automações nesta etapa.
