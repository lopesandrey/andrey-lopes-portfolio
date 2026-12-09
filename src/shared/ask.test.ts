import { describe, expect, it } from 'vitest'
import { parseAskEvent, parseAskResponse } from './ask'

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

describe('parseAskEvent', () => {
  it('accepts steps, answers and errors', () => {
    const step = { type: 'step', step: { tool: 'search_notes', query: 'x', noteIds: ['a'] } }
    expect(parseAskEvent(step)).toEqual(step)
    expect(parseAskEvent({ type: 'error', error: 'rate_limited' })).toEqual({ type: 'error', error: 'rate_limited' })
    expect(parseAskEvent({ type: 'error', error: '<script>' })).toEqual({ type: 'error', error: 'failed' })
  })

  it.each([null, [], { type: 'step', step: { tool: 'rm -rf' } }, { type: 'answer', answer: { parts: 'x' } }, { type: 'other' }])('drops malformed event %j', (value) => {
    expect(parseAskEvent(value)).toBeNull()
  })
})
