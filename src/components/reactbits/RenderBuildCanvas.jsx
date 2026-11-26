import { useEffect, useRef, useState, useCallback } from 'react'
import { Move, RotateCcw } from 'lucide-react'
import { MATERIALS, buildFloorGrid, getEngineeringModel } from './mesh3d'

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

function createInitialOrientation(modelId = 'robot-arm') {
  if (modelId === 'lidar-drone') {
    return mat3Mul(mat3RotateX(0.38), mat3Mul(mat3RotateY(-0.62), mat3RotateZ(0.06)))
  }
  if (modelId === 'turbine') {
    return mat3Mul(mat3RotateX(0.46), mat3Mul(mat3RotateY(-0.58), mat3RotateZ(0.12)))
  }
  // Balanced 3/4 silhouette for the 6-DOF industrial robotic arm
  return mat3Mul(mat3RotateX(0.26), mat3Mul(mat3RotateY(-0.46), mat3RotateZ(0.0)))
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
// Lighting Constants
// ============================================================================

const LIGHT_KEY = normalize3(-0.46, 0.72, 0.52)
const LIGHT_RIM = normalize3(0.68, 0.12, -0.72)
const LIGHT_BOUNCE = normalize3(0.18, -0.75, 0.35)
const VIEW_DIR = [0, 0, 1]

export default function RenderBuildCanvas({
  mode = 2,
  modelId = 'robot-arm',
  language = 'es',
}) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const renderFnRef = useRef(null)
  const wakeRef = useRef(null)

  const stateRef = useRef({
    modelId,
    rotMat: createInitialOrientation(modelId),
    velX: 0,
    velY: 0,
    isDragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    mode,
    isVisible: false,
    prefersReducedMotion: false,
    needsDraw: true,
    mesh: null,
    floorGrid: null,
    cssWidth: 600,
    cssHeight: 400,
  })

  const [isDraggingUI, setIsDraggingUI] = useState(false)

  // Keep latest mode synced with ref & request instant redraw
  useEffect(() => {
    stateRef.current.mode = mode
    stateRef.current.needsDraw = true
    renderFnRef.current?.()
  }, [mode])

  // Switch active 3D assembly cleanly and frame at ideal 3/4 orientation
  useEffect(() => {
    const s = stateRef.current
    s.modelId = modelId
    s.mesh = getEngineeringModel(modelId)
    s.floorGrid = buildFloorGrid(s.mesh.floorY)
    s.rotMat = createInitialOrientation(modelId)
    s.velX = 0
    s.velY = 0
    s.needsDraw = true
    renderFnRef.current?.()
  }, [modelId])

  const handleResetView = useCallback(() => {
    const s = stateRef.current
    s.rotMat = createInitialOrientation(s.modelId)
    s.velX = 0
    s.velY = 0
    s.needsDraw = true
    renderFnRef.current?.()
  }, [])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    if (!stateRef.current.mesh) {
      stateRef.current.mesh = getEngineeringModel(stateRef.current.modelId)
      stateRef.current.floorGrid = buildFloorGrid(stateRef.current.mesh.floorY)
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
        wakeRef.current?.()
      },
      { threshold: 0.05 }
    )
    intersectionObserver.observe(container)

    const handleVisibility = () => {
      stateRef.current.needsDraw = true
      wakeRef.current?.()
    }
    document.addEventListener('visibilitychange', handleVisibility)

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
      if (!s.mesh) return

      const w = s.cssWidth
      const h = s.cssHeight
      const cx = w * 0.5
      const cy = h * 0.50
      const minDim = Math.min(w, h)
      const camDist = 4.75
      const focal = minDim * (s.modelId === 'turbine' ? 1.26 : 1.44)

      ctx.clearRect(0, 0, w, h)

      // Atmospheric studio backdrop gradient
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

      const tv = new Array(vertices.length)
      for (let i = 0; i < vertices.length; i++) {
        const v = vertices[i]
        tv[i] = transformAndProject(v.x, v.y, v.z, m, cx, cy, focal, camDist)
        tv[i].isKey = v.isKey
      }

      // 3D perspective floor reference grid in wireframe / physics inspection modes
      if ((s.mode === 0 || s.mode === 1) && s.floorGrid) {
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

      // MODE 0: Wireframe & Structural Topology
      if (s.mode === 0) {
        const frontEdges = new Set()
        const allFaceEdges = []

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

        // Hidden back-face lines (dashed & recessed)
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

        // Slight dark depth fill so foreground mesh reads crisply over back lines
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

        // Front-facing topological edges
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

        // Structural vertex nodes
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
        // MODE 1 (Normals / Bounds) & MODE 2 (PBR & Production)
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

          drawList.push({ f, nx, ny, nz, avgZ })
        }

        drawList.sort((a, b) => a.avgZ - b.avgZ)

        for (let i = 0; i < drawList.length; i++) {
          const { f, nx, ny, nz } = drawList[i]

          let r, g, b
          if (s.mode === 1) {
            const nr = clamp01(nx * 0.5 + 0.5)
            const ng = clamp01(ny * 0.5 + 0.5)
            const nb = clamp01(nz * 0.45 + 0.55)
            const shade =
              0.78 + 0.22 * clamp01(nx * LIGHT_KEY[0] + ny * LIGHT_KEY[1] + nz * LIGHT_KEY[2])
            r = Math.round((24 + nr * 218) * shade)
            g = Math.round((28 + ng * 212) * shade)
            b = Math.round((55 + nb * 200) * shade)
          } else {
            const mat = MATERIALS[f.material] || MATERIALS.titanium
            const nDotK = Math.max(0, nx * LIGHT_KEY[0] + ny * LIGHT_KEY[1] + nz * LIGHT_KEY[2])
            const nDotR = Math.max(0, nx * LIGHT_RIM[0] + ny * LIGHT_RIM[1] + nz * LIGHT_RIM[2])
            const nDotB = Math.max(
              0,
              nx * LIGHT_BOUNCE[0] + ny * LIGHT_BOUNCE[1] + nz * LIGHT_BOUNCE[2]
            )

            const hx = normalize3(
              LIGHT_KEY[0] + VIEW_DIR[0],
              LIGHT_KEY[1] + VIEW_DIR[1],
              LIGHT_KEY[2] + VIEW_DIR[2]
            )
            const nDotH = Math.max(0, nx * hx[0] + ny * hx[1] + nz * hx[2])
            const spec = Math.pow(nDotH, mat.shininess) * mat.specPower
            const fresnel = Math.pow(clamp01(1 - Math.abs(nz)), 2.4) * 0.42
            const emissiveBoost = f.material === 'opticCyan' ? 0.25 : 0

            r = Math.min(
              255,
              Math.round(
                mat.ambient[0] +
                  mat.base[0] * (nDotK * 0.92 + nDotB * 0.16 + emissiveBoost) +
                  mat.specular[0] * spec +
                  168 * nDotR * 0.28 +
                  210 * fresnel * 0.24
              )
            )
            g = Math.min(
              255,
              Math.round(
                mat.ambient[1] +
                  mat.base[1] * (nDotK * 0.92 + nDotB * 0.14 + emissiveBoost) +
                  mat.specular[1] * spec +
                  85 * nDotR * 0.20 +
                  195 * fresnel * 0.24
              )
            )
            b = Math.min(
              255,
              Math.round(
                mat.ambient[2] +
                  mat.base[2] * (nDotK * 0.95 + nDotB * 0.12 + emissiveBoost) +
                  mat.specular[2] * spec +
                  247 * nDotR * 0.42 +
                  240 * fresnel * 0.34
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
          ctx.lineWidth = 0.75
          ctx.strokeStyle = s.mode === 1 ? 'rgba(255,255,255,0.16)' : fillCol
          ctx.stroke()
        }

        // Bounding Box & Synchronized XYZ Local Axis Vectors in Mode 1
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

          ctx.fillStyle = '#e6d5b8'
          for (let i = 0; i < pCorners.length; i++) {
            ctx.fillRect(pCorners[i].sx - 2, pCorners[i].sy - 2, 4, 4)
          }

          const origin = transformAndProject(0, 0, 0, m, cx, cy, focal, camDist)
          const axes = [
            { label: 'X', vec: [1.52, 0, 0], color: '#f87171' },
            { label: 'Y', vec: [0, 1.18, 0], color: '#4ade80' },
            { label: 'Z', vec: [0, 0, 1.52], color: '#60a5fa' },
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

      // Stop the clock while offscreen or hidden; observers wake it again.
      if (!activeWindow) {
        rafId = null
        return
      }

      {
        let moved = false

        if (!s.isDragging) {
          if (Math.abs(s.velX) > 0.0005 || Math.abs(s.velY) > 0.0005) {
            const ry = mat3RotateY(s.velY)
            const rx = mat3RotateX(s.velX)
            s.rotMat = mat3Mul(ry, mat3Mul(rx, s.rotMat))
            const damp = Math.pow(0.92, dt * 60)
            s.velX *= damp
            s.velY *= damp
            moved = true
          } else if (!s.prefersReducedMotion) {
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

    renderFnRef.current = renderFrame
    wakeRef.current = () => {
      if (rafId) return
      lastTime = performance.now()
      rafId = requestAnimationFrame(tick)
    }
    handleResize()
    rafId = requestAnimationFrame(tick)

    return () => {
      renderFnRef.current = null
      wakeRef.current = null
      if (rafId) cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
      mql?.removeEventListener?.('change', onMotionChange)
    }
  }, [])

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

    s.rotMat = mat3Mul(mat3RotateY(rotYDelta), mat3Mul(mat3RotateX(rotXDelta), s.rotMat))
    s.velY = rotYDelta * 0.72
    s.velX = rotXDelta * 0.72
    s.needsDraw = true
    renderFnRef.current?.()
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

  const ariaModelName =
    modelId === 'lidar-drone'
      ? es
        ? 'dron autónomo LiDAR cuadricóptero'
        : 'autonomous LiDAR quadcopter drone'
      : modelId === 'turbine'
        ? es
          ? 'ensamblaje mecánico de turbina axial CNC'
          : 'CNC axial turbine mechanical assembly'
        : es
          ? 'brazo robótico industrial articulado de 6 ejes'
          : '6-axis articulated industrial robotic arm'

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
            ? `Visor 3D interactivo de ${ariaModelName}`
            : `Interactive 3D viewer of ${ariaModelName}`
        }
        className={`block h-full w-full touch-pan-y md:touch-none ${
          isDraggingUI ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      />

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

      <div className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-obsidian/70 px-2.5 py-1.5 text-[11px] font-medium text-silver-muted backdrop-blur-md">
        <Move className="h-3.5 w-3.5 text-synx-champagne" aria-hidden="true" />
        <span>{dragHint}</span>
      </div>
    </div>
  )
}
