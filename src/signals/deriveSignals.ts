import { sanitizeFor } from './sanitizeFor'
import type { BrowserEnv, VisitorSignals } from './types'

function deriveLocale(languages: readonly string[]): VisitorSignals['locale'] {
  const primary = (languages[0] ?? '').split('-')[0]?.toLowerCase()
  return primary === 'pt' ? 'pt' : 'en'
}

function deriveForCompany(search: string): string | null {
  return sanitizeFor(new URLSearchParams(search).get('for'))
}

export function deriveSignals(env: BrowserEnv): VisitorSignals {
  return {
    locale: deriveLocale(env.languages),
    theme: env.prefersDark ? 'dark' : 'light',
    reducedMotion: env.reducedMotion,
    forCompany: deriveForCompany(env.search),
  }
}
