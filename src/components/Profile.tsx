import { RESUME } from '../lib/resume'
import { CareerChart } from './CareerChart'
import { makeTranslator, type Locale, type MessageKey } from '../i18n'

const EMAIL = 'lopesandrey199@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/lopes-andrey/'
const GITHUB_URL = 'https://github.com/lopesandrey'

const CHAPTERS: readonly { title: MessageKey; period: MessageKey; body: MessageKey }[] = [
  { title: 'about.ch1.title', period: 'about.ch1.period', body: 'about.ch1.body' },
  { title: 'about.ch2.title', period: 'about.ch2.period', body: 'about.ch2.body' },
  { title: 'about.ch3.title', period: 'about.ch3.period', body: 'about.ch3.body' },
  { title: 'about.ch4.title', period: 'about.ch4.period', body: 'about.ch4.body' },
  { title: 'about.ch5.title', period: 'about.ch5.period', body: 'about.ch5.body' },
  { title: 'about.ch6.title', period: 'about.ch6.period', body: 'about.ch6.body' },
]

const PROJECTS: readonly { name: string; repo: string; body: MessageKey; stack: string }[] = [
  { name: 'B3 Stock Analysis', repo: 'stock-analysis', body: 'project.b3', stack: 'Next.js · React 19 · Flask · Claude API' },
  { name: 'BR Setups', repo: 'br-setups', body: 'project.brsetups', stack: 'Next.js · Supabase · Cloudflare R2' },
  { name: 'invoice-bot', repo: 'invoice-bot', body: 'project.invoice', stack: 'Node.js · Telegram Bot API · Docker' },
  { name: 'generate-story', repo: 'generate-story', body: 'project.story', stack: 'TypeScript · Ollama · Storybook' },
]

const SKILLS: readonly { label: MessageKey; items: readonly string[] }[] = [
  {
    label: 'skills.frontend',
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'Redux Toolkit',
      'TanStack Query',
      'Zustand',
      'React Hook Form',
      'Zod',
      'Tailwind CSS',
      'styled-components',
      'Radix UI',
      'Ant Design',
      'Vite',
    ],
  },
  { label: 'skills.backend', items: ['Node.js', 'Express', 'OpenAPI', 'Docker'] },
  {
    label: 'skills.quality',
    items: ['Vitest', 'React Testing Library', 'Playwright', 'Sentry', 'SonarQube'],
  },
  { label: 'skills.ai', items: ['Claude API', 'RAG', 'MCP servers', 'Agent workflows', 'Claude Code', 'Ollama'] },
]

export function About({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <section className="block about" id="about" aria-labelledby="about-title">
      <p className="eyebrow">{t('nav.about')}</p>
      <h2 id="about-title" className="block-title">
        {t('about.title')}
      </h2>
      <CareerChart locale={locale} />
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

export function Projects({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <section className="block" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title" className="block-title">
        {t('projects.title')}
      </h2>
      <p className="block-lead">{t('projects.lead')}</p>
      <ul className="project-grid">
        {PROJECTS.map((project) => (
          <li key={project.repo} className="project-card">
            <h3 className="project-name">{project.name}</h3>
            <p>{t(project.body)}</p>
            <p className="project-stack">{project.stack}</p>
            <a
              className="project-link"
              href={`https://github.com/lopesandrey/${project.repo}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('projects.link')}
              <span className="visually-hidden">: {project.name}</span>
            </a>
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
      <h2 id="skills-title" className="block-title">
        {t('skills.title')}
      </h2>
      <dl className="skill-rows">
        {SKILLS.map((group) => (
          <div key={group.label}>
            <dt>{t(group.label)}</dt>
            <dd>{group.items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Contact({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <section className="block contact" id="contact" aria-labelledby="contact-title">
      <p className="eyebrow">{t('nav.contact')}</p>
      <h2 id="contact-title" className="block-title">
        {t('contact.title')}
      </h2>
      <p className="block-lead">{t('contact.body')}</p>
      <div className="contact-links">
        <a className="cta" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <a className="cta cta-outline" href={RESUME[locale].href} download={RESUME[locale].filename}>
          {t('resume.download')}
        </a>
        <a className="cta cta-outline" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className="cta cta-outline" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </section>
  )
}
