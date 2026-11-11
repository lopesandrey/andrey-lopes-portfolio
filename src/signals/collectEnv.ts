import type { BrowserEnv } from './types'

// Safe defaults used when an individual browser API is missing or throws, and
// by callers when collection as a whole fails.
export const SAFE_ENV: BrowserEnv = {
  languages: [],
  timeZone: null,
  now: new Date(2026, 0, 1, 12, 0, 0),
  viewportWidth: 1280,
  coarsePointer: false,
  prefersDark: false,
  reducedMotion: false,
  saveData: false,
  deviceMemoryGb: null,
  hardwareConcurrency: null,
  referrer: '',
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

function positiveNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null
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

function readTimeZone(win: Window & typeof globalThis): string | null {
  return guard(() => {
    const zone: unknown = win.Intl.DateTimeFormat().resolvedOptions().timeZone
    return typeof zone === 'string' && zone !== '' ? zone : null
  }, SAFE_ENV.timeZone)
}

function readSaveData(win: Window): boolean {
  return guard(() => {
    // navigator.connection is not in the standard DOM typings and is missing
    // in most browsers, so it is probed through an optional shape.
    const connection = (win.navigator as { connection?: { saveData?: unknown } | null })
      .connection
    return connection?.saveData === true
  }, SAFE_ENV.saveData)
}

// A same-origin referrer carries no information about where the visitor came
// from, so it is blanked here. An unparseable value is kept as-is and rejected
// later by deriveSignals.
function readReferrer(win: Window): string {
  const referrer = guard<unknown>(() => win.document.referrer, '')
  if (typeof referrer !== 'string' || referrer === '') return SAFE_ENV.referrer

  const ownOrigin = guard<unknown>(() => win.location.origin, null)
  const referrerOrigin = guard(() => new URL(referrer).origin, null)
  return referrerOrigin !== null && referrerOrigin === ownOrigin ? '' : referrer
}

function readSearch(win: Window): string {
  const search = guard<unknown>(() => win.location.search, '')
  return typeof search === 'string' ? search : SAFE_ENV.search
}

export function collectEnv(win: Window & typeof globalThis): BrowserEnv {
  return {
    languages: readLanguages(win),
    timeZone: readTimeZone(win),
    now: new Date(),
    viewportWidth: guard(
      () => positiveNumber(win.innerWidth) ?? SAFE_ENV.viewportWidth,
      SAFE_ENV.viewportWidth,
    ),
    coarsePointer: matches(win, '(pointer: coarse)', SAFE_ENV.coarsePointer),
    prefersDark: matches(win, '(prefers-color-scheme: dark)', SAFE_ENV.prefersDark),
    reducedMotion: matches(win, '(prefers-reduced-motion: reduce)', SAFE_ENV.reducedMotion),
    saveData: readSaveData(win),
    deviceMemoryGb: guard(
      () => positiveNumber((win.navigator as { deviceMemory?: unknown }).deviceMemory),
      SAFE_ENV.deviceMemoryGb,
    ),
    hardwareConcurrency: guard(
      () => positiveNumber(win.navigator.hardwareConcurrency),
      SAFE_ENV.hardwareConcurrency,
    ),
    referrer: readReferrer(win),
    search: readSearch(win),
  }
}
