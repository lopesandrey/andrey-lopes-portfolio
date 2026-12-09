import { describe, expect, it } from 'vitest'
import { parseAskResponse } from './ask'

describe('parseAskResponse', () => {
  it('accepts a well-formed answer', () => {
    const body = { ok: true, answer: { parts: [{ text: 'Hi', cites: [1] }], sources: [{ id: 'a', title: 'A', text: 'x' }], steps: [{ tool: 'get_note', noteId: 'a', found: true }], model: 'm' } }
    expect(parseAskResponse(body)).toEqual(body)
  })

  it.each([null, 'text', { ok: true }, { ok: true, answer: { parts: [{ text: 1, cites: [] }], sources: [], steps: [], model: 'm' } }, { ok: false, error: 'weird' }])(
    'turns malformed input %j into a failed error',
    (value) => {
      expect(parseAskResponse(value)).toEqual({ ok: false, error: 'failed' })
    },
  )
})
