import { useState, useEffect, useRef, useCallback } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export default function CipherText({
  text = '',
  trigger = 'view',
  speed = 40,
  characters = 'ABCDEF0123456789#%&*',
  className = '',
  as: Component = 'span',
  ...rest
}) {
  const containerRef = useRef(null)
  const [displayText, setDisplayText] = useState(text)
  const intervalRef = useRef(null)
  const isRunningRef = useRef(false)
  const hasTriggeredOnView = useRef(false)

  const isInView = useInView(containerRef, { once: true, margin: '-20px' })
  const shouldReduceMotion = useReducedMotion()

  const stopCipher = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    isRunningRef.current = false
  }, [])

  const startCipher = useCallback(() => {
    if (shouldReduceMotion || !text) {
      setDisplayText(text)
      return
    }

    stopCipher()
    isRunningRef.current = true

    let iteration = 0
    const totalChars = text.length
    const charsLen = characters.length

    intervalRef.current = setInterval(() => {
      setDisplayText(() => {
        const result = text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' '
            if (index < Math.floor(iteration)) {
              return text[index]
            }
            const randIndex = Math.floor(Math.random() * charsLen)
            return characters[randIndex]
          })
          .join('')

        if (iteration >= totalChars) {
          stopCipher()
          return text
        }

        iteration += 1 / 3
        return result
      })
    }, speed)
  }, [characters, shouldReduceMotion, speed, stopCipher, text])

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayText(text)
      return
    }

    if ((trigger === 'view' || trigger === 'both') && isInView && !hasTriggeredOnView.current) {
      hasTriggeredOnView.current = true
      startCipher()
    }
  }, [isInView, shouldReduceMotion, startCipher, text, trigger])

  useEffect(() => {
    return () => stopCipher()
  }, [stopCipher])

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'touch') return
    if (trigger === 'hover' || trigger === 'both') {
      startCipher()
    }
  }

  return (
    <Component
      ref={containerRef}
      aria-label={text}
      onPointerEnter={handlePointerEnter}
      className={cn('inline-block font-mono select-none', className)}
      {...rest}
    >
      <span aria-hidden="true">{shouldReduceMotion ? text : displayText}</span>
    </Component>
  )
}
