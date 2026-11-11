import { useRef } from 'react'
import { cn } from '../../lib/cn'

export default function SpotlightCard({
  as: Component = 'div',
  className = '',
  spotlightColor,
  children,
  ...rest
}) {
  const containerRef = useRef(null)

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch' || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    containerRef.current.style.setProperty('--x', `${x}px`)
    containerRef.current.style.setProperty('--y', `${y}px`)
  }

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'touch' || !containerRef.current) return
    containerRef.current.style.setProperty('--spotlight-opacity', '1')
  }

  const handlePointerLeave = () => {
    if (!containerRef.current) return
    containerRef.current.style.setProperty('--spotlight-opacity', '0')
  }

  const backgroundGradient =
    spotlightColor ??
    'radial-gradient(circle 380px at var(--x, -999px) var(--y, -999px), rgba(168, 85, 247, 0.14) 0%, rgba(230, 213, 184, 0.08) 35%, transparent 70%)'

  const borderGradient =
    'radial-gradient(circle 280px at var(--x, -999px) var(--y, -999px), rgba(230, 213, 184, 0.6) 0%, rgba(168, 85, 247, 0.5) 40%, transparent 80%)'

  return (
    <Component
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'group relative rounded-3xl bg-surface border hairline overflow-hidden transition-colors duration-300',
        className
      )}
      style={{
        '--x': '-999px',
        '--y': '-999px',
        '--spotlight-opacity': '0',
      }}
      {...rest}
    >
      {/* Spotlight de fondo interior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ease-out"
        style={{
          opacity: 'var(--spotlight-opacity, 0)',
          background: backgroundGradient,
        }}
      />

      {/* Spotlight de borde 1px (mezcla de #A855F7 y #E6D5B8) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] transition-opacity duration-300 ease-out"
        style={{
          opacity: 'var(--spotlight-opacity, 0)',
          padding: '1px',
          background: borderGradient,
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Contenido */}
      <div className="relative z-10 h-full w-full">{children}</div>
    </Component>
  )
}
