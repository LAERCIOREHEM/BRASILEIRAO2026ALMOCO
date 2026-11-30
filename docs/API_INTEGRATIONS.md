# Integrações, quotas e custos

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Revalidar main antes de agir.

| Serviço | Uso/política |
|---|---|
| ESPN pública | bra.1 standings/scoreboard/summary, copas/detalhes; principal; ranges adaptativos em 400, incremental/event_id; sem SLA presumido |
| CBF | agenda oficial, confirmação, transmissão; fallback auditado; timeout não inventa resultado |
| GE/Globo | agenda, guias e mídia; filtro estrito, evidência por jogo |
| API-Football | fallback opcional; não consumir sem necessidade/autorização e quota confirmada |
| YouTube | players/highlights quando aplicável; verificar quota; evitar em TV |
| Supabase | Auth/RPC/RLS, palpites, ligas/desafios; verificar schema remoto antes de SQL |
| Resend | e-mails operacionais/dedupe; destinatário privado, remetente do projeto |
| GitHub Actions/Pages | clone raso, hash, escrita serial, quotas de instalação e artifacts |
| Cloudflare Worker/DO | cron leve, estado/dispatch; credenciais exclusivas, cooldown/backoff |

Plano, gasto e saldo de quotas não verificados. Não confundir PAT pessoal e GITHUB_TOKEN/instalação. Incidente 03/10: 403 rate limit após storm; não fazer varredura normal de deployments. 2M simulações são computação, não chamadas externas. Antes de execução onerosa registrar objetivo, estimativa, limite, fallback e parada. Preferir fixtures/offline. Nomes de secrets/variáveis observados: API_FOOTBALL_KEY, API_FOOTBALL_LEAGUE_ID, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, EMAIL_DESTINO, EMAIL_REMETENTE, YOUTUBE_API_KEY, BR_ALMOCO_CF_API_TOKEN, BR_ALMOCO_CF_ACCOUNT_ID, BR_ALMOCO_ORCHESTRATOR_GITHUB_TOKEN. Nenhum valor. Ver [segurança](SECURITY.md).
