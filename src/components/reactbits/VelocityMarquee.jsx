import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { cn } from '../../lib/cn'

function wrap(min, max, v) {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

// ReactBits-style "Scroll Velocity" marquee: it always drifts, speeds up with
// scroll speed and flips direction when the visitor scrolls back up.
export default function VelocityMarquee({
  children,
  baseVelocity = 2.5,
  className = '',
  itemClassName = '',
  copies = 4,
  ariaLabel,
}) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
  const direction = useRef(baseVelocity < 0 ? -1 : 1)

  // copies of the strip; we wrap between -100/copies% and 0
  const x = useTransform(baseX, (v) => `${wrap(-100 / copies, 0, v)}%`)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '120px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useAnimationFrame((_, delta) => {
    if (reduce || !visible) return
    const vf = velocityFactor.get()
    if (vf < 0) direction.current = -Math.abs(Math.sign(baseVelocity) || 1)
    else if (vf > 0) direction.current = Math.abs(Math.sign(baseVelocity) || 1)
    const speed = Math.abs(baseVelocity) * (1 + Math.min(Math.abs(vf), 6))
    baseX.set(baseX.get() + direction.current * -speed * (delta / 1000))
  })

  return (
    <div
      ref={ref}
      role={ariaLabel ? 'region' : undefined}
      aria-label={ariaLabel}
      className={cn('relative overflow-hidden', className)}
    >
      <motion.div
        style={reduce ? undefined : { x }}
        className={cn('flex w-max flex-nowrap', reduce && 'flex-wrap justify-center w-full')}
      >
        {Array.from({ length: reduce ? 1 : copies }).map((_, i) => (
          <div
            key={i}
            aria-hidden={i > 0 || undefined}
            className={cn('flex shrink-0 items-center', itemClassName)}
          >
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
