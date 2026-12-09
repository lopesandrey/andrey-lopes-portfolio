import { useEffect, useRef } from 'react'
import type { Locale } from '../i18n'
import { createGraphScene, type GraphScene } from '../three/graphScene'

export interface Graph3DProps {
  locale: Locale
  selected: string | null
  highlighted: ReadonlySet<string>
  onSelect: (id: string) => void
  /** Called when WebGL fails, so the page can show the flat graph instead. */
  onError: () => void
  label: string
}

// Loaded lazily: three.js only downloads when the graph comes near the screen.
export default function Graph3D({ locale, selected, highlighted, onSelect, onError, label }: Graph3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<GraphScene | null>(null)
  const callbacks = useRef({ onSelect, onError, locale })
  useEffect(() => {
    callbacks.current = { onSelect, onError, locale }
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas === null) return
    try {
      sceneRef.current = createGraphScene({
        canvas,
        themeRoot: canvas.parentElement ?? document.documentElement,
        locale: callbacks.current.locale,
        onSelect: (id) => callbacks.current.onSelect(id),
      })
    } catch {
      callbacks.current.onError()
      return
    }
    const onLost = (event: Event) => {
      event.preventDefault()
      callbacks.current.onError()
    }
    canvas.addEventListener('webglcontextlost', onLost)
    return () => {
      canvas.removeEventListener('webglcontextlost', onLost)
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [])

  useEffect(() => {
    sceneRef.current?.setState(selected, highlighted)
  }, [selected, highlighted])

  useEffect(() => {
    sceneRef.current?.setLocale(locale)
  }, [locale])

  return <canvas ref={canvasRef} className="graph-3d" role="img" aria-label={label} />
}
