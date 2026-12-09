export interface BrowserEnv {
  languages: readonly string[]
  prefersDark: boolean
  reducedMotion: boolean
  search: string
}

export interface VisitorSignals {
  locale: 'en' | 'pt'
  theme: 'light' | 'dark'
  reducedMotion: boolean
  forCompany: string | null
}
