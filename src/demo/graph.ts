export type Relation =
  | 'workedAt'
  | 'buildsWith'
  | 'built'
  | 'usedTech'
  | 'uses'
  | 'enjoys'
  | 'hadProject'
  | 'needed'
  | 'adopted'
  | 'connectsTo'
  | 'ledTo'
  | 'builtWith'
  | 'includes'

/** What a concept is; the 3D view gives each kind its own color and shape. */
export type NodeKind = 'person' | 'company' | 'project' | 'tech' | 'hobby'

export const NODE_KINDS: readonly NodeKind[] = ['person', 'company', 'project', 'tech', 'hobby']

export interface GraphNode {
  id: string
  kind: NodeKind
  label: string
  /** Portuguese label, when it differs from the English one. */
  labelPt?: string
  /** Ids of the notes in corpus.ts that mention this concept. */
  notes: readonly string[]
}

export interface GraphEdge {
  from: string
  to: string
  relation: Relation
}

// Hand-built from the notes in corpus.ts. Node order seeds the layout and was
// picked so that no two labels overlap and no links cross.
export const NODES: readonly GraphNode[] = [
  { id: 'mblabs', kind: 'company', label: 'MB Labs', notes: ['mblabs'] },
  { id: 'nextjs', kind: 'tech', label: 'Next.js', notes: ['b3', 'brsetups'] },
  { id: 'interstellar', kind: 'hobby', label: 'Interstellar', labelPt: 'Interestelar', notes: ['movies'] },
  { id: 'b3', kind: 'project', label: 'B3 Stock Analysis', notes: ['b3', 'hobbieswork'] },
  { id: 'nodejs', kind: 'tech', label: 'Node.js', notes: ['backend', 'skills-back'] },
  { id: 'gta6', kind: 'hobby', label: 'GTA 6', notes: ['games'] },
  { id: 'brsetups', kind: 'project', label: 'BR Setups', notes: ['brsetups', 'simracing', 'simcommunity'] },
  { id: 'research', kind: 'project', label: 'Research app', labelPt: 'App de pesquisa', notes: ['research', 'architecture'] },
  { id: 'claude', kind: 'tech', label: 'Claude Code', notes: ['ai', 'skills-ai'] },
  { id: 'react', kind: 'tech', label: 'React', notes: ['skills-front', 'acoustic', 'research'] },
  { id: 'supplier', kind: 'project', label: 'Supplier platform', labelPt: 'Plataforma de fornecedores', notes: ['supplier', 'rbac', 'backend', 'quality'] },
  { id: 'budgeting', kind: 'project', label: 'Budgeting system', labelPt: 'Sistema de orçamento', notes: ['budgeting', 'performance', 'gantt'] },
  { id: 'gantt', kind: 'project', label: 'Gantt chart', labelPt: 'Gráfico de Gantt', notes: ['gantt'] },
  { id: 'angular', kind: 'tech', label: 'Angular', notes: ['mblabs', 'skills-front'] },
  { id: 'simracing', kind: 'hobby', label: 'Sim racing', notes: ['simracing', 'simcommunity', 'hobbieswork'] },
  { id: 'factory', kind: 'project', label: 'Factory stations', labelPt: 'Estações de fábrica', notes: ['factory'] },
  { id: 'venturus', kind: 'company', label: 'Venturus', notes: ['venturus', 'architecture'] },
  { id: 'acoustic', kind: 'project', label: 'Acoustic data', labelPt: 'Dados acústicos', notes: ['acoustic'] },
  { id: 'racemanager', kind: 'project', label: 'Race manager', labelPt: 'Gerenciador de corridas', notes: ['racemanager', 'simracing'] },
  { id: 'games', kind: 'hobby', label: 'Video games', labelPt: 'Video games', notes: ['games'] },
  { id: 'mcp', kind: 'tech', label: 'MCP', notes: ['mcp'] },
  { id: 'marvel', kind: 'hobby', label: 'Marvel', notes: ['movies'] },
  { id: 'andrey', kind: 'person', label: 'Andrey', notes: ['profile', 'looking', 'strengths', 'howhework'] },
  { id: 'movies', kind: 'hobby', label: 'Movies', labelPt: 'Filmes', notes: ['movies'] },
  { id: 'typescript', kind: 'tech', label: 'TypeScript', notes: ['profile', 'skills-front'] },
  { id: 'rockstar', kind: 'hobby', label: 'Rockstar', notes: ['games'] },
  { id: 'rdr2', kind: 'hobby', label: 'Red Dead Redemption 2', notes: ['games'] },
  { id: 'gtav', kind: 'hobby', label: 'GTA V', notes: ['games'] },
  { id: 'assetto', kind: 'hobby', label: 'Assetto Corsa', notes: ['simulators'] },
  { id: 'iracing', kind: 'hobby', label: 'iRacing', notes: ['simulators'] },
  { id: 'lmu', kind: 'hobby', label: 'Le Mans Ultimate', notes: ['simulators'] },
  { id: 'nolan', kind: 'hobby', label: 'Christopher Nolan', notes: ['movies'] },
  { id: 'inception', kind: 'hobby', label: 'Inception', labelPt: 'A Origem', notes: ['movies'] },
  { id: 'darkknight', kind: 'hobby', label: 'The Dark Knight', labelPt: 'O Cavaleiro das Trevas', notes: ['movies'] },
  { id: 'oppenheimer', kind: 'hobby', label: 'Oppenheimer', notes: ['movies'] },
  { id: 'ironman', kind: 'hobby', label: 'Iron Man', labelPt: 'Homem de Ferro', notes: ['movies'] },
  { id: 'endgame', kind: 'hobby', label: 'Avengers: Endgame', labelPt: 'Vingadores: Ultimato', notes: ['movies'] },
  { id: 'planning', kind: 'project', label: 'Budget planning', labelPt: 'Planejamento orçamentário', notes: ['planning', 'architecture'] },
  { id: 'python', kind: 'tech', label: 'Python', notes: ['b3', 'backend', 'skills-back'] },
  { id: 'supabase', kind: 'tech', label: 'Supabase', notes: ['brsetups'] },
  { id: 'tailwind', kind: 'tech', label: 'Tailwind CSS', notes: ['brsetups', 'skills-front'] },
  { id: 'zustand', kind: 'tech', label: 'Zustand', notes: ['research', 'skills-front'] },
  { id: 'reactquery', kind: 'tech', label: 'React Query', notes: ['research', 'skills-front'] },
  { id: 'chakra', kind: 'tech', label: 'Chakra UI', notes: ['research', 'skills-front'] },
  { id: 'antd', kind: 'tech', label: 'Ant Design', notes: ['planning', 'skills-front'] },
  { id: 'vite', kind: 'tech', label: 'Vite', notes: ['planning', 'skills-front', 'thissite'] },
  { id: 'express', kind: 'tech', label: 'Express', notes: ['backend', 'skills-back'] },
  { id: 'redux', kind: 'tech', label: 'Redux', notes: ['acoustic', 'skills-front'] },
  { id: 'rtkquery', kind: 'tech', label: 'RTK Query', notes: ['budgeting', 'planning', 'skills-front'] },
  { id: 'styled', kind: 'tech', label: 'styled-components', notes: ['acoustic', 'budgeting', 'planning', 'skills-front'] },
  { id: 'radix', kind: 'tech', label: 'Radix UI', notes: ['factory', 'supplier', 'skills-front'] },
  { id: 'zod', kind: 'tech', label: 'Zod', notes: ['factory', 'supplier', 'skills-front'] },
  { id: 'series', kind: 'hobby', label: 'Series', labelPt: 'Séries', notes: ['series'] },
  { id: 'theoffice', kind: 'hobby', label: 'The Office', notes: ['series'] },
  { id: 'modernfamily', kind: 'hobby', label: 'Modern Family', notes: ['series'] },
  { id: 'brooklyn99', kind: 'hobby', label: 'Brooklyn Nine-Nine', notes: ['series'] },
]

