import { useEffect, useState } from 'react'
import { GraphDemo } from './components/GraphDemo'
import { Intro } from './components/Intro'
import { Lenses } from './components/Lenses'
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

  useEffect(() => {
    document.documentElement.dataset.theme = signals.theme
  }, [signals.theme])

  return (
    <main className="page">
      <Intro signals={signals} locale={locale} onLocaleChange={setLocale} />
      <Lenses locale={locale} />
      <RagDemo locale={locale} />
      <GraphDemo locale={locale} />
      <footer className="footer">{makeTranslator(locale)('footer.note')}</footer>
    </main>
  )
}
