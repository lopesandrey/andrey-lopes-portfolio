import { useMemo, useState } from 'react'
import { makeTranslator, type Locale } from '../i18n'
import { notesFor } from '../demo/corpus'
import { EDGES, GRAPH_LAYOUT, layout, neighborsOf, nodeLabel, NODES } from '../demo/graph'

interface GraphDemoProps {
  locale: Locale
  /** Concepts the last answer used; they are highlighted until the visitor picks one. */
  highlighted: ReadonlySet<string>
}

export function GraphDemo({ locale, highlighted }: GraphDemoProps) {
  const t = makeTranslator(locale)
  const [selected, setSelected] = useState<string | null>(null)
  const positions = useMemo(() => layout(NODES, EDGES, GRAPH_LAYOUT), [])
  // The picker lists Andrey first, then the rest alphabetically. NODES order
  // only seeds the layout.
  const pickerNodes = useMemo(
    () =>
      [...NODES].sort((a, b) =>
        a.id === 'andrey' ? -1 : b.id === 'andrey' ? 1 : nodeLabel(a, locale).localeCompare(nodeLabel(b, locale), locale),
      ),
    [locale],
  )
  const notes = notesFor(locale)
  const neighbors = selected === null ? new Set<string>() : neighborsOf(selected, EDGES)
  const selectedNode = NODES.find((node) => node.id === selected)
  const label = (id: string) => {
    const node = NODES.find((candidate) => candidate.id === id)
    return node === undefined ? id : nodeLabel(node, locale)
  }
  const touching = selected === null ? [] : EDGES.filter((e) => e.from === selected || e.to === selected)
  const showHits = selected === null && highlighted.size > 0

  const toggle = (id: string) => setSelected((current) => (current === id ? null : id))

  const nodeClass = (id: string) => {
    if (selected !== null) {
      if (id === selected) return 'node node-selected'
      return neighbors.has(id) ? 'node node-neighbor' : 'node node-dim'
    }
    if (showHits) return highlighted.has(id) ? 'node node-hit' : 'node node-dim'
    return 'node'
  }

  return (
    <div className="graph-layout">
      <div>
        <svg
          className="graph"
          viewBox={`0 0 ${GRAPH_LAYOUT.width} ${GRAPH_LAYOUT.height}`}
          role="img"
          aria-label={t('graph.svgLabel')}
        >
          {EDGES.map((edge) => {
            const from = positions.get(edge.from)
            const to = positions.get(edge.to)
            if (from === undefined || to === undefined) return null
            const active =
              selected !== null
                ? edge.from === selected || edge.to === selected
                : showHits && highlighted.has(edge.from) && highlighted.has(edge.to)
            return (
              <line
                key={`${edge.from}-${edge.relation}-${edge.to}`}
                className={active ? 'edge edge-active' : 'edge'}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
              />
            )
          })}
          {NODES.map((node) => {
            const point = positions.get(node.id)
            if (point === undefined) return null
            return (
              <g
                key={node.id}
                className={nodeClass(node.id)}
                transform={`translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`}
                onClick={() => toggle(node.id)}
              >
                <circle r="9" />
                <text y="-16" textAnchor="middle">
                  {nodeLabel(node, locale)}
                </text>
              </g>
            )
          })}
        </svg>
        <div className="examples" role="group" aria-label={t('graph.pick')}>
          {pickerNodes.map((node) => (
            <button
              key={node.id}
              type="button"
              className="chip-button"
              aria-pressed={selected === node.id}
              onClick={() => toggle(node.id)}
            >
              {nodeLabel(node, locale)}
            </button>
          ))}
        </div>
      </div>

      <div className="graph-panel" aria-live="polite">
        {selectedNode === undefined ? (
          <p className="hint">{showHits ? t('graph.hintHits') : t('graph.hint')}</p>
        ) : (
          <>
            <h4 className="explain-title">{t('graph.relations')}</h4>
            <ul className="relations">
              {touching.map((edge) => (
                <li key={`${edge.from}-${edge.relation}-${edge.to}`}>
                  <strong>{label(edge.from)}</strong> {t(`rel.${edge.relation}`)} <strong>{label(edge.to)}</strong>
                </li>
              ))}
            </ul>
            <h4 className="explain-title">{t('graph.notes')}</h4>
            <ul className="relations">
              {selectedNode.notes.map((id) => (
                <li key={id}>{notes.find((note) => note.id === id)?.text}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
