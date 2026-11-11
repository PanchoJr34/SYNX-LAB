import { motion, useReducedMotion } from 'framer-motion'
import { COPY } from '../../content/synx'
import { useAppSettings } from '../../context/AppSettings'
import CountUp from '../reactbits/CountUp'
import DotGrid from '../reactbits/DotGrid'
import { cn } from '../../lib/cn'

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

const CELL_BORDERS = [
  'border-b border-r hairline lg:border-b-0',
  'border-b hairline lg:border-b-0 lg:border-r',
  'border-r hairline',
  '',
]

export function Impact() {
  const { language } = useAppSettings()
  const t = (COPY[language] || COPY.es).impact
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="relative isolate py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-90 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,black_40%,transparent_100%)]"
      >
        <DotGrid className="absolute inset-0 -z-10" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl mb-14 sm:mb-16"
        >
          <h2
            id="impact-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-silver [text-wrap:balance]"
          >
            {renderSplitHeading(t.heading)}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-silver-muted max-w-2xl [text-wrap:pretty] leading-relaxed">
            {t.subheading}
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="relative rounded-3xl border hairline bg-surface/65 backdrop-blur-xl overflow-hidden shadow-2xl"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent"
          />

          <div className="grid grid-cols-2 lg:grid-cols-4">
            {t.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  'p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-4',
                  CELL_BORDERS[index] || ''
                )}
              >
                <div>
                  <CountUp
                    to={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    duration={1.8}
                    className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-synx-metallic [&>span]:text-synx-metallic tabular-nums"
                  />
                  <h3 className="mt-3 font-display text-sm sm:text-base font-semibold text-silver leading-snug [text-wrap:balance]">
                    {stat.label}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-silver-muted leading-relaxed [text-wrap:pretty]">
                  {stat.note}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Impact
