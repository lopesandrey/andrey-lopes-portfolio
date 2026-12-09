// English is the source of truth: every other dictionary must provide the same keys.
export const en = {
  'intro.greetingCompany':
    'Hello, {company}.',
  'intro.role':
    'Front-end engineer with 7 years of experience in React and TypeScript, building complex interfaces.',
  'intro.privacy': 'These signals are read in your browser. Only the questions you type in the assistant are sent to a server.',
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
  'resume.download': 'Download résumé (PDF)',
  'graph.title':
    'The knowledge graph',
  'graph.explain':
    'Companies, projects, technologies and hobbies, and how they connect. Claude uses it for questions about relationships, such as how a hobby became a project. After an answer, the concepts it used are highlighted.',
  'graph.pick': 'Pick a concept',
  'graph.svgLabel':
    'Diagram of Andrey\'s career, projects and interests and how they connect',
  'rel.workedAt':
    'worked at',
  'rel.buildsWith':
    'builds with',
  'rel.uses':
    'uses',
  'rel.enjoys':
    'enjoys',
  'rel.hadProject':
    'had the project',
  'rel.needed':
    'needed a',
  'rel.adopted':
    'adopted',
  'rel.connectsTo':
    'connects to',
  'rel.ledTo':
    'led to',
  'rel.builtWith':
    'is built with',
  'rel.includes':
    'includes',
  'graph.legend': 'Legend',
  'graph.kind.person': 'Andrey',
  'graph.kind.company': 'Company',
  'graph.kind.project': 'Project',
  'graph.kind.tech': 'Technology',
  'graph.kind.hobby': 'Hobby',
  'graph.hint3d':
    'Drag to turn the graph. Click a shape, or pick a concept below, to see its connections.',
  'graph.relations': 'Connections',
  'graph.notes': 'Notes that mention it',
  'graph.hint':
    'Pick a concept to see its connections and the notes that mention it.',
  'footer.note':
    'Andrey Lopes, 2026.',
  'theme.dark': 'Dark mode',
  'hero.cta2':
    'Ask about me',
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
  'nav.labs':
    'How it works',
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
    'Worked on user management, work-time tracking and the admin area. Built role-based access control across front end and back end, including new admin profiles, and rebuilt the purchase-order screen and the account menu with a focus on accessibility. Added OpenAPI endpoints with integration tests, in a codebase with more than 130 test files. Set up Sentry from scratch, reduced the complexity flagged by SonarQube and built an MCP server that reviews code against the team\'s standards. The team built an AI pipeline from task analysis to review and build; my part was the Claude Code skills and workflows.',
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
  'ask.title':
    'Ask about my work',
  'ask.lead':
    'Claude answers from notes about my career, projects and interests, and cites the notes it used. Ask in English or Portuguese.',
  'ask.label':
    'Your question about Andrey',
  'ask.placeholder':
    'For example: has he built charts or dashboards?',
  'ask.submit':
    'Ask',
  'ask.suggestions':
    'Suggested questions',
  'ask.suggest1':
    'What has he built from scratch?',
  'ask.suggest2':
    'Has he worked on the back end?',
  'ask.suggest3':
    'How does he use AI at work?',
  'ask.suggest4':
    'How did a hobby turn into a project?',
  'ask.loading':
    'Claude is looking for the answer.',
  'ask.reading':
    'Reading the question',
  'ask.writing':
    'Checking what it found',
  'ask.sources':
    'Sources',
  'ask.citeLabel':
    'Source {n}',
  'ask.trace':
    'How this answer was built',
  'ask.step.search':
    'Searched the notes for "{query}": {count} found',
  'ask.step.note':
    'Read the note "{title}"',
  'ask.step.graph':
    'Followed the graph from {concept}: {count} connections',
  'ask.meta':
    'Model: {model}. Answers can contain mistakes; the sources are the reference.',
  'ask.offline':
    'The assistant is offline right now.',
  'ask.fallbackTitle':
    'These notes match the words in your question:',
  'ask.limited':
    'Too many questions in a short time. Try again in a few minutes.',
  'ask.invalid':
    'That question could not be sent. Keep it under 300 characters.',
  'ask.refused':
    'The assistant declined that question. Try asking about my work, projects or interests.',
  'ask.failed':
    'Something went wrong while answering. Try again.',
  'how.title':
    'How the assistant works',
  'how.lead':
    'The question field at the top is a small RAG system running on a real model.',
  'how.step1':
    'Your question goes to a server function that calls Claude Haiku 5.5. The API key stays on the server, and each visitor has a request limit.',
  'how.step2':
    'Claude searches {count} notes about me and a knowledge graph with three read-only tools, and rewords the search when the first try misses.',
  'how.step3':
    'It answers only from what it found and cites each note. When the notes do not cover something, it says so.',
  'graph.hintHits':
    'Highlighted: the concepts behind the last answer. Pick one to see its connections.',
  'rel.built':
    'built',
  'rel.usedTech':
    'used',
} as const

export type MessageKey = keyof typeof en
