import { useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export default function ShinyText({
  text,
  children,
  speed = 4,
  disabled = false,
  className = '',
  ...rest
}) {
  const content = text ?? children
  const shouldReduceMotion = useReducedMotion()
  const isInactive = disabled || shouldReduceMotion

  return (
    <span
      className={cn(
        'inline-block font-semibold',
        isInactive ? 'text-indigo-400' : 'bg-clip-text text-transparent',
        className
      )}
      style={
        isInactive
          ? undefined
          : {
              backgroundImage:
                'linear-gradient(120deg, rgba(165,180,252,0.85) 0%, rgba(226,232,240,0.9) 38%, #ffffff 50%, rgba(230,213,184,1) 55%, rgba(165,180,252,0.9) 65%, rgba(165,180,252,0.85) 100%)',
              backgroundSize: '200% 100%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: `shine ${speed}s linear infinite`,
            }
      }
      {...rest}
    >
      {content}
    </span>
  )
}
