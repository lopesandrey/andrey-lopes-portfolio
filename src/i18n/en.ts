// English is the source of truth: every other dictionary must provide the same keys.
export const en = {
  'intro.greetingCompany':
    'Hello, {company}.',
  'intro.role':
    'Front-end engineer with 7 years of experience building React and TypeScript applications for North American enterprise clients.',
  'intro.privacy': "This page's code sends nothing about you anywhere.",
  'intro.captionsTitle': 'What your browser told me',
  'lang.toggleLabel': 'Language',
  'lang.en': 'English',
  'lang.pt': 'Português',
  'adapt.locale': "I picked the language from your browser's language list, defaulting to English.",
  'adapt.theme':
    "I set the {theme} theme from your browser's color-scheme preference, light unless it asks for dark. The button above overrides it.",
  'adapt.tier':
    'I rated your device {tier} from its screen size, input type and device hints.',
  'adapt.motion': 'I turned the animation down because your browser asked for reduced motion.',
  'adapt.greeting': 'I greeted {company} by name because the link you followed included it.',
  'adapt.referrer': 'I noticed you arrived from {host}, the site your browser said linked here.',
  'hero.cta': 'See my work',
  'lenses.title':
    'Labs',
  'lenses.intro':
    'Small demos of AI techniques over 14 notes from the React Router documentation. They run in your browser.',
  'lens.rag.name': 'RAG',
  'lens.rag.desc':
    'Finds the passages most relevant to a question and hands them to a language model as context.',
  'lens.graph.name': 'GraphRAG',
  'lens.graph.desc':
    'Turns the data into entities and relations, so answers can follow connections, not just similar words.',
  'lens.mcp.name': 'MCP server',
  'lens.mcp.desc':
    'Exposes the same data as tools that an MCP-capable assistant can call. Read-only; runs in the browser for now.',
  'lens.ft.name': 'Fine-tuning',
  'lens.ft.desc':
    'Trains a small open model on the data and shows an honest before-and-after evaluation.',
  'status.live': 'Runs in your browser now',
  'status.next': 'Planned next',
  'explain.title': 'What you are seeing',
  'rag.title': 'RAG: retrieve before you answer',
  'rag.explain':
    'Your question is turned into numbers and compared with 14 short notes about React Router. The closest notes are ranked below. In a full RAG system the top notes are pasted into the prompt of a language model, which answers using them. This demo runs entirely in your browser with classic keyword scoring (TF-IDF), which misses synonyms; the next version swaps in neural embeddings.',
  'rag.label': 'Ask about React Router',
  'rag.placeholder': 'For example: how do I load data before a page renders?',
  'rag.examples': 'Try one:',
  'rag.corpusNote': 'The notes are in English, so questions work best in English.',
  'rag.results': 'Top matches',
  'rag.score': 'similarity {score}',
  'rag.matched': 'matched: {terms}',
  'rag.none': 'No note shares a meaningful word with that question. Try other words.',
  'rag.empty': 'Type a question or pick an example.',
  'rag.promptSummary': 'Show the prompt a language model would receive',
  'rag.promptIntro': 'Answer the question using only these notes.',
  'graph.title': 'GraphRAG: follow the connections',
  'graph.explain':
    'The same notes, read as a graph. Concepts are nodes and relations are links. Pick a concept to see what it connects to and which notes mention it. A graph can answer questions like "what is affected when this changes?" by walking links, which similarity search alone cannot do. This graph is hand-built from the 14 notes; the next version is extracted automatically by a language model.',
  'graph.pick': 'Pick a concept',
  'graph.svgLabel': 'Diagram of React Router concepts and how they relate',
  'graph.relations': 'Connections',
  'graph.notes': 'Notes that mention it',
  'graph.hint': 'Select a concept to see its connections.',
  'rel.defines': 'defines',
  'rel.runs': 'runs',
  'rel.renders': 'renders',
  'rel.exposes': 'exposes',
  'rel.guardedBy': 'is guarded by',
  'rel.loadsVia': 'can load through',
  'rel.submitsTo': 'submits to',
  'rel.triggers': 'triggers',
  'rel.reruns': 'reruns',
  'rel.navigatesTo': 'navigates to',
  'rel.tracks': 'tracks',
  'footer.note':
    'Andrey Lopes, 2026.',
  'theme.dark': 'Dark mode',
  'mcp.title': 'MCP: let any assistant use the data',
  'mcp.explain':
    'MCP (Model Context Protocol) is a standard way for an AI assistant to call tools. This is a real, read-only MCP handler with three tools over the same notes and graph. Pick a request, edit it if you like, and send it: you see the exact JSON an assistant would send and receive. For now it runs in your browser; the same handler is planned to be served as a public remote server, with rate limits.',
  'mcp.templates': 'Request examples',
  'mcp.request': 'Request (JSON-RPC)',
  'mcp.send': 'Send request',
  'mcp.response': 'Response',
  'mcp.waiting': 'Press "Send request" to see the response.',
  'status.preview': 'Preview with sample numbers',
  'ft.title': 'Fine-tuning: measure before you claim',
  'ft.explain':
    'Fine-tuning teaches a small open model new habits by training it on your own data. The part that matters is the evaluation: ask the model questions it never saw in training, before and after, and compare. Here the questions are about React Router, and the two things measured are how often the answer is correct and how often the model invents an API that does not exist.',
  'ft.step1.title': '1. Split the data',
  'ft.step1.body': 'Question-and-answer pairs from the notes; a part is held out and never used for training.',
  'ft.step2.title': '2. Train with LoRA',
  'ft.step2.body': 'A small adapter is trained on a small open model, which is cheap and leaves the base model untouched.',
  'ft.step3.title': '3. Compare on held-out questions',
  'ft.step3.body': 'The base model and the tuned model answer the same unseen questions and are scored the same way.',
  'ft.illustrative':
    'Illustrative layout only. These numbers are placeholders, not a measured result: no model has been trained yet. The real run is planned and will replace them.',
  'ft.resultsTitle': 'Base model vs tuned model',
  'ft.metric.correct': 'Answered correctly',
  'ft.metric.invented': 'Invented a non-existent API',
  'ft.higherBetter': 'higher is better',
  'ft.lowerBetter': 'lower is better',
  'ft.base': 'Base',
  'ft.tuned': 'Tuned',
  'ft.honesty':
    'A small held-out set gives rough numbers, not proof. The real page will state the number of questions, the model, the training cost and the failures too.',
  'hero.cta2': 'Try the labs',
  'skills.title': 'Skills',
  'skills.frontend': 'Front end',
  'skills.backend': 'Back end',
  'skills.quality': 'Quality and operations',
  'skills.ai': 'AI engineering',
  'contact.title':
    'Let\'s talk',
  'contact.body':
    'I am looking for a senior front-end or full-stack role. Based in Poços de Caldas, Brazil, working remotely.',
  'nav.label': 'Sections',
  'nav.labs': 'Labs',
  'nav.contact': 'Contact',
  'intro.greetingEyebrow':
    'Front-end engineer',
  'about.title':
    'Front-end engineer for complex business applications',
  'about.p1':
    'Front-end engineer with 7 years of experience, mostly on enterprise applications for North American clients, using React and TypeScript, with Node.js on the back end in my most recent project.',
  'about.p2':
    'The systems I work on carry heavy business rules: approval flows, role-based permissions and screens that present a large amount of data at once. My focus is on components that handle that complexity and stay maintainable. This includes data visualization; when no charting library supported the required behavior, I built a Gantt chart from scratch.',
  'about.p3':
    'On three projects I defined the architecture, structure and libraries, two of them with the tech lead and one independently. I use AI coding agents daily and have helped integrate them into a team\'s delivery process.',
  'about.note':
    'Client work is confidential, so projects are described without names.',
  'about.venturus.period':
    'Mar 2020 to Nov 2026',
  'about.venturus.role':
    'Development Analyst, Venturus',
  'about.ch1.title':
    'Supplier and contract platform, large tech company',
  'about.ch1.period':
    'Dec 2025 to Nov 2026',
  'about.ch2.title':
    'Factory station management',
  'about.ch2.period':
    '2025',
  'about.ch2.body':
    'Front end for managing factory stations: what each station needs to build a product, with its bills of materials (BOM) and their items.',
  'about.ch3.title':
    'Stock and options research application',
  'about.ch3.period':
    '2025, a few months',
  'about.ch3.body':
    'Built the whole front end alone, from an empty repository, and chose the architecture, structure and libraries: React, Zustand, React Query, React Hook Form, Yup, Chakra UI and React Router.',
  'about.ch4.title':
    'Budgeting system with approval flows',
  'about.ch4.period':
    '2022 to 2024',
  'about.ch4.body':
    'Main front-end contributor; chose the architecture with the tech lead and built the approval flows. Built a Gantt chart from scratch because no charting library supported the planning view the system needed. The routes lived in huge files with no modules, no role separation and needless loops. I split them up, and load time dropped by about 50%.',
  'about.mb.period':
    'Aug 2019 to Feb 2020',
  'about.mb.role':
    'Front-end Web Developer, MB Labs',
  'about.mb.body':
    'First professional role: Angular 8 and TypeScript front end on a .NET back end.',
  'nav.about':
    'About',
  'nav.project':
    'Projects',
  'about.ch5.title':
    'Budget planning',
  'about.ch5.period':
    '2023',
  'about.ch5.body':
    'Defined the architecture with the tech lead, moved the project to Vite and Vitest, upgraded Ant Design and delivered Tableau dashboards for budget analysis.',
  'chart.title':
    'Career timeline, 2019 to 2026',
  'chart.mb':
    'MB Labs',
  'chart.venturus':
    'Venturus',
  'chart.planning':
    'Budget planning',
  'chart.budgeting':
    'Budgeting system',
  'chart.supplier':
    'Supplier and contract platform',
  'glance.title':
    'At a glance',
  'glance.role':
    'Role',
  'glance.roleValue':
    'Front-end engineer, React and TypeScript',
  'glance.exp':
    'Experience',
  'glance.expValue':
    '7 years, North American enterprise clients',
  'glance.focus':
    'Focus',
  'glance.focusValue':
    'Complex business UIs, data-dense screens, architecture',
  'glance.location':
    'Location',
  'glance.locationValue':
    'Brazil, remote',
  'glance.status':
    'Status',
  'glance.statusValue':
    'Open to senior front-end and full-stack roles',
  'intro.adaptSummary':
    'How this page adapted to your browser',
  'projects.title':
    'Personal projects',
  'projects.lead':
    'Built on my own time. The code is public.',
  'projects.link':
    'View on GitHub',
  'project.b3':
    'Analysis of Brazilian stocks: scoring, candlestick patterns, an IBOV scanner and backtesting of past recommendations, with Claude explaining each signal.',
  'project.brsetups':
    'Platform for sharing sim-racing car setups, with accounts and file storage.',
  'project.invoice':
    'Telegram bot that reminds me to invoice, builds the PDF and emails it after I approve a preview.',
  'project.story':
    'CLI that writes Storybook stories for React components using a local LLM.',
  'intro.photoAlt':
    'Portrait of Andrey Lopes',
  'about.ch1.body':
    'Worked on user management, work-time tracking and the admin area. Built role-based access control across front end and back end, including new admin profiles, and rebuilt the purchase-order screen and the account menu with a focus on accessibility. Added OpenAPI endpoints with integration tests, in a codebase with more than 130 test files. Set up Sentry from scratch, reduced the complexity flagged by SonarQube and built an MCP server that reviews code against the team\'s standards. The team built an AI pipeline from task analysis to review and build, and delivered about 700% more than the previous year; my part was the Claude Code skills and workflows.',
  'about.ch6.title':
    'Acoustic data analysis',
  'about.ch6.period':
    '2020 to 2022',
  'about.ch6.body':
    'Rewrote a Java and JavaFX desktop system in React.',
  'chart.stations':
    'Factory station management',
  'chart.research':
    'Stock and options research',
  'chart.acoustic':
    'Acoustic data analysis',
} as const

export type MessageKey = keyof typeof en
