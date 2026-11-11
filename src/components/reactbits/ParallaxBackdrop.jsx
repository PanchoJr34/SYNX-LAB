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

  // Dynamic parallax transforms
  const gridOffsetY = useTransform(scrollY, (v) => `${(v * 0.15) % 200}px`)
  const orb1Y = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const orb2Y = useTransform(scrollYProgress, [0, 1], ['10%', '-30%'])
  const orb3Y = useTransform(scrollYProgress, [0, 1], ['40%', '10%'])
  const orb4Y = useTransform(scrollYProgress, [0, 1], ['70%', '40%'])

  // Interactive mouse lighting
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.3)
  const sx = useSpring(mx, { stiffness: 45, damping: 18, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 45, damping: 18, mass: 0.6 })
  const lightX = useTransform(sx, (v) => `${v * 100}%`)
  const lightY = useTransform(sy, (v) => `${v * 100}%`)
  const cursorLight = useMotionTemplate`radial-gradient(600px circle at ${lightX} ${lightY}, rgba(168, 85, 247, 0.14), rgba(230, 213, 184, 0.06) 38%, transparent 70%)`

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
      {/* 1. Base persistent grid covering 100% of the viewport and repeating infinitely */}
      <motion.div
        style={{
          backgroundPositionY: reduce ? 0 : gridOffsetY,
        }}
        className="absolute inset-0 synx-grid opacity-75 [mask-image:radial-gradient(ellipse_90%_90%_at_50%_50%,black_30%,transparent_90%)]"
      />

      {/* 2. Floating Atmospheric Nebula Orbs - Hardware-accelerated radial gradients without expensive GPU blur filters */}
      {/* Orb 1: Top-Left Purple Nebula */}
      <motion.div
        style={{ y: reduce ? 0 : orb1Y }}
        className="pointer-events-none absolute -left-[10%] top-[5%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.18)_0%,rgba(124,58,237,0.06)_40%,transparent_70%)]"
      />

      {/* Orb 2: Mid-Right Champagne Warm Glow */}
      <motion.div
        style={{ y: reduce ? 0 : orb2Y }}
        className="pointer-events-none absolute -right-[15%] top-[25%] h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(230,213,184,0.12)_0%,rgba(230,213,184,0.03)_45%,transparent_70%)]"
      />

      {/* Orb 3: Center Cyber Glow (Covers Solutions & Showcase) */}
      <motion.div
        style={{ y: reduce ? 0 : orb3Y }}
        className="pointer-events-none absolute left-[20%] top-[45%] h-[45vmax] w-[45vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15)_0%,rgba(124,58,237,0.04)_45%,transparent_70%)]"
      />

      {/* Orb 4: Lower Cyan / Deep Indigo Accent (Covers Lab 3D & Mentorias) */}
      <motion.div
        style={{ y: reduce ? 0 : orb4Y }}
        className="pointer-events-none absolute -left-[10%] top-[65%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.08)_0%,rgba(124,58,237,0.05)_40%,transparent_70%)]"
      />

      {/* Orb 5: Bottom Champagne Warmth for Pricing & CTA */}
      <motion.div
        style={{ y: reduce ? 0 : orb1Y }}
        className="pointer-events-none absolute right-[5%] bottom-[5%] h-[48vmax] w-[48vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(230,213,184,0.14)_0%,rgba(168,85,247,0.06)_45%,transparent_70%)]"
      />

      {/* 3. Subtle cybernetic horizontal light beams */}
      <div className="absolute inset-0 opacity-40">
        <span className="absolute left-[5%] top-[22%] h-px w-[450px] bg-gradient-to-r from-transparent via-champagne/45 to-transparent" />
        <span className="absolute right-[8%] top-[42%] h-px w-[600px] bg-gradient-to-r from-transparent via-synx-glow/40 to-transparent" />
        <span className="absolute left-[15%] top-[68%] h-px w-[500px] bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent" />
        <span className="absolute right-[12%] top-[88%] h-px w-[550px] bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />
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
