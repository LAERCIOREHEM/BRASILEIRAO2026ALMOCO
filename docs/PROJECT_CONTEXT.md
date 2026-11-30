# Contexto permanente

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Estado datado: revalidar main antes de agir.

Identidade pública: Brasileirão 2026 — Almoço de Sexta; recreativo entre amigos, sem apostas financeiras. Não confundir com Fórmula do Gol, TUPAL ou outros projetos; credenciais e serviços isolados. Dois módulos distintos: bolão de classificação anual e apostas por placar em blocos. Desafios na Mesa recreativos; Copa 2026 independente. Prioridades: FINAL rápido e confiável, apuração, ranking, AF auditável, baixo custo e autonomia.

Interface PT-BR, Brasília, escudos e nomes canônicos, Jogos/Tabela/Resultados/Estatísticas/Clubes/Museu/Aniversariantes/Copa; Bolão e Apostas respeitam autenticação/permissões. Não confundir esconder menu com controle de acesso. Preferências históricas: densidade, sem introduções redundantes, menu suspenso/responsivo, filtros e navegação; posição/participante fixos na tabela anual, demais colunas roláveis. Não reintroduzir branding TUPAL.

Requisitos: preservar snapshot íntegro; serializar escrita; idempotência; custo controlado; compatibilidade mobile/desktop; não replicar dados pessoais de membros/palpites em docs. Código e SQL versionado não provam configuração remota. Ver [regras](BUSINESS_RULES.md) e [estado](CURRENT_STATE.md).
