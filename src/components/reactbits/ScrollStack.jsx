import {
  createContext,
  useContext,
  useRef,
  Children,
  isValidElement,
  cloneElement,
} from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

const ScrollStackContext = createContext({
  stackOffset: 24,
  baseScale: 0.85,
})

export function ScrollStackItem({
  children,
  className = '',
  index = 0,
  total = 1,
  topOffset,
  baseScale: customBaseScale,
  ...rest
}) {
  const context = useContext(ScrollStackContext)
  const itemRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const stackOffset = context.stackOffset ?? 24
  const contextBaseScale = context.baseScale ?? 0.85
  const baseScale = customBaseScale ?? contextBaseScale

  // Cálculo de escala progresiva: cada tarjeta previa se escala proporcionalmente
  const targetScale =
    total > 1
      ? Math.max(baseScale, 1 - (total - 1 - index) * ((1 - baseScale) / total))
      : baseScale

  const stickyTop = topOffset ?? index * stackOffset

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ['start start', 'end start'],
  })

  const scaleTransform = useTransform(
    scrollYProgress,
    [0, 1],
    [1, shouldReduceMotion ? 1 : targetScale]
  )

  return (
    <div
      ref={itemRef}
      className="sticky will-change-transform"
      style={{
        top: stickyTop,
        transformOrigin: 'top center',
      }}
    >
      <motion.div
        style={{
          scale: shouldReduceMotion ? 1 : scaleTransform,
          transformOrigin: 'top center',
        }}
        className={cn(
          'relative w-full rounded-3xl bg-surface border hairline shadow-2xl transition-shadow',
          className
        )}
        {...rest}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default function ScrollStack({
  children,
  className = '',
  stackOffset = 24,
  baseScale = 0.85,
  ...rest
}) {
  const validChildren = Children.toArray(children).filter(isValidElement)
  const total = validChildren.length

  return (
    <ScrollStackContext.Provider value={{ stackOffset, baseScale }}>
      <div className={cn('relative flex flex-col gap-8 pb-12', className)} {...rest}>
        {validChildren.map((child, index) =>
          cloneElement(child, {
            index: child.props.index ?? index,
            total: child.props.total ?? total,
          })
        )}
      </div>
    </ScrollStackContext.Provider>
  )
}
