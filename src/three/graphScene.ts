import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { EDGES, GRAPH_LAYOUT, layout, layout3d, neighborsOf, nodeLabel, NODES, type NodeKind } from '../demo/graph'

export type SceneLocale = 'en' | 'pt'

export interface GraphSceneOptions {
  canvas: HTMLCanvasElement
  /** Element whose CSS custom properties hold the theme colors. */
  themeRoot: HTMLElement
  locale: SceneLocale
  onSelect: (id: string) => void
}

export interface GraphScene {
  /** `highlighted` is shown only while nothing is selected. */
  setState(selected: string | null, highlighted: ReadonlySet<string>): void
  setLocale(locale: SceneLocale): void
  dispose(): void
}

type Visual = 'normal' | 'selected' | 'neighbor' | 'hit' | 'dim'

/** World units per pixel of the flat layout. */
const UNIT = 1 / 30
/** How deep the graph is, front to back, in world units. */
const DEPTH = 5
/** Peak of the idle sway, in radians. */
const SWAY = 0.32
const MAX_PARTICLES = 48
const PARTICLES_PER_EDGE = 3
const UP = new THREE.Vector3(0, 1, 0)

// Each kind gets its own shape, so color is never the only cue.
const GEOMETRIES: Record<NodeKind, () => THREE.BufferGeometry> = {
  person: () => new THREE.IcosahedronGeometry(0.72, 0),
  company: () => new THREE.BoxGeometry(0.8, 0.8, 0.8),
  project: () => new THREE.OctahedronGeometry(0.58, 0),
  tech: () => new THREE.SphereGeometry(0.42, 24, 16),
  hobby: () => new THREE.TorusGeometry(0.34, 0.14, 12, 32),
}

const SIZE: Record<NodeKind, number> = { person: 0.72, company: 0.58, project: 0.58, tech: 0.42, hobby: 0.48 }

interface ThemeColors {
  fg: THREE.Color
  muted: THREE.Color
  accent: THREE.Color
  border: THREE.Color
  bg: THREE.Color
  kinds: Record<NodeKind, THREE.Color>
  cssFg: string
  cssBg: string
}

// light-dark() values only resolve on a real property, so a hidden probe
// element reads each custom property through `color`.
function readTheme(root: HTMLElement): ThemeColors {
  const probe = document.createElement('span')
  probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none'
  root.appendChild(probe)
  const read = (name: string) => {
    probe.style.color = `var(${name})`
    return getComputedStyle(probe).color
  }
  const css = {
    fg: read('--fg'),
    muted: read('--muted'),
    accent: read('--accent'),
    border: read('--border'),
    bg: read('--bg'),
    person: read('--kind-person'),
    company: read('--kind-company'),
    project: read('--kind-project'),
    tech: read('--kind-tech'),
    hobby: read('--kind-hobby'),
  }
  probe.remove()
  const color = (value: string) => new THREE.Color().setStyle(value, THREE.SRGBColorSpace)
  return {
    fg: color(css.fg),
    muted: color(css.muted),
    accent: color(css.accent),
    border: color(css.border),
    bg: color(css.bg),
    kinds: {
      person: color(css.person),
      company: color(css.company),
      project: color(css.project),
      tech: color(css.tech),
      hobby: color(css.hobby),
    },
    cssFg: css.fg,
    cssBg: css.bg,
  }
}

function labelTexture(text: string, fg: string, bg: string): { texture: THREE.CanvasTexture; aspect: number } {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')!
  const font = "600 44px 'Inter Variable', system-ui, sans-serif"
  context.font = font
  const width = Math.ceil(context.measureText(text).width) + 28
  canvas.width = width
  canvas.height = 64
  context.font = font
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.lineJoin = 'round'
  context.lineWidth = 10
  context.strokeStyle = bg
  context.strokeText(text, width / 2, 33)
  context.fillStyle = fg
  context.fillText(text, width / 2, 33)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.minFilter = THREE.LinearFilter
  return { texture, aspect: width / 64 }
}

function glowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const context = canvas.getContext('2d')!
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, 'rgba(255,255,255,0.85)')
  gradient.addColorStop(0.35, 'rgba(255,255,255,0.3)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(canvas)
}

interface NodeView {
  id: string
  kind: NodeKind
  position: THREE.Vector3
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>
  glow: THREE.Sprite
  label: THREE.Sprite
  visual: Visual
  scale: number
}

interface EdgeView {
  from: string
  to: string
  start: THREE.Vector3
  end: THREE.Vector3
  mesh: THREE.Mesh<THREE.CylinderGeometry, THREE.MeshBasicMaterial>
  active: boolean
}

