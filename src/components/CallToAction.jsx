import { useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Check, User, Mail, MessageSquare, CheckCircle2, Clock, ShieldCheck, MapPin } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import { Link } from '../router'
import NexoLogo from './NexoLogo'
import { PRIMARY_WHATSAPP, WHATSAPP_NUMBERS } from '../whatsapp'

const BUDGETS = ['$5K – 15K', '$15K – 50K', '$50K – 150K', '$150K+']

const PROJECT_TYPES = {
  es: ['Desarrollo ERP', 'App Móvil', 'IoT Industrial', 'Infraestructura Cloud', '3D y Unity', 'Videojuegos (Roblox)', 'Invitaciones Digitales'],
  en: ['ERP Development', 'Mobile App', 'Industrial IoT', 'Cloud Infrastructure', '3D & Unity', 'Game Development (Roblox)', 'Digital Invitations'],
}

const COPY = {
  es: {
    eyebrow: 'Hablemos',
    heading: 'Hablemos de tu Proyecto',
    subheading: 'Diseñemos la Solución Correcta.',
    description: 'Cuéntanos qué necesitas construir y te responderemos con un plan técnico claro.',
    trust: [
      { icon: Clock, text: 'Respuesta en menos de 24 horas' },
      { icon: ShieldCheck, text: 'NDA disponible antes de compartir detalles' },
      { icon: MapPin, text: 'Morelos presencial · Remoto en todo México' },
    ],
    directLabel: 'O escríbenos directo a',
    name: 'Nombre completo',
    email: 'Correo de empresa',
    budgetLabel: 'Rango de Presupuesto',
    typeLabel: 'Tipo de Proyecto',
    message: 'Cuéntanos qué necesitas construir',
    terms: 'Acepto los',
    termsLink: 'Términos y Condiciones',
    and: 'y el',
    privacyLink: 'Aviso de Privacidad',
    send: 'Enviar por WhatsApp',
    sent: '¡Listo! Se abrió WhatsApp',
    subject: 'Consulta de proyecto',
    newContact: 'Nuevo contacto',
  },
  en: {
    eyebrow: "Let's Talk",
    heading: "Let's Talk About Your Project",
    subheading: "Let's Engineer the Right Solution.",
    description: "Tell us what you need to build and we'll get back to you with a clear technical plan.",
    trust: [
      { icon: Clock, text: 'Response within 24 hours' },
      { icon: ShieldCheck, text: 'NDA available before sharing details' },
      { icon: MapPin, text: 'On-site in Morelos · Remote across Mexico' },
    ],
    directLabel: 'Or reach us directly at',
    name: 'Full Name',
    email: 'Company Email',
    budgetLabel: 'Budget Range',
    typeLabel: 'Project Type',
    message: 'Tell us what you need to build',
    terms: 'I agree to the',
    termsLink: 'Terms and Conditions',
    and: 'and the',
    privacyLink: 'Privacy Notice',
    send: 'Send via WhatsApp',
    sent: "Done! We've opened WhatsApp",
    subject: 'Project inquiry',
    newContact: 'New contact',
  },
}

