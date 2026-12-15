# Regras para agentes (Claude, Codex, Cursor, Kilo)

## Changelog

O `CHANGELOG.md` é onde o time e os agentes veem o que mudou neste repositório.

1. Toda mudança que entra em `main` ganha uma linha no `CHANGELOG.md`, no mesmo PR ou commit da mudança.
2. Formato: sob o título da data (`## AAAA-MM-DD`, a mais nova em cima), uma linha por mudança dizendo, em português, o que muda para quem usa ou para o time, com o link do PR (ou o hash do commit, quando não houver PR). Teste e refatoração sem efeito visível podem ficar de fora.
3. No início de uma tarefa: rodar `git fetch`, avisar se a cópia local estiver atrás do GitHub, ler as últimas entradas do `CHANGELOG.md` e comparar com o `git log` da branch principal. Commit sem entrada (feito por fora) ganha a entrada que falta no próximo PR.

## Publicação

Merge na `main` publica multazero.co em cerca de 2 minutos, pelo AWS Amplify (webhook do repositório). O workflow `.github/workflows/deploy.yml` só faz o build: os passos de S3 e CloudFront ficam pulados porque o repositório não tem os secrets da AWS.

A home (`/`) não sai deste repositório desde 15/12/2026: o Amplify repassa `/` e `/lp` para a LP (`Arven-Company/multazero-lp`, na Vercel), e mudança na home se faz lá. O `index.html` da raiz fica só como versão anterior. Este repositório segue publicando o blog, `/institucional/`, `/planos/`, `/termos/`, `/privacidade/`, `robots.txt`, `sitemap.xml` e `llms.txt`.
