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

/** One line of the streamed (NDJSON) response: tool steps as they happen, then the answer or an error. */
export type AskEvent = { type: 'step'; step: AskStep } | { type: 'answer'; answer: AskAnswer } | { type: 'error'; error: AskErrorCode }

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

function parseAnswer(answer: unknown): AskAnswer | null {
  if (!isRecord(answer)) return null
  const { parts, sources, steps, model } = answer
  const validParts =
    Array.isArray(parts) &&
    parts.every((part) => isRecord(part) && isString(part.text) && Array.isArray(part.cites) && part.cites.every(Number.isInteger))
  const validSources =
    Array.isArray(sources) &&
    sources.every((source) => isRecord(source) && isString(source.id) && isString(source.title) && isString(source.text))
  if (!validParts || !validSources || !Array.isArray(steps) || !steps.every(isStep) || !isString(model)) return null
  return { parts, sources, steps, model } as AskAnswer
}

const toErrorCode = (value: unknown): AskErrorCode =>
  ERROR_CODES.includes(value as AskErrorCode) ? (value as AskErrorCode) : 'failed'

/** Validates an untrusted response body; anything malformed becomes a 'failed' error. */
export function parseAskResponse(value: unknown): AskResponseBody {
  if (!isRecord(value)) return { ok: false, error: 'failed' }
  if (value.ok === false) return { ok: false, error: toErrorCode(value.error) }
  const answer = value.ok === true ? parseAnswer(value.answer) : null
  return answer === null ? { ok: false, error: 'failed' } : { ok: true, answer }
}

/** Validates one untrusted stream event; returns null for anything malformed. */
export function parseAskEvent(value: unknown): AskEvent | null {
  if (!isRecord(value)) return null
  switch (value.type) {
    case 'step':
      return isStep(value.step) ? { type: 'step', step: value.step } : null
    case 'answer': {
      const answer = parseAnswer(value.answer)
      return answer === null ? null : { type: 'answer', answer }
    }
    case 'error':
      return { type: 'error', error: toErrorCode(value.error) }
    default:
      return null
  }
}
