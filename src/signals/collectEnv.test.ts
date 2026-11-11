import { describe, expect, it } from 'vitest'
import { SAFE_ENV, collectEnv } from './collectEnv'

type Win = Window & typeof globalThis

function asWin(fake: object): Win {
  return fake as Win
}

function throwing(): never {
  throw new Error('blocked')
}

function matchMediaFor(matches: Record<string, boolean>) {
  return (query: string) => ({ matches: matches[query] ?? false })
}

describe('SAFE_ENV', () => {
  it('holds the documented safe defaults', () => {
    expect(SAFE_ENV).toMatchObject({
      languages: [],
      timeZone: null,
      viewportWidth: 1280,
      coarsePointer: false,
      prefersDark: false,
      reducedMotion: false,
      saveData: false,
      deviceMemoryGb: null,
      hardwareConcurrency: null,
      referrer: '',
      search: '',
    })
    expect(SAFE_ENV.now).toBeInstanceOf(Date)
  })
})

describe('collectEnv with a bare window', () => {
  it('does not throw and returns safe defaults for every missing API', () => {
    const env = collectEnv(asWin({}))
    expect(env.languages).toEqual(SAFE_ENV.languages)
    expect(env.timeZone).toBe(SAFE_ENV.timeZone)
    expect(env.viewportWidth).toBe(SAFE_ENV.viewportWidth)
    expect(env.coarsePointer).toBe(SAFE_ENV.coarsePointer)
    expect(env.prefersDark).toBe(SAFE_ENV.prefersDark)
    expect(env.reducedMotion).toBe(SAFE_ENV.reducedMotion)
    expect(env.saveData).toBe(SAFE_ENV.saveData)
    expect(env.deviceMemoryGb).toBe(SAFE_ENV.deviceMemoryGb)
    expect(env.hardwareConcurrency).toBe(SAFE_ENV.hardwareConcurrency)
    expect(env.referrer).toBe(SAFE_ENV.referrer)
    expect(env.search).toBe(SAFE_ENV.search)
    expect(env.now).toBeInstanceOf(Date)
  })

  it('does not throw when navigator and document are present but empty', () => {
    const env = collectEnv(asWin({ navigator: {}, document: {}, location: {} }))
    expect(env.languages).toEqual([])
    expect(env.deviceMemoryGb).toBeNull()
    expect(env.hardwareConcurrency).toBeNull()
    expect(env.referrer).toBe('')
    expect(env.search).toBe('')
  })
})

describe('collectEnv reads the browser', () => {
  const fullWin = () =>
    asWin({
      navigator: {
        languages: ['pt-BR', 'en-US'],
        deviceMemory: 8,
        hardwareConcurrency: 12,
        connection: { saveData: true },
      },
      matchMedia: matchMediaFor({
        '(pointer: coarse)': true,
        '(prefers-color-scheme: dark)': true,
        '(prefers-reduced-motion: reduce)': true,
      }),
      innerWidth: 390,
      Intl,
      document: { referrer: 'https://news.example/story' },
      location: { origin: 'https://me.example', search: '?for=Acme' },
    })

  it('collects every field', () => {
    const env = collectEnv(fullWin())
    expect(env.languages).toEqual(['pt-BR', 'en-US'])
    expect(env.viewportWidth).toBe(390)
    expect(env.coarsePointer).toBe(true)
    expect(env.prefersDark).toBe(true)
    expect(env.reducedMotion).toBe(true)
    expect(env.saveData).toBe(true)
    expect(env.deviceMemoryGb).toBe(8)
    expect(env.hardwareConcurrency).toBe(12)
    expect(env.referrer).toBe('https://news.example/story')
    expect(env.search).toBe('?for=Acme')
    expect(typeof env.timeZone).toBe('string')
  })

  it('reports the current time', () => {
    const before = Date.now()
    const env = collectEnv(fullWin())
    expect(env.now.getTime()).toBeGreaterThanOrEqual(before)
    expect(env.now.getTime()).toBeLessThanOrEqual(Date.now())
  })

  it('reads the time zone from the Intl on the window', () => {
    const env = collectEnv(
      asWin({
        Intl: {
          DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: 'Asia/Tokyo' }) }),
        },
      }),
    )
    expect(env.timeZone).toBe('Asia/Tokyo')
  })

  it('treats an empty time zone as unavailable', () => {
    const env = collectEnv(
      asWin({
        Intl: { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: '' }) }) },
      }),
    )
    expect(env.timeZone).toBeNull()
  })
})