function MagneticSubmit({ children, sent, disabled }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 15 })
  const springY = useSpring(y, { stiffness: 200, damping: 15 })

  const handleMouseMove = (e) => {
    if (disabled) return
    const rect = ref.current.getBoundingClientRect()
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * 24)
    y.set(((e.clientY - rect.top) / rect.height - 0.5) * 16)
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
      style={{ x: springX, y: springY }}
      animate={{ scale: sent ? 1.03 : 1 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold shadow-sm transition-[box-shadow,background,transform] duration-300 ${
        disabled
          ? 'cursor-not-allowed bg-white/5 text-slate-500'
          : sent
            ? 'bg-emerald-500 text-white'
            : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
      }`}
    >
      {children}
    </motion.button>
  )
}

function Field({ icon: Icon, ...props }) {
  return (
    <div className="relative">
      <Icon size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
      <input
        {...props}
        className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/50 focus:shadow-[0_0_0_3px_rgba(0,229,255,0.1)]"
      />
    </div>
  )
}

export default function CallToAction() {
  const { language } = useAppSettings()
  const t = COPY[language]
  const types = PROJECT_TYPES[language]
  const [form, setForm] = useState({ name: '', email: '', message: '', company: '' })
  const [budget, setBudget] = useState(1)
  const [selectedTypes, setSelectedTypes] = useState([])
  const [agreed, setAgreed] = useState(false)
  const [sent, setSent] = useState(false)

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
    if (form.company) return // honeypot: bots fill hidden fields, humans never see them

    const message = [
      `${t.subject}: ${sanitize(form.name) || t.newContact}`,
      `${t.email}: ${sanitize(form.email)}`,
      `${t.budgetLabel}: ${BUDGETS[budget]}`,
      `${t.typeLabel}: ${selectedTypes.join(', ') || '—'}`,
      '',
      sanitize(form.message),
    ].join('\n')

    window.open(`${PRIMARY_WHATSAPP.href}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#040816] shadow-2xl"
      >

        <div className="relative grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-between border-b border-white/10 p-8 sm:p-12 lg:border-b-0 lg:border-r">
            <div>
              <div className="mb-8 flex items-center gap-4">
                <NexoLogo size={40} className="text-white" />
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-cyan-400">
                  {t.eyebrow}
                </span>
              </div>
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{t.heading}</h2>
              <p className="mt-3 text-lg font-medium text-cyan-300">{t.subheading}</p>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">{t.description}</p>

              <ul className="mt-10 space-y-5">
                {t.trust.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.text} className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-inner">
                        <Icon size={16} className="text-cyan-400" />
                      </span>
                      <span className="text-sm font-medium text-slate-300">{item.text}</span>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{t.directLabel}</p>
              <div className="mt-2 flex flex-col gap-1">
                {WHATSAPP_NUMBERS.map((num) => (
                  <a
                    key={num.href}
                    href={num.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-mono text-base text-cyan-400 transition-colors hover:text-cyan-300"
                  >
                    {num.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="p-8 sm:p-12">
            <motion.form 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 },
                },
              }}
              onSubmit={handleSubmit}
              className="grid gap-5"
            >
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange('company')}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
              />

              <motion.div variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }} className="grid gap-4 sm:grid-cols-2">
                <Field
                  icon={User}
                  required
                  type="text"
                  placeholder={t.name}
                  value={form.name}
                  onChange={handleChange('name')}
                />
                <Field
                  icon={Mail}
                  required
                  type="email"
                  placeholder={t.email}
                  value={form.email}
                  onChange={handleChange('email')}
                />
              </motion.div>

              {/* Budget — segmented pill picker */}
              <motion.div variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}>
                <p className="mb-2.5 text-[10px] font-medium uppercase tracking-widest text-slate-500">
                  {t.budgetLabel}
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {BUDGETS.map((label, i) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setBudget(i)}
                      className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all duration-200 ${
                        i === budget
                          ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-300 shadow-[0_0_16px_0_rgba(0,229,255,0.2)]'
                          : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Project type — interactive glass badges */}
              <motion.div variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}>
                <p className="mb-2.5 text-[10px] font-medium uppercase tracking-widest text-slate-500">
                  {t.typeLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {types.map((type) => {
                    const selected = selectedTypes.includes(type)
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => toggleType(type)}
                        className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-md transition-all duration-200 ${
                          selected
                            ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-300 shadow-[0_0_16px_0_rgba(0,229,255,0.2)]'
                            : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200'
                        }`}
                      >
                        {selected && <Check size={12} />}
                        {type}
                      </button>
                    )
                  })}
                </div>
              </motion.div>

              <motion.div variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }} className="relative">
                <MessageSquare size={16} className="pointer-events-none absolute left-4 top-4 text-slate-500" />
                <textarea
                  required
                  rows={4}
                  placeholder={t.message}
                  value={form.message}
                  onChange={handleChange('message')}
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/30 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/50 focus:shadow-[0_0_0_3px_rgba(0,229,255,0.1)]"
                />
              </motion.div>

              <motion.label variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }} className="flex items-start gap-2.5 text-xs text-slate-400">
                <input
                  required
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-black/30 accent-cyan-400"
                />
                <span>
                  {t.terms}{' '}
                  <Link to="/terminos" className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200">
                    {t.termsLink}
                  </Link>{' '}
                  {t.and}{' '}
                  <Link to="/privacidad" className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200">
                    {t.privacyLink}
                  </Link>
                  .
                </span>
              </motion.label>

              <motion.div variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}>
                <MagneticSubmit sent={sent} disabled={!agreed}>
                  <AnimatePresence mode="wait" initial={false}>
                    {sent ? (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 size={16} />
                        {t.sent}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="flex items-center gap-2"
                      >
                        {t.send}
                        <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </MagneticSubmit>
              </motion.div>
            </motion.form>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
