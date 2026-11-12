export type Relation =
  | 'defines'
  | 'runs'
  | 'renders'
  | 'exposes'
  | 'guardedBy'
  | 'loadsVia'
  | 'submitsTo'
  | 'triggers'
  | 'reruns'
  | 'navigatesTo'
  | 'tracks'

export interface GraphNode {
  id: string
  label: string
  /** Ids of the notes in corpus.ts that mention this concept. */
  notes: readonly string[]
}

export interface GraphEdge {
  from: string
  to: string
  relation: Relation
}

// Hand-built from the notes in corpus.ts. A later phase replaces this with
// entities and relations extracted by a language model.
export const NODES: readonly GraphNode[] = [
  { id: 'router', label: 'Router', notes: ['router', 'framework'] },
  { id: 'route', label: 'Route', notes: ['route', 'router'] },
  { id: 'loader', label: 'Loader', notes: ['loader', 'revalidation'] },
  { id: 'action', label: 'Action', notes: ['action', 'form', 'revalidation'] },
  { id: 'form', label: 'Form', notes: ['form'] },
  { id: 'link', label: 'Link', notes: ['link'] },
  { id: 'outlet', label: 'Outlet', notes: ['outlet', 'route'] },
  { id: 'params', label: 'Params', notes: ['params'] },
  { id: 'revalidation', label: 'Revalidation', notes: ['revalidation'] },
  { id: 'error', label: 'ErrorBoundary', notes: ['error'] },
  { id: 'navigation', label: 'Navigation', notes: ['navigation', 'navigate'] },
  { id: 'lazy', label: 'Lazy route', notes: ['lazy'] },
]

export const EDGES: readonly GraphEdge[] = [
  { from: 'router', to: 'route', relation: 'defines' },
  { from: 'route', to: 'loader', relation: 'runs' },
  { from: 'route', to: 'action', relation: 'runs' },
  { from: 'route', to: 'outlet', relation: 'renders' },
  { from: 'route', to: 'params', relation: 'exposes' },
  { from: 'route', to: 'error', relation: 'guardedBy' },
  { from: 'route', to: 'lazy', relation: 'loadsVia' },
  { from: 'form', to: 'action', relation: 'submitsTo' },
  { from: 'action', to: 'revalidation', relation: 'triggers' },
  { from: 'revalidation', to: 'loader', relation: 'reruns' },
  { from: 'link', to: 'route', relation: 'navigatesTo' },
  { from: 'navigation', to: 'loader', relation: 'tracks' },
]

export interface Point {
  x: number
  y: number
}

export interface LayoutOptions {
  width: number
  height: number
  padding: number
  iterations: number
}

// Deterministic force-directed layout (Fruchterman-Reingold): nodes repel,
// edges pull, and the step size cools each iteration. Starting positions sit
// on a circle, so the same input always gives the same picture.
export function layout(
  nodes: readonly GraphNode[],
  edges: readonly GraphEdge[],
  { width, height, padding, iterations }: LayoutOptions,
): Map<string, Point> {
  const innerWidth = width - 2 * padding
  const innerHeight = height - 2 * padding
  const k = Math.sqrt((innerWidth * innerHeight) / Math.max(nodes.length, 1)) * 0.8
  const centerX = width / 2
  const centerY = height / 2

  const positions = nodes.map((_, i) => {
    const angle = (2 * Math.PI * i) / nodes.length
    return { x: centerX + (innerWidth / 3) * Math.cos(angle), y: centerY + (innerHeight / 3) * Math.sin(angle) }
  })
  const indexOf = new Map(nodes.map((node, i) => [node.id, i]))

  for (let step = 0; step < iterations; step += 1) {
    const temperature = (Math.min(innerWidth, innerHeight) / 8) * (1 - step / iterations)
    const forces = positions.map(() => ({ x: 0, y: 0 }))

    for (let a = 0; a < positions.length; a += 1) {
      for (let b = a + 1; b < positions.length; b += 1) {
        const pa = positions[a]!
        const pb = positions[b]!
        const dx = pa.x - pb.x || 0.01
        const dy = pa.y - pb.y || 0.01
        const distance = Math.hypot(dx, dy)
        const push = (k * k) / distance
        forces[a]!.x += (dx / distance) * push
        forces[a]!.y += (dy / distance) * push
        forces[b]!.x -= (dx / distance) * push
        forces[b]!.y -= (dy / distance) * push
      }
    }

    for (const edge of edges) {
      const a = indexOf.get(edge.from)
      const b = indexOf.get(edge.to)
      if (a === undefined || b === undefined) continue
      const pa = positions[a]!
      const pb = positions[b]!
      const dx = pa.x - pb.x
      const dy = pa.y - pb.y
      const distance = Math.hypot(dx, dy) || 0.01
      const pull = (distance * distance) / k
      forces[a]!.x -= (dx / distance) * pull
      forces[a]!.y -= (dy / distance) * pull
      forces[b]!.x += (dx / distance) * pull
      forces[b]!.y += (dy / distance) * pull
    }

    positions.forEach((position, i) => {
      const force = forces[i]!
      // Mild pull to the centre keeps disconnected parts on screen.
      force.x += (centerX - position.x) * 0.05
      force.y += (centerY - position.y) * 0.05
      const magnitude = Math.hypot(force.x, force.y) || 0.01
      const move = Math.min(magnitude, temperature)
      position.x = Math.min(width - padding, Math.max(padding, position.x + (force.x / magnitude) * move))
      position.y = Math.min(height - padding, Math.max(padding, position.y + (force.y / magnitude) * move))
    })
  }

  return new Map(nodes.map((node, i) => [node.id, positions[i]!]))
}

export function neighborsOf(id: string, edges: readonly GraphEdge[]): Set<string> {
  const result = new Set<string>()
  for (const edge of edges) {
    if (edge.from === id) result.add(edge.to)
    if (edge.to === id) result.add(edge.from)
  }
  return result
}
