export type PathLocale = 'en' | 'pt'

// The Portuguese page lives under /pt/; everything else is English.
export function localeFromPath(pathname: string): PathLocale {
  return pathname === '/pt' || pathname.startsWith('/pt/') ? 'pt' : 'en'
}

export function pathForLocale(locale: PathLocale): string {
  return locale === 'pt' ? '/pt/' : '/'
}
