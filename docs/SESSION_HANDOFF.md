# Handoff de sessão

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`.

## Retomada

Projeto LAERCIOREHEM/BRASILEIRAO2026ALMOCO, main. Último deploy anterior ao PMDG #8222 success; Worker 2.0.4, TV #1830, AF 1.3/2M; 370/380 jogos, 180/180 apurados, bloco final 20/30; auditoria geral ok. Consulte [CURRENT_STATE](CURRENT_STATE.md) para datas e referências. Não confundir com Fórmula do Gol.

PMDG-V1 branch docs/pmdg-v1 criada da baseline, [PR documental #1](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/pull/1) aberto. Commits anteriores: acf15be (contexto/regras/arquitetura), 0c0020e (governança/runbook). Primeira CI [46448893783](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46448893783) success no head f659356; 19 documentos/checklist e 52 links locais; revalidar CI do head atual. Não há autorização de merge ou deploy; main intocada. Antes do PMDG não havia outras branches/PRs/issues abertos observados.

## Próxima ação

Revalidar PR, CI, diff e main; obter autorização explícita para merge e resolver gatilho docs/** de Pages (ver [operação](OPERATIONAL_RULES.md)). Registrar SHA/PR/run e resultado. Depois, quando autorizado e após FINAL real da R38, certificar 380/380, bloco final, bolão anual e AF nas condições do modelo; investigar Pages separadamente. Nenhum SQL remoto, chamada paga, edição de dados, Worker ou deploy nesta sessão. Estado remoto de banco, quotas e health atual não certificado. Primeira validação documental offline aprovada; resultado do head final a confirmar no PR.

## Prompt para nova sessão

“Trabalhe exclusivamente em LAERCIOREHEM/BRASILEIRAO2026ALMOCO. Leia AGENTS.md, docs/CURRENT_STATE.md e docs/SESSION_HANDOFF.md. Revalide main, PRs e workflows; preserve regras, dados, custos e restrições. Não faça merge/deploy sem autorização. Atualize documentação impactada e registre evidências.”
