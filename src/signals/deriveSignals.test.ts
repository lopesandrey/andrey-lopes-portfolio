import { describe, expect, it } from 'vitest'
import { SAFE_ENV } from './collectEnv'
import { chooseTier, deriveSignals } from './deriveSignals'
import type { BrowserEnv } from './types'

function envWith(overrides: Partial<BrowserEnv>): BrowserEnv {
  return { ...SAFE_ENV, ...overrides }
}

function atTime(hours: number, minutes: number): Date {
  return new Date(2026, 5, 15, hours, minutes, 0)
}

describe('deriveSignals locale', () => {
  it.each<[string, readonly string[], 'en' | 'pt']>([
    ['pt', ['pt'], 'pt'],
    ['PT upper case', ['PT'], 'pt'],
    ['pt-BR', ['pt-BR'], 'pt'],
    ['pt-PT', ['pt-PT'], 'pt'],
    ['en-US', ['en-US'], 'en'],
    ['only the first entry decides', ['en-US', 'pt-BR'], 'en'],
    ['first entry pt wins over later en', ['pt-BR', 'en-US'], 'pt'],
    ['empty array', [], 'en'],
    ['private use tag', ['x-private'], 'en'],
    ['a different language starting with p', ['pl'], 'en'],
    ['a longer primary subtag starting with pt', ['ptx'], 'en'],
    ['empty string entry', [''], 'en'],
  ])('%s', (_name, languages, expected) => {
    expect(deriveSignals(envWith({ languages })).locale).toBe(expected)
  })
})

describe('deriveSignals day part', () => {
  it.each<[number, number, 'morning' | 'afternoon' | 'evening' | 'night']>([
    [0, 0, 'night'],
    [4, 59, 'night'],
    [5, 0, 'morning'],
    [11, 59, 'morning'],
    [12, 0, 'afternoon'],
    [17, 59, 'afternoon'],
    [18, 0, 'evening'],
    [21, 59, 'evening'],
    [22, 0, 'night'],
    [23, 59, 'night'],
  ])('%i:%i is %s', (hours, minutes, expected) => {
    expect(deriveSignals(envWith({ now: atTime(hours, minutes) })).dayPart).toBe(expected)
  })
})

describe('deriveSignals device class', () => {
  it.each<[number, 'phone' | 'tablet' | 'desktop']>([
    [320, 'phone'],
    [639, 'phone'],
    [640, 'tablet'],
    [1023, 'tablet'],
    [1024, 'desktop'],
    [2560, 'desktop'],
  ])('width %i is %s', (viewportWidth, expected) => {
    expect(deriveSignals(envWith({ viewportWidth })).deviceClass).toBe(expected)
  })
})

describe('deriveSignals passthrough fields', () => {
  it('maps prefersDark to the theme', () => {
    expect(deriveSignals(envWith({ prefersDark: true })).theme).toBe('dark')
    expect(deriveSignals(envWith({ prefersDark: false })).theme).toBe('light')
  })

  it('passes through reducedMotion and timeZone', () => {
    const signals = deriveSignals(envWith({ reducedMotion: true, timeZone: 'America/Sao_Paulo' }))
    expect(signals.reducedMotion).toBe(true)
    expect(signals.timeZone).toBe('America/Sao_Paulo')
  })

  it('keeps a null time zone', () => {
    expect(deriveSignals(envWith({ timeZone: null })).timeZone).toBeNull()
  })

  it('includes the tier chosen for the environment', () => {
    expect(deriveSignals(envWith({ reducedMotion: true })).tier).toBe('poster')
    expect(deriveSignals(envWith({})).tier).toBe('full')
  })
})

describe('deriveSignals referrer host', () => {
  it.each<[string, string, string | null]>([
    ['hostname only, no path or query', 'https://a.example/x?token=1', 'a.example'],
    ['plain http', 'http://b.example/', 'b.example'],
    ['keeps subdomains', 'https://www.news.example/story#frag', 'www.news.example'],
    ['drops credentials and port', 'https://user:pass@c.example:8443/p', 'c.example'],
    ['lower-cases the host', 'https://D.Example/', 'd.example'],
    ['android app scheme', 'android-app://x', null],
    ['ftp scheme', 'ftp://files.example/', null],
    ['javascript scheme', 'javascript:alert(1)', null],
    ['invalid URL', 'not a url', null],
    ['empty string', '', null],
  ])('%s', (_name, referrer, expected) => {
    expect(deriveSignals(envWith({ referrer })).referrerHost).toBe(expected)
  })
})

describe('deriveSignals for company', () => {
  it.each<[string, string, string | null]>([
    ['simple value', '?for=Acme', 'Acme'],
    ['without the leading question mark', 'for=Acme', 'Acme'],
    ['encoded spaces', '?for=Acme%20Corp', 'Acme Corp'],
    ['plus as space', '?for=Acme+Corp', 'Acme Corp'],
    ['the first of several values', '?for=a&for=b', 'a'],
    ['an empty value', '?for=', null],
    ['a hostile value', '?for=%3Cscript%3E', null],
    ['a double-encoded value', '?for=Acme%2520Corp', null],
    ['a missing parameter', '?other=1', null],
    ['an empty search string', '', null],
    ['a bare question mark', '?', null],
    ['an empty first value even when a later one is valid', '?for=&for=b', null],
  ])('%s', (_name, search, expected) => {
    expect(deriveSignals(envWith({ search })).forCompany).toBe(expected)
  })
})

describe('chooseTier', () => {
  it.each<[string, Partial<BrowserEnv>, 'full' | 'lite' | 'poster']>([
    ['defaults with unknown memory and cores', {}, 'full'],
    ['reduced motion', { reducedMotion: true }, 'poster'],
    ['save data', { saveData: true }, 'poster'],
    ['2 GB of memory', { deviceMemoryGb: 2 }, 'poster'],
    ['0.5 GB of memory', { deviceMemoryGb: 0.5 }, 'poster'],
    ['2 hardware threads', { hardwareConcurrency: 2 }, 'poster'],
    ['1 hardware thread', { hardwareConcurrency: 1 }, 'poster'],
    ['poster beats lite signals', { reducedMotion: true, coarsePointer: true, viewportWidth: 400 }, 'poster'],
    ['coarse pointer', { coarsePointer: true }, 'lite'],
    ['width 1023', { viewportWidth: 1023 }, 'lite'],
    ['width 1024', { viewportWidth: 1024 }, 'full'],
    ['3 GB of memory', { deviceMemoryGb: 3 }, 'lite'],
    ['4 GB of memory', { deviceMemoryGb: 4 }, 'lite'],
    ['8 GB of memory', { deviceMemoryGb: 8 }, 'full'],
    ['3 hardware threads', { hardwareConcurrency: 3 }, 'full'],
    ['8 hardware threads', { hardwareConcurrency: 8 }, 'full'],
    ['null memory does not push the tier down', { deviceMemoryGb: null }, 'full'],
    ['null hardware threads do not push the tier down', { hardwareConcurrency: null }, 'full'],
    ['null values with a wide desktop', { deviceMemoryGb: null, hardwareConcurrency: null, viewportWidth: 1920 }, 'full'],
    ['null values still allow lite from width', { deviceMemoryGb: null, hardwareConcurrency: null, viewportWidth: 500 }, 'lite'],
  ])('%s', (_name, overrides, expected) => {
    expect(chooseTier(envWith(overrides))).toBe(expected)
  })
})
