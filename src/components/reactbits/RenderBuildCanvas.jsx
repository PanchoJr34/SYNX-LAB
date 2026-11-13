import { useEffect, useRef, useState, useCallback } from 'react'
import { Move, RotateCcw } from 'lucide-react'

const TAU = Math.PI * 2

// ============================================================================
// 3D Vector & 3x3 Rotation Matrix Math
// ============================================================================

function mat3Mul(a, b) {
  return [
    a[0] * b[0] + a[1] * b[3] + a[2] * b[6],
    a[0] * b[1] + a[1] * b[4] + a[2] * b[7],
    a[0] * b[2] + a[1] * b[5] + a[2] * b[8],

    a[3] * b[0] + a[4] * b[3] + a[5] * b[6],
    a[3] * b[1] + a[4] * b[4] + a[5] * b[7],
    a[3] * b[2] + a[4] * b[5] + a[5] * b[8],

    a[6] * b[0] + a[7] * b[3] + a[8] * b[6],
    a[6] * b[1] + a[7] * b[4] + a[8] * b[7],
    a[6] * b[2] + a[7] * b[5] + a[8] * b[8],
  ]
}

function mat3RotateX(angle) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return [1, 0, 0, 0, c, -s, 0, s, c]
}

function mat3RotateY(angle) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return [c, 0, s, 0, 1, 0, -s, 0, c]
}

function mat3RotateZ(angle) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return [c, -s, 0, s, c, 0, 0, 0, 1]
}

function createInitialOrientation() {
  // Clean 3/4 calibrated isometric presentation angle
  const rx = mat3RotateX(0.46)
  const ry = mat3RotateY(-0.58)
  const rz = mat3RotateZ(0.12)
  return mat3Mul(rx, mat3Mul(ry, rz))
}

