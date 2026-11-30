# Arquitetura

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Estado datado: revalidar main antes de agir.

| Camada | Componentes |
|---|---|
| Interface | index.html, páginas HTML, js/br-*.js, css, img, GitHub Pages/CNAME |
| Essencial | atualizar_espn.py, fontes_brasileirao.py; tabela.json, jogos.json, resultados.json, espn_eventos.json |
| Agenda | dados-br/calendario-completo.json, ajustes-calendario.json, resultados-manuais.json; auditorias |
| Apostas | supabase/ SQL, js/br-apostas.js, br-pontuacao.js, scripts/apurar_rodada.py, sincronizar_blocos_apostas.py, apuracao/ranking-apostas |
| AF | gerar_probabilidades_brasileirao.py, af_previsao_*.py, avaliar_af_previsao.py, gerar_probabilidades_jogos.py; probabilidades, bolão, histórico |
| Derivados | buscar_detalhes_jogos_brasileirao.py, gerar_estatisticas_brasileirao.py, gerar_estatisticas_competicao_brasileirao.py |
| TV/mídia | atualizar_transmissoes_tv_brasileirao.py, buscar_transmissoes_aovivo_brasileirao.py, buscar_melhores_momentos_getv.py |
| Orquestração | cloudflare/orchestrator-br-almoco/src/index.js, Durable Object, Wrangler, cron 1 min |
| Saúde | gerenciar_status_brasileirao.py, gerar_auditoria_geral.py, Resend |
| Copa | copa2026/ independente |

ESPN standings/scoreboard/summary + CBF/fallback auditado → validação → snapshot essencial, resultado/apuração conjunta quando válida → derivados/AF → auditorias → commit serializado → Pages. Resultado pode ser publicado com dívida explícita de apuração se Supabase falhar, nunca declarar ranking íntegro indevidamente. Front-end pode ler main diretamente. TV tem workflow e auditoria próprios. Auth/RLS/RPC são fronteira do banco.

Worker decide por FINAL, mudança de agenda, recuperação de fonte, divergência AF/apuração, bloco ou TV. Active/shadow, cooldown, ledger por evidência, backoff e writer ativo. Wrangler default shadow não prova modo implantado. Orquestrador Python legado permanece; não ativar em paralelo sem verificar topologia. Usar event_id e fallback confronto canônico/rodada/mandante/visitante; preservar rodada original de adiado. 380 partidas, 38 rodadas, 20 clubes, 190 pares ida/volta.
