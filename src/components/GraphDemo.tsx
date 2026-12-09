import { Component, lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { makeTranslator, type Locale } from '../i18n'
import { notesFor } from '../demo/corpus'
import { EDGES, GRAPH_LAYOUT, layout, neighborsOf, NODE_KINDS, nodeLabel, NODES, type NodeKind } from '../demo/graph'

const Graph3D = lazy(() => import('./Graph3D'))

/** WebGL is available and the visitor is in a real browser (not a test DOM). */
function canUseWebGL(): boolean {
  if (typeof window === 'undefined' || navigator.userAgent.includes('jsdom')) return false
  if (typeof IntersectionObserver === 'undefined') return false
  try {
    return document.createElement('canvas').getContext('webgl2') !== null
  } catch {
    return false
  }
}

/** Falls back to the flat graph if the 3D chunk fails to load. */
class FallbackBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** Legend icons echo the 3D shapes: color is never the only cue. */
function KindIcon({ kind }: { kind: NodeKind }) {
  switch (kind) {
    case 'person':
      return <polygon points="8,1 14.5,4.75 14.5,11.25 8,15 1.5,11.25 1.5,4.75" />
    case 'company':
      return <rect x="2.5" y="2.5" width="11" height="11" rx="1" />
    case 'project':
      return <polygon points="8,1 15,8 8,15 1,8" />
    case 'tech':
      return <circle cx="8" cy="8" r="6" />
    case 'hobby':
      return <circle cx="8" cy="8" r="5" className="kind-ring" />
  }
}

interface GraphDemoProps {
  locale: Locale
  /** Concepts the last answer used; they are highlighted until the visitor picks one. */
  highlighted: ReadonlySet<string>
}

export function GraphDemo({ locale, highlighted }: GraphDemoProps) {
  const t = makeTranslator(locale)
  const [selected, setSelected] = useState<string | null>(null)
  const [webgl] = useState(canUseWebGL)
  const [failed, setFailed] = useState(false)
  const [near, setNear] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)

  // Start downloading the 3D view shortly before it scrolls into view.
  useEffect(() => {
    const stage = stageRef.current
    if (!webgl || stage === null) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(stage)
    return () => observer.disconnect()
  }, [webgl])
  const use3d = webgl && near && !failed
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
  const hits = useMemo(() => (showHits ? highlighted : new Set<string>()), [showHits, highlighted])

  const nodeClass = (id: string) => {
    if (selected !== null) {
      if (id === selected) return 'node node-selected'
      return neighbors.has(id) ? 'node node-neighbor' : 'node node-dim'
    }
    if (showHits) return highlighted.has(id) ? 'node node-hit' : 'node node-dim'
    return 'node'
  }

  const flat = (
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
            className={`${nodeClass(node.id)} kind-${node.kind}`}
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
  )

  return (
    <div className="graph-layout">
      <div>
        <div className="graph-stage" ref={stageRef}>
          {use3d ? (
            <FallbackBoundary fallback={flat}>
              <Suspense fallback={flat}>
                <Graph3D
                  locale={locale}
                  selected={selected}
                  highlighted={hits}
                  onSelect={toggle}
                  onError={() => setFailed(true)}
                  label={t('graph.svgLabel')}
                />
              </Suspense>
            </FallbackBoundary>
          ) : (
            flat
          )}
        </div>
        <ul className="graph-legend" aria-label={t('graph.legend')}>
          {NODE_KINDS.map((kind) => (
            <li key={kind} className={`kind-${kind}`}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <KindIcon kind={kind} />
              </svg>
              {t(`graph.kind.${kind}`)}
            </li>
          ))}
        </ul>
        {use3d ? <p className="hint">{t('graph.hint3d')}</p> : null}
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
