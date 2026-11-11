export type Tier = 'full' | 'lite' | 'poster'

export interface BrowserEnv {
  languages: readonly string[]
  timeZone: string | null
  now: Date
  viewportWidth: number
  coarsePointer: boolean
  prefersDark: boolean
  reducedMotion: boolean
  saveData: boolean
  deviceMemoryGb: number | null
  hardwareConcurrency: number | null
  // May contain a full URL with path and query. UI code must render only
  // VisitorSignals.referrerHost, never this field.
  referrer: string
  search: string
}

export interface VisitorSignals {
  locale: 'en' | 'pt'
  timeZone: string | null
  dayPart: 'morning' | 'afternoon' | 'evening' | 'night'
  deviceClass: 'phone' | 'tablet' | 'desktop'
  theme: 'light' | 'dark'
  reducedMotion: boolean
  referrerHost: string | null
  forCompany: string | null
  tier: Tier
}

// One entry per signal that changed the page. The caption message key is
// `adapt.<id>`; params are raw strings for the caption placeholders.
export interface Adaptation {
  id: 'locale' | 'theme' | 'tier' | 'motion' | 'greeting' | 'referrer'
  params: Record<string, string>
}
