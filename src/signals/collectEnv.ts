import type { BrowserEnv } from './types'

// Safe defaults used when an individual browser API is missing or throws, and
// by callers when collection as a whole fails.
export const SAFE_ENV: BrowserEnv = {
  languages: [],
  prefersDark: false,
  reducedMotion: false,
  search: '',
  pathname: '/',
  chosenLocale: null,
}

// Runs one browser access; any throw yields the fallback.
function guard<T>(read: () => T, fallback: T): T {
  try {
    return read()
  } catch {
    return fallback
  }
}

function matches(win: Window, query: string, fallback: boolean): boolean {
  return guard(() => win.matchMedia(query).matches === true, fallback)
}

function readLanguages(win: Window): readonly string[] {
  const fromList = guard(() => {
    const list: unknown = win.navigator.languages
    return Array.isArray(list)
      ? list.filter((entry): entry is string => typeof entry === 'string')
      : []
  }, [])
  if (fromList.length > 0) return fromList

  const single = guard<unknown>(() => win.navigator.language, null)
  return typeof single === 'string' && single !== '' ? [single] : SAFE_ENV.languages
}

function readSearch(win: Window): string {
  const search = guard<unknown>(() => win.location.search, '')
  return typeof search === 'string' ? search : SAFE_ENV.search
}

function readPathname(win: Window): string {
  const pathname = guard<unknown>(() => win.location.pathname, '/')
  return typeof pathname === 'string' ? pathname : SAFE_ENV.pathname
}

// The language chosen with the toggle lives in the history entry (not in storage).
function readChosenLocale(win: Window): BrowserEnv['chosenLocale'] {
  const locale = guard<unknown>(() => (win.history.state as { locale?: unknown } | null)?.locale, null)
  return locale === 'en' || locale === 'pt' ? locale : SAFE_ENV.chosenLocale
}

// Only what the page uses: language and color scheme choose the defaults,
// reduced motion turns animation off, the query string carries `?for=`, the
// path selects the language page and the history entry remembers the toggle.
export function collectEnv(win: Window & typeof globalThis): BrowserEnv {
  return {
    languages: readLanguages(win),
    prefersDark: matches(win, '(prefers-color-scheme: dark)', SAFE_ENV.prefersDark),
    reducedMotion: matches(win, '(prefers-reduced-motion: reduce)', SAFE_ENV.reducedMotion),
    search: readSearch(win),
    pathname: readPathname(win),
    chosenLocale: readChosenLocale(win),
  }
}