function normalize3(x, y, z) {
  const len = Math.hypot(x, y, z) || 1
  return [x / len, y / len, z / len]
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

// ============================================================================
// Procedural 3D Engineering Mesh Builder (Axial Turbine & Gimbal Actuator)
// ============================================================================

const MATERIALS = {
  titanium: {
    base: [46, 48, 66],
    ambient: [18, 17, 28],
    specular: [170, 185, 220],
    shininess: 36,
    specPower: 0.55,
  },
  chrome: {
    base: [185, 196, 218],
    ambient: [42, 46, 62],
    specular: [255, 255, 255],
    shininess: 72,
    specPower: 0.95,
  },
  champagne: {
    base: [230, 213, 184],
    ambient: [64, 52, 38],
    specular: [255, 248, 232],
    shininess: 54,
    specPower: 0.85,
  },
  amethyst: {
    base: [124, 58, 237],
    ambient: [38, 18, 76],
    specular: [216, 180, 254],
    shininess: 48,
    specPower: 0.78,
  },
  slateDark: {
    base: [28, 28, 40],
    ambient: [12, 12, 19],
    specular: [120, 130, 165],
    shininess: 24,
    specPower: 0.35,
  },
}

function buildEngineeringAssembly() {
  const vertices = []
  const faces = []
  const edges = []
  const edgeSeen = new Set()

  function addVertex(x, y, z, isKey = false) {
    vertices.push({ x, y, z, isKey })
    return vertices.length - 1
  }

  function addEdge(a, b, subtle = false) {
    const lo = a < b ? a : b
    const hi = a < b ? b : a
    const key = `${lo}_${hi}`
    if (!edgeSeen.has(key)) {
      edgeSeen.add(key)
      edges.push({ a: lo, b: hi, subtle })
    }
  }

  function addFace(indices, material, doubleSided = false, invertNormal = false) {
    faces.push({
      indices,
      material,
      doubleSided,
      invertNormal,
    })
    for (let i = 0; i < indices.length; i++) {
      addEdge(indices[i], indices[(i + 1) % indices.length], false)
    }
  }

  // Helper: Lathe closed or open axisymmetric profile around Y axis
  // profile: Array of { r, y, key? }
  function addLathe(profile, segments, material, closedProfile = false, flipWinding = false) {
    const rings = []
    for (let p = 0; p < profile.length; p++) {
      const { r, y, key } = profile[p]
      const ring = []
      for (let s = 0; s < segments; s++) {
        const theta = (s / segments) * TAU
        ring.push(addVertex(r * Math.cos(theta), y, r * Math.sin(theta), Boolean(key)))
      }
      rings.push(ring)
    }

    const rowCount = closedProfile ? profile.length : profile.length - 1
    for (let p = 0; p < rowCount; p++) {
      const r0 = rings[p]
      const r1 = rings[(p + 1) % profile.length]
      for (let s = 0; s < segments; s++) {
        const sn = (s + 1) % segments
        const quad = flipWinding
          ? [r0[s], r0[sn], r1[sn], r1[s]]
          : [r0[s], r1[s], r1[sn], r0[sn]]
        addFace(quad, material, false, false)
      }
    }
  }

  // Helper: Oriented rectangular 3D box beam between centers or axis-aligned
  function addBox(cx, cy, cz, hx, hy, hz, rotY = 0, rotZ = 0, material = 'titanium') {
    const localPts = [
      [-hx, -hy, -hz],
      [hx, -hy, -hz],
      [hx, hy, -hz],
      [-hx, hy, -hz],
      [-hx, -hy, hz],
      [hx, -hy, hz],
      [hx, hy, hz],
      [-hx, hy, hz],
    ]
    const cz0 = Math.cos(rotZ)
    const sz0 = Math.sin(rotZ)
    const cy0 = Math.cos(rotY)
    const sy0 = Math.sin(rotY)

    const idx = localPts.map(([lx, ly, lz]) => {
      // rotZ then rotY
      const x1 = lx * cz0 - ly * sz0
      const y1 = lx * sz0 + ly * cz0
      const z1 = lz
      const x2 = x1 * cy0 + z1 * sy0
      const y2 = y1
      const z2 = -x1 * sy0 + z1 * cy0
      return addVertex(cx + x2, cy + y2, cz + z2, true)
    })

    // Outward CCW faces
    addFace([idx[0], idx[3], idx[2], idx[1]], material) // back (-Z)
    addFace([idx[4], idx[5], idx[6], idx[7]], material) // front (+Z)
    addFace([idx[0], idx[1], idx[5], idx[4]], material) // bottom (-Y)
    addFace([idx[3], idx[7], idx[6], idx[2]], material) // top (+Y)
    addFace([idx[0], idx[4], idx[7], idx[3]], material) // left (-X)
    addFace([idx[1], idx[2], idx[6], idx[5]], material) // right (+X)
  }

  // 1) Central Stepped Titanium & Amethyst Rotor Shaft
  addLathe(
    [
      { r: 0.001, y: -0.68, key: false },
      { r: 0.16, y: -0.68, key: true },
      { r: 0.21, y: -0.60, key: false },
      { r: 0.21, y: -0.34, key: false },
      { r: 0.36, y: -0.28, key: true },
      { r: 0.39, y: -0.22, key: false },
      { r: 0.39, y: 0.22, key: false },
      { r: 0.36, y: 0.28, key: true },
      { r: 0.22, y: 0.34, key: false },
      { r: 0.22, y: 0.56, key: false },
      { r: 0.15, y: 0.66, key: true },
      { r: 0.001, y: 0.66, key: false },
    ],
    20,
    'titanium',
    false,
    false
  )

  // Luminous violet stator core collar around rotor waist
  addLathe(
    [
      { r: 0.38, y: -0.14 },
      { r: 0.43, y: -0.09, key: true },
      { r: 0.43, y: 0.09, key: true },
      { r: 0.38, y: 0.14 },
    ],
    20,
    'amethyst',
    true,
    false
  )

  // Champagne precision calibration rings on upper and lower shaft shoulders
  addLathe(
    [
      { r: 0.21, y: 0.36 },
      { r: 0.27, y: 0.36, key: true },
      { r: 0.27, y: 0.44, key: true },
      { r: 0.21, y: 0.44 },
    ],
    20,
    'champagne',
    true,
    false
  )
  addLathe(
    [
      { r: 0.20, y: -0.46 },
      { r: 0.26, y: -0.46, key: true },
      { r: 0.26, y: -0.38, key: true },
      { r: 0.20, y: -0.38 },
    ],
    20,
    'champagne',
    true,
    false
  )

  // 2) Main CNC Outer Containment Shroud (Thick hollow machined ring with chamfers)
  addLathe(
    [
      { r: 0.86, y: -0.20 },
      { r: 0.90, y: -0.25, key: true },
      { r: 1.00, y: -0.25, key: true },
      { r: 1.05, y: -0.19 },
      { r: 1.05, y: 0.19 },
      { r: 1.00, y: 0.25, key: true },
      { r: 0.90, y: 0.25, key: true },
      { r: 0.86, y: 0.20 },
    ],
    24,
    'chrome',
    true,
    false
  )

  // Secondary dark outer rib band on the shroud exterior
  addLathe(
    [
      { r: 1.045, y: -0.09 },
      { r: 1.11, y: -0.07, key: true },
      { r: 1.11, y: 0.07, key: true },
      { r: 1.045, y: 0.09 },
    ],
    24,
    'slateDark',
    true,
    false
  )

  // 3) 8 Radial Cooling / Structural Stator Fins around the Shroud
  const finCount = 8
  for (let i = 0; i < finCount; i++) {
    const theta = (i / finCount) * TAU
    const rMid = 1.13
    addBox(
      rMid * Math.cos(theta),
      0,
      rMid * Math.sin(theta),
      0.085,
      0.20,
      0.032,
      -theta,
      0,
      i % 2 === 0 ? 'titanium' : 'slateDark'
    )
  }

  // 4) 10 Swept Twisted Turbine Blades inside the open annular gap (r: 0.41 -> 0.85)
  const bladeCount = 10
  for (let i = 0; i < bladeCount; i++) {
    const baseAngle = (i / bladeCount) * TAU
    const rIn = 0.40
    const rMid = 0.64
    const rOut = 0.85

    const cos0 = Math.cos(baseAngle)
    const sin0 = Math.sin(baseAngle)
    const tanX = -sin0
    const tanZ = cos0

    // Root -> Mid -> Tip twisted chord
    const rootChord = 0.13
    const midChord = 0.16
    const tipChord = 0.14

    const pR0 = addVertex(
      rIn * cos0 - tanX * rootChord * 0.4,
      -0.11,
      rIn * sin0 - tanZ * rootChord * 0.4
    )
    const pR1 = addVertex(
      rIn * cos0 + tanX * rootChord * 0.6,
      0.11,
      rIn * sin0 + tanZ * rootChord * 0.6
    )

    const angleMid = baseAngle + 0.09
    const cm = Math.cos(angleMid)
    const sm = Math.sin(angleMid)
    const tmX = -sm
    const tmZ = cm
    const pM0 = addVertex(
      rMid * cm - tmX * midChord * 0.35,
      -0.08,
      rMid * sm - tmZ * midChord * 0.35
    )
    const pM1 = addVertex(
      rMid * cm + tmX * midChord * 0.65,
      0.14,
      rMid * sm + tmZ * midChord * 0.65
    )

    const angleTip = baseAngle + 0.16
    const ct = Math.cos(angleTip)
    const st = Math.sin(angleTip)
    const ttX = -st
    const ttZ = ct
    const pT0 = addVertex(
      rOut * ct - ttX * tipChord * 0.3,
      -0.05,
      rOut * st - ttZ * tipChord * 0.3,
      true
    )
    const pT1 = addVertex(
      rOut * ct + ttX * tipChord * 0.7,
      0.16,
      rOut * st + ttZ * tipChord * 0.7,
      true
    )

    addFace([pR0, pR1, pM1, pM0], 'amethyst', true)
    addFace([pM0, pM1, pT1, pT0], 'chrome', true)
  }

  // 5) 12 Precision Flange Bolts (6 top + 6 bottom on shroud face)
  const boltPairs = 6
  for (let i = 0; i < boltPairs; i++) {
    const thetaTop = (i / boltPairs) * TAU + 0.2
    const thetaBot = ((i + 0.5) / boltPairs) * TAU + 0.2
    const rBolt = 0.955
    addBox(
      rBolt * Math.cos(thetaTop),
      0.275,
      rBolt * Math.sin(thetaTop),
      0.036,
      0.028,
      0.036,
      -thetaTop,
      0,
      'champagne'
    )
    addBox(
      rBolt * Math.cos(thetaBot),
      -0.275,
      rBolt * Math.sin(thetaBot),
      0.036,
      0.028,
      0.036,
      -thetaBot,
      0,
      'champagne'
    )
  }

  // 6) Symmetrical External Gimbal Yoke Arms & Base Mounting Block (gives distinct directional silhouette)
  // Top clevis bridge + bearing block
  addBox(0, 0.71, 0, 0.42, 0.06, 0.14, 0, 0, 'titanium')
  addBox(0, 0.78, 0, 0.16, 0.04, 0.16, 0, 0, 'champagne')
  // Left & Right side structural trunnions connecting yoke to central shroud
  addBox(-1.22, 0.28, 0, 0.065, 0.35, 0.10, 0, -0.14, 'titanium')
  addBox(1.22, 0.28, 0, 0.065, 0.35, 0.10, 0, 0.14, 'titanium')
  // Upper diagonal yoke struts locked cleanly into clevis bridge and side trunnions
  addBox(-0.78, 0.64, 0, 0.44, 0.055, 0.09, 0, 0.19, 'chrome')
  addBox(0.78, 0.64, 0, 0.44, 0.055, 0.09, 0, -0.19, 'chrome')
  // Trunnion pivot pins into shroud rib band
  addBox(-1.14, 0, 0, 0.09, 0.08, 0.08, 0, 0, 'champagne')
  addBox(1.14, 0, 0, 0.09, 0.08, 0.08, 0, 0, 'champagne')
  // Lower heavy base plate & mounting lugs
  addBox(0, -0.73, 0, 0.56, 0.055, 0.34, 0, 0, 'slateDark')
  addBox(-0.42, -0.68, 0.22, 0.06, 0.025, 0.06, 0, 0, 'champagne')
  addBox(0.42, -0.68, 0.22, 0.06, 0.025, 0.06, 0, 0, 'champagne')
  addBox(-0.42, -0.68, -0.22, 0.06, 0.025, 0.06, 0, 0, 'champagne')
  addBox(0.42, -0.68, -0.22, 0.06, 0.025, 0.06, 0, 0, 'champagne')

  // Compute exact local bounding box for physics/bounds mode
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  let minZ = Infinity
  let maxZ = -Infinity
  for (let i = 0; i < vertices.length; i++) {
    const v = vertices[i]
    if (v.x < minX) minX = v.x
    if (v.x > maxX) maxX = v.x
    if (v.y < minY) minY = v.y
    if (v.y > maxY) maxY = v.y
    if (v.z < minZ) minZ = v.z
    if (v.z > maxZ) maxZ = v.z
  }

  const bboxCorners = [
    [minX, minY, minZ],
    [maxX, minY, minZ],
    [maxX, maxY, minZ],
    [minX, maxY, minZ],
    [minX, minY, maxZ],
    [maxX, minY, maxZ],
    [maxX, maxY, maxZ],
    [minX, maxY, maxZ],
  ]

  const bboxEdges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ]

  return {
    vertices,
    faces,
    edges,
    bboxCorners,
    bboxEdges,
    bounds: { minX, maxX, minY, maxY, minZ, maxZ },
  }
}

