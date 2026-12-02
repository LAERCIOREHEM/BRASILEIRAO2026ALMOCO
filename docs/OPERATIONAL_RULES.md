# Regras operacionais

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Revalidar main antes de agir.

- Inspecionar main, PRs/issues/workflows e estado. Não reabrir tarefa concluída. Branch/PR por padrão; merge, publicação, Worker, SQL remoto, e-mail real e consumo pago exigem autorização compatível. Autorização histórica não vale indefinidamente.
- PMDG: apenas branch/commit/PR e CI offline; não tocar dados, secrets, Supabase, Cloudflare ou produção. Nenhuma chamada esportiva paga.
- Não disparar Atualizar por falha exclusiva de Pages/TV ou simples idade do snapshot; preservar grupo repo-write-main e Pages cancel-in-progress false; não limpar deployments/runs indiscriminadamente.
- Worker cron 1 min não significa GitHub 1 min. FINAL T+88, safety T+110 autoriza consulta; confirmar summary se scoreboard non-post; ledger e guard 15 min; 403/429 backoff 60 min; AF divergência idêntica 120 min; TV 3h crítico/24h/48h, cobertura plena 24h. Verificar valores atuais no código. Active após autorização/verificação; shadow para contenção. Writer ativo impede duplicatas.
- AO VIVO, públicos, melhores momentos, elencos e fair play fora do escopo automático do Worker. Rotinas especializadas preservadas. Não usar YouTube em modo TV.
- Pages: um deploy por run, hash, upload, visibilidade artifact, publicação, registro hash; alerta 6h. Dados preservados se publicação falha. Não mascarar crítico persistente.

## Atenção ao merge documental

No baseline deploy.yml inclui docs/** no push main e copia docs ao _site. Merge documental pode disparar Pages. Não alterar trigger/pacote silenciosamente: antes do merge obter decisão explícita para aceitar publicação automática ou autorizar ajuste isolado de política de deploy, verificando seus próprios gatilhos. Nenhum deploy na branch PMDG. Repositório é público; não confiar em ausência de menu para privacidade.

## Certificação

Separar código, CI, merge, deploy, health e conteúdo observado. Registrar SHA/run/horário, riscos, limitações e autorização. Não declarar sucesso com run pendente; não renovar timestamps por coleta desnecessária.

## Frescor por agenda e encerramento (decisão 02/12)

Hotfix em PR: idade 30/48h permanece aplicável salvo intervalo esportivo comprovado e snapshot saudável; exceção expira no kickoff, sem novos dispatches por idade. Não relaxar outras auditorias. Não aplicar trava final antes de 380/380, 190/190 desde R20, seis blocos completos, bolão anual definitivo, AF/avaliação final, estatísticas, auditoria íntegra e verificação pública. Após certificação e autorização, registrar manifesto com hashes dos artefatos finais, impedir novos cálculos e dispatches, desativar rotinas dispensáveis e preservar consulta histórica. Não descontinuar site nem desligar Worker nesta etapa.

- 02/12: decisão de frescor integrada à main pela PR #2 (3085b81b286fada7c5ef7f75d16a684db7ac82ef); CI 46920515273 aprovada. Documentação pós-merge com `[skip ci]` para não duplicar a publicação automática do hotfix. Não confundir essa correção com autorização para desligar a operação antes da conclusão real da temporada.
