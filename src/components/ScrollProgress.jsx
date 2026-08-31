import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 20, mass: 0.3 })
  const dotTop = useTransform(progress, (v) => `${v * 100}%`)

  return (
    <div className="pointer-events-none fixed right-3 top-1/2 z-[60] hidden h-44 w-2 -translate-y-1/2 rounded-full border border-white/10 bg-white/5 shadow-inner backdrop-blur-sm sm:block">
      <motion.div
        style={{ scaleY: progress }}
        className="absolute inset-x-0 bottom-0 top-0 origin-bottom rounded-full bg-gradient-to-t from-cyan-400 to-emerald-400 shadow-[0_0_12px_2px_rgba(0,229,255,0.5)]"
      />
      <motion.div
        style={{ top: dotTop }}
        className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_2px_rgba(0,229,255,0.8)]"
      />
    </div>
  )
}
