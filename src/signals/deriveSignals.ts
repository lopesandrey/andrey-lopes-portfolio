import { localeFromPath } from '../lib/localePath'
import { sanitizeFor } from './sanitizeFor'
import type { BrowserEnv, VisitorSignals } from './types'

function deriveLocale(env: BrowserEnv): VisitorSignals['locale'] {
  if (localeFromPath(env.pathname) === 'pt') return 'pt'
  if (env.chosenLocale !== null) return env.chosenLocale
  const primary = (env.languages[0] ?? '').split('-')[0]?.toLowerCase()
  return primary === 'pt' ? 'pt' : 'en'
}

function deriveForCompany(search: string): string | null {
  return sanitizeFor(new URLSearchParams(search).get('for'))
}

export function deriveSignals(env: BrowserEnv): VisitorSignals {
  return {
    locale: deriveLocale(env),
    theme: env.prefersDark ? 'dark' : 'light',
    reducedMotion: env.reducedMotion,
    forCompany: deriveForCompany(env.search),
  }
}
