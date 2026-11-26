import { useEffect, useRef, useState } from 'react'
import { PLANT_MATERIALS, projectVec, rotateVec, shadeColor } from './canvas3dMath'
import { FLOOR_Y, STATION_META, STATION_ORDER, getPlantSceneAssets } from './plantTwin3d'

const STAGE_BEACON = {
  operational: 'emeraldGlow',
  reported: 'amberGlow',
  assigned: 'cyanGlow',
  repairing: 'amethyst',
  audited: 'emeraldGlow',
}

const STAGE_ACCENT_RGB = {
  operational: [52, 211, 153],
  reported: [251, 191, 36],
  assigned: [56, 189, 248],
  repairing: [168, 85, 247],
  audited: [167, 139, 250],
}

function appendTransformedFaces({
  part,
  offset = [0, 0, 0],
  rotY = 0,
  sinCamY,
  cosCamY,
  sinCamP,
  cosCamP,
  camFocus,
  cx,
  cy,
  focal,
  camDist,
  mode,
  selectedHighlight,
  faceQueue,
  edgeQueue,
}) {
  const { rawVerts, rawFaces, rawEdges } = part
  const worldVerts = new Array(rawVerts.length)
  const screenVerts = new Array(rawVerts.length)
  const cRot = rotY ? Math.cos(rotY) : 1
  const sRot = rotY ? Math.sin(rotY) : 0

  for (let i = 0; i < rawVerts.length; i++) {
    const rv = rawVerts[i]
    let lx = rv[0]
    const ly = rv[1]
    let lz = rv[2]
    if (rotY !== 0) {
      const rx0 = lx * cRot - lz * sRot
      const rz0 = lx * sRot + lz * cRot
      lx = rx0
      lz = rz0
    }
    const wx = lx + offset[0] - camFocus[0]
    const wy = ly + offset[1] - camFocus[1]
    const wz = lz + offset[2] - camFocus[2]
    const camV = rotateVec(wx, wy, wz, sinCamY, cosCamY, sinCamP, cosCamP)
    worldVerts[i] = camV
    screenVerts[i] = projectVec(camV[0], camV[1], camV[2], cx, cy, focal, camDist)
  }

  if (mode === 'scada') {
    for (let i = 0; i < rawEdges.length; i++) {
      const [ia, ib] = rawEdges[i]
      const pa = screenVerts[ia]
      const pb = screenVerts[ib]
      if (!pa || !pb) continue
      const depth = (pa[2] + pb[2]) * 0.5
      edgeQueue.push({ ax: pa[0], ay: pa[1], bx: pb[0], by: pb[1], depth, highlight: selectedHighlight })
    }
  }

  for (let i = 0; i < rawFaces.length; i++) {
    const f = rawFaces[i]
    const idx = f.indices
    const p0 = screenVerts[idx[0]]
    const p1 = screenVerts[idx[1]]
    const p2 = screenVerts[idx[2]]
    if (!p0 || !p1 || !p2) continue

    const v0 = worldVerts[idx[0]]
    const v1 = worldVerts[idx[1]]
    const v2 = worldVerts[idx[2]]
    const ax = v1[0] - v0[0], ay = v1[1] - v0[1], az = v1[2] - v0[2]
    const bx = v2[0] - v0[0], by = v2[1] - v0[1], bz = v2[2] - v0[2]
    let nx = ay * bz - az * by
    let ny = az * bx - ax * bz
    let nz = ax * by - ay * bx
    const len = Math.hypot(nx, ny, nz)
    if (len < 1e-6) continue
    nx /= len
    ny /= len
    nz /= len

    // Perspective backface culling: camera sits at (0, 0, -camDist)
    const cxAvg = (v0[0] + v1[0] + v2[0]) / 3
    const cyAvg = (v0[1] + v1[1] + v2[1]) / 3
    const czAvg = (v0[2] + v1[2] + v2[2]) / 3 + camDist
    if (cxAvg * nx + cyAvg * ny + czAvg * nz >= 0) continue

    const pts = [p0, p1, p2]
    let depthSum = p0[2] + p1[2] + p2[2]
    if (idx.length === 4) {
      const p3 = screenVerts[idx[3]]
      if (!p3) continue
      pts.push(p3)
      depthSum += p3[2]
    }
    const avgDepth = depthSum / idx.length
    const mat = PLANT_MATERIALS[f.matKey] ?? PLANT_MATERIALS.steelMid
    const fill = shadeColor(mat, nx, ny, nz, f.emissive + (selectedHighlight ? 0.14 : 0))

    faceQueue.push({
      pts,
      depth: avgDepth,
      fill,
      emissive: f.emissive,
      alpha: mode === 'scada' ? (f.emissive > 0.25 ? 0.88 : 0.22) : 1,
      strokeColor:
        mode === 'scada'
          ? selectedHighlight
            ? 'rgba(192,132,252,0.72)'
            : 'rgba(148,163,184,0.34)'
          : selectedHighlight
            ? 'rgba(192,132,252,0.38)'
            : 'rgba(10,12,20,0.45)',
    })
  }
}

