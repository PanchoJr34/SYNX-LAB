import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 20, mass: 0.3 })

  return (
    <motion.div
      style={{ scaleX: progress }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-0.5 origin-left bg-cyan-500"
    />
  )
}
