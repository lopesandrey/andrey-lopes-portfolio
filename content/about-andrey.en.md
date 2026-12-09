# About Andrey Lopes

This document is the knowledge base for the "Ask about Andrey" assistant on his portfolio.
Each `##` section becomes one note the assistant can search and cite; the id in braces is
the note id. `about-andrey.pt.md` is the Portuguese version and must have the same ids in the
same order. `npm run build:notes` regenerates `src/demo/corpus.ts` from both files.

Rules for editing: facts about work, projects and education must be true and must never
name clients or internal project names. The hobby sections may describe tastes and habits
the owner has confirmed.

# Who he is

## Who he is {#profile}

Andrey Lopes is a front-end engineer based in Poços de Caldas, Minas Gerais, Brazil. He works
remotely, on Brasília time (UTC-3). He has 7 years of experience building React and TypeScript
applications, most of them for North American enterprise clients.

## What he is looking for {#looking}

He is looking for a senior front-end or full-stack role, remote, on a team that cares about
technical quality. He left Venturus in November 2026 and is available now. Contact:
lopesandrey199@gmail.com, linkedin.com/in/lopes-andrey, github.com/lopesandrey.

## What he is good at {#strengths}

His work centers on systems with heavy business rules: complex components, data-dense screens,
many states and approval flows on one page. When a library could not do what a screen needed,
he built the piece himself, as with a Gantt chart. He also cares about structure: he defined
the architecture on three projects.

## How he works {#howhework}

He likes to understand the business rule before writing the component, keep code safe to change
with tests, and leave a codebase simpler than he found it: splitting oversized route files,
cutting complexity flagged by SonarQube, moving builds to faster tooling. He uses AI agents to
move faster, with a human review step before anything ships.

## Architecture decisions {#architecture}

He defined the architecture, folder structure and libraries on three projects at Venturus: two
together with the tech lead (a budgeting system and a budget planning tool) and one alone (a
stock and options research app, built from an empty repository).

# Career

## MB Labs, 2019 to 2020 {#mblabs}

His first job was at MB Labs Aplicativos, from August 2019 to February 2020, as a front-end web
developer. He built the Angular 8 and TypeScript front end of a web application with a .NET
(Entity Framework) back end.

## How he joined Venturus {#hiring}

He joined Venturus in March 2020. The hiring process included a technical test, which he built
as Venturus Sports in Angular 9. The code and a live demo are public on his GitHub.

## Venturus, 2020 to 2026 {#venturus}

He worked at Venturus as a development analyst from March 2020 to November 2026, full-time and
remote, on web applications for North American enterprise clients. The projects are
confidential, so the clients are not named. In order: acoustic data analysis, a budgeting
system, budget planning, a stock and options research app, factory station management and a
supplier and contract platform.

## Acoustic data analysis, 2020 to 2022 {#acoustic}

His first Venturus project, from 2020 to 2022, was rewriting a legacy Java and JavaFX desktop
system for acoustic data analysis as a React web application, with styled-components and Redux.

## Budgeting system, 2022 to 2024 {#budgeting}

From 2022 to 2024 he was the main front-end contributor on a budgeting system. He chose the
architecture, structure and technologies with the tech lead and built the approval flows. Stack:
React, styled-components and RTK Query.

## A Gantt chart built from scratch {#gantt}

The budgeting system needed a planning view that no charting library supported, so he built the
Gantt chart from scratch. Charts and data visualization are a recurring part of his work.

## Splitting the budgeting routes {#performance}

In the budgeting system the routes lived in very large files with no modules, no role separation
and needless loops. He reorganized them, and page load time dropped by about 50 percent.

## Budget planning, 2023 {#planning}

In 2023 he worked on a budget planning tool. He defined the architecture with the tech lead,
moved the build to Vite and the tests to Vitest, upgraded Ant Design and delivered Tableau
dashboards. Stack: React, styled-components, RTK Query, Ant Design and Vite.

## Stock and options research app, 2025 {#research}

For a few months in 2025 he built the whole front end of a stock and options research app alone,
from an empty repository. He chose the architecture and the libraries: React, Zustand, React
Query, React Hook Form, Yup, Chakra UI and React Router.

## Factory station management, 2025 {#factory}

In 2025 he built the front end for managing factory stations: what each station needs to build a
product, with its bills of materials (BOM) and their items. Stack: React, Tailwind CSS, React Query, Radix
UI, React Hook Form and Zod.

## Supplier and contract platform, 2025 to 2026 {#supplier}

His last Venturus project, from December 2025 to November 2026, was a supplier and contract
management platform for a large technology company. He worked on user management, work-time
tracking and the admin area, and rebuilt the purchase-order screen and the account menu with a
focus on accessibility. Stack: React, Tailwind CSS, React Query, Radix UI, React Hook Form, Zod
and Zustand.

## Role-based access control {#rbac}

On the supplier platform he implemented role-based access control across front end and back
end, including new admin profiles.

## Back-end work {#backend}

On the supplier platform he also worked on the Node.js and Express back end: he added OpenAPI
endpoints with integration tests. On his own projects he has written Python and Flask APIs with
SQLite, and he uses Docker.

## Testing and code quality {#quality}

He writes tests with Vitest, React Testing Library and Playwright. On the supplier platform he set up Sentry from scratch there and reduced the complexity that
SonarQube flagged.

