// Strict sanitizer for the attacker-controlled ?for= URL parameter.
//
// The caller passes the value already decoded (URLSearchParams), so a leftover
// "%" means double encoding and is rejected like any other disallowed character.
// A rejected value yields null; nothing is ever truncated or stripped partially.

const MAX_CODE_POINTS = 60

// Cheap guard applied before normalization so huge inputs are rejected without
// doing any work. NFKC can expand one code point to at most 18, and whitespace
// runs collapse, so this comfortably exceeds anything that could normalize to
// a valid value of MAX_CODE_POINTS while keeping later steps bounded.
const MAX_RAW_LENGTH = 1000

// Whitespace to collapse: everything \s matches except U+FEFF (a format
// character, which must be rejected rather than turned into a space).
const WHITESPACE_RUN = /[^\S\uFEFF]+/gu

// Letters, digits, space and . , & ' U+2019 - only. Linear-time: one anchored
// character class with a single quantifier and no nested repetition.
const ALLOWED = /^[\p{L}\p{N} .,&'\u2019-]+$/u

export function sanitizeFor(raw: string | null): string | null {
  if (raw === null || raw.length > MAX_RAW_LENGTH) return null

  const normalized = raw.normalize('NFKC')

  // String.prototype.trim() strips U+FEFF, which would silently drop a leading
  // or trailing BOM. It is a format character, so reject it outright first.
  if (normalized.includes('\uFEFF')) return null

  const value = normalized.replace(WHITESPACE_RUN, ' ').trim()
  if (value === '') return null

  // Input is already bounded by MAX_RAW_LENGTH, so this allocation is small.
  if (Array.from(value).length > MAX_CODE_POINTS) return null

  return ALLOWED.test(value) ? value : null
}
