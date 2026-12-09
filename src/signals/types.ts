export interface BrowserEnv {
  languages: readonly string[]
  prefersDark: boolean
  reducedMotion: boolean
  search: string
  // URL path, so /pt/ selects Portuguese.
  pathname: string
  // The language picked with the toggle, read from the current history entry only.
  chosenLocale: 'en' | 'pt' | null
}

export interface VisitorSignals {
  locale: 'en' | 'pt'
  theme: 'light' | 'dark'
  reducedMotion: boolean
  forCompany: string | null
}
