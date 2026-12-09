# Sobre Andrey Lopes

Versão em português da base de conhecimento do assistente "Pergunte sobre o Andrey". Cada seção
`##` vira uma nota; o id entre chaves precisa ser igual ao de `about-andrey.en.md`, na mesma
ordem.

# Quem ele é

## Quem ele é {#profile}

Andrey Lopes é engenheiro front-end e mora em Poços de Caldas, Minas Gerais. Trabalha
remoto, no horário de Brasília (UTC-3). Tem 7 anos de experiência desenvolvendo aplicações em
React e TypeScript, a maior parte para clientes corporativos da América do Norte.

## O que ele procura {#looking}

Ele procura uma vaga sênior de front-end ou full-stack, remota, em um time que valorize
qualidade técnica. Saiu da Venturus em novembro de 2026 e está disponível. Contato:
lopesandrey199@gmail.com, linkedin.com/in/lopes-andrey, github.com/lopesandrey.

## No que ele é bom {#strengths}

O trabalho dele gira em torno de sistemas com muita regra de negócio: componentes complexos,
telas com muitos dados, vários estados e fluxos de aprovação na mesma página. Quando nenhuma
biblioteca resolvia o que a tela precisava, ele construiu a peça, como no caso de um gráfico de
Gantt. Também se preocupa com estrutura: definiu a arquitetura em três projetos.

## Como ele trabalha {#howhework}

Ele gosta de entender a regra de negócio antes de escrever o componente, manter o código seguro
para mudar com testes e deixar a base mais simples do que encontrou: quebrar arquivos de rotas
enormes, reduzir a complexidade apontada pelo SonarQube, migrar o build para ferramentas mais
rápidas. Usa agentes de IA para ganhar velocidade, com revisão humana antes de qualquer entrega.

## Decisões de arquitetura {#architecture}

Ele definiu arquitetura, estrutura de pastas e bibliotecas em três projetos na Venturus: dois
junto com o tech lead (um sistema de orçamento e uma ferramenta de planejamento orçamentário) e
um sozinho (um app de pesquisa de ações e opções, criado a partir de um repositório vazio).

# Carreira

## MB Labs, 2019 a 2020 {#mblabs}

O primeiro emprego foi na MB Labs Aplicativos, de agosto de 2019 a fevereiro de 2020, como
desenvolvedor front-end web. Ele construiu o front-end em Angular 8 e TypeScript de uma
aplicação web com back-end em .NET (Entity Framework).

## Como ele entrou na Venturus {#hiring}

Ele entrou na Venturus em março de 2020. O processo seletivo incluiu um teste técnico, que ele
fez como o Venturus Sports, em Angular 9. O código e uma demo estão públicos no GitHub dele.

## Venturus, 2020 a 2026 {#venturus}

Ele trabalhou na Venturus como analista de desenvolvimento de março de 2020 a novembro de 2026,
em tempo integral e remoto, em aplicações web para clientes corporativos da América do Norte. Os
projetos são confidenciais, então os clientes não são citados. Em ordem: análise de dados
acústicos, sistema de orçamento, planejamento orçamentário, app de pesquisa de ações e opções,
gestão de estações de fábrica e uma plataforma de fornecedores e contratos.

## Análise de dados acústicos, 2020 a 2022 {#acoustic}

O primeiro projeto na Venturus, de 2020 a 2022, foi reescrever em React, como aplicação web, um
sistema desktop legado em Java e JavaFX de análise de dados acústicos, com styled-components e Redux.

## Sistema de orçamento, 2022 a 2024 {#budgeting}

De 2022 a 2024 ele foi o principal desenvolvedor front-end de um sistema de orçamento. Escolheu
arquitetura, estrutura e tecnologias com o tech lead e construiu os fluxos de aprovação. Stack: React, styled-components e RTK Query.

## Um gráfico de Gantt feito do zero {#gantt}

O sistema de orçamento precisava de uma visão de planejamento que nenhuma biblioteca de gráficos
suportava, então ele construiu o gráfico de Gantt do zero. Gráficos e visualização de dados
aparecem com frequência no trabalho dele.

## Reorganização das rotas do sistema de orçamento {#performance}

No sistema de orçamento, as rotas ficavam em arquivos enormes, sem módulos, sem separação por
perfil e com loops desnecessários. Ele reorganizou as rotas, e o tempo de carregamento das
páginas caiu cerca de 50%.

## Planejamento orçamentário, 2023 {#planning}