export const EDGES: readonly GraphEdge[] = [
  { from: 'andrey', to: 'mblabs', relation: 'workedAt' },
  { from: 'andrey', to: 'venturus', relation: 'workedAt' },
  { from: 'andrey', to: 'typescript', relation: 'buildsWith' },
  { from: 'andrey', to: 'b3', relation: 'built' },
  { from: 'andrey', to: 'simracing', relation: 'enjoys' },
  { from: 'andrey', to: 'games', relation: 'enjoys' },
  { from: 'andrey', to: 'movies', relation: 'enjoys' },
  { from: 'mblabs', to: 'angular', relation: 'usedTech' },
  { from: 'venturus', to: 'acoustic', relation: 'hadProject' },
  { from: 'venturus', to: 'budgeting', relation: 'hadProject' },
  { from: 'venturus', to: 'research', relation: 'hadProject' },
  { from: 'venturus', to: 'factory', relation: 'hadProject' },
  { from: 'venturus', to: 'supplier', relation: 'hadProject' },
  { from: 'acoustic', to: 'react', relation: 'builtWith' },
  { from: 'research', to: 'react', relation: 'builtWith' },
  { from: 'budgeting', to: 'gantt', relation: 'needed' },
  { from: 'supplier', to: 'nodejs', relation: 'builtWith' },
  { from: 'supplier', to: 'claude', relation: 'adopted' },
  { from: 'claude', to: 'mcp', relation: 'connectsTo' },
  { from: 'b3', to: 'nextjs', relation: 'builtWith' },
  { from: 'b3', to: 'claude', relation: 'uses' },
  { from: 'brsetups', to: 'nextjs', relation: 'builtWith' },
  { from: 'racemanager', to: 'typescript', relation: 'builtWith' },
  { from: 'simracing', to: 'brsetups', relation: 'ledTo' },
  { from: 'simracing', to: 'racemanager', relation: 'ledTo' },
  { from: 'movies', to: 'marvel', relation: 'includes' },
  { from: 'venturus', to: 'planning', relation: 'hadProject' },
  { from: 'acoustic', to: 'redux', relation: 'builtWith' },
  { from: 'acoustic', to: 'styled', relation: 'builtWith' },
  { from: 'budgeting', to: 'styled', relation: 'builtWith' },
  { from: 'budgeting', to: 'rtkquery', relation: 'builtWith' },
  { from: 'planning', to: 'styled', relation: 'builtWith' },
  { from: 'planning', to: 'rtkquery', relation: 'builtWith' },
  { from: 'factory', to: 'tailwind', relation: 'builtWith' },
  { from: 'factory', to: 'reactquery', relation: 'builtWith' },
  { from: 'factory', to: 'radix', relation: 'builtWith' },
  { from: 'factory', to: 'zod', relation: 'builtWith' },
  { from: 'supplier', to: 'tailwind', relation: 'builtWith' },
  { from: 'supplier', to: 'reactquery', relation: 'builtWith' },
  { from: 'supplier', to: 'radix', relation: 'builtWith' },
  { from: 'supplier', to: 'zod', relation: 'builtWith' },
  { from: 'supplier', to: 'zustand', relation: 'builtWith' },
  { from: 'planning', to: 'react', relation: 'builtWith' },
  { from: 'planning', to: 'antd', relation: 'builtWith' },
  { from: 'planning', to: 'vite', relation: 'builtWith' },
  { from: 'factory', to: 'react', relation: 'builtWith' },
  { from: 'budgeting', to: 'react', relation: 'builtWith' },
  { from: 'supplier', to: 'react', relation: 'builtWith' },
  { from: 'supplier', to: 'express', relation: 'builtWith' },
  { from: 'research', to: 'zustand', relation: 'builtWith' },
  { from: 'research', to: 'reactquery', relation: 'builtWith' },
  { from: 'research', to: 'chakra', relation: 'builtWith' },
  { from: 'b3', to: 'python', relation: 'builtWith' },
  { from: 'brsetups', to: 'supabase', relation: 'builtWith' },
  { from: 'brsetups', to: 'tailwind', relation: 'builtWith' },
  { from: 'games', to: 'rockstar', relation: 'includes' },
  { from: 'rockstar', to: 'gta6', relation: 'includes' },
  { from: 'rockstar', to: 'rdr2', relation: 'includes' },
  { from: 'rockstar', to: 'gtav', relation: 'includes' },
  { from: 'simracing', to: 'assetto', relation: 'includes' },
  { from: 'simracing', to: 'iracing', relation: 'includes' },
  { from: 'simracing', to: 'lmu', relation: 'includes' },
  { from: 'movies', to: 'nolan', relation: 'includes' },
  { from: 'nolan', to: 'interstellar', relation: 'includes' },
  { from: 'nolan', to: 'inception', relation: 'includes' },
  { from: 'nolan', to: 'darkknight', relation: 'includes' },
  { from: 'nolan', to: 'oppenheimer', relation: 'includes' },
  { from: 'marvel', to: 'ironman', relation: 'includes' },
  { from: 'marvel', to: 'endgame', relation: 'includes' },
  { from: 'andrey', to: 'series', relation: 'enjoys' },
  { from: 'series', to: 'theoffice', relation: 'includes' },
  { from: 'series', to: 'modernfamily', relation: 'includes' },
  { from: 'series', to: 'brooklyn99', relation: 'includes' },
]

