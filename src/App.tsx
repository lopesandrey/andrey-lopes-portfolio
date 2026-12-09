import { useEffect, useState } from 'react'
import { conceptsOf } from './lib/ask'
import { pathForLocale } from './lib/localePath'
import { Intro, TopBar } from './components/Intro'
import { Labs } from './components/Labs'
import { About, Contact, Projects, Skills } from './components/Profile'
import { makeTranslator, type Locale } from './i18n'
import { collectEnv, SAFE_ENV } from './signals/collectEnv'
import { deriveSignals } from './signals/deriveSignals'
import type { VisitorSignals } from './signals/types'

function readSignals(): VisitorSignals {
  try {
    return deriveSignals(collectEnv(window))
  } catch {
    return deriveSignals(SAFE_ENV)
  }
}

export function App() {
  // Collected once; the visitor's environment is not re-read on re-render.
  const [signals] = useState(readSignals)
  // Memory only: the chosen language is never persisted. It lives in the URL
  // and in the current history entry.
  const [locale, setLocale] = useState<Locale>(signals.locale)

  const t = makeTranslator(locale)
  const title = t('meta.title')

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
  }, [locale])

  useEffect(() => {
    document.title = title
  }, [title])

  // A Portuguese browser that opens the English root moves to the Portuguese URL.
  useEffect(() => {
    if (signals.locale === 'pt' && window.location.pathname === '/') {
      const { search, hash } = window.location
      window.history.replaceState({ locale: 'pt' }, '', pathForLocale('pt') + search + hash)
    }
  }, [signals.locale])

  // Back and forward move between the language URLs without reloading.
  useEffect(() => {
    const onPopState = () => setLocale(readSignals().locale)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const changeLocale = (next: Locale) => {
    if (next === locale) return
    const { search, hash } = window.location
    window.history.pushState({ locale: next }, '', pathForLocale(next) + search + hash)
    setLocale(next)
  }

  // The initial theme comes from the browser; the toggle only changes it in memory.
  const [theme, setTheme] = useState<VisitorSignals['theme']>(signals.theme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Concepts of the last answer, highlighted in the knowledge graph below.
  const [highlighted, setHighlighted] = useState<ReadonlySet<string>>(() => new Set())

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        {t('skip.label')}
      </a>
      <TopBar
        locale={locale}
        onLocaleChange={changeLocale}
        controls={
          <button
            type="button"
            className="lang-button"
            aria-pressed={theme === 'dark'}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {t('theme.dark')}
          </button>
        }
      />
      <main id="main">
        <Intro
          signals={signals}
          locale={locale}
          onAnswer={(answer) => setHighlighted(answer === null ? new Set() : conceptsOf(answer))}
        />
        <About locale={locale} />
        <Projects locale={locale} />
        <Skills locale={locale} />
        <Labs locale={locale} highlighted={highlighted} />
        <Contact locale={locale} />
      </main>
      <footer className="footer">{t('footer.note')}</footer>
    </div>
  )
}
