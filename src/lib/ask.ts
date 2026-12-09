import { NODES } from '../demo/graph'
import { parseAskResponse, type AskAnswer, type AskLocale, type AskResponseBody } from '../shared/ask'

/** Sends a question to the server function. Network failures read as "offline". */
export async function askAndrey(question: string, locale: AskLocale, signal?: AbortSignal): Promise<AskResponseBody> {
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
  const body: unknown = await response.json().catch(() => null)
  return parseAskResponse(body)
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
