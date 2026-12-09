// @vitest-environment node
import type Anthropic from '@anthropic-ai/sdk'
import { describe, expect, it, vi } from 'vitest'
import { parseAskResponse } from '../shared/ask'
import { createAskHandler, MODEL, type AskClient } from './ask'
import { createRateLimiter } from './rate-limit'

type Create = AskClient['messages']['create']

function message(content: unknown[], stop_reason: string): Anthropic.Message {
  return {
    id: 'msg',
    type: 'message',
    role: 'assistant',
    model: MODEL,
    content,
    stop_reason,
    usage: { input_tokens: 10, output_tokens: 5 },
  } as unknown as Anthropic.Message
}

const searchCall = message([{ type: 'tool_use', id: 'call1', name: 'search_notes', input: { query: 'gantt chart' } }], 'tool_use')
const citedAnswer = message(
  [
    {
      type: 'text',
      text: 'He built a Gantt chart from scratch.',
      citations: [{ type: 'search_result_location', source: 'note:gantt', title: 'x', cited_text: 'x', search_result_index: 0, start_block_index: 0, end_block_index: 1 }],
    },
    { type: 'text', text: ' Nothing else to add.', citations: null },
  ],
  'end_turn',
)

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request('http://localhost/api/ask', {
    method: 'POST',
    headers: { 'content-type': 'application/json', host: 'localhost', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

function setup(responses: Anthropic.Message[] | Error) {
  const create = vi.fn<Create>()
  if (responses instanceof Error) create.mockRejectedValue(responses)
  else for (const response of responses) create.mockResolvedValueOnce(response)
  const handler = createAskHandler({ client: { messages: { create } }, limiter: createRateLimiter({ perClient: 2, windowMs: 60_000, perDay: 100 }) })
  return { create, handler }
}

describe('POST /api/ask', () => {
  it('runs the tools, then returns the answer with numbered sources and the trace', async () => {
    const { create, handler } = setup([searchCall, citedAnswer])
    const response = await handler(post({ question: 'Has he built charts?', locale: 'en' }))
    const body = parseAskResponse(await response.json())

    expect(response.status).toBe(200)
    expect(body.ok).toBe(true)
    if (!body.ok) return
    expect(body.answer.parts[0]).toEqual({ text: 'He built a Gantt chart from scratch.', cites: [1] })
    expect(body.answer.sources.map((source) => source.id)).toEqual(['gantt'])
    expect(body.answer.steps[0]).toMatchObject({ tool: 'search_notes', query: 'gantt chart' })

    // The second call carries the tool results as citable search results.
    const second = create.mock.calls[1]![0]
    const toolResult = (second.messages.at(-1)!.content as Anthropic.ToolResultBlockParam[])[0]!
    expect(toolResult.type).toBe('tool_result')
    expect((toolResult.content as Anthropic.SearchResultBlockParam[])[0]).toMatchObject({ type: 'search_result', source: 'note:gantt', citations: { enabled: true } })
    expect(second.model).toBe('claude-haiku-5-5')
  })

  it('answers Portuguese visitors with Portuguese sources', async () => {
    const { handler } = setup([searchCall, citedAnswer])
    const body = parseAskResponse(await (await handler(post({ question: 'Ele fez gráficos?', locale: 'pt' }))).json())
    expect(body.ok && body.answer.sources[0]!.title).toBe('Um gráfico de Gantt feito do zero')
  })

  it('forces a final answer after the last tool round', async () => {
    const { create, handler } = setup([searchCall, searchCall, searchCall, citedAnswer])
    await handler(post({ question: 'Charts?', locale: 'en' }))
    expect(create).toHaveBeenCalledTimes(4)
    expect(create.mock.calls[3]![0].tool_choice).toEqual({ type: 'none' })
  })

  it.each([
    ['empty question', { question: '   ', locale: 'en' }],
    ['question too long', { question: 'x'.repeat(301), locale: 'en' }],
    ['wrong type', { question: 42 }],
    ['not JSON', '{nope'],
  ])('rejects a bad body (%s) without calling Claude', async (_name, body) => {
    const { create, handler } = setup([citedAnswer])
    const response = await handler(post(body))
    expect(response.status).toBe(400)
    expect(create).not.toHaveBeenCalled()
  })

  it('rejects other sites and other methods', async () => {
    const { create, handler } = setup([citedAnswer])
    expect((await handler(post({ question: 'Hi', locale: 'en' }, { origin: 'https://evil.example' }))).status).toBe(403)
    expect((await handler(new Request('http://localhost/api/ask'))).status).toBe(405)
    expect(create).not.toHaveBeenCalled()
  })

  it('limits each client', async () => {
    const { handler } = setup([citedAnswer, citedAnswer, citedAnswer])
    const ask = () => handler(post({ question: 'Hi', locale: 'en' }, { 'x-forwarded-for': '203.0.113.9' }))
    expect((await ask()).status).toBe(200)
    expect((await ask()).status).toBe(200)
    const limited = await ask()
    expect(limited.status).toBe(429)
    expect(await limited.json()).toEqual({ ok: false, error: 'rate_limited' })
  })

  it('reports offline without a key, and a failure when Claude errors', async () => {
    const offline = createAskHandler({ client: null })
    expect(await (await offline(post({ question: 'Hi', locale: 'en' }))).json()).toEqual({ ok: false, error: 'offline' })
    const { handler } = setup(new Error('boom'))
    const failed = await handler(post({ question: 'Hi', locale: 'en' }))
    expect(failed.status).toBe(502)
  })

  it('passes refusals through as a refused error', async () => {
    const { handler } = setup([message([], 'refusal')])
    expect(await (await handler(post({ question: 'Hi', locale: 'en' }))).json()).toEqual({ ok: false, error: 'refused' })
  })
})
