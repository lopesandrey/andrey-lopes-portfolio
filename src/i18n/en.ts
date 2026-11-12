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
  'hero.cta': 'Explore the demos',
  'lenses.title': 'One dataset, four lenses',
  'lenses.intro':
    'Every demo here works on the same public data, the React Router documentation, so you can compare how each technique sees it. Each card says what it is and whether it runs yet.',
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
    'Built in the open, one demo at a time. Planned next: the MCP handler as a public remote server, a fine-tuning evaluation and a Claude-powered station.',
  'theme.dark': 'Dark mode',
  'mcp.title': 'MCP: let any assistant use the data',
  'mcp.explain':
    'MCP (Model Context Protocol) is a standard way for an AI assistant to call tools. This is a real, read-only MCP handler with three tools over the same notes and graph. Pick a request, edit it if you like, and send it: you see the exact JSON an assistant would send and receive. For now it runs in your browser; the same handler is planned to be served as a public remote server, with rate limits.',
  'mcp.templates': 'Request examples',
  'mcp.request': 'Request (JSON-RPC)',
  'mcp.send': 'Send request',
  'mcp.response': 'Response',
  'mcp.waiting': 'Press "Send request" to see the response.',
} as const

export type MessageKey = keyof typeof en
