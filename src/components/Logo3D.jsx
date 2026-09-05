import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import NexoLogo from './NexoLogo'

export default function Logo3D({ size = 140 }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 20 })
  const springY = useSpring(y, { stiffness: 150, damping: 20 })
  const rotateX = useTransform(springY, [-30, 30], [18, -18])
  const rotateY = useTransform(springX, [-30, 30], [-18, 18])

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * 60)
    y.set(((e.clientY - rect.top) / rect.height - 0.5) * 60)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div style={{ perspective: 800 }} className="flex items-center justify-center py-6">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{ y: [0, -12, 0] }}
        transition={{ y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
        className="relative"
      >
        <div 
          className="animate-breathe absolute -inset-10 -z-10 rounded-full" 
          style={{ backgroundImage: 'radial-gradient(circle at center, rgba(6,182,212,0.4) 0%, rgba(16,185,129,0.2) 40%, transparent 70%)', willChange: 'transform' }}
        />
        <div style={{ transform: 'translateZ(30px)' }} className="drop-shadow-[0_20px_40px_rgba(0,229,255,0.35)]">
          <NexoLogo size={size} />
        </div>
      </motion.div>
    </div>
  )
}