export function createGraphScene({ canvas, themeRoot, locale: initialLocale, onSelect }: GraphSceneOptions): GraphScene {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  let theme = readTheme(themeRoot)
  let locale = initialLocale
  let selected: string | null = null
  let highlighted: ReadonlySet<string> = new Set()

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  // Fog fades the back of the graph into the page; resize() sets its range.
  const fog = new THREE.Fog(theme.bg, 20, 40)
  scene.fog = fog
  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 200)
  camera.position.set(0, 0, 30)

  scene.add(new THREE.HemisphereLight(0xffffff, 0x334155, 1.6))
  const sun = new THREE.DirectionalLight(0xffffff, 1.8)
  sun.position.set(12, 20, 14)
  scene.add(sun)

  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  // Wheel and pinch would steal the page scroll; rotation is enough here.
  controls.enableZoom = false
  controls.enablePan = false
  controls.rotateSpeed = 0.5
  // Stay near the front view, where the labels are laid out to be read.
  controls.minAzimuthAngle = -0.7
  controls.maxAzimuthAngle = 0.7
  controls.minPolarAngle = Math.PI / 2 - 0.45
  controls.maxPolarAngle = Math.PI / 2 + 0.45
  if (coarsePointer) {
    // On touch screens a drag must keep scrolling the page; taps still select.
    controls.enableRotate = false
    canvas.style.touchAction = 'pan-y'
  }

  // ---------- nodes ----------
  // 2.5D: x and y come from the flat layout, which is tuned so labels never
  // overlap from the front; depth comes from the 3D layout and gives parallax.
  const flat = layout(NODES, EDGES, GRAPH_LAYOUT)
  const depth = layout3d(NODES, EDGES, 1)
  // A portrait frame (phones) gets the layout turned a quarter, so it fills
  // the height instead of shrinking to fit the width.
  const portrait = canvas.clientWidth > 0 && canvas.clientWidth < canvas.clientHeight
  const positionOf = (id: string) => {
    const point = flat.get(id)!
    const across = (point.x - GRAPH_LAYOUT.width / 2) * UNIT
    const down = (point.y - GRAPH_LAYOUT.height / 2) * UNIT
    const z = depth.get(id)!.z * (DEPTH / 2)
    return portrait ? new THREE.Vector3(down, -across, z) : new THREE.Vector3(across, -down, z)
  }
  // Everything hangs from one group, which sways while the page is idle.
  const root = new THREE.Group()
  scene.add(root)
  const glowMap = glowTexture()
  const geometries = new Map<NodeKind, THREE.BufferGeometry>()
  const nodes: NodeView[] = NODES.map((node) => {
    let geometry = geometries.get(node.kind)
    if (geometry === undefined) {
      geometry = GEOMETRIES[node.kind]()
      geometries.set(node.kind, geometry)
    }
    const color = theme.kinds[node.kind]
    const material = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.18,
      roughness: 0.35,
      metalness: 0.15,
      transparent: true,
    })
    const mesh = new THREE.Mesh(geometry, material)
    const position = positionOf(node.id)
    mesh.position.copy(position)
    mesh.rotation.set(node.id.length, node.id.charCodeAt(0), 0)
    mesh.userData.id = node.id
    root.add(mesh)

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowMap, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }),
    )
    glow.position.copy(position)
    glow.scale.setScalar(SIZE[node.kind] * 5)
    root.add(glow)

    const label = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false }))
    label.position.set(position.x, position.y + SIZE[node.kind] * 0.5 + 0.55, position.z)
    root.add(label)
    return { id: node.id, kind: node.kind, position, mesh, glow, label, visual: 'normal', scale: 1 }
  })
  const byId = new Map(nodes.map((view) => [view.id, view]))

  const paintLabels = () => {
    for (const view of nodes) {
      const node = NODES.find((candidate) => candidate.id === view.id)!
      const { texture, aspect } = labelTexture(nodeLabel(node, locale), theme.cssFg, theme.cssBg)
      view.label.material.map?.dispose()
      view.label.material.map = texture
      view.label.material.needsUpdate = true
      // Phones show the graph small, so labels grow to stay legible.
      const height = (view.kind === 'person' ? 0.72 : 0.56) * (portrait ? 1.6 : 1)
      view.label.scale.set(height * aspect, height, 1)
    }
  }
  paintLabels()
  // Labels drawn before the web font loads would use the fallback face.
  void document.fonts?.ready.then(() => {
    if (!disposed) {
      paintLabels()
      resize()
    }
  })

  // ---------- edges ----------
  const edgeGeometry = new THREE.CylinderGeometry(1, 1, 1, 8, 1, true)
  const edges: EdgeView[] = EDGES.map((edge) => {
    const start = byId.get(edge.from)!.position
    const end = byId.get(edge.to)!.position
    const mesh = new THREE.Mesh(edgeGeometry, new THREE.MeshBasicMaterial({ color: theme.border, transparent: true, opacity: 0.9 }))
    const direction = new THREE.Vector3().subVectors(end, start)
    mesh.position.copy(start).addScaledVector(direction, 0.5)
    mesh.quaternion.setFromUnitVectors(UP, direction.clone().normalize())
    mesh.scale.set(0.025, direction.length(), 0.045)
    root.add(mesh)
    return { from: edge.from, to: edge.to, start, end, mesh, active: false }
  })

  // Particles travel along the active edges, from the source to the target.
  const particles = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.075, 10, 8),
    new THREE.MeshBasicMaterial({ color: theme.accent }),
    MAX_PARTICLES,
  )
  particles.count = 0
  particles.frustumCulled = false
  root.add(particles)
  const dummy = new THREE.Object3D()

  // ---------- state ----------
  const applyColors = () => {
    fog.color.copy(theme.bg)
    for (const view of nodes) {
      const color = theme.kinds[view.kind]
      view.mesh.material.color.copy(color)
      view.mesh.material.emissive.copy(color)
      view.glow.material.color.copy(color)
    }
    particles.material.color.copy(theme.accent)
    applyState()
  }

  function applyState() {
    const neighbors = selected === null ? new Set<string>() : neighborsOf(selected, EDGES)
    const showHits = selected === null && highlighted.size > 0
    for (const view of nodes) {
      let visual: Visual = 'normal'
      if (selected !== null) visual = view.id === selected ? 'selected' : neighbors.has(view.id) ? 'neighbor' : 'dim'
      else if (showHits) visual = highlighted.has(view.id) ? 'hit' : 'dim'
      view.visual = visual
      const material = view.mesh.material
      material.opacity = visual === 'dim' ? 0.22 : 1
      material.emissiveIntensity = visual === 'selected' ? 0.75 : visual === 'hit' ? 0.55 : visual === 'neighbor' ? 0.35 : 0.18
      view.glow.material.opacity = visual === 'selected' ? 0.9 : visual === 'hit' ? 0.6 : 0
      view.label.material.opacity = visual === 'dim' ? 0.28 : 1
    }
    for (const edge of edges) {
      edge.active =
        selected !== null
          ? edge.from === selected || edge.to === selected
          : showHits && highlighted.has(edge.from) && highlighted.has(edge.to)
      const dimmed = (selected !== null || showHits) && !edge.active
      edge.mesh.material.color.copy(edge.active ? theme.accent : theme.border)
      edge.mesh.material.opacity = dimmed ? 0.25 : 0.9
      const width = edge.active ? 0.05 : 0.025
      edge.mesh.scale.x = edge.mesh.scale.z = width
    }
    particles.count = 0
  }

  // ---------- picking ----------
  const raycaster = new THREE.Raycaster()
  const pointer = new THREE.Vector2()
  const meshes = nodes.map((view) => view.mesh)
  let hovered: string | null = null
  let down: { x: number; y: number } | null = null

  const pick = (event: PointerEvent): string | null => {
    const rect = canvas.getBoundingClientRect()
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
    raycaster.setFromCamera(pointer, camera)
    const hit = raycaster.intersectObjects(meshes, false)[0]
    return hit === undefined ? null : (hit.object.userData.id as string)
  }
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    hovered = pick(event)
    canvas.style.cursor = hovered === null ? 'grab' : 'pointer'
  }
  const onPointerDown = (event: PointerEvent) => {
    down = { x: event.clientX, y: event.clientY }
  }
  const onPointerUp = (event: PointerEvent) => {
    // A drag rotates; only a click (little movement) selects.
    if (down === null || Math.hypot(event.clientX - down.x, event.clientY - down.y) > 6) return
    down = null
    const id = pick(event)
    if (id !== null) onSelect(id)
  }
  const onPointerLeave = () => {
    hovered = null
  }
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointerleave', onPointerLeave)

  // The idle sway pauses while the visitor drags and resumes a few seconds later.
  let resumeTimer: number | undefined
  let interacting = false
  const onStart = () => {
    window.clearTimeout(resumeTimer)
    interacting = true
  }
  const onEnd = () => {
    window.clearTimeout(resumeTimer)
    resumeTimer = window.setTimeout(() => {
      interacting = false
    }, 4000)
  }
  controls.addEventListener('start', onStart)
  controls.addEventListener('end', onEnd)

  // ---------- loop ----------
  const target = new THREE.Vector3()
  let swayTime = 0
  const timer = new THREE.Timer()
  timer.connect(document)
  let visible = true
  let disposed = false

  // Fit the camera so the whole graph, labels included, fills the frame.
  const resize = () => {
    const extentY = Math.max(...nodes.map((view) => Math.abs(view.position.y))) + 1.1
    // Labels are wider than their shapes, so the horizontal fit counts half of each label.
    const extentXZ =
      Math.max(...nodes.map((view) => Math.abs(view.position.x) + Math.max(view.label.scale.x / 2, 0.8))) + 0.5
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (width === 0 || height === 0) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2)
    const distance = Math.max(extentY / Math.tan(halfFov), extentXZ / (Math.tan(halfFov) * camera.aspect)) + DEPTH / 2
    camera.position.setLength(distance)
    fog.near = distance - 1
    fog.far = distance + DEPTH * 3
    camera.updateProjectionMatrix()
  }

  const animate = (timestamp: number) => {
    timer.update(timestamp)
    const delta = Math.min(timer.getDelta(), 0.1)
    const elapsed = timer.getElapsed()
    const still = reducedMotion.matches

    // Ease the orbit centre towards the selected node.
    const focus = selected === null ? undefined : byId.get(selected)
    if (!still && !interacting && selected === null) swayTime += delta
    root.rotation.y = still ? 0 : Math.sin(swayTime * 0.35) * SWAY
    root.rotation.x = still ? 0 : Math.sin(swayTime * 0.23) * SWAY * 0.25
    target.set(0, 0, 0)
    if (focus !== undefined) target.copy(root.localToWorld(focus.position.clone())).multiplyScalar(0.12)
    if (still) controls.target.copy(target)
    else controls.target.lerp(target, 1 - Math.pow(0.02, delta))
    controls.update(delta)

    for (const view of nodes) {
      const goal = view.visual === 'selected' ? 1.45 : view.id === hovered ? 1.25 : view.visual === 'hit' ? 1.2 : 1
      view.scale += (goal - view.scale) * (still ? 1 : Math.min(1, delta * 10))
      view.mesh.scale.setScalar(view.scale)
      if (!still) view.mesh.rotation.y += delta * (view.visual === 'selected' ? 0.9 : 0.25)
      if (view.visual === 'selected' || view.visual === 'hit') {
        const pulse = still ? 1 : 1 + Math.sin(elapsed * 3) * 0.08
        view.glow.scale.setScalar(SIZE[view.kind] * 5 * pulse * view.scale)
      }
    }

    let count = 0
    if (!still) {
      for (const edge of edges) {
        if (!edge.active) continue
        for (let i = 0; i < PARTICLES_PER_EDGE && count < MAX_PARTICLES; i += 1) {
          const t = (elapsed * 0.45 + i / PARTICLES_PER_EDGE) % 1
          dummy.position.lerpVectors(edge.start, edge.end, t)
          dummy.scale.setScalar(Math.sin(t * Math.PI) * 0.9 + 0.3)
          dummy.updateMatrix()
          particles.setMatrixAt(count, dummy.matrix)
          count += 1
        }
      }
    }
    particles.count = count
    particles.instanceMatrix.needsUpdate = true

    renderer.render(scene, camera)
  }

  const updateLoop = () => {
    renderer.setAnimationLoop(visible && document.visibilityState === 'visible' && !disposed ? animate : null)
  }

  // Render only while the graph is on screen and the tab is visible.
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true
    updateLoop()
  })
  intersection.observe(canvas)
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  document.addEventListener('visibilitychange', updateLoop)

  // Follow the site theme: the toggle sets data-theme, the system sets the scheme.
  const onTheme = () => {
    theme = readTheme(themeRoot)
    applyColors()
    paintLabels()
  }
  const themeObserver = new MutationObserver(onTheme)
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  const scheme = window.matchMedia('(prefers-color-scheme: dark)')
  scheme.addEventListener('change', onTheme)

  resize()
  applyState()
  updateLoop()

  return {
    setState(nextSelected, nextHighlighted) {
      selected = nextSelected
      highlighted = nextHighlighted
      applyState()
    },
    setLocale(nextLocale) {
      if (nextLocale === locale) return
      locale = nextLocale
      paintLabels()
      resize()
    },
    dispose() {
      disposed = true
      renderer.setAnimationLoop(null)
      window.clearTimeout(resumeTimer)
      intersection.disconnect()
      resizeObserver.disconnect()
      themeObserver.disconnect()
      document.removeEventListener('visibilitychange', updateLoop)
      scheme.removeEventListener('change', onTheme)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      controls.removeEventListener('start', onStart)
      controls.removeEventListener('end', onEnd)
      controls.dispose()
      for (const view of nodes) {
        view.mesh.material.dispose()
        view.glow.material.dispose()
        view.label.material.map?.dispose()
        view.label.material.dispose()
      }
      for (const geometry of geometries.values()) geometry.dispose()
      for (const edge of edges) edge.mesh.material.dispose()
      edgeGeometry.dispose()
      particles.geometry.dispose()
      particles.material.dispose()
      particles.dispose()
      glowMap.dispose()
      timer.dispose()
      renderer.dispose()
    },
  }
}
