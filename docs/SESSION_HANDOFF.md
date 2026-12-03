# Handoff de sessão

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`.

## Retomada

Projeto LAERCIOREHEM/BRASILEIRAO2026ALMOCO, main. Último deploy anterior ao PMDG #8222 success; Worker 2.0.4, TV #1830, AF 1.3/2M; 370/380 jogos, 180/180 apurados, bloco final 20/30; auditoria geral ok. Consulte [CURRENT_STATE](CURRENT_STATE.md) para datas e referências. Não confundir com Fórmula do Gol.

PMDG-V1 branch docs/pmdg-v1 criada da baseline, [PR documental #1](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/pull/1) aberto. Commits anteriores: acf15be (contexto/regras/arquitetura), 0c0020e (governança/runbook). Primeira CI [46448893783](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46448893783) success no head f659356; 19 documentos/checklist e 52 links locais; revalidar CI do head atual. Não há autorização de merge ou deploy; main intocada. Antes do PMDG não havia outras branches/PRs/issues abertos observados.

## Próxima ação

Revalidar PR, CI, diff e main; obter autorização explícita para merge e resolver gatilho docs/** de Pages (ver [operação](OPERATIONAL_RULES.md)). Registrar SHA/PR/run e resultado. Depois, quando autorizado e após FINAL real da R38, certificar 380/380, bloco final, bolão anual e AF nas condições do modelo; investigar Pages separadamente. Nenhum SQL remoto, chamada paga, edição de dados, Worker ou deploy nesta sessão. Estado remoto de banco, quotas e health atual não certificado. Primeira validação documental offline aprovada; resultado do head final a confirmar no PR.

## Prompt para nova sessão

“Trabalhe exclusivamente em LAERCIOREHEM/BRASILEIRAO2026ALMOCO. Leia AGENTS.md, docs/CURRENT_STATE.md e docs/SESSION_HANDOFF.md. Revalide main, PRs e workflows; preserve regras, dados, custos e restrições. Não faça merge/deploy sem autorização. Atualize documentação impactada e registre evidências.”

## Checkpoint 02/12/2026 (substitui pendências anteriores do PMDG)

PR #1 integrada; main verificada em commit `a6931f46afa16e8421ed4402a542bd9d0eef8531`. Atualização 46918544573 e Pages 46919794018 success; auditoria ok 12:51:47 BRT. 370/380, 180/180, R38 prevista 21:30. Causa do alerta: regra fixa 48h durante intervalo sem partidas. Hotfix `fix/auditoria-frescor-por-agenda` preparado para CI/PR; não integrado/publicado sem autorização. Próxima ação: verificar CI, autorizar merge quando aplicável, deixar R38 operar normalmente; após FINAL real, certificar 380/380, 190/190 apurados desde R20, seis blocos completos, classificação anual e oito pagantes, AF/avaliação final, fichas, integridade e publicação pública. Só então propor manifesto de encerramento com hashes dos artefatos finais, bloqueio de novos cálculos/dispatches, Worker e workflows inativos conforme autorização, preservação de consulta histórica. Não desativar agora. Sem chamadas esportivas, SQL, e-mail real ou deploy adicional executados nesta intervenção.

## Checkpoint vigente — PR #2 integrada

PR #2 integrada com autorização explícita em 02/12/2026; merge `3085b81b286fada7c5ef7f75d16a684db7ac82ef`; HEAD de teste `6c774a41e48f70ff7e44d6b8bc1e9706e5c7373a`; CI [46920515273](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46920515273) com PMDG e regressões offline aprovadas. Regra de frescor confirmada na main. Pages automático [46922860539](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46922860539): success confirmado nos logs; publicação Pages concluída. Nenhum novo dispatch manual, coleta, SQL, consulta esportiva paga, e-mail ou alteração de Worker.

Deploy Pages acima concluído; não duplicar publicação. Após os FINAL reais da R38, validar 380/380, 190/190 apurados desde R20, 6 blocos completos, classificação anual e regras de oito pagantes, AF/avaliação final, fichas, auditorias e publicação; somente depois congelar artefatos com hashes, parar dispatches/rotinas dispensáveis e preservar o site para consulta até descontinuação. Autorização de 02/12 permite executar o necessário ao hotfix; não antecipa resultado, não autoriza inventar dados nem apagar o site antes da divulgação final. Sem trava de encerramento armada. Não desativar o Worker durante R38. Este checkpoint substitui a pendência de merge anterior.

Pages 46922860539/job 143609115201: success às 13:10:26 BRT, log Reported success!, etapa Deploy to GitHub Pages e registro do hash aprovados. Hash do pacote publicado: `2ae7892eb1d1d7c08309fe6b7d2f7bf4ca8a56868247ecd0bcb490ddd033bc59`; SHA256 do ZIP: `131eee64d7eb3418895cd198a68a0d910b380c70a8fc63aff9526330aa6d8256`. URL confirmada no log: https://brasileirao2026almoco.com.br/. Acesso independente ao JSON público não disponível (web retornou erro, ambiente local sem resolução DNS); não afirmar verificação visual ou end-to-end do domínio. Não repetir deploy por essa limitação.
Próxima intervenção exclusivamente após disponibilidade dos resultados finais reais, salvo incidente operacional. Nenhum agendamento ou encerramento automático criado nesta sessão.


## 03/12 — recuperação da publicação final
380 resultados, 20 clubes com 38 jogos, 190 apostas apuradas e seis blocos concluídos verificados no commit `89f277399d281f0448e9a8593d0a9c1c68eccd37`. Runs 47021106287 e 47023887849 falharam no validador pré-jogo (zero tratado como ausente). Hotfix aceita zero explícito, adiciona regressão e exibe situação definitiva do bolão em vez de projeções quando todos os clubes completam 38 jogos. Campeão LAÉRCIO 446, Marco Lopes 436; Bob Boneca 400, Vilella 399 no corte. Publicação Pages autorizada pelo usuário. Auditoria geral/AF ainda defasados, calendário post 371; não declarar congelamento integral. Preservar dados e histórico, sem novas simulações nesta correção.


## 03/12 — segunda correção de encerramento
Main observada no commit `4e3d64fe930462d7b3d81b644ad1f19d8026f97f`. Pages 47027594697 falhou exclusivamente na API interna de artefatos (Found 0 artifact(s) após upload/barreira REST). Atualizar 47071647786/job 144132345168 passou pelos geradores AF mas falhou no gate YAML final com o mesmo bug de zero tratado como ausente. Corrigidas quatro validações independentes de quantidade no workflow, mantendo rejeição de chaves ausentes e cobertura/hash. Nenhuma alteração de placares, palpites, modelo ou histórico. Publicação automática por push autorizada para recuperar site imediatamente; próxima execução normal do Atualizar precisa confirmar gate e materializar artefatos finais. Não repetir execução antiga com SHA defeituoso. Encerramento integral permanece condicionado à publicação e auditoria 380/380; não desativar prematuramente.


## 03/12 — recuperação comprovada do Atualizar e correção da publicação
Main consultada no commit `35e271698c39b9208032dd7e7dd826dd61090b88`. O alerta 06:07:38 foi superado: Atualizar 47083465554 e 47091559591 success (07:18 e 08:08 BRT); gate final e commit integral aprovados. Auditoria geral 08:08:07 ok (0 críticos/avisos), calendário 380/380 FINAL, 190/190 apostas, seis blocos, zero jogos sem estatísticas, AF 380/0, pré-jogo vazio válido. Bolão LAÉRCIO 446, Marco Lopes 436, Bob 400, Vilella 399. AF-Avaliação aguarda campeão da Copa do Brasil; histórico válido 153 snapshots, hash final 037d7c1f4f28e7fd458a54a787d9be6d2c5b68f7c58f2b3fcb5deaa5aad4268c. Não forçar desfecho continental. Pages 47084708984 success; 47092961369 falhou 0,3s após visibilidade REST do artifact 15711482389 (Found 0 artifact(s)); dados intactos. Barreira Pages reforçada com três leituras consecutivas do mesmo ID e carência de 15s, limite de 20 consultas, uma única implantação por run, sem repetir coleta/AF nem cancelar deployment. Trata mitigação de consistência eventual, não garantia contra indisponibilidade externa. Novo deploy automático por push; certificar seu resultado. Encerramento definitivo condicionado à publicação e resolução continental; sem desligar automações nesta etapa.
