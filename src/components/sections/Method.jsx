import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { COPY } from '../../content/synx'
import { useAppSettings } from '../../context/AppSettings'
import ScrollStack, { ScrollStackItem } from '../reactbits/ScrollStack'
import CipherText from '../reactbits/CipherText'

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

function StepCardBody({ step, index, total }) {
  return (
    <div className="relative overflow-hidden">
      {/* Subtle top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-synx-purple/10 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[180px_1fr_320px] gap-6 lg:gap-10 items-start">
        <div className="flex items-baseline lg:flex-col justify-between gap-3">
          <CipherText
            text={step.number}
            trigger="view"
            className="font-mono text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-none text-synx-metallic [&>span]:text-synx-metallic"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver-muted">
            STEP // 0{index + 1} — 0{total}
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-silver [text-wrap:balance]">
            {step.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-silver-muted leading-relaxed max-w-xl [text-wrap:pretty]">
            {step.description}
          </p>
        </div>

        <div className="rounded-2xl border hairline bg-obsidian/65 p-5 sm:p-6">
          <ul className="space-y-3" aria-label={step.title}>
            {step.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-xs sm:text-sm text-silver"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 rounded-full bg-champagne shrink-0 shadow-[0_0_8px_rgba(230,213,184,0.65)]"
                />
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function Method() {
  const { language } = useAppSettings()
  const t = (COPY[language] || COPY.es).method
  const shouldReduceMotion = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  )

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mq = window.matchMedia('(min-width: 768px)')
    setIsDesktop(mq.matches)
    const handleChange = (e) => setIsDesktop(e.matches)
    if (mq.addEventListener) {
      mq.addEventListener('change', handleChange)
      return () => mq.removeEventListener('change', handleChange)
    }
    mq.addListener(handleChange)
    return () => mq.removeListener(handleChange)
  }, [])

  const totalSteps = t.steps.length

  return (
    <section
      id="method"
      aria-labelledby="method-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl mb-14 sm:mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-champagne">
            {t.eyebrow}
          </p>
          <h2
            id="method-heading"
            className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-silver [text-wrap:balance]"
          >
            {renderSplitHeading(t.heading)}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-silver-muted max-w-2xl [text-wrap:pretty] leading-relaxed">
            {t.subheading}
          </p>
        </motion.div>

        {isDesktop ? (
          <ScrollStack stackOffset={28} baseScale={0.9}>
            {t.steps.map((step, index) => (
              <ScrollStackItem
                key={step.number}
                topOffset={96 + index * 28}
                className="p-8 sm:p-10 lg:p-12 bg-surface/95 backdrop-blur-xl"
              >
                <StepCardBody step={step} index={index} total={totalSteps} />
              </ScrollStackItem>
            ))}
          </ScrollStack>
        ) : (
          <div className="flex flex-col gap-6">
            {t.steps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.05,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="relative w-full rounded-3xl bg-surface border hairline p-6 sm:p-8 shadow-2xl"
              >
                <StepCardBody step={step} index={index} total={totalSteps} />
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Method
