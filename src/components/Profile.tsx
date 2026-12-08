import { makeTranslator, type Locale, type MessageKey } from '../i18n'

const LINKEDIN_URL = 'https://www.linkedin.com/in/lopes-andrey/'
const GITHUB_URL = 'https://github.com/lopesandrey'

const STATS: readonly { value: string; label: MessageKey }[] = [
  { value: '7+', label: 'stat.years' },
  { value: '~50%', label: 'stat.load' },
  { value: '130+', label: 'stat.tests' },
]

const CHAPTERS: readonly { title: MessageKey; period: MessageKey; body: MessageKey }[] = [
  { title: 'about.ch1.title', period: 'about.ch1.period', body: 'about.ch1.body' },
  { title: 'about.ch2.title', period: 'about.ch2.period', body: 'about.ch2.body' },
  { title: 'about.ch3.title', period: 'about.ch3.period', body: 'about.ch3.body' },
  { title: 'about.ch4.title', period: 'about.ch4.period', body: 'about.ch4.body' },
]

const FEATURED_URL = 'https://github.com/lopesandrey/stock-analysis'
const FEATURED_STACK = ['Next.js 16', 'React 19', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'Python', 'Flask', 'Claude API', 'Docker']

const MORE: readonly { name: string; url: string; body: MessageKey }[] = [
  { name: 'br-setups', url: 'https://github.com/lopesandrey/br-setups', body: 'more.brsetups' },
  { name: 'invoice-bot', url: 'https://github.com/lopesandrey/invoice-bot', body: 'more.invoice' },
  { name: 'generate-story', url: 'https://github.com/lopesandrey/generate-story', body: 'more.story' },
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

export function About({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <section className="block about" id="about" aria-labelledby="about-title">
      <p className="eyebrow">01 / {t('nav.about')}</p>
      <h2 id="about-title" className="block-title">
        {t('about.title')}
      </h2>
      <div className="about-grid">
        <div className="about-prose">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p>{t('about.p3')}</p>
          <p className="about-note">{t('about.note')}</p>
        </div>
        <ol className="timeline">
          <li>
            <p className="timeline-period">{t('about.venturus.period')}</p>
            <h3 className="timeline-role">{t('about.venturus.role')}</h3>
            <ul className="chapters">
              {CHAPTERS.map((chapter) => (
                <li key={chapter.title}>
                  <h4 className="chapter-title">
                    {t(chapter.title)} <span className="chapter-period">{t(chapter.period)}</span>
                  </h4>
                  <p>{t(chapter.body)}</p>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <p className="timeline-period">{t('about.mb.period')}</p>
            <h3 className="timeline-role">{t('about.mb.role')}</h3>
            <p>{t('about.mb.body')}</p>
          </li>
        </ol>
      </div>
    </section>
  )
}

export function Featured({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <section className="block" id="project" aria-labelledby="project-title">
      <p className="eyebrow">02 / {t('nav.project')}</p>
      <article className="featured">
        <h2 id="project-title" className="block-title">
          {t('featured.title')}
        </h2>
        <p className="block-lead">{t('featured.lead')}</p>
        <div className="featured-cols">
          <div>
            <h3 className="explain-title">{t('featured.problemTitle')}</h3>
            <p>{t('featured.problem')}</p>
          </div>
          <div>
            <h3 className="explain-title">{t('featured.builtTitle')}</h3>
            <p>{t('featured.built')}</p>
          </div>
        </div>
        <h3 className="explain-title">{t('featured.stackTitle')}</h3>
        <ul className="chips">
          {FEATURED_STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="featured-size">{t('featured.size')}</p>
        <a className="cta" href={FEATURED_URL} target="_blank" rel="noopener noreferrer">
          {t('featured.link')}
        </a>
      </article>
      <h3 className="explain-title more-title">{t('featured.moreTitle')}</h3>
      <ul className="more-list">
        {MORE.map((item) => (
          <li key={item.name}>
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              {item.name}
            </a>
            <span>{t(item.body)}</span>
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
