import { RESUME } from '../lib/resume'
import { useId, type ReactNode } from 'react'
import { translate, type Locale, type MessageKey } from '../i18n'
import type { AskAnswer } from '../shared/ask'
import { describeAdaptations } from '../signals/deriveSignals'
import { AskPanel } from './AskPanel'
import type { VisitorSignals } from '../signals/types'

const OWNER_NAME = 'Andrey Lopes'

const CHIPS = ['React', 'TypeScript', 'Node.js', 'Claude Code', 'MCP'] as const

const LOCALES: readonly { locale: Locale; labelKey: 'lang.en' | 'lang.pt' }[] = [
  { locale: 'en', labelKey: 'lang.en' },
  { locale: 'pt', labelKey: 'lang.pt' },
]

const GLANCE: readonly { label: MessageKey; value: MessageKey }[] = [
  { label: 'glance.role', value: 'glance.roleValue' },
  { label: 'glance.exp', value: 'glance.expValue' },
  { label: 'glance.focus', value: 'glance.focusValue' },
  { label: 'glance.location', value: 'glance.locationValue' },
  { label: 'glance.status', value: 'glance.statusValue' },
]

const NAV: readonly { href: string; label: MessageKey }[] = [
  { href: '#about', label: 'nav.about' },
  { href: '#projects', label: 'nav.project' },
  { href: '#labs', label: 'nav.labs' },
  { href: '#contact', label: 'nav.contact' },
]

interface IntroProps {
  signals: VisitorSignals
  locale: Locale
  onLocaleChange: (locale: Locale) => void
  /** Extra controls rendered next to the language toggle (for example the theme toggle). */
  controls?: ReactNode
  /** Called with each answer from the assistant, or null after an error. */
  onAnswer?: (answer: AskAnswer | null) => void
}

// Every value that comes from the visitor's environment (company, referrer
// host) is passed to translate() and rendered as a React text node, so it can
// never be interpreted as markup.
export function Intro({ signals, locale, onLocaleChange, controls, onAnswer = () => {} }: IntroProps) {
  const titleId = useId()
  const captionsId = useId()
  const glanceId = useId()
  const t = (key: Parameters<typeof translate>[1], params?: Record<string, string>) =>
    translate(locale, key, params)

  const greeting =
    signals.forCompany === null ? null : t('intro.greetingCompany', { company: signals.forCompany })

  // Elements that animate carry a `motion-` class; none is rendered when the
  // visitor asked for reduced motion.
  const fadeIn = signals.reducedMotion ? 'intro' : 'intro motion-fade-in'

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#top" aria-label={OWNER_NAME}>
            AL
          </a>
          <nav className="nav" aria-label={t('nav.label')}>
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {t(item.label)}
              </a>
            ))}
          </nav>
          <div className="toolbar">
            {controls}
            <div className="lang-toggle" role="group" aria-label={t('lang.toggleLabel')}>
              {LOCALES.map((option) => (
                <button
                  key={option.locale}
                  type="button"
                  lang={option.locale}
                  className="lang-button"
                  aria-pressed={locale === option.locale}
                  onClick={() => onLocaleChange(option.locale)}
                >
                  {t(option.labelKey)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section id="top" className={fadeIn} aria-labelledby={titleId}>
        <div className="hero-grid">
          <div>
            <div className="intro-identity">
              <img
                className="intro-photo"
                src="/andrey-lopes.webp"
                alt={t('intro.photoAlt')}
                width={480}
                height={480}
                decoding="async"
              />
              <div>
                <p className="eyebrow">{t('intro.greetingEyebrow')}</p>
                <h1 id={titleId} className="intro-name">
                  {OWNER_NAME}
                </h1>
              </div>
            </div>
            <p className="intro-role">{t('intro.role')}</p>
            <ul className="chips" aria-hidden="true">
              {CHIPS.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
            {greeting === null ? null : <p className="intro-greeting">{greeting}</p>}
            <div className="hero-actions">
              <a className="cta" href="#about">
                {t('hero.cta')}
              </a>
              <a className="cta cta-outline" href="#ask">
                {t('hero.cta2')}
              </a>
              <a className="hero-resume" href={RESUME[locale].href} download={RESUME[locale].filename}>
                {t('resume.download')}
              </a>
            </div>
          </div>
          <aside className="glance" aria-labelledby={glanceId}>
            <h2 id={glanceId} className="glance-title">
              {t('glance.title')}
            </h2>
            <dl className="glance-list">
              {GLANCE.map((item) => (
                <div key={item.label}>
                  <dt>{t(item.label)}</dt>
                  <dd>{t(item.value)}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
        <AskPanel locale={locale} onAnswer={onAnswer} />
        <details className="adapt">
          <summary>{t('intro.adaptSummary')}</summary>
          <section className="captions" aria-labelledby={captionsId}>
            <h2 id={captionsId} className="captions-title">
              {t('intro.captionsTitle')}
            </h2>
            <ul className="captions-list">
              {describeAdaptations(signals).map((adaptation) => (
                <li key={adaptation.id}>{t(`adapt.${adaptation.id}`, adaptation.params)}</li>
              ))}
            </ul>
            <p className="intro-privacy">{t('intro.privacy')}</p>
          </section>
        </details>
      </section>
    </>
  )
}
