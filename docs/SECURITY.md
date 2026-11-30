# Segurança e privacidade

> PMDG-V1 — baseline de 30/11/2026, commit `f1b771a69b1a987f7616b6f498d4331c85ec3467`. Revalidar main antes de agir.

Repo público: nunca registrar senhas, tokens, valores de secrets, dumps, dados pessoais desnecessários, listas de membros, aniversários ou palpites individuais. Nomes de variáveis permitidos. Não copiar logs com credenciais.

- Supabase Auth/RLS/RPC são fronteira de acesso; SQL versionado não prova aplicação. Service role somente servidor/Actions, nunca JS. Menor privilégio; verificar admin/ligas antes de mudança.
- GitHub PAT e Cloudflare segregados de outros projetos; configurar por Settings > Secrets and variables > Actions e Worker secrets. Não solicitar valores em conversa/PR. Rotacionar/revogar exposição confirmada com autorização e continuidade.
- Resend remetente operacional avisos@brasileirao2026almoco.com.br, não TUPAL. Destinatários privados. Dedupe; não testar enviando e-mail real sem autorização.
- Respeitar fontes e direitos das marcas/escudos, identidade independente. Sigilo de palpites antes da publicação.
- Docs antigos mencionam token admin em localStorage; histórico, não recomendação. Verificar estado vigente e propor migração segura separadamente. Repositório/Pages podem expor docs.

PR mínimo, revisão de diff/logs e CI documental contents: read sem secrets. Auditoria de segurança remota não certificada. Ver [integrações](API_INTEGRATIONS.md).
