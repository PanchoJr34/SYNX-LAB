import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export default function BlurText({
  text = '',
  as: Component = 'h1',
  delay = 80,
  animateBy = 'words',
  className = '',
  wordClassName = '',
  highlight,
  highlightClassName = 'text-synx-metallic',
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
              initial={
                shouldReduceMotion
                  ? { opacity: 1, filter: 'blur(0px)', y: 0 }
                  : { opacity: 0, filter: 'blur(10px)', y: 14 }
              }
              animate={
                shouldReduceMotion || isInView
                  ? { opacity: 1, filter: 'blur(0px)', y: 0 }
                  : { opacity: 0, filter: 'blur(10px)', y: 14 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                ease: [0.23, 1, 0.32, 1],
                delay: shouldReduceMotion ? 0 : (index * delay) / 1000,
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
