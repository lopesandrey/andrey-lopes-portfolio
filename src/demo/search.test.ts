import { describe, expect, it } from 'vitest'
import { NOTES } from './corpus'
import { buildIndex, search, tokenize } from './search'

const index = buildIndex(NOTES)
const top = (query: string) => search(index, query, 3).map((hit) => hit.note.id)

describe('tokenize', () => {
  it('lowercases, drops stop words and applies light stemming', () => {
    expect(tokenize('How do I load the Loaders?')).toEqual(['load', 'loader'])
  })
})

describe('search', () => {
  it.each([
    ['How do I load data before a page renders?', 'loader'],
    ['What runs again after an action finishes?', 'revalidation'],
    ['How do I show a loading spinner?', 'navigation'],
    ['How do I handle errors in a route?', 'error'],
  ])('ranks the expected note in the top 3 for "%s"', (query, expected) => {
    expect(top(query)).toContain(expected)
  })

  it('returns nothing for an empty or unrelated query', () => {
    expect(search(index, '')).toEqual([])
    expect(search(index, 'zzzz qqqq')).toEqual([])
  })

  it('sorts by descending score and reports matched terms', () => {
    const hits = search(index, 'form action submit')
    expect(hits.length).toBeGreaterThan(0)
    for (let i = 1; i < hits.length; i += 1) {
      expect(hits[i - 1]!.score).toBeGreaterThanOrEqual(hits[i]!.score)
    }
    expect(hits[0]!.matched.length).toBeGreaterThan(0)
  })

  it('caps the number of results', () => {
    expect(search(index, 'route', 2).length).toBeLessThanOrEqual(2)
  })

  it('handles a hostile query as plain text', () => {
    expect(() => search(index, '<script>alert(1)</script> __proto__ constructor')).not.toThrow()
  })
})
