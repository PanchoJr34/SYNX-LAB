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
  maxTilt = 8,
  perspective = 1000,
  scaleOnHover = 1.02,
  ...rest
}) {
  const cardRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rawScale = useMotionValue(1)

  const springConfig = { stiffness: 260, damping: 20, mass: 0.5 }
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
  }

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'touch' || shouldReduceMotion) return
    rawScale.set(scaleOnHover)
  }

  const handlePointerLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
    rawScale.set(1)
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={cn('relative [perspective:1000px] select-none', className)}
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
        className="will-change-transform h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  )
}
