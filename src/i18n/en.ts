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
    "I set the {theme} theme from your browser's color-scheme preference, light unless it asks for dark.",
  'adapt.tier':
    'I chose the {tier} version of the 3D scene based on your screen size, input type and device hints.',
  'adapt.motion': 'I turned the animation down because your browser asked for reduced motion.',
  'adapt.greeting': 'I greeted {company} by name because the link you followed included it.',
  'adapt.referrer': 'I noticed you arrived from {host}, the site your browser said linked here.',
} as const

export type MessageKey = keyof typeof en
