import { useId, useRef, useState, useEffect } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
import {
  ArrowRight,
  Check,
  User,
  Mail,
  MessageSquare,
  CheckCircle2,
  Clock,
  ShieldCheck,
  MapPin,
} from 'lucide-react'
import { COPY } from '../content/synx'
import { useAppSettings } from '../context/AppSettings'
import { Link } from '../router'
import { PRIMARY_WHATSAPP, WHATSAPP_NUMBERS } from '../whatsapp'
import ElectricBorder from './reactbits/ElectricBorder'
import MicroSlats from './reactbits/MicroSlats'
import DotGrid from './reactbits/DotGrid'
import SynxLogo from './brand/SynxLogo'
import { cn } from '../lib/cn'

const BUDGETS = ['$5K – 15K', '$15K – 50K', '$50K – 150K', '$150K+']
const TRUST_ICONS = [Clock, ShieldCheck, MapPin]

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

function MagneticSubmit({ children, sent, disabled, shouldReduceMotion }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 18 })
  const springY = useSpring(y, { stiffness: 200, damping: 18 })

  const handleMouseMove = (e) => {
    if (disabled || shouldReduceMotion) return
    const rect = ref.current.getBoundingClientRect()
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * 16)
    y.set(((e.clientY - rect.top) / rect.height - 0.5) * 10)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={ref}
      type="submit"
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{
        x: shouldReduceMotion ? 0 : springX,
        y: shouldReduceMotion ? 0 : springY,
      }}
      animate={{ scale: sent && !shouldReduceMotion ? 1.02 : 1 }}
      whileTap={disabled || shouldReduceMotion ? undefined : { scale: 0.96 }}
      className={cn(
        'group inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold transition-[opacity,transform,box-shadow] duration-200',
        disabled
          ? 'cursor-not-allowed border hairline bg-surface/60 text-silver-muted opacity-60'
          : sent
            ? 'bg-emerald-500 text-obsidian shadow-lg shadow-emerald-500/20'
            : 'bg-synx-champagne text-obsidian shadow-lg shadow-champagne/15 hover:opacity-95'
      )}
    >
      {children}
    </motion.button>
  )
}

function Field({ id, label, icon: Icon, ...props }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Icon
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-silver-muted"
      />
      <input
        id={id}
        aria-label={label}
        {...props}
        className="w-full rounded-xl border hairline bg-surface/80 py-3 pl-11 pr-4 text-sm text-silver outline-none transition-colors duration-200 placeholder:text-silver-muted/70 focus:border-champagne/60"
      />
    </div>
  )
}

