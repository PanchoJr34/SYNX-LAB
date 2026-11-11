import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * SwarmCursor — ReactBits Pro Component
 * A liquid swarm of particles that flows after the cursor, curls into eddies
 * and pours around hovered buttons.
 */
export default function SwarmCursor({
  count = 42,
  color = '#E6D5B8',
  secondaryColor = '#A855F7',
  trailLength = 8,
  speed = 0.08,
  radius = 50,
}) {
  const canvasRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) return undefined
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return undefined

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    // Mouse state
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      vx: 0,
      vy: 0,
      active: false,
      hoveredRect: null,
    }

    // Initialize particles
    const particles = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const dist = Math.random() * radius
      particles.push({
        x: mouse.x + Math.cos(angle) * dist,
        y: mouse.y + Math.sin(angle) * dist,
        vx: 0,
        vy: 0,
        size: 1.2 + Math.random() * 2.2,
        mass: 0.7 + Math.random() * 0.9,
        trail: [],
        swirlAngle: angle,
        swirlSpeed: 0.02 + Math.random() * 0.04,
        swirlRadius: 15 + Math.random() * (radius - 15),
        colorRatio: Math.random(),
      })
    }

    const onPointerMove = (e) => {
      mouse.active = true
      const prevX = mouse.targetX
      const prevY = mouse.targetY
      mouse.targetX = e.clientX
      mouse.targetY = e.clientY
      mouse.vx = (e.clientX - prevX) * 0.3
      mouse.vy = (e.clientY - prevY) * 0.3

      // Check if hovering an interactive button or link
      const target = document.elementFromPoint(e.clientX, e.clientY)
      const interactive = target?.closest('button, a, [role="button"], input, select')
      if (interactive) {
        mouse.hoveredRect = interactive.getBoundingClientRect()
      } else {
        mouse.hoveredRect = null
      }
    }

    const onPointerLeave = () => {
      mouse.active = false
      mouse.hoveredRect = null
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', onPointerLeave)

    let animId

    const render = () => {
      animId = requestAnimationFrame(render)
      ctx.clearRect(0, 0, width, height)

      if (!mouse.active) return

      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.25
      mouse.y += (mouse.targetY - mouse.y) * 0.25

      const speedMagnitude = Math.sqrt(mouse.vx * mouse.vx + mouse.vy * mouse.vy)

      particles.forEach((p) => {
        // Swirl orbit around cursor
        p.swirlAngle += p.swirlSpeed
        const orbitX = mouse.x + Math.cos(p.swirlAngle) * p.swirlRadius
        const orbitY = mouse.y + Math.sin(p.swirlAngle) * p.swirlRadius

        // Liquid attraction toward orbit point
        const dx = orbitX - p.x
        const dy = orbitY - p.y
        p.vx += dx * (speed / p.mass)
        p.vy += dy * (speed / p.mass)

        // Fluid eddy curling force (perpendicular swirl) when moving
        if (speedMagnitude > 1.5) {
          const perpX = -mouse.vy * 0.08
          const perpY = mouse.vx * 0.08
          p.vx += perpX / p.mass
          p.vy += perpY / p.mass
        }

        // Friction damping
        p.vx *= 0.86
        p.vy *= 0.86

        // Deflection around hovered buttons: particles pour around the button bounds
        if (mouse.hoveredRect) {
          const r = mouse.hoveredRect
          const padding = 14
          if (
            p.x >= r.left - padding &&
            p.x <= r.right + padding &&
            p.y >= r.top - padding &&
            p.y <= r.bottom + padding
          ) {
            const centerX = r.left + r.width / 2
            const centerY = r.top + r.height / 2
            const pushX = p.x - centerX
            const pushY = p.y - centerY
            const pushDist = Math.sqrt(pushX * pushX + pushY * pushY) || 1
            const force = 3.2
            p.vx += (pushX / pushDist) * force
            p.vy += (pushY / pushDist) * force
          }
        }

        p.x += p.vx
        p.y += p.vy

        // Record history trail
        p.trail.unshift({ x: p.x, y: p.y })
        if (p.trail.length > trailLength) p.trail.pop()

        // Draw particle trail
        if (p.trail.length > 1) {
          ctx.beginPath()
          ctx.moveTo(p.trail[0].x, p.trail[0].y)
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y)
          }
          ctx.strokeStyle =
            p.colorRatio > 0.5
              ? 'rgba(230, 213, 184, 0.22)'
              : 'rgba(168, 85, 247, 0.22)'
          ctx.lineWidth = p.size * 0.7
          ctx.stroke()
        }

        // Draw glowing particle pearl
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle =
          p.colorRatio > 0.5
            ? 'rgba(230, 213, 184, 0.85)'
            : 'rgba(192, 132, 252, 0.85)'
        ctx.shadowColor = p.colorRatio > 0.5 ? color : secondaryColor
        ctx.shadowBlur = 8
        ctx.fill()
        ctx.shadowBlur = 0
      })
    }

    animId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', onPointerLeave)
    }
  }, [count, color, secondaryColor, trailLength, speed, radius, shouldReduceMotion])

  if (shouldReduceMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full select-none"
    />
  )
}
