import { describe, expect, it } from 'vitest'
import { SAFE_ENV, collectEnv } from './collectEnv'

type Win = Window & typeof globalThis

const asWin = (fake: object): Win => fake as Win

function throwing(): never {
  throw new Error('blocked')
}

const matchMediaFor = (matches: Record<string, boolean>) => (query: string) => ({ matches: matches[query] ?? false })

describe('collectEnv', () => {
  it('returns the safe defaults for a bare window', () => {
    expect(collectEnv(asWin({}))).toEqual(SAFE_ENV)
    expect(collectEnv(asWin({ navigator: {}, location: {} }))).toEqual(SAFE_ENV)
  })

  it('reads language, color scheme, reduced motion and the query string', () => {
    const env = collectEnv(
      asWin({
        navigator: { languages: ['pt-BR', 'en-US'] },
        matchMedia: matchMediaFor({ '(prefers-color-scheme: dark)': true, '(prefers-reduced-motion: reduce)': true }),
        location: { search: '?for=Acme', pathname: '/pt/' },
        history: { state: { locale: 'en' } },
      }),
    )
    expect(env).toEqual({
      languages: ['pt-BR', 'en-US'],
      prefersDark: true,
      reducedMotion: true,
      search: '?for=Acme',
      pathname: '/pt/',
      chosenLocale: 'en',
    })
  })

  it('reads nothing else from the browser', () => {
    expect(Object.keys(collectEnv(asWin({})))).toEqual(['languages', 'prefersDark', 'reducedMotion', 'search', 'pathname', 'chosenLocale'])
  })

  it('survives a throwing matchMedia and keeps the other fields', () => {
    const env = collectEnv(asWin({ navigator: { languages: ['pt'] }, matchMedia: throwing, location: { search: '?for=x' } }))
    expect(env).toMatchObject({ languages: ['pt'], prefersDark: false, reducedMotion: false, search: '?for=x' })
  })

  it('survives a matchMedia that returns nothing useful', () => {
    expect(collectEnv(asWin({ matchMedia: () => undefined })).prefersDark).toBe(false)
  })

  it('survives throwing getters on every browser object', () => {
    const win = asWin({
      get navigator(): never {
        return throwing()
      },
      get location(): never {
        return throwing()
      },
      get matchMedia(): never {
        return throwing()
      },
      get history(): never {
        return throwing()
      },
    })
    expect(collectEnv(win)).toEqual(SAFE_ENV)
  })

  it('falls back to navigator.language when languages is unusable', () => {
    expect(collectEnv(asWin({ navigator: { languages: [], language: 'pt-BR' } })).languages).toEqual(['pt-BR'])
    expect(collectEnv(asWin({ navigator: { languages: 'pt', language: 'en' } })).languages).toEqual(['en'])
  })

  it('ignores non-string language entries and a non-string search', () => {
    expect(collectEnv(asWin({ navigator: { languages: ['pt', 3, null] } })).languages).toEqual(['pt'])
    expect(collectEnv(asWin({ location: { search: 5 } })).search).toBe('')
  })

  it('reads the pathname and ignores a non-string one', () => {
    expect(collectEnv(asWin({ location: { pathname: '/pt/' } })).pathname).toBe('/pt/')
    expect(collectEnv(asWin({ location: { pathname: 5 } })).pathname).toBe('/')
  })

  it('reads the chosen language from the history entry and validates it', () => {
    const chosen = (state: unknown) => collectEnv(asWin({ history: { state } })).chosenLocale
    expect(chosen({ locale: 'pt' })).toBe('pt')
    expect(chosen({ locale: 'en' })).toBe('en')
    expect(chosen({ locale: 'fr' })).toBeNull()
    expect(chosen({ locale: 3 })).toBeNull()
    expect(chosen({})).toBeNull()
    expect(chosen(null)).toBeNull()
    expect(chosen('pt')).toBeNull()
  })
})
