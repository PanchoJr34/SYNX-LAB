import { cn } from '../../lib/cn'

export default function SpotlightCard({
  as: Component = 'div',
  className = '',
  interactive = false,
  // Props heredadas por compatibilidad; ya no se usan.
  // eslint-disable-next-line no-unused-vars
  spotlightColor,
  children,
  ...rest
}) {
  return (
    <Component
      className={cn(
        'group relative rounded-2xl bg-white/[0.03] max-md:bg-[#0e0e18]/90 md:backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden',
        interactive
          ? 'transition hover:-translate-y-1 hover:border-white/20'
          : 'transition-colors hover:border-white/15',
        className
      )}
      {...rest}
    >
      {/* 1px Top Specular Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent"
      />

      <div className="relative z-10 h-full w-full">{children}</div>
    </Component>
  )
}
