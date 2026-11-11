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
        'inline-block font-medium',
        isInactive ? 'text-silver' : 'bg-clip-text text-transparent',
        className
      )}
      style={
        isInactive
          ? undefined
          : {
              backgroundImage:
                'linear-gradient(120deg, rgba(226,232,240,0.35) 0%, rgba(226,232,240,0.4) 38%, #ffffff 50%, rgba(230,213,184,0.95) 54%, rgba(226,232,240,0.4) 62%, rgba(226,232,240,0.35) 100%)',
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
