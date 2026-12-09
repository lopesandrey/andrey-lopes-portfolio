// Generated from content/about-andrey.en.md and content/about-andrey.pt.md
// by scripts/build-notes.mjs. Edit those files and run `npm run build:notes`.
export type NoteLocale = 'en' | 'pt'

export interface Note {
  id: string
  title: string
  text: string
}

export const NOTES_BY_LOCALE: Record<NoteLocale, readonly Note[]> = {
  en: [
    {
      "id": "profile",
      "title": "Who he is",
      "text": "Andrey Lopes is a front-end engineer based in Poços de Caldas, Minas Gerais, Brazil. He works remotely, on Brasília time (UTC-3). He has 7 years of experience building React and TypeScript applications, most of them for North American enterprise clients."
    },
    {
      "id": "looking",
      "title": "What he is looking for",
      "text": "He is looking for a senior front-end or full-stack role, remote, on a team that cares about technical quality. He left Venturus in November 2026 and is available now. Contact: lopesandrey199@gmail.com, linkedin.com/in/lopes-andrey, github.com/lopesandrey."
    },
    {
      "id": "strengths",
      "title": "What he is good at",
      "text": "His work centers on systems with heavy business rules: complex components, data-dense screens, many states and approval flows on one page. When a library could not do what a screen needed, he built the piece himself, as with a Gantt chart. He also cares about structure: he defined the architecture on three projects."
    },
    {
      "id": "howhework",
      "title": "How he works",
      "text": "He likes to understand the business rule before writing the component, keep code safe to change with tests, and leave a codebase simpler than he found it: splitting oversized route files, cutting complexity flagged by SonarQube, moving builds to faster tooling. He uses AI agents to move faster, with a human review step before anything ships."
    },
    {
      "id": "architecture",
      "title": "Architecture decisions",
      "text": "He defined the architecture, folder structure and libraries on three projects at Venturus: two together with the tech lead (a budgeting system and a budget planning tool) and one alone (a stock and options research app, built from an empty repository)."
    },
    {
      "id": "mblabs",
      "title": "MB Labs, 2019 to 2020",
      "text": "His first job was at MB Labs Aplicativos, from August 2019 to February 2020, as a front-end web developer. He built the Angular 8 and TypeScript front end of a web application with a .NET (Entity Framework) back end."
    },
    {
      "id": "hiring",
      "title": "How he joined Venturus",
      "text": "He joined Venturus in March 2020. The hiring process included a technical test, which he built as Venturus Sports in Angular 9. The code and a live demo are public on his GitHub."
    },
    {
      "id": "venturus",
      "title": "Venturus, 2020 to 2026",
      "text": "He worked at Venturus as a development analyst from March 2020 to November 2026, full-time and remote, on web applications for North American enterprise clients. The projects are confidential, so the clients are not named. In order: acoustic data analysis, a budgeting system, budget planning, a stock and options research app, factory station management and a supplier and contract platform."
    },
    {
      "id": "acoustic",
      "title": "Acoustic data analysis, 2020 to 2022",
      "text": "His first Venturus project, from 2020 to 2022, was rewriting a legacy Java and JavaFX desktop system for acoustic data analysis as a React web application, with styled-components and Redux."
    },
    {
      "id": "budgeting",
      "title": "Budgeting system, 2022 to 2024",
      "text": "From 2022 to 2024 he was the main front-end contributor on a budgeting system. He chose the architecture, structure and technologies with the tech lead and built the approval flows. Stack: React, styled-components and RTK Query."
    },
    {
      "id": "gantt",
      "title": "A Gantt chart built from scratch",
      "text": "The budgeting system needed a planning view that no charting library supported, so he built the Gantt chart from scratch. Charts and data visualization are a recurring part of his work."
    },
    {
      "id": "performance",
      "title": "Splitting the budgeting routes",
      "text": "In the budgeting system the routes lived in very large files with no modules, no role separation and needless loops. He reorganized them, and page load time dropped by about 50 percent."
    },
    {
      "id": "planning",
      "title": "Budget planning, 2023",
      "text": "In 2023 he worked on a budget planning tool. He defined the architecture with the tech lead, moved the build to Vite and the tests to Vitest, upgraded Ant Design and delivered Tableau dashboards. Stack: React, styled-components, RTK Query, Ant Design and Vite."
    },
    {
      "id": "research",
      "title": "Stock and options research app, 2025",
      "text": "For a few months in 2025 he built the whole front end of a stock and options research app alone, from an empty repository. He chose the architecture and the libraries: React, Zustand, React Query, React Hook Form, Yup, Chakra UI and React Router."
    },
    {
      "id": "factory",
      "title": "Factory station management, 2025",
      "text": "In 2025 he built the front end for managing factory stations: what each station needs to build a product, with its bills of materials (BOM) and their items. Stack: React, Tailwind CSS, React Query, Radix UI, React Hook Form and Zod."
    },
    {
      "id": "supplier",
      "title": "Supplier and contract platform, 2025 to 2026",
      "text": "His last Venturus project, from December 2025 to November 2026, was a supplier and contract management platform for a large technology company. He worked on user management, work-time tracking and the admin area, and rebuilt the purchase-order screen and the account menu with a focus on accessibility. Stack: React, Tailwind CSS, React Query, Radix UI, React Hook Form, Zod and Zustand."
    },
    {
      "id": "rbac",
      "title": "Role-based access control",
      "text": "On the supplier platform he implemented role-based access control across front end and back end, including new admin profiles."
    },
    {
      "id": "backend",
      "title": "Back-end work",
      "text": "On the supplier platform he also worked on the Node.js and Express back end: he added OpenAPI endpoints with integration tests. On his own projects he has written Python and Flask APIs with SQLite, and he uses Docker."
    },
    {
      "id": "quality",
      "title": "Testing and code quality",
      "text": "He writes tests with Vitest, React Testing Library and Playwright. On the supplier platform he set up Sentry from scratch there and reduced the complexity that SonarQube flagged."
    },
    {
      "id": "ai",
      "title": "AI in his daily work",
      "text": "He uses AI coding agents every day, mainly Claude Code. On the supplier platform the team built an AI pipeline that goes from task analysis to review and build. His part was the Claude Code skills and workflows."
    },
    {
      "id": "mcp",
      "title": "An MCP server for code review",
      "text": "He built an MCP (Model Context Protocol) server that reviews code against the team standards, so the AI assistant checks pull requests with the same rules the team uses."
    },
    {
      "id": "skills-front",
      "title": "Front-end skills",
      "text": "Front end: TypeScript, JavaScript, React, Next.js, React Router, Redux and RTK Query, Zustand, TanStack Query (React Query), React Hook Form, Yup, Zod, styled-components, Chakra UI, Radix UI, Ant Design, Tailwind CSS and Vite. Earlier, Angular (versions 7 to 9) and Ionic."
    },
    {
      "id": "skills-back",
      "title": "Back-end and tooling skills",
      "text": "Back end and tooling: Node.js, Express, Python, Flask, SQLite, OpenAPI, Docker. Testing and quality: Vitest, React Testing Library, Playwright, Sentry and SonarQube."
    },
    {
      "id": "skills-ai",
      "title": "AI engineering skills",
      "text": "AI engineering: Claude API integration, retrieval-augmented generation (RAG) with tool use, as in this portfolio's assistant, Model Context Protocol (MCP) servers, Claude Code skills and agent workflows, LLM-assisted code review and local models with Ollama."
    },
    {
      "id": "b3",
      "title": "B3 Stock Analysis",
      "text": "B3 Stock Analysis is his open-source technical analysis system for Brazilian stocks: Next.js 16, React 19 and TanStack Query over a Python and Flask API with SQLite. It scores stocks in four layers, detects candlestick patterns, smart-money concepts and Wyckoff phases, compares 15-minute, hourly and daily timeframes, scans the IBOV index, backtests past recommendations and uses the Claude API to explain each analysis. It is an educational project, not financial advice."
    },
    {
      "id": "brsetups",
      "title": "BR Setups",
      "text": "BR Setups is his platform for sharing car setups for racing simulators, aimed at the Brazilian sim racing community. Users sign up, upload setups one at a time or in batches, filter by simulator, car and track, rate setups from 1 to 5 stars and save favorites. Built with Next.js 16, React 19, TypeScript, Supabase, Cloudflare R2, Tailwind CSS and shadcn/ui."
    },
    {
      "id": "racemanager",
      "title": "Race manager",
      "text": "He also wrote a race manager for a sim racing championship, in TypeScript. The repository is private."
    },
    {
      "id": "invoicebot",
      "title": "invoice-bot",
      "text": "invoice-bot is a Telegram bot he built to remind him to send his monthly invoice. It builds the PDF and emails it after he approves it. Node.js, the Telegram Bot API and Docker."
    },
    {
      "id": "generatestory",
      "title": "generate-story",
      "text": "generate-story is a CLI he wrote that generates Storybook stories for React components with a local LLM running on Ollama."
    },
    {
      "id": "thissite",
      "title": "This portfolio",
      "text": "He built this portfolio with React 19, Vite and strict TypeScript, in English and Portuguese, with a strict Content Security Policy, automated accessibility tests and a bundle size budget. The assistant that answers these questions runs Claude Haiku 5.5 on a server function: it searches these notes and a small knowledge graph with tools and cites the notes it used."
    },
    {
      "id": "education",
      "title": "Education",
      "text": "He has a technologist degree in Systems Analysis and Development from UNINTER (2018 to 2020) and a technical course in Information Technology from Etec Arnaldo Pereira Cheregatti (2017 to 2018). Courses: React, The Complete Guide (2020), Tailwind CSS (2024) and Vue 3 (2024)."
    },
    {
      "id": "learning",
      "title": "How he learned",
      "text": "His early GitHub projects are practice work in Angular and Ionic: an e-commerce front end, a chat app, a to-do app in Ionic 5 and a course project (JS Expert Week) that pre-processed videos in the browser before upload."
    },
    {
      "id": "simracing",
      "title": "Sim racing",
      "text": "Outside work he races in simulators. He likes the engineering as much as the driving: a car setup is a set of trade-offs between grip, balance and tire wear, tested lap after lap until the times improve. The hobby turned into two of his projects: BR Setups, for sharing setups with other Brazilian drivers, and a race manager for a championship."
    },
    {
      "id": "simcommunity",
      "title": "The sim racing community",
      "text": "Setups are traded in forums and chat groups, scattered and hard to search, which is the problem BR Setups solves: one place to find a setup by simulator, car and track, with ratings from the people who drove it. He built it for the community he races with, in Portuguese."
    },
    {
      "id": "simulators",
      "title": "Racing simulators",
      "text": "He races in Assetto Corsa, iRacing and Le Mans Ultimate. BR Setups filters setups by simulator, car and track, so the simulator matters as much as the car."
    },
    {
      "id": "games",
      "title": "Video games",
      "text": "He plays video games in his free time and likes big open worlds, especially Rockstar's: Red Dead Redemption 2, GTA V and GTA 6, the one he waited for. He prefers to explore at his own pace rather than rush the main story."
    },
    {
      "id": "movies",
      "title": "Movies",
      "text": "He likes movies, especially Marvel and Christopher Nolan. From Marvel his picks are Iron Man and Avengers: Endgame, and he follows the films as one long story told across many releases. From Nolan: Interstellar, Inception, The Dark Knight and Oppenheimer. Interstellar is his kind of science fiction: real physics, time as a cost, and a father trying to get home."
    },
    {
      "id": "series",
      "title": "Series",
      "text": "He watches comedy series: The Office, Modern Family and Brooklyn Nine-Nine."
    },
    {
      "id": "hobbieswork",
      "title": "Where work and hobbies meet",
      "text": "His hobbies and his work keep meeting. Sim racing led to BR Setups and the race manager, an interest in the stock market led to B3 Stock Analysis, and a monthly chore led to invoice-bot. When something in his routine is slow or scattered, he tends to write the tool that fixes it."
    }
  ],
  pt: [
    {
      "id": "profile",
      "title": "Quem ele é",
      "text": "Andrey Lopes é engenheiro front-end e mora em Poços de Caldas, Minas Gerais. Trabalha remoto, no horário de Brasília (UTC-3). Tem 7 anos de experiência desenvolvendo aplicações em React e TypeScript, a maior parte para clientes corporativos da América do Norte."
    },
    {
      "id": "looking",
      "title": "O que ele procura",
      "text": "Ele procura uma vaga sênior de front-end ou full-stack, remota, em um time que valorize qualidade técnica. Saiu da Venturus em novembro de 2026 e está disponível. Contato: lopesandrey199@gmail.com, linkedin.com/in/lopes-andrey, github.com/lopesandrey."
    },
    {
      "id": "strengths",
      "title": "No que ele é bom",
      "text": "O trabalho dele gira em torno de sistemas com muita regra de negócio: componentes complexos, telas com muitos dados, vários estados e fluxos de aprovação na mesma página. Quando nenhuma biblioteca resolvia o que a tela precisava, ele construiu a peça, como no caso de um gráfico de Gantt. Também se preocupa com estrutura: definiu a arquitetura em três projetos."
    },
    {
      "id": "howhework",
      "title": "Como ele trabalha",
      "text": "Ele gosta de entender a regra de negócio antes de escrever o componente, manter o código seguro para mudar com testes e deixar a base mais simples do que encontrou: quebrar arquivos de rotas enormes, reduzir a complexidade apontada pelo SonarQube, migrar o build para ferramentas mais rápidas. Usa agentes de IA para ganhar velocidade, com revisão humana antes de qualquer entrega."
    },
    {
      "id": "architecture",
      "title": "Decisões de arquitetura",
      "text": "Ele definiu arquitetura, estrutura de pastas e bibliotecas em três projetos na Venturus: dois junto com o tech lead (um sistema de orçamento e uma ferramenta de planejamento orçamentário) e um sozinho (um app de pesquisa de ações e opções, criado a partir de um repositório vazio)."
    },
    {
      "id": "mblabs",
      "title": "MB Labs, 2019 a 2020",
      "text": "O primeiro emprego foi na MB Labs Aplicativos, de agosto de 2019 a fevereiro de 2020, como desenvolvedor front-end web. Ele construiu o front-end em Angular 8 e TypeScript de uma aplicação web com back-end em .NET (Entity Framework)."
    },
    {
      "id": "hiring",
      "title": "Como ele entrou na Venturus",
      "text": "Ele entrou na Venturus em março de 2020. O processo seletivo incluiu um teste técnico, que ele fez como o Venturus Sports, em Angular 9. O código e uma demo estão públicos no GitHub dele."
    },
    {
      "id": "venturus",
      "title": "Venturus, 2020 a 2026",
      "text": "Ele trabalhou na Venturus como analista de desenvolvimento de março de 2020 a novembro de 2026, em tempo integral e remoto, em aplicações web para clientes corporativos da América do Norte. Os projetos são confidenciais, então os clientes não são citados. Em ordem: análise de dados acústicos, sistema de orçamento, planejamento orçamentário, app de pesquisa de ações e opções, gestão de estações de fábrica e uma plataforma de fornecedores e contratos."
    },
    {
      "id": "acoustic",
      "title": "Análise de dados acústicos, 2020 a 2022",
      "text": "O primeiro projeto na Venturus, de 2020 a 2022, foi reescrever em React, como aplicação web, um sistema desktop legado em Java e JavaFX de análise de dados acústicos, com styled-components e Redux."
    },
    {
      "id": "budgeting",
      "title": "Sistema de orçamento, 2022 a 2024",
      "text": "De 2022 a 2024 ele foi o principal desenvolvedor front-end de um sistema de orçamento. Escolheu arquitetura, estrutura e tecnologias com o tech lead e construiu os fluxos de aprovação. Stack: React, styled-components e RTK Query."
    },
    {
      "id": "gantt",
      "title": "Um gráfico de Gantt feito do zero",
      "text": "O sistema de orçamento precisava de uma visão de planejamento que nenhuma biblioteca de gráficos suportava, então ele construiu o gráfico de Gantt do zero. Gráficos e visualização de dados aparecem com frequência no trabalho dele."
    },
    {
      "id": "performance",
      "title": "Reorganização das rotas do sistema de orçamento",
      "text": "No sistema de orçamento, as rotas ficavam em arquivos enormes, sem módulos, sem separação por perfil e com loops desnecessários. Ele reorganizou as rotas, e o tempo de carregamento das páginas caiu cerca de 50%."
    },
    {
      "id": "planning",
      "title": "Planejamento orçamentário, 2023",
      "text": "Em 2023 ele trabalhou em uma ferramenta de planejamento orçamentário. Definiu a arquitetura com o tech lead, migrou o build para Vite e os testes para Vitest, atualizou o Ant Design e entregou dashboards em Tableau. Stack: React, styled-components, RTK Query, Ant Design e Vite."
    },
    {
      "id": "research",
      "title": "App de pesquisa de ações e opções, 2025",
      "text": "Por alguns meses em 2025 ele construiu sozinho todo o front-end de um app de pesquisa de ações e opções, a partir de um repositório vazio. Escolheu a arquitetura e as bibliotecas: React, Zustand, React Query, React Hook Form, Yup, Chakra UI e React Router."
    },
    {
      "id": "factory",
      "title": "Gestão de estações de fábrica, 2025",
      "text": "Em 2025 ele construiu o front-end de gestão de estações de fábrica: o que cada estação precisa para montar um produto, com as listas de materiais (BOM) e seus itens. Stack: React, Tailwind CSS, React Query, Radix UI, React Hook Form e Zod."
    },
    {
      "id": "supplier",
      "title": "Plataforma de fornecedores e contratos, 2025 a 2026",
      "text": "O último projeto na Venturus, de dezembro de 2025 a novembro de 2026, foi uma plataforma de gestão de fornecedores e contratos para uma grande empresa de tecnologia. Ele trabalhou em gestão de usuários, controle de horas trabalhadas e área administrativa, e refez a tela de pedidos de compra e o menu da conta com foco em acessibilidade. Stack: React, Tailwind CSS, React Query, Radix UI, React Hook Form, Zod e Zustand."
    },
    {
      "id": "rbac",
      "title": "Controle de acesso por perfil",
      "text": "Na plataforma de fornecedores ele implementou controle de acesso por perfil (RBAC) no front-end e no back-end, incluindo novos perfis de administrador."
    },
    {
      "id": "backend",
      "title": "Trabalho no back-end",
      "text": "Na plataforma de fornecedores ele também trabalhou no back-end em Node.js e Express: criou endpoints OpenAPI com testes de integração. Nos projetos pessoais já escreveu APIs em Python e Flask com SQLite, e usa Docker."
    },
    {
      "id": "quality",
      "title": "Testes e qualidade de código",
      "text": "Ele escreve testes com Vitest, React Testing Library e Playwright. Na plataforma de fornecedores ele configurou o Sentry do zero e reduziu a complexidade apontada pelo SonarQube."
    },
    {
      "id": "ai",
      "title": "IA no dia a dia",
      "text": "Ele usa agentes de IA para programar todos os dias, principalmente o Claude Code. Na plataforma de fornecedores o time montou um pipeline com IA que vai da análise da tarefa à revisão e ao build. A parte dele foram as skills e os fluxos do Claude Code."
    },
    {
      "id": "mcp",
      "title": "Um servidor MCP para revisão de código",
      "text": "Ele construiu um servidor MCP (Model Context Protocol) que revisa código seguindo os padrões do time, para o assistente de IA checar pull requests com as mesmas regras que o time usa."
    },
    {
      "id": "skills-front",
      "title": "Habilidades de front-end",
      "text": "Front-end: TypeScript, JavaScript, React, Next.js, React Router, Redux e RTK Query, Zustand, TanStack Query (React Query), React Hook Form, Yup, Zod, styled-components, Chakra UI, Radix UI, Ant Design, Tailwind CSS e Vite. Antes, Angular (versões 7 a 9) e Ionic."
    },
    {
      "id": "skills-back",
      "title": "Back-end e ferramentas",
      "text": "Back-end e ferramentas: Node.js, Express, Python, Flask, SQLite, OpenAPI, Docker. Testes e qualidade: Vitest, React Testing Library, Playwright, Sentry e SonarQube."
    },
    {
      "id": "skills-ai",
      "title": "Engenharia com IA",
      "text": "Engenharia com IA: integração com a API do Claude, RAG (geração aumentada por recuperação) com uso de ferramentas, como no assistente deste portfólio, servidores MCP (Model Context Protocol), skills e fluxos de agentes no Claude Code, revisão de código com LLM e modelos locais com Ollama."
    },
    {
      "id": "b3",
      "title": "B3 Stock Analysis",
      "text": "O B3 Stock Analysis é o sistema open source dele de análise técnica de ações brasileiras: Next.js 16, React 19 e TanStack Query sobre uma API em Python e Flask com SQLite. Ele pontua as ações em quatro camadas, detecta padrões de candle, conceitos de smart money e fases de Wyckoff, compara os tempos gráficos de 15 minutos, 1 hora e diário, varre o índice IBOV, faz backtest das recomendações passadas e usa a API do Claude para explicar cada análise. É um projeto educacional, não recomendação de investimento."
    },
    {
      "id": "brsetups",
      "title": "BR Setups",
      "text": "O BR Setups é a plataforma dele para compartilhar setups de carros de simuladores de corrida, feita para a comunidade brasileira de sim racing. Os usuários criam conta, enviam setups um a um ou em lote, filtram por simulador, carro e pista, avaliam setups de 1 a 5 estrelas e salvam favoritos. Feito com Next.js 16, React 19, TypeScript, Supabase, Cloudflare R2, Tailwind CSS e shadcn/ui."
    },
    {
      "id": "racemanager",
      "title": "Gerenciador de corridas",
      "text": "Ele também escreveu um gerenciador de corridas para um campeonato de sim racing, em TypeScript. O repositório é privado."
    },
    {
      "id": "invoicebot",
      "title": "invoice-bot",
      "text": "O invoice-bot é um bot de Telegram que ele criou para lembrar de enviar a nota fiscal do mês. O bot gera o PDF e envia por e-mail depois que ele aprova. Node.js, API de bots do Telegram e Docker."
    },
    {
      "id": "generatestory",
      "title": "generate-story",
      "text": "O generate-story é uma CLI que ele escreveu para gerar stories do Storybook para componentes React com um LLM local rodando no Ollama."
    },
    {
      "id": "thissite",
      "title": "Este portfólio",
      "text": "Ele construiu este portfólio com React 19, Vite e TypeScript estrito, em português e inglês, com uma Content Security Policy rígida, testes automáticos de acessibilidade e um limite de tamanho para o bundle. O assistente que responde a estas perguntas roda o Claude Haiku 5.5 em uma função no servidor: ele busca nestas notas e em um pequeno grafo de conhecimento usando ferramentas e cita as notas que usou."
    },
    {
      "id": "education",
      "title": "Formação",
      "text": "Ele é tecnólogo em Análise e Desenvolvimento de Sistemas pela UNINTER (2018 a 2020) e fez o técnico em Informática na Etec Arnaldo Pereira Cheregatti (2017 a 2018). Cursos: React, The Complete Guide (2020), Tailwind CSS (2024) e Vue 3 (2024)."
    },
    {
      "id": "learning",
      "title": "Como ele aprendeu",
      "text": "Os primeiros projetos dele no GitHub são exercícios em Angular e Ionic: um front-end de e-commerce, um app de chat, um app de tarefas em Ionic 5 e um projeto de curso (JS Expert Week) que pré-processava vídeos no navegador antes do upload."
    },
    {
      "id": "simracing",
      "title": "Sim racing",
      "text": "Fora do trabalho ele corre em simuladores. Ele gosta tanto da engenharia quanto da pilotagem: um setup é um conjunto de escolhas entre aderência, equilíbrio e desgaste de pneu, testado volta a volta até o tempo melhorar. O hobby virou dois projetos: o BR Setups, para trocar setups com outros pilotos brasileiros, e um gerenciador de corridas para um campeonato."
    },
    {
      "id": "simcommunity",
      "title": "A comunidade de sim racing",
      "text": "Setups circulam em fóruns e grupos de conversa, espalhados e difíceis de achar. É esse o problema que o BR Setups resolve: um lugar só para encontrar um setup por simulador, carro e pista, com avaliações de quem já andou com ele. Ele fez a plataforma para a comunidade com quem corre, em português."
    },
    {
      "id": "simulators",
      "title": "Simuladores de corrida",
      "text": "Ele corre no Assetto Corsa, no iRacing e no Le Mans Ultimate. O BR Setups filtra setups por simulador, carro e pista, então o simulador importa tanto quanto o carro."
    },
    {
      "id": "games",
      "title": "Video games",
      "text": "Ele joga video game no tempo livre e gosta de mundos abertos grandes, principalmente os da Rockstar: Red Dead Redemption 2, GTA V e GTA 6, o jogo que ele esperava. Prefere explorar no próprio ritmo em vez de correr para terminar a história principal."
    },
    {
      "id": "movies",
      "title": "Filmes",
      "text": "Ele gosta de filmes, principalmente os da Marvel e do Christopher Nolan. Da Marvel, os preferidos são Homem de Ferro e Vingadores: Ultimato, e ele acompanha os filmes como uma história longa contada em vários lançamentos. Do Nolan: Interestelar, A Origem, O Cavaleiro das Trevas e Oppenheimer. Interestelar é o tipo de ficção científica de que ele gosta: física de verdade, o tempo como preço e um pai tentando voltar para casa."
    },
    {
      "id": "series",
      "title": "Séries",
      "text": "Ele assiste a séries de comédia: The Office, Modern Family e Brooklyn Nine-Nine."
    },
    {
      "id": "hobbieswork",
      "title": "Onde trabalho e hobbies se encontram",
      "text": "Os hobbies e o trabalho vivem se cruzando. O sim racing levou ao BR Setups e ao gerenciador de corridas, o interesse pela bolsa levou ao B3 Stock Analysis, e uma tarefa mensal chata levou ao invoice-bot. Quando algo na rotina dele é lento ou espalhado, ele costuma escrever a ferramenta que resolve."
    }
  ],
}

export const NOTES: readonly Note[] = NOTES_BY_LOCALE.en

export function notesFor(locale: NoteLocale): readonly Note[] {
  return NOTES_BY_LOCALE[locale]
}
