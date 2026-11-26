import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export default function DappledLight({ className = '' }) {
  const canvasRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let rafId = 0
    let visible = false
    let t = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      canvas.width = Math.max(1, Math.floor(parent.clientWidth * 0.5))
      canvas.height = Math.max(1, Math.floor(parent.clientHeight * 0.5))
    }

    resize()
    const ro = new ResizeObserver(resize)
    if (canvas.parentElement) ro.observe(canvas.parentElement)

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !rafId) rafId = requestAnimationFrame(draw)
      },
      { threshold: 0.05 }
    )
    io.observe(canvas)

    const draw = () => {
      if (!visible || document.hidden) {
        rafId = 0
        return
      }
      rafId = requestAnimationFrame(draw)

      if (!shouldReduceMotion) t += 0.008
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const blobs = [
        {
          x: w * (0.28 + Math.sin(t * 0.9) * 0.12),
          y: h * (0.35 + Math.cos(t * 0.7) * 0.1),
          r: Math.max(w, h) * 0.42,
          color: 'rgba(99, 102, 241, 0.28)',
        },
        {
          x: w * (0.72 + Math.cos(t * 0.8) * 0.12),
          y: h * (0.62 + Math.sin(t * 0.6) * 0.12),
          r: Math.max(w, h) * 0.38,
          color: 'rgba(139, 92, 246, 0.22)',
        },
        {
          x: w * (0.5 + Math.sin(t * 0.5) * 0.15),
          y: h * (0.22 + Math.cos(t * 0.9) * 0.08),
          r: Math.max(w, h) * 0.3,
          color: 'rgba(230, 213, 184, 0.14)',
        },
      ]

      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r)
        g.addColorStop(0, b.color)
        g.addColorStop(1, 'rgba(9, 9, 11, 0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }
    }

    const onVisibility = () => {
      if (!document.hidden && visible && !rafId) rafId = requestAnimationFrame(draw)
    }
    document.addEventListener('visibilitychange', onVisibility)
    rafId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('visibilitychange', onVisibility)
      ro.disconnect()
      io.disconnect()
    }
  }, [shouldReduceMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full opacity-25 blur-2xl',
        className
      )}
    />
  )
}