// Canvas used by the graph view and its layout tests.
export const GRAPH_LAYOUT: LayoutOptions = { width: 1600, height: 900, padding: 72, iterations: 300 }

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

  // Collision pass: the force layout can leave small clusters (a franchise and
  // its titles) closer than a label is wide, so push close pairs apart.
  // Labels are wide and short, so horizontal distance counts for less than vertical.
  const minGap = Math.min(innerWidth, innerHeight) / 11
  const labelStretch = 2.6
  for (let round = 0; round < 80; round += 1) {
    let moved = false
    for (let a = 0; a < positions.length; a += 1) {
      for (let b = a + 1; b < positions.length; b += 1) {
        const pa = positions[a]!
        const pb = positions[b]!
        const dx = (pa.x - pb.x || 0.01) / labelStretch
        const dy = pa.y - pb.y || 0.01
        const distance = Math.hypot(dx, dy)
        if (distance >= minGap) continue
        const shift = (minGap - distance) / 2
        pa.x = Math.min(width - padding, Math.max(padding, pa.x + (dx / distance) * shift * labelStretch))
        pa.y = Math.min(height - padding, Math.max(padding, pa.y + (dy / distance) * shift))
        pb.x = Math.min(width - padding, Math.max(padding, pb.x - (dx / distance) * shift * labelStretch))
        pb.y = Math.min(height - padding, Math.max(padding, pb.y - (dy / distance) * shift))
        moved = true
      }
    }
    if (!moved) break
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

export function nodeLabel(node: GraphNode, locale: 'en' | 'pt'): string {
  return locale === 'pt' ? (node.labelPt ?? node.label) : node.label
}

export interface Point3 {
  x: number
  y: number
  z: number
}

// The same force-directed idea in 3D, for the WebGL view. Nodes start on a
// Fibonacci sphere (deterministic), repel each other and are pulled along
// their edges; the result is centred on the origin and scaled to `radius`.
export function layout3d(
  nodes: readonly GraphNode[],
  edges: readonly GraphEdge[],
  radius = 10,
  iterations = 400,
  spread = 0.75,
  gravity = 0.08,
  minGap = 0.35,
): Map<string, Point3> {
  const count = Math.max(nodes.length, 1)
  const golden = Math.PI * (3 - Math.sqrt(5))
  const positions: Point3[] = nodes.map((_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count
    const ring = Math.sqrt(1 - y * y)
    return { x: Math.cos(golden * i) * ring * radius, y: y * radius, z: Math.sin(golden * i) * ring * radius }
  })
  const indexOf = new Map(nodes.map((node, i) => [node.id, i]))
  const k = radius * spread

  for (let step = 0; step < iterations; step += 1) {
    const temperature = (radius / 4) * (1 - step / iterations)
    const forces = positions.map(() => ({ x: 0, y: 0, z: 0 }))
    for (let a = 0; a < positions.length; a += 1) {
      for (let b = a + 1; b < positions.length; b += 1) {
        const pa = positions[a]!
        const pb = positions[b]!
        const dx = pa.x - pb.x || 0.01
        const dy = pa.y - pb.y
        const dz = pa.z - pb.z
        const distance = Math.hypot(dx, dy, dz) || 0.01
        const push = (k * k) / distance
        for (const [axis, delta] of [['x', dx], ['y', dy], ['z', dz]] as const) {
          forces[a]![axis] += (delta / distance) * push
          forces[b]![axis] -= (delta / distance) * push
        }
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
      const dz = pa.z - pb.z
      const distance = Math.hypot(dx, dy, dz) || 0.01
      const pull = (distance * distance) / k
      for (const [axis, delta] of [['x', dx], ['y', dy], ['z', dz]] as const) {
        forces[a]![axis] -= (delta / distance) * pull
        forces[b]![axis] += (delta / distance) * pull
      }
    }
    positions.forEach((position, i) => {
      const force = forces[i]!
      force.x -= position.x * gravity
      force.y -= position.y * gravity
      force.z -= position.z * gravity
      const magnitude = Math.hypot(force.x, force.y, force.z) || 0.01
      const move = Math.min(magnitude, temperature)
      position.x += (force.x / magnitude) * move
      position.y += (force.y / magnitude) * move
      position.z += (force.z / magnitude) * move
    })
  }

  // Collision pass: forces leave leaves hugging their parent, which stacks
  // labels on top of each other. Push apart any pair closer than the gap.
  const farthestRaw = Math.max(...positions.map((p) => Math.hypot(p.x, p.y, p.z)), 0.01)
  const gap = farthestRaw * minGap
  for (let pass = 0; pass < 80; pass += 1) {
    let moved = false
    for (let a = 0; a < positions.length; a += 1) {
      for (let b = a + 1; b < positions.length; b += 1) {
        const pa = positions[a]!
        const pb = positions[b]!
        const dx = pa.x - pb.x || 0.01
        const dy = pa.y - pb.y
        const dz = pa.z - pb.z
        const distance = Math.hypot(dx, dy, dz) || 0.01
        if (distance >= gap) continue
        const push = (gap - distance) / 2 / distance
        pa.x += dx * push
        pa.y += dy * push
        pa.z += dz * push
        pb.x -= dx * push
        pb.y -= dy * push
        pb.z -= dz * push
        moved = true
      }
    }
    if (!moved) break
  }

  // Centre on the origin and scale so the farthest node sits on `radius`.
  const centre = positions.reduce((sum, p) => ({ x: sum.x + p.x / count, y: sum.y + p.y / count, z: sum.z + p.z / count }), { x: 0, y: 0, z: 0 })
  const farthest = Math.max(...positions.map((p) => Math.hypot(p.x - centre.x, p.y - centre.y, p.z - centre.z)), 0.01)
  const scale = radius / farthest
  return new Map(
    nodes.map((node, i) => {
      const p = positions[i]!
      return [node.id, { x: (p.x - centre.x) * scale, y: (p.y - centre.y) * scale, z: (p.z - centre.z) * scale }]
    }),
  )
}
