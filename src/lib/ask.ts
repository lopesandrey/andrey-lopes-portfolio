import { NODES } from '../demo/graph'
import {
  parseAskEvent,
  parseAskResponse,
  type AskAnswer,
  type AskLocale,
  type AskResponseBody,
  type AskStep,
} from '../shared/ask'

export interface AskOptions {
  signal?: AbortSignal
  /** Called for each tool step while Claude is still working. */
  onStep?: (step: AskStep) => void
}

/**
 * Sends a question to the server function. The answer streams as
 * newline-delimited JSON events; failures before the stream starts come back
 * as a plain JSON body. Network failures read as "offline".
 */
export async function askAndrey(question: string, locale: AskLocale, { signal, onStep }: AskOptions = {}): Promise<AskResponseBody> {
  let response: Response
  try {
    response = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question, locale }),
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error
    return { ok: false, error: 'offline' }
  }
  // A static host without the function answers 404 or 405.
  if (response.status === 404 || response.status === 405) return { ok: false, error: 'offline' }

  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/x-ndjson') || response.body === null) {
    const body: unknown = await response.json().catch(() => null)
    return parseAskResponse(body)
  }

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
  let buffer = ''
  try {
    for (;;) {
      const { value, done } = await reader.read()
      if (value !== undefined) buffer += value
      const lines = buffer.split('\n')
      buffer = done ? '' : (lines.pop() ?? '')
      for (const line of lines) {
        if (line.trim() === '') continue
        let parsed: unknown
        try {
          parsed = JSON.parse(line)
        } catch {
          continue
        }
        const event = parseAskEvent(parsed)
        if (event === null) continue
        if (event.type === 'step') onStep?.(event.step)
        else if (event.type === 'answer') return { ok: true, answer: event.answer }
        else return { ok: false, error: event.error }
      }
      if (done) break
    }
  } catch (error) {
    if (signal?.aborted) throw error
    return { ok: false, error: 'failed' }
  } finally {
    void reader.cancel().catch(() => {})
  }
  return { ok: false, error: 'failed' }
}

/** Graph concepts behind an answer: the ones Claude walked and the ones its sources mention. */
export function conceptsOf(answer: AskAnswer): Set<string> {
  const sourceIds = new Set(answer.sources.map((source) => source.id))
  const concepts = new Set<string>()
  for (const node of NODES) {
    if (node.notes.some((id) => sourceIds.has(id))) concepts.add(node.id)
  }
  for (const step of answer.steps) {
    if (step.tool === 'get_neighbors' && step.conceptId !== null) concepts.add(step.conceptId)
  }
  return concepts
}
