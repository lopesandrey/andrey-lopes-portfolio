import { describe, expect, it } from 'vitest'
import { notesFor } from './corpus'
import { buildIndex, search, tokenize } from './search'

const en = buildIndex(notesFor('en'))
const pt = buildIndex(notesFor('pt'))
const top = (index: typeof en, query: string) => search(index, query, 3).map((hit) => hit.note.id)

describe('tokenize', () => {
  it('lowercases, folds accents, drops stop words and applies light stemming', () => {
    expect(tokenize('How do I load the Loaders?')).toEqual(['load', 'loader'])
    expect(tokenize('Qual é a experiência dele?')).toEqual(['experiencia'])
  })
})

describe('search', () => {
  it.each([
    ['Gantt chart', 'gantt'],
    ['AI tools Claude Code', 'ai'],
    ['movies', 'movies'],
    ['page load time', 'performance'],
    ['sim racing', 'simracing'],
    ['education degree', 'education'],
  ])('finds the expected English note for "%s"', (query, expected) => {
    expect(top(en, query)).toContain(expected)
  })

  it.each([
    ['gráfico de Gantt', 'gantt'],
    ['filmes', 'movies'],
    ['formação', 'education'],
    ['simuladores de corrida', 'simracing'],
  ])('finds the expected Portuguese note for "%s"', (query, expected) => {
    expect(top(pt, query)).toContain(expected)
  })

  it('returns nothing for an empty or unrelated query', () => {
    expect(search(en, '')).toEqual([])
    expect(search(en, 'zzzz qqqq')).toEqual([])
  })

  it('sorts by descending score and caps the results', () => {
    const hits = search(en, 'react typescript front end', 4)
    expect(hits.length).toBeLessThanOrEqual(4)
    for (let i = 1; i < hits.length; i += 1) expect(hits[i - 1]!.score).toBeGreaterThanOrEqual(hits[i]!.score)
  })

  it('handles a hostile query as plain text', () => {
    expect(() => search(en, '<script>alert(1)</script> __proto__ constructor')).not.toThrow()
  })
})
