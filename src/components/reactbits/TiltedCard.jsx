import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
import { cn } from '../../lib/cn'

export default function TiltedCard({
  children,
  className = '',
  maxTilt = 7,
  perspective = 1100,
  scaleOnHover = 1.015,
  glare = true,
  ...rest
}) {
  const cardRef = useRef(null)
  const glareRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rawScale = useMotionValue(1)

  const springConfig = { stiffness: 260, damping: 22, mass: 0.5 }
  const rotateX = useSpring(rawRotateX, springConfig)
  const rotateY = useSpring(rawRotateY, springConfig)
  const scale = useSpring(rawScale, springConfig)

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch' || shouldReduceMotion || !cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const normX = Math.min(Math.max((x - centerX) / centerX, -1), 1)
    const normY = Math.min(Math.max((y - centerY) / centerY, -1), 1)

    rawRotateX.set(-normY * maxTilt)
    rawRotateY.set(normX * maxTilt)

    if (glareRef.current) {
      glareRef.current.style.setProperty('--gx', `${(x / rect.width) * 100}%`)
      glareRef.current.style.setProperty('--gy', `${(y / rect.height) * 100}%`)
      glareRef.current.style.opacity = '1'
    }
  }

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'touch' || shouldReduceMotion) return
    rawScale.set(scaleOnHover)
  }

  const handlePointerLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
    rawScale.set(1)
    if (glareRef.current) {
      glareRef.current.style.opacity = '0'
    }
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={cn('relative select-none', className)}
      style={{ perspective: `${perspective}px` }}
      {...rest}
    >
      <motion.div
        style={{
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
          scale: shouldReduceMotion ? 1 : scale,
          transformStyle: 'preserve-3d',
        }}
        className="relative will-change-transform h-full w-full"
      >
        {children}

        {glare && (
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-xl opacity-0 transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(circle 280px at var(--gx, 50%) var(--gy, 30%), rgba(255,255,255,0.12), rgba(99,102,241,0.08) 45%, transparent 75%)',
            }}
          />
        )}
      </motion.div>
    </div>
  )
}
