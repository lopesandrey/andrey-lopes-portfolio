import { useEffect, useState } from 'react'
import { FtDemo } from './components/FtDemo'
import { GraphDemo } from './components/GraphDemo'
import { Intro } from './components/Intro'
import { Lenses } from './components/Lenses'
import { McpDemo } from './components/McpDemo'
import { RagDemo } from './components/RagDemo'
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

  return (
    <main className="page">
      <Intro signals={signals} locale={locale} onLocaleChange={setLocale}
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
      <Lenses locale={locale} />
      <RagDemo locale={locale} />
      <GraphDemo locale={locale} />
      <McpDemo locale={locale} />
      <FtDemo locale={locale} />
      <footer className="footer">{makeTranslator(locale)('footer.note')}</footer>
    </main>
  )
}
