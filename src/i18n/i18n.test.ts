import { describe, expect, it } from 'vitest'
import { SAFE_ENV } from '../signals/collectEnv'
import { deriveSignals, describeAdaptations } from '../signals/deriveSignals'
import type { BrowserEnv } from '../signals/types'
import { en } from './en'
import { pt } from './pt'
import { translate, translateWith, type MessageKey } from './index'

function envWith(overrides: Partial<BrowserEnv>): BrowserEnv {
  return { ...SAFE_ENV, ...overrides }
}

describe('translate', () => {
  it('interpolates the host placeholder', () => {
    expect(translate('en', 'adapt.referrer', { host: 'example.org' })).toContain('example.org')
    expect(translate('en', 'adapt.referrer', { host: 'example.org' })).not.toContain('{host}')
  })

  it('leaves an unknown placeholder untouched without throwing', () => {
    expect(translate('en', 'adapt.referrer', {})).toContain('{host}')
    expect(translate('en', 'adapt.referrer')).toContain('{host}')
  })

  it('inserts param values as plain text', () => {
    expect(translate('en', 'intro.greetingCompany', { company: '<b>Acme</b>' })).toContain(
      '<b>Acme</b>',
    )
  })

  it('does not treat replacement patterns in values specially', () => {
    expect(translate('en', 'intro.greetingCompany', { company: "$& $1 $'" })).toContain("$& $1 $'")
  })

  it('does not re-scan inserted values for placeholders', () => {
    expect(translate('en', 'intro.greetingCompany', { company: '{host}' })).toContain('{host}')
  })

  it.each(['constructor', 'toString', 'hasOwnProperty', '__proto__'])(
    'leaves an inherited-name placeholder {%s} untouched when params are given',
    (name) => {
      const dictionaries = { en: { 'adapt.referrer': `From {${name}}.` } }
      expect(translateWith(dictionaries, 'en', 'adapt.referrer', {})).toBe(`From {${name}}.`)
      expect(translateWith(dictionaries, 'en', 'adapt.referrer', { host: 'example.org' })).toBe(
        `From {${name}}.`,
      )
    },
  )

  it('falls back to English when the key is missing in the locale', () => {
    const partialPt = { 'intro.privacy': 'privacy in pt' }
    const dictionaries = { en, pt: partialPt }
    expect(translateWith(dictionaries, 'pt', 'intro.privacy')).toBe('privacy in pt')
    expect(translateWith(dictionaries, 'pt', 'intro.role')).toBe(en['intro.role'])
  })

  it('falls back to English when the whole locale dictionary is missing', () => {
    expect(translateWith({ en }, 'pt', 'intro.privacy')).toBe(en['intro.privacy'])
  })

  it('interpolates params in the fallback string', () => {
    expect(translateWith({ en, pt: {} }, 'pt', 'adapt.referrer', { host: 'example.org' })).toContain(
      'example.org',
    )
  })

  it('returns the key itself when even English lacks it', () => {
    expect(translateWith({ en: {} }, 'en', 'intro.privacy')).toBe('intro.privacy')
  })
})

describe('describeAdaptations', () => {
  it('describes a phone in dark mode with reduced motion', () => {
    const signals = deriveSignals(
      envWith({
        languages: ['pt-BR'],
        viewportWidth: 390,
        coarsePointer: true,
        prefersDark: true,
        reducedMotion: true,
      }),
    )
    expect(describeAdaptations(signals)).toEqual([
      { id: 'locale', params: {} },
      { id: 'theme', params: { theme: 'dark' } },
      { id: 'tier', params: { tier: 'poster' } },
      { id: 'motion', params: {} },
    ])
  })

  it('describes a desktop with a referrer and a company', () => {
    const signals = deriveSignals(
      envWith({
        languages: ['en-US'],
        viewportWidth: 1600,
        referrer: 'https://news.example.org/some/path?q=secret',
        search: '?for=Acme',
      }),
    )
    expect(describeAdaptations(signals)).toEqual([
      { id: 'locale', params: {} },
      { id: 'theme', params: { theme: 'light' } },
      { id: 'tier', params: { tier: 'full' } },
      { id: 'greeting', params: { company: 'Acme' } },
      { id: 'referrer', params: { host: 'news.example.org' } },
    ])
  })

  it('describes bare defaults', () => {
    const signals = deriveSignals(SAFE_ENV)
    expect(describeAdaptations(signals).map((a) => a.id)).toEqual(['locale', 'theme', 'tier'])
  })
})

describe('English dictionary', () => {
  it('has a non-empty string for every caption and every other key', () => {
    const keys = Object.keys(en) as MessageKey[]
    expect(keys.filter((k) => k.startsWith('adapt.'))).toHaveLength(6)
    for (const key of keys) {
      expect(typeof en[key]).toBe('string')
      expect(en[key].trim()).not.toBe('')
    }
  })

  it('keeps the locale caption free of placeholders and the theme caption on {theme}', () => {
    expect(en['adapt.locale']).not.toMatch(/\{\w+\}/)
    expect(en['adapt.theme']).toContain('{theme}')
  })

  it('has a caption for every adaptation id', () => {
    const ids = ['locale', 'theme', 'tier', 'motion', 'greeting', 'referrer']
    for (const id of ids) {
      expect(Object.keys(en)).toContain(`adapt.${id}`)
    }
  })
})

describe('Portuguese dictionary', () => {
  it('has exactly the same keys as English', () => {
    expect(Object.keys(pt).sort()).toEqual(Object.keys(en).sort())
  })

  it('has no empty values', () => {
    for (const value of Object.values(pt)) {
      expect(value.trim()).not.toBe('')
    }
  })

  it('keeps the same placeholders as English for every key', () => {
    const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort()
    for (const key of Object.keys(en) as MessageKey[]) {
      expect(placeholders(pt[key])).toEqual(placeholders(en[key]))
    }
  })

  it('is used by translate for the pt locale', () => {
    expect(translate('pt', 'intro.privacy')).toBe(pt['intro.privacy'])
    expect(translate('pt', 'intro.privacy')).not.toBe(en['intro.privacy'])
  })
})