// Reference CAD floor grid in 3D space (sits underneath y = -0.84)
function buildFloorGrid() {
  const lines = []
  const y = -0.84
  const extent = 1.65
  const steps = 6
  for (let i = -steps; i <= steps; i++) {
    const pos = (i / steps) * extent
    const isMajor = i === 0 || Math.abs(i) === steps
    lines.push({ a: [-extent, y, pos], b: [extent, y, pos], isMajor })
    lines.push({ a: [pos, y, -extent], b: [pos, y, extent], isMajor })
  }
  return lines
}

// ============================================================================
// Lighting & Projection Pipeline
// ============================================================================

const LIGHT_KEY = normalize3(-0.46, 0.72, 0.52)
const LIGHT_RIM = normalize3(0.68, 0.12, -0.72)
const LIGHT_BOUNCE = normalize3(0.18, -0.75, 0.35)
const VIEW_DIR = [0, 0, 1]

export default function RenderBuildCanvas({
  mode = 0,
  language = 'es',
}) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)

  const stateRef = useRef({
    rotMat: createInitialOrientation(),
    velX: 0,
    velY: 0,
    isDragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    mode: 0,
    isVisible: false,
    prefersReducedMotion: false,
    needsDraw: true,
    mesh: null,
    floorGrid: null,
    cssWidth: 600,
    cssHeight: 400,
  })

  const [isDraggingUI, setIsDraggingUI] = useState(false)
  const renderFnRef = useRef(null)

  // Keep latest mode synced with ref & request instant redraw
  useEffect(() => {
    stateRef.current.mode = mode
    stateRef.current.needsDraw = true
    renderFnRef.current?.()
  }, [mode])

  const handleResetView = useCallback(() => {
    stateRef.current.rotMat = createInitialOrientation()
    stateRef.current.velX = 0
    stateRef.current.velY = 0
    stateRef.current.needsDraw = true
  }, [])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    if (!stateRef.current.mesh) {
      stateRef.current.mesh = buildEngineeringAssembly()
      stateRef.current.floorGrid = buildFloorGrid()
    }

    const mql = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    stateRef.current.prefersReducedMotion = Boolean(mql?.matches)

    const onMotionChange = (e) => {
      stateRef.current.prefersReducedMotion = e.matches
      stateRef.current.needsDraw = true
    }
    mql?.addEventListener?.('change', onMotionChange)

    const handleResize = () => {
      const rect = container.getBoundingClientRect()
      const width = Math.max(240, Math.round(rect.width))
      const height = Math.max(260, Math.round(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const nextBitmapW = Math.round(width * dpr)
      const nextBitmapH = Math.round(height * dpr)

      if (canvas.width !== nextBitmapW || canvas.height !== nextBitmapH) {
        canvas.width = nextBitmapW
        canvas.height = nextBitmapH
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      stateRef.current.cssWidth = width
      stateRef.current.cssHeight = height
      stateRef.current.needsDraw = true
      renderFnRef.current?.()
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        stateRef.current.isVisible = Boolean(entry?.isIntersecting)
        stateRef.current.needsDraw = true
      },
      { threshold: 0.05 }
    )
    intersectionObserver.observe(container)

    const handleVisibility = () => {
      stateRef.current.needsDraw = true
    }
    document.addEventListener('visibilitychange', handleVisibility)

    // Transform & project single 3D point
    const transformAndProject = (x, y, z, m, cx, cy, focal, camDist) => {
      const tx = m[0] * x + m[1] * y + m[2] * z
      const ty = m[3] * x + m[4] * y + m[5] * z
      const tz = m[6] * x + m[7] * y + m[8] * z
      const dist = camDist - tz
      const safeDist = dist < 0.6 ? 0.6 : dist
      const scale = focal / safeDist
      return {
        tx,
        ty,
        tz,
        sx: cx + tx * scale,
        sy: cy - ty * scale,
        scale,
      }
    }

    const renderFrame = () => {
      const s = stateRef.current
      const w = s.cssWidth
      const h = s.cssHeight
      const cx = w * 0.5
      const cy = h * 0.50
      const minDim = Math.min(w, h)
      const camDist = 4.65
      const focal = minDim * 1.24

      ctx.clearRect(0, 0, w, h)

      // Subtle atmospheric studio radial backdrop
      const bgGrad = ctx.createRadialGradient(cx, cy, minDim * 0.04, cx, cy, minDim * 0.78)
      if (s.mode === 0) {
        bgGrad.addColorStop(0, 'rgba(56, 189, 248, 0.09)')
        bgGrad.addColorStop(0.55, 'rgba(124, 58, 237, 0.04)')
        bgGrad.addColorStop(1, 'rgba(7, 6, 14, 0)')
      } else if (s.mode === 1) {
        bgGrad.addColorStop(0, 'rgba(99, 102, 241, 0.11)')
        bgGrad.addColorStop(0.55, 'rgba(34, 197, 94, 0.04)')
        bgGrad.addColorStop(1, 'rgba(7, 6, 14, 0)')
      } else {
        bgGrad.addColorStop(0, 'rgba(168, 85, 247, 0.12)')
        bgGrad.addColorStop(0.45, 'rgba(230, 213, 184, 0.05)')
        bgGrad.addColorStop(1, 'rgba(7, 6, 14, 0)')
      }
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, w, h)

      const m = s.rotMat
      const { vertices, faces, bboxCorners, bboxEdges } = s.mesh

      // Transform all vertices once
      const tv = new Array(vertices.length)
      for (let i = 0; i < vertices.length; i++) {
        const v = vertices[i]
        tv[i] = transformAndProject(v.x, v.y, v.z, m, cx, cy, focal, camDist)
        tv[i].isKey = v.isKey
      }

      // Draw 3D rotating floor reference grid first (for depth perception)
      if (s.mode === 0 || s.mode === 1) {
        ctx.lineCap = 'round'
        for (let i = 0; i < s.floorGrid.length; i++) {
          const line = s.floorGrid[i]
          const pA = transformAndProject(line.a[0], line.a[1], line.a[2], m, cx, cy, focal, camDist)
          const pB = transformAndProject(line.b[0], line.b[1], line.b[2], m, cx, cy, focal, camDist)
          ctx.beginPath()
          ctx.moveTo(pA.sx, pA.sy)
          ctx.lineTo(pB.sx, pB.sy)
          ctx.lineWidth = line.isMajor ? 1 : 0.65
          ctx.strokeStyle =
            s.mode === 0
              ? line.isMajor
                ? 'rgba(56, 189, 248, 0.18)'
                : 'rgba(148, 163, 184, 0.08)'
              : line.isMajor
                ? 'rgba(230, 213, 184, 0.16)'
                : 'rgba(148, 163, 184, 0.07)'
          ctx.stroke()
        }
      }

      // ======================================================================
      // MODE 0: MALLA & TOPOLOGÍA (WIREFRAME WITH HIDDEN-EDGE DEPTH & NODES)
      // ======================================================================
      if (s.mode === 0) {
        const frontEdges = new Set()
        const allFaceEdges = []

        for (let i = 0; i < faces.length; i++) {
          const f = faces[i]
          const p0 = tv[f.indices[0]]
          const p1 = tv[f.indices[1]]
          const p2 = tv[f.indices[2]]

          // 3D normal Z component in rotated space
          const ux = p1.tx - p0.tx
          const uy = p1.ty - p0.ty
          const vx = p2.tx - p0.tx
          const vy = p2.ty - p0.ty
          const nz = ux * vy - uy * vx
          const isFront = f.doubleSided ? true : nz > -0.002

          for (let e = 0; e < f.indices.length; e++) {
            const ia = f.indices[e]
            const ib = f.indices[(e + 1) % f.indices.length]
            const lo = ia < ib ? ia : ib
            const hi = ia < ib ? ib : ia
            const key = (lo << 14) | hi
            if (isFront) frontEdges.add(key)
            allFaceEdges.push({ key, a: lo, b: hi })
          }
        }

        // First draw back-facing occluded wireframe edges (dashed & recessed)
        const drawn = new Set()
        ctx.save()
        ctx.setLineDash([3, 4])
        ctx.lineWidth = 0.75
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)'
        ctx.beginPath()
        for (let i = 0; i < allFaceEdges.length; i++) {
          const edge = allFaceEdges[i]
          if (drawn.has(edge.key) || frontEdges.has(edge.key)) continue
          drawn.add(edge.key)
          const pa = tv[edge.a]
          const pb = tv[edge.b]
          ctx.moveTo(pa.sx, pa.sy)
          ctx.lineTo(pb.sx, pb.sy)
        }
        ctx.stroke()
        ctx.restore()

        // Slight solid semi-transparent dark interior occlusion so front cage stands out cleanly
        const sortedForDepth = []
        for (let i = 0; i < faces.length; i++) {
          const f = faces[i]
          const p0 = tv[f.indices[0]]
          const p1 = tv[f.indices[1]]
          const p2 = tv[f.indices[2]]
          const ux = p1.tx - p0.tx
          const uy = p1.ty - p0.ty
          const vx = p2.tx - p0.tx
          const vy = p2.ty - p0.ty
          const nz = ux * vy - uy * vx
          if (!f.doubleSided && nz <= 0) continue

          let avgZ = 0
          for (let k = 0; k < f.indices.length; k++) avgZ += tv[f.indices[k]].tz
          avgZ /= f.indices.length
          sortedForDepth.push({ f, avgZ })
        }
        sortedForDepth.sort((a, b) => a.avgZ - b.avgZ)

        for (let i = 0; i < sortedForDepth.length; i++) {
          const f = sortedForDepth[i].f
          ctx.beginPath()
          const start = tv[f.indices[0]]
          ctx.moveTo(start.sx, start.sy)
          for (let k = 1; k < f.indices.length; k++) {
            const pk = tv[f.indices[k]]
            ctx.lineTo(pk.sx, pk.sy)
          }
          ctx.closePath()
          ctx.fillStyle = 'rgba(10, 12, 22, 0.36)'
          ctx.fill()
        }

        // Draw crisp front-facing topological edges
        const drawnFront = new Set()
        ctx.lineCap = 'round'
        for (let i = 0; i < allFaceEdges.length; i++) {
          const edge = allFaceEdges[i]
          if (!frontEdges.has(edge.key) || drawnFront.has(edge.key)) continue
          drawnFront.add(edge.key)
          const pa = tv[edge.a]
          const pb = tv[edge.b]
          const depthT = clamp01(((pa.tz + pb.tz) * 0.5 + 1.2) / 2.4)
          ctx.beginPath()
          ctx.moveTo(pa.sx, pa.sy)
          ctx.lineTo(pb.sx, pb.sy)
          ctx.lineWidth = lerp(0.85, 1.35, depthT)
          ctx.strokeStyle =
            pa.isKey && pb.isKey
              ? `rgba(230, 213, 184, ${lerp(0.55, 0.92, depthT)})`
              : `rgba(125, 211, 252, ${lerp(0.38, 0.85, depthT)})`
          ctx.stroke()
        }

        // Draw key structural vertex control points
        for (let i = 0; i < tv.length; i++) {
          const pt = tv[i]
          if (!pt.isKey || pt.tz < -0.55) continue
          const depthT = clamp01((pt.tz + 1.1) / 2.2)
          ctx.beginPath()
          ctx.arc(pt.sx, pt.sy, lerp(1.1, 2.2, depthT), 0, TAU)
          ctx.fillStyle =
            i % 3 === 0
              ? `rgba(230, 213, 184, ${lerp(0.4, 0.95, depthT)})`
              : `rgba(56, 189, 248, ${lerp(0.35, 0.85, depthT)})`
          ctx.fill()
        }
      } else {
        // ====================================================================
        // MODE 1 (NORMALS / BOUNDS) & MODE 2 (PBR & PRODUCTION)
        // Z-sorted Painter's Algorithm Solid Rendering
        // ====================================================================
        const drawList = []
        for (let i = 0; i < faces.length; i++) {
          const f = faces[i]
          const p0 = tv[f.indices[0]]
          const p1 = tv[f.indices[1]]
          const p2 = tv[f.indices[2]]

          const ux = p1.tx - p0.tx
          const uy = p1.ty - p0.ty
          const uz = p1.tz - p0.tz
          const vx = p2.tx - p0.tx
          const vy = p2.ty - p0.ty
          const vz = p2.tz - p0.tz

          let nx = uy * vz - uz * vy
          let ny = uz * vx - ux * vz
          let nz = ux * vy - uy * vx
          const len = Math.hypot(nx, ny, nz)
          if (len < 1e-7) continue
          nx /= len
          ny /= len
          nz /= len

          if (f.doubleSided && nz < 0) {
            nx = -nx
            ny = -ny
            nz = -nz
          } else if (!f.doubleSided && nz < -0.02) {
            continue
          }

          let avgZ = 0
          for (let k = 0; k < f.indices.length; k++) {
            avgZ += tv[f.indices[k]].tz
          }
          avgZ /= f.indices.length

          drawList.push({
            f,
            nx,
            ny,
            nz,
            avgZ,
          })
        }

        drawList.sort((a, b) => a.avgZ - b.avgZ)

        for (let i = 0; i < drawList.length; i++) {
          const { f, nx, ny, nz } = drawList[i]

          let r, g, b
          if (s.mode === 1) {
            // Mode 1: Authentic Tangent/View-Space RGB Normal Map Shading
            const nr = clamp01(nx * 0.5 + 0.5)
            const ng = clamp01(ny * 0.5 + 0.5)
            const nb = clamp01(nz * 0.45 + 0.55)
            // Subtle directional shading to preserve clear 3D edge readability
            const shade = 0.78 + 0.22 * clamp01(nx * LIGHT_KEY[0] + ny * LIGHT_KEY[1] + nz * LIGHT_KEY[2])
            r = Math.round((24 + nr * 218) * shade)
            g = Math.round((28 + ng * 212) * shade)
            b = Math.round((55 + nb * 200) * shade)
          } else {
            // Mode 2: PBR Metallic / Anodized Material Response
            const mat = MATERIALS[f.material] || MATERIALS.titanium
            const nDotK = Math.max(0, nx * LIGHT_KEY[0] + ny * LIGHT_KEY[1] + nz * LIGHT_KEY[2])
            const nDotR = Math.max(0, nx * LIGHT_RIM[0] + ny * LIGHT_RIM[1] + nz * LIGHT_RIM[2])
            const nDotB = Math.max(0, nx * LIGHT_BOUNCE[0] + ny * LIGHT_BOUNCE[1] + nz * LIGHT_BOUNCE[2])

            // Half-vector Blinn-Phong specular for key light
            const hx = normalize3(LIGHT_KEY[0] + VIEW_DIR[0], LIGHT_KEY[1] + VIEW_DIR[1], LIGHT_KEY[2] + VIEW_DIR[2])
            const nDotH = Math.max(0, nx * hx[0] + ny * hx[1] + nz * hx[2])
            const spec = Math.pow(nDotH, mat.shininess) * mat.specPower

            // Fresnel rim reflection (view direction = +Z)
            const fresnel = Math.pow(clamp01(1 - Math.abs(nz)), 2.4) * 0.42

            r = Math.min(
              255,
              Math.round(
                mat.ambient[0] +
                  mat.base[0] * (nDotK * 0.92 + nDotB * 0.16) +
                  mat.specular[0] * spec +
                  168 * nDotR * 0.32 +
                  210 * fresnel * 0.25
              )
            )
            g = Math.min(
              255,
              Math.round(
                mat.ambient[1] +
                  mat.base[1] * (nDotK * 0.92 + nDotB * 0.14) +
                  mat.specular[1] * spec +
                  85 * nDotR * 0.22 +
                  195 * fresnel * 0.25
              )
            )
            b = Math.min(
              255,
              Math.round(
                mat.ambient[2] +
                  mat.base[2] * (nDotK * 0.95 + nDotB * 0.12) +
                  mat.specular[2] * spec +
                  247 * nDotR * 0.45 +
                  240 * fresnel * 0.35
              )
            )
          }

          ctx.beginPath()
          const pStart = tv[f.indices[0]]
          ctx.moveTo(pStart.sx, pStart.sy)
          for (let k = 1; k < f.indices.length; k++) {
            const pk = tv[f.indices[k]]
            ctx.lineTo(pk.sx, pk.sy)
          }
          ctx.closePath()

          const fillCol = `rgb(${r}, ${g}, ${b})`
          ctx.fillStyle = fillCol
          ctx.fill()
          // 0.7px matching stroke eliminates sub-pixel polygon seams while giving crisp PBR finish
          ctx.lineWidth = 0.75
          ctx.strokeStyle = s.mode === 1 ? 'rgba(255,255,255,0.16)' : fillCol
          ctx.stroke()
        }

        // Mode 1 Extra Overlays: Synchronous 3D Bounding Box & XYZ Origin Axis Vectors
        if (s.mode === 1) {
          const pCorners = bboxCorners.map(([bx, by, bz]) =>
            transformAndProject(bx, by, bz, m, cx, cy, focal, camDist)
          )

          ctx.save()
          ctx.setLineDash([4, 4])
          ctx.lineWidth = 1
          ctx.strokeStyle = 'rgba(230, 213, 184, 0.48)'
          ctx.beginPath()
          for (let i = 0; i < bboxEdges.length; i++) {
            const [ea, eb] = bboxEdges[i]
            ctx.moveTo(pCorners[ea].sx, pCorners[ea].sy)
            ctx.lineTo(pCorners[eb].sx, pCorners[eb].sy)
          }
          ctx.stroke()
          ctx.restore()

          // Highlight the 8 bounding corner brackets
          ctx.fillStyle = '#e6d5b8'
          for (let i = 0; i < pCorners.length; i++) {
            ctx.fillRect(pCorners[i].sx - 2, pCorners[i].sy - 2, 4, 4)
          }

          // Synchronous Local 3D XYZ Basis Axes extending cleanly from model center
          const origin = transformAndProject(0, 0, 0, m, cx, cy, focal, camDist)
          const axes = [
            { label: 'X', vec: [1.55, 0, 0], color: '#f87171' },
            { label: 'Y', vec: [0, 1.18, 0], color: '#4ade80' },
            { label: 'Z', vec: [0, 0, 1.55], color: '#60a5fa' },
          ]

          for (let a = 0; a < axes.length; a++) {
            const axis = axes[a]
            const tip = transformAndProject(
              axis.vec[0],
              axis.vec[1],
              axis.vec[2],
              m,
              cx,
              cy,
              focal,
              camDist
            )

            ctx.beginPath()
            ctx.moveTo(origin.sx, origin.sy)
            ctx.lineTo(tip.sx, tip.sy)
            ctx.lineWidth = 1.6
            ctx.strokeStyle = axis.color
            ctx.stroke()

            // Arrowhead dot + axis label
            ctx.beginPath()
            ctx.arc(tip.sx, tip.sy, 3.2, 0, TAU)
            ctx.fillStyle = axis.color
            ctx.fill()

            const dx = tip.sx - origin.sx
            const dy = tip.sy - origin.sy
            const dLen = Math.hypot(dx, dy) || 1
            const lx = tip.sx + (dx / dLen) * 11
            const ly = tip.sy + (dy / dLen) * 11
            ctx.font = '700 11px ui-monospace, SFMono-Regular, Menlo, monospace'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillStyle = axis.color
            ctx.fillText(axis.label, lx, ly)
          }
        }
      }
    }

    let rafId = null
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const s = stateRef.current
      const activeWindow = s.isVisible && !document.hidden

      if (activeWindow) {
        let moved = false

        if (!s.isDragging) {
          // Apply rotational inertia decay
          if (Math.abs(s.velX) > 0.0005 || Math.abs(s.velY) > 0.0005) {
            const ry = mat3RotateY(s.velY)
            const rx = mat3RotateX(s.velX)
            s.rotMat = mat3Mul(ry, mat3Mul(rx, s.rotMat))
            const damp = Math.pow(0.92, dt * 60)
            s.velX *= damp
            s.velY *= damp
            moved = true
          } else if (!s.prefersReducedMotion) {
            // Subtle calm turntable idle motion
            s.rotMat = mat3Mul(mat3RotateY(0.32 * dt), s.rotMat)
            moved = true
          }
        }

        if (moved || s.needsDraw) {
          renderFrame()
          s.needsDraw = false
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    // Assign ref and perform initial synchronous size + draw so frame 1 is never empty
    renderFnRef.current = renderFrame
    handleResize()
    rafId = requestAnimationFrame(tick)

    return () => {
      renderFnRef.current = null
      if (rafId) cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
      mql?.removeEventListener?.('change', onMotionChange)
    }
  }, [])

  // Pointer drag interaction for free 360-degree 3D tumbling
  const handlePointerDown = (e) => {
    const s = stateRef.current
    s.isDragging = true
    s.lastPointerX = e.clientX
    s.lastPointerY = e.clientY
    s.velX = 0
    s.velY = 0
    setIsDraggingUI(true)
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e) => {
    const s = stateRef.current
    if (!s.isDragging) return
    const dx = e.clientX - s.lastPointerX
    const dy = e.clientY - s.lastPointerY
    s.lastPointerX = e.clientX
    s.lastPointerY = e.clientY

    const sensitivity = 0.0072
    const rotYDelta = dx * sensitivity
    const rotXDelta = dy * sensitivity

    // Screen-space horizontal drag rotates around world Y; vertical drag rotates around world X
    s.rotMat = mat3Mul(mat3RotateY(rotYDelta), mat3Mul(mat3RotateX(rotXDelta), s.rotMat))
    s.velY = rotYDelta * 0.72
    s.velX = rotXDelta * 0.72
    s.needsDraw = true
  }

  const handlePointerUp = (e) => {
    const s = stateRef.current
    if (!s.isDragging) return
    s.isDragging = false
    setIsDraggingUI(false)
    e.currentTarget.releasePointerCapture?.(e.pointerId)
  }

  const es = language !== 'en'
  const dragHint = es
    ? 'Arrastra para rotar el modelo en 360°'
    : 'Drag to rotate 3D model 360°'
  const resetLabel = es ? 'Restablecer ángulo' : 'Reset angle'

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(20,18,36,0.92)_0%,rgba(7,6,14,0.98)_75%)]"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="img"
        aria-label={
          es
            ? 'Visor 3D interactivo de ensamblaje mecánico de turbina industrial'
            : 'Interactive 3D viewer of an industrial turbine mechanical assembly'
        }
        className={`block h-full w-full touch-none ${
          isDraggingUI ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      />

      {/* Discrete Reset Orientation control */}
      <button
        type="button"
        onClick={handleResetView}
        title={resetLabel}
        aria-label={resetLabel}
        className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-obsidian/75 px-2.5 py-1.5 text-[11px] font-medium text-silver-muted backdrop-blur-md transition-colors hover:border-white/25 hover:text-silver active:scale-95"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">{resetLabel}</span>
      </button>

      {/* Discrete bottom corner interaction hint */}
      <div className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-obsidian/70 px-2.5 py-1.5 text-[11px] font-medium text-silver-muted backdrop-blur-md">
        <Move className="h-3.5 w-3.5 text-synx-champagne" aria-hidden="true" />
        <span>{dragHint}</span>
      </div>
    </div>
  )
}
