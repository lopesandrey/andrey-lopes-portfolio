import { useId, type ReactNode } from 'react'
import { translate, type Locale, type MessageKey } from '../i18n'
import { describeAdaptations } from '../signals/deriveSignals'
import type { VisitorSignals } from '../signals/types'
import { Stats } from './Profile'

const OWNER_NAME = 'Andrey Lopes'

const CHIPS = ['React', 'TypeScript', 'Node.js', 'Claude Code', 'MCP', 'RAG'] as const

const LOCALES: readonly { locale: Locale; labelKey: 'lang.en' | 'lang.pt' }[] = [
  { locale: 'en', labelKey: 'lang.en' },
  { locale: 'pt', labelKey: 'lang.pt' },
]

const NAV: readonly { href: string; label: MessageKey }[] = [
  { href: '#work', label: 'nav.work' },
  { href: '#experience', label: 'nav.experience' },
  { href: '#labs', label: 'nav.labs' },
  { href: '#contact', label: 'nav.contact' },
]

interface IntroProps {
  signals: VisitorSignals
  locale: Locale
  onLocaleChange: (locale: Locale) => void
  /** Extra controls rendered next to the language toggle (for example the theme toggle). */
  controls?: ReactNode
}

// Every value that comes from the visitor's environment (company, referrer
// host) is passed to translate() and rendered as a React text node, so it can
// never be interpreted as markup.
export function Intro({ signals, locale, onLocaleChange, controls }: IntroProps) {
  const titleId = useId()
  const captionsId = useId()
  const t = (key: Parameters<typeof translate>[1], params?: Record<string, string>) =>
    translate(locale, key, params)

  const greeting =
    signals.forCompany === null
      ? t('intro.greetingGeneric')
      : t('intro.greetingCompany', { company: signals.forCompany })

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
            <p className="eyebrow">{t('intro.greetingEyebrow')}</p>
            <h1 id={titleId} className="intro-name">
              {OWNER_NAME}
            </h1>
            <p className="intro-role">{t('intro.role')}</p>
            <ul className="chips" aria-hidden="true">
              {CHIPS.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
            <p className="intro-greeting">{greeting}</p>
            <p className="intro-privacy">{t('intro.privacy')}</p>
            <div className="hero-actions">
              <a className="cta" href="#work">
                {t('hero.cta')}
              </a>
              <a className="cta cta-outline" href="#labs">
                {t('hero.cta2')}
              </a>
            </div>
          </div>
          <section className="captions" aria-labelledby={captionsId}>
            <div className="terminal-bar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <h2 id={captionsId} className="captions-title">
              {t('intro.captionsTitle')}
            </h2>
            <ul className="captions-list">
              {describeAdaptations(signals).map((adaptation) => (
                <li key={adaptation.id}>{t(`adapt.${adaptation.id}`, adaptation.params)}</li>
              ))}
            </ul>
          </section>
        </div>
        <Stats locale={locale} />
      </section>
    </>
  )
}
