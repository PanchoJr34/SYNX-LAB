import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// CSS transform marquee: the content is rendered twice and the track slides
// by exactly one copy (-50%), so the loop is seamless and GPU-composited.
export default function Marquee({ children, direction = 'left', duration = 40, pauseOnHover = false, className = '', trackClassName = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const animated = !useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || !animated) return undefined
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [animated])

  return (
    <div
      ref={ref}
      className={`marquee overflow-hidden ${pauseOnHover ? 'marquee-hover' : ''} ${className}`}
      data-paused={!visible || undefined}
    >
      <div
        className={`flex w-max ${animated ? 'marquee-track' : ''} ${trackClassName}`}
        style={{ '--marquee-duration': `${duration}s`, animationDirection: direction === 'right' ? 'reverse' : 'normal' }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