function drawFloorLine(ctx, x1, y1, z1, x2, y2, z2, helpers) {
  const { sinY, cosY, sinP, cosP, focus, cx, cy, focal, camDist } = helpers
  const r1 = rotateVec(x1 - focus[0], y1 - focus[1], z1 - focus[2], sinY, cosY, sinP, cosP)
  const r2 = rotateVec(x2 - focus[0], y2 - focus[1], z2 - focus[2], sinY, cosY, sinP, cosP)
  const p1 = projectVec(r1[0], r1[1], r1[2], cx, cy, focal, camDist)
  const p2 = projectVec(r2[0], r2[1], r2[2], cx, cy, focal, camDist)
  if (!p1 || !p2) return
  ctx.beginPath()
  ctx.moveTo(p1[0], p1[1])
  ctx.lineTo(p2[0], p2[1])
  ctx.stroke()
}

function drawReticleAndRoutes(ctx, state, time, helpers) {
  const { selectedId, stationStages } = state
  const yFloor = FLOOR_Y - 0.004

  // Subtle industrial bay grid on resin floor
  ctx.lineWidth = 1
  ctx.strokeStyle = 'rgba(148,163,184,0.1)'
  for (let gx = -2.0; gx <= 2.01; gx += 0.5) {
    drawFloorLine(ctx, gx, yFloor, -1.2, gx, yFloor, 1.2, helpers)
  }
  for (let gz = -1.2; gz <= 1.21; gz += 0.4) {
    drawFloorLine(ctx, -2.0, yFloor, gz, 2.0, yFloor, gz, helpers)
  }

  // Painted logistics aisle lines
  ctx.strokeStyle = 'rgba(224,198,138,0.22)'
  ctx.lineWidth = 1.5
  drawFloorLine(ctx, -1.75, yFloor, -0.04, 1.75, yFloor, -0.04, helpers)
  drawFloorLine(ctx, -1.75, yFloor, 0.2, 0.72, yFloor, 0.2, helpers)

  // Highlight reticle around active station
  const activeMeta = STATION_META[selectedId]
  if (activeMeta) {
    const [sx, , sz] = activeMeta.pos
    const halfW = selectedId === 'st-02' ? 0.7 : 0.56
    const halfD = selectedId === 'st-02' ? 0.38 : 0.5
    const stage = stationStages[selectedId] ?? 'operational'
    const rgb = STAGE_ACCENT_RGB[stage] ?? [168, 85, 247]
    const pulse = 0.55 + 0.3 * Math.sin(time * 3.5)
    ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${pulse})`
    ctx.lineWidth = 2
    const cLen = 0.16
    const corners = [
      [sx - halfW, sz - halfD, 1, 1],
      [sx + halfW, sz - halfD, -1, 1],
      [sx + halfW, sz + halfD, -1, -1],
      [sx - halfW, sz + halfD, 1, -1],
    ]
    for (const [cx0, cz0, dx, dz] of corners) {
      drawFloorLine(ctx, cx0, yFloor, cz0, cx0 + dx * cLen, yFloor, cz0, helpers)
      drawFloorLine(ctx, cx0, yFloor, cz0, cx0, yFloor, cz0 + dz * cLen, helpers)
    }
  }

  // Live optical dispatch corridor from Supervisor Desk [-1.38, 0.74] -> corridor -> assigned station
  const dispatchId = STATION_ORDER.find(
    (id) => stationStages[id] === 'assigned' || stationStages[id] === 'repairing',
  )
  if (dispatchId) {
    const target = STATION_META[dispatchId].servicePos
    const waypoints = [
      [-1.38, 0.42],
      [-1.38, 0.08],
      [target[0], 0.08],
      [target[0], target[1]],
    ]
    const isRepairing = stationStages[dispatchId] === 'repairing'
    ctx.strokeStyle = isRepairing ? 'rgba(168,85,247,0.85)' : 'rgba(56,189,248,0.85)'
    ctx.lineWidth = 2.4
    ctx.setLineDash([7, 6])
    ctx.lineDashOffset = -(time * 28)
    for (let i = 0; i < waypoints.length - 1; i++) {
      drawFloorLine(
        ctx,
        waypoints[i][0],
        yFloor - 0.005,
        waypoints[i][1],
        waypoints[i + 1][0],
        yFloor - 0.005,
        waypoints[i + 1][1],
        helpers,
      )
    }
    ctx.setLineDash([])
  }
}

export default function PlantFloorTwinCanvas({
  selectedId,
  stationStages,
  viewMode = 'solid',
  zoomScale = 1,
  cameraResetKey = 0,
  focusSelected = false,
  onSelectStation,
  stageLabels,
  className = '',
}) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const hitboxesRef = useRef([])
  const [hoveredStation, setHoveredStation] = useState(null)

  const stateRef = useRef({
    yaw: -0.62,
    pitch: 0.46,
    velYaw: 0,
    velPitch: 0,
    dragging: false,
    downX: 0,
    downY: 0,
    lastX: 0,
    lastY: 0,
    movedDist: 0,
    zoom: zoomScale,
    targetZoom: zoomScale,
    focus: [0, 0, 0],
    targetFocus: [0, 0, 0],
    selectedId,
    stationStages,
    viewMode,
    time: 0,
    dispatchProgress: new WeakMap(),
    techT: 0,
    lastDispatchId: null,
  })

  useEffect(() => {
    stateRef.current.selectedId = selectedId
    stateRef.current.stationStages = stationStages
    stateRef.current.viewMode = viewMode
    stateRef.current.targetZoom = zoomScale

    if (focusSelected && STATION_META[selectedId]) {
      const [px, , pz] = STATION_META[selectedId].pos
      stateRef.current.targetFocus = [px * 0.55, -0.05, pz * 0.55]
    } else {
      stateRef.current.targetFocus = [0, 0, 0]
    }
  }, [selectedId, stationStages, viewMode, zoomScale, focusSelected])

  useEffect(() => {
    if (cameraResetKey === 0) return
    stateRef.current.yaw = -0.62
    stateRef.current.pitch = 0.46
    stateRef.current.velYaw = 0
    stateRef.current.velPitch = 0
  }, [cameraResetKey])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const assets = getPlantSceneAssets()
    let width = 1
    let height = 1
    let visible = true
    let rafId = 0
    let lastNow = performance.now()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        wake()
      },
      { threshold: 0.04 },
    )
    io.observe(container)

    // Single rAF clock: stops while offscreen or the tab is hidden.
    function wake() {
      if (rafId || !visible || document.hidden) return
      lastNow = performance.now()
      rafId = requestAnimationFrame(tick)
    }
    document.addEventListener('visibilitychange', wake)

    const onPointerDown = (e) => {
      const s = stateRef.current
      s.dragging = true
      s.downX = e.clientX
      s.downY = e.clientY
      s.lastX = e.clientX
      s.lastY = e.clientY
      s.movedDist = 0
      canvas.setPointerCapture(e.pointerId)
    }

    const pickStationAt = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect()
      const x = clientX - rect.left
      const y = clientY - rect.top
      let bestId = null
      let bestDist = Infinity
      for (const box of hitboxesRef.current) {
        if (box.tagRect) {
          const { rx, ry, rw, rh } = box.tagRect
          if (x >= rx && x <= rx + rw && y >= ry && y <= ry + rh) return box.id
        }
        const d = Math.hypot(x - box.x, y - box.y)
        if (d <= box.r && d < bestDist) {
          bestDist = d
          bestId = box.id
        }
      }
      return bestId
    }

    const onPointerMove = (e) => {
      const s = stateRef.current
      if (!s.dragging) {
        setHoveredStation(pickStationAt(e.clientX, e.clientY))
        return
      }
      const dx = e.clientX - s.lastX
      const dy = e.clientY - s.lastY
      s.movedDist += Math.hypot(dx, dy)
      s.lastX = e.clientX
      s.lastY = e.clientY
      s.yaw += dx * 0.0085
      s.pitch = Math.max(0.16, Math.min(1.18, s.pitch + dy * 0.0075))
      s.velYaw = dx * 0.0022
      s.velPitch = dy * 0.0018
    }

    const onPointerUp = (e) => {
      const s = stateRef.current
      if (s.dragging && s.movedDist < 6) {
        const hitId = pickStationAt(e.clientX, e.clientY)
        if (hitId && onSelectStation) onSelectStation(hitId)
      }
      s.dragging = false
    }

    const onPointerLeave = () => {
      stateRef.current.dragging = false
      setHoveredStation(null)
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerLeave)
    canvas.addEventListener('pointerleave', onPointerLeave)

    const tick = (now) => {
      if (!visible || document.hidden) {
        rafId = 0
        return
      }
      rafId = requestAnimationFrame(tick)
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000))
      lastNow = now

      const s = stateRef.current
      if (!reduced) s.time += dt

      if (!s.dragging) {
        s.yaw += s.velYaw
        s.pitch = Math.max(0.16, Math.min(1.18, s.pitch + s.velPitch))
        s.velYaw *= 0.91
        s.velPitch *= 0.91
      }

      // Smoothly interpolate zoom and camera look target
      s.zoom += (s.targetZoom - s.zoom) * Math.min(1, dt * 8)
      s.focus[0] += (s.targetFocus[0] - s.focus[0]) * Math.min(1, dt * 7)
      s.focus[1] += (s.targetFocus[1] - s.focus[1]) * Math.min(1, dt * 7)
      s.focus[2] += (s.targetFocus[2] - s.focus[2]) * Math.min(1, dt * 7)

      ctx.clearRect(0, 0, width, height)

      // Subtle atmospheric backdrop glow inside viewport
      const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.48, 20, width * 0.5, height * 0.5, Math.max(width, height) * 0.68)
      bgGrad.addColorStop(0, 'rgba(139, 92, 246, 0.08)')
      bgGrad.addColorStop(0.55, 'rgba(12, 13, 22, 0.2)')
      bgGrad.addColorStop(1, 'rgba(6, 7, 12, 0.65)')
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, width, height)

      const sinY = Math.sin(s.yaw), cosY = Math.cos(s.yaw)
      const sinP = Math.sin(s.pitch), cosP = Math.cos(s.pitch)
      const camDist = 4.65
      const focal = Math.min(width * 0.96, height * 1.48) * s.zoom
      const cx = width * 0.5
      const cy = height * 0.53

      const common = {
        sinCamY: sinY,
        cosCamY: cosY,
        sinCamP: sinP,
        cosCamP: cosP,
        camFocus: s.focus,
        cx,
        cy,
        focal,
        camDist,
        mode: s.viewMode,
      }

      const faceQueue = []
      const edgeQueue = []

      // 1. Floor slab, supervisor desk, SCADA bus
      appendTransformedFaces({
        ...common,
        part: assets.floor,
        selectedHighlight: false,
        faceQueue,
        edgeQueue,
      })

      // 2. Render all 4 interactive stations + moving parts + live beacons
      for (const id of STATION_ORDER) {
        const meta = STATION_META[id]
        const stage = s.stationStages[id] ?? 'operational'
        const isSelected = id === s.selectedId
        const isStopped = stage === 'reported' || stage === 'assigned'
        const isSlowTest = stage === 'repairing'
        const speedFactor = isStopped ? 0 : isSlowTest ? 0.35 : 1

        appendTransformedFaces({
          ...common,
          part: assets.stations[id].static,
          selectedHighlight: isSelected,
          faceQueue,
          edgeQueue,
        })

        // Station dynamic kinematics
        if (id === 'st-01') {
          const ramLift = isStopped ? -0.34 : -0.34 - Math.abs(Math.sin(s.time * 2.6 * speedFactor)) * 0.14
          appendTransformedFaces({
            ...common,
            part: assets.stations[id].dynamic,
            offset: [meta.pos[0], FLOOR_Y + ramLift, meta.pos[2]],
            selectedHighlight: isSelected,
            faceQueue,
            edgeQueue,
          })
        } else if (id === 'st-02') {
          for (let boxIdx = 0; boxIdx < 3; boxIdx++) {
            const frozenPhase = boxIdx / 3
            const phase = isStopped
              ? frozenPhase
              : ((s.time * 0.24 * speedFactor + frozenPhase) % 1 + 1) % 1
            const bx = meta.pos[0] - 0.46 + phase * 0.92
            appendTransformedFaces({
              ...common,
              part: assets.stations[id].dynamic,
              offset: [bx, 0, meta.pos[2]],
              selectedHighlight: isSelected,
              faceQueue,
              edgeQueue,
            })
          }
        } else if (id === 'st-03') {
          const rotorAngle = isStopped ? 0.4 : s.time * 4.4 * speedFactor
          appendTransformedFaces({
            ...common,
            part: assets.stations[id].dynamic,
            offset: [meta.pos[0], FLOOR_Y - 0.74, meta.pos[2]],
            rotY: rotorAngle,
            selectedHighlight: isSelected,
            faceQueue,
            edgeQueue,
          })
        } else if (id === 'st-04') {
          const scanActive = stage === 'repairing' || stage === 'audited' || (stage === 'operational' && Math.sin(s.time * 1.4) > 0)
          if (scanActive) {
            const sweepY = FLOOR_Y - 0.28 - Math.sin(s.time * 3.8) * 0.18
            appendTransformedFaces({
              ...common,
              part: assets.stations[id].dynamic,
              offset: [meta.pos[0] - 0.16, sweepY, meta.pos[2]],
              selectedHighlight: true,
              faceQueue,
              edgeQueue,
            })
          }
        }

        // Dynamic beacon pylon for station status (flashes amber/rose if reported)
        let beaconKey = STAGE_BEACON[stage] ?? 'emeraldGlow'
        if (stage === 'reported' && Math.sin(s.time * 7) < 0) {
          beaconKey = 'roseGlow'
        }
        appendTransformedFaces({
          ...common,
          part: assets.beacons[beaconKey],
          offset: meta.beaconPos,
          selectedHighlight: isSelected,
          faceQueue,
          edgeQueue,
        })
      }

      // 3. Dispatch autonomous service cart along corridor when any station is assigned/repairing
      const dispatchId = STATION_ORDER.find(
        (id) => s.stationStages[id] === 'assigned' || s.stationStages[id] === 'repairing',
      )
      if (dispatchId) {
        if (s.lastDispatchId !== dispatchId) {
          s.lastDispatchId = dispatchId
          s.techT = 0.05
        }
        const targetPos = STATION_META[dispatchId].servicePos
        const targetGoal = s.stationStages[dispatchId] === 'repairing' ? 1 : 0.78
        s.techT += (targetGoal - s.techT) * Math.min(1, dt * 1.8)
        // Two-segment aisle interpolation: [-1.38, 0.74] -> corridor [-1.38, 0.08] -> [targetX, 0.08] -> [targetX, targetZ]
        let cxCart = targetPos[0]
        let czCart = targetPos[1]
        if (s.techT < 0.25) {
          const u = s.techT / 0.25
          cxCart = -1.38
          czCart = 0.42 + (0.08 - 0.42) * u
        } else if (s.techT < 0.75) {
          const u = (s.techT - 0.25) / 0.5
          cxCart = -1.38 + (targetPos[0] - -1.38) * u
          czCart = 0.08
        } else {
          const u = (s.techT - 0.75) / 0.25
          cxCart = targetPos[0]
          czCart = 0.08 + (targetPos[1] - 0.08) * u
        }
        appendTransformedFaces({
          ...common,
          part: assets.techCart,
          offset: [cxCart, 0, czCart],
          selectedHighlight: true,
          faceQueue,
          edgeQueue,
        })
      } else {
        s.lastDispatchId = null
        s.techT = 0
      }

      // Draw floor optical grid, reticles & technician dispatch path behind objects
      drawReticleAndRoutes(
        ctx,
        { selectedId: s.selectedId, stationStages: s.stationStages },
        s.time,
        { sinY, cosY, sinP, cosP, focus: s.focus, cx, cy, focal, camDist },
      )

      // Painter's algorithm sort far-to-near
      faceQueue.sort((a, b) => b.depth - a.depth)

      for (let i = 0; i < faceQueue.length; i++) {
        const f = faceQueue[i]
        const pts = f.pts
        ctx.beginPath()
        ctx.moveTo(pts[0][0], pts[0][1])
        for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1])
        ctx.closePath()
        ctx.globalAlpha = f.alpha
        ctx.fillStyle = f.fill
        ctx.fill()
        ctx.strokeStyle = f.strokeColor
        ctx.lineWidth = s.viewMode === 'scada' ? 1.15 : 0.75
        ctx.stroke()
      }
      ctx.globalAlpha = 1

      if (s.viewMode === 'scada') {
        edgeQueue.sort((a, b) => b.depth - a.depth)
        for (let i = 0; i < edgeQueue.length; i++) {
          const e = edgeQueue[i]
          ctx.beginPath()
          ctx.moveTo(e.ax, e.ay)
          ctx.lineTo(e.bx, e.by)
          ctx.strokeStyle = e.highlight ? 'rgba(192,132,252,0.5)' : 'rgba(56,189,248,0.22)'
          ctx.lineWidth = e.highlight ? 1.2 : 0.8
          ctx.stroke()
        }
      }

      // Compute 3D projected hitboxes and render crisp HUD callout tags per station
      const nextHits = []
      ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace'
      ctx.textBaseline = 'middle'

      for (const id of STATION_ORDER) {
        const meta = STATION_META[id]
        const hx = meta.pos[0] + meta.hitOffset[0] - s.focus[0]
        const hy = FLOOR_Y - 0.25 + meta.hitOffset[1] - s.focus[1]
        const hz = meta.pos[2] + meta.hitOffset[2] - s.focus[2]
        const rHit = rotateVec(hx, hy, hz, sinY, cosY, sinP, cosP)
        const pHit = projectVec(rHit[0], rHit[1], rHit[2], cx, cy, focal, camDist)

        // Pin tag slightly above top beacon
        const tx = meta.beaconPos[0] - s.focus[0]
        const ty = meta.beaconPos[1] - 0.34 - s.focus[1]
        const tz = meta.beaconPos[2] - s.focus[2]
        const rTag = rotateVec(tx, ty, tz, sinY, cosY, sinP, cosP)
        const pTag = projectVec(rTag[0], rTag[1], rTag[2], cx, cy, focal, camDist)

        let tagRect = null
        if (pTag && pTag[0] > 32 && pTag[0] < width - 32 && pTag[1] > 18 && pTag[1] < height - 18) {
          const stage = s.stationStages[id] ?? 'operational'
          const isSel = id === s.selectedId
          const rgb = STAGE_ACCENT_RGB[stage] ?? [168, 85, 247]
          const stageTag = stageLabels?.[stage] ?? stage.toUpperCase()
          const label = `${meta.code} · ${stageTag}`
          const textW = ctx.measureText(label).width
          const padX = 8
          const chipW = textW + padX * 2 + 10
          const chipH = 20
          const rx = Math.round(pTag[0] - chipW * 0.5)
          const ry = Math.round(pTag[1] - chipH * 0.5)
          tagRect = { rx, ry, rw: chipW, rh: chipH }

          ctx.fillStyle = isSel ? 'rgba(20, 14, 38, 0.92)' : 'rgba(9, 10, 18, 0.82)'
          ctx.strokeStyle = isSel ? `rgb(${rgb[0]},${rgb[1]},${rgb[2]})` : `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.45)`
          ctx.lineWidth = isSel ? 1.4 : 1
          ctx.beginPath()
          ctx.roundRect(rx, ry, chipW, chipH, 5)
          ctx.fill()
          ctx.stroke()

          // Status square indicator
          ctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`
          ctx.fillRect(rx + 6, ry + 7, 6, 6)

          ctx.fillStyle = isSel ? '#ffffff' : '#d4d4d8'
          ctx.fillText(label, rx + 16, ry + chipH * 0.5 + 0.5)
        }
        if (pHit) {
          nextHits.push({
            id,
            x: pHit[0],
            y: pHit[1],
            r: Math.max(40, Math.min(70, (focal / pHit[2]) * 0.45)),
            tagRect,
          })
        }
      }
      hitboxesRef.current = nextHits
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('visibilitychange', wake)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerLeave)
      canvas.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [onSelectStation, stageLabels])

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-label="Gemelo digital 3D interactivo de planta industrial"
        className={`block h-full w-full touch-pan-y md:touch-none ${
          hoveredStation ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
        }`}
      />
    </div>
  )
}