Em 2023 ele trabalhou em uma ferramenta de planejamento orçamentário. Definiu a arquitetura com o
tech lead, migrou o build para Vite e os testes para Vitest, atualizou o Ant Design e entregou
dashboards em Tableau. Stack: React, styled-components, RTK Query, Ant Design e Vite.

## App de pesquisa de ações e opções, 2025 {#research}

Por alguns meses em 2025 ele construiu sozinho todo o front-end de um app de pesquisa de ações e
opções, a partir de um repositório vazio. Escolheu a arquitetura e as bibliotecas: React,
Zustand, React Query, React Hook Form, Yup, Chakra UI e React Router.

## Gestão de estações de fábrica, 2025 {#factory}

Em 2025 ele construiu o front-end de gestão de estações de fábrica: o que cada estação precisa
para montar um produto, com as listas de materiais (BOM) e seus itens. Stack: React, Tailwind CSS, React Query, Radix UI,
React Hook Form e Zod.

## Plataforma de fornecedores e contratos, 2025 a 2026 {#supplier}

O último projeto na Venturus, de dezembro de 2025 a novembro de 2026, foi uma plataforma de
gestão de fornecedores e contratos para uma grande empresa de tecnologia. Ele trabalhou em gestão
de usuários, controle de horas trabalhadas e área administrativa, e refez a tela de pedidos de
compra e o menu da conta com foco em acessibilidade. Stack: React, Tailwind CSS, React Query, Radix UI,
React Hook Form, Zod e Zustand.

## Controle de acesso por perfil {#rbac}

Na plataforma de fornecedores ele implementou controle de acesso por perfil (RBAC) no front-end
e no back-end, incluindo novos perfis de administrador.

## Trabalho no back-end {#backend}

Na plataforma de fornecedores ele também trabalhou no back-end em Node.js e Express: criou
endpoints OpenAPI com testes de integração. Nos projetos pessoais já escreveu APIs em Python e
Flask com SQLite, e usa Docker.

## Testes e qualidade de código {#quality}

Ele escreve testes com Vitest, React Testing Library e Playwright. Na plataforma de fornecedores ele configurou o Sentry do zero e reduziu a complexidade
apontada pelo SonarQube.

## IA no dia a dia {#ai}

Ele usa agentes de IA para programar todos os dias, principalmente o Claude Code. Na plataforma
de fornecedores o time montou um pipeline com IA que vai da análise da tarefa à revisão e ao
build. A parte dele foram as skills e os fluxos do Claude Code.

## Um servidor MCP para revisão de código {#mcp}

Ele construiu um servidor MCP (Model Context Protocol) que revisa código seguindo os padrões do
time, para o assistente de IA checar pull requests com as mesmas regras que o time usa.

# Habilidades

## Habilidades de front-end {#skills-front}

Front-end: TypeScript, JavaScript, React, Next.js, React Router, Redux e RTK Query, Zustand,
TanStack Query (React Query), React Hook Form, Yup, Zod, styled-components, Chakra UI, Radix UI,
Ant Design, Tailwind CSS e Vite. Antes, Angular (versões
7 a 9) e Ionic.

## Back-end e ferramentas {#skills-back}

Back-end e ferramentas: Node.js, Express, Python, Flask, SQLite, OpenAPI, Docker. Testes e qualidade: Vitest, React Testing Library, Playwright, Sentry e SonarQube.

## Engenharia com IA {#skills-ai}

Engenharia com IA: integração com a API do Claude, RAG (geração aumentada por recuperação) com
uso de ferramentas, como no assistente deste portfólio, servidores MCP (Model Context Protocol),
skills e fluxos de agentes no Claude Code, revisão de código com LLM e modelos locais com Ollama.

# Projetos pessoais

## B3 Stock Analysis {#b3}

O B3 Stock Analysis é o sistema open source dele de análise técnica de ações brasileiras: Next.js
16, React 19 e TanStack Query sobre uma API em Python e Flask com SQLite. Ele pontua as ações em
quatro camadas, detecta padrões de candle, conceitos de smart money e fases de Wyckoff, compara os
tempos gráficos de 15 minutos, 1 hora e diário, varre o índice IBOV, faz backtest das
recomendações passadas e usa a API do Claude para explicar cada análise. É um projeto educacional,
não recomendação de investimento.

## BR Setups {#brsetups}

