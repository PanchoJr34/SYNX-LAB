import { useEffect, useRef } from 'react'
import { cn } from '../../lib/cn'

function parseHexColor(input, fallback) {
  if (typeof input !== 'string') return fallback
  let clean = input.replace('#', '').trim()
  if (clean.length === 3) {
    clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2]
  }
  if (clean.length !== 6) return fallback
  const num = parseInt(clean, 16)
  if (Number.isNaN(num)) return fallback
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

const BUCKET_COUNT = 12

export default function DotGrid({
  dotSize = 4,
  gap = 30,
  baseColor = '#3A2F5C',
  activeColor = '#E6D5B8',
  proximity = 160,
  shockRadius = 220,
  shockStrength = 4,
  resistance = 750,
  returnDuration = 1.4,
  className,
}) {
  const canvasRef = useRef(null)
  const rafIdRef = useRef(null)
  const lastTimeRef = useRef(0)
  const gridRef = useRef({
    width: 0,
    height: 0,
    count: 0,
    x0: null,
    y0: null,
    x: null,
    y: null,
    vx: null,
    vy: null,
    bucket: null,
  })
  const illuminatedIndicesRef = useRef(new Uint32Array(512))
  const shockwavesRef = useRef([])
  const pointerRef = useRef({
    active: false,
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    speed: 0,
    lastX: -9999,
    lastY: -9999,
    lastTime: 0,
    movedThisFrame: false,
  })
  const propsRef = useRef({
    dotSize,
    gap,
    baseColor,
    activeColor,
    proximity,
    shockRadius,
    shockStrength,
    resistance,
    returnDuration,
  })

  propsRef.current = {
    dotSize,
    gap,
    baseColor,
    activeColor,
    proximity,
    shockRadius,
    shockStrength,
    resistance,
    returnDuration,
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const hoverQuery = window.matchMedia('(hover: none)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    let isTouch = hoverQuery.matches
    let isReducedMotion = motionQuery.matches
    let isIntersecting = true
    let isPageHidden = document.hidden

    let palette = []
    const buildPalette = () => {
      const p = propsRef.current
      const baseRgb = parseHexColor(p.baseColor, [42, 36, 64])
      const activeRgb = parseHexColor(p.activeColor, [230, 213, 184])
      const colors = []
      for (let i = 0; i <= BUCKET_COUNT; i++) {
        const t = i / BUCKET_COUNT
        const r = Math.round(baseRgb[0] + (activeRgb[0] - baseRgb[0]) * t)
        const g = Math.round(baseRgb[1] + (activeRgb[1] - baseRgb[1]) * t)
        const b = Math.round(baseRgb[2] + (activeRgb[2] - baseRgb[2]) * t)
        colors.push(`rgb(${r},${g},${b})`)
      }
      palette = colors
    }
    buildPalette()

    const buildGrid = (w, h) => {
      const p = propsRef.current
      const g = Math.max(p.gap, 8)
      const cols = Math.max(Math.floor(w / g), 1)
      const rows = Math.max(Math.floor(h / g), 1)
      const count = cols * rows

      const startX = (w - (cols - 1) * g) / 2
      const startY = (h - (rows - 1) * g) / 2

      const x0 = new Float32Array(count)
      const y0 = new Float32Array(count)
      const x = new Float32Array(count)
      const y = new Float32Array(count)
      const vx = new Float32Array(count)
      const vy = new Float32Array(count)
      const bucket = new Uint8Array(count)

      let idx = 0
      for (let r = 0; r < rows; r++) {
        const cy = startY + r * g
        for (let c = 0; c < cols; c++) {
          x0[idx] = startX + c * g
          y0[idx] = cy
          idx++
        }
      }

      gridRef.current = {
        width: w,
        height: h,
        count,
        x0,
        y0,
        x,
        y,
        vx,
        vy,
        bucket,
      }

      if (illuminatedIndicesRef.current.length < count) {
        illuminatedIndicesRef.current = new Uint32Array(count)
      }
    }

    const renderStatic = () => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const { width, height, count, x0, y0 } = gridRef.current
      if (width <= 0 || height <= 0 || count <= 0 || !x0) return

      ctx.clearRect(0, 0, width, height)
      const radius = Math.max(propsRef.current.dotSize / 2, 0.5)

      ctx.fillStyle = palette[0] || propsRef.current.baseColor
      ctx.beginPath()
      for (let i = 0; i < count; i++) {
        const px = x0[i]
        const py = y0[i]
        ctx.moveTo(px + radius, py)
        ctx.arc(px, py, radius, 0, Math.PI * 2)
      }
      ctx.fill()
    }

    const renderCanvas = (illuminatedCount) => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const { width, height, count, x0, y0, x, y, bucket } = gridRef.current
      if (width <= 0 || height <= 0 || count <= 0 || !x0) return

      ctx.clearRect(0, 0, width, height)
      const radius = Math.max(propsRef.current.dotSize / 2, 0.5)
      const illuminatedIndices = illuminatedIndicesRef.current

      ctx.fillStyle = palette[0]
      ctx.beginPath()
      for (let i = 0; i < count; i++) {
        if (bucket[i] === 0) {
          const px = x0[i] + x[i]
          const py = y0[i] + y[i]
          ctx.moveTo(px + radius, py)
          ctx.arc(px, py, radius, 0, Math.PI * 2)
        }
      }
      ctx.fill()

      if (illuminatedCount > 0) {
        for (let b = 1; b <= BUCKET_COUNT; b++) {
          let hasDots = false
          for (let j = 0; j < illuminatedCount; j++) {
            const i = illuminatedIndices[j]
            if (bucket[i] === b) {
              if (!hasDots) {
                ctx.fillStyle = palette[b]
                ctx.beginPath()
                hasDots = true
              }
              const px = x0[i] + x[i]
              const py = y0[i] + y[i]
              ctx.moveTo(px + radius, py)
              ctx.arc(px, py, radius, 0, Math.PI * 2)
            }
          }
          if (hasDots) {
            ctx.fill()
          }
        }
      }
    }

    const wakeLoop = () => {
      if (isTouch || isReducedMotion || !isIntersecting || isPageHidden) return
      if (rafIdRef.current === null) {
        lastTimeRef.current = performance.now()
        rafIdRef.current = requestAnimationFrame(tick)
      }
    }

    const tick = (now) => {
      rafIdRef.current = null

      if (isTouch || isReducedMotion || !isIntersecting || isPageHidden) return

      const dt = Math.min(Math.max((now - lastTimeRef.current) / 1000, 0.001), 0.033)
      lastTimeRef.current = now

      const p = propsRef.current
      const safeReturn = Math.max(p.returnDuration, 0.2)
      const omega = (2 * Math.PI) / safeReturn
      const k = omega * omega
      const c = Math.max(p.resistance / 100, 1.0) / safeReturn

      const shockwaves = shockwavesRef.current
      for (let s = 0; s < shockwaves.length; s++) {
        shockwaves[s].radius += shockwaves[s].speed * dt
      }
      shockwavesRef.current = shockwaves.filter(
        (sw) => sw.radius - sw.waveWidth < sw.maxRadius
      )
      const hasActiveShockwaves = shockwavesRef.current.length > 0

      const pointer = pointerRef.current
      if (!pointer.movedThisFrame && pointer.speed > 0) {
        pointer.speed *= Math.exp(-14 * dt)
        pointer.vx *= Math.exp(-14 * dt)
        pointer.vy *= Math.exp(-14 * dt)
        if (pointer.speed < 1) {
          pointer.speed = 0
          pointer.vx = 0
          pointer.vy = 0
        }
      }
      const pointerSpeed = pointer.speed
      const pointerMoved = pointer.movedThisFrame
      pointer.movedThisFrame = false

      const prox = p.proximity
      const proxSq = prox * prox
      const dotCount = gridRef.current.count
      const { x0, y0, x, y, vx, vy, bucket } = gridRef.current
      const illuminatedIndices = illuminatedIndicesRef.current

      let anyDotDisplaced = false
      let illuminatedCount = 0

      for (let i = 0; i < dotCount; i++) {
        const curX = x0[i] + x[i]
        const curY = y0[i] + y[i]

        let dotIlluminated = false
        if (pointer.active) {
          const pdx = curX - pointer.x
          const pdy = curY - pointer.y
          const pDistSq = pdx * pdx + pdy * pdy

          if (pDistSq < proxSq) {
            dotIlluminated = true
            const pDist = Math.sqrt(pDistSq)
            const t = 1 - pDist / prox
            const easedT = t * t
            const b = Math.min(BUCKET_COUNT, Math.max(1, Math.round(easedT * BUCKET_COUNT)))
            bucket[i] = b
            illuminatedIndices[illuminatedCount++] = i

            if (pointerSpeed > 5) {
              const nx = pdx / Math.max(pDist, 0.5)
              const ny = pdy / Math.max(pDist, 0.5)
              const pushForce = Math.min(pointerSpeed * 0.18, 180) * easedT
              vx[i] += nx * pushForce * dt * 25
              vy[i] += ny * pushForce * dt * 25
            }
          }
        }

        if (!dotIlluminated && bucket[i] !== 0) {
          bucket[i] = 0
        }

        if (hasActiveShockwaves) {
          for (let s = 0; s < shockwavesRef.current.length; s++) {
            const sw = shockwavesRef.current[s]
            const sdx = curX - sw.x
            const sdy = curY - sw.y
            const sDist = Math.hypot(sdx, sdy)
            if (sDist < sw.maxRadius) {
              const waveDelta = Math.abs(sDist - sw.radius)
              if (waveDelta < sw.waveWidth) {
                const waveNorm = 1 - waveDelta / sw.waveWidth
                const distNorm = 1 - sDist / sw.maxRadius
                const push = sw.strength * 260 * distNorm * waveNorm * dt
                const snx = sdx / Math.max(sDist, 0.5)
                const sny = sdy / Math.max(sDist, 0.5)
                vx[i] += snx * push
                vy[i] += sny * push
              }
            }
          }
        }

        const curDx = x[i]
        const curDy = y[i]
        const curVx = vx[i]
        const curVy = vy[i]

        if (curDx !== 0 || curDy !== 0 || curVx !== 0 || curVy !== 0) {
          const ax = -k * curDx - c * curVx
          const ay = -k * curDy - c * curVy

          const nextVx = curVx + ax * dt
          const nextVy = curVy + ay * dt
          const nextDx = curDx + nextVx * dt
          const nextDy = curDy + nextVy * dt

          if (
            Math.abs(nextDx) < 0.02 &&
            Math.abs(nextDy) < 0.02 &&
            Math.abs(nextVx) < 0.02 &&
            Math.abs(nextVy) < 0.02
          ) {
            x[i] = 0
            y[i] = 0
            vx[i] = 0
            vy[i] = 0
          } else {
            x[i] = nextDx
            y[i] = nextDy
            vx[i] = nextVx
            vy[i] = nextVy
            anyDotDisplaced = true
          }
        }
      }

      renderCanvas(illuminatedCount)

      const shouldSleep =
        !anyDotDisplaced &&
        !hasActiveShockwaves &&
        !pointerMoved &&
        pointerSpeed === 0

      if (!shouldSleep) {
        rafIdRef.current = requestAnimationFrame(tick)
      }
    }

    const updateSize = (w, h) => {
      const nextW = Math.max(Math.round(w), 0)
      const nextH = Math.max(Math.round(h), 0)
      if (nextW === 0 || nextH === 0) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(nextW * dpr)
      canvas.height = Math.round(nextH * dpr)
      canvas.style.width = `${nextW}px`
      canvas.style.height = `${nextH}px`

      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }

      buildGrid(nextW, nextH)

      if (isTouch || isReducedMotion) {
        renderStatic()
      } else {
        renderCanvas(0)
        wakeLoop()
      }
    }

    const handlePointerMove = (e) => {
      if (isTouch || isReducedMotion) return
      const rect = canvas.getBoundingClientRect()
      const px = e.clientX - rect.left
      const py = e.clientY - rect.top

      const margin = propsRef.current.proximity + 40
      const isInside =
        px >= -margin &&
        px <= rect.width + margin &&
        py >= -margin &&
        py <= rect.height + margin

      const pointer = pointerRef.current
      if (isInside) {
        const now = performance.now()
        const dt = pointer.lastTime > 0 ? (now - pointer.lastTime) / 1000 : 0.016

        if (dt > 0.002) {
          if (pointer.lastX > -9000) {
            const rawVx = (px - pointer.lastX) / dt
            const rawVy = (py - pointer.lastY) / dt
            pointer.vx = pointer.vx * 0.3 + rawVx * 0.7
            pointer.vy = pointer.vy * 0.3 + rawVy * 0.7
            pointer.speed = Math.hypot(pointer.vx, pointer.vy)
          }
          pointer.lastX = px
          pointer.lastY = py
          pointer.lastTime = now
        }

        pointer.x = px
        pointer.y = py
        pointer.active = true
        pointer.movedThisFrame = true
        wakeLoop()
      } else if (pointer.active) {
        pointer.active = false
        pointer.lastX = -9999
        pointer.lastY = -9999
        pointer.speed = 0
        pointer.vx = 0
        pointer.vy = 0
        wakeLoop()
      }
    }

    const handlePointerDown = (e) => {
      if (isTouch || isReducedMotion) return
      const rect = canvas.getBoundingClientRect()
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        shockwavesRef.current.push({
          x,
          y,
          radius: 0,
          maxRadius: propsRef.current.shockRadius,
          strength: propsRef.current.shockStrength,
          speed: 460,
          waveWidth: 36,
        })
        wakeLoop()
      }
    }

    const handlePointerLeave = () => {
      const pointer = pointerRef.current
      if (pointer.active) {
        pointer.active = false
        pointer.lastX = -9999
        pointer.lastY = -9999
        pointer.speed = 0
        pointer.vx = 0
        pointer.vy = 0
        wakeLoop()
      }
    }

    const handleVisibilityChange = () => {
      isPageHidden = document.hidden
      if (isPageHidden) {
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current)
          rafIdRef.current = null
        }
      } else if (isIntersecting) {
        wakeLoop()
      }
    }

    const handleMotionChange = (e) => {
      isReducedMotion = e.matches
      if (isReducedMotion) {
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current)
          rafIdRef.current = null
        }
        renderStatic()
      } else {
        wakeLoop()
      }
    }

    const handleHoverChange = (e) => {
      isTouch = e.matches
      if (isTouch) {
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current)
          rafIdRef.current = null
        }
        renderStatic()
      } else {
        wakeLoop()
      }
    }

    const targetElement = canvas.parentElement || canvas
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries[0]) return
      const { width, height } = entries[0].contentRect
      updateSize(width, height)
    })
    resizeObserver.observe(targetElement)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          isIntersecting = entries[0].isIntersecting
          if (isIntersecting) {
            wakeLoop()
          } else if (rafIdRef.current !== null) {
            cancelAnimationFrame(rafIdRef.current)
            rafIdRef.current = null
          }
        }
      },
      { threshold: 0 }
    )
    intersectionObserver.observe(targetElement)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)

    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', handleMotionChange)
    } else if (motionQuery.addListener) {
      motionQuery.addListener(handleMotionChange)
    }

    if (hoverQuery.addEventListener) {
      hoverQuery.addEventListener('change', handleHoverChange)
    } else if (hoverQuery.addListener) {
      hoverQuery.addListener(handleHoverChange)
    }

    const initialRect = targetElement.getBoundingClientRect()
    if (initialRect.width > 0 && initialRect.height > 0) {
      updateSize(initialRect.width, initialRect.height)
    }

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)

      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', handleMotionChange)
      } else if (motionQuery.removeListener) {
        motionQuery.removeListener(handleMotionChange)
      }

      if (hoverQuery.removeEventListener) {
        hoverQuery.removeEventListener('change', handleHoverChange)
      } else if (hoverQuery.removeListener) {
        hoverQuery.removeListener(handleHoverChange)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn('absolute inset-0 pointer-events-none', className)}
    />
  )
}
