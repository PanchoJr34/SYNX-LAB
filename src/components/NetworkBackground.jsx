import { useEffect, useRef } from 'react'
import { useAppSettings } from '../context/AppSettings'

const LINK_DISTANCE = 130

export default function NetworkBackground() {
  const canvasRef = useRef(null)
  const { isDarkMode } = useAppSettings()

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let nodes = []
    let animationId
    let running = true

    const isMobile = window.innerWidth < 768
    const nodeCount = isMobile ? 10 : 24
    const speed = isMobile ? 0.05 : 0.09
    const mouse = { x: -9999, y: -9999 }

    const nodeColor = isDarkMode ? '0, 229, 255' : '2, 132, 199'
    const lineColor = isDarkMode ? '0, 229, 255' : '8, 47, 73'

    const makeNodes = () => {
      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        r: Math.random() * 1.2 + 0.8,
      }))
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      makeNodes()
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]

        if (!isMobile) {
          const dxm = n.x - mouse.x
          const dym = n.y - mouse.y
          const distm = Math.hypot(dxm, dym)
          if (distm < 90) {
            const force = ((90 - distm) / 90) * 0.4
            n.x += (dxm / (distm || 1)) * force
            n.y += (dym / (distm || 1)) * force
          }
        }

        n.x += n.vx
        n.y += n.vy
        if (n.x < 0) n.x = width
        if (n.x > width) n.x = 0
        if (n.y < 0) n.y = height
        if (n.y > height) n.y = 0

        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j]
          const dx = n.x - q.x
          const dy = n.y - q.y
          const dist = Math.hypot(dx, dy)
          if (dist < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(${lineColor}, ${0.1 * (1 - dist / LINK_DISTANCE)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }
      }

      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${nodeColor}, 0.3)`
        ctx.fill()
      }
    }

    const loop = () => {
      if (!running) return
      drawFrame()
      animationId = requestAnimationFrame(loop)
    }

    resize()

    if (reduceMotion) {
      drawFrame() // one static frame, no animation loop at all
    } else {
      loop()
    }

    window.addEventListener('resize', resize)

    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const handleMouseLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    if (!isMobile && !reduceMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      window.addEventListener('mouseleave', handleMouseLeave)
    }

    const handleVisibility = () => {
      if (reduceMotion) return
      running = !document.hidden
      if (running) loop()
      else cancelAnimationFrame(animationId)
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      running = false
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [isDarkMode])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-[5]" />
}
