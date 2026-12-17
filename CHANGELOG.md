# Changelog

O que mudou no site (multazero.co e /blog), da mudança mais nova para a mais antiga. Regras e como publicar em `AGENTS.md`.

## 2026-12-17
- Nova página /transportadoras/ ("Gestão de multas para transportadoras"): as três regras que pesam no caixa (NIC no dobro da multa, 30 dias para indicar o condutor, desconto de até 40%), as quatro etapas no sistema, a tabela das infrações que mais pesam numa frota de caminhões (velocidade, peso, NIC, horário proibido, ANTT) com a base legal e links para o blog, perguntas frequentes com dados estruturados (FAQPage e BreadcrumbList) e o formulário com "Transporte de cargas" já marcado. Entra no sitemap, no `llms.txt` e no rodapé de todas as páginas e do blog. [#17](https://github.com/Multa-Zero/multazero-website/pull/17)
- `www.multazero.co` redireciona com 301 para `multazero.co`, mantendo o caminho. A regra fica no Amplify (Regravações e redirecionamentos do app do site), não no repositório; a função de CloudFront em `infra/` não se aplica porque o site é servido pelo Amplify. [#17](https://github.com/Multa-Zero/multazero-website/pull/17)
- Home: a descrição da página (`description` e `og:description`) deixa de dizer "Pague até 40% menos" e passa a "boletos com até 40% de desconto"; o número "40% de economia média em custos com infrações", que não tinha fonte, vira "40% de desconto no boleto, o máximo previsto em lei" na home e em /institucional/. [#16](https://github.com/Multa-Zero/multazero-website/pull/16)
- `llms.txt` volta a citar os avisos de prazo (WhatsApp, e-mail e sino: multa nova, prazo de defesa, boleto perto do vencimento, multa atribuída) e passa a citar a fila "Precisa de você", o resumo semanal, o relatório mensal em PDF, o extrato do condutor, as metas e os papéis de acesso. Posts sobre prazos ganham a chamada dos avisos.
- Título da home sem "pague até 40% menos" ("MultaZero | Gestão de multas para frotas"); chamada padrão do fim dos posts sem o 40%; `llms.txt` com uma seção de Pagamentos (IPVA e licenciamento por PIX, um ou vários veículos, débitos por placa, multas com desconto, Banco do Brasil).
- SEO: título da home com "gestão de multas para frotas"; links internos do blog já na versão com barra (a sem barra redireciona com 301 e o canonical aponta para a com barra); `llms.txt` sem alertas de prazo, sem módulo Pagamentos e sem números sem fonte.
- Fim de cada post com uma chamada ligada ao assunto (IPVA e licenciamento por PIX, indicação de condutor, recurso com IA ou multas com desconto), levando para a /lp.

## 2026-12-15
- Formulários da home, /institucional/ e /planos/ voltam a ter CNPJ (com máscara) e Setor, com os mesmos nomes e opções do formulário antigo.
- Planos (home e /planos/): faixa de veículos, botão e lista de benefícios na mesma altura nos 3 cards.
- Planos (home e /planos/) sem as linhas "Valor fixo" e "Mensalidade = número de placas × R$ 7,50" e sem a frase de explicação dos preços; subtítulo de /planos/ encurtado.
- Planos na home e em /planos/ ganham a lista de benefícios: captura, indicação de condutor, recurso com IA e pagamento com desconto em Pequenas e Médias Frotas; API, telemetria e especialista em Grandes Frotas.
- Planos por tamanho de frota na home e em /planos/: Pequenas Frotas (até 45 veículos, R$ 400,00 fixos por mês), Médias Frotas (46 a 100 veículos, R$ 7,50 por placa) e Grandes Frotas (acima de 100, sem preço, com um representante). Saem os planos Gestão e Gestão + Pagamentos e a tabela de funcionalidades; /planos/ ganha a tabela de preços. `llms.txt` atualizado.
- Home volta a sair deste repositório, pelo Amplify, agora com o conteúdo e o visual da LP de campanhas; o rewrite de `/` para a Vercel sai. Formulário da home segue no webhook do site antigo (`foms-mz`). Volta a seção com os posts mais recentes do blog. Institucional, Planos, Termos, Privacidade e o blog ganham o mesmo visual.
- A home de multazero.co passa a ser a LP (`Arven-Company/multazero-lp`, na Vercel), por um rewrite de `/` no Amplify. O `index.html` da raiz deixa de aparecer em `/`. Links do blog, Termos, Privacidade e Planos para seções da home apontam para as seções da LP (`#plataforma`, `#duvidas`, `#contato`).

## 2026-12-05
- PostHog: links com UTM de teste (algum `utm_*` com "test") marcam o visitante como teste, para o filtro de tráfego interno. [#4](https://github.com/Multa-Zero/multazero-website/pull/4)
- PostHog em todas as páginas e no blog: análise de uso e gravação de sessão (campos digitados mascarados); o formulário de contato dispara `generate_lead` também no PostHog. [#3](https://github.com/Multa-Zero/multazero-website/pull/3)
- Analytics (G-T0CQL226PL, o mesmo da /lp) em todas as páginas e no blog; o formulário de contato dispara `generate_lead` e envia UTMs, gclid, fbclid e referrer. [#1](https://github.com/Multa-Zero/multazero-website/pull/1)

## 2026-10-20
- SEO: títulos, descrições, dados estruturados, robots.txt, llms.txt e sitemap; Termos e Privacidade viram páginas próprias. (10d617c)
