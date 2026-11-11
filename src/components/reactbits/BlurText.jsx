import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

// Cinematic ease: fast start, very long settle, like a title card fading in.
const CINEMA_EASE = [0.16, 1, 0.3, 1]

export default function BlurText({
  text = '',
  as: Component = 'h1',
  delay = 80,
  animateBy = 'words',
  className = '',
  wordClassName = '',
  highlight,
  highlightClassName = 'text-synx-metallic',
  blur = 10,
  offsetY = 14,
  duration = 0.45,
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

  // In cinematic mode each word also starts slightly wider-tracked and
  // smaller, then settles: the "title card" feel.
  const hidden = cinematic
    ? { opacity: 0, filter: `blur(${blur}px)`, y: offsetY, scale: 1.04, letterSpacing: '0.04em' }
    : { opacity: 0, filter: `blur(${blur}px)`, y: offsetY }
  const shown = cinematic
    ? { opacity: 1, filter: 'blur(0px)', y: 0, scale: 1, letterSpacing: '0em' }
    : { opacity: 1, filter: 'blur(0px)', y: 0 }

  return (
    <Component
      ref={containerRef}
      aria-label={text}
      className={cn('inline-block tracking-tight', className)}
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
          <span key={index} className="inline-block whitespace-pre">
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
                ease: cinematic ? CINEMA_EASE : [0.23, 1, 0.32, 1],
                delay: shouldReduceMotion ? 0 : startDelay + (index * delay) / 1000,
              }}
            >
              {token}
            </motion.span>
            {!isLetters && index < tokens.length - 1 && ' '}
          </span>
        )
      })}
    </Component>
  )
}
