import { useEffect, useState } from 'react'
import { conceptsOf } from './lib/ask'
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
  // Memory only: the chosen language is never persisted.
  const [locale, setLocale] = useState<Locale>(signals.locale)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  // The initial theme comes from the browser; the toggle only changes it in memory.
  const [theme, setTheme] = useState<VisitorSignals['theme']>(signals.theme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Concepts of the last answer, highlighted in the knowledge graph below.
  const [highlighted, setHighlighted] = useState<ReadonlySet<string>>(() => new Set())

  const t = makeTranslator(locale)

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        {t('skip.label')}
      </a>
      <TopBar
        locale={locale}
        onLocaleChange={setLocale}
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
