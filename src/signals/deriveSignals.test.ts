import { describe, expect, it } from 'vitest'
import { SAFE_ENV } from './collectEnv'
import { deriveSignals } from './deriveSignals'
import type { BrowserEnv } from './types'

function envWith(overrides: Partial<BrowserEnv>): BrowserEnv {
  return { ...SAFE_ENV, ...overrides }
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

describe('deriveSignals locale from the URL and the chosen language', () => {
  it.each<[string, Partial<BrowserEnv>, 'en' | 'pt']>([
    ['the /pt path wins over an English browser', { pathname: '/pt/', languages: ['en-US'] }, 'pt'],
    ['the /pt path without a slash', { pathname: '/pt' }, 'pt'],
    ['the /pt path wins over a chosen English', { pathname: '/pt/', chosenLocale: 'en' }, 'pt'],
    ['a chosen language wins over the browser language', { chosenLocale: 'en', languages: ['pt-BR'] }, 'en'],
    ['a chosen Portuguese wins over an English browser', { chosenLocale: 'pt', languages: ['en-US'] }, 'pt'],
    ['no choice falls back to the browser language', { chosenLocale: null, languages: ['pt-BR'] }, 'pt'],
    ['the root path with an English browser', { pathname: '/', languages: ['en-US'] }, 'en'],
  ])('%s', (_name, overrides, expected) => {
    expect(deriveSignals(envWith(overrides)).locale).toBe(expected)
  })
})

describe('deriveSignals passthrough fields', () => {
  it('maps prefersDark to the theme', () => {
    expect(deriveSignals(envWith({ prefersDark: true })).theme).toBe('dark')
    expect(deriveSignals(envWith({ prefersDark: false })).theme).toBe('light')
  })

  it('passes through reducedMotion', () => {
    expect(deriveSignals(envWith({ reducedMotion: true })).reducedMotion).toBe(true)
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
