import { forwardRef, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

const FINISHES = {
  black: {
    frameBg: 'linear-gradient(135deg, #3d3b48 0%, #16151f 40%, #282635 70%, #0d0c14 100%)',
    frameBorder: 'rgba(255, 255, 255, 0.18)',
    buttonBg: 'linear-gradient(to right, #454352, #2a2836)',
    rimLight: 'rgba(255, 255, 255, 0.28)',
  },
  titanium: {
    frameBg: 'linear-gradient(135deg, #7c776e 0%, #48443e 40%, #68635a 70%, #32302b 100%)',
    frameBorder: 'rgba(230, 213, 184, 0.25)',
    buttonBg: 'linear-gradient(to right, #78736a, #4a463f)',
    rimLight: 'rgba(245, 235, 215, 0.35)',
  },
  silver: {
    frameBg: 'linear-gradient(135deg, #e2e8f0 0%, #94a3b8 40%, #cbd5e1 70%, #64748b 100%)',
    frameBorder: 'rgba(255, 255, 255, 0.5)',
    buttonBg: 'linear-gradient(to right, #cbd5e1, #94a3b8)',
    rimLight: 'rgba(255, 255, 255, 0.6)',
  },
  gold: {
    frameBg: 'linear-gradient(135deg, #fef08a 0%, #ca8a04 40%, #eab308 70%, #854d0e 100%)',
    frameBorder: 'rgba(254, 240, 138, 0.4)',
    buttonBg: 'linear-gradient(to right, #eab308, #a16207)',
    rimLight: 'rgba(254, 240, 138, 0.5)',
  },
  blue: {
    frameBg: 'linear-gradient(135deg, #38bdf8 0%, #0369a1 40%, #0284c7 70%, #082f49 100%)',
    frameBorder: 'rgba(56, 189, 248, 0.3)',
    buttonBg: 'linear-gradient(to right, #0284c7, #075985)',
    rimLight: 'rgba(56, 189, 248, 0.4)',
  },
}

/**
 * Device — ReactBits Pro Component
 * A studio-lit 3D phone mockup that frames any image or content.
 */
const Device = forwardRef(function Device(
  {
    image,
    alt = 'Device screen',
    children,
    finish = 'black',
    frameColor,
    screenColor = '#000000',
    shadowColor = '#0b0c16',
    orientation = 'portrait',
    width,
    scale = 0.5,
    rotateX = 0,
    rotateY = 0,
    rotateZ = 0,
    tilt = 10,
    float: floatStrength = 1,
    lift = 1,
    drag = true,
    reflection = 1,
    shadow = 1,
    bezel = 1,
    island = true,
    isScrollable = false,
    interactive = true,
    intro = true,
    paused = false,
    className = '',
    style,
    ...rest
  },
  ref
) {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isPaused = paused || shouldReduceMotion

  // Base dimensions
  const isLandscape = orientation === 'landscape'
  const baseWidthPx = width ? (typeof width === 'number' ? width : parseFloat(width)) : 356 * scale
  const aspect = isLandscape ? 19.5 / 9 : 9 / 19.5
  const baseHeightPx = baseWidthPx / aspect

  // Motion physics
  const springConfig = { stiffness: 280, damping: 26, mass: 0.8 }

  const rotXMotion = useMotionValue(rotateX)
  const rotYMotion = useMotionValue(rotateY)
  const liftMotion = useMotionValue(0)

  const springRotX = useSpring(rotXMotion, springConfig)
  const springRotY = useSpring(rotYMotion, springConfig)
  const springLift = useSpring(liftMotion, springConfig)

  const [reflectionPos, setReflectionPos] = useState({ x: 50, y: 30 })

  // Idle float sway
  useEffect(() => {
    if (isPaused || floatStrength === 0) return undefined

    let animId
    let t = 0
    const floatLoop = () => {
      t += 0.02
      const floatX = Math.sin(t * 0.8) * 1.8 * floatStrength
      const floatY = Math.cos(t * 0.6) * 1.4 * floatStrength

      if (!containerRef.current?.matches(':hover')) {
        rotXMotion.set(rotateX + floatX)
        rotYMotion.set(rotateY + floatY)
      }
      animId = requestAnimationFrame(floatLoop)
    }

    animId = requestAnimationFrame(floatLoop)
    return () => cancelAnimationFrame(animId)
  }, [isPaused, floatStrength, rotateX, rotateY, rotXMotion, rotYMotion])

  // Interactive 3D tilt tracking
  const handlePointerMove = (e) => {
    if (!interactive || isPaused) return
    const el = containerRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const normX = (e.clientX - rect.left) / rect.width - 0.5
    const normY = (e.clientY - rect.top) / rect.height - 0.5

    const targetRotX = rotateX - normY * tilt * 2
    const targetRotY = rotateY + normX * tilt * 2

    rotXMotion.set(targetRotX)
    rotYMotion.set(targetRotY)
    liftMotion.set(-14 * lift)

    setReflectionPos({
      x: 50 + normX * 40,
      y: 30 + normY * 40,
    })
  }

  const handlePointerLeave = () => {
    if (!interactive || isPaused) return
    rotXMotion.set(rotateX)
    rotYMotion.set(rotateY)
    liftMotion.set(0)
    setReflectionPos({ x: 50, y: 30 })
  }

  const currentFinish = FINISHES[finish] || FINISHES.black

  // Bezel & corner calculations
  const outerRadius = Math.round(48 * scale)
  const innerRadius = Math.round(40 * scale)
  const bezelThickness = Math.round(7 * bezel * scale)

  return (
    <div
      ref={(el) => {
        containerRef.current = el
        if (typeof ref === 'function') ref(el)
        else if (ref) ref.current = el
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'relative inline-flex items-center justify-center select-none cursor-grab active:cursor-grabbing',
        className
      )}
      style={{
        perspective: 1200,
        ...style,
      }}
      {...rest}
    >
      {/* 3D Transform Container */}
      <motion.div
        drag={drag && !shouldReduceMotion}
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.2}
        initial={
          intro && !shouldReduceMotion
            ? { opacity: 0, y: 30, scale: 0.94 }
            : false
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: baseWidthPx,
          height: baseHeightPx,
          rotateX: shouldReduceMotion ? rotateX : springRotX,
          rotateY: shouldReduceMotion ? rotateY : springRotY,
          rotateZ,
          y: shouldReduceMotion ? 0 : springLift,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex items-center justify-center will-change-transform"
      >
        {/* Contact Shadow on the page */}
        {shadow > 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 h-10 w-[85%] rounded-[100%] transition-all duration-300 blur-xl"
            style={{
              backgroundColor: shadowColor,
              opacity: 0.65 * shadow,
              transform: 'scaleY(0.4) translateZ(-60px)',
            }}
          />
        )}

        {/* Physical Side Buttons (Left: Action, Volume +/-; Right: Side button) */}
        {!isLandscape && (
          <>
            {/* Left Action Button */}
            <div
              aria-hidden="true"
              className="absolute -left-[3px] top-[15%] w-[3px] h-[3.8%] rounded-l-xs shadow-inner"
              style={{ background: currentFinish.buttonBg }}
            />
            {/* Left Volume Up */}
            <div
              aria-hidden="true"
              className="absolute -left-[3px] top-[22%] w-[3px] h-[7%] rounded-l-xs shadow-inner"
              style={{ background: currentFinish.buttonBg }}
            />
            {/* Left Volume Down */}
            <div
              aria-hidden="true"
              className="absolute -left-[3px] top-[31%] w-[3px] h-[7%] rounded-l-xs shadow-inner"
              style={{ background: currentFinish.buttonBg }}
            />
            {/* Right Power / Side Button */}
            <div
              aria-hidden="true"
              className="absolute -right-[3px] top-[24%] w-[3px] h-[10.5%] rounded-r-xs shadow-inner"
              style={{ background: currentFinish.buttonBg }}
            />
          </>
        )}

        {/* Metallic Phone Chassis Body */}
        <div
          className="relative w-full h-full p-[1px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_30px_rgba(168,85,247,0.18)]"
          style={{
            borderRadius: outerRadius,
            background: frameColor || currentFinish.frameBg,
            boxShadow: `
              0 24px 60px -15px rgba(0,0,0,0.9),
              inset 0 1px 2px ${currentFinish.rimLight},
              inset 0 -1px 2px rgba(0,0,0,0.8)
            `,
          }}
        >
          {/* Inner Screen Bezel Surface */}
          <div
            className="relative w-full h-full overflow-hidden flex flex-col"
            style={{
              borderRadius: innerRadius,
              padding: bezelThickness,
              backgroundColor: screenColor,
            }}
          >
            {/* Studio Glass Reflection Specular Sweep */}
            {reflection > 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
                style={{ borderRadius: innerRadius }}
              >
                <div
                  className="absolute -inset-[100%] transition-transform duration-100 ease-out pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse 65% 55% at ${reflectionPos.x}% ${reflectionPos.y}%, rgba(255,255,255,${0.12 * reflection}) 0%, transparent 70%)`,
                  }}
                />
              </div>
            )}

            {/* Dynamic Island */}
            {island && (
              <div
                aria-hidden="true"
                className="absolute top-2.5 left-1/2 -translate-x-1/2 z-50 h-[22px] w-[82px] bg-black rounded-full px-2 flex items-center justify-between border border-white/10 shadow-[0_3px_10px_rgba(0,0,0,0.9)]"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#0a101d] border border-white/10 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-[#1e293b]" />
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#050508]" />
              </div>
            )}

            {/* Screen Content Container */}
            <div
              className={cn(
                'relative w-full h-full overflow-hidden flex flex-col',
                isScrollable
                  ? 'overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
                  : ''
              )}
              style={{
                borderRadius: Math.max(8, innerRadius - bezelThickness),
                backgroundColor: screenColor,
              }}
            >
              {children ? (
                children
              ) : image ? (
                <img
                  src={image}
                  alt={alt}
                  className="w-full h-full object-cover object-center pointer-events-none"
                  loading="lazy"
                  decoding="async"
                />
              ) : null}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
})

export default Device
