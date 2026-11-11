import { cn } from '../../lib/cn'

export function SynxIsotype({ size = 36, className }) {
  return (
    <img
      src="/brand/synx-isotype.webp"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      decoding="async"
      className={cn(
        'shrink-0 select-none transition-[filter] duration-300 group-hover:[filter:drop-shadow(0_0_18px_rgba(168,85,247,0.35))]',
        className,
      )}
    />
  )
}

export default function SynxLogo({ size = 34, className, wordmarkClassName }) {
  return (
    <span className={cn('group inline-flex items-center gap-2.5', className)}>
      <SynxIsotype size={size} />
      <span className={cn('flex items-baseline gap-1.5 font-display leading-none', wordmarkClassName)}>
        <span className="text-synx-metallic text-lg font-bold tracking-tight">SYNX</span>
        <span className="text-[0.7rem] font-light tracking-[0.25em] text-champagne">LAB</span>
      </span>
      <span className="sr-only">SYNX LAB</span>
    </span>
  )
}
