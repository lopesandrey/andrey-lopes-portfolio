// The contract of POST /api/ask, shared by the server function and the page.

export const MAX_QUESTION_LENGTH = 300

export type AskLocale = 'en' | 'pt'

export interface AskRequestBody {
  question: string
  locale: AskLocale
}

export type AskStep =
  | { tool: 'search_notes'; query: string; noteIds: string[] }
  | { tool: 'get_note'; noteId: string; found: boolean }
  | { tool: 'get_neighbors'; concept: string; conceptId: string | null; relations: number }

export interface AskAnswerPart {
  text: string
  /** 1-based positions in `sources`. */
  cites: number[]
}

export interface AskSource {
  id: string
  title: string
  text: string
}

export interface AskAnswer {
  parts: AskAnswerPart[]
  sources: AskSource[]
  steps: AskStep[]
  model: string
}

export type AskErrorCode = 'offline' | 'rate_limited' | 'invalid' | 'refused' | 'failed'

export type AskResponseBody = { ok: true; answer: AskAnswer } | { ok: false; error: AskErrorCode }

const ERROR_CODES: readonly AskErrorCode[] = ['offline', 'rate_limited', 'invalid', 'refused', 'failed']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

const isString = (value: unknown): value is string => typeof value === 'string'

function isStep(value: unknown): value is AskStep {
  if (!isRecord(value)) return false
  switch (value.tool) {
    case 'search_notes':
      return isString(value.query) && Array.isArray(value.noteIds) && value.noteIds.every(isString)
    case 'get_note':
      return isString(value.noteId) && typeof value.found === 'boolean'
    case 'get_neighbors':
      return isString(value.concept) && (value.conceptId === null || isString(value.conceptId)) && Number.isInteger(value.relations)
    default:
      return false
  }
}

/** Validates an untrusted response body; anything malformed becomes a 'failed' error. */
export function parseAskResponse(value: unknown): AskResponseBody {
  if (!isRecord(value)) return { ok: false, error: 'failed' }
  if (value.ok === false) {
    return { ok: false, error: ERROR_CODES.includes(value.error as AskErrorCode) ? (value.error as AskErrorCode) : 'failed' }
  }
  const answer = value.answer
  if (value.ok !== true || !isRecord(answer)) return { ok: false, error: 'failed' }
  const { parts, sources, steps, model } = answer
  const validParts =
    Array.isArray(parts) &&
    parts.every((part) => isRecord(part) && isString(part.text) && Array.isArray(part.cites) && part.cites.every(Number.isInteger))
  const validSources =
    Array.isArray(sources) &&
    sources.every((source) => isRecord(source) && isString(source.id) && isString(source.title) && isString(source.text))
  if (!validParts || !validSources || !Array.isArray(steps) || !steps.every(isStep) || !isString(model)) {
    return { ok: false, error: 'failed' }
  }
  return { ok: true, answer: { parts, sources, steps, model } as AskAnswer }
}