## AI in his daily work {#ai}

He uses AI coding agents every day, mainly Claude Code. On the supplier platform the team built
an AI pipeline that goes from task analysis to review and build. His part was the Claude Code
skills and workflows.

## An MCP server for code review {#mcp}

He built an MCP (Model Context Protocol) server that reviews code against the team standards, so
the AI assistant checks pull requests with the same rules the team uses.

# Skills

## Front-end skills {#skills-front}

Front end: TypeScript, JavaScript, React, Next.js, React Router, Redux and RTK Query, Zustand,
TanStack Query (React Query), React Hook Form, Yup, Zod, styled-components, Chakra UI, Radix UI,
Ant Design, Tailwind CSS and Vite. Earlier, Angular
(versions 7 to 9) and Ionic.

## Back-end and tooling skills {#skills-back}

Back end and tooling: Node.js, Express, Python, Flask, SQLite, OpenAPI, Docker. Testing and quality: Vitest, React Testing Library, Playwright, Sentry and SonarQube.

## AI engineering skills {#skills-ai}

AI engineering: Claude API integration, retrieval-augmented generation (RAG) with tool use, as in
this portfolio's assistant, Model Context Protocol (MCP) servers, Claude Code skills and agent
workflows, LLM-assisted code review and local models with Ollama.

# Side projects

## B3 Stock Analysis {#b3}

B3 Stock Analysis is his open-source technical analysis system for Brazilian stocks: Next.js 16,
React 19 and TanStack Query over a Python and Flask API with SQLite. It scores stocks in four
layers, detects candlestick patterns, smart-money concepts and Wyckoff phases, compares
15-minute, hourly and daily timeframes, scans the IBOV index, backtests past recommendations and
uses the Claude API to explain each analysis. It is an educational project, not financial advice.

## BR Setups {#brsetups}

BR Setups is his platform for sharing car setups for racing simulators, aimed at the Brazilian
sim racing community. Users sign up, upload setups one at a time or in batches, filter by
simulator, car and track, rate setups from 1 to 5 stars and save favorites. Built with Next.js
16, React 19, TypeScript, Supabase, Cloudflare R2, Tailwind CSS and shadcn/ui.

## Race manager {#racemanager}

He also wrote a race manager for a sim racing championship, in TypeScript. The repository is
private.

## invoice-bot {#invoicebot}

invoice-bot is a Telegram bot he built to remind him to send his monthly invoice. It builds the
PDF and emails it after he approves it. Node.js, the Telegram Bot API and Docker.

## generate-story {#generatestory}

generate-story is a CLI he wrote that generates Storybook stories for React components with a
local LLM running on Ollama.

## This portfolio {#thissite}

He built this portfolio with React 19, Vite and strict TypeScript, in English and Portuguese,
with a strict Content Security Policy, automated accessibility tests and a bundle size budget.
The assistant that answers these questions runs Claude Haiku 5.5 on a server function: it
searches these notes and a small knowledge graph with tools and cites the notes it used.

# Learning

## Education {#education}

He has a technologist degree in Systems Analysis and Development from UNINTER (2018 to 2020) and
a technical course in Information Technology from Etec Arnaldo Pereira Cheregatti (2017 to
2018). Courses: React, The Complete Guide (2020), Tailwind CSS (2024) and Vue 3 (2024).

## How he learned {#learning}

His early GitHub projects are practice work in Angular and Ionic: an e-commerce front end, a chat
app, a to-do app in Ionic 5 and a course project (JS Expert Week) that pre-processed videos in
the browser before upload.

# Outside work

## Sim racing {#simracing}

Outside work he races in simulators. He likes the engineering as much as the
driving: a car setup is a set of trade-offs between grip, balance and tire wear, tested lap after
lap until the times improve. The hobby turned into two of his projects: BR Setups, for sharing
setups with other Brazilian drivers, and a race manager for a championship.

## The sim racing community {#simcommunity}

Setups are traded in forums and chat groups, scattered and hard to search, which is the problem
BR Setups solves: one place to find a setup by simulator, car and track, with ratings from the
people who drove it. He built it for the community he races with, in Portuguese.

## Racing simulators {#simulators}

He races in Assetto Corsa, iRacing and Le Mans Ultimate. BR Setups filters setups by simulator,
car and track, so the simulator matters as much as the car.

## Video games {#games}

He plays video games in his free time and likes big open worlds, especially Rockstar's: Red Dead
Redemption 2, GTA V and GTA 6, the one he waited for. He prefers to explore at his own pace
rather than rush the main story.

## Movies {#movies}

He likes movies, especially Marvel and Christopher Nolan. From Marvel his picks are Iron Man and
Avengers: Endgame, and he follows the films as one long story told across many releases. From
Nolan: Interstellar, Inception, The Dark Knight and Oppenheimer. Interstellar is his kind of
science fiction: real physics, time as a cost, and a father trying to get home.

## Series {#series}

He watches comedy series: The Office, Modern Family and Brooklyn Nine-Nine.

## Where work and hobbies meet {#hobbieswork}

His hobbies and his work keep meeting. Sim racing led to BR Setups and the race manager, an
interest in the stock market led to B3 Stock Analysis, and a monthly chore led to invoice-bot.
When something in his routine is slow or scattered, he tends to write the tool that fixes it.
