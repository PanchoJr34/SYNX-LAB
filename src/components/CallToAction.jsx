import { useId, useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import { Link } from '../router'
import { PRIMARY_WHATSAPP } from '../whatsapp'
import FloatingShape from './reactbits/FloatingShape'

const COPY = {
  es: {
    watermark: 'CONTACTO',
    eyebrow: 'HABLEMOS DE TU PROYECTO',
    heading: 'Solicita una cotización',
    subheading:
      'Platícanos qué quieres automatizar o desarrollar en tu empresa. Te respondemos el mismo día directo desde ingeniería.',
    leftBlocks: [
      {
        icon: Mail,
        title: 'Envíanos email',
        text: 'Estaremos encantados de ayudarte con los detalles de tu proyecto.',
        linkLabel: 'soyfrancisco.js31@gmail.com',
        href: 'mailto:soyfrancisco.js31@gmail.com',
      },
      {
        icon: Phone,
        title: 'Llámanos',
        text: 'Trato directo con nuestro equipo de ingeniería en Morelos.',
        linkLabel: '777 996 4947',
        href: 'tel:+527779964947',
      },
      {
        icon: MessageCircle,
        title: 'WhatsApp',
        text: 'Respuesta rápida para agendar diagnóstico o resolver dudas.',
        linkLabel: 'Enviar mensaje por WhatsApp →',
        href: PRIMARY_WHATSAPP.href,
        external: true,
      },
    ],
    formHeader:
      'LLENA LA SIGUIENTE FORMA DE CONTACTO Y EN BREVE TE CONTACTAREMOS',
    nameLabel: 'Nombre Completo',
    emailLabel: 'Email',
    phoneLabel: 'Teléfono',
    companyLabel: 'Nombre de Empresa',
    needLabel: '¿Qué servicio te interesa cotizar?',
    needOptions: [
      'Sistema web a la medida (CRM, Planta, RRHH, Inventario)',
      'Automatización de procesos / Agentes de IA',
      'Sitio web corporativo o Tienda en línea (E-Commerce)',
      'Catálogo 3D / Realidad Aumentada / Simulador',
      'Infraestructura TI, Redes o Consultoría ISO 9001',
      'Mantenimiento, soporte técnico y capacitación',
    ],
    messageLabel: 'Cuéntanos los detalles de tu proyecto',
    submitBtn: 'ENVIAR MENSAJE',
    sentBtn: 'MENSAJE LISTO EN WHATSAPP',
    disclaimer:
      'Tus datos están protegidos bajo convenio de confidencialidad.',
    termsPrefix: 'Al enviar aceptas los',
    termsLink: 'Términos y condiciones',
    and: 'y el',
    privacyLink: 'Aviso de privacidad',
  },
  en: {
    watermark: 'CONTACT',
    eyebrow: 'LET’S TALK ABOUT YOUR PROJECT',
    heading: 'Request a quote',
    subheading:
      'Tell us what you want to automate or build in your company. We reply the same day directly from our engineering team.',
    leftBlocks: [
      {
        icon: Mail,
        title: 'Send us an email',
        text: 'We will be glad to help you with all the details of your project.',
        linkLabel: 'soyfrancisco.js31@gmail.com',
        href: 'mailto:soyfrancisco.js31@gmail.com',
      },
      {
        icon: Phone,
        title: 'Call us',
        text: 'Direct communication with our engineering team in Morelos.',
        linkLabel: '777 996 4947',
        href: 'tel:+527779964947',
      },
      {
        icon: MessageCircle,
        title: 'WhatsApp',
        text: 'Fast response to schedule a diagnosis call or answer questions.',
        linkLabel: 'Send message on WhatsApp →',
        href: PRIMARY_WHATSAPP.href,
        external: true,
      },
    ],
    formHeader:
      'FILL OUT THE CONTACT FORM BELOW AND WE WILL GET IN TOUCH SHORTLY',
    nameLabel: 'Full Name',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    companyLabel: 'Company Name',
    needLabel: 'Which service would you like to quote?',
    needOptions: [
      'Custom web system (CRM, Plant Floor, HR, Inventory)',
      'Process automation / AI Agents',
      'Corporate website or Online Store (E-Commerce)',
      '3D Catalog / Augmented Reality / Simulator',
      'IT Infrastructure, Networks or ISO 9001 Consulting',
      'Maintenance, tech support & training',
    ],
    messageLabel: 'Tell us the details of your project',
    submitBtn: 'SEND MESSAGE',
    sentBtn: 'MESSAGE OPENED IN WHATSAPP',
    disclaimer:
      'Your information is protected under our confidentiality policy.',
    termsPrefix: 'By submitting you agree to our',
    termsLink: 'Terms and conditions',
    and: 'and',
    privacyLink: 'Privacy notice',
  },
}

export function CallToAction({ defaultNeedIndex = 0 }) {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es
  const formId = useId()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    need: t.needOptions[defaultNeedIndex] || t.needOptions[0],
    message: '',
    honeypot: '',
  })
  const [sent, setSent] = useState(false)
  const sentTimerRef = useRef(null)

  useEffect(() => {
    const onSelectService = (e) => {
      if (e.detail && typeof e.detail === 'string') {
        setForm((prev) => ({ ...prev, need: e.detail }))
      }
    }
    window.addEventListener('synx:select-service', onSelectService)
    return () => {
      window.removeEventListener('synx:select-service', onSelectService)
      if (sentTimerRef.current) clearTimeout(sentTimerRef.current)
    }
  }, [])

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const sanitize = (value) => (value || '').replace(/[<>]/g, '').trim()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.honeypot) return

    const lines = [
      `Hola SYNX LAB, solicito cotización y diagnóstico:`,
      `• Nombre: ${sanitize(form.name)}`,
      `• Empresa: ${sanitize(form.companyName) || 'Por definir'}`,
      `• Correo: ${sanitize(form.email)}`,
      `• Teléfono / WhatsApp: ${sanitize(form.phone)}`,
      `• Servicio de interés: ${sanitize(form.need)}`,
      '',
      `Detalles del proyecto:`,
      sanitize(form.message),
    ].join('\n')

    window.open(
      `${PRIMARY_WHATSAPP.href}?text=${encodeURIComponent(lines)}`,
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
        {/* Encabezado Centrado con Marca de Agua CONTACTO */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="overflow-hidden">
            <p
              aria-hidden="true"
              className="text-[clamp(2.5rem,6vw,4.75rem)] font-black uppercase tracking-tight text-white/[0.03] select-none pointer-events-none leading-none"
            >
              {t.watermark}
            </p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            {t.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]"
          >
            {t.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-400">
            {t.subheading}
          </p>
        </div>

        {/* Layout dividido 4 cols izquierda + 8 cols tarjeta luminosa derecha (Estilo sourcecode.mx 01:16 / 01:38) */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna Izquierda (4 cols): 3 bloques limpios con icono lineal índigo */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="space-y-6 lg:col-span-4"
          >
            {t.leftBlocks.map((block) => {
              const Icon = block.icon
              return (
                <div
                  key={block.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-colors hover:border-indigo-500/40"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-400">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {block.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        {block.text}
                      </p>
                      <a
                        href={block.href}
                        target={block.external ? '_blank' : undefined}
                        rel={block.external ? 'noopener noreferrer' : undefined}
                        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors break-all"
                      >
                        <span>{block.linkLabel}</span>
                      </a>
                    </div>
                  </div>
                </div>
              )
            })}
          </motion.div>

          {/* Columna Derecha (8 cols): Tarjeta luminosa de alto contraste (#eaecff) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.06, ease: 'easeOut' }}
            className="lg:col-span-8"
          >
            <div className="rounded-2xl bg-[#eaecff] p-6 sm:p-8 md:p-10 text-zinc-900 shadow-[0_25px_70px_rgba(0,0,0,0.6)] border border-indigo-200/80">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.08em] text-[#3b399c]">
                {t.formHeader}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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

                {/* Grid 2x2 de inputs blancos limpios */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${formId}-name`}
                      className="mb-1.5 block text-xs font-semibold text-zinc-700"
                    >
                      {t.nameLabel} *
                    </label>
                    <input
                      id={`${formId}-name`}
                      required
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Ej. Roberto Méndez"
                      value={form.name}
                      onChange={handleChange('name')}
                      className="w-full rounded-lg border border-indigo-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-email`}
                      className="mb-1.5 block text-xs font-semibold text-zinc-700"
                    >
                      {t.emailLabel} *
                    </label>
                    <input
                      id={`${formId}-email`}
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="correo@tuempresa.com"
                      value={form.email}
                      onChange={handleChange('email')}
                      className="w-full rounded-lg border border-indigo-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-phone`}
                      className="mb-1.5 block text-xs font-semibold text-zinc-700"
                    >
                      {t.phoneLabel} *
                    </label>
                    <input
                      id={`${formId}-phone`}
                      required
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="777 000 0000"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      className="w-full rounded-lg border border-indigo-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-company`}
                      className="mb-1.5 block text-xs font-semibold text-zinc-700"
                    >
                      {t.companyLabel}
                    </label>
                    <input
                      id={`${formId}-company`}
                      type="text"
                      name="companyName"
                      autoComplete="organization"
                      placeholder="Nombre de tu empresa"
                      value={form.companyName}
                      onChange={handleChange('companyName')}
                      className="w-full rounded-lg border border-indigo-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
                    />
                  </div>
                </div>

                {/* Selector de servicio */}
                <div>
                  <label
                    htmlFor={`${formId}-need`}
                    className="mb-1.5 block text-xs font-semibold text-zinc-700"
                  >
                    {t.needLabel}
                  </label>
                  <select
                    id={`${formId}-need`}
                    name="need"
                    value={form.need}
                    onChange={handleChange('need')}
                    className="w-full rounded-lg border border-indigo-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition-all focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
                  >
                    {t.needOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-white text-zinc-900">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Área de mensaje */}
                <div>
                  <label
                    htmlFor={`${formId}-message`}
                    className="mb-1.5 block text-xs font-semibold text-zinc-700"
                  >
                    {t.messageLabel} *
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    required
                    rows={3}
                    placeholder="Describe brevemente qué proceso quieres digitalizar, tienda o sistema que necesitas..."
                    value={form.message}
                    onChange={handleChange('message')}
                    className="w-full resize-none rounded-lg border border-indigo-200 bg-white p-4 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
                  />
                </div>

                {/* Botón ancho azul-índigo vibrante */}
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#5856d6] hover:bg-[#4745c4] py-3.5 px-6 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-[#5856d6]/30 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {sent ? (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="inline-flex items-center gap-2"
                      >
                        <CheckCircle2 size={17} />
                        <span>{t.sentBtn}</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="inline-flex items-center gap-2"
                      >
                        <span>{t.submitBtn}</span>
                        <ArrowRight size={16} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[11px] text-zinc-600">
                  <span>{t.disclaimer}</span>
                  <span>
                    {t.termsPrefix}{' '}
                    <Link
                      to="/terminos"
                      className="font-semibold text-[#5856d6] underline underline-offset-2"
                    >
                      {t.termsLink}
                    </Link>{' '}
                    {t.and}{' '}
                    <Link
                      to="/privacidad"
                      className="font-semibold text-[#5856d6] underline underline-offset-2"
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
