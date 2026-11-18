import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react'
import SmartImage from './SmartImage'

const DRAG_THRESHOLD = 70
const VELOCITY_THRESHOLD = 450

/**
 * Carrusel 3D tipo Coverflow. El padre controla el índice activo.
 * items: [{ id, title, category, src, fallbackSrc }]
 */
export default function ProjectCoverflow({
  items,
  index,
  onIndexChange,
  labels,
  className = '',
}) {
  const reduce = useReducedMotion()
  const stageRef = useRef(null)
  const thumbsRef = useRef(null)
  const dragEndedAt = useRef(0)
  const dragging = useRef(false)
  const [stageW, setStageW] = useState(640)

  const count = items.length
  const safeIndex = count === 0 ? 0 : Math.max(0, Math.min(count - 1, index))
  const go = (next) => onIndexChange(Math.max(0, Math.min(count - 1, next)))
  const roleDescription = labels.roleDescription ?? 'carrusel'

  useLayoutEffect(() => {
    const el = stageRef.current
    if (!el) return undefined
    const measure = () => {
      if (el.clientWidth > 0) setStageW(el.clientWidth)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Mantiene la miniatura activa visible sin mover la página.
  useEffect(() => {
    const box = thumbsRef.current
    const btn = box?.children[safeIndex]
    if (!box || !btn) return
    const target = btn.offsetLeft - (box.clientWidth - btn.clientWidth) / 2
    box.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' })
  }, [safeIndex, reduce])

  const isMobile = stageW < 640
  const slideW = isMobile ? stageW * 0.8 : Math.min(640, stageW * 0.58)
  const step = slideW * (isMobile ? 0.9 : 0.74)
  const slideH = slideW * 0.625
  const stageH = slideH + 56

  const spring = reduce
    ? { duration: 0 }
    : { type: 'spring', stiffness: 240, damping: 30, mass: 0.9 }

  const handleKey = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(safeIndex - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(safeIndex + 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      go(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      go(count - 1)
    }
  }

  const handleDragEnd = (_, info) => {
    const { offset, velocity } = info
    if (offset.x < -DRAG_THRESHOLD || velocity.x < -VELOCITY_THRESHOLD) go(safeIndex + 1)
    else if (offset.x > DRAG_THRESHOLD || velocity.x > VELOCITY_THRESHOLD) go(safeIndex - 1)
    dragging.current = false
    dragEndedAt.current = performance.now()
  }

  const focusStage = () => stageRef.current?.focus({ preventScroll: true })

  if (count === 0) return null

  return (
    <div className={className}>
      <div
        ref={stageRef}
        role="group"
        aria-roledescription={roleDescription}
        aria-label={labels.carousel}
        tabIndex={0}
        onKeyDown={handleKey}
        className="relative w-full overflow-hidden rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-champagne)]"
        style={{ height: stageH, perspective: 1400 }}
      >
        {/* Resplandor de fondo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[15%] top-1/2 h-2/3 -translate-y-1/2 rounded-full bg-indigo-500/15 blur-3xl"
        />

        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          dragSnapToOrigin
          onDragStart={() => {
            dragging.current = true
          }}
          onDragEnd={handleDragEnd}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'pan-y' }}
        >
          {items.map((item, i) => {
            const off = i - safeIndex
            const abs = Math.abs(off)
            const active = off === 0
            const visible = abs <= 2
            return (
              <motion.div
                key={item.id}
                aria-hidden={!visible ? 'true' : undefined}
                inert={!visible}
                initial={false}
                animate={{
                  x: off * step,
                  scale: active ? 1 : abs === 1 ? 0.9 : 0.8,
                  rotateY: active ? 0 : off > 0 ? -16 : 16,
                  opacity: active ? 1 : visible ? (abs === 1 ? 0.45 : 0.18) : 0,
                  filter: active ? 'blur(0px)' : 'blur(1px)',
                }}
                transition={spring}
                className="absolute top-7"
                style={{
                  left: '50%',
                  marginLeft: -slideW / 2,
                  width: slideW,
                  height: slideH,
                  zIndex: count - abs,
                  pointerEvents: visible ? 'auto' : 'none',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  className={`relative h-full w-full overflow-hidden rounded-2xl bg-[#0d0d14] transition-[border-color,box-shadow] duration-300 ${
                    active
                      ? 'border border-[var(--color-champagne)]/70 shadow-[0_0_0_1px_rgba(99,102,241,0.55),0_24px_70px_-12px_rgba(99,102,241,0.55)]'
                      : 'border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.5)]'
                  }`}
                >
                  <SmartImage
                    src={item.src}
                    fallbackSrc={item.fallbackSrc}
                    alt={active ? item.title : ''}
                    icon={Layers}
                    label={item.title}
                    imgClassName="pointer-events-none h-full w-full select-none object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                  />
                  <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-xs text-white/80 tabular-nums">
                    {String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </span>
                  {!active && visible && (
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-label={`${labels.goTo}: ${item.title}`}
                      onClick={() => {
                        if (dragging.current) return
                        if (performance.now() - dragEndedAt.current < 150) return
                        go(i)
                        focusStage()
                      }}
                      className="absolute inset-0 cursor-pointer"
                    />
                  )}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Controles */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(safeIndex - 1)}
          disabled={safeIndex <= 0}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-indigo-400/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>{labels.prev}</span>
        </button>
        <p className="text-xs text-zinc-400 tabular-nums">
          {safeIndex + 1} / {count}
        </p>
        <button
          type="button"
          onClick={() => go(safeIndex + 1)}
          disabled={safeIndex >= count - 1}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-indigo-400/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
        >
          <span>{labels.next}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>

      {/* Miniaturas */}
      <div
        ref={thumbsRef}
        className="relative mt-4 flex gap-2 overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => go(i)}
            aria-label={`${labels.goTo}: ${item.title}`}
            aria-current={i === safeIndex ? 'true' : undefined}
            className={`h-12 w-[4.5rem] shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all duration-200 sm:h-14 sm:w-20 ${
              i === safeIndex
                ? 'opacity-100 ring-2 ring-[var(--color-champagne)]'
                : 'opacity-45 ring-1 ring-white/10 hover:opacity-90'
            }`}
          >
            <SmartImage
              src={item.src}
              fallbackSrc={item.fallbackSrc}
              alt=""
              icon={Layers}
              imgClassName="h-full w-full object-cover object-top"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
