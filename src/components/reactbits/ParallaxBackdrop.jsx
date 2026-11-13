import { useEffect } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

export default function ParallaxBackdrop() {
  const reduce = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()

  // Parallax offsets for atmospheric layers
  const gridOffsetY = useTransform(scrollY, (v) => `${(v * 0.12) % 160}px`)
  const orb1Y = useTransform(scrollYProgress, [0, 1], ['0%', '45%'])
  const orb2Y = useTransform(scrollYProgress, [0, 1], ['15%', '-25%'])
  const orb3Y = useTransform(scrollYProgress, [0, 1], ['45%', '15%'])
  const orb4Y = useTransform(scrollYProgress, [0, 1], ['75%', '35%'])

  // Smooth mouse-following ambient lighting
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.3)
  const sx = useSpring(mx, { stiffness: 45, damping: 20, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 45, damping: 20, mass: 0.6 })
  const lightX = useTransform(sx, (v) => `${v * 100}%`)
  const lightY = useTransform(sy, (v) => `${v * 100}%`)
  const cursorLight = useMotionTemplate`radial-gradient(750px circle at ${lightX} ${lightY}, rgba(124, 58, 237, 0.16) 0%, rgba(230, 213, 184, 0.05) 35%, transparent 70%)`

  useEffect(() => {
    if (reduce) return undefined
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return undefined
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth)
      my.set(e.clientY / window.innerHeight)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, mx, my])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian select-none"
    >
      {/* 1. Base Engineering Grid with subtle perspective depth */}
      <motion.div
        style={{
          backgroundPositionY: reduce ? 0 : gridOffsetY,
        }}
        className="absolute inset-0 synx-grid opacity-90 [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,black_45%,transparent_95%)]"
      />

      {/* 2. Floating Atmospheric Nebula Orbs - Smooth ambient light that follows scroll */}
      {/* Upper Violet Aura (Solutions & Showcase) */}
      <motion.div
        style={{ y: reduce ? 0 : orb1Y }}
        className="absolute -left-[12%] top-[8%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.22)_0%,rgba(124,58,237,0.08)_40%,transparent_75%)]"
      />

      {/* Mid Champagne Warm Glow (TechStack & Team) */}
      <motion.div
        style={{ y: reduce ? 0 : orb2Y }}
        className="absolute -right-[15%] top-[28%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(230,213,184,0.14)_0%,rgba(230,213,184,0.04)_45%,transparent_75%)]"
      />

      {/* Center Deep Purple Glow (Projects Grid) */}
      <motion.div
        style={{ y: reduce ? 0 : orb3Y }}
        className="absolute left-[15%] top-[50%] h-[65vmax] w-[65vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.18)_0%,rgba(124,58,237,0.06)_45%,transparent_75%)]"
      />

      {/* Lower Cyan / Cobalt Accent (Mentorias & Lab3D) */}
      <motion.div
        style={{ y: reduce ? 0 : orb4Y }}
        className="absolute -left-[10%] top-[70%] h-[58vmax] w-[58vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.16)_0%,rgba(124,58,237,0.07)_40%,transparent_75%)]"
      />

      {/* Bottom Champagne Glow (Pricing & CTA) */}
      <motion.div
        style={{ y: reduce ? 0 : orb1Y }}
        className="absolute right-[8%] bottom-[5%] h-[52vmax] w-[52vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(230,213,184,0.16)_0%,rgba(168,85,247,0.08)_45%,transparent_75%)]"
      />

      {/* 3. Subtle horizontal geometric lines */}
      <div className="absolute inset-0 opacity-40">
        <span className="absolute left-[8%] top-[24%] h-px w-[500px] bg-gradient-to-r from-transparent via-purple-400/35 to-transparent" />
        <span className="absolute right-[10%] top-[48%] h-px w-[650px] bg-gradient-to-r from-transparent via-synx-champagne/30 to-transparent" />
        <span className="absolute left-[12%] top-[72%] h-px w-[550px] bg-gradient-to-r from-transparent via-purple-400/30 to-transparent" />
        <span className="absolute right-[14%] top-[90%] h-px w-[600px] bg-gradient-to-r from-transparent via-synx-champagne/35 to-transparent" />
      </div>

      {/* 4. Mouse-reactive lighting cursor */}
      {!reduce && (
        <motion.div
          style={{ backgroundImage: cursorLight }}
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        />
      )}
    </div>
  )
}
