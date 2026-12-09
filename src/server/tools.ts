import type Anthropic from '@anthropic-ai/sdk'
import { notesFor, type Note, type NoteLocale } from '../demo/corpus.js'
import { EDGES, NODES, nodeLabel, type GraphNode } from '../demo/graph.js'
import { buildIndex, search, type Index } from '../demo/search.js'

// The three tools Claude can call to answer a question. They only read the
// notes and the graph; there is nothing to write or delete.

const MAX_QUERY_LENGTH = 200
const MAX_RESULTS = 6
const DEFAULT_RESULTS = 4

export type TraceStep =
  | { tool: 'search_notes'; query: string; noteIds: string[] }
  | { tool: 'get_note'; noteId: string; found: boolean }
  | { tool: 'get_neighbors'; concept: string; conceptId: string | null; relations: number }
  | { tool: 'invalid'; name: string }

export interface ToolOutcome {
  content: Exclude<Anthropic.ToolResultBlockParam['content'], undefined>
  isError: boolean
  step: TraceStep
}

export const TOOL_DEFINITIONS: Anthropic.Tool[] = [
  {
    name: 'search_notes',
    description:
      'Search the notes about Andrey (career, projects, skills, education, hobbies). Use short keyword queries; run several searches with different words when the first one misses. Returns the matching notes as citable search results.',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Keywords to search for.', maxLength: MAX_QUERY_LENGTH },
        limit: { type: 'integer', minimum: 1, maximum: MAX_RESULTS, description: `How many notes to return (default ${DEFAULT_RESULTS}).` },
      },
      required: ['query'],
      additionalProperties: false,
    },
  },
  {
    name: 'get_note',
    description: 'Read one note by its id, for example after get_neighbors lists it.',
    input_schema: {
      type: 'object',
      properties: { id: { type: 'string', description: 'Note id.' } },
      required: ['id'],
      additionalProperties: false,
    },
  },
  {
    name: 'get_neighbors',
    description:
      'Look up a concept in the knowledge graph (a company, project, technology or hobby) and return how it connects to other concepts, plus the notes that mention it. Use it for questions about how things relate, such as how a hobby led to a project.',
    input_schema: {
      type: 'object',
      properties: { concept: { type: 'string', description: 'Concept name, for example "Sim racing" or "Venturus".' } },
      required: ['concept'],
      additionalProperties: false,
    },
  },
]

const indexes = new Map<NoteLocale, Index>()

function indexFor(locale: NoteLocale): Index {
  let index = indexes.get(locale)
  if (index === undefined) {
    index = buildIndex(notesFor(locale))
    indexes.set(locale, index)
  }
  return index
}

/** The `source` of every search result; the answer maps citations back through it. */
export function noteSource(id: string): string {
  return `note:${id}`
}

function asSearchResult(note: Note): Anthropic.SearchResultBlockParam {
  return {
    type: 'search_result',
    source: noteSource(note.id),
    title: note.title,
    content: [{ type: 'text', text: note.text }],
    citations: { enabled: true },
  }
}

function text(value: string): Anthropic.TextBlockParam {
  return { type: 'text', text: value }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function findNode(concept: string): GraphNode | undefined {
  const wanted = concept.trim().toLowerCase()
  return NODES.find(
    (node) => node.id === wanted || node.label.toLowerCase() === wanted || node.labelPt?.toLowerCase() === wanted,
  )
}

export function runTool(name: string, input: unknown, locale: NoteLocale): ToolOutcome {
  const args = isRecord(input) ? input : {}
  const notes = notesFor(locale)

  if (name === 'search_notes') {
    const { query, limit } = args
    if (typeof query !== 'string' || query.trim() === '' || query.length > MAX_QUERY_LENGTH) {
      return { content: [text(`query must be 1 to ${MAX_QUERY_LENGTH} characters`)], isError: true, step: { tool: 'invalid', name } }
    }
    const count = Number.isInteger(limit) ? Math.min(Math.max(limit as number, 1), MAX_RESULTS) : DEFAULT_RESULTS
    const hits = search(indexFor(locale), query, count)
    const step: TraceStep = { tool: 'search_notes', query, noteIds: hits.map((hit) => hit.note.id) }
    if (hits.length === 0) {
      return { content: [text('No note matched. Try other keywords or get_neighbors.')], isError: false, step }
    }
    return { content: hits.map((hit) => asSearchResult(hit.note)), isError: false, step }
  }

  if (name === 'get_note') {
    const id = typeof args.id === 'string' ? args.id : ''
    const note = notes.find((candidate) => candidate.id === id)
    const step: TraceStep = { tool: 'get_note', noteId: id.slice(0, 40), found: note !== undefined }
    if (note === undefined) return { content: [text('Note not found.')], isError: true, step }
    return { content: [asSearchResult(note)], isError: false, step }
  }

  if (name === 'get_neighbors') {
    const concept = typeof args.concept === 'string' ? args.concept.slice(0, 80) : ''
    const node = findNode(concept)
    if (node === undefined) {
      const known = NODES.map((candidate) => nodeLabel(candidate, locale)).join(', ')
      return {
        content: [text(`Concept not found. Known concepts: ${known}.`)],
        isError: true,
        step: { tool: 'get_neighbors', concept, conceptId: null, relations: 0 },
      }
    }
    const label = (id: string) => {
      const found = NODES.find((candidate) => candidate.id === id)
      return found === undefined ? id : nodeLabel(found, locale)
    }
    const relations = EDGES.filter((edge) => edge.from === node.id || edge.to === node.id).map(
      (edge) => `${label(edge.from)} -[${edge.relation}]-> ${label(edge.to)}`,
    )
    const related = node.notes
      .map((id) => notes.find((note) => note.id === id))
      .filter((note): note is Note => note !== undefined)
    return {
      content: [text(`${nodeLabel(node, locale)} connections:\n${relations.join('\n')}`), ...related.map(asSearchResult)],
      isError: false,
      step: { tool: 'get_neighbors', concept, conceptId: node.id, relations: relations.length },
    }
  }

  return { content: [text(`Unknown tool: ${name.slice(0, 40)}`)], isError: true, step: { tool: 'invalid', name: name.slice(0, 40) } }
}
