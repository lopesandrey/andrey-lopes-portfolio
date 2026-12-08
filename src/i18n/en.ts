// English is the source of truth: every other dictionary must provide the same keys.
export const en = {
  'intro.greetingCompany': 'Hello, {company}. Thanks for stopping by.',
  'intro.greetingGeneric': 'Hello. Thanks for stopping by.',
  'intro.role':
    'Front-end-led full-stack engineer working with React and TypeScript, learning AI engineering in public.',
  'intro.privacy': "This page's code sends nothing about you anywhere.",
  'intro.captionsTitle': 'What your browser told me',
  'lang.toggleLabel': 'Language',
  'lang.en': 'English',
  'lang.pt': 'Português',
  'adapt.locale': "I picked the language from your browser's language list, defaulting to English.",
  'adapt.theme':
    "I set the {theme} theme from your browser's color-scheme preference, light unless it asks for dark. The button above overrides it.",
  'adapt.tier':
    'I rated your device {tier} from its screen size, input type and device hints; a 3D scene, planned next, will use that to decide how much to draw.',
  'adapt.motion': 'I turned the animation down because your browser asked for reduced motion.',
  'adapt.greeting': 'I greeted {company} by name because the link you followed included it.',
  'adapt.referrer': 'I noticed you arrived from {host}, the site your browser said linked here.',
  'hero.cta': 'See my work',
  'lenses.title': 'Labs: AI engineering in practice',
  'lenses.intro':
    'Things I built to learn and to show how these techniques work. All four use the same public data, the React Router documentation, so you can compare how each one sees it. Pick one.',
  'lens.rag.name': 'RAG',
  'lens.rag.desc':
    'Finds the passages most relevant to a question and hands them to a language model as context.',
  'lens.graph.name': 'GraphRAG',
  'lens.graph.desc':
    'Turns the data into entities and relations, so answers can follow connections, not just similar words.',
  'lens.mcp.name': 'MCP server',
  'lens.mcp.desc':
    'Exposes the same data as tools that any MCP-capable assistant can call, through a read-only, rate-limited server.',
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
    'Built in the open, one demo at a time. Planned next: the MCP handler as a public remote server, the real fine-tuning run and a Claude-powered station.',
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
  'stat.years': 'years building web applications',
  'stat.load': 'faster load after a routing rework',
  'stat.tests': 'test files in the codebase I maintained',
  'skills.title': 'Skills',
  'skills.frontend': 'Front end',
  'skills.backend': 'Back end',
  'skills.quality': 'Quality and operations',
  'skills.ai': 'AI engineering',
  'contact.title': 'Let us talk',
  'contact.body':
    'I am looking for a full-stack or front-end engineer role, ideally in a team that cares about quality and the practical use of AI in development.',
  'nav.label': 'Sections',
  'nav.labs': 'Labs',
  'nav.contact': 'Contact',
  'intro.greetingEyebrow': 'Software engineer',
  'about.title':
    'Seven years of React, most of them deciding how things are built',
  'about.p1':
    'I am a front-end engineer from Brazil. Since 2019 I have built web applications for North American enterprise clients, always in TypeScript, mostly React, with Node.js when the feature needed both ends.',
  'about.p2':
    'Over time my job moved from building screens to deciding structure. On three projects I chose the architecture, folder structure and libraries, two of them together with the tech lead and one on my own. I care about code the next person can change safely, so tests, modular routes and clear role boundaries come up in most of my work.',
  'about.p3':
    'Lately I use AI coding agents every day and help teams wire them into how they deliver. The labs further down are how I learn the parts I have not used at work yet.',
  'about.note':
    'Client work is confidential, so projects are described without names. Numbers are from my own records.',
  'about.venturus.period':
    'Mar 2020 to Nov 2026',
  'about.venturus.role':
    'Development Analyst, Venturus',
  'about.ch1.title':
    'Supplier and contract platform, large tech company',
  'about.ch1.period':
    '2025 to 2026',
  'about.ch1.body':
    'Built role-based access across front and back end, rebuilt the purchase-order screen with accessibility in mind, and set up Sentry from scratch. I also helped the team build an AI pipeline from task analysis to review and build; the team delivered about 7 times more than the year before, and my part was Claude Code skills and workflows.',
  'about.ch2.title':
    'Budgeting system with approval flows',
  'about.ch2.period':
    '2023 to 2024',
  'about.ch2.body':
    'Main front-end contributor; chose the architecture with the tech lead. The routes lived in huge files with no modules, no role separation and needless loops. I split them up, and load time dropped by about 50%.',
  'about.ch3.title':
    'Stock-market web application',
  'about.ch3.period':
    'Non-confidential',
  'about.ch3.body':
    'Built the whole front end alone, from an empty repository: architecture, structure and libraries (React, Zustand, React Query, React Hook Form, Yup, Chakra UI, React Router).',
  'about.ch4.title':
    'Budget planning and a legacy rewrite',
  'about.ch4.period':
    '2023 and earlier',
  'about.ch4.body':
    'Moved a project to Vite and Vitest, upgraded Ant Design and delivered Tableau dashboards. Earlier, rewrote a Java and JavaFX acoustic-data system in React.',
  'about.mb.period':
    'Aug 2019 to Feb 2020',
  'about.mb.role':
    'Front-end Web Developer, MB Labs',
  'about.mb.body':
    'First professional role: Angular and TypeScript front end on a .NET back end.',
  'featured.title':
    'B3 Stock Analysis',
  'featured.lead':
    'A side project I built end to end and published: analysis of Brazilian stocks, with Claude explaining each signal in plain language.',
  'featured.problemTitle':
    'The problem',
  'featured.problem':
    'Retail investors in Brazil get charts and numbers but little reasoning. I wanted a tool that scores a stock, shows why, and checks its own past calls against real prices.',
  'featured.builtTitle':
    'What I built',
  'featured.built':
    'An analysis engine (scoring, candlestick patterns, market structure, multi-timeframe signals), a scanner over the IBOV index, backtesting of past recommendations, a paper-trading simulator and magic-link sign-in.',
  'featured.stackTitle':
    'Stack',
  'featured.size':
    'About 24 thousand lines of Python and 16 thousand of TypeScript. The interface is in Portuguese.',
  'featured.link':
    'See the code on GitHub',
  'nav.about':
    'About',
  'nav.project':
    'Project',
  'featured.moreTitle':
    'Also on GitHub',
  'more.brsetups':
    'Sim-racing setup sharing platform. Next.js 16, Supabase, Cloudflare R2.',
  'more.invoice':
    'Telegram bot that reminds me to invoice, builds the PDF and emails it after I approve. Node.js, Docker.',
  'more.story':
    'CLI that writes Storybook stories for React components with a local LLM (Ollama).',
} as const

export type MessageKey = keyof typeof en
