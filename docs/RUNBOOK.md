# Runbook operacional

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Revalidar main antes de agir.

## Somente leitura

`gh run list -R LAERCIOREHEM/BRASILEIRAO2026ALMOCO --limit 20`; `gh run view RUN_ID -R LAERCIOREHEM/BRASILEIRAO2026ALMOCO --log-failed`. Comparar main, SHA, conclusão, step de deploy vs skip, dados/auditorias. Worker health https://brasileirao-almoco-orchestrator.laercio-caixa.workers.dev/health e /status conforme autorização. Não copiar secrets.

## Pós-FINAL

Confirmar event_id, rodada, kickoff e post/completed; localizar etapa (coleta, apuração, AF, derivados, Pages). Preservar snapshot. Se essencial já publicado, recuperar somente derivado necessário. Ficha contraditória recente: quarentena explícita; vencida exige investigação. Com autorização, workflow incremental event_ids ou especializado; nunca coleta completa/forcar_af por padrão. Validar ranking e publicação.

## Storm / quota

Checar ledger, assinatura, writer busy, recent decisions e backoff. Contenção autorizada: deploy Worker mode=shadow e validar health real (propagação pode atrasar). Se falha e storm persiste, desabilitar Atualizar temporariamente com autorização; checar fila. Não apagar runs em massa. Restaurar após testes shadow, reabilitar atualização e active autorizado; conferir versão e ausência de repetição. Um ciclo verde não prova ausência de loop.

## Pages

Checar upload, REST artifact, listagem interna deploy-pages, HTTP/rate limit/fila. Não recolher esporte por falha de publicação. Deploy isolado autorizado após causa/quotas; limpeza manual limitada só se comprovada; conferir hash/site.

## TV

Ver dados-br/auditoria-transmissoes-tv.json (idade, cobertura, fontes), não só mapa. Workflow buscar-transmissoes-aovivo-brasileirao.yml modo tv, não aovivo/YouTube sem razão. 24h recheck e 3h crítico; auditoria geral. Preservar evidência, não inventar canais.

## Rotinas

sincronizar-blocos-apostas.yml (abertura/conclusão), apurar-brasileirao.yml, atualizar-brasileirao.yml, deploy.yml, deploy-orchestrator-br-almoco.yml, auditar-af-previsao*.yml, auditoria IA/apostas, desafios/aniversários dedicados. Conferir inputs, autorização e impacto antes de dispatch. SQL remoto não autorizado por docs. Registrar incidente, causa, evidência e follow-up no handoff.