export function CallToAction() {
  const { language } = useAppSettings()
  const t = (COPY[language] || COPY.es).cta
  const types = t.projectTypes || []
  const shouldReduceMotion = useReducedMotion()
  const formId = useId()

  const [form, setForm] = useState({ name: '', email: '', message: '', company: '' })
  const [budget, setBudget] = useState(1)
  const [selectedTypes, setSelectedTypes] = useState([])
  const [agreed, setAgreed] = useState(false)
  const [sent, setSent] = useState(false)
  const sentTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (sentTimerRef.current) clearTimeout(sentTimerRef.current)
    }
  }, [])

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const toggleType = (type) =>
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((x) => x !== type) : [...prev, type]
    )

  const sanitize = (value) => value.replace(/[<>]/g, '').trim()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!agreed) return
    if (form.company) return

    const message = [
      `${t.subject}: ${sanitize(form.name) || t.newContact}`,
      `${t.email}: ${sanitize(form.email)}`,
      `${t.budgetLabel}: ${BUDGETS[budget]}`,
      `${t.typeLabel}: ${selectedTypes.join(', ') || '—'}`,
      '',
      sanitize(form.message),
    ].join('\n')

    window.open(
      `${PRIMARY_WHATSAPP.href}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
    setSent(true)
    if (sentTimerRef.current) clearTimeout(sentTimerRef.current)
    sentTimerRef.current = setTimeout(() => setSent(false), 4000)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-90 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,black_40%,transparent_100%)]"
      >
        <DotGrid className="absolute inset-0 -z-10" />
      </div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      >
        <ElectricBorder
          color="#A855F7"
          chaos={0.8}
          thickness={1.5}
          borderRadius={32}
          className="rounded-[2rem]"
        >
          <div className="relative overflow-hidden rounded-[2rem]">
            {/* WebGL Signal Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40"
            >
              <MicroSlats preset="signal" />
            </div>

            {/* Dark Obsidian Veil for AA Readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-obsidian/80 backdrop-blur-[2px]"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]">
              {/* Left Column */}
              <div className="flex flex-col justify-between border-b hairline p-7 sm:p-12 lg:border-b-0 lg:border-r">
                <div>
                  <div className="mb-8">
                    <SynxLogo size={32} />
                  </div>

                  <h2
                    id="contact-heading"
                    className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-silver [text-wrap:balance]"
                  >
                    {renderSplitHeading(t.heading)}
                  </h2>

                  <p className="mt-3 font-display text-base sm:text-lg font-medium text-champagne [text-wrap:balance]">
                    {t.subheading}
                  </p>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-silver-muted max-w-2xl [text-wrap:pretty]">
                    {t.description}
                  </p>

                  <ul className="mt-9 space-y-4">
                    {t.trust.map((itemText, idx) => {
                      const Icon = TRUST_ICONS[idx] || ShieldCheck
                      return (
                        <li key={itemText} className="flex items-center gap-3.5">
                          <span
                            aria-hidden="true"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border hairline bg-surface/80"
                          >
                            <Icon size={17} className="text-champagne" />
                          </span>
                          <span className="text-sm font-medium text-silver">
                            {itemText}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <div className="mt-10 border-t hairline pt-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver-muted">
                    {t.directLabel}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-4">
                    {WHATSAPP_NUMBERS.map((num) => (
                      <a
                        key={num.href}
                        href={num.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border hairline bg-surface/70 px-4 py-2 font-mono text-xs sm:text-sm text-champagne transition-colors duration-200 hover:border-champagne/50 hover:text-white"
                      >
                        {num.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Form */}
              <div className="p-7 sm:p-12">
                <form onSubmit={handleSubmit} className="grid gap-5">
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange('company')}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute left-[-9999px] h-0 w-0 opacity-0 pointer-events-none"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      id={`${formId}-name`}
                      label={t.name}
                      icon={User}
                      required
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder={t.name}
                      value={form.name}
                      onChange={handleChange('name')}
                    />
                    <Field
                      id={`${formId}-email`}
                      label={t.email}
                      icon={Mail}
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder={t.email}
                      value={form.email}
                      onChange={handleChange('email')}
                    />
                  </div>

                  {/* Budget Picker */}
                  <fieldset className="border-0 p-0 m-0">
                    <legend className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-silver-muted">
                      {t.budgetLabel}
                    </legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {BUDGETS.map((label, i) => {
                        const isSelected = i === budget
                        return (
                          <button
                            key={label}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setBudget(i)}
                            className={cn(
                              'rounded-full border px-3 py-2.5 text-center font-mono text-xs font-medium tabular-nums transition-colors duration-200 active:scale-[0.96]',
                              isSelected
                                ? 'border-champagne/60 bg-champagne/10 text-champagne'
                                : 'hairline bg-surface/80 text-silver-muted hover:text-silver'
                            )}
                          >
                            {label}
                          </button>
                        )
                      })}
                    </div>
                  </fieldset>

                  {/* Project Types Picker */}
                  <fieldset className="border-0 p-0 m-0">
                    <legend className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-silver-muted">
                      {t.typeLabel}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {types.map((type) => {
                        const selected = selectedTypes.includes(type)
                        return (
                          <button
                            key={type}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleType(type)}
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium text-left transition-colors duration-200 active:scale-[0.96]',
                              selected
                                ? 'border-champagne/60 bg-champagne/10 text-champagne'
                                : 'hairline bg-surface/80 text-silver-muted hover:text-silver'
                            )}
                          >
                            {selected && (
                              <Check
                                size={12}
                                aria-hidden="true"
                                className="shrink-0 text-champagne"
                              />
                            )}
                            <span>{type}</span>
                          </button>
                        )
                      })}
                    </div>
                  </fieldset>

                  {/* Message Textarea */}
                  <div className="relative">
                    <label htmlFor={`${formId}-message`} className="sr-only">
                      {t.message}
                    </label>
                    <MessageSquare
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-4 text-silver-muted"
                    />
                    <textarea
                      id={`${formId}-message`}
                      aria-label={t.message}
                      name="message"
                      required
                      rows={4}
                      placeholder={t.message}
                      value={form.message}
                      onChange={handleChange('message')}
                      className="w-full resize-none rounded-xl border hairline bg-surface/80 py-3 pl-11 pr-4 text-sm text-silver outline-none transition-colors duration-200 placeholder:text-silver-muted/70 focus:border-champagne/60"
                    />
                  </div>

                  {/* Terms Checkbox */}
                  <label
                    htmlFor={`${formId}-terms`}
                    className="flex items-start gap-3 text-xs text-silver-muted cursor-pointer select-none"
                  >
                    <input
                      id={`${formId}-terms`}
                      required
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border hairline bg-surface/80 accent-champagne"
                    />
                    <span className="leading-relaxed">
                      {t.terms}{' '}
                      <Link
                        to="/terminos"
                        className="text-champagne underline underline-offset-2 hover:text-white"
                      >
                        {t.termsLink}
                      </Link>{' '}
                      {t.and}{' '}
                      <Link
                        to="/privacidad"
                        className="text-champagne underline underline-offset-2 hover:text-white"
                      >
                        {t.privacyLink}
                      </Link>
                      .
                    </span>
                  </label>

                  {/* Submit Button */}
                  <div>
                    <MagneticSubmit
                      sent={sent}
                      disabled={!agreed}
                      shouldReduceMotion={shouldReduceMotion}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {sent ? (
                          <motion.span
                            key="sent"
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                            className="inline-flex items-center gap-2"
                          >
                            <CheckCircle2 size={16} aria-hidden="true" />
                            <span>{t.sent}</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="idle"
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                            className="inline-flex items-center gap-2"
                          >
                            <span>{t.send}</span>
                            <ArrowRight
                              size={16}
                              aria-hidden="true"
                              className="transition-transform duration-200 group-hover:translate-x-1"
                            />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </MagneticSubmit>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </ElectricBorder>
      </motion.div>
    </section>
  )
}

export default CallToAction
