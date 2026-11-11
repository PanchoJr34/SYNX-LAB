import { useMemo, useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

/**
 * ThreeDTextReveal — ReactBits Pro Component
 * Lines of text turning on a 3D cylinder as you scroll.
 */
export default function ThreeDTextReveal({
  items = [
    'INGENIERÍA DE SOFTWARE',
    'SISTEMAS ERP Y CRM',
    'AUTOMATIZACIÓN E IA',
    'TRAZABILIDAD NOM-059',
    'ARQUITECTURA CLOUD',
    'APLICACIONES INDUSTRIALES',
  ],
  className = '',
  textClassName = '',
  scrollDistance = '220vh',
  perspective = 1000,
  radiusOffset = 0.45,
  startRotation = -60,
  endRotation = 240,
  scrubSmoothing = 1,
  fontSize = 'clamp(2rem, 5.5vw, 4.5rem)',
  fontWeight = 800,
  gap = 22,
}) {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120 / Math.max(0.5, scrubSmoothing),
    damping: 24,
    mass: 0.6,
  })

  // Cylinder rotation
  const rotation = useTransform(
    smoothProgress,
    [0, 1],
    [startRotation, endRotation]
  )

  const radius = useMemo(() => {
    return Math.round(520 * radiusOffset)
  }, [radiusOffset])

  return (
    <div
      ref={containerRef}
      style={{ height: scrollDistance }}
      className={cn('relative w-full', className)}
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden pointer-events-none select-none">
        {/* Subtle ambient backplate vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(168,85,247,0.08)_0%,transparent_70%)]" />

        {/* 3D Perspective Stage */}
        <div
          style={{
            perspective: `${perspective}px`,
            perspectiveOrigin: '50% 50%',
          }}
          className="relative w-full max-w-6xl h-[360px] flex items-center justify-center"
        >
          {items.map((item, index) => (
            <CylinderItem
              key={index}
              text={item}
              index={index}
              gap={gap}
              radius={radius}
              rotation={rotation}
              fontSize={fontSize}
              fontWeight={fontWeight}
              textClassName={textClassName}
              reduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function CylinderItem({
  text,
  index,
  gap,
  radius,
  rotation,
  fontSize,
  fontWeight,
  textClassName,
  reduceMotion,
}) {
  // Angle for this specific item along the cylinder
  const itemAngle = useTransform(rotation, (r) => r + index * gap)

  // 3D transform template
  const transform = useTransform(
    itemAngle,
    (deg) => `rotateX(${deg}deg) translateZ(${radius}px)`
  )

  // Opacity & lighting falloff based on cosine of facing angle
  const opacity = useTransform(itemAngle, (deg) => {
    const rad = (deg * Math.PI) / 180
    const facing = Math.cos(rad)
    if (facing < -0.1) return 0
    return Math.min(1, Math.max(0, Math.pow(facing, 1.8)))
  })

  const brightness = useTransform(itemAngle, (deg) => {
    const rad = (deg * Math.PI) / 180
    const facing = Math.cos(rad)
    return Math.max(0.2, facing)
  })

  return (
    <motion.div
      style={{
        transform: reduceMotion ? undefined : transform,
        opacity: reduceMotion ? 1 : opacity,
        fontSize,
        fontWeight,
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
      }}
      className={cn(
        'absolute inset-x-0 mx-auto text-center font-display tracking-tight leading-none uppercase',
        'text-transparent bg-clip-text bg-gradient-to-b from-white via-silver to-champagne/80 drop-shadow-sm',
        textClassName
      )}
    >
      <motion.span style={{ filter: `brightness(${brightness})` }}>
        {text}
      </motion.span>
    </motion.div>
  )
}
