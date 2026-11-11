import { useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export default function StarBorder({
  as: Component = 'a',
  color = '#E6D5B8',
  speed = '6s',
  className = '',
  children,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion()

  const defaultProps =
    Component === 'button' && !rest.type ? { type: 'button' } : {}

  return (
    <Component
      className={cn(
        'group relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1px] no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian',
        className
      )}
      {...defaultProps}
      {...rest}
    >
      {/* Capa giratoria del resplandor estelar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[150%] origin-center will-change-transform"
        style={
          shouldReduceMotion
            ? {
                background: `radial-gradient(circle at 50% 0%, ${color} 0%, transparent 70%)`,
                opacity: 0.35,
              }
            : {
                background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 300deg, ${color} 345deg, #ffffff 360deg)`,
                animation: `star-border ${speed} linear infinite`,
              }
        }
      />

      {/* Núcleo interior oscuro */}
      <span className="relative z-10 inline-flex h-full w-full items-center justify-center rounded-[inherit] bg-surface px-5 py-2.5 text-sm font-medium text-silver transition-colors duration-200 group-hover:text-white">
        {children}
      </span>
    </Component>
  )
}
