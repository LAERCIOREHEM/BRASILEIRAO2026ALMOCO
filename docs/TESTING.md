# Testes e critérios de aceite

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Revalidar main antes de agir.

## Offline primeiro

PMDG: `python .github/scripts/validate_pmdg.py` stdlib; CI PR documental, sem secrets, rede esportiva ou deploy. Verifica presença, links locais, baseline e heurística de credenciais; não garante veracidade sozinho. Worker: `cd cloudflare/orchestrator-br-almoco && npm run validate` (Node 22, syntax/node:test mocks). Python: py_compile; conferir flags de cada script, por exemplo `python fontes_brasileirao.py --selftest`, `python scripts/atualizar_transmissoes_tv_brasileirao.py --selftest`, `python scripts/gerar_auditoria_geral.py --self-test`. JSON: parse + semântica (380/38/20, IDs, rodadas, tabela, resultados, AF, apuração, fichas, TV).

Regressões por impacto: FINAL explícito vs live antigo; scoreboard in + summary post; ledger e nova evidência; writer ativo/rate limit; R21 adiado/ID alternativo; elegibilidade 30/30 e exceção; empate não exato 2; sobra de cartão não migra clube; quarentena expira; AF defasado recupera; TV coberta mas velha aciona TV; Pages não repete coleta; mobile/desktop.

Homologação: fixar SHA, testar offline, CI/logs e diff, merge/deploy apenas autorizados, verificar step real e artifact/hash/health, smoke test domínio e mobile, auditar dados/alertas. Modelo: hashes, somas, cobertura, partição 380, avaliação só após desfechos. Não afirmar certificação se CI não executou. PMDG não executa modelo, coleta, SQL, e-mail nem deploy real.
