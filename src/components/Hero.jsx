import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react'
import MicroSlats from './reactbits/MicroSlats'
import ShinyText from './reactbits/ShinyText'
import BlurText from './reactbits/BlurText'
import { COPY } from '../content/synx'
import { useAppSettings } from '../context/AppSettings'
import { navigateToHash } from '../router'
import { PRIMARY_WHATSAPP } from '../whatsapp'

export default function Hero() {
  const { language } = useAppSettings()
  const shouldReduceMotion = useReducedMotion()
  const t = COPY[language] ?? COPY.es

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.09,
        delayChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-obsidian px-4 pb-24 pt-32 sm:px-6 sm:pb-28 sm:pt-36 lg:pt-40"
    >
      <MicroSlats
        glint={1}
        contrast={1.4}
        glintColor="#E6D5B8"
        color="#7C3AED"
        className="absolute inset-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(7,6,14,0.72)_0%,rgba(7,6,14,0.4)_50%,rgba(7,6,14,0)_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-obsidian/50 to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian via-obsidian/85 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <motion.div
          key={language}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <motion.div variants={itemVariants} className="max-w-full">
            <div className="glass inline-flex max-w-full items-center gap-2.5 rounded-full border border-[rgba(230,213,184,0.25)] px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] shadow-[0_8px_30px_-6px_rgba(124,58,237,0.3)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-champagne shadow-[0_0_8px_#e6d5b8]"
              />
              <ShinyText
                text={t.hero.badge}
                className="break-words text-center leading-relaxed sm:whitespace-nowrap"
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-7 w-full">
            <BlurText
              as="h1"
              text={t.hero.headline}
              highlight={t.hero.headlineHighlightFrom}
              highlightClassName="text-synx-metallic [text-shadow:none] drop-shadow-[0_2px_18px_rgba(7,6,14,0.8)]"
              className="text-balance font-display text-5xl font-bold leading-[1.02] tracking-tight text-silver [text-shadow:0_2px_24px_rgba(7,6,14,0.85)] sm:text-6xl lg:text-7xl"
            />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-silver-muted [text-shadow:0_2px_24px_rgba(7,6,14,0.85)]"
          >
            {t.hero.subheadline}
          </motion.p>

          <motion.ul
            variants={itemVariants}
            className="mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-2"
          >
            {t.hero.focus.map((item) => (
              <li
                key={item}
                className="hairline rounded-full border bg-obsidian/65 px-3.5 py-1 text-xs font-medium text-silver backdrop-blur-md"
              >
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div
            variants={itemVariants}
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
        </motion.div>
      </div>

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
