import { describe, expect, it } from 'vitest'
import { NOTES } from './corpus'
import { EDGES, layout, neighborsOf, NODES } from './graph'

const options = { width: 640, height: 400, padding: 48, iterations: 300 }

describe('graph data', () => {
  it('only references nodes and notes that exist', () => {
    const nodeIds = new Set(NODES.map((node) => node.id))
    const noteIds = new Set(NOTES.map((note) => note.id))
    for (const edge of EDGES) {
      expect(nodeIds.has(edge.from)).toBe(true)
      expect(nodeIds.has(edge.to)).toBe(true)
    }
    for (const node of NODES) {
      for (const note of node.notes) expect(noteIds.has(note)).toBe(true)
    }
  })

  it('has no isolated node', () => {
    for (const node of NODES) expect(neighborsOf(node.id, EDGES).size).toBeGreaterThan(0)
  })
})

describe('layout', () => {
  const first = layout(NODES, EDGES, options)

  it('is deterministic', () => {
    expect([...layout(NODES, EDGES, options)]).toEqual([...first])
  })

  it('keeps every node finite and inside the padded bounds', () => {
    for (const point of first.values()) {
      expect(Number.isFinite(point.x) && Number.isFinite(point.y)).toBe(true)
      expect(point.x).toBeGreaterThanOrEqual(options.padding)
      expect(point.x).toBeLessThanOrEqual(options.width - options.padding)
      expect(point.y).toBeGreaterThanOrEqual(options.padding)
      expect(point.y).toBeLessThanOrEqual(options.height - options.padding)
    }
  })

  it('keeps nodes apart so labels do not stack', () => {
    const points = [...first.values()]
    for (let a = 0; a < points.length; a += 1) {
      for (let b = a + 1; b < points.length; b += 1) {
        expect(Math.hypot(points[a]!.x - points[b]!.x, points[a]!.y - points[b]!.y)).toBeGreaterThan(40)
      }
    }
  })
})
