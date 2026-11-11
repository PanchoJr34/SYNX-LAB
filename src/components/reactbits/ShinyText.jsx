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
        isInactive ? 'text-[rgba(226,232,240,0.78)]' : 'bg-clip-text text-transparent',
        className
      )}
      style={
        isInactive
          ? { color: 'rgba(226, 232, 240, 0.78)' }
          : {
              backgroundImage:
                'linear-gradient(110deg, rgba(226,232,240,0.78) 0%, rgba(226,232,240,0.78) 40%, #E6D5B8 47%, #FFFFFF 50%, #E6D5B8 53%, rgba(226,232,240,0.78) 60%, rgba(226,232,240,0.78) 100%)',
              backgroundSize: '250% 100%',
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
