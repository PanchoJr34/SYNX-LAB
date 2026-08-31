import { motion } from 'framer-motion'

const SHAPES = [
  { type: 'hex', className: 'left-[8%] top-[12%] h-16 w-16', duration: 22 },
  { type: 'ring', className: 'right-[12%] top-[28%] h-24 w-24', duration: 26 },
  { type: 'square', className: 'left-[18%] top-[62%] h-10 w-10', duration: 18 },
  { type: 'hex', className: 'right-[20%] bottom-[10%] h-12 w-12', duration: 24 },
  { type: 'ring', className: 'left-[45%] top-[5%] h-8 w-8', duration: 20 },
]

function Shape({ type }) {
  if (type === 'ring') {
    return <div className="h-full w-full rounded-full border border-white/10" />
  }
  if (type === 'square') {
    return <div className="h-full w-full rotate-45 border border-white/10" />
  }
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <polygon
        points="50,3 93,26 93,74 50,97 7,74 7,26"
        fill="none"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export default function FloatingShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-60">
      {SHAPES.map((s, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -24, 0], x: [0, 12, 0], rotate: [0, 8, 0] }}
          transition={{ duration: s.duration, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute ${s.className}`}
        >
          <Shape type={s.type} />
        </motion.div>
      ))}
    </div>
  )
}
