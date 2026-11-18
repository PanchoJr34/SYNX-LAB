import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import MicroSlats from './reactbits/MicroSlats'
import FloatingShape from './reactbits/FloatingShape'
import { COPY } from '../content/synx'
import { useAppSettings } from '../context/AppSettings'
import { navigateToHash } from '../router'

export default function Hero() {
  const { language } = useAppSettings()
  const isEn = language === 'en'
  const t = COPY[language] ?? COPY.es
  const sectionRef = useRef(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '20%'])

  const eyebrow = t.hero.eyebrow ?? ''

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const springX = useSpring(tiltX, { stiffness: 140, damping: 18 })
  const springY = useSpring(tiltY, { stiffness: 140, damping: 18 })

  const handleEmblemMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    tiltX.set(py * -12)
    tiltY.set(px * 12)
  }

  const handleEmblemLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[92svh] flex-col justify-center overflow-hidden bg-[#06060e] pb-14 pt-28 sm:pb-16 sm:pt-32"
    >
      <div id="inicio" className="absolute top-0" aria-hidden="true" />

      {/* Figuras 3D flotantes en las orillas como en sourcecode.mx */}
      <FloatingShape
        variant="sphere"
        className="left-4 top-32"
        delay="0s"
      />
      <FloatingShape
        variant="star"
        className="right-6 top-1/3"
        delay="-3s"
      />

      {/* Background MicroSlats with fade-out mask */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="hero-shader-wrapper absolute inset-0 opacity-45"
          style={{
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
          }}
        >
          <MicroSlats className="absolute inset-0" />
        </div>
      </motion.div>

      {/* Hero content: 2 columns on desktop (7 cols left + 5 cols right emblem) */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div
          key={language}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
        >
          {/* Left Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {eyebrow && (
              <p className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-300">
                {eyebrow}
              </p>
            )}

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              {isEn ? (
                <>
                  We digitize your company’s operation.{' '}
                  <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
                    Zero paper or manual data entry.
                  </span>
                </>
              ) : (
                <>
                  Digitalizamos la operación de tu empresa.{' '}
                  <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
                    Sin papel ni captura manual.
                  </span>
                </>
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#contact"
                onClick={navigateToHash('#contact')}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#5856d6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(88,86,214,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4745c4]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="#projects"
                onClick={navigateToHash('#projects')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-zinc-200 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
              >
                <span>
                  {isEn ? 'Explore live projects' : 'Ver proyectos en producción'}
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right Column (5 cols): Official SYNX LAB Emblem */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.08 }}
            className="hidden items-center justify-center lg:col-span-5 lg:flex"
          >
            <div
              onPointerMove={handleEmblemMove}
              onPointerLeave={handleEmblemLeave}
              className="relative flex h-[22rem] w-[22rem] items-center justify-center [perspective:1000px] xl:h-[24rem] xl:w-[24rem]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-indigo-500/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-12 rounded-full border border-indigo-500/20"
              />

              <motion.img
                src="/brand/synx-isotype.webp"
                alt=""
                aria-hidden="true"
                width={300}
                height={300}
                decoding="async"
                draggable={false}
                animate={reduce ? { y: 0 } : { y: [0, -8, 0] }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
                }
                style={reduce ? undefined : { rotateX: springX, rotateY: springY }}
                className="relative z-10 h-64 w-64 select-none object-contain drop-shadow-[0_0_36px_rgba(99,102,241,0.45)] xl:h-72 xl:w-72"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom 4-column capabilities bar */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8 md:grid-cols-4 md:gap-8">
          {(t.hero.capabilities ?? []).map((item) => (
            <div key={item.title}>
              <dt className="text-sm font-semibold text-white">{item.title}</dt>
              <dd className="mt-1 text-xs leading-relaxed text-zinc-400">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
