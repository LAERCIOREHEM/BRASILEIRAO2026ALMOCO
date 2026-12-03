# Pendências e débitos

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Revalidar main antes de agir.

| ID | Estado/prioridade | Evidência e ação |
|---|---|---|
| K01 | Alta, Pages intermitente | #8213/#8217 falharam 29/11; sucessos posteriores. 26–27/11 logs mostraram Found 0 artifact(s) mesmo após REST; serviço interno diverge potencialmente. Logs dos dois runs de 29/11 não inspecionados. |
| K02 | Média, TV | 16/16 na janela, 4 preservados, 2 fontes falharam. Cobertura não prova reconfirmação dos canais. |
| K03 | Esperado | 370/380; bloco final 20/30, AF coletando histórico. Não fechar prematuramente. |
| K04 | Média, docs históricos | CONTEXTO/DOCUMENTACAO desatualizados, contexto.md vazio e conflito de caixa Windows; Worker README 2.0.1 vs package 2.0.4. Preservar acervo. |
| K05 | Média, segurança | repo público; docs antigos mencionam token admin no navegador; estado remoto RLS, políticas, credenciais não certificado. Revisão separada. |
| K06 | Média, deploy docs | docs/** dispara Pages após merge; decisão explícita necessária. |
| K07 | Baixa | config AF versão de execução 0.5 e versao_modelo 1.3; não confundir. |
| K08 | Não verificado | histórico integral, quotas/custos, banco remoto, regras completas de Copa/desempate anual e deploy privado não recuperados integralmente. |

Não marcar resolvido sem evidência nova. Registrar responsável/PR quando autorizado.

- K09 (02/12): falso crítico de idade >48h durante intervalo esportivo; atualização 46918544573 recuperou frescor, hotfix `fix/auditoria-frescor-por-agenda` pendente de CI/merge. K03 permanece esperado até R38 real. K06 permanece aplicável a merges com docs. Encerramento definitivo não armado; certificação final e autorização necessárias.

- K09 — correção integrada em 02/12 (PR #2, 3085b81b286fada7c5ef7f75d16a684db7ac82ef, regressões aprovadas 46920515273). Publicação [46922860539](https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/46922860539) success confirmada em logs; observar próximas execuções normais. Não requer nova coleta manual. A trava de encerramento definitivo permanece pendente de dados finais e certificação.


## 03/12 — recuperação comprovada do Atualizar e correção da publicação
Main consultada no commit `35e271698c39b9208032dd7e7dd826dd61090b88`. O alerta 06:07:38 foi superado: Atualizar 47083465554 e 47091559591 success (07:18 e 08:08 BRT); gate final e commit integral aprovados. Auditoria geral 08:08:07 ok (0 críticos/avisos), calendário 380/380 FINAL, 190/190 apostas, seis blocos, zero jogos sem estatísticas, AF 380/0, pré-jogo vazio válido. Bolão LAÉRCIO 446, Marco Lopes 436, Bob 400, Vilella 399. AF-Avaliação aguarda campeão da Copa do Brasil; histórico válido 153 snapshots, hash final 037d7c1f4f28e7fd458a54a787d9be6d2c5b68f7c58f2b3fcb5deaa5aad4268c. Não forçar desfecho continental. Pages 47084708984 success; 47092961369 falhou 0,3s após visibilidade REST do artifact 15711482389 (Found 0 artifact(s)); dados intactos. Barreira Pages reforçada com três leituras consecutivas do mesmo ID e carência de 15s, limite de 20 consultas, uma única implantação por run, sem repetir coleta/AF nem cancelar deployment. Trata mitigação de consistência eventual, não garantia contra indisponibilidade externa. Novo deploy automático por push; certificar seu resultado. Encerramento definitivo condicionado à publicação e resolução continental; sem desligar automações nesta etapa.
