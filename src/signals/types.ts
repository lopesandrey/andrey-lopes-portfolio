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
