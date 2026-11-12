import { describe, expect, it } from 'vitest'
import { handleRequest, PROTOCOL_VERSION } from './mcp'

const call = (name: string, args: unknown) =>
  handleRequest({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })

describe('mcp handler', () => {
  it('answers initialize with the protocol version', () => {
    const res = handleRequest({ jsonrpc: '2.0', id: 1, method: 'initialize' })
    expect((res.result as { protocolVersion: string }).protocolVersion).toBe(PROTOCOL_VERSION)
  })

  it('lists three read-only tools', () => {
    const res = handleRequest({ jsonrpc: '2.0', id: 2, method: 'tools/list' })
    const names = (res.result as { tools: { name: string }[] }).tools.map((t) => t.name)
    expect(names).toEqual(['search_notes', 'get_note', 'get_neighbors'])
  })

  it('searches, fetches a note and walks the graph', () => {
    const found = call('search_notes', { query: 'error boundary', limit: 2 }).result as {
      content: { text: string }[]
    }
    expect(JSON.parse(found.content[0]!.text)[0].id).toBe('error')
    expect(JSON.stringify(call('get_note', { id: 'loader' }).result)).toContain('useLoaderData')
    expect(JSON.stringify(call('get_neighbors', { concept: 'Action' }).result)).toContain('Revalidation')
  })

  it('rejects malformed requests and bad arguments without throwing', () => {
    expect(handleRequest(null).error?.code).toBe(-32600)
    expect(handleRequest({ jsonrpc: '1.0', method: 'x' }).error?.code).toBe(-32600)
    expect(handleRequest({ jsonrpc: '2.0', id: 1, method: 'nope' }).error?.code).toBe(-32601)
    expect(call('search_notes', {}).error?.code).toBe(-32602)
    expect(call('search_notes', { query: 'x'.repeat(201) }).error?.code).toBe(-32602)
    expect(call('search_notes', { query: 'route', limit: 99 }).error?.code).toBe(-32602)
    expect(call('delete_everything', {}).error?.code).toBe(-32602)
    expect(call('get_note', { id: 5 }).error?.code).toBe(-32602)
  })

  it('reports a missing note as a tool error, not a crash', () => {
    const res = call('get_note', { id: '__proto__' }).result as { isError: boolean }
    expect(res.isError).toBe(true)
  })
})
