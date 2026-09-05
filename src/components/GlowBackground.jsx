import { motion } from 'framer-motion'
import NoiseOverlay from './NoiseOverlay'
import FloatingShapes from './FloatingShapes'

const orbs = [
  {
    className: 'left-[5%] top-[-8%] h-[36rem] w-[36rem]',
    style: { backgroundImage: 'radial-gradient(circle at center, rgba(6,182,212,1) 0%, transparent 60%)' },
    animate: { x: [0, 40, -20, 0], y: [0, 30, 60, 0] },
    duration: 24,
  },
  {
    className: 'right-[-10%] top-[18%] h-[32rem] w-[32rem]',
    style: { backgroundImage: 'radial-gradient(circle at center, rgba(16,185,129,1) 0%, transparent 60%)' },
    animate: { x: [0, -50, 20, 0], y: [0, 50, -20, 0] },
    duration: 28,
  },
  {
    className: 'left-[20%] bottom-[10%] h-[28rem] w-[28rem]',
    style: { backgroundImage: 'radial-gradient(circle at center, rgba(37,99,235,1) 0%, transparent 60%)' },
    animate: { x: [0, 40, -40, 0], y: [0, -40, 20, 0] },
    duration: 30,
  },
  {
    className: 'right-[8%] bottom-[-6%] h-[24rem] w-[24rem]',
    style: { backgroundImage: 'radial-gradient(circle at center, rgba(52,211,153,1) 0%, transparent 60%)' },
    animate: { x: [0, -30, 30, 0], y: [0, -20, 10, 0] },
    duration: 20,
  },
]

export default function GlowBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-white dark:bg-[#050505]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_90%_70%_at_50%_0%,#000_35%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]" />

      <div className="absolute inset-0">
        {orbs.map((orb, i) => (
          <motion.div
            key={i}
            animate={orb.animate}
            transition={{ duration: orb.duration, repeat: Infinity, ease: 'easeInOut' }}
            style={{ ...orb.style, willChange: 'transform' }}
            className={`absolute rounded-full opacity-10 dark:opacity-20 ${orb.className}`}
          />
        ))}

        <FloatingShapes />
        <NoiseOverlay />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50/50 dark:to-black/50" />
      </div>
    </div>
  )
}
