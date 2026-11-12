import { en, type MessageKey } from './en'
import { pt } from './pt'

export type { MessageKey } from './en'

export type Locale = 'en' | 'pt'

type Dictionary = Partial<Record<MessageKey, string>>
type Dictionaries = Partial<Record<Locale, Dictionary>>

const dictionaries: Dictionaries = { en, pt }

// Values are inserted as plain text in a single pass, so they are never
// re-scanned for placeholders and replacement patterns such as "$&" are inert.
function interpolate(template: string, params: Record<string, string> | undefined): string {
  if (params === undefined) return template
  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    Object.hasOwn(params, name) ? (params[name] ?? placeholder) : placeholder,
  )
}

// Injectable-dictionary variant of translate, exported for tests.
export function translateWith(
  source: Dictionaries,
  locale: Locale,
  key: MessageKey,
  params?: Record<string, string>,
): string {
  const template = source[locale]?.[key] ?? source.en?.[key] ?? key
  return interpolate(template, params)
}

export function translate(
  locale: Locale,
  key: MessageKey,
  params?: Record<string, string>,
): string {
  return translateWith(dictionaries, locale, key, params)
}

export function makeTranslator(locale: Locale) {
  return (key: MessageKey, params?: Record<string, string>): string => translate(locale, key, params)
}
