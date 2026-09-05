import { useEffect, useRef } from 'react'
import { useAppSettings } from '../context/AppSettings'

const PARTICLE_COUNT = 70
const LINK_DISTANCE = 130

export default function ParticleField() {
  const canvasRef = useRef(null)
  const { isDarkMode } = useAppSettings()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let particles = []
    let animationId
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const cyan = isDarkMode ? '0, 229, 255' : '2, 132, 199'
    const emerald = isDarkMode ? '16, 185, 129' : '5, 150, 105'
    const lineColor = isDarkMode ? '148, 197, 255' : '100, 130, 180'

    const makeParticles = () => {
      const area = width * height
      const count = Math.min(150, Math.round(area / 9000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -Math.random() * 0.4 - 0.1, // Float up
        color: Math.random() > 0.5 ? cyan : emerald,
        blinkRate: Math.random() * 0.002 + 0.001,
        blinkOffset: Math.random() * Math.PI * 2,
        type: Math.random() > 0.7 ? 'plus' : Math.random() > 0.4 ? 'square' : 'circle',
      }))
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      makeParticles()
    }

    const mouse = { x: -1000, y: -1000 }
    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const now = Date.now()

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        
        // Mouse repulsion
        const dxMouse = p.x - mouse.x
        const dyMouse = p.y - mouse.y
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse)
        if (distMouse < 100) {
          const force = (100 - distMouse) / 100
          p.x += (dxMouse / distMouse) * force * 1.5
          p.y += (dyMouse / distMouse) * force * 1.5
        }

        p.x += p.vx
        p.y += p.vy
        
        // Wrap around
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        // Blink effect
        const alpha = (Math.sin(now * p.blinkRate + p.blinkOffset) * 0.5 + 0.5) * 0.6
        ctx.fillStyle = `rgba(${p.color}, ${alpha})`
        ctx.strokeStyle = `rgba(${p.color}, ${alpha})`
        ctx.lineWidth = 1

        if (p.type === 'circle') {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
        } else if (p.type === 'square') {
          ctx.fillRect(p.x - p.size, p.y - p.size, p.size * 2, p.size * 2)
        } else if (p.type === 'plus') {
          ctx.beginPath()
          ctx.moveTo(p.x - p.size * 1.5, p.y)
          ctx.lineTo(p.x + p.size * 1.5, p.y)
          ctx.moveTo(p.x, p.y - p.size * 1.5)
          ctx.lineTo(p.x, p.y + p.size * 1.5)
          ctx.stroke()
        }
      }

      animationId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId)
      } else {
        draw()
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('visibilitychange', handleVisibility)

    }
  }, [isDarkMode])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40" />
}
