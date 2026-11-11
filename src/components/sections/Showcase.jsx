import { motion, useReducedMotion } from 'framer-motion'
import { COPY } from '../../content/synx'
import { useAppSettings } from '../../context/AppSettings'
import AppUiShowcase from '../reactbits/AppUiShowcase'

function renderSplitHeading(text) {
  const words = (text || '').trim().split(/\s+/)
  if (words.length <= 2) {
    return <span className="text-synx-metallic">{text}</span>
  }
  const splitIndex = Math.floor(words.length / 2)
  const firstHalf = words.slice(0, splitIndex).join(' ')
  const secondHalf = words.slice(splitIndex).join(' ')

  return (
    <>
      <span>{firstHalf} </span>
      <span className="text-synx-metallic">{secondHalf}</span>
    </>
  )
}

export function Showcase() {
  const { language } = useAppSettings()
  const t = (COPY[language] || COPY.es).showcase
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto max-w-3xl text-center mb-14 sm:mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-champagne">
            {t.eyebrow}
          </p>
          <h2
            id="showcase-heading"
            className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-silver [text-wrap:balance]"
          >
            {renderSplitHeading(t.heading)}
          </h2>
          <p className="mt-4 mx-auto text-base sm:text-lg text-silver-muted max-w-2xl [text-wrap:pretty] leading-relaxed">
            {t.subheading}
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-10 mx-auto max-w-5xl rounded-full opacity-75 blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.22) 0%, rgba(168, 85, 247, 0.08) 45%, transparent 72%)',
            }}
          />
          <AppUiShowcase />
        </motion.div>
      </div>
    </section>
  )
}

export default Showcase
