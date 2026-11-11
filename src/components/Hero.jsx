import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react'
import BlurText from './reactbits/BlurText'
import SynxLogo from './brand/SynxLogo'
import { COPY } from '../content/synx'
import { useAppSettings } from '../context/AppSettings'
import { navigateToHash } from '../router'
import { PRIMARY_WHATSAPP } from '../whatsapp'

const CINEMA_EASE = [0.16, 1, 0.3, 1]

export default function Hero() {
  const { language } = useAppSettings()
  const shouldReduceMotion = useReducedMotion()
  const t = COPY[language] ?? COPY.es
  const sectionRef = useRef(null)

  // Hero-local parallax: the ambient background drifts slower than the page, the copy drifts
  // up and fades, so leaving the hero feels like a camera pulling back.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.05])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const vignette = useTransform(scrollYProgress, [0, 1], [0.7, 0.98])

  const headlineWords = (t.hero.headline || '').split(' ').length
  // Everything under the title waits for the title to land.
  const afterTitle = shouldReduceMotion ? 0 : 0.35 + headlineWords * 0.12 + 0.2

  const fadeUp = (order = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 14, filter: 'blur(6px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.8,
      ease: CINEMA_EASE,
      delay: afterTitle + order * 0.1,
    },
  })

  const eyebrow = t.hero.eyebrow ?? ''

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-obsidian px-4 pb-24 pt-32 sm:px-6 sm:pb-28 sm:pt-36 lg:pt-40"
    >
      {/* Clean high-end atmospheric background: smooth, zero lag, zero wire/antenna clutter */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Soft violet spotlight centered above title */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-gradient-to-b from-purple-600/18 via-indigo-700/10 to-transparent blur-[120px]" />
        {/* Subtle accent glow bottom-right */}
        <div className="absolute -bottom-20 right-1/4 w-[500px] h-[400px] rounded-full bg-purple-900/12 blur-[140px]" />
        {/* Fine, subtle technical dot grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { opacity: vignette }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_48%,rgba(7,6,14,0.75)_0%,rgba(7,6,14,0.92)_60%,rgba(7,6,14,0.99)_100%)]"
      />

      {/* Letterbox bars: a quiet nod to the "title card" opening */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 1.4, ease: CINEMA_EASE, delay: 0.1 }}
            style={{ transformOrigin: 'top' }}
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[12vh] bg-obsidian"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 1.4, ease: CINEMA_EASE, delay: 0.1 }}
            style={{ transformOrigin: 'bottom' }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[12vh] bg-obsidian"
          />
        </>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-obsidian/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-obsidian via-obsidian/85 to-transparent"
      />

      <motion.div
        style={shouldReduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-5xl"
      >
        <div key={language} className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.9, ease: CINEMA_EASE, delay: 0.05 }}
            className="relative mb-6 inline-flex flex-col items-center justify-center select-none"
          >
            {/* Ambient chromatic aura - unboxed and floating with cinematic depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.32)_0%,rgba(230,213,184,0.12)_45%,transparent_75%)] blur-2xl"
            />

            <a
              href="#top"
              aria-label="SYNX LAB"
              className="group/hero-logo inline-flex items-center gap-3.5 sm:gap-4 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <img
                src="/brand/synx-isotype.webp"
                alt=""
                width={56}
                height={56}
                decoding="async"
                className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 object-contain drop-shadow-[0_8px_24px_rgba(168,85,247,0.5)] transition-all duration-300 group-hover/hero-logo:drop-shadow-[0_12px_36px_rgba(168,85,247,0.8)]"
              />

              <div className="flex items-baseline gap-2 leading-none">
                <span className="text-synx-metallic font-display text-3xl sm:text-4xl font-black tracking-tight drop-shadow-[0_2px_14px_rgba(255,255,255,0.18)]">
                  SYNX
                </span>
                <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.32em] text-champagne uppercase drop-shadow-[0_0_12px_rgba(230,213,184,0.45)]">
                  LAB
                </span>
              </div>
            </a>
          </motion.div>

          {eyebrow && (
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.28em' }}
              transition={{ duration: shouldReduceMotion ? 0 : 1.6, ease: CINEMA_EASE, delay: 0.15 }}
              className="flex items-center gap-3 text-[11px] font-medium uppercase text-champagne/90"
            >
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-champagne/60" />
              <span>{eyebrow}</span>
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-champagne/60" />
            </motion.p>
          )}

          <div className="mt-7 w-full">
            <BlurText
              as="h1"
              cinematic
              text={t.hero.headline}
              highlight={t.hero.headlineHighlightFrom}
              highlightClassName="text-synx-metallic"
              blur={14}
              offsetY={18}
              duration={1.1}
              delay={120}
              startDelay={0.35}
              className="text-balance font-display text-5xl font-bold leading-[1.02] tracking-tight text-silver sm:text-6xl lg:text-7xl"
            />
          </div>

          <motion.p
            {...fadeUp(0)}
            className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-silver-muted"
          >
            {t.hero.subheadline}
          </motion.p>

          <motion.div
            {...fadeUp(1)}
            className="mt-10 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4"
          >
            <a
              href="#contact"
              onClick={navigateToHash('#contact')}
              className="bg-synx-champagne group inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-obsidian shadow-[0_10px_32px_-6px_rgba(230,213,184,0.4)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-6px_rgba(230,213,184,0.55)] active:scale-[0.96] sm:w-auto"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#showcase"
              onClick={navigateToHash('#showcase')}
              className="glass hairline inline-flex w-full items-center justify-center gap-2 rounded-full border px-7 py-3.5 text-sm font-semibold text-silver transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-silver/30 hover:bg-surface/85 active:scale-[0.96] sm:w-auto"
            >
              <span>{t.hero.ctaSecondary}</span>
            </a>

            <a
              href={PRIMARY_WHATSAPP.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-silver-muted transition-colors duration-200 hover:text-champagne"
            >
              <MessageCircle
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-champagne transition-transform duration-200 group-hover:scale-110"
              />
              <span>{t.hero.ctaWhatsapp}</span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      <a
        href="#showcase"
        onClick={navigateToHash('#showcase')}
        aria-label={t.hero.ctaSecondary}
        className="hairline absolute bottom-6 left-1/2 z-10 hidden h-10 w-6 -translate-x-1/2 items-start justify-center rounded-full border bg-obsidian/50 p-1.5 text-silver-muted backdrop-blur-sm transition-colors duration-200 hover:border-champagne/40 hover:text-champagne sm:inline-flex"
      >
        <motion.span
          animate={shouldReduceMotion ? { y: 0 } : { y: [0, 6, 0] }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
          className="inline-flex"
        >
          <ChevronDown size={12} aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  )
}
