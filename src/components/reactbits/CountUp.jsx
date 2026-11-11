import { useState, useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export default function CountUp({
  to,
  from = 0,
  duration = 2,
  decimals = 0,
  prefix = '',
  suffix = '',
  separator = ',',
  className = '',
  ...rest
}) {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-20px' })
  const shouldReduceMotion = useReducedMotion()

  const [displayValue, setDisplayValue] = useState(from)

  const formatValue = (val) => {
    const num = Number(val)
    if (Number.isNaN(num)) return val

    const formatter = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })

    return formatter
      .formatToParts(num)
      .map((part) => (part.type === 'group' ? separator : part.value))
      .join('')
  }

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(to)
      return
    }

    if (!isInView) return

    const controls = animate(from, to, {
      duration,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (latest) => {
        setDisplayValue(latest)
      },
    })

    return () => controls.stop()
  }, [from, isInView, shouldReduceMotion, to, duration])

  const finalFormatted = formatValue(to)
  const currentFormatted = formatValue(shouldReduceMotion ? to : displayValue)

  return (
    <span
      ref={containerRef}
      aria-label={`${prefix}${finalFormatted}${suffix}`}
      className={cn('inline-block tabular-nums font-stat', className)}
      {...rest}
    >
      <span aria-hidden="true">
        {prefix}
        {currentFormatted}
        {suffix}
      </span>
    </span>
  )
}
