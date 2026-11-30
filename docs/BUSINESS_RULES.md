# Regras de negócio e metodologia

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Estado datado: revalidar main antes de agir.

## Bolão anual

Seis clubes (coração + cinco), pontos reais somados, +12 posição exata coração, +9 por posição exata dos demais, +6 se clube escolhido para cair terminar 17–20. Regra histórica 2026: oito últimos entre 16 pagam almoço final; conferir dataset/corte vigente. Chance recalcula pontuação por universo. Não confundir chance com posição corrente. Desempate anual completo requer conferir código antes de alteração. Fontes: index.html, participantes-bolao-classificacao.json, probabilidades-bolao.json.

## Apostas de placar

5 exato; 3 vencedor e saldo (não empate); 2 resultado V/E/D inclusive empate não exato; 0 erro. Desempate pontos, cravadas, saldos, resultados, menos erros, nome. Aproveitamento = pontos/(5 × jogos apurados) ×100. R20 histórica; blocos 21–23,24–26,27–29,30–32,33–35,36–38 independentes. Abrem 7 dias antes, fecham 60min antes primeiro jogo conforme config; janela padrão histórica quinta 00:00–sábado 10:00 BRT. Exigir 30/30 confrontos canônicos tempestivos e comprovante elegível; não reabrir/estender após primeiro palpite; adiado no bloco original; seguinte abre independente; concluir só 30/30. Email único abertura/conclusão. Sigilo de não publicados. Exceção histórica MEC no bloco 21–23: 25 existentes elegíveis, jamais fabricar 5. Prazo congelado 29/07/2026 21:30 UTC (18:30 BRT) separado de fechamento operacional submetido à constraint. Fonte SQL HOTFIX_20260917_elegibilidade_blocos.sql, apostas-config e apuracao schema4; banco remoto não verificado.

## AF-Previsão 1.3

Poisson log-linear MAP bayesiano, priors gaussianos/partial pooling: log(lambda casa)=mu+mando+ataque_i−defesa_j; log(lambda fora)=mu+ataque_j−defesa_i. Base 2023–25 (1140 partidas) e jogos 2026 concluídos; meia-vida 365 dias, prior 0,4, semente 20260717, 2M universos. Backtest temporal sem odds/vazamento, Log Loss 0,5/Brier 0,3/RPS 0,2; Dixon-Coles rho=0 produção, 0,08 sensibilidade; sem AF-Score por histórico não homogêneo. Forma recente EWMA de resíduos log ataque/defesa, 12 jogos, alpha 0,18, peso 8%, mínimo 6, confiança plena 12, limites componente 6%/taxa 10%. Config vigente prevalece.

Integrar Copa do Brasil, Libertadores, Sul-Americana: 5 vagas-base (4 diretas +1 preliminar), Copa campeão/vice, títulos continentais e repasses; 6 Sul-Americana, 4 rebaixados. Vias exclusivas; não hardcodar regulamento futuro. Zero ocorrências não é impossibilidade: residual <0,1%; certeza só com prova matemática. Distribuições/percentis e histórico SHA-256 encadeado por estado esportivo. Recuperar AF defasado, não recalcular por relógio. Avaliação final: 20 clubes×38, posições 1–20, copas resolvidas conforme código, cadeia íntegra; mínimo 5 snapshots sem alerta amostral. MAE/RMSE/RPS/acerto de posição, viés pontos, Brier/Log Loss/calibração eventos; separar versões. Ver [Execução 2](af-previsao-execucao-2.md), [2.5](af-previsao-execucao-2-5.md), [4](af-previsao-execucao-4.md), [5](af-previsao-execucao-5.md).

FINAL exige evidência explícita post/completed, não idade; safety autoriza consulta, não placar. Fichas contraditórias: preservar anterior íntegra ou isolar categoria nominal em FINAL recente até 8h de kickoff; persistência crítica. Não inventar eventos/canais.
