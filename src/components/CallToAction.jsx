import { useId, useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  AlertCircle,
} from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import { Link } from '../router'
import { PRIMARY_WHATSAPP } from '../whatsapp'
import FloatingShape from './reactbits/FloatingShape'
import { NEED_OPTIONS } from '../content/contactServices'

const COPY = {
  es: {
    eyebrow: 'Hablemos de tu proyecto',
    heading: 'Solicita una cotización',
    subheading:
      'Cuéntanos qué quieres automatizar o desarrollar en tu empresa. Te respondemos el mismo día directo desde ingeniería.',
    contactTitle: 'Escríbenos por donde prefieras',
    leftBlocks: [
      {
        icon: Mail,
        title: 'Email',
        linkLabel: 'soyfrancisco.js31@gmail.com',
        href: 'mailto:soyfrancisco.js31@gmail.com',
      },
      {
        icon: Phone,
        title: 'Teléfono',
        linkLabel: '777 996 4947',
        href: 'tel:+527779964947',
      },
      {
        icon: MessageCircle,
        title: 'WhatsApp',
        linkLabel: 'Enviar mensaje por WhatsApp',
        href: PRIMARY_WHATSAPP.href,
        external: true,
      },
    ],
    trust: 'Estamos en Jiutepec y Cuernavaca, Morelos, y trabajamos con todo México a distancia.',
    formHeading: 'Cuéntanos de tu proyecto',
    formSub: 'Te respondemos el mismo día por WhatsApp.',
    nameLabel: 'Nombre completo',
    namePh: 'Ej. Roberto Méndez',
    emailLabel: 'Correo electrónico',
    emailPh: 'correo@tuempresa.com',
    phoneLabel: 'Teléfono o WhatsApp',
    phonePh: '777 000 0000',
    companyLabel: 'Empresa',
    companyPh: 'Nombre de tu empresa',
    optional: '(opcional)',
    needLabel: '¿Qué servicio te interesa?',
    needOptions: NEED_OPTIONS.es,
    messageLabel: '¿Qué quieres lograr?',
    messagePh:
      'Cuéntanos qué proceso quieres digitalizar o qué sistema necesitas…',
    errRequired: 'Este campo es obligatorio.',
    errEmail: 'Escribe un correo válido, por ejemplo nombre@empresa.com.',
    errPhone: 'Escribe un teléfono válido de al menos 10 dígitos.',
    submitBtn: 'Enviar por WhatsApp',
    sendingBtn: 'Preparando mensaje…',
    sentBtn: 'Mensaje listo en WhatsApp',
    disclaimer:
      'Tus datos están protegidos bajo convenio de confidencialidad.',
    termsPrefix: 'Al enviar aceptas los',
    termsLink: 'Términos y condiciones',
    and: 'y el',
    privacyLink: 'Aviso de privacidad',
  },
  en: {
    eyebrow: 'Let’s talk about your project',
    heading: 'Request a quote',
    subheading:
      'Tell us what you want to automate or build in your company. We reply the same day directly from our engineering team.',
    contactTitle: 'Reach us however you prefer',
    leftBlocks: [
      {
        icon: Mail,
        title: 'Email',
        linkLabel: 'soyfrancisco.js31@gmail.com',
        href: 'mailto:soyfrancisco.js31@gmail.com',
      },
      {
        icon: Phone,
        title: 'Phone',
        linkLabel: '777 996 4947',
        href: 'tel:+527779964947',
      },
      {
        icon: MessageCircle,
        title: 'WhatsApp',
        linkLabel: 'Send a message on WhatsApp',
        href: PRIMARY_WHATSAPP.href,
        external: true,
      },
    ],
    trust:
      'Based in Jiutepec and Cuernavaca, Morelos, working with all of Mexico remotely.',
    formHeading: 'Tell us about your project',
    formSub: 'We reply the same day on WhatsApp.',
    nameLabel: 'Full name',
    namePh: 'e.g. Roberto Méndez',
    emailLabel: 'Email',
    emailPh: 'you@company.com',
    phoneLabel: 'Phone or WhatsApp',
    phonePh: '777 000 0000',
    companyLabel: 'Company',
    companyPh: 'Your company name',
    optional: '(optional)',
    needLabel: 'Which service are you interested in?',
    needOptions: NEED_OPTIONS.en,
    messageLabel: 'What do you want to achieve?',
    messagePh:
      'Tell us which process you want to digitize or what system you need…',
    errRequired: 'This field is required.',
    errEmail: 'Enter a valid email, for example name@company.com.',
    errPhone: 'Enter a valid phone number with at least 10 digits.',
    submitBtn: 'Send via WhatsApp',
    sendingBtn: 'Preparing message…',
    sentBtn: 'Message ready in WhatsApp',
    disclaimer:
      'Your information is protected under our confidentiality policy.',
    termsPrefix: 'By submitting you agree to our',
    termsLink: 'Terms and conditions',
    and: 'and',
    privacyLink: 'Privacy notice',
  },
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const inputBase =
  'block w-full min-h-12 rounded-xl border bg-white/[0.04] px-4 text-base text-white placeholder:text-zinc-500 outline-none transition-[border-color,box-shadow,background-color] duration-200 motion-reduce:transition-none hover:bg-white/[0.06] focus:bg-white/[0.06] focus:ring-4'

function Field({ id, label, optionalLabel, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-zinc-200"
      >
        {label}
        {optionalLabel && (
          <span className="ml-1.5 font-normal text-zinc-500">
            {optionalLabel}
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-start gap-1.5 text-sm text-rose-300"
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

export function CallToAction({ defaultNeedIndex = 0 }) {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es
  const formId = useId()
  const reduceMotion = useReducedMotion()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    need: t.needOptions[defaultNeedIndex] || t.needOptions[0],
    message: '',
    honeypot: '',
  })
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const timersRef = useRef([])
  const formRef = useRef(null)

  useEffect(() => {
    const onSelectService = (e) => {
      if (e.detail && typeof e.detail === 'string') {
        setForm((prev) => ({ ...prev, need: e.detail }))
      }
    }
    window.addEventListener('synx:select-service', onSelectService)
    const timers = timersRef
    return () => {
      window.removeEventListener('synx:select-service', onSelectService)
      timers.current.forEach(clearTimeout)
    }
  }, [])

  // Si cambia el idioma, mantiene la opción elegida por índice
  const needIndex = Math.max(
    0,
    NEED_OPTIONS.es
      .concat(NEED_OPTIONS.en)
      .indexOf(form.need) % t.needOptions.length
  )
  const currentNeed = t.needOptions.includes(form.need)
    ? form.need
    : t.needOptions[needIndex] ?? t.needOptions[0]

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))
  const handleBlur = (field) => () =>
    setTouched((s) => ({ ...s, [field]: true }))

  const sanitize = (value) => (value || '').replace(/[<>]/g, '').trim()

  const validate = (values) => {
    const errors = {}
    if (!values.name.trim()) errors.name = t.errRequired
    if (!values.email.trim()) errors.email = t.errRequired
    else if (!EMAIL_RE.test(values.email.trim())) errors.email = t.errEmail
    if (!values.phone.trim()) errors.phone = t.errRequired
    else if (values.phone.replace(/\D/g, '').length < 10)
      errors.phone = t.errPhone
    if (!values.message.trim()) errors.message = t.errRequired
    return errors
  }

  const errors = validate(form)
  const shown = (field) => (touched[field] ? errors[field] : undefined)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.honeypot) return
    if (status !== 'idle') return

    const errs = validate(form)
    const keys = Object.keys(errs)
    if (keys.length) {
      setTouched({ name: true, email: true, phone: true, message: true })
      const first = formRef.current?.querySelector(`[name="${keys[0]}"]`)
      first?.focus()
      return
    }

    const lines = [
      `Hola SYNX LAB, solicito cotización y diagnóstico:`,
      `• Nombre: ${sanitize(form.name)}`,
      `• Empresa: ${sanitize(form.companyName) || 'Por definir'}`,
      `• Correo: ${sanitize(form.email)}`,
      `• Teléfono / WhatsApp: ${sanitize(form.phone)}`,
      `• Servicio de interés: ${sanitize(currentNeed)}`,
      '',
      `Detalles del proyecto:`,
      sanitize(form.message),
    ].join('\n')

    window.open(
      `${PRIMARY_WHATSAPP.href}?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer'
    )
    setStatus('sending')
    timersRef.current.forEach(clearTimeout)
    timersRef.current = [
      setTimeout(() => setStatus('sent'), 600),
      setTimeout(() => setStatus('idle'), 4600),
    ]
  }

  const fieldProps = (field, id) => ({
    id,
    name: field,
    value: form[field],
    onChange: handleChange(field),
    onBlur: handleBlur(field),
    'aria-invalid': shown(field) ? 'true' : undefined,
    'aria-describedby': shown(field) ? `${id}-error` : undefined,
    className: `${inputBase} ${
      shown(field)
        ? 'border-rose-400/60 focus:border-rose-400 focus:ring-rose-400/15'
        : 'border-white/10 focus:border-indigo-400 focus:ring-indigo-500/20'
    }`,
  })

  const enter = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
      }

  const btnLabel =
    status === 'sent' ? t.sentBtn : status === 'sending' ? t.sendingBtn : t.submitBtn

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden py-20 md:py-28"
    >
      <div id="contacto" className="absolute -top-24" aria-hidden="true" />

      <FloatingShape
        src="/images/shapes/shape-2.webp"
        variant="star"
        className="left-4 top-20"
        delay="-1s"
      />
      <FloatingShape
        src="/images/shapes/shape-3.webp"
        variant="hex"
        className="right-5 bottom-16"
        delay="-4s"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Info */}
          <motion.div
            {...enter}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <p className="text-sm font-semibold text-indigo-400">{t.eyebrow}</p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white text-balance sm:text-5xl"
            >
              {t.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400 text-pretty sm:text-lg">
              {t.subheading}
            </p>

            <h3 className="sr-only">{t.contactTitle}</h3>
            <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {t.leftBlocks.map((block) => {
                const Icon = block.icon
                return (
                  <li key={block.title}>
                    <a
                      href={block.href}
                      target={block.external ? '_blank' : undefined}
                      rel={block.external ? 'noopener noreferrer' : undefined}
                      className="group flex min-h-[64px] items-center gap-4 py-3 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-lg"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-300 transition-colors group-hover:bg-indigo-500/20">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-zinc-500">
                          {block.title}
                        </span>
                        <span className="block break-words text-base font-medium text-white transition-colors group-hover:text-indigo-300">
                          {block.linkLabel}
                        </span>
                      </span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="ml-auto shrink-0 text-zinc-600 transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-indigo-300 motion-reduce:transition-none"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-zinc-500">
              {t.trust}
            </p>
          </motion.div>

          {/* Formulario */}
          <motion.div
            {...enter}
            transition={{ duration: 0.35, delay: 0.06, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/10 bg-[#0d0d18] p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] sm:p-8">
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                {t.formHeading}
              </h3>
              <p className="mt-1.5 text-base text-zinc-400">{t.formSub}</p>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 space-y-5"
              >
                <input
                  type="text"
                  name="website_url"
                  value={form.honeypot}
                  onChange={handleChange('honeypot')}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0 pointer-events-none"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    id={`${formId}-name`}
                    label={t.nameLabel}
                    error={shown('name')}
                  >
                    <input
                      {...fieldProps('name', `${formId}-name`)}
                      required
                      aria-required="true"
                      type="text"
                      autoComplete="name"
                      placeholder={t.namePh}
                    />
                  </Field>

                  <Field
                    id={`${formId}-email`}
                    label={t.emailLabel}
                    error={shown('email')}
                  >
                    <input
                      {...fieldProps('email', `${formId}-email`)}
                      required
                      aria-required="true"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder={t.emailPh}
                    />
                  </Field>

                  <Field
                    id={`${formId}-phone`}
                    label={t.phoneLabel}
                    error={shown('phone')}
                  >
                    <input
                      {...fieldProps('phone', `${formId}-phone`)}
                      required
                      aria-required="true"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder={t.phonePh}
                    />
                  </Field>

                  <Field
                    id={`${formId}-company`}
                    label={t.companyLabel}
                    optionalLabel={t.optional}
                  >
                    <input
                      {...fieldProps('companyName', `${formId}-company`)}
                      type="text"
                      autoComplete="organization"
                      placeholder={t.companyPh}
                    />
                  </Field>
                </div>

                {/* Servicio de interés: chips (radio group nativo, navegable con flechas) */}
                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-zinc-200">
                    {t.needLabel}
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label={t.needLabel}
                    className="flex flex-wrap gap-2"
                  >
                    {t.needOptions.map((opt) => (
                      <label key={opt} className="relative cursor-pointer">
                        <input
                          type="radio"
                          name={`${formId}-need`}
                          value={opt}
                          checked={currentNeed === opt}
                          onChange={() => setForm((f) => ({ ...f, need: opt }))}
                          className="peer sr-only"
                        />
                        <span className="flex min-h-11 items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm leading-snug text-zinc-300 transition-[background-color,border-color,color] duration-200 motion-reduce:transition-none hover:border-white/20 hover:bg-white/[0.08] peer-checked:border-indigo-400/70 peer-checked:bg-indigo-500/20 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-400 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#0d0d18]">
                          {opt}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field
                  id={`${formId}-message`}
                  label={t.messageLabel}
                  error={shown('message')}
                >
                  <textarea
                    {...fieldProps('message', `${formId}-message`)}
                    required
                    aria-required="true"
                    rows={4}
                    placeholder={t.messagePh}
                    className={`${fieldProps('message', `${formId}-message`).className} resize-y py-3`}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white outline-none transition-[background-color,transform,box-shadow] duration-200 motion-reduce:transition-none focus-visible:ring-4 focus-visible:ring-indigo-400/40 active:scale-[0.98] motion-reduce:active:scale-100 ${
                    status === 'sent'
                      ? 'bg-emerald-600 shadow-lg shadow-emerald-600/20'
                      : 'bg-[#5856d6] shadow-lg shadow-[#5856d6]/25 hover:bg-[#6866e0]'
                  } disabled:cursor-wait`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={status}
                      initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex items-center gap-2"
                    >
                      {status === 'sent' ? (
                        <CheckCircle2 size={18} aria-hidden="true" />
                      ) : status === 'sending' ? (
                        <Loader2
                          size={18}
                          aria-hidden="true"
                          className="animate-spin motion-reduce:animate-none"
                        />
                      ) : (
                        <MessageCircle size={18} aria-hidden="true" />
                      )}
                      <span>{btnLabel}</span>
                    </motion.span>
                  </AnimatePresence>
                </button>
                <p className="sr-only" role="status" aria-live="polite">
                  {status === 'sent' ? t.sentBtn : ''}
                </p>

                <div className="flex flex-col gap-1 pt-1 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
                  <span>{t.disclaimer}</span>
                  <span>
                    {t.termsPrefix}{' '}
                    <Link
                      to="/terminos"
                      className="font-medium text-indigo-300 underline underline-offset-2 hover:text-indigo-200"
                    >
                      {t.termsLink}
                    </Link>{' '}
                    {t.and}{' '}
                    <Link
                      to="/privacidad"
                      className="font-medium text-indigo-300 underline underline-offset-2 hover:text-indigo-200"
                    >
                      {t.privacyLink}
                    </Link>
                    .
                  </span>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CallToAction
