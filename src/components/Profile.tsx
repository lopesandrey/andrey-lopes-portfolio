import { makeTranslator, type Locale, type MessageKey } from '../i18n'

const LINKEDIN_URL = 'https://www.linkedin.com/in/lopes-andrey/'
const GITHUB_URL = 'https://github.com/lopesandrey'

const STATS: readonly { value: string; label: MessageKey }[] = [
  { value: '7+', label: 'stat.years' },
  { value: '~50%', label: 'stat.load' },
  { value: '130+', label: 'stat.tests' },
]

const WORK: readonly { title: MessageKey; body: MessageKey }[] = [
  { title: 'work.1.title', body: 'work.1.body' },
  { title: 'work.2.title', body: 'work.2.body' },
  { title: 'work.3.title', body: 'work.3.body' },
  { title: 'work.4.title', body: 'work.4.body' },
  { title: 'work.5.title', body: 'work.5.body' },
]

const SKILLS: readonly { label: MessageKey; items: readonly string[] }[] = [
  {
    label: 'skills.frontend',
    items: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Ant Design'],
  },
  { label: 'skills.backend', items: ['Node.js', 'Express', 'OpenAPI', 'Domain-Driven Design'] },
  {
    label: 'skills.quality',
    items: ['Vitest', 'React Testing Library', 'Playwright', 'Sentry', 'SonarQube'],
  },
  { label: 'skills.ai', items: ['Claude Code', 'MCP', 'AI agents', 'RAG', 'GraphRAG'] },
]

export function Stats({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <ul className="stats">
      {STATS.map((stat) => (
        <li key={stat.label}>
          <span className="stat-value">{stat.value}</span>
          <span className="stat-label">{t(stat.label)}</span>
        </li>
      ))}
    </ul>
  )
}

export function Experience({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <section className="block" id="experience" aria-labelledby="experience-title">
      <p className="eyebrow">02 / {t('nav.experience')}</p>
      <h2 id="experience-title" className="block-title">
        {t('exp.title')}
      </h2>
      <ol className="timeline">
        <li>
          <p className="timeline-period">{t('exp.venturus.period')}</p>
          <h3 className="timeline-role">{t('exp.venturus.role')}</h3>
          <p>{t('exp.venturus.summary')}</p>
        </li>
        <li>
          <p className="timeline-period">{t('exp.mb.period')}</p>
          <h3 className="timeline-role">{t('exp.mb.role')}</h3>
          <p>{t('exp.mb.summary')}</p>
        </li>
      </ol>
    </section>
  )
}

export function Work({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <section className="block" id="work" aria-labelledby="work-title">
      <p className="eyebrow">01 / {t('nav.work')}</p>
      <h2 id="work-title" className="block-title">
        {t('work.title')}
      </h2>
      <p className="block-lead">{t('work.intro')}</p>
      <ul className="work-grid">
        {WORK.map((item) => (
          <li key={item.title} className="work-card">
            <h3 className="work-title">{t(item.title)}</h3>
            <p>{t(item.body)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Skills({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <section className="block" id="skills" aria-labelledby="skills-title">
      <p className="eyebrow">03 / {t('skills.title')}</p>
      <h2 id="skills-title" className="block-title">
        {t('skills.title')}
      </h2>
      <div className="skill-groups">
        {SKILLS.map((group) => (
          <div key={group.label}>
            <h3 className="explain-title">{t(group.label)}</h3>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Contact({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <section className="block contact" id="contact" aria-labelledby="contact-title">
      <p className="eyebrow">05 / {t('nav.contact')}</p>
      <h2 id="contact-title" className="block-title">
        {t('contact.title')}
      </h2>
      <p className="block-lead">{t('contact.body')}</p>
      <div className="contact-links">
        <a className="cta" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className="cta cta-outline" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </section>
  )
}
