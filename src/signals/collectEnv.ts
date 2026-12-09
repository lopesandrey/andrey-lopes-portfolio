import type { BrowserEnv } from './types'

// Safe defaults used when an individual browser API is missing or throws, and
// by callers when collection as a whole fails.
export const SAFE_ENV: BrowserEnv = {
  languages: [],
  prefersDark: false,
  reducedMotion: false,
  search: '',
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

// Only what the page uses: language and color scheme choose the defaults,
// reduced motion turns animation off, and the query string carries `?for=`.
export function collectEnv(win: Window & typeof globalThis): BrowserEnv {
  return {
    languages: readLanguages(win),
    prefersDark: matches(win, '(prefers-color-scheme: dark)', SAFE_ENV.prefersDark),
    reducedMotion: matches(win, '(prefers-reduced-motion: reduce)', SAFE_ENV.reducedMotion),
    search: readSearch(win),
  }
}
