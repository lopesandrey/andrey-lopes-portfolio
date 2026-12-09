import { describe, expect, it } from 'vitest'
import { en } from './en'
import { pt } from './pt'
import { translate, translateWith, type MessageKey } from './index'

describe('translate', () => {
  it('interpolates the company placeholder', () => {
    expect(translate('en', 'intro.greetingCompany', { company: 'Acme' })).toContain('Acme')
    expect(translate('en', 'intro.greetingCompany', { company: 'Acme' })).not.toContain('{company}')
  })

  it('leaves an unknown placeholder untouched without throwing', () => {
    expect(translate('en', 'intro.greetingCompany', {})).toContain('{company}')
    expect(translate('en', 'intro.greetingCompany')).toContain('{company}')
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
    expect(translate('en', 'intro.greetingCompany', { company: '{company}' })).toContain('{company}')
  })

  it.each(['constructor', 'toString', 'hasOwnProperty', '__proto__'])(
    'leaves an inherited-name placeholder {%s} untouched when params are given',
    (name) => {
      const dictionaries = { en: { 'intro.greetingCompany': `From {${name}}.` } }
      expect(translateWith(dictionaries, 'en', 'intro.greetingCompany', {})).toBe(`From {${name}}.`)
      expect(translateWith(dictionaries, 'en', 'intro.greetingCompany', { company: 'Acme' })).toBe(
        `From {${name}}.`,
      )
    },
  )

  it('falls back to English when the key is missing in the locale', () => {
    const partialPt = { 'ask.privacy': 'privacy in pt' }
    const dictionaries = { en, pt: partialPt }
    expect(translateWith(dictionaries, 'pt', 'ask.privacy')).toBe('privacy in pt')
    expect(translateWith(dictionaries, 'pt', 'intro.role')).toBe(en['intro.role'])
  })

  it('falls back to English when the whole locale dictionary is missing', () => {
    expect(translateWith({ en }, 'pt', 'ask.privacy')).toBe(en['ask.privacy'])
  })

  it('interpolates params in the fallback string', () => {
    expect(translateWith({ en, pt: {} }, 'pt', 'intro.greetingCompany', { company: 'Acme' })).toContain(
      'Acme',
    )
  })

  it('returns the key itself when even English lacks it', () => {
    expect(translateWith({ en: {} }, 'en', 'ask.privacy')).toBe('ask.privacy')
  })
})

describe('English dictionary', () => {
  it('has a non-empty string for every key', () => {
    for (const key of Object.keys(en) as MessageKey[]) {
      expect(typeof en[key]).toBe('string')
      expect(en[key].trim()).not.toBe('')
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
    expect(translate('pt', 'ask.privacy')).toBe(pt['ask.privacy'])
    expect(translate('pt', 'ask.privacy')).not.toBe(en['ask.privacy'])
  })
})
