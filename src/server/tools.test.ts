// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { runTool, TOOL_DEFINITIONS } from './tools'

describe('tools', () => {
  it('defines three read-only tools with closed schemas', () => {
    expect(TOOL_DEFINITIONS.map((tool) => tool.name)).toEqual(['search_notes', 'get_note', 'get_neighbors'])
    for (const tool of TOOL_DEFINITIONS) expect(tool.input_schema.additionalProperties).toBe(false)
  })

  it('returns search hits as citable search results', () => {
    const outcome = runTool('search_notes', { query: 'Gantt chart' }, 'en')
    expect(outcome.isError).toBe(false)
    expect(outcome.content[0]).toMatchObject({ type: 'search_result', source: 'note:gantt' })
    expect(outcome.step).toMatchObject({ tool: 'search_notes', query: 'Gantt chart' })
  })

  it('searches the Portuguese notes, accents or not', () => {
    for (const query of ['gráfico de Gantt', 'grafico gantt']) {
      const outcome = runTool('search_notes', { query }, 'pt')
      expect(outcome.content[0]).toMatchObject({ source: 'note:gantt', title: 'Um gráfico de Gantt feito do zero' })
    }
  })

  it('walks the graph by English or Portuguese label', () => {
    for (const [concept, locale] of [['Sim racing', 'en'], ['Filmes', 'pt']] as const) {
      const outcome = runTool('get_neighbors', { concept }, locale)
      expect(outcome.isError).toBe(false)
      expect(outcome.step).toMatchObject({ tool: 'get_neighbors' })
    }
    const sim = runTool('get_neighbors', { concept: 'sim racing' }, 'en')
    expect(JSON.stringify(sim.content)).toContain('BR Setups')
  })

  it('reads one note and rejects bad input without throwing', () => {
    expect(runTool('get_note', { id: 'movies' }, 'en').content[0]).toMatchObject({ source: 'note:movies' })
    expect(runTool('get_note', { id: '__proto__' }, 'en').isError).toBe(true)
    expect(runTool('search_notes', { query: 'x'.repeat(201) }, 'en').isError).toBe(true)
    expect(runTool('search_notes', null, 'en').isError).toBe(true)
    expect(runTool('get_neighbors', { concept: 'Nothing' }, 'en').isError).toBe(true)
    expect(runTool('delete_everything', {}, 'en')).toMatchObject({ isError: true, step: { tool: 'invalid' } })
  })
})
