import { NOTES } from './corpus'
import { EDGES, NODES } from './graph'
import { buildIndex, search } from './search'

// A minimal read-only Model Context Protocol (JSON-RPC 2.0) handler. It is a
// pure function, so the same code can later be served by a remote Worker.
export const PROTOCOL_VERSION = '2025-06-18'

const MAX_QUERY_LENGTH = 200
const MAX_RESULTS = 5

export interface JsonRpcResponse {
  jsonrpc: '2.0'
  id: string | number | null
  result?: unknown
  error?: { code: number; message: string }
}

export const TOOLS = [
  {
    name: 'search_notes',
    description: 'Rank the React Router notes by similarity to a question.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', maxLength: MAX_QUERY_LENGTH },
        limit: { type: 'integer', minimum: 1, maximum: MAX_RESULTS },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_note',
    description: 'Return one note by id.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string' } },
      required: ['id'],
    },
  },
  {
    name: 'get_neighbors',
    description: 'Return the relations that touch a concept in the knowledge graph.',
    inputSchema: {
      type: 'object',
      properties: { concept: { type: 'string' } },
      required: ['concept'],
    },
  },
] as const

const index = buildIndex(NOTES)

type Args = Record<string, unknown>

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function fail(id: JsonRpcResponse['id'], code: number, message: string): JsonRpcResponse {
  return { jsonrpc: '2.0', id, error: { code, message } }
}

function textResult(value: unknown, isError = false) {
  return { content: [{ type: 'text', text: JSON.stringify(value, null, 2) }], isError }
}

function runTool(name: string, args: Args): { result: unknown } | { invalid: string } | null {
  if (name === 'search_notes') {
    const { query, limit } = args
    if (typeof query !== 'string' || query.length === 0 || query.length > MAX_QUERY_LENGTH) {
      return { invalid: `query must be a string of 1 to ${MAX_QUERY_LENGTH} characters` }
    }
    if (limit !== undefined && (!Number.isInteger(limit) || (limit as number) < 1 || (limit as number) > MAX_RESULTS)) {
      return { invalid: `limit must be an integer from 1 to ${MAX_RESULTS}` }
    }
    const hits = search(index, query, (limit as number | undefined) ?? 3)
    return {
      result: textResult(
        hits.map((hit) => ({ id: hit.note.id, title: hit.note.title, score: Number(hit.score.toFixed(3)) })),
      ),
    }
  }
  if (name === 'get_note') {
    if (typeof args.id !== 'string') return { invalid: 'id must be a string' }
    const note = NOTES.find((candidate) => candidate.id === args.id)
    return { result: note === undefined ? textResult({ error: 'note not found' }, true) : textResult(note) }
  }
  if (name === 'get_neighbors') {
    if (typeof args.concept !== 'string') return { invalid: 'concept must be a string' }
    const wanted = args.concept.toLowerCase()
    const node = NODES.find((n) => n.id === wanted || n.label.toLowerCase() === wanted)
    if (node === undefined) return { result: textResult({ error: 'concept not found' }, true) }
    const label = (id: string) => NODES.find((n) => n.id === id)?.label ?? id
    const relations = EDGES.filter((e) => e.from === node.id || e.to === node.id).map((e) => ({
      from: label(e.from),
      relation: e.relation,
      to: label(e.to),
    }))
    return { result: textResult({ concept: node.label, relations, notes: node.notes }) }
  }
  return null
}

export function handleRequest(request: unknown): JsonRpcResponse {
  if (!isRecord(request) || request.jsonrpc !== '2.0' || typeof request.method !== 'string') {
    return fail(null, -32600, 'Invalid request')
  }
  const id = typeof request.id === 'string' || typeof request.id === 'number' ? request.id : null
  const params = isRecord(request.params) ? request.params : {}

  switch (request.method) {
    case 'initialize':
      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: { name: 'react-router-notes', version: '0.1.0' },
        },
      }
    case 'tools/list':
      return { jsonrpc: '2.0', id, result: { tools: TOOLS } }
    case 'tools/call': {
      if (typeof params.name !== 'string') return fail(id, -32602, 'params.name must be a string')
      const outcome = runTool(params.name, isRecord(params.arguments) ? params.arguments : {})
      if (outcome === null) return fail(id, -32602, `Unknown tool: ${params.name.slice(0, 40)}`)
      if ('invalid' in outcome) return fail(id, -32602, outcome.invalid)
      return { jsonrpc: '2.0', id, result: outcome.result }
    }
    default:
      return fail(id, -32601, 'Method not found')
  }
}
