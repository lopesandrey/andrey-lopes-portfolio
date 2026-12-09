import { describe, expect, it } from 'vitest'
import { localeFromPath, pathForLocale } from './localePath'

describe('localeFromPath', () => {
  it.each<[string, 'en' | 'pt']>([
    ['/', 'en'],
    ['', 'en'],
    ['/pt', 'pt'],
    ['/pt/', 'pt'],
    ['/pt/index.html', 'pt'],
    ['/pt/anything/else', 'pt'],
    ['/ptx', 'en'],
    ['/pt-br/', 'en'],
    ['/en/pt/', 'en'],
    ['/PT/', 'en'],
    ['/index.html', 'en'],
  ])('%s', (pathname, expected) => {
    expect(localeFromPath(pathname)).toBe(expected)
  })
})

describe('pathForLocale', () => {
  it('maps each locale to its URL path', () => {
    expect(pathForLocale('en')).toBe('/')
    expect(pathForLocale('pt')).toBe('/pt/')
  })

  it('round-trips with localeFromPath', () => {
    expect(localeFromPath(pathForLocale('pt'))).toBe('pt')
    expect(localeFromPath(pathForLocale('en'))).toBe('en')
  })
})
