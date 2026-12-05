# Regras para agentes (Claude, Codex, Cursor, Kilo)

## Changelog

O `CHANGELOG.md` é onde o time e os agentes veem o que mudou neste repositório.

1. Toda mudança que entra em `main` ganha uma linha no `CHANGELOG.md`, no mesmo PR ou commit da mudança.
2. Formato: sob o título da data (`## AAAA-MM-DD`, a mais nova em cima), uma linha por mudança dizendo, em português, o que muda para quem usa ou para o time, com o link do PR (ou o hash do commit, quando não houver PR). Teste e refatoração sem efeito visível podem ficar de fora.
3. No início de uma tarefa: rodar `git fetch`, avisar se a cópia local estiver atrás do GitHub, ler as últimas entradas do `CHANGELOG.md` e comparar com o `git log` da branch principal. Commit sem entrada (feito por fora) ganha a entrada que falta no próximo PR.

## Publicação

Merge na `main` não publica o site: o workflow de deploy pula os passos de AWS enquanto o repositório não tiver os secrets `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET` e `CF_DISTRIBUTION_ID`. Até lá, publicar com `scripts/deploy-s3.sh`. Na entrada do changelog, diga se a mudança já está no ar.
