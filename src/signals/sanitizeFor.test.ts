import { describe, expect, it } from 'vitest'
import { sanitizeFor } from './sanitizeFor'

describe('sanitizeFor', () => {
  describe('accepts', () => {
    it('a plain name', () => {
      expect(sanitizeFor('Acme Corp')).toBe('Acme Corp')
    })

    it('punctuation from the allowed set', () => {
      expect(sanitizeFor("O'Reilly & Sons, Inc.")).toBe("O'Reilly & Sons, Inc.")
    })

    it('a typographic apostrophe and a hyphen', () => {
      expect(sanitizeFor('L’Oréal Paris-Nord')).toBe('L’Oréal Paris-Nord')
    })

    it('accented names', () => {
      expect(sanitizeFor('Zürich Labs')).toBe('Zürich Labs')
    })

    it('non-Latin letters and digits', () => {
      expect(sanitizeFor('株式会社 テスト 42')).toBe('株式会社 テスト 42')
    })

    it('exactly 60 code points', () => {
      const value = 'a'.repeat(60)
      expect(sanitizeFor(value)).toBe(value)
    })

    it('60 astral code points (counted as code points, not UTF-16 units)', () => {
      const value = '\u{1D49C}'.repeat(60) // mathematical script A, normalizes to "A"
      expect(sanitizeFor(value)).toBe('A'.repeat(60))
    })

    it('collapses inner whitespace and trims the ends', () => {
      expect(sanitizeFor('  Acme \t\n  Corp  ')).toBe('Acme Corp')
    })

    it('normalizes fullwidth and compatibility characters (NFKC) before checking', () => {
      expect(sanitizeFor('Ａｃｍｅ　Ｃｏｒｐ')).toBe('Acme Corp')
      expect(sanitizeFor('ﬁnance')).toBe('finance')
    })

    it('treats line and paragraph separators as whitespace', () => {
      expect(sanitizeFor('Acme\u2028Corp')).toBe('Acme Corp')
      expect(sanitizeFor('Acme\u2029Corp')).toBe('Acme Corp')
    })

    it('treats a non-breaking space as a regular space', () => {
      expect(sanitizeFor('Acme\u00a0Corp')).toBe('Acme Corp')
    })

    it('repeated allowed punctuation', () => {
      expect(sanitizeFor('A...B,,C--D')).toBe('A...B,,C--D')
    })
  })

  describe('returns null for', () => {
    it('null', () => {
      expect(sanitizeFor(null)).toBeNull()
    })

    it('the empty string', () => {
      expect(sanitizeFor('')).toBeNull()
    })

    it('whitespace only, including exotic whitespace', () => {
      expect(sanitizeFor('   ')).toBeNull()
      expect(sanitizeFor(' \t\n\u00a0\u3000 ')).toBeNull()
    })

    it('markup', () => {
      expect(sanitizeFor('<script>alert(1)</script>')).toBeNull()
      expect(sanitizeFor('Acme <b>Corp</b>')).toBeNull()
      expect(sanitizeFor('"><img src=x onerror=alert(1)>')).toBeNull()
    })

    it('a leftover percent sign (value was already decoded by URLSearchParams)', () => {
      const decoded = new URLSearchParams('for=%253Cscript%253E').get('for')
      expect(decoded).toBe('%3Cscript%3E')
      expect(sanitizeFor(decoded)).toBeNull()
      expect(sanitizeFor('100%')).toBeNull()
    })

    it('a value that is decoded markup', () => {
      const decoded = new URLSearchParams('for=%3Cscript%3E').get('for')
      expect(sanitizeFor(decoded)).toBeNull()
    })

    it('the bidi override U+202E', () => {
      expect(sanitizeFor('Acme\u202eCorp')).toBeNull()
      expect(sanitizeFor('\u202eAcme Corp')).toBeNull()
    })

    it('bidi embeddings, overrides, marks and isolates', () => {
      const chars = [
        '\u202a', '\u202b', '\u202c', '\u202d', '\u202e',
        '\u2066', '\u2067', '\u2068', '\u2069',
        '\u200e', '\u200f', '\u061c',
      ]
      for (const ch of chars) {
        expect(sanitizeFor(`Acme${ch}Corp`), `U+${ch.codePointAt(0)!.toString(16)}`).toBeNull()
      }
    })

    it('a zero-width space', () => {
      expect(sanitizeFor('Acme\u200bCorp')).toBeNull()
    })

    it('other zero-width and format characters', () => {
      const chars = [
        '\u200c', '\u200d', '\u2060', '\ufeff', '\u00ad',
        '\u180e', '\u2061', '\u2062', '\u2063', '\u2064',
        '\ufff9', '\u{e0041}', '\u{e0001}',
      ]
      for (const ch of chars) {
        expect(sanitizeFor(`Acme${ch}Corp`), `U+${ch.codePointAt(0)!.toString(16)}`).toBeNull()
      }
    })

    it('a BOM is rejected, not collapsed into a space', () => {
      expect(sanitizeFor('Acme\ufeffCorp')).toBeNull()
      expect(sanitizeFor('\ufeff')).toBeNull()
    })

    it('a leading or trailing BOM is rejected, not trimmed away', () => {
      expect(sanitizeFor('\ufeffAcme')).toBeNull()
      expect(sanitizeFor('Acme\ufeff')).toBeNull()
      expect(sanitizeFor('\ufeff\ufeffAcme Corp\ufeff')).toBeNull()
      expect(sanitizeFor(' \ufeff Acme ')).toBeNull()
    })

    it('control characters', () => {
      expect(sanitizeFor('Acme\u0000Corp')).toBeNull()
      expect(sanitizeFor('Acme\u0007Corp')).toBeNull()
      expect(sanitizeFor('Acme\u001bCorp')).toBeNull()
      expect(sanitizeFor('Acme\u007fCorp')).toBeNull()
      expect(sanitizeFor('Acme\u0085Corp')).toBeNull()
    })

    it('lone surrogates, private use and unassigned code points', () => {
      expect(sanitizeFor('Acme\ud800Corp')).toBeNull()
      expect(sanitizeFor('Acme\ue000Corp')).toBeNull()
      expect(sanitizeFor('Acme\u{10ffff}Corp')).toBeNull()
    })

    it('characters whose NFKC form is not allowed', () => {
      expect(sanitizeFor('Acme＜script＞')).toBeNull() // fullwidth < >
      expect(sanitizeFor('Acme％3C')).toBeNull() // fullwidth %
    })

    it('other punctuation, symbols and emoji', () => {
      for (const value of ['a;b', 'a:b', 'a/b', 'a\\b', 'a_b', 'a+b', 'a=b', 'a(b)', 'a"b', 'a`b', 'a@b', 'a#b', 'a$b', 'a!b', 'a?b', 'a😀b']) {
        expect(sanitizeFor(value), value).toBeNull()
      }
    })

    it('61 code points', () => {
      expect(sanitizeFor('a'.repeat(61))).toBeNull()
    })

    it('61 astral code points', () => {
      expect(sanitizeFor('\u{1D49C}'.repeat(61))).toBeNull()
    })

    it('a value that is only valid after truncation (never truncates or strips partially)', () => {
      expect(sanitizeFor(`${'a'.repeat(60)}<`)).toBeNull()
      expect(sanitizeFor('Acme <script>')).toBeNull()
      expect(sanitizeFor('Acme\u200b')).toBeNull()
    })

    it('a 10,000-character input, quickly', () => {
      const inputs = [
        'a'.repeat(10_000),
        'a '.repeat(5_000),
        ' '.repeat(10_000),
        `${'a '.repeat(4_999)}<`,
        'a'.repeat(9_999) + '\u202e',
        '\ufdfa'.repeat(10_000),
        '-'.repeat(10_000),
      ]
      for (const input of inputs) {
        const start = performance.now()
        expect(sanitizeFor(input)).toBeNull()
        expect(performance.now() - start).toBeLessThan(50)
      }
    })

    it('long whitespace runs that would collapse to a valid value are still bounded', () => {
      const start = performance.now()
      expect(sanitizeFor(`a${' '.repeat(10_000)}b`)).toBeNull()
      expect(performance.now() - start).toBeLessThan(50)
    })
  })

  it('is deterministic for repeated calls with the same value', () => {
    expect(sanitizeFor('Acme Corp')).toBe('Acme Corp')
    expect(sanitizeFor('Acme Corp')).toBe('Acme Corp')
    expect(sanitizeFor('<b>')).toBeNull()
    expect(sanitizeFor('<b>')).toBeNull()
  })

  it('is idempotent on accepted values', () => {
    const once = sanitizeFor('  Zürich   Labs ')
    expect(sanitizeFor(once)).toBe(once)
  })
})
