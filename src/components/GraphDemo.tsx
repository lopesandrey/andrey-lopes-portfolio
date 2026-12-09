import { useMemo, useState } from 'react'
import { makeTranslator, type Locale } from '../i18n'
import { NOTES } from '../demo/corpus'
import { EDGES, layout, neighborsOf, NODES } from '../demo/graph'

const WIDTH = 640
const HEIGHT = 400
// The picker lists Andrey first, then the rest alphabetically. NODES order
// only seeds the layout.
const PICKER_NODES = [...NODES].sort((a, b) =>
  a.id === 'andrey' ? -1 : b.id === 'andrey' ? 1 : a.label.localeCompare(b.label),
)

export function GraphDemo({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  const [selected, setSelected] = useState<string | null>(null)
  const positions = useMemo(
    () => layout(NODES, EDGES, { width: WIDTH, height: HEIGHT, padding: 56, iterations: 300 }),
    [],
  )
  const neighbors = selected === null ? new Set<string>() : neighborsOf(selected, EDGES)
  const selectedNode = NODES.find((node) => node.id === selected)
  const label = (id: string) => NODES.find((node) => node.id === id)?.label ?? id
  const touching = selected === null ? [] : EDGES.filter((e) => e.from === selected || e.to === selected)

  const toggle = (id: string) => setSelected((current) => (current === id ? null : id))

  return (
    <section className="block demo" id="graph" aria-labelledby="graph-title">
      <h2 id="graph-title" className="block-title">
        {t('graph.title')}
      </h2>
      <aside className="explain">
        <h3 className="explain-title">{t('explain.title')}</h3>
        <p>{t('graph.explain')}</p>
      </aside>

      <div className="graph-layout">
        <div>
          <svg
            className="graph"
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            role="img"
            aria-label={t('graph.svgLabel')}
          >
            {EDGES.map((edge) => {
              const from = positions.get(edge.from)
              const to = positions.get(edge.to)
              if (from === undefined || to === undefined) return null
              const active = selected !== null && (edge.from === selected || edge.to === selected)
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
              const state =
                node.id === selected
                  ? 'node node-selected'
                  : neighbors.has(node.id)
                    ? 'node node-neighbor'
                    : selected === null
                      ? 'node'
                      : 'node node-dim'
              return (
                <g
                  key={node.id}
                  className={state}
                  transform={`translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`}
                  onClick={() => toggle(node.id)}
                >
                  <circle r="9" />
                  <text y="-16" textAnchor="middle">
                    {node.label}
                  </text>
                </g>
              )
            })}
          </svg>
          <div className="examples" role="group" aria-label={t('graph.pick')}>
            {PICKER_NODES.map((node) => (
              <button
                key={node.id}
                type="button"
                className="chip-button"
                aria-pressed={selected === node.id}
                onClick={() => toggle(node.id)}
              >
                {node.label}
              </button>
            ))}
          </div>
        </div>

        <div className="graph-panel" aria-live="polite">
          {selectedNode === undefined ? (
            <p className="hint">{t('graph.hint')}</p>
          ) : (
            <>
              <h3 className="explain-title">{t('graph.relations')}</h3>
              <ul className="relations">
                {touching.map((edge) => (
                  <li key={`${edge.from}-${edge.relation}-${edge.to}`}>
                    <strong>{label(edge.from)}</strong> {t(`rel.${edge.relation}`)}{' '}
                    <strong>{label(edge.to)}</strong>
                  </li>
                ))}
              </ul>
              <h3 className="explain-title">{t('graph.notes')}</h3>
              <ul className="relations">
                {selectedNode.notes.map((id) => (
                  <li key={id}>{NOTES.find((note) => note.id === id)?.text}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
