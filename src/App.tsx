import { useEffect, useState } from 'react'
import { conceptsOf } from './lib/ask'
import { Intro } from './components/Intro'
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

  return (
    <main className="page">
      <Intro
        signals={signals}
        locale={locale}
        onLocaleChange={setLocale}
        onAnswer={(answer) => setHighlighted(answer === null ? new Set() : conceptsOf(answer))}
        controls={
          <button
            type="button"
            className="lang-button"
            aria-pressed={theme === 'dark'}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {makeTranslator(locale)('theme.dark')}
          </button>
        }
      />
      <About locale={locale} />
      <Projects locale={locale} />
      <Skills locale={locale} />
      <Labs locale={locale} highlighted={highlighted} />
      <Contact locale={locale} />
      <footer className="footer">{makeTranslator(locale)('footer.note')}</footer>
    </main>
  )
}
