// Short notes about Andrey: his work and what he does outside it. Every fact
// here comes from the owner; client names stay out, as everywhere on the site.
// The three labs (RAG, GraphRAG, MCP) all read this same small corpus.
export interface Note {
  id: string
  title: string
  text: string
}

export const NOTES: readonly Note[] = [
  {
    id: 'profile',
    title: 'Who he is',
    text: 'Andrey Lopes is a front-end engineer based in Poços de Caldas, Brazil, working remotely. He has 7 years of experience building React and TypeScript applications, mostly for North American enterprise clients.',
  },
  {
    id: 'venturus',
    title: 'Venturus, 2020 to 2026',
    text: 'He spent six years and nine months at Venturus, from March 2020 to November 2026, on confidential client projects: acoustic data analysis, budgeting, stock research, factory station management and a supplier platform.',
  },
  {
    id: 'gantt',
    title: 'A Gantt chart from scratch',
    text: 'On a budgeting system, the planning view needed a Gantt chart that no charting library supported, so he built the chart from scratch. Data visualization and complex screens are a large part of his work.',
  },
  {
    id: 'performance',
    title: 'Load time cut by half',
    text: 'The same budgeting system kept its routes in huge files with no modules, no role separation and needless loops. He split the routes up, and page load time dropped by about 50 percent.',
  },
  {
    id: 'architecture',
    title: 'Architecture decisions',
    text: 'He defined the architecture, folder structure and libraries on three projects, two of them with the tech lead. On a stock and options research app he built the whole front end alone with React, Zustand, React Query, React Hook Form and Chakra UI.',
  },
  {
    id: 'supplier',
    title: 'Supplier and contract platform',
    text: 'His latest project was a supplier and contract platform for a large tech company: user management, work-time tracking, an admin area, role-based access control, an accessible purchase-order screen and Sentry set up from scratch.',
  },
  {
    id: 'factory',
    title: 'Factory stations',
    text: 'In 2025 he worked on factory station management: what each station needs to build a product, with bills of materials (BOM) and their items.',
  },
  {
    id: 'testing',
    title: 'Testing and quality',
    text: 'He keeps code safe to change with tests: Vitest, React Testing Library, Playwright and integration tests, in a codebase with more than 130 test files, plus SonarQube to watch complexity.',
  },
  {
    id: 'ai',
    title: 'AI in daily work',
    text: 'He uses AI coding agents every day. He built Claude Code skills and workflows that take a task to a pull request with human review, and an MCP server that reviews code against the team standards. His team delivered about 700 percent more work with its AI pipeline.',
  },
  {
    id: 'legacy',
    title: 'Where he started',
    text: 'His first job, in 2019 at MB Labs, was an Angular 8 and TypeScript front end on a .NET back end. Later he rewrote a legacy Java and JavaFX acoustic data system in React.',
  },
  {
    id: 'projects',
    title: 'Side projects',
    text: 'On his own time he built B3 Stock Analysis, which analyses Brazilian stocks with Next.js, Flask and the Claude API, an invoice bot for Telegram, and a CLI that writes Storybook stories with a local LLM.',
  },
  {
    id: 'simracing',
    title: 'Sim racing',
    text: 'Outside work he races in simulators. The hobby led to BR Setups, a Next.js platform where sim racers share car setups.',
  },
  {
    id: 'games',
    title: 'Video games',
    text: 'He plays video games in his free time outside work, GTA 6 among them.',
  },
  {
    id: 'movies',
    title: 'Movies',
    text: 'He likes movies, especially the Marvel films and Interstellar.',
  },
  {
    id: 'contact',
    title: 'Open to work',
    text: 'He is looking for a senior front-end or full-stack role, remote, on a team that values technical quality. Email: lopesandrey199@gmail.com.',
  },
  {
    id: 'education',
    title: 'Education',
    text: 'He studied Systems Analysis and Development at UNINTER from 2018 to 2020, after a technical course in information technology at Etec.',
  },
]
