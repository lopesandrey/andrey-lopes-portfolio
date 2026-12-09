import { describe, expect, it } from 'vitest'
import { NOTES } from './corpus'
import { EDGES, GRAPH_LAYOUT, layout, layout3d, neighborsOf, NODE_KINDS, NODES } from './graph'

const options = GRAPH_LAYOUT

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

describe('layout3d', () => {
  const positions = layout3d(NODES, EDGES, 10)

  it('places every node within the radius, centred on the origin', () => {
    expect(positions.size).toBe(NODES.length)
    const points = [...positions.values()]
    for (const point of points) {
      expect(Number.isFinite(point.x + point.y + point.z)).toBe(true)
      expect(Math.hypot(point.x, point.y, point.z)).toBeLessThanOrEqual(10 + 1e-9)
    }
    const centre = points.reduce((sum, p) => sum + p.x + p.y + p.z, 0) / points.length
    expect(Math.abs(centre)).toBeLessThan(1e-9)
  })

  it('keeps nodes apart and is deterministic', () => {
    const points = [...positions.values()]
    let closest = Infinity
    for (let a = 0; a < points.length; a += 1) {
      for (let b = a + 1; b < points.length; b += 1) {
        closest = Math.min(closest, Math.hypot(points[a]!.x - points[b]!.x, points[a]!.y - points[b]!.y, points[a]!.z - points[b]!.z))
      }
    }
    expect(closest).toBeGreaterThan(3)
    expect(layout3d(NODES, EDGES, 10)).toEqual(positions)
  })

  it('pulls linked nodes closer than unlinked ones on average', () => {
    const distance = (a: string, b: string) => {
      const pa = positions.get(a)!
      const pb = positions.get(b)!
      return Math.hypot(pa.x - pb.x, pa.y - pb.y, pa.z - pb.z)
    }
    const linked = EDGES.map((edge) => distance(edge.from, edge.to))
    const all = NODES.flatMap((a, i) => NODES.slice(i + 1).map((b) => distance(a.id, b.id)))
    const mean = (values: number[]) => values.reduce((sum, v) => sum + v, 0) / values.length
    expect(mean(linked)).toBeLessThan(mean(all))
  })

  it('gives every node a known kind', () => {
    for (const node of NODES) expect(NODE_KINDS).toContain(node.kind)
  })
})