O BR Setups é a plataforma dele para compartilhar setups de carros de simuladores de corrida,
feita para a comunidade brasileira de sim racing. Os usuários criam conta, enviam setups um a um
ou em lote, filtram por simulador, carro e pista, avaliam setups de 1 a 5 estrelas e salvam
favoritos. Feito com Next.js 16, React 19, TypeScript, Supabase, Cloudflare R2, Tailwind CSS e
shadcn/ui.

## Gerenciador de corridas {#racemanager}

Ele também escreveu um gerenciador de corridas para um campeonato de sim racing, em TypeScript. O
repositório é privado.

## invoice-bot {#invoicebot}

O invoice-bot é um bot de Telegram que ele criou para lembrar de enviar a nota fiscal do mês. O
bot gera o PDF e envia por e-mail depois que ele aprova. Node.js, API de bots do Telegram e
Docker.

## generate-story {#generatestory}

O generate-story é uma CLI que ele escreveu para gerar stories do Storybook para componentes
React com um LLM local rodando no Ollama.

## Este portfólio {#thissite}

Ele construiu este portfólio com React 19, Vite e TypeScript estrito, em português e inglês, com
uma Content Security Policy rígida, testes automáticos de acessibilidade e um limite de tamanho
para o bundle. O assistente que responde a estas perguntas roda o Claude Haiku 5.5 em uma função
no servidor: ele busca nestas notas e em um pequeno grafo de conhecimento usando ferramentas e
cita as notas que usou.

# Formação

## Formação {#education}

Ele é tecnólogo em Análise e Desenvolvimento de Sistemas pela UNINTER (2018 a 2020) e fez o
técnico em Informática na Etec Arnaldo Pereira Cheregatti (2017 a 2018). Cursos: React, The
Complete Guide (2020), Tailwind CSS (2024) e Vue 3 (2024).

## Como ele aprendeu {#learning}

Os primeiros projetos dele no GitHub são exercícios em Angular e Ionic: um front-end de
e-commerce, um app de chat, um app de tarefas em Ionic 5 e um projeto de curso (JS Expert Week)
que pré-processava vídeos no navegador antes do upload.

# Fora do trabalho

## Sim racing {#simracing}

Fora do trabalho ele corre em simuladores. Ele gosta tanto da engenharia quanto da pilotagem:
um setup é um conjunto de escolhas entre aderência, equilíbrio e desgaste de pneu, testado volta a
volta até o tempo melhorar. O hobby virou dois projetos: o BR Setups, para trocar setups com
outros pilotos brasileiros, e um gerenciador de corridas para um campeonato.

## A comunidade de sim racing {#simcommunity}

Setups circulam em fóruns e grupos de conversa, espalhados e difíceis de achar. É esse o problema
que o BR Setups resolve: um lugar só para encontrar um setup por simulador, carro e pista, com
avaliações de quem já andou com ele. Ele fez a plataforma para a comunidade com quem corre, em
português.

## Simuladores de corrida {#simulators}

Ele corre no Assetto Corsa, no iRacing e no Le Mans Ultimate. O BR Setups filtra setups por
simulador, carro e pista, então o simulador importa tanto quanto o carro.

## Video games {#games}

Ele joga video game no tempo livre e gosta de mundos abertos grandes, principalmente os da
Rockstar: Red Dead Redemption 2, GTA V e GTA 6, o jogo que ele esperava. Prefere explorar no
próprio ritmo em vez de correr para terminar a história principal.

## Filmes {#movies}

Ele gosta de filmes, principalmente os da Marvel e do Christopher Nolan. Da Marvel, os preferidos
são Homem de Ferro e Vingadores: Ultimato, e ele acompanha os filmes como uma história longa
contada em vários lançamentos. Do Nolan: Interestelar, A Origem, O Cavaleiro das Trevas e
Oppenheimer. Interestelar é o tipo de ficção científica de que ele gosta: física de verdade, o
tempo como preço e um pai tentando voltar para casa.

## Séries {#series}

Ele assiste a séries de comédia: The Office, Modern Family e Brooklyn Nine-Nine.

## Onde trabalho e hobbies se encontram {#hobbieswork}

Os hobbies e o trabalho vivem se cruzando. O sim racing levou ao BR Setups e ao gerenciador de
corridas, o interesse pela bolsa levou ao B3 Stock Analysis, e uma tarefa mensal chata levou ao
invoice-bot. Quando algo na rotina dele é lento ou espalhado, ele costuma escrever a ferramenta
que resolve.
