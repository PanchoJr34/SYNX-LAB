import { useCallback, useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

/**
 * DappledLight — ReactBits Pro Background
 * Sunlight/moonlight falling through swaying leaves onto a wall.
 *
 * Simulates a window beam cast at an angle with branch structures,
 * leaf shadows, dynamic wind sway, mouse breeze interaction, and grain.
 */
export default function DappledLight({
  plant = 'ficus',
  placement = 'top-right',
  scale = 1,
  density = 1,
  depth = 0.7,
  softness = 1,
  shadowStrength = 1,
  lightColor = 'auto',
  shadowColor = 'auto',
  backgroundColor = 'transparent',
  window: showWindow = 'auto',
  windowAngle = 28,
  windowSize = 0.52,
  intensity = 0.9,
  bloom = 0.6,
  wind = 0.6,
  windSpeed = 1,
  clouds = 0.25,
  breeze = true,
  grain = 0.25,
  seed = 1,
  intro = true,
  paused = false,
  dpr = 2,
  children,
  className = '',
  style,
}) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isPaused = paused || shouldReduceMotion

  // Interaction & animation refs
  const mouseRef = useRef({ x: 0, y: 0, vx: 0, vy: 0, lastX: 0, lastY: 0 })
  const gustRef = useRef({ strength: 0, decay: 0.95 })
  const introProgressRef = useRef(intro ? 0 : 1)
  const animFrameRef = useRef(null)

  // External imperative API
  const gust = useCallback((strength = 1) => {
    gustRef.current.strength = Math.min(2.5, gustRef.current.strength + strength)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return undefined

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let pixelRatio = Math.min(window.devicePixelRatio || 1, dpr)

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height
      pixelRatio = Math.min(window.devicePixelRatio || 1, dpr)
      canvas.width = Math.floor(width * pixelRatio)
      canvas.height = Math.floor(height * pixelRatio)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(container)
    resize()

    // Deterministic pseudo-random based on seed
    let s = seed
    const pseudoRandom = () => {
      s = (s * 9301 + 49297) % 233280
      return s / 233280
    }

    // Build procedural branch structures for the chosen plant
    const generateBranches = () => {
      s = seed
      const branchCount = Math.round(5 * density)
      const list = []

      for (let b = 0; b < branchCount; b++) {
        const rootProgress = b / Math.max(1, branchCount - 1)
        const length = (0.55 + pseudoRandom() * 0.4) * scale
        const angleBase = (Math.PI * 0.65) + (rootProgress - 0.5) * 0.45
        const leafCount = Math.round((14 + pseudoRandom() * 8) * density)
        const branchLeaves = []

        for (let l = 0; l < leafCount; l++) {
          const t = 0.15 + (l / leafCount) * 0.85
          const side = l % 2 === 0 ? 1 : -1
          const leafLen = (28 + pseudoRandom() * 16) * scale
          const leafWidth = leafLen * (plant === 'olive' ? 0.28 : plant === 'ficus' ? 0.48 : 0.6)
          const angleOffset = (0.6 + pseudoRandom() * 0.3) * side
          branchLeaves.push({
            t,
            leafLen,
            leafWidth,
            angleOffset,
            phase: pseudoRandom() * Math.PI * 2,
            z: 0.3 + pseudoRandom() * 0.7 * depth,
          })
        }

        list.push({
          rootProgress,
          length,
          angleBase,
          curvature: (pseudoRandom() - 0.5) * 0.3,
          leaves: branchLeaves,
          phase: pseudoRandom() * Math.PI * 2,
        })
      }
      return list
    }

    const branches = generateBranches()

    // Mouse tracking for breeze interaction
    const onPointerMove = (e) => {
      if (!breeze) return
      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const vx = x - mouseRef.current.lastX
      const vy = y - mouseRef.current.lastY
      mouseRef.current.x = x
      mouseRef.current.y = y
      mouseRef.current.vx = vx
      mouseRef.current.vy = vy
      mouseRef.current.lastX = x
      mouseRef.current.lastY = y

      // Stir the branches slightly on swift pointer moves
      const speed = Math.sqrt(vx * vx + vy * vy)
      if (speed > 8) {
        gustRef.current.strength = Math.min(1.8, gustRef.current.strength + speed * 0.003)
      }
    }

    const onClick = () => {
      if (breeze) gust(0.8)
    }

    container.addEventListener('pointermove', onPointerMove, { passive: true })
    container.addEventListener('click', onClick)

    // Render loop
    let startTime = performance.now()

    const render = (now) => {
      animFrameRef.current = requestAnimationFrame(render)

      const dt = (now - startTime) / 1000
      startTime = now

      if (!isPaused && introProgressRef.current < 1) {
        introProgressRef.current = Math.min(1, introProgressRef.current + dt * 1.2)
      }

      // Decay gust
      gustRef.current.strength *= gustRef.current.decay

      ctx.save()
      ctx.scale(pixelRatio, pixelRatio)
      ctx.clearRect(0, 0, width, height)

      // Time variables
      const tSec = isPaused ? 1.0 : (now / 1000) * windSpeed
      const breezeAdd = gustRef.current.strength

      // Cloud passing variation
      const cloudDim = 1.0 - Math.sin(tSec * 0.15) * clouds * 0.2

      // 1. Draw Window Light Beam
      const isDark = true
      const effectiveLightColor =
        lightColor === 'auto'
          ? '168, 85, 247' // Soft violet periwinkle matching SYNX palette
          : lightColor

      const windowW = width * windowSize
      const windowH = height * windowSize * 0.95
      const angleRad = (windowAngle * Math.PI) / 180

      ctx.save()
      // Center of the light beam on the wall
      ctx.translate(width * 0.58, height * 0.42)
      ctx.rotate(-angleRad)

      // Soft window illumination background gradient
      const beamGrad = ctx.createRadialGradient(
        0,
        0,
        windowW * 0.1,
        0,
        0,
        windowW * 0.9
      )
      const currentIntensity = intensity * cloudDim * introProgressRef.current
      beamGrad.addColorStop(0, `rgba(${effectiveLightColor}, ${0.55 * currentIntensity})`)
      beamGrad.addColorStop(0.4, `rgba(${effectiveLightColor}, ${0.35 * currentIntensity})`)
      beamGrad.addColorStop(0.7, `rgba(124, 58, 237, ${0.15 * currentIntensity})`)
      beamGrad.addColorStop(1, 'rgba(7, 6, 14, 0)')

      ctx.fillStyle = beamGrad
      ctx.beginPath()
      ctx.ellipse(0, 0, windowW * 0.85, windowH * 0.75, 0, 0, Math.PI * 2)
      ctx.fill()

      // Window Frame Mullions (Window panes structure)
      if (showWindow !== 'off') {
        ctx.strokeStyle = `rgba(7, 6, 14, ${0.75 * shadowStrength})`
        ctx.lineWidth = Math.max(6, 14 * scale)
        ctx.filter = `blur(${Math.max(2, 6 * softness)}px)`

        // Vertical central mullion
        ctx.beginPath()
        ctx.moveTo(0, -windowH * 0.6)
        ctx.lineTo(0, windowH * 0.6)
        ctx.stroke()

        // Horizontal central mullion
        ctx.beginPath()
        ctx.moveTo(-windowW * 0.65, 0)
        ctx.lineTo(windowW * 0.65, 0)
        ctx.stroke()

        ctx.filter = 'none'
      }
      ctx.restore()

      // 2. Draw Swaying Plant Shadows
      // Origin based on placement
      let originX = width * 1.05
      let originY = -height * 0.05
      if (placement === 'top-left') {
        originX = -width * 0.05
        originY = -height * 0.05
      } else if (placement === 'right') {
        originX = width * 1.05
        originY = height * 0.3
      } else if (placement === 'left') {
        originX = -width * 0.05
        originY = height * 0.3
      }

      ctx.save()
      ctx.translate(originX, originY)

      branches.forEach((b, bIdx) => {
        // Natural wind oscillation with breeze gust
        const sway =
          (Math.sin(tSec * 1.2 + b.phase) * 0.06 +
            Math.sin(tSec * 2.3 + b.phase * 1.7) * 0.03) *
          wind +
          breezeAdd * 0.12

        const currentAngle = b.angleBase + sway
        const branchLenPx = b.length * Math.min(width, height) * 0.85

        const endX = Math.cos(currentAngle) * branchLenPx
        const endY = Math.sin(currentAngle) * branchLenPx
        const ctrlX =
          Math.cos(currentAngle - 0.2 + b.curvature) * branchLenPx * 0.55
        const ctrlY =
          Math.sin(currentAngle - 0.2 + b.curvature) * branchLenPx * 0.55

        // Shadow color with depth blur
        const shadowAlpha = (0.75 - bIdx * 0.04) * shadowStrength * introProgressRef.current
        ctx.fillStyle = `rgba(5, 4, 10, ${Math.max(0.2, shadowAlpha)})`
        ctx.strokeStyle = `rgba(5, 4, 10, ${Math.max(0.2, shadowAlpha)})`

        // Draw main branch stem
        ctx.save()
        ctx.filter = `blur(${Math.max(2, 7 * softness * depth)}px)`
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY)
        ctx.lineWidth = Math.max(3, 7 * scale)
        ctx.stroke()

        // Draw leaves along the branch
        b.leaves.forEach((leaf) => {
          // Point along quadratic bezier
          const u = 1 - leaf.t
          const tt = leaf.t * leaf.t
          const uu = u * u
          const lx = uu * 0 + 2 * u * leaf.t * ctrlX + tt * endX
          const ly = uu * 0 + 2 * u * leaf.t * ctrlY + tt * endY

          // Tangent angle
          const tx = 2 * u * (ctrlX - 0) + 2 * leaf.t * (endX - ctrlX)
          const ty = 2 * u * (ctrlY - 0) + 2 * leaf.t * (endY - ctrlY)
          const tangent = Math.atan2(ty, tx)

          // Leaf flutter in the wind
          const leafFlutter =
            Math.sin(tSec * 2.8 + leaf.phase) * 0.12 * wind + breezeAdd * 0.18
          const finalAngle = tangent + leaf.angleOffset + leafFlutter

          ctx.save()
          ctx.translate(lx, ly)
          ctx.rotate(finalAngle)

          // Organic leaf shape
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.bezierCurveTo(
            leaf.leafLen * 0.35,
            -leaf.leafWidth * 0.55,
            leaf.leafLen * 0.75,
            -leaf.leafWidth * 0.45,
            leaf.leafLen,
            0
          )
          ctx.bezierCurveTo(
            leaf.leafLen * 0.75,
            leaf.leafWidth * 0.45,
            leaf.leafLen * 0.35,
            leaf.leafWidth * 0.55,
            0,
            0
          )
          ctx.fill()
          ctx.restore()
        })

        ctx.restore()
      })

      ctx.restore()

      // 3. Optional Film Grain Overlay
      if (grain > 0) {
        ctx.save()
        ctx.globalCompositeOperation = 'overlay'
        ctx.fillStyle = `rgba(255, 255, 255, ${0.03 * grain})`
        for (let g = 0; g < 140; g++) {
          const gx = Math.random() * width
          const gy = Math.random() * height
          ctx.fillRect(gx, gy, 1.5, 1.5)
        }
        ctx.restore()
      }

      ctx.restore()
    }

    animFrameRef.current = requestAnimationFrame(render)

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
      ro.disconnect()
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('click', onClick)
    }
  }, [
    plant,
    placement,
    scale,
    density,
    depth,
    softness,
    shadowStrength,
    lightColor,
    shadowColor,
    backgroundColor,
    showWindow,
    windowAngle,
    windowSize,
    intensity,
    bloom,
    wind,
    windSpeed,
    clouds,
    breeze,
    grain,
    seed,
    intro,
    isPaused,
    dpr,
    gust,
  ])

  return (
    <div
      ref={containerRef}
      className={cn('relative w-full h-full min-h-[320px] overflow-hidden', className)}
      style={style}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      />
      {children && <div className="relative z-10 w-full h-full">{children}</div>}
    </div>
  )
}