describe('collectEnv referrer', () => {
  const withReferrer = (referrer: string) =>
    collectEnv(
      asWin({
        document: { referrer },
        location: { origin: 'https://me.example', search: '' },
      }),
    ).referrer

  it('blanks a same-origin referrer', () => {
    expect(withReferrer('https://me.example/other-page?x=1')).toBe('')
  })

  it('keeps a cross-origin referrer', () => {
    expect(withReferrer('https://other.example/page')).toBe('https://other.example/page')
  })

  it('treats a different port or scheme as another origin', () => {
    expect(withReferrer('http://me.example/')).toBe('http://me.example/')
    expect(withReferrer('https://me.example:8443/')).toBe('https://me.example:8443/')
  })

  it('keeps an unparseable referrer for deriveSignals to reject', () => {
    expect(withReferrer('not a url')).toBe('not a url')
  })
})

describe('collectEnv guards each access separately', () => {
  it('survives a throwing matchMedia and keeps the other fields', () => {
    const env = collectEnv(
      asWin({
        matchMedia: throwing,
        innerWidth: 500,
        navigator: { deviceMemory: 4 },
      }),
    )
    expect(env.coarsePointer).toBe(false)
    expect(env.prefersDark).toBe(false)
    expect(env.reducedMotion).toBe(false)
    expect(env.viewportWidth).toBe(500)
    expect(env.deviceMemoryGb).toBe(4)
  })

  it('survives a matchMedia that returns nothing useful', () => {
    const env = collectEnv(asWin({ matchMedia: () => null }))
    expect(env.coarsePointer).toBe(false)
    expect(env.reducedMotion).toBe(false)
  })

  it('survives throwing getters on every browser object', () => {
    const win = {}
    for (const key of ['navigator', 'document', 'location', 'innerWidth', 'matchMedia', 'Intl']) {
      Object.defineProperty(win, key, { get: throwing })
    }
    const env = collectEnv(asWin(win))
    expect(env.languages).toEqual(SAFE_ENV.languages)
    expect(env.timeZone).toBeNull()
    expect(env.viewportWidth).toBe(SAFE_ENV.viewportWidth)
    expect(env.referrer).toBe('')
    expect(env.search).toBe('')
    expect(env.saveData).toBe(false)
  })

  it('survives throwing getters on individual navigator properties', () => {
    const navigator = {}
    for (const key of ['languages', 'language', 'deviceMemory', 'hardwareConcurrency', 'connection']) {
      Object.defineProperty(navigator, key, { get: throwing })
    }
    const env = collectEnv(asWin({ navigator, innerWidth: 700 }))
    expect(env.languages).toEqual([])
    expect(env.deviceMemoryGb).toBeNull()
    expect(env.hardwareConcurrency).toBeNull()
    expect(env.saveData).toBe(false)
    expect(env.viewportWidth).toBe(700)
  })

  it('survives a throwing Intl.DateTimeFormat', () => {
    const env = collectEnv(asWin({ Intl: { DateTimeFormat: throwing } }))
    expect(env.timeZone).toBeNull()
  })

  it('does not touch navigator.connection when it is missing', () => {
    expect(collectEnv(asWin({ navigator: {} })).saveData).toBe(false)
    expect(collectEnv(asWin({ navigator: { connection: null } })).saveData).toBe(false)
  })

  it('falls back to navigator.language when languages is unusable', () => {
    expect(collectEnv(asWin({ navigator: { language: 'pt-BR' } })).languages).toEqual(['pt-BR'])
    expect(collectEnv(asWin({ navigator: { languages: [], language: 'pt' } })).languages).toEqual(['pt'])
  })

  it('rejects non-numeric or non-positive values for numeric fields', () => {
    const env = collectEnv(
      asWin({
        innerWidth: Number.NaN,
        navigator: { deviceMemory: 'lots', hardwareConcurrency: 0 },
      }),
    )
    expect(env.viewportWidth).toBe(SAFE_ENV.viewportWidth)
    expect(env.deviceMemoryGb).toBeNull()
    expect(env.hardwareConcurrency).toBeNull()
  })

  it('ignores non-string language entries', () => {
    const env = collectEnv(asWin({ navigator: { languages: ['pt-BR', 42, null] } }))
    expect(env.languages).toEqual(['pt-BR'])
  })
})
