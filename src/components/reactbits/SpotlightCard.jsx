import { useRef } from 'react'
import { cn } from '../../lib/cn'

export default function SpotlightCard({
  as: Component = 'div',
  className = '',
  spotlightColor = 'rgba(99, 102, 241, 0.18)',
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

  const backgroundGradient = spotlightColor.startsWith('radial-gradient')
    ? spotlightColor
    : `radial-gradient(circle 420px at var(--x, -999px) var(--y, -999px), ${spotlightColor} 0%, rgba(139, 92, 246, 0.06) 45%, transparent 75%)`

  const borderGradient =
    'radial-gradient(circle 300px at var(--x, -999px) var(--y, -999px), rgba(165, 180, 252, 0.65) 0%, rgba(99, 102, 241, 0.5) 45%, transparent 80%)'

  return (
    <Component
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'group relative rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-indigo-500/35 hover:shadow-[0_20px_50px_-15px_rgba(79,70,229,0.25)]',
        className
      )}
      style={{
        '--x': '-999px',
        '--y': '-999px',
        '--spotlight-opacity': '0',
      }}
      {...rest}
    >
      {/* 1px Top Specular Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent"
      />

      {/* Cursor-following Radial Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ease-out"
        style={{
          opacity: 'var(--spotlight-opacity, 0)',
          background: backgroundGradient,
        }}
      />

      {/* Cursor-following 1px Specular Border */}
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

      <div className="relative z-10 h-full w-full">{children}</div>
    </Component>
  )
}
