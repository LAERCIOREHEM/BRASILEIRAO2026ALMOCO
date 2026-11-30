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
