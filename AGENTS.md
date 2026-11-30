# AGENTS.md — protocolo permanente PMDG-V1

Escopo: LAERCIOREHEM/BRASILEIRAO2026ALMOCO. Leia [índice](docs/README.md). Código/configuração/logs atuais comprovam implementação; decisões explícitas comprovam intenção; história não é prova de publicação. Não confundir projetos.

## Antes

1. Identificar main/HEAD, branches, PRs, issues, workflows, runs e deploys relevantes.
2. Ler [CURRENT_STATE](docs/CURRENT_STATE.md), [SESSION_HANDOFF](docs/SESSION_HANDOFF.md), [OPERATIONAL_RULES](docs/OPERATIONAL_RULES.md) e docs pertinentes.
3. Identificar autorização vigente, custo, riscos, dependências, regressões e critérios de aceite.
4. Não repetir implementação concluída nem presumir atualidade do histórico. Classificar fatos verificados, históricos, propostos e não verificados. Divergências são pendências, não licença para alterar produção.

## Durante

1. Preservar funcionalidades, arquitetura, regras, dados, mobile/desktop. Branch/PR e escopo mínimo.
2. Controlar custos/chamadas; preferir testes offline e coleta incremental. Não compartilhar secrets entre projetos, registrar valores ou dados pessoais. APIs pagas, SQL remoto, e-mails reais exigem autorização adequada.
3. Testar proporcionalmente; registrar decisões em DECISIONS; não inventar dados, relaxar auditoria ou silenciar falha persistente. Preservar snapshot, idempotência e controles de escrita.
4. Respeitar autorização de merge/deploy/publicação/Worker; docs/** pode disparar Pages após merge. Não reutilizar autorização antiga indiscriminadamente.

## Após

1. Atualizar docs impactados, sempre CURRENT_STATE e SESSION_HANDOFF, CHANGELOG quando aplicável; DECISIONS/KNOWN_ISSUES conforme impacto.
2. Registrar commits/PRs/workflows, testes, datas, limitações e riscos; distinguir implementação, homologação, merge, publicação e verificação real.
3. Registrar pendências, próxima ação, restrições temporárias e autorização vigente.
4. Rodar `python .github/scripts/validate_pmdg.py` e revisar checklist PR; não transformar docs em cron operacional.

Leia [SECURITY](docs/SECURITY.md), [TESTING](docs/TESTING.md), [RUNBOOK](docs/RUNBOOK.md). Histórico preservado, subordinado à documentação canônica. Nenhuma credencial ou dado pessoal desnecessário em docs/PR.
