import type { Note } from './corpus.js'

export interface Hit {
  note: Note
  score: number
  matched: string[]
}

export interface Index {
  notes: readonly Note[]
  idf: Map<string, number>
  vectors: Map<string, number>[]
  norms: number[]
}

// English and Portuguese function words, without accents (tokens are folded).
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'can', 'do', 'does', 'for', 'from', 'how',
  'i', 'in', 'is', 'it', 'its', 'of', 'on', 'or', 'so', 'such', 'that', 'the', 'their', 'then',
  'there', 'this', 'to', 'use', 'what', 'when', 'where', 'which', 'with', 'without', 'he',
  'him', 'his', 'has', 'have', 'had', 'did', 'was', 'were', 'any', 'about', 'who', 'me', 'my',
  'you', 'your', 'ever',
  'o', 'os', 'as', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas',
  'por', 'para', 'com', 'que', 'e', 'ele', 'ela', 'seu', 'sua', 'dele', 'quem', 'qual', 'quais',
  'como', 'onde', 'quando', 'ja', 'foi', 'tem', 'ter', 'sobre', 'isso', 'esse', 'essa', 'ao',
  'aos', 'mais', 'se', 'ou', 'nao', 'sim', 'voce', 'eu', 'meu', 'minha', 'ja',
])

function stem(word: string): string {
  if (/(sh|ch|x|ss)es$/.test(word)) return word.slice(0, -2)
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`
  if (word.length > 5 && word.endsWith('ing')) return word.slice(0, -3)
  if (word.length > 4 && word.endsWith('ed')) return word.slice(0, -2)
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1)
  return word
}

export function tokenize(text: string): string[] {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word))
    .map(stem)
}

function termFrequencies(tokens: string[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const token of tokens) counts.set(token, (counts.get(token) ?? 0) + 1)
  return counts
}

function norm(vector: Map<string, number>): number {
  let sum = 0
  for (const value of vector.values()) sum += value * value
  return Math.sqrt(sum)
}

export function buildIndex(notes: readonly Note[]): Index {
  const tokenLists = notes.map((note) => tokenize(`${note.title} ${note.title} ${note.text}`))
  const documentFrequency = new Map<string, number>()
  for (const tokens of tokenLists) {
    for (const term of new Set(tokens)) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1)
    }
  }
  const idf = new Map<string, number>()
  for (const [term, df] of documentFrequency) {
    idf.set(term, Math.log((1 + notes.length) / (1 + df)) + 1)
  }
  const vectors = tokenLists.map((tokens) => {
    const vector = new Map<string, number>()
    for (const [term, count] of termFrequencies(tokens)) {
      vector.set(term, count * (idf.get(term) ?? 0))
    }
    return vector
  })
  return { notes, idf, vectors, norms: vectors.map(norm) }
}

// Cosine similarity between the query and every note; notes that share no
// term with the query are dropped.
export function search(index: Index, query: string, limit = 3): Hit[] {
  const queryVector = new Map<string, number>()
  for (const [term, count] of termFrequencies(tokenize(query))) {
    const idf = index.idf.get(term)
    if (idf !== undefined) queryVector.set(term, count * idf)
  }
  const queryNorm = norm(queryVector)
  if (queryNorm === 0) return []

  const hits: Hit[] = []
  index.notes.forEach((note, position) => {
    const vector = index.vectors[position]
    const noteNorm = index.norms[position]
    if (vector === undefined || noteNorm === undefined || noteNorm === 0) return
    let dot = 0
    const matched: string[] = []
    for (const [term, weight] of queryVector) {
      const noteWeight = vector.get(term)
      if (noteWeight !== undefined) {
        dot += weight * noteWeight
        matched.push(term)
      }
    }
    if (dot > 0) hits.push({ note, score: dot / (queryNorm * noteNorm), matched })
  })
  return hits.sort((a, b) => b.score - a.score || a.note.id.localeCompare(b.note.id)).slice(0, limit)
}
