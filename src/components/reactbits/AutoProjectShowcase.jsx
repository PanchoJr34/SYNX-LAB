import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const SPEED = 36 // px por segundo
const DRAG_THRESHOLD = 6
const MASK =
  'linear-gradient(to right, transparent 0, #000 6%, #000 94%, transparent 100%)'

const LABELS = {
  es: {
    region: 'Proyectos del estudio. Se desplazan solos; usa el botón para pausar.',
    pause: 'Pausar desplazamiento',
    resume: 'Reanudar desplazamiento',
  },
  en: {
    region: 'Studio projects. They scroll automatically; use the button to pause.',
    pause: 'Pause scrolling',
    resume: 'Resume scrolling',
  },
}

function Card({ project, es, onSelect, hidden }) {
  const category = es ? project.categoryEs : project.categoryEn
  const title = es ? project.title : project.titleEn
  const summary = es ? project.summary : project.summaryEn
  const src = project.images?.[0] || project.fallbackImage

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      tabIndex={hidden ? -1 : undefined}
      draggable={false}
      className="group flex w-[clamp(260px,28vw,360px)] shrink-0 cursor-pointer snap-start flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left transition-[border-color,background-color] duration-200 hover:border-indigo-400/40 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
    >
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-zinc-950">
        {src && (
          <img
            src={src}
            alt=""
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full select-none object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-400">
          {category}
        </span>
        <span className="mt-1.5 line-clamp-2 font-display text-lg font-bold leading-snug text-white">
          {title}
        </span>
        <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-300">
          {summary}
        </span>
      </div>
    </button>
  )
}

export default function AutoProjectShowcase({ projects, language = 'es', onSelect }) {
  const es = language !== 'en'
  const t = LABELS[es ? 'es' : 'en']

  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )
  const [userPaused, setUserPaused] = useState(false)

  const rootRef = useRef(null)
  const trackRef = useRef(null)
  const copyRef = useRef(null)
  const offset = useRef(0)
  const flags = useRef({ hover: false, focus: false, drag: false, visible: true, hidden: false })
  const userPausedRef = useRef(false)
  const dragState = useRef(null)
  const suppressClick = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    userPausedRef.current = userPaused
  }, [userPaused])

  const apply = useCallback(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-offset.current}px,0,0)`
    }
  }, [])

  const wrap = useCallback(() => {
    const loop = copyRef.current?.offsetWidth || 0
    if (loop > 0) offset.current = ((offset.current % loop) + loop) % loop
  }, [])

  // Bucle de animación
  useEffect(() => {
    if (reduced) return undefined
    let raf = 0
    let last = 0
    const tick = (now) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      const f = flags.current
      const running =
        !userPausedRef.current && !f.hover && !f.focus && !f.drag && f.visible && !f.hidden
      if (running) {
        offset.current += SPEED * dt
        wrap()
        apply()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduced, wrap, apply])

  // Visibilidad (fuera de pantalla y pestaña oculta)
  useEffect(() => {
    const el = rootRef.current
    const onVis = () => {
      flags.current.hidden = document.hidden
    }
    onVis()
    document.addEventListener('visibilitychange', onVis)
    let io
    if (el && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          flags.current.visible = entry.isIntersecting
        },
        { threshold: 0 }
      )
      io.observe(el)
    }
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      io?.disconnect()
    }
  }, [])

  const onPointerDown = (e) => {
    if (reduced || (e.pointerType === 'mouse' && e.button !== 0)) return
    dragState.current = { id: e.pointerId, x: e.clientX, start: offset.current, moved: false }
  }

  const onPointerMove = (e) => {
    const d = dragState.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    if (!d.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return
      d.moved = true
      flags.current.drag = true
      e.currentTarget.setPointerCapture?.(e.pointerId)
    }
    offset.current = d.start - dx
    wrap()
    apply()
  }

  const endDrag = (e) => {
    const d = dragState.current
    if (!d || d.id !== e.pointerId) return
    dragState.current = null
    if (d.moved) {
      suppressClick.current = true
      setTimeout(() => {
        suppressClick.current = false
      }, 0)
      e.currentTarget.releasePointerCapture?.(e.pointerId)
    }
    flags.current.drag = false
  }

  const onClickCapture = (e) => {
    if (suppressClick.current) {
      e.preventDefault()
      e.stopPropagation()
    }
  }

  const toggleBtn = !reduced && (
    <button
      type="button"
      onClick={() => setUserPaused((p) => !p)}
      aria-pressed={userPaused}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
    >
      {userPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
      <span>{userPaused ? t.resume : t.pause}</span>
    </button>
  )

  if (reduced) {
    return (
      <div role="region" aria-label={t.region.split('.')[0]} className="mt-10">
        <ul
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          style={{ scrollbarWidth: 'thin' }}
        >
          {projects.map((p) => (
            <li key={p.id} className="flex">
              <Card project={p} es={es} onSelect={onSelect} />
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div role="region" aria-label={t.region} className="mt-10">
      <div
        ref={rootRef}
        className="overflow-hidden"
        style={{ maskImage: MASK, WebkitMaskImage: MASK, touchAction: 'pan-y' }}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') flags.current.hover = true
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') flags.current.hover = false
        }}
        onFocus={(e) => {
          if (e.target.matches?.(':focus-visible')) flags.current.focus = true
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) flags.current.focus = false
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          <ul ref={copyRef} className="flex shrink-0 gap-5 pr-5">
            {projects.map((p) => (
              <li key={p.id} className="flex">
                <Card project={p} es={es} onSelect={onSelect} />
              </li>
            ))}
          </ul>
          <ul className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
            {projects.map((p) => (
              <li key={p.id} className="flex">
                <Card project={p} es={es} onSelect={onSelect} hidden />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-4 flex justify-center">{toggleBtn}</div>
    </div>
  )
}
