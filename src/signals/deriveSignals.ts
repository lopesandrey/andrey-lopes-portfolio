import { sanitizeFor } from './sanitizeFor'
import type { Adaptation, BrowserEnv, Tier, VisitorSignals } from './types'

function deriveLocale(languages: readonly string[]): VisitorSignals['locale'] {
  const primary = (languages[0] ?? '').split('-')[0]?.toLowerCase()
  return primary === 'pt' ? 'pt' : 'en'
}

function deriveDayPart(now: Date): VisitorSignals['dayPart'] {
  const hour = now.getHours()
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 18) return 'afternoon'
  if (hour >= 18 && hour < 22) return 'evening'
  return 'night'
}

function deriveDeviceClass(width: number): VisitorSignals['deviceClass'] {
  if (width < 640) return 'phone'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

// Hostname of an http(s) referrer only; path, query and credentials are never
// exposed.
function deriveReferrerHost(referrer: string): string | null {
  try {
    const url = new URL(referrer)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    return url.hostname === '' ? null : url.hostname
  } catch {
    return null
  }
}

function deriveForCompany(search: string): string | null {
  return sanitizeFor(new URLSearchParams(search).get('for'))
}

// Unknown (null) values never push the tier down.
export function chooseTier(env: BrowserEnv): Tier {
  const { deviceMemoryGb, hardwareConcurrency } = env

  if (
    env.reducedMotion ||
    env.saveData ||
    (deviceMemoryGb !== null && deviceMemoryGb <= 2) ||
    (hardwareConcurrency !== null && hardwareConcurrency <= 2)
  ) {
    return 'poster'
  }

  if (
    env.coarsePointer ||
    env.viewportWidth < 1024 ||
    (deviceMemoryGb !== null && deviceMemoryGb <= 4)
  ) {
    return 'lite'
  }

  return 'full'
}

export function deriveSignals(env: BrowserEnv): VisitorSignals {
  return {
    locale: deriveLocale(env.languages),
    timeZone: env.timeZone,
    dayPart: deriveDayPart(env.now),
    deviceClass: deriveDeviceClass(env.viewportWidth),
    theme: env.prefersDark ? 'dark' : 'light',
    reducedMotion: env.reducedMotion,
    referrerHost: deriveReferrerHost(env.referrer),
    forCompany: deriveForCompany(env.search),
    tier: chooseTier(env),
  }
}

export function describeAdaptations(signals: VisitorSignals): Adaptation[] {
  const adaptations: Adaptation[] = [
    { id: 'locale', params: { locale: signals.locale } },
    { id: 'theme', params: { theme: signals.theme } },
    { id: 'tier', params: { tier: signals.tier } },
  ]
  if (signals.reducedMotion) adaptations.push({ id: 'motion', params: {} })
  if (signals.forCompany !== null) {
    adaptations.push({ id: 'greeting', params: { company: signals.forCompany } })
  }
  if (signals.referrerHost !== null) {
    adaptations.push({ id: 'referrer', params: { host: signals.referrerHost } })
  }
  return adaptations
}
