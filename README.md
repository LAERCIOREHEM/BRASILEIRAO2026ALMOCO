# Brasileirão 2026 — Almoço de Sexta

Site independente, informativo, recreativo e sem fins lucrativos. Acompanha jogos, tabela, resultados, estatísticas, AF-Previsão, palpites e bolão; Copa 2026 é módulo independente. Não é plataforma de apostas financeiras nem afiliado à CBF, ESPN ou clubes.

Produção: https://brasileirao2026almoco.com.br/ | Repositório: LAERCIOREHEM/BRASILEIRAO2026ALMOCO | main.

Leia [AGENTS](AGENTS.md), [índice documental](docs/README.md), [estado atual](docs/CURRENT_STATE.md) e [handoff](docs/SESSION_HANDOFF.md). Front-end estático GitHub Pages, JSONs, Python/GitHub Actions, Supabase, Cloudflare Worker. Python 3.12 e Node 22 no CI. Para interface local: `python -m http.server 8000` na raiz; autenticação/dados dinâmicos podem depender de serviços externos. Use branch/PR e testes offline. Não execute coletores, SQL, merge ou deploy sem autorização adequada; docs/** pode acionar Pages após merge. Consulte [regras operacionais](docs/OPERATIONAL_RULES.md).
