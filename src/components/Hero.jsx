import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import MicroSlats from './reactbits/MicroSlats'
import BlurText from './reactbits/BlurText'
import { COPY } from '../content/synx'
import { useAppSettings } from '../context/AppSettings'
import { navigateToHash } from '../router'

const CINEMA_EASE = [0.16, 1, 0.3, 1]

export default function Hero() {
  const { language } = useAppSettings()
  const shouldReduceMotion = useReducedMotion()
  const t = COPY[language] ?? COPY.es
  const sectionRef = useRef(null)

  // Hero parallax: the slats sink slower than the page, the content drifts up slightly
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '24%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  const headlineWords = (t.hero.headline || '').split(' ').length
  // Everything under the title waits for the title reveal to settle.
  const afterTitle = shouldReduceMotion ? 0 : 0.25 + headlineWords * 0.09 + 0.15

  const fadeUp = (order = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 14, filter: 'blur(6px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.75,
      ease: CINEMA_EASE,
      delay: afterTitle + order * 0.1,
    },
  })

  const eyebrow = t.hero.eyebrow ?? ''

  // Isotype hover: brightens slightly and tilts toward the cursor on a spring.
  const [markHover, setMarkHover] = useState(false)
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const springX = useSpring(tiltX, { stiffness: 120, damping: 18 })
  const springY = useSpring(tiltY, { stiffness: 120, damping: 18 })
  const onMarkMove = (e) => {
    if (e.pointerType !== 'mouse' || shouldReduceMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    tiltX.set(py * -10)
    tiltY.set(px * 10)
  }
  const onMarkEnter = (e) => {
    if (e.pointerType === 'mouse') setMarkHover(true)
  }
  const onMarkLeave = () => {
    setMarkHover(false)
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-obsidian px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      {/* Background MicroSlats with fade-out mask to blend seamlessly into bg-obsidian */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="hero-shader-wrapper absolute inset-0 opacity-45"
          style={{
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 65%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 65%, rgba(0,0,0,0) 100%)',
          }}
        >
          <MicroSlats className="absolute inset-0" />
        </div>
      </motion.div>

      {/* Hero content */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl"
      >
        <div key={language}>
          <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="flex max-w-4xl flex-col items-start text-left lg:col-span-8">
            {eyebrow && (
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: CINEMA_EASE, delay: 0.1 }}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400"
              >
                {eyebrow}
              </motion.p>
            )}

            <div className="mt-6 w-full">
              <BlurText
                as="h1"
                cinematic
                text={t.hero.headline}
                highlight={t.hero.headlineHighlightFrom}
                highlightClassName="text-zinc-500"
                blur={12}
                offsetY={16}
                duration={0.9}
                delay={90}
                startDelay={0.2}
                className="block w-full font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl xl:text-[4rem]"
              />
            </div>

            <motion.p
              {...fadeUp(0)}
              className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              {t.hero.subheadline}
            </motion.p>

            <motion.div
              {...fadeUp(1)}
              className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href="#contact"
                onClick={navigateToHash('#contact')}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-[color,background-color,border-color,transform] duration-150 ease-out hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian active:scale-[0.97]"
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
                href="#equipo"
                onClick={navigateToHash('#equipo')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-zinc-900/80 px-6 py-3 text-sm font-medium text-zinc-300 backdrop-blur-md transition-[color,background-color,border-color,transform] duration-150 ease-out hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian active:scale-[0.97]"
              >
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </motion.div>
          </div>

          {/* Isotype as a translucent engraving over the shader (lg only) */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 1.2, ease: CINEMA_EASE, delay: afterTitle }}
            className="relative hidden items-center justify-center lg:col-span-4 lg:flex"
          >
            <div
              onPointerEnter={onMarkEnter}
              onPointerMove={onMarkMove}
              onPointerLeave={onMarkLeave}
              className="relative flex h-[22rem] w-[22rem] items-center justify-center [perspective:900px] xl:h-[25rem] xl:w-[25rem]"
            >
              <span className="absolute inset-0 rounded-full border border-dashed border-white/[0.07] motion-safe:animate-[spin_60s_linear_infinite]" />
              <span className="absolute inset-8 rounded-full border border-dashed border-white/[0.07] motion-safe:animate-[spin_90s_linear_infinite_reverse]" />
              <span className="absolute inset-16 rounded-full backdrop-blur-[2px]" />
              <motion.img
                src="/brand/synx-isotype.webp"
                alt=""
                width={320}
                height={320}
                decoding="async"
                draggable={false}
                style={{ rotateX: springX, rotateY: springY }}
                className={`relative h-72 w-72 select-none object-contain mix-blend-screen transition-[opacity,filter] duration-500 ease-out xl:h-80 xl:w-80 ${
                  markHover
                    ? 'opacity-90 [filter:grayscale(0)_brightness(1.15)_drop-shadow(0_0_28px_rgba(168,85,247,0.55))_drop-shadow(0_0_80px_rgba(168,85,247,0.25))]'
                    : 'opacity-25 [filter:grayscale(1)_brightness(1.5)_contrast(1.15)_drop-shadow(0_0_1px_rgba(255,255,255,0.2))]'
                }`}
              />
            </div>
          </motion.div>
          </div>

          <motion.dl
            {...fadeUp(2)}
            className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8 md:grid-cols-4 md:gap-8"
          >
            {(t.hero.capabilities ?? []).map((item) => (
              <div key={item.title}>
                <dt className="text-sm font-medium text-white">{item.title}</dt>
                <dd className="mt-1 text-xs leading-relaxed text-zinc-400">{item.text}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </motion.div>

      {/* Discreet bottom scroll indicator pointing to #solutions */}
      <a
        href="#solutions"
        onClick={navigateToHash('#solutions')}
        aria-label={language === 'en' ? 'Scroll to solutions' : 'Desplazarse a servicios'}
        className="absolute bottom-6 left-1/2 z-10 hidden h-9 w-5 -translate-x-1/2 items-start justify-center rounded-full border border-white/10 bg-zinc-950/50 p-1 text-zinc-500 backdrop-blur-sm transition-colors duration-200 hover:border-white/20 hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:inline-flex"
      >
        <motion.span
          animate={shouldReduceMotion ? { y: 0 } : { y: [0, 4, 0] }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
          }
          className="inline-flex"
        >
          <ChevronDown size={12} aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  )
}
