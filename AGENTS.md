# Regras para agentes (Claude, Codex, Cursor, Kilo)

## Changelog

O `CHANGELOG.md` é onde o time e os agentes veem o que mudou neste repositório.

1. Toda mudança que entra em `main` ganha uma linha no `CHANGELOG.md`, no mesmo PR ou commit da mudança.
2. Formato: sob o título da data (`## AAAA-MM-DD`, a mais nova em cima), uma linha por mudança dizendo, em português, o que muda para quem usa ou para o time, com o link do PR (ou o hash do commit, quando não houver PR). Teste e refatoração sem efeito visível podem ficar de fora.
3. No início de uma tarefa: rodar `git fetch`, avisar se a cópia local estiver atrás do GitHub, ler as últimas entradas do `CHANGELOG.md` e comparar com o `git log` da branch principal. Commit sem entrada (feito por fora) ganha a entrada que falta no próximo PR.

## Publicação

Merge na `main` publica multazero.co em cerca de 2 minutos, pelo AWS Amplify (webhook do repositório). O workflow `.github/workflows/deploy.yml` só faz o build: os passos de S3 e CloudFront ficam pulados porque o repositório não tem os secrets da AWS.

## Home e LP

A home (`index.html`) nasceu da LP de campanhas (`Arven-Company/multazero-lp`, servida em multazero.co/lp pela Vercel), mas é outra página: o site institucional tem conteúdo próprio (Quem somos, seção do blog preenchida no build por `scripts/inject-blog-teasers.mjs`, links para as páginas internas) e o formulário vai para `webhook.arvenoficial.com/webhook/foms-mz`, o mesmo do site antigo. O visual de todas as páginas, inclusive o blog, vem de `public/site/site.css`; `public/site/lp.js` cuida de navbar, animações e formulário. Não copiar mudanças entre a home e a /lp sem pedido.
