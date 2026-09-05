import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 20, mass: 0.3 })
  const dotTop = useTransform(progress, (v) => `${v * 100}%`)

  return (
    <motion.div
      style={{ scaleX: progress }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-1 origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 shadow-[0_0_15px_rgba(0,229,255,0.8)]"
    />
  )
}
