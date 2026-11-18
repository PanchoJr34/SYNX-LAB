import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

const REVEAL_EASE = [0.22, 1, 0.36, 1]

export default function BlurText({
  text = '',
  as: Component = 'h1',
  delay = 50,
  animateBy = 'words',
  className = '',
  wordClassName = '',
  highlight,
  highlightClassName = 'text-synx-metallic',
  blur = 8,
  offsetY = 14,
  duration = 0.5,
  startDelay = 0,
  cinematic = false,
  ...rest
}) {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-40px' })
  const shouldReduceMotion = useReducedMotion()

  const isLetters = animateBy === 'letters'
  const tokens = isLetters ? Array.from(text) : text.split(' ')

  const isHighlighted = (token, index) => {
    if (highlight === undefined || highlight === null) return false
    if (typeof highlight === 'number') return index >= highlight
    if (Array.isArray(highlight)) {
      return highlight.includes(index) || highlight.includes(token)
    }
    if (typeof highlight === 'string') return token === highlight
    if (typeof highlight === 'function') return highlight(token, index)
    return Boolean(highlight)
  }

  const hidden = { opacity: 0, filter: `blur(${blur}px)`, y: offsetY }
  const shown = { opacity: 1, filter: 'blur(0px)', y: 0 }

  return (
    <Component
      ref={containerRef}
      aria-label={text}
      className={cn('block', className)}
      {...rest}
    >
      {tokens.map((token, index) => {
        const highlighted = isHighlighted(token, index)
        const isSpace = token === ' '

        if (isLetters && isSpace) {
          return (
            <span key={index} aria-hidden="true" className="inline-block">
              &nbsp;
            </span>
          )
        }

        return (
          <span
            key={index}
            className="inline-block mr-[0.26em] last:mr-0"
          >
            <motion.span
              aria-hidden="true"
              className={cn(
                'inline-block will-change-[transform,filter,opacity]',
                wordClassName,
                highlighted && highlightClassName
              )}
              initial={shouldReduceMotion ? shown : hidden}
              animate={shouldReduceMotion || isInView ? shown : hidden}
              transition={{
                duration: shouldReduceMotion ? 0 : duration,
                ease: cinematic ? REVEAL_EASE : REVEAL_EASE,
                delay: shouldReduceMotion ? 0 : startDelay + (index * delay) / 1000,
              }}
            >
              {token}
            </motion.span>
          </span>
        )
      })}
    </Component>
  )
}
