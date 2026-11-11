import { useRef, useEffect, useId } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export default function ElectricBorder({
  color = '#A855F7',
  speed = 1,
  chaos = 1,
  thickness = 2,
  className = '',
  children,
  borderRadius = 24,
  ...rest
}) {
  const containerRef = useRef(null)
  const turbulenceRef = useRef(null)
  const animFrameRef = useRef(null)
  const rawId = useId()
  const filterId = `electric-filter-${rawId.replace(/[:]/g, '')}`

  const isInView = useInView(containerRef, { margin: '60px' })
  const shouldReduceMotion = useReducedMotion()

  const radiusValue =
    typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius

  useEffect(() => {
    if (shouldReduceMotion || !isInView) {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current)
        animFrameRef.current = null
      }
      return
    }

    let seed = 1
    let lastTime = performance.now()
    const frameInterval = Math.max(30, 80 / Math.max(0.2, speed))

    const loop = (currentTime) => {
      if (currentTime - lastTime >= frameInterval) {
        lastTime = currentTime
        seed = (seed + 1) % 100
        if (turbulenceRef.current) {
          turbulenceRef.current.setAttribute('seed', String(seed))
        }
      }
      animFrameRef.current = requestAnimationFrame(loop)
    }

    animFrameRef.current = requestAnimationFrame(loop)

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current)
        animFrameRef.current = null
      }
    }
  }, [isInView, shouldReduceMotion, speed])

  const displacementScale = Math.round(10 * chaos)
  const baseFreq = (0.04 * chaos).toFixed(3)

  return (
    <div
      ref={containerRef}
      className={cn('relative rounded-3xl bg-surface', className)}
      style={{ borderRadius: radiusValue }}
      {...rest}
    >
      {/* Filtro SVG aislado por ID único */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
      >
        <defs>
          <filter
            id={filterId}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency={baseFreq}
              numOctaves="2"
              seed="1"
              result="turbulence"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="turbulence"
              scale={shouldReduceMotion ? 0 : displacementScale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Capa de borde eléctrico con filtro SVG aplicado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{
          borderRadius: radiusValue,
          border: `${thickness}px solid ${color}`,
          filter: shouldReduceMotion ? 'none' : `url(#${filterId})`,
          boxShadow: `0 0 14px ${color}33, inset 0 0 10px ${color}22`,
        }}
      />

      {/* Destello sutil secundario en tono champaña */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          borderRadius: radiusValue,
          border: `1px solid #E6D5B8`,
        }}
      />

      {/* Contenido interior protegido de distorsión */}
      <div className="relative z-10 h-full w-full rounded-[inherit]">
        {children}
      </div>
    </div>
  )
}
